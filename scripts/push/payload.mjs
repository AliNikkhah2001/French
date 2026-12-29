/** Reminder payloads and schedule mapping for the GitHub Actions sender. */

export const APP_PUBLIC_URL = 'https://alinikkhah2001.github.io/French/#parcours';

export const SCHEDULE_KIND = {
  '0 17 * * 3,6': 'class',
  '0 19 * * *': 'daily',
  '30 22 * * *': 'streak'
};

export const KINDS = ['daily', 'class', 'streak', 'test'];

export function kindFromEvent({ kind, schedule } = {}) {
  const chosen = String(kind || '').trim().toLowerCase();
  if (KINDS.includes(chosen)) return chosen;
  const mapped = SCHEDULE_KIND[String(schedule || '').trim()];
  return mapped || 'test';
}

const COPY = {
  fr: {
    dailyTitle: 'Le Petit Français',
    dailyBody: 'C’est l’heure d’une courte séance de français. Touchez pour ouvrir le parcours.',
    classTitle: 'Cours de français',
    classBody: 'Cours aujourd’hui à 17:00. Revoyez les devoirs de la semaine dans Classe.',
    streakBody: 'Contrôle du soir : une courte séance de français garde la série du jour. Ce rappel ne voit pas votre progression dans l’app.',
    testBody: 'Test depuis GitHub Actions. Si vous lisez ceci avec l’app fermée, les rappels peuvent atteindre cet appareil.'
  },
  en: {
    dailyTitle: 'Le Petit Français',
    dailyBody: 'Time for a short French session. Tap to open the path.',
    classTitle: 'French class',
    classBody: 'Class is today at 17:00. Review this week’s homework in Class.',
    streakBody: 'Evening check: a short French session keeps today’s streak. This reminder cannot see your in-app progress.',
    testBody: 'Test from GitHub Actions. If you can read this with the app closed, reminders can reach this device.'
  }
};

export function reminderLang(value = process.env.UI_LANG) {
  return String(value || '').trim().toLowerCase() === 'en' ? 'en' : 'fr';
}

export function reminderPayload(kind = 'daily', lang = reminderLang()) {
  const k = KINDS.includes(kind) ? kind : 'daily';
  const copy = COPY[reminderLang(lang)];
  if (k === 'class') {
    return {
      kind: k,
      title: copy.classTitle,
      body: copy.classBody,
      tag: 'lpf-class',
      url: APP_PUBLIC_URL,
      priority: '4'
    };
  }
  if (k === 'streak') {
    return {
      kind: k,
      title: copy.dailyTitle,
      body: copy.streakBody,
      tag: 'lpf-streak',
      url: APP_PUBLIC_URL,
      priority: '4'
    };
  }
  if (k === 'test') {
    return {
      kind: k,
      title: copy.dailyTitle,
      body: copy.testBody,
      tag: 'lpf-test',
      url: APP_PUBLIC_URL,
      priority: '3'
    };
  }
  return {
    kind: 'daily',
    title: copy.dailyTitle,
    body: copy.dailyBody,
    tag: 'lpf-daily',
    url: APP_PUBLIC_URL,
    priority: '3'
  };
}

export function parseSubscriptions(raw) {
  const text = String(raw || '').trim();
  if (!text) return [];
  const data = JSON.parse(text);
  const list = Array.isArray(data) ? data : (Array.isArray(data?.subscriptions) ? data.subscriptions : [data]);
  return list.map((item, index) => {
    if (!item || typeof item !== 'object' || !item.endpoint || !item.keys?.p256dh || !item.keys?.auth) {
      throw new Error('PUSH_SUBSCRIPTIONS entry ' + index + ' is missing endpoint or keys.');
    }
    return {
      endpoint: String(item.endpoint),
      keys: { p256dh: String(item.keys.p256dh), auth: String(item.keys.auth) }
    };
  });
}

export function ntfyHeaders(payload, token = '') {
  const headers = {
    Title: payload.title,
    Click: payload.url,
    Tags: 'books',
    Priority: payload.priority || '3'
  };
  if (token) headers.Authorization = 'Bearer ' + token;
  return headers;
}

export function redactTopic(topic) {
  const value = String(topic || '');
  if (value.length < 8) return '(set)';
  return value.slice(0, 4) + '…' + value.slice(-2);
}
