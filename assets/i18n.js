/**
 * Interface language for chrome only. Lesson French, exercise prompts and English glosses stay as they are.
 * Default is French. The choice is stored on lpf-course-settings.uiLang.
 */
const SETTINGS_KEY = 'lpf-course-settings';
const LANGS = new Set(['fr', 'en']);

const dicts = { fr: {}, en: {} };
let current = 'fr';
let loaded = false;
let loading = null;

function normalizeLang(value) {
  return value === 'en' ? 'en' : 'fr';
}

function readStoredLang() {
  try {
    const raw = JSON.parse(globalThis.localStorage?.getItem(SETTINGS_KEY) || '{}');
    return normalizeLang(raw && raw.uiLang);
  } catch {
    return 'fr';
  }
}

function persistLang(lang) {
  try {
    const raw = JSON.parse(globalThis.localStorage?.getItem(SETTINGS_KEY) || '{}') || {};
    raw.uiLang = lang;
    globalThis.localStorage?.setItem(SETTINGS_KEY, JSON.stringify(raw));
  } catch { /* storage unavailable */ }
}

async function readDict(lang) {
  const url = new URL('./i18n/' + lang + '.json', import.meta.url);
  if (url.protocol === 'file:') {
    const { readFile } = await import('node:fs/promises');
    const { fileURLToPath } = await import('node:url');
    return JSON.parse(await readFile(fileURLToPath(url), 'utf8'));
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error('i18n ' + lang + ' ' + res.status);
  return res.json();
}

export async function loadI18n() {
  if (loaded) return current;
  if (loading) return loading;
  loading = (async () => {
    const [fr, en] = await Promise.all([readDict('fr'), readDict('en')]);
    dicts.fr = fr;
    dicts.en = en;
    current = typeof localStorage === 'undefined' ? 'fr' : readStoredLang();
    loaded = true;
    return current;
  })();
  try {
    return await loading;
  } finally {
    loading = null;
  }
}

export function uiLang() {
  return current;
}

export function t(key, vars) {
  const table = dicts[current] || {};
  const fallback = dicts.fr || {};
  let text = table[key] ?? fallback[key] ?? key;
  if (vars && typeof vars === 'object') {
    text = String(text).replace(/\{(\w+)\}/g, (_, name) => (vars[name] == null ? '' : String(vars[name])));
  }
  return text;
}

export function applyDomI18n(root = globalThis.document) {
  if (!root?.querySelectorAll) return;
  root.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.getAttribute('data-i18n'));
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));
  });
  root.querySelectorAll('[data-i18n-title]').forEach((node) => {
    node.setAttribute('title', t(node.getAttribute('data-i18n-title')));
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    node.setAttribute('placeholder', t(node.getAttribute('data-i18n-placeholder')));
  });
  root.querySelectorAll('[data-i18n-content]').forEach((node) => {
    node.setAttribute('content', t(node.getAttribute('data-i18n-content')));
  });
}

export function applyChromeLang() {
  const doc = globalThis.document;
  if (!doc) return;
  const lang = current;
  doc.documentElement.lang = lang;
  doc.documentElement.dataset.uiLang = lang;
  ['.v6-top', '#tabbar', '#settings-sheet', '#voice-hint', '#install-button', '#v6-toast'].forEach((sel) => {
    doc.querySelector(sel)?.setAttribute('lang', lang);
  });
  applyDomI18n(doc);
}

export function setUiLang(lang, opts = {}) {
  current = normalizeLang(lang);
  if (opts.persist !== false) persistLang(current);
  applyChromeLang();
  if (opts.silent) return current;
  globalThis.window?.dispatchEvent(new CustomEvent('lpf-lang', { detail: { lang: current } }));
  return current;
}

export function isUiLang(value) {
  return LANGS.has(value);
}

await loadI18n();
if (typeof document !== 'undefined') applyChromeLang();
