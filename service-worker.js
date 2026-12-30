/* CTPBOK service worker — installable, offline-capable reference.
 *
 * The website stays the single source of truth; this worker only caches
 * what the site already serves. It is scope-relative throughout: every
 * URL is resolved against the registration scope, so the same file works
 * at https://ctpbok.org/ and at https://averyarijos.github.io/ctpbok/
 * (or any other base path) with no build-time substitution.
 *
 * Cache tiers (see docs/pwa.md for the full architecture):
 *   shell   versioned precache: home, search, offline page, CSS/JS,
 *           fonts, manifest, icons, hero background. Replaced wholesale
 *           on each release; old shell caches are deleted on activate.
 *   pages   stable runtime cache of visited corpus pages (network-first,
 *           so online readers always get the current text) plus the
 *           optional user-triggered complete-corpus download. Stable
 *           across releases so an update never discards a downloaded
 *           corpus; online navigation refreshes entries in place.
 *   assets  stable runtime cache for images and other static files
 *           (stale-while-revalidate, size-capped).
 *   data    stable runtime cache for the JSON search/glossary indexes
 *           (network-first with cache fallback, so a new deploy's index
 *           is never masked by the previous one online, while search
 *           still works offline after first use or a corpus download).
 *
 * Nothing here caches cross-origin requests, non-GET requests, or
 * responses that are not successful same-origin basics. External links
 * and MCP connectivity remain network features and degrade gracefully.
 */
'use strict';

/* Bump on every release that changes the shell (HTML/CSS/JS/icons).
 * Keep in step with the ?v= asset query in _layouts/default.html. */
var VERSION = '3.1.12';
var SHELL_CACHE = 'ctpbok-shell-v' + VERSION;
var PAGES_CACHE = 'ctpbok-pages-v1';
var ASSETS_CACHE = 'ctpbok-assets-v1';
var DATA_CACHE = 'ctpbok-data-v1';
var KNOWN_CACHES = [SHELL_CACHE, PAGES_CACHE, ASSETS_CACHE, DATA_CACHE];

var MAX_PAGE_ENTRIES = 900;   /* corpus is ~290 pages; headroom for variants */
var MAX_ASSET_ENTRIES = 400;  /* figures + icons + fonts */
var NAV_TIMEOUT_MS = 3500;    /* slow network: serve cache, refresh behind */

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

/* App shell: the minimum for a useful offline start. Deliberately NOT
 * the corpus — that is runtime-cached as read, or downloaded whole only
 * when the reader asks (see the DOWNLOAD_CORPUS message below). */
var SHELL_URLS = [
  './',
  'index.html',
  'search.html',
  'offline.html',
  'install-ctpbok.html',
  'manifest.webmanifest',
  'assets/css/fonts.css',
  'assets/css/style.css?v=' + VERSION,
  'assets/js/site.js?v=' + VERSION,
  'assets/js/pwa.js?v=' + VERSION,
  'assets/js/network.js?v=' + VERSION,
  'assets/fonts/inter-latin.woff2',
  'assets/fonts/inter-latin-ext.woff2',
  'assets/fonts/space-grotesk-latin.woff2',
  'assets/fonts/space-grotesk-latin-ext.woff2',
  'assets/fonts/ibm-plex-mono-latin.woff2',
  'assets/images/hero-abstract-blur.jpg',
  'assets/images/hero-abstract-blur-dark.jpg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      /* addAll is atomic; one missing file would block install. Add
       * individually so a single 404 degrades instead of disabling
       * the whole PWA, and surface failures in the console. */
      return Promise.all(SHELL_URLS.map(function (path) {
        return cache.add(scopeUrl(path)).catch(function (err) {
          console.warn('[ctpbok-pwa] shell precache skipped', path, err);
        });
      }));
    })
    /* No skipWaiting() here: a new version waits until the reader
     * accepts the update banner (or all tabs close), so a page never
     * swaps its assets mid-read. First install activates immediately
     * because there is no incumbent worker. */
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        /* Delete superseded shell caches and any legacy CTPBOK cache,
         * but never the stable pages/assets/data tiers. */
        if (name.indexOf('ctpbok-') === 0 && KNOWN_CACHES.indexOf(name) === -1) {
          return caches.delete(name);
        }
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* ---- cache helpers -------------------------------------------------- */

function isCacheable(response) {
  return response && response.ok && response.type === 'basic';
}

function putInCache(cacheName, key, response) {
  if (!isCacheable(response)) return Promise.resolve();
  var copy = response.clone();
  return caches.open(cacheName).then(function (cache) {
    return cache.put(key, copy);
  }).catch(function () { /* quota etc.: caching is best-effort */ });
}

