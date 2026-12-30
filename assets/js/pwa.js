/* CTPBOK PWA client: service-worker registration and lifecycle, the
 * Install CTPBOK control, online/offline and update indicators, and
 * the offline-corpus controls on the install guide page.
 *
 * Base-path safe: the site root is derived from this script's own URL
 * (.../assets/js/pwa.js), so the same file works at ctpbok.org/ and
 * under the /ctpbok/ GitHub Pages path. No dependencies, no tracking,
 * nothing leaves the device; install state is a localStorage flag.
 */
(function () {
  'use strict';

  var script = document.currentScript;
  var root = script && script.src
    ? new URL('../../', script.src)
    : new URL('./', location.href);
  var rootPath = root.pathname;

  function siteUrl(path) { return new URL(path, root).href; }

  /* Service workers and Cache Storage exist only in secure contexts
   * (https, or localhost). On an insecure http:// visit
   * navigator.serviceWorker is undefined, so every access is guarded
   * and the install guide explains instead of hanging or throwing. */
  var swSupported = 'serviceWorker' in navigator;
  var insecure = !window.isSecureContext;
  var secureGuideUrl = 'https://ctpbok.org/install-ctpbok.html';

  var standalone = matchMedia('(display-mode: standalone)').matches ||
    matchMedia('(display-mode: minimal-ui)').matches ||
    navigator.standalone === true;
  if (standalone) document.documentElement.classList.add('pwa-standalone');

  /* ---- theme-color follows the reader's chosen theme ---------------- */
  function syncThemeColor() {
    var dark = document.documentElement.dataset.theme === 'dark';
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.content = dark ? '#12191d' : '#fcfbf7';
  }
  syncThemeColor();
  new MutationObserver(syncThemeColor).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });

  /* ---- status pill + update banner (created once, unobtrusive) ------ */
  var statusEl = document.createElement('div');
  statusEl.className = 'pwa-status';
  statusEl.setAttribute('role', 'status');
  statusEl.setAttribute('aria-live', 'polite');
  statusEl.hidden = true;
  document.body.appendChild(statusEl);

  var statusTimer = null;
  function showStatus(message, sticky) {
    statusEl.textContent = message;
    statusEl.hidden = false;
    clearTimeout(statusTimer);
    if (!sticky) {
      statusTimer = setTimeout(function () { statusEl.hidden = true; }, 6000);
    }
  }
  function hideStatus() { statusEl.hidden = true; }

  function reflectConnectivity(announce) {
    document.documentElement.classList.toggle('pwa-offline', !navigator.onLine);
    if (!navigator.onLine) {
      showStatus('Offline — reading from this device. External links and MCP need a connection.', true);
    } else if (announce) {
      showStatus('Back online.');
    } else {
      hideStatus();
    }
    updateGuideStatus();
  }
  window.addEventListener('offline', function () { reflectConnectivity(false); });
  window.addEventListener('online', function () { reflectConnectivity(true); });

  var updateBanner = document.createElement('div');
  updateBanner.className = 'pwa-update';
  updateBanner.setAttribute('role', 'alert');
  updateBanner.hidden = true;
  updateBanner.innerHTML =
    '<span>A new version of CTPBOK is available.</span>' +
    '<button type="button" class="pwa-update-reload">Reload to update</button>' +
    '<button type="button" class="pwa-update-dismiss" aria-label="Dismiss update notice">Later</button>';
  document.body.appendChild(updateBanner);
  updateBanner.querySelector('.pwa-update-dismiss')
    .addEventListener('click', function () { updateBanner.hidden = true; });

  /* ---- install experience ------------------------------------------- */
  var deferredPrompt = null;
  var installButtons = Array.prototype.slice.call(
    document.querySelectorAll('[data-pwa-install]'));

  function markInstalled() {
    try { localStorage.setItem('ctpbok.pwa.installed', '1'); } catch (_) {}
    installButtons.forEach(function (btn) {
      btn.hidden = true;
    });
    updateGuideStatus();
  }
  function wasInstalled() {
    try { return localStorage.getItem('ctpbok.pwa.installed') === '1'; }
    catch (_) { return false; }
  }
  if (standalone || wasInstalled()) {
    installButtons.forEach(function (btn) { btn.hidden = true; });
  }
  /* Chromium can tell us the app is already installed even in a tab. */
  if (navigator.getInstalledRelatedApps) {
    navigator.getInstalledRelatedApps().then(function (apps) {
      if (apps && apps.length) markInstalled();
    }).catch(function () {});
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    /* Keep the native prompt for our own quiet button; never auto-show. */
    event.preventDefault();
    deferredPrompt = event;
    installButtons.forEach(function (btn) {
      if (!standalone && !wasInstalled()) btn.hidden = false;
    });
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    markInstalled();
    showStatus('CTPBOK installed. It now opens in its own window and reads offline.');
  });

  function platformInstructions() {
    var ua = navigator.userAgent || '';
    var isIOS = /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isMac = /Macintosh/.test(ua) && !isIOS;
    var isAndroid = /Android/.test(ua);
    var isFirefox = /Firefox\//.test(ua);
    var isSafari = /Safari\//.test(ua) && !/Chrome|Chromium|Edg\//.test(ua);
    if (isIOS) {
      return {
        title: 'Install on iPhone or iPad',
        steps: [
          'Tap the Share button in Safari.',
          'Choose “Add to Home Screen”.',
          'Tap “Add”. CTPBOK opens full-screen from its icon, and pages you have read — or the whole corpus, if you download it below — work offline.'
        ]
      };
    }
    if (isAndroid) {
      return {
        title: 'Install on Android',
        steps: [
          'Open the browser menu (⋮).',
          'Choose “Install app” or “Add to Home screen”.',
          'Confirm. CTPBOK gets its own icon and window, with offline reading.'
        ]
      };
    }
    if (isMac && isSafari) {
      return {
        title: 'Install on macOS (Safari)',
        steps: [
          'In Safari, choose File → “Add to Dock…” (macOS Sonoma or later).',
          'Confirm the name “CTPBOK” and click “Add”.',
          'CTPBOK opens from the Dock in its own window. In Chrome or Edge, use the install icon in the address bar instead.'
        ]
      };
    }
    if (isFirefox) {
      return {
        title: 'Install from Firefox',
        steps: [
          'Firefox on desktop does not offer web-app installation; CTPBOK still works fully here, including offline reading of visited pages after the first load.',
          'For an installed app window, open this page in Chrome, Edge, or (on macOS) Safari and use its install control.',
          'On Android Firefox, use the browser menu’s “Install” / “Add to Home screen”.'
        ]
      };
    }
    return {
      title: 'Install CTPBOK',
      steps: [
        'Look for the install icon in your browser’s address bar, or open the browser menu and choose “Install CTPBOK” / “Apps → Install this site as an app”.',
        'Confirm. CTPBOK opens in a dedicated window without browser toolbars, on Windows, macOS, Linux, and ChromeOS.',
        'Reading works offline for visited pages; download the complete corpus from the install guide for full offline consultation.'
      ]
    };
  }

  var dialog = null;
  function openInstallDialog() {
    var info = platformInstructions();
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'pwa-dialog';
      dialog.setAttribute('aria-labelledby', 'pwa-dialog-title');
      document.body.appendChild(dialog);
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
      });
    }
    dialog.innerHTML = '';
    var heading = document.createElement('h2');
    heading.id = 'pwa-dialog-title';
    heading.textContent = info.title;
    dialog.appendChild(heading);
    var list = document.createElement('ol');
    info.steps.forEach(function (step) {
      var li = document.createElement('li');
      li.textContent = step;
      list.appendChild(li);
    });
    dialog.appendChild(list);
    var actions = document.createElement('div');
    actions.className = 'pwa-dialog-actions';
    var guide = document.createElement('a');
    guide.href = siteUrl('install-ctpbok.html');
    guide.textContent = 'Install & offline guide';
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close';
    close.addEventListener('click', function () { dialog.close(); });
    actions.appendChild(guide);
    actions.appendChild(close);
    dialog.appendChild(actions);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    close.focus();
  }

  installButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (insecure || !swSupported) {
        showStatus('Installation needs the secure address: ' + secureGuideUrl, true);
        return;
      }
      if (deferredPrompt) {
        var promptEvent = deferredPrompt;
        deferredPrompt = null;
        promptEvent.prompt();
        promptEvent.userChoice.then(function (choice) {
          if (choice.outcome !== 'accepted') {
            /* Dismissed: stay quiet. The button remains for a later,
             * reader-initiated attempt; we never re-prompt on our own. */
            showStatus('Installation dismissed. The Install button stays in the toolbar if you change your mind.');
          }
        }).catch(function () {});
      } else {
        openInstallDialog();
      }
    });
  });

  /* ---- service worker registration + update lifecycle --------------- */
  var registration = null;
  var reloadingForUpdate = false;

  function watchForUpdates(reg) {
    function consider(worker) {
      if (!worker) return;
      worker.addEventListener('statechange', function () {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          /* An update is waiting; the reader chooses when to reload. */
          updateBanner.hidden = false;
          updateGuideStatus();
        }
      });
    }
    consider(reg.installing);
    reg.addEventListener('updatefound', function () { consider(reg.installing); });
    if (reg.waiting && navigator.serviceWorker.controller) {
      updateBanner.hidden = false;
    }
    /* Periodic + on-return update checks; cheap (one conditional GET). */
    setInterval(function () { reg.update().catch(function () {}); }, 60 * 60 * 1000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') reg.update().catch(function () {});
    });
  }

  updateBanner.querySelector('.pwa-update-reload')
    .addEventListener('click', function () {
      if (registration && registration.waiting) {
        reloadingForUpdate = true;
        registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      } else {
        location.reload();
      }
    });

  if (swSupported) {
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      /* First install claims this page without a reload; refresh the
       * guide status so its counts resolve instead of hanging. */
      updateGuideStatus();
      if (reloadingForUpdate) {
        reloadingForUpdate = false;
        location.reload();
      }
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(siteUrl('service-worker.js'), {
        scope: rootPath
      }).then(function (reg) {
        registration = reg;
        watchForUpdates(reg);
        updateGuideStatus();
      }).catch(function (err) {
        /* Registration failure (e.g. private mode) must never break
         * reading; the site simply behaves as a plain website. */
        console.warn('[ctpbok-pwa] service worker registration failed', err);
        updateGuideStatus();
      });
    });
  }

  /* ---- install-guide page: status + corpus controls ----------------- */
  function guideEl(selector) { return document.querySelector(selector); }

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return 'unknown';
    var units = ['B', 'KB', 'MB', 'GB'];
    var i = 0;
    while (bytes >= 1024 && i < units.length - 1) { bytes /= 1024; i++; }
    return bytes.toFixed(i ? 1 : 0) + ' ' + units[i];
  }

  function swMessage(message, onProgress) {
    return new Promise(function (resolve, reject) {
      var target = (registration && (registration.active || registration.waiting)) ||
        (swSupported ? navigator.serviceWorker.controller : null);
      if (!target) {
        reject(new Error(insecure || !swSupported
          ? 'offline features need the secure address, ' + secureGuideUrl
          : 'service worker not active yet'));
        return;
      }
      var channel = new MessageChannel();
      channel.port1.onmessage = function (event) {
        var data = event.data || {};
        if (data.type === 'corpus-progress' && onProgress) onProgress(data);
        if (data.type === 'status') resolve(data.stats);
      };
      target.postMessage(message, [channel.port2]);
    });
  }

  function syncGuideMeta() {
    var meta = guideEl('.pwa-meta');
    if (!meta) return;
    var version = guideEl('[data-pwa-version]');
    var storage = guideEl('[data-pwa-storage]');
    var hasText = (version && version.textContent) ||
      (storage && storage.textContent);
    meta.hidden = !hasText;
  }

  function renderStats(stats) {
    var cached = guideEl('[data-pwa-cached-pages]');
    if (cached && stats) {
      cached.textContent = stats.cachedPages + ' page' +
        (stats.cachedPages === 1 ? '' : 's') + ' cached on this device';
    }
    var version = guideEl('[data-pwa-version]');
    if (version && stats) version.textContent = 'App shell v' + stats.version;
    syncGuideMeta();
  }

  function updateGuideStatus() {
    var connection = guideEl('[data-pwa-connection]');
    if (connection) {
      connection.textContent = navigator.onLine
        ? 'Online — showing the current edition.'
        : 'Offline — reading the copy stored on this device.';
    }
    var installed = guideEl('[data-pwa-installed-state]');
    if (installed) {
      installed.textContent = standalone
        ? 'Running as the installed app.'
        : (wasInstalled()
          ? 'Installed on this device (open it from its icon for the app window).'
          : 'Not installed yet — use the Install CTPBOK button in the toolbar.');
    }
    var storage = guideEl('[data-pwa-storage]');
    if (storage && navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (estimate) {
        storage.textContent = 'Storage used by this site: ' +
          formatBytes(estimate.usage) +
          (estimate.quota ? ' of ' + formatBytes(estimate.quota) + ' available.' : '.');
        syncGuideMeta();
      }).catch(function () {});
    }
    var cached = guideEl('[data-pwa-cached-pages]');
    if (insecure || !swSupported) {
      if (cached) {
        cached.textContent = insecure
          ? 'Offline storage is unavailable on this insecure (http) address. ' +
            'Open ' + secureGuideUrl + ' to install and read offline.'
          : 'Offline storage is unavailable in this browser.';
      }
    } else if (navigator.serviceWorker.controller || registration) {
      swMessage({ type: 'GET_STATUS' }).then(renderStats).catch(function () {});
    }
    syncGuideMeta();
  }

  function wireGuideControls() {
    var progress = guideEl('[data-pwa-progress]');
    var progressBar = guideEl('[data-pwa-progress-bar]');
    var downloadButtons = document.querySelectorAll('[data-pwa-download]');
    var clearButton = guideEl('[data-pwa-clear]');
    var checkButton = guideEl('[data-pwa-check-update]');

    function setBusy(busy) {
      downloadButtons.forEach(function (btn) { btn.disabled = busy; });
      if (clearButton) clearButton.disabled = busy;
    }

    downloadButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!navigator.onLine) {
          showStatus('You are offline — connect to download the corpus.', true);
          return;
        }
        var includeImages = btn.getAttribute('data-pwa-download') !== 'text';
        setBusy(true);
        if (progress) progress.textContent = 'Preparing download…';
        swMessage(
          { type: 'DOWNLOAD_CORPUS', includeImages: includeImages },
          function (data) {
            if (!progress) return;
            if (data.state === 'error') {
              progress.textContent = 'Download failed: ' + (data.message || 'network error') +
                '. Pages already cached remain available offline.';
            } else if (data.total) {
              var pct = Math.round(100 * (data.done + data.failed) / data.total);
              progress.textContent = 'Downloading corpus… ' +
                (data.done + data.failed) + ' of ' + data.total +
                ' items (' + pct + '%)' +
                (data.bytes ? ', ' + formatBytes(data.bytes) + ' so far' : '') +
                (data.failed ? ', ' + data.failed + ' failed' : '') + '.';
              if (progressBar) {
                progressBar.hidden = false;
                progressBar.value = pct;
              }
            }
          }
        ).then(function (stats) {
          renderStats(stats);
          if (progress) {
            progress.textContent = 'Corpus downloaded. The complete CTPBOK' +
              (includeImages ? ', figures included,' : ' (text and search; figures load when online),') +
              ' is now readable offline. Re-run the download any time to refresh it.';
          }
          if (progressBar) progressBar.hidden = true;
          showStatus('Offline corpus ready.');
          updateGuideStatus();
        }).catch(function (err) {
          if (progress) {
            progress.textContent = (insecure || !swSupported)
              ? 'Download could not start: offline features need the secure ' +
                'address. Open ' + secureGuideUrl + ' and try there.'
              : 'Download could not start (' + err.message +
                '). Reload the page once, then try again.';
          }
          if (progressBar) progressBar.hidden = true;
        }).then(function () { setBusy(false); });
      });
    });

    if (clearButton) {
      clearButton.addEventListener('click', function () {
        setBusy(true);
        swMessage({ type: 'CLEAR_OFFLINE' }).then(function (stats) {
          renderStats(stats);
          if (progress) {
            progress.textContent = 'Downloaded corpus removed. The app shell remains, ' +
              'so CTPBOK still opens offline and re-caches pages as you read.';
          }
          updateGuideStatus();
        }).catch(function (err) {
          if (progress) {
            progress.textContent = (insecure || !swSupported)
              ? 'Nothing to remove here: offline storage needs the secure ' +
                'address, ' + secureGuideUrl + '.'
              : 'Could not remove the downloaded corpus (' + err.message + ').';
          }
        }).then(function () { setBusy(false); });
      });
    }

    if (checkButton) {
      checkButton.addEventListener('click', function () {
        if (!registration) {
          showStatus('Update check unavailable until the app shell finishes loading.');
          return;
        }
        checkButton.disabled = true;
        registration.update().then(function () {
          showStatus(registration.waiting
            ? 'An update is ready — use the Reload banner to apply it.'
            : 'CTPBOK is up to date.');
        }).catch(function () {
          showStatus('Could not check for updates (offline?).');
        }).then(function () { checkButton.disabled = false; });
      });
    }
  }

  reflectConnectivity(false);
  wireGuideControls();
  updateGuideStatus();
})();
