const CACHE_NAME = 'sargam-cache-v3';
const urlsToCache = [
  './',
  './index.html',
  './css/style.css',
  './css/liquid-glass.css',
  './js/audius.js',
  './js/data.js',
  './js/app.js',
  './js/player.js',
  './js/ui.js',
  './assets/logo.png',
  './assets/logo.svg',
  './assets/pwa-192.png',
  './assets/pwa-512.png',
  './assets/ic_launcher-playstore.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
