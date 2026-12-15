<p align="center">
  <img src="branding/logo-black-512.png" width="128" alt="ViewBack logo">
</p>

<h1 align="center">ViewBack – View Counts for X</h1>

<p align="center">
  Brings post view counts back to your X feed, right where they used to be.<br>
  No extra requests. No data collected. No setup.
</p>

<p align="center">
  <a href="https://github.com/muhammedilyasy/viewback/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/muhammedilyasy/viewback?label=download&color=000"></a>
  <img alt="Manifest V3" src="https://img.shields.io/badge/manifest-v3-000">
  <img alt="Permissions" src="https://img.shields.io/badge/permissions-none-000">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-000"></a>
</p>

![ViewBack shows view counts in the X feed](branding/store/screenshot-1.png)

## Why

X stopped showing view counts in the timeline and put a Grok button where the views button used to be. You can still see views when you open a post, but not while scrolling.

ViewBack puts the views button back on every post and reply in your feed, between Like and Bookmark.

## How it works

X didn't remove view counts from its API. Every post the web app downloads still includes its view count. The app just has a client-side feature flag, `responsive_web_grok_replaces_view_count_enabled`, that swaps the views button for Grok.

ViewBack runs one small script before X loads and sets that flag to `false` in the places X reads it:

| Where X reads the flag | What ViewBack does |
| --- | --- |
| `window.__INITIAL_DATA__.featureSwitchPayload.features` | Sets the flag to `false` in the page's startup data |
| `window.__INITIAL_STATE__.featureSwitch` (`defaultConfig`, `user.config`) | Sets the flag to `false` in X's saved app state |
| `/1.1/help/settings.json` (fetch and XHR) | Sets it to `false` again when X refreshes its settings mid-session |

X then draws its own views button, so the icon, number format, hover effect and analytics link are exactly what they used to be.

![Every post and reply](branding/store/screenshot-2.png)

## Install

### From GitHub (now)

1. Download `viewback-<version>.zip` from the [latest release](https://github.com/muhammedilyasy/viewback/releases/latest) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the unzipped folder.
4. Reload x.com.

This also works in Edge, Brave, Arc and other Chromium browsers.

### Chrome Web Store

Submission pending. Item ID: `gfakhhnkjgdekjmcckmgcieagaoemidg`. The link will be added once it’s live.

## Privacy

![Light, private, invisible](branding/store/screenshot-3.png)

- **0 extra network requests.** ViewBack doesn't fetch anything.
- **No data collected.** No tracking, no analytics, no servers.
- **No permissions.** It only runs a content script on `x.com`, `twitter.com` and `pro.x.com`.

See [PRIVACY.md](PRIVACY.md).

## Project layout

```
manifest.json          Extension manifest (MV3)
content.js             The whole extension: flips the feature flag
icons/                 16/32/48/128 px icons
branding/
  logo-black.svg       Logo source (1024 px PNG alongside)
  store/               Store screenshots and promo tiles
  *.html, store.css    Sources for the store graphics
  store-listing.md     Chrome Web Store listing copy
```

## If it stops working

X may rename the flag. Add the new name to `FLAGS` at the top of [`content.js`](content.js) and open a PR, or [file an issue](https://github.com/muhammedilyasy/viewback/issues).

## Build a release zip

```sh
zip -X viewback-<version>.zip manifest.json content.js icons/*.png
```

## Credits

The feature-flag approach was first spotted by [XOutlier](https://xoutlier.com).

## Disclaimer

ViewBack is an independent project. It is not affiliated with, endorsed by or sponsored by X Corp. "X" is a trademark of X Corp.

## License

[MIT](LICENSE)
