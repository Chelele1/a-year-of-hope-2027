const CACHE = 'year-of-hope-2027-v2';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const page = new URL('index.html', self.registration.scope).href;
    const response = await fetch(page, {cache: 'reload'});
    if (!response.ok) throw new Error('Could not cache the app');
    await cache.put(page, response.clone());
    await cache.put(self.registration.scope, response);
    for (const file of ['manifest.json','assets/icon-192.png','assets/icon-512.png']) {
      try { await cache.add(new URL(file,self.registration.scope).href); } catch (_) {}
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('year-of-hope-2027-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(event.request);
        if (response.ok) await cache.put(event.request, response.clone());
        return response;
      } catch (_) {
        return await cache.match(event.request) || await cache.match(new URL('index.html', self.registration.scope).href) || Response.error();
      }
    })());
  } else {
    event.respondWith((async () => {
      const cached = await caches.match(event.request);
      if (cached) return cached;
      return fetch(event.request);
    })());
  }
});
