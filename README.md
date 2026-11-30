# Anti ans

A small browser extension that hides your grade on [ans.app](https://ans.app), so you can read your feedback before you see the number.

## Install

| Browser | Status |
| --- | --- |
| Firefox | Coming soon |
| Chrome | Coming soon |

Until the store listings are live, you can load the extension manually (see below).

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

The same `manifest.json` works in both browsers. The `browser_specific_settings.gecko` block is only used by Firefox, and Chrome ignores it. Before publishing to Firefox, replace the placeholder extension ID (`anti-ans@example.com`) with your own unique ID.

## Publishing

- **Firefox:** submit the extension at [addons.mozilla.org](https://addons.mozilla.org) for signing.
- **Chrome:** upload a zip of the extension folder in the [Chrome Web Store developer dashboard](https://chrome.google.com/webstore/devconsole).

## License

Add a license of your choice here, for example MIT.