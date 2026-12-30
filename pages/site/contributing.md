---
title: "Contributing to the CTPBOK"
keywords: CTPBOK
sidebar: mydoc_sidebar
permalink: contributing.html
folder: site
---

The CTPBOK is an open body of knowledge. Anyone can propose a correction, clarification, or addition by pull request. The maintainer reviews every proposal before it is merged; substantive changes to the reference itself are versioned and deposited with a DOI rather than silently edited.

## How to propose a change

1. Use the **Edit me** link at the top of any article to open its Markdown source on GitHub.
2. Make your change, or fork the repository and edit the file there.
3. Open a pull request describing what you changed and why. Cite the section number (for example §3.5.1) where one applies.

## Editing guidelines

- **Markdown articles.** Each article is one Markdown file under `pages/`, with front matter giving `title`, `sidebar: mydoc_sidebar`, `permalink`, and `folder`. Keep the front matter intact when editing.
- **Wording fidelity.** This site is the CTPBOK web edition. Version 3.0 is the authoritative deposited edition, archived on Zenodo ([doi:10.5281/zenodo.25776736](https://doi.org/10.5281/zenodo.25776736)); the web edition runs ahead of that deposit, with Sections 11–13 awaiting a versioned deposit. Corrections of transcription errors are welcome; changes to the substance of the text should be proposed as changes to the reference itself and will be considered for the next versioned edition.
- **Images.** Figures live in the `images/` folder in PNG format. New images must be licensed for free use or created by the contributor, with permission stated in the pull request. Every figure needs a caption in the article text.
- **Linking.** Link relatively within the site (for example `1-1-ontological-orientation.html`) so links keep working wherever the site is published.
- **Sidebar.** New articles must be added to `_data/sidebars/mydoc_sidebar.yml` in reading order, or they will not appear in the table of contents.
- **License.** By contributing, you agree that your contribution is licensed under CC BY 4.0, the same license as the CTPBOK content.

## What gets merged

Accuracy, consistency with the reference architecture, and clear writing. Proposals that would turn the CTPBOK into a mandatory sequence or a single prescribed method will not be merged: it is a standardized methodological reference system, not a universal methodology or an algorithm.
