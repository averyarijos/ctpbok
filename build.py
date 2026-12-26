#!/usr/bin/env python3
"""Build the standalone CTPBOK static reference platform.

Input:  data/v1.4.1/ (frozen machine-readable companion) + v1.4 DOCX for
        glossary and figures.
Output: dist/ — plain HTML/CSS/JS/JSON deployable to any static host.
The Word/PDF v1.4 publication remains authoritative; this site is a
checked derivative with source-page provenance on every entry.
"""
import base64, gzip, hashlib, html, json, re, shutil, sys, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data" / "v1.4.1"
DIST = ROOT / "dist"
DOCX = ROOT.parent / "ctpbok-reference-edition-v1-4" / "CTPBOK-Reference-Edition-v1.4.docx"
EDITION = "v1.4"
COMPANION = "v1.4.1"

_corpus_gz = DATA / "CTPBOK-Reference-Edition-v1.4.1.json.gz.b64"
corpus = json.loads(gzip.decompress(base64.b64decode(_corpus_gz.read_bytes()))
                    if _corpus_gz.exists() else
                    (DATA / "CTPBOK-Reference-Edition-v1.4.1.json").read_bytes())
domains = {d["id"]: d for d in corpus["domains"]}
components = {c["id"]: c for c in corpus["components"]}
operations = {o["id"]: o for o in corpus["operations"]}
edges = corpus["dependency_graph"]["edges"]
edge_by_id = {e["id"]: e for e in edges}
nodes = {n["id"]: n for n in corpus["dependency_graph"]["nodes"]}

def esc(s): return html.escape(str(s or ""), quote=True)
def slug(s): return re.sub(r"[^a-z0-9]+", "-", str(s).lower()).strip("-")

def paras(text):
    text = (text or "").strip()
    if not text: return ""
    parts = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
    return "\n".join(f"<p>{esc(p)}</p>" for p in parts)

def clean_domain_overview(text):
    # Extraction prepends the domain table of contents (leader dots).
    if "Domain overview" in text:
        text = text.split("Domain overview", 1)[1]
    return text.strip(" \n")

def node_url(nid, depth):
    kind = nodes.get(nid, {}).get("kind", "")
    folder = {"domain": "domains", "component": "components", "operation": "operations"}.get(kind, "operations")
    return "../" * depth + f"{EDITION}/{folder}/{nid}/"

def node_label(nid):
    n = nodes.get(nid, {})
    return f"{nid} {n.get('name','')}".strip()

def source_line(src):
    if not src: return ""
    return f"CTPBOK Reference Edition {EDITION}, pp. {src.get('page_start')}–{src.get('page_end')}"

