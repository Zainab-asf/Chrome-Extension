# Quote Chrome Extension

A lightweight Chrome extension that shows a random inspirational quote in a popup and lets you copy it to the clipboard with one click.

## Features

- **New Quote** — picks a random quote from a built-in list
- **Copy Quote** — copies the current quote to the clipboard with a short confirmation
- Built on Manifest V3 with only the `activeTab` permission

## Files

| File | Purpose |
|---|---|
| `manifest.json` | Extension manifest (Manifest V3) |
| `popup.html` | Popup layout and styles |
| `popup.js` | Quote list, random selection and copy logic |
| `icons/` | Extension icons (16, 32, 48, 128 px) |

## Installation

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the project folder.
5. Pin the extension and click its icon to open the popup.

## Customising

Add or edit quotes in the `quotes` array at the top of `popup.js`, then click **Reload** on the extension card in `chrome://extensions`.
