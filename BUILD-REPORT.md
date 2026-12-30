# Build report — CTPBOK v2.0, documentation site

**Status: published December 29, 2026.** Avery chose to replace the
existing site in `averyarijos/ctpbok` with this edition. The previous
v1.4.2 platform/vault state (main head
`fb94a69f2e4bdb068999362e076258c1f27b3876`) was archived first on branch
`archive/v1.4.2-platform-2026-12-29`. For the text-only push, figures are
stored as `images/*.png.b64` and decoded by GitHub Actions
(`tools/decode_images.py`) before the Jekyll build; `_config.yml` excludes
the retained old-platform paths (`obsidian/`, `data/`, `build.py`,
`requirements.txt`, `CTPBOK-Digital-Reference-Platform-Plan.md`,
`assets/app.js`, `assets/style.css`) so they do not enter the site. The
verification below was performed on the pre-publication build and is
unchanged.

## What was built

A documentation website (Jekyll documentation-theme pattern: dark top
navigation bar, left sidebar table of contents from
`_data/sidebars/mydoc_sidebar.yml`, Markdown articles with
`title`/`sidebar`/`permalink`/`folder` front matter, per-page "Edit me"
link, client-side search, homepage in the body-of-knowledge pattern — what it is / who
it's for / what's in this site / overview / roadmap / committers & editors /
editing guidelines — and a contributing-by-pull-request model), containing
the complete CTPBOK Reference Edition v2.0, 1:1.

- Site source: `ctpbok-site-v2-0/` (this folder)
- Rendered preview: `../ctpbok-site-v2-0-preview/index.html`
  (open in a browser; generated from the same source files)
- ZIP of site source: `../ctpbok-site-v2-0.zip`

## Source of truth

`ctpbok-reference-edition-v2-0/CTPBOK-Reference-Edition-v2.0.docx`
(Avery's v2.0; Zenodo DOI 10.5281/zenodo.25736733, all-versions DOI
10.5281/zenodo.25640933, CC BY 4.0). The Word/PDF edition remains
authoritative; the site states this on the homepage and in every footer.
Avery's framing is preserved: a standardized methodological reference
system, not a universal methodology, mandatory sequence, or algorithm.

Articles are split at Heading 1 (sidebar folder) and Heading 2 (article)
boundaries only as containers. Concatenating the 163 articles in sidebar
order reproduces the full v2.0 text in source order, wording unchanged:
title page, Contents and List of Figures (including their print page
numbers, preserved verbatim), Author's Note, Introduction, orientation
sections, §§1.0–10.0, Conclusion, Appendices A–D, worksheets, and the
Copyright/Licensing/Attribution/Disclaimer section including its
AI-assistance statements.

Shell additions that are **not** source content (clearly separate from the
163 content articles): `index.md` homepage, `pages/site/contributing.md`,
`pages/site/search.md`, README, CONTRIBUTING, LICENSE, CITATION.cff, and
the layouts/CSS/JS.

## Counts

| Item | DOCX | Site |
| --- | ---: | ---: |
| Content articles | — | 163 (+ homepage, contributing, search = 166 pages) |
| Sidebar folders | 25 Heading-1 sections + front matter | 26 (+ Home) |
| Headings (H1+H2+H3) | 398 | 398 |
| Domains (§§1.0–8.0) | 8 | 8 |
| Components | 64 | 64 |
| Operations | 143 | 143 |
| Tables | 175 | 175 |
| Figures | 67 | 67 extracted, 67 referenced in articles |
| Non-empty body paragraphs | 7,757 | 7,757 found verbatim |
| Words | 294,543 | 294,517 in articles |

Word-count difference (−26) is a counting artifact: the DOCX count includes
merged table cells repeated by the extraction library; the site count is
plain article text with Markdown syntax removed. Paragraph-level coverage
(below) is the controlling check.

## Verification (auditable)

Run `tools/verify_site.py`; raw output is saved in
`tools/verification.json`. Results from the final build:

