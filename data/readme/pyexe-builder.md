# PyExe-Builder

<p align="center">
  <img src="docs/assets/social_preview.png" alt="PyExe-Builder — PyQt6 Desktop Workbench and Headless CLI for PyInstaller 6+" width="100%" />
</p>

<p align="center">
  <strong>Precision PyQt6 desktop workbench and headless CLI for compiling Python scripts into standalone executables with PyInstaller 6+.</strong>
</p>

<p align="center">
  <a href="https://github.com/VoxDroid/PyExe-Builder/actions/workflows/ci.yml"><img src="https://github.com/VoxDroid/PyExe-Builder/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/VoxDroid/PyExe-Builder/releases/tag/v2.1.0"><img src="https://img.shields.io/badge/release-v2.1.0-AD4318" alt="Release v2.1.0" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-161614" alt="MIT License" /></a>
  <a href="https://voxdroid.github.io/PyExe-Builder/"><img src="https://img.shields.io/badge/docs-GitHub%20Pages-4F4D46" alt="GitHub Pages" /></a>
</p>

---

## Overview

PyExe-Builder v2.1.0 is a ground-up PyQt6 workbench and headless CLI for PyInstaller 6+ targeting Python 3.11–3.13 across Windows, macOS, and Linux.

- **2D Outlined Iconography**: Crisp 2D outlined vector SVGs, HiDPI PNGs, and multi-size `.ico` generated reproducibly via `scripts/render_icons.py` (`cairosvg` + `Pillow`), including stateful icons for light/dark themes and interactive button states.
- **Reusable JSON Build Profiles & Headless CLI**: Save and load versioned JSON build profiles (`schema_version: 1`), drag-and-drop scripts/icons/profiles into the workbench, and run deterministic `--version`, `--dry-run <profile.json>`, or `--build <profile.json>` builds via `pyexe-builder-cli` or `python -m pyexe_builder` in CI pipelines.
- **Full PyInstaller 6+ Coverage**: Supports `--onefile` / `--onedir`, `--windowed` / `--console`, `--uac-admin`, `--clean`, `--strip`, `--noupx` / `--upx-dir`, `--debug`, `--icon`, `--disable-windowed-traceback`, `--hidden-import`, `--collect-all`, `--exclude-module`, `--runtime-hook`, `--splash`, custom `--workpath` / `--specpath`, `--add-data` / `--add-binary`, and Windows `VSVersionInfo` metadata (including Product Name and Legal Trademarks).
- **Zero Shell Injection & Hardened Execution**: Commands are built as strict `argv` vectors and executed via `subprocess.Popen` without `shell=True`, with sanitized subprocess environments (`PYTHONSAFEPATH=1`, stripped `PYTHONPATH`/`LD_PRELOAD`/`PIP_*`), UNC/null-byte/symlink protections, and non-blocking process-group cancellation.
- **WCAG 2.1 AA Themes & 7-Language Localization**: Drafting Paper (Light) and Graphite Bench (Dark) themes with self-hosted JetBrainsMono Nerd Font, keyboard focus rings, and 7 localized UI languages (`English`, `Español`, `Français`, `Deutsch`, `日本語`, `한국어`, `Filipino`).
- **100% Line & Branch Test Coverage**: Enforced across the entire `pyexe_builder` package in CI on Ubuntu, Windows, and macOS.

## Workbench Preview

| Drafting Paper (Light) | Graphite Bench (Dark) |
| :---: | :---: |
| ![Drafting Paper Light Theme](docs/assets/ui_light.png) | ![Graphite Bench Dark Theme](docs/assets/ui_dark.png) |

## Quick Start

### Install from source

```bash
git clone https://github.com/VoxDroid/PyExe-Builder.git
cd PyExe-Builder
pip install -e .
```

> **Linux Qt Prerequisite:** On headless or minimal Ubuntu/Debian systems, install the PyQt6 runtime libraries first:
> `sudo apt-get install -y --no-install-recommends libegl1 libgl1 libxkbcommon0 libdbus-1-3 libxcb-cursor0`

### Launch desktop workbench or headless CLI

```bash
# Desktop GUI
pyexe-builder

# Headless CLI (CI / automation)
pyexe-builder-cli --version
pyexe-builder-cli --dry-run pyexe-profile.json
pyexe-builder-cli --build pyexe-profile.json

# Or via Python module / bootstrap launcher
python -m pyexe_builder
python start.py
```

**CLI Exit Codes & Notes:** `0` = success, `1` = build/I/O error, `2` = profile or validation error, `130` = interrupted by user. In headless `--build` mode, `auto_deps` is ignored intentionally; install `requirements.txt` explicitly in your CI step before invoking `--build`.

**Workbench Shortcuts:** `Ctrl+B` (Build), `Esc` (Cancel), `Ctrl+S` (Save Profile), `Ctrl+O` (Load Profile), `Ctrl+Shift+C` (Copy Command).

## Development & Verification

```bash
pip install -e ".[dev]"
ruff check src tests scripts app.py start.py
mypy src tests
QT_QPA_PLATFORM=offscreen pytest --cov --cov-report=term-missing
```

### Regenerating 2D Outlined Icons

```bash
pip install -e ".[icons]"
python scripts/render_icons.py
```

## License

MIT License — see [LICENSE](LICENSE).
