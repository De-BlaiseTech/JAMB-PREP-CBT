const CACHE_NAME = 'jamb-prep-cbt-v27-direct-ai-answers';
const APP_SHELL = [
  './',
  './index.html',
  './dashboard.html',
  './account.html',
  './study.html',
  './js/study.js',
  './js/study-content.js',
  './css/main.css',
  './manifest.json',
  './js/pwa.js',
  './js/dashboard.js',
  './js/account.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key.startsWith('jamb-prep-cbt-') && key !== CACHE_NAME)
        .map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/api/')) return;

  // Serve cached app files immediately, then refresh the cache in the background.
  // This removes network latency when students open Study Centre materials.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const refresh = fetch(request, { cache: 'no-cache' }).then(response => {
      if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
      return response;
    });
    if (cached) {
      event.waitUntil(refresh.catch(() => {}));
      return cached;
    }
    try { return await refresh; }
    catch (_) { return caches.match('./index.html'); }
  })());
});
