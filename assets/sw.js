const CACHE_NAME = 'atelier-francais-v19';
const PRECACHE_URLS = [
  './',
  'index.html',
  'assets/styles.css',
  'assets/app.js',
  'assets/content-parser.js',
  'assets/analytics-utils.js',
  'assets/speech.js',
  'assets/progress-rules.js',
  'assets/course/course.css',
  'assets/course/engine.js',
  'assets/course/content.js',
  'assets/course/generator.js',
  'assets/course/text.js',
  'assets/course/fr-numbers.js',
  'assets/course/conjugation.js',
  'assets/course/srs.js',
  'assets/course/fr-time.js',
  'assets/course/concepts.js',
  'assets/course/errors.js',
  'assets/course/composer.js',
  'assets/course/challenges.js',
  'assets/course/content-5-8.js',
  'assets/manifest.webmanifest',
  'assets/icons/icon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-1024.png',
  'assets/favicon.png',
  'assets/favicon-16.png',
  'assets/favicon-48.png',
  'assets/vendor/pdfjs/pdf.mjs',
  'assets/vendor/pdfjs/pdf.worker.mjs',
  'assets/vendor/jszip.min.js',
  'content/index.json',
  'content/library.json',
  'content/paths.json'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(PRECACHE_URLS.map(url => new URL(url, self.location).href));
    try {
      const extra = await fetch(new URL('content/precache.json', self.location));
      if (extra.ok) {
        const urls = await extra.json();
        await Promise.all(urls.map(async url => {
          try { await cache.add(new URL(url, self.location)); } catch { /* skip a missing file */ }
        }));
      }
    } catch { /* shell still works offline */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  // Navigation requests: network first, fallback to cached index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(async () => {
        const cached = await caches.match(request) || await caches.match(new URL('index.html', self.location)) || await caches.match(new URL('./', self.location)) || await caches.match('/French/') || await caches.match('/French/index.html');
        return cached || Response.error();
      })
    );
    return;
  }

  // App shell JS/CSS + content/data: network-first so deploys are not stuck on stale SW cache.
  const networkFirst = url.pathname.includes('/content/')
    || url.pathname.includes('/data/')
    || url.pathname.endsWith('/app.js')
    || url.pathname.endsWith('/styles.css')
    || url.pathname.endsWith('/content-parser.js')
    || url.pathname.endsWith('/analytics-utils.js')
    || url.pathname.includes('/assets/course/')
    || url.pathname.endsWith('/sw.js');
  if (networkFirst) {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(async () => {
        const cached = await caches.match(request);
        return cached || Response.error();
      })
    );
    return;
  }

  // Icons/vendor: cache-first, network fallback
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && url.pathname.includes('/assets/')) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached);
    })
  );
});

self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
