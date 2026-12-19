<p align="center">
  <img src="assets/social_preview.png" alt="krnr v2.0.0 — Local-first command set registry, runner, and Bubble Tea TUI workbench" width="100%">
</p>

<p align="center">
  <a href="https://github.com/VoxDroid/krnr/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/VoxDroid/krnr/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI" alt="CI Status"></a>
  <a href="https://voxdroid.github.io/krnr/"><img src="https://img.shields.io/badge/Docs-GitHub%20Pages-F59E0B?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages Docs"></a>
  <a href="https://github.com/VoxDroid/krnr/releases"><img src="https://img.shields.io/badge/Version-v2.0.0-111827?style=for-the-badge&logo=go&logoColor=00ADD8" alt="Version v2.0.0"></a>
  <img src="https://img.shields.io/badge/Go-1.25.5-00ADD8?style=for-the-badge&logo=go&logoColor=white" alt="Go 1.25.5">
  <a href="https://goreportcard.com/report/github.com/VoxDroid/krnr"><img src="https://goreportcard.com/badge/github.com/VoxDroid/krnr?style=for-the-badge" alt="Go Report Card"></a>
  <img src="https://img.shields.io/badge/Coverage-100%25%20L%2FB%2FR%2FF-10B981?style=for-the-badge&logo=go&logoColor=white" alt="100% Line, Branch, Region, and Function Coverage">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-3B82F6?style=for-the-badge" alt="MIT License"></a>
</p>

# krnr

**krnr** is a local-first, zero-CGO Go CLI and interactive Bubble Tea TUI workbench for saving, tagging, versioning, parameterizing, and safely executing reusable shell command sets backed by SQLite WAL.

Version **2.0.0** rebuilds both the core engine and the TUI from the ground up with strict finite-state UI architecture, enforced SQLite foreign keys, expanded destructive-command guardrails, mandatory confirmation modals, a flat 2D outlined vector icon, interactive GitHub Pages documentation, and **100.00% line, branch, region, and function coverage** across every package.

## Live Documentation

