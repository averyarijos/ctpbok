# CTPBOK Section 12 — QA report (draft branch)

Branch: `section-12-constitutive-reconfiguration`, based on `main` at
`971ebcf` (December 30, 2026). Prepared for authorial review; not
merged, not published. Version 3.0 remains authoritative; Section 11
remains the v3.1 draft; Section 12 is a further draft. No proposed
foundational or architectural revision is implemented in §§1–11;
all are recorded in §12.11 for authorial decision.

## What was built

- **Section 12.0 Constitutive Reconfiguration and Meta-Methodological
  Adjudication** after Section 11, before the Conclusion: 88 new
  pages, about 137,000 words.
  - 12.0 landing with Figure 12.1, Avery's architectural-relationship
    diagram rebuilt as accessible inline SVG (Sections 1–10 →
    Section 11 → Section 12, teal-accented → Retention / Revision /
    Supersession → Reconstituted methodological architecture, dashed
    feedback loop; caption verbatim: "Section 12 closes the reflexive
    feedback loop without presupposing the preservation of CTP."),
    12.1 self-sealing, 12.2 CTP as object of inquiry, 12.3
    methodological possibility space.
  - 12.4 hub plus 73 adjudication pages (one per Section 11
    tradition, numbered 12.4.x.y mirroring 11.x.y), each under the
    ten-point schema, 900–1,400 words, references reused from the
    corresponding Section 11 page only.
  - 12.5 convergence/contradiction (ten convergent clusters),
    12.6 constitutive parameter inventory (34 parameters:
    foundational/architectural/operational/evaluative/normative/
    governance), 12.7 alternative architectures A–G including
    supersession/deferral, 12.8 limits of pluralism, 12.9 revision
    classes and mechanism, 12.10 validation/adversarial testing with
    explicit removal/replacement/restructuring/rejection/supersession
    conditions, 12.11 register (73 CR entries + 8 cross-cutting
    CR-X + R-01–R-18 dispositions), 12.12 worked examples
    (standpoint gating as candidate architectural revision;
    eight-domain architecture provisionally retained), 12.13
    reflexive critique of revisability, 12.14 provisional synthesis.
  - Ten figures (12.1–12.10), inline SVG in house style
    (currentColor + teal accent, role/aria-label, figcaption);
    Figure 12.4 is the convergence matrix table.
- **Cross-linking, bidirectional**: adjudication ↔ tradition,
  field pages and school pages surface adjudications, 11.11/11.12
  forward links, R-items link to §12.11 dispositions, register
  entries link to tradition/adjudication/parameter/architecture,
  12.5 evidence tables link every member adjudication, 12.6
  parameters name pressuring traditions/register items.
- **Apparatus**: sidebar Section 12 block (88 entries, prev/next
  derives from it), contents entry, list of figures, Appendix C
  draft row, glossary 715 → 725 terms with letter-index/school/
  reciprocal related links, `sections.json` extended with Sections
  11–12 and all tradition/adjudication entries (number auto-links
  extended to four-part 12.4.x.y references), cross-reference panels
  cover tradition/adjudication pages, `traditions.json` carries
  adjudication/register IDs, search and offline corpus include the
  new pages by their existing build-time generation, asset version
  bumped to `?v=3.1.5`.
- **MCP**: `list_adjudications` and `get_adjudication` added
  (10 tools); `ctpbok_info` updated.
- **Network Analysis**: top-navigation tab (`network-analysis.html`)
  plus a live embedded diagram on the homepage directly under the
  search hero, with the MCP banner following it. Both render from
  `assets/data/network.json`, generated reproducibly by
  `tools/build_network_data.py` from the corpus (306 nodes: 73
  traditions, 9 fields, 18 schools, 34 parameters, 99 register
  entries, 7 architectures, 66 components; 1,661 edges).
  Self-hosted JS (`assets/js/network.js`, precached in the service
  worker shell), lazy-loaded via IntersectionObserver, offline
  capable, keyboard-operable with a node-list fallback. The embed
  sits in normal flow at z-index 0, below the hero suggestions
  dropdown (z-index 40), so it cannot paint over open suggestions.

## Verification performed (scripted, source-level)

- Coverage: 73/73 traditions adjudicated, all ten schema headings
  present in order; every extracted reciprocal criticism
  dispositioned in its adjudication and register entry, or carried
  as unresolved/investigate-further.
- Reciprocity: adjudication ↔ tradition linked both ways 73/73;
  register CR entries 73/73; R-01–R-18 dispositioned in §12.11
  18/18; §11.12 → §12.11 R-item links 18/18.
- Links: 3,255 internal links in Section 12 checked, 0 bad
  (pages and anchors); sidebar 352 entries, 0 missing targets;
  glossary and `sections.json` targets resolve; network node URLs
  all resolve. (Seven pre-existing double-hyphen anchors in
  contents/list-of-figures, untouched by this branch, are the only
  failures in a whole-modified-files audit.)
- References: every adjudication reference line verified present in
  its Section 11 source page; no fabricated references.
- §§1–10 body text untouched (git diff against main: no protected
  files modified). Section 11 changes are forward-link additions
  only (84 files: 73 traditions, 9 fields, 11.11, 11.12).
- Counts consistency: disposition distribution computed from the
  adjudication pages (extend 50, investigate further 46, refine 24,
  clarify 16, defer 13, retain 7, restructure 6, reject 3,
  substitute 0, remove 0) matches §§12.4/12.11 text; classification
  distribution (genuine deficiency 71, incompatibility 32,
  unresolved 24, contextual limitation 18, redundancy 1) likewise.
  An initial parser that counted prose mentions disagreed; the
  parser was corrected to the bold disposition/classification
  statements and three pages' secondary classification phrases were
  bolded for consistency. No text-vs-data discrepancy remains.
- Network insights computed: most-targeted parameters P-A7
  body-of-knowledge form (28 traditions), P-E1 validation standard
  (25), P-N3 standpoint and inclusion (24), P-F7 knowing subject
  (18), P-O1 selection by decisive uncertainty (18); every
  parameter targeted by at least one tradition (no untested
  commitments at parameter level); register 99 proposed, 0
  author-approved, 0 implemented.
- JS syntax-checked (`site.js`, `network.js`, MCP server); SVG
  figures parse as valid XML; sidebar/topnav YAML and data JSON
  parse. MCP tested over stdio against a local corpus stub:
  initialize, tools/list (10 tools), `list_adjudications`,
  `get_adjudication`, `ctpbok_info` all returned correctly.

## Known limits / for authorial review

- No local Jekyll in the build environment: verification is
  source-level. Rendered/live verification (hero embed layering,
  dark mode, mobile, search suggestions over the embed, PWA
  offline) happens only after merge approval.
- Adjudications are AI-assisted drafts under the author's schema;
  scholarly spot-checks recommended before any disposition is
  acted on. Register architecture letters use a stated
  shallowest-carrier convention; deeper alternatives live in
  adjudication §§7–8.
- School-page adjudication lists follow `traditions.json` school
  membership, which is field-level for some fields (e.g. 11.10
  traditions list six schools); lists may therefore be broader
  than a tradition's primary school.
- PDF/EPUB/Obsidian not regenerated; see
  `docs/change-log-history-since-v3.0.md`.
- For Avery: merge decision; authorial review of the §12.11
  register in its dependency-ordered queue; the five decision
  points in §12.12 Example 1; whether the homepage order
  (network embed, then MCP banner) is the prominence balance wanted.
