#!/usr/bin/env python3
"""Validate the operational ARR against current corpus sources, not fixed counts."""
import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re

def check(condition, message):
    if not condition:
        raise AssertionError(message)
def validate(root):
    d=json.loads((root/'_data/remediation.json').read_text())
    packages=d['packages']
    ids=[p['id'] for p in packages]
    check(len(ids)==len(set(ids)) and all(re.fullmatch(r'ARR-\d+',i) for i in ids),'invalid or duplicate package ID')
    register=root/d['sections']['12.11']['path']
    ids_in_corpus=set(re.findall(r'<a id="((?:cr|r)-[^"]+)"',register.read_text()))
    groups={'sources':r'cr-11-\d+-\d+','cross':r'cr-x\d+','r':r'r-\d+'}
    anchor=lambda v:v.lower().replace('.','-')
    for name,pattern in groups.items():
        assigned=[anchor(x) for p in packages for x in p[name]]
        expected={x for x in ids_in_corpus if re.fullmatch(pattern,x)}
        check(set(assigned)==expected,f'{name}: missing={expected-set(assigned)} unknown={set(assigned)-expected}')
        if name=='sources': check(len(assigned)==len(set(assigned)),'a primary CR assigned more than once')
    weights=d['method']['weights']
    check(len(weights)==4 and sum(weights)==100 and all(w>0 for w in weights),'invalid weights')
    order={p['id']:p['sequence'] for p in packages}
    check(set(order.values())==set(range(1,len(ids)+1)),'noncontiguous sequence')
    states={'proposed','triaged','assigned','investigation-approved','evidence-gathering','independent-verification','decision-recorded','implementation-authorized','implemented','published','deposited','monitored','retained','rejected','deferred','superseded','reopened'}
    for p in packages:
        for key in ['title','responsible','accountable','consulted','informed','verifier','requirement','acceptance','basis','evidence']:
            check(isinstance(p[key],str) and bool(p[key].strip()),f"{p['id']}: missing {key}")
        check(len(p['criteria'])==4 and all(type(v) is int and 1<=v<=5 for v in p['criteria']),f"{p['id']}: criteria")
        score=sum(w*v/5 for w,v in zip(weights,p['criteria']))
        check(abs(score-p['score'])<1e-8,f"{p['id']}: score")
        check(p['priority']==('P1' if score>=90 else 'P2' if score>=75 else 'P3' if score>=60 else 'P4'),f"{p['id']}: priority")
        check(all(x in order and order[x]<p['sequence'] for x in p['prerequisites']),f"{p['id']}: invalid dependency or cycle")
        check(p['status'] in states,f"{p['id']}: invalid state")
        if p['status'] in {'implemented','published','deposited','monitored'}:
            check(all(p.get(k) for k in ['decision','reviewer','verification','implementationPR']),f"{p['id']}: closure requires decision, independent reviewer, verification and PR")
        if p['status']=='deferred': check(p.get('reviewDate') and p.get('reopenTrigger'),f"{p['id']}: defer requires date/trigger")
        for key in ['githubIssue','implementationPR']:
            check(p[key] is None or (type(p[key]) is int and p[key]>0),f"{p['id']}: invalid {key}")
        for sid in p['sections']+[a['section'] for a in p['additional']]:
            check(sid in d['sections'],f"{p['id']}: missing subsection {sid}")
    # Validate actual topological priority queue, tie-break by stable ID.
    remaining={p['id']:p for p in packages}; done=set()
    for seq in range(1,len(ids)+1):
        eligible=[p for p in remaining.values() if set(p['prerequisites'])<=done]
        check(bool(eligible),'deadlocked dependency graph')
        next_p=min(eligible,key=lambda p:(-p['score'],p['id']))
        check(next_p['sequence']==seq,f"{next_p['id']}: sequence inconsistent with prioritization")
        done.add(next_p['id']); del remaining[next_p['id']]
    for sid,section in d['sections'].items():
        check((root/section['path']).is_file(),f'missing source subsection {sid}')
        check(section['url']=='/'+Path(section['path']).stem+'.html',f'bad URL for {sid}')
    parameter_source=(root/d['sections']['12.6']['path']).read_text()
    parameters=set(re.findall(r'^### (P-[FAOENG]\d+) ',parameter_source,re.M))
    for p in packages: check(set(p['parameters'])<=parameters,f"{p['id']}: unknown parameter")
    print(f'ARR: {len(ids)} packages, {len(ids_in_corpus)} unique source anchors, {len(parameters)} constitutive parameters; scores, state and DAG validated.')
    return packages
class IDs(HTMLParser):
    def __init__(self): super().__init__(); self.ids=set(); self.hrefs=[]
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if attrs.get('id'): self.ids.add(attrs['id'])
        if tag=='a' and attrs.get('href'): self.hrefs.append(attrs['href'])
def built_check(root,packages):
    page=root/'architectural-remediation.html'
    parser=IDs(); parser.feed(page.read_text())
    check(all(p['id'].lower() in parser.ids for p in packages),'missing rendered work package')
    for name in ['assets/css/remediation.css','assets/js/remediation.js']: check((root/name).is_file(),'missing built asset '+name)
    from urllib.parse import urlsplit,unquote
    for href in parser.hrefs:
        u=urlsplit(href)
        if u.scheme or u.netloc or not u.path: continue
        path=u.path.removeprefix('/ctpbok/').lstrip('/')
        if not path.endswith('.html'): continue
        check((root/path).is_file(),'rendered broken internal link '+href)
        if '12-11-' in path and u.fragment:
            source=IDs(); source.feed((root/path).read_text())
            check(unquote(u.fragment) in source.ids,'rendered broken source anchor '+href)
    print('Built page: package IDs, assets and internal links verified.')
if __name__=='__main__':
    ap=argparse.ArgumentParser(); ap.add_argument('--root',type=Path,default=Path('.')); ap.add_argument('--built',type=Path)
    args=ap.parse_args(); pkgs=validate(args.root)
    if args.built: built_check(args.built,pkgs)
