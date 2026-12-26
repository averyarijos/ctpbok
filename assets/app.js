(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Search
const searchForm=document.querySelector("[data-search]");
if(searchForm){
  const input=searchForm.querySelector("input"), out=document.querySelector("#results"), status=document.querySelector("#search-status");
  let index=null;
  async function load(){ if(!index){ status.textContent="Loading search index…"; index=await (await fetch(searchForm.dataset.index)).json(); status.textContent=index.length+" indexed entries. Search titles, definitions, procedures, failure modes, handoffs and glossary terms."; } return index; }
  load();
  async function run(q){
    const data=await load(); q=q.trim().toLowerCase(); if(!q){out.innerHTML="";return;}
    const terms=q.split(/\s+/); const scored=[];
    for(const e of data){
      let score=0, field="", snippet="";
      for(const [fname,text] of Object.entries(e.fields)){
        const low=text.toLowerCase(); let s=0;
        for(const t of terms){ if(low.includes(t)) s+= fname==="title"?8: fname==="definition"?5:2; }
        if(s>score){score=s;field=fname; const pos=Math.max(0,low.indexOf(terms[0])-90); snippet=text.slice(pos,pos+280);}
      }
      if(score) scored.push({e,score,field,snippet});
    }
    scored.sort((a,b)=>b.score-a.score);
    status.textContent=scored.length+" result"+(scored.length===1?"":"s")+" for “"+q+"”.";
    out.innerHTML=scored.slice(0,60).map(({e,field,snippet})=>`<article class="result"><span class="chip">${esc(e.kind)}</span> <span class="chip">${esc(field.replaceAll("_"," "))}</span><h3><a href="${esc(e.url)}">${esc(e.id)} ${esc(e.title)}</a></h3><p>${esc(snippet)}…</p></article>`).join("");
  }
  searchForm.addEventListener("submit",ev=>{ev.preventDefault(); const q=input.value; history.replaceState(null,"","?q="+encodeURIComponent(q)); run(q);});
  const q=new URLSearchParams(location.search).get("q"); if(q){input.value=q; run(q);}
}
// Graph neighbourhood
const graphEl=document.querySelector("[data-graph]");
if(graphEl){
  const params=new URLSearchParams(location.search);
  const nodeInput=document.querySelector("#node"), typeSel=document.querySelector("#relation"), statusSel=document.querySelector("#status"), out=document.querySelector("#graph-out"), list=document.querySelector("#graph-list");
  let data=null;
  async function load(){ if(!data) data=await (await fetch(graphEl.dataset.graph)).json(); return data; }
  async function render(){
    const d=await load(); const id=(nodeInput.value||params.get("node")||"1.1.1").trim();
    const nodes=new Map(d.nodes.map(n=>[n.id,n]));
    if(!nodes.has(id)){out.innerHTML="<p class='notice'>No node with ID "+esc(id)+". Try 1.1.1, 6.8 or 8.0.</p>"; list.innerHTML=""; return;}
    let edges=d.edges.filter(e=>e.from===id||e.to===id);
    if(typeSel.value) edges=edges.filter(e=>e.type===typeSel.value);
    if(statusSel.value) edges=edges.filter(e=>e.status===statusSel.value);
    const neighbours=[...new Set(edges.map(e=>e.from===id?e.to:e.from))].slice(0,48);
    const shown=new Set([id,...neighbours]); edges=edges.filter(e=>shown.has(e.from)&&shown.has(e.to));
    const cx=420,cy=300,R=235; const pos=new Map([[id,[cx,cy]]]);
    neighbours.forEach((n,i)=>{const a=2*Math.PI*i/Math.max(1,neighbours.length); pos.set(n,[cx+R*Math.cos(a),cy+R*Math.sin(a)]);});
    const lines=edges.map(e=>{const a=pos.get(e.from),b=pos.get(e.to); return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"><title>${esc(e.from)} → ${esc(e.to)} · ${esc(e.type)} · ${esc(e.status)}</title></line>`;}).join("");
    const circles=[...shown].map(n=>{const p=pos.get(n),node=nodes.get(n); return `<a href="${esc(node.url)}"><circle cx="${p[0]}" cy="${p[1]}" r="${n===id?30:23}"><title>${esc(n)} ${esc(node.name)}</title></circle><text x="${p[0]}" y="${p[1]+4}" text-anchor="middle">${esc(n)}</text></a>`;}).join("");
    out.innerHTML=`<p><strong>${esc(id)} ${esc(nodes.get(id).name)}</strong> — ${edges.length} shown relations, ${neighbours.length} neighbours. Candidate relations are not prerequisites.</p><svg class="graph" viewBox="0 0 840 600" role="img" aria-label="Graph neighbourhood of ${esc(id)}">${lines}${circles}</svg>`;
    list.innerHTML="<h2>Relations as a list</h2>"+edges.map(e=>`<details><summary>${esc(e.from)} → ${esc(e.to)} · ${esc(e.type.replaceAll("_"," "))} · ${esc(e.status)}</summary>${(e.evidence||[]).map(ev=>`<p class="evidence">${esc(ev.field||"")} · pp. ${esc(ev.page_start??"")}–${esc(ev.page_end??"")}<br>${esc(ev.excerpt||"")}</p>`).join("")||"<p class='evidence'>Structural relation; no prose evidence excerpt.</p>"}</details>`).join("");
  }
  document.querySelector("#graph-form").addEventListener("submit",ev=>{ev.preventDefault(); history.replaceState(null,"","?node="+encodeURIComponent(nodeInput.value)); render();});
  typeSel.addEventListener("change",render); statusSel.addEventListener("change",render);
  if(params.get("node")) nodeInput.value=params.get("node");
  render();
}
// Diagnostic router
const routeForm=document.querySelector("[data-router]");
if(routeForm){
  const out=document.querySelector("#route-out");
  routeForm.addEventListener("submit",ev=>{
    ev.preventDefault();
    const kind=routeForm.querySelector("[name=kind]").value, uncertainty=routeForm.querySelector("[name=uncertainty]").value, stakes=routeForm.querySelector("[name=stakes]").value;
    const routes=JSON.parse(document.querySelector("#route-data").textContent);
    const picks=new Map();
    for(const key of [kind,uncertainty,stakes]) for(const p of (routes[key]||[])) if(!picks.has(p.id)) picks.set(p.id,p);
    out.innerHTML="<h2>Candidate operations</h2><p class='notice'>A starting set for judgment, not an algorithm or sequence. Select only operations that address uncertainty capable of changing your conclusion (§§8.1, 8.8); record exclusions and reopening conditions.</p>"+
      [...picks.values()].slice(0,8).map(p=>`<article class="result"><h3><a href="${esc(p.url)}">${esc(p.id)} ${esc(p.title)}</a></h3><p>${esc(p.why)}</p></article>`).join("");
  });
}
})();
