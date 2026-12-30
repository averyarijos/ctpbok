// Phase 2 DOM-stub harness: router, cross-reference previews, command
// palette, glossary marking/popover, plus CSS assertions for the search
// dropdown separation and heading-anchor fixes. Mock DOM; not visual QA.
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const root = path.join(__dirname, '../..');
const js = fs.readFileSync(path.join(root, 'assets/js/site.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'assets/css/style.css'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---- minimal DOM ----
let documentRef = null;
class TextNode {
  constructor(text) { this.nodeType = 3; this.nodeValue = text; this.parentNode = null; }
  get textContent() { return this.nodeValue; }
  get parentElement() { return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null; }
  splitText(offset) {
    const rest = new TextNode(this.nodeValue.slice(offset));
    this.nodeValue = this.nodeValue.slice(0, offset);
    if (this.parentNode) {
      const i = this.parentNode._nodes.indexOf(this);
      this.parentNode._nodes.splice(i + 1, 0, rest);
      rest.parentNode = this.parentNode;
    }
    return rest;
  }
}
function matchCompound(el, sel) {
  if (!el || el.nodeType !== 1) return false;
  sel = sel.trim();
  if (sel === ':hover') return !!el._hover;
  const not = sel.match(/:not\(([^)]+)\)/);
  if (not) {
    if (matchCompound(el, not[1])) return false;
    sel = sel.replace(not[0], '');
  }
  const tag = sel.match(/^[a-zA-Z][\w-]*/);
  if (tag && el.tagName !== tag[0].toUpperCase()) return false;
  for (const m of sel.matchAll(/#([\w-]+)/g)) if (el.id !== m[1]) return false;
  for (const m of sel.matchAll(/\.([\w-]+)/g)) if (!el.classList.contains(m[1])) return false;
  for (const m of sel.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)) {
    const v = el.getAttribute(m[1]);
    if (v === null || (m[2] !== undefined && v !== m[2])) return false;
  }
  return true;
}
function matchesSel(el, sel) {
  return sel.split(',').some(part => {
    const compounds = part.trim().split(/\s+/);
    if (!matchCompound(el, compounds[compounds.length - 1])) return false;
    let node = el.parentElement;
    for (let i = compounds.length - 2; i >= 0; i--) {
      while (node && !matchCompound(node, compounds[i])) node = node.parentElement;
      if (!node) return false;
      node = node.parentElement;
    }
    return true;
  });
}
class El {
  constructor(tag) {
    this.nodeType = 1; this.tagName = tag.toUpperCase(); this._nodes = [];
    this.parentNode = null; this.attributes = {}; this.dataset = {};
    this.style = {}; this._listeners = {}; this.hidden = false; this.value = '';
    this._classes = new Set();
    const self = this;
    this.classList = {
      add: (...c) => c.forEach(x => self._classes.add(x)),
      remove: (...c) => c.forEach(x => self._classes.delete(x)),
      contains: c => self._classes.has(c),
      toggle: (c, force) => {
        const on = force === undefined ? !self._classes.has(c) : !!force;
        if (on) self._classes.add(c); else self._classes.delete(c);
        return on;
      }
    };
    this.style.setProperty = (k, v) => { self.style[k] = v; };
  }
  get children() { return this._nodes.filter(n => n.nodeType === 1); }
  get childNodes() { return this._nodes; }
  get firstChild() { return this._nodes[0] || null; }
  get firstElementChild() { return this.children[0] || null; }
  get parentElement() { return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null; }
  get id() { return this.attributes.id || ''; }
  set id(v) { this.attributes.id = v; }
  get className() { return [...this._classes].join(' '); }
  set className(v) { this._classes = new Set(String(v).split(/\s+/).filter(Boolean)); }
  get href() {
    const h = this.attributes.href;
    return h ? new URL(h, documentRef._location.href).href : '';
  }
  set href(v) { this.attributes.href = v; }
  get textContent() { return this._nodes.map(n => n.textContent).join(''); }
  set textContent(v) { this._nodes = v ? [new TextNode(String(v))] : []; this._nodes.forEach(n => n.parentNode = this); }
  setAttribute(k, v) {
    this.attributes[k] = String(v);
    if (k === 'class') this.className = v;
    if (k.startsWith('data-')) {
      const key = k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase());
      this.dataset[key] = String(v);
    }
  }
  getAttribute(k) { return k in this.attributes ? this.attributes[k] : null; }
  removeAttribute(k) { delete this.attributes[k]; }
  appendChild(node) {
    if (node.parentNode) node.parentNode._nodes = node.parentNode._nodes.filter(n => n !== node);
    node.parentNode = this; this._nodes.push(node); return node;
  }
  append(...nodes) { nodes.forEach(n => this.appendChild(typeof n === 'string' ? new TextNode(n) : n)); }
  insertBefore(node, ref) {
    if (node.parentNode) node.parentNode._nodes = node.parentNode._nodes.filter(n => n !== node);
    const i = ref ? this._nodes.indexOf(ref) : -1;
    node.parentNode = this;
    if (i === -1) this._nodes.push(node); else this._nodes.splice(i, 0, node);
    return node;
  }
  insertAdjacentElement(pos, node) {
    if (pos === 'afterend' && this.parentNode) {
      const i = this.parentNode._nodes.indexOf(this);
      node.parentNode = this.parentNode;
      this.parentNode._nodes.splice(i + 1, 0, node);
    } else if (pos === 'beforebegin' && this.parentNode) {
      this.parentNode.insertBefore(node, this);
    } else this.appendChild(node);
    return node;
  }
  remove() {
    if (this.parentNode) this.parentNode._nodes = this.parentNode._nodes.filter(n => n !== this);
    this.parentNode = null;
  }
  replaceChildren(...nodes) { this._nodes = []; nodes.forEach(n => this.appendChild(n)); }
  contains(node) {
    for (let n = node; n; n = n.parentNode) if (n === this) return true;
    return false;
  }
  closest(sel) {
    for (let n = this; n && n.nodeType === 1; n = n.parentElement) {
      if (matchesSel(n, sel)) return n;
    }
    return null;
  }
  matches(sel) { return matchesSel(this, sel); }
  querySelectorAll(sel) {
    const out = [];
    const walk = node => node.children.forEach(c => {
      if (matchesSel(c, sel)) out.push(c);
      walk(c);
    });
    walk(this);
    return out;
  }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  addEventListener(type, fn) { (this._listeners[type] ||= []).push(fn); }
  focus() { documentRef.activeElement = this; fire(this, 'focus', {}); fire(this, 'focusin', {}); }
  blur() { if (documentRef.activeElement === this) documentRef.activeElement = documentRef.body; }
  dispatchEvent(ev) { fire(this, ev.type, {}); return true; }
  select() {}
  scrollIntoView() {}
  getBoundingClientRect() {
    return this._rect || { top: 100, bottom: 122, left: 50, right: 210, width: 160, height: 22 };
  }
  get offsetHeight() { return 160; }
  get clientHeight() { return 600; }
  get scrollHeight() { return 1200; }
}
function fire(target, type, props) {
  const event = Object.assign({
    type, target, relatedTarget: null, key: '',
    preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}
  }, props);
  const seen = new Set();
  for (let n = target; n; n = n.parentNode) {
    seen.add(n);
    (n._listeners && n._listeners[type] || []).slice().forEach(fn => fn(event));
  }
  if (!seen.has(documentRef)) {
    (documentRef._listeners[type] || []).slice().forEach(fn => fn(event));
  }
  (documentRef._windowListeners[type] || []).slice().forEach(fn => fn(event));
  return event;
}
function makeDocument(location) {
  const doc = new El('#document');
  doc.nodeType = 9;
  doc._location = location;
  doc._listeners = {}; doc._windowListeners = {};
  doc.documentElement = new El('html');
  doc.body = new El('body');
  doc.documentElement.appendChild(doc.body);
  doc.appendChild(doc.documentElement);
  doc.activeElement = doc.body;
  doc.createElement = tag => new El(tag);
  doc.createTextNode = text => new TextNode(text);
  doc.getElementById = id => doc.querySelectorAll('#' + id)[0] || null;
  doc.createTreeWalker = (rootEl, _what, filter) => {
    const nodes = [];
    const walk = node => node._nodes.forEach(n => {
      if (n.nodeType === 3) { if (filter.acceptNode(n) === 1) nodes.push(n); }
      else walk(n);
    });
    walk(rootEl);
    let i = -1;
    return { nextNode: () => nodes[++i] || null, get currentNode() { return nodes[i]; } };
  };
  documentRef = doc;
  return doc;
}
function el(tag, cls, text, attrs) {
  const e = new El(tag);
  if (cls) e.className = cls;
  if (text) e.appendChild(new TextNode(text));
  if (attrs) Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

(async () => {
  const location = new URL('https://example.com/ctpbok/5-6-modal-differentiation-and-possibility-frontier.html');
  const document = makeDocument(location);
  const store = new Map([
    ['ctpbok.bookmarks.v1', JSON.stringify([{ title: '6.8 Epistemic adjudication', url: 'https://example.com/ctpbok/6-8-epistemic-adjudication.html' }])],
    ['ctpbok.recent.v1', JSON.stringify([{ title: '3.0 Analysis of actuality', url: 'https://example.com/ctpbok/3-0-analysis-of-actuality.html' }])]
  ]);
  const storage = {
    getItem: k => store.has(k) ? store.get(k) : null,
    setItem: (k, v) => store.set(k, String(v))
  };
  // Header search + theme
  const header = el('header', 'topnav');
  const form = el('form', 'search-form', null, { action: 'search.html' });
  const headerInput = el('input', '', null, { id: 'search-input', type: 'search' });
  form.appendChild(headerInput); header.appendChild(form);
  const themeSelect = el('select', '', null, { id: 'theme-select' });
  themeSelect.value = 'system'; header.appendChild(themeSelect);
  document.body.appendChild(header);
  // Homepage hero search (pill form, "+" shortcuts button, example chip)
  const heroForm = el('form', 'hero-search-form', null, { action: 'search.html' });
  heroForm._rect = { top: 300, bottom: 356, left: 16, right: 688, width: 672, height: 56 };
  const heroPlus = el('button', 'hero-search-plus', '+', { 'data-hero-shortcuts': '', type: 'button' });
  const heroInput = el('input', '', null, { id: 'hero-search-input', type: 'search', name: 'q' });
  heroInput._rect = { top: 308, bottom: 348, left: 64, right: 564, width: 500, height: 40 };
  const heroChip = el('a', 'hero-chip', '5.6.1 Classify the obstacle',
    { href: 'search.html?q=5.6.1', 'data-hero-query': '5.6.1' });
  heroForm.append(heroPlus, heroInput);
  document.body.append(heroForm, heroChip);
  // Article
  const post = el('article', 'post', null, {
    'data-page-title': '5.6 Modal differentiation and possibility frontier',
    'data-page-url': location.href
  });
  const postHeader = el('header', 'post-header');
  postHeader.appendChild(el('h1', 'post-title', '5.6 Modal differentiation and possibility frontier'));
  postHeader.appendChild(el('div', 'post-tools'));
  post.appendChild(postHeader);
  const content = el('div', 'post-content');
  const h2 = el('h2', '', '5.6.1 Classify the obstacle', { id: '561-classify-the-obstacle' });
  content.appendChild(h2);
  const p1 = el('p', '', 'Dependency and warrant matter here. Dependency again, plus meta-methodology and access.');
  content.appendChild(p1);
  const p2 = el('p');
  const goodLink = el('a', '', '6.8 Epistemic adjudication', { href: '6-8-epistemic-adjudication.html#68-epistemic-adjudication' });
  const extLink = el('a', '', 'external', { href: 'https://example.org/x.html' });
  const sameLink = el('a', '', 'same page', { href: '5-6-modal-differentiation-and-possibility-frontier.html#561-classify-the-obstacle' });
  const fragLink = el('a', '', 'fragment', { href: '#561-classify-the-obstacle' });
  p2.append(goodLink, new TextNode(' '), extLink, new TextNode(' '), sameLink, new TextNode(' '), fragLink);
  content.appendChild(p2);
  // Sub-sub sections: bold label paragraphs under headings (outline test).
  const labelP = (label, rest) => {
    const p = el('p');
    p.append(el('strong', '', label), new TextNode(rest));
    return p;
  };
  content.appendChild(labelP('Purpose.', ' Why this operation exists.'));
  content.appendChild(el('h3', '', '5.6.1.1 A sub-section', { id: '5611-a-sub-section' }));
  content.appendChild(labelP('Inputs.', ' What it needs.'));
  content.appendChild(labelP('Procedure', ''));
  // Context rail ("On this page")
  const contextPanel = el('aside', '', null, { id: 'context-panel' });
  const disclosure = el('details', 'context-disclosure');
  disclosure.append(el('summary', '', 'On this page'),
    el('nav', '', null, { id: 'page-toc', 'aria-label': 'On this page' }));
  contextPanel.appendChild(disclosure);
  document.body.appendChild(contextPanel);
  // Router (as on the homepage)
  const router = el('div', 'inquiry-router', null, { 'data-router': '' });
  const optA = el('button', 'router-option', 'Understand', { 'data-route': 'understand', 'aria-pressed': 'true' });
  const optB = el('button', 'router-option', 'Assess', { 'data-route': 'assess', 'aria-pressed': 'false' });
  const panelA = el('section', 'router-panel', 'Panel A', { 'data-panel': 'understand' });
  const panelB = el('section', 'router-panel', 'Panel B', { 'data-panel': 'assess' });
  panelB.hidden = true;
  router.append(optA, optB, panelA, panelB);
  content.appendChild(router);
  post.appendChild(content);
  document.body.appendChild(post);

  const operations = [{
    id: '5.6.1', title: '5.6.1 Classify the obstacle',
    url: '5-6-modal-differentiation-and-possibility-frontier.html#561-classify-the-obstacle',
    content: 'Distinguish possibility from feasibility.', kind: 'operation'
  }, {
    id: '6.8.1', title: '6.8.1 Weigh rival claims',
    url: '6-8-epistemic-adjudication.html#681-weigh-rival-claims',
    content: 'Adjudicate rivals by discriminating evidence.', kind: 'operation'
  }];
  const articles = [{
    title: '6.8 Epistemic adjudication',
    url: '6-8-epistemic-adjudication.html',
    content: '6.8 Epistemic adjudication compares competing claims against evidence.'
  }];
  const glossary = [
    { term: 'Dependency', definition: 'Who relies on whom, for what capability.', url: 'd-glossary-index.html#glossary-dependency', mark: true },
    { term: 'Warrant', definition: 'The reason an observation supports a claim.', url: 'w-glossary-index.html#glossary-warrant', mark: true },
    { term: 'Meta-methodology', definition: 'Choosing and revising methods.', url: 'm-glossary-index.html#glossary-meta-methodology', mark: true },
    { term: 'Access', definition: 'Generic; not marked.', url: 'a-glossary-index.html#glossary-access', mark: false }
  ];
  const fetchStub = url => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(
      url.includes('glossary') ? glossary :
      url.includes('operation') ? operations : articles)
  });
  const windowListeners = document._windowListeners;
  const context = {
    document, location, URL, URLSearchParams, console,
    fetch: fetchStub,
    localStorage: storage, sessionStorage: storage,
    navigator: {}, history: { replaceState() {} },
    matchMedia: q => ({ matches: q.includes('hover'), addEventListener() {} }),
    getComputedStyle: () => ({ getPropertyValue: () => '72px' }),
    requestAnimationFrame: cb => cb(),
    setTimeout, clearTimeout,
    NodeFilter: { SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2 },
    Event: class { constructor(type) { this.type = type; } },
    innerWidth: 390, innerHeight: 800, scrollY: 0,
    addEventListener: (t, fn) => { (windowListeners[t] ||= []).push(fn); },
    scrollTo() {}
  };
  context.window = context;
  vm.runInNewContext(js, context);
  await sleep(20);

  const phase2 = context.window.CTPBOK_PHASE2;
  assert.ok(phase2, 'phase2 exposed');

  // Glossary: first occurrence only, generic excluded, text preserved.
  assert.equal(phase2.glossaryMarked(), 3, 'three terms marked');
  const termButtons = content.querySelectorAll('.glossary-term');
  assert.equal(termButtons.length, 3);
  assert.equal(p1.textContent,
    'Dependency and warrant matter here. Dependency again, plus meta-methodology and access.',
    'visible text unchanged');
  const depBtn = termButtons[0];
  assert.equal(depBtn.textContent, 'Dependency');
  fire(depBtn, 'click', {});
  const pop = document.getElementById('glossary-popover');
  assert.ok(pop && !pop.hidden, 'glossary popover opens');
  assert.ok(pop.textContent.includes('Who relies on whom'));
  assert.ok(pop.querySelector('a').href.includes('#glossary-dependency'));
  assert.equal(depBtn.getAttribute('aria-expanded'), 'true');
  fire(document.body, 'keydown', { key: 'Escape' });
  assert.ok(pop.hidden, 'Esc closes glossary popover');
  assert.equal(document.activeElement, depBtn, 'focus returns to term');

  // Router
  fire(optB, 'click', {});
  assert.equal(optB.getAttribute('aria-pressed'), 'true');
  assert.equal(optA.getAttribute('aria-pressed'), 'false');
  assert.equal(panelB.hidden, false);
  assert.equal(panelA.hidden, true);
  optB.focus();
  fire(optB, 'keydown', { key: 'ArrowRight' });
  assert.equal(document.activeElement, optA, 'arrow cycles router options');
  assert.equal(panelA.hidden, false);

  // Previews: eligibility + show/hide
  assert.equal(phase2.eligibleLink(goodLink), true);
  assert.equal(phase2.eligibleLink(extLink), false, 'external skipped');
  assert.equal(phase2.eligibleLink(sameLink), false, 'same page skipped');
  assert.equal(phase2.eligibleLink(fragLink), false, 'fragment skipped');
  goodLink._hover = true;
  fire(goodLink, 'mouseover', {});
  await sleep(340);
  const preview = document.getElementById('xref-preview');
  assert.ok(preview && !preview.hidden, 'preview shows on hover');
  assert.ok(preview.textContent.includes('6.8 Epistemic adjudication'));
  assert.ok(preview.textContent.includes('compares competing claims'));
  fire(document.body, 'keydown', { key: 'Escape' });
  assert.ok(preview.hidden, 'Esc hides preview');

  // Command palette: open, empty state, keyboard, search, navigate, focus return
  headerInput.focus();
  fire(document.body, 'keydown', { key: 'k', ctrlKey: true });
  const overlay = document.querySelector('.palette-overlay');
  assert.ok(overlay && !overlay.hidden, 'palette opens with Ctrl+K');
  const paletteInput = document.querySelector('.palette-input');
  assert.equal(document.activeElement, paletteInput, 'palette input focused');
  const items = () => document.querySelectorAll('.palette-item');
  assert.ok(items().length >= 6, 'actions + bookmarked + recent shown');
  assert.ok(items()[0].classList.contains('active'), 'first item active');
  fire(paletteInput, 'keydown', { key: 'ArrowDown' });
  assert.ok(items()[1].classList.contains('active'), 'ArrowDown moves');
  fire(paletteInput, 'keydown', { key: 'Tab' });
  assert.equal(document.activeElement, paletteInput, 'Tab trapped in palette');
  // Theme action (second item)
  const themeBefore = document.documentElement.dataset.theme;
  fire(items()[1], 'click', {});
  assert.ok(overlay.hidden, 'palette closes on action');
  assert.notEqual(document.documentElement.dataset.theme, themeBefore, 'theme toggled');
  // Reopen, search an operation, Enter navigates to the corrected anchor.
  fire(document.body, 'keydown', { key: 'k', metaKey: true });
  assert.ok(!overlay.hidden, 'palette reopens with Cmd+K');
  paletteInput.value = 'classify obstacle';
  fire(paletteInput, 'input', {});
  await sleep(20);
  assert.ok(items().length >= 1 && items()[0].textContent.includes('5.6.1'),
    'operation ranked first in palette');
  fire(paletteInput, 'keydown', { key: 'Enter' });
  assert.ok(location.href.includes('#561-classify-the-obstacle'),
    'Enter navigates to corrected anchor: ' + location.href);
  // Esc + focus return
  headerInput.focus();
  fire(document.body, 'keydown', { key: 'k', ctrlKey: true });
  fire(paletteInput, 'keydown', { key: 'Escape' });
  assert.ok(overlay.hidden, 'Esc closes palette');
  assert.equal(document.activeElement, headerInput, 'focus returns after palette');

  // CSS assertions: dropdown separation, heading anchor, print, layout bounds
  assert.ok(/\.search-suggestion\{display:grid;gap:\.22rem/.test(css), 'suggestion gap');
  assert.ok(/\.search-suggestion-title\{display:block/.test(css), 'title block');
  assert.ok(/\.search-suggestion-snippet\{display:-webkit-box;margin-top:/.test(css), 'snippet separated');
  assert.ok(/\.search-suggestions-scroll \.search-suggestion \+ \.search-suggestion\{border-top:/.test(css), 'row separator');
  assert.ok(/\.heading-anchor\{position:absolute;right:0;/.test(css), 'anchor pinned inline');
  assert.ok(/\.heading-anchor\{[^}]*white-space:nowrap/.test(css), 'anchor never wraps');
  assert.ok(/padding-right:2rem/.test(css), 'heading reserves anchor space');
  assert.ok(/\.palette\{width:min\(36rem,100%\)/.test(css), 'palette fits 390px');
  assert.ok(/\.domain-map ol\{[^}]*minmax\(min\(15rem,100%\),1fr\)/.test(css), 'map stacks at 390px');
  assert.ok(/\.xref-preview,\.palette-overlay,\.glossary-popover/.test(css), 'chrome print-hidden');

  // Homepage hero search: shortcuts on empty focus, ranking, keyboard,
  // Escape, chip fill, "+" reopen, "/" focus, native submit path.
  heroInput.value = '';
  const heroList = document.getElementById('hero-search-input-suggestions');
  // Landing autofocus: focused but collapsed, even after the async index
  // load completes (regression: suppression was deleted on focus, so the
  // load completion popped the shortcuts panel over the chips).
  await sleep(50);
  assert.ok(heroList && heroList.hidden,
    'landing autofocus stays collapsed after index load');
  assert.equal(heroInput.getAttribute('aria-expanded'), 'false',
    'landing autofocus aria-expanded=false');
  // A deliberate refocus (blur, then focus) opens the shortcuts.
  fire(heroInput, 'blur', {});
  heroInput.focus();
  await sleep(20);
  assert.ok(heroList && !heroList.hidden, 'hero shortcuts open on refocus');
  assert.equal(heroInput.getAttribute('role'), 'combobox', 'hero combobox semantics');
  let heroOptions = heroList.querySelectorAll('.search-suggestion');
  assert.equal(heroOptions.length, 4, 'four start-here shortcuts');
  assert.ok(heroOptions[0].textContent.includes('How to use this reference'));
  assert.equal(heroList.style.width, '374px', 'hero dropdown clamps to viewport');
  heroInput.value = '5.6.1';
  fire(heroInput, 'input', {});
  await sleep(200);
  heroOptions = heroList.querySelectorAll('.search-suggestion');
  assert.ok(heroOptions[0].textContent.includes('5.6.1 Classify the obstacle'),
    '5.6.1 ranked first in hero: ' + heroOptions[0].textContent);
  assert.ok(heroOptions[heroOptions.length - 1].textContent.includes('See all results'),
    'pinned see-all row in hero dropdown');
  fire(heroInput, 'keydown', { key: 'ArrowDown' });
  assert.ok(heroOptions[0].classList.contains('active'), 'ArrowDown activates first hero option');
  assert.equal(heroInput.getAttribute('aria-activedescendant'), heroOptions[0].id);
  fire(heroInput, 'keydown', { key: 'Escape' });
  assert.ok(heroList.hidden, 'Esc closes hero dropdown');
  assert.equal(heroInput.getAttribute('aria-expanded'), 'false');
  const enterEvent = fire(heroInput, 'keydown', { key: 'Enter' });
  assert.ok(!enterEvent.defaultPrevented, 'Enter with no highlight submits the form natively');
  assert.equal(heroForm.getAttribute('action'), 'search.html', 'hero submits to search page');
  heroInput.value = '';
  fire(heroPlus, 'click', {});
  assert.equal(document.activeElement, heroInput, '"+" focuses the hero pill');
  assert.ok(!heroList.hidden, '"+" reopens shortcuts');
  assert.ok(heroList.querySelectorAll('.search-suggestion')[0].textContent
    .includes('How to use this reference'), 'shortcuts shown after "+"');
  fire(heroChip, 'click', {});
  assert.equal(heroInput.value, '5.6.1', 'chip fills the hero pill');
  await sleep(200);
  assert.ok(heroList.querySelectorAll('.search-suggestion')[0].textContent
    .includes('5.6.1 Classify the obstacle'), 'chip runs live suggestions');
  document.activeElement = document.body;
  fire(document.body, 'keydown', { key: '/' });
  assert.equal(document.activeElement, heroInput, '"/" focuses hero search on homepage');
  assert.ok(/\.hero-search-form\{[^}]*border-radius:999px/.test(css), 'hero pill fully rounded');
  assert.ok(/body\.home \.search-form\{display:none\}/.test(css), 'header search steps aside on homepage');
  assert.ok(/@media\(min-width:881px\)\{body\.home #sidebar\{display:none\}\}/.test(css),
    'sidebar hidden on homepage desktop, drawer kept on mobile');
  assert.ok(/\.home-hero\{display:none!important\}/.test(css), 'hero print-hidden');
  // Below-hero column: one centered 50rem measure for text/figure/router.
  assert.ok(/\.home-content-inner\{width:min\(50rem,100%\);margin:0 auto/.test(css),
    'home column centered at article measure');
  assert.ok(/\.home-post \.post-content>p,[^{]*\{max-width:none\}/.test(css),
    'home intro text spans the column, not the narrower text measure');
  assert.ok(/\.home-post \.post-content \.figure-frame\{max-width:100%\}/.test(css),
    'home figure constrained to the column');
  assert.ok(/\.home-post \.post-content \.figure-frame img\{[^}]*max-height:min\(70dvh,36rem\)/.test(css),
    'home figure height capped');
  assert.ok(/\.home-post \.post-content>h1:first-child\{position:absolute!important/.test(css),
    'duplicate homepage title heading suppressed');
  assert.ok(/body\.home \.post-header,body\.home \.home-post>\.post-meta\{display:none\}/.test(css),
    'stale article-style home header never renders');
  assert.ok(js.includes("input.dataset.suppressFocusSuggestions==='true') return;"),
    'render() itself respects landing suppression');
  assert.ok(/\.topnav-inner\{min-height:3\.5rem;[^}]*padding:\.45rem 1\.25rem/.test(css),
    'menu flush top-left with modest gutter, not shell-inset');
  assert.ok(!/\.topnav-inner\{max-width:var\(--shell\)/.test(css),
    'header inner no longer centered to shell width');
  // Top-left menu button + navigation drawer.
  assert.ok(/\.js #sidebar-toggle\{display:grid\}/.test(css),
    'menu button visible site-wide with JS');
  assert.ok(/\.js \.home \.topnav-links\{display:none\}/.test(css),
    'inline nav links move into drawer on homepage');
  assert.ok(/#sidebar\.open\{position:fixed;[^}]*left:0;width:min\(20rem,90vw\)/.test(css),
    'sidebar becomes left drawer overlay at all widths');
  assert.ok(/body\.home #sidebar\.open\{display:block\}/.test(css),
    'drawer opens on homepage despite suppressed sidebar');
  assert.ok(/#sidebar\.open \.drawer-primary\{display:block\}/.test(css),
    'drawer contains primary nav links');
  const sidebarInclude = fs.readFileSync(path.join(root, '_includes/sidebar.html'), 'utf8');
  assert.ok(sidebarInclude.includes('drawer-primary') &&
    sidebarInclude.includes('site.data.topnav.topnav'),
    'drawer primary nav reuses topnav data');
  const topnavInclude = fs.readFileSync(path.join(root, '_includes/topnav.html'), 'utf8');
  assert.ok(topnavInclude.includes('aria-label="Open navigation menu"') &&
    topnavInclude.includes('data-tooltip="Menu"'), 'menu button label + tooltip');
  assert.ok(js.includes("'Close navigation menu'"), 'menu button label swaps on open');

  // Root URL = search landing: autofocus gating + #search deep link.
  const landing = context.window.CTPBOK_HERO_LANDING;
  assert.ok(landing, 'hero landing decision exposed');
  const decide = o => landing.decision(Object.assign(
    { hash: '', finePointer: true, navType: 'navigate', scrollY: 0 }, o));
  assert.equal(decide({}), 'autofocus', 'root + fine pointer autofocuses pill');
  assert.equal(decide({ finePointer: false }), 'none',
    'coarse/touch root does not autofocus (no keyboard pop)');
  assert.equal(decide({ hash: '#reference' }), 'none',
    'content fragment is not hijacked');
  assert.equal(decide({ hash: '#search', finePointer: false }), 'explicit',
    '#search focuses even on touch (explicit)');
  assert.equal(decide({ hash: '#hero-search-input' }), 'explicit');
  assert.equal(decide({ navType: 'back_forward' }), 'none',
    'back/forward scroll restoration is not hijacked');
  assert.equal(decide({ scrollY: 600 }), 'none',
    'restored mid-page position is not hijacked');
  assert.ok(js.includes('suppressFocusSuggestions'),
    'landing autofocus does not pop the shortcuts dropdown');
  assert.ok(/\.home-hero\{[^}]*scroll-margin-top:var\(--header-height\)/.test(css),
    '#search anchor clears the sticky header');
  const pageLayout = fs.readFileSync(path.join(root, '_layouts/page.html'), 'utf8');
  const defaultLayout = fs.readFileSync(path.join(root, '_layouts/default.html'), 'utf8');
  const topnav = fs.readFileSync(path.join(root, '_includes/topnav.html'), 'utf8');
  assert.ok(pageLayout.includes('class="home-hero" id="search"'),
    'hero is the #search anchor target');
  assert.ok(defaultLayout.includes('rel="canonical"') &&
    defaultLayout.includes("assign canonical_url = '/' | absolute_url"),
    'homepage canonical is the root URL');
  assert.ok(topnav.includes("{{ '/' | relative_url }}#search"),
    'brand/Home links point at the root search landing');

  // "On this page" outline: headings + label sub-sub sections, indented
  // by depth, generated anchors, deepest scrollspy with parent indicated.
  const tocLinks = document.getElementById('page-toc').querySelectorAll('a');
  assert.ok(tocLinks[0].textContent.endsWith('5.6.1 Classify the obstacle'));
  assert.deepEqual(tocLinks.slice(1).map(a => a.textContent),
    ['Purpose', '5.6.1.1 A sub-section', 'Inputs', 'Procedure'],
    'outline includes sub-sub label sections in document order');
  assert.deepEqual(tocLinks.map(a => a.parentNode.className),
    ['toc-depth-0', 'toc-depth-1 toc-label', 'toc-depth-1',
     'toc-depth-2 toc-label', 'toc-depth-2 toc-label'],
    'outline indented by depth');
  assert.equal(tocLinks[1].getAttribute('href'), '#561-classify-the-obstacle-purpose');
  assert.equal(tocLinks[3].getAttribute('href'), '#5611-a-sub-section-inputs');
  assert.equal(tocLinks[4].getAttribute('aria-current'), 'location',
    'scrollspy marks deepest passed entry');
  assert.ok(tocLinks[2].classList.contains('toc-parent'),
    'scrollspy indicates parent heading');
  assert.ok(/\.toc-depth-2 a\{padding-left:1\.6rem/.test(css), 'depth-2 indentation');
  assert.ok(/p\.operation-label\[id\][^{]*\{scroll-margin-top/.test(css),
    'label anchors clear sticky header');

  console.log('PASS: router, glossary marking/popover, preview eligibility/show/Esc, ' +
    'palette open/actions/keyboard/search/navigate/focus-return, hero search ' +
    'shortcuts/ranking/keyboard/chips, root/#search landing gating, complete outline, CSS fixes.');
})().catch(err => { console.error(err); process.exitCode = 1; });
