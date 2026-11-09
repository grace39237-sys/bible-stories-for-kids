const CACHE_NAME = 'bible-stories-20261109-2';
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
  '/bible/assets/images/map/vignette-creation.jpg',
  '/bible/assets/images/map/vignette-ark.jpg',
  '/bible/assets/images/map/vignette-redsea.jpg',
  '/bible/assets/images/map/vignette-nativity.jpg'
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