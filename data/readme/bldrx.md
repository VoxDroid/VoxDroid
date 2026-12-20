<p align="center">
  <img src="assets/logo/logo_256.png" alt="bldrx logo" width="128" height="128" />
</p>

<h1 align="center">bldrx</h1>

<p align="center">
  Deterministic CLI scaffolder for injecting reusable CI/CD, lint, license, and project templates.
</p>

<p align="center">
  <a href="https://voxdroid.github.io/bldrx/">Documentation &amp; Live Simulator</a>
  &middot;
  <a href="https://pypi.org/project/bldrx/">PyPI</a>
  &middot;
  <a href="CHANGELOG.md">Changelog</a>
  &middot;
  <a href="ARCHITECTURE.md">Architecture</a>
</p>

<p align="center">
  <img src="assets/social_preview.png" alt="bldrx v1.0.0 social preview" width="840" />
</p>

## Overview

`bldrx` is a deterministic, CLI-first repository infrastructure manager written in Python 3.11+. It scaffolds new repositories and injects reusable CI/CD workflows, linters, Dockerfiles, GitHub governance files, `AGENTS.md`, and SPDX licenses into existing projects with read-only planning, atomic 4-phase transactional writes, automatic backups, drift detection, and SHA-256 / HMAC-SHA256 integrity manifests.

## Key Capabilities

- **Read-Only Planning & Diffs**: `bldrx preview --diff` computes every create, update, skip, and conflict without touching disk.
- **Transactional Writes & Rollback**: Existing files are snapshotted into `.bldrx/backups/<timestamp>` before mutation and restored automatically if any write fails.
- **Drift Detection for CI**: `bldrx check --diff` compares live repository files against `.bldrx.lock.json` and exits with POSIX code `2` when drift is detected.
- **Six Deterministic Merge Modes**: `overwrite`, `skip`, `append`, `prepend`, `patch`, and comment-aware `marker` blocks with CRLF preservation.
- **Sandboxed Rendering & Security**: Renders Jinja2 templates inside `ImmutableSandboxedEnvironment` with `StrictUndefined`, strict path containment, symlink rejection, safe zip/tar extraction, and opt-in SHA-256 allowlisted plugins.
- **Machine-Readable CLI**: Pass the global `--json` flag before any subcommand (`bldrx --json <command>`) for a single JSON envelope on `stdout` and diagnostics on `stderr`.

## Installation

```bash
pip install bldrx
```

Or install from source in editable mode:

```bash
pip install -e ".[dev]"
```

## Quick Start

```bash
# Initialize .bldrx.toml in a repository
bldrx init . --templates ci-python,github,agents --license MIT

# Preview planned file changes and unified diffs
bldrx preview . --templates ci-python,github,agents --diff

# Apply templates atomically and update .bldrx.lock.json
bldrx inject . --templates ci-python,github,agents --license MIT

# Verify zero drift in CI (exit 0 = clean, exit 2 = drift)
bldrx check . --diff

# Re-sync repository from .bldrx.toml
bldrx sync .
```

## Built-in 2026 Templates

| Template | Category | Description |
| --- | --- | --- |
| `python-cli` | scaffold | Python 3.11+ CLI package with PEP 621 `pyproject.toml`, `ruff`, and `pytest`. |
| `node-api` | scaffold | Node 24 ESM + TypeScript HTTP service with native `node:test`. |
| `react-vite` | scaffold | Vite 6 + React 19 + TypeScript frontend starter (alias: `react-app`). |
| `ci-python` | ci | GitHub Actions workflow with `uv`, `ruff`, `mypy`, and `pytest` (alias: `ci`). |
| `ci-node` | ci | GitHub Actions workflow for Node 24. |
| `ci-go` | ci | GitHub Actions workflow for Go with `go vet` and `-race`. |
| `lint` | quality | ESLint 9 flat config, Prettier, Ruff, and `.editorconfig`. |
| `docker` | infra | Multi-stage non-root Python `Dockerfile` and `.dockerignore`. |
| `github` | governance | `CODEOWNERS`, PR template, Dependabot, `SECURITY.md`, and YAML issue forms. |
| `agents` | governance | Standardized `AGENTS.md` merged cleanly via marker blocks. |
| `example-template` | example | Minimal custom template starter with `template.toml`. |

All 15 full SPDX license templates (`MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `GPL-2.0`, `GPL-3.0`, `LGPL-3.0`, `AGPL-3.0`, `MPL-2.0`, `ISC`, `EPL-2.0`, `Boost-1.0`, `Artistic-2.0`, `CC0-1.0`, `UNLICENSE`) are bundled and selectable via `--license`.

## Quality & Verification

```bash
ruff check bldrx tests scripts
ruff format --check bldrx tests scripts
mypy bldrx
python3 scripts/ci_validate_templates.py
pytest --cov=bldrx --cov-branch --cov-report=json:coverage.json --cov-report=lcov:coverage.lcov
python3 scripts/verify_coverage.py
```

`bldrx` enforces exact **100.00% Line, Branch, Region, and Function coverage** with zero `# pragma: no cover`, `# type: ignore`, or `# noqa` exemptions.

## License

MIT License — see [LICENSE](LICENSE).
