<p align="center">
  <img src="CycleOne/Assets.xcassets/AppIcon.appiconset/appicon_1024.png" width="128" height="128" alt="CycleOne app icon">
</p>

<h1 align="center">CycleOne</h1>

<p align="center">
  A period tracker for iPhone that keeps everything on the phone.
  <br>
  No account, no server, no subscription. The app never goes online.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/iOS-17.0%2B-26262A" alt="iOS 17 or later">
  <img src="https://img.shields.io/badge/License-GPL--3.0-26262A" alt="GPL 3.0">
  <img src="https://github.com/VoxDroid/CycleOne/actions/workflows/ci.yml/badge.svg" alt="CI status">
</p>

| | |
| --- | --- |
| <img src="CycleOneAssets/demo-preview/Today-light.png" width="320" alt="Today page, light"> | <img src="CycleOneAssets/demo-preview/Today-dark.png" width="320" alt="Today page, dark"> |
| <img src="CycleOneAssets/demo-preview/Logview-light.png" width="320" alt="Log, light"> | <img src="CycleOneAssets/demo-preview/Logview-dark.png" width="320" alt="Log, dark"> |
| <img src="CycleOneAssets/demo-preview/Calendar-light.png" width="320" alt="Calendar, light"> | <img src="CycleOneAssets/demo-preview/Calendar-dark.png" width="320" alt="Calendar, dark"> |
| <img src="CycleOneAssets/demo-preview/Insights-light.png" width="320" alt="Insights, light"> | <img src="CycleOneAssets/demo-preview/Insights-dark.png" width="320" alt="Insights, dark"> |

## What it does

**Logging.** Flow, pain, mood, energy, notes and 27 symptoms, plus any you add yourself. Temperature, cervical fluid, ovulation and pregnancy tests, sex and sleep are there too, switched off until you want them. The everyday things take one tap on the Today page, and a wrong tap can be undone.

**Estimates.** About a year of periods ahead, each with a range, ovulation and the fertile window. A positive ovulation test or a lasting rise in temperature moves the estimate. If you'd rather not see fertility, or estimates at all, turn them off. [How it works, with sources](CycleOneDocs/predictions.md).

**More than a regular cycle.** Say you're trying to conceive, pregnant, just had a baby, in perimenopause or not having periods, and the app stops guessing what it can't know. It keeps track of a pill, patch, ring, injection, implant or IUD too.

**Looking back.** Cycle lengths, a temperature chart, a day-by-day map of when symptoms show up, pain and moods. You can search the log, compare two cycles, and leave an odd cycle out of the averages. If something in the log is outside published limits, the app says so and links to the source.

**Bringing your log along.** Files from Clue, Flo, drip and Apple Health can be imported. The app shows what it found before it changes anything, and what you've already logged stays as it is.

**Getting your data out.** A PDF for a doctor, a CSV of everything, calendar events with the coming dates and nothing else, and an encrypted backup you can restore on another phone.

**Around the phone.** Home and Lock Screen widgets, Siri and Shortcuts, reminders that don't mention periods unless you want them to, and a Face ID lock.

English, Filipino, Japanese, Korean, and Simplified and Traditional Chinese. The language can be changed inside the app.

CycleOne's dates are estimates. They're not birth control, and they're not medical advice.

## Building it

You need Xcode 26 on a Mac. There are no packages to fetch.

```bash
git clone https://github.com/VoxDroid/CycleOne.git
cd CycleOne
open CycleOne.xcodeproj
```

To run it on your own phone, pick your team for both targets, CycleOne and CycleOneWidget. The app and its widget share one small value through the App Group `group.drei.CycleOne`, so use your own group name if you sign with a different team. It's in both `.entitlements` files and in `CycleOneShared/WidgetSnapshot.swift`.

| Command | What it does |
| --- | --- |
| `make lint` | SwiftLint |
| `make format` | SwiftFormat |
| `make build` | Builds for the simulator |
| `make test` | Unit tests |
| `make test-ui` | UI tests |
| `make coverage` | Both, merged, with every line that didn't run |
| `make check` | Lint, format and all tests |

`pre-commit install` runs the first three before each commit.

## Finding your way around

| Folder | What's in it |
| --- | --- |
| `CycleOne/Core` | Storage, settings, languages and the plain types everything else uses |
| `CycleOne/Services` | Estimates, patterns, reminders, exports, backups and the PDF |
| `CycleOne/Views` | One folder for each tab, plus the shared parts |
| `CycleOneShared` | The ring, the colors and the calendar day, used by the app and the widget |
| `CycleOneWidget` | The widget |
| `CycleOneDocs` | [Overview](CycleOneDocs/project_overview.md), [estimates](CycleOneDocs/predictions.md), [test checklist](CycleOneDocs/test_checklist.md), [coverage](CycleOneDocs/coverage-command.md) |

## Helping out

See [CONTRIBUTING.md](CONTRIBUTING.md). Translations and corrections to the ones that are here are very welcome.

## License

[GPL 3.0](LICENSE). Made by VoxDroid.
