# Welcome to the CTPBOK

**The Critical Technical Pluralism Body of Knowledge (CTPBOK) web edition**, by Avery Rijos. Version 3.0 is the authoritative deposited edition; the web edition runs ahead of that deposit.

👉 **Read it online: https://ctpbok.org/**

## What is this?

Critical Technical Pluralism (CTP) is a philosophy of architecture: inquiry into how configurations are constituted, how dependencies and governing relations shape their capabilities and constraints, and how alternative arrangements can be evaluated and revised. The CTPBOK is its proposed, domain-general reference architecture for intellectual inquiry and a reference for thinking well about hard problems. It does not
give you one method to apply to everything. Instead, it helps you notice
*what kind of uncertainty is blocking your judgment* — a missing fact, a
hidden assumption, a contested value, an unexamined alternative — and choose
the analytical operations that actually address that uncertainty.

It is organized as **eight domains, 64 components, and 143 operations**,
with 186 tables and 288 figures across 171 articles. Think of it the way engineers use a body of
knowledge: you do not read it cover to cover before starting work; you look
up the part that matches the difficulty in front of you.

The CTPBOK is a *standardized methodological reference system*. It is
explicitly **not** a universal methodology, a mandatory sequence of steps,
or an algorithm that produces answers for you. Judgment remains yours; this
reference exists to make that judgment better informed and easier to defend,
revise, and share.

## Who is it for?

- Analysts, researchers, and practitioners whose work involves contested
  evidence, complex systems, or decisions that are hard to reverse.
- Students and teachers of critical thinking, systems analysis, management,
  architecture, and the philosophy and methodology of inquiry.
- Anyone who has felt that a single framework — purely statistical, purely
  critical, purely managerial — keeps missing part of the problem.

No specialist background is assumed. Technical terms are defined where they
are used and collected in a cross-referenced glossary (725 terms, grouped
by school of thought; expanded in the web edition on December 30, 2026,
after the Version 3.0 Zenodo deposit, which retains the 171-term glossary).

## Where should a first-time reader start?

