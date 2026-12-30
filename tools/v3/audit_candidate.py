#!/usr/bin/env python3
"""Offline content and navigation check. Does not claim a rendered Jekyll/browser pass."""
import argparse,re,json,hashlib,zipfile,difflib
from pathlib import Path
from PIL import Image
a=argparse.ArgumentParser();a.add_argument('--baseline',type=Path,required=True);a.add_argument('--overlay',type=Path,required=True);x=a.parse_args()
b=x.baseline;p=x.overlay;d=p/'data/v3.0-dev'
def load(path):return json.loads(path.read_text())
def pages(root):
 paths=list((root/'pages').rglob('*.md'))
 if (root/'index.md').exists():paths+=[root/'index.md']
 out={}
 for path in paths:
  txt=path.read_text();r=re.search(r'^permalink:\s*["\']?([^\n"\']+)["\']?\s*$',txt,re.M)
  if r:
   route=r[1].strip().lstrip('/')
   if route=='':route='index.html'
   assert route not in out,(route,path)
   out[route]=(path,txt)
 return out
bp=pages(b);op=pages(p);cp={**bp,**op}
assert set(bp)<=set(cp)
ids=lambda t:re.findall(r'^#{1,3} ([1-8]\.\d+(?:\.\d+)?) [^\n]+',t,re.M)
before=sorted(i for path,t in bp.values() for i in ids(t))
after=sorted(i for path,t in cp.values() for i in ids(t))
# Some derived reference articles can repeat numbered headings; preserve identical inventory.
assert before==after
base_headings=lambda t:re.findall(r'^#{1,6} [^\n]+',t,re.M)
for r,(path,old) in bp.items():
 if r in op:
  orig=base_headings(old); new=iter(base_headings(op[r][1])); assert all(any(v==h for v in new) for h in orig),(r,'existing heading changed')
# Original body lines retained except explicit author-confirmed introductory expansions.
allowed_replace={'index.html','1-introduction.html','2-background-and-rationale.html','11-application-to-artificial-intelligence.html'}
changed_original=[]
for r,(path,old) in bp.items():
 if r not in op:continue
 new=op[r][1]
 oldlines=[l for l in old.splitlines() if l.strip()]
 newlines=[l for l in new.splitlines() if l.strip()]
 deletions=[]
 for tag,i,j,k,l in difflib.SequenceMatcher(None,oldlines,newlines,autojunk=False).get_opcodes():
  if tag in ('delete','replace'):deletions+=oldlines[i:j]
 if deletions:
  changed_original.append({'route':r,'removed_or_replaced_lines':deletions})
  assert r in allowed_replace,(r,deletions[:3])
# Source-level route/explicit anchors for all NEW links.
def anchors(t):
 out=set();seen={}
 for l in t.splitlines():
  ma=re.match(r'^#{1,6}\s+(.*)$',l)
  if ma:
   label=ma[1].strip().replace('’','').replace("'",'')
   key=re.sub(r'[^a-z0-9]+','-',label.lower()).strip('-')
   seen[key]=seen.get(key,0)+1
   out.add(key if seen[key]==1 else f'{key}-{seen[key]}')
  for a in re.findall(r'\{:\s*#([^}]+)\}',l):out.add(a.strip())
  for a in re.findall(r'\bid=["\']([^"\']+)["\']',l):out.add(a)
 return out
anchor_map={r:anchors(t) for r,(path,t) in cp.items()}
# Registry anchor IDs are pinned and verified against source headings.
for r in load(d/'operation-index.json'):
 route,_,fragment=r['source']['route'].partition('#')
 assert route in cp and fragment in anchor_map[route],r
def links(t):return set(re.findall(r'!?\[[^\]\n]+\]\(([^\s)]+)\)',t))
checked=0; errors=[]
for r,(path,t) in op.items():
 old=bp[r][1] if r in bp else ''
 for ref in links(t)-links(old):
  if ref.startswith(('https://','http://','mailto:')):continue
  route,_,anchor=ref.partition('#');checked+=1
  if route.startswith(('images/','assets/')):
   if not ((p/route).is_file() or (b/route).is_file()):errors.append((r,ref))
  elif route and route not in cp:errors.append((r,ref))
  elif anchor and anchor not in anchor_map[route or r]:errors.append((r,ref))
assert not errors,errors[:40]
# Figure integrity and accessible text. Every graphic insertion must resolve.
vis=load(d/'visuals/integrated-index.json')
for v in vis:
 path=p/v['image_path']
 with Image.open(path) as image:
  assert image.width>100 and image.height>60
  image.verify()
 assert len(v['alt_text'])>=20
assert len([v for v in vis if re.fullmatch(r'[1-8]\.\d+\.\d+',v['id'])])==143
# Data export checksums and no private ledger.
archive=p/'assets/data/ctpbok-registry-draft.zip'
with zipfile.ZipFile(archive) as z:
 meta=json.loads(z.read('manifest.json'))
 for name,sha in meta['files'].items():assert hashlib.sha256(z.read(name)).hexdigest()==sha
 assert not any('authorial-genesis' in path for path in z.namelist())
report={'status':'pass','baseline_routes':len(bp),'candidate_routes':len(cp),'preserved_numbered_heading_occurrences':len(before),'new_links_and_anchors_checked':checked,'new_graphics_decoded':len(vis),'all_143_operations_have_graphics':True,'modified_v2_lines':changed_original,'machine_export_members_verified':len(meta['files']),'limits':['Source-level Markdown validation only, not Jekyll rendering or actual browser QA.','Original binary/legacy assets were not fully materialized; link comparison checks newly introduced links only.','No independent validation of scholarly lineage, conceptual adequacy, or effectiveness.']}
(d/'candidate-audit.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(report,indent=2,ensure_ascii=False))
