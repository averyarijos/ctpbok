// Sidebar toggle + client-side search (search.json on Jekyll; embedded index in preview)
(function(){
  var t=document.getElementById('sidebar-toggle'), s=document.getElementById('sidebar');
  // The header can wrap across lines, especially on smaller screens.
  if(document.querySelector && document.documentElement){
    var header=document.querySelector('.topnav');
    if(header){
      var syncHeader=function(){document.documentElement.style.setProperty('--header-height',Math.ceil(header.getBoundingClientRect().height)+'px');};
      syncHeader();
      if(typeof ResizeObserver!=='undefined') new ResizeObserver(syncHeader).observe(header);
      else window.addEventListener('resize',syncHeader);
    }
  }

  // Scope scrolling to the table of contents: scrollIntoView() can move
  // the article or outer document and reset the reader's anchor position.
  function revealCurrentSection(){
    if(!s || !s.clientHeight) return; // The mobile sidebar may be hidden.
    var active=s.querySelector('[aria-current="page"], a.active');
    if(!active){
      var current=new URL(location.href);
      var links=s.querySelectorAll('a[href]');
      function pagePath(url){return url.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');}
      for(var i=0;i<links.length;i++){
        var target=new URL(links[i].href,location.href);
        if(target.origin===current.origin && pagePath(target)===pagePath(current)){
          active=links[i]; active.classList.add('active');
          active.setAttribute('aria-current','page'); break;
        }
      }
    }
    if(!active) return;
    var sidebarRect=s.getBoundingClientRect(), activeRect=active.getBoundingClientRect();
    var center=s.scrollTop+activeRect.top-sidebarRect.top-(s.clientHeight-activeRect.height)/2;
    s.scrollTop=Math.max(0,Math.min(s.scrollHeight-s.clientHeight,center));
  }
  if(t&&s){
    t.setAttribute('aria-expanded',String(s.classList.contains('open')));
    t.setAttribute('aria-controls','sidebar');
    t.addEventListener('click',function(){
      var open=s.classList.toggle('open');
      t.setAttribute('aria-expanded',String(open));
      if(open) requestAnimationFrame(revealCurrentSection);
    });
  }
  if(s){
    requestAnimationFrame(revealCurrentSection);
    window.addEventListener('pageshow',revealCurrentSection);
  }
  var box=document.getElementById('search-results');
  if(!box) return;
  var q=new URLSearchParams(location.search).get('q')||'';
  var input=document.getElementById('search-page-input');
  if(input) input.value=q;
  function run(index){
    var terms=q.toLowerCase().split(/\s+/).filter(Boolean);
    box.replaceChildren();
    function message(content){var e=document.createElement('p'); e.textContent=content; box.appendChild(e);}
    if(!terms.length){message('Type an operation number, concept, or keyword above.');return;}
    var normalized=q.trim().toLowerCase();
    var hits=index.map(function(p){
      var title=(p.title||'').toLowerCase(), content=(p.content||'').toLowerCase(), id=p.id||'';
      var hay=title+' '+content;
      if(!terms.every(function(term){return hay.indexOf(term)>-1;})) return null;
      var score=(id===normalized?1000:0)+(title===normalized?100:0)+(title.indexOf(normalized)>-1?20:0)+terms.filter(function(t){return title.indexOf(t)>-1;}).length*4+(p.kind==='operation'?2:0);
      return {p:p,score:score};
    }).filter(Boolean).sort(function(a,b){return b.score-a.score;});
    if(!hits.length){message('No results for '+q+'.');return;}
    message('Showing '+Math.min(50,hits.length)+' of '+hits.length+' results.');
    var ul=document.createElement('ul');
    hits.slice(0,50).forEach(function(h){
      var p=h.p, li=document.createElement('li'), a=document.createElement('a'), small=document.createElement('small');
      var url=new URL(p.url,location.href);
      if(url.origin!==location.origin||!/^https?:$/.test(url.protocol)) return;
      a.href=url.href; a.textContent=p.title;
      var content=p.content||'', i=Math.max(0,content.toLowerCase().indexOf(terms[0]));
      small.textContent=(p.kind==='operation'?'Operation · ':'')+content.slice(Math.max(0,i-60),i+150)+(content.length>i+150?'…':'');
      li.append(a,document.createElement('br'),small);ul.appendChild(li);
    });box.appendChild(ul);
  }
  var articleIndex=window.CTPBOK_SEARCH_INDEX?Promise.resolve(window.CTPBOK_SEARCH_INDEX):fetch('search.json').then(function(r){if(!r.ok)throw Error('index');return r.json();});
  var operationIndex=fetch('assets/data/operation-search.json').then(function(r){if(!r.ok)throw Error('operation index');return r.json();});
  Promise.allSettled([articleIndex,operationIndex]).then(function(results){
    var all=results.filter(function(r){return r.status==='fulfilled';}).flatMap(function(r){return r.value;});
    if(!all.length){box.textContent='Search index unavailable.';return;}
    run(all);
    if(results.some(function(r){return r.status==='rejected';})){
      var warning=document.createElement('p');warning.textContent='Some search sources could not be loaded.';box.appendChild(warning);
    }
  });
})();
