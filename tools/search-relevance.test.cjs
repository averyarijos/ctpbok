/* Run: node tools/search-relevance.test.cjs _site
 * Uses the actual generated index and the shared browser ranking implementation.
 * No dependencies. The optional --fixture mode is for local source-only checks.
 */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {performance}=require('node:perf_hooks');
const fixture=process.argv[2]==='--fixture';
const root=fixture?'.':process.argv[2]||'_site';
const read=(p)=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const site=fs.readFileSync(fixture?'site.js':'assets/js/site.js','utf8');
const start=site.indexOf('// BEGIN SEARCH ENGINE'),end=site.indexOf('// END SEARCH ENGINE');
assert(start>=0&&end>start,'engine markers');
const {rankEntries,rankSuggestions}=vm.runInNewContext(site.slice(start,end)+';({rankEntries,rankSuggestions})');
const op=read(fixture?'operations.json':'assets/data/operation-search.json');
const gloss=read(fixture?'glossary.json':'assets/data/glossary.json').map(e=>({title:e.term,content:e.definition+' '+(e.distinction||'')+' '+(e.schools||[]).map(x=>x.name||x).join(' '),url:e.url,kind:'glossary',aliases:e.aliases}));
const schools=read(fixture?'schools.json':'assets/data/schools.json').map(e=>({title:e.name,content:e.summary+' '+e.asks,url:e.url,kind:'school'}));
const articles=read(fixture?'articles.json':'search.json');
const data=[...articles,...op,...gloss,...schools];
assert.equal(op.length,143,'operation registry coverage');
assert.equal(new Set(op.map(e=>e.id)).size,op.length,'unique operation IDs');
function baseline(q){
  const normalized=q.trim().toLowerCase(),terms=normalized.split(/\s+/).filter(Boolean);
  return data.map(p=>{
    const title=(p.title||'').toLowerCase(),hay=title+' '+(p.content||'').toLowerCase();
    return {p,score:terms.every(t=>hay.includes(t))?((p.id===normalized?1000:0)+(title===normalized?100:0)+(title.includes(normalized)?20:0)+terms.filter(t=>title.includes(t)).length*4+(p.kind==='operation'?2:0)):-1};
  }).filter(h=>h.score>=0).sort((a,b)=>b.score-a.score);
}
// Expectations link to existing registry identifiers or literal titles, not generated answers.
const cases=[
 ['How do I evaluate competing explanations?',/^(6\.8|3\.6\.2)/],
 ['How can I identify hidden assumptions?',/^4\.1/],
 ['Why did this system fail?',/^(4\.3|3\.6)/],
 ['What alternative architectures are possible?',/^(5\.5|5\.1)/],
 ['How can I analyze dependencies?',/^(3\.5\.1|4\.4)/],
 ['How do I evaluate whether something is feasible?',/^(6\.5|5\.6)/],
 ['How can I critique my own analytical framework?',/^(8\.5|8\.9)/],
 ['epistemic warrant',/epistemic warrant/i],
 ['epistmic warrant',/epistemic warrant/i],
 ['trade-off',/trade.off/i],
 ['dependency',/dependency/i],
 ['abductive inference',/abduction/i],
 ['§ 5.6.1',/^5\.6\.1/],
 ['5.6.1',/^5\.6\.1/],
 ['rival explanations',/rival explanations/i],
 ['zxqv pqqz',null]
];
let old=0,now=0,mrr0=0,mrr1=0;const times=[],report=[];
for(const [query,expected] of cases){
  const a=baseline(query),t=performance.now(),b=rankEntries(data,query);times.push(performance.now()-t);
  const position=hits=>expected?hits.findIndex(h=>expected.test(h.p.title)):hits.length?-1:0;
  const x=position(a),y=position(b);old+=x>=0&&x<5;now+=y>=0&&y<5;mrr0+=x>=0?1/(x+1):0;mrr1+=y>=0?1/(y+1):0;
  assert.equal(new Set(b.map(h=>h.p.url)).size,b.length,'deduplication: '+query);
  assert.equal(JSON.stringify(rankSuggestions(data,query,8)),JSON.stringify(b.slice(0,8)),'consistent suggestions: '+query);
  report.push({query,baselineRank:x<0?null:x+1,newRank:y<0?null:y+1,top:b.slice(0,3).map(h=>h.p.title)});
}
assert(now/cases.length>=0.9,'top-five success below 90%');
for(const e of op)assert.equal(rankEntries(data,e.id)[0]?.p.id,e.id,'exact '+e.id);
assert.equal(rankEntries(data,'').length,0);assert.equal(rankEntries(data,'<?!').length,0);
assert.equal(rankEntries([{title:'Dependency',url:'same.html'},{title:'Dependency',url:'same.html'}],'dependency').length,1);
const warm=times.slice(1).sort((a,b)=>a-b);
console.log(JSON.stringify({records:data.length,articles:articles.length,operations:op.length,glossary:gloss.length,schools:schools.length,topFiveBaseline:old,topFiveCandidate:now,queries:cases.length,mrrBaseline:mrr0/cases.length,mrrCandidate:mrr1/cases.length,coldMs:times[0],warmP95Ms:warm[Math.ceil(warm.length*.95)-1],report},null,2));
if(!fixture){
  // All target paths and static anchors must resolve in the built site.
  // Report pre-existing corpus defects as well; don't silently claim zero.
  const missing=[],htmlCache=new Map();
  const indexed=new Set(articles.map(e=>e.url.replace(/^\//,'')));
  const absent=[];
  function inspectSources(dir){
    for(const item of fs.readdirSync(dir,{withFileTypes:true})){
      const file=path.join(dir,item.name);
      if(item.isDirectory()){inspectSources(file);continue;}
      if(!file.endsWith('.md'))continue;
      const head=fs.readFileSync(file,'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if(!head||!/^title:\s*\S/m.test(head[1])||/^search:\s*false\s*$/m.test(head[1]))continue;
      const permalink=head[1].match(/^permalink:\s*([^\r\n]+)$/m);
      if(!permalink)continue;
      const url=permalink[1].trim().replace(/^['"]|['"]$/g,'').replace(/^\//,'');
      if(!indexed.has(url))absent.push(file+' -> '+url);
    }
  }
  inspectSources('pages');
  console.log('Eligible explicit-permalink source pages missing from index:',absent.length,absent.slice(0,50));
  assert.equal(absent.length,0,'Eligible corpus coverage');
  for(const e of data){
    if(!e.url||!e.title){missing.push(String(e.url));continue;}
    const url=new URL(e.url,'https://example.invalid/ctpbok/');
    if(url.origin!=='https://example.invalid'||!url.pathname.startsWith('/ctpbok/')){missing.push(e.url);continue;}
    const rel=decodeURIComponent(url.pathname.slice('/ctpbok/'.length))||'index.html';
    const file=path.join(root,rel);
    if(!fs.existsSync(file)||!fs.statSync(file).isFile()){missing.push(e.url);continue;}
    if(url.hash){
      if(!htmlCache.has(file))htmlCache.set(file,fs.readFileSync(file,'utf8'));
      const id=decodeURIComponent(url.hash.slice(1));
      const escaped=id.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&');
      if(!new RegExp('(?:id|name)=["\\\']'+escaped+'["\\\']').test(htmlCache.get(file)))missing.push(e.url);
    }
  }
  const broken=[...new Set(missing)];
  console.log('Unresolved static indexed targets:',broken.length,broken.slice(0,50));
  assert.equal(broken.length,0,'Unresolved indexed targets; review before release');
}