- **Heading inventory:** 398 DOCX headings vs 398 site headings,
  **0 unmatched**.
- **Text coverage:** every one of the 7,757 non-empty DOCX body paragraphs
  was found verbatim (normalised whitespace, Markdown formatting stripped)
  in the concatenated article text — **100.0% coverage, 0 missing**. All
  1,010 unique table-cell paragraphs likewise found, 0 missing.
- **Tables:** 175 in DOCX, 175 Markdown tables in articles.
- **Figures:** 67 image parts in the DOCX, 67 files in `images/`, 67 image
  references in articles, each placed at its source location with the
  following source caption preserved as the caption paragraph and used as
  alt text. (The homepage additionally reuses Figure 0.8 as its overview
  image; that is a shell addition, not counted above.)
- **Architecture:** 8 domains, 64 components, 143 operations all present;
  all 163 articles are reachable from the sidebar (0 missing).
- **Internal links:** link/anchor check over all 166 preview pages
  (href/src targets and `#anchor` ids): **0 broken**. The DOCX's 1,575
  internal hyperlinks were mapped to the target article + heading anchor;
  its one external hyperlink (CC BY 4.0) is preserved.
- **Preview layout check:** homepage, a domain page (`1-0-foundations.html`),
  a component page (`1-1-ontological-orientation.html`), and the search page
  were rendered and inspected: top navigation, sidebar (27 folders
  including Home), "Edit me" link, and search box present on each; figures
  render inline. No screenshot tool was available in this environment, so
  this check is structural (HTML inspection), not visual.
- **Reproducibility:** the full pipeline was re-run from the packaged
  scripts in order — `tools/build_from_docx.py` (content),
  `tools/write_shell.py` (shell), `tools/render_preview.py` (preview),
  `tools/verify_site.py` (verification) — with identical results.

### Explicitly excluded, and why

- Running header ("CRITICAL TECHNICAL PLURALISM … REFERENCE EDITION / V2.0")
  and footer (copyright line + page number): print furniture, not content.
  The same copyright/license text appears in full in the licensing article.
- 81 empty paragraphs: spacing only.
- Footnotes/endnotes parts exist in the DOCX but contain only the standard
  separator entries; there are no footnote references in the text.
- Nothing else was excluded. Cover text, Contents, and List of Figures are
  included verbatim, print page numbers and all.

### Known non-1:1 points (presentation only, not content)

- Layouts/CSS/JS are original code replicating the Jekyll documentation-theme layout pattern; they are not a third-party theme itself.
  No third-party content, branding, logos, text, or code was copied, so no
  third-party license terms apply. Site code is licensed MIT in `LICENSE` (Avery can
  change this before publishing); CTPBOK content is CC BY 4.0.
- Ruby/Jekyll is not installed in this VM, so the Jekyll build itself was
  not executed here. The preview was rendered from the same Markdown/layout
  by `tools/render_preview.py` (Python). The Jekyll source uses only
  standard features (front matter, `_data` YAML, Liquid loops, kramdown
  GFM, `github-pages` gem) and should build on GitHub Pages as-is, but the
  first real Jekyll build happens at publish time.
- Merged table cells are flattened into Markdown tables with empty filler
  cells; cell text is unchanged.
- Bold/italic runs are preserved; the source uses no other run formatting
  of substance (no underline/superscript/subscript in body text).

## Publication record

Avery selected option 2 (replace the existing site) on December 29, 2026.
Deployment route: push to `averyarijos/ctpbok` `main` →
`.github/workflows/pages.yml` (decode figures → Jekyll build → GitHub
Pages), requiring Settings → Pages → Source: GitHub Actions. Live site:
https://averyarijos.github.io/ctpbok/

Deployment note (Dec. 29, 2026): GitHub Pages source set to GitHub Actions so the workflow decodes `images/*.png.b64` to PNGs before the Jekyll build; figures do not render under branch deployment.
