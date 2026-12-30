#!/usr/bin/env node
/* CTPBOK PWA checks: manifest validity, icons, shell precache list,
 * base-path safety, and layout/topnav wiring. No dependencies.
 * Run: node tools/test_pwa.cjs   (exit 1 on any failure) */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
let failures = 0;
function check(label, condition) {
  console.log((condition ? 'ok   ' : 'FAIL ') + label);
  if (!condition) failures++;
}
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function exists(rel) {
  /* Binary assets are stored as .b64 text in the repo and decoded in
   * CI (see tools/decode_images.py); either form counts as present. */
  return fs.existsSync(path.join(root, rel)) ||
    fs.existsSync(path.join(root, rel + '.b64'));
}

/* --- manifest --- */
const manifest = JSON.parse(read('manifest.webmanifest'));
check('manifest name is the full identity',
  manifest.name === 'Critical Technical Pluralism Body of Knowledge');
check('manifest short_name is CTPBOK', manifest.short_name === 'CTPBOK');
check('manifest display standalone', manifest.display === 'standalone');
check('manifest start_url/scope/id are relative (base-path safe)',
  [manifest.start_url, manifest.scope, manifest.id]
    .every(u => u && !u.startsWith('/') && !/^https?:/.test(u)));
check('manifest theme/background colors present',
  /^#[0-9a-f]{6}$/i.test(manifest.theme_color) &&
  /^#[0-9a-f]{6}$/i.test(manifest.background_color));

function pngSize(rel) {
  const direct = path.join(root, rel);
  const buf = fs.existsSync(direct)
    ? fs.readFileSync(direct)
    : Buffer.from(fs.readFileSync(direct + '.b64', 'utf8'), 'base64');
  if (buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}
let has192 = false, has512 = false, hasMaskable = false;
for (const icon of manifest.icons) {
  check('icon exists: ' + icon.src, exists(icon.src));
  const size = pngSize(icon.src);
  const declared = icon.sizes.split('x').map(Number);
  check('icon dimensions match manifest: ' + icon.src,
    size && size[0] === declared[0] && size[1] === declared[1]);
  if (declared[0] >= 192 && icon.purpose === 'any') has192 = true;
  if (declared[0] >= 512 && icon.purpose === 'any') has512 = true;
  if (icon.purpose === 'maskable' && declared[0] >= 512) hasMaskable = true;
}
check('installability icons: >=192 any, >=512 any, >=512 maskable',
  has192 && has512 && hasMaskable);
for (const shortcut of manifest.shortcuts || []) {
  check('shortcut url relative: ' + shortcut.url,
    !shortcut.url.startsWith('/') && !/^https?:/.test(shortcut.url));
}
check('apple touch icon exists (180x180)',
  exists('assets/icons/apple-touch-icon.png') &&
  pngSize('assets/icons/apple-touch-icon.png')[0] === 180);

/* --- service worker --- */
const sw = read('service-worker.js');
check('service worker at site root (max scope)', exists('service-worker.js'));
check('worker resolves URLs against registration scope',
  sw.includes('self.registration.scope'));
check('worker code contains no hard-coded /ctpbok/ base path',
  !sw.split('\n').some(l => l.includes('/ctpbok/') && !/^\s*(\*|\/\*)/.test(l)));
check('worker never caches cross-origin or non-GET',
  sw.includes("request.method !== 'GET'") &&
  sw.includes('url.origin !== self.location.origin'));
check('worker keeps corpus/data tiers stable across releases',
  sw.includes("PAGES_CACHE = 'ctpbok-pages-v1'") &&
  sw.includes("DATA_CACHE = 'ctpbok-data-v1'"));
check('worker supports opt-in corpus download + clear + status',
  ['DOWNLOAD_CORPUS', 'CLEAR_OFFLINE', 'GET_STATUS', 'SKIP_WAITING']
    .every(m => sw.includes(m)));

/* Every precached shell URL must exist in the repo (pages map to their
 * Markdown source; versioned assets strip the query). */
const shellBlock = sw.match(/var SHELL_URLS = \[([\s\S]*?)\];/)[1];
const shellUrls = [...shellBlock.matchAll(/'([^']+)'/g)]
  .map(m => m[1].replace("' + VERSION", '').replace(/\?v=$/, ''));
const pageSources = new Set();
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.md')) {
      const text = fs.readFileSync(full, 'utf8');
      const permalink = text.match(/^permalink:\s*(\S+)\s*$/m);
      if (permalink) pageSources.add(permalink[1]);
    }
  }
})(path.join(root, 'pages'));
pageSources.add('index.html');
for (const url of shellUrls) {
  if (url === './') continue;
  const clean = url.split('?')[0];
  check('shell precache target exists: ' + url,
    exists(clean) || pageSources.has(clean));
}

/* Asset version in the layout must match the worker VERSION, or the
 * precached CSS/JS URLs will not match what pages request. */
const version = sw.match(/var VERSION = '([^']+)'/)[1];
const layout = read('_layouts/default.html');
check('layout asset ?v= matches worker VERSION (' + version + ')',
  layout.includes('?v=' + version) && !/\?v=3\.1\.2/.test(layout));

/* --- client + wiring --- */
const pwa = read('assets/js/pwa.js');
check('client derives root from its own script URL (base-path safe)',
  pwa.includes("new URL('../../', script.src)"));
check('client code contains no hard-coded /ctpbok/ base path',
  !pwa.split('\n').some(l => l.includes('/ctpbok/') && !/^\s*(\*|\/\*)/.test(l)));
check('client handles native prompt + installed + standalone',
  pwa.includes('beforeinstallprompt') && pwa.includes('appinstalled') &&
  pwa.includes('display-mode: standalone'));
check('layout links manifest, icons, theme-color, pwa.js',
  layout.includes('manifest.webmanifest') &&
  layout.includes('apple-touch-icon') &&
  layout.includes('theme-color') &&
  layout.includes('assets/js/pwa.js'));
check('topnav has the Install control',
  read('_includes/topnav.html').includes('data-pwa-install'));
check('install guide + offline page exist with permalinks',
  read('pages/site/install-ctpbok.md').includes('permalink: install-ctpbok.html') &&
  read('pages/site/offline.md').includes('permalink: offline.html'));
check('offline page excluded from search index',
  read('pages/site/offline.md').includes('search: false') &&
  read('search.json').includes('page.search != false'));
check('corpus manifest template generates pages/data/images',
  ['"pages"', '"data"', '"images"', 'site.pages', 'site.static_files']
    .every(s => read('offline-corpus.json').includes(s)));
check('hero backgrounds exist for light and dark',
  exists('assets/images/hero-abstract-blur.jpg') &&
  exists('assets/images/hero-abstract-blur-dark.jpg') &&
  read('assets/css/style.css').includes('hero-abstract-blur-dark.jpg'));

console.log(failures ? `\n${failures} FAILURE(S)` : '\nAll PWA checks pass.');
process.exit(failures ? 1 : 0);
