// Workspace representation is an implementation proposal, not corpus semantics.
export const SCHEMA_VERSION=1;
export const ROLES=['owner','editor','reviewer','viewer'];
export const STATES=['active','archived','closed'];
export const OP_STATES=['selected','running','completed','skipped','discontinued'];
export const EVIDENCE_STATES=['unverified','reviewed','verified','contradicted'];
export const RELATIONS=['supports','contradicts','depends on','informs','derived from','qualifies','alternative to','responds to','supersedes','related to'];
export const CONSTITUTION_FIELDS={
 question:'Research question',problem:'Problem / discrepancy',objectives:'Objectives',boundaries:'Boundaries and levels',
 assumptions:'Assumptions',constraints:'Constraints and resources',stakeholders:'Stakeholders and standpoint',
 uncertainty:'Decisive uncertainty',hypotheses:'Competing hypotheses',closure:'Provisional closure / reopening trigger'
};
// Optional entries; no form completion certifies truth, warrant, or validity.
export const TYPES={
 operation:{label:'Operation execution',fields:{operation_id:'Registry ID',justification:'Why select this operation?',input:'Inputs and assumptions',process:'Work performed',output:'Output / artifact',limitations:'Limitations and handoff',status:'Execution status'}},
 evidence:{label:'Evidence',fields:{citation:'Source / citation',observation:'Observation or claim',provenance:'Provenance / collection conditions',uncertainty:'Uncertainty / contradictions',warrant:'Warrant / scope',status:'Review status'}},
 note:{label:'Notebook entry',fields:{body:'Notes / hypotheses / reflection',limitations:'Open questions'}},
 concept:{label:'Concept',fields:{body:'Definition / meaning',scope:'Boundaries / context'}},
 possibility:{label:'Alternative',fields:{body:'Alternative / counterfactual',conditions:'Conditions of realization',constraints:'Constraints / dependencies',feasibility:'Feasibility and viability',uncertainty:'Uncertainty / trade-offs'}},
 criterion:{label:'Decision criterion',fields:{body:'Criterion and rationale',threshold:'Threshold / direction',weight:'Weight (optional)',normative:'Normative standing and trade-offs'}},
 evaluation:{label:'Alternative evaluation',fields:{alternative:'Alternative entry ID',criterion:'Criterion entry ID',rating:'Assessment / score',body:'Rationale, evidence and uncertainty'}},
 decision:{label:'Judgment',fields:{body:'Provisional judgment',alternatives:'Competing judgments',tradeoffs:'Trade-offs and non-tradeable constraints',reopening:'Reopening conditions'}},
 conclusion:{label:'Conclusion',fields:{body:'Claim / conclusion',warrant:'Scope and evidential warrant',limitations:'Limits, dissent and uncertainty'}},
 validation:{label:'Validation or adversarial review',fields:{body:'Test / criticism',method:'Method and acceptance criteria',result:'Result / omissions / counterexamples',limitations:'Remaining uncertainty and reopen trigger'}},
 artifact:{label:'Artifact',fields:{body:'Artifact content',format:'Format / source',limitations:'Provenance / revision notes'}},
 comment:{label:'Comment or independent contribution',fields:{body:'Contribution / comment',stance:'Standpoint / dissent / review recommendation'}},
 ai:{label:'AI artifact (unreviewed by default)',fields:{body:'Imported AI output',model:'Model / provider (if known)',prompt:'Prompt or context provenance',review:'Human review findings',status:'Review status'}},
 issue:{label:'Architectural finding',fields:{body:'Problem / criticism',source:'Authoritative section URL',proposal:'Proposed investigation or remediation',limitations:'Evidence, uncertainty and counterarguments'}}
};
export class WorkspaceError extends Error{constructor(status,message){super(message);this.status=status}}
export const fault=(status,message)=>{throw new WorkspaceError(status,message)};
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const allowedKeys=(o,keys)=>Object.keys(o).every(k=>keys.includes(k));
export function bounded(v,max=12000,min=0){if(typeof v!=='string'||v.length>max||v.trim().length<min||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(v))fault(400,'Invalid or oversized text field.');return v.trim()}
export function enumOf(v,options){if(!options.includes(v))fault(400,'Invalid selection.');return v}
export function identifier(v){if(typeof v!=='string'||! /^[A-Za-z0-9._:-]{1,80}$/.test(v))fault(400,'Invalid identifier.');return v}
export function constitution(v={}){if(!plain(v)||!allowedKeys(v,Object.keys(CONSTITUTION_FIELDS)))fault(400,'Invalid constitution fields.');return Object.fromEntries(Object.keys(CONSTITUTION_FIELDS).map(k=>[k,bounded(v[k]??'',5000)]))}
export function entryData(type,v){if(!plain(v)||!allowedKeys(v,Object.keys(TYPES[type].fields)))fault(400,'Invalid entry fields.');let d=Object.fromEntries(Object.keys(TYPES[type].fields).map(k=>[k,bounded(v[k]??'',12000)]));if(type==='operation'){if(!/^([1-8])\.[1-9][0-9]?\.[1-3]$/.test(d.operation_id))fault(400,'Invalid CTPBOK operation ID.');d.status=enumOf(d.status||'selected',OP_STATES)}if(type==='evidence')d.status=enumOf(d.status||'unverified',EVIDENCE_STATES);if(type==='ai')d.status=enumOf(d.status||'unreviewed',['unreviewed','reviewed','rejected']);return d}
export function newDocument(title,initial={}){return {schema:SCHEMA_VERSION,corpus:'CTPBOK v3.0 web edition; development registry from 2.0 baseline',title:bounded(title,160,1),constitution:constitution(initial),status:'active',entries:[],links:[]}}
export function validateDocument(d,registry){if(!plain(d)||!allowedKeys(d,['schema','corpus','title','constitution','status','entries','links'])||d.schema!==SCHEMA_VERSION||!Array.isArray(d.entries)||!Array.isArray(d.links)||d.entries.length>250||d.links.length>600)fault(400,'Invalid inquiry package or capacity exceeded.');bounded(d.corpus,300,1);bounded(d.title,160,1);constitution(d.constitution);enumOf(d.status,STATES);let ids=new Set();for(let x of d.entries){if(!plain(x)||!allowedKeys(x,['id','type','title','data','author','origin','created','updated']))fault(400,'Invalid entry.');identifier(x.id);if(ids.has(x.id))fault(400,'Duplicate entry ID.');ids.add(x.id);enumOf(x.type,Object.keys(TYPES));bounded(x.title,200,1);entryData(x.type,x.data);identifier(x.author);enumOf(x.origin,['human','ai','imported','legacy']);if(x.type==='operation'&&!registry.has(x.data.operation_id))fault(400,'Operation not in the pinned CTPBOK registry.');if(!Number.isSafeInteger(x.created)||!Number.isSafeInteger(x.updated)||x.created<0||x.updated<x.created)fault(400,'Invalid record timestamps.')}
for(let x of d.entries){if(x.type==='evaluation'){const alt=d.entries.find(e=>e.id===x.data.alternative),crit=d.entries.find(e=>e.id===x.data.criterion);if(!alt||alt.type!=='possibility'||!crit||crit.type!=='criterion')fault(400,'Evaluation requires an existing alternative and criterion.')}}let linkIds=new Set();for(let l of d.links){if(!plain(l)||!allowedKeys(l,['id','from','to','relation','description']))fault(400,'Invalid link.');identifier(l.id);if(linkIds.has(l.id))fault(400,'Duplicate link ID.');linkIds.add(l.id);if(!ids.has(l.from)||!ids.has(l.to)||l.from===l.to)fault(400,'Link endpoints must be distinct entries in this inquiry.');enumOf(l.relation,RELATIONS);bounded(l.description,1000)}
if(new TextEncoder().encode(JSON.stringify(d)).length>512000)fault(413,'Inquiry document exceeds 512 KB. Export or split the inquiry.');return d}
export function changeDocument(d,b,actor,role,registry,now=Date.now(),uuid=()=>crypto.randomUUID()){
 const action=b.action;
 const canEdit=role==='owner'||role==='editor';
 if(!canEdit&&role!=='reviewer')fault(403,'This inquiry is read-only.');
 const next=structuredClone(d);
 if(action==='constitution'){if(!canEdit)fault(403,'Editor access required.');next.title=bounded(b.title,160,1);next.constitution=constitution(b.constitution);next.status=enumOf(b.status,STATES)}
 else if(action==='entry-add'){
   let type=enumOf(b.type,Object.keys(TYPES));if(!canEdit&&!['comment','validation'].includes(type))fault(403,'Reviewer may add comments and validation findings only.');
   next.entries.push({id:uuid(),type,title:bounded(b.title,200,1),data:entryData(type,b.data),author:actor,origin:type==='ai'?'ai':'human',created:now,updated:now});
 }else if(action==='entry-update'){
   let e=next.entries.find(x=>x.id===b.entry_id);if(!e)fault(404,'Entry not found.');if(!canEdit&&(!['comment','validation'].includes(e.type)||e.author!==actor))fault(403,'Reviewer may edit only their own comments and findings.');e.title=bounded(b.title,200,1);e.data=entryData(e.type,b.data);e.updated=now;
 }else if(action==='entry-remove'){
   let e=next.entries.find(x=>x.id===b.entry_id);if(!e)fault(404,'Entry not found.');if(!canEdit&&(!['comment','validation'].includes(e.type)||e.author!==actor))fault(403,'Cannot remove this entry.');
   if(next.entries.some(x=>x.type==='evaluation'&&(x.data.alternative===e.id||x.data.criterion===e.id)))fault(409,'Remove dependent evaluations first.');
   next.entries=next.entries.filter(x=>x.id!==e.id);next.links=next.links.filter(l=>l.from!==e.id&&l.to!==e.id);
 }else if(action==='link-add'){if(!canEdit)fault(403,'Editor access required.');let l={id:uuid(),from:identifier(b.from),to:identifier(b.to),relation:enumOf(b.relation,RELATIONS),description:bounded(b.description??'',1000)};if(next.links.some(x=>x.from===l.from&&x.to===l.to&&x.relation===l.relation))fault(409,'This relation already exists.');next.links.push(l)}
 else if(action==='link-remove'){if(!canEdit)fault(403,'Editor access required.');if(!next.links.some(x=>x.id===b.link_id))fault(404,'Link not found.');next.links=next.links.filter(x=>x.id!==b.link_id)}
 else if(action==='restore'){if(role!=='owner')fault(403,'Only the inquiry owner can restore a version.');return validateDocument(structuredClone(b.snapshot),registry)}
 else fault(400,'Unknown workspace command.');
 return validateDocument(next,registry)
}
export function importDocument(input,actor,registry,now=Date.now(),uuid=()=>crypto.randomUUID()){
 const d=validateDocument(input,registry);const entries=new Map(d.entries.map(x=>[x.id,uuid()]));let next=structuredClone(d);next.title=bounded(d.title,160,1);next.status='active';next.entries=next.entries.map(x=>({...x,id:entries.get(x.id),data:x.type==='evaluation'?{...x.data,alternative:entries.get(x.data.alternative),criterion:entries.get(x.data.criterion)}:x.data,author:actor,origin:x.origin==='ai'?'ai':'imported',created:now,updated:now}));next.links=next.links.map(x=>({...x,id:uuid(),from:entries.get(x.from),to:entries.get(x.to)}));return validateDocument(next,registry)
}
