# CTPBOK — Change Log History since Version 3.0 was initialized

Prepared December 30, 2026, so the PDF, EPUB, and Obsidian corpus can be
regenerated from the web edition at a later date. This log records every
change to the CTPBOK web edition (`averyarijos/ctpbok`) from the
initialization of Version 3.0 through the v3.1 draft, and marks for each
change whether it affects the **substantive text** (must be carried into
PDF/EPUB/Obsidian), the **apparatus** (glossary, indexes, cross-references —
carry in adapted form), or only the **web interface** (no print equivalent).

## Baseline: Version 3.0 initialized (December 29, 2026)

- Commit `7628153` — "Publish CTPBOK Version 3.0 living web edition for open
  review." 171 articles; 8 domains, 64 components, 143 operations unchanged
  in number from v2.0; five new articles (Mode of Coordination origin,
  practitioner pathways, scholarly reading map, adjacent operations,
  computational reference); 221 analytical-aid figures (288 total); 186
  tables; 171-term glossary.
- Commit `ac49215` — versioned site assets to refresh cached sidebar/search.
- Commit `7ef5a5e` — authorial sources updated. **This commit is the
  snapshot deposited on Zenodo as Version 3.0** (DOI
  10.5281/zenodo.25776736): PDF (958 pp.), EPUB (171 chapters), Obsidian 3.0
  corpus (551 notes), validation document. Everything below postdates the
  deposit and is **not** in the deposited PDF/EPUB/Obsidian files.

## Post-deposit changes on the live site (December 29–30, 2026)

### Interface and design (web only — no PDF/EPUB equivalent)

