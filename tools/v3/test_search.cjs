const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const js=fs.readFileSync(path.join(__dirname,'../../assets/js/site.js'),'utf8');
function node(tag){return {tag,children:[],textContent:'',appendChild(x){this.children.push(x)},append(...args){this.children.push(...args)},replaceChildren(){this.children=[]}}}
function textOf(n){return (n.textContent||'')+n.children.map(textOf).join('')}
function marksOf(n){return n.children.flatMap(c=>c.tag==='mark'?[textOf(c)]:marksOf(c))}
const operation=[{id:'5.6.1',title:'5.6.1 Classify the obstacle',url:'5-6-modal-differentiation-and-possibility-frontier.html#561-classify-the-obstacle',content:'Distinguish possibility from feasibility',kind:'operation'}];
const articles=[{title:'Other article',url:'other.html',content:'References 5.6.1 several times'},{title:'Malicious URL',url:'javascript:alert(1)',content:'5.6.1'}];
async function exercise(q,failOperation=false,extraArticles){
 const box=node('div'),input=node('input');
 const document={getElementById(id){return id==='search-results'?box:id==='search-page-input'?input:null},createElement:node,createTextNode:t=>({tag:'#text',children:[],textContent:t})};
 const context={document,window:{CTPBOK_SEARCH_INDEX:extraArticles||articles},URL,URLSearchParams,location:new URL('https://example.com/ctpbok/search.html?q='+encodeURIComponent(q)),fetch:()=>failOperation?Promise.reject(Error('network')):Promise.resolve({ok:true,json:()=>Promise.resolve(operation)})};
 vm.runInNewContext(js,context);
 await new Promise(r=>setImmediate(r));
 return {box,input};
}
(async()=>{
 let r=await exercise('5.6.1');
 assert.equal(r.input.value,'5.6.1');let ul=r.box.children.find(x=>x.tag==='ul');
 assert.equal(textOf(ul.children[0].children[0]),'5.6.1 Classify the obstacle');
 assert.deepEqual(marksOf(ul.children[0].children[0]),['5.6.1']);
 assert.ok(ul.children[0].children[0].href.includes('#561-classify-the-obstacle'));
 assert.ok(ul.children.every(x=>!x.children[0].href.startsWith('javascript:')));
 r=await exercise('classify obstacle');assert.equal(r.box.children.find(x=>x.tag==='ul').children.length,1);
 r=await exercise('nonsense');assert.ok(r.box.children[0].textContent.includes('No results'));
 r=await exercise('5.6.1',true);assert.ok(r.box.children.some(x=>x.textContent.includes('Some search sources')));

 // Highlighting: title + snippet body, substring forms, casing preserved.
 const manageArticles=[{title:'8.7.3 Manage conflict',url:'manage.html',kind:'operation',
   content:'word '.repeat(30)+'A manager managing management can Manage what managed teams manage daily. '+'tail '.repeat(30)}];
 r=await exercise('manage',false,manageArticles);
 ul=r.box.children.find(x=>x.tag==='ul');
 assert.deepEqual(marksOf(ul.children[0].children[0]),['Manage']);
 const snippet=ul.children[0].children[2];
 assert.ok(textOf(snippet).startsWith('Operation · …word'),'snippet starts at word boundary: '+textOf(snippet).slice(0,40));
 assert.deepEqual(marksOf(snippet),['manage','managing','manage','Manage','manage','manage']);
 // Multi-word: each term highlighted.
 r=await exercise('manager conflict',false,manageArticles);
 ul=r.box.children.find(x=>x.tag==='ul');
 assert.deepEqual(marksOf(ul.children[0].children[0]),['conflict']);
 assert.ok(marksOf(ul.children[0].children[2]).includes('manager'));
 // Regex-special query is literal; content is text nodes, never markup.
 const xss=[{title:'C++ <script>alert(1)</script>',url:'cpp.html',content:'Use c++ safely; <img src=x onerror=alert(1)> mentions c++ again.'}];
 r=await exercise('c++',false,xss);
 ul=r.box.children.find(x=>x.tag==='ul');
 assert.deepEqual(marksOf(ul.children[0].children[0]),['C++']);
 assert.deepEqual(marksOf(ul.children[0].children[2]),['c++','c++']);
 assert.ok(textOf(ul.children[0].children[2]).includes('<img src=x onerror=alert(1)>'));
 assert.ok(!ul.children[0].children[2].children.some(c=>c.tag==='img'||c.tag==='script'));
 console.log('PASS: exact operation-ID ranking, title keyword lookup, anchored URL, external scheme rejection, no-results feedback, partial index failure, title+snippet highlighting (substring/-ing forms, multi-word, regex-literal, XSS-safe), word-boundary snippets.');
})().catch(err=>{console.error(err);process.exitCode=1});
