/**
 * Study and class reminders. Permission is requested only from a user tap.
 * Scheduling: check on app open, visibility, and Periodic Background Sync when the browser supports it.
 */
export const NOTIFY_KEY = 'lpf-notify-v1';
export const CLASS_DAYS = [3, 6]; // Wednesday, Saturday
export const CLASS_HOUR = 17;
export const CLASS_MINUTE = 0;

export function defaultNotify() {
  return {
    enabled: false,
    daily: true,
    dailyTime: '19:00',
    classDays: true,
    lastDaily: '',
    lastClass: ''
  };
}

export function readNotify(storage = globalThis.localStorage) {
  try {
    const raw = JSON.parse(storage.getItem(NOTIFY_KEY) || 'null');
    return { ...defaultNotify(), ...(raw || {}) };
  } catch {
    return defaultNotify();
  }
}

export function writeNotify(next, storage = globalThis.localStorage) {
  storage.setItem(NOTIFY_KEY, JSON.stringify({ ...defaultNotify(), ...next }));
}

export function permissionState(note = globalThis.Notification) {
  if (!note) return 'unsupported';
  return note.permission || 'default';
}

export function isStandalone() {
  try {
    return Boolean(globalThis.matchMedia?.('(display-mode: standalone)').matches || globalThis.navigator?.standalone);
  } catch {
    return false;
  }
}

export function supportHint(state = permissionState()) {
  if (state === 'unsupported') {
    return 'This browser cannot show notifications. On iPhone, add the app to the Home Screen first, then open it from that icon.';
  }
  if (state === 'denied') {
    return 'Notifications are blocked. Allow them in the browser or system settings, then come back here.';
  }
  if (state === 'granted') return 'Notifications are allowed on this device.';
  return 'Tap Enable to ask the browser for permission.';
}

export async function requestNotifyPermission() {
  if (!globalThis.Notification) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  try {
    return await Notification.requestPermission();
  } catch {
    return permissionState();
  }
}

function todayKey(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function parseHm(value) {
  const m = String(value || '19:00').match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return { h: 19, min: 0 };
  return { h: Math.min(23, Number(m[1])), min: Math.min(59, Number(m[2])) };
}

export function dueReminders(cfg, now = new Date()) {
  const due = [];
  if (!cfg?.enabled) return due;
  const key = todayKey(now);
  if (cfg.daily) {
    const { h, min } = parseHm(cfg.dailyTime);
    if ((now.getHours() > h || (now.getHours() === h && now.getMinutes() >= min)) && cfg.lastDaily !== key) {
      due.push({ id: 'daily', title: 'Le Petit Français', body: 'Time for a short French session. Tap to open the path.' });
    }
  }
  if (cfg.classDays && CLASS_DAYS.includes(now.getDay())) {
    if ((now.getHours() > CLASS_HOUR || (now.getHours() === CLASS_HOUR && now.getMinutes() >= CLASS_MINUTE)) && cfg.lastClass !== key) {
      due.push({ id: 'class', title: 'Cours de français', body: 'Class is today at 17:00. Review this week’s homework in Classe.' });
    }
  }
  return due;
}

export async function showAppNotification(payload) {
  const title = payload.title || 'Le Petit Français';
  const options = {
    body: payload.body || '',
    icon: 'assets/icons/icon-192.png',
    badge: 'assets/icons/icon-192.png',
    tag: payload.tag || payload.id || 'lpf-reminder',
    data: { url: payload.url || './#parcours' }
  };
  try {
    const reg = await navigator.serviceWorker?.getRegistration?.();
    if (reg?.showNotification) {
      await reg.showNotification(title, options);
      return true;
    }
  } catch { /* fall through */ }
  if (globalThis.Notification && Notification.permission === 'granted') {
    new Notification(title, options);
    return true;
  }
  return false;
}

export async function flushDueReminders(now = new Date()) {
  const cfg = readNotify();
  if (!cfg.enabled || permissionState() !== 'granted') return [];
  const due = dueReminders(cfg, now);
  const key = todayKey(now);
  for (const item of due) {
    await showAppNotification(item);
    if (item.id === 'daily') cfg.lastDaily = key;
    if (item.id === 'class') cfg.lastClass = key;
  }
  if (due.length) writeNotify(cfg);
  return due;
}

export async function sendTestNotification() {
  const state = permissionState();
  if (state !== 'granted') return { ok: false, state };
  const ok = await showAppNotification({
    id: 'test',
    tag: 'lpf-test',
    title: 'Le Petit Français',
    body: 'Test notification: reminders can reach this device.'
  });
  return { ok, state };
}

export async function registerNotifyWorker() {
  if (!('serviceWorker' in navigator)) return null;
  const reg = await navigator.serviceWorker.ready.catch(() => null);
  if (!reg) return null;
  try {
    if (reg.periodicSync && (await navigator.permissions?.query?.({ name: 'periodic-background-sync' }))?.state !== 'denied') {
      await reg.periodicSync.register('lpf-reminders', { minInterval: 60 * 60 * 1000 });
    }
  } catch { /* Periodic Sync is optional */ }
  return reg;
}

export function startNotifyWatch() {
  const tick = () => { flushDueReminders().catch(() => {}); };
  tick();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  window.addEventListener('focus', tick);
  registerNotifyWorker().catch(() => {});
}
