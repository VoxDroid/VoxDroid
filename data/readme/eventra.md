<p align="center">
  <img src="docs/assets/social_preview.png" alt="Eventra — Organization Event Management System" width="100%">
</p>

<h1 align="center">Eventra</h1>

<p align="center">
  <strong>Open-source, organization-focused event management, venue scheduling, and approval workflow system built on Laravel 13, Filament 5, Livewire, Tailwind CSS 4, Vite 8, and FullCalendar 6.</strong>
</p>

<p align="center">
  <a href="https://voxdroid.github.io/Eventra/">Documentation</a> &middot;
  <a href="docs/ARCHITECTURE.md">Architecture</a> &middot;
  <a href="docs/INSTALLATION.md">Installation</a> &middot;
  <a href="docs/DEPLOYMENT.md">Deployment</a> &middot;
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## Overview

Eventra unifies organization event submissions, conflict-checked venue bookings, attendee registration, community discussions, and role-based moderation in a crisp **Architectural Hairline-Canvas** interface powered by self-hosted **JetBrainsMono Nerd Font** with synchronized Light and Dark themes.

## Key Features

- **Multi-Step Event Submission Wizard**: Livewire `EventSubmissionWizard` with future-date validation, custom time controls, banner uploads via Spatie MediaLibrary, and automatic organization resolution.
- **Automated Venue Conflict Detection**: `VenueConflictService` blocks overlapping approved and pending bookings on shared venues, including open-ended schedules and edit exclusions.
- **Approval & Moderation Pipeline**: `EventService` manages `pending -> approved | denied | cancelled` transitions with denial reasons, queued email/database notifications, and Spatie Activity Log audit trails.
- **Interactive FullCalendar 6 Schedule**: Month, week, and list views backed by `/calendar/events` with category color badges, organizer pending-event visibility, and modal previews for signed-in users.
- **Attendee Registration & Roster Management**: Capacity-aware registration (`EventRegistration`), check-in attendance tracking (`EventAttendeeList`), and scheduled 24-hour reminders (`events:send-reminders`).
- **Threaded Discussions & Reactions**: Moderated nested comments (`EventComments`), profanity filtering, and rate-limited event reactions (`EventReactions`).
- **Filament 5 Admin Panel & Shield RBAC**: 7 resources (plus Shield `RoleResource`), 7 analytics widgets, streaming CSV reports (`Reports`), and a Super Admin `Settings` console with driver-aware SQLite/MySQL SQL export, confirmation-gated import/reset, maintenance mode controls, and whitelisted Artisan maintenance actions.
- **100% Coverage Quality Gate**: Enforces **100.00% Line, Branch, Region, Function, and Class coverage** across `app/` alongside PHPStan Level 5 (`0` errors) and Laravel Pint.

## Screenshots

| Home Ledger (Light) | Home Ledger (Dark) |
| --- | --- |
| ![Home Light](docs/screenshots/home-light.png) | ![Home Dark](docs/screenshots/home-dark.png) |

| Events Directory | Interactive Calendar |
| --- | --- |
| ![Events Directory](docs/screenshots/events-light.png) | ![Calendar View](docs/screenshots/calendar-light.png) |

| Event Detail | Filament 5 Admin Panel |
| --- | --- |
| ![Event Detail](docs/screenshots/event-detail-light.png) | ![Filament 5 Admin](docs/screenshots/admin-dashboard.png) |

## Technology Stack

| Component | Version |
| --- | --- |
| PHP | 8.4+ |
| Laravel | 13.48.0 |
| Filament / Shield | 5.x / 4.3 |
| Livewire | 4.x |
| Tailwind CSS | 4.3.5 |
| Vite | 8.4.4 |
| FullCalendar | 6.1.22 |
| Pest / PHPUnit | 4.x / 12.5 |
| Larastan (PHPStan) | 3.16 (Level 5) |
| Node.js | 24.x |

## Quick Start

```bash
git clone https://github.com/VoxDroid/Eventra.git
cd Eventra

composer install
npm install

cp .env.example .env
php artisan key:generate
php artisan migrate --seed

npm run build
php artisan serve
```

Default seeded Super Admin account (update immediately in production):
- **Email**: `admin@eventra.local`
- **Password**: `password`

## Testing & Verification

```bash
# Fast PCOV line coverage
php-pcov ./vendor/bin/pest --coverage

# Full sharded Xdebug branch/region/function coverage + 100% gate
php scripts/run_xdebug_coverage.php "$(which php-xdebug)" /tmp/eventra_coverage.cov 2
php scripts/verify_coverage.php /tmp/eventra_coverage.cov

# Static analysis, formatting, and frontend checks
./vendor/bin/phpstan analyze --memory-limit=1G
./vendor/bin/pint --test
npm run lint
npm run build
```

## Documentation

- **Live GitHub Pages Docs**: [https://voxdroid.github.io/Eventra/](https://voxdroid.github.io/Eventra/)
- **Architecture**: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **Installation**: [docs/INSTALLATION.md](docs/INSTALLATION.md)
- **Deployment**: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- **AI Agent & Contributor Guide**: [AGENTS.md](AGENTS.md)
- **Security Policy**: [SECURITY.md](SECURITY.md)
- **Support**: [SUPPORT.md](SUPPORT.md)

## License

Eventra is open-source software licensed under the [GNU General Public License v3.0 (GPL-3.0)](LICENSE).

## Headless Blender 2D Outlined In-App Icon Suite & Exports

- **10 2D Outlined Icons**: Headless Blender 3.4.1 Cycles renders (`approval`, `attendees`, `bell`, `calendar`, `events`, `export`, `organizations`, `pending`, `submit`, `venues`) at `128x128` RGBA PNG, embedded across navigation, KPI cards, event cards, and empty states.
- **RFC 5545 iCalendar & CSV Exports**: Public `/calendar/feed.ics`, single-event `/events/{event:slug}/calendar.ics`, and formula-neutralized organizer/admin CSV exports.
