// Çevrimdışı oynamak için önbellek. Sayfa: önce ağ (güncel sürüm), yoksa önbellek. Dosyalar: önce önbellek.
const ONBELLEK = 'monopoly-f1';
const TEMEL = ['./', './manifest.webmanifest', './ikon-192.png', './ikon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(ONBELLEK).then((c) => c.addAll(TEMEL)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const istek = e.request, url = new URL(istek.url);
  if (istek.method !== 'GET' || url.origin !== location.origin) return;
  if (istek.mode === 'navigate') {
    e.respondWith(
      fetch(istek)
        .then((yanit) => { const kopya = yanit.clone(); caches.open(ONBELLEK).then((c) => c.put('./', kopya)); return yanit; })
        .catch(() => caches.match('./')),
    );
    return;
  }
  e.respondWith(
    caches.match(istek).then((var_) => var_ ?? fetch(istek).then((yanit) => {
      if (yanit.ok) { const kopya = yanit.clone(); caches.open(ONBELLEK).then((c) => c.put(istek, kopya)); }
      return yanit;
    })),
  );
});
