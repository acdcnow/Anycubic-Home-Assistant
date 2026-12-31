"""Minimal ``fcntl`` shim so Home Assistant's test harness can be imported on Windows.

Home Assistant is POSIX-only and the ``pytest_homeassistant_custom_component``
plugin imports ``homeassistant.runner`` at module scope; that module does
``import fcntl`` for a single call, ``fcntl.flock(lock_file.fileno(), LOCK_EX |
LOCK_NB)``, inside the CLI's instance-lock helper. Nothing in this
integration's test path takes that lock, so the shim only has to exist and to
expose the constants its callers reference.

The harness puts this directory on ``PYTHONPATH`` for its own pytest runs on
Windows only. It is not installed and not needed in CI, where the suite runs
on Linux.
"""

from __future__ import annotations

LOCK_SH = 1
LOCK_EX = 2
LOCK_NB = 4
LOCK_UN = 8

F_SETFL = 4
F_GETFL = 3


def flock(fd: int, operation: int) -> None:  # noqa: ARG001
    """Pretend the lock was taken; the tests never rely on it."""
    return None


def lockf(fd: int, cmd: int, len: int = 0, start: int = 0, whence: int = 0) -> None:  # noqa: ARG001
    """Pretend the lock was taken; the tests never rely on it."""
    return None


def fcntl(fd: int, cmd: int, arg: int = 0) -> int:  # noqa: ARG001
    """Return success; the tests never rely on the result."""
    return 0


def ioctl(fd: int, request: int, arg: int = 0, mutate_flag: bool = True) -> int:  # noqa: ARG001
    """Return success; the tests never rely on the result."""
    return 0
