#!/usr/bin/env python3
"""Convert CTPBOK v2.0 DOCX -> BTABoK-style Jekyll site, 1:1 content.
Original layouts/CSS written for this build; no BTABoK code or content copied.
"""
import re, shutil, zipfile, json, html
from pathlib import Path
from docx import Document
from docx.oxml.ns import qn

HOME = Path.home()
SRC = HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files/ctpbok-reference-edition-v2-0/CTPBOK-Reference-Edition-v2.0.docx"
OUT = HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files/ctpbok-btabok-style-v2-0"
PREVIEW = HOME/"workspace/goals/professionalizing-thinking-with-the-ctpbok/files/ctpbok-btabok-style-v2-0-preview"

def slugify(s, maxlen=80):
    s = s.lower().replace("’","").replace("'","")
    s = re.sub(r"[^a-z0-9]+","-",s).strip("-")
    return (s[:maxlen].strip("-") or "page")

def esc(t):
    return t.replace("\\","\\\\").replace("`","\\`").replace("*","\\*").replace("_","\\_").replace("[","\\[").replace("]","\\]")

def yamlq(s):
    return '"' + s.replace("\\","\\\\").replace('"','\\"') + '"'

doc = Document(str(SRC))
body = doc.element.body

# ---- collect blocks in document order ----
blocks = []  # dict kind para/table, obj
para_by_el = {p._p: p for p in doc.paragraphs}
table_by_el = {t._tbl: t for t in doc.tables}
for child in body.iterchildren():
    if child.tag == qn('w:p') and child in para_by_el:
        blocks.append({"kind":"para","para":para_by_el[child]})
    elif child.tag == qn('w:tbl') and child in table_by_el:
        blocks.append({"kind":"table","table":table_by_el[child]})

def heading_level(para):
    m = re.match(r"Heading (\d)", para.style.name)
    return int(m.group(1)) if m else None

def bookmarks_in(el):
    return [b.get(qn('w:name')) for b in el.iter(qn('w:bookmarkStart')) if b.get(qn('w:name')) and not b.get(qn('w:name')).startswith('_')]

# ---- assign articles: split at H1 (folder) and H2 (article) ----
articles = []   # title, folder, slug, blocks[], heading_slugs counter
folders = []    # (folder title, [articles])
used_slugs = set()
def new_article(title, folder):
    base = slugify(title)
    slug, n = base, 2
    while slug in used_slugs:
        slug = f"{base}-{n}"; n += 1
    used_slugs.add(slug)
    a = {"title":title,"folder":folder,"slug":slug,"blocks":[],"hslug_counts":{},"heading_ids":{}}
    articles.append(a)
    if not folders or folders[-1][0] != folder:
        folders.append((folder,[]))
    folders[-1][1].append(a)
    return a

current_folder = "Front matter"
current = new_article("Title page", current_folder)
for b in blocks:
    if b["kind"]=="para":
        lvl = heading_level(b["para"]); text = b["para"].text.strip()
        if lvl==1 and text:
            current_folder = text
            current = new_article(text, current_folder)
        elif lvl==2 and text:
            current = new_article(text, current_folder)
        b["heading_level"]=lvl
    b["article"]=current
    current["blocks"].append(b)

# heading ids per article (must match preview renderer dedupe)
for a in articles:
    counts={}
    for b in a["blocks"]:
        if b["kind"]=="para" and b.get("heading_level") and b["para"].text.strip():
            base=slugify(b["para"].text.strip(),120)
            counts[base]=counts.get(base,0)+1
            hid = base if counts[base]==1 else f"{base}-{counts[base]}"
            b["heading_id"]=hid

# bookmark -> url (article permalink + nearest heading at/before bookmark block)
bookmark_url={}
last_heading_id=None; last_article=None
for b in blocks:
    if b["article"] is not last_article:
        last_article=b["article"]; last_heading_id=None
    if b.get("heading_id"): last_heading_id=b["heading_id"]
    el = b["para"]._p if b["kind"]=="para" else b["table"]._tbl
    for name in bookmarks_in(el):
        url = b["article"]["slug"]+".html"
        if last_heading_id: url += "#"+last_heading_id
        bookmark_url.setdefault(name,url)

# ---- images: extract in document order, caption = following Figure para ----
for sub in ("pages","images"):
    if (OUT/sub).exists(): shutil.rmtree(OUT/sub)
(OUT/"images").mkdir(parents=True)
image_file={}   # embed rId -> filename
image_caption={}
fig_no=0
# caption lookup by block index
for idx,b in enumerate(blocks):
    if b["kind"]!="para": continue
    for blip in b["para"]._p.iter(qn('a:blip')):
        rid = blip.get(qn('r:embed'))
        if rid in image_file: continue
        part = doc.part.related_parts[rid]
        ext = Path(part.partname).suffix or ".png"
        fig_no+=1
        # caption from next non-empty para
        cap=""
        for nb in blocks[idx+1:idx+4]:
            if nb["kind"]=="para" and nb["para"].text.strip():
                cap=nb["para"].text.strip(); break
        m=re.match(r"(Figure\s+[\w.]+)",cap)
        label = slugify(m.group(1)) if m else f"figure-{fig_no}"
        fname=f"{label}{ext}"
        if fname in image_file.values(): fname=f"{label}-{fig_no}{ext}"
        (OUT/"images"/fname).write_bytes(part.blob)
        image_file[rid]=fname
        image_caption[rid]=cap
