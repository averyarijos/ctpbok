#!/usr/bin/env python3
import json, re
from pathlib import Path
HOME=Path.home()
OUT=HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files/ctpbok-site-v2-0"
man=json.loads((OUT/"tools"/"manifest.json").read_text())
def yamlq(s): return '"'+s.replace("\\","\\\\").replace('"','\\"')+'"'
def w(p,t):
    f=OUT/p; f.parent.mkdir(parents=True,exist_ok=True); f.write_text(t,encoding="utf-8")

w("_config.yml","""# CTPBOK v2.0 — documentation Jekyll site (original layouts; no third-party theme code copied)
title: Critical Technical Pluralism Body of Knowledge
site_title: CTPBOK
description: "The Critical Technical Pluralism Body of Knowledge (CTPBOK), Reference Edition Version 2.0 — a standardized methodological reference system for thinking and analysis."
author: Avery Rijos
repository: averyarijos/ctpbok
github_editme_path: averyarijos/ctpbok/blob/main/
output: web
markdown: kramdown
kramdown:
  input: GFM
  auto_ids: true
  hard_wrap: false
highlighter: rouge
permalink: /:title.html
sidebars:
  - mydoc_sidebar
defaults:
  - scope:
      path: ""
    values:
      layout: page
      sidebar: mydoc_sidebar
      topnav: topnav
      search: true
exclude:
  - tools
  - BUILD-REPORT.md
  - README.md
  - CONTRIBUTING.md
  - LICENSE
  - CITATION.cff
  - Gemfile
  - Gemfile.lock
""")
w("Gemfile","""source "https://rubygems.org"
gem "github-pages", group: :jekyll_plugins
gem "jekyll"
""")

# sidebar data
lines=["entries:","- title: sidebar","  product: CTPBOK","  version: \"2.0\"","  folders:"]
by_slug={a["slug"]:a for a in man["articles"]}
lines += ["  - title: Home","    output: web","    folderitems:",
          "    - title: CTPBOK home","      url: /index.html","      output: web"]
for f in man["folders"]:
    lines += [f"  - title: {yamlq(f['title'])}","    output: web","    folderitems:"]
    for slug in f["articles"]:
        a=by_slug[slug]
        lines += [f"    - title: {yamlq(a['title'])}",f"      url: /{slug}.html","      output: web"]
w("_data/sidebars/mydoc_sidebar.yml","\n".join(lines)+"\n")

w("_data/topnav.yml","""topnav:
- title: Home
  url: /index.html
- title: Introduction
  url: /introduction-to-the-critical-technical-pluralism-body-of-knowledge-ctpbok.html
- title: Domains
  url: /1-0-foundations.html
- title: Tools and techniques
  url: /10-0-tools-and-techniques-for-thinking-and-analysis.html
- title: Glossary
  url: /appendix-d-cross-referenced-glossary.html
- title: Contribute
  url: /contributing.html
topnav_dropdowns:
- title: About
  folders:
  - title: Zenodo record (v2.0)
    url: https://doi.org/10.5281/zenodo.25736733
  - title: License (CC BY 4.0)
    url: https://creativecommons.org/licenses/by/4.0/
""")

w("_layouts/default.html","""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{ page.title }} | {{ site.site_title }}</title>
<meta name="description" content="{{ site.description }}">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
{% include topnav.html %}
<div class="container">
  <nav id="sidebar" aria-label="Table of contents">
    {% include sidebar.html %}
  </nav>
  <main id="content">
    {{ content }}
  </main>
</div>
{% include footer.html %}
<script src="assets/js/site.js"></script>
</body>
</html>
""")
w("_layouts/page.html","""---
layout: default
---
<article class="post">
  <header class="post-header">
    <h1 class="post-title">{{ page.title }}</h1>
    <a class="editme" href="https://github.com/{{ site.github_editme_path }}{{ page.path }}">Edit me</a>
  </header>
  <div class="post-content">
    {{ content }}
  </div>
</article>
""")
w("_includes/topnav.html","""<header class="topnav">
  <button id="sidebar-toggle" aria-label="Toggle navigation">&#9776;</button>
  <a class="brand" href="index.html">CTPBOK <span>Reference Edition v2.0</span></a>
  <nav class="topnav-links">
    {% for item in site.data.topnav.topnav %}
    <a href="{{ item.url | remove_first: '/' }}">{{ item.title }}</a>
    {% endfor %}
  </nav>
  <form class="search-form" action="search.html" method="get" role="search">
    <input type="search" name="q" id="search-input" placeholder="Search the CTPBOK" aria-label="Search the CTPBOK">
  </form>
</header>
""")
w("_includes/sidebar.html","""<ul class="sidebar-nav">
{% for entry in site.data.sidebars.mydoc_sidebar.entries %}
  <li class="sidebar-product">{{ entry.product }} <span class="version">v{{ entry.version }}</span></li>
  {% for folder in entry.folders %}
  <li class="sidebar-folder">
    <span class="folder-title">{{ folder.title }}</span>
    <ul>
      {% for item in folder.folderitems %}
      <li><a href="{{ item.url | remove_first: '/' }}"{% if page.url == item.url %} class="active"{% endif %}>{{ item.title }}</a></li>
      {% endfor %}
    </ul>
  </li>
  {% endfor %}
{% endfor %}
</ul>
""")
w("_includes/footer.html","""<footer class="site-footer">
  <p>The Critical Technical Pluralism Body of Knowledge (CTPBOK), Reference Edition Version 2.0, by Avery Rijos.
  Content licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
  Published edition: <a href="https://doi.org/10.5281/zenodo.25736733">doi:10.5281/zenodo.25736733</a>.
  The Word/PDF Reference Edition is authoritative; this site is a checked derivative.</p>
</footer>
""")

w("assets/css/style.css","""/* Original CSS replicating the Jekyll documentation-theme layout pattern:
   dark top navigation, left sidebar table of contents, article column. */
*{box-sizing:border-box}
body{margin:0;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#24292e;line-height:1.6}
a{color:#0366d6;text-decoration:none} a:hover{text-decoration:underline}
.topnav{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:1rem;background:#24292e;color:#fff;padding:.55rem 1rem;flex-wrap:wrap}
.topnav .brand{color:#fff;font-weight:700;font-size:1.15rem}
.topnav .brand span{font-weight:400;font-size:.85rem;color:#c8d0d8}
.topnav-links{display:flex;gap:1rem;flex-wrap:wrap}
.topnav-links a{color:#e1e4e8;font-size:.95rem}
.search-form{margin-left:auto}
.search-form input{padding:.35rem .6rem;border-radius:4px;border:1px solid #444d56;background:#fff;min-width:200px}
#sidebar-toggle{display:none;background:none;border:1px solid #555;color:#fff;border-radius:4px;padding:.2rem .55rem;cursor:pointer}
.container{display:flex;align-items:flex-start;max-width:1400px;margin:0 auto}
#sidebar{width:320px;flex:0 0 320px;position:sticky;top:52px;height:calc(100vh - 52px);overflow-y:auto;background:#f6f8fa;border-right:1px solid #e1e4e8;padding:1rem .8rem;font-size:.9rem}
.sidebar-nav,.sidebar-nav ul{list-style:none;margin:0;padding:0}
.sidebar-product{font-weight:700;font-size:1rem;margin-bottom:.6rem}
.sidebar-product .version{color:#586069;font-weight:400}
.sidebar-folder{margin:.7rem 0}
.folder-title{display:block;font-weight:700;color:#24292e;margin-bottom:.25rem}
.sidebar-folder ul li a{display:block;padding:.18rem .5rem;color:#0366d6;border-radius:3px}
.sidebar-folder ul li a:hover{background:#eaeef2;text-decoration:none}
.sidebar-folder ul li a.active{background:#0366d6;color:#fff}
#content{flex:1;min-width:0;padding:1.5rem 2.5rem 3rem;max-width:900px}
.post-header{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;border-bottom:1px solid #e1e4e8;margin-bottom:1rem}
.post-title{margin:.2rem 0 .8rem;font-size:1.9rem;line-height:1.25}
.editme{flex:0 0 auto;margin-top:.6rem;font-size:.9rem;border:1px solid #d1d5da;border-radius:4px;padding:.25rem .7rem;background:#fafbfc}
h1,h2,h3{line-height:1.3} h2{margin-top:1.8rem} h3{margin-top:1.4rem}
table{border-collapse:collapse;width:100%;margin:1rem 0;font-size:.93rem;display:block;overflow-x:auto}
th,td{border:1px solid #dfe2e5;padding:.45rem .7rem;text-align:left;vertical-align:top}
th{background:#f6f8fa} tr:nth-child(even) td{background:#fafbfc}
img{max-width:100%;height:auto;display:block;margin:1rem auto}
.site-footer{border-top:1px solid #e1e4e8;background:#f6f8fa;color:#586069;font-size:.88rem;padding:1rem 2rem}
#search-results li{margin:.6rem 0}
@media(max-width:900px){
  #sidebar{display:none;position:fixed;left:0;top:52px;z-index:9;box-shadow:2px 0 8px rgba(0,0,0,.2)}
  #sidebar.open{display:block}
  #sidebar-toggle{display:block}
  #content{padding:1rem}
  .search-form{margin-left:0}
}
""")
w("assets/js/site.js","""// Sidebar toggle + client-side search (search.json on Jekyll; embedded index in preview)
(function(){
  var t=document.getElementById('sidebar-toggle'), s=document.getElementById('sidebar');
  if(t&&s){t.addEventListener('click',function(){s.classList.toggle('open');});}
  var box=document.getElementById('search-results');
  if(!box) return;
  var q=new URLSearchParams(location.search).get('q')||'';
  var input=document.getElementById('search-page-input');
  if(input) input.value=q;
  function run(index){
    var terms=q.toLowerCase().split(/\\s+/).filter(Boolean);
    if(!terms.length){box.innerHTML='<p>Type a query above.</p>';return;}
    var hits=index.filter(function(p){
      var hay=(p.title+' '+p.content).toLowerCase();
      return terms.every(function(term){return hay.indexOf(term)>-1;});
    }).slice(0,50);
    if(!hits.length){box.innerHTML='<p>No results for <strong></strong>.</p>';box.querySelector('strong').textContent=q;return;}
    box.innerHTML='<p>'+hits.length+' result(s)</p><ul>'+hits.map(function(p){
      var i=p.content.toLowerCase().indexOf(terms[0]);
      var snip=p.content.slice(Math.max(0,i-80),i+160).replace(/</g,'&lt;');
      return '<li><a href="'+p.url+'">'+p.title.replace(/</g,'&lt;')+'</a><br><small>'+snip+'…</small></li>';
    }).join('')+'</ul>';
  }
  if(window.CTPBOK_SEARCH_INDEX){run(window.CTPBOK_SEARCH_INDEX);}
  else{fetch('search.json').then(function(r){return r.json();}).then(run)
    .catch(function(){box.innerHTML='<p>Search index unavailable.</p>';});}
})();
""")

