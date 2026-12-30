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

  var realDOM = !!document.querySelector;
  var groups = realDOM && s ? Array.from(s.querySelectorAll('details[data-nav-group]')) : [];
  var scrim=realDOM ? document.getElementById('nav-scrim') : null;
  var mobile=realDOM ? matchMedia('(max-width:880px)') : null;
  function getNavState(){
    try { return JSON.parse(sessionStorage.getItem('ctpbok.nav.v3')) || {}; } catch (_) { return {}; }
  }
  function saveNavState(){
    if(!realDOM || !s) return;
    try {
      sessionStorage.setItem('ctpbok.nav.v3',JSON.stringify({
        open:groups.filter(function(g){return g.open;}).map(function(g){return g.dataset.navGroup;}),
        scroll:s.scrollTop
      }));
    } catch (_) {}
  }
  if(realDOM && s){
    var saved=getNavState();
    if(Array.isArray(saved.open)) groups.forEach(function(g){
      g.open=saved.open.indexOf(g.dataset.navGroup)!==-1 || g.classList.contains('current-group');
    });
    groups.forEach(function(g){g.addEventListener('toggle',saveNavState);});
    if(Number.isFinite(saved.scroll)) s.scrollTop=saved.scroll;
    s.addEventListener('click',function(e){if(e.target.closest('a[href]')) saveNavState();});
    window.addEventListener('pagehide',saveNavState);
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
    if(realDOM){
      var group=active.closest('details');
      if(group){group.open=true;group.classList.add('current-group');}
    }
    var sidebarRect=s.getBoundingClientRect(), activeRect=active.getBoundingClientRect();
    if(realDOM && activeRect.top>=sidebarRect.top+12 && activeRect.bottom<=sidebarRect.bottom-12) return;
    var center=s.scrollTop+activeRect.top-sidebarRect.top-(s.clientHeight-activeRect.height)/2;
    s.scrollTop=Math.max(0,Math.min(s.scrollHeight-s.clientHeight,center));
  }
  if(t&&s){
    t.setAttribute('aria-expanded',String(s.classList.contains('open')));
    t.setAttribute('aria-controls','sidebar');
    t.addEventListener('click',function(){
      var open=s.classList.toggle('open');
      t.setAttribute('aria-expanded',String(open));
      if(realDOM && scrim) scrim.hidden=!open;
      if(open) {
        if(realDOM){
          var n=s.querySelector('[aria-current="page"]') || s.querySelector('summary');
          if(n) n.focus({preventScroll:true});
        }
        requestAnimationFrame(revealCurrentSection);
      } else if(realDOM) t.focus();

    });
  }
  if(realDOM && s && t){
    function closeDrawer(returnFocus){
      if(!s.classList.contains('open')) return;
      s.classList.remove('open');t.setAttribute('aria-expanded','false');
      if(scrim) scrim.hidden=true;
      if(returnFocus) t.focus();
    }
    if(scrim) scrim.addEventListener('click',function(){closeDrawer(true);});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape' && mobile.matches && s.classList.contains('open')) closeDrawer(true);
    });
    document.addEventListener('focusin',function(e){
      if(mobile.matches && s.classList.contains('open') && !s.contains(e.target) && e.target!==t) closeDrawer(false);
    });
    mobile.addEventListener('change',function(){closeDrawer(false);requestAnimationFrame(revealCurrentSection);});
  }
  if(s){
    requestAnimationFrame(revealCurrentSection);
    window.addEventListener('pageshow',revealCurrentSection);
  }
  var box=document.getElementById('search-results');
  if(!box) return;
  if(realDOM) box.setAttribute('aria-live','polite');
  var q=new URLSearchParams(location.search).get('q')||'';
  var input=document.getElementById('search-page-input');
  if(input) input.value=q;
  var headerInput=document.getElementById('search-input');
  if(headerInput) headerInput.value=q;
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