def page(title, body, depth=0, description=""):
    up = "../" * depth
    nav = "".join(
        f'<a href="{up}{href}">{label}</a>' for href, label in [
            ("", "Home"), (f"{EDITION}/domains/", "Domains"),
            (f"{EDITION}/operations/", "Operations"), (f"{EDITION}/glossary/", "Glossary"),
            (f"{EDITION}/figures/", "Figures"), (f"{EDITION}/route/", "Diagnostic router"),
            (f"{EDITION}/graph/", "Graph"), (f"{EDITION}/search/", "Search"),
            ("data/", "Data"), ("about/", "About"),
        ])
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} · CTPBOK Digital Reference</title>
<meta name="description" content="{esc(description or title)}">
<link rel="stylesheet" href="{up}assets/style.css">
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="wrap mast">
<div class="brand">Critical Technical Pluralism<strong>CTPBOK Digital Reference</strong></div>
<nav class="main" aria-label="Main">{nav}</nav>
</div></header>
<main id="main" class="wrap">{body}</main>
<footer><div class="wrap">
<p>The CTP Body of Knowledge (CTPBOK), Reference Edition {EDITION}, by Avery Rijos.
Licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
Published editions: <a href="https://doi.org/10.5281/zenodo.25640933">Zenodo, all versions (DOI 10.5281/zenodo.25640933)</a>.
The Word/PDF publication is authoritative; this platform is a derivative
generated from the {COMPANION} machine-readable companion. Candidate
relations are editorial proposals, not prerequisites. Numbering is
location, not sequence.</p>
</div></footer>
<script src="{up}assets/app.js" defer></script>
</body></html>"""

def write(rel, content):
    p = DIST / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    if isinstance(content, bytes): p.write_bytes(content)
    else: p.write_text(content, encoding="utf-8")

def related_html(entry, depth):
    """Outgoing + incoming relations grouped, with evidence and status."""
    out_ids, in_ids = entry.get("outgoing_edge_ids", []), entry.get("incoming_edge_ids", [])
    def block(ids, direction):
        groups = {}
        for eid in ids:
            e = edge_by_id.get(eid)
            if not e or e["type"] == "contains": continue
            groups.setdefault((e["type"], e["status"]), []).append(e)
        if not groups: return "<p>None recorded.</p>"
        html_parts = []
        for (etype, status), es in sorted(groups.items()):
            items = []
            for e in es:
                other = e["to"] if direction == "out" else e["from"]
                ev = "".join(
                    f'<p class="evidence">{esc(x.get("field",""))} · pp. {esc(x.get("page_start"))}–{esc(x.get("page_end"))}<br>{esc(x.get("excerpt",""))}</p>'
                    for x in e.get("evidence", []))
                items.append(
                    f'<details><summary><a href="{node_url(other, depth)}">{esc(node_label(other))}</a> '
                    f'<span class="chip {esc(status.split()[0])}">{esc(status)}</span></summary>'
                    f'{ev or "<p class=evidence>Derived or structural relation; see source entry.</p>"}</details>')
            html_parts.append(f"<h3>{esc(etype.replace('_',' '))} ({len(es)})</h3>" + "".join(items))
        return "".join(html_parts)
    return (f"<h2>Relations from this entry</h2>{block(out_ids,'out')}"
            f"<h2>Relations to this entry</h2>{block(in_ids,'in')}"
            f'<p class="notice">Candidate relations are generated from cross-reference '
            f'wording and await author adjudication. They do not establish prerequisites, '
            f'causal dependence, or a required sequence. '
            f'<a href="{"../"*depth}{EDITION}/graph/?node={entry["id"]}">Open in graph explorer</a>.</p>')

def citation_html(entry, kind_folder, depth):
    return (f"<h2>Cite this entry</h2><p>Rijos, Avery. “{esc(entry['id'])} {esc(entry['name'])}.” "
            f"<em>The CTP Body of Knowledge (CTPBOK), Reference Edition {EDITION}</em>, "
            f"{esc(source_line(entry.get('source')))}. Digital reference platform, "
            f"companion {COMPANION}, path <code>/{EDITION}/{kind_folder}/{entry['id']}/</code>. CC BY 4.0.</p>"
            f'<p><a href="{"../"*depth}data/{COMPANION}/{kind_folder}/{entry["id"]}.json">Download JSON</a> · '
            f'<a href="{"../"*depth}data/{COMPANION}/{kind_folder}/{entry["id"]}.md">Download Markdown</a></p>')

# ---------- Glossary + figures from the authoritative DOCX ----------
def extract_glossary():
    cache = ROOT / "data" / "derived" / "glossary.json"
    if not DOCX.exists() and cache.exists():
        return json.loads(cache.read_text(encoding="utf-8"))
    import docx
    d = docx.Document(str(DOCX))
    start = next(i for i, p in enumerate(d.paragraphs)
                 if p.style.name == "Heading 1" and "Appendix D" in p.text)
    entries, letter = [], None
    paras_list = [p for p in d.paragraphs[start + 1:] if p.text.strip()]
    i = 0
    while i < len(paras_list):
        p = paras_list[i]
        if p.style.name == "Heading 2":
            letter = p.text.strip().split()[0]; i += 1; continue
        if i + 2 < len(paras_list) + 1 and i + 2 <= len(paras_list) - 1:
            term, definition, refs = p.text.strip(), paras_list[i+1].text.strip(), paras_list[i+2].text.strip()
            m = re.search(r"§\s*([0-9]+(?:\.[0-9]+){0,2})\s+(.*?)(?:\s*/\s*See also\s+(.*))?$", refs)
            entries.append({
                "term": term, "slug": slug(term), "letter": letter or term[0].upper(),
                "definition": definition,
                "section_id": m.group(1) if m else None,
                "section_name": m.group(2).strip() if m else None,
                "see_also": [s.strip() for s in re.split(r"[·,]", m.group(3))] if m and m.group(3) else [],
            })
            i += 3
        else:
            i += 1
    # Skip the two intro paragraphs accidentally captured as a triple.
    entries = [e for e in entries if e["section_id"]]
    cache.parent.mkdir(parents=True, exist_ok=True)
    cache.write_text(json.dumps(entries, ensure_ascii=False, indent=1), encoding="utf-8")
    return entries

def extract_figures():
    """66 inline images in document order + second-occurrence captions + alt text."""
    cache = ROOT / "data" / "derived" / "figures.json"
    figdir = ROOT / "data" / "derived" / "figures"
    if not DOCX.exists() and cache.exists():
        figs = json.loads(cache.read_text(encoding="utf-8"))
        encoded = json.loads("".join(p.read_text(encoding="utf-8") for p in
                        sorted((ROOT / "data" / "derived").glob("figures.b64.part*"))))
        for f in figs: f["blob"] = base64.b64decode(encoded[f["file"]])
        return figs
    import docx
    d = docx.Document(str(DOCX))
    caps = []
    seen = set()
    for p in d.paragraphs:
        m = re.match(r"Figure\s+([A-Z0-9]+(?:\.[0-9]+)?)\s+(.+?)\t?$", p.text.strip())
        if m:
            if m.group(1) in seen:  # caption occurrence, not List of Figures
                caps.append((m.group(1), m.group(2).strip()))
            seen.add(m.group(1))
    ns = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main",
          "pic": "http://schemas.openxmlformats.org/drawingml/2006/picture",
          "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships"}
    figures = []
    with zipfile.ZipFile(DOCX) as z:
        for idx, shape in enumerate(d.inline_shapes):
            blip = shape._inline.find(".//a:blip", ns)
            rid = blip.get(f"{{{ns['r']}}}embed")
            part = d.part.related_parts[rid]
            docpr = shape._inline.find(".//{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}docPr")
            alt = docpr.get("descr") if docpr is not None else ""
            fid, title = caps[idx] if idx < len(caps) else (str(idx + 1), f"Figure {idx+1}")
            ext = Path(part.partname).suffix or ".png"
            figures.append({"id": fid, "title": title, "alt": alt or title,
                            "file": f"figure-{slug(fid)}{ext}", "blob": part.blob})
    _fig_text = json.dumps({f["file"]: base64.b64encode(f["blob"]).decode() for f in figures})
    for _i in range(0, len(_fig_text), 950000):
        (ROOT / "data" / "derived" / f"figures.b64.part{_i//950000+1:02d}").write_text(
            _fig_text[_i:_i+950000], encoding="utf-8")
    cache.write_text(json.dumps([{k: f[k] for k in ("id","title","alt","file")} for f in figures],
                                 ensure_ascii=False, indent=1), encoding="utf-8")
    return figures

# ---------- Page builders ----------
FIELD_LABELS = [
    ("in_practice", "In practice"), ("purpose", "Purpose"),
    ("key_distinctions", "Key distinctions"), ("when_to_use", "When to use"),
    ("inputs", "Inputs"), ("tools_and_techniques", "Tools and techniques"),
    ("outputs_and_quality_criteria", "Outputs and quality criteria"),
    ("worked_example", "Worked example"),
    ("failure_modes_and_corrections", "Failure modes and corrections"),
    ("limits_and_handoffs", "Limits and handoffs"),
    ("review_and_closure", "Review and closure"),
    ("completion_check", "Completion check"),
]

def operation_page(o):
    depth = 3
    comp, dom = components[o["component_id"]], domains[o["domain_id"]]
    m = o["metadata"]
    body = [f'<p class="breadcrumb"><a href="../../../{EDITION}/domains/{dom["id"]}/">{esc(dom["id"])} {esc(dom["name"])}</a> → '
            f'<a href="../../../{EDITION}/components/{comp["id"]}/">{esc(comp["id"])} {esc(comp["name"])}</a></p>',
            f'<p class="kicker">Operation · {esc(source_line(o["source"]))}</p>',
            f'<h1 class="entry">{esc(o["id"])} {esc(o["name"])}</h1>',
            f'<div class="definition"><span class="label">Analytical definition</span>{paras(m["analytical_definition"])}</div>']
    for key, label in FIELD_LABELS[:5]:
        if m.get(key): body.append(f"<h2>{label}</h2>{paras(m[key])}")
    if o.get("procedure_steps"):
        steps = "".join(f"<li>{esc(s['text'])}</li>" for s in o["procedure_steps"])
        body.append(f"<h2>Procedure</h2><ol>{steps}</ol>")
    elif m.get("procedure"):
        body.append(f"<h2>Procedure</h2>{paras(m['procedure'])}")
    for key, label in FIELD_LABELS[5:]:
        if m.get(key): body.append(f"<h2>{label}</h2>{paras(m[key])}")
    qr = o["quick_reference"]
    body.append("<h2>Quick reference (§10)</h2><table>"
                + "".join(f"<tr><th>{label}</th><td>{esc(qr[key])}</td></tr>"
                          for key, label in [("input","Input"),("tool_or_technique","Tool or technique"),
                                             ("process","Process"),("output","Output")])
                + "</table>")
    body.append(related_html(o, depth))
    body.append(citation_html(o, "operations", depth))
    aside = (f"<h2>Entry</h2><ul><li>Domain: {esc(dom['id'])} {esc(dom['name'])}</li>"
             f"<li>Component: {esc(comp['id'])} {esc(comp['name'])}</li>"
             f"<li>Source: {esc(source_line(o['source']))}</li>"
             f"<li>Quick-reference table: {esc(o.get('quick_reference_table',''))}</li></ul>"
             f"<h2>Sibling operations</h2><ul>"
             + "".join(f'<li><a href="../{sid}/">{esc(node_label(sid))}</a></li>' for sid in comp["operation_ids"])
             + "</ul>")
    return page(f"{o['id']} {o['name']}",
                f'<div class="layout"><article>{"".join(body)}</article><aside>{aside}</aside></div>',
                depth, m["analytical_definition"][:200])

def component_page(c):
    depth = 3
    dom = domains[c["domain_id"]]
    ops = "".join(f'<div class="card"><h3><a href="../../operations/{oid}/">{esc(node_label(oid))}</a></h3>'
                  f'<p>{esc(operations[oid]["metadata"]["analytical_definition"][:260])}…</p></div>'
                  for oid in c["operation_ids"])
    body = (f'<p class="breadcrumb"><a href="../../../{EDITION}/domains/{dom["id"]}/">{esc(dom["id"])} {esc(dom["name"])}</a></p>'
            f'<p class="kicker">Component · {esc(source_line(c["source"]))}</p>'
            f'<h1 class="entry">{esc(c["id"])} {esc(c["name"])}</h1>'
            f'<div class="definition"><span class="label">Analytical definition</span>{paras(c["analytical_definition"])}</div>'
            f"<h2>In practice</h2>{paras(c['in_practice'])}"
            f"<h2>Overview</h2>{paras(c['overview_text'])}"
            f"<h2>Operations</h2><div class='grid'>{ops}</div>"
            f"<h2>Synthesis</h2>{paras(c['synthesis_text'])}"
            + related_html(c, depth) + citation_html(c, "components", depth))
    return page(f"{c['id']} {c['name']}", body, depth, c["analytical_definition"][:200])

def domain_page(d):
    depth = 3
    comps = "".join(f'<div class="card"><h3><a href="../../components/{cid}/">{esc(node_label(cid))}</a></h3>'
                    f'<p>{esc(components[cid]["analytical_definition"][:240])}…</p>'
                    f'<p>{len(components[cid]["operation_ids"])} operations</p></div>'
                    for cid in d["component_ids"])
    body = (f'<p class="kicker">Domain · {esc(source_line(d["source"]))}</p>'
            f'<h1 class="entry">{esc(d["id"])} {esc(d["name"])}</h1>'
            f"{paras(clean_domain_overview(d['overview_text']))}"
            f"<h2>Components</h2><div class='grid'>{comps}</div>"
            f"<h2>Integrative exposition</h2>{paras(d['integrative_exposition'])}"
            + related_html(d, depth) + citation_html(d, "domains", depth))
    return page(f"{d['id']} {d['name']}", body, depth)

ROUTES = {
 "descriptive": [("1.1.1","Sort what persists if the category stops being recognised."),
                 ("2.2.1","Fix what the key concepts mean before measuring them."),
                 ("2.3.1","State who and what the description includes.")],
 "causal": [("3.6.1","Separate the claimed cause from rival explanations."),
            ("5.2.1","Build the credible comparison: what would otherwise have happened."),
            ("6.1.1","Weigh whether the evidence can carry the causal claim.")],
 "interpretive": [("2.5.1","Reconstruct how the situation looks from inside it."),
                  ("3.9.1","Read agents and institutions in their own terms first."),
                  ("3.10.1","Describe lived experience before explaining it away.")],
 "normative": [("1.5.1","Make the value premises explicit."),
               ("6.3.1","Ground what ought to be done, and for whom."),
               ("6.7.1","Trace who gains, who loses, and who bears the cost of error.")],
 "possibility": [("5.1.1","Open the space of alternatives beyond the presented options."),
                 ("5.4.1","Separate the function from its present form."),
                 ("5.6.1","Distinguish coherent, realizable, feasible and viable.")],
 "practical": [("7.1.1","Match the intervention to the evidence and reversibility."),
               ("7.2.1","Check the capabilities and enabling conditions actually present."),
               ("7.5.1","Design the test so its result can teach you something.")],
 "disagreement": [("6.8.1","Align the rival claims before weighing them."),
                  ("1.8.1","Reconstruct what each observer could actually perceive."),
                  ("8.3.1","Diagnose whether the conflict is factual, conceptual or normative.")],
 "uncertainty": [("6.9.1","Diagnose the kind of uncertainty before responding to it."),
                 ("8.1.1","Select operations by the uncertainty that blocks judgment."),
                 ("8.8.1","Stop when further inquiry would not change the decision.")],
 "high-stakes": [("4.4.1","Check power and dependency asymmetries before committing."),
                 ("6.7.1","Distributional consequences deserve explicit analysis."),
                 ("8.4.1","Close provisionally, with reopening conditions recorded.")],
 "reversible": [("7.4.1","Prefer a probe whose failure is cheap and informative."),
                ("8.8.1","Economy of inquiry is a virtue when error is recoverable.")],
}

def entry_markdown(entry, kind):
    lines = [f"# {entry['id']} {entry['name']}", "",
             f"CTPBOK Reference Edition {EDITION} · {source_line(entry.get('source'))} · CC BY 4.0", ""]
    m = entry.get("metadata", entry)
    if m.get("analytical_definition"):
        lines += ["## Analytical definition", "", m["analytical_definition"], ""]
    for key, label in FIELD_LABELS:
        if m.get(key): lines += [f"## {label}", "", str(m[key]), ""]
    if entry.get("procedure_steps"):
        lines += ["## Procedure", ""] + [f"{s['number']}. {s['text']}" for s in entry["procedure_steps"]] + [""]
    return "\n".join(lines)

def main():
    if DIST.exists(): shutil.rmtree(DIST)
    DIST.mkdir(parents=True)
    shutil.copytree(ROOT / "assets", DIST / "assets")
    glossary = extract_glossary()
    figures = extract_figures()
    print(f"glossary={len(glossary)} figures={len(figures)} domains={len(domains)} "
          f"components={len(components)} operations={len(operations)} edges={len(edges)}")

    # Home
    dom_cards = "".join(
        f'<div class="card"><h3><a href="{EDITION}/domains/{d["id"]}/">{esc(d["id"])} {esc(d["name"])}</a></h3>'
        f'<p>{len(d["component_ids"])} components · {sum(len(components[c]["operation_ids"]) for c in d["component_ids"])} operations</p></div>'
        for d in corpus["domains"])
    home = f"""<section class="hero"><p class="kicker">A standardized methodological reference system</p>
