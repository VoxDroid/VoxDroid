<h1 align="center">Pawchive Downloader</h1>

<p align="center">
  <img src="assets/social-preview.png" alt="Pawchive Downloader: the downloader for Pawchive, Kemono and Coomer, for Windows, macOS, Linux and Android" width="880" />
</p>

<p align="center">
  <strong>The complete downloader for <a href="https://pawchive.pw">Pawchive</a>, <a href="https://kemono.cr">Kemono</a> and <a href="https://coomer.st">Coomer</a>.</strong><br />
  Posts, attachments, whole creators, and the Mega, Google Drive and Dropbox links they share, on Windows, macOS, Linux and Android.
</p>

<p align="center">
  <a href="https://github.com/VoxDroid/PawchiveDownloader/actions/workflows/ci.yml"><img src="https://github.com/VoxDroid/PawchiveDownloader/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License" /></a>
  <img src="https://img.shields.io/badge/Windows%20%7C%20macOS%20%7C%20Linux-desktop-5aa9ff" alt="Platforms" />
  <img src="https://img.shields.io/badge/Android-8.0%2B-3ccf91" alt="Android 8.0 and newer" />
  <img src="https://img.shields.io/badge/Tauri%202%20%2B%20Rust%20%2B%20Svelte%205-8b7cf6" alt="Stack" />
  <img src="https://img.shields.io/badge/sites-Pawchive%20%7C%20Kemono%20%7C%20Coomer-f5a524" alt="Sites" />
  <img src="https://img.shields.io/badge/languages-15-3ccf91" alt="Languages" />
</p>

<p align="center">
  <a href="https://ko-fi.com/izeno/shop/pawchivedownloader"><img src="assets/download-button.svg" alt="Download Pawchive Downloader for Windows, macOS, Linux and Android" width="400" /></a>
  <a href="https://ko-fi.com/izeno/shop/pawchivedownloader"><img src="assets/extension-download-button.svg" alt="Get the Pawchive Downloader browser extension for Chrome, Edge and Firefox" width="400" /></a>
</p>

<p align="center">
  <a href="https://ko-fi.com/izeno"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Get the official build on Ko-fi" /></a>
</p>

<p align="center">
  <img src="docs/screenshots/creator.png" alt="A creator's posts in Pawchive Downloader" width="900" />
</p>

---

Paste a link, or just type a creator's name. Pick exactly what you want, and a polite, resumable download engine that checks your files takes it from there, in the background, from the tray. Links to Mega, Google Drive, Dropbox, Pixeldrain and MediaFire in a post come along too, decrypted and unpacked on your computer with the passwords the post mentions.

