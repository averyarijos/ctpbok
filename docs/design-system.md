# CTPBOK visual design system
## Cybernetic Editorial Minimalism

The Version 3.0 web edition retains its original reference content, navigation data, images, and publication metadata. This design system is a presentation layer, not a new edition of the intellectual content. The authoritative Version 3.0 edition and its web architecture informed the reading and navigation hierarchy.

The visual balance is approximately 70% scientific editorial/engineering documentation, 20% computational identity, and 10% restrained cyberpunk. Use a quiet reading surface, precise rules, typographic hierarchy, a limited accent palette, and an unobtrusive drafting grid on the home masthead. Do not introduce terminal effects, decorative badges, new claims, or new analytical imagery.

## Tokens and typography

Semantic variables are centralized in `assets/css/style.css`. Both themes are complete, with the same structure.

| Token | Scientific Editorial (light) | Obsidian Cybernetic (dark) |
|---|---|---|
| Background | #F7F9FB | #0B0F14 |
| Content surface | #FFFFFF | #141C26 |
| Elevated surface | #EEF3F7 | #1B2531 |
| Structural border | #E2E8F0 | #2A3645 |
| Text | #17212B | #E6EDF3 |
| Muted text | #526273 | #9BAAB9 |
| Primary accent/focus | #006D77 | #00D9E8 |
| Secondary accent | #6652A3 | #9B8AFB |
| Interactive border | #718496 | #687D91 |
| Active surface | #E1F2F3 | #12323B |
| Figure canvas | #FFFFFF | #FFFFFF |

Space Grotesk (400–700) is used for headings/brand, Inter (400–700) for prose and controls, IBM Plex Mono (400) for identifiers and metadata. Self-hosted WOFF2 Latin/Latin Extended subsets use `font-display: swap`; system, Unicode and monospace fallbacks handle unsupported characters. Font files and SIL Open Font License notices are in `assets/fonts/`. Fonts originate from Google Fonts, with no third-party requests at runtime. Body line height is 1.72; prose targets 76ch; headings use responsive clamp sizing. The accent section-number span preserves the original text and ID.

## Layout and components

Spacing scale: 4, 8, 12, 16, 24, 32, 48px at a 16px default root. Use semantic variables when extending the CSS. Maximum shell 105rem; wide sidebar 18.5rem, context rail 14rem, reading article up to 52rem. Over 1220px uses three regions; 881–1220px uses two regions with a collapsible page outline above the article; at 880px and below the reference navigation becomes a keyboard-operable drawer. At 430px and below search gets a dedicated row and pagination stacks. Header height is observed rather than assumed. No scroll hijacking.

- `_layouts/default.html`: pre-paint theme preference, shared masthead, primary content, sidebar and context rail, unchanged footer. Existing metadata and page URLs retained.
- `_includes/topnav.html`: primary navigation, search and labeled native appearance selector. The header search (and the search-page input) opens a live suggestions dropdown as the reader types: ranked operation/article/glossary suggestions with highlighted matches and snippets, start-here shortcuts on empty focus, and a "See all results" row pinned to the popup bottom outside the scrolling suggestion list (popup capped at min(70dvh, 28rem)). It follows the combobox/listbox pattern (arrow keys, Home/End, Escape, aria-activedescendant, polite result-count status), lazy-loads the existing `search.json` and operation indexes once, clamps inside the viewport at mobile widths, uses the semantic surface/border/accent/active/shadow tokens in both themes, and is hidden in print. `/` focuses the header search from outside text fields (a `kbd` hint chip shows in the empty, unfocused box).
- `_includes/sidebar.html`: native details/summary per existing folder in the original sequence; current folder expanded and selected page identified with aria-current. Session storage preserves expanded groups and sidebar scroll; only the sidebar scrolls to reveal the selected link.
- `_includes/page-navigation.html`: breadcrumbs and previous/next from the unchanged navigation data.
- `_includes/context.html`: contextual outline derived from existing heading IDs, with reading-position highlighting.
- `_layouts/page.html`: reading hierarchy and preserved title, Edit me, and source content. Article header tools (Copy citation with the Version 3.0 DOI, bookmark toggle, read-time estimate), a trust/feedback footer line (Version 3.0 + DOI + prefilled GitHub "Report an error" issue), heading copy-link anchors, a reading-progress bar, and a homepage "Continue reading" section (recently viewed + bookmarked) are progressive JS enhancements in `assets/js/site.js`; recent/bookmark data lives only in `localStorage` (`ctpbok.recent.v1`, `ctpbok.bookmarks.v1`, capped at 12, clearable from the homepage) and never leaves the browser. Deep-link fragments are re-aligned below the sticky header after load (cancelled by reader scrolling); headings carry `scroll-margin-top`. Interactive chrome is print-hidden; the trust line's version/DOI remain in print.
- `assets/js/site.js`: progressive presentation enhancement, theme, sidebar, context links, figure dialog, keyboard-accessible table scrolling, search-page results, the live search suggestions dropdown, and the reader tools above (shared index loading/scoring; suggestion text is built with DOM text nodes and `mark` elements, never `innerHTML`).
- Existing bold textual labels become styled definitions, practice/caution blocks, operation labels and cross-reference treatment; content is never reclassified in source or rewritten. The identical initial title heading is visually suppressed but retains its original ID; other headings are left intact.
- Figures preserve their bytes, original proportions, original order, alt text and captions; white backgrounds remain white in either theme. Responsive wrappers and an optional native dialog for enlarging the original image do not redraw figures. Tables retain markup/data and obtain a focusable scroll region only when wider than their container.

