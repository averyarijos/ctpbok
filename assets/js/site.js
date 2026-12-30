// Sidebar toggle + client-side search (search.json on Jekyll; embedded index in preview)
(function(){
  var t=document.getElementById('sidebar-toggle'), s=document.getElementById('sidebar');
  if(t&&s){t.addEventListener('click',function(){s.classList.toggle('open');});}
  var box=document.getElementById('search-results');
  if(!box) return;
  var q=new URLSearchParams(location.search).get('q')||'';
  var input=document.getElementById('search-page-input');
  if(input) input.value=q;
  function run(index){
    var terms=q.toLowerCase().split(/\s+/).filter(Boolean);
    if(!terms.length){box.innerHTML='<p>Type a query above.</p>';return;}
    var hits=index.filter(function(p){
      var hay=(p.title+' '+p.content).toLowerCase();
      return terms.every(function(term){return hay.indexOf(term)>-1;});
    }).slice(0,50);
    if(!hits.length){box.innerHTML='<p>No results for <strong></strong>.</p>';box.querySelector('strong').textContent=q;return;}
    box.innerHTML='<p>'+hits.length+' result(s)</p><ul>'+hits.map(function(p){
      var i=p.content.toLowerCase().indexOf(terms[0]);
      var snip=p.content.slice(Math.max(0,i-80),i+160).replace(/</g,'&lt;');
      return '<li><a href="'+p.url+'">'+p.title.replace(/</g,'&lt;')+'</a><br><small>'+snip+'…</small></li>';
    }).join('')+'</ul>';
  }
  if(window.CTPBOK_SEARCH_INDEX){run(window.CTPBOK_SEARCH_INDEX);}
  else{fetch('search.json').then(function(r){return r.json();}).then(run)
    .catch(function(){box.innerHTML='<p>Search index unavailable.</p>';});}
})();
