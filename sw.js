// Retire the Visitor worker for prior installs. Aurora does not register one.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const old = (await caches.keys()).filter(key => /^frii-arena-v[0-9]+$/.test(key));
  await Promise.allSettled(old.map(key => caches.delete(key)));
  await self.registration.unregister();
})()));
