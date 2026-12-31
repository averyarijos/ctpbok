import {registryIds} from './workspace-registry.mjs';
import {newDocument,validateDocument,changeDocument,importDocument,entryData,identifier,bounded,enumOf,fault,WorkspaceError,TYPES,CONSTITUTION_FIELDS} from './workspace-model.mjs';
const now=()=>Date.now(), uid=()=>crypto.randomUUID();
const q=(db,s,...a)=>db.prepare(s).bind(...a);
const one=(db,s,...a)=>q(db,s,...a).first();
const rows=async(db,s,...a)=>(await q(db,s,...a).all()).results;
const run=(db,s,...a)=>q(db,s,...a).run();
const changes=x=>Number(x?.meta?.changes??x?.changes??0);
const safeJSON=(s)=>{try{return JSON.parse(s)}catch{fault(500,'Stored inquiry is unavailable.')}};
function loggedIn(u){if(!u)fault(401,'Sign in with GitHub to use Workspace.');if(u.suspended)fault(403,'Account suspended.')}
const roleSQL="CASE WHEN i.owner=? THEN 'owner' ELSE m.role END";
async function access(db,id,u){
 loggedIn(u);id=identifier(id);const r=await one(db,"SELECT i.*, "+roleSQL+" AS role,w.version,w.document FROM inquiries i LEFT JOIN workspace_members m ON m.inquiry_id=i.id AND m.user_id=? LEFT JOIN workspace_documents w ON w.inquiry_id=i.id WHERE i.id=? AND (i.owner=? OR m.user_id IS NOT NULL)",u.id,u.id,id,u.id);
 if(!r)fault(404,'Inquiry not found.');return r
}
const asText=v=>typeof v==='string'?v:v===undefined?'':JSON.stringify(v,null,2);
async function legacyDocument(db,r){
 const raw=safeJSON(r.constitution), fields={};
 for(let k of Object.keys(CONSTITUTION_FIELDS))fields[k]=asText(raw?.[k]??(k==='question'?raw?.questions:undefined));
 const d=newDocument(r.title,fields);d.status=r.status;
 const create=(x,type,title,data)=>({id:x.id,type,title,data:entryData(type,data),author:r.owner,origin:'legacy',created:(x.created??x.updated)*1000,updated:x.updated*1000});
 const legacyOps=await rows(db,'SELECT * FROM inquiry_operations WHERE inquiry_id=?',r.id),legacyEvidence=await rows(db,'SELECT * FROM inquiry_evidence WHERE inquiry_id=?',r.id),legacyArtifacts=await rows(db,'SELECT * FROM inquiry_artifacts WHERE inquiry_id=?',r.id);r.legacyCounts=[legacyOps.length,legacyEvidence.length,legacyArtifacts.length];
 for(let x of legacyOps){
   if(registryIds.has(x.operation_id))d.entries.push(create(x,'operation',x.title,{operation_id:x.operation_id,status:x.status,output:x.artifact}));
   else d.entries.push(create(x,'artifact',x.title,{body:x.artifact,format:'Legacy operation '+x.operation_id,limitations:'Identifier not in current registry; preserved as artifact.'}));
 }
 for(let x of legacyEvidence)d.entries.push(create(x,'evidence',x.claim.slice(0,200)||'Evidence',{citation:x.citation,observation:x.claim,uncertainty:x.uncertainty,warrant:x.warrant,status:x.status}));
 for(let x of legacyArtifacts){
   const type={note:'note',possibility:'possibility',decision:'decision',validation:'validation'}[x.kind]||'artifact';
   d.entries.push(create(x,type,x.title,{body:x.body,...(type==='artifact'?{format:x.kind}:{})}))
 }
 const extra=raw&&typeof raw==='object'?Object.fromEntries(Object.entries(raw).filter(([key])=>!Object.hasOwn(CONSTITUTION_FIELDS,key)&&key!=='questions')):{legacy:raw};
 if(Object.keys(extra).length)d.entries.push({id:'legacy-extra:'+r.id,type:'artifact',title:'Additional legacy constitution fields',data:entryData('artifact',{body:JSON.stringify(extra,null,2),format:'JSON'}),author:r.owner,origin:'legacy',created:r.created*1000,updated:r.updated*1000});
 return validateDocument(d,registryIds)
}
const serialize=d=>JSON.stringify(d);
async function getDoc(db,r){return r.document?safeJSON(r.document):legacyDocument(db,r)}
async function list(db,u,offset){
 return {inquiries:await rows(db,"SELECT i.id,i.title,i.status,i.updated, "+roleSQL+" AS role,coalesce(w.version,0) AS version FROM inquiries i LEFT JOIN workspace_members m ON m.inquiry_id=i.id AND m.user_id=? LEFT JOIN workspace_documents w ON w.inquiry_id=i.id WHERE i.owner=? OR m.user_id IS NOT NULL ORDER BY i.updated DESC,i.id LIMIT 51 OFFSET ?",u.id,u.id,u.id,offset),me:{id:u.id,name:u.name,login:u.login}}
}
async function details(db,r,historyOffset=0){
 const h=await rows(db,'SELECT version,editor,reason,created FROM workspace_history WHERE inquiry_id=? ORDER BY version DESC LIMIT 51 OFFSET ?',r.id,historyOffset);
 const result={id:r.id,owner:r.owner,role:r.role,version:r.version??0,document:await getDoc(db,r),history:h.slice(0,50),history_more:h.length>50,history_offset:historyOffset};
 if(r.role==='owner'){result.members=await rows(db,'SELECT m.user_id,m.role,p.login,p.name FROM workspace_members m JOIN profiles p ON p.id=m.user_id WHERE inquiry_id=? ORDER BY p.login',r.id);result.access_log=await rows(db,'SELECT actor,target,action,created FROM workspace_access_log WHERE inquiry_id=? ORDER BY created DESC LIMIT 50',r.id)}
 return result
}
async function create(db,u,d,reason){
 validateDocument(d,registryIds);let id=uid(),t=now();
 await db.batch([q(db,'INSERT INTO inquiries(id,owner,title,constitution,status,created,updated) VALUES(?,?,?,?,?,?,?)',id,u.id,d.title,JSON.stringify(d.constitution),d.status,Math.floor(t/1000),Math.floor(t/1000)),q(db,'INSERT INTO workspace_documents(inquiry_id,version,document,last_editor,reason,updated) VALUES(?,?,?,?,?,?)',id,1,serialize(d),u.id,reason,t)]);
 return {id,version:1}
}
const permission="EXISTS(SELECT 1 FROM inquiries i LEFT JOIN workspace_members m ON m.inquiry_id=i.id AND m.user_id=? WHERE i.id=workspace_documents.inquiry_id AND (i.owner=? OR m.role=?))";
async function save(db,r,u,baseVersion,d,reason){
 const t=now();let result;
 if(r.version===null||r.version===undefined){
   // No legacy collaborator can exist before promotion. INSERT OR IGNORE resolves competing first writes.
   if(r.role!=='owner')fault(403,'Only the owner may upgrade a legacy inquiry.');
   result=await run(db,'INSERT OR IGNORE INTO workspace_documents(inquiry_id,version,document,last_editor,reason,updated) SELECT id,1,?,?,?,? FROM inquiries WHERE id=? AND owner=? AND title=? AND constitution=? AND status=? AND (SELECT count(*) FROM inquiry_operations WHERE inquiry_id=inquiries.id)=? AND (SELECT count(*) FROM inquiry_evidence WHERE inquiry_id=inquiries.id)=? AND (SELECT count(*) FROM inquiry_artifacts WHERE inquiry_id=inquiries.id)=?',serialize(d),u.id,reason,t,r.id,u.id,r.title,r.constitution,r.status,...r.legacyCounts)
 }else{
   result=await run(db,'UPDATE workspace_documents SET version=version+1,document=?,last_editor=?,reason=?,updated=? WHERE inquiry_id=? AND version=? AND '+permission,serialize(d),u.id,reason,t,r.id,baseVersion,u.id,u.id,r.role)
 }
 if(!changes(result))fault(409,'Inquiry changed or access was removed. Reload before retrying; unsaved input is not overwritten.');
 return {id:r.id,version:baseVersion+1}
}
async function membership(db,r,u,b){
 if(r.role!=='owner')fault(403,'Only the owner can manage collaborators.');
 if(!r.version)fault(409,'Save this legacy inquiry once before sharing.');
 const target=identifier(b.user_id);if(target===u.id)fault(400,'Owner access cannot be changed.');
 if(b.action==='invite'){
   const role=enumOf(b.role,['editor','reviewer','viewer']);
   if(!await one(db,'SELECT id FROM profiles WHERE id=? AND suspended=0',target))fault(404,'No eligible registered profile for this ID.');
   const n=await one(db,'SELECT count(*) AS n FROM workspace_members WHERE inquiry_id=?',r.id);if(n.n>=25&&!await one(db,'SELECT 1 FROM workspace_members WHERE inquiry_id=? AND user_id=?',r.id,target))fault(409,'Collaborator limit reached.');
   await db.batch([q(db,'INSERT INTO workspace_members(inquiry_id,user_id,role,invited_by,created) VALUES(?,?,?,?,?) ON CONFLICT(inquiry_id,user_id) DO UPDATE SET role=excluded.role,invited_by=excluded.invited_by,created=excluded.created',r.id,target,role,u.id,now()),q(db,'INSERT INTO workspace_access_log VALUES(?,?,?,?,?,?)',uid(),r.id,u.id,target,role,now())])
 }else{
   if(!await one(db,'SELECT 1 FROM workspace_members WHERE inquiry_id=? AND user_id=?',r.id,target))fault(404,'Collaborator not found.');
   await db.batch([q(db,'DELETE FROM workspace_members WHERE inquiry_id=? AND user_id=?',r.id,target),q(db,'INSERT INTO workspace_access_log VALUES(?,?,?,?,?,?)',uid(),r.id,u.id,target,'revoked',now())])
 }
 return {ok:true}
}
export async function workspaceRead(db,u,url){
 loggedIn(u);const id=url.searchParams.get('id');
 if(!id){const offset=Number(url.searchParams.get('offset')||0);if(!Number.isSafeInteger(offset)||offset<0||offset>10000)fault(400,'Invalid offset.');const r=await list(db,u,offset);return {...r,inquiries:r.inquiries.slice(0,50),more:r.inquiries.length>50,offset}}
 const r=await access(db,id,u);
 if(url.searchParams.has('version')){const v=Number(url.searchParams.get('version'));if(!Number.isSafeInteger(v)||v<1)fault(400,'Invalid version.');const h=await one(db,'SELECT * FROM workspace_history WHERE inquiry_id=? AND version=?',r.id,v);if(!h)fault(404,'Version not found.');return {...h,document:safeJSON(h.document)}}
 if(url.searchParams.has('export')){
   const detail=await details(db,r);return {format:'ctpbok-inquiry-package',schema:1,exported:now(),id:r.id,version:detail.version,document:detail.document,history:detail.history,legacy_history:r.role==='owner'?await rows(db,'SELECT * FROM inquiry_revisions WHERE inquiry_id=? ORDER BY created DESC LIMIT 50',r.id):[]}
 }
 const hOffset=Number(url.searchParams.get('history_offset')||0);if(!Number.isSafeInteger(hOffset)||hOffset<0||hOffset>10000)fault(400,'Invalid history offset.');return details(db,r,hOffset)
}
export async function workspaceCommand(db,u,b){
 loggedIn(u);if(!b||typeof b!=='object'||Array.isArray(b))fault(400,'Invalid body.');
 const action=bounded(b.action,40,1);
 if(action==='create')return create(db,u,newDocument(b.title,b.constitution),'Inquiry created');
 if(action==='import'){if(b.package?.format!=='ctpbok-inquiry-package'||b.package.schema!==1)fault(400,'Unsupported inquiry package format.');return create(db,u,importDocument(b.package.document,u.id,registryIds),'Imported: attribution reset; original package remains external')}
 const r=await access(db,b.id,u);
 if(action==='invite'||action==='revoke')return membership(db,r,u,b);
 const d=await getDoc(db,r);
 if(action==='duplicate')return create(db,u,importDocument({...d,title:bounded(b.title||d.title+' (copy)',160,1)},u.id,registryIds),'Duplicated from inquiry '+r.id);
 if(!Number.isSafeInteger(b.base_version)||b.base_version!==(r.version??0))fault(409,'Inquiry changed. Reload before retrying; unsaved input is not overwritten.');
 if(action==='restore'){if(!Number.isSafeInteger(b.restore_version)||b.restore_version<1)fault(400,'Invalid restore version.');const h=await one(db,'SELECT document FROM workspace_history WHERE inquiry_id=? AND version=?',r.id,b.restore_version);if(!h)fault(404,'Version not found.');b={...b,snapshot:safeJSON(h.document)}}
 const next=changeDocument(d,b,u.id,r.role,registryIds,now(),uid);
 return save(db,r,u,b.base_version,next,bounded(b.reason||action,600,1))
}
// Worker imports this class so errors are safely rendered through the existing JSON envelope.
export {WorkspaceError};
