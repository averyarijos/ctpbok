#!/usr/bin/env python3
"""Generate assets/data/network.json for the Network Analysis tab.

Reproducible from the corpus: traditions registry, Section 12 adjudication
pages (parameter/architecture/component links and §10 dispositions),
12.6 parameter headings, 12.7 architecture headings, and the 12.11
register (CR / CR-X / R entries). No hand-maintained graph data.

Usage: python3 tools/build_network_data.py
"""
import json, re, os
from collections import Counter, defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
S12 = 'pages/12-0-constitutive-reconfiguration-and-meta-methodological-adjudication'
DISP = ['retain', 'clarify', 'refine', 'extend', 'substitute', 'restructure',
        'remove', 'defer', 'reject', 'investigate further']
OUTCOME = {'retain': 'retention', 'clarify': 'revision', 'refine': 'revision',
           'extend': 'revision', 'substitute': 'revision', 'restructure': 'revision',
           'remove': 'revision', 'defer': 'supersession', 'reject': 'revision',
           'investigate further': 'undecided'}

def kslug(t):
    t = re.sub(r'[^a-z0-9 -]', '', t.lower())
    return re.sub(r'\s+', '-', t.strip())

trad = json.load(open('assets/data/traditions.json'))
sections = json.load(open('assets/data/sections.json'))
schools = json.load(open('assets/data/schools.json'))
sec_by_url = {s['url'].split('#')[0]: s for s in sections
              if re.match(r'(?:[1-9]|10)\.\d+$', s['id'])}

nodes, edges = {}, []
def node(id_, type_, label, url, **attrs):
    if id_ not in nodes:
        nodes[id_] = {'id': id_, 'type': type_, 'label': label, 'url': url, **attrs}
    return nodes[id_]
def edge(source, target, type_, **attrs):
    edges.append({'source': source, 'target': target, 'type': type_, **attrs})

# fields + schools
for f in trad['fields']:
    node(f"field:{f['id']}", 'field', f"{f['id']} {f['name']}", f['url'])
school_url = {s['name']: s['url'] for s in schools}
for name, url in school_url.items():
    node(f"school:{name}", 'school', name, url)

# parameters from 12.6 headings
p126 = open(f'{S12}/12-6-constitutive-parameter-analysis.md').read()
params = {}
for m in re.finditer(r'^### (P-[FAOENG]\d) (.+)$', p126, re.M):
    pid, title = m.group(1), m.group(2).strip()
    group = {'F': 'foundational', 'A': 'architectural', 'O': 'operational',
             'E': 'evaluative', 'N': 'normative', 'G': 'governance'}[pid[2]]
    anchor = kslug(f'{pid} {title}')
    params[anchor] = pid
    node(f'parameter:{pid}', 'parameter', f'{pid} {title}',
         f'12-6-constitutive-parameter-analysis.html#{anchor}', group=group)

# architectures from 12.7 headings
p127 = open(f'{S12}/12-7-alternative-methodological-architectures.md').read()
archs = {}
for m in re.finditer(r'^## Architecture ([A-G]): (.+)$', p127, re.M):
    letter, title = m.group(1), m.group(2).strip()
    anchor = kslug(f'Architecture {letter}: {title}')
    archs[anchor] = letter
    node(f'architecture:{letter}', 'architecture', f'Architecture {letter}: {title}',
         f'12-7-alternative-methodological-architectures.html#{anchor}')

