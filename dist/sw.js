const CACHE_NAME = 'bible-stories-20261109-43';
const urlsToCache = [
  '/bible/',
  '/bible/biblestory.php',
  '/bible/story/story.html',
  '/bible/story/story1.html',
  '/bible/css/style.css',
  '/bible/js/app.js',
  '/bible/manifest.json',
  '/bible/assets/images/favicon.svg',
  '/bible/assets/images/icon-192.svg',
  '/bible/assets/images/icon-512.svg',
  '/bible/assets/images/map/map-bg.jpg',
  '/bible/assets/fonts/nunito-latin.woff2',
  '/bible/assets/fonts/nunito-latin-ext.woff2',
];

for (let i = 1; i <= 38; i++) {
  urlsToCache.push('/bible/assets/images/story-' + i + '.svg');
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const isHtml = event.request.mode === 'navigate'
    || url.pathname.endsWith('.php')
    || url.pathname.endsWith('.html');
  // HTML pages are always fresh from the network (fall back to cache
  // offline): otherwise a cached old page keeps referencing old
  // versioned CSS/JS and new releases never show up.
  if (isHtml) {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).then(response => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
          return response;
        });
      })
  );
});