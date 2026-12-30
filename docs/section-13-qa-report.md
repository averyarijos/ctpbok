# CTPBOK Section 13 — QA report (draft branch)

Branch: `section-13-intellectual-positioning`, based on `main` at
`0be9bf5` (December 30, 2026). Prepared for authorial review; not
merged, not published. Zenodo Version 3.0 (DOI
10.5281/zenodo.25776736) remains the authoritative deposited edition;
Sections 11–12 are published in the web edition and await a versioned
deposit. Section 13 changes no foundational commitment, domain,
component, or operation, and approves or implements no Section 12
register proposal.

## What was built

- **Section 13.0 Intellectual Positioning, Historical Differentiation,
  and Architectural Contribution** after Section 12, before the
  Conclusion: 13 pages, 36,237 words by `wc` (front matter, tables,
  figures, and references included).
  - 13.0 landing with Figure 13.1 and the revised positioning
    statement up front; 13.1–13.3 three-movement genealogy
    (systems/cybernetics/engineering; soft, critical, and
    multimethodological systems thinking; design, pluralism, and
    cognition); 13.4 differentiation of intellectual objects
    (Figure 13.3); 13.5 architectural differentiation across eleven
    dimensions with a verdict table classifying **no dimension
    novel**; 13.6 steelmanned case against distinctiveness from
    critical systems thinking, Critical Systems Practice, Total
    Systems Intervention, and multimethodology, stated before the
    bounded counterargument, with nine explicit concessions; 13.7
    constitutive-revisability audit (Figure 13.4; verdict:
    operationalized as registration and specification, not yet as
    demonstrated revision — 99 register entries, 0 implemented,
    substitute/remove dispositions 0 of 165 assignments); 13.8 inquiry
    as architectural object (Figure 13.5); 13.9 computational
    implications (five-level distinction; MCP server has 10 tools in
    code vs 8 in its README, flagged in-page); 13.10 comparative
    evaluation matrix (11 criteria × 7 approaches, CTPBOK cells marked
    design-intent vs antecedents' demonstrated record); 13.11
    validation research program with falsification conditions tied to
    §9.11/§12.10; 13.12 clause-by-clause revision of the provisional
    positioning formulation, unresolved questions, proposed revisions,
    controlled vocabulary.
  - Five inline SVG figures (13.1–13.5), house style
    (`currentColor`, `role="img"`, aria-labels, figcaptions).
- **Corrections to the commissioning brief found in verification:**
  Jackson's commitments are five (1991) consolidating to three (2000),
  not four; Churchman's inquirers are Leibniz, Locke, Kant, Hegel,
  Singer (not Dewey); "functional underdetermination" is not deposited
  CTPBOK vocabulary and is labelled an analytic gloss on §5.4.
- **Citations:** every reference verified by the writing agents via web
  search against publisher/journal/library records; no DOIs or page
  ranges included unless verified. No unverifiable reference retained.

## Integration touches outside Section 13

- `_data/sidebars/mydoc_sidebar.yml`: Section 13 block (13 entries)
  before Conclusion.
- `pages/contents/contents.md`: Section 13 entry, draft-labelled.
- `pages/list-of-figures/list-of-figures.md`: Figures 13.1–13.5.
- Appendix C: Section 13 draft history row.
- `assets/data/sections.json`: 13.x entries appended (270 → 283), so
  MCP `list_sections` includes Section 13 after any merge;
  `search.json` is a Liquid template and auto-includes titled pages.
- One-paragraph draft cross-references appended to: Introduction §10
  (relationship to existing traditions), 11.11, 11.12, 12.14, and the
  Conclusion. No §§1–12 body text otherwise altered.
- `index.md`: one sentence in the "critics get the floor" item linking
  Section 13 (accurate only after merge; branch-only until then).
- `docs/change-log-history-since-v3.0.md`: Section 13 draft entry.

## QA results

- Link audit (scripted, all new/changed pages against the corpus
  permalink set, 386 permalinks): zero broken internal page links.
  Two pre-existing image paths (`images/v3-dev/method-conclusion.png`
  in the Conclusion, `images/figure-0-8.png` in `index.md`) do not
  resolve as permalinks; they predate this branch and are untouched.
- Sidebar: YAML parses; all 365 sidebar URLs resolve to permalinks.
- Front matter: title/keywords/sidebar/permalink/folder present on all
  13 pages; `sections.json` valid JSON.
- `node tools/test_pwa.cjs`: all checks pass.
- Not run: Jekyll build (no Ruby/Bundler on this machine);
  `tools/render_preview.py` and `tools/verify_site.py` point at the
  superseded v2.0 site paths and cannot build this repo;
  `tools/test_interface.cjs` requires Playwright, not installed here
  (pre-existing environment limit); search-relevance/browser tests
  require a served build. The pre-existing `test_anchors` failure
  (11 glossary fragments) was not reproduced or touched — no anchors
  test file exists in `tools/` on this branch.
- No live verification is claimed: nothing is published until Avery
  approves merge.

## Deferred

- Adding critical systems thinking, Critical Systems Practice, Total
  Systems Intervention/multimethodology, and Interactive Planning as
  Section 11 traditions (73 → 77; adjudications, sidebar, network,
  glossary, counts, deposit ripple itemized in §13.12). Not done; no
  renumbering.
- Four glossary additions proposed in §13.12 (orchestration,
  architectural synthesis, functional underdetermination,
  methodological pluralism); glossary apparatus (letter indexes,
  schools, `glossary.json`, tap-definitions) not hand-edited.
- Section 13 nodes in `assets/data/network.json`:
  `tools/build_network_data.py` generates the graph from Section 12
  adjudication structure specifically; extending its model is a
  separate decision.
- MCP README/code tool-count discrepancy (8 vs 10) flagged, not fixed
  here.
- Zenodo deposit for Sections 11–13; version/authoritative-edition
  claims unchanged.