1. **[Introduction](https://ctpbok.org/introduction-to-the-critical-technical-pluralism-body-of-knowledge-ctpbok.html)**
   — what the CTPBOK is, why it was built, and how it is structured.
2. **[How to use this reference](https://ctpbok.org/how-to-use-this-reference.html)**
   — how to find the operation that matches your problem instead of reading
   linearly.
3. **[1.0 Foundations](https://ctpbok.org/1-0-foundations.html)**
   — the ground concepts (evidence, warrant, actuality, dependency) the
   rest of the reference builds on.
4. **[9.0 Applied synthesis](https://ctpbok.org/9-0-applied-synthesis-and-use-of-the-reference-architecture.html)**
   — worked applications showing the reference in use.
5. **[10.0 Tools and techniques](https://ctpbok.org/10-0-tools-and-techniques-for-thinking-and-analysis.html)**
   — for each operation: its input, a suggested tool or technique, the
   process, and the output it should produce.

Use the site's search and sidebar to jump straight to a component by name
or number (for example, "4.1 Assumption analysis"): start typing in the
search box for live suggestions, press `/` anywhere to focus it, or press
Ctrl/Cmd+K for the command palette. The homepage "What are you trying to
do?" router suggests entry points by situation.


> **Section 11 (web edition, December 30, 2026):** Section 11, Comparative
> Analysis of Intellectual Traditions (nine fields, 73 tradition
> analyses, synthesis, reflexive analysis), plus an MCP server for
> connecting AI tools to the corpus. Published in the web edition.

> **Section 12 (web edition, December 30, 2026):** Section 12, Constitutive Reconfiguration and Meta-Methodological Adjudication — adjudications of all 73 Section 11 reciprocal criticisms, a constitutive parameter inventory, alternative architectures, and a revision register extending R-01–R-18. Outcomes may be retention, revision, or supersession. Published in the web edition; nothing in §§1–10 is changed by this section.

> **Section 13 (web edition, December 30, 2026):** Section 13, Intellectual Positioning, Historical Differentiation, and Architectural Contribution — genealogy, differentiation, and positioning of the CTPBOK relative to systems engineering, systems science, and meta-methodological traditions. Published in the web edition. The Section 13 positioning was adopted by the author as their own positioning on December 30, 2026 (authorial ratification, not peer validation).

> **Philosophical positioning (web edition, December 31, 2026):** The author directed a shift from a philosophy of systems engineering to a philosophy of architecture. The reference now distinguishes architecting, design, and engineering while preserving systems engineering as a methodological antecedent and application domain. The eight domains, 64 components, 143 operations, and comparative validation status are unchanged. See the [Introduction](https://ctpbok.org/introduction-to-the-critical-technical-pluralism-body-of-knowledge-ctpbok.html) and [Section 13.12](https://ctpbok.org/13-12-positioning-statement-unresolved-questions-and-controlled-vocabulary.html).

## The authoritative edition

**Version 3.0 is the authoritative deposited edition,** archived on Zenodo as a PDF, an EPUB, an Obsidian corpus, and a validation document. This website is the web edition and now runs ahead of that deposit (Sections 11–13, published December 30, 2026):

- **Version 3.0:** [doi:10.5281/zenodo.25776736](https://doi.org/10.5281/zenodo.25776736)
- **All versions:** [doi:10.5281/zenodo.25640933](https://doi.org/10.5281/zenodo.25640933)
- **Prior version (2.0):** [doi:10.5281/zenodo.25736733](https://doi.org/10.5281/zenodo.25736733)

Version 3.0 builds on Version 2.0 and introduces new theoretical, scholarly, practical, visual and computational material for open review. See [publication status](docs/v3-publication-status.md) for review limits. `BUILD-REPORT.md` records verification of the original v2.0 source.

## Install CTPBOK / read offline

This site is a Progressive Web App: it can be installed directly from
the browser (no app store, no separate download) on Windows, macOS,
Linux, Android, and iOS, opening in its own window and reading offline.
Pages you read are stored on your device automatically, and the
complete corpus — text, search, glossary, and figures — can be
downloaded for full offline consultation. See the
[Install & offline guide](https://ctpbok.org/install-ctpbok.html) for
readers, and `docs/pwa.md` for the architecture.

## License and reuse

The CTPBOK content is licensed **CC BY 4.0**: you may copy, redistribute,
adapt, and build on it, including commercially, with attribution to Avery
Rijos. The site code (layouts, CSS, JS, build scripts) is MIT-licensed.
See `LICENSE` for details. Elaboration in the reference edition is
AI-assisted and subordinate to the core definitions where they appear to
conflict; this is disclosed in the edition itself.

## Contribute

Corrections, clarifications, and improvements are welcome. Use the
"Edit me" link on any article on the website, edit the Markdown, and open
a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## Workspace development

The CTPBOK Social development implementation includes a private inquiry
workspace vertical slice in `tools/ctpbok-social/`. It supports inquiry
constitutions, operation records, evidence registration, analytical artifacts,
revision snapshots, reopening, and JSON export. The implementation reuses the
authoritative operation-search registry and does not change the corpus.

---

## For maintainers: how this repository works

This repository is the Jekyll documentation site behind
https://ctpbok.org/ , published December 29, 2026,
replacing the previous site. The earlier v1.4.2 digital platform and
Obsidian vault are preserved exactly on the
`archive/v1.4.2-platform-2026-12-29` branch; the old `obsidian/` vault and
platform files also remain on `main` but are excluded from the site in
`_config.yml`.

Structure:

- `index.md` — site homepage
- `pages/` — one Markdown article per unit, with `title` / `sidebar` /
  `permalink` / `folder` front matter; retains the v2.0 articles and adds reviewed web-revision material
- `_data/sidebars/mydoc_sidebar.yml` — left sidebar table of contents
- `_data/topnav.yml` — top navigation bar
- `_layouts/`, `_includes/`, `assets/` — original layouts/CSS/JS written
  for this build (no third-party code, content, or branding copied)
- `images/` — the original figures plus new web-edition graphics, stored as
  base64 text (`images/*.png.b64`) and decoded to PNG by GitHub Actions
  before the Jekyll build; decode locally with
  `python3 tools/decode_images.py` (this replaces the `.b64` files with
  PNGs in your working copy — do not commit the PNGs)
- `search.json` + `pages/site/search.md` — client-side search; the header
  search box shows live, keyboard-navigable suggestions from the same
  indexes (`/` focuses it), and the search page shows full results
- Reader tools in `assets/js/site.js` — copy-citation (Version 3.0 DOI),
  heading copy-links, reading progress/read time, and local-only
  recently-viewed/bookmarks with a homepage "Continue reading" section
- Signature UX in `assets/js/site.js` + `index.md` — homepage inquiry
  router and clickable domain map, cross-reference hover previews,
  Ctrl/Cmd+K command palette, glossary tap-definitions, automatic
  section/component/operation number links, and per-article
  Cross-references panels (`assets/data/glossary.json`,
  `assets/data/schools.json`, `assets/data/sections.json`; per-term
  `{: #glossary-…}` anchors in the letter pages)
- Anchor IDs follow kramdown GFM rules (dots dropped: `5.6.1 …` →
  `#561-…`); run `node tools/v3/test_anchors.cjs` after editing links,
  headings, `assets/data/operation-search.json`, or the glossary
- `tools/` — converter, preview renderer, and verification scripts

Deployment is automatic: every push to `main` runs
`.github/workflows/pages.yml`, which decodes the figures, builds the site
with Jekyll (`bundle exec jekyll build`, baseurl `/ctpbok`), and deploys
it to GitHub Pages. The repository must have **Settings → Pages → Build
and deployment → Source: GitHub Actions**, and `_config.yml` must keep
`vendor`/`.bundle` excluded so CI-installed gems are not read as site
content.

Local preview:

```bash
python3 tools/decode_images.py   # images/*.png.b64 -> images/*.png
bundle install
bundle exec jekyll serve --baseurl /ctpbok
# http://127.0.0.1:4000/ctpbok/
```

"Edit me" links point at `github_editme_path` in `_config.yml`
(`averyarijos/ctpbok/blob/main/`).
