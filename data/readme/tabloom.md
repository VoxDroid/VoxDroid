<h1 align="center">Tabloom</h1>

<p align="center">
  <img src="src-tauri/icons/icon.png" alt="Tabloom Logo" width="160" />
</p>

<p align="center">
  <strong>Lightweight, high-concurrency tab and browser automation tool</strong><br />
  Built with <strong>Rust, Tauri v2, and Svelte 5</strong> to run <strong>100x+ pooled CDP tabs</strong> or <strong>1,000+ async HTTP tasks</strong> with proxy rotation, resource blocking, action recipes, and live telemetry guardrails across Windows, macOS, Linux, Android, and headless VPS CLI.
</p>

<p align="center">
  <a href="https://github.com/VoxDroid/Tabloom/actions/workflows/ci-v2.yml">
    <img src="https://github.com/VoxDroid/Tabloom/actions/workflows/ci-v2.yml/badge.svg?branch=main" alt="Tabloom v2 CI" />
  </a>
  <a href="https://github.com/VoxDroid/Tabloom/releases/latest">
    <img src="https://img.shields.io/github/v/release/VoxDroid/Tabloom?label=latest&color=38bdf8" alt="Latest Release" />
  </a>
  <a href="https://github.com/VoxDroid/Tabloom/actions/workflows/ci-v2.yml">
    <img src="https://img.shields.io/badge/coverage-100%25%20Rust%20%26%20Svelte-22c55e" alt="100% Test Coverage" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/VoxDroid/Tabloom?color=f59e0b" alt="MIT License" />
  </a>
</p>

---

## Table of Contents

