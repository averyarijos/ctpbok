// Reproducibly transform pinned repository draft operation records, not AI-inferred semantics.
import fs from 'node:fs';
import {TYPES,CONSTITUTION_FIELDS,RELATIONS,STATES,OP_STATES,EVIDENCE_STATES} from './src/workspace-model.mjs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const source=path.resolve(here,'../../data/v3.0-dev/operations'),out=path.join(here,'public/workspace/registry');
const records=fs.readdirSync(source).filter(x=>x.endsWith('.json')).sort().map(x=>JSON.parse(fs.readFileSync(path.join(source,x),'utf8')));
if(records.length!==143||new Set(records.map(x=>x.id)).size!==143||new Set(records.map(x=>x.component_id)).size!==64||new Set(records.map(x=>x.domain_id)).size!==8)throw new Error('Corpus baseline has changed; reconcile counts/version before generating');
fs.mkdirSync(out,{recursive:true});
for(let i=1;i<=8;i++){
 const rows=records.filter(x=>x.domain_id===i+'.0').map(x=>{const f=x.source_fields,m=x.semantic_metadata;return {id:x.id,name:x.name,domain:x.domain_id,component:x.component_id,source:x.source,status:x.status,definition:f.definition,purpose:f.purpose,applicability:f.applicability_guidance,inputs:f.input_guidance,procedure:f.procedure_guidance,tools:f.tools_and_techniques,outputs:f.output_and_quality_guidance,limits:f.limits_and_handoffs,failure_modes:f.failure_modes_and_corrections,closure:f.review_and_closure,completion:f.completion_check,relationships:{dependencies:m.dependencies,complementary:m.complementary_operations,alternatives:m.alternative_operations},input_slots:m.required_inputs,expected_outputs:m.expected_outputs}});
 fs.writeFileSync(path.join(out,'domain-'+i+'.json'),JSON.stringify(rows))
}
fs.writeFileSync(path.join(here,'src/workspace-registry.mjs'),'export const registryIds = new Set('+JSON.stringify(records.map(x=>x.id).sort())+');\n');
fs.writeFileSync(path.join(here,'public/workspace/schema.json'),JSON.stringify({TYPES,CONSTITUTION_FIELDS,RELATIONS,STATES,OP_STATES,EVIDENCE_STATES}));
console.log('143 operations; 64 components; 8 domains. Existing source and provisional metadata preserved.');
