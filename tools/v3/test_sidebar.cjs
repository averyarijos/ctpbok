// Dependency-free logic-level regression tests. Browser layout QA remains required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
const js=fs.readFileSync(path.resolve(__dirname,'../../assets/js/site.js'),'utf8');
function run({mobile=false,active=true,url='https://averyarijos.github.io/ctpbok/5-6-modal-differentiation-and-possibility-frontier.html#test'}={}){
 let open=false, scrollTop=0,toggleHandler, pageshow, attrs={},linkAttrs={},added=false;
 const selected={href:'https://averyarijos.github.io/ctpbok/5-6-modal-differentiation-and-possibility-frontier.html',classList:{add(){added=true}},setAttribute(k,v){linkAttrs[k]=v},getBoundingClientRect(){return {top:1200-scrollTop,height:28,bottom:1228-scrollTop}}};
 const t={setAttribute(k,v){attrs[k]=v},addEventListener(k,f){toggleHandler=f}};
 const s={classList:{contains(){return open},toggle(){open=!open;return open}},
   get clientHeight(){return mobile&&!open?0:500},scrollHeight:2200,
   get scrollTop(){return scrollTop},set scrollTop(x){scrollTop=x},
   querySelector(){return active||added?selected:null},querySelectorAll(){return [selected]},
   getBoundingClientRect(){return {top:52,bottom:552}}};
 const context={URL,location:{href:url},document:{getElementById(k){return {'sidebar-toggle':t,sidebar:s}[k]||null}},
                window:{addEventListener(k,f){pageshow=f}},requestAnimationFrame:f=>f()};
 vm.runInNewContext(js,context);
 return {s,attrs,linkAttrs,toggle:()=>toggleHandler(),pageshow:()=>pageshow(),selected};
}
let a=run();assert(a.s.scrollTop>0);assert.equal(a.s.scrollTop,912);
let b=run({active:false});assert.equal(b.linkAttrs['aria-current'],'page');assert(b.s.scrollTop>0);
let c=run({mobile:true});assert.equal(c.s.scrollTop,0);c.toggle();assert.equal(c.attrs['aria-expanded'],'true');assert(c.s.scrollTop>0);c.toggle();assert.equal(c.attrs['aria-expanded'],'false');
a.s.scrollTop=0;a.pageshow();assert.equal(a.s.scrollTop,912);
console.log('PASS: active link, URL/hash fallback, hidden-mobile guard, toggle ARIA, pageshow reveal. Mock DOM; not visual browser QA.');
