# CTPBOK Digital Reference Platform — setup plan

**Prepared:** December 25, 2026  
**Base publication:** CTPBOK Reference Edition v1.4 (Word/PDF authoritative)  
**Machine-readable companion:** proposed v1.4.1 release package  
**Status:** planning recommendation; nothing published

## Recommendation in one sentence

Build a **static-first, open-source reference platform** generated from a frozen, versioned CTPBOK data release: every domain, component, operation, glossary term, figure, table, application, and worksheet gets a stable URL; the same release is exposed as HTML for people and JSON/Markdown/CSV/GraphML for software and AI systems; the Word/PDF remains the authoritative publication, and the platform is a checked derivative with page-level provenance.

Do not start with a database, user accounts, a graph database, or a custom CMS. The CTPBOK changes by edition, not by the minute. Static generation gives the professional reference the durability, speed, auditability, and low maintenance it needs, while leaving room to add accounts, saved inquiries, comments, or an API server later.

## What was checked in the v1.4.1 package

The uploaded ZIP contains eight files. All seven files listed in its SHA-256 manifest verified successfully.

- Technical supplement (Markdown)
- Full JSON corpus (about 6.5 MB)
- JSON Schema 2020-12
- Dependency-map CSV: 2,523 edges
- Dependency-map GraphML
- Operation-metadata CSV: 143 operations
- README and SHA-256 manifest

Declared and inspected inventory:

- 8 domains
- 64 components
- 143 operations
- 215 graph nodes
- 2,523 typed directed edges
- 680 source-page locators
- 0 missing required operation fields
- 0 missing quick-reference fields
- 118 operations with a separate completion-check field

The PDF supplied for v1.4.1 identifies itself internally as **Reference Edition, Version 1.4**, has 698 PDF pages, and includes Appendix D beginning at printed page 680. That matches the supplement's framing: v1.4 is the base publication; v1.4.1 is the proposed technical/machine-readable companion, not a replacement edition.

### Important limits to design around

1. **Candidate edges are not approved dependencies.** Of the 2,523 edges, 1,945 are source-linked candidates and 371 are derived component rollups; only 207 are structural containment edges. The interface must label candidate, derived, and accepted relations differently and show the evidence excerpt before asking a reader to trust a link.
2. **The graph is not a workflow.** Numbering is location, not sequence. Cycles are permitted, reachability does not prove dependency, and absence of an edge does not prove independence. The platform must not topologically sort operations into a checklist.
3. **Some parts are present only as extracted source text.** The JSON structures domains, components, and operations well, but the introduction, §9 applications, §10 forms, appendices, 163 glossary entries, 66 figures, table geometry, hyperlinks, and visual emphasis need a fuller extraction pass from the v1.4 DOCX before they become first-class platform objects.
4. **Extraction artifacts need cleanup.** For example, at least one domain overview begins with table-of-contents leader dots. A platform build should validate and quarantine artifacts rather than publish them as reference prose.
5. **Completion checks are genuinely optional in the source.** Preserve `null` for the 25 operations without that separate heading; do not invent checks to make the schema look uniform.

## Platform architecture

### 1. Publication layer — authority and citation

- Authoritative files: v1.4 DOCX and PDF, later EPUB, deposited as a versioned Zenodo release under CC BY 4.0.
- Each platform release names the exact base edition, companion version, DOI when available, build date, source-file hashes, and license.
- Every entry page shows: “Derived from CTPBOK Reference Edition v1.4, pp. X–Y. The Word/PDF publication is authoritative.”
- Citation block on every entry: author, title, edition, section ID, platform version, DOI/stable URL, license.

### 2. Canonical data layer — one release, many renderings

Treat a frozen release directory as the platform's input:

```text
releases/v1.4.1/
  ctpbok.json
  schema.json
  operations.csv
  dependency-map.csv
  dependency-map.graphml
  glossary.json
  figures.json
  applications.json
  worksheets.json
  manifest.sha256
  changelog.md
  editorial-overlay.json
```

Key rule: **generated extraction and editorial judgment stay separate.**

- `ctpbok.json` is generated from the frozen publication and validated against the schema.
- `editorial-overlay.json` records author decisions that extraction cannot make: accepted/rejected/reclassified edges, corrected titles, precedence notes, errata, and deprecation mappings.
- A rebuild may regenerate extraction, but it must never silently overwrite adjudications.
- Stable IDs never change meaning. Retired IDs keep a tombstone page pointing to their successor.