- `a4b0506` — LinkedIn connection information for the author added.
- `89cae41` + `4700a8b` (PR #1) — interface redesign, "Cybernetic Editorial
  Minimalism."
- `a16a7a9` — site title updated to include the abbreviation (CTPBOK).
- `5440998` — Version 3.0 declared authoritative site-wide (homepage,
  footer, README, CITATION.cff, Contributing, Title page, Appendix C),
  citing DOI 10.5281/zenodo.25776736; live search-suggestions dropdown;
  About the author page added. *(Substantive: version framing and author
  page text should be carried into future editions.)*
- `2fbdc3a` — reader tools: pinned search footer, copy citation, heading
  anchors, reading progress/read-time, bookmarks, Continue reading.
- `66ac77d` — inquiry router, domain map, hover previews, Ctrl/Cmd+K
  command palette, glossary tap-definitions; anchor audit fixing 1,731
  fragment links and 143 operation URLs.
- `acc1575` — glossary cross-reference preview fixes.
- `2c5592f` — design-system elevation (light warm-paper / dark
  teal-graphite, contrast ≥ 4.5:1).
- `a63e7c8` — homepage search hero ("What are you trying to think
  through?").
- `5d06474` — root URL lands focused in search; `#search` deep link.
- `f15e1c4` — below-hero layout fix; top-left menu button/drawer.
- `45219a9` — search-term highlighting in result titles and snippets.
- `ab23410` — "On this page" outline shows all sub-sub sections.

### Glossary and cross-link apparatus (carry into PDF/EPUB/Obsidian in adapted form)

- `a0e3075` — **Appendix D glossary expanded 171 → 715 terms**, using only
  vocabulary already in the CTPBOK, plain-language definitions assuming no
  prior knowledge (System, Input, Output now defined and marked). 560 terms
  marked for first-mention tap-definitions with distinction/school/related
  links. **18 school-of-thought indexes** group terms by tradition. Every
  entry links to sections, operations, reciprocal related terms, and
  schools. Articles gained Cross-references panels (concepts, schools,
  sections cited, operations cited), automatic section/component/operation
  number links (§9.1, §§8.5 and 8.9, bare 1.1.1), and glossary/school search
  results. **No article body text was changed.**
- `ec22634` — versioned glossary data fetches; "Section 10"-style
  references linked.
- `b8d4345` — glossary terms as outline subsections with Used in /
  Operations / Related terms / Schools sub-subsections.
- `8a20f14` — sentence-final section numbers linked. Link audit clean;
  verified live December 30, 2026.

*Print implication:* the deposited PDF/EPUB/Obsidian retain the 171-term
glossary. A future deposit should include the 715-term glossary, the 18
school indexes (as appendix sections), and, where the format allows,
cross-reference panels as end-of-article apparatus.

## Version 3.1 draft (December 30, 2026 — branch, not merged, not published)

Prepared on branch `ctpbok-v3.1-comparative-traditions` for authorial
review. Version 3.0 remains the authoritative published edition until v3.1
is approved, merged, and deposited.

### New substantive text (must be carried into PDF/EPUB/Obsidian)

- **Section 11.0 — Comparative Analysis of Intellectual Traditions**, placed
  after §10.0 Tools and techniques and before the Conclusion. An applied,
  comparative, integrative, and reflexive layer; no ninth domain; no
  foundational commitment changed.
  - 11.0 landing: bidirectional (reciprocal critique) principle, placement
    rationale, field table, reading guide, status/limits.
  - 11.1 Purpose, scope, and methodology of comparative inquiry: taxonomy
    distinctions (discipline / field / tradition / school / position /
    framework / formal theory / technical method / professional
    discipline), many-to-many classification reconciled with the 18
    schools, the eleven-part analytical schema, method of comparison, and
    the full 73-tradition inventory.
  - Nine field pages (11.2–11.10), each with framing essays and a
    comparative matrix (unit of analysis, causality, actuality/possibility,
    totality/particularity).
  - **73 tradition analyses** (11.2.1–11.10.8), each 1,000–1,400 words
    under the common schema: identification and historical constitution;
    philosophical constitution; functional and technical architecture;
    actuality and possibility; totality and particularity; critical
    evaluation; mapping to the CTPBOK (typed: influence / affinity /
    functional equivalence / complementarity / incompatibility);
    methodological interoperability; worked example; reciprocal critique of
    CTP; canonical references.
  - 11.11 Comparative methodological synthesis: recurring intellectual
    functions, field-level comparative matrix, Methodological Selection and
    Interoperability Framework (conditional heuristics, not a workflow),
    five interoperability rules, limits of synthesis.
  - 11.12 Reflexive analysis of Critical Technical Pluralism: the schema
    applied to CTP itself, failure conditions, and a register of 18
    proposed improvements (R-01–R-18) with evidential status. No proposal
    silently incorporated into foundational text.
  - Two figures (11.1 reciprocal critique loop; 11.2 selection loop),
    inline SVG with text alternatives. *(Print: redraw as static figures.)*

### Apparatus and navigation changes

- Sidebar: new "11.0 Comparative Analysis of Intellectual Traditions"
  section between §10.0 and Conclusion (86 entries); "Connect via MCP"
  added under Home.
- Contents page: Section 11 entry added, marked new in v3.1 draft.
- Sixteen school-of-thought pages gained a "Comparative analysis
  (Section 11)" entry-point section linking to the relevant fields.
- New machine-readable registry: `assets/data/traditions.json` (fields,
  traditions, schools, URLs).
- Appendix C: Version 3.1 draft row added to the document history.
- README: v3.1 draft notice (branch only).
- Homepage: "Use it in your AI tools" block linking the MCP page.
  *(Web only; print editions may carry a short equivalent note.)*

### MCP connection (web/repository only)

- `mcp-server/` — zero-dependency Node.js Model Context Protocol server
  (stdio) exposing `ctpbok_info`, `search_ctpbok`, `get_page`,
  `get_glossary_term`, `list_sections`, `list_schools`,
  `list_traditions`, `get_tradition`, and an `analyze_with_ctpbok` prompt.
  Reads the published corpus data, so it always serves the current edition.
- `connect-via-mcp.html` — connect guide (Claude Desktop / Cursor config),
  linked from the homepage and sidebar as a first action for visitors.
- Limit: static hosting means no hosted remote MCP endpoint yet; the
  server runs locally. A remote endpoint needs separate hosting.

### Comparative analysis first on school pages (December 30, 2026, apparatus)

- On all 18 school-of-thought glossary pages, the "Comparative analysis
  (Section 11)" section moved from the bottom to the top, immediately
  after the school's introduction and before "Start with these terms,"
  reworded to route readers to the full explication in Section 11 first
  and present the school page as the vocabulary entry point. The two
  schools that had no such section gained one: Critical Technical
  Pluralism points to 11.12 (reflexive analysis) and 11.11, and General
  technical vocabulary points to 11.0.
- The schools index (`glossary-schools.html`) gained a "Comparative
  analysis by school of thought (Section 11)" section at the top listing
  fields 11.2-11.10 and 11.12, before the vocabulary school list.
  *(Apparatus: carry the ordering into PDF/EPUB/Obsidian regeneration;
  no body text changed.)*

### Progressive Web App + hero background (December 30, 2026, web interface)

- The site is now an installable, offline-capable PWA on the same
  GitHub Pages/Jekyll architecture: web app manifest (CTPBOK /
  Critical Technical Pluralism Body of Knowledge, standalone display,
  shortcuts), brand-derived icons including maskable and Apple touch
  icons, a scope-relative service worker (works at ctpbok.org and
  under `/ctpbok/`), tiered caching (versioned app shell precache;
  network-first corpus pages; stale-while-revalidate assets and JSON
  search indexes), an opt-in complete-corpus download with progress
  and removal, online/offline and update-available indicators with
  reader-controlled reload, and a quiet Install CTPBOK toolbar control
  (native prompt where supported, platform instructions elsewhere).
- New reader pages: `install-ctpbok.html` (install & offline guide,
  linked from the sidebar Home group and the footer) and
  `offline.html` (offline fallback, excluded from search).
- Homepage hero gained a blurred abstract background, art-directed
  separately for light (warm-paper) and dark (teal-graphite) themes,
  self-hosted and precached for offline use.
- Architecture and maintenance documented in `docs/pwa.md`; automated
  checks in `tools/test_pwa.cjs`. Asset version bumped to `?v=3.1.3`.
  *(Web interface only: no body text, numbering, or apparatus changed;
  the two new pages are site apparatus, not corpus content.)*

- Homepage hero search fix (Dec. 30, screenshot-flagged): the example
  chips painted over the open suggestions dropdown (their backdrop
  blur created a stacking context above it), covering the first
  result. The search pill now stacks above the chips, and the chips
  and scroll cue fade out while suggestions are open. Asset version
  bumped to `?v=3.1.4`. *(Web interface only.)*

### Section 12 draft and Network Analysis (December 30, 2026; review branch `section-12-constitutive-reconfiguration`)

- **Section 12, Constitutive Reconfiguration and Meta-Methodological
  Adjudication** (88 new pages, about 137,000 words): landing with
  architectural-relationship figure (Sections 1–10 → Section 11 →
  Section 12 → retention/revision/supersession → reconstituted
  architecture, dashed feedback loop), self-sealing (§12.1), CTP as
  object of inquiry (§12.2), methodological possibility space (§12.3),
  73 adjudications of Section 11 reciprocal criticisms under a
  ten-point schema (§12.4), convergence/contradiction (§12.5),
  34-parameter constitutive inventory (§12.6), alternative
  architectures A–G including supersession (§12.7), limits of
  pluralism (§12.8), revision classes/mechanism (§12.9), validation
  and adversarial testing with supersession conditions (§12.10),
  revision register CR-11.x.y + CR-X1–CR-X8 extending R-01–R-18
  (§12.11), worked examples of reconfiguration and retention
  (§12.12), reflexive critique of revisability (§12.13), provisional
  synthesis (§12.14). Ten figures (12.1–12.10). *(Substantive: carry
  into future PDF/EPUB/Obsidian if approved. Draft for authorial
  review; §§1–10 body text unchanged; no proposal implemented.)*
- Cross-link apparatus extended bidirectionally: tradition ↔
  adjudication (73/73), field and school pages surface adjudications,
  11.12 R-items link to §12.11 dispositions (18/18), glossary
  715 → 725 terms (Section 12 vocabulary), `sections.json` gained
  Sections 11–12 and all tradition/adjudication entries so number
  auto-links fire on §12.4.x.y references, cross-reference panels
  cover tradition/adjudication pages. Asset version `?v=3.1.5`.
  *(Apparatus: carry in adapted form.)*
- **Network Analysis** tab (`network-analysis.html`) plus a live
  embedded diagram on the homepage directly under the search hero
  (MCP banner follows it), both rendering from
  `assets/data/network.json` generated by
  `tools/build_network_data.py` (306 nodes, 1,661 edges). Self-hosted
  JS (`assets/js/network.js`, precached), lazy-loaded, offline-capable.
  *(Web interface/apparatus only; data regenerable from corpus.)*
- MCP server gained `list_adjudications` and `get_adjudication`
  (10 tools total). *(Apparatus.)*

### Sections 11–12 published; status-wording correction (December 30, 2026)

- Section 11 (v3.1) and Section 12 + Network Analysis were merged to
  `main` and published in the web edition on December 30, 2026
  (Section 12 via PR #3, merge `99f6b69`), at Avery's approval. The
  Zenodo Version 3.0 deposit remains the authoritative deposited
  edition; Sections 11–12 await a versioned deposit, and every
  §12.11 register disposition remains proposed — none author-approved
  or implemented.
- Status banners and labels corrected site-wide (screenshot-flagged):
  "draft for authorial review" / "v3.1 draft" replaced with published
  web-edition status on Section 11/12 pages, all 73 adjudications,
  contents, network page, README, and Appendix C. Historical entries
  above describing the draft/branch stage are unchanged.
- Network diagram labels are now degree- and zoom-aware (hover,
  selection, and highlight always label), topnav tabs show on the
  homepage, and JSON search indexes are network-first in the service
  worker so a deploy's index is not masked by the previous one.
  Asset version `?v=3.1.6`. *(Web interface/apparatus; status text
  substantive only as to publication state.)*

- Network Analysis presentation redesigned (screenshot-flagged as too
  jumbled on the homepage): the homepage embed is now an aggregated
  layered overview (9 fields → 8 most-targeted parameters + remainder
  → register outcomes → 7 architectures; 29 items) computed from the
  same generated data, with a plain-language introduction; the full
  tab keeps all 306 nodes/1,661 edges with a layered column layout,
  muted edges, and schools/components hidden by default behind a
  "Show schools & components" toggle. Asset version `?v=3.1.7`.
  *(Web interface/apparatus only.)*

### Conclusion and Introduction: final analysis (December 30, 2026)

- The **Conclusion** (`conclusion.html`), previously two paragraphs
  predating Sections 11–12, was rewritten to conclude the entire
  work — §§1–10, Section 11, and Section 12 — and to state the final
  analysis of the CTPBOK as an expression of a philosophy of systems
  engineering: systems engineering turned on inquiry itself, the
  dependency relation as fundamental primitive, coordination costs
  that move rather than vanish, and tradeoffs as design issues
  (systems inherently require tradeoffs; designs always have
  tradeoffs), with the §12.11 register read as a tradeoff register
  and retention/revision/supersession as tradeoff decisions. Bounded
  verdict preserved: register entries all proposed, none
  author-approved or implemented; comparative validation (§9.11)
  unmet; incompatibilities preserved, not reconciled. Existing
  figure and caption retained. *(Substantive: carry into future
  PDF/EPUB/Obsidian.)*
- The same final analysis is now explicated on entry in the
  **Introduction** landing page
  (`introduction-to-the-critical-technical-pluralism-body-of-knowledge-ctpbok.html`),
  as a new opening section before the article list, with
  cross-references from Introduction articles 5 and 17 and inbound
  links from §11.11 and §12.14 to the Conclusion. No sidebar or
  contents change; no foundational commitment, domain, component, or
  operation changed. Published in the web edition December 30, 2026;
  the Zenodo Version 3.0 deposit (DOI 10.5281/zenodo.25776736)
  remains the authoritative deposited edition, and Sections 11–12,
  the rewritten Conclusion, and the Introduction explication await a
  versioned deposit. *(Substantive: carry into future
  PDF/EPUB/Obsidian.)*

- Network Analysis label fix (Dec. 30, live-verification follow-up):
  architecture nodes A–G on the full diagram now keep label order on
  fixed, evenly spaced rows with a strong row anchor, so the A and G
  labels cannot collide at the default view. Asset version bumped to
  `?v=3.1.11`. *(Web interface only.)*

- Eight-domains grid alignment fix (Dec. 30, live-verification
  follow-up): homepage domain cards now use CSS subgrid — each card
  spans four shared row tracks (number, name, meta, description) —
  so meta and description baselines align across every card in a
  row at all widths, replacing reliance on a reserved two-line
  name height (kept as the no-subgrid fallback). Asset version
  bumped to `?v=3.1.12`. *(Web interface only.)*
- Network Analysis architecture pinning (Dec. 30, live-verification
  follow-up): the strong row anchor still let edge springs pull B onto
  A's row, so architecture nodes A–G on the full diagram are now pinned
  at deterministic coordinates (x=305; y=-360,-240,-120,0,120,240,360)
  that the force simulation cannot move; dragging one releases it
  temporarily and it returns to its row on release. Row spacing (120
  world units) vs 11px screen labels makes label overlap impossible at
  any reachable zoom. Asset version bumped to `?v=3.1.13`.
  *(Web interface only.)*

- Insecure-http install fix (Dec. 30, live-verification follow-up):
  GitHub Pages was still serving http://ctpbok.org without redirecting
  (Enforce HTTPS pending), where service workers do not exist, so the
  install guide hung at "Counting pages stored on this device…", showed
  a stray separator dot, and corpus download failed with a raw
  `navigator.serviceWorker is undefined` error. The layout now upgrades
  http visits on ctpbok.org/www/github.io to https before rendering;
  `pwa.js` guards every service-worker access, explains the secure
  address instead of hanging/throwing, refreshes guide counts when the
  first install claims the page, and hides the empty status meta line.
  Asset/service-worker version bumped to `3.1.17`.
  *(Web interface only.)*

## Section 13 (web edition, December 30, 2026)

- **Section 13.0 Intellectual Positioning, Historical Differentiation, and
  Architectural Contribution** added after Section 12, before the
  Conclusion: 13 pages, about 36,000 words. Three-movement genealogy
  (§§13.1–13.3), differentiation of intellectual objects (§13.4),
  architectural differentiation (§13.5), steelmanned case against
  distinctiveness from critical systems thinking / Critical Systems
  Practice / Total Systems Intervention / multimethodology with bounded
  counterargument (§13.6), constitutive-revisability audit (§13.7),
  inquiry as architectural object (§13.8), computational implications
  (§13.9), comparative evaluation (§13.10), validation program (§13.11),
  positioning statement and controlled vocabulary (§13.12). Five inline
  SVG figures (13.1–13.5). *(Substantive: carry into PDF/EPUB/Obsidian
  in a future versioned deposit.)*
- Apparatus: sidebar Section 13 block before Conclusion,
  Contents entry, List of Figures entries, Appendix C row,
  `assets/data/sections.json` 13.x entries (MCP `list_sections` /
  search inclusion; `search.json` auto-includes pages),
  one-paragraph cross-references in Introduction §10, 11.11,
  11.12, 12.14, and the Conclusion, and one homepage sentence.
  *(Apparatus/web; adapt for print.)*
- Deferred, recorded in §13.12 and `docs/section-13-qa-report.md`:
  adding CST/CSP/TSI/multimethodology/Interactive Planning as Section 11
  traditions (73 → 77, with adjudication/sidebar/network/glossary
  ripple), four glossary additions (orchestration, architectural
  synthesis, functional underdetermination, methodological pluralism),
  Section 13 nodes in `network.json` (generator is Section 12-specific),
  and any Zenodo deposit. Zenodo Version 3.0 remains authoritative.

## Divergence summary for the next deposit

| Layer | Zenodo v3.0 deposit | Live site | v3.1 branch |
|---|---|---|---|
| Body text §§1–10 | 171 articles | unchanged | unchanged |
| Glossary | 171 terms | 715 terms, 18 schools | + Section 11 links |
| Section 11 traditions | — | — | 73 analyses + synthesis + reflexive |
| Interface | — | search hero, router, palette, reader tools | + MCP connect page |
| MCP server | — | — | `mcp-server/` in repo |

A v3.1 deposit should therefore regenerate PDF, EPUB, and Obsidian corpus
from the merged site (body + Section 11 + 715-term glossary + school
indexes), with a validation document, following the v3.0 package pattern.

## December 31, 2026 — philosophical positioning (substantive web-edition text)

- Author-directed revision of the framing from a philosophy of systems engineering to a philosophy of architecture. The homepage, Introduction and related orientation articles, Conclusion, reference architecture, §5.5, Sections 13.0, 13.4, 13.8 and 13.12, README, metadata, title page, key terms, architecture glossary and its machine-readable mirror, and Appendix C are aligned. Systems engineering remains a legitimate antecedent and application discipline; architecting, design, and engineering are distinguished without ranking them. Dependency, coordination, material conditions, pluralism, tradeoffs, and recursive revision remain central. The previous entry records the earlier positioning as history, not the current philosophical claim.
- No numbered domains, components or operations are added, removed or renumbered; the existing Section 12 proposals and unmet comparative validation are unchanged. Search content and offline manifest regenerate with the Jekyll site; the app-shell version is advanced to refresh cached homepage content. The deposited Version 3.0 PDF, EPUB and Obsidian corpus are unchanged; carry the substantive revision forward in a future versioned deposit.
