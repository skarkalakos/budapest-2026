const CACHE_NAME = 'budapest-2026-v10';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './images/01-chain-bridge.jpg',
  './images/02-advent-bazilika.jpg',
  './images/03-fashion-street.jpg',
  './images/04-fishermans-bastion.jpg',
  './images/05-gellert-liberty.jpg',
  './images/06-parliament.jpg',
  './images/07-vajdahunyad.jpg',
  './images/08-szechenyi.jpg',
  './images/09-gozsdu-udvar.jpg',
  './images/10-market-hall.jpg',
  './images/11-parisi-udvar.jpg',
  './images/12-new-york-cafe.jpg',
  './images/13-hungarian-bistro.jpg',
  './images/14-heroes-square.jpg',
  './images/15-kurtos-forralt.jpg',
  './images/16-modern-restaurant.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Network-first for live Open-Meteo weather
  if (url.hostname === 'api.open-meteo.com') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Same-origin media (images & icons): cache-first for instant load & offline speed
  if (url.origin === self.location.origin && (url.pathname.includes('/images/') || url.pathname.includes('/icons/'))) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // Same-origin HTML/CSS/JS/manifest: network-first with instant cache fallback offline
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, clone));
          }
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // External CDN (Google Fonts, Leaflet, OSM tiles): stale-while-revalidate
  if (
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('unpkg.com') ||
    url.hostname.includes('tile.openstreetmap.org')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((res) => {
            if (res.ok) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(request, clone));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
