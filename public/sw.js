// Service worker do Duo Learn v2: offline do núcleo, sem misturar versão
// velha com nova e sem nenhum serviço externo (sem fonte, sem rastreador).
// - Navegação: rede primeiro com timeout curto; offline/lento → cache.
// - Assets /assets/ (hash no nome): cache primeiro.
// - Ao ativar versão nova, apaga caches antigos e assume as abas.

const CACHE = 'duo-learn-v2.3.0';
const MATCH = { ignoreVary: true, ignoreSearch: false };
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

function assetsIn(html) {
  return [...html.matchAll(/(?:src|href)="\.\/?(assets\/[^"]+)"/g)].map((m) => new URL(m[1], self.registration.scope).href);
}

async function cacheIndex(cache, response) {
  const html = await response.clone().text();
  const assets = assetsIn(html);
  await cache.put(new URL('./index.html', self.registration.scope).href, response.clone());
  await Promise.all(
    assets.map(async (url) => {
      if (!(await cache.match(url, MATCH))) {
        const r = await fetch(url);
        if (r.ok) await cache.put(url, r);
      }
    }),
  );
  const keep = new Set(assets);
  for (const req of await cache.keys()) {
    if (req.url.includes('/assets/') && !keep.has(req.url)) await cache.delete(req);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(CORE);
      const index = await fetch('./index.html', { cache: 'no-cache' });
      if (index.ok) await cacheIndex(cache, index);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // nada externo é buscado/cacheado

  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cachedIndex = () => cache.match(new URL('./index.html', self.registration.scope).href, MATCH);
        try {
          const fresh = await Promise.race([
            fetch(req),
            new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3500)),
          ]);
          if (fresh.ok) {
            event.waitUntil(cacheIndex(cache, fresh.clone()));
            return fresh;
          }
          return (await cachedIndex()) ?? fresh;
        } catch {
          return (await cachedIndex()) ?? Response.error();
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req, MATCH);
      if (cached) return cached;
      try {
        const r = await fetch(req);
        if (r.ok) await cache.put(req, r.clone());
        return r;
      } catch {
        return Response.error();
      }
    })(),
  );
});