<h1>Professionalize thinking.</h1>
<p class="lede">The CTPBOK organizes 143 intellectual operations for choosing, combining,
evaluating and revising methods according to the question, the uncertainty that matters,
and the consequences of error. It standardizes the body of methodological knowledge —
not your purposes, conclusions, or sequence of work.</p>
<div class="stats"><span>8 domains</span><span>64 components</span><span>143 operations</span>
<span>{len(glossary)} glossary terms</span><span>{len(figures)} figures</span><span>2,523 typed relations</span></div>
<p><a class="button" href="{EDITION}/route/">Start from your question</a>
<a class="button" href="{EDITION}/search/">Search the reference</a></p></section>
<h2>Domains of inquiry</h2><div class="grid">{dom_cards}</div>
<h2>How to use this platform</h2>
<p>Enter by architecture, by question, by term, or by relation. Every entry carries its
source pages in the authoritative {EDITION} publication, a citation block, and
machine-readable JSON and Markdown. Relations marked <em>candidate</em> are editorial
proposals generated from cross-references and await author adjudication; they are not
prerequisites, and numbering is location, not sequence.</p>"""
    write("index.html", page("Home", home, 0,
          "CTPBOK digital reference: 8 domains, 64 components, 143 operations, searchable and machine-readable."))

    # Indexes
    write(f"{EDITION}/domains/index.html", page("Domains",
        "<h1 class='entry'>Domains</h1><div class='grid'>" +
        "".join(f'<div class="card"><h3><a href="{d["id"]}/">{esc(d["id"])} {esc(d["name"])}</a></h3></div>'
                for d in corpus["domains"]) + "</div>", 2))
    op_rows = "".join(
        f'<tr><td><a href="{o["id"]}/">{esc(o["id"])}</a></td><td>{esc(o["name"])}</td>'
        f'<td>{esc(node_label(o["component_id"]))}</td><td>{esc(o["metadata"]["analytical_definition"][:180])}…</td></tr>'
        for o in corpus["operations"])
    write(f"{EDITION}/operations/index.html", page("Operations",
        f"<h1 class='entry'>143 operations</h1><p class='lede'>The machine-readable unit of use. "
        f"Select by decisive uncertainty, not by checklist.</p>"
        f"<table><tr><th>ID</th><th>Operation</th><th>Component</th><th>Analytical definition</th></tr>{op_rows}</table>", 2))

    for d in corpus["domains"]: write(f"{EDITION}/domains/{d['id']}/index.html", domain_page(d))
    for c in corpus["components"]: write(f"{EDITION}/components/{c['id']}/index.html", component_page(c))
    for o in corpus["operations"]: write(f"{EDITION}/operations/{o['id']}/index.html", operation_page(o))

    # Glossary
    by_slug = {g["slug"]: g for g in glossary}
    letters = {}
    for g in glossary: letters.setdefault(g["letter"], []).append(g)
    gloss_index = "<h1 class='entry'>Glossary</h1><p class='lede'>Appendix D, cross-referenced. The full section governs interpretation.</p>"
    for letter in sorted(letters):
        gloss_index += f"<h2>{esc(letter)}</h2><ul>" + "".join(
            f'<li><a href="{g["slug"]}/">{esc(g["term"])}</a> — {esc(g["definition"][:140])}…</li>'
            for g in letters[letter]) + "</ul>"
    write(f"{EDITION}/glossary/index.html", page("Glossary", gloss_index, 2))
    for g in glossary:
        sec = g["section_id"]
        sec_link = (f'<a href="../../components/{sec}/">§{esc(sec)} {esc(g["section_name"])}</a>'
                    if sec in components else f"§{esc(sec)} {esc(g['section_name'])}")
        see = " · ".join(f'<a href="../{slug(s)}/">{esc(s)}</a>' if slug(s) in by_slug else esc(s)
                          for s in g["see_also"])
        body = (f'<p class="kicker">Glossary · Appendix D</p><h1 class="entry">{esc(g["term"])}</h1>'
                f'<div class="definition">{paras(g["definition"])}</div>'
                f"<p>Apply it in {sec_link}.</p>" + (f"<p>See also {see}.</p>" if see else ""))
        write(f"{EDITION}/glossary/{g['slug']}/index.html", page(g["term"], body, 3, g["definition"][:200]))

    # Figures
    fig_cards = ""
    for f in figures:
        write(f"{EDITION}/figures/{slug(f['id'])}/{f['file']}", f["blob"])
        fig_cards += (f'<div class="card"><h3><a href="{slug(f["id"])}/">Figure {esc(f["id"])}</a></h3>'
                      f'<p>{esc(f["title"])}</p></div>')
        body = (f'<p class="kicker">Figure</p><h1 class="entry">Figure {esc(f["id"])}</h1>'
                f'<figure><img src="{esc(f["file"])}" alt="{esc(f["alt"])}">'
                f'<figcaption>{esc(f["title"])}. If the figure simplifies a distinction, '
                f'consult the full entry before applying it.</figcaption></figure>')
        write(f"{EDITION}/figures/{slug(f['id'])}/index.html", page(f"Figure {f['id']}", body, 3))
    write(f"{EDITION}/figures/index.html", page("Figures",
        f"<h1 class='entry'>Figures</h1><div class='grid'>{fig_cards}</div>", 2))

    # Search
    search_body = f"""<h1 class="entry">Search</h1>