## Interaction, accessibility and maintenance

Theme preference (`ctpbok.theme`) is stored locally; Light, Dark, System and live OS changes are supported. Early head initialization prevents incorrect-theme flashing; CSS preference media provides a no-script fallback. Details work natively without JS. Mobile drawer escapes with Escape; focus returns to its trigger. Interactions use 160ms transitions and honor reduced motion. Print uses a light, monochrome, reading-only layout. Navigation links have visible hover/current/focus states; links in prose remain underlined. The WCAG 2.2 AA target requires manual as well as automated evaluation. Never use structural borders as the sole boundary of a control; use the stronger interactive border.

Keep the existing `pages/`, `index.md`, `images/`, `_data/`, `search.json`, authorship, licensing, and scientific content unchanged for design-only changes. All inline assets must respect the deployed base path. Use the existing production workflow; build/test first in an isolated review branch. Do not edit `tools/write_shell.py` or the retained historical platform as part of ordinary theme maintenance: regenerating the legacy shell would overwrite the current layouts.

## Verification record

Baseline: `a4b0506586af8cfc156487cac75185d45d7911b8` (current main; incorporates the concurrent author-note addition without modifying it) (Version 3.0 web edition). Both baseline and candidate built successfully with Ruby 3.3.9 and the repository Gemfile, running the existing figure decode and Jekyll production build at `/ctpbok`. Original Markdown, sidebar ordering, topnav data, search and all image source files were unchanged. Rendered audit (`tools/audit_interface.py`) compared 173 HTML routes: no removed routes, no changed article HTML, no lost IDs, all 288 decoded images SHA-256 identical, and no additional unresolved local link targets. Existing unresolved links/fragment targets were detected (baseline 1,667, candidate 1,323 including document pages and repeated navigation references); content fixes are out of scope. The generated `search.json` and operation-search JSON are byte-identical. Existing sidebar and search logic regression tests pass.

Performance budget: approximately 33.7 KB uncompressed interface JS/CSS (9.9 KB gzip), 189.4 KB in five optional self-hosted WOFF2 subsets, no runtime framework or extra remote requests. Figure loading/decoding is deferred when supported. These are asset-size measures, not field Core Web Vitals. Contrast checks for all primary text/secondary text/accent combinations on the four theme surfaces yield minima of 5.27:1 light and 4.80:1 dark; interactive borders exceed 3:1. Check with real assistive technologies before claiming conformance.

Re-run `python tools/audit_interface.py BASELINE/_site CANDIDATE/_site` (requires lxml), `node tools/v3/test_sidebar.cjs`, `node tools/v3/test_search.cjs`, and `node tools/test_interface.cjs` with Playwright installed and a local HTTP server mounting `_site` at /ctpbok. Set CHROMIUM_PATH when using an existing Chromium binary and AXE_PATH to the local axe-core script. SCREENSHOT_DIR optionally saves light/dark desktop and mobile screenshots. No live deployment or main-branch modification is part of this review.

### Search dropdown and Version 3.0 authority update (December 29, 2026)

Version 3.0 is now framed as the current authoritative edition site-wide (homepage, footer, topnav data, README, CITATION.cff, Contributing, publication status, Title page, Appendix C history, LICENSE), citing the Zenodo Version 3.0 DOI 10.5281/zenodo.25776736; Version 2.0 mentions that remain are historical. The search suggestions dropdown described above was added in the same change (asset cache `?v=3.0.3`). Verification for this change: `node --check assets/js/site.js`; the existing `tools/v3/test_search.cjs` and `tools/v3/test_sidebar.cjs` pass unchanged; a Node DOM-stub harness against the real indexes (172 articles including About the author, 143 operations) passed 21 checks covering shortcuts, highlighted suggestions, operation-number ranking (`5.6.1` first, anchored navigation), keyboard cycling/Escape/End, all-results navigation, no-results state, `/` focus, search-page regression (`q=5.6.1`), and mobile width clamping. No Ruby/Jekyll or usable headless Chrome was available in that environment, so a production build and real-browser/visual check of the dropdown remain outstanding before claiming rendered QA.

### Real-browser results
Chromium headless against the production build: 22 checks passed across the homepage and representative pages from all eight domains in both themes, at 1440px, 1000px and 390px where applicable. Tested persisted theme, system appearance changes, current-domain expansion and sidebar scroll, back navigation, anchored operation search, Escape and figure enlargement. No page errors or failed local resource responses on the tested routes. Four axe-core WCAG 2.x A/AA scans (homepage and §5.6, light and dark) found zero violations; this does not substitute for manual screen-reader/keyboard review of every page or independent conformance certification.

Additional table-page checks: all 15 tables on §10.5 remain in the original order, with keyboard-focusable horizontal scrolling at 390px and 320px; no document-width overflow at 1440, 1000, 390 or 320px in either theme. Local navigation samples on that page: DOM interactive 19–47ms, load event 47–124ms (local machine and warm/cache-variable conditions only; not public-network performance or field metrics). See `tools/interface-audit-results.json` for captured outputs. Existing unresolved links and full cross-browser/manual assistive-technology QA remain limitations.
