'use strict';
(function () {
  const root = document.getElementById('arr-register');
  if (!root) return;
  const controls = root.querySelector('.arr-controls');
  const list = root.querySelector('#arr-list');
  const items = [...list.querySelectorAll('.arr-item')];
  const query = root.querySelector('#arr-query');
  const priority = root.querySelector('#arr-priority');
  const status = root.querySelector('#arr-status');
  const order = root.querySelector('#arr-order');
  const count = root.querySelector('#arr-count');
  const corpus = new Map(items.map(item => [item, item.textContent.toLowerCase()]));
  function render() {
    const q = query.value.trim().toLowerCase();
    const sorted = [...items].sort((a,b) => {
      if (order.value === 'score') return Number(b.dataset.score) - Number(a.dataset.score) || Number(a.dataset.sequence) - Number(b.dataset.sequence);
      if (order.value === 'id') return a.dataset.id.localeCompare(b.dataset.id);
      return Number(a.dataset.sequence) - Number(b.dataset.sequence);
    });
    let shown = 0;
    sorted.forEach(item => {
      item.hidden = Boolean((q && !corpus.get(item).includes(q)) ||
        (priority.value && item.dataset.priority !== priority.value) ||
        (status.value && item.dataset.status !== status.value));
      if (!item.hidden) shown++;
      list.appendChild(item);
    });
    count.textContent = shown + ' of ' + items.length + ' work packages' + (shown ? '' : ' — no matches');
  }
  function reset() { query.value = ''; priority.value = ''; status.value = ''; order.value = 'sequence'; render(); }
  function followHash() {
    const id = location.hash.slice(1);
    const item = items.find(item => item.id === id);
    if (item) { if (item.hidden) reset(); item.open = true; item.scrollIntoView({block:'start'}); }
  }
  query.addEventListener('input', render);
  [priority,status,order].forEach(el => el.addEventListener('change',render));
  root.querySelector('#arr-reset').addEventListener('click',reset);
  window.addEventListener('hashchange', followHash);
  controls.hidden = false;
  followHash();
})();