<p class="lede">Field-aware search across titles, definitions, procedures, failure modes,
handoffs and glossary terms. Results name the field that matched.</p>
<form class="searchbox" data-search data-index="../../assets/search-index.json">
<label class="skip" for="q">Search</label>
<input type="search" id="q" name="q" placeholder="e.g. warrant, denominator, handoff, reversibility">
<button type="submit">Search</button></form>
<p id="search-status" role="status"></p><div id="results"></div>"""
    write(f"{EDITION}/search/index.html", page("Search", search_body, 2))

    index = []
    for o in corpus["operations"]:
        fields = {"title": f"{o['id']} {o['name']}", "definition": o["metadata"]["analytical_definition"]}
        for key, _ in FIELD_LABELS:
            if o["metadata"].get(key): fields[key] = str(o["metadata"][key])
        fields["procedure"] = " ".join(s["text"] for s in o.get("procedure_steps", []))
        index.append({"id": o["id"], "title": o["name"], "kind": "operation",
                      "url": f"../operations/{o['id']}/", "fields": fields})
    for c in corpus["components"]:
        index.append({"id": c["id"], "title": c["name"], "kind": "component",
                      "url": f"../components/{c['id']}/",
                      "fields": {"title": f"{c['id']} {c['name']}", "definition": c["analytical_definition"],
                                 "overview": c["overview_text"]}})
    for g in glossary:
        index.append({"id": "§" + str(g["section_id"]), "title": g["term"], "kind": "glossary",
                      "url": f"../glossary/{g['slug']}/",
                      "fields": {"title": g["term"], "definition": g["definition"]}})
    write("assets/search-index.json", json.dumps(index, ensure_ascii=False))

    # Graph
    graph_data = {"nodes": [{"id": n["id"], "name": n["name"], "kind": n["kind"],
                             "url": "../" + {"domain": "domains", "component": "components",
                                             "operation": "operations"}[n["kind"]] + f"/{n['id']}/"}
                            for n in corpus["dependency_graph"]["nodes"]],
                  "edges": edges}
    write("assets/graph.json", json.dumps(graph_data, ensure_ascii=False))
    types = sorted({e["type"] for e in edges}); statuses = sorted({e["status"] for e in edges})
    graph_body = f"""<h1 class="entry">Relation graph</h1>