Explore the interactive Command & Parameter Lab, searchable 23-command CLI reference, TUI tour, and architecture diagrams at **[voxdroid.github.io/krnr](https://voxdroid.github.io/krnr/)**.

## Highlights in v2.0.0

- **Rebuilt 10-Mode Finite-State Bubble Tea TUI (`cmd/tui/ui`)**: Replaces legacy boolean-flag sprawl with a deterministic workbench (`Browse`, `Filter`, `Editor`, `Params`, `Run`, `Versions`, `Menu`, `MenuInput`, `Confirm`, `Help`) featuring Carbon Amber and High Contrast themes, inline `{{param}}` prompting, live stdin piping, and mandatory `[y/N]` confirmation modals on every destructive action.
- **Hardened SQLite Core (`internal/db`, `internal/registry`)**: Enables `PRAGMA foreign_keys = ON`, WAL checkpointing, atomic metadata+command updates with single-snapshot versioning, cascading deletes (fixing orphaned tag/version rows), and `0700` data directory permissions.
- **Safety & Sanitization (`internal/security`, `internal/executor`, `internal/tui/sanitize`)**: Blocks destructive shell patterns (`rm -rf /`, `rm -fr /`, `rm -rf ~`, `chmod -R 777 /`, `curl|bash`, `wget|sh`, `mkfs`, `dd` (`if=`/`of=/dev/`), `apt-get remove`, `yum remove`, `wipefs`, fork bombs) unless explicitly overridden with `--force`, strips CSI/OSC/DCS escape sequences with bounded memory caps, and supports `env:VAR` parameter injection.
- **Portable Export & Conflict-Safe Import (`internal/exporter`, `internal/importer`)**: Full authorship + tag export/import parity, SQLite header integrity validation before DB overwrite, and four conflict policies (`rename`, `skip`, `overwrite`, `merge --dedupe`).
- **100.00% Go + LCOV Coverage & Modern CI/CD**: Race-tested across all 20 statement packages at 100.00% line, branch, region, and function coverage (plus Go Report Card A+ `gofmt -s`, `go vet`, and `gocyclo <= 15`), gated on every push and pull request.

## TUI & CLI In Action

### Interactive Bubble Tea TUI (`krnr tui`)

<p align="center">
  <img src="assets/gif/krnr-tui.gif" alt="krnr v2.0.0 Bubble Tea TUI walkthrough" width="92%">
</p>

### CLI Workflow (`krnr save`, `tag`, `list`, `run`, `history`)

<p align="center">
  <img src="assets/gif/krnr-cli.gif" alt="krnr v2.0.0 CLI workflow" width="92%">
</p>

### Rebuilt v2.0.0 TUI Screens

| Split Workbench | Atomic Command Set Editor |
| :---: | :---: |
| ![Split Workbench](assets/screenshots/tui-workbench.png) | ![Atomic Editor](assets/screenshots/tui-editor.png) |
| **Live Streaming Console** | **Version History & Confirmed Rollback** |
| ![Live Runner](assets/screenshots/tui-runner.png) | ![Version History](assets/screenshots/tui-versions.png) |

## Quickstart

### Install

```bash
go install github.com/VoxDroid/krnr@latest
krnr version
```

Optional user-bin installation and PATH setup:

```bash
krnr install --user --add-to-path
krnr status
```

### Core CLI Commands

```bash
# Configure optional author metadata stored atomically in whoami.json
krnr whoami set -n "Your Name" -e "you@example.com"

# Save a parameterized command set
krnr save deploy-prod \
  -d "Build, test, and deploy container" \
  -c "go test -race ./..." \
  -c "docker build -t app:{{tag}} ." \
  -c "kubectl set image deploy/api api=app:{{tag}} -n {{env}}"

# Tag and search (supports substring, #tag, and --fuzzy)
krnr tag add deploy-prod ops
krnr list --tag ops
krnr describe deploy-prod

# Preview with dry-run, then execute with parameter substitution (or env:VAR)
krnr run deploy-prod --param tag=v2.0.0 --param env=prod --dry-run
krnr run deploy-prod --param tag=v2.0.0 --param env=env:DEPLOY_ENV --confirm

# Inspect version history and roll back safely
krnr history deploy-prod
krnr rollback deploy-prod --version 1

# Export / Import single sets or full SQLite database
krnr export set deploy-prod --dst deploy-prod.db
krnr import set deploy-prod.db --on-conflict merge --dedupe
krnr export db --dst krnr-backup.db
krnr import db krnr-backup.db --overwrite

# Launch the interactive Bubble Tea TUI workbench
krnr tui
krnr tui --theme high-contrast
```

## Technical Architecture

krnr follows a clean four-layer architecture separating CLI/TUI presentation from domain logic and SQLite persistence. See [ARCHITECTURE.md](ARCHITECTURE.md) for full schema, state machine, and security specifications.

```text
+-------------------------------------------------------------------------+
|  Layer 1: Entrypoints & Presentation                                    |
|  main.go  |  cmd/ (18 top-level (23 runnable) Cobra commands)  |  cmd/tui/ui/ (10-mode FSM TUI) |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|  Layer 2: Framework-Agnostic Model & Adapters                           |
|  internal/tui/model (UIModel + Mutex)  |  internal/tui/adapters         |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|  Layer 3: Core Domain Services (100.0% Go + 100.00% LCOV Coverage)      |
|  db | registry | executor | security | exporter | importer | install    |
|  user | recorder | nameutil | config | version | release | sanitize     |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|  Layer 4: Persistence & OS Runtime                                      |
|  modernc.org/sqlite (WAL + PRAGMA foreign_keys=ON) | 0700 KRNR_HOME     |
+-------------------------------------------------------------------------+
```

## Development & 100% Coverage Gate

```bash
git clone https://github.com/VoxDroid/krnr.git
cd krnr

# Run race-enabled tests and generate Go coverprofile
go test -race -covermode=atomic -coverprofile=coverage.out ./...

# Enforce 100.00% LCOV line coverage
python3 scripts/cov2lcov.py coverage.out coverage.lcov --min-pct 100.0

# Static analysis
go vet ./...

# Build with embedded version metadata
make build
```

## Project Links

- Documentation Portal: [voxdroid.github.io/krnr](https://voxdroid.github.io/krnr/)
- Architecture Guide: [ARCHITECTURE.md](ARCHITECTURE.md)
- Changelog: [CHANGELOG.md](CHANGELOG.md)
- Contributing Guide: [CONTRIBUTING.md](CONTRIBUTING.md)
- Security Policy: [SECURITY.md](SECURITY.md)
- Support: [SUPPORT.md](SUPPORT.md)
- Code of Conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## License

MIT License — see [LICENSE](LICENSE).
