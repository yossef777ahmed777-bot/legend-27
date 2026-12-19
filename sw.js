
const CACHE_NAME = 'legend27-v5-148-network-first';
const CACHE_PREFIX = 'legend27-';

const APP_SHELL = [
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './privacy-policy.html'
];

const ROOT = new URL('./', self.location).pathname;
const INDEX = ROOT + 'index.html';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Cache optional app-shell files without failing installation.
    await Promise.all(
      APP_SHELL.map(async (url) => {
        try {
          const response = await fetch(url, { cache: 'reload' });

          if (isCacheableResponse(response)) {
            await cache.put(url, response);
          }
        } catch (_) {
          // Optional file unavailable.
        }
      })
    );

    // The main application page is required.
    const page = await fetch(ROOT, { cache: 'no-store' });

    if (!isCacheableResponse(page)) {
      throw new Error('Unable to load app page');
    }

    await cache.put(INDEX, page.clone());

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter((key) =>
          key.startsWith(CACHE_PREFIX) &&
          key !== CACHE_NAME
        )
        .map((key) => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

function isExcludedRequest(url) {
  const path = url.pathname;

  return (
    path === ROOT + 'owner' ||
    path.startsWith(ROOT + 'owner/') ||
    path.includes('/api/') ||
    path.includes('/auth/') ||
    path.includes('/rest/') ||
    path.includes('/functions/') ||
    path.includes('/storage/')
  );
}

function isStaticAsset(request, url) {
  const destination = request.destination;

  if (
    ['script', 'style', 'image', 'font', 'manifest'].includes(destination)
  ) {
    return true;
  }

  return /\.(js|css|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|webmanifest)$/i
    .test(url.pathname);
}

function isCacheableResponse(response) {
  return !!response &&
    response.ok &&
    response.status === 200 &&
    !response.redirected &&
    (response.type === 'basic' || response.type === 'default');
}

// Network-first for application navigation.
function networkFirstNavigation(event) {
  event.respondWith((async () => {
    try {
      const response = await fetch(event.request, {
        cache: 'no-store'
      });

      if (isCacheableResponse(response)) {
        const cache = await caches.open(CACHE_NAME);

        await cache.put(INDEX, response.clone()).catch(() => {});
      }

      return response;
    } catch (_) {
      const cache = await caches.open(CACHE_NAME);

      return (
        await cache.match(INDEX) ||
        await cache.match(ROOT) ||
        Response.error()
      );
    }
  })());
}

// Network-first for static assets.
// Use cached files only when the network is unavailable.
function networkFirstStaticAsset(event, request) {
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      const response = await fetch(request, {
        cache: 'no-store'
      });

      if (isCacheableResponse(response)) {
        await cache.put(request, response.clone()).catch(() => {});
      }

      return response;
    } catch (_) {
      const cached = await cache.match(request);

      return cached || Response.error();
    }
  })());
}

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  // Ignore requests to external origins.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Never cache authentication, API, storage or owner requests.
  if (isExcludedRequest(url)) {
    return;
  }

  // Always try the network first for app navigation.
  if (request.mode === 'navigate') {
    networkFirstNavigation(event);
    return;
  }

  // Always try the network first for static assets.
  if (isStaticAsset(request, url)) {
    networkFirstStaticAsset(event, request);
  }
});
