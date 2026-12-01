const CACHE_NAME = 'sargam-cache-v5';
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
  './assets/logo.svg',
  './assets/icon.webp',
  './assets/sargam-icon.png',
  './assets/sargam-icon-192.png',
  './assets/sargam-icon-512.png',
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
