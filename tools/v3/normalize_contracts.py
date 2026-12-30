#!/usr/bin/env python3
"""Normalize natural-language operation contracts; represent context-dependent links,
not automatic execution rules. Null continues to mean unestablished."""
import argparse,json,re
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--data',type=Path,required=True);x=a.parse_args();d=x.data
def read(f):return json.loads((d/f).read_text())
def write(f,v):(d/f).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
inp={i:v.split(';') for i,v in (l.split('\t') for l in (d/'operation-inputs.tsv').read_text().splitlines() if l)}
types={
 '1.1':'ontological','1.2':'epistemic','1.3':'material-capacity','1.4':'methodological-comparison','1.5':'normative','1.6':'technical-normative','1.7':'epistemic','1.8':'situated-epistemic',
 '2.1':'problem-formulation','2.2':'conceptual','2.3':'scope','2.4':'level-of-abstraction','2.5':'interpretive','2.6':'question-classification','2.7':'abstraction','2.8':'representation',
 '3.1':'structural','3.2':'functional','3.3':'mechanistic','3.4':'material-capacity','3.5':'relational-systemic','3.6':'causal','3.7':'temporal','3.8':'historical','3.9':'institutional-strategic','3.10':'experiential-interpretive',
 '4.1':'assumption-test','4.2':'constitutive-critique','4.3':'failure-constraint','4.4':'power-dependence','4.5':'normative-critique','4.6':'adversarial-test','4.7':'objective-formation',
 '5.1':'alternative-generation','5.2':'counterfactual','5.3':'parameter-variation','5.4':'functional-equivalence','5.5':'architectural-design','5.6':'modal-feasibility','5.7':'creative-discovery',
 '6.1':'evidential-judgment','6.2':'comparative-judgment','6.3':'normative-criteria','6.4':'collective-choice','6.5':'feasibility-viability','6.6':'trade-off','6.7':'distributional','6.8':'epistemic-adjudication','6.9':'uncertainty','6.10':'metaethical',
 '7.1':'practical-commitment','7.2':'capability-development','7.3':'transition','7.4':'adaptive-reproduction','7.5':'experimental-learning',
 '8.1':'method-selection','8.2':'integration','8.3':'method-conflict','8.4':'synthesis-closure','8.5':'reflexivity','8.6':'collective-inquiry','8.7':'interoperability','8.8':'method-economy','8.9':'method-validation'}
idx=read('operation-index.json'); ids={o['id'] for o in idx};assert set(inp)==ids
links=[]
for line in (d/'typed-relationships.tsv').read_text().splitlines():
 a,b,k,cond=line.split('\t');assert a in ids and b in ids and a!=b
 links.append({'from':a,'to':b,'type':k,'condition':cond,'status':'editorial contextual relationship; not prerequisite','basis':'adjacent-boundaries.md or documented source-field relationship'})
assert len({(e['from'],e['to'],e['type']) for e in links})==len(links)
schema=read('operation.schema.json')
schema['properties']['contract_review']={'type':'object','required':['input_classification','criteria_form','execution_status'],'additionalProperties':False,'properties':{'input_classification':{'const':'provisional information slots; missing evidence must remain explicit'},'criteria_form':{'const':'natural-language guidance; not machine predicates'},'execution_status':{'const':'not an executable operation'}}}
schema['required']=list(dict.fromkeys(schema['required']+['contract_review']))
write('operation.schema.json',schema)
for index in idx:
 r=read(index['path']);i=r['id'];f=r['source_fields'];sem=r['semantic_metadata']
 comp=r['component_id'];sem['question_types']=list(dict.fromkeys([types[comp],*sem['question_types']]))
 sem['required_inputs']=inp[i]
 sem['optional_inputs']=None # no unsupported claim about which contextual evidence is optional
 sem['preconditions']=[f['applicability_guidance']] # natural language, context-sensitive applicability, not a run gate
 sem['exclusion_conditions']=[f['limits_and_handoffs']]
 sem['complementary_operations']=[e['to'] for e in links if e['from']==i and e['type']=='complements']+[e['from'] for e in links if e['to']==i and e['type']=='complements']
 # No operation dependencies or alternatives are mechanically asserted.
 sem['dependencies']=None;sem['alternative_operations']=None
 sem['handoff_conditions']=[f['limits_and_handoffs']]+[f'{e["to"]}: {e["condition"]}' for e in links if e['from']==i and e['type'] in ('may_handoff_to','reuses_output_of')]
 closure=f['review_and_closure']
 phrases=[v.strip() for v in re.split(r'(?<=[.!?])\s+',closure) if re.search(r'\b(reopen|reopening|resume|revisit)\b',v,re.I)]
 sem['reopening_conditions']=phrases or None
 r['contract_review']={'input_classification':'provisional information slots; missing evidence must remain explicit','criteria_form':'natural-language guidance; not machine predicates','execution_status':'not an executable operation'}
 r['status']='draft normalized natural-language contract; formal semantics and author review pending'
 write(index['path'],r)
g=read('relationships.json');g['edges']=[e for e in g['edges'] if e['type'] in ('contains','candidate_reference')]+links
g['edge_type_definitions']={'contains':'architectural containment','candidate_reference':'lexically detected reference, not adjudicated','complements':'contextual functional complement, symmetric','may_handoff_to':'conditional passage of output or inquiry to another operation','reuses_output_of':'conditionally reuse sufficient existing record'}
write('relationships.json',g)
terms=read('terminology.json'); labels={t['preferred_label'].casefold():t['id'] for t in terms}
for t in terms:
 t['see_also_ids']=[labels[s.casefold()] for s in t['see_also_labels']]
 t['aliases']=None
 t['status']='source-extracted; exact glossary relations resolved; alias and definition audit pending'
write('terminology.json',terms)
print(len(idx),'normalized draft contracts;',len(links),'typed context-dependent edges;',len(terms),'resolved glossary entries.')
