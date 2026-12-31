<h1 align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png" />
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/banner-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.webp" />
  <img src="docs/images/banner-light.webp" alt="Galamay. Turn web AI chats like ChatGPT and Gemini into agents on your computer: files, commands, Blender, Roblox Studio, the web, and any MCP server. No API key." width="100%" />
</picture>
</h1>

<p align="center">
  <a href="https://github.com/VoxDroid/Galamay/releases/latest"><img src="https://img.shields.io/github/v/release/VoxDroid/Galamay?label=latest%20release&color=B4452B&labelColor=1C1214" alt="The latest release" /></a>
  <a href="https://github.com/VoxDroid/Galamay/releases"><img src="https://img.shields.io/github/downloads/VoxDroid/Galamay/total?label=downloads&color=B4452B&labelColor=1C1214" alt="Downloads of all releases" /></a>
  <img src="https://img.shields.io/badge/runs%20on-Windows%2C%20Linux%20and%20macOS-B4452B?labelColor=1C1214" alt="Runs on Windows, Linux and macOS" />
  <img src="https://img.shields.io/badge/made%20with-Tauri%2C%20Rust%2C%20Svelte-B4452B?labelColor=1C1214" alt="Made with Tauri, Rust and Svelte" />
  <a href="#license"><img src="https://img.shields.io/badge/license-MIT%20or%20Apache%202.0-B4452B?labelColor=1C1214" alt="License: MIT or Apache 2.0" /></a>
</p>

<p align="center">
  <a href="https://voxdroid.github.io/Galamay/"><b>Project page</b></a> &nbsp;&middot;&nbsp;
  <a href="#see-it-work">See it work</a> &nbsp;&middot;&nbsp;
  <a href="#install"><b>Install</b></a> &nbsp;&middot;&nbsp;
  <a href="#what-it-can-do">What it can do</a> &nbsp;&middot;&nbsp;
  <a href="#chat-sites">Chat sites</a> &nbsp;&middot;&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;&middot;&nbsp;
  <a href="#safety-model">Safety</a> &nbsp;&middot;&nbsp;
  <a href="#for-developers">For developers</a>
</p>

Galamay turns the AI chats you use in your browser into agents that work on
your computer. ChatGPT, Gemini, claude.ai, Grok, DeepSeek and others can then
edit your files, run commands, and use programs such as Blender and Roblox
Studio. You need no API key: the chat stays where it is, in its own tab, with
the account you already have.

A small browser extension listens for the AI's requests, and a desktop app
decides what may happen. It opens files only in folders you grant, and can undo
every file change. A new installation works without asking you, with commands
on in the folders you let it change; a command or another program can reach
further and cannot be undone. One setting makes it ask before each change. A new
copy grants one folder by itself: when your browser first pairs it makes
`Galamay` in your home folder. Remove it under Folders and it is not made again.

