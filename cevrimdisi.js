// Dosyalar değişince sürümü artırırız, eski kopya silinir
const SURUM = 'ibadet-1';
const DOSYALAR = [
  './', 'index.html', 'stil.css', 'uygulama.js',
  'manifest.webmanifest', 'simge-180.png', 'simge-192.png', 'simge-512.png',
];

// İlk açılış: dosyaları cihaza kaydet
self.addEventListener('install', (olay) => {
  olay.waitUntil(caches.open(SURUM).then((kutu) => kutu.addAll(DOSYALAR)));
  self.skipWaiting();
});

// Yeni sürüm: bu uygulamanın eski kopyalarını sil
self.addEventListener('activate', (olay) => {
  olay.waitUntil(caches.keys()
    .then((adlar) => Promise.all(adlar
      .filter((ad) => ad.startsWith('ibadet-') && ad !== SURUM)
      .map((ad) => caches.delete(ad))))
    .then(() => self.clients.claim()));
});

// Önce internetteki güncel dosya, olmazsa cihazdaki kopya
self.addEventListener('fetch', (olay) => {
  if (olay.request.method !== 'GET') return;
  olay.respondWith(fetch(olay.request).catch(() => caches.match(olay.request, { ignoreSearch: true })));
});
