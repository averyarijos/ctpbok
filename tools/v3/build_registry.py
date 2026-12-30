#!/usr/bin/env python3
"""Generate a source-traceable draft registry from the v2.0 Jekyll articles.

Run from the repository root: python tools/v3/build_registry.py --root .
This does not modify the manuscript or infer executable semantics.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

BASE_COMMIT = "5e9dbb49408e6790d481a8d3f4ce75adcdae38ca"
SOURCE_EDITION = "2.0"
STATUS = "source-extracted; semantic review pending"
DOM = re.compile(r"^# ([1-8]\.0) (.+)$", re.M)
COMP = re.compile(r"^## ([1-8]\.([1-9]\d*)) (.+)$", re.M)
OP = re.compile(r"^### ([1-8]\.\d+\.\d+) (.+)$", re.M)
LABELS = {
    "In practice.": "in_practice",
    "Analytical definition.": "definition",
    "Purpose.": "purpose",
    "Key distinctions.": "key_distinctions",
    "When to use it.": "applicability_guidance",
    "Inputs.": "input_guidance",
    "Procedure": "procedure_guidance",
    "Tools and techniques.": "tools_and_techniques",
    "Outputs and quality criteria.": "output_and_quality_guidance",
    "Worked example": "worked_example",
    "Failure modes and corrections.": "failure_modes_and_corrections",
    "Limits and handoffs.": "limits_and_handoffs",
    "Review and closure": "review_and_closure",
    "Completion check.": "completion_check",
}
REQUIRED_FIELDS = set(LABELS.values()) - {"completion_check"}
LABEL = re.compile(r"^\*\*(" + "|".join(re.escape(s) for s in LABELS) + r")\*\*[ \t]*", re.M)
REFERENCE = re.compile(r"(?<![\w.])([1-8]\.\d+(?:\.\d+)?)(?![\w.])")
SEMANTIC_KEYS = [
    "question_types", "applicable_objects", "required_inputs", "optional_inputs",
    "preconditions", "expected_outputs", "output_quality_criteria",
    "applicability_conditions", "exclusion_conditions", "dependencies",
    "complementary_operations", "alternative_operations", "handoff_conditions",
    "epistemic_limitations", "completion_criteria", "reopening_conditions",
]

def numkey(v):
    return tuple(int(i) for i in v.split("."))

def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower().replace("’","").replace("'","")).strip("-")[:120].strip("-")

def blob_sha(text):
    b = text.encode("utf-8")
    return hashlib.sha1(b"blob " + str(len(b)).encode() + b"\0" + b).hexdigest()

def source(root, path, text, start, end, anchor=None):
    route = re.search(r"^permalink:\s*(.+)$", text, re.M)
    if not route:
        raise ValueError(f"Missing permalink: {path}")
    return {"edition": SOURCE_EDITION, "baseline_commit": BASE_COMMIT,
            "path": str(path.relative_to(root)), "blob_sha": blob_sha(text),
            "line_start": text.count("\n", 0, start) + 1,
            "line_end": text.count("\n", 0, end) + (0 if text[end-1:end]=="\n" else 1),
            "route": route.group(1).strip() + ("#" + anchor if anchor else "")}

def fields(block):
    labels = list(LABEL.finditer(block))
    result = {}
    for i, m in enumerate(labels):
        end = labels[i+1].start() if i+1 < len(labels) else len(block)
        key = LABELS[m.group(1)]
        if key in result:
            raise ValueError(f"Duplicate field {key}")
        result[key] = block[m.end():end].strip()
    missing = REQUIRED_FIELDS - result.keys()
    if missing:
        raise ValueError(f"Missing operation fields {sorted(missing)}")
    if not result.get("completion_check"):
        result["completion_check"] = None
    return result

def write_json(p, obj):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def extract_terms(root):
    terms = []
    for path in sorted((root/"pages"/"appendix-d-cross-referenced-glossary").glob("?-glossary-index.md")):
        text = path.read_text(encoding="utf-8")
        matches = list(re.finditer(r"^\*\*([^*\n]+)\*\*\s*$", text, re.M))
        for i,m in enumerate(matches):
            end = matches[i+1].start() if i+1<len(matches) else len(text)
            raw = text[m.end():end].strip()
            paragraphs = re.split(r"\n\s*\n", raw)
            if len(paragraphs)<2:
                raise ValueError(f"Malformed glossary entry: {m.group(1)}")
            term=m.group(1)
            links=paragraphs[-1]
            references=sorted(set(REFERENCE.findall(links)),key=numkey)
            see_also=re.findall(r"\[\*\*([^*]+)\*\*\]\([^)]+\)", links.split("See also",1)[-1]) if "See also" in links else []
            terms.append({"id":"term:"+slug(term),"preferred_label":term,"aliases":None,
                          "definition":"\n\n".join(paragraphs[:-1]),"reference_ids":references,
                          "see_also_labels":[x.strip() for x in see_also],
                          "source":source(root,path,text,m.start(),end),
                          "status":STATUS})
    ids=[x["id"] for x in terms]
    if len(set(ids))!=len(ids): raise ValueError("Duplicate glossary term identifiers")
    return terms

def generate(root, out):
    domains, components, operations = {}, {}, {}
    pages = root / "pages"
    for path in sorted(pages.rglob("*.md")):
        if not re.match(r"^[1-8]-0-", path.parent.name):
            continue
        text = path.read_text(encoding="utf-8")
        d, c = DOM.search(text), COMP.search(text)
        if d:
            id_, name = d.groups()
            if id_ in domains: raise ValueError(f"Duplicate domain {id_}")
            domains[id_] = {"id":id_,"name":name,"source": source(root,path,text,d.start(),len(text)),
                            "status":STATUS,"scholarly_provenance":None}
        if not c: continue
        cid, _, name = c.groups()
        if cid in components: raise ValueError(f"Duplicate component {cid}")
        domain_id = cid.split(".")[0] + ".0"
        compspan = source(root,path,text,c.start(),len(text),slug(c.group(0)[3:]))
        components[cid] = {"id":cid,"name":name,"domain_id":domain_id,"source":compspan,
                           "operation_ids":[],"status":STATUS,"scholarly_provenance":None}
        matches = list(OP.finditer(text))
        if not matches: raise ValueError(f"No operations in {cid}")
        for i,m in enumerate(matches):
            oid, oname = m.groups()
            if oid.rsplit(".",1)[0]!=cid or oid in operations: raise ValueError(f"Invalid operation {oid}")
            end = matches[i+1].start() if i+1<len(matches) else len(text)
            synthesis = text.find("**Component synthesis**",m.end(),end)
            if synthesis>=0: end=synthesis
            raw = text[m.end():end]
            f = fields(raw)
            steps = re.findall(r"^(?:\*\*)?(\d+)\.(?:\*\*)?[ \t]+(.+)$",f["procedure_guidance"],re.M)
            if not steps:
                raise ValueError(f"Missing numbered procedure steps: {oid}")
            spec = {"id":oid,"name":oname,"domain_id":domain_id,"component_id":cid,
                    "source":source(root,path,text,m.start(),end,slug(m.group(0)[4:])),
                    "source_edition":SOURCE_EDITION,"target_edition":"3.0","status":STATUS,
                    "source_fields":f,
                    "procedure_steps":[{"number":int(n),"text":s} for n,s in steps],
                    "semantic_metadata":{key:None for key in SEMANTIC_KEYS},
                    "scholarly_provenance":None}
            operations[oid]=spec
            components[cid]["operation_ids"].append(oid)
    assert (len(domains),len(components),len(operations))==(8,64,143), (len(domains),len(components),len(operations))
    for c in components.values():
        if c["domain_id"] not in domains: raise ValueError(c)
    for d in domains.values():
        d["component_ids"]=sorted([i for i,c in components.items() if c["domain_id"]==d["id"]],key=numkey)
    nodes={**domains,**components,**operations}
    edges=[]
    for c in components.values():
        edges.append({"from":c["domain_id"],"to":c["id"],"type":"contains","status":"structural"})
    for o in operations.values():
        edges.append({"from":o["component_id"],"to":o["id"],"type":"contains","status":"structural"})
        for field, value in o["source_fields"].items():
            if not value: continue
            ids=sorted({m.group(1) for m in REFERENCE.finditer(value)} & nodes.keys() - {o["id"]},key=numkey)
            for target in ids:
                # Numeric matching can confuse a value with an ID. Store the exact mention and require review.
                m=next(m for m in REFERENCE.finditer(value) if m.group(1)==target)
                excerpt=value[max(0,m.start()-75):min(len(value),m.end()+75)]
                edges.append({"from":o["id"],"to":target,"type":"candidate_reference",
                              "status":"lexically detected; unadjudicated","source_field":field,"excerpt":excerpt})
    for edge in edges:
        if edge["from"] not in nodes or edge["to"] not in nodes: raise ValueError(edge)
    def ordered(items): return [items[i] for i in sorted(items,key=numkey)]
    write_json(out/"domains.json",ordered(domains))
    write_json(out/"components.json",ordered(components))
    for o in ordered(operations):
        write_json(out/"operations"/(o["id"]+".json"),o)
    write_json(out/"operation-index.json",[{"id":o["id"],"name":o["name"],"component_id":o["component_id"],"path":"operations/"+o["id"]+".json","source":o["source"]} for o in ordered(operations)])
    write_json(out/"relationships.json",{"nodes":[{"id":i,"kind":("domain" if i in domains else "component" if i in components else "operation"),"name":nodes[i]["name"]} for i in sorted(nodes,key=numkey)],"edges":edges})
    terms=extract_terms(root)
    write_json(out/"terminology.json",terms)
    counts=Counter(key for o in operations.values() for key,v in o["source_fields"].items() if v)
    write_json(out/"coverage.json",{"source_edition":"2.0","target_edition":"3.0","baseline_commit":BASE_COMMIT,
                                   "domains":len(domains),"components":len(components),"operations":len(operations),
                                   "source_field_coverage":dict(sorted(counts.items())),
                                   "edges_by_type":dict(Counter(e["type"] for e in edges)),
                                   "glossary_terms":len(terms),"semantic_metadata_reviewed":0,"scholarly_provenance_reviewed":0,
                                   "limits":"Source extraction is not semantic completion or performance validation."})
    print(f"{len(domains)} domains, {len(components)} components, {len(operations)} operations; {len(edges)} graph edges")
    return operations

if __name__=="__main__":
    ap=argparse.ArgumentParser()
    ap.add_argument("--root",type=Path,default=Path("."))
    ap.add_argument("--output",type=Path)
    args=ap.parse_args()
    generate(args.root.resolve(),(args.output or args.root/"data/v3.0-dev").resolve())
