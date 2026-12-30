// Anchor integrity: every internal .html#fragment link, every
// operation-search.json URL, and every glossary.json URL must resolve to a
// real heading id (kramdown GFM rules: dots are dropped, not hyphenated, so
// "5.6.1 Classify the obstacle" -> #561-classify-the-obstacle), an IAL id
// ({: #some-id}), or an explicit HTML id in the target page's source.
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '../..');

function stripInline(text) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/(\*\*|__|\*|_|~~|`+)/g, '')
    .replace(/&amp;/g, '&').trim();
}
function gfmId(text) {
  return stripInline(text).toLowerCase()
    .split('').filter(c => /[\p{L}\p{N} _-]/u.test(c)).join('')
    .replace(/ /g, '-');
}
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
const mdFiles = walk(path.join(root, 'pages')).filter(f => f.endsWith('.md'))
  .concat(path.join(root, 'index.md'));
const pages = new Map(); // permalink -> Set(ids)
const sources = new Map();
for (const file of mdFiles) {
  const src = fs.readFileSync(file, 'utf8');
  sources.set(file, src);
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  const pm = fm && fm[1].match(/^permalink:\s*(\S+)\s*$/m);
  if (!pm) continue;
  const permalink = pm[1].replace(/^['"]|['"]$/g, '').replace(/^\//, '');
  const body = fm ? src.slice(fm[0].length) : src;
  const ids = new Set(), seen = new Map();
  let inFence = false;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const hm = line.match(/^#{1,6}\s+(.*?)\s*#*\s*$/);
    if (hm) {
      const explicit = hm[1].match(/\{#([^}]+)\}\s*$/);
      let id = explicit ? explicit[1] : gfmId(hm[1]);
      const n = seen.get(id) || 0; seen.set(id, n + 1);
      if (n) id = `${id}-${n}`;
      ids.add(id);
    }
    const ial = line.match(/^\{:\s*#([^}\s]+)/);
    if (ial) ids.add(ial[1]);
    for (const im of line.matchAll(/\bid="([^"]+)"/g)) ids.add(im[1]);
  }
  assert.ok(!pages.has(permalink), `duplicate permalink ${permalink}`);
  pages.set(permalink, ids);
}
assert.ok(pages.size >= 170, `expected 170+ pages, got ${pages.size}`);
assert.ok(pages.get('5-6-modal-differentiation-and-possibility-frontier.html')
  .has('561-classify-the-obstacle'), 'GFM id for 5.6.1 heading');

const problems = [];
let checked = 0;
function check(url, where, ownPage) {
  if (!url || /^(https?:|mailto:|javascript:|\{\{)/.test(url)) return;
  let page, frag;
  if (url.startsWith('#')) { page = ownPage; frag = url.slice(1); }
  else if (url.includes('.html')) {
    [page, frag] = url.split('#');
    page = page.replace(/^\//, '').replace(/^ctpbok\//, '');
  } else return;
  checked++;
  if (!pages.has(page)) problems.push(`${where}: missing page ${url}`);
  else if (frag && !pages.get(page).has(frag)) {
    problems.push(`${where}: unresolved fragment ${url}`);
  }
}
const permalinkOf = new Map();
for (const [permalink, ids] of pages) permalinkOf.set(ids, permalink);
const filePermalink = new Map();
for (const file of mdFiles) {
  const m = sources.get(file).match(/^permalink:\s*(\S+)\s*$/m);
  if (m) filePermalink.set(file, m[1].replace(/^['"]|['"]$/g, '').replace(/^\//, ''));
}
for (const [file, src] of sources) {
  for (const m of src.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    check(m[1], path.relative(root, file), filePermalink.get(file));
  }
  // Raw HTML hrefs (homepage router / domain map).
  for (const m of src.matchAll(/href="([^"]+)"/g)) {
    check(m[1], path.relative(root, file), filePermalink.get(file));
  }
}
const ops = JSON.parse(fs.readFileSync(
  path.join(root, 'assets/data/operation-search.json'), 'utf8'));
assert.equal(ops.length, 143, 'operation index size');
for (const op of ops) check(op.url, `operation-search.json ${op.id}`, null);
const glossary = JSON.parse(fs.readFileSync(
  path.join(root, 'assets/data/glossary.json'), 'utf8'));
assert.ok(glossary.length >= 150, 'glossary size');
for (const entry of glossary) check(entry.url, `glossary.json ${entry.term}`, null);

assert.deepEqual(problems.slice(0, 20), [],
  `${problems.length} unresolved internal links`);
console.log(`PASS: ${checked} internal links resolve (${pages.size} pages, ` +
  `${ops.length} operations, ${glossary.length} glossary entries).`);
