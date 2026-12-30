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
  // ---- Search: shared index/scoring, header + search-page suggestions ----
  var box=document.getElementById('search-results');
  var pageInput=document.getElementById('search-page-input');
  var headerInput=document.getElementById('search-input');
  var indexPromise=null;
  function loadSearchIndex(){
    if(indexPromise) return indexPromise;
    var articleIndex=window.CTPBOK_SEARCH_INDEX?Promise.resolve(window.CTPBOK_SEARCH_INDEX):fetch('search.json').then(function(r){if(!r.ok)throw Error('index');return r.json();});
    var operationIndex=fetch('assets/data/operation-search.json').then(function(r){if(!r.ok)throw Error('operation index');return r.json();});
    indexPromise=Promise.allSettled([articleIndex,operationIndex]).then(function(results){
      var all=results.filter(function(r){return r.status==='fulfilled';}).flatMap(function(r){return r.value;});
      return {entries:all,partial:results.some(function(r){return r.status==='rejected';})};
    });
    return indexPromise;
  }
  function scoreEntry(p,terms,normalized){
    var title=(p.title||'').toLowerCase(), content=(p.content||'').toLowerCase(), id=p.id||'';
    var hay=title+' '+content;
    if(!terms.every(function(term){return hay.indexOf(term)>-1;})) return null;
    return (id===normalized?1000:0)+(title===normalized?100:0)+(title.indexOf(normalized)>-1?20:0)+terms.filter(function(t){return title.indexOf(t)>-1;}).length*4+(p.kind==='operation'?2:0);
  }
  function rankEntries(index,query){
    var terms=query.toLowerCase().split(/\s+/).filter(Boolean);
    var normalized=query.trim().toLowerCase();
    return index.map(function(p){
      var score=scoreEntry(p,terms,normalized);
      return score===null?null:{p:p,score:score};
    }).filter(Boolean).sort(function(a,b){return b.score-a.score;});
  }
  // Suggestion ranking: same base score, plus exact/prefix operation-number
  // boosts so "5.6" and "5.6.1" surface their operations first.
  function rankSuggestions(index,query,limit){
    var terms=query.toLowerCase().split(/\s+/).filter(Boolean);
    var normalized=query.trim().toLowerCase();
    var byUrl={};
    index.forEach(function(p){
      var score=scoreEntry(p,terms,normalized);
      if(score===null) return;
      var title=(p.title||'').toLowerCase(), id=p.id||'';
      if(id && id.indexOf(normalized)===0) score+=300;
      if(title.indexOf(normalized)===0) score+=40;
      var prev=byUrl[p.url];
      if(!prev || score>prev.score) byUrl[p.url]={p:p,score:score};
    });
    return Object.keys(byUrl).map(function(k){return byUrl[k];})
      .sort(function(a,b){return b.score-a.score || (a.p.title||'').length-(b.p.title||'').length;})
      .slice(0,limit);
  }
  function safeUrl(url){
    try {
      var u=new URL(url,location.href);
      return (u.origin===location.origin && /^https?:$/.test(u.protocol)) ? u.href : null;
    } catch (_) { return null; }
  }
  function kindLabel(p){
    if(p.kind==='operation') return 'Operation '+(p.id||'');
    if((p.url||'').indexOf('appendix-d')===0) return 'Glossary';
    return 'Article';
  }
  function appendHighlighted(parent,text,terms){
    var lower=text.toLowerCase(), pos=0;
    while(pos<text.length){
      var best=-1,bestTerm='';
      terms.forEach(function(term){
        var i=lower.indexOf(term,pos);
        if(i>-1 && (best===-1 || i<best || (i===best && term.length>bestTerm.length))){best=i;bestTerm=term;}
      });
      if(best===-1){parent.appendChild(document.createTextNode(text.slice(pos)));break;}
      if(best>pos) parent.appendChild(document.createTextNode(text.slice(pos,best)));
      var mark=document.createElement('mark');
      mark.textContent=text.slice(best,best+bestTerm.length);
      parent.appendChild(mark);
      pos=best+bestTerm.length;
    }
  }
  function snippetFor(p,terms){
    var content=(p.content||'').replace(/\s+/g,' ').trim();
    if(!content) return '';
    var lower=content.toLowerCase(), i=-1;
    terms.forEach(function(term){var j=lower.indexOf(term); if(j>-1 && (i===-1||j<i)) i=j;});
    if(i===-1) i=0;
    var start=Math.max(0,i-50), end=Math.min(content.length,i+110);
    return (start>0?'…':'')+content.slice(start,end)+(end<content.length?'…':'');
  }

  var SHORTCUTS=[
    {title:'How to use this reference',url:'how-to-use-this-reference.html',kind:'shortcut',content:'Choose a rapid, structured, advanced or reference approach to your inquiry.'},
    {title:'Practitioner pathways',url:'practitioner-pathways.html',kind:'shortcut',content:'Pathways through the reference by the kind of work you are doing.'},
    {title:'Glossary',url:'appendix-d-cross-referenced-glossary.html',kind:'shortcut',content:'Cross-referenced definitions of the reference’s key terms.'},
    {title:'Computational reference',url:'computational-reference.html',kind:'shortcut',content:'Explore the structured draft operation registry.'}
  ];

  function initSuggestions(input){
    if(!realDOM || !input) return;
    var form=input.closest('form');
    if(!form) return;
    form.classList.add('search-suggest-wrap');
    var listId=input.id+'-suggestions';
    var list=document.createElement('div');
    list.className='search-suggestions'; list.id=listId;
    list.setAttribute('role','listbox');
    list.setAttribute('aria-label','Search suggestions');
    list.hidden=true;
    // The suggestion rows scroll inside this region; the "See all results"
    // row is a direct child of the popup so it stays pinned at the bottom.
    var scrollRegion=document.createElement('div');
    scrollRegion.className='search-suggestions-scroll';
    scrollRegion.setAttribute('role','presentation');
    list.appendChild(scrollRegion);
    var status=document.createElement('div');
    status.className='visually-hidden'; status.setAttribute('aria-live','polite');
    form.append(list,status);
    input.setAttribute('role','combobox');
    input.setAttribute('aria-expanded','false');
    input.setAttribute('aria-controls',listId);
    input.setAttribute('aria-autocomplete','list');
    input.setAttribute('autocomplete','off');

    var items=[], optionEls=[], activeIndex=-1, open=false, timer=null, loadState='idle', requestSeq=0;

    function position(){
      var formRect=form.getBoundingClientRect(), inputRect=input.getBoundingClientRect();
      var width=Math.min(448,window.innerWidth-16);
      // Wide (search-page) input: align under it. Narrow header input:
      // right-align the wider dropdown to it. Clamp inside the viewport.
      var desired=inputRect.width>=320?inputRect.left:inputRect.right-width;
      var left=Math.max(8,Math.min(desired,window.innerWidth-width-8));
      list.style.width=width+'px';
      list.style.left=(left-formRect.left)+'px';
    }
    function setOpen(value){
      open=value; list.hidden=!value;
      input.setAttribute('aria-expanded',String(value));
      if(value) position();
      if(!value){activeIndex=-1;input.removeAttribute('aria-activedescendant');}
    }
    function setActive(index){
      activeIndex=index;
      optionEls.forEach(function(el,i){
        var on=i===index;
        el.classList.toggle('active',on);
        el.setAttribute('aria-selected',String(on));
        if(on){
          input.setAttribute('aria-activedescendant',el.id);
          // The pinned footer row is always visible; only scroll the list.
          if(el.parentNode===scrollRegion) el.scrollIntoView({block:'nearest'});
        }
      });
      if(index<0) input.removeAttribute('aria-activedescendant');
    }
    function addOption(item,index,terms){
      var el=optionEl(item,index,terms);
      optionEls[index]=el;
      // "See all results" pins to the popup bottom, outside the scroll area.
      if(item.allResults) list.appendChild(el); else scrollRegion.appendChild(el);
    }
    function optionEl(item,index,terms){
      var el=document.createElement('div');
      el.className='search-suggestion'+(item.allResults?' search-suggestion-all':'');
      el.id=listId+'-option-'+index;
      el.setAttribute('role','option');
      el.setAttribute('aria-selected','false');
      var title=document.createElement('span'); title.className='search-suggestion-title';
      if(item.allResults) title.textContent='See all results for “'+item.query+'”';
      else appendHighlighted(title,item.p.title||'',terms);
      el.appendChild(title);
      if(!item.allResults){
        var meta=document.createElement('span'); meta.className='search-suggestion-meta';
        meta.textContent=item.p.kind==='shortcut'?'Start here':kindLabel(item.p);
        el.appendChild(meta);
        var snip=snippetFor(item.p,terms);
        if(snip){
          var small=document.createElement('span'); small.className='search-suggestion-snippet';
          appendHighlighted(small,snip,terms);
          el.appendChild(small);
        }
      }
      el.addEventListener('mousedown',function(e){e.preventDefault();});
      el.addEventListener('mouseenter',function(){setActive(index);});
      el.addEventListener('click',function(){go(item);});
      return el;
    }
    function noteEl(text){
      var el=document.createElement('div');
      el.className='search-suggestion-note'; el.textContent=text;
      return el;
    }
    function render(){
      var query=input.value.trim();
      var terms=query.toLowerCase().split(/\s+/).filter(Boolean);
      scrollRegion.replaceChildren();
      Array.from(list.children).forEach(function(el){if(el!==scrollRegion) el.remove();});
      items=[]; optionEls=[]; activeIndex=-1;
      input.removeAttribute('aria-activedescendant');
      if(!query){
        items=SHORTCUTS.map(function(p){return {p:p};});
        items.forEach(function(item,i){addOption(item,i,[]);});
        status.textContent='Search shortcuts. Type to search the CTPBOK.';
        setOpen(true); return;
      }
      if(loadState==='loading'){
        scrollRegion.appendChild(noteEl('Searching…'));
        status.textContent='Searching…';
        setOpen(true); return;
      }
      if(loadState==='failed'){
        scrollRegion.appendChild(noteEl('Suggestions unavailable — press Enter to search.'));
        items=[{allResults:true,query:query}];
        addOption(items[0],0,terms);
        status.textContent='Suggestions unavailable. Press Enter to search.';
        setOpen(true); return;
      }
      var hits=rankSuggestions(loadState.entries,query,8)
        .filter(function(h){return safeUrl(h.p.url);});
      if(!hits.length){
        scrollRegion.appendChild(noteEl('No matches for “'+query+'” — press Enter to search anyway.'));
        items=[{allResults:true,query:query}];
        addOption(items[0],0,terms);
        status.textContent='No suggestions for '+query+'.';
        setOpen(true); return;
      }
      items=hits.map(function(h){return {p:h.p};});
      items.push({allResults:true,query:query});
      items.forEach(function(item,i){addOption(item,i,terms);});
      status.textContent=hits.length+' suggestion'+(hits.length===1?'':'s')+' for '+query+'. Use arrow keys to choose.';
      setOpen(true);
    }
    function ensureIndex(){
      if(loadState!=='idle') return;
      loadState='loading';
      var seq=++requestSeq;
      loadSearchIndex().then(function(result){
        if(seq!==requestSeq) return;
        loadState=result.entries.length?result:'failed';
        if(document.activeElement===input) render();
      }).catch(function(){
        if(seq!==requestSeq) return;
        loadState='failed';
        if(document.activeElement===input) render();
      });
    }
    function go(item){
      setOpen(false);
      if(item.allResults){
        var action=form.getAttribute('action')||'search.html';
        location.href=action+(action.indexOf('?')>-1?'&':'?')+'q='+encodeURIComponent(item.query);
        return;
      }
      var url=safeUrl(item.p.url);
      if(url) location.href=url;
    }
    input.addEventListener('focus',function(){ensureIndex();render();});
    input.addEventListener('input',function(){
      form.classList.toggle('has-query',!!input.value);
      ensureIndex();
      clearTimeout(timer);
      timer=setTimeout(render,120);
    });
    input.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown' || e.key==='ArrowUp'){
        e.preventDefault();
        if(!open){ensureIndex();render();}
        if(!items.length) return;
        var next=e.key==='ArrowDown'
          ? (activeIndex+1)%items.length
          : (activeIndex<=0?items.length-1:activeIndex-1);
        setActive(next);
      } else if(e.key==='Home' && open && items.length){
        e.preventDefault(); setActive(0);
      } else if(e.key==='End' && open && items.length){
        e.preventDefault(); setActive(items.length-1);
      } else if(e.key==='Enter' && open && activeIndex>=0 && items[activeIndex]){
        e.preventDefault(); go(items[activeIndex]);
      } else if(e.key==='Escape' && open){
        e.preventDefault(); e.stopPropagation(); setOpen(false);
      } else if(e.key==='Tab'){
        setOpen(false);
      }
    });
    document.addEventListener('pointerdown',function(e){
      if(open && !form.contains(e.target)) setOpen(false);
    });
    form.addEventListener('focusout',function(e){
      if(open && !form.contains(e.relatedTarget)) setOpen(false);
    });
    window.addEventListener('resize',function(){if(open) position();});
  }
  initSuggestions(headerInput);
  initSuggestions(pageInput);

  // "/" focuses the header search from anywhere outside a text field.
  if(realDOM && headerInput && headerInput.closest('form')){
    var chip=document.createElement('kbd');
    chip.className='search-kbd'; chip.textContent='/'; chip.setAttribute('aria-hidden','true');
    headerInput.closest('form').appendChild(chip);
    document.addEventListener('keydown',function(e){
      if(e.key!=='/' || e.metaKey || e.ctrlKey || e.altKey) return;
      var el=document.activeElement;
      if(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      e.preventDefault();
      headerInput.focus(); headerInput.select();
    });
  }

  if(box){
    if(realDOM) box.setAttribute('aria-live','polite');
    var q=new URLSearchParams(location.search).get('q')||'';
    if(pageInput) pageInput.value=q;
    if(headerInput){headerInput.value=q;headerInput.closest('form').classList.toggle('has-query',!!q);}
    var run=function(index){
      var terms=q.toLowerCase().split(/\s+/).filter(Boolean);
      box.replaceChildren();
      function message(content){var e=document.createElement('p'); e.textContent=content; box.appendChild(e);}
      if(!terms.length){message('Type an operation number, concept, or keyword above.');return;}
      var hits=rankEntries(index,q);
      if(!hits.length){message('No results for '+q+'.');return;}
      message('Showing '+Math.min(50,hits.length)+' of '+hits.length+' results.');
      var ul=document.createElement('ul');
      hits.slice(0,50).forEach(function(h){
        var p=h.p, li=document.createElement('li'), a=document.createElement('a'), small=document.createElement('small');
        var url=safeUrl(p.url);
        if(!url) return;
        a.href=url; a.textContent=p.title;
        var content=p.content||'', i=Math.max(0,content.toLowerCase().indexOf(terms[0]));
        small.textContent=(p.kind==='operation'?'Operation · ':'')+content.slice(Math.max(0,i-60),i+150)+(content.length>i+150?'…':'');
        li.append(a,document.createElement('br'),small);ul.appendChild(li);
      });box.appendChild(ul);
    };
    loadSearchIndex().then(function(result){
      if(!result.entries.length){box.textContent='Search index unavailable.';return;}
      run(result.entries);
      if(result.partial){
        var warning=document.createElement('p');warning.textContent='Some search sources could not be loaded.';box.appendChild(warning);
      }
    });
  }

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

// Reader tools: copy citation, heading anchors, progress/read time,
// recently viewed + bookmarks (localStorage only; nothing leaves the browser).
(function(){
  if(!document.querySelector) return;
  var DOI='10.5281/zenodo.25776736';
  var RECENT_KEY='ctpbok.recent.v1', BOOKMARK_KEY='ctpbok.bookmarks.v1', CAP=12;
  var post=document.querySelector('.post'), content=document.querySelector('.post-content');
  var path=location.pathname.replace(/\/index\.html$/,'/');
  var isHome=path==='/' || /\/ctpbok\/?$/.test(path);
  var isSearch=/\/search\.html$/.test(path);
  var title=(post && post.dataset.pageTitle) || document.title.replace(/\s*\|\s*CTPBOK\s*$/,'');
  var pageUrl=(post && post.dataset.pageUrl) || (location.origin+location.pathname);

  // ---- storage helpers (private mode / quota safe) ----
  function readList(key){
    try {
      var raw=localStorage.getItem(key), list=raw?JSON.parse(raw):[];
      if(!Array.isArray(list)) return [];
      return list.filter(function(e){
        if(!e || typeof e.title!=='string' || typeof e.url!=='string') return false;
        try { var u=new URL(e.url,location.href); return u.origin===location.origin && /^https?:$/.test(u.protocol); }
        catch (_) { return false; }
      }).slice(0,CAP);
    } catch (_) { return []; }
  }
  function writeList(key,list){
    try { localStorage.setItem(key,JSON.stringify(list.slice(0,CAP))); return true; }
    catch (_) { return false; }
  }
  function upsert(list,entry){
    return [entry].concat(list.filter(function(e){return e.url!==entry.url;})).slice(0,CAP);
  }

  // ---- clipboard with textarea fallback, then a selectable dialog ----
  var status=document.createElement('div');
  status.className='visually-hidden'; status.setAttribute('aria-live','polite');
  document.body.appendChild(status);
  function announce(message){ status.textContent=''; status.textContent=message; }
  function showCopyDialog(text){
    if(typeof HTMLDialogElement==='undefined' || !HTMLDialogElement.prototype.showModal){ announce(text); return; }
    var dialog=document.createElement('dialog');
    dialog.className='copy-dialog'; dialog.setAttribute('aria-label','Copy this text');
    var label=document.createElement('p'); label.textContent='Copy this text:';
    var area=document.createElement('textarea');
    area.readOnly=true; area.rows=4; area.value=text; area.setAttribute('aria-label','Text to copy');
    var close=document.createElement('button'); close.type='button'; close.textContent='Close';
    close.addEventListener('click',function(){dialog.close();});
    dialog.addEventListener('close',function(){dialog.remove();});
    dialog.append(label,area,close); document.body.appendChild(dialog);
    dialog.showModal(); area.focus(); area.select();
  }
  function copyText(text,done){
    function fallback(){
      var area=document.createElement('textarea');
      area.value=text; area.setAttribute('readonly','');
      area.style.position='fixed'; area.style.opacity='0';
      document.body.appendChild(area); area.select();
      var ok=false;
      try { ok=document.execCommand('copy'); } catch (_) {}
      area.remove();
      if(ok) done(true); else { showCopyDialog(text); done(false); }
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){done(true);},fallback);
    } else fallback();
  }

  function citationText(){
    if(isHome) return 'Rijos, Avery (2026). The Critical Technical Pluralism Body of Knowledge (CTPBOK), Version 3.0. https://doi.org/'+DOI+' — '+pageUrl;
    return 'Rijos, Avery (2026). “'+title+'.” In The Critical Technical Pluralism Body of Knowledge (CTPBOK), Version 3.0. https://doi.org/'+DOI+' — '+pageUrl;
  }
  function readMinutes(text){
    var words=(text||'').trim().split(/\s+/).filter(Boolean).length;
    return words<100?0:Math.max(1,Math.round(words/200));
  }

  // Exposed for the DOM-stub harness; not a public API.
  window.CTPBOK_READER={citationText:citationText,readMinutes:readMinutes,
    readList:readList,writeList:writeList,upsert:upsert,copyText:copyText};

  if(!post || !content) return;

  // ---- article header tools: citation, bookmark, read time ----
  var tools=post.querySelector('.post-tools'), header=post.querySelector('.post-header');
  if(tools && !isSearch){
    var cite=document.createElement('button');
    cite.type='button'; cite.className='tool-button'; cite.textContent='Copy citation';
    cite.addEventListener('click',function(){
      copyText(citationText(),function(ok){
        if(!ok) return;
        cite.textContent='Copied ✓'; announce('Citation copied.');
        setTimeout(function(){cite.textContent='Copy citation';},2000);
      });
    });
    tools.appendChild(cite);
    if(!isHome){
      var bookmarks=readList(BOOKMARK_KEY);
      var saved=bookmarks.some(function(e){return e.url===pageUrl;});
      var mark=document.createElement('button');
      mark.type='button'; mark.className='tool-button bookmark-button';
      function paintMark(){
        mark.textContent=saved?'★ Bookmarked':'☆ Bookmark';
        mark.setAttribute('aria-pressed',String(saved));
        mark.setAttribute('aria-label',(saved?'Remove bookmark for ':'Bookmark ')+title);
      }
      paintMark();
      mark.addEventListener('click',function(){
        var list=readList(BOOKMARK_KEY);
        if(saved) list=list.filter(function(e){return e.url!==pageUrl;});
        else list=upsert(list,{title:title,url:pageUrl,ts:Date.now()});
        if(writeList(BOOKMARK_KEY,list)){
          saved=!saved; paintMark();
          announce(saved?'Bookmarked. Saved only in this browser.':'Bookmark removed.');
        } else announce('Bookmarks are unavailable in this browser.');
      });
      tools.appendChild(mark);
    }
  }
  if(header && !isSearch){
    var minutes=readMinutes(content.textContent);
    if(minutes){
      var meta=document.createElement('p');
      meta.className='post-meta'; meta.textContent=minutes+' min read';
      header.insertAdjacentElement('afterend',meta);
    }
  }

  // ---- record the visit (articles only; homepage/search excluded) ----
  if(!isHome && !isSearch){
    writeList(RECENT_KEY,upsert(readList(RECENT_KEY),{title:title,url:pageUrl,ts:Date.now()}));
  }

  // ---- heading anchor copy links ----
  content.querySelectorAll('h2[id],h3[id],h4[id]').forEach(function(h){
    if(h.classList.contains('duplicate-heading')) return;
    var label=h.textContent.trim().replace(/\s+/g,' ');
    var button=document.createElement('button');
    button.type='button'; button.className='heading-anchor';
    button.setAttribute('aria-label','Copy link to section: '+label);
    var glyph=document.createElement('span');
    glyph.setAttribute('aria-hidden','true'); glyph.textContent='#';
    button.appendChild(glyph);
    button.addEventListener('click',function(){
      var url=location.origin+location.pathname+'#'+encodeURIComponent(h.id);
      try { history.replaceState(null,'','#'+encodeURIComponent(h.id)); } catch (_) {}
      copyText(url,function(ok){
        if(!ok) return;
        glyph.textContent='✓'; announce('Link to “'+label+'” copied.');
        setTimeout(function(){glyph.textContent='#';},2000);
      });
    });
    h.appendChild(button);
  });

  // ---- deep-link landing below the sticky header ----
  // Native fragment jumps can land before layout/images settle; re-align a
  // few times shortly after load, unless the reader starts scrolling.
  if(location.hash.length>1){
    var userScrolled=false;
    ['wheel','touchmove'].forEach(function(type){
      window.addEventListener(type,function(){userScrolled=true;},{passive:true,once:true});
    });
    var alignHash=function(){
      if(userScrolled) return;
      var id;
      try { id=decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
      var target=document.getElementById(id);
      if(!target) return;
      var headerHeight=parseFloat(getComputedStyle(document.documentElement)
        .getPropertyValue('--header-height'))||72;
      var y=target.getBoundingClientRect().top+window.scrollY-headerHeight-20;
      window.scrollTo({top:Math.max(0,y),behavior:'auto'});
    };
    requestAnimationFrame(alignHash);
    window.addEventListener('load',alignHash);
    setTimeout(alignHash,400);
    window.addEventListener('hashchange',function(){userScrolled=false;requestAnimationFrame(alignHash);});
  }

  // ---- reading progress (article pages) ----
  if(!isHome && !isSearch){
    var bar=document.createElement('div');
    bar.className='reading-progress'; bar.setAttribute('aria-hidden','true');
    var fill=document.createElement('span'); bar.appendChild(fill);
    document.body.appendChild(bar);
    var queued=false;
    var updateProgress=function(){
      queued=false;
      var rect=post.getBoundingClientRect();
      var headerHeight=parseFloat(getComputedStyle(document.documentElement)
        .getPropertyValue('--header-height'))||72;
      var total=rect.height-window.innerHeight+headerHeight;
      var done=headerHeight-rect.top;
      var ratio=total>0?Math.min(1,Math.max(0,done/total)):0;
      fill.style.transform='scaleX('+ratio+')';
    };
    var queueProgress=function(){
      if(!queued){queued=true;requestAnimationFrame(updateProgress);}
    };
    window.addEventListener('scroll',queueProgress,{passive:true});
    window.addEventListener('resize',queueProgress);
    updateProgress();
  }

  // ---- homepage "Continue reading" (recent + bookmarked, local only) ----
  if(isHome){
    var recent=readList(RECENT_KEY), savedList=readList(BOOKMARK_KEY);
    if(recent.length || savedList.length){
      var section=document.createElement('section');
      section.className='continue-reading';
      section.setAttribute('aria-label','Continue reading');
      var heading=document.createElement('h2'); heading.textContent='Continue reading';
      var note=document.createElement('p'); note.className='continue-note';
      note.textContent='Saved only in this browser — nothing leaves your device.';
      section.append(heading,note);
      function linkList(label,entries,removable){
        if(!entries.length) return;
        var sub=document.createElement('h3'); sub.textContent=label;
        var ul=document.createElement('ul');
        entries.forEach(function(entry){
          var li=document.createElement('li'), a=document.createElement('a');
          a.href=entry.url; a.textContent=entry.title; li.appendChild(a);
          if(removable){
            var remove=document.createElement('button');
            remove.type='button'; remove.className='continue-remove';
            remove.textContent='×';
            remove.setAttribute('aria-label','Remove bookmark: '+entry.title);
            remove.addEventListener('click',function(){
              writeList(BOOKMARK_KEY,readList(BOOKMARK_KEY).filter(function(e){return e.url!==entry.url;}));
              li.remove();
              if(!section.querySelector('li')) section.remove();
              announce('Bookmark removed.');
            });
            li.appendChild(remove);
          }
          ul.appendChild(li);
        });
        section.append(sub,ul);
      }
      var bookmarkedUrls=savedList.map(function(e){return e.url;});
      linkList('Bookmarked',savedList,true);
      linkList('Recently viewed',recent.filter(function(e){
        return bookmarkedUrls.indexOf(e.url)===-1;
      }).slice(0,5),false);
      if(recent.length){
        var clear=document.createElement('button');
        clear.type='button'; clear.className='tool-button'; clear.textContent='Clear history';
        clear.addEventListener('click',function(){
          writeList(RECENT_KEY,[]);
          section.remove(); announce('Reading history cleared.');
        });
        section.appendChild(clear);
      }
      // After the intro + "Start with the inquiry you face" block.
      var anchor=null;
      content.querySelectorAll('h2').forEach(function(h){
        if(!anchor && /^Who is the CTPBOK for/.test(h.textContent.trim())) anchor=h;
      });
      if(anchor) anchor.insertAdjacentElement('beforebegin',section);
      else content.appendChild(section);
    }
  }
})();
