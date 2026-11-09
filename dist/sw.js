const CACHE_NAME = 'bible-stories-v2';
const urlsToCache = [
  '/',
  '/biblestory.php',
  '/story.html',
  '/css/style.css',
  '/js/app.js',
  '/manifest.json',
  '/assets/images/favicon.svg',
  '/assets/images/icon-192.svg',
  '/assets/images/icon-512.svg'
];

for (let i = 1; i <= 38; i++) {
  urlsToCache.push('/assets/images/story-' + i + '.svg');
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