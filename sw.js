const CACHE = 'ilham-master-v3';
const ASSETS = ['./', './index.html', './script.js', './ai-knowledge.js', './affiliate.js', './manifest.json', './logo.png', './logo-192.png', './logo-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      // allSettled-style: satu file gagal tidak membatalkan seluruh instalasi
      .then((cache) => Promise.all(ASSETS.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Hanya GET same-origin; Firebase, RajaOngkir, CDN dll langsung ke jaringan
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Network-first supaya update kode langsung terbaca, cache sebagai cadangan offline
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
