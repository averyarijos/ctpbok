#!/usr/bin/env python3
"""Export reviewed-in-draft registry only; exclude private source ledger and editorial notes."""
import argparse,json,zipfile,hashlib
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--overlay',type=Path,required=True);x=a.parse_args()
p=x.overlay;d=p/'data/v3.0-dev'; out=p/'assets/data';out.mkdir(parents=True,exist_ok=True)
members=['operation.schema.json','domains.json','components.json','operation-index.json','relationships.json','terminology.json','bibliography.json','provenance-index.json']
members+=['operations/'+f.name for f in sorted((d/'operations').glob('*.json'))]
metadata={'title':'CTPBOK v3.0 development registry','author':'Avery Rijos','license':'CC BY 4.0 for eligible original content; third-party sources retain their rights','status':'development draft; not authoritative or executable','source_edition':'2.0','target_edition':'3.0','baseline_commit':'5e9dbb49408e6790d481a8d3f4ce75adcdae38ca','counts':{'domains':8,'components':64,'operations':143},'semantics':'Natural-language candidate contracts; null means not established. Contextual edges are not required workflows. No Noesis execution compatibility or effectiveness claim.','files':{f:hashlib.sha256((d/f).read_bytes()).hexdigest() for f in members}}
with zipfile.ZipFile(out/'ctpbok-registry-draft.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
    # fixed metadata for reproducible archive
    for name,contents in [('manifest.json',(json.dumps(metadata,indent=2,ensure_ascii=False)+'\n').encode())]+[(f,(d/f).read_bytes()) for f in members]:
        zi=zipfile.ZipInfo(name,date_time=(2026,12,29,0,0,0));zi.compress_type=zipfile.ZIP_DEFLATED;z.writestr(zi,contents)
(out/'ctpbok-registry-manifest.json').write_text(json.dumps(metadata,indent=2,ensure_ascii=False)+'\n')
print('Exported',len(members),'registry members with SHA-256 manifest; no private ledger')
