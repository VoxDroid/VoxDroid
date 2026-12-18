<p align="center">
  <img src="assets/icons/zylthra-256.png" alt="Zylthra v3 Icon" width="128" height="128" />
</p>

<h1 align="center">Zylthra</h1>

<p align="center">
  <strong>Offline-First Hybrid Synthetic Data Studio &amp; CLI</strong><br/>
  Built with Rust, Tauri v2, and Svelte 5 &bull; MIT Licensed
</p>

<p align="center">
  <a href="https://github.com/VoxDroid/Zylthra/actions/workflows/ci.yml"><img src="https://github.com/VoxDroid/Zylthra/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-3.0.0-teal.svg" alt="Version 3.0.0" /></a>
  <a href="https://voxdroid.github.io/Zylthra/"><img src="https://img.shields.io/badge/demo-GitHub%20Pages-2563eb.svg" alt="Live Demo" /></a>
</p>

---

Zylthra v3 is a fast, native desktop workbench and headless CLI for designing schemas, generating reproducible synthetic datasets offline, optionally enriching free-text columns with local or BYOK LLMs, profiling output quality, and exporting atomically to CSV, JSONL, JSON, SQL, or SQLite.

## Why Zylthra v3?

Earlier v2 releases relied on Python/PyQt6 and the `data.mostly.ai` / `datallm` cloud service, which ceased independent operations in March 2026. Zylthra v3 is a ground-up Rust + Tauri v2 rebuild with zero vendor lock-in:

- **100% Offline-First Core**: Deterministic, statistical, pattern, and computed generators run natively in Rust with seeded `ChaCha8Rng` reproducibility — zero network calls required.
- **DAG Dependency Waves**: Kahn's topological sort schedules derived and LLM-conditioned columns across deterministic waves with cycle detection, cancellation, and atomic JSONL checkpoint/resume.
- **Optional Hybrid LLM Enrichment**: Auto-detects local **Ollama** and **LM Studio** endpoints or connects to BYOK **OpenAI-compatible**, **Anthropic**, and **Gemini** APIs with structured JSON output, pre-flight token/cost estimation, and strict `NetworkPolicyGuard` (`AirGapped` by default, `LocalOnly`, or `CloudEnabled` with HTTPS + SSRF protection).
- **Zero-Secret Disk Posture**: API keys are stored exclusively in the OS keyring or environment variables — never written to SQLite, schemas, checkpoints, or logs.
- **Safe Multi-Format Exports**: Atomic writes with sanitized filenames and OWASP CSV formula-injection neutralization across CSV, JSONL, JSON, SQL `INSERT`, and SQLite `.db`.
- **Utilitarian Studio UI & Typography**: Three bespoke WCAG-AA themes (`Graphite` dark, `Paper` light, `Nordic` slate), self-hosted **JetBrainsMono Nerd Font** typography across the entire studio and web demo, tabular monospace data grid with built-in single-pass quality profiler, and headless Blender-authored 2D smooth-outline iconography.
- **Clean MIT Licensing**: Zero GPLv3 dependencies.

## Screenshots

| Schema Studio (Graphite Dark) | Data Grid &amp; Quality Profiler (Paper Light) | Provider Hub (Nordic Slate) |
| --- | --- | --- |
| ![Schema Studio](assets/preview/studio_graphite.png) | ![Data Grid](assets/preview/grid_paper.png) | ![Provider Hub](assets/preview/providers_nordic.png) |

## Quick Start

### Desktop App (Development)

```bash
git clone https://github.com/VoxDroid/Zylthra.git
cd Zylthra
npm ci
npm run tauri dev
```

### Headless CLI

```bash
# List built-in starter templates
cargo run -p zylthra-cli -- templates

# Validate a YAML or JSON schema
cargo run -p zylthra-cli -- validate examples/schemas/saas_support_tickets.yaml

# Generate 1,000 deterministic rows to CSV with a JSON quality report
cargo run -p zylthra-cli -- generate examples/schemas/saas_support_tickets.yaml \
  --rows 1000 --seed 42 --format csv --output ./tickets.csv --quality-report ./quality.json

# Quiet headless mode with strict extension inference (csv, jsonl, json, sql, sqlite)
cargo run -p zylthra-cli -- generate examples/schemas/saas_support_tickets.yaml \
  --rows 500 --seed 7 --output ./tickets.jsonl --quiet
```

## Generator Types

| Category | Capabilities |
| --- | --- |
| **Deterministic & Semantic** | `sequence`, `uuid`, `semantic` (`first_name`, `last_name`, `full_name`, `email`, `phone`, `company`, `job_title`, `country`, `city`, `street_address`, `ipv4`, `url`, `currency_code`, `iban`, `sku`) |
| **Statistical** | `uniform`, `normal`, `lognormal`, `exponential`, `poisson`, `weighted_choice`, `boolean_rate`, `date_range`, `datetime_range` (min/max clamp + decimal precision) |
| **Pattern** | ReDoS-proof bounded regex/mask synthesizer (e.g., `TKT-[0-9]{6}`, `[A-Z]{2}-[0-9]{4}`) |
| **Computed** | Sandboxed AST evaluator (`+`, `-`, `*`, `/`, comparisons, `if(cond, a, b)`, `upper`, `lower`, `round`, `concat`, `abs`) over earlier DAG waves |
| **LLM** | Structured-output text synthesis conditioned on any upstream columns via Ollama, LM Studio, OpenAI-compatible, Anthropic, or Gemini |

## Project Structure

```text
Zylthra/
├── crates/
│   ├── zylthra-core/     # Pure Rust synthesis engine, DAG pipeline, security, storage, exporters
│   └── zylthra-cli/      # Standalone headless CLI
├── src-tauri/            # Tauri v2 desktop shell, 18 IPC commands, CSP & capabilities
├── public/fonts/         # Self-hosted JetBrainsMono Nerd Font WOFF2 weights (400–700)
├── src/                  # Svelte 5 + TypeScript 7 + Vite 8 studio UI, tokens.css themes, Blender 2D icons
├── assets/
│   ├── blender/          # Headless Blender 2D smooth-outline icon generator script & sheet
│   ├── icons/            # Multi-size PNG, ICO, ICNS app icons
│   └── preview/          # Studio UI screenshots
└── examples/schemas/     # Ready-to-run v3.0 YAML schema recipes
```

## Migrating from Zylthra v2

Run the CLI migrator on an exported legacy v2 JSON config (`zylthra migrate-v2 legacy_config.json -o migrated.yaml`). Zylthra converts legacy column definitions to Schema v3.0, preserves columns containing `"part"`, and strips any legacy plaintext API keys. You can then apply the resulting `.yaml` recipe in **Project Library -> Portable YAML Recipe**.

## License

Released under the [MIT License](LICENSE).