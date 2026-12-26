# CTPBOK Digital Reference Platform

Standalone static reference platform for *The CTP Body of Knowledge (CTPBOK)*
by Avery Rijos. The Word/PDF Reference Edition v1.4 is the authoritative
publication; this platform is a checked derivative generated from the v1.4.1
machine-readable companion, making the architecture navigable, searchable and
computationally accessible. Content and data: CC BY 4.0 (see [LICENSE](LICENSE)).

**Published editions on Zenodo:** [all versions, DOI 10.5281/zenodo.25640933](https://doi.org/10.5281/zenodo.25640933)
· [v1.3 record](https://zenodo.org/records/25642890)
· [v1.1, DOI 10.5281/zenodo.25641623](https://doi.org/10.5281/zenodo.25641623).
The v1.4 edition and v1.4.1 companion in this repository are not yet deposited;
their Zenodo version DOI will be added here when published.

## Contents

- 8 domains, 64 components, 143 operations — one stable URL each
- 163 glossary terms (Appendix D) and 66 figures, extracted from the v1.4 DOCX
- Field-aware full-text search, diagnostic router, relation-graph explorer
- Per-entry JSON and Markdown, whole-corpus JSON, schema, CSV, GraphML
- Candidate relations labeled as such; hierarchy is not a workflow

## Build locally

```bash
pip install -r requirements.txt
python build.py        # writes dist/
python -m http.server --directory dist 8000
```

The build is self-contained: `data/v1.4.1/` holds the frozen companion
release and `data/derived/` holds glossary/figure extraction cached from the
authoritative DOCX, so CI does not need the Word file.

## Deploy on GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. In the repository: **Settings → Pages → Build and deployment →
   Source: GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) builds `dist/` and
   deploys it on every push to `main`.
4. The site appears at `https://<username>.github.io/<repository>/`.
   All internal links are relative, so a project subpath works; add a
   `CNAME` file in `dist/` generation later for a custom domain.

## Editorial governance

`data/v1.4.1/editorial-overlay.json` (generated into `dist/data/`) is where
author adjudications of candidate relations belong. Regeneration must never
overwrite adjudications. Stable IDs never change meaning within an edition;
retired IDs should keep a tombstone page pointing to their successor.

## License and citation

Licensed under [CC BY 4.0](LICENSE). Attribute Avery Rijos, link the license,
and indicate changes. Citation metadata is in [CITATION.cff](CITATION.cff);
the all-versions DOI is [10.5281/zenodo.25640933](https://doi.org/10.5281/zenodo.25640933).
