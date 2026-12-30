---
title: "Install CTPBOK & read offline"
keywords: CTPBOK, install, PWA, offline, app
sidebar: mydoc_sidebar
permalink: install-ctpbok.html
folder: site
---

CTPBOK can be installed directly from this website — no app store, no separate download, no account. The installed app is this same reference, in its own window, synchronized with the authoritative web corpus at [ctpbok.org](https://ctpbok.org/). It keeps working offline: pages you have read are stored on your device automatically, and you can download the complete corpus below for full offline consultation, including search.

<div class="pwa-panel" aria-label="Installation and offline status">
<p><strong data-pwa-connection>Checking connection…</strong></p>
<p data-pwa-installed-state>Checking installation state…</p>
<p data-pwa-cached-pages>Counting pages stored on this device…</p>
<p class="pwa-meta"><span data-pwa-version></span> · <span data-pwa-storage></span></p>
<div class="pwa-actions">
<button type="button" class="pwa-primary" data-pwa-install>Install CTPBOK</button>
<button type="button" data-pwa-check-update>Check for updates</button>
</div>
</div>

## Install

Use the **Install CTPBOK** button in the toolbar (or above). Where your browser supports it, that opens the native installation prompt. Otherwise it shows instructions for your platform:

- **Windows, macOS, Linux, ChromeOS (Chrome / Edge):** the install icon in the address bar, or the browser menu's “Install CTPBOK”. The app opens in a dedicated window without browser toolbars, with shortcuts to Search, the Glossary, and the Domains.
- **Android (Chrome):** browser menu → “Install app”. CTPBOK gets its own icon and full-screen window.
- **iPhone / iPad (Safari):** Share → “Add to Home Screen”. CTPBOK opens full-screen from its icon.
- **macOS (Safari):** File → “Add to Dock…” (macOS Sonoma or later).
- **Firefox:** desktop Firefox does not offer web-app installation; the site — including offline reading of visited pages — still works fully in the browser. Use Chrome, Edge, or Safari for the installed window.

Installation is optional and quiet: nothing is prompted at you, and the website behaves identically whether or not you install it. Deep links, bookmarks, and section URLs work the same in the browser and in the app.

## Read offline

Three tiers, so storage stays under your control:

1. **App shell** — the home page, search, navigation, fonts, and styling are stored on first load, so the app always opens offline.
2. **Pages as you read** — every article you open is kept on the device and refreshed whenever you revisit it online. Search also works offline once its index has loaded.
3. **Complete corpus (optional)** — download every article, the search and glossary indexes, and optionally all figures, for full offline consultation. This is a few tens of megabytes; do it on Wi-Fi if data is metered.

<div class="pwa-panel" aria-label="Offline corpus download">
<div class="pwa-actions">
<button type="button" class="pwa-primary" data-pwa-download="complete">Download complete corpus (with figures)</button>
<button type="button" data-pwa-download="text">Download text &amp; search only</button>
<button type="button" data-pwa-clear>Remove downloaded corpus</button>
</div>
<progress class="pwa-progress" data-pwa-progress-bar max="100" value="0" hidden aria-label="Corpus download progress"></progress>
<p data-pwa-progress aria-live="polite">Nothing is downloaded until you ask. Re-running a download refreshes the stored corpus to the current edition.</p>
</div>

## Updates

The website remains the single source of truth. When a new version is published, the app detects it and offers **Reload to update** — it never swaps content mid-read, and updating never discards your downloaded corpus. Online, articles are always fetched fresh first; the stored copy is only a fallback. You can also check manually with the button above.

## What needs a connection

External links (the Zenodo DOI record, GitHub, the CC BY 4.0 license text) and [MCP connectivity](connect-via-mcp.html) are network features: offline, they fail gracefully with an offline notice rather than breaking the reference. Everything in the corpus itself — text, figures, glossary, and search — is self-contained once downloaded.

## Privacy

The installed app is the website: no account, no tracking added by the app layer, and no data leaves your device. Cached pages and your theme/install preferences live in your browser's storage for this site; removing the downloaded corpus above, or clearing site data in your browser, deletes them.
