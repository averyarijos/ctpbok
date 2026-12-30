#!/usr/bin/env python3
"""Render a static preview from the same Jekyll source files (no Ruby needed).
Generates preview HTML with the same topnav/sidebar/article layout so the
site can be opened from disk. The Jekyll source remains the deliverable."""
import json, re, shutil, html
from pathlib import Path

HOME=Path.home()
SITE=HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files/ctpbok-btabok-style-v2-0"
PREVIEW=HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files/ctpbok-btabok-style-v2-0-preview"
man=json.loads((SITE/"tools"/"manifest.json").read_text())

def slugify(s):
    s=s.lower().replace("’","").replace("'","")
    return re.sub(r"[^a-z0-9]+","-",s).strip("-")[:120] or "page"

def inline(t):
    t=html.escape(t)
    t=t.replace("&lt;br&gt;","<br>")
    t=re.sub(r"!\[([^\]]*)\]\(([^)]+)\)",r'<img src="\2" alt="\1">',t)
    t=re.sub(r"\[([^\]]+)\]\(([^)]+)\)",r'<a href="\2">\1</a>',t)
    t=re.sub(r"\*\*\*(.+?)\*\*\*",r"<strong><em>\1</em></strong>",t)
    t=re.sub(r"\*\*(.+?)\*\*",r"<strong>\1</strong>",t)
    t=re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)",r"<em>\1</em>",t)
    t=re.sub(r"\\([\\`*_\[\]|])",r"\1",t)
    return t

def md_to_html(md):
    lines=md.split("\n"); out=[]; i=0; hcounts={}
    while i<len(lines):
        line=lines[i]
        if not line.strip(): i+=1; continue
        m=re.match(r"(#{1,6})\s+(.*)",line)
        if m:
            lvl=len(m.group(1)); text=m.group(2).strip()
            base=slugify(re.sub(r"\\(.)",r"\1",text))
            hcounts[base]=hcounts.get(base,0)+1
            hid=base if hcounts[base]==1 else f"{base}-{hcounts[base]}"
            out.append(f'<h{lvl} id="{hid}">{inline(text)}</h{lvl}>'); i+=1; continue
        if line.strip().startswith("|") and i+1<len(lines) and re.match(r"\|[\s:|-]+\|",lines[i+1].strip()):
            def cells(r):
                r=r.strip().strip("|")
                return [c.strip() for c in re.split(r"(?<!\\)\|",r)]
            head=cells(line); i+=2; rows=[]
            while i<len(lines) and lines[i].strip().startswith("|"):
                rows.append(cells(lines[i])); i+=1
            t=["<table><thead><tr>"]+[f"<th>{inline(c)}</th>" for c in head]+["</tr></thead><tbody>"]
            for r in rows:
                t.append("<tr>"+"".join(f"<td>{inline(c)}</td>" for c in r)+"</tr>")
            t.append("</tbody></table>"); out.append("".join(t)); continue
        if line.strip().startswith("- "):
            items=[]
            while i<len(lines) and lines[i].strip().startswith("- "):
                items.append(f"<li>{inline(lines[i].strip()[2:])}</li>"); i+=1
            out.append("<ul>"+"".join(items)+"</ul>"); continue
        if re.match(r"\d+\.\s",line.strip()):
            items=[]
            while i<len(lines) and re.match(r"\d+\.\s",lines[i].strip()):
                items.append(f"<li>{inline(re.sub(r'^\\d+\\.\\s','',lines[i].strip()))}</li>"); i+=1
            out.append("<ol>"+"".join(items)+"</ol>"); continue
        if line.strip().startswith("<"):
            raw=[]
            while i<len(lines) and lines[i].strip():
                raw.append(lines[i]); i+=1
            out.append("\n".join(raw)); continue
        # paragraph (join wrapped lines)
        para=[line.strip()]; i+=1
        while i<len(lines) and lines[i].strip() and not re.match(r"#{1,6}\s",lines[i]) \
              and not lines[i].strip().startswith(("|","- ","<")) and not re.match(r"\d+\.\s",lines[i].strip()):
            para.append(lines[i].strip()); i+=1
        out.append("<p>"+inline(" ".join(para))+"</p>")
    return "\n".join(out)

def parse_md(path):
    text=path.read_text(encoding="utf-8")
    fm={}
    if text.startswith("---\n"):
        end=text.index("\n---\n",4)
        for ln in text[4:end].split("\n"):
            if ":" in ln:
                k,v=ln.split(":",1); fm[k.strip()]=v.strip().strip('"')
        text=text[end+5:]
    return fm,text

