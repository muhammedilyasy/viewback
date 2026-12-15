# ViewBack – Chrome Web Store listing

## Package
dist/viewback-1.0.0.zip (also attached to the GitHub release v1.0.0)

**Homepage / support URL:** https://github.com/muhammedilyasy/viewback

## Store listing
**Name (from manifest):** ViewBack – View Counts for X

**Summary (from manifest, ≤132 chars):**
Brings post view counts back to your X feed, in the same spot they used to be. No extra requests, no data collected.

**Category:** Social & Communication (fallback: Tools)

**Language:** English

**Description:**
X stopped showing view counts in the feed. You now have to open a post to see how many people saw it, and the views button was replaced by a Grok button.

ViewBack puts view counts back on every post and reply in your timeline, right where they used to be: between Like and Bookmark.

HOW IT WORKS
X still sends view counts to your browser. The web app just has a display setting that swaps the views button for Grok. ViewBack switches that one setting off in your browser, so X shows its own views button again. Because it's X's own button, the icon, number format and link to post analytics look exactly as before.

WHY IT'S LIGHT
• 0 extra network requests. It doesn't fetch anything.
• No data collected. No tracking, no analytics, no servers.
• No settings. Install it and reload X.
• One small script that only runs on x.com and twitter.com.

ViewBack is an independent project. It is not affiliated with, endorsed by, or sponsored by X Corp.

**Graphics:**
- Icon: icons/icon128.png
- Screenshots (1280×800): branding/store/screenshot-1.png, screenshot-2.png, screenshot-3.png
- Small promo tile (440×280): branding/store/promo-small-440x280.png
- Marquee (1400×560): branding/store/promo-marquee-1400x560.png

## Privacy practices
**Single purpose:** Shows post view counts in the X (Twitter) timeline by turning off the X web app's client-side setting that hides them.

**Host permission justification (x.com, twitter.com, pro.x.com):** The extension runs one content script on X pages, before X loads, to set the display flag `responsive_web_grok_replaces_view_count_enabled` to false in X's own feature-flag data. It doesn't read, store or send any page content.

**Remote code:** No. All code is in the package.

**Data usage:** Collects no user data. All "data collected" boxes are unchecked. Certify: not sold to third parties, not used for unrelated purposes, not used for creditworthiness or lending.

**Privacy policy URL:** https://github.com/muhammedilyasy/viewback/blob/main/PRIVACY.md

## Distribution
Public, all regions, free.