# traditions + adjudications + register CR entries
disp_counter, class_counter = Counter(), Counter()
param_targets = Counter()
for t in trad['traditions']:
    tid = f"tradition:{t['id']}"
    node(tid, 'tradition', f"{t['id']} {t['name']}", t['url'],
         field=t['field_id'], adjudication_url=t['adjudication_url'])
    edge(tid, f"field:{t['field_id']}", 'member-of-field')
    for s in t['schools']:
        if f'school:{s}' in nodes:
            edge(tid, f'school:{s}', 'member-of-school')
    body = open(f"{S12}/adjudication-{t['slug']}.md").read()
    # classification (section 4)
    sec4 = body.split('## 4. Classification of the criticism')[-1].split('## 5.')[0]
    bold4 = ' '.join(re.findall(r'\*\*([^*]+)\*\*', sec4)).lower()
    classes = [c for c in ['genuine deficiency', 'contextual limitation', 'incompatibility',
                           'redundancy', 'unresolved'] if c in bold4]
    for c in classes: class_counter[c] += 1
    # dispositions (section 10, before References)
    sec10 = body.split('## 10. Provisional disposition')[-1].split('## References')[0]
    first10 = sec10.strip().split('\n\n')[0]
    bold10 = ' '.join(re.findall(r'\*\*([^*]+)\*\*', first10)).lower()
    disps = [d for d in DISP if re.search(r'\b' + re.escape(d) + r'\b', bold10)]
    for d in disps: disp_counter[d] += 1
    outcomes = sorted({OUTCOME[d] for d in disps})
    nodes[tid]['classification'] = classes
    nodes[tid]['dispositions'] = disps
    nodes[tid]['outcomes'] = outcomes
    # register entry node
    rid = f"register:{t['register_id']}"
    node(rid, 'register', t['register_id'],
         '12-11-constitutive-revision-register-and-architectural-traceability.html#'
         + t['register_id'].lower().replace('.', '-'),
         status='proposed', dispositions=disps, outcomes=outcomes, field=t['field_id'])
    edge(tid, rid, 'originates-register-entry')
    # parameters targeted
    seen_params = set()
    for anchor in re.findall(r'12-6-constitutive-parameter-analysis\.html#([a-z0-9-]+)', body):
        pid = params.get(anchor)
        if pid and pid not in seen_params:
            seen_params.add(pid)
            edge(tid, f'parameter:{pid}', 'criticizes-parameter')
            edge(rid, f'parameter:{pid}', 'register-affects-parameter')
            param_targets[pid] += 1
    # architectures proposed
    seen_arch = set()
    for anchor in re.findall(r'12-7-alternative-methodological-architectures\.html#([a-z0-9-]+)', body):
        letter = archs.get(anchor)
        if letter and letter not in seen_arch:
            seen_arch.add(letter)
            edge(rid, f'architecture:{letter}', 'register-proposes-architecture')
    # components implicated (explicit links to §§1-10 component pages)
    seen_comp = set()
    for url in re.findall(r'\]\(([a-z0-9-]+\.html)(?:#[a-z0-9-]+)?\)', body):
        s = sec_by_url.get(url)
        if s and s['id'] not in seen_comp and '.' in s['id'] and not s['id'].endswith('.0'):
            seen_comp.add(s['id'])
            node(f"component:{s['id']}", 'component', s['title'], s['url'])
            edge(tid, f"component:{s['id']}", 'implicates-component')

# cross-cutting + R register entries from 12.11
reg = open(f'{S12}/12-11-constitutive-revision-register-and-architectural-traceability.md').read()
for m in re.finditer(r'<a id="(cr-x\d+)"></a>\s*\|?\s*(CR-X\d+)[:\s—-]*([^|\n]*)', reg):
    anchor, cid, title = m.group(1), m.group(2), m.group(3).strip(' *')
    node(f'register:{cid}', 'register', f'{cid} {title}'[:90],
         f'12-11-constitutive-revision-register-and-architectural-traceability.html#{anchor}',
         status='proposed', cross_cutting=True)
for m in re.finditer(r'<a id="(r-\d\d)"></a>', reg):
    rid = 'R-' + m.group(1).split('-')[1]
    node(f'register:{rid}', 'register', f'{rid} (§11.12 item)',
         f'12-11-constitutive-revision-register-and-architectural-traceability.html#{m.group(1)}',
         status='proposed', from_11_12=True)

# convergence: traditions sharing a targeted parameter (derived, for stats)
param_traditions = defaultdict(set)
for e in edges:
    if e['type'] == 'criticizes-parameter':
        param_traditions[e['target']].add(e['source'])
converging = set()
for pid, ts in param_traditions.items():
    if len(ts) >= 3:
        converging |= ts
all_traditions = {n for n in nodes if n.startswith('tradition:')}
stats = {
    'node_counts': dict(Counter(n['type'] for n in nodes.values())),
    'edge_counts': dict(Counter(e['type'] for e in edges)),
    'most_targeted_parameters': [
        {'parameter': pid, 'traditions': c,
         'label': nodes[f'parameter:{pid}']['label']}
        for pid, c in param_targets.most_common(12)],
    'untargeted_parameters': [pid for pid in
        [n['id'].split(':')[1] for n in nodes.values() if n['type'] == 'parameter']
        if param_targets[pid] == 0],
    'disposition_distribution': dict(disp_counter),
    'classification_distribution': dict(class_counter),
    'traditions_converging_on_shared_parameters': len(converging),
    'traditions_standing_alone': len(all_traditions - converging),
    'register_by_status': dict(Counter(
        n.get('status', 'proposed') for n in nodes.values() if n['type'] == 'register')),
}
out = {'generated_by': 'tools/build_network_data.py',
       'source': 'CTPBOK corpus: traditions registry, Section 12 adjudications, 12.6, 12.7, 12.11',
       'nodes': sorted(nodes.values(), key=lambda n: (n['type'], n['label'])),
       'edges': edges, 'stats': stats}
with open('assets/data/network.json', 'w') as fh:
    json.dump(out, fh, indent=1)
print(json.dumps(stats, indent=1))
print('nodes', len(nodes), 'edges', len(edges))
