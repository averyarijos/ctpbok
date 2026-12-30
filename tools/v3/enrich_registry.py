#!/usr/bin/env python3
"""Add reviewed-in-draft editorial labels and candidate scholarly mappings.
No text mining output is asserted to be an executable precondition."""
import argparse,json
from pathlib import Path
a=argparse.ArgumentParser();a.add_argument('--data',type=Path,required=True);x=a.parse_args(); d=x.data
def read(f):return json.loads((d/f).read_text())
def write(f,v):(d/f).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
def tsv(f):return [l.split('\t') for l in (d/f).read_text().splitlines() if l]
components=read('components.json');domains=read('domains.json');idx=read('operation-index.json')
cs={i:(s.split(','),r) for i,s,r in tsv('component-lineage.tsv')}
os={i:s.split(',') for i,s in tsv('operation-lineage.tsv')}
vs={i:(k,a,b,c) for i,k,a,b,c in tsv('visuals/operation-concepts.tsv')}
p=read('provenance-pilot.json')
bibliography={r['id']:r for r in read('bibliography-candidates.json')+p['bibliography']}
assert set(cs)=={c['id'] for c in components} and set(os)==set(vs)=={o['id'] for o in idx}
pilot={(r['target'],r['source_id']):{k:v for k,v in r.items() if k!='target'} for r in p['annotations']}
def note(target,s,rationale):
 return pilot.get((target,s),{'source_id':s,'relation_type':'conceptual_affinity','rationale':rationale,'verification_status':'candidate'})
for c in components:
 ids,r=cs[c['id']];c['scholarly_provenance']=[note(c['id'],s,r) for s in ids];c['status']='source-extracted; comparative lineage candidate'
for q in domains:
 ids=q['component_ids']; selected=list(dict.fromkeys(s for i in ids for s in cs[i][0]))
 q['scholarly_provenance']=[note(q['id'],s,'Domain-level reference carried from related component(s): '+', '.join(i for i in ids if s in cs[i][0])+'. This is a comparative reading map, not a claim of direct intellectual influence.') for s in selected]
 q['status']='source-extracted; comparative lineage candidate'
audits=[];provenance=[]
for o in idx:
    r=read(o['path']); i=r['id']; kind,one,two,three=vs[i]; f=r['source_fields']; siblings=next(c['operation_ids'] for c in components if c['id']==r['component_id'])
    # Inputs and preconditions stay null if not formally distinguished by the author.
    # Explicit prose remains available; no inferred prerequisites are introduced.
    sem=r['semantic_metadata']
    sem.update(question_types=[{'compare':'comparative or discriminating inquiry','flow':'constructive or trace inquiry'}[kind]],applicable_objects=[one,two],
        expected_outputs=[three],output_quality_criteria=[f['output_and_quality_guidance']],
        applicability_conditions=[f['applicability_guidance']],epistemic_limitations=[f['limits_and_handoffs']],
        completion_criteria=[f['completion_check'] or f['review_and_closure']],handoff_conditions=[f['limits_and_handoffs']])
    r['status']='source-extracted; editorial focus labels and natural-language criteria added; formal input and relationship semantics require review'
    r['scholarly_provenance']=[note(i,s,f'Candidate disciplinary comparison for {r["name"]}: {one}; {two}; {three}. Component-level rationale: {cs[r["component_id"]][1]} Verify the source-specific link and limitations before release.') for s in os[i]]
    write(o['path'],r)
    audits.append({'id':i,'component_id':r['component_id'],'name':r['name'],'distinct_focus':{'object':one,'comparison_or_transformation':two,'expected_outcome':three},'purpose':f['purpose'],'input_guidance':f['input_guidance'],'procedure':r['procedure_steps'],'output_and_quality':f['output_and_quality_guidance'],'applicability':f['applicability_guidance'],'limits_and_handoffs':f['limits_and_handoffs'],'failure_modes':f['failure_modes_and_corrections'],'closure':f['completion_check'] or f['review_and_closure'],'example':f['worked_example'],'adjacent_siblings':[{'id':j,'focus':vs[j][2],'outcome':vs[j][3]} for j in siblings if j!=i],'audit_state':'source-grounded boundary record with draft distinguishing focus; cross-component redundancy, ambiguity and circularity not adjudicated'})
    provenance.extend({'target':i,**v} for v in r['scholarly_provenance'])
for x in domains+components:provenance.extend({'target':x['id'],**v} for v in x['scholarly_provenance'])
assert all(x['source_id'] in bibliography for x in provenance)
write('domains.json',domains);write('components.json',components)
write('bibliography.json',list(bibliography.values()))
write('provenance-index.json',{'status':'comparative candidate ledger; not a historical influence claim or proof of originality','annotations':provenance,'limits':'Candidate annotations need source-specific passage review. Pilot annotations have explicitly recorded verification states.'})
write('boundary-records.json',audits)
coverage=read('coverage.json')
coverage.update(candidate_lineage_targets=len(set(x['target'] for x in provenance)),candidate_bibliography_entries=len(bibliography),operation_boundary_records=len(audits),operation_visual_concepts=len(vs),semantic_metadata_draft_labels=len(audits),semantic_metadata_reviewed=0,scholarly_provenance_reviewed=0)
write('coverage.json',coverage)
print('Mapped',len(set(x['target'] for x in provenance)),'targets to',len(bibliography),'bibliography entries;',len(provenance),'relationships;',len(audits),'boundary records.')
