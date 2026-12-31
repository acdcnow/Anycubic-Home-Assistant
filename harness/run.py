#!/usr/bin/env python3
"""Whole-integration test harness for the Anycubic Cloud integration.

Runs the same gate as the repository's ``Tests`` GitHub workflow from one
command, on Linux, macOS and Windows:

* ``ruff check custom_components tests``
* ``ruff format --check tests``
* ``mypy custom_components/anycubic_cloud``
* the frontend entity-resolver test (if Node.js is available)
* ``pytest tests`` with coverage, using the captured Kobra S1 + ACE Pro payload
  and the real Anycubic API client (``tests/fixtures/printer_kobra_s1.json``)

The first run creates ``.venv-test`` in the repository root and installs the
test dependencies plus exactly the packages ``manifest.json`` pins; later runs
reuse it. On Windows the harness adds two shims that the POSIX-only Home
Assistant test plugin needs (``harness/windows/fcntl.py`` and
``harness/pytest_windows_plugin.py``); nothing in the repository's own test
code changes.

Usage::

    python harness/run.py                      # full gate
    python harness/run.py --skip-install       # reuse the existing .venv-test
    python harness/run.py --install-only       # only create/refresh the venv
    python harness/run.py --quick              # pytest only, no coverage
    python harness/run.py pytest tests/test_init.py -q
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HARNESS_DIR = ROOT / "harness"
DEFAULT_VENV = ROOT / ".venv-test"
MANIFEST = ROOT / "custom_components" / "anycubic_cloud" / "manifest.json"


def venv_python(venv: Path) -> Path:
    """Return the Python executable inside *venv* for this platform."""
    if os.name == "nt":
        return venv / "Scripts" / "python.exe"
    return venv / "bin" / "python"


def harness_env() -> dict[str, str]:
    """Environment for subprocesses: UTF-8 output and, on Windows, POSIX shims."""
    env = dict(os.environ)
    env["PYTHONIOENCODING"] = "utf-8"
    # Tests read translation JSON without passing an encoding; on Windows the
    # default is the ANSI code page (cp1252), which fails on UTF-8 characters.
    env["PYTHONUTF8"] = "1"
    if os.name == "nt":
        extra = [str(HARNESS_DIR / "windows"), str(HARNESS_DIR)]
        existing = env.get("PYTHONPATH")
        if existing:
            extra.append(existing)
        env["PYTHONPATH"] = os.pathsep.join(extra)
    return env


def run(cmd: list[str], *, cwd: Path = ROOT) -> None:
    """Print and run *cmd*, stopping the harness if it fails."""
    print("+ " + " ".join(str(part) for part in cmd), flush=True)
    completed = subprocess.run(cmd, cwd=cwd, env=harness_env(), check=False, text=True)
    if completed.returncode != 0:
        raise SystemExit(completed.returncode)


def manifest_requirements() -> list[str]:
    """The packages Home Assistant installs for this integration."""
    data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    return list(data.get("requirements", []))


def find_python(explicit: Path | None) -> str:
    """Pick the interpreter used to create the test venv.

    Defaults to the interpreter running this script. Pass ``--python`` to pin
    another one (CI runs the gate on Python 3.13, where pip resolves Home
    Assistant 2026.2.x; Python 3.14 resolves 2026.10.x).
    """
    return str(explicit) if explicit is not None else sys.executable


def ensure_venv(venv: Path, *, skip_install: bool, base_python: str) -> Path:
    """Create the test venv if needed and install the test dependencies."""
    python = venv_python(venv)
    if not python.exists():
        print(f"Creating test virtualenv at {venv} using {base_python}")
        run([base_python, "-m", "venv", str(venv)])

    if skip_install:
        return python

    print("Installing test dependencies (same set as .github/workflows/tests.yaml)")
    run([str(python), "-m", "pip", "install", "--upgrade", "pip"])
    run([str(python), "-m", "pip", "install", "-r", str(ROOT / "requirements_test.txt")])
    requirements = manifest_requirements()
    if requirements:
        run([str(python), "-m", "pip", "install", *requirements])
    run([str(python), "-m", "pip", "install", "home-assistant-frontend"])
    return python


def pytest_command(python: Path, extra: list[str], *, coverage: bool) -> list[str]:
    """Build the pytest invocation, adding the Windows socket plugin on Windows."""
    cmd = [str(python), "-m", "pytest"]
    if os.name == "nt":
        cmd += ["-p", "pytest_windows_plugin"]
    if coverage:
        cmd += [
            "--cov=custom_components.anycubic_cloud",
            "--cov-report=term-missing",
            "--cov-fail-under=95",
        ]
    cmd += extra
    return cmd


def installed_homeassistant(python: Path) -> tuple[int, ...] | None:
    """Return the installed Home Assistant version as numbers, or None."""
    code = "from importlib.metadata import version; print(version('homeassistant'))"
    result = subprocess.run([str(python), "-c", code], capture_output=True, text=True, check=False)
    if result.returncode != 0:
        return None
    numbers: list[int] = []
    for part in result.stdout.strip().split("."):
        digits = "".join(character for character in part if character.isdigit())
        if not digits:
            break
        numbers.append(int(digits))
    return tuple(numbers) or None


def mypy_is_compatible(python: Path) -> bool:
    """Whether upstream's code satisfies the installed Home Assistant type hints.

    CI (Python 3.13) resolves Home Assistant 2026.2.x, whose schemas are
    voluptuous. Python 3.14 resolves 2026.10.x, which moved schemas to
    probatio and dropped the ``via_device`` DeviceInfo key; the upstream code
    has 13 pre-existing mypy errors against those stubs that this harness is
    not meant to rewrite. With such a Home Assistant the step is skipped with a
    note unless ``--mypy`` asks for it explicitly.
    """
    version = installed_homeassistant(python)
    if version is None:
        return False
    return version < (2026, 10)


def run_lint(python: Path, *, run_mypy: bool) -> None:
    """Run the linters and, when compatible, the strict type check as CI does."""
    run([str(python), "-m", "ruff", "check", "custom_components", "tests", "harness"])
    run([str(python), "-m", "ruff", "format", "--check", "tests", "harness"])
    if not run_mypy:
        print(
            "Skipping mypy: Home Assistant 2026.10+ moved schemas to probatio and "
            "upstream's typing has 13 pre-existing errors against it. Use Python 3.13 "
            "(CI's interpreter) or --mypy to run it anyway."
        )
        return
    run([str(python), "-m", "mypy", "custom_components/anycubic_cloud"])


def run_frontend_resolver() -> None:
    """Run the frontend's entity-resolver test if Node.js is installed."""
    npx = shutil.which("npx")
    node = shutil.which("node")
    if not npx or not node:
        print("Skipping frontend entity-resolver test: node/npx not on PATH")
        return

    frontend = ROOT / "frontend_panel"
    run(
        [
            npx,
            "--yes",
            "esbuild",
            "src/helpers.ts",
            "--bundle",
            "--format=esm",
            "--alias:date-fns=./test/stubs/date-fns.js",
            "--outfile=test/.build/helpers.js",
            "--log-level=error",
        ],
        cwd=frontend,
    )
    run([node, "test/entity-resolver.mjs"], cwd=frontend)


