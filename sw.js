// FriiWorld Arena service worker — runtime cache of the shell.
// The arena is one large index.html; we cache it at runtime on first
// successful load (never precache blindly) so installed launches are fast
// and work offline. Cache failures (quota etc.) are ignored silently.
const CACHE = 'frii-arena-v2';
const SHELL = ['./manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png']; // never precache the 60MB index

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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // YouTube etc. pass through
  e.respondWith(
    fetch(req)
      .then((res) => {
        const len = +(res.headers.get('content-length') || 0);
        if (res && res.ok && len > 0 && len < 4000000 && !url.pathname.endsWith('/index.html') && url.pathname !== '/frii-arena-visitor/') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html')))
  );
});
