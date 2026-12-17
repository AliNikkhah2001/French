const CACHE_NAME = 'atelier-francais-v28';
const PRECACHE_URLS = [
  './',
  'index.html',
  'assets/app.js',
  'assets/speech.js',
  'assets/v6/v6.css',
  'assets/v6/util.js',
  'assets/v6/learn.js',
  'assets/v6/mots.js',
  'assets/v6/progres.js',
  'assets/v7/common.js',
  'assets/v7/ecouter.js',
  'assets/v7/lire.js',
  'assets/v7/v7.css',
  'assets/data/listen.json',
  'assets/data/read.json',
  'assets/data/textdict.json',
  'assets/data/learn.json',
  'assets/data/dict.json',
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
  'assets/course/content-9-plus.js',
  'assets/course/content-a1-10-17.js',
  'assets/course/content-a2-18-27.js',
  'assets/course/content-a2-28-36.js',
  'assets/course/content-b1-37-45.js',
  'assets/course/practice-hub.js',
  'assets/course/difficulty.js',
  'assets/course/pacing.js',
  'assets/course/feedback.js',
  'assets/manifest.webmanifest',
  'assets/icons/icon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/favicon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(PRECACHE_URLS.map(url => new URL(url, self.location).href));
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
    || url.pathname.includes('/assets/v6/')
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
