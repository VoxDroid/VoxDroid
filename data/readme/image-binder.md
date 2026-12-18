<h1 align="center">Image Binder</h1>

<p align="center">
  Legacy Windows Images-to-PDF Conversion Utility (.NET Framework 4.8)
</p>

> **Archived / Historical Project Notice:** Image Binder (originally released in January 2024) is preserved here as part of project history and is no longer actively maintained. Issues, pull requests, and new releases are closed. A modern, cross-platform reimagining of this concept is planned in a separate repository.

<div align="center">
  <img width="1280px" src="https://raw.githubusercontent.com/VoxDroid/Image-Binder/master/Resources/IMAGE%20BINDER%20(1280%20x%20640%20px).png" alt="Image Binder Banner">
</div>

<div align="center">
  <img alt="Status: Archived" src="https://img.shields.io/badge/status-archived-6c757d?style=flat-square">
  <a href="https://github.com/VoxDroid/Image-Binder/releases">
    <img alt="GitHub all releases" src="https://img.shields.io/github/downloads/VoxDroid/Image-Binder/total?style=flat-square">
  </a>
  <a href="https://github.com/VoxDroid/Image-Binder">
    <img alt="GitHub repo size" src="https://img.shields.io/github/repo-size/VoxDroid/Image-Binder?style=flat-square">
  </a>
  <a href="https://github.com/VoxDroid/Image-Binder/commits/master">
    <img alt="Last Commit" src="https://img.shields.io/github/last-commit/VoxDroid/Image-Binder?style=flat-square">
  </a>
  <a href="https://github.com/VoxDroid/Image-Binder/blob/master/LICENSE.txt">
    <img alt="License" src="https://img.shields.io/github/license/VoxDroid/Image-Binder?style=flat-square">
  </a>
</div>

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [System Requirements](#system-requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Screenshot](#screenshot)
- [Changelog](#changelog)
- [Project Policies](#project-policies)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Introduction

**Image Binder** is a Windows Forms desktop application built in C# (.NET Framework 4.8) to convert and combine multiple JPG, JPEG, and PNG images into a single PDF document. It was one of the earliest public VoxDroid projects, combining `PdfSharp`, `Magick.NET` (ImageMagick), and `iText` for compression, metadata embedding, and batch folder processing.

## Features

- **Customizable Image Compression:** Adjust compression quality (1–100%) to balance file size and visual fidelity, or enable lossless mode to preserve original images.
- **Drag-and-Drop & Batch Folders:** Add individual images or recursively scan directories and subfolders.
- **Image Previews:** Preview thumbnails before binding, with double-click shortcuts to open original files or containing folders.
- **Flexible Sorting:** Sort images by insertion order (Image ID) or alphabetically by filename.
- **PDF Metadata:** Embed title, author, subject, and keywords directly into the output PDF.
- **Supported Formats:** Validates and processes `JPG`, `JPEG`, and `PNG` files.
- **Background Processing:** Runs PDF generation asynchronously with progress tracking and an abort option.
- **Window & UI Preferences:** Persistent Always-on-Top and tooltip visibility toggles.

## System Requirements

- **Operating System:** Windows 10 or later (64-bit)
- **Runtime:** .NET Framework 4.8
- **Disk Space:** ~50 MB for installation, plus temporary space during PDF generation
- **Memory:** 4 GB RAM minimum (8 GB recommended for large batches)

## Installation

1. Visit the [v1.0.0 Release page](https://github.com/VoxDroid/Image-Binder/releases/tag/v1.0.0).
2. Download `ImageBinderv1.0.0.msi` and run the installer.
3. Launch **Image Binder** from the Start Menu or desktop shortcut.

> **Note:** Administrative privileges may be required by Windows Installer (`.msi`). Because this repository is archived, no further installer builds or dependency updates will be published.

## Usage

1. **Add Images:** Drag and drop `JPG`, `JPEG`, or `PNG` files/folders into the list, or use **Select Files** / **Select Folders**.
2. **Configure Compression:** Adjust the quality slider (1–100%) or check **Lossless Mode**.
3. **Choose Order:** Pick **Bind Option 1** (insertion order) or **Bind Option 2** (alphabetical by filename).
4. **Add Metadata (Optional):** Fill in **Title**, **Author**, **Subject**, and **Keywords** (click the metadata label to clear all fields).
5. **Bind to PDF:** Click **Bind**, choose an output path, and monitor progress (or click **Abort** to cancel).

## Screenshot

<div align="center">
  <img src="https://raw.githubusercontent.com/VoxDroid/Image-Binder/master/Resources/ImageBinder.PNG" alt="Image Binder Interface">
</div>

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the historical release record.

## Project Policies

Because Image Binder is archived, active contributions, support responses, and security updates have concluded. The historical policy documents remain in the repository for reference:

- [Contributing Guidelines](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Support Guide](SUPPORT.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

## License

Image Binder is licensed under the [MIT License](LICENSE.txt). See [LICENSE.txt](LICENSE.txt) for details.

## Acknowledgements

- **PdfSharp / PdfSharpCore** — PDF document creation
- **Magick.NET (ImageMagick)** — Image processing and compression
- **iText / iTextSharp** — PDF metadata handling
- **Guna.UI2 & Bunifu UI** — Windows Forms UI components
- **VoxDroid** — Original author and maintainer

---

<div align="center">
  <p><strong>Created by <a href="https://github.com/VoxDroid">VoxDroid</a> (2024)</strong></p>
</div>
