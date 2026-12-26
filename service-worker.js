/**
 * Learnish PWA Service Worker
 * Caches core assets for offline usage on mobile and desktop
 */

// Soru görselleri sürümden bağımsız sabit önbellekte: CACHE_NAME artınca ~18 MB yeniden inmesin.
const SB_IMG_CACHE = 'learnish-sb-img-v1';
const CACHE_NAME = 'learnish-2d662150';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './curriculum-data.js',
  './words-data.js',
  './grammar-data.js',
  './mentor.js',
  './grammar.js',
  './sorubankasi-data.js',
  './sorubankasi-data-grammar.js',
  './sorubankasi-data-2.js',
  './sorubankasi-data-3.js',
  './sorubankasi-data-4.js',
  './sorubankasi.js',
  './learnish-mic.js',
  './vendor/vosk-learnish.js',
  './spellingbee.js',
  './manifest.json',
  './favicon.png',
  './icon-192.png',
  './icon-512.png',
  './assets/mentor-rest.png',
  './assets/mentor-blink.png',
  './assets/mentor-smile.png',
  './assets/mentor-talk.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== SB_IMG_CACHE) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Network-first: güncel kod her zaman önce sunucudan alınır (mobilde eski app.js takılı kalmasın),
// çevrimdışıyken önbellekteki sürüm kullanılır.
// Sayfa "Şimdi Güncelle" butonuna basınca SKIP_WAITING mesajı gönderir;
// SW bunu alınca beklemeyi atlayıp hemen aktif hale geçer.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    if (event.origin === self.location.origin) {
      self.skipWaiting();
    }
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Konuşma modeli (~40 MB): Vosk kendi IndexedDB deposunda tutar; ikinci kez önbelleğe alma.
  if (new URL(req.url).pathname.includes('/models/')) return;

  // Soru görselleri (~18 MB): kurulumda değil, ilk görüntülemede önbelleğe alınır; sonra çevrimdışı açılır.
  if (new URL(req.url).pathname.includes('/assets/sb/')) {
    event.respondWith(
      caches.open(SB_IMG_CACHE).then((cache) =>
        cache.match(req).then((hit) => hit || fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  event.respondWith(
    // cache: 'no-cache' → tarayıcının HTTP önbelleği de sunucuyla doğrulanır;
    // aksi halde eski index.html/app.js günlerce sunulabiliyordu.
    fetch(req, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') return caches.match('./index.html');
        })
      )
  );
});
