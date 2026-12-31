"""Minimal ``resource`` shim so Home Assistant's test harness imports on Windows.

``homeassistant.util.resource`` does ``import resource`` at module scope and uses
it in one place, ``set_open_file_descriptor_limit()``, which the CLI calls at
startup. Tests never call it, so plausible stand-ins are enough.

The harness puts this directory on ``PYTHONPATH`` for its own pytest runs on
Windows only. It is not installed and not needed in CI, which runs on Linux.
"""

from __future__ import annotations

RLIMIT_CPU = 0
RLIMIT_FSIZE = 1
RLIMIT_DATA = 2
RLIMIT_STACK = 3
RLIMIT_CORE = 4
RLIMIT_NOFILE = 7

RLIM_INFINITY = -1

_DEFAULT_LIMITS = (1024, 1048576)


def getrlimit(resource_id: int) -> tuple[int, int]:  # noqa: ARG001
    """Report a soft/hard limit pair that satisfies the CLI's check."""
    return _DEFAULT_LIMITS


def setrlimit(resource_id: int, limits: tuple[int, int]) -> None:  # noqa: ARG001
    """Pretend the limit was applied."""
    return None


def getrusage(who: int) -> object:  # noqa: ARG001
    """Not available on Windows."""
    raise NotImplementedError("not available on Windows")