> [!NOTE]
> Galamay is still early, and you may run into bugs. Try it first on a folder
> you have a copy of. If something breaks, please
> [open an issue](https://github.com/VoxDroid/Galamay/issues) and say which
> chat site it was.

## See it work

<p align="center">
<a href="https://voxdroid.github.io/Galamay/#film"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/demo-poster.png" />
  <img src="docs/images/demo.webp" alt="A recording: Gemini is asked to sort a Downloads folder, Galamay shows the seven changes in the app, they are allowed, Gemini reports what went where, and one button in History takes all seven back" width="100%" />
</picture></a>
</p>

A real recording of version 0.4.0 with Gemini, with the waiting cut out. The
[films on the project page](https://voxdroid.github.io/Galamay/#film) are
smoother and sharper, and a voice explains each step: this one, a cabin built in
Blender, and a failing test found and fixed.

<table>
<tr>
<td width="50%"><a href="https://voxdroid.github.io/Galamay/#film-blender"><img src="docs/images/film-blender-poster.png" alt="Blender with the snowy cabin that Gemini built: wooden walls, a red roof, a chimney and pine trees" /></a></td>
<td width="50%"><a href="https://voxdroid.github.io/Galamay/#film-code"><img src="docs/images/film-code-poster.png" alt="The app shows a change to a file before it is made: the old line in red, the new line in green" /></a></td>
</tr>
<tr>
<td>"Build a snowy cabin in Blender."</td>
<td>"The tests fail. Fix the bug and run them again."</td>
</tr>
</table>

![The browser: Gemini has sorted the folder and says which files went where, with Galamay's side panel beside the chat](docs/images/browser-gemini.png)

The extension's side panel stands beside the chat. Galamay's part of the
conversation is folded away there, and "Show" opens it.

## What you can ask for

| You write in the chat | What happens |
| --- | --- |
| "Sort my Downloads folder by kind" | It lists the folder and moves the files. One button puts them all back. |
| "Run the tests, find out why they fail and fix it" | It runs the command, reads what it prints, edits the code and runs it again. |
| "Build a small wooden house in my Blender scene" | It works in the Blender you have open. |
| "Make the door in my Roblox game open when someone touches it" | It writes the script in Roblox Studio. |
| "Open my site and check that the form works" | It uses a web browser of its own. |
| "Commit this with a short message" | It makes the commit; while the mode asks, it shows you the commit first. |

**Any MCP server.** Programs that offer tools to AI apps through MCP, the
common way to connect them, work with a chat in your browser too. Blender,
Roblox Studio, GitHub, Figma and a web browser have their steps ready on
the Tools page. A server at an address that asks for a sign-in gets a "Sign in"
button there (OAuth, in your browser).

**One AI passes work to another.** Galamay is an MCP server itself. A coding
agent on your computer can send a job to a chat in your browser and read the
answer: for example, it asks Gemini Task, which has a computer of its own in
the cloud, to clone your public repository, try to break it and report the
bugs. This is off until you switch it on.

The name is Filipino for tentacles. One of them brings you each question.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/app-home-dark.png" />
  <img src="docs/images/app-home-light.png" alt="Galamay's Home page while the AI works: its to-do list with an arm reaching to the step in progress, and two running programs, each with a Stop" width="100%" />
</picture>

<p align="center"><img src="docs/images/divider-left.png" alt="" width="100%" /></p>

## A look around

### Ask before every change, if you like

In Manual mode each request shows what will change, line by line, and where.
Allow it, deny it,
or let further new files through for the rest of the task. Deleting and
replacing take a press that you hold, so a stray click does nothing.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/app-approvals-dark.png" />
  <img src="docs/images/app-approvals-light.png" alt="The Approvals page in Manual mode: a request to move a file and one to delete one, each with its paths, and a button to hold for the delete" width="100%" />
</picture>

### Every file change can be taken back

History lists your tasks with every step. Undo one step or the whole task, also
after a restart. Deleted files wait in Galamay's own trash.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/app-history-dark.png" />
  <img src="docs/images/app-history-light.png" alt="The History page: four tasks with how far the to-do list of each got, one running, one done, one stopped and one failed" width="100%" />
</picture>

### It looks the way you like

Lively, still, or simple without any movement; three text sizes; light, dark
or as your system is set; roomy or compact. And in fifteen languages: all but
English were translated by a computer and not checked by native speakers.

<p align="center"><img src="docs/images/divider-right.png" alt="" width="100%" /></p>

## What it can do

| Area | What there is |
| --- | --- |
| **Files** | List, search, read, write, edit, move, copy, delete, zip and unzip, compare two files, put back an earlier version, work in notebooks |
| **Commands** | Run programs in granted folders with commands on, show what they print, keep them running, stop them. Each one shows its exact line and its risk. A command cannot be undone. |
| **Git** | Status, differences, log, commits, which ask in every mode but Bypass, and a separate worktree for a task |
| **Hooks** | A program of yours that runs before or after a tool: before, it can stop the call (other chats wait meanwhile); after, it can add a note. It can never allow anything. |
| **Other programs** | Blender, Roblox Studio, a web browser, GitHub, Figma and more through tool servers (MCP): the Tools page switches each on, and takes a command, an address or a README's config block for any other |
| **For other programs** | An editor, a desktop chat app or an agent in a terminal that speaks MCP can use Galamay's file and command tools, with the same folders, approvals, History and Undo. Off by default: Settings, Advanced. |
| **The web** | Web search, web pages and web requests, files attached to the chat, and "Attach a page" in the side panel for pages you have open |
| **A second chat** | The AI in one chat can ask the AI in another open chat for part of the work and gets the answer back. Off until you allow it for both chats; you see the text before it goes, except in Bypass, and the second chat may do no more than the first. |
| **While you are away** | Messages sent into an open chat at a set time, and word to the AI when a command it left running ends. Off until you set them, with a daily limit; what they lead to asks as in Auto mode, also in Bypass. Chat sites count these like your own messages, and some do not allow automatic use. |
| **Memory** | Project instruction files, skills, and notes for each folder |
| **Control** | Four approval modes from asking for everything to Bypass, where almost nothing asks and which a new installation starts in, an access level for each chat, a plan mode in which the AI first says what it wants to do, and on most sites the chosen model, with an optional pause when it changes |
| **Languages** | The window, the side panel and the chip on the chat page in English and fourteen other languages (Settings, General). The AI always gets its instructions in English. |
| **Care** | Values that look like passwords and keys are masked before they reach a chat. Keys, credentials and browser profiles are blocked even inside a granted folder. |

<p align="center"><img src="docs/images/divider-left.png" alt="" width="100%" /></p>

## Install

Windows 10 or 11, Linux (64-bit Intel or AMD, with WebKitGTK 4.1, such as
Ubuntu 22.04 or Fedora 36 and newer) or macOS 12 and newer, with Chrome or
Edge.

1. Download one of these from the
   [newest release](https://github.com/VoxDroid/Galamay/releases/latest):

   | File | For |
   | --- | --- |
   | `Galamay-<version>-windows-setup.exe` | Most people. Installs for your account only, without administrator rights. |
   | `Galamay-<version>-windows.msi` | Installing for every account on the computer. Needs administrator rights. |
   | `Galamay-<version>-windows-portable.zip` | Running it without installing. Unpack the zip first, then start `galamay.exe`; what Galamay keeps stays in that folder. Give it a folder of its own. |
   | `Galamay-<version>-linux.deb` | Debian, Ubuntu and systems made from them. Install it with `sudo apt install ./` and the file's name. |
   | `Galamay-<version>-linux.rpm` | Fedora and its relatives. Install it with `sudo dnf install ./` and the file's name. |
   | `Galamay-<version>-linux.AppImage` | Any other Linux, or running it without installing. Allow it to run as a program, then open it. |
   | `Galamay-<version>-macos.dmg` | Every Mac, with Apple or Intel processor. Open it and drag Galamay to Applications. |

   Choose one and stay with it: only one copy runs at a time. Windows may say
   that it protected your PC, because the files have no paid signing
   certificate: choose "More info", then "Run anyway". macOS stops it the
   first time for the same reason: open System Settings, Privacy & Security,
   and choose "Open Anyway". `SHA256SUMS.txt`
   beside them lets you check the file first.
2. Start Galamay. Its Home page leads through the rest. For Chrome, Edge or
   Brave it shows the folder of the extension, which came with the app: open
   `chrome://extensions`, turn on Developer mode, choose "Load unpacked" and
   pick that folder. Firefox takes the `.xpi` file from the release instead.
3. Type the code the app shows into the page the extension opens.

The app looks for newer versions by itself and installs one when you say so
(Settings, About). A portable copy tells you about a new version, and you
unpack it over the old folder after quitting Galamay. The extension is not in
a store yet. One loaded from the app's folder is brought up to date with the
app: it loads itself again when nothing is going on. One loaded from a folder
you unpacked yourself does not update by itself: change to the app's folder
(Settings, Browser; you pair once more), or unpack the new one over the old
one and press Reload on the extensions page. A portable copy's folder moves
with it, so loading it from another place means pairing again.
Firefox has an add-on signed by Mozilla; see the
[extension's README](apps/extension/README.md#firefox).

<p align="center"><img src="docs/images/divider-right.png" alt="" width="100%" /></p>

## Chat sites

| Site | Tried on the real site |
| --- | --- |
| Gemini, Google AI Studio, claude.ai, T3 Chat | Passed the long test in full on 2026-12-15 |
| DeepSeek, Kimi, Mistral Le Chat, OpenRouter | Ran on 2026-12-15 until the site's own limit for free use, which Galamay reports |
| ChatGPT, Grok | Run by hand on 2026-12-09. On 2026-12-25 the ten single steps of the long test went through on ChatGPT and five of them on Grok, then each site's own limit came |
| Perplexity, Z.ai, Duck.ai | Built from a recording of each page; the long test ran on 2026-12-23 until the site's own limit for free use, which Galamay reports |
| Qwen | Built from a recording of the page on 2026-12-22 and corrected after its first runs; in the long test on 2026-12-23 five calls at once and ten single steps passed; the read of a long file first stopped at a long result and passed after a correction |

The long test is ten files one step at a time, a 600-line read, five calls in
one reply, an exact copy, and an edit with its undo. A picture and a text file
attached to the chat were read back by the AI on ChatGPT, claude.ai, Google AI
Studio, Mistral Le Chat, DeepSeek and Qwen on 2026-12-25. Most tools added after it
have been tested with a stand-in chat only; the [roadmap](docs/roadmap.md)
says which were tried on a real site.

A site can change its page at any time, so Galamay checks the page and says
when something is not where it expects it. OpenRouter bills messages at the
price of the room's model. [docs/providers.md](docs/providers.md) has each
site's known limits, its terms, how to check it by hand, and how Qwen's code
boxes are read.

<p align="center"><img src="docs/images/divider-left.png" alt="" width="100%" /></p>

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/how-dark.png" />
  <img src="docs/images/how-light.png" alt="In your browser, the extension reads the AI's reply and types the results back; it decides nothing. On your computer, the app checks every call against the folders you granted, does it, and writes down how to undo it; it decides everything. The arm carries the calls between them." width="100%" />
</picture>

1. You ask the AI for something. Galamay has told it which tools there are.
2. The AI answers with a fenced `galamay` block of tool calls. The extension
   (Manifest V3) passes the reply to the desktop app.
3. The app's engine reads the calls, and its node checks each one against the
   folders you granted and the rules, and asks you where they say so.
4. Every change is written into a journal before it is made. Then the
   extension types the results into the chat as the next message, and the AI
   goes on.

The link between the two listens on `127.0.0.1` only, on the first free port
of 47615 to 47624, and both sides prove to each other that they share a key
made when you paired them.

<p align="center"><img src="docs/images/divider-right.png" alt="" width="100%" /></p>

## Safety model

Every reply from the AI, and everything a tool reads, is treated as
untrusted. A tool call can only touch granted folders (yours, and the
`Galamay` folder a new copy makes); a few kinds of paths (keys, credentials,
browser profiles, Galamay's own data) are blocked even inside them. A new installation starts in Bypass mode: nothing asks but
the clipboard, the screen and a short list of critical commands (erasing a
disk, deleting a drive or the home folder, and the like). So text planted in a
page or a file can make the AI change files or run commands without you; choose
Manual, Accept edits or Auto in the app if you want to decide first. In Manual
mode writes need your approval unless you allowed that tool for the task, and
deletes and overwrites need it every time, as does every change once the task
has read a file's content. Only you can raise the mode, and it is kept when
Galamay quits.
An approval counts only for the exact call you were shown. Every change is
journaled before it is made, so it can be undone, and deleted files go to Galamay's own trash.
What a command changed cannot be undone.
After you press Stop, nothing runs in that chat until something new is asked there,
also when the AI was still writing.
A reply from the AI is acted on at most once, and each call in it runs at
most once, also after the app restarts: the engine records them on disk
before it acts, and acts on nothing it cannot record. The rules are in [protocol section 7](docs/protocol.md#7-scopes-and-permissions)
and [section 8](docs/protocol.md#8-journal-and-undo).

The link between the extension and the app is open to any program on the
same computer, so it is authenticated. Pairing runs CPace over ristretto255
from the six-digit code; the session that follows uses proofs under the key
pairing made ([section 2](docs/protocol.md#2-local-link)). The construction is
built from established libraries, but it has not been independently audited.

What Galamay does not protect against is written down: see
["Known limits"](docs/protocol.md#known-limits) for the link and
["Known limits of version 1"](docs/protocol.md#known-limits-of-version-1) for
the file tools.

## What is not there yet

- **Linux and macOS are new.** Galamay is made and used on Windows. On Linux
  it passes the tests of its engine and of the whole path through a real
  browser; on macOS the tests of its engine, and nobody has used it there for a day's work yet.
  Screenshots for the AI take the whole screen there, not a single window, by
  the system's own program: `screencapture` on macOS, which needs Galamay
  allowed under Screen Recording, and on Linux `grim`, `gnome-screenshot`,
  `spectacle`, `scrot`, `maim` or ImageMagick, one of which must be installed.
  They have not been tried on a real Linux or macOS desktop.
- **The translations** were made by a computer, not checked by native speakers.
- **No store listing.** The extension is loaded by hand.
- **Firefox** is tested in a real Firefox on a mock chat, and by a person on Gemini; not yet on the other chat sites.
- The project is young. What comes next is in the [roadmap](docs/roadmap.md).

<p align="center"><img src="docs/images/divider-right.png" alt="" width="100%" /></p>

## For developers

### Prerequisites

- **Rust**, edition 2024. The workspace declares `rust-version` 1.88, and the
  desktop crate 1.92 (Tauri 2.13 needs it), so building the whole workspace
  takes Rust 1.92 or later.
- **Node.js and pnpm.** The repository pins no version of either. The lockfile
  is pnpm lockfile version 9.0, so use pnpm 9 or later. The scripts run
  TypeScript files with plain `node`, which needs Node.js 22.18 or later.
  The installed dev dependencies narrow that through their `engines` fields:
  Vitest accepts Node 22 (22.12 or later), 24, and 26 or later; WebdriverIO,
  used only by the desktop app's real-window tests, accepts 22.23.4 or later
  on 22, 24.22.1 or later on 24, and 26.12.1 or later.
- **For the desktop app**, the Tauri 2 prerequisites: on Windows the
  Microsoft C++ Build Tools and the WebView2 runtime, on Linux the packages
  `.github/workflows/ci.yml` installs, on macOS the Xcode command line tools (see
  <https://v2.tauri.app/start/prerequisites/>).
- **For the browser tests**, Playwright's Chromium:
  `npx playwright install chromium` in `apps/extension`.
- **For the desktop app's real-window tests**, tauri-driver
  (`cargo install tauri-driver --locked`); `pnpm e2e:setup` downloads the
  matching Edge WebDriver.

<details>
<summary><b>Repository layout</b></summary>

| Path | What it is |
| --- | --- |
| `crates/galamay-protocol` | Wire types, the tool-call parser, the text Galamay puts into the chat, and the pairing and session crypto. No I/O. |
| `crates/galamay-node` | Scopes, permissions, the file tools, the write-ahead journal (SQLite) and undo. |
| `crates/galamay-engine` | The local WebSocket link, pairing, tasks and the harness loop, and `galamayd`, a headless binary that drives the engine over JSON lines. See its [README](crates/galamay-engine/README.md). |
| `apps/extension` | The browser extension (TypeScript, Svelte 5, Vite). |
| `apps/desktop` | The desktop app (Tauri 2, Svelte 5); it hosts the engine. See its [README](apps/desktop/README.md). |
| `tests/e2e` | End-to-end tests: the real `galamayd`, the real extension in Chromium, a mock chat page and real files. See its [README](tests/e2e/README.md). |
| `i18n/` | The texts in all languages and the checks on them. See [docs/translating.md](docs/translating.md). |
| `site/` | The project page. `node site/build.mjs` puts it together in `target/site`. |
| `scripts/` | Release and licence scripts. |
| `design/` | The app icon and UI glyphs (Blender sources and exports), the fonts, the arm, the pictures of this page and `tokens.css`. |
| `docs/protocol.md` | The contract between the parts. |
| `docs/design.md` | The visual design guidelines. |
| `docs/providers.md` | The chat sites: how far each is tested and what is known not to work. |
| `docs/testing.md` | How much of the program the tests go through, and what that number does not say. |
| `docs/releasing.md` | How a release is made and how an update is trusted. |
| `docs/roadmap.md` | What is done, what comes next and what waits. |
| `docs/concept-v2.md`, `docs/concept-v3.md` | Earlier concept documents, kept as history. Where they differ from `docs/protocol.md`, the protocol is right. |

</details>

<details>
<summary><b>Build and run</b></summary>

Install the JavaScript dependencies once, at the repository root (there is
no root `package.json`; `pnpm-workspace.yaml` lists `apps/*`, `tests/*` and `i18n`):

```
pnpm install
```

Rust crates, from the repository root:

```
cargo check --workspace
cargo build --workspace
cargo run -p galamay-engine --bin galamayd -- --data <folder> [--port <port>]
```

`galamayd` reads one JSON command per line on stdin and prints events and
replies on stdout; for example `{"cmd":"pair"}` prints a pairing code and
`{"cmd":"add_scope","path":"C:/Users/me/Downloads","access":"read_write"}`
grants a folder. The full list is in the
[engine README](crates/galamay-engine/README.md#galamayd).

Extension, in `apps/extension`:

```
pnpm build        # production build into dist/production (the fourteen chat sites)
pnpm build:dev    # development build into dist/development (the mock chat pages and the fourteen sites)
pnpm mock-chat    # serves the mock chat page on http://127.0.0.1:47690
```

To try it by hand, load `dist/development` as an unpacked extension
(`chrome://extensions` or `edge://extensions`, developer mode, "Load
unpacked"), start `galamayd` or the desktop app, pair with the code it
shows, grant a folder and open the mock chat page. To try a real chat site,
load `dist/production` instead and follow "Checking a site by hand" in
[docs/providers.md](docs/providers.md).

Desktop app, in `apps/desktop`:

```
pnpm tauri dev    # runs the app against the Vite dev server
pnpm build        # emoji check, then tauri build --no-bundle: target/release/galamay.exe
```

The app keeps its data in `%LOCALAPPDATA%\com.galamay.desktop\engine` unless
`--data-dir=<folder>` or `GALAMAY_DATA_DIR` says otherwise.

</details>

<details>
<summary><b>Tests</b></summary>

Rust, from the repository root:

```
cargo test --workspace
```

Extension, in `apps/extension`:

```
pnpm test         # unit tests (Vitest)
pnpm typecheck
pnpm lint
pnpm e2e          # development build, then Playwright in Chromium
```

Desktop app, in `apps/desktop`:

```
pnpm test         # unit tests (Vitest)
pnpm rust:test    # command-layer tests against a real engine
pnpm e2e          # real-window tests; needs target/release/galamay.exe from pnpm build
pnpm check        # every check in order, including the release build and pnpm e2e
```

End to end, in `tests/e2e`:

```
pnpm e2e          # builds galamayd and the extension, then runs every spec
```

The screenshots on this page come from the real app too:
`pnpm readme:shots` in `apps/desktop` takes them, and
`node design/readme/render.mjs` draws the rest.

The extension's browser tests and the end-to-end suite use fixed ports: the
engine's 47615 to 47624 and the mock chat's 47690 (the extension's tests also
use 47691). Run one suite at a time, with those ports free; a running Galamay
app on one of them gets in the way.

How much of the program the tests go through, and what that number does not say,
is in [docs/testing.md](docs/testing.md).

</details>

<p align="center"><img src="docs/images/divider-left.png" alt="" width="100%" /></p>

## Documents

- [docs/protocol.md](docs/protocol.md) is the contract: the link and pairing,
  every wire message, the call format, the text put into the chat, the tools,
  the scope rules, the journal and the task rules. Code follows it.
- [docs/roadmap.md](docs/roadmap.md) says what is being built and what waits.
- [docs/providers.md](docs/providers.md) says how far each chat site is tested.
- [docs/testing.md](docs/testing.md) says how much of the program the tests
  go through, and what that number does not say.
- [docs/translating.md](docs/translating.md) is how the languages work.
- [docs/releasing.md](docs/releasing.md) is how a version is released.
- [docs/design.md](docs/design.md) covers the icon, colour and type tokens,
  motion, components and glyphs.
- `design/tokens.css` holds the design tokens both apps use.
- [PRIVACY.md](PRIVACY.md) lists what Galamay keeps on your computer and what
  leaves it.
- [SECURITY.md](SECURITY.md) explains the safety model in short and how to
  report a vulnerability privately.
- [CONTRIBUTING.md](CONTRIBUTING.md), the
  [Code of Conduct](CODE_OF_CONDUCT.md) and the [changelog](CHANGELOG.md).

## Support the project

Galamay is built in spare time. If you want to support its development, the
maintainer takes support on [Ko-fi](https://ko-fi.com/izeno),
[Open Collective](https://opencollective.com/voxdroid),
[Liberapay](https://liberapay.com/izeno) and
[Buy Me a Coffee](https://www.buymeacoffee.com/izeno).

## Disclaimer

Galamay is not affiliated with any AI chat provider. It runs on the chat
page you have open, while you are there: it does not sign in for you, does
not solve captchas and does not disguise its typing as yours. Whatever a tool
reads is typed into the chat and so reaches the provider; grant only folders
you are willing to share with it. You are responsible for following the
provider's terms and the laws where you live.

## Credits

- [Fraunces](https://github.com/undercasetype/Fraunces), [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next)
  and [Atkinson Hyperlegible Mono](https://github.com/googlefonts/atkinson-hyperlegible-next-mono)
  (SIL Open Font License 1.1)
- Built with [Tauri](https://tauri.app), [Rust](https://www.rust-lang.org) and
  [Svelte](https://svelte.dev)
- Pairing with [curve25519-dalek](https://github.com/dalek-cryptography/curve25519-dalek)
  in Rust and [noble-curves](https://github.com/paulmillr/noble-curves) in the
  extension
- The icon and the UI glyphs are modelled and rendered in
  [Blender](https://www.blender.org)

## License

Licensed under either of

- Apache License, Version 2.0 ([LICENSE-APACHE](LICENSE-APACHE))
- MIT license ([LICENSE-MIT](LICENSE-MIT))

at your option. Copyright (c) 2026 Izeno (VoxDroid).

Unless you explicitly state otherwise, any contribution intentionally
submitted for inclusion in the work by you, as defined in the Apache-2.0
license, shall be dual licensed as above, without any additional terms or
conditions.

The fonts in `design/fonts` are not covered by this licence. They are under
the SIL Open Font License 1.1, and each family ships with its `OFL.txt` (see
[design/fonts/README.md](design/fonts/README.md)).

<p align="center"><img src="docs/images/footer.png" alt="" width="100%" /></p>