- [What Tabloom Does](#what-tabloom-does)
- [3-Tier Rust Async Engine](#3-tier-rust-async-engine)
- [Workspaces, Themes & Localization](#workspaces-themes--localization)
- [Installation & Downloads](#installation--downloads)
- [Headless VPS CLI (`tabloom-cli`)](#headless-vps-cli-tabloom-cli)
- [Upgrading from Advanced Tab Manager (v1)](#upgrading-from-advanced-tab-manager-v1)
- [Repository Structure](#repository-structure)
- [Development, Building & Testing](#development-building--testing)
- [Contributing, Security & Support](#contributing-security--support)
- [License](#license)

---

## What Tabloom Does

Tabloom (formerly *Advanced Tab Manager*) automates repetitive browser and web tasks at scale without the RAM and CPU overhead of spawning dozens of separate Selenium/ChromeDriver instances.

| Capability | Legacy v1 (Retired) | Tabloom v2 (Latest) |
| :--- | :--- | :--- |
| **Stack** | Python + PyQt6 + Selenium | **Rust (`tokio`) + Tauri v2 + Svelte 5** |
| **Concurrency** | ~10 browser instances | **100x+ pooled CDP tabs** / **1,000+ HTTP Turbo workers** |
| **Browser Protocol** | Selenium + ChromeDriver binaries | Direct WebSocket **CDP** (`tokio-tungstenite`) & async **HTTP** (`reqwest`) |
| **Platforms** | Windows, macOS, Linux | **Windows, macOS, Linux, Android (APK), Headless VPS CLI** |
| **Resource Control** | Manual monitoring | Live `sysinfo` telemetry + CPU/RAM concurrency guardrail recommendations |
| **Test Coverage** | Partial unit tests | **100% Rust line coverage** (`tabloom-core`/`tabloom-cli`) + **100% `src/lib/*`** lines/functions/statements (`>=95%` branches) & `>=80%` `src/App.svelte` |

---

## 3-Tier Rust Async Engine

The core engine (`crates/tabloom-core`) is decoupled from the UI so the exact same engine powers the desktop app, Android app, and headless VPS CLI:

1. **`http_turbo` (HTTP Turbo — `reqwest` + `tokio`)**
   - Pure async Rust worker pool with zero browser overhead, singleflight TTL DNS caching, bounded socket concurrency, pooled HTTP/1.1 fallback, HTTP/2 keep-alive tuning, `Retry-After` backoff (`429`/`502`/`503`/`504`, capped at `30s`), and bounded response draining (`512 KiB` on Android / `1 MiB` on desktop, `1,500 ms` drain timeout).
   - Designed for high-volume page pings, endpoint checks, cache warming, and 1,000+ concurrent refresh cycles at minimal memory usage.
2. **`pooled_cdp` (Pooled CDP — `tokio-tungstenite`)**
   - Connects directly to Chromium's DevTools WebSocket endpoint—no ChromeDriver required.
   - Multiplexes isolated `BrowserContext` sessions inside a shared browser process for 100+ concurrent tabs with handshake/response timeouts.
   - Supports built-in resource blocking (`Network.setBlockedURLs` for images, media, fonts, stylesheets, trackers), custom User-Agent overrides, proxy pool rotation, and no-code action recipes.
3. **`dedicated_window` (Dedicated Window / Remote CDP Bridge)**
   - Classic one-browser-per-instance desktop workflow when full window visibility is needed.
   - On **Android**, operates as a **Remote CDP Bridge** (`ws://` / `wss://`), letting you control a desktop or VPS Chromium pool from mobile.

### Automation & Safety Controls
- **Telemetry & Guardrails**: Continuously monitors host CPU and memory via `sysinfo`, evaluates resource guardrails (`evaluate_guardrails` returning `ThrottleDecision`: `allow`, `throttle_ram`, `throttle_cpu`), and surfaces live throttle warnings when thresholds are exceeded.
- **Proxy Pool Rotation**: Supports `round_robin`, `random`, and `sticky_per_worker` rotation strategies with URI validation and automatic credential redaction in logs and worker snapshots.
- **No-Code Action Recipes**: Composable per-cycle steps (`wait_ms`, `scroll_y`, `click_selector`, `assert_text`).
- **Chromium Flags**: Full support for all 9 flags (`headless`, `disable_gpu`, `incognito`, `disable_extensions`, `start_maximized`, `disable_notifications`, `disable_web_security`, `no_sandbox`, `disable_dev_shm`) plus custom `extra_args`.
- **Ring-Buffer Logger**: Bounded, lock-safe log ring buffer with level filtering, credential redaction, and plain-text export.

---

## Workspaces, Themes & Localization

- **7 Workspaces**:
  - **Deck**: Launch, pause, resume, and emergency-stop active runs with live worker throughput.
  - **Profiles**: Create, edit, import, export, and switch automation profiles.
  - **Engine**: Select `http_turbo`, `pooled_cdp`, or `dedicated_window`, configure resource blocking, proxy pools, timing jitter, and Chromium flags.
  - **Telemetry**: Live CPU, RAM, and worker metrics with guardrail threshold configuration.
  - **Logs**: Real-time filterable ring-buffer logs with one-click text export.
  - **Settings**: Theme switcher, language switcher, and v1 JSON settings import.
  - **About**: Platform capabilities, version info, and project links.
- **6 WCAG 2.1 AA Themes**: `dark_navy`, `light_blue`, `dark_green`, `light_green`, `soft_pink`, `soft_lavender` rendered on a unified hairline-divided studio canvas.
- **5 Languages**: English (`en`), Japanese (`ja`), Korean (`ko`), Chinese (`zh`), and Filipino (`fil`).
- **Typography & Icons**: Self-hosted `JetBrainsMono Nerd Font` (`src/lib/assets/fonts/`, strict `'self'` CSP compliant) and 15 flat 2D smooth-outlined inline SVG studio icons (`src/lib/icons.ts`) paired with regenerated desktop, Android, and ICO app icons (`src-tauri/icons/`).

---

## Installation & Downloads

Download the latest binaries and `SHA256SUMS.txt` from [GitHub Releases](https://github.com/VoxDroid/Tabloom/releases/latest):

| Platform | Available Packages |
| :--- | :--- |
| **Windows** | `Tabloom_*_x64_en-US.msi`, `Tabloom_*_x64-setup.exe` |
| **macOS (Universal)** | `Tabloom_*_universal.dmg`, `Tabloom_universal.app.tar.gz` |
| **Linux** | `Tabloom_*_amd64.AppImage`, `Tabloom_*_amd64.deb`, `Tabloom-*-1.x86_64.rpm` |
| **Android (ARM64)** | `Tabloom_*_android-arm64.apk` (API 35, 16 KB page-size aligned, signed v1/v2/v3) |
| **Headless VPS CLI** | `tabloom-cli-linux-x86_64`, `tabloom-cli-macos-arm64`, `tabloom-cli-windows-x86_64.exe` |
| **Checksums** | `SHA256SUMS.txt` (verify with `sha256sum -c SHA256SUMS.txt`) |

> **Note on Code Signing**: Desktop installers (Windows/macOS) are currently unsigned—you may need to allow installation from unidentified developers. The Android APK is self-signed with a persistent release key (v1/v2/v3); enable **Install unknown apps** on your device to sideload it.

---

## Headless VPS CLI (`tabloom-cli`)

Run Tabloom profiles 24/7 on a Linux VPS, macOS server, or Windows machine without a GUI (`Ctrl+C` / `SIGINT` exits `130` and `SIGTERM` exits `143` after graceful engine shutdown):

```bash
# Inspect detected platform, capabilities, and engine defaults
tabloom-cli info

# Run a quick HTTP Turbo workload directly from flags
tabloom-cli run \
  --url https://example.com \
  --concurrency 100 \
  --iterations 5 \
  --interval-ms 500 \
  --timeout-ms 15000

# Run a saved or exported Tabloom profile JSON file (for Pooled CDP, Proxy Pools, or Action Recipes)
tabloom-cli run-profile ./my-profile.json

# Print CLI help or version
tabloom-cli --help
tabloom-cli --version
```

---

## Upgrading from Advanced Tab Manager (v1)

Legacy v1 (*Advanced Tab Manager*) releases have been retired and replaced by Tabloom v2, while settings migration remains built in:
- Open **Settings → Import JSON** in Tabloom v2 and load your existing v1 `settings.json`.
- Legacy numeric theme indices (`0..5`) and language indices (`0..4`) map automatically to v2's `ThemeId` and `Language` values, and all 9 Chromium flags carry over cleanly.

---

## Repository Structure

```text
Tabloom/
├── crates/
│   ├── tabloom-core/         # 3-tier async engine, CDP multiplexer, config, proxies, telemetry, logger
│   └── tabloom-cli/          # Headless VPS CLI runner
├── src-tauri/                # Tauri v2 desktop & Android mobile host, IPC commands, native icons
├── src/
│   ├── App.svelte            # Svelte 5 hairline-canvas interface
│   ├── App.test.ts           # Component & interaction test suite
│   ├── app.css               # UI styles, @font-face declarations & theme tokens
│   └── lib/                  # Typed Tauri IPC bridge, themes, i18n, 2D SVG icons, self-hosted fonts, Vitest suite
├── src/advancedtabmanager/   # Archived legacy v1 source
└── .github/workflows/        # ci-v2.yml (100% coverage gate), release-v2.yml, manual legacy build.yml
```

---

## Development, Building & Testing

### Prerequisites
- **Rust** (`stable` toolchain via `rustup`) + optional `cargo-llvm-cov` for local coverage reports
- **Node.js 20+** and `npm`
- **Linux desktop builds only**:
  ```bash
  sudo apt-get update && sudo apt-get install -y \
    libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
  ```
- **Optional (Android APK builds)**: Java 17, Android SDK (`platform-tools`, `platforms;android-35`, `build-tools;35.0.0`, `ndk;27.2.12479018`), and `rustup target add aarch64-linux-android`

### Local Development & Verification

```bash
# Install frontend dependencies
npm ci

# Run Tauri v2 desktop app in development mode
npm run tauri dev

# Frontend type-check, 100% coverage tests, and production bundle
npm run check
npm run test:coverage
npm run build

# Rust formatting, Clippy (zero warnings), 100x stress tests, and 100% line coverage gate
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
cargo llvm-cov --workspace --summary-only --fail-under-lines 100

# Tauri v2 backend Clippy and unit tests
cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
cargo test --manifest-path src-tauri/Cargo.toml

# Build release desktop installers or headless CLI
npm run tauri build
cargo build --release -p tabloom-cli
```

---

## Contributing, Security & Support

- **Contributing**: See [CONTRIBUTING.md](CONTRIBUTING.md) for branch workflow, Rust/Svelte style standards, and 100% coverage requirements.
- **Changelog**: See [CHANGELOG.md](CHANGELOG.md) for release notes and historical v1.x archive.
- **Security**: See [SECURITY.md](SECURITY.md) for supported versions and responsible vulnerability reporting.
- **Support**: See [SUPPORT.md](SUPPORT.md) or join [GitHub Discussions](https://github.com/VoxDroid/Tabloom/discussions).
- **Code of Conduct**: See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## License

Tabloom is open-source software licensed under the [MIT License](LICENSE).

<p align="center">
  Developed by <a href="https://github.com/VoxDroid">VoxDroid</a> ·
  <a href="https://ko-fi.com/izeno">Support on Ko-fi</a>
</p>
