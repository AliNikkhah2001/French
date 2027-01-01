const CACHE_NAME = 'atelier-francais-v49';
const PRECACHE_URLS = [
  './',
  'index.html',
  'assets/app.js',
  'assets/i18n.js',
  'assets/i18n/fr.json',
  'assets/i18n/en.json',
  'assets/speech.js',
  'assets/ui/tokens.css',
  'assets/ui/glass.css',
  'assets/ui/components.css',
  'assets/v6/v6.css',
  'assets/v6/util.js',
  'assets/v6/learn.js',
  'assets/v6/mots.js',
  'assets/mots/cards.js',
  'assets/mots/apkg.js',
  'assets/mots/import-ui.js',
  'assets/mots/book-decks.js',
  'assets/mots/link-ui.js',
  'assets/mots/packs.js',
  'assets/mots/packs-ui.js',
  'assets/data/cefr-packs.json',
  'assets/exam/nclc.js',
  'assets/exam/objectif.js',
  'assets/data/exam-sets.json',
  'assets/vendor/sqljs/sql-wasm.js',
  'assets/vendor/sqljs/sql-wasm.wasm',
  'assets/vendor/fflate/browser.js',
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
  'assets/data/reels.json',
  'assets/data/reels-posters.json',
  'assets/reels/reels.js',
  'assets/reels/reels.css',
  'assets/reels/expand.js',
  'assets/reels/practice.js',
  'assets/reels/youtube-guard.js',
  'assets/reels/settings.js',
  'assets/data/unit-lemmas.json',
  'assets/reels/tcf.js',
  'assets/data/tcf.json',
  'assets/media/reels/posters/cafe.jpg',
  'assets/media/reels/posters/travail.jpg',
  'assets/media/reels/posters/logement.jpg',
  'assets/media/reels/posters/voyage.jpg',
  'assets/media/reels/posters/culture.jpg',
  'assets/media/reels/posters/tcf.jpg',
  'assets/course/course.css',
  'assets/course/engine.js',
  'assets/course/content.js',
  'assets/course/generator.js',
  'assets/course/text.js',
  'assets/course/speech-check.js',
  'assets/course/speech-session.js',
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
  'assets/course/practice-hub.js',
  'assets/course/difficulty.js',
  'assets/course/pacing.js',
  'assets/course/feedback.js',
  'assets/course/classe.js',
  'assets/course/edito-sync.js',
  'assets/course/books.js',
  'assets/course/sync-ui.js',
  'assets/course/classe.css',
  'assets/engage/engage.css',
  'assets/engage/clock.js',
  'assets/engage/streak.js',
  'assets/engage/goals.js',
  'assets/engage/quests.js',
  'assets/engage/levels.js',
  'assets/engage/celebrate.js',
  'assets/engage/index.js',
  'assets/engage/ui.js',
  'assets/course/class-weeks.js',
  'assets/course/class-homework.js',
  'assets/course/class-homework-util.js',
  'assets/course/class-homework-c1.js',
  'assets/course/class-homework-c2.js',
  'assets/course/class-homework-c3.js',
  'assets/course/class-homework-c4.js',
  'assets/course/class-homework-c5.js',
  'assets/course/class-homework-c6.js',
  'assets/course/class-homework-c7.js',
  'assets/course/class-homework-c8.js',
  'assets/course/class-homework-c9.js',
  'assets/course/fastforward.js',
  'assets/course/lesson-pace.js',
  'assets/media/visual.css',
  'assets/media/media.js',
  'assets/media/visual-gen.js',
  'assets/media/item-pics.js',
  'assets/media/feedback.js',
  'assets/media/lingua.js',
  'assets/media/map.json',
  'assets/media/lottie/correct.json',
  'assets/media/lottie/wrong.json',
  'assets/media/lottie/streak.json',
  'assets/vendor/lottie/lottie_light.min.js',
  'assets/notify.js',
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
    try {
      const map = await fetch(new URL('assets/media/map.json', self.location)).then(r => r.json());
      const extra = (map.precache || []).map(url => new URL(url, self.location).href);
      await cache.addAll(extra);
    } catch { /* media pack is optional at install if a file is missing */ }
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
    || url.pathname.endsWith('/i18n.js')
    || url.pathname.includes('/assets/i18n/')
    || url.pathname.endsWith('/notify.js')
    || url.pathname.includes('/assets/v6/')
    || url.pathname.includes('/assets/mots/')
    || url.pathname.includes('/assets/exam/')
    || url.pathname.includes('/assets/vendor/sqljs/')
    || url.pathname.includes('/assets/vendor/fflate/')
    || url.pathname.includes('/assets/course/')
    || url.pathname.includes('/assets/engage/')
    || url.pathname.includes('/assets/ui/')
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
  if (event.data && event.data.type === 'lpf-notify') {
    event.waitUntil(self.registration.showNotification(event.data.title || 'Le Petit Français', {
      body: event.data.body || '',
      icon: 'assets/icons/icon-192.png',
      tag: event.data.tag || 'lpf-reminder'
    }));
  }
});

function reminderTarget(url) {
  try {
    return new URL(url || './#parcours', self.registration.scope).href;
  } catch {
    return new URL('./#parcours', self.registration.scope).href;
  }
}

self.addEventListener('push', event => {
  let payload = {
    title: 'Le Petit Français',
    body: 'C’est l’heure d’une courte séance de français. Touchez pour ouvrir le parcours.',
    tag: 'lpf-push',
    url: './#parcours'
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object') payload = { ...payload, ...parsed };
    }
  } catch {
    try {
      const text = event.data && event.data.text();
      if (text) payload.body = text;
    } catch { /* keep the default body */ }
  }
  event.waitUntil(self.registration.showNotification(payload.title || 'Le Petit Français', {
    body: payload.body || '',
    icon: 'assets/icons/icon-192.png',
    badge: 'assets/icons/icon-192.png',
    tag: payload.tag || 'lpf-push',
    data: { url: payload.url || './#parcours' }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = reminderTarget(event.notification.data && event.notification.data.url);
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const client of list) {
      if ('focus' in client) {
        if (client.url && 'navigate' in client) client.navigate(url).catch(() => {});
        return client.focus();
      }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  }));
});

self.addEventListener('periodicsync', event => {
  if (event.tag === 'lpf-reminders') {
    event.waitUntil(self.registration.showNotification('Le Petit Français', {
      body: 'Une courte séance de français aide à garder la série.',
      icon: 'assets/icons/icon-192.png',
      tag: 'lpf-periodic',
      data: { url: './#parcours' }
    }));
  }
});
