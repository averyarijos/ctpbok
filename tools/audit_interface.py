#!/usr/bin/env python3
"""Compare two production Jekyll builds; requires lxml.
Usage: python tools/audit_interface.py BASELINE/_site CANDIDATE/_site
"""
import argparse, hashlib, json
from pathlib import Path
from urllib.parse import unquote, urlsplit
from lxml import html, etree

parser = argparse.ArgumentParser()
parser.add_argument("baseline", type=Path)
parser.add_argument("candidate", type=Path)
args = parser.parse_args()

def inspect(root):
    routes = {p.relative_to(root).as_posix():html.parse(str(p)) for p in root.rglob("*.html")}
    images = {p.relative_to(root).as_posix():hashlib.sha256(p.read_bytes()).hexdigest()
              for p in (root/"images").rglob("*") if p.is_file()}
    contents = {name:[etree.tostring(e, method="html", with_tail=False) for e in
                      doc.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," post-content ")]')]
                for name,doc in routes.items()}
    ids = {name:set(doc.xpath('//@id')) for name,doc in routes.items()}
    return routes,images,contents,ids

def defects(root,routes,ids):
    bad=set()
    for name,doc in routes.items():
        for raw in doc.xpath('//@href | //@src'):
            u=urlsplit(raw)
            if u.scheme or u.netloc or not raw or raw.startswith("//"): continue
            target=unquote(u.path)
            if not target: target=name
            elif target.startswith("/ctpbok/"): target=target[len("/ctpbok/"):] or "index.html"
            elif target.startswith("/"): continue
            else: target=(Path(name).parent/target).as_posix()
            if not (root/target).exists(): bad.add((name,raw))
            elif u.fragment and target in ids and unquote(u.fragment) not in ids[target]: bad.add((name,raw))
    return bad

old,old_imgs,old_contents,old_ids=inspect(args.baseline)
new,new_imgs,new_contents,new_ids=inspect(args.candidate)
removed=set(old)-set(new)
changed=[r for r in old if r not in new or old_contents[r]!=new_contents[r]]
lost_ids={r:sorted(old_ids[r]-new_ids.get(r,set())) for r in old if old_ids[r]-new_ids.get(r,set())}
old_bad=defects(args.baseline,old,old_ids);new_bad=defects(args.candidate,new,new_ids)
# Interface IDs may be deliberately replaced, but no existing content or page anchors may be lost.
report={"baseline_html_routes":len(old),"candidate_html_routes":len(new),
        "removed_routes":sorted(removed),"changed_rendered_articles":changed,
        "decoded_image_files":len(old_imgs),"images_identical":old_imgs==new_imgs,
        "lost_ids":lost_ids,"baseline_link_defects":len(old_bad),
        "candidate_link_defects":len(new_bad),"new_link_defects":sorted(new_bad-old_bad)[:30]}
print(json.dumps(report,indent=2))
assert not removed and not changed and old_imgs==new_imgs and not lost_ids and not new_bad-old_bad
