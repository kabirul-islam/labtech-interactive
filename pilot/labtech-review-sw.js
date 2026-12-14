const scope = self.registration.scope;
const page = new URL('LabTech_2.1.1_Updated.html', scope).href;
const cacheName = 'labtech-review-chapter2-v1';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  url.hash = '';
  if (request.method !== 'GET' || url.href !== page) return;
  event.respondWith((async () => {
    try {
      const fresh = await fetch(request);
      if (fresh.ok || request.cache === 'reload') return fresh;
    } catch (error) {
      if (request.cache === 'reload') throw error;
    }
    const cache = await caches.open(cacheName);
    return await cache.match(page) || new Response('Reconnect to download the learning workspace.', {
      status: 503,
      headers: {'Content-Type': 'text/plain;charset=utf-8'}
    });
  })());
});
