const CACHE_NAME = 'tito-bongs-pos-v1';
const assetsToCache = [
  'index.html',
  'dashboard-staff.html',
  'dashboard-admin.html',
  'style.css',
  'js/app.js',
  'js/db.js',
  'js/main.js',
  'assets/images/logo.png',
  'assets/icons/icon-192x192.png',
  'assets/icons/icon-512x512.png'
];

// Install Event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(assetsToCache);
    })
  );
});

// Fetch Event
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});