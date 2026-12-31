import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:https';
import {execFileSync} from 'node:child_process';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve,extname} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {createRequire} from 'node:module';
import worker,{digest} from '../src/worker.mjs';
const require=createRequire(import.meta.url);
const root=new URL('../public/',import.meta.url).pathname;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8'};
const assets={async fetch(req){let path=new URL(req.url).pathname;if(path.endsWith('/'))path+='index.html';try{let f=resolve(root,'.'+path);if(!f.startsWith(root))return new Response('Not found',{status:404});return new Response(readFileSync(f),{headers:{'Content-Type':mime[extname(f)]||'application/octet-stream'}})}catch{return new Response('Not found',{status:404})}}};
const token='a'.repeat(43);
async function fixture(){
 const sql=new DatabaseSync(':memory:');for(const m of ['0001_initial','0002_workspace','0003_workspace_documents'])sql.exec(readFileSync(new URL('../migrations/'+m+'.sql',import.meta.url),'utf8'));
 const DB={prepare(s){return{bind(...a){return{first:async()=>sql.prepare(s).get(...a)||null,all:async()=>({results:sql.prepare(s).all(...a)}),run:async()=>sql.prepare(s).run(...a)}}}},async batch(a){sql.exec('BEGIN');try{const out=[];for(let x of a)out.push(await x.run());sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}};
 sql.prepare('INSERT INTO profiles(id,login,name,created_at) VALUES(?,?,?,?)').run('1','review-user','Review User',1);
 sql.prepare('INSERT INTO sessions VALUES(?,?,?)').run(await digest(token),'1',Math.floor(Date.now()/1000)+3600);
 let origin;const directory=mkdtempSync(join(tmpdir(),'ctpbok-workspace-test-'));const key=join(directory,'key.pem'),cert=join(directory,'cert.pem');
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-keyout',key,'-out',cert,'-days','1','-subj','/CN=localhost'],{stdio:'ignore'});
 const tls={key:readFileSync(key),cert:readFileSync(cert)};rmSync(directory,{recursive:true,force:true});
 const server=createServer(tls,async(req,res)=>{try{if(req.url==='/__fixture-axe.js'){res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});res.end(readFileSync(require.resolve('axe-core/axe.min.js')));return}if(req.url==='/__fixture-login'){res.writeHead(303,{'Location':'/workspace/','Set-Cookie':'__Host-session='+token+'; Path=/; HttpOnly; Secure; SameSite=Lax'});res.end();return}let chunks=[];for await(let c of req)chunks.push(c);let r=await worker.fetch(new Request(origin+req.url,{method:req.method,headers:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks)}),{APP_ORIGIN:origin,DB,ASSETS:assets});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch(e){res.writeHead(500);res.end(e.message)}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));origin='https://127.0.0.1:'+server.address().port;return {server,origin,sql}
}
test('browser vertical slice, accessibility semantics, responsive layout and export', {timeout:120000}, async t=>{
 const {chromium}=require('playwright');const {server,origin,sql}=await fixture();let browser;server.unref();t.after(async()=>{if(browser)await browser.close();server.closeAllConnections();await new Promise(r=>server.close(r));sql.close()});browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true,serviceWorkers:'block',ignoreHTTPSErrors:true});
 const page=await context.newPage();page.setDefaultTimeout(12000);await page.goto(origin+'/__fixture-login');const sessionCheck=await page.request.get(origin+'/api/workspace');assert.equal(sessionCheck.status(),200,'Fixture browser session must authenticate before UI tests');let errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 const dialog=page.locator('#modal');
 const module=async name=>{await page.locator('#modules').getByRole('button',{name,exact:true}).click()};
 const set=async (name,value)=>dialog.locator('[name="'+name+'"]').fill(value);
 const submit=async label=>{await dialog.getByRole('button',{name:label,exact:true}).click();await dialog.waitFor({state:'hidden'});};
 async function add(type,title,data){await page.getByRole('button',{name:'+ '+type,exact:true}).click();await set('title',title);for(let [k,v] of Object.entries(data)){const i=dialog.locator('[name="'+k+'"]');if(await i.evaluate(e=>e.tagName==='SELECT'))await i.selectOption(v);else await i.fill(v)}await submit('Save')}
 const t0=performance.now();
 console.log('Authenticated fixture session');
  await page.goto(origin+'/workspace/');await page.getByRole('button',{name:'Create inquiry',exact:true}).waitFor();
  await page.getByRole('button',{name:'Create inquiry',exact:true}).click();await set('title','Browser inquiry');await set('question','What is the coordination problem?');await submit('Create inquiry');
  await page.getByRole('heading',{name:'Browser inquiry',exact:true}).waitFor();console.log('Created inquiry');
  await module('Inquiry constitution');await page.locator('main [name="uncertainty"]').fill('Missing handoff evidence');await page.getByText('Constitution saved · version 2',{exact:true}).waitFor();console.log('Constitution autosaved');
  await module('Method configuration');const search=page.locator('main [name="registry"]');await search.fill('2.1.1');await page.getByRole('button',{name:'Inspect',exact:true}).first().click();await page.locator('#reference').getByText('2.1.1 Recover the discrepancy',{exact:true}).waitFor();
  await page.locator('main').getByRole('button',{name:'Select',exact:true}).first().click();await dialog.locator('[name="status"]').selectOption('completed');await set('input','Original support');await set('output','Observed discrepancy');await submit('Save');console.log('Operation execution saved');
  await module('Evidence register');await add('Evidence','Primary source',{citation:'Local source',observation:'A documented observation',status:'reviewed'});
  await module('Artifact manager');await add('Artifact','Analytical product',{body:'Result with evidence',format:'Markdown'});await module('Traceability manager');
  await page.getByRole('button',{name:'Add relation',exact:true}).click();await dialog.locator('[name="relation"]').selectOption('supports');await submit('Save');await page.getByText(/→ supports →/).waitFor();
  await module('Possibility space');await add('Alternative','Alternative A',{body:'Try different workflow'});await module('Decision workspace');await add('Decision criterion','Criterion A',{body:'Reduce waiting'});await add('Alternative evaluation','Assess A',{rating:'Adequate'});await page.getByRole('heading',{name:'Comparison matrix'}).waitFor();console.log('Evidence, artifact, linkage and decision matrix saved');
  await module('Overview');await page.reload();await page.locator('#inquiries').getByRole('button',{name:/Browser inquiry/}).click();await page.getByRole('heading',{name:'Browser inquiry',exact:true}).waitFor();
  const v=sql.prepare('SELECT version,document FROM workspace_documents').get();assert.equal(v.version,9);assert.equal(JSON.parse(v.document).entries.length,6);
  await page.getByRole('button',{name:'Export',exact:true}).click();const downloadPromise=page.waitForEvent('download');await submit('Export');let d=await downloadPromise;const p=await d.path();let data=JSON.parse(readFileSync(p,'utf8'));assert.equal(data.document.title,'Browser inquiry');assert.equal(data.document.entries.length,6);assert.equal(data.document.links.length,1);
  await page.keyboard.press('Control+k');await page.getByRole('dialog',{name:'Command palette'}).waitFor();await page.getByRole('textbox',{name:'Search commands'}).fill('Validation');await page.locator('#commands').getByRole('button',{name:'Validation'}).click();await page.getByRole('heading',{name:'Validation and reflexive critique'}).waitFor();
  await module('Knowledge canvas');await page.locator('canvas[role="img"]').waitFor();assert(await page.locator('canvas').getAttribute('aria-label'));await page.locator('.graph-list').getByRole('button',{name:'Primary source'}).click();await page.locator('main').getByRole('heading',{name:'Primary source',exact:true}).waitFor();
  for(const theme of ['light','dark']){await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);for(const width of [320,390,768,1024,1440]){await page.setViewportSize({width,height:900});await module('Overview');const result=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth}));assert(result.scroll<=result.width+1,JSON.stringify({theme,width,result}));await module('Knowledge canvas');const graph=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth}));assert(graph.scroll<=graph.width+1,JSON.stringify({theme,width,graph}));}}
  let axeResult='axe-core not installed; semantic checks executed';
  try{require.resolve('axe-core/axe.min.js');await page.addScriptTag({url:origin+'/__fixture-axe.js'});const audit=await page.evaluate(()=>axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));assert.equal(audit.violations.filter(v=>v.impact==='critical').length,0);axeResult=JSON.stringify(audit.violations.map(v=>({id:v.id,impact:v.impact})))}catch(err){if(err.code!=='MODULE_NOT_FOUND')throw err}
  assert.deepEqual(errors,[]);console.log(JSON.stringify({browser:'Chromium',elapsedMs:Math.round(performance.now()-t0),layoutChecks:20,axeResult,versions:v.version,entries:6,errors}));
});
