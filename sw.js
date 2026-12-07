/* JustALink service worker — app-shell cache + offline support. */
const CACHE = 'justalink-v1';
const SHELL = [
  './',
  './index.html',
  './app.js',
  './styles.css',
  './manifest.webmanifest',
  './assets/favicon.svg',
];

// Hosts whose static assets we cache-first (fonts + Tailwind CDN).
const CDN = /fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.tailwindcss\.com/;

// The auth / profile proxy and any analytics endpoint must always hit the network.
const isDynamic = (url) =>
  url.hostname.endsWith('vercel.app') ||
  url.hostname.endsWith('workers.dev') ||
  url.pathname.includes('/api/');

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (isDynamic(url)) return;

  // Navigations: network-first, fall back to the cached app shell when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // Same-origin assets and CDN/font requests: cache-first, then fill the cache.
  if (url.origin === location.origin || CDN.test(url.hostname)) {
    event.respondWith(
      caches.match(req).then((cached) =>
        cached || fetch(req).then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached)
      )
    );
  }
});
