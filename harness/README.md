# Whole-integration test harness

One command that sets up a virtualenv, installs exactly the packages the
integration pins, and runs the whole integration test suite the way CI does —
on Linux, macOS and Windows.

```bash
python harness/run.py
```

The first run creates `.venv-test/` in the repository root (gitignored) and
installs `requirements_test.txt`, the packages `custom_components/anycubic_cloud/manifest.json`
pins, and `home-assistant-frontend`. Later runs reuse it; `--skip-install` skips
the install step entirely.

## What runs

| Step | Command (via the harness venv) | Notes |
| --- | --- | --- |
| Lint | `ruff check custom_components tests harness` | as CI |
| Format check | `ruff format --check tests harness` | as CI |
| Types | `mypy custom_components/anycubic_cloud` | runs when the installed Home Assistant uses voluptuous (Python 3.13 → HA 2026.2.x); skipped with a note on HA 2026.10+, see below |
| Frontend resolver | `npx esbuild src/helpers.ts … && node test/entity-resolver.mjs` | needs Node.js on `PATH`; skipped with a note otherwise |
| Whole test suite | `pytest tests --cov=… --cov-fail-under=95` | 1052 tests, captured Kobra S1 + ACE Pro payload through the real API client |

The **whole-integration** scenario lives in
[`tests/test_integration_harness.py`](../tests/test_integration_harness.py). It
walks one config entry through setup, every platform, the printer and ACE
devices, the action layer, an entity service call, a reload and an unload, and
checks that the sidebar panel, card bundle and shipped frontend files are in
place.

## Common invocations

```bash
python harness/run.py                                   # full gate
python harness/run.py --skip-install                    # reuse .venv-test
python harness/run.py --install-only                    # only create/refresh the venv
python harness/run.py --quick                           # pytest only, no coverage/lint
python harness/run.py --no-frontend                     # skip the Node.js step
python harness/run.py --mypy                            # run mypy even on HA 2026.10+
python harness/run.py pytest tests/test_integration_harness.py
python harness/run.py pytest tests/test_init.py -q
python harness/run.py --python C:\Path\python313.exe    # create the venv with another Python
```

Extra arguments after the options are passed to `pytest` (`--` is optional).

## Files

| File | Purpose |
| --- | --- |
| `run.py` | cross-platform runner: venv, install, lint, frontend resolver, pytest + coverage |
| `pytest_windows_plugin.py` | Windows-only pytest plugin (socket + path-separator fixes) |
| `windows/fcntl.py` | minimal `fcntl` shim for Home Assistant's test plugin on Windows |
| `windows/resource.py` | minimal `resource` shim for Home Assistant's test plugin on Windows |

## Windows notes

Home Assistant and `pytest-homeassistant-custom-component` are POSIX-first. Three
things break the suite on Windows before a test runs its own code, so the harness
works around them without touching test assertions:

1. **Socket blocking.** The Home Assistant pytest plugin calls
   `pytest_socket.disable_socket(allow_unix_socket=True)`; on Windows
   `socket.socketpair()` needs an `AF_INET` loopback pair, which gets blocked and
   every async test fails at event-loop creation. `pytest_windows_plugin.py` turns
   the block off on `win32` only. The tests never open a network connection
   (the cloud API is mocked and the printer is fed the captured fixture).
2. **Path separators.** `homeassistant.helpers.frame.get_integration_frame` looks
   for `custom_components/` with forward slashes in `co_filename`; Windows paths
   use backslashes, so the caller is treated as Home Assistant core and its strict
   usage report turns deprecation warnings into `RuntimeError`s that fail setup.
   The plugin normalises separators for the lookup.
3. **POSIX-only imports.** `homeassistant.runner` and
   `homeassistant.util.resource` import `fcntl` and `resource` at module scope;
   `harness/windows/` provides the minimal stand-ins, put on `PYTHONPATH` only on
   Windows.

The harness also sets `PYTHONUTF8=1`, so tests that read translation JSON without
an explicit encoding do not hit the Windows ANSI code page.

## Home Assistant versions, mypy and CI

CI (`.github/workflows/tests.yaml`) runs on Python 3.13. With Python 3.13, pip
resolves `pytest-homeassistant-custom-component==0.13.316` and Home Assistant
2026.2.3, whose schemas are voluptuous — that is the combination upstream's code
and `mypy` are written against.

With Python 3.14, pip resolves a much newer Home Assistant (2026.10+), which
moved schemas to `probatio` and dropped the `via_device` key from `DeviceInfo`.
The integration behaves correctly at runtime and the whole test suite passes, but
`mypy` reports 13 pre-existing typing errors in upstream code. The harness skips
the mypy step on such an environment with an explanatory note; pass `--mypy` to
run it anyway, or use `--python` with a Python 3.13 interpreter to reproduce
CI's gate exactly.

## Known Windows-only failures the harness surfaced (fixed in the repo)

- `tests/test_controls.py` iterated `device_registry.devices.values()`, which
  Home Assistant 2026.10 deprecates and reports as an error from test code; it
  now uses `for device in registry.devices:`.
- `frontend_panel/test/entity-resolver.mjs` passed a bare Windows path to a
  dynamic `import()`; it now uses `pathToFileURL(...).href`.
