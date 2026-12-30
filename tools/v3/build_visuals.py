#!/usr/bin/env python3
"""Render source-specific conceptual diagrams; preserve v2 text and numbered headings.
Outputs an overlay, not an authoritative revision. Graphviz required."""
import argparse,json,re,subprocess,textwrap
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--baseline',type=Path,required=True);a.add_argument('--overlay',type=Path,required=True);x=a.parse_args()
data=x.overlay/'data/v3.0-dev'; vis=data/'visuals'; output=x.overlay/'images/v3-dev'; output.mkdir(parents=True,exist_ok=True)
ops=json.loads((data/'operation-index.json').read_text()); components=json.loads((data/'components.json').read_text())
def records(path):
    rows=[r.split('\t') for r in path.read_text().splitlines() if r.strip()]
    assert all(len(r)==5 and r[1] in ('compare','flow') for r in rows)
    assert len({r[0] for r in rows})==len(rows)
    return {i:(kind,one,two,three) for i,kind,one,two,three in rows}
operation=records(vis/'operation-concepts.tsv'); articles=records(vis/'article-concepts.tsv'); assert set(operation)=={o['id'] for o in ops}
def q(v):return json.dumps(v,ensure_ascii=False)
def label(t):return q('\n'.join(textwrap.wrap(t,30,break_long_words=False)))
def generate(key,kind,one,two,three):
    # Diagram is an explanatory relationship aid rather than a mandatory workflow.
    graph='''digraph G {
graph [rankdir=TB,bgcolor="white",pad="0.18",nodesep="0.25",ranksep="0.26"];
node [shape=box,style="rounded,filled",color="#31586f",fillcolor="#edf5f9",fontname="DejaVu Sans",fontcolor="#17384e",fontsize=14,margin="0.17,0.11"];
edge [color="#577384",arrowsize=0.65];
'''
    graph+=f'a [label={label(one)}];\nb [label={label(two)}];\nc [label={label(three)},fillcolor="#e2f4eb",color="#287451"];\n'
    if kind=='compare':graph+='{rank=same;a;b;} a -> c; b -> c;\n'
    else:graph+='a -> b -> c;\n'
    graph+='}\n'
    stem='method-'+key.replace('.','-')
    dot=vis/(stem+'.dot'); png=output/(stem+'.png')
    dot.write_text(graph); subprocess.run(['dot','-Tpng','-Gdpi=128',str(dot),'-o',str(png)],check=True)
    alt=(f'Consider {one} in relation to {two}; outcome: {three}.' if kind=='compare' else f'{one}; {two}; {three}.')
    return {'id':key,'image_path':str(png.relative_to(x.overlay)),'source_path':str(dot.relative_to(x.overlay)),'alt_text':alt,'kind':kind,'status':'source-grounded editorial draft; not a mandatory procedure'}
def render_line(item):
    return f'\n![{item["alt_text"]}]({item["image_path"]})\n\n*Analytical aid: {item["alt_text"]}*\n'
by_path={}
for o in ops:
    by_path.setdefault(o['source']['path'],[]).append(o)
inventory=json.loads((data/'visual-inventory.json').read_text())
index=json.loads((vis/'integrated-index.json').read_text()) if (vis/'integrated-index.json').exists() else []
# Additional new reference pages introduced after the v2 baseline inventory.
seen={r['id'] for r in inventory}
for slug in ('practitioner-pathways','scholarly-reading-map','adjacent-operations','computational-reference'):
    if 'article:'+slug not in seen:
        inventory.append({'id':'article:'+slug,'title':slug.replace('-',' ').title(),'path':'pages/site/'+slug+'.md','existing_figure_paths':[],'review_state':'new draft article','visual_type':'new visual required'})
def register(item):
    index[:]=[i for i in index if i['id']!=item['id']]
    index.append(item)
comp_by_path={c['source']['path']:c for c in components}
# Each edit uses baseline heading identity. Existing checkpoint article edits are retained.
for path,group in by_path.items():
    p=x.overlay/path; t=p.read_text() if p.exists() else (x.baseline/path).read_text()
    for o in group:
        item=generate(o['id'],*operation[o['id']]); register(item)
        if item['image_path'] in t:continue
        pat=r'(^### '+re.escape(o['id'])+r' [^\n]*\n)'
        assert len(re.findall(pat,t,re.M))==1,(path,o['id'])
        t=re.sub(pat,lambda m:m.group(0)+render_line(item),t,count=1,flags=re.M)
    p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t)
for r in inventory:
    if r['id'].startswith('operation:'):
        item=next(i for i in index if i['id']==r['id'][10:])
        r.update(existing_figure_paths=[item['image_path']],review_state='new draft graphic integrated; rendered browser QA pending',visual_type=item['kind'])
        continue
    if r['existing_figure_paths']:continue
    p=x.overlay/r['path']; t=p.read_text() if p.exists() else (x.baseline/r['path']).read_text()
    slug=r['id'][8:]
    if r['path'] in comp_by_path:
        c=comp_by_path[r['path']]; ids=c['operation_ids']
        # Cluster of complementary operations, not a process: use the component title as the object.
        # 3-operation components include the third in the second label rather than omit it.
        n=[next(o['name'] for o in ops if o['id']==i) for i in ids]
        one=ids[0]+' '+n[0]; two=' / '.join(i+' '+j for i,j in zip(ids[1:],n[1:]))
        values=('compare',one,two,c['name']+' — complementary focus areas')
    elif slug in articles:values=articles[slug]
    else:
        r.update(review_state='administrative/index page or additional editorial graphic review pending');continue
    item=generate(slug,*values);register(item)
    pat=r'(^#{1,2} [^\n]*\n)'
    assert re.search(pat,t,re.M),r
    t=re.sub(pat,lambda m:m.group(0)+render_line(item),t,count=1,flags=re.M)
    p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t)
    r.update(existing_figure_paths=[item['image_path']],review_state='new draft graphic integrated; rendered browser QA pending',visual_type=item['kind'])
# Explicitly record administrative exemptions separately rather than claim universal coverage.
unmapped=[r for r in inventory if not r['existing_figure_paths']]
(data/'visual-inventory.json').write_text(json.dumps(inventory,ensure_ascii=False,indent=2)+'\n')
(vis/'integrated-index.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n')
print('Integrated',len(index),'new graphics including',len(operation),'operation graphics. Remaining',len(unmapped),'articles without figures.')
