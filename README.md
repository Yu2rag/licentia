# Licentia

Licentia is an Android app for preparing the Egyptian nursing licensure exam. It works fully offline and needs no account.

## What it is

- 765 practice questions across 9 categories: adult health, maternal and women's health, pediatric nursing, fundamentals, management and leadership, critical care, pharmacology, mental health, community health.
- Study mode: the correct answer is marked and an explanation sits under every question.
- Exam mode: answers are hidden, a timer runs, and the score and a question-by-question review come at the end.
- A 71-term glossary.
- 7 themes, Arabic or English interface, adjustable text size and line spacing, and a night reading mode.
- Progress, levels and a streak are stored on the device. No account, no tracking, no network permission.
- Explanations are written in plain Egyptian Arabic.

## Requirements

- An Android phone, 6.0 or newer.
- A small amount of free storage.
- No internet connection and no account after installing.

## Install

1. Download `Licentia.apk` from the latest release.
2. If Android warns about installing from an unknown source, allow your browser or file manager to install apps in the device settings.
3. Open the file and tap Install.

## Download

The latest APK is always at:

```
https://github.com/Yu2rag/licentia/releases/latest/download/Licentia.apk
```

Every version is listed on the [releases page](https://github.com/Yu2rag/licentia/releases). The download button on the landing page points at the `latest` link, so a new release named `Licentia.apk` takes over without touching the page.

## What is in this repo

| File | What it is |
| --- | --- |
| `index.html` | The landing page. One self-contained file: the font, the icon and the screenshots are embedded, so it makes no external requests. |
| `README.md` | This file. |
| `COPYRIGHT.txt` | The copyright and ownership notice. |
| `icon.png` | The app icon, 512x512, also used as the page favicon. |

## How the page is published

GitHub Pages serves `index.html` from the `main` branch at the repository root, so the page lives at https://yu2rag.github.io/licentia/. Pushing to `main` republishes it.

## Note on the app build

The Android app is built separately. This repository hosts the landing page and the release asset, not the app source code.

## Licence

All rights reserved. See [COPYRIGHT.txt](COPYRIGHT.txt) for the terms.

## Developer

Yusuf Abd El-hamid, Cairo, Egypt
yusufabdelhamid489@gmail.com
