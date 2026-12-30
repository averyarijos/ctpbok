const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const js=fs.readFileSync(path.join(__dirname,'../../assets/js/site.js'),'utf8');
function node(tag){return {tag,children:[],textContent:'',appendChild(x){this.children.push(x)},append(...args){this.children.push(...args)},replaceChildren(){this.children=[]}}}
const operation=[{id:'5.6.1',title:'5.6.1 Classify the obstacle',url:'5-6-modal-differentiation-and-possibility-frontier.html#561-classify-the-obstacle',content:'Distinguish possibility from feasibility',kind:'operation'}];
const articles=[{title:'Other article',url:'other.html',content:'References 5.6.1 several times'},{title:'Malicious URL',url:'javascript:alert(1)',content:'5.6.1'}];
async function exercise(q,failOperation=false){
 const box=node('div'),input=node('input');
 const document={getElementById(id){return id==='search-results'?box:id==='search-page-input'?input:null},createElement:node};
 const context={document,window:{CTPBOK_SEARCH_INDEX:articles},URL,URLSearchParams,location:new URL('https://example.com/ctpbok/search.html?q='+encodeURIComponent(q)),fetch:()=>failOperation?Promise.reject(Error('network')):Promise.resolve({ok:true,json:()=>Promise.resolve(operation)})};
 vm.runInNewContext(js,context);
 await new Promise(r=>setImmediate(r));
 return {box,input};
}
(async()=>{
 let r=await exercise('5.6.1');
 assert.equal(r.input.value,'5.6.1');let ul=r.box.children.find(x=>x.tag==='ul');
 assert.equal(ul.children[0].children[0].textContent,'5.6.1 Classify the obstacle');
 assert.ok(ul.children[0].children[0].href.includes('#561-classify-the-obstacle'));
 assert.ok(ul.children.every(x=>!x.children[0].href.startsWith('javascript:')));
 r=await exercise('classify obstacle');assert.equal(r.box.children.find(x=>x.tag==='ul').children.length,1);
 r=await exercise('nonsense');assert.ok(r.box.children[0].textContent.includes('No results'));
 r=await exercise('5.6.1',true);assert.ok(r.box.children.some(x=>x.textContent.includes('Some search sources')));
 console.log('PASS: exact operation-ID ranking, title keyword lookup, anchored URL, external scheme rejection, no-results feedback, partial index failure.');
})().catch(err=>{console.error(err);process.exitCode=1});
