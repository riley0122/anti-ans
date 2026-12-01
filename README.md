# Anti ans

A small browser extension that hides your grade on [ans.app](https://ans.app), so you can read your feedback before you see the number.

## Install

| Browser | Status |
| --- | --- |
| Firefox | Awaiting review... |
| Chrome | [Published!](https://chromewebstore.google.com/detail/Anti%20ans/eenfeaelocnlalfcdnhbgbgajicfhakf) |

## Run it locally

Download or clone this repository first.

### Firefox

1. Open `about:debugging` and choose **This Firefox**.
2. Click **Load Temporary Add-on**.
3. Select the `manifest.json` file from this folder.

Temporary add-ons are removed when Firefox restarts.

### Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.

## How it works

The extension runs a content script on `https://ans.app/*` once the page has loaded. The script finds the grade on the page and hides it. It needs no special permissions and does not collect or send any data.

## Project structure

```
.
├── manifest.json        # Extension manifest (Manifest V3)
├── anti-ans-logo.png    # Icon
└── scripts/
    └── content.js       # Content script that hides the grade
```

## Firefox and Chrome support

The same `manifest.json` works in both browsers. The `browser_specific_settings.gecko` block is only used by Firefox, and Chrome ignores it.

## License

This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
