
const CACHE_NAME = 'legend27-shell-v6.1';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './privacy-policy.html',
  './icon-192.png',
  './icon-512.png',
  './logo.webp'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    for (const asset of CORE_ASSETS) {
      try {
        await cache.add(new Request(asset, { cache: 'reload' }));
      } catch (_) {}
    }

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(k => k.startsWith('legend27-') && k !== CACHE_NAME)
        .map(k => caches.delete(k))
    );

    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;

  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  if (url.hostname.endsWith('supabase.co')) return;

  const sameOrigin = url.origin === self.location.origin;
  const library = url.hostname === 'cdn.jsdelivr.net';

  if (!sameOrigin && !library) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: sameOrigin });
    const update = () => fetch(new Request(req, { cache: 'no-cache' })).then(async fresh => {
      if (fresh && fresh.ok) await cache.put(req, fresh.clone());
      return fresh;
    });

    // Library and images: show the saved copy at once, refresh it in the background.
    if (cached && (library || /\.(png|webp|jpg|svg)$/.test(url.pathname))) {
      event.waitUntil(update().catch(() => {}));
      return cached;
    }

    // Pages: newest version, but never wait more than 2 seconds if a copy is saved.
    const network = update();
    event.waitUntil(network.catch(() => {}));
    if (cached) {
      const slow = new Promise(resolve => setTimeout(() => resolve(cached), 2000));
      return Promise.race([network.catch(() => cached), slow]);
    }
    try {
      return await network;
    } catch (err) {
      if (req.mode === 'navigate') {
        const fallback =
          await cache.match('./index.html') ||
          await cache.match('./');
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