print("images extracted",fig_no)

# ---- paragraph -> markdown ----
def run_md(r_el, in_table=False):
    # images
    out=[]
    for blip in r_el.iter(qn('a:blip')):
        rid=blip.get(qn('r:embed'))
        if rid in image_file:
            alt=image_caption.get(rid,"Figure").replace("[","").replace("]","")
            out.append(f"![{alt}](images/{image_file[rid]})")
    texts=[]
    for node in r_el.iter():
        if node.tag==qn('w:t'): texts.append(node.text or "")
        elif node.tag==qn('w:tab'): texts.append("\t")
        elif node.tag==qn('w:br'): texts.append("\n")
    text="".join(texts)
    if not text:
        return "".join(out)
    rPr=r_el.find(qn('w:rPr'))
    bold = rPr is not None and rPr.find(qn('w:b')) is not None and rPr.find(qn('w:b')).get(qn('w:val')) not in ("0","false")
    ital = rPr is not None and rPr.find(qn('w:i')) is not None and rPr.find(qn('w:i')).get(qn('w:val')) not in ("0","false")
    t=esc(text)
    if in_table: t=t.replace("|","\\|").replace("\n","<br>").replace("\t"," ")
    else: t=t.replace("\n","  \n")
    if (bold or ital) and t.strip():
        lead=t[:len(t)-len(t.lstrip())]; trail=t[len(t.rstrip()):]; core=t.strip()
        if bold and ital: core=f"***{core}***"
        elif bold: core=f"**{core}**"
        else: core=f"*{core}*"
        t=lead+core+trail
    return "".join(out)+t

def para_md(para, in_table=False):
    parts=[]
    for child in para._p.iterchildren():
        if child.tag==qn('w:r'):
            parts.append(run_md(child,in_table))
        elif child.tag==qn('w:hyperlink'):
            inner="".join(run_md(r,in_table) for r in child.findall(qn('w:r')))
            anchor=child.get(qn('w:anchor')); rid=child.get(qn('r:id'))
            url=None
            if anchor and anchor in bookmark_url: url=bookmark_url[anchor]
            elif rid and rid in doc.part.rels: url=doc.part.rels[rid].target_ref
            if url and inner.strip():
                # avoid nested bold inside link text breaking; keep as is
                parts.append(f"[{inner}]({url})")
            else:
                parts.append(inner)
    return "".join(parts).strip()

def is_list(para):
    pPr=para._p.pPr
    return pPr is not None and pPr.find(qn('w:numPr')) is not None

def table_md(table):
    rows=[]
    for tr in table._tbl.findall(qn('w:tr')):
        cells=[]
        for tc in tr.findall(qn('w:tc')):
            tcPr=tc.find(qn('w:tcPr')); span=1
            if tcPr is not None:
                gs=tcPr.find(qn('w:gridSpan'))
                if gs is not None: span=int(gs.get(qn('w:val')) or 1)
            paras=[]
            for p_el in tc.findall(qn('w:p')):
                from docx.text.paragraph import Paragraph
                txt=para_md(Paragraph(p_el,doc),in_table=True)
                if txt: paras.append(txt)
            cells.append("<br>".join(paras))
            cells.extend([""]*(span-1))
        rows.append(cells)
    if not rows: return ""
    width=max(len(r) for r in rows)
    rows=[r+[""]*(width-len(r)) for r in rows]
    lines=["| "+" | ".join(rows[0])+" |","| "+" | ".join(["---"]*width)+" |"]
    for r in rows[1:]:
        lines.append("| "+" | ".join(r)+" |")
    return "\n".join(lines)

# ---- write article files ----
stats={"tables":0,"images_refs":0}
for a in articles:
    folder_slug=slugify(a["folder"])
    d=OUT/"pages"/folder_slug; d.mkdir(parents=True,exist_ok=True)
    lines=[]
    for b in a["blocks"]:
        if b["kind"]=="table":
            md=table_md(b["table"]); stats["tables"]+=1
            if md: lines.append(md)
        else:
            para=b["para"]; lvl=b.get("heading_level"); text=para.text.strip()
            if lvl and text:
                lines.append("#"*lvl+" "+esc(text))
            elif text or para._p.find('.//'+qn('a:blip')) is not None:
                md=para_md(para)
                if md:
                    stats["images_refs"]+=md.count("![")
                    if is_list(para) and not md.startswith("- "): md="- "+md
                    lines.append(md)
    fm=("---\n"
        f"title: {yamlq(a['title'])}\n"
        "keywords: CTPBOK\n"
        "sidebar: mydoc_sidebar\n"
        f"permalink: {a['slug']}.html\n"
        f"folder: {folder_slug}\n"
        "---\n\n")
    (d/f"{a['slug']}.md").write_text(fm+"\n\n".join(lines)+"\n",encoding="utf-8")
    a["path"]=f"pages/{folder_slug}/{a['slug']}.md"
print("articles",len(articles),"folders",len(folders),stats)

# save manifest for verify/preview
manifest={"articles":[{"title":a["title"],"folder":a["folder"],"slug":a["slug"],"path":a["path"]} for a in articles],
          "folders":[{"title":f,"articles":[a["slug"] for a in arts]} for f,arts in folders],
          "images":sorted(image_file.values()),"stats":stats}
(OUT/"tools").mkdir(exist_ok=True)
(OUT/"tools"/"manifest.json").write_text(json.dumps(manifest,indent=1),encoding="utf-8")
print("done stage1")
