// Aumente a versão do CÓDIGO a cada publicação para os aparelhos pegarem os arquivos novos.
// A versão dos RECURSOS (corpos, roupas, imagens) só muda quando eles mudarem: assim uma
// atualização do jogo não faz ninguém baixar 7 MB de novo.
const CACHE_PREFIX = 'luta-2d-pwa-';
const CACHE_NAME = CACHE_PREFIX + 'v10';
const CACHE_RECURSOS = 'luta-recursos-v1';
const CODIGO = [
  './', './index.html', './carrega.js', './manifest.json',
  './luta/index.html', './luta/jogo.js', './tiro/index.html', './tiro/jogo.js',
  './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const codigo = await caches.open(CACHE_NAME);
    await codigo.addAll(CODIGO.map((url) => new Request(url, { cache: 'reload' })));
    // recursos: guarda só o que ainda não está guardado
    const rec = await caches.open(CACHE_RECURSOS);
    const lista = ['./recursos/indice.json', './recursos/dados.bin'];
    try {
      const ind = await (await fetch('./recursos/indice.json')).json();
      for (const k in ind.img) lista.push('./recursos/img/' + ind.img[k]);
    } catch (e) {}
    for (const url of lista) {
      if (!(await rec.match(url))) { try { const r = await fetch(url); if (r.ok) await rec.put(url, r); } catch (e) {} }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter((n) => (n.startsWith(CACHE_PREFIX) && n !== CACHE_NAME) || (n.startsWith('luta-recursos-') && n !== CACHE_RECURSOS)).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

// Recursos: da cópia guardada (não mudam). Código e páginas: abre na hora com a cópia guardada
// e busca a versão nova por trás, para a próxima vez. Sem cópia, vai à rede.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const recurso = new URL(req.url).pathname.includes('/recursos/');
  event.respondWith((async () => {
    const cache = await caches.open(recurso ? CACHE_RECURSOS : CACHE_NAME);
    const guardado = await cache.match(req, { ignoreSearch: true });
    const rede = fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') cache.put(req, res.clone()).catch(() => {});
      return res;
    });
    if (guardado) {
      if (!recurso) event.waitUntil(rede.catch(() => {}));
      return guardado;
    }
    try {
      return await rede;
    } catch (err) {
      if (req.mode === 'navigate') { const page = await cache.match('./index.html'); if (page) return page; }
      return Response.error();
    }
  })());
});