// Presentation enhancement. The Markdown-rendered contents and heading IDs remain intact.
(function(){
  if(!document.querySelector) return;
  var root=document.documentElement, selector=document.getElementById('theme-select');
  var system=matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(pref){
    if(!/^(system|light|dark)$/.test(pref)) pref='system';
    root.dataset.themePreference=pref;
    root.dataset.theme=pref==='system'?(system.matches?'dark':'light'):pref;
    if(selector) selector.value=pref;
  }
  applyTheme(root.dataset.themePreference||'system');
  if(selector) selector.addEventListener('change',function(){
    applyTheme(selector.value);
    try {localStorage.setItem('ctpbok.theme',selector.value);} catch (_) {}
  });
  system.addEventListener('change',function(){if(root.dataset.themePreference==='system') applyTheme('system');});
  window.addEventListener('storage',function(e){if(e.key==='ctpbok.theme') applyTheme(e.newValue||'system');});

  var article=document.querySelector('.post-content'), title=document.querySelector('.post-title');
  if(!article) return;
  var first=article.firstElementChild;
  var norm=function(t){return t.trim().replace(/\s+/g,' ');};
  if(first && /^H[12]$/.test(first.tagName) && title && norm(first.textContent)===norm(title.textContent)){
    first.classList.add('duplicate-heading');first.setAttribute('aria-hidden','true');
  }
  [title].concat(Array.from(article.querySelectorAll('h1,h2,h3,h4,h5,h6'))).filter(Boolean).forEach(function(h){
    var n=h.firstChild;
    if(!n || n.nodeType!==3) return;
    var m=n.textContent.match(/^(\d+\.(?:\d+|X)(?:\.\d+)?)(?=\s)/i);
    if(!m) return;
    var span=document.createElement('span');span.className='section-id';span.textContent=m[1];
    n.textContent=n.textContent.slice(m[1].length);h.insertBefore(span,n);
  });

  var panel=document.getElementById('context-panel'), toc=document.getElementById('page-toc');
  var headings=Array.from(article.querySelectorAll('h1[id],h2[id],h3[id],h4[id],h5[id],h6[id]')).filter(function(h){return !h.classList.contains('duplicate-heading');});
  if(panel && toc && headings.length){
    var ol=document.createElement('ol'), tocLinks=[];
    var minLevel=Math.min.apply(null,headings.map(function(h){return Number(h.tagName[1]);}));
    headings.forEach(function(h){
      var li=document.createElement('li'), a=document.createElement('a');
      a.href='#'+encodeURIComponent(h.id);a.textContent=h.textContent;
      if(Number(h.tagName[1])>minLevel) li.className='toc-sub';
      li.appendChild(a);ol.appendChild(li);tocLinks.push(a);
    });
    toc.appendChild(ol);panel.hidden=false;
    var compact=matchMedia('(max-width:1220px)'), disclosure=panel.querySelector('details');
    function fitPanel(){disclosure.open=!compact.matches;}
    fitPanel();compact.addEventListener('change',fitPanel);
    var queued=false;
    function highlight(){
      queued=false;
      var offset=(parseFloat(getComputedStyle(root).getPropertyValue('--header-height'))||72)+40;
      var index=-1;
      for(var i=0;i<headings.length;i++){
        if(headings[i].getBoundingClientRect().top<=offset) index=i;else break;
      }
      tocLinks.forEach(function(a,i){if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
      if(index>=0 && !compact.matches){
        var a=tocLinks[index], r=a.getBoundingClientRect(), p=panel.getBoundingClientRect();
        if(r.top<p.top || r.bottom>p.bottom) panel.scrollTop+=r.top-p.top-65;
      }
    }
    function queueHighlight(){if(!queued){queued=true;requestAnimationFrame(highlight);}}
    window.addEventListener('scroll',queueHighlight,{passive:true});
    window.addEventListener('hashchange',queueHighlight);
    window.addEventListener('resize',queueHighlight);
    queueHighlight();
  }

  article.querySelectorAll('p').forEach(function(p){
    var first=p.firstElementChild;
    if(first && first.tagName==='STRONG'){
      var key=first.textContent.trim().replace(/[.:]$/,'');
      if(/^(In practice|Analytical definition|Failure modes and corrections|Limits and handoffs|Completion check|Applicability, interdependencies, and limitations)$/.test(key)) p.classList.add('semantic-label');
      else if(/^(Purpose|Key distinctions|When to use it|Inputs|Procedure|Tools and techniques|Outputs and quality criteria|Worked example|Review and closure|Guiding questions|Component synthesis|Overview)$/.test(key))p.classList.add('operation-label');
      if(/^Figure\s/.test(key)) p.classList.add('figure-caption');
    }
    if(first && first.tagName==='EM' && /^Analytical aid:/.test(first.textContent)) p.classList.add('figure-caption');
    if(p.querySelector('a') && /^Quick reference/.test(p.textContent.trim()))p.classList.add('cross-reference');
  });
  var dialog;
  article.querySelectorAll('img').forEach(function(img){
    var parent=img.closest('p');
    if(parent && parent.children.length===1 && !parent.textContent.trim()){
      parent.classList.add('figure-frame');
      img.loading='lazy';img.decoding='async';
      if(typeof HTMLDialogElement==='undefined' || !HTMLDialogElement.prototype.showModal) return;
      if(!dialog){
        dialog=document.createElement('dialog');dialog.className='figure-dialog';dialog.setAttribute('aria-label','Enlarged figure');
        var close=document.createElement('button');close.type='button';close.textContent='Close';close.addEventListener('click',function(){dialog.close();});
        var large=document.createElement('img');dialog.append(close,large);document.body.appendChild(dialog);
      }
      var actions=document.createElement('span');actions.className='figure-actions';
      var button=document.createElement('button');button.type='button';button.textContent='View full size';
      button.setAttribute('aria-label','View full size: '+(img.alt||'figure'));
      button.addEventListener('click',function(){
        var image=dialog.querySelector('img');image.src=img.currentSrc||img.src;image.alt=img.alt;dialog.showModal();
      });
      actions.appendChild(button);parent.appendChild(actions);
    }
  });
  article.querySelectorAll('table').forEach(function(table){
    var wrap=document.createElement('div');wrap.className='table-wrap';
    table.parentNode.insertBefore(wrap,table);wrap.appendChild(table);
    function check(){
      if(wrap.scrollWidth>wrap.clientWidth+1){wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Scrollable reference table');}
      else {wrap.removeAttribute('tabindex');wrap.removeAttribute('role');wrap.removeAttribute('aria-label');}
    }
    check();if(typeof ResizeObserver!=='undefined')new ResizeObserver(check).observe(wrap);
  });
})();