function trimCache(cacheName, maxEntries) {
  return caches.open(cacheName).then(function (cache) {
    return cache.keys().then(function (keys) {
      var excess = keys.length - maxEntries;
      if (excess <= 0) return null;
      /* Cache keys are insertion-ordered; drop the oldest first. */
      return Promise.all(keys.slice(0, excess).map(function (key) {
        return cache.delete(key);
      }));
    });
  }).catch(function () {});
}

/* Page cache keys ignore the query string: search.html?q=dependency and
 * search.html are the same shell, and article URLs are canonical. */
function pageKey(url) {
  var key = new URL(url.href);
  key.search = '';
  key.hash = '';
  return key.href;
}

/* Data cache keys ignore the ?v= cache-bust the site appends to its
 * JSON indexes, so a corpus download of the plain URL satisfies the
 * versioned fetch site.js makes (and vice versa). Freshness online is
 * handled by the network-first strategy below, not the query string:
 * stale-while-revalidate here once served the pre-Section-12 search
 * index on the first load after that deploy, hiding new pages from
 * hero suggestions while full search (a later fetch) ranked them. */
function dataKey(url) {
  var key = new URL(url.href);
  key.searchParams.delete('v');
  key.hash = '';
  return key.href;
}

function fetchWithTimeout(request, ms) {
  return new Promise(function (resolve, reject) {
    var timer = setTimeout(function () { reject(new Error('timeout')); }, ms);
    fetch(request).then(function (response) {
      clearTimeout(timer);
      resolve(response);
    }, function (err) {
      clearTimeout(timer);
      reject(err);
    });
  });
}

/* ---- strategies ----------------------------------------------------- */

/* Navigations: network-first (current text wins online), cache
 * fallback, then the offline page. On a slow network the cached page
 * is served after NAV_TIMEOUT_MS and refreshed in the background. */
function handleNavigation(event) {
  var request = event.request;
  var key = pageKey(new URL(request.url));
  var network = fetchWithTimeout(request, NAV_TIMEOUT_MS).then(function (response) {
    if (isCacheable(response)) {
      event.waitUntil(putInCache(PAGES_CACHE, key, response).then(function () {
        return trimCache(PAGES_CACHE, MAX_PAGE_ENTRIES);
      }));
    }
    return response;
  });
  return network.catch(function () {
    return caches.match(key, { ignoreSearch: true }).then(function (cached) {
      if (cached) {
        /* Refresh behind the reader's back for next time. */
        event.waitUntil(fetch(request).then(function (response) {
          return putInCache(PAGES_CACHE, key, response);
        }).catch(function () {}));
        return cached;
      }
      return caches.match(scopeUrl('offline.html')).then(function (offline) {
        return offline || new Response(
          '<!doctype html><title>CTPBOK offline</title>' +
          '<p>You are offline and this page has not been downloaded yet.</p>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      });
    });
  });
}

/* Static assets and JSON data: stale-while-revalidate. Versioned
 * CSS/JS URLs are effectively immutable, so their cache entries are
 * exact; unversioned images/indexes refresh in the background. */
function handleStaleWhileRevalidate(event, cacheName, key) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(key).then(function (cached) {
      var network = fetch(event.request).then(function (response) {
        if (isCacheable(response)) {
          event.waitUntil(cache.put(key, response.clone()).then(function () {
            return trimCache(cacheName,
              cacheName === ASSETS_CACHE ? MAX_ASSET_ENTRIES : MAX_PAGE_ENTRIES);
          }).catch(function () {}));
        }
        return response;
      });
      if (cached) {
        event.waitUntil(network.catch(function () {}));
        return cached;
      }
      return network;
    });
  });
}

/* JSON indexes: network-first with a timeout, cache fallback. Online
 * readers always search the current corpus; offline readers search the
 * last cached index. A slow network falls back to cache and refreshes
 * it in the background, mirroring navigations. */