<p class="lede">One entry and its neighbourhood. Candidate relations are editorial
proposals with evidence, not prerequisites. Cycles are permitted; do not read this
as a workflow.</p>
<form class="searchbox" id="graph-form">
<label>Entry ID <input type="search" id="node" value="1.1.1" style="min-width:8rem"></label>
<label>Relation <select id="relation"><option value="">All types</option>
{''.join(f'<option>{esc(t)}</option>' for t in types)}</select></label>
<label>Status <select id="status"><option value="">All statuses</option>
{''.join(f'<option>{esc(s)}</option>' for s in statuses)}</select></label>
<button type="submit">Show neighbourhood</button></form>
<div data-graph data-graph="../../assets/graph.json"><div id="graph-out"></div><div id="graph-list"></div></div>"""
    write(f"{EDITION}/graph/index.html", page("Relation graph", graph_body, 2))

    # Diagnostic router
    route_data = {k: [{"id": oid, "title": operations[oid]["name"], "why": why,
                       "url": f"../operations/{oid}/"} for oid, why in v if oid in operations]
                  for k, v in ROUTES.items()}
    route_body = f"""<h1 class="entry">Diagnostic router</h1>
<p class="lede">Start from the question and the uncertainty that could change your
judgment. The router proposes a small candidate set with reasons — selection remains
your judgment (§§8.1, 8.8).</p>
<form data-router>
<p><label>What kind of question is this?<br><select name="kind">
<option value="descriptive">Descriptive — what is the case?</option>
<option value="causal">Causal — what produced this?</option>
<option value="interpretive">Interpretive — what does this mean to those inside it?</option>
<option value="normative">Normative — what ought to be done?</option>
<option value="possibility">Possibility — what else could exist?</option>
<option value="practical">Practical — how do we intervene?</option></select></label></p>
<p><label>What uncertainty blocks judgment?<br><select name="uncertainty">
<option value="disagreement">Capable observers disagree</option>
<option value="uncertainty">Evidence is thin, variable or contested</option>
<option value="causal">Rival explanations fit the same facts</option>
<option value="normative">The objective itself is contested</option></select></label></p>
<p><label>Stakes and reversibility<br><select name="stakes">
<option value="reversible">Low stakes or easily reversible</option>
<option value="high-stakes">High stakes or hard to reverse</option></select></label></p>
<button type="submit">Propose candidate operations</button></form>
<div id="route-out"></div>
<script type="application/json" id="route-data">{json.dumps(route_data)}</script>"""
    write(f"{EDITION}/route/index.html", page("Diagnostic router", route_body, 2))

    # Data endpoints
    data_files = []
    for src in sorted(DATA.iterdir()):
        if src.is_file() and not src.name.endswith(".gz.b64"):
            write(f"data/{COMPANION}/{src.name}", src.read_bytes()); data_files.append(src.name)
    if _corpus_gz.exists() and "CTPBOK-Reference-Edition-v1.4.1.json" not in data_files:
        write(f"data/{COMPANION}/CTPBOK-Reference-Edition-v1.4.1.json",
              gzip.decompress(base64.b64decode(_corpus_gz.read_bytes())))
        data_files.append("CTPBOK-Reference-Edition-v1.4.1.json")
    write(f"data/{COMPANION}/glossary.json", json.dumps(glossary, ensure_ascii=False, indent=1))
    write(f"data/{COMPANION}/figures.json", json.dumps(
        [{k: f[k] for k in ("id", "title", "alt", "file")} for f in figures], ensure_ascii=False, indent=1))
    for folder, coll in [("domains", corpus["domains"]), ("components", corpus["components"]),
                         ("operations", corpus["operations"])]:
        for entry in coll:
            write(f"data/{COMPANION}/{folder}/{entry['id']}.json",
                  json.dumps(entry, ensure_ascii=False, indent=1))
            write(f"data/{COMPANION}/{folder}/{entry['id']}.md", entry_markdown(entry, folder))
    overlay = {"version": COMPANION, "adjudications": [],
               "note": "Author decisions on candidate relations. Regeneration must never overwrite this file."}
    write(f"data/{COMPANION}/editorial-overlay.json", json.dumps(overlay, indent=1))
    data_body = f"""<h1 class="entry">Data and computational access</h1>
