#!/usr/bin/env python3
"""Generate human-readable links from draft comparative data, not a claim of influence."""
import argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--overlay',type=Path,required=True);x=a.parse_args()
p=x.overlay;d=p/'data/v3.0-dev';site=p/'pages/site';site.mkdir(parents=True,exist_ok=True)
read=lambda name:json.loads((d/name).read_text())
b={r['id']:r for r in read('bibliography.json')};domains=read('domains.json');cs=read('components.json');ops=read('operation-index.json')
def anchor(i):return 'source-'+i
def refs(r):
 return ', '.join(f'[{b[n["source_id"]].get("title") or b[n["source_id"]].get("citation")}](#{anchor(n["source_id"])})' for n in r['scholarly_provenance'])
lineage={i:r for i,s,r in (l.split('\t') for l in (d/'component-lineage.tsv').read_text().splitlines() if l)}
parts=['''---
title: "Scholarly reading map"
keywords: CTPBOK, literature, scholarly provenance
sidebar: mydoc_sidebar
permalink: scholarly-reading-map.html
folder: site
---

# Scholarly reading map

This map identifies disciplinary comparisons and candidate intellectual precedents relevant to the CTPBOK. It does not assert that Avery Rijos directly drew on every source listed, that the reference originated a concept found in the literature, or that the literature independently validates CTPBOK. Some source comparisons are based on relevant accessible passages, rather than complete primary texts; limits are recorded below. The eight domains and operation IDs are retained.

The reference synthesizes established analytical questions into a common repertory for inquiry. Claims of specific historical influence require documentary evidence; claims of originality require a comparative literature investigation. This map supports that investigation.
''']
for dom in domains:
 parts.append(f'## Domain {dom["id"]} {dom["name"]}\n\n')
 for c in [c for c in cs if c['domain_id']==dom['id']]:
  parts.append(f'### Component {c["id"]} {c["name"]}\n\n{lineage[c["id"]]}\n\nRelated readings: {refs(c)}.\n\n')
  for o in [o for o in ops if o['component_id']==c['id']]:
   r=read(o['path'])
   parts.append(f'- [{o["id"]} {o["name"]}]({r["source"]["route"]}): {refs(r)}.\n')
  parts.append('\n')
parts.append('## Bibliography and comparison limits\n\n')
for id,r in sorted(b.items()):
 title=r.get('citation') or r.get('title')
 parts.append(f'### {title} {{: #{anchor(id)}}}\n\n[Source]({r["url"]}) · {r.get("locator","Locator review pending")}\n\n')
 if r.get('relevance'):parts.append(r['relevance']+'\n\n')
 if r.get('limits'):parts.append('**Limit:** '+r['limits']+'\n\n')
 parts.append('**Access status:** '+r['verification']+'.\n\n')
(site/'scholarly-reading-map.md').write_text(''.join(parts))
# Link from component articles in a minimal, source-specific way.
import re
for c in cs:
 path=p/c['source']['path']
 t=path.read_text()
 key=c['id'].replace('.','-')+'-'+re.sub(r'[^a-z0-9]+','-',c['name'].lower().replace('’','').replace("'",'')).strip('-')
 # Kramdown heading IDs may vary; use explicit id on component section in map.
 link='\n[Scholarly context and related literature](scholarly-reading-map.html#lineage-'+c['id'].replace('.','-')+').\n'
 if link not in t:
  pat=r'(^## '+re.escape(c['id'])+r' [^\n]*\n)'
  assert len(re.findall(pat,t,re.M))==1,c['id']
  t=re.sub(pat,lambda m:m.group(0)+link,t,count=1,flags=re.M)
  path.write_text(t)
map_path=site/'scholarly-reading-map.md';t=map_path.read_text()
for c in cs:
 match='### Component '+c['id']+' '+c['name']+'\n'
 assert t.count(match)==1
 t=t.replace(match,match+'{: #lineage-'+c['id'].replace('.','-')+'}\n',1)
# explicit heading IAL on own line
t=re.sub(r'^(### .*?) \{:\s*#([^}]+)\}$',r'\1\n{: #\2}',t,flags=re.M)
map_path.write_text(t)