TOPNAV=[("Home","index.html"),
 ("Introduction","introduction-to-the-critical-technical-pluralism-body-of-knowledge-ctpbok.html"),
 ("Domains","1-0-foundations.html"),
 ("Tools and techniques","10-0-tools-and-techniques-for-thinking-and-analysis.html"),
 ("Glossary","appendix-d-cross-referenced-glossary.html"),
 ("Contribute","contributing.html")]

def sidebar_html(active):
    by={a["slug"]:a for a in man["articles"]}
    out=['<ul class="sidebar-nav"><li class="sidebar-product">CTPBOK <span class="version">v2.0</span></li>']
    out.append('<li class="sidebar-folder"><span class="folder-title">Home</span><ul>')
    cls=' class="active"' if active=="index.html" else ""
    out.append(f'<li><a href="index.html"{cls}>CTPBOK home</a></li></ul></li>')
    for f in man["folders"]:
        out.append(f'<li class="sidebar-folder"><span class="folder-title">{html.escape(f["title"])}</span><ul>')
        for slug in f["articles"]:
            a=by[slug]; url=slug+".html"
            cls=' class="active"' if active==url else ""
            out.append(f'<li><a href="{url}"{cls}>{html.escape(a["title"])}</a></li>')
        out.append("</ul></li>")
    out.append("</ul>")
    return "".join(out)

def page_html(title, body_html, active, edit_path=None, extra_head=""):
    top="".join(f'<a href="{u}">{t}</a>' for t,u in TOPNAV)
    edit=f'<a class="editme" href="https://github.com/averyarijos/ctpbok/blob/main/{edit_path}">Edit me</a>' if edit_path else ""
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)} | CTPBOK</title>
<link rel="stylesheet" href="assets/css/style.css">{extra_head}</head>
<body>
<header class="topnav">
<button id="sidebar-toggle" aria-label="Toggle navigation">&#9776;</button>
<a class="brand" href="index.html">CTPBOK <span>Reference Edition v2.0</span></a>
<nav class="topnav-links">{top}</nav>
<form class="search-form" action="search.html" method="get" role="search">
<input type="search" name="q" id="search-input" placeholder="Search the CTPBOK" aria-label="Search the CTPBOK">
</form></header>
<div class="container">
<nav id="sidebar" aria-label="Table of contents">{sidebar_html(active)}</nav>
<main id="content"><article class="post">
<header class="post-header"><h1 class="post-title">{html.escape(title)}</h1>{edit}</header>
<div class="post-content">
{body_html}
</div></article></main></div>
<footer class="site-footer"><p>The Critical Technical Pluralism Body of Knowledge (CTPBOK), Reference Edition Version 2.0, by Avery Rijos. Content licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Published edition: <a href="https://doi.org/10.5281/zenodo.25736733">doi:10.5281/zenodo.25736733</a>. The Word/PDF Reference Edition is authoritative; this site is a checked derivative.</p></footer>
<script src="assets/js/site.js"></script>
</body></html>
"""

if PREVIEW.exists(): shutil.rmtree(PREVIEW)
PREVIEW.mkdir(parents=True)
shutil.copytree(SITE/"assets",PREVIEW/"assets")
shutil.copytree(SITE/"images",PREVIEW/"images")

search_index=[]
def render(src_rel, out_name):
    fm,md=parse_md(SITE/src_rel)
    title=fm.get("title","CTPBOK")
    extra='<script src="search-index.js"></script>' if out_name=="search.html" else ""
    (PREVIEW/out_name).write_text(page_html(title,md_to_html(md),out_name,src_rel,extra),encoding="utf-8")
    plain=re.sub(r"!\[[^\]]*\]\([^)]+\)","",md)
    plain=re.sub(r"\[([^\]]+)\]\([^)]+\)",r"\1",plain)
    plain=re.sub(r"[#*|>`\\]"," ",plain)
    search_index.append({"title":title,"url":out_name,"content":re.sub(r"\s+"," ",plain).strip()})

render("index.md","index.html")
for a in man["articles"]:
    render(a["path"],a["slug"]+".html")
render("pages/site/contributing.md","contributing.html")
render("pages/site/search.md","search.html")

(PREVIEW/"search.json").write_text(json.dumps(search_index),encoding="utf-8")
(PREVIEW/"search-index.js").write_text("window.CTPBOK_SEARCH_INDEX="+json.dumps(search_index)+";",encoding="utf-8")
print("preview pages",len(search_index),"->",PREVIEW)
