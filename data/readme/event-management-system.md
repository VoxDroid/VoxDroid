<div align="center">
  <img width="160" src="assets/icon/EMS_Icon.png" alt="EMS Logo">
  <h1>EMS — Event Management System</h1>
  <p>Open-source PHP event scheduling, conflict-checked facility management, RBAC, and interactive calendar platform.</p>
  <p>
    <a href="https://voxdroid.github.io/Event-Management-System/">Live Showcase</a>
    &middot;
    <a href="https://github.com/VoxDroid/Event-Management-System/releases">Releases</a>
    &middot;
    <a href="CHANGELOG.md">Changelog</a>
    &middot;
    <a href="LICENSE">MIT License</a>
  </p>
</div>

## Overview

**EMS v2.2.2** keeps its lightweight, zero-framework **PHP 8.2+ / PDO (SQLite, MySQL, PostgreSQL) / Apache & Nginx** stack while delivering end-to-end security hardening, RFC 5545 iCalendar compliance, WCAG AA / 1.4.11 accessibility, and 100% PCOV test coverage:

- **Apple HIG Neutral UI & Accessibility:** Self-hosted **JetBrainsMono Nerd Font**, frosted translucent glass navigation, three WCAG AA monochrome themes (`Graphite` Obsidian, `Paper` Alabaster, `Nordic` Titanium), global `:focus-visible` outlines, `forced-colors` support, `prefers-reduced-motion` compliance, skip-to-content navigation, zero emojis, and zero Bootstrap/jQuery bloat.
- **Studio-Lit 3D & Precision Blender Iconography:** 3D satin-aluminum hexagonal emblem with brushed titanium outline ring plus 18 optically centered, continuous-spline SF-Symbols-grade in-app icons rendered reproducibly via `scripts/blender/render_icons.py` using the in-repo reference asset.
- **Conflict-Free Facility Scheduling:** Transactional server-side overlap checks with explicit status state-machine enforcement (`pending -> active/denied`, `active -> ongoing/denied/completed`, `ongoing -> completed`) and real-time `/api/conflict` validation.
- **Interactive Calendar & RFC 5545 iCal Export:** Month grid with midnight-safe half-open boundaries and compliant `.ics` export (`/calendar.ics`) with UTC `DTSTART`/`DTEND`, mandatory `DTSTAMP`, backslash-first escaping, and UTF-8-safe 75-octet line folding.
- **Defense-in-Depth Security:** Constant-time login verification, SHA-256 hashed password reset tokens with uniform out-of-band `/recover` responses, CSRF token rotation on authentication and `POST`-only admin mutations/backups, `current_password` re-authentication on profile updates, strict CSP (`object-src 'none'`, zero inline styles/scripts), `Permissions-Policy`, `COOP`, HSTS, and strict `.env` / SQLite path validation.
- **100% Line, Method & Class Coverage:** 25 PHPUnit 11 tests (1,421 assertions) running in randomized order (`executionOrder="random"`, `UTC`) covering 100.00% of `src/` classes, methods, and lines via PCOV, including SQLi/wildcard/XSS tests and a 500-event scheduling stress test.

## Screenshots

| Event Operations (Graphite) | Facility Calendar (Paper) | Administration Console (Nordic) |
| :---: | :---: | :---: |
| ![Dashboard Graphite](assets/preview/dashboard_graphite.png) | ![Calendar Paper](assets/preview/calendar_paper.png) | ![Admin Nordic](assets/preview/admin_nordic.png) |

## Directory Structure

```text
Event-Management-System/
├── bin/ems                     # CLI utility (init [--seed-demo], sync, backup, stats)
├── config/app.php              # Environment-driven configuration loader & validator
├── database/migrations/        # Portable SQLite / MySQL / PostgreSQL schema reference
├── public/                     # Web root (index.php, .htaccess, assets/css, fonts, icons, js)
├── scripts/blender/            # Reproducible headless Blender icon pipeline & reference source
├── src/                        # PSR-4 VoxDroid\EMS\ services and HTTP Router (100% covered)
├── templates/                  # Server-rendered PHP views (strict CSP, zero inline styles)
├── tests/                      # PHPUnit 11 unit, integration, security & stress suites
└── assets/                     # Brand icon and 2x Retina preview screenshots
```

## Quick Start

### Prerequisites

- PHP 8.2+ with `pdo_sqlite` (or `pdo_mysql` / `pdo_pgsql`), `mbstring`, `xml`, `json`
- Composer 2.x

### Run Locally (Zero-Config SQLite)

```bash
git clone https://github.com/VoxDroid/Event-Management-System.git
cd Event-Management-System
cp .env.example .env
composer install
php bin/ems init --seed-demo
php -S 127.0.0.1:8080 -t public public/index.php
```

Open `http://127.0.0.1:8080`. Default development accounts (only created when `--seed-demo` is passed in non-production environments):

- **Administrator:** `admin` / `AdminPass!2026`
- **Organizer:** `elena` / `Organizer!2026`

> Never seed demo accounts in production (`APP_ENV=production` rejects `--seed-demo` automatically). Change any development credentials before exposing an instance.

### Production (Apache / Nginx + MySQL or PostgreSQL)

1. Point your virtual host document root to `public/` (`public/.htaccess` enables `mod_rewrite`, disables directory listing/dotfiles, and sets baseline security headers on Apache).
2. Configure `.env` with `APP_ENV=production`, `DB_DRIVER=mysql` or `DB_DRIVER=pgsql`, non-root credentials, and `APP_TRUSTED_PROXIES` if behind a reverse proxy.
3. Run `php bin/ems init` to create tables and secondary indexes idempotently.

## Docker Deployment

Run EMS with zero local PHP setup using the included `Dockerfile` and `docker-compose.yml`:

```bash
# Default zero-config SQLite stack (http://localhost:8080)
docker compose up -d --build

# MySQL 8.4 stack (http://localhost:8081)
MYSQL_PASSWORD=your_strong_pass MYSQL_ROOT_PASSWORD=your_root_pass \
  docker compose --profile mysql up -d --build

# PostgreSQL 16 stack (http://localhost:8082)
POSTGRES_PASSWORD=your_strong_pass \
  docker compose --profile postgres up -d --build
```

The container serves `/var/www/html/public` via hardened Apache (`ServerTokens Prod`, `mod_rewrite`, `mod_headers`), runs `php bin/ems init` on startup, and includes a built-in `/api/health` Docker `HEALTHCHECK`.

## Testing & Verification

```bash
composer lint
composer test
composer test:coverage-gate
```

## Rebuilding Custom Blender Icons

```bash
blender --background --python scripts/blender/render_icons.py
```

## License

Licensed under the [MIT License](LICENSE).
