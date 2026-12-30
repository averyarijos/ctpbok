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
    var collapseBtn=document.getElementById('nav-collapse-all');
    var expandBtn=document.getElementById('nav-expand-all');
    if(collapseBtn) collapseBtn.addEventListener('click',function(){
      groups.forEach(function(g){ g.open=g.classList.contains('current-group'); });
      saveNavState(); s.scrollTop=0;
    });
    if(expandBtn) expandBtn.addEventListener('click',function(){
      groups.forEach(function(g){ g.open=true; });
      saveNavState();
    });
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
      t.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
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
      t.setAttribute('aria-label','Open navigation menu');
      if(scrim) scrim.hidden=true;
      if(returnFocus) t.focus();
    }
    if(scrim) scrim.addEventListener('click',function(){closeDrawer(true);});
    s.addEventListener('click',function(e){if(e.target.closest('a[href]')) closeDrawer(false);});
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape' && s.classList.contains('open')) closeDrawer(true);
    });
    document.addEventListener('focusin',function(e){
      if(s.classList.contains('open') && !s.contains(e.target) && e.target!==t) closeDrawer(false);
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
  var heroInput=document.getElementById('hero-search-input');
  var indexPromise=null;
  if(typeof window.addEventListener==='function')window.addEventListener('online',function(){indexPromise=null;});
  function loadSearchIndex(){
    if(indexPromise) return indexPromise;
    var articleIndex=window.CTPBOK_SEARCH_INDEX?Promise.resolve(window.CTPBOK_SEARCH_INDEX):fetch('search.json?v=3.1.15').then(function(r){if(!r.ok)throw Error('index');return r.json();});
    var operationIndex=fetch('assets/data/operation-search.json?v=3.1.15').then(function(r){if(!r.ok)throw Error('operation index');return r.json();});
    var glossaryIndex=fetch('assets/data/glossary.json?v=3.1.15').then(function(r){if(!r.ok)throw Error('glossary index');return r.json();}).then(function(entries){
      return entries.map(function(e){return {title:e.term,content:e.definition+' '+(e.distinction||'')+' '+((e.schools||[]).map(function(x){return x.name||x;}).join(' ')),url:e.url,kind:'glossary',aliases:e.aliases,related:e.related,sections:e.sections,operations:e.operations};});
    });
    var schoolIndex=fetch('assets/data/schools.json?v=3.1.15').then(function(r){if(!r.ok)throw Error('school index');return r.json();}).then(function(entries){
      return entries.map(function(e){return {title:e.name,content:e.summary+' '+e.asks,url:e.url,kind:'school'};});
    });
    indexPromise=Promise.allSettled([articleIndex,operationIndex,glossaryIndex,schoolIndex]).then(function(results){
      var all=results.filter(function(r){return r.status==='fulfilled' && Array.isArray(r.value);}).flatMap(function(r){return r.value;})
        .filter(function(p){return p && typeof p.title==='string' && typeof p.url==='string' && safeUrl(p.url);});
      var partial=results.some(function(r){return r.status==='rejected' || !Array.isArray(r.value);});
      return prepareSearchAsync(all).then(function(){return {entries:all,partial:partial};});
    });
    return indexPromise;
  }
  // BEGIN SEARCH ENGINE (pure functions; exercised by tools/search-relevance.test.cjs)
  // All weights and intent cues are local, inspectable configuration, not corpus claims.
  var SEARCH_WEIGHTS={id:10000, exactTitle:360, titlePhrase:110, titlePrefix:35,
    titleTerm:20, aliasTerm:17, bodyTerm:4, fuzzyTerm:12, coverage:24, intent:84};
  var SEARCH_STOP=new Set('a an the how do does did i we you can could should would what which is are was were be been to of for in on with and or my our this that it its me about as by'.split(' '));
  // Cues map only to existing section identifiers. These are retrieval hints,
  // not recommendations, equivalences or interpretations added to the corpus.
  var SEARCH_INTENTS=[
    [/\b(?:compet(?:ing|e)|rival|alternative) (?:claims?|explanations?|hypotheses)\b/,['6.8','3.6.2']],
    [/\b(?:hidden|implicit|unstated|unjustified) (?:assumptions?|premises?)\b/,['4.1']],
    [/\b(?:why|caus\w+|diagnos\w+)\b.*\b(?:fail\w*|broke|breakdown)\b/,['4.3','3.6']],
    [/\b(?:alternative|other|possible) (?:architectures?|designs?|configurations?)\b/,['5.5','5.1']],
    [/\b(?:analy[sz]\w*|map\w*|identify)\b.*\bdependenc\w*\b/,['3.5.1','4.4']],
    [/\b(?:feasible|feasibility|viable|viability)\b/,['6.5','5.6']],
    [/\b(?:critique|test|evaluate|revise|revising)\b.*\b(?:my own|our own|methodolog\w*|analytical framework)\b/,['8.5','8.9']]
  ];
  var searchCache=new WeakMap();
  function normalizeSearch(value){
    return String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
      .toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }
  function searchStem(word){
    if(word.length>4 && /ies$/.test(word)) return word.slice(0,-3)+'y';
    if(word.length>3 && /s$/.test(word) && !/(ss|us|is)$/.test(word)) return word.slice(0,-1);
    return word;
  }
  function searchWords(value){
    return normalizeSearch(value).split(' ').filter(Boolean).map(searchStem);
  }
  function queryWords(query){
    var words=searchWords(query), useful=words.filter(function(w){return !SEARCH_STOP.has(w);});
    return Array.from(new Set(useful.length?useful:words)).slice(0,24);
  }
  function searchId(p){
    return String(p.id||((p.title||'').match(/^\s*§?\s*(\d+(?:\.\d+){1,3})(?![\d.])/)||[])[1]||'');
  }
  function createSearchPreparation(index){
    var vocabulary=new Set(),rows=[],pos=0;
    function next(){
      var p=index[pos++];
      if(!p || typeof p.title!=='string' || typeof p.url!=='string')return;
      var title=normalizeSearch(p.title),titleWords=searchWords(p.title);
      var aliases=(Array.isArray(p.aliases)?p.aliases:[]).filter(function(x){return typeof x==='string';});
      var aliasWords=searchWords(aliases.join(' ')),id=searchId(p);
      titleWords.concat(aliasWords).forEach(function(w){vocabulary.add(w);});
      rows.push({p:p,title:title,titleTokens:titleWords,titleWords:new Set(titleWords),aliasWords:new Set(aliasWords),
        plainTitle:id?normalizeSearch(p.title.replace(/^\s*§?\s*\d+(?:\.\d+){1,3}\s*/,'')):title,
        aliases:aliases.map(normalizeSearch),body:' '+searchWords(p.content).join(' ')+' ',id:id});
    }
    return {
      done:function(){return pos>=index.length;},
      next:next,
      finish:function(){
        var cached={rows:rows,vocabulary:Array.from(vocabulary),vocabularySet:vocabulary};
        searchCache.set(index,cached);return cached;
      }
    };
  }
  function prepareSearch(index){
    var cached=searchCache.get(index);if(cached)return cached;
    var preparation=createSearchPreparation(index);
    while(!preparation.done())preparation.next();
    return preparation.finish();
  }
  // Yield between cold-index batches so the existing loading state paints
  // and user input/navigation remains responsive. Once prepared, all shared
  // search surfaces reuse the same normalized records.
  function prepareSearchAsync(index){
    if(searchCache.has(index))return Promise.resolve();
    var prep=createSearchPreparation(index);
    return new Promise(function(resolve){
      function batch(){
        var deadline=Date.now()+8;
        do{if(!prep.done())prep.next();}while(!prep.done()&&Date.now()<deadline);
        if(prep.done()){prep.finish();resolve();}
        else setTimeout(batch,0);
      }
      setTimeout(batch,0);
    });
  }
  // One substitution, insertion, deletion or adjacent transposition.
  function oneEdit(a,b){
    if(a===b || Math.abs(a.length-b.length)>1) return false;
    if(a.length===b.length){
      var dif=[]; for(var i=0;i<a.length;i++) if(a[i]!==b[i]) dif.push(i);
      return dif.length===1 || (dif.length===2 && dif[1]===dif[0]+1 &&
        a[dif[0]]===b[dif[1]] && a[dif[1]]===b[dif[0]]);
    }
    if(a.length>b.length){var t=a;a=b;b=t;}
    var j=0;while(j<a.length && a[j]===b[j])j++;
    return a.slice(j)===b.slice(j+1);
  }
  function rankEntries(index,query){
    query=String(query||'').trim().slice(0,300);
    var normalized=normalizeSearch(query), terms=queryWords(query), W=SEARCH_WEIGHTS;
    if(!terms.length) return [];
    var prepared=prepareSearch(index), identifier=query.replace(/^§\s*/,'').trim();
    var numeric=/^\d+(?:\.\d+){1,3}\.?$/.test(identifier);
    if(numeric) identifier=identifier.replace(/\.$/,'');
    var hints=[];
    SEARCH_INTENTS.forEach(function(rule){if(rule[0].test(normalized)) hints=hints.concat(rule[1]);});
    var fuzzy=new Map();
    if(terms.length<=3) terms.forEach(function(term){
      if(term.length>=5 && !prepared.vocabularySet.has(term)){
        fuzzy.set(term,prepared.vocabulary.filter(function(w){return w.length>=4 && oneEdit(term,w);}).slice(0,30));
      }
    });
    var best=new Map();
    prepared.rows.forEach(function(row){
      var p=row.p, score=0, matched=0, strong=0;
      if(numeric){
        if(row.id===identifier) score=W.id;
        else if(row.id.indexOf(identifier+'.')===0) score=W.id/10;
        else return;
      }else{
        var exact=row.title===normalized || row.plainTitle===normalized || row.aliases.indexOf(normalized)!==-1;
        if(exact)score+=W.exactTitle;
        if(row.title.indexOf(normalized)!==-1)score+=W.titlePhrase;
        if(row.title.indexOf(normalized)===0)score+=W.titlePrefix;
        terms.forEach(function(t){
          if(row.titleWords.has(t)){score+=W.titleTerm;matched++;strong++;}
          else if(row.aliasWords.has(t)){score+=W.aliasTerm;matched++;strong++;}
          else if(row.body.indexOf(' '+t+' ')!==-1){score+=W.bodyTerm;matched++;}
          else if(t.length>=3 && row.titleTokens.some(function(w){return w.indexOf(t)===0;})){
            score+=W.fuzzyTerm;matched++;strong++;
          }else if(fuzzy.has(t) && fuzzy.get(t).some(function(w){return row.titleWords.has(w)||row.aliasWords.has(w);})){
            score+=W.fuzzyTerm;matched++;strong++;
          }
        });
        var hinted=hints.some(function(id){return row.id===id || row.id.indexOf(id+'.')===0;});
        if(!exact && !hinted && matched<Math.ceil(terms.length*0.6)) return;
        if(!matched && !exact && !hinted) return;
        score+=W.coverage*matched/terms.length;
        if(hinted)score+=W.intent;
        if(strong)score+=3*strong;
        if(p.kind==='operation' && (strong||hinted))score+=3;
      }
      var previous=best.get(p.url);
      if(!previous || score>previous.score)best.set(p.url,{p:p,score:score});
    });
    return Array.from(best.values()).sort(function(a,b){
      return b.score-a.score || a.p.title.length-b.p.title.length ||
        (a.p.url<b.p.url?-1:a.p.url>b.p.url?1:0);
    });
  }
  function rankSuggestions(index,query,limit){
    return rankEntries(index,query).slice(0,limit);
  }
  // END SEARCH ENGINE
  function safeUrl(url){
    try {
      var u=new URL(url,location.href);
      return (u.origin===location.origin && /^https?:$/.test(u.protocol)) ? u.href : null;
    } catch (_) { return null; }
  }
  function kindLabel(p){
    if(p.kind==='operation') return 'Operation '+(p.id||'');
    if(p.kind==='school') return 'School of thought';
    if(p.kind==='glossary' || (p.url||'').indexOf('appendix-d')===0) return 'Glossary';
    var id=searchId(p);
    if(/^[1-8]\.0$/.test(id)) return 'Domain '+id;
    if(/^[1-8]\.\d+$/.test(id)) return 'Component '+id;
    if(/^11\./.test(id)) return 'Comparative analysis';
    if(/^12\./.test(id)) return 'Adjudication / reconfiguration';
    if(/^10\./.test(id)) return 'Tools and techniques';
    if(/^9\./.test(id)) return 'Applied synthesis';
    return 'Article';
  }
  function resultType(p){
    var label=kindLabel(p);
    if(p.kind==='shortcut')return 'Start here';
    return label.replace(/^(Operation|Component|Domain) \d[\d.]*$/,'$1');
  }
  function resultKind(p){
    var type=resultType(p);
    if(type==='Operation')return 'operation';
    if(type==='Component'||type==='Domain')return 'structure';
    if(type==='Glossary')return 'glossary';
    if(type==='Comparative analysis'||type==='Adjudication / reconfiguration'||type==='School of thought')return 'tradition';
    return 'article';
  }
  function displayTerms(query){
    return /^\s*§?\s*\d+(?:\.\d+)+\s*$/.test(query)
      ?[query.replace(/^\s*§\s*/, '').trim()]:queryWords(query);
  }
  // Highlights every case-insensitive substring occurrence (so "manage"
  // marks inside "manager"/"management", preserving casing) with <mark>,
  // built only from text nodes — never innerHTML. Terms are literal, not
  // regex, so "5.6.1" and "c++" match as typed. A trailing-e term also
  // marks its -ing form whole ("manage" -> "managing"), which substring
  // matching alone would miss.
  function appendHighlighted(parent,text,terms){
    var needles=[];
    (terms||[]).filter(Boolean).forEach(function(term){
      needles.push(term);
      if(term.length>3 && term.charAt(term.length-1)==='e')
        needles.push(term.slice(0,-1)+'ing');
    });
    var lower=text.toLowerCase(), pos=0;
    while(pos<text.length){
      var best=-1,bestTerm='';
      needles.forEach(function(term){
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
  // Snippet window centered on the earliest match, trimmed to word
  // boundaries so it never starts/ends mid-word and the matched term
  // (highlighted by appendHighlighted) is always visible in the window.
  function snippetFor(p,terms,before,after){
    var content=(p.content||'')
      .replace(/([A-Z]+)([A-Z][a-z])/g,'$1 $2')
      .replace(/([a-z]{2})([A-Z])/g,'$1 $2')
      .replace(/([A-Za-z]{2})(\d)/g,'$1 $2')
      .replace(/(\d)([A-Za-z]{2})/g,'$1 $2')
      .replace(/\s+/g,' ').trim();
    if(!content) return '';
    var lower=content.toLowerCase(), i=0, best=-1, candidates=[];
    terms.slice(0,24).forEach(function(term){
      if(!term)return;
      for(var pos=0,count=0;count<8;count++){
        var j=lower.indexOf(term,pos);if(j<0)break;
        candidates.push(j);pos=j+term.length;
      }
    });
    candidates.forEach(function(j){
      var windowText=lower.slice(Math.max(0,j-(before||50)),j+(after||110));
      var score=terms.reduce(function(n,t){return n+(windowText.indexOf(t)!==-1?1:0);},0);
      if(score>best || (score===best && j<i)){best=score;i=j;}
    });
    var start=Math.max(0,i-(before||50)), end=Math.min(content.length,i+(after||110));
    if(start>0){
      var firstSpace=content.indexOf(' ',start);
      if(firstSpace>-1 && firstSpace<i) start=firstSpace+1;
    }
    if(end<content.length){
      var lastSpace=content.lastIndexOf(' ',end);
      if(lastSpace>i) end=lastSpace;
    }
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
    var trayHead=document.createElement('div');trayHead.className='search-tray-head';
    trayHead.setAttribute('role','presentation');
    var trayLabel=document.createElement('span');trayLabel.className='search-tray-label';
    var trayCount=document.createElement('span');trayCount.className='search-tray-count';
    trayHead.append(trayLabel,trayCount);
    list.append(trayHead,scrollRegion);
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
      // Homepage hero: dropdown spans the full pill. Elsewhere cap at 448px.
      var wide=form.classList.contains('hero-search-form')||form.classList.contains('search-workspace-form');
      var width=wide?Math.min(formRect.width,window.innerWidth-16):Math.min(560,window.innerWidth-16);
      // Wide (search-page/hero) input: align under it. Narrow header input:
      // right-align the wider dropdown to it. Clamp inside the viewport.
      var desired=wide?formRect.left
        :(inputRect.width>=320?inputRect.left:inputRect.right-width);
      var left=Math.max(8,Math.min(desired,window.innerWidth-width-8));
      list.style.width=width+'px';
      list.style.left=(left-formRect.left)+'px';
      if(!form.classList.contains('hero-search-form')){
        var room=Math.max(120,window.innerHeight-formRect.bottom-16);
        list.style.maxHeight=Math.min(500,room)+'px';
      }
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
      if(!item.allResults){
        el.dataset.resultKind=resultKind(item.p);
        var body=document.createElement('div');body.className='search-option-body';
        var meta=document.createElement('span');meta.className='search-suggestion-meta';
        meta.textContent=resultType(item.p);body.append(meta,title);
        var snip=snippetFor(item.p,terms);
        if(snip){
          var small=document.createElement('span');small.className='search-suggestion-snippet';
          appendHighlighted(small,snip,terms);body.appendChild(small);
        }
        var arrow=document.createElement('span');arrow.className='search-option-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
        el.append(body,arrow);
      }else{
        var footerHint=document.createElement('span');footerHint.className='search-footer-key';footerHint.setAttribute('aria-hidden','true');footerHint.textContent='↵';
        el.append(title,footerHint);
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
      // Landing autofocus stays collapsed until the reader actually
      // interacts (typing, "+", chips, "/", arrow keys, click, refocus).
      // The flag must survive the async index load: deleting it on the
      // autofocus focus event let ensureIndex()'s completion render()
      // pop the shortcuts panel open intermittently.
      if(input.dataset && input.dataset.suppressFocusSuggestions==='true') return;
      var query=input.value.trim().slice(0,300);
      var terms=displayTerms(query);
      scrollRegion.replaceChildren();
      Array.from(list.children).forEach(function(el){if(el!==scrollRegion && el!==trayHead) el.remove();});
      items=[]; optionEls=[]; activeIndex=-1;
      input.removeAttribute('aria-activedescendant');
      trayLabel.textContent=query?'Matching reference entries':'Start here';trayCount.textContent='';
      if(!query){
        items=SHORTCUTS.map(function(p){return {p:p};});
        items.forEach(function(item,i){addOption(item,i,[]);});
        status.textContent='Search shortcuts. Type to search the CTPBOK.';
        setOpen(true); return;
      }
      if(loadState==='loading'){
        var loadingNote=noteEl('Searching…'); loadingNote.classList.add('is-loading'); scrollRegion.appendChild(loadingNote);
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
        trayCount.textContent='0 matches';
        scrollRegion.appendChild(noteEl('No matches for “'+query+'” — press Enter to search anyway.'));
        items=[{allResults:true,query:query}];
        addOption(items[0],0,terms);
        status.textContent='No suggestions for '+query+'.';
        setOpen(true); return;
      }
      trayCount.textContent=hits.length+' shown';
      items=hits.map(function(h){return {p:h.p};});
      items.push({allResults:true,query:query});
      items.forEach(function(item,i){addOption(item,i,terms);});
      status.textContent=hits.length+' suggestion'+(hits.length===1?'':'s')+' for '+query+'. Use arrow keys to choose.';
      setOpen(true);
    }
    function ensureIndex(){
      if(loadState!=='idle' && !(loadState==='failed' && !indexPromise) && !(loadState.partial && navigator.onLine && !indexPromise)) return;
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
    input.addEventListener('focus',function(){
      ensureIndex();
      // Landing autofocus (root / #search) focuses the pill ready to type
      // without popping the shortcuts dropdown over the calm hero; typing,
      // the "+" button, or a later refocus opens suggestions as usual.
      if(input.dataset && input.dataset.suppressFocusSuggestions==='true') return;
      render();
    });
    input.addEventListener('input',function(){
      if(input.dataset) delete input.dataset.suppressFocusSuggestions;
      form.classList.toggle('has-query',!!input.value);
      ensureIndex();
      clearTimeout(timer);
      timer=setTimeout(function(){if(document.activeElement===input)render();},120);
    });
    input.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown' || e.key==='ArrowUp'){
        if(input.dataset) delete input.dataset.suppressFocusSuggestions;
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
    input.addEventListener('pointerdown',function(){
      // A deliberate click into the already-focused pill opens shortcuts.
      if(input.dataset && input.dataset.suppressFocusSuggestions==='true'){
        delete input.dataset.suppressFocusSuggestions; ensureIndex(); render();
      }
    });
    input.addEventListener('blur',function(){
      clearTimeout(timer);
      if(input.dataset) delete input.dataset.suppressFocusSuggestions;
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
  initSuggestions(heroInput);

  // Homepage hero affordances: "+" opens the start-here shortcuts by
  // focusing the pill; example chips fill the pill and run the live
  // suggestions (without JS they link to the search results page).
  if(realDOM && heroInput){
    var plus=document.querySelector('[data-hero-shortcuts]');
    if(plus) plus.addEventListener('click',function(){
      if(heroInput.dataset) delete heroInput.dataset.suppressFocusSuggestions;
      var wasFocused=document.activeElement===heroInput;
      if(wasFocused) heroInput.blur();
      heroInput.focus();
    });
    document.querySelectorAll('[data-hero-query]').forEach(function(chip){
      chip.addEventListener('click',function(e){
        e.preventDefault();
        if(heroInput.dataset) delete heroInput.dataset.suppressFocusSuggestions;
        heroInput.value=chip.dataset.heroQuery||'';
        heroInput.focus();
        heroInput.dispatchEvent(new Event('input',{bubbles:true}));
      });
    });
  }

  // Root URL = search landing: https://averyarijos.github.io/ctpbok/
  // (and /index.html) land on the hero with the pill ready to type, and
  // #search is the explicit deep link to the same state. Autofocus is
  // gated so it never hijacks a content fragment (#reference, article
  // anchors), a back/forward scroll restoration, or a touch device
  // (no keyboard pop); #search is explicit, so it focuses even on touch.
  function heroLandingDecision(opts){
    if(opts.hash==='#search' || opts.hash==='#hero-search-input') return 'explicit';
    if(opts.hash) return 'none'; // content fragment: leave it alone
    if(!opts.finePointer) return 'none'; // coarse/touch: no keyboard pop
    if(opts.navType==='back_forward') return 'none'; // scroll restoration
    if(opts.scrollY>4) return 'none'; // restored mid-page
    return 'autofocus';
  }
  window.CTPBOK_HERO_LANDING={decision:heroLandingDecision};
  if(realDOM && heroInput){
    var focusHeroSearch=function(){
      if(heroInput.dataset) heroInput.dataset.suppressFocusSuggestions='true';
      try { heroInput.focus({preventScroll:true}); }
      catch (_) { heroInput.focus(); }
    };
    var navEntry=(window.performance && performance.getEntriesByType)
      ? performance.getEntriesByType('navigation')[0] : null;
    var landing=heroLandingDecision({
      hash:location.hash||'',
      finePointer:!!(window.matchMedia &&
        matchMedia('(pointer:fine) and (hover:hover)').matches),
      navType:navEntry ? navEntry.type : '',
      scrollY:window.scrollY||0
    });
    if(landing==='explicit'){
      window.scrollTo(0,0);
      focusHeroSearch();
    } else if(landing==='autofocus' &&
        (!document.activeElement || document.activeElement===document.body)){
      focusHeroSearch();
    }
    // Brand/Home links point at root#search; when already on the homepage
    // that is a same-page hash change, so land on the pill then too.
    window.addEventListener('hashchange',function(){
      if(location.hash==='#search' || location.hash==='#hero-search-input'){
        window.scrollTo(0,0);
        focusHeroSearch();
      }
    });
    // Same-hash brand/Home click (already at #search, scrolled down):
    // no hashchange fires, so land on the pill explicitly.
    document.querySelectorAll('a[href$="#search"]').forEach(function(link){
      link.addEventListener('click',function(){
        try {
          var target=new URL(link.href,location.href);
          var norm=function(path){return path.replace(/\/index\.html$/,'/');};
          if(target.origin!==location.origin ||
             norm(target.pathname)!==norm(location.pathname)) return;
        } catch (_) { return; }
        window.scrollTo(0,0);
        focusHeroSearch();
      });
    });
  }

  // Shared with the command palette and cross-reference previews (below).
  window.CTPBOK_SEARCH={load:loadSearchIndex,rank:rankSuggestions,safe:safeUrl,
    kind:kindLabel,type:resultType,resultKind:resultKind,terms:displayTerms,snippet:snippetFor,highlight:appendHighlighted,shortcuts:SHORTCUTS};

  // The global shortcut is handled by the modal below, not by a header input.
  if(realDOM && headerInput && headerInput.closest('form')){
    var chip=document.createElement('button');chip.type='button';
    chip.className='search-kbd search-dialog-trigger';chip.setAttribute('data-open-palette','');
    chip.setAttribute('aria-label','Open search dialog');chip.title='Open search dialog (/ or Ctrl+K)';
    chip.textContent='/';headerInput.closest('form').appendChild(chip);
  }

  if(box){
    if(realDOM) box.setAttribute('aria-busy','true');
    var q=(new URLSearchParams(location.search).get('q')||'').slice(0,300);
    if(pageInput) pageInput.value=q;
    if(headerInput){headerInput.value=q;headerInput.closest('form').classList.toggle('has-query',!!q);}
    var run=function(index){
      var terms=displayTerms(q);
      box.replaceChildren();
      function message(content){var e=document.createElement('p');e.className='search-empty-state'; e.textContent=content; box.appendChild(e);}
      if(!terms.length){message('Type an operation number, concept, or keyword above.');return;}
      var hits=rankEntries(index,q);
      if(!hits.length){message('No results for '+q+'.');return;}
      function category(p){
        var label=kindLabel(p);
        if(label.indexOf('Operation ')===0)return 'Operations';
        if(label.indexOf('Domain ')===0)return 'Domains';
        if(label.indexOf('Component ')===0)return 'Components';
        if(label==='Glossary')return 'Glossary';
        if(label==='School of thought')return 'Schools of thought';
        if(label==='Comparative analysis')return 'Comparative analyses';
        if(label==='Adjudication / reconfiguration')return 'Adjudications / reconfiguration';
        return label;
      }
      var controls=document.createElement('div'),label=document.createElement('label'),filter=document.createElement('select');
      controls.className='search-result-toolbar';filter.id='search-result-type';label.htmlFor=filter.id;label.textContent='Filter by type';
      var counts=new Map();hits.forEach(function(h){var k=category(h.p);counts.set(k,(counts.get(k)||0)+1);});
      function choice(value,name){var opt=document.createElement('option');opt.value=value;opt.textContent=name;filter.appendChild(opt);}
      choice('all','All results ('+hits.length+')');
      Array.from(counts.keys()).sort().forEach(function(k){choice(k,k+' ('+counts.get(k)+')');});
      var requestedType=new URLSearchParams(location.search).get('type');
      if(requestedType==='Glossary'&&!counts.has('Glossary'))choice('Glossary','Glossary (0)');
      if(requestedType&&(counts.has(requestedType)||requestedType==='Glossary'))filter.value=requestedType;
      var summary=document.createElement('p');summary.className='search-result-count';summary.setAttribute('role','status');
      var facet=document.createElement('div');facet.className='search-result-facet';facet.append(label,filter);
      controls.append(summary,facet);box.appendChild(controls);
      var ul=document.createElement('ul');ul.className='search-result-list';box.appendChild(ul);
      var more=document.createElement('button');more.type='button';more.className='search-more-button';more.textContent='Show more results';box.appendChild(more);
      var limit=50;
      function renderResults(){
        var filtered=hits.filter(function(h){return filter.value==='all'||category(h.p)===filter.value;});
        ul.replaceChildren();
        summary.textContent='Showing '+Math.min(limit,filtered.length)+' of '+filtered.length+' results.';
        filtered.slice(0,limit).forEach(function(h){
          var p=h.p, li=document.createElement('li'), a=document.createElement('a'), small=document.createElement('small');
          var url=safeUrl(p.url);if(!url)return;
          li.className='search-result-record';li.dataset.resultKind=resultKind(p);
          a.href=url;a.className='search-result-title';appendHighlighted(a,p.title||'',terms);
          var arrow=document.createElement('span');arrow.className='search-record-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';a.appendChild(arrow);
          var type=document.createElement('span');type.className='search-record-type';type.textContent=resultType(p);
          small.className='search-record-snippet';appendHighlighted(small,snippetFor(p,terms,70,170),terms);
          li.append(type,a,small);
          // Only explicit links in glossary records; never inferred associations.
          var relationships=[].concat(p.related||[],p.sections||[],p.operations||[]);
          var related=relationships.filter(function(r){return r && (r.term||r.title) && safeUrl(r.url);});
          if(related.length){
            var details=document.createElement('details'),heading=document.createElement('summary');
            heading.textContent='Related reference entries';details.appendChild(heading);
            var links=document.createElement('ul'),seen=new Set();
            related.forEach(function(r){
              var u=safeUrl(r.url);if(seen.has(u)||seen.size>=8)return;seen.add(u);
              var item=document.createElement('li'),link=document.createElement('a');
              link.href=u;link.textContent=r.term||r.title;item.appendChild(link);links.appendChild(item);
            });
            details.className='search-record-related';details.appendChild(links);li.appendChild(details);
          }
          ul.appendChild(li);
        });
        if(!filtered.length){var empty=document.createElement('li');empty.className='search-empty-state';empty.textContent='No results in this category. Choose All results to broaden your search.';ul.appendChild(empty);}
        more.hidden=filtered.length<=limit;
      }
      filter.addEventListener('change',function(){
        limit=50;
        try{var current=new URL(location.href);if(filter.value==='all')current.searchParams.delete('type');else current.searchParams.set('type',filter.value);history.replaceState(null,'',current.href);}catch(_){}
        renderResults();
      });
      more.addEventListener('click',function(){
        var previous=limit;limit+=50;renderResults();
        var next=ul.children[previous];if(next){var link=next.querySelector('a');if(link)link.focus();}
      });
      renderResults();
    };
    box.textContent='Searching the reference…';
    loadSearchIndex().then(function(result){
      if(realDOM)box.removeAttribute('aria-busy');
      if(!result.entries.length){box.textContent=navigator.onLine?'Search index unavailable.':'Search index is not on this device yet. Connect once and search, or download the corpus from the Install & offline guide, and search will work offline.';return;}
      run(result.entries);
      if(result.partial){
        var warning=document.createElement('p');warning.className='search-empty-state';warning.textContent='Some search sources could not be loaded.';box.appendChild(warning);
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
  // Shared with the command palette's theme action.
  window.CTPBOK_THEME={toggle:function(){
    var next=root.dataset.theme==='dark'?'light':'dark';
    applyTheme(next);
    try {localStorage.setItem('ctpbok.theme',next);} catch (_) {}
    return next;
  }};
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

  // Bold label paragraphs are the reference's sub-sub sections (Purpose,
  // Inputs, Procedure, ... under each operation). Classify them before
  // building the outline so "On this page" can include every level.
  article.querySelectorAll('p').forEach(function(p){
    var first=p.firstElementChild;
    if(first && first.tagName==='STRONG'){
      var key=first.textContent.trim().replace(/[.:]$/,'');
      if(/^(In practice|Analytical definition|Failure modes and corrections|Limits and handoffs|Completion check|Applicability, interdependencies, and limitations)$/.test(key)) p.classList.add('semantic-label');
      else if(/^(Purpose|Key distinctions|When to use it|Inputs|Procedure|Tools and techniques|Outputs and quality criteria|Worked example|Review and closure|Guiding questions|Component synthesis|Overview|Domain overview|Constituent intellectual operations|Illustrative application|Application|Validation and limits)$/.test(key))p.classList.add('operation-label');
    }
  });

  var panel=document.getElementById('context-panel'), toc=document.getElementById('page-toc');
  // Outline entries: all headings plus label sub-sub sections, in
  // document order. Labels sit one level below their parent heading.
  var outline=[], lastHeadingLevel=2, lastHeadingId='';
  Array.from(article.querySelectorAll('h1[id],h2[id],h3[id],h4[id],h5[id],h6[id],p.operation-label,p.semantic-label,p.glossary-meta')).forEach(function(el){
    if(el.classList.contains('duplicate-heading')) return;
    if(/^H[1-6]$/.test(el.tagName)){
      lastHeadingLevel=Number(el.tagName[1]); lastHeadingId=el.id;
      outline.push({el:el,level:lastHeadingLevel,label:el.textContent});
    } else {
      var strong=el.querySelector('strong');
      var label=(strong?strong.textContent:el.textContent).trim().replace(/[.:]$/,'');
      if(!el.id){
        var slug=label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
        var base=(lastHeadingId?lastHeadingId+'-':'')+slug, id=base, n=2;
        while(document.getElementById(id)) id=base+'-'+(n++);
        el.id=id;
      }
      outline.push({el:el,level:lastHeadingLevel+1,label:label,sub:true});
    }
  });
  var headings=outline.map(function(o){return o.el;});
  if(panel && toc && headings.length){
    var ol=document.createElement('ol'), tocLinks=[];
    var minLevel=Math.min.apply(null,outline.map(function(o){return o.level;}));
    outline.forEach(function(o){
      var li=document.createElement('li'), a=document.createElement('a');
      a.href='#'+encodeURIComponent(o.el.id);a.textContent=o.label;
      li.className='toc-depth-'+Math.min(3,o.level-minLevel)+(o.sub?' toc-label':'');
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
      var parent=-1;
      if(index>=0) for(var j=index-1;j>=0;j--){if(outline[j].level<outline[index].level){parent=j;break;}}
      tocLinks.forEach(function(a,i){
        if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
        a.classList.toggle('toc-parent',i===parent);
      });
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
      button.setAttribute('data-tooltip','Enlarge this figure');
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
  var canonicalPageUrl=(post && post.dataset.pageUrl) || (location.origin+location.pathname);
  var pageUrl=location.origin+location.pathname;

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
    var publication=post && post.dataset.publication;
    if(publication){
      var edition=publication==='web-extension'?'Web extension (not in the Version 3.0 deposit)':publication==='expanded-glossary'?'Expanded web glossary (not the archived glossary)':'Live web reference';
      var date=new Date().toISOString().slice(0,10);
      return 'Rijos, Avery (2026). “'+title+'.” CTPBOK. '+edition+'. '+canonicalPageUrl+' (accessed '+date+'). Related authoritative deposit: https://doi.org/'+DOI+'.';
    }
    if(isHome) return 'Rijos, Avery (2026). The Critical Technical Pluralism Body of Knowledge (CTPBOK), Version 3.0. https://doi.org/'+DOI+' — '+pageUrl;
    return 'Rijos, Avery (2026). “'+title+'.” In The Critical Technical Pluralism Body of Knowledge (CTPBOK), Version 3.0. https://doi.org/'+DOI+' — '+pageUrl;
  }
  function readMinutes(text){
    var words=(text||'').trim().split(/\s+/).filter(Boolean).length;
    return words<100?0:Math.max(1,Math.round(words/200));
  }

  // Exposed for the DOM-stub harness; not a public API.
  window.CTPBOK_READER={citationText:citationText,readMinutes:readMinutes,
    readList:readList,writeList:writeList,upsert:upsert,copyText:copyText,
    announce:announce,title:title,pageUrl:pageUrl,isHome:isHome,isSearch:isSearch,
    recentKey:RECENT_KEY,bookmarkKey:BOOKMARK_KEY};

  if(!post || !content) return;

  // ---- article header tools: citation, bookmark, read time ----
  var tools=post.querySelector('.post-tools'), header=post.querySelector('.post-header');
  if(tools && !isSearch){
    var cite=document.createElement('button');
    cite.type='button'; cite.className='tool-button'; cite.textContent='Copy citation';
    cite.setAttribute('data-tooltip','Copy citation for the current web page');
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
        mark.setAttribute('data-tooltip',saved?'Remove bookmark (this browser only)':'Bookmark (this browser only)');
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
  if(!isSearch){
    var minutes=readMinutes(content.textContent);
    if(minutes){
      var meta=document.createElement('p');
      meta.className='post-meta'; meta.textContent=minutes+' min read';
      if(isHome){
        // Aligned to the centered home column, beside Edit me/Copy citation.
        var bar=post.querySelector('.home-content-bar');
        if(bar) bar.insertBefore(meta,bar.querySelector('.post-tools'));
      } else if(header){
        header.insertAdjacentElement('afterend',meta);
      }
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
    button.setAttribute('data-tooltip','Copy link to this section');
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

// Phase 2 signature features: inquiry router, cross-reference previews,
// command palette (Ctrl/Cmd+K), glossary tap-definitions. All data comes
// from the existing search/operation indexes and assets/data/glossary.json;
// nothing leaves the browser.
(function(){
  if(!document.querySelector) return;
  var search=window.CTPBOK_SEARCH, reader=window.CTPBOK_READER;
  var content=document.querySelector('.post-content');
  var coarse=matchMedia('(pointer: coarse)');
  var canHover=matchMedia('(hover: hover)');

  function clampX(x,width){ return Math.max(8,Math.min(x,window.innerWidth-width-8)); }
  function placeFixed(el,anchorRect,width){
    el.style.width=width+'px';
    el.style.left=clampX(anchorRect.left,width)+'px';
    var height=el.offsetHeight||160;
    var below=anchorRect.bottom+8;
    el.style.top=(below+height>window.innerHeight-8 && anchorRect.top-height-8>8
      ? anchorRect.top-height-8 : below)+'px';
  }
  function baseKey(url){
    try {
      var u=new URL(url,location.href);
      return u.pathname.split('/').pop()+(u.hash||'');
    } catch (_) { return null; }
  }

  // ---- inquiry router (homepage) ----
  var router=document.querySelector('[data-router]');
  function routerSelect(route){
    if(!router) return false;
    var found=false;
    router.querySelectorAll('.router-option').forEach(function(btn){
      var on=btn.dataset.route===route;
      btn.setAttribute('aria-pressed',String(on));
      if(on) found=true;
    });
    router.querySelectorAll('.router-panel').forEach(function(panel){
      panel.hidden=panel.dataset.panel!==route;
    });
    return found;
  }
  if(router){
    var options=Array.from(router.querySelectorAll('.router-option'));
    options.forEach(function(btn,index){
      btn.addEventListener('click',function(){routerSelect(btn.dataset.route);});
      btn.addEventListener('keydown',function(e){
        var next=null;
        if(e.key==='ArrowRight' || e.key==='ArrowDown') next=(index+1)%options.length;
        if(e.key==='ArrowLeft' || e.key==='ArrowUp') next=(index-1+options.length)%options.length;
        if(next!==null){
          e.preventDefault();
          options[next].focus();
          routerSelect(options[next].dataset.route);
        }
      });
    });
  }

  // ---- cross-reference hover previews ----
  var preview=null, previewTimer=null, hideTimer=null, previewFor=null, indexByKey=null;
  function ensureIndexMap(){
    if(indexByKey || !search) return Promise.resolve(indexByKey);
    var glossary=fetch('assets/data/glossary.json?v=3.1.15').then(function(r){
      if(!r.ok) throw Error('glossary');
      return r.json();
    }).then(function(entries){
      return entries.map(function(e){
        return {title:e.term,content:e.definition,url:e.url,kind:'glossary',aliases:e.aliases,related:e.related,sections:e.sections,operations:e.operations};
      });
    });
    return Promise.allSettled([search.load(),glossary]).then(function(results){
      indexByKey={};
      var entries=[];
      if(results[0].status==='fulfilled') entries=entries.concat(results[0].value.entries);
      // Glossary entries last so a #glossary-<term> anchor resolves to the
      // term definition, not the letter-index article that contains it.
      if(results[1].status==='fulfilled') entries=entries.concat(results[1].value);
      entries.forEach(function(p){
        var key=baseKey(p.url);
        if(!key) return;
        // Operation and glossary entries (with anchors) win their exact
        // key; article entries fill the page-only key.
        if(!indexByKey[key] || p.kind==='operation' || p.kind==='glossary') indexByKey[key]=p;
      });
      return indexByKey;
    }).catch(function(){ return null; });
  }
  function previewEntry(link){
    if(!indexByKey) return null;
    var key=baseKey(link.href);
    if(!key) return null;
    return indexByKey[key] || indexByKey[key.split('#')[0]] || null;
  }
  function eligibleLink(link){
    if(!link || !content || !content.contains(link)) return false;
    if(link.closest('h1,h2,h3,h4,h5,h6,.figure-caption,.inquiry-router,.domain-map,.continue-reading,.pagination')) return false;
    if(link.querySelector('img')) return false;
    var href=link.getAttribute('href')||'';
    if(!href || href.charAt(0)==='#') return false;
    var url;
    try { url=new URL(link.href,location.href); } catch (_) { return false; }
    if(url.origin!==location.origin) return false;
    if(url.pathname===location.pathname) return false; // same page
    if(!/\.html$/.test(url.pathname)) return false;
    return true;
  }
  function hidePreview(){
    clearTimeout(previewTimer); clearTimeout(hideTimer);
    if(preview){ preview.hidden=true; }
    if(previewFor) previewFor.removeAttribute('aria-describedby');
    previewFor=null;
  }
  function showPreview(link){
    var entry=previewEntry(link);
    if(!entry || !search.safe(entry.url)) return;
    if(!preview){
      preview=document.createElement('div');
      preview.className='xref-preview'; preview.id='xref-preview';
      preview.setAttribute('role','dialog');
      preview.hidden=true;
      document.body.appendChild(preview);
      preview.addEventListener('mouseenter',function(){clearTimeout(hideTimer);});
      preview.addEventListener('mouseleave',function(){
        hideTimer=setTimeout(hidePreview,300);
      });
    }
    preview.replaceChildren();
    var meta=document.createElement('span');
    meta.className='xref-preview-meta'; meta.textContent=search.kind(entry);
    var title=document.createElement('span');
    title.className='xref-preview-title'; title.textContent=entry.title||'';
    var body=document.createElement('span');
    body.className='xref-preview-body';
    // Search-index content is stripped HTML; block boundaries can lose
    // their separating space ("indexParameter"). Restore the obvious ones.
    var text=(entry.content||'').replace(/\s+/g,' ')
      .replace(/([.!?])([A-Z])/g,'$1 $2')
      .replace(/([a-z])([A-Z][a-z])/g,'$1 $2').trim();
    if(entry.title && text.indexOf(entry.title)===0) text=text.slice(entry.title.length).trim();
    body.textContent=text.length>240?text.slice(0,240).replace(/\s+\S*$/,'')+'…':text;
    var open=document.createElement('a');
    open.className='xref-preview-open'; open.href=search.safe(entry.url);
    open.textContent='Open →';
    preview.append(meta,title,body,open);
    preview.setAttribute('aria-label','Preview: '+(entry.title||'cross-reference'));
    preview.hidden=false;
    previewFor=link;
    link.setAttribute('aria-describedby','xref-preview');
    placeFixed(preview,link.getBoundingClientRect(),Math.min(352,window.innerWidth-16));
  }
  function schedulePreview(link){
    clearTimeout(hideTimer); clearTimeout(previewTimer);
    // Never leave a previous link's card or aria label in place while the
    // next preview is pending.
    if(previewFor && previewFor!==link){
      previewFor.removeAttribute('aria-describedby');
      if(preview) preview.hidden=true;
    }
    previewTimer=setTimeout(function(){
      ensureIndexMap().then(function(){
        if(previewFor===link || document.activeElement===link || link.matches(':hover')){
          showPreview(link);
        }
      });
    },250);
    previewFor=link;
  }
  if(content && search){
    content.addEventListener('mouseover',function(e){
      if(!canHover.matches) return;
      var link=e.target.closest('a[href]');
      if(link && eligibleLink(link) && link!==previewFor) schedulePreview(link);
    });
    content.addEventListener('mouseout',function(e){
      var link=e.target.closest('a[href]');
      if(link && link===previewFor && !link.contains(e.relatedTarget)){
        clearTimeout(previewTimer);
        hideTimer=setTimeout(hidePreview,300);
      }
    });
    content.addEventListener('focusin',function(e){
      var link=e.target.closest('a[href]');
      if(link && eligibleLink(link)) schedulePreview(link);
    });
    content.addEventListener('focusout',function(e){
      var link=e.target.closest('a[href]');
      if(link && link===previewFor && !(preview && preview.contains(e.relatedTarget))){
        hideTimer=setTimeout(hidePreview,150);
      }
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape' && preview && !preview.hidden) hidePreview();
    });
    window.addEventListener('scroll',function(){
      if(preview && !preview.hidden) hidePreview();
    },{passive:true});
    // Warm the preview indexes during idle time so the first hover is
    // instant; skipped when the reader asked to save data.
    var saveData=navigator.connection && navigator.connection.saveData;
    if(!saveData){
      var warm=function(){ ensureIndexMap(); };
      if(window.requestIdleCallback) requestIdleCallback(warm,{timeout:4000});
      else setTimeout(warm,2500);
    }
  }

  // ---- command palette (Ctrl/Cmd+K) ----
  var palette=null, paletteInput=null, paletteList=null, paletteItems=[],
      paletteActive=-1, paletteOpen=false, paletteReturnFocus=null, paletteSeq=0, paletteClose=null, paletteStatus=null, paletteInert=[];
  var ACTIONS=[
    {title:'Copy citation for this page',meta:'Action',action:'cite'},
    {title:'Toggle light / dark theme',meta:'Action',action:'theme'},
    {title:'About the author',meta:'Page',url:'about-the-author.html'},
    {title:'How to use this reference',meta:'Page',url:'how-to-use-this-reference.html'}
  ];
  function buildPalette(){
    palette=document.createElement('div');
    palette.className='palette-overlay'; palette.hidden=true;
    var dialog=document.createElement('div');
    dialog.className='palette'; dialog.setAttribute('role','dialog');
    dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','palette-heading');
    var bar=document.createElement('div');bar.className='palette-header';
    var heading=document.createElement('h2');heading.id='palette-heading';heading.textContent='Search the CTPBOK';
    paletteClose=document.createElement('button');paletteClose.type='button';paletteClose.className='palette-close';paletteClose.setAttribute('aria-label','Close search dialog');paletteClose.textContent='×';
    bar.append(heading,paletteClose);
    var field=document.createElement('div');field.className='palette-field';
    var icon=document.createElement('span');icon.className='search-workspace-icon';icon.setAttribute('aria-hidden','true');field.appendChild(icon);
    paletteInput=document.createElement('input');
    paletteInput.type='search'; paletteInput.className='palette-input';
    paletteInput.placeholder='Ask a question or find a reference…';paletteInput.maxLength=300;
    paletteInput.setAttribute('role','combobox');
    paletteInput.setAttribute('aria-expanded','true');
    paletteInput.setAttribute('aria-controls','palette-list');
    paletteInput.setAttribute('aria-autocomplete','list');
    paletteInput.setAttribute('aria-label','Command palette search');
    paletteInput.setAttribute('autocomplete','off');
    paletteList=document.createElement('div');
    paletteList.className='palette-list'; paletteList.id='palette-list';
    paletteList.setAttribute('role','listbox');
    paletteList.setAttribute('aria-label','Results');
    var hint=document.createElement('div');
    hint.className='palette-hint';
    hint.textContent='↑ ↓ Navigate     ↵ Open     Esc Close';
    paletteStatus=document.createElement('div');paletteStatus.className='visually-hidden';paletteStatus.setAttribute('role','status');
    field.appendChild(paletteInput);dialog.append(bar,field,paletteList,hint,paletteStatus);
    palette.appendChild(dialog);
    document.body.appendChild(palette);
    palette.addEventListener('pointerdown',function(e){
      if(e.target===palette) closePalette();
    });
    paletteInput.addEventListener('input',function(){renderPalette();});
    paletteInput.addEventListener('keydown',paletteKeydown);
    paletteClose.addEventListener('click',closePalette);
    dialog.addEventListener('keydown',function(e){
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closePalette();}
      if(e.key==='Tab'){e.preventDefault();(document.activeElement===paletteClose?paletteInput:paletteClose).focus();}
    });
  }
  function paletteRow(item,index,terms){
    var el=document.createElement('div');
    el.className='palette-item'; el.id='palette-option-'+index;
    el.setAttribute('role','option'); el.setAttribute('aria-selected','false');
    var title=document.createElement('span');
    title.className='palette-item-title';
    if(search && terms && terms.length) search.highlight(title,item.title,terms);
    else title.textContent=item.title;
    var meta=document.createElement('span');
    meta.className='palette-item-meta'; meta.textContent=item.meta||'';
    if(item.kind)el.dataset.resultKind=item.kind;
    var body=document.createElement('div');body.className='palette-item-body';body.append(meta,title);
    if(item.snippet){var snip=document.createElement('span');snip.className='palette-item-snippet';search.highlight(snip,item.snippet,terms||[]);body.appendChild(snip);}
    var arrow=document.createElement('span');arrow.className='search-option-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
    el.append(body,arrow);
    el.addEventListener('mouseenter',function(){setPaletteActive(index);});
    el.addEventListener('mousedown',function(e){e.preventDefault();});
    el.addEventListener('click',function(){activatePalette(item);});
    return el;
  }
  function setPaletteActive(index){
    paletteActive=index;
    Array.from(paletteList.children).forEach(function(el,i){
      var on=i===index;
      el.classList.toggle('active',on);
      if(el.getAttribute('role')==='option') el.setAttribute('aria-selected',String(on));
      if(on){
        paletteInput.setAttribute('aria-activedescendant',el.id);
        el.scrollIntoView({block:'nearest'});
      }
    });
    if(index<0) paletteInput.removeAttribute('aria-activedescendant');
  }
  function renderPalette(){
    if(!palette) return;
    var query=paletteInput.value.trim().slice(0,300);
    var seq=++paletteSeq;
    paletteItems=[]; paletteActive=-1;
    paletteList.replaceChildren();
    paletteInput.removeAttribute('aria-activedescendant');
    function addSection(label,items,terms){
      if(!items.length) return;
      var head=document.createElement('div');
      head.className='palette-section'; head.textContent=label;
      head.setAttribute('role','presentation');
      paletteList.appendChild(head);
      items.forEach(function(item){
        paletteItems.push(item);
        paletteList.appendChild(paletteRow(item,paletteList.children.length,terms));
      });
    }
    if(!query){
      if(search)addSection('Start here',search.shortcuts.map(function(p){return {title:p.title,meta:'Reference',url:p.url};}));
      addSection('Actions',ACTIONS.slice());
      if(reader){
        var seen={};
        var bookmarks=reader.readList(reader.bookmarkKey).map(function(e){
          seen[e.url]=true;
          return {title:e.title,meta:'Bookmarked',url:e.url};
        });
        var recent=reader.readList(reader.recentKey).filter(function(e){
          return !seen[e.url];
        }).slice(0,5).map(function(e){
          return {title:e.title,meta:'Recent',url:e.url};
        });
        addSection('Bookmarked',bookmarks);
        addSection('Recently viewed',recent);
      }
      if(paletteItems.length){
        var first=paletteList.querySelector('.palette-item');
        setPaletteActive(Array.from(paletteList.children).indexOf(first));
      }
      return;
    }
    var actionHits=ACTIONS.filter(function(a){
      return a.title.toLowerCase().indexOf(query.toLowerCase())>-1;
    });
    var terms=search?search.terms(query):query.toLowerCase().split(/\s+/);
    if(!search){ addSection('Actions',actionHits,terms); return; }
    var loading=document.createElement('div');
    loading.className='palette-note is-loading'; loading.textContent='Searching…';
    paletteList.appendChild(loading);paletteStatus.textContent='Searching the reference…';
    search.load().then(function(result){
      if(seq!==paletteSeq || !paletteOpen) return;
      paletteItems=[]; paletteList.replaceChildren();
      var hits=search.rank(result.entries,query,10)
        .filter(function(h){return search.safe(h.p.url);})
        .map(function(h){
          return {title:h.p.title,meta:search.type(h.p),url:h.p.url,kind:search.resultKind(h.p),snippet:search.snippet(h.p,terms)};
        });
      addSection('Matching reference entries',hits,terms);
      paletteStatus.textContent=hits.length+' matching entries.';
      addSection('Actions',actionHits,terms);
      if(!paletteItems.length){
        var note=document.createElement('div');
        note.className='palette-note';
        note.textContent='No matches for “'+query+'”.';
        paletteList.appendChild(note);
      } else setPaletteActive(1); // first row after the section head
      addSection('Search results page',[{title:'View all results',meta:'Search',url:'search.html?q='+encodeURIComponent(query)}]);
    }).catch(function(){
      if(seq!==paletteSeq) return;
      paletteList.replaceChildren();
      var note=document.createElement('div');
      note.className='palette-note';
      note.textContent='Search unavailable.';
      paletteList.appendChild(note);
    });
  }
  function activatePalette(item){
    closePalette();
    if(item.action==='cite' && reader){
      reader.copyText(reader.citationText(),function(ok){
        if(ok) reader.announce('Citation copied.');
      });
      return;
    }
    if(item.action==='theme' && window.CTPBOK_THEME){
      var next=window.CTPBOK_THEME.toggle();
      if(reader) reader.announce(next==='dark'?'Dark theme.':'Light theme.');
      return;
    }
    if(item.url && search){
      var url=search.safe(item.url);
      if(url) location.href=url;
    }
  }
  function paletteKeydown(e){
    var rows=Array.from(paletteList.querySelectorAll('.palette-item'));
    if(e.key==='Escape'){
      e.preventDefault(); e.stopPropagation(); closePalette();
    } else if(e.key==='ArrowDown' || e.key==='ArrowUp'){
      e.preventDefault();
      if(!rows.length) return;
      var current=rows.findIndex(function(el){return el.classList.contains('active');});
      var next=e.key==='ArrowDown'
        ? (current+1)%rows.length
        : (current<=0?rows.length-1:current-1);
      setPaletteActive(Array.from(paletteList.children).indexOf(rows[next]));
    } else if(e.key==='Enter'){
      e.preventDefault();
      var activeEl=paletteList.children[paletteActive];
      if(activeEl){
        var idx=rows.indexOf(activeEl);
        if(idx>-1 && paletteItems[idx]) activatePalette(paletteItems[idx]);
      }
    }
  }
  function openPalette(){
    if(!palette) buildPalette();
    if(paletteOpen) return;
    paletteReturnFocus=document.activeElement;
    paletteOpen=true; palette.hidden=false;
    paletteInert=Array.from(document.body.children).filter(function(el){return el!==palette&&!el.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(el.tagName);});
    paletteInert.forEach(function(el){el.inert=true;});
    document.body.classList.add('search-dialog-open');
    paletteInput.value='';
    renderPalette();
    paletteInput.focus();
    if(search) search.load(); // warm the index
  }
  function closePalette(){
    if(!palette || !paletteOpen) return;
    paletteOpen=false; palette.hidden=true;paletteSeq++;
    paletteInert.forEach(function(el){el.inert=false;});paletteInert=[];
    document.body.classList.remove('search-dialog-open');
    if(paletteReturnFocus && paletteReturnFocus.focus){
      if(paletteReturnFocus.id==='hero-search-input'&&!paletteReturnFocus.value)paletteReturnFocus.dataset.suppressFocusSuggestions='true';
      paletteReturnFocus.focus({preventScroll:true});
    }
  }
  document.querySelectorAll('[data-open-palette]').forEach(function(btn){btn.addEventListener('click',openPalette);});
  document.addEventListener('keydown',function(e){
    if(e.defaultPrevented||e.isComposing)return;
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&!paletteOpen){
      var active=document.activeElement;
      var editable=active&&(active.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName));
      // A blank focused hero search is the landing page default; slash should
      // still summon the modal. Never hijack a query being typed.
      var blankSearch=active&&active.type==='search'&&!active.value&&/^(hero-search-input|search-input|search-page-input)$/.test(active.id);
      if(!editable||blankSearch){e.preventDefault();openPalette();}
      return;
    }
    if((e.ctrlKey || e.metaKey) && !e.altKey && (e.key==='k' || e.key==='K')){
      e.preventDefault();
      if(paletteOpen) closePalette(); else openPalette();
    }
  });

  // ---- glossary tap-definitions + mass cross-linking ----
  // Every technical term is defined in the glossary (no assumed knowledge);
  // the first mention in an article becomes a tap-definition, and each
  // article ends with a Cross-references panel linking the concepts it
  // uses, the schools of thought they come from, and the sections it cites.
  var glossaryMarked=0, glossaryPopover=null, glossaryFor=null, crossRefCount=0;
  var isGlossaryPage=/glossary-index\.html$|appendix-d-cross-referenced-glossary\.html$|glossary-schools\.html$|school-[a-z0-9-]+\.html$/.test(location.pathname);
  var isArticle=content && reader && !reader.isHome && !reader.isSearch && !isGlossaryPage;
  function hideGlossary(returnFocus){
    if(glossaryPopover) glossaryPopover.hidden=true;
    if(glossaryFor){
      glossaryFor.setAttribute('aria-expanded','false');
      if(returnFocus) glossaryFor.focus();
    }
    glossaryFor=null;
  }
  function glossaryLink(url,text,className){
    var a=document.createElement('a');
    a.href=search?search.safe(url)||url:url;
    a.textContent=text; if(className) a.className=className;
    return a;
  }
  function showGlossary(button,entry){
    if(glossaryFor===button && glossaryPopover && !glossaryPopover.hidden){
      hideGlossary(false); return;
    }
    hideGlossary(false);
    if(!glossaryPopover){
      glossaryPopover=document.createElement('div');
      glossaryPopover.className='glossary-popover'; glossaryPopover.id='glossary-popover';
      glossaryPopover.setAttribute('role','dialog');
      glossaryPopover.hidden=true;
      document.body.appendChild(glossaryPopover);
    }
    glossaryPopover.replaceChildren();
    var term=document.createElement('span');
    term.className='glossary-popover-term'; term.textContent=entry.term;
    var def=document.createElement('span');
    def.className='glossary-popover-def'; def.textContent=entry.definition;
    glossaryPopover.append(term,def);
    if(entry.distinction){
      var dist=document.createElement('span');
      dist.className='glossary-popover-distinction'; dist.textContent=entry.distinction;
      glossaryPopover.appendChild(dist);
    }
    if(entry.schools && entry.schools.length){
      var schools=document.createElement('span');
      schools.className='glossary-popover-meta';
      schools.appendChild(document.createTextNode('School of thought: '));
      entry.schools.forEach(function(school,i){
        if(i) schools.appendChild(document.createTextNode(' · '));
        schools.appendChild(glossaryLink(school.url,school.name));
      });
      glossaryPopover.appendChild(schools);
    }
    if(entry.related && entry.related.length){
      var related=document.createElement('span');
      related.className='glossary-popover-meta';
      related.appendChild(document.createTextNode('Related: '));
      entry.related.slice(0,5).forEach(function(rel,i){
        if(i) related.appendChild(document.createTextNode(' · '));
        related.appendChild(glossaryLink(rel.url,rel.term));
      });
      glossaryPopover.appendChild(related);
    }
    glossaryPopover.appendChild(glossaryLink(entry.url,'Full glossary entry →','glossary-popover-link'));
    glossaryPopover.setAttribute('aria-label','Definition: '+entry.term);
    glossaryPopover.hidden=false;
    glossaryFor=button;
    button.setAttribute('aria-expanded','true');
    placeFixed(glossaryPopover,button.getBoundingClientRect(),
      Math.min(340,window.innerWidth-16));
  }
  // First-mention marking with a first-word index, so hundreds of terms
  // and aliases stay fast even on the longest articles.
  function markGlossary(entries){
    var byFirstWord={};
    entries.filter(function(e){return e.mark;}).forEach(function(entry){
      [entry.term].concat(entry.aliases||[]).forEach(function(name){
        var key=name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)[0];
        if(!key) return;
        (byFirstWord[key]=byFirstWord[key]||[]).push({name:name,lower:name.toLowerCase(),entry:entry});
      });
    });
    Object.keys(byFirstWord).forEach(function(key){
      byFirstWord[key].sort(function(a,b){return b.name.length-a.name.length;});
    });
    if(!content) return {count:0,found:[]};
    var marked={}, found=[], count=0, CAP=80;
    var blocks=content.querySelectorAll('p,li,td,blockquote');
    for(var b=0;b<blocks.length && count<CAP;b++){
      var block=blocks[b];
      if(block.closest('.figure-caption,.inquiry-router,.domain-map,.continue-reading,.cross-reference-panel,pre,code')) continue;
      if(block.classList.contains('figure-caption')) continue;
      var walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT,{
        acceptNode:function(node){
          var parent=node.parentElement;
          if(!parent || parent.closest('a,button,code,pre,h1,h5,h6,.glossary-term,.cross-reference-panel')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes=[];
      while(walker.nextNode()) nodes.push(walker.currentNode);
      for(var n=0;n<nodes.length && count<CAP;n++){
        var node=nodes[n];
        while(count<CAP){
          var text=node.nodeValue, lower=text.toLowerCase();
          var wordPattern=/[a-z0-9]+/g, match, hit=null;
          while((match=wordPattern.exec(lower))!==null){
            var candidates=byFirstWord[match[0]];
            if(!candidates) continue;
            for(var c=0;c<candidates.length;c++){
              var cand=candidates[c];
              if(marked[cand.entry.term.toLowerCase()]) continue;
              if(lower.substr(match.index,cand.lower.length)!==cand.lower) continue;
              var afterChar=text.charAt(match.index+cand.lower.length);
              if(/[A-Za-z0-9]/.test(afterChar)) continue;
              hit={index:match.index,length:cand.lower.length,entry:cand.entry};
              break;
            }
            if(hit) break;
          }
          if(!hit) break;
          marked[hit.entry.term.toLowerCase()]=true; count++; found.push(hit.entry);
          var after=node.splitText(hit.index);
          var label=after.nodeValue.slice(0,hit.length);
          after.nodeValue=after.nodeValue.slice(hit.length);
          var button=document.createElement('button');
          button.type='button'; button.className='glossary-term';
          button.textContent=label;
          button.setAttribute('aria-haspopup','dialog');
          button.setAttribute('aria-expanded','false');
          button.setAttribute('aria-label','Definition of '+hit.entry.term);
          (function(btn,ent){
            btn.addEventListener('click',function(){showGlossary(btn,ent);});
          })(button,hit.entry);
          node.parentNode.insertBefore(button,after);
          node=after;
        }
      }
    }
    return {count:count,found:found};
  }
  // Number cross-links: every section/component/operation reference in
  // the text (§9.1, §§8.5 and 8.9, bare 1.1.1) links to its target, so
  // the numbered architecture is interdependent like the glossary.
  var numberLinks=0;
  function linkNumbers(sections,operations){
    if(!content) return 0;
    var byId={};
    (sections||[]).forEach(function(sec){byId[sec.id]={title:sec.title,url:sec.url};var m=sec.id.match(/^(\d+)\.0$/);if(m)byId[m[1]]={title:sec.title,url:sec.url};});
    (operations||[]).forEach(function(op){byId[op.id]={title:op.title,url:op.url};});
    var current=(document.title.match(/^(\d+\.\d+(?:\.\d+(?:\.\d+)?)?)\b/)||[])[1];
    var blocks=content.querySelectorAll('p,li,td,blockquote,h2,h3,h4');
    var count=0;
    blocks.forEach(function(block){
      if(block.closest('.figure-caption,.inquiry-router,.domain-map,.continue-reading,.cross-reference-panel,pre,code')) return;
      var walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT,{
        acceptNode:function(node){
          var parent=node.parentElement;
          if(!parent || parent.closest('a,button,code,pre,h1,h5,h6,.glossary-term,.cross-reference-panel')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes=[];
      while(walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function(node){
        while(true){
          var text=node.nodeValue;
          var pattern=/(§§?\s*|Section\s+|section\s+)?(\d{1,2}(?:\.\d{1,2}(?:\.\d{1,2}(?:\.\d{1,2})?)?)?)(?!\d|\.\d)/g;
          var match, hit=null;
          while((match=pattern.exec(text))!==null){
            var id=match[2];
            if(!byId[id] || id===current) continue;
            var before=text.slice(Math.max(0,match.index-14),match.index);
            var after=text.slice(match.index+match[0].length,match.index+match[0].length+3);
            if(!match[1] && match[2].indexOf('.')<0) continue;
            if(!match[1]){
              // Bare numbers: skip versions, figures, decimals, money, percents.
              if(/(?:^|\s)(?:v|version|figure|fig\.|table|chapter|page|doi:?|\$|€|£)\s*$/i.test(before)) continue;
              if(/^\s*%/.test(after)) continue;
              if(/[\d.]$/.test(before)) continue;
            }
            hit={index:match.index,length:match[0].length,id:id};
            break;
          }
          if(!hit) break;
          var afterNode=node.splitText(hit.index);
          var label=afterNode.nodeValue.slice(0,hit.length);
          afterNode.nodeValue=afterNode.nodeValue.slice(hit.length);
          var a=document.createElement('a');
          a.className='number-link';
          a.href=search?search.safe(byId[hit.id].url)||byId[hit.id].url:byId[hit.id].url;
          a.textContent=label;
          a.setAttribute('aria-label',byId[hit.id].title);
          node.parentNode.insertBefore(a,afterNode);
          node=afterNode; count++;
        }
      });
    });
    return count;
  }
  // Wikipedia-style hub at the foot of every article: concepts used here,
  // their schools of thought, and the sections this article cites.
  function buildCrossReferences(found){
    if(!content || !found.length) return 0;
    var panel=document.createElement('section');
    panel.className='cross-reference-panel';
    panel.setAttribute('aria-label','Cross-references');
    var heading=document.createElement('h2');
    heading.textContent='Cross-references';
    var intro=document.createElement('p');
    intro.className='cross-reference-intro';
    intro.textContent='No term is assumed. Concepts used in this article are defined in the glossary and grouped by school of thought.';
    panel.append(heading,intro);
    function chipList(label,links){
      if(!links.length) return;
      var row=document.createElement('p');
      row.className='cross-reference-row';
      var strong=document.createElement('strong');
      strong.textContent=label;
      row.appendChild(strong);
      links.forEach(function(link){
        row.appendChild(glossaryLink(link.url,link.text,'cross-reference-chip'));
      });
      panel.appendChild(row);
    }
    var concepts=found.slice().sort(function(a,b){return a.term.localeCompare(b.term);})
      .slice(0,48).map(function(e){return {text:e.term,url:e.url};});
    chipList('Concepts defined',concepts);
    var schoolMap={};
    found.forEach(function(e){
      (e.schools||[]).forEach(function(school){schoolMap[school.name]=school;});
    });
    chipList('Schools of thought',Object.keys(schoolMap).sort().map(function(name){
      return {text:name,url:schoolMap[name].url};
    }));
    var sectionMap={};
    content.querySelectorAll('a[href]').forEach(function(a){
      var href=a.getAttribute('href')||'';
      var m=href.match(/^((?:\d+-\d+|tradition|adjudication)-[a-z0-9-]+\.html)(#[a-z0-9-]+)?$/);
      if(!m || sectionMap[m[1]]) return;
      var label=(a.textContent||'').replace(/\s+/g,' ').trim();
      if(label.length>90) label=label.slice(0,90)+'…';
      sectionMap[m[1]]={text:label||m[1],url:href};
    });
    chipList('Sections cited',Object.keys(sectionMap).slice(0,24).map(function(k){return sectionMap[k];}));
    var opMap={};
    content.querySelectorAll('a[href*="#"]').forEach(function(a){
      var href=a.getAttribute('href')||'';
      var label=(a.textContent||'').replace(/\s+/g,' ').trim();
      var m=label.match(/^(\d+\.\d+\.\d+(?:\.\d+)?)\b/);
      if(m && !opMap[m[1]]) opMap[m[1]]={text:label.slice(0,80),url:href};
    });
    chipList('Operations cited',Object.keys(opMap).sort().slice(0,24).map(function(k){return opMap[k];}));
    var hub=document.createElement('p');
    hub.className='cross-reference-hub';
    hub.appendChild(glossaryLink('appendix-d-cross-referenced-glossary.html','Browse the full glossary →'));
    hub.appendChild(document.createTextNode('  ·  '));
    hub.appendChild(glossaryLink('glossary-schools.html','Glossary by school of thought →'));
    panel.appendChild(hub);
    content.appendChild(panel);
    return concepts.length;
  }
  if(isArticle || isGlossaryPage){
    Promise.allSettled([
      fetch('assets/data/sections.json?v=3.1.15').then(function(r){return r.ok?r.json():[];}),
      fetch('assets/data/operation-search.json?v=3.1.15').then(function(r){return r.ok?r.json():[];})
    ]).then(function(results){
      var sections=results[0].status==='fulfilled'?results[0].value:[];
      var operations=results[1].status==='fulfilled'?results[1].value:[];
      numberLinks=linkNumbers(sections,operations);
    }).catch(function(){ /* cross-links are an enhancement */ });
  }
  if(isArticle){
    fetch('assets/data/glossary.json?v=3.1.15').then(function(r){
      if(!r.ok) throw Error('glossary');
      return r.json();
    }).then(function(entries){
      var result=markGlossary(entries);
      glossaryMarked=result.count;
      crossRefCount=buildCrossReferences(result.found);
    }).catch(function(){ /* definitions are an enhancement */ });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape' && glossaryPopover && !glossaryPopover.hidden){
        hideGlossary(true);
      }
    });
    document.addEventListener('pointerdown',function(e){
      if(glossaryPopover && !glossaryPopover.hidden &&
         !glossaryPopover.contains(e.target) && e.target!==glossaryFor){
        hideGlossary(false);
      }
    });
  }

  // Exposed for the DOM-stub harness; not a public API.
  window.CTPBOK_PHASE2={
    routerSelect:routerSelect,
    openPalette:openPalette,closePalette:closePalette,
    eligibleLink:eligibleLink,hidePreview:hidePreview,
    glossaryMarked:function(){return glossaryMarked;},
    crossRefCount:function(){return crossRefCount;},
    numberLinks:function(){return numberLinks;},
    markGlossary:markGlossary
  };
})();

// Shared workspace controls. Native details and links provide no-script navigation.
// Preferences are local and namespaced independently of existing reading data.
(function(){
  if(!document.querySelector || !document.createElement) return;
  var explore=document.getElementById('nav-explore');
  if(explore){
    document.addEventListener('pointerdown',function(e){if(explore.open&&!explore.contains(e.target))explore.open=false;});
    document.addEventListener('focusin',function(e){if(explore.open&&!explore.contains(e.target))explore.open=false;});
    explore.addEventListener('keydown',function(e){if(e.key==='Escape'&&explore.open){e.preventDefault();explore.open=false;explore.querySelector('summary').focus();}});
  }
  var post=document.querySelector('.post:not(.home-post):not(.search-post)');
  if(!post || document.body.classList.contains('network-workspace')) return;
  function stored(key,fallback){try{var value=localStorage.getItem(key);return value===null?fallback:value==='true';}catch(_){return fallback;}}
  function persist(key,value){try{localStorage.setItem(key,String(value));}catch(_){}}
  var tools=post.querySelector('.post-tools');
  if(tools){
    var button=document.createElement('button');
    button.type='button';button.className='tool-button focus-mode-button';
    button.setAttribute('data-tooltip','Hide reference navigation and page outline');
    function mode(on){
      document.body.classList.toggle('reader-focus',on);
      button.setAttribute('aria-pressed',String(on));
      button.textContent=on?'Exit focus':'Focus mode';
    }
    mode(stored('ctpbok.reader.focus',false));
    button.addEventListener('click',function(){var on=!document.body.classList.contains('reader-focus');mode(on);persist('ctpbok.reader.focus',on);});
    tools.appendChild(button);
  }
  var toc=document.getElementById('page-toc');
  if(toc && toc.querySelector('.toc-label')){
    var key='ctpbok.reader.outlineDetails',lastActive=null;
    var label=document.createElement('label');label.className='outline-mode-control';
    var check=document.createElement('input');check.type='checkbox';check.checked=stored(key,false);
    label.append(check,document.createTextNode('Show all subsection details'));
    toc.parentNode.insertBefore(label,toc);
    function update(force){
      var current=toc.querySelector('[aria-current="location"]');
      if(force!==true && current===lastActive)return;lastActive=current;
      toc.classList.toggle('outline-condensed',!check.checked);
      var items=Array.from(toc.querySelectorAll('li'));
      var active=items.findIndex(function(li){return li.querySelector('[aria-current="location"]');});
      var group=active;
      while(group>=0&&items[group].classList.contains('toc-label'))group--;
      items.forEach(function(li,i){
        var inGroup=false;
        if(group>=0&&i>group&&li.classList.contains('toc-label')){
          var start=i;while(start>=0&&items[start].classList.contains('toc-label'))start--;
          inGroup=start===group;
        }
        if(!li.classList.contains('toc-label'))return;
        li.classList.toggle('toc-active-group',inGroup);
      });
    }
    check.addEventListener('change',function(){persist(key,check.checked);update(true);});
    if(typeof MutationObserver!=='undefined')new MutationObserver(update).observe(toc,{subtree:true,attributes:true,attributeFilter:['aria-current']});
    update(true);
  }
})();
