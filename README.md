# CTPBOK v2.0 — BTABoK-style site

A BTABoK-style (Jekyll documentation-theme pattern) website presenting the
**Critical Technical Pluralism Body of Knowledge (CTPBOK), Reference Edition
Version 2.0** by Avery Rijos, complete and 1:1 with the published edition:
eight domains, 64 components, 143 operations, 175 tables, 67 figures.

- Authoritative edition: Word/PDF Reference Edition v2.0,
  [doi:10.5281/zenodo.25736733](https://doi.org/10.5281/zenodo.25736733)
  (all versions: doi:10.5281/zenodo.25640933), CC BY 4.0.
- This site is a checked derivative. See `BUILD-REPORT.md` for the
  completeness verification against the source DOCX.
- **Status: published December 29, 2026**, replacing the previous site in
  this repository (`averyarijos/ctpbok`), at
  https://averyarijos.github.io/ctpbok/ . The previous v1.4.2 digital
  platform and Obsidian vault are preserved exactly on the
  `archive/v1.4.2-platform-2026-12-29` branch. The `obsidian/` vault and
  the old platform files (`data/`, `build.py`, `requirements.txt`,
  `CTPBOK-Digital-Reference-Platform-Plan.md`, `assets/app.js`,
  `assets/style.css`) also remain on `main` but are excluded from this
  site in `_config.yml`.

## Structure

- `index.md` — homepage (what it is / who it's for / what's in this site /
  overview / roadmap / committers & editors / editing guidelines)
- `pages/` — one Markdown article per unit, with `title` / `sidebar` /
  `permalink` / `folder` front matter; concatenating the articles in sidebar
  order reproduces the full v2.0 text
- `_data/sidebars/mydoc_sidebar.yml` — left sidebar table of contents
- `_data/topnav.yml` — top navigation bar
- `_layouts/`, `_includes/`, `assets/` — original layouts/CSS/JS written for
  this build, replicating the documentation-theme layout pattern (no BTABoK
  code, content, or branding copied)
- `images/` — all 67 figures extracted from the source DOCX, stored as
  base64 text (`images/*.png.b64`) and decoded to PNG by GitHub Actions
  before the Jekyll build; decode locally with
  `python3 tools/decode_images.py` (this replaces the `.b64` files with
  PNGs in your working copy — do not commit the PNGs)
- `search.json` + `pages/site/search.md` — client-side search
- `tools/` — converter, preview renderer, and verification scripts

## Build and publish (GitHub Pages)

Deployment is automatic: every push to `main` runs
`.github/workflows/pages.yml`, which decodes the figures, builds the site
with Jekyll (`bundle exec jekyll build`, baseurl `/ctpbok`), and deploys
it to GitHub Pages. The repository must have **Settings → Pages → Build
and deployment → Source: GitHub Actions**.

Local preview:

```bash
python3 tools/decode_images.py   # images/*.png.b64 -> images/*.png
bundle install
bundle exec jekyll serve --baseurl /ctpbok
# http://127.0.0.1:4000/ctpbok/
```

"Edit me" links point at `github_editme_path` in `_config.yml`
(`averyarijos/ctpbok/blob/main/`).

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: use the "Edit me" link on
any article, edit the Markdown, and open a pull request.

## License

CTPBOK content: CC BY 4.0 (see LICENSE). Site code (layouts, CSS, JS, build
scripts): MIT. The CTPBOK is a standardized methodological reference system,
not a universal methodology, mandatory sequence, or algorithm.
