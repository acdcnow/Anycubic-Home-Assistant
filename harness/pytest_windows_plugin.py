"""pytest plugin for running the Home Assistant test suite on Windows.

Three POSIX assumptions in Home Assistant and its pytest plugin break the suite
on Windows before any of the integration's own code is exercised:

* ``pytest_homeassistant_custom_component`` calls
  ``pytest_socket.disable_socket(allow_unix_socket=True)`` before every test.
  On POSIX asyncio's event loop creates its self-pipe with an AF_UNIX socketpair,
  which that setting allows. On Windows ``socket.socketpair()`` falls back to an
  AF_INET loopback pair, which pytest-socket blocks and every async test fails
  during event-loop creation with ``HASocketBlockedError``.
* ``homeassistant.helpers.frame.get_integration_frame`` looks for
  ``"custom_components/"`` with forward slashes in ``co_filename``. Windows
  filenames use backslashes, so the lookup never matches, the caller is
  reported as core code instead of a custom integration, and Home Assistant's
  strict usage report turns every deprecation warning into a ``RuntimeError``
  that fails config-entry setup.
* ``homeassistant.runner`` and ``homeassistant.util.resource`` import the
  POSIX-only ``fcntl`` and ``resource`` modules at module scope (the plugin
  imports the runner at import time); ``harness/windows`` provides minimal
  stand-ins for those, put on ``PYTHONPATH`` by ``harness/run.py``.

None of this changes what the tests assert. The integration's tests never open
a network connection -- the Anycubic cloud API is mocked and the printer object
is fed the captured fixture -- so on Windows the harness turns the socket block
off and normalises path separators to the behaviour the suite gets on Linux,
which is where CI enforces the stock rules.
"""

from __future__ import annotations

import sys
from typing import Any

if sys.platform == "win32":
    import pytest_socket

    def _disable_socket_allow_windows(*_args: object, **_kwargs: object) -> None:
        """Leave sockets enabled on Windows so asyncio can create its loopback pair."""
        return None

    pytest_socket.disable_socket = _disable_socket_allow_windows  # type: ignore[assignment]

    from homeassistant.helpers import frame as _frame

    def _get_integration_frame(exclude_integrations: set[str] | None = None) -> Any:
        """Home Assistant's frame lookup with Windows separators normalised."""
        found_frame = None
        if not exclude_integrations:
            exclude_integrations = set()

        frame: Any = _frame.get_current_frame()
        while frame is not None:
            filename = frame.f_code.co_filename.replace("\\", "/")

            for path in ("custom_components/", "homeassistant/components/"):
                try:
                    index = filename.index(path)
                    start = index + len(path)
                    end = filename.index("/", start)
                    integration = filename[start:end]
                    if integration not in exclude_integrations:
                        found_frame = frame

                    break
                except ValueError:
                    continue

            if found_frame is not None:
                break

            frame = frame.f_back

        if found_frame is None:
            raise _frame.MissingIntegrationFrame

        found_module: str | None = None
        for module, module_obj in dict(sys.modules).items():
            if not hasattr(module_obj, "__file__"):
                continue
            if module_obj.__file__ == found_frame.f_code.co_filename:
                found_module = module
                break

        return _frame.IntegrationFrame(
            custom_integration=path == "custom_components/",
            integration=integration,
            module=found_module,
            relative_filename=found_frame.f_code.co_filename[index:],
            frame=found_frame,
        )

    _frame.get_integration_frame = _get_integration_frame  # type: ignore[assignment]

    # Modules that imported the function directly before this plugin ran keep
    # their own reference; point them at the normalised lookup too.
    for _module_name in (
        "homeassistant.helpers.deprecation",
        "homeassistant.helpers.device_registry",
        "homeassistant.util.loop",
    ):
        _module = sys.modules.get(_module_name)
        if _module is not None and getattr(_module, "get_integration_frame", None) is not None:
            _module.get_integration_frame = _get_integration_frame
