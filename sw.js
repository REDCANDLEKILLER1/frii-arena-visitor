// FriiWorld Arena service worker v3 — NEVER serve a stale index.
// Navigation/index: network-first, no-store, NO cache fallback (a stale
// index once kept a fixed boot crash alive on Michael's phone).
// Small assets only are runtime-cached; the 60MB index is never cached.
const CACHE = 'frii-arena-v3';
const SHELL = ['./manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(SHELL.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k)))) // purge ALL old caches incl. any stale index
      .then(() => self.clients.claim())
  );
});

function isNavigation(req, url) {
  return req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/frii-arena-visitor/');
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // YouTube etc. pass through
  if (isNavigation(req, url)) {
    // Network only, bypass HTTP cache. Offline = honest error, never stale arena.
    e.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() =>
        new Response('<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><body style="background:#070b1a;color:#eff4ff;font:18px system-ui;padding:40px">FriiWorld Arena needs a connection to load the latest build. Reconnect and reopen.</body>',
          { headers: { 'Content-Type': 'text/html' } }))
    );
    return;
  }
  e.respondWith(
    fetch(req)
      .then((res) => {
        const len = +(res.headers.get('content-length') || 0);
        if (res && res.ok && len > 0 && len < 4000000) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
