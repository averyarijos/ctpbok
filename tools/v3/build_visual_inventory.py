#!/usr/bin/env python3
"""Inventory existing visual coverage without creating generic or misleading diagrams."""
import argparse,json,re
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument("--root",type=Path,default=Path("."));a.add_argument("--data",type=Path,default=Path("data/v3.0-dev"));x=a.parse_args()
articles=json.loads((x.root/"tools/manifest.json").read_text())["articles"]
ops=json.loads((x.data/"operation-index.json").read_text())
by_path={}
for o in ops: by_path.setdefault(o["source"]["path"],[]).append(o)
rows=[]
for art in articles:
 t=(x.root/art["path"]).read_text();cut=min([o["source"]["line_start"] for o in by_path.get(art["path"],[])] or [len(t.splitlines())+1])
 part="\n".join(t.splitlines()[:cut-1])
 imgs=re.findall(r"!\[[^\]]*\]\((images/[^)]+)\)",part)
 rows.append({"id":"article:"+art["slug"],"title":art["title"],"path":art["path"],"existing_figure_paths":imgs,"review_state":"existing figure needs fit/alt review" if imgs else "new visual required or explicit administrative exemption","visual_type":"to be selected from explanatory purpose"})
for o in ops:
 src=o["source"];t=(x.root/src["path"]).read_text();part="\n".join(t.splitlines()[src["line_start"]-1:src["line_end"]])
 imgs=re.findall(r"!\[[^\]]*\]\((images/[^)]+)\)",part)
 rows.append({"id":"operation:"+o["id"],"title":o["name"],"path":src["path"],"anchor":src["route"].partition("#")[2],"existing_figure_paths":imgs,"review_state":"existing figure needs fit/alt review" if imgs else "new visual required","visual_type":"operation-specific procedure, contrast, trace or decision graph"})
(x.data/"visual-inventory.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2)+"\n")
print("Visual audit:",len(rows),"units,",sum(bool(x["existing_figure_paths"]) for x in rows),"with existing image,",sum(not x["existing_figure_paths"] for x in rows),"without existing image")
