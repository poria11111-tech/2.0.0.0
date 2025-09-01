// Basic PWA Service Worker
const CACHE_NAME = 'cache-v1';
const PRECACHE_URLS = [
  "/assets/icons/icon-128.png",
  "/assets/icons/icon-144.png",
  "/assets/icons/icon-152.png",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-256.png",
  "/assets/icons/icon-384.png",
  "/assets/icons/icon-48.png",
  "/assets/icons/icon-512.png",
  "/assets/icons/icon-72.png",
  "/assets/icons/icon-96.png",
  "/assets/icons/icon-maskable-192.png",
  "/assets/icons/icon-maskable-512.png",
  "/assets/icons/icon-mono-192.png",
  "/assets/icons/icon-mono-512.png",
  "/index.html",
  "/manifest.webmanifest",
  "/src/api.js",
  "/src/main.js",
  "/src/state.js",
  "/src/ui.js",
  "/styles/main.css"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      const copy = res.clone();
      if (req.method === 'GET' && res.ok) {
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
      }
      return res;
    }).catch(() => {
      if (req.mode === 'navigate') return caches.match('/index.html');
    }))
  );
});