# search.json liquid template + search page
w("search.json","""---
layout: null
permalink: search.json
---
[
{% assign titled = site.pages | where_exp: "p", "p.title" %}{% for page in titled %}
{"title": {{ page.title | jsonify }}, "url": {{ page.url | remove_first: '/' | jsonify }}, "content": {{ page.content | strip_html | strip_newlines | jsonify }}}{% unless forloop.last %},{% endunless %}
{% endfor %}
]
""")
w("pages/site/search.md","""---
title: "Search"
keywords: CTPBOK
sidebar: mydoc_sidebar
permalink: search.html
folder: site
---

<form action="search.html" method="get" role="search">
  <input type="search" name="q" id="search-page-input" placeholder="Search the CTPBOK" aria-label="Search the CTPBOK">
  <button type="submit">Search</button>
</form>

<div id="search-results"></div>
""")

fig08 = next((i for i in man["images"] if i.startswith("figure-0-8")), man["images"][0])
w("index.md",f"""---
title: Critical Technical Pluralism Body of Knowledge
keywords: CTPBOK
sidebar: mydoc_sidebar
permalink: index.html
folder: site
---

The Critical Technical Pluralism Body of Knowledge (CTPBOK) is a free, open reference for thinking and analysis: a standardized methodological reference system that helps you decide how to investigate a question, assess a claim, or compare possible actions. This site presents **Reference Edition Version 2.0** in full — eight domains, 64 components, and 143 operations — as a set of linked articles you can read, search, and propose corrections to.

The Word/PDF Reference Edition remains the authoritative publication; this site is a checked derivative of it. The published edition is open access under CC BY 4.0 at [doi:10.5281/zenodo.25736733](https://doi.org/10.5281/zenodo.25736733) (all versions: [doi:10.5281/zenodo.25640933](https://doi.org/10.5281/zenodo.25640933)).

![The eight domains contain 64 components and 143 operations.](images/{fig08})

## Who is the CTPBOK for?

Anyone whose work requires choosing how to think about a problem before choosing what to do about it: analysts, researchers, practitioners, students, and teams who need a shared, inspectable vocabulary for methodological choices. It assumes no single discipline and prescribes no single method.

## What is in this site?

- **Introduction and orientation** — what Critical Technical Pluralism is, what a meta-methodology does, how to use this reference, and its key terms and conventions.
- **Eight domains of inquiry** (§§1.0–8.0) — Foundations; Constitution of inquiry; Analysis of actuality; Critical interrogation; Analysis of possibility; Evaluation and intellectual judgment; Practical and transformative thinking; and Meta-methodological integration. Each domain contains components, and each component contains named operations you can select according to the uncertainty blocking your judgment.
- **Applied synthesis** (§9.0) — worked inquiries and decisions showing the domains in use.
- **Tools and techniques** (§10.0) — quick-reference tables for every component, reusable working forms and worksheets, and a worked sequence from a record to a decision.
- **Appendices** — the reference index for the fifteen extensions, the component index, document history, and a cross-referenced glossary.

## Overview

CTP operates at the level of meta-methodology. It does not replace the methods of any discipline; it examines why a method fits a question, what it can and cannot establish, and how contributions from different approaches can be combined without flattening their differences. The CTPBOK is a standardized methodological reference system — **not** a universal methodology, **not** a mandatory sequence, and **not** an algorithm. You select the entries that address the decisive uncertainty in front of you, in proportion to the stakes and reversibility of the judgment.

Version 2.0 formally integrates Totality and Particularity as a transversal constitutive dimension, complementary to Actuality and Possibility, while retaining the eight domains, 64 components, and 143 operations.

## Roadmap

The CTPBOK is constitutively revisable: its own reflexivity and validation requirements (§§8.5, 8.9) apply to itself. Corrections, clarifications, and proposed extensions are welcome through the contribution process below; substantive changes are versioned and deposited with a DOI rather than silently edited.

## Committers and editors

The CTPBOK is maintained by its author, Avery Rijos. As an open body of knowledge, anyone can propose a correction or addition by pull request; the maintainer reviews proposals for accuracy, consistency with the reference architecture, and fidelity to the published edition before merging.

## CTPBOK editing guidelines

This site is designed around Markdown articles, a sidebar table of contents, and relative linking. Contributions should follow the guidelines in [Contributing](contributing.html): valid Markdown, one article per file with the standard front matter, images in the `images/` folder, and relative links within the site.

## Additional help needed

If you find an error — a broken link, a transcription mistake, an unclear passage — please open an issue or submit a pull request. Reports that cite the section number (for example §3.5.1) are the easiest to act on.
""")

w("pages/site/contributing.md","""---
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
- **Wording fidelity.** This site is a checked derivative of the published Reference Edition. Corrections of transcription errors are welcome; changes to the substance of the text should be proposed as changes to the reference itself and will be considered for the next versioned edition.
- **Images.** Figures live in the `images/` folder in PNG format. New images must be licensed for free use or created by the contributor, with permission stated in the pull request. Every figure needs a caption in the article text.
- **Linking.** Link relatively within the site (for example `1-1-ontological-orientation.html`) so links keep working wherever the site is published.
- **Sidebar.** New articles must be added to `_data/sidebars/mydoc_sidebar.yml` in reading order, or they will not appear in the table of contents.
- **License.** By contributing, you agree that your contribution is licensed under CC BY 4.0, the same license as the CTPBOK content.

## What gets merged

Accuracy, consistency with the reference architecture, and clear writing. Proposals that would turn the CTPBOK into a mandatory sequence or a single prescribed method will not be merged: it is a standardized methodological reference system, not a universal methodology or an algorithm.
""")

w("README.md","""# CTPBOK v2.0 — documentation site

A documentation (Jekyll documentation-theme pattern) website presenting the
**Critical Technical Pluralism Body of Knowledge (CTPBOK), Reference Edition
Version 2.0** by Avery Rijos, complete and 1:1 with the published edition:
eight domains, 64 components, 143 operations, 175 tables, 67 figures.

- Authoritative edition: Word/PDF Reference Edition v2.0,
  [doi:10.5281/zenodo.25736733](https://doi.org/10.5281/zenodo.25736733)
  (all versions: doi:10.5281/zenodo.25640933), CC BY 4.0.
- This site is a checked derivative. See `BUILD-REPORT.md` for the
  completeness verification against the source DOCX.
- **Status: built locally, NOT yet published.** Publication requires Avery's
  approval (see BUILD-REPORT.md, "Next steps to publish").

## Structure

- `index.md` — homepage (what it is / who it's for / what's in this site /
  overview / roadmap / committers & editors / editing guidelines)
- `pages/` — one Markdown article per unit, with `title` / `sidebar` /
  `permalink` / `folder` front matter; concatenating the articles in sidebar
  order reproduces the full v2.0 text
- `_data/sidebars/mydoc_sidebar.yml` — left sidebar table of contents
- `_data/topnav.yml` — top navigation bar
- `_layouts/`, `_includes/`, `assets/` — original layouts/CSS/JS written for
  this build, replicating the documentation-theme layout pattern (no third-party
  code, content, or branding copied)
- `images/` — all 67 figures extracted from the source DOCX
- `search.json` + `pages/site/search.md` — client-side search
- `tools/` — converter, preview renderer, and verification scripts

## Build and publish (GitHub Pages)

```bash
bundle install
bundle exec jekyll serve   # local preview at http://127.0.0.1:4000
```

To publish: push this folder's contents to the target repository's `main`
branch, then in GitHub go to **Settings → Pages → Build and deployment →
Source: Deploy from a branch → `main` / (root)**. The site will appear at
`https://<owner>.github.io/<repo>/`. "Edit me" links point at
`github_editme_path` in `_config.yml` (currently
`averyarijos/ctpbok/blob/main/`); change it if the site is published from a
different repository.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: use the "Edit me" link on
any article, edit the Markdown, and open a pull request.

## License

CTPBOK content: CC BY 4.0 (see LICENSE). Site code (layouts, CSS, JS, build
scripts): MIT. The CTPBOK is a standardized methodological reference system,
not a universal methodology, mandatory sequence, or algorithm.
""")
w("CONTRIBUTING.md","""# Contributing to the CTPBOK

The CTPBOK is an open body of knowledge. Anyone can propose a correction,
clarification, or addition by pull request. The maintainer (Avery Rijos)
reviews every proposal before merging. Substantive changes to the reference
itself are versioned and deposited with a DOI rather than silently edited.

## Editing guidelines

- **Markdown articles.** One article per file under `pages/`, with front
  matter: `title`, `sidebar: mydoc_sidebar`, `permalink`, `folder`. Keep the
  front matter intact.
- **Wording fidelity.** This site is a checked derivative of the published
  Reference Edition v2.0 (doi:10.5281/zenodo.25736733). Transcription-error
  fixes are welcome; substantive text changes are proposals for the next
  versioned edition.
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
""")
w("LICENSE","""The Critical Technical Pluralism Body of Knowledge (CTPBOK),
Reference Edition Version 2.0
Copyright (c) 2026 Avery Rijos

Content license: Creative Commons Attribution 4.0 International (CC BY 4.0)

You are free to share and adapt this material for any purpose, even
commercially, provided you give appropriate credit, provide a link to the
license, and indicate if changes were made.

Full license text: https://creativecommons.org/licenses/by/4.0/legalcode
Published edition: https://doi.org/10.5281/zenodo.25736733

Site code (layouts in _layouts/ and _includes/, CSS/JS in assets/, and
scripts in tools/) is original to this build and licensed under the MIT
License:

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions: the above copyright
notice and this permission notice shall be included in all copies or
substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS",
WITHOUT WARRANTY OF ANY KIND.
""")
w("CITATION.cff","""cff-version: 1.2.0
message: "If you use the CTPBOK, please cite the published Reference Edition."
title: "The Critical Technical Pluralism Body of Knowledge (CTPBOK), Reference Edition Version 2.0"
authors:
  - family-names: Rijos
    given-names: Avery
version: "2.0"
date-released: 2026-12-29
license: CC-BY-4.0
doi: 10.5281/zenodo.25736733
url: "https://doi.org/10.5281/zenodo.25736733"
""")
print("shell written")
