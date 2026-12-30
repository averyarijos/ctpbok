# Contributing to the CTPBOK

The CTPBOK is an open body of knowledge. Anyone can propose a correction,
clarification, or addition by pull request. The maintainer (Avery Rijos)
reviews every proposal before merging. Substantive changes to the reference
itself are versioned and deposited with a DOI rather than silently edited.

## Editing guidelines

- **Markdown articles.** One article per file under `pages/`, with front
  matter: `title`, `sidebar: mydoc_sidebar`, `permalink`, `folder`. Keep the
  front matter intact.
- **Wording fidelity.** This site is the Version 3.0 web edition, carrying
  the same text as the archived Version 3.0 deposit on Zenodo
  (doi:10.5281/zenodo.25776736). Transcription-error fixes are welcome;
  substantive text changes are proposals for the next versioned edition.
- **Images.** Figures live in `images/` (PNG). New images must be freely
  licensed or contributor-created, with permission stated in the pull
  request, and need a caption in the article text.
- **Linking.** Use relative links within the site (e.g.
  `1-1-ontological-orientation.html`).
- **Sidebar.** Add new articles to `_data/sidebars/mydoc_sidebar.yml` in
  reading order.
- **License.** Contributions are licensed under CC BY 4.0.

## What gets merged

Accuracy, consistency with the reference architecture, and clear writing.
The CTPBOK is a standardized methodological reference system — not a
universal methodology, mandatory sequence, or algorithm — and proposals
must preserve that framing.
