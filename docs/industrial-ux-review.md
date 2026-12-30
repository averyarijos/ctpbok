# Industrial UX/UI review — candidate 3.1.16

## Review scope and reference
Baseline: main commit `eb1535c078e984c6bfaccdc2ba76dcbf2326b3aa` (production search UI merge). This is a presentation-layer candidate, not a new scholarly edition. The analysis uses the current corpus (§5.5 design the handoff / walk an exception, §8.8 proportionality, §8.9 limited validation claims, §§11–12 reflexive critique and publication status). The existing design identity, Jekyll/GitHub Pages architecture, search engine, data, MCP, and PWA remain the controlling constraints.

Live baseline observations (GitHub Pages, dark desktop): navigation wrapped into two lines at 1348px; the reference outline repeated many semantic labels; the full network was confined to a reading column and required prolonged scrolling to inspect selected nodes; search result cards used substantial vertical space; article citations used the archived DOI even for post-deposit additions. Exact operation search and the centered slash shortcut were already functional. The canonical domain returned a browser HTTP/2 protocol error during the current session; do not infer a public outage from this.

## Candidate changes
- Adaptive application toolbar: direct Domains/Tools/Glossary, native Explore disclosure with all remaining routes plus the current intellectual-tradition and adjudication indexes; accessible narrow-screen layout; Escape, outside pointer and focus dismissal.
- Reference workspace: full-width title then compact article actions; persistent local focus mode, detailed/condensed operation-aware outline, active-subsection visibility, keyboard-visible scrollbars.
- Discovery: homepage deep links to existing entry points; glossary query form delegates to the existing results page with a Glossary facet; dense results list, URL-persisted category, explicit zero-result category state, focus restored to the first newly loaded result.
- Network: dedicated wide graph layout with inspector; compact responsive filters; zoom in/out/fit controls, explicit focus-dependent wheel behavior, pointer-cancel handling, graph search visibility adjustment and status, resize observer, direct jump link.
- Provenance: templates label post-deposit Sections 11–12, MCP/network apparatus and expanded glossary; web citations identify the web source and access date, referencing the deposited DOI separately. Bookmarks use actual same-origin URLs so a GitHub Pages mirror does not store unusable cross-origin history. No author approval or revision status is changed.
- Asset release: CSS/site/PWA/network script cache keys and service-worker shell version aligned at 3.1.16. Network content data and versioned corpus cache tiers untouched.

## Validation status
Local checks completed:
- Node syntax checks for site.js, network.js, service-worker.js, workspace browser suite.
- Existing search engine marker-delimited code compared byte-for-byte against the pinned baseline: identical.
- Actual 143-operation registry: every exact identifier ranked first with the original engine (operation-only, not a substitute for full-index relevance).
- Verified that index.md and the Network Analysis Markdown differ only by network script cache-bust and the new graph anchor; all prose and figures preserved.
- Shell/script version coordination, root/base-path conventions, installation control and workflow YAML parsed/checked.
- Legacy DOM-stub tests (sidebar, phase2 and search) fail identically in the pinned baseline environment: stale assertions and missing timer globals. They are not evidence of candidate success or regression. The production search workflow uses newer real-index tests.

Local environment has no Ruby/Jekyll and Chromium is a wrapper with its binary missing. A local source fixture was constructed but the browser could not launch; no candidate screenshot, production build, browser pass, or WCAG pass is claimed here.

## Required PR checks (no deployment)
Existing Search validation workflow builds the actual Jekyll corpus, executes retrieval/target integrity and browser/offline regression tests, then the new workspace suite:
- light/dark; 320/390/768/1024/1280/1440/1920/2560 px; representative home, article, search, network, glossary, and Section 12 routes.
- Desktop header height, horizontal overflow, navigation disclosure Escape and focus return; focus mode persistence; outline controls; centered keyboard search; exact-ID and facet persistence; provenance; graph viewport, zoom, and selection, mobile graph stacking.
- axe-core scans on representative routes, with critical violations as hard failure; review all noncritical findings manually.
- artifact: review screenshots and a JSON report with laboratory LCP/CLS/event observation where available (not field Core Web Vitals and not a complete INP implementation).
- Existing test asserts no unauthorized content or target substitutions via full-index target integrity. Review diff of Markdown, images, data, PWA and MCP before any merge.

The workflow is a review gate. Its result, screenshots and browser reports must be inspected before a merge; improve defects on this branch, not main. Native installation on Safari/Firefox/device-specific PWA behavior, screen-reader tasks, real-user performance and complete assistive testing remain manual acceptance items. No WCAG conformance or industrial-quality certification asserted.

## Known limitations / decisions
Desktop focus mode collapses both rails rather than introducing a drag-resizer (avoids persistence conflicts and layout regressions); later usability studies can determine whether independent resizing is worth the complexity. No framework migration or new runtime dependency. Existing injected search ranking and network relationships are preserved. Graph canvas rendering remains the existing force-layout implementation; performance changes are limited to interaction/resize behavior.
The primary UX test matrix is representative, not a review of every article and every browser. Field metrics require actual deployment and consent-appropriate measurement. No analytics introduced.

## Release and rollback
Draft PR; do not merge or publish without author approval. Existing deploy workflow triggers on main, so review workflow has no deploy permission. If approved and subsequently merged, review the deployed canonical and GitHub Pages mirror in light/dark and on mobile; verify update notice, offline search, citation and navigation. Revert the review commit/PR through GitHub if needed (no history rewrite). Keep service-worker and asset cache versions synchronized in subsequent corrective releases; existing offline corpus caches remain stable.
