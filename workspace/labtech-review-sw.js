// Scope is limited to the study workspace.
const home = new URL('./', self.registration.scope).href;
const cacheName = 'labtech-review-chapter2-v1';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  url.search = '';
  if (request.method !== 'GET' || ![home,home+'index.html'].includes(url.href)) return;
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(request);
      if (response.ok || request.cache === 'reload') return response;
    } catch (error) {
      if (request.cache === 'reload') throw error;
    }
    const cache = await caches.open(cacheName);
    return await cache.match(request, {ignoreSearch:true})
      || await cache.match(home,{ignoreSearch:true})
      || await cache.match(home+'index.html',{ignoreSearch:true})
      || await caches.match(home,{ignoreSearch:true})
      || response || new Response('Reconnect to download this lesson.', {status:503});
  })());
});