It is the successor of [KemonoDownloader](#coming-from-kemonodownloader), and it has a [browser extension](#the-browser-extension) that downloads right on the sites and hands bigger jobs to the app.

**Kemono and Coomer today.** Kemono has had no new posts since April 2026 and Coomer none since October 2025, and their file servers often do not answer. Downloads from these two may fail or bring only smaller pictures (as of December 2026).

**Free to build, official builds on Ko-fi.** The source code is free and MIT licensed: anyone can [build the app](#building-it-yourself). Ready-made, tested installers for Windows, macOS, Linux and Android are offered on [Ko-fi](https://ko-fi.com/izeno); buying one is the easiest way to get the app and keeps the project going.

## At a glance

|                        |                                                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **3 sites**            | Pawchive, Kemono (Discord servers, too) and Coomer, with old kemono.su and coomer.su links still opening                            |
| **5 outside hosts**    | Mega (decrypted locally), Google Drive, Dropbox, Pixeldrain and MediaFire, and links straight to a file on hosts such as catbox.moe |
| **8.0 MB**             | the Windows installer download (10.4 MB portable); native installers for Windows, macOS (universal) and Linux                       |
| **Android too**        | the same app on phones and tablets, with a phone layout and downloads that go on in the background                                  |
| **Files verified**     | files from the sites that carry a SHA-256 are checked against it, and interrupted downloads resume ([not all can](#features))       |
| **Never stuck**        | dead media servers detected in seconds, thumbnails as a fallback, failed files retried later                                        |
| **An offline Library** | everything in your download folders by creator and post, with zoom, full screen and videos                                          |
| **6 hand-drawn looks** | Night ink, Sketchbook, Riso print, Blueprint, Neon and Sticker pack, each [redrawing the whole app](#hand-drawn-looks)              |
| **4 layouts**          | from one small window to a sortable table with the download list always in view; [pick one in Settings](#layouts)                   |
| **15 languages**       | English, Filipino, Japanese, Korean, Chinese, Spanish, Portuguese, Russian, German, French, Italian, Indonesian, Vietnamese, Thai   |
| **Over 1,500 tests**   | Rust engine and interface on Windows, macOS and Linux, end-to-end on Linux, for every change                                        |

How it compares with the other Pawchive, Kemono and Coomer downloaders (checked again on 31 December 2026): [docs/COMPARISON.md](docs/COMPARISON.md).

## Coming from KemonoDownloader

Pawchive Downloader is the successor of [KemonoDownloader](https://github.com/VoxDroid/KemonoDownloader). KemonoDownloader 5.16.0, released on 20 November 2026, is its final version: the project is now a legacy project. It stays available and open source, but new features and site updates go into Pawchive Downloader.

**Why a new app.** KemonoDownloader is a Python and PyQt6 app that grew one tab at a time. Shipping Python and Qt made it 54 to 82 MB on Windows, and features such as downloads that survive a restart, one queue for everything, files on outside hosts and a watchlist did not fit its design. Pawchive Downloader was written from scratch instead, with a Rust download engine and a Svelte interface in Tauri, and is 8.0 MB.

**What carries over.**

- The same three sites, and old kemono.su and coomer.su links still open.
- The polite request limits KemonoDownloader introduced: at most five downloads at once and one new request per second, a user agent that says who is asking, and a shared wait when a site answers 429.
- History and favorites, thumbnails when a media server is down, Tor and custom proxies, and the Midnight, Graphite, Plum, Forest and Ember themes (now joined by Light and five more).

**What is new** is most of this README: resumable downloads with checksums, Mega, Google Drive, Dropbox, Pixeldrain and MediaFire, unpacking of ZIP, 7z and RAR files, creator search, the watchlist, automatic retries, the tray and fifteen languages. KemonoDownloader's README has a [side-by-side comparison](https://github.com/VoxDroid/KemonoDownloader#moving-to-pawchive-downloader).

**Switching.**

- Pawchive Downloader installs next to KemonoDownloader; the two do not share settings, history or favorites, so nothing is moved over or changed.
- You can choose the same download folder in **Settings > Downloads**. New downloads are arranged by Pawchive Downloader's own [folder template](#file-names-and-folders), which you can change.
- Monthly supporters on [Ko-fi](https://ko-fi.com/izeno) get Pawchive Downloader builds as part of their support.

## The browser extension

[Pawchive Downloader for the browser](https://github.com/VoxDroid/PawchiveDownloader-BrowserExtension) is this app's companion for Chrome, Edge and Firefox. It adds a download panel to every post and creator page on Pawchive, Kemono and Coomer, and works on its own too.

Pair the two once: in the app, open **Settings > Browser extension**, turn it on and press **Pair a browser**; enter the six-digit code in the extension's **Settings > Desktop app** and switch on **Send downloads to the app**. The app notices the new browser by itself and from then on shows which browsers are paired and connected. From then on, the panel's downloads and watched creators go to the app, which keeps going after the browser closes and also fetches the Mega, Google Drive and Dropbox links. With version 1.5 of the extension or later, stopping to watch a creator or tag there stops it in the app too (your files, history and favorites stay, and watching it again within 30 days brings back its settings and new posts), and your favorites on a site can be added to the app's favorites (those you have are not changed). A change that waited in the extension while the app was closed does not undo what you chose in the app since. The connection stays on this computer (`127.0.0.1`); see [docs/BRIDGE.md](docs/BRIDGE.md).

<p align="center">
  <a href="https://ko-fi.com/izeno/shop/pawchivedownloader"><img src="assets/extension-download-button.svg" alt="Get the Pawchive Downloader browser extension for Chrome, Edge and Firefox" width="400" /></a>
</p>

## Contents

- [Coming from KemonoDownloader](#coming-from-kemonodownloader)
- [The browser extension](#the-browser-extension)
- [Features](#features)
- [Screenshots](#screenshots)
- [Getting the app](#getting-the-app)
- [On Android](#on-android)
- [Using it](#using-it)
- [File names and folders](#file-names-and-folders)
- [Settings](#settings)
- [Privacy and politeness](#privacy-and-politeness)
- [Building it yourself](#building-it-yourself)
- [Development](#development)
- [Project structure](#project-structure)
- [Support the project](#support-the-project)
- [Disclaimer and ethical use](#disclaimer-and-ethical-use)
- [Credits](#credits)
- [License](#license)

## Features

**Finding things**

| Feature        | What it does                                                                                                                                                                                                                                                                                             |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three sites    | Links from pawchive.pw, kemono.cr and coomer.st (and their old domains) all work the same way: posts, creators, searches and recent posts.                                                                                                                                                               |
| Creator search | Type a name instead of a link to search every creator on a site (about 100,000 on Pawchive alone), by service, popularity, update date or name. Lists are fetched at most once a day. All three sites are searched at once, or one of them; creators can be watched, starred or hidden from the results. |
| Browse         | Posts show every file with a thumbnail; creators show their posts with banner, avatar and their other accounts; recent posts can be searched per site. Back and forward (Alt+Left, Alt+Right, mouse buttons) return to what you opened as it was, and Browse keeps its place while you use other pages.  |
| Image viewer   | Look at a post's images full size with the arrow keys and pick them while you look; zoom (wheel, + and -, actual size), full screen, and play its videos from the site.                                                                                                                                  |
| Read markers   | Posts you opened before are marked, so you can see where you left off.                                                                                                                                                                                                                                   |
| Clipboard      | Optionally, links you copy anywhere are noticed and offered for opening.                                                                                                                                                                                                                                 |
| Browser bridge | The [browser extension](#the-browser-extension) hands downloads to the app with one click, after pairing with a six-digit code; Settings shows which browsers are paired and connected.                                                                                                                  |

**Downloading**

| Feature                    | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| File picking               | Select files or posts by click and Shift-click, filter by type (images, videos, audio, archives, documents, text), invert, hide what you already have.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Whole creators             | Download everything, a date range, a site search, or just the posts you tick; or the first 50 to 1,000 posts that a search of a whole site finds, by any creator. Large creators are scanned page by page while downloads already run.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Filters                    | Only posts with certain words (any or all of them), skip posts or files with others (plain or `/regex/`), the newest N posts, file types to keep or skip, files smaller or larger than a size. A creator link with `?tag=`, or a tag pressed on a post, takes only the posts with that tag. Defaults in Settings, changeable for each download.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Outside hosts              | Files a post shares on Mega (files and folders, decrypted on your computer and checked against Mega's own MAC; a key written after the link is found too, and a link locked with a password opens with the post's password or one you type), Google Drive (files, folders, and Google's own documents as Office files), Dropbox, Pixeldrain, MediaFire and straight file links are downloaded with the post, or one link at a time, or pasted by itself. See the files of a Mega, Google Drive or Pixeldrain folder first and choose, and skip or retry each in Downloads. Your file filters apply, a folder linked under many posts is fetched once, and what you delete is fetched again. Links only a browser can open, such as GoFile, are listed to open yourself. Links and passwords in the comments count too, if you like. |
| Unpacking                  | Downloaded ZIP, 7z and RAR archives, also split into parts, can be unpacked next to themselves, trying the passwords the post mentions and those you keep. A locked one asks for its password, and Tools unpacks files you have already. Nothing can be written outside the folder or over a file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Batch queue and URL import | Paste any number of links, import a `.txt` file or drag links onto the window. Each creator becomes one download; posts of the same creator are grouped.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Five formats               | Separate files in a folder per post, one ZIP archive per post (ZIP64, no size limit, optional parts), a comic book file (CBZ) per post with title, artist, date and tags for reader apps such as Komga, Kavita and Mihon, thumbnails only, or a text file with the addresses of the files for another download program, and a second one with what the posts share on Mega, Google Drive and others.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Resumable downloads        | Files are written as `.part` files and continue with HTTP Range requests after a pause, a dropped connection or a restart of the app. One exception: Pawchive's large videos that are there only for some weeks start over.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Checksums                  | A finished file from the sites is checked against the SHA-256 in its address and downloaded again if it does not match. Pawchive's large videos and archives that are there only for some weeks have none, so they are not checked. Neither are files from outside hosts, except Mega's, against Mega's own MAC.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Preview-only files         | When Pawchive only keeps a preview, the full file is fetched through the temporary link the post page offers. Files whose link expires soon go first, while one download always stays free for the others. Large videos and archives, which Pawchive keeps only for some weeks, are downloaded this way while they last.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Dead media servers         | Before a Kemono or Coomer download, the app checks the site's media server; when it is down you choose: cancel, thumbnails instead, or queue the full files for later. During downloads a dead server is noticed within seconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Duplicate skipping         | Files are recognised by content hash, across posts, creators and sites, and skipped while you still have them: files you deleted or moved are fetched again, and a file already in the folder is skipped rather than copied as `name (1)`. If you like, a file two posts share is copied on your disk so that both have it, and a creator is only looked through up to the posts you have. A download with nothing new says so and offers to download it again.                                                                                                                                                                                                                                                                                                                                                                     |
| Post text and metadata     | Save the description as `content.txt` and/or `content.html`, a `post.json`, `links.txt` with outside links and passwords, comments with their replies, a creator's announcements, and the link of a video embedded in the post. For edited posts also the files and texts of older versions, if you like; the "Older versions" tab of such a post shows what changed. Files can get the date of their post.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Clean names                | Remove words such as `[HD]` from titles and file names.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Fast mode                  | One switch: every file type, your saved options, no per-download choices.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

**Managing**

| Feature                 | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Download queue          | Pause, resume, cancel, retry and reorder downloads; follow speed, progress and every item, retry single files, open folders.                                                                                                                                                                                                                                                                                                                                                               |
| Plain reasons           | A download with failed files says why in plain words and what to do about it.                                                                                                                                                                                                                                                                                                                                                                                                              |
| Automatic retries       | Failed files go back in the queue by themselves after a chosen time, up to three times. Retry everything at once or export the failed list.                                                                                                                                                                                                                                                                                                                                                |
| Download window         | Start downloads only at chosen times (for example at night); the computer is kept awake while they run.                                                                                                                                                                                                                                                                                                                                                                                    |
| Disk space guard        | New downloads wait instead of failing when the drive is nearly full, and go on by themselves.                                                                                                                                                                                                                                                                                                                                                                                              |
| When done               | Quit, sleep or shut down after the queue finishes, with a cancellable countdown.                                                                                                                                                                                                                                                                                                                                                                                                           |
| Crash-safe              | The queue is saved continuously to a local SQLite library and picks up where it stopped. A library that can no longer be read is kept aside and a new one started, so the app always opens.                                                                                                                                                                                                                                                                                                |
| Library                 | An offline gallery of everything in your download folders, by creator and post, also what is in its ZIPs and comics, and files saved by another install, the browser extension or before the history was cleared: search in names, file names, tags and the texts of posts, order by the day they were posted or by size, jump to a month, marks for what is new, images or videos, slideshow, zoom, full screen, video playback with seeking that goes on where you left. Nothing online. |
| History                 | Every finished download with its files, size, duration and errors. Show it in the folder, download it again, export CSV or JSON.                                                                                                                                                                                                                                                                                                                                                           |
| Watchlist               | Follow creators on any site, only one tag of a creator, or a channel of a Discord server. They are checked on a schedule; new posts raise a badge and a notification and can be downloaded automatically, each with its own options. Posts a site adds late, further down the list, are found too. All new posts, or picked ones, are downloaded or marked as seen.                                                                                                                        |
| Favorites               | Bookmark posts and creators with notes, download them again in one click, import and export the list. A star on a tag keeps only that tag.                                                                                                                                                                                                                                                                                                                                                 |
| Statistics              | Lifetime totals, the last twelve months, most downloaded creators, files by kind, and a check that finds deleted or moved files and downloads just those again (also on the Tools page).                                                                                                                                                                                                                                                                                                   |
| Healthy files           | On the Tools page: reads every file saved from the sites that came with a checksum and compares it with the checksum from when it was saved, also inside ZIP archives and comics. Damaged files can be downloaded again, and the damaged one is kept under another name. Files from outside hosts have no checksum to compare with.                                                                                                                                                        |
| AI tags (add-on)        | Optional, computers only, under Settings > Add-ons: your computer gives saved pictures simple tags, such as hair color or scenery, that the Library can be searched for. Pictures stay on the computer.                                                                                                                                                                                                                                                                                    |
| Make a PDF              | On the Tools page, or from a post or creator in the Library: turns saved pictures into a PDF. Pick posts and single pictures and change their order; one PDF per post or one for all; pages like the pictures, A4 or Letter; original quality or a smaller file.                                                                                                                                                                                                                           |
| Where is this from?     | On the Tools page, or by dropping a file on the window: finds the posts a picture, video or other file was in, even when it was renamed. Only the file's SHA-256 is sent to the sites, never the file or its name.                                                                                                                                                                                                                                                                         |
| Move to another site    | On the Tools page: creators you follow or starred on Kemono move to Pawchive, or the other way round, with their settings, notes and what you saw already.                                                                                                                                                                                                                                                                                                                                 |
| Organize files          | On the Tools page: renames and moves files you already have to the folder and file names set in Settings, also files saved by older versions or by other downloaders such as KemonoDownloader. Files are recognised by their content, every move is shown before anything happens, nothing is overwritten, and a run can be undone.                                                                                                                                                        |
| Files you brought along | Copied a download folder from another computer or phone? The same tool can also just remember the files where they are, so the app knows them and marks posts that have all of theirs as downloaded. Nothing is moved or changed; on Android this is all the tool does.                                                                                                                                                                                                                    |
| Portable mode           | With a `data` folder next to the program, settings, library and logs stay there, so the app runs from a USB stick.                                                                                                                                                                                                                                                                                                                                                                         |
| Backup                  | Settings, watchlist, favorites, history and the record of what was downloaded in one file, restored on another computer or phone, also right at the first start. The files themselves are not in it: copy the download folder over, then restore.                                                                                                                                                                                                                                          |
| Tray and background     | Closing the window keeps the app in the tray; progress shows on the tray tooltip and the taskbar button. Optional start at sign-in.                                                                                                                                                                                                                                                                                                                                                        |
| Notifications           | Finished downloads, problems and new posts, in your language, optionally without titles or names.                                                                                                                                                                                                                                                                                                                                                                                          |
| Logs and help           | A live, searchable activity log, also written to a rotating file, and a searchable guide inside the app.                                                                                                                                                                                                                                                                                                                                                                                   |
| Update check            | Looks for a newer version at start and now and then while running, says it once in a notification (unless those are limited to problems or off), and points to Ko-fi (or the source). It never installs anything by itself.                                                                                                                                                                                                                                                                |

**Interface**

| Feature                | What it does                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fifteen languages      | English, Filipino, Japanese, Korean, Simplified and Traditional Chinese, Spanish, Brazilian Portuguese, Russian, German, French, Italian, Indonesian, Vietnamese and Thai.                                                                                                                                                                                                                                                   |
| Eleven themes          | Midnight, Graphite, Plum, Forest, Ember, Ocean, Cherry, Pitch black, Light, Paper and Mint, or Match system, with six accent colors or your own.                                                                                                                                                                                                                                                                             |
| Hand-drawn looks       | Night ink, Sketchbook, Riso print, Blueprint, Neon and Sticker pack. Each redraws every icon in its own style and brings its own colors, paper, panels and buttons, with a waving cat on empty pages; Standard keeps your theme and accent. [See them](#hand-drawn-looks).                                                                                                                                                   |
| Layouts                | Simple, Standard, Power and Gallery arrange the window differently, with every feature in each; switch single parts for your own mix. [See them](#layouts).                                                                                                                                                                                                                                                                  |
| Compact mode           | The sidebar folds to icons (Ctrl+B), and pages you rarely need wait under More; tooltips float above everything and never get cut off.                                                                                                                                                                                                                                                                                       |
| Settings search        | Find any setting by typing (Ctrl+F; it goes to the search field of the other pages, too).                                                                                                                                                                                                                                                                                                                                    |
| Privacy blur           | Thumbnails, avatars, banners and the Library stay blurred until pointed at, for sharing the screen or working in public.                                                                                                                                                                                                                                                                                                     |
| Text size and contrast | Text and controls up to twice as large (computers), and a high-contrast choice. Android follows its own text size.                                                                                                                                                                                                                                                                                                           |
| Typography             | JetBrains Mono throughout, with icons drawn for the app: two tones, large, and the same in every page. The logo takes the colors of your theme and look.                                                                                                                                                                                                                                                                     |
| Keyboard               | Ctrl+L link bar, Ctrl+V paste a link, Ctrl+Shift+B batch, Ctrl+B sidebar, Ctrl+1 to Ctrl+9 pages, Ctrl+, settings, Ctrl+F search on the page, Up and Down through posts, with Shift to pick them on the way, Ctrl+A all of them, Alt+Left and Alt+Right back and forward; in the viewers arrows, + and -, 0, 1, F, Space, J, L, M and Esc. On a Mac, Cmd instead of Ctrl. The full list is in Settings > Keyboard shortcuts. |
| Network                | System proxy (Windows, macOS, and GNOME, Cinnamon, MATE or KDE on Linux; Android's is not read), no proxy, a custom HTTP, HTTPS or SOCKS5 proxy, or Tor, for every request and every picture; a total speed limit. Connection help finds out why a site cannot be reached and sets up Tor or a VPN program running on the computer.                                                                                          |

## Screenshots

|                                                                            |                                                                        |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| ![Start page](docs/screenshots/browse.png)                                 | ![A post with its files](docs/screenshots/post.png)                    |
| ![The Library](docs/screenshots/library.png)                               | ![The Library's viewer with zoom](docs/screenshots/library-viewer.png) |
| ![Outside links of a post](docs/screenshots/links.png)                     | ![Creator search](docs/screenshots/search.png)                         |
| ![Downloads](docs/screenshots/downloads.png)                               | ![Compact sidebar](docs/screenshots/compact.png)                       |
| ![Watchlist](docs/screenshots/watchlist.png)                               | ![Statistics](docs/screenshots/statistics.png)                         |
| ![Favorites](docs/screenshots/favorites.png)                               | ![History](docs/screenshots/history.png)                               |
| ![Settings](docs/screenshots/settings.png)                                 | ![Pairing with the browser extension](docs/screenshots/pairing.png)    |
| ![Batch queue, light theme](docs/screenshots/batch-light.png)              | ![The welcome screen of a first start](docs/screenshots/setup.png)     |
| ![Make a PDF](docs/screenshots/pdf.png)                                    | ![Where is this from?](docs/screenshots/source.png)                    |
| ![Organize downloaded files on the Tools page](docs/screenshots/tools.png) | ![Picking a hand-drawn look in Settings](docs/screenshots/looks.png)   |

### Layouts

Settings > Layout only moves things around: every feature is in all four. New installs start in Simple; the button beside Minimize goes to the small window and back.

| ![Simple](docs/screenshots/layout-simple.png)         | ![Standard](docs/screenshots/creator.png)          |
| ----------------------------------------------------- | -------------------------------------------------- |
| **Simple**: one small window. Paste, pick, done       | **Standard**: menu, posts and details side by side |
| ![Power](docs/screenshots/layout-power.png)           | ![Gallery](docs/screenshots/layout-gallery.png)    |
| **Power**: a sortable table and the downloads in view | **Gallery**: big pictures first                    |

### Hand-drawn looks

Settings > Appearance > Look redraws the whole app, every icon included. Here is the same creator page in each of the six:

| ![Night ink](docs/screenshots/look-ink.png)    | ![Sketchbook](docs/screenshots/look-sketchbook.png) |
| ---------------------------------------------- | --------------------------------------------------- |
| **Night ink**: wobbly ink lines on a dark page | **Sketchbook**: pencil with hatching on paper       |
| ![Riso print](docs/screenshots/look-riso.png)  | ![Blueprint](docs/screenshots/look-blueprint.png)   |
| **Riso print**: two offset print inks          | **Blueprint**: white drafting lines on blue         |
| ![Neon](docs/screenshots/look-neon.png)        | ![Sticker pack](docs/screenshots/look-sticker.png)  |
| **Neon**: glowing tubes on a dark wall         | **Sticker pack**: die-cut stickers                  |

### On Android phones

| ![Start page](docs/screenshots/android-browse.png)   | ![A creator's posts](docs/screenshots/android-creator.png) | ![Downloads](docs/screenshots/android-downloads.png)                               | ![The Library](docs/screenshots/android-library.png) |
| ---------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------- |
| ![The More sheet](docs/screenshots/android-more.png) | ![Settings](docs/screenshots/android-settings.png)         | ![What Android must allow, at the first start](docs/screenshots/android-setup.png) |                                                      |

The screenshots use the app's demo data.

## Getting the app

- **Official build:** installers for Windows (setup, MSI and portable), macOS (universal DMG for Apple Silicon and Intel), Linux (AppImage, deb, rpm) and Android (APK for 64-bit and 32-bit ARM phones and tablets) are on [Ko-fi](https://ko-fi.com/izeno). The macOS app needs macOS 11 (Big Sur) or newer, with its system updates: older web engines cannot draw the app's colors. To uninstall, remove it like any other app; [PRIVACY.md](PRIVACY.md#removing-your-data) says which folders hold what it remembers.
- **Build it yourself:** free, see [below](#building-it-yourself) (and [Android](#android) for the APK).

The desktop installers are not code-signed yet: Windows SmartScreen and macOS Gatekeeper ask for confirmation the first time. On Windows choose **More info > Run anyway**; on macOS try to open the app, then press **Open Anyway** in **System Settings > Privacy & Security** (macOS 14 and older: right-click the app and choose **Open**).

On Android, open the APK on the phone or tablet. The first time, Android asks to allow installing apps from the browser or file app that opened it; Google Play Protect may also ask to confirm an app it has not seen before. A newer official APK installs over the old one and keeps everything. An APK built from source is signed with a different key, so Android will not install one over the other: uninstall first (that removes the app's data; export a backup in Settings before).

On Windows the app uses the Microsoft Edge WebView2 Runtime, which Windows 10 and 11 already include. On Linux it needs WebKitGTK 4.1, which the packages pull in.

## On Android

The same app runs on Android 8.0 and newer, on phones and tablets. Phones get a bar at the bottom (Browse, Downloads, Library, Watchlist, and More for the other pages); tablets keep the sidebar. Pictures and videos take the whole screen as in the phone's own gallery: a tap hides the buttons, a swipe moves on, and a swipe down closes them.

- **Downloads keep going in the background**, with their progress in a notification. Back on the first page leaves the app running. Swiping it away from the recent apps ends it, and its downloads with it; they resume when the app is opened again.
- **Share a link to the app** from the browser or any other app, even inside a longer text, or open Pawchive, Kemono and Coomer links with it.
- **The first start** asks for the language, then for what Android has to allow:
  - **All files access** (required): downloads go to `Download/Pawchive` in the device's storage, where gallery and file apps see them. The folder can be changed in Settings.
  - **Notifications** (recommended): download progress and finished downloads.
  - **Opening site links** (optional): from Android 12 on, links to the sites open in the browser until the app is allowed to open them, under _Open by default_ in its system settings. The setup screen and Settings open that page.
- **Moving from another device:** copy the download folder into `Download/Pawchive`, then restore a backup, or use _Files you brought along_ on the Tools page.
- **Not on Android:** the four layouts, renaming and moving downloaded files, portable mode, the tray, start at sign-in, the browser extension, watching copied links, the AI tags add-on, quit, sleep or shut down when done, a folder chosen per download (downloads go to the folder from Settings), full screen and keyboard shortcuts.

## Using it

The first time it starts, the app asks for its language and the download folder (on Android, for the access it needs instead).

1. Copy a link from pawchive.pw, kemono.cr or coomer.st and paste it into the bar at the top of **Browse** (or press Ctrl+L, or drag the link onto the window; on Android, share it to the app). Or type a creator's name to search.
2. A post opens with its files, a creator with their posts. Pick what you want; **Filters** narrows posts down by title or date.
3. Press **Download**. Beside it you choose whether to save the post text, skip files you have and where to save; **More options** (**Download options** in the Simple layout) has **Separate files**, **ZIP archive**, **Comic book**, **Thumbnails** or **Link list**, files from outside links and file filters.
4. Follow it in **Downloads**, or close the window: the app keeps working in the tray and tells you when it is done. On Android it keeps working in the background, with its progress in a notification.

A link to Mega, Google Drive, Dropbox, Pixeldrain or MediaFire can be pasted by itself: its files are listed, to pick and download. To queue many links at once, open **Batch** (Ctrl+Shift+B). To follow a creator, press **Watch** on their page.

## File names and folders

Files go into your download folder, arranged by templates you can change in **Settings > File names** with a live preview:

| Template    | Default                                                                   |
| ----------- | ------------------------------------------------------------------------- |
| Folder      | `{site}/{creator} ({service})/{published:YYYY-MM-DD} {title} [{post_id}]` |
| File        | `{index:2}_{filename}`                                                    |
| ZIP archive | `{creator} - {published:YYYY-MM-DD} {title} [{post_id}]`                  |

To have everything of a creator in one folder instead of a folder for each post, set **Settings > Downloads > Folders** to **Folder per creator**. Files of different posts are always all kept: when two have the same name, the second gets the ID of its post, as in `04_Map [174858940].jpg`, or a number if you chose to keep both.

Tokens: `{site}` `{service}` `{creator}` `{creator_id}` `{post_id}` `{title}` `{published}` `{added}` `{date}` `{index}` `{count}` `{name}` `{filename}` `{ext}` `{hash}` `{role}`. Dates take a format (`{published:YYYY/MM}`), `{index}` a width (`{index:3}` gives `007`) and `{hash}` a length (`{hash:8}`).

Every value is cleaned so names are valid on Windows, macOS and Linux, cannot hide their real extension and can never point outside the download folder.

## Settings

| Group                  | Settings                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout                 | Simple, Standard, Power or Gallery; side menu, details beside posts, download list, how posts are shown                                                                                                                                                                                                                                                                                                                                                                                                         |
| Appearance             | Language, look, theme, accent color, animations, text size, high contrast, blur previews                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Downloads              | Download folder, default format, fast mode, simultaneous downloads (up to 5), time between requests (at least 1 s), speed limit, retries, automatic retries, download window, keep awake, free space to keep, existing files, duplicate skipping, the question before very large downloads, stopping at posts already downloaded, checksums, preview-only files, thumbnail fallback, post text, metadata, outside links, links file, comments, announcements, older versions, file dates, unpacking, file types |
| File names             | Folder, file and ZIP templates, words to remove                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Filters                | Keywords, skip words, where to look, newest posts, file types, names and sizes to keep or skip                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Add-ons                | AI tags for the Library (computers)                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Browser extension      | Accept downloads from the browser, pairing (a code withdrawn after five wrong tries), paired browsers and when each was last seen                                                                                                                                                                                                                                                                                                                                                                               |
| ZIP archives           | Part size or one archive per post, videos beside the archive                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Network                | Connection help, proxy (system, none, custom, Tor), proxy address                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Background and startup | Keep running in the tray, start at sign-in, start in the tray, copied links, notifications (and private notifications), watchlist interval, update check, history, log detail                                                                                                                                                                                                                                                                                                                                   |
| Keyboard shortcuts     | The shortcuts of the whole app and its viewers, for reference                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Data                   | Settings export and import, full backup and restore, open the data folder, forget remembered files, reset                                                                                                                                                                                                                                                                                                                                                                                                       |

## Privacy and politeness

No accounts, analytics or tracking. Settings, history, the watchlist and favorites stay in `library.db` in the app's folder on your device, and the logs in its log folder. The app connects only to the sites you use, to the file hosts of links you choose to download, to huggingface.co when you press Get for an add-on, and, if you leave the update check on, to GitHub. Mega keys are used on your device and never sent anywhere. The browser bridge listens on 127.0.0.1 only and only for a paired extension. See [PRIVACY.md](PRIVACY.md).

Each site asks clients for at most five downloads at once and one new request per second. The app keeps to both across all sites together, identifies itself with its own user agent and a contact address, and when a site answers 429 (or 503 with Retry-After) every request to it waits as long as the site says.

## Building it yourself

You need [Node.js](https://nodejs.org) 22.12 or newer (22.22.2 to run the tests), [pnpm](https://pnpm.io) 10, and [Rust](https://rustup.rs) (stable). Follow the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your system (on Linux: WebKitGTK 4.1 and a few libraries).

```bash
git clone https://github.com/VoxDroid/PawchiveDownloader.git
cd PawchiveDownloader
pnpm install
pnpm tauri build
```

The installers land in `src-tauri/target/release/bundle/`, the program itself in `src-tauri/target/release/`. Builds made from source call themselves **Built from source** on the About page.

### Android

You also need [Android Studio](https://developer.android.com/studio) (or the command-line tools) with the SDK platform for API level 37, the NDK, and Java 17 or newer (Android Studio's own will do). Set `ANDROID_HOME`, `NDK_HOME` and `JAVA_HOME`, add the Rust targets, and build:

```bash
rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
pnpm tauri android build --apk                    # every processor type
pnpm tauri android build --apk --target aarch64   # only 64-bit ARM, what nearly every phone has
pnpm tauri android dev                            # run on a device or an emulator, with hot reload
```

The APKs land in `src-tauri/gen/android/app/build/outputs/apk/`. An APK you build has the official app's package name but another key, so the two cannot update each other, and where Android's developer verification is enforced yours counts as unregistered: install it with `adb`, or through Android's advanced flow. A release APK is unsigned unless `src-tauri/gen/android/keystore.properties` names a signing key (it is never committed):

```properties
storeFile=/path/to/release.jks
password=...
keyAlias=...
```

On Windows the build links the app's library into the Android project with a symbolic link, which Windows allows only with **Developer Mode** on (Settings > System > For developers) or from an administrator terminal.

## Development

```bash
pnpm install
pnpm app:dev        # run the app with hot reload
pnpm dev            # only the interface, in a browser, on demo data
pnpm check          # lint, format, types, translations, interface tests
pnpm test:rust      # Rust unit and integration tests
pnpm run licenses   # write the list of parts and their licenses (after a dependency changes)
pnpm test:rust:coverage  # the same, and all of the code must be reached (Windows)
pnpm test:e2e       # interface tests in a browser (Playwright)
pnpm test:coverage  # interface tests that must reach every line and branch
pnpm test:e2e:coverage  # the same for the pages, in a browser
pnpm screenshots    # README screenshots from the demo data (SHOTS=android: phone only)
pnpm icons          # render the icon with Blender
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/TRANSLATING.md](docs/TRANSLATING.md).

## Project structure

```
src-tauri/            Rust: the app and its download engine
  src/pawchive/       sites (Pawchive, Kemono, Coomer), API client, creator lists, links, relay
  src/hosts/          Mega (with decryption), Drive, Dropbox, Pixeldrain, MediaFire
  src/net/            HTTP client, rate limiter, speed limit, proxies, Connection help, site pictures
  src/naming/         templates and safe file names
  src/jobs/           job model, filters, planning, engine, transfers, ZIP, unpacking
  src/unpack.rs       Tools > Unpack archives
  src/store/          SQLite library: queue, history, hashes, watchlist, favorites, read marks
  src/library.rs      statistics and the missing-file check
  src/listing.rs      the Library's listing, kept on disk and updated after downloads
  src/organize.rs     Tools: organizing downloaded files (and only remembering them), and undoing
  src/health.rs       Tools: checking saved files against their checksums
  src/moving.rs       Tools: moving creators to another site
  src/pdf/            Tools: making PDFs of saved pictures
  src/gallery.rs      the Library: folder scan, thumbnails, the pdl-media protocol
  src/inside.rs       what is in ZIPs and comics, read without unpacking them
  src/words.rs        the words of saved posts, for the Library's search
  src/index.rs        words.db: what the Library looks up and can read again
  src/bridge.rs       the browser extension's local server
  src/addons/         optional extras the user can get: AI tags
  src/updates.rs      looks for a newer version
  src/power.rs        keep-awake, free space, sleep and shut down
  src/watch.rs        scheduled watchlist checks
  src/app.rs          tray, notifications, clipboard, live updates
  src/window.rs       the window: its size, and changing between layouts
  src/android.rs      Android: file access, the download service, opening files, shared links
  gen/android/        the Android project (Kotlin: the activity, ShellPlugin, DownloadService)
  src/commands.rs     what the interface can call
  tests/              integration tests against a mock site, and live checks
src/                  Svelte 5 interface
  features/           Browse, Downloads, Library, History, Watchlist, Favorites, Statistics, Tools, PDF, Setup, Logs, Settings, Help, About
  ui/                 components, layout, theme, hand-drawn looks, state
  lib/                bridge to Rust, demo backend, translations, helpers
tests/                Vitest unit and component tests, Playwright UI tests
scripts/              font subsetting, app icon rendering, translations, license list, screenshots
docs/                 architecture, extension bridge, translating, screenshots
```

## Support the project

Pawchive Downloader is free to build. If it saves you time, the [official build on Ko-fi](https://ko-fi.com/izeno) is the simplest way to get it and to support its development. Starring the repository helps too.

## Disclaimer and ethical use

This project is not affiliated with Pawchive. Creators rely on their supporters: download only what you have the right to, keep it for personal use, and support the creators you enjoy on their own pages. You are responsible for how you use the app and for following the laws where you live.

## Credits

- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) and [Nerd Fonts](https://www.nerdfonts.com) (SIL Open Font License 1.1)
- [Noto Sans CJK](https://github.com/notofonts/noto-cjk) for Japanese, Korean and Chinese in the Linux app (SIL Open Font License 1.1)
- [Noto Sans](https://github.com/notofonts) Thai, Arabic, Hebrew and Devanagari in the Linux app (SIL Open Font License 1.1)
- Built with [Tauri](https://tauri.app), [Rust](https://www.rust-lang.org) and [Svelte](https://svelte.dev)
- The download policy follows [KemonoDownloader](https://github.com/VoxDroid/KemonoDownloader)
- Hand-drawn icon rendered with [Blender](https://www.blender.org)

## License

[MIT](LICENSE) © VoxDroid. The app's About page lists the licenses of the parts inside it.
