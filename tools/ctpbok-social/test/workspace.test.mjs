import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker,{digest,MODERATOR_ID} from '../src/worker.mjs';
import {registryIds} from '../src/workspace-registry.mjs';
import {newDocument,validateDocument,changeDocument,importDocument,WorkspaceError} from '../src/workspace-model.mjs';
const origin='https://test.ctpbok.org';
const ids=['1','2','3',MODERATOR_ID];
const tokens=Object.fromEntries(ids.map((x,i)=>[x,String.fromCharCode(97+i).repeat(43)]));
export function dbAdapter(sql=new DatabaseSync(':memory:')){
 for(const name of ['0001_initial','0002_workspace','0003_workspace_documents'])sql.exec(readFileSync(new URL('../migrations/'+name+'.sql',import.meta.url),'utf8'));
 return {sql,prepare(s){return {bind(...a){return {first:async()=>sql.prepare(s).get(...a)||null,all:async()=>({results:sql.prepare(s).all(...a)}),run:async()=>sql.prepare(s).run(...a)}}}},async batch(statements){sql.exec('BEGIN');try{const a=[];for(let s of statements)a.push(await s.run());sql.exec('COMMIT');return a}catch(e){sql.exec('ROLLBACK');throw e}}}
}
export async function setup(DB=dbAdapter()){
 for(const id of ids){DB.sql.prepare('INSERT INTO profiles(id,login,name,created_at) VALUES(?,?,?,?)').run(id,'user'+id,'User '+id,1);DB.sql.prepare('INSERT INTO sessions VALUES(?,?,?)').run(await digest(tokens[id]),id,Math.floor(Date.now()/1000)+3600)}return DB
}
async function fixture(){
 const DB=await setup(),env={DB,APP_ORIGIN:origin,ASSETS:{fetch:()=>new Response('asset')}};
 async function req(id,path='/api/workspace',body,extra={}){
  let headers={...(id?{Cookie:'__Host-session='+tokens[id]}:{}),...(body?{Origin:origin,'Content-Type':'application/json'}:{}),...extra};
  const r=await worker.fetch(new Request(origin+path,{headers,method:body?'POST':'GET',body:body?JSON.stringify(body):undefined}),env);return {status:r.status,body:await r.json()}
 }
 const post=(u,b)=>req(u,'/api/workspace',b),get=(u,id)=>req(u,'/api/workspace?id='+id);
 async function create(u='1',title='Inquiry'){let r=await post(u,{action:'create',title,constitution:{question:'What is the problem?'}});assert.equal(r.status,200,JSON.stringify(r.body));return r.body.id}
 const change=(u,id,version,action,other={})=>post(u,{action,id,base_version:version,...other});
 return {DB,req,post,get,create,change}
}
test('registry matches all 143 operations, 64 components, 8 domains and source records',()=>{
 const seen=new Set(),components=new Set();for(let i=1;i<=8;i++){let a=JSON.parse(readFileSync(new URL('../public/workspace/registry/domain-'+i+'.json',import.meta.url),'utf8'));for(let o of a){assert.match(o.id,new RegExp('^'+i+'\\.'));assert(!seen.has(o.id));seen.add(o.id);components.add(o.component);assert(registryIds.has(o.id));assert(o.source.path&&o.source.baseline_commit&&o.definition&&o.purpose&&o.inputs&&o.procedure&&o.outputs&&o.limits&&o.tools);assert.match(o.status,/draft/)}}
 assert.equal(seen.size,143);assert.equal(registryIds.size,143);assert.equal(components.size,64);
});
test('model validates structure, resolves references and prohibits forged registry IDs',()=>{
 let d=newDocument('Test',{question:'What exists?'});let make=(b,role='owner')=>changeDocument(d,b,'1',role,registryIds,Date.now(),()=>crypto.randomUUID());
 assert.throws(()=>make({action:'entry-add',type:'operation',title:'Bad',data:{operation_id:'8.99.3'}}),WorkspaceError);
 assert.throws(()=>make({action:'entry-add',type:'note',title:'Bad',data:{unrecognized:'foo'}}),WorkspaceError);
 assert.throws(()=>make({action:'entry-add',type:'note',title:'No',data:{body:'A'}},'viewer'),WorkspaceError);
 assert.throws(()=>make({action:'entry-add',type:'evidence',title:'No',data:{citation:'A'}},'reviewer'),WorkspaceError);
 assert.throws(()=>make({action:'link-add',from:'x',to:'y',relation:'supports'}),WorkspaceError);
 assert.throws(()=>validateDocument({...d,title:'x'.repeat(161)},registryIds),WorkspaceError);
 assert.equal(make({action:'entry-add',type:'operation',title:'Assess',data:{operation_id:'2.1.1',status:'completed',output:'Provisional result'}}).entries[0].data.status,'completed');
});
test('private inquiry persistence, operation/evidence/artifact vertical slice, revision and export',async()=>{
 const {create,get,req,change,DB}=await fixture();const id=await create();
 assert.equal((await get(null,id)).status,401);assert.equal((await get('2',id)).status,404);assert.equal((await get(MODERATOR_ID,id)).status,404);
 assert.equal((await req(MODERATOR_ID)).body.inquiries.length,0);
 let operation={type:'operation',title:'Recover discrepancy',data:{operation_id:'2.1.1',status:'running',input:'Test input',output:'Provisional output'}};
 assert.equal((await change('1',id,1,'entry-add',operation)).status,200);
 assert.equal((await change('1',id,2,'entry-add',{type:'evidence',title:'Evidence',data:{citation:'A study',observation:'Observation',status:'unverified'}})).status,200);
 assert.equal((await change('1',id,3,'entry-add',{type:'artifact',title:'Report',data:{body:'Draft report'}})).status,200);
 let v=(await get('1',id)).body;assert.equal(v.version,4);assert.equal(v.document.entries.length,3);
 let [a,b]=v.document.entries;assert.equal((await change('1',id,4,'link-add',{from:a.id,to:b.id,relation:'depends on'})).status,200);
 assert.equal((await change('1',id,5,'entry-update',{entry_id:a.id,title:a.title,data:{...a.data,status:'completed'}})).status,200);
 let exported=(await req('1','/api/workspace?id='+id+'&export=1')).body;assert.equal(exported.format,'ctpbok-inquiry-package');assert.equal(exported.document.entries[0].data.status,'completed');assert.equal(exported.document.links.length,1);assert.equal(exported.history.length,6);
 let snapshot=(await req('1','/api/workspace?id='+id+'&version=2')).body;assert.equal(snapshot.document.entries.length,1);
 assert.equal((await change('1',id,6,'restore',{restore_version:2})).status,200);
 assert.equal((await get('1',id)).body.document.entries.length,1);
 assert.equal(DB.sql.prepare('SELECT count(*) n FROM workspace_history').get().n,7);
});
test('sharing boundaries, reviewer own contributions, revocation; moderator has no override',async()=>{
 const {create,get,post,change,req}=await fixture();const id=await create();
 assert.equal((await post(MODERATOR_ID,{action:'invite',id,user_id:'2',role:'editor'})).status,404);
 assert.equal((await post('1',{action:'invite',id,user_id:'2',role:'reviewer'})).status,200);assert.equal((await get('2',id)).body.role,'reviewer');
 assert.equal((await change('2',id,1,'entry-add',{type:'artifact',title:'Forbidden',data:{body:'a'}})).status,403);
 assert.equal((await change('2',id,1,'entry-add',{type:'comment',title:'Dissent',data:{body:'Alternative account'}})).status,200);
 const comment=(await get('2',id)).body.document.entries[0];assert.equal(comment.author,'2');assert.equal((await post('1',{action:'invite',id,user_id:'3',role:'reviewer'})).status,200);
 assert.equal((await change('3',id,2,'entry-update',{entry_id:comment.id,title:'Edit someone else',data:{body:'altered'}})).status,403);
 assert.equal((await post('2',{action:'invite',id,user_id:'3',role:'editor'})).status,403);
 assert.equal((await post('1',{action:'invite',id,user_id:'3',role:'viewer'})).status,200);
 assert.equal((await change('3',id,2,'entry-add',{type:'comment',title:'No',data:{body:'No'}})).status,403);
 assert.equal((await post('1',{action:'invite',id,user_id:'3',role:'editor'})).status,200);
 assert.equal((await change('3',id,2,'entry-add',{type:'note',title:'Shared note',data:{body:'OK'},author:'1'})).status,200);assert.equal((await get('1',id)).body.document.entries[1].author,'3');
 assert.equal((await post('1',{action:'revoke',id,user_id:'2'})).status,200);assert.equal((await get('2',id)).status,404);assert.equal((await req('2','/api/workspace?id='+id+'&version=1')).status,404);
 assert((await get('1',id)).body.access_log.some(x=>x.action==='revoked'));
});
test('optimistic concurrency, no lost updates, invalid links and origin rejection',async()=>{
 const {create,get,change,req}=await fixture();const id=await create();
 const body={type:'note',title:'First',data:{body:'A'}};
 const [a,b]=await Promise.all([change('1',id,1,'entry-add',body),change('1',id,1,'entry-add',{...body,title:'Second'})]);assert.deepEqual([a.status,b.status].sort(),[200,409]);
 let v=(await get('1',id)).body;assert.equal(v.version,2);assert.equal(v.document.entries.length,1);
 assert.equal((await change('1',id,2,'link-add',{from:v.document.entries[0].id,to:'external',relation:'supports'})).status,400);
 assert.equal((await req('1','/api/workspace',{action:'create',title:'Bad'},{Origin:'https://evil.test'})).status,403);
 assert.equal((await req(null,'/api/workspace',{action:'create',title:'Bad'})).status,401);
});
test('alternatives, matrix evaluation, AI provenance, import and duplicate remap entry links',async()=>{
 const {create,get,change,post}=await fixture();const id=await create();
 await change('1',id,1,'entry-add',{type:'possibility',title:'A',data:{body:'Alternative'}});
 await change('1',id,2,'entry-add',{type:'criterion',title:'Criterion',data:{body:'Criterion',weight:'2'}});
 let [a,c]=(await get('1',id)).body.document.entries;
 await change('1',id,3,'entry-add',{type:'evaluation',title:'Eval',data:{alternative:a.id,criterion:c.id,rating:'Qualitative'}});
 assert.equal((await change('1',id,4,'entry-remove',{entry_id:a.id})).status,409);
 assert.equal((await change('1',id,4,'entry-add',{type:'ai',title:'AI output',data:{body:'Unverified text',model:'External'}})).status,200);
 let d=(await get('1',id)).body.document;assert.equal(d.entries.at(-1).origin,'ai');assert.equal(d.entries.at(-1).data.status,'unreviewed');
 let dup=(await post('1',{action:'duplicate',id,title:'Copy'}));assert.equal(dup.status,200);let copied=(await get('1',dup.body.id)).body.document;assert.notEqual(copied.entries[0].id,a.id);assert.equal(copied.entries[2].data.alternative,copied.entries[0].id);assert.equal(copied.entries.at(-1).origin,'ai');
 const imp=await post('3',{action:'import',package:{format:'ctpbok-inquiry-package',schema:1,document:d}});assert.equal(imp.status,200);let imported=(await get('3',imp.body.id)).body.document;assert.equal(imported.entries[0].author,'3');assert.equal(imported.entries[0].origin,'imported');
});
test('legacy upgrade preserves old content and refuses subsequent stale mutations',async()=>{
 const {DB,req,get,change}=await fixture();let a=await req('1','/api/command',{action:'inquiry-create',title:'Legacy',constitution:{questions:['What?'],custom:'Keep me'}});let id=a.body.x;
 await req('1','/api/command',{action:'inquiry-operation',inquiry_id:id,operation_id:'2.1.1',title:'Legacy op',artifact:'Worked result'});let d=(await get('1',id)).body;assert.equal(d.version,0);assert.equal(d.document.entries.length,2);
 let r=await change('1',id,0,'constitution',{title:d.document.title,constitution:d.document.constitution,status:'active'});assert.equal(r.status,200,JSON.stringify(r));assert.equal((await get('1',id)).body.document.entries.length,2);
 assert.equal((await req('1','/api/command',{action:'inquiry-artifact',inquiry_id:id,kind:'note',title:'Stale',body:'No'})).status,409);
 assert(DB.sql.prepare('SELECT * FROM inquiry_operations WHERE inquiry_id=?').get(id));
});