function handleData(event, key) {
  var network = fetchWithTimeout(event.request, NAV_TIMEOUT_MS).then(function (response) {
    if (isCacheable(response)) {
      event.waitUntil(putInCache(DATA_CACHE, key, response.clone()));
    }
    return response;
  });
  return network.catch(function () {
    return caches.open(DATA_CACHE).then(function (cache) {
      return cache.match(key);
    }).then(function (cached) {
      if (cached) {
        event.waitUntil(fetch(event.request).then(function (response) {
          return putInCache(DATA_CACHE, key, response);
        }).catch(function () {}));
        return cached;
      }
      return fetch(event.request);
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (_) { return; }

  /* Same-origin only, and only inside this worker's scope. Everything
   * else (external links, DOI/GitHub, MCP endpoints) goes straight to
   * the network and fails as it normally would offline. */
  if (url.origin !== self.location.origin) return;
  var scopePath = new URL(self.registration.scope).pathname;
  if (url.pathname.indexOf(scopePath) !== 0) return;

  /* The worker script and the corpus manifest must never be served
   * stale: update detection and corpus downloads depend on them. */
  if (/\/(service-worker\.js|offline-corpus\.json)$/.test(url.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(event));
    return;
  }

  if (/\.json$/.test(url.pathname)) {
    event.respondWith(handleData(event, dataKey(url)));
    return;
  }

  if (/\.(?:css|js|woff2?|png|jpe?g|gif|svg|webp|ico|webmanifest)$/.test(url.pathname)) {
    event.respondWith(handleStaleWhileRevalidate(
      event, ASSETS_CACHE, pageKey(url) + url.search));
    return;
  }
  /* Anything else same-origin: network, with a cache fallback. */
  event.respondWith(fetch(request).catch(function () {
    return caches.match(request, { ignoreSearch: true });
  }));
});

/* ---- messages from assets/js/pwa.js --------------------------------- */

function cacheStats() {
  return Promise.all(KNOWN_CACHES.map(function (name) {
    return caches.open(name).then(function (cache) {
      return cache.keys().then(function (keys) {
        return { name: name, entries: keys.length };
      });
    }).catch(function () { return { name: name, entries: 0 }; });
  })).then(function (tiers) {
    var pages = 0;
    tiers.forEach(function (tier) {
      if (tier.name === PAGES_CACHE) pages = tier.entries;
    });
    return { version: VERSION, tiers: tiers, cachedPages: pages };
  });
}

/* Download the complete corpus on the reader's explicit request.
 * URLs come from offline-corpus.json (generated by Jekyll from the
 * actual page/figure list), resolved against the scope. Progress is
 * reported over the message port; failures are counted, not fatal,
 * and already-cached entries are refreshed so re-running the download
 * is also how a downloaded corpus is brought up to date. */
function downloadCorpus(port, includeImages) {
  var done = 0, failed = 0, total = 0, bytes = 0;
  function report(state) {
    if (port) port.postMessage({
      type: 'corpus-progress', state: state,
      done: done, failed: failed, total: total, bytes: bytes
    });
  }
  return fetch(scopeUrl('offline-corpus.json'), { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('corpus manifest unavailable');
      return response.json();
    })
    .then(function (manifest) {
      var items = [];
      (manifest.pages || []).forEach(function (path) {
        items.push({ url: scopeUrl(path), cache: PAGES_CACHE, key: null });
      });
      (manifest.data || []).forEach(function (path) {
        items.push({ url: scopeUrl(path), cache: DATA_CACHE, key: 'data' });
      });
      (includeImages === false ? [] : manifest.images || []).forEach(function (path) {
        items.push({ url: scopeUrl(path), cache: ASSETS_CACHE, key: null });
      });
      total = items.length;
      report('downloading');

      var index = 0;
      function worker() {
        if (index >= items.length) return Promise.resolve();
        var item = items[index++];
        var key = item.key === 'data'
          ? dataKey(new URL(item.url))
          : pageKey(new URL(item.url));
        return fetch(item.url, { cache: 'no-store' }).then(function (response) {
          if (!isCacheable(response)) throw new Error('bad response');
          var length = parseInt(response.headers.get('content-length') || '0', 10);
          if (length) bytes += length;
          return caches.open(item.cache).then(function (cache) {
            return cache.put(key, response);
          });
        }).then(function () {
          done++;
        }).catch(function () {
          failed++;
        }).then(function () {
          if ((done + failed) % 10 === 0 || done + failed === total) {
            report('downloading');
          }
          return worker();
        });
      }
      var lanes = [];
      for (var i = 0; i < 4; i++) lanes.push(worker());
      return Promise.all(lanes);
    })
    .then(function () {
      report(failed ? 'complete-with-failures' : 'complete');
      return cacheStats();
    })
    .catch(function (err) {
      if (port) port.postMessage({
        type: 'corpus-progress', state: 'error',
        done: done, failed: failed, total: total, bytes: bytes,
        message: String(err && err.message || err)
      });
      throw err;
    });
}

self.addEventListener('message', function (event) {
  var data = event.data || {};
  var port = event.ports && event.ports[0];

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'GET_STATUS') {
    event.waitUntil(cacheStats().then(function (stats) {
      if (port) port.postMessage({ type: 'status', stats: stats });
    }));
    return;
  }
  if (data.type === 'DOWNLOAD_CORPUS') {
    event.waitUntil(downloadCorpus(port, data.includeImages).then(function (stats) {
      if (port) port.postMessage({ type: 'status', stats: stats });
    }).catch(function () {}));
    return;
  }
  if (data.type === 'CLEAR_OFFLINE') {
    /* Removes the downloaded/visited corpus and data, keeps the shell
     * so the installed app still opens offline. */
    event.waitUntil(Promise.all([
      caches.delete(PAGES_CACHE),
      caches.delete(DATA_CACHE),
      caches.delete(ASSETS_CACHE)
    ]).then(function () { return cacheStats(); }).then(function (stats) {
      if (port) port.postMessage({ type: 'status', stats: stats });
    }));
  }
});
