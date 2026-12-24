// Aumente a versão a cada publicação para os aparelhos pegarem os arquivos novos.
const CACHE_PREFIX = 'luta-2d-pwa-';
const CACHE_NAME = CACHE_PREFIX + 'v8';
const ASSETS = [
  './', './index.html', './recursos.js', './manifest.json',
  './luta/index.html', './luta/jogo.js', './tiro/index.html', './tiro/jogo.js',
  './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith(CACHE_PREFIX) && n !== CACHE_NAME).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Rede primeiro: quem está online recebe a versão nova; sem internet, usa a cópia guardada.
// recursos.js (10 MB, quase nunca muda) vem direto da cópia guardada nesta versão.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (req.url.includes('/recursos.js')) {
      const pronto = await cache.match(req, { ignoreSearch: true });
      if (pronto) return pronto;
    }
    try {
      const res = await fetch(req);
      if (res.ok) event.waitUntil(cache.put(req, res.clone()));
      return res;
    } catch (err) {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === 'navigate') { const page = await cache.match('./index.html'); if (page) return page; }
      return Response.error();
    }
  })());
});
