#!/usr/bin/env python3
"""Verify 1:1 fidelity: CTPBOK v2.0 DOCX vs BTABoK-style site articles."""
import json, re
from pathlib import Path
from docx import Document

HOME=Path.home()
BASE=HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files"
SRC=BASE/"ctpbok-reference-edition-v2-0/CTPBOK-Reference-Edition-v2.0.docx"
SITE=BASE/"ctpbok-btabok-style-v2-0"
PREVIEW=BASE/"ctpbok-btabok-style-v2-0-preview"
man=json.loads((SITE/"tools"/"manifest.json").read_text())
doc=Document(str(SRC))

def norm(t):
    t=t.replace("\t"," ").replace(" "," ")
    return re.sub(r"\s+"," ",t).strip()

# site article text (content articles only, sidebar order)
site_md=[]
for a in man["articles"]:
    txt=(SITE/a["path"]).read_text(encoding="utf-8")
    txt=txt.split("\n---\n",1)[1] if "\n---\n" in txt else txt
    site_md.append(txt)
raw="\n".join(site_md)
# strip markdown to plain text
plain=re.sub(r"!\[[^\]]*\]\([^)]+\)"," ",raw)              # images (alt duplicates caption)
plain=re.sub(r"\[([^\]]+)\]\([^)]+\)",r"\1",plain)          # links keep text
plain=plain.replace("<br>"," ")
plain=re.sub(r"\\([\\`*_\[\]|])",r"\1",plain)               # unescape
plain=re.sub(r"(?m)^\|( --- \|)+$"," ",plain)
plain=re.sub(r"[*#>|`]","",plain)
plain=re.sub(r"(?m)^- ","",plain)
plain=norm(plain)

# headings
docx_headings=[p.text.strip() for p in doc.paragraphs if p.style.name.startswith("Heading") and p.text.strip()]
site_headings=[]
for txt in site_md:
    for ln in txt.split("\n"):
        m=re.match(r"#{1,3}\s+(.*)",ln)
        if m: site_headings.append(norm(re.sub(r"\\(.)",r"\1",m.group(1))))
unmatched_headings=[h for h in docx_headings if norm(h) not in site_headings]

# paragraph coverage (body paras + table cell paras)
paras=[p.text for p in doc.paragraphs if p.text.strip()]
cell_paras=[]
for t in doc.tables:
    for row in t.rows:
        for c in row.cells:
            for p in c.paragraphs:
                if p.text.strip(): cell_paras.append(p.text)
# dedupe merged-cell repeats for coverage denominator? keep raw count too
missing=[]; missing_cells=[]
for p in paras:
    if norm(p) not in plain: missing.append(p)
for p in set(cell_paras):
    if norm(p) not in plain: missing_cells.append(p)

words_docx=sum(len(p.split()) for p in paras)+sum(len(p.split()) for p in cell_paras)
words_site=len(plain.split())

domains=[h for h in docx_headings if re.match(r"^[1-8]\.0\s",h)]
components=[]; in_domain=False
for p in doc.paragraphs:
    if p.style.name=="Heading 1": in_domain=bool(re.match(r"^[1-8]\.0\s",p.text.strip()))
    elif in_domain and p.style.name=="Heading 2" and re.match(r"^[1-8]\.\d+\s",p.text.strip()) and not re.match(r"^[1-8]\.0\s",p.text.strip()):
        components.append(p.text.strip())
operations=[h for h in docx_headings if re.match(r"^[1-8]\.\d+\.\d+\s",h)]

site_tables=sum(1 for ln in raw.split("\n") if re.fullmatch(r"\|( --- \|)+",ln.strip()))
site_images=len(re.findall(r"!\[",raw))
image_files=list((SITE/"images").glob("*"))

# sidebar reachability
sidebar=(SITE/"_data/sidebars/mydoc_sidebar.yml").read_text()
sidebar_urls=re.findall(r"url: /([^\s]+)\.html",sidebar)
article_slugs=[a["slug"] for a in man["articles"]]
not_in_sidebar=[s for s in article_slugs if s not in sidebar_urls]

# preview link + anchor check
html_files={p.name:p.read_text(encoding="utf-8",errors="ignore") for p in PREVIEW.glob("*.html")}
ids={name:set(re.findall(r'id="([^"]+)"',txt)) for name,txt in html_files.items()}
broken=[]
for name,txt in html_files.items():
    for href in re.findall(r'(?:href|src)="([^"]+)"',txt):
        if href.startswith(("http://","https://","mailto:","#")):
            if href.startswith("#") and href[1:] and href[1:] not in ids[name]:
                broken.append((name,href))
            continue
        target,_,anchor=href.partition("#")
        if not (PREVIEW/target).exists():
            broken.append((name,href))
        elif anchor and target in ids and anchor not in ids[target]:
            broken.append((name,href))

result={
 "docx_headings":len(docx_headings),"site_headings":len(site_headings),
 "unmatched_headings":unmatched_headings,
 "body_paragraphs_nonempty":len(paras),"missing_paragraphs":missing,
 "table_cell_paragraphs_unique":len(set(cell_paras)),"missing_cell_paragraphs":missing_cells,
 "coverage_pct":round(100*(len(paras)-len(missing))/len(paras),3),
 "words_docx":words_docx,"words_site_articles":words_site,
 "domains":len(domains),"components":len(components),"operations":len(operations),
 "docx_tables":len(doc.tables),"site_tables":site_tables,
 "site_image_refs":site_images,"image_files":len(image_files),
 "articles":len(article_slugs),"not_in_sidebar":not_in_sidebar,
 "preview_pages":len(html_files),"broken_links":broken[:50],"broken_count":len(broken),
}
print(json.dumps(result,indent=1)[:6000])
(SITE/"tools"/"verification.json").write_text(json.dumps(result,indent=1),encoding="utf-8")