def run_pytest(python: Path, extra: list[str], *, coverage: bool) -> int:
    """Run pytest and return its exit code."""
    completed = subprocess.run(
        pytest_command(python, extra, coverage=coverage),
        cwd=ROOT,
        env=harness_env(),
        check=False,
    )
    return completed.returncode


def main(argv: list[str] | None = None) -> int:
    """Entry point."""
    argv = list(sys.argv[1:] if argv is None else argv)

    # `run.py pytest <pytest args...>` runs pytest alone, with arguments passed through.
    if argv and argv[0] == "pytest":
        skip_install = "--skip-install" in argv
        pytest_args = [arg for arg in argv[1:] if arg != "--skip-install"]
        python = ensure_venv(DEFAULT_VENV, skip_install=skip_install, base_python=find_python(None))
        return run_pytest(python, pytest_args, coverage=False)

    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--venv", type=Path, default=DEFAULT_VENV, help="test virtualenv directory")
    parser.add_argument("--python", type=Path, default=None, help="interpreter used to create the venv")
    parser.add_argument("--skip-install", action="store_true", help="do not create/refresh the virtualenv")
    parser.add_argument("--install-only", action="store_true", help="install dependencies and exit")
    parser.add_argument("--quick", action="store_true", help="pytest only, without coverage or linters")
    parser.add_argument("--no-frontend", action="store_true", help="skip the frontend entity-resolver test")
    parser.add_argument("--mypy", action="store_true", help="run mypy even on Home Assistant 2026.10+")
    parser.add_argument("pytest_args", nargs=argparse.REMAINDER, help="extra arguments for pytest")
    args = parser.parse_args(argv)

    python = ensure_venv(args.venv, skip_install=args.skip_install, base_python=find_python(args.python))
    if args.install_only:
        return 0

    extra = list(args.pytest_args)
    if extra and extra[0] == "--":
        extra = extra[1:]

    if not args.quick:
        run_lint(python, run_mypy=args.mypy or mypy_is_compatible(python))
        if not args.no_frontend:
            run_frontend_resolver()

    return run_pytest(python, extra or ["tests"], coverage=not args.quick)


if __name__ == "__main__":
    raise SystemExit(main())
