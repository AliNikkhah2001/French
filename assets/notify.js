/**
 * Study and class reminders.
 * In-app checks still run while the app is open. Closed-app delivery uses ntfy (primary)
 * and optional Web Push, both sent by the GitHub Actions workflow.
 * Permission is requested only from a user tap.
 */
import { t } from './i18n.js';

export const NOTIFY_KEY = 'lpf-notify-v1';
export const CLASS_DAYS = [3, 6]; // Wednesday, Saturday
export const CLASS_HOUR = 17;
export const CLASS_MINUTE = 0;
export const NTFY_SERVER = 'https://ntfy.sh';
export const APP_OPEN_URL = './#parcours';
export const APP_PUBLIC_URL = 'https://alinikkhah2001.github.io/French/#parcours';

export function defaultNotify() {
  return {
    enabled: false,
    daily: true,
    dailyTime: '19:00',
    classDays: true,
    lastDaily: '',
    lastClass: '',
    ntfyTopic: '',
    vapidPublic: ''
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

export function isAppleMobile(nav = globalThis.navigator) {
  const ua = String(nav?.userAgent || '');
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  return nav?.platform === 'MacIntel' && Number(nav?.maxTouchPoints || 0) > 1;
}

export function isMacDesktop(nav = globalThis.navigator) {
  const ua = String(nav?.userAgent || '');
  if (isAppleMobile(nav)) return false;
  return /Macintosh|Mac OS X/i.test(ua) || nav?.platform === 'MacIntel';
}

export function pushSupported(nav = globalThis.navigator, win = globalThis) {
  return Boolean(nav?.serviceWorker && win?.PushManager);
}

export function platformNotifyReport(opts = {}) {
  const nav = opts.navigator || globalThis.navigator;
  const win = opts.window || globalThis;
  const permission = opts.permission ?? permissionState(opts.Notification ?? win.Notification);
  const standalone = opts.standalone ?? isStandalone();
  const appleMobile = opts.appleMobile ?? isAppleMobile(nav);
  const mac = opts.mac ?? isMacDesktop(nav);
  const push = opts.push ?? pushSupported(nav, win);
  const lines = [];

  if (appleMobile && !standalone) {
    lines.push(t('notify.iphoneTab'));
  } else if (permission === 'unsupported') {
    lines.push(t('notify.unsupported'));
  } else if (permission === 'denied') {
    lines.push(t('notify.denied'));
  } else if (permission === 'granted') {
    lines.push(t('notify.granted'));
  } else {
    lines.push(t('notify.ask'));
  }

  if (appleMobile && standalone) {
    lines.push(t('notify.iphoneStandalone'));
  } else if (mac) {
    lines.push(t('notify.mac'));
  } else if (push) {
    lines.push(t('notify.pushBrowser'));
  }

  lines.push(t('notify.testNotProof'));
  return lines.join(' ');
}

export function supportHint(state = permissionState()) {
  return platformNotifyReport({ permission: state });
}

export function testNotificationCopy(result) {
  if (result?.ok) {
    return t('notify.testOk');
  }
  if (result?.state === 'unsupported') {
    return t('notify.testUnsupported');
  }
  if (result?.state === 'denied') {
    return t('notify.testDenied');
  }
  return t('notify.testNeed');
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
      due.push({ id: 'daily', title: t('notify.dailyTitle'), body: t('notify.dailyBody') });
    }
  }
  if (cfg.classDays && CLASS_DAYS.includes(now.getDay())) {
    if ((now.getHours() > CLASS_HOUR || (now.getHours() === CLASS_HOUR && now.getMinutes() >= CLASS_MINUTE)) && cfg.lastClass !== key) {
      due.push({ id: 'class', title: t('notify.classTitle'), body: t('notify.classBody') });
    }
  }
  return due;
}

export async function showAppNotification(payload) {
  const title = payload.title || t('notify.dailyTitle');
  const options = {
    body: payload.body || '',
    icon: 'assets/icons/icon-192.png',
    badge: 'assets/icons/icon-192.png',
    tag: payload.tag || payload.id || 'lpf-reminder',
    data: { url: payload.url || APP_OPEN_URL }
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
  if (state !== 'granted') return { ok: false, state, note: testNotificationCopy({ ok: false, state }) };
  const ok = await showAppNotification({
    id: 'test',
    tag: 'lpf-test',
    title: t('notify.testTitle'),
    body: t('notify.testBody')
  });
  return { ok, state, note: testNotificationCopy({ ok, state }) };
}

export function generateNtfyTopic(getRandomValues = (bytes) => crypto.getRandomValues(bytes)) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(24);
  getRandomValues(bytes);
  let suffix = '';
  for (const b of bytes) suffix += alphabet[b % alphabet.length];
  return 'lpf-' + suffix;
}

export function normalizeNtfyTopic(value) {
  return String(value || '').trim();
}

export function isValidNtfyTopic(value) {
  return /^[-_A-Za-z0-9]{16,64}$/.test(normalizeNtfyTopic(value));
}

export function ntfyTopicUrl(topic, server = NTFY_SERVER) {
  return String(server).replace(/\/$/, '') + '/' + encodeURIComponent(normalizeNtfyTopic(topic));
}

export function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) output[i] = raw.charCodeAt(i);
  return output;
}

export function isValidVapidPublicKey(value) {
  const key = String(value || '').trim();
  if (!/^[A-Za-z0-9_-]{80,120}$/.test(key)) return false;
  try {
    return urlBase64ToUint8Array(key).length === 65;
  } catch {
    return false;
  }
}

export async function copyText(text) {
  const value = String(text || '');
  if (!value) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch { /* fall through */ }
  try {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export async function currentPushSubscription() {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.ready.catch(() => null);
  if (!reg?.pushManager) return null;
  return reg.pushManager.getSubscription();
}

export async function subscribePush(vapidPublic) {
  const key = String(vapidPublic || '').trim();
  if (!isValidVapidPublicKey(key)) {
    return { ok: false, reason: 'invalid-vapid', subscription: null };
  }
  if (isAppleMobile() && !isStandalone()) {
    return { ok: false, reason: 'ios-home-screen', subscription: null };
  }
  if (!pushSupported()) {
    return { ok: false, reason: 'unsupported', subscription: null };
  }
  const perm = await requestNotifyPermission();
  if (perm !== 'granted') return { ok: false, reason: perm, subscription: null };
  const reg = await navigator.serviceWorker.ready.catch(() => null);
  if (!reg?.pushManager) return { ok: false, reason: 'unsupported', subscription: null };
  try {
    const existing = await reg.pushManager.getSubscription();
    if (existing) return { ok: true, reason: 'existing', subscription: existing };
    const subscription = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(key)
    });
    return { ok: true, reason: 'created', subscription };
  } catch (error) {
    return { ok: false, reason: error?.name || 'subscribe-failed', subscription: null };
  }
}

export function subscriptionJson(subscription) {
  if (!subscription) return '';
  const json = typeof subscription.toJSON === 'function' ? subscription.toJSON() : subscription;
  return JSON.stringify(json, null, 2);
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