<p class="lede">The same frozen release that generates this site, for software,
researchers and AI systems. CC BY 4.0; attribute Avery Rijos and the edition.</p>
<h2>Release files ({COMPANION})</h2><ul>
{''.join(f'<li><a href="{COMPANION}/{esc(n)}">{esc(n)}</a></li>' for n in data_files)}
<li><a href="{COMPANION}/glossary.json">glossary.json</a> ({len(glossary)} terms)</li>
<li><a href="{COMPANION}/figures.json">figures.json</a> ({len(figures)} figures)</li>
<li><a href="{COMPANION}/editorial-overlay.json">editorial-overlay.json</a> (author adjudications)</li></ul>
<h2>Per-entry endpoints</h2>
<p>Every domain, component and operation is available as JSON and Markdown at
<code>/data/{COMPANION}/operations/1.1.1.json</code> and <code>.md</code> (likewise
<code>components/</code> and <code>domains/</code>).</p>
<h2>Usage constraints</h2><ul>
{''.join(f'<li>{esc(u)}</li>' for u in corpus['usage_constraints'])}</ul>"""
    write("data/index.html", page("Data", data_body, 1))

    about = f"""<h1 class="entry">About this platform</h1>
<p>The Critical Technical Pluralism Body of Knowledge (CTPBOK) is a standardized
methodological reference system: it organizes, defines, classifies and systematizes
knowledge concerning human thinking, analysis and inquiry for individuals,
organizations, researchers, practitioners and artificial intelligence systems.</p>
<p>It does not prescribe a universal methodology, a mandatory sequence, or an
algorithm for correct conclusions. It standardizes the body of methodological
knowledge without standardizing purposes, conclusions, or particular methodologies.</p>
<h2>Authority and provenance</h2>
<p>The Word/PDF Reference Edition {EDITION} by Avery Rijos is the authoritative
publication. This platform is generated from the {COMPANION} machine-readable
companion (JSON corpus, schema, dependency map, operation metadata) plus glossary
and figures extracted from the {EDITION} DOCX. Every entry names its source pages.
Candidate relations await author adjudication and are labeled as such.</p>
<h2>License</h2><p>CC BY 4.0. Attribute Avery Rijos, the edition, and this platform's
companion version when reusing text or data.</p>
<h2>Published editions</h2>
<p><a href="https://doi.org/10.5281/zenodo.25640933">All versions on Zenodo (DOI 10.5281/zenodo.25640933)</a> ·
<a href="https://zenodo.org/records/25642890">v1.3 record</a> ·
<a href="https://doi.org/10.5281/zenodo.25641623">v1.1 (DOI 10.5281/zenodo.25641623)</a>.
The {EDITION} edition and {COMPANION} companion behind this platform are not yet
deposited; their version DOI will be linked here when published.</p>"""
    write("about/index.html", page("About", about, 1))
    write("404.html", page("Not found",
          "<h1 class='entry'>Not found</h1><p>That entry does not exist in this edition. "
          "IDs are stable within an edition; try <a href='v1.4/search/'>search</a>.</p>", 0))
    write(".nojekyll", "")
    write("robots.txt", "User-agent: *\nAllow: /\n")
    write("llms.txt",
          "# CTPBOK Digital Reference\n\n"
          f"> Machine-readable methodological reference. Authoritative publication: "
          f"CTPBOK Reference Edition {EDITION} (Word/PDF) by Avery Rijos, CC BY 4.0. "
          f"This platform derives from companion {COMPANION}.\n\n"
          f"- Whole corpus JSON: /data/{COMPANION}/CTPBOK-Reference-Edition-v1.4.1.json\n"
          f"- Schema: /data/{COMPANION}/CTPBOK-Schema-v1.4.1.json\n"
          f"- Per-operation JSON/Markdown: /data/{COMPANION}/operations/{{id}}.json\n"
          "- Candidate relations are not prerequisites; hierarchy is not a workflow; "
          "numbering is location, not sequence.\n")
    urls = ["/", f"/{EDITION}/domains/", f"/{EDITION}/operations/", f"/{EDITION}/glossary/",
            f"/{EDITION}/figures/", f"/{EDITION}/search/", f"/{EDITION}/graph/", f"/{EDITION}/route/"]
    urls += [f"/{EDITION}/domains/{i}/" for i in domains]
    urls += [f"/{EDITION}/components/{i}/" for i in components]
    urls += [f"/{EDITION}/operations/{i}/" for i in operations]
    urls += [f"/{EDITION}/glossary/{g['slug']}/" for g in glossary]
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n'
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
          + "".join(f"<url><loc>{u}</loc></url>" for u in urls) + "</urlset>")
    total = sum(p.stat().st_size for p in DIST.rglob("*") if p.is_file())
    count = sum(1 for p in DIST.rglob("*") if p.is_file())
    print(f"built {count} files, {total/1e6:.1f} MB -> {DIST}")

if __name__ == "__main__":
    main()
