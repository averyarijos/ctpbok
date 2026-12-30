#!/usr/bin/env python3
"""Validate draft dataset against source and schema. Requires jsonschema."""
from __future__ import annotations
import argparse, hashlib, json
from pathlib import Path
from jsonschema import Draft202012Validator

def read(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(p):
    b=p.read_bytes()
    return hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()

def validate(root, data):
    schema=read(data/"operation.schema.json")
    Draft202012Validator.check_schema(schema)
    validator=Draft202012Validator(schema)
    domains=read(data/"domains.json"); components=read(data/"components.json")
    records=[read(p) for p in sorted((data/"operations").glob("*.json"))]
    terms=read(data/"terminology.json"); graph=read(data/"relationships.json")
    index=read(data/"operation-index.json")
    groups=[domains,components,records]
    assert tuple(map(len,groups))==(8,64,143)
    assert all(len({x["id"] for x in g})==len(g) for g in groups)
    all_ids={x["id"] for g in groups for x in g}
    assert len(all_ids)==215
    assert {x["id"] for x in graph["nodes"]}==all_ids
    assert len(graph["nodes"])==len(all_ids)
    ds={x["id"]:x for x in domains}; cs={x["id"]:x for x in components}
    os={x["id"]:x for x in records}
    for x in domains:
        assert set(x["component_ids"])=={c["id"] for c in components if c["domain_id"]==x["id"]}
    for c in components:
        assert c["domain_id"] in ds
        assert set(c["operation_ids"])=={o["id"] for o in records if o["component_id"]==c["id"]}
    for o in records:
        validator.validate(o)
        assert o["component_id"] in cs and o["domain_id"] in ds
        assert o["component_id"]==o["id"].rsplit(".",1)[0]
        assert cs[o["component_id"]]["domain_id"]==o["domain_id"]
        nums=[s["number"] for s in o["procedure_steps"]]
        assert nums==list(range(1,len(nums)+1)),o["id"]
    assert {x["id"] for x in index}==set(os)
    assert len(index)==len(os)
    for row in index:
        assert read(data/row["path"])==os[row["id"]]
    assert len({x["id"] for x in terms})==len(terms)
    # All source spans and byte-level identities must resolve.
    cache={}
    for x in [*domains,*components,*records,*terms]:
        src=x["source"]; p=root/src["path"]
        if p not in cache: cache[p]=(sha(p),len(p.read_text(encoding="utf-8").splitlines()))
        h,n=cache[p]
        assert src["blob_sha"]==h,(x["id"],src["blob_sha"],h)
        assert 1<=src["line_start"]<=src["line_end"]<=n,(x["id"],src,n)
    for x in terms:
        assert set(x["reference_ids"])<=all_ids,(x["id"],x["reference_ids"])
    assert all(set(x.get("see_also_ids",[]))<={t["id"] for t in terms} for x in terms)
    bibliography=data/"bibliography.json"
    if bibliography.is_file():
        source_ids={b["id"] for b in read(bibliography)}
        for x in [*domains,*components,*records]:
            assert all(z["source_id"] in source_ids for z in x["scholarly_provenance"] or [])
    contains=[]; typed=0; candidates=0
    for e in graph["edges"]:
        assert e["from"] in all_ids and e["to"] in all_ids
        assert e["from"]!=e["to"]
        if e["type"]=="contains": contains.append((e["from"],e["to"]))
        elif e["type"]=="candidate_reference":
            candidates+=1
            assert e["status"]=="lexically detected; unadjudicated"
            assert e["source_field"] in os[e["from"]]["source_fields"]
            assert e["excerpt"] in os[e["from"]]["source_fields"][e["source_field"]]
        else:
            assert e["type"] in ("complements","may_handoff_to","reuses_output_of")
            assert e["from"] in os and e["to"] in os and e["condition"]
            assert e["status"]=="editorial contextual relationship; not prerequisite"
            typed+=1
    assert len(contains)==207
    assert set(contains)=={(c["domain_id"],c["id"]) for c in components}|{(o["component_id"],o["id"]) for o in records}
    # Negative schema tests to demonstrate actual rejection.
    bad=dict(records[0]); bad["id"]="invalid"
    assert not validator.is_valid(bad)
    bad=dict(records[0]); del bad["source_fields"]
    assert not validator.is_valid(bad)
    bad=dict(records[0]); bad["semantic_metadata"]={**bad["semantic_metadata"],"required_inputs":"not-an-array"}
    assert not validator.is_valid(bad)
    return {"status":"pass","domains":len(domains),"components":len(components),"operations":len(records),
            "glossary_terms":len(terms),"graph_nodes":len(all_ids),"structural_edges":len(contains),
            "candidate_reference_edges":candidates,"typed_contextual_edges":typed,"source_files_checked":len(cache),
            "negative_schema_tests_passed":3,
            "limits":"Source extraction and schema/reference integrity only; external scholarly provenance, semantic review, empirical claims, and Jekyll accessibility are not validated."}

if __name__=="__main__":
    a=argparse.ArgumentParser(); a.add_argument("--root",type=Path,default=Path("."));a.add_argument("--data",type=Path);a.add_argument("--report",type=Path)
    x=a.parse_args(); report=validate(x.root.resolve(),(x.data or x.root/"data/v3.0-dev").resolve())
    output=json.dumps(report,indent=2)+"\n"; print(output,end="")
    if x.report: x.report.write_text(output,encoding="utf-8")
