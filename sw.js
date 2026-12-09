
const CACHE_NAME = 'legend27-shell-v6.0';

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

    try {
      const fresh = await fetch(
        new Request(req, { cache: 'no-store' })
      );

      if (fresh && fresh.ok) {
        await cache.put(req, fresh.clone());
      }

      return fresh;
    } catch (err) {
      const cached = await cache.match(req, {
        ignoreSearch: sameOrigin
      });

      if (cached) return cached;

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