Suggested stable URLs, once a domain is chosen:

```text
/                         platform home and diagnostic entry
/v1.4/                    frozen edition home
/v1.4/domains/1.0
/v1.4/components/1.1
/v1.4/operations/1.1.1
/v1.4/glossary/warrant
/v1.4/figures/1.1
/v1.4/applications/9.1
/v1.4/worksheets/decision-record
/latest/operations/1.1.1  redirect or alias to current edition
/data/v1.4.1/ctpbok.json
/data/v1.4.1/operations/1.1.1.json
/data/v1.4.1/operations/1.1.1.md
```

Versioned URLs are the citable ones. `/latest/` is convenience only.

### 3. Human reference interface

Each operation page should be a complete professional reference entry, not a dumped chapter:

- Breadcrumb: domain → component → operation
- Analytical definition first, then explication
- In practice / purpose / when to use
- Key distinctions, with glossary links
- Inputs, numbered procedure, tools and techniques
- Outputs and quality criteria
- Worked example
- Failure modes and corrections
- Limits, handoffs, review and closure, completion check when present
- §10 quick-reference card: input → tool/technique → process → output
- Related entries grouped by relation type and status, each expandable to its evidence excerpt and source pages
- Figures belonging to the entry, with caption and alt text
- “Cite this entry,” “Download JSON,” “Download Markdown,” and “Report an erratum” actions

Component pages aggregate their operations and synthesis without implying sequence. Domain pages show the architecture and integrative exposition. Glossary terms link both ways: term → defining discussion, and operation → terms it uses.

Navigation should offer several entrances because readers arrive differently:

- **By architecture:** eight domains → 64 components → 143 operations
- **By question:** diagnostic router based on question type and decisive uncertainty
- **By term:** glossary and full-text search
- **By task:** §9 applications and §10 working forms
- **By relation:** local graph neighborhood from any entry

### 4. Search and diagnostic routing

Start with static full-text search (Pagefind is a good fit) over entry titles, definitions, explications, glossary, captions, and quick references. Add facets for domain, entry type, and field. Search results should show the matching field — definition, failure mode, handoff — not just a page title, because the same word does different work in different fields.

The diagnostic router is the platform's distinctive feature. It should ask a small number of consequential questions — What kind of question is this? What uncertainty would change the judgment? What are the stakes and reversibility? — and return a **small, justified set of candidate operations** with reasons, exclusions, and reopening conditions. It must present selection as judgment under CTP §§8.1 and 8.8, not as an algorithm that outputs the correct method.

### 5. Graph explorer

Do not open with all 215 nodes and 2,523 edges; that is a hairball, not a reference tool.

- Default view: the selected entry and its one-step neighborhood
- Component rollups by default; expand to operations on demand
- Filters by relation type, status (structural / candidate / derived / accepted), direction, and domain
- Clicking an edge opens its evidence: source field, excerpt, pages, status, and adjudication state
- A list/table equivalent for every graph view, for accessibility and for readers who reason better in text
- Export of the current neighborhood as CSV/JSON

### 6. Computational access

The same static release can serve machines without a server:

- Whole-corpus JSON, per-entry JSON, and per-entry Markdown
- JSON Schema, CSVs, GraphML, and a SHA-256 manifest
- JSON-LD on entry pages; SKOS/RDF Turtle export for glossary and hierarchy if semantic-web reuse becomes a goal
- `sitemap.xml`, `llms.txt`, and a machine-readable release index
- Content negotiation or predictable `.json` / `.md` suffixes for every entry

Later, an MCP server can expose the corpus to AI assistants with tools such as `search_ctpbok`, `get_operation`, `get_neighbors`, `get_glossary_term`, and `suggest_operations`. Each response should carry edition, section ID, source pages, relation status, and the usage constraints — especially that candidate edges are not prerequisites and hierarchy is not a workflow. That is how the CTPBOK becomes usable by AI systems without being flattened into a checklist.

A dynamic REST API (OpenAPI) is only needed if usage requires server-side querying, accounts, or saved work. Static files plus an MCP wrapper cover the reference use case first.

### 7. Practice layer — later, deliberately

After the reference is trustworthy, add:

- Fillable §10 worksheets that work without an account and export Markdown/PDF
- An inquiry workspace: selected operations, evidence records, handoffs, decision record, reopening conditions
- Saved inquiries in the browser first; accounts and sharing only if real use demands them
- Training/competency views mapped to operations, if professionalization moves toward curriculum or credentialing

Keeping practice tools separate from the reference protects the reference's authority: user work never edits the published corpus.

### 8. Governance and quality

- **Edge adjudication queue:** review candidate relations in batches by component, recording accept / reject / reclassify with a note. Publish the counts honestly; a partially adjudicated graph labeled as such is more professional than a false claim of completeness.
- **Errata and changelog:** every platform release lists source changes, extraction fixes, overlay decisions, and ID mappings.
- **Validation gates:** schema validation, ID uniqueness, hierarchy integrity, edge endpoints, reciprocal indexes, internal-link check, figure/alt-text check, glossary cross-reference check, and a text-completeness diff against the frozen publication.
- **Accessibility:** semantic HTML, keyboard navigation, visible focus, color-independent relation encoding, alt text for all 66 figures, and table equivalents for graphs.
- **Privacy:** no account and no analytics by default; if measurement is wanted, use privacy-respecting aggregate counts and say so plainly.
- **License:** CC BY 4.0 attribution on pages and data downloads, matching Appendix C.

## Technology options compared

| Option | Fit | Main cost or risk |
| --- | --- | --- |
| **Static site (Astro or Hugo) + Pagefind + Cytoscape/Sigma** | Best MVP: fast, durable, cheap or free to host, fully generated from the release data, open-source stack | Graph and diagnostic router are custom work |
| Docusaurus | Familiar documentation shell, versioning built in | Data model fights the operation/edge structure; search often depends on a hosted service |
| Dynamic app (Next.js + Postgres + search service) | Accounts, saved inquiries, collaboration, live API | Ongoing hosting, security, backups, and maintenance before the reference has proven its audience |
| Wikibase / graph database | Strong semantic querying and community editing | Operational burden and query complexity far beyond the reference need; editing model can blur authority |
| Muse Space prototype | Fastest way to test navigation, entry layout, search, and graph UX privately | A prototype surface, not the public canonical platform |

**Recommended stack:** Astro (or Hugo if minimizing JavaScript matters more), Pagefind for search, Cytoscape.js for the local graph, generated JSON/Markdown endpoints, hosted on Codeberg Pages, GitHub Pages, Cloudflare Pages, or a small self-hosted server under a dedicated domain. All content remains portable: if the host disappears, the release directory rebuilds the platform anywhere.

## Phased build

### Phase 0 — Freeze and complete the data (foundation)

- Freeze v1.4 DOCX/PDF hashes; decide whether v1.4/v1.4.1 go to Zenodo as new versions.
- Re-extract from DOCX structure (styles, tables, hyperlinks, bookmarks, images) rather than page text alone.
- Structure the missing objects: introduction, §9, §10 forms, appendices, 163 glossary entries, 66 figures with captions/alt text.
- Clean extraction artifacts; validate against an updated schema; publish the release manifest.

### Phase 1 — Reference MVP (the standalone platform)

- Home with architecture map and diagnostic entry
- 8 domain, 64 component, 143 operation, and 163 glossary pages
- Full-text search with field-aware results
- Related-entry panels with relation status and evidence
- Per-entry JSON/Markdown downloads and citation blocks
- Data download page with schema, CSVs, GraphML, manifest, and license

### Phase 2 — Graph and routing

- Local graph explorer with filters and evidence drawer
- Diagnostic router returning justified candidate operation sets
- Edge adjudication workflow and published adjudication progress

### Phase 3 — Machine access and practice

- MCP server for AI assistants; optional RDF/SKOS export
- Fillable worksheets and inquiry workspace with export
- Training/competency views if pursued

## Decisions only Avery needs to make

1. **Public name and domain** — for example, a dedicated CTPBOK domain versus a path under an existing site.
2. **Prototype first or public build first** — a private Muse Space to test the experience, or straight to the static public platform.
3. **Zenodo timing** — upload v1.4 and the v1.4.1 companion before, with, or after the platform launch.
4. **Edge adjudication appetite** — publish candidates clearly labeled now and adjudicate over time, or hold the graph until a first adjudication pass is complete.

Everything else — extraction, schema, page generation, search, graph, validation — can proceed from the files already in hand.
