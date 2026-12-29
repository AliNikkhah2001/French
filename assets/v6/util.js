/** v6 shared helpers: DOM, safe inline markdown, speech, storage. */
import { speakFrench } from '../speech.js';
import { settings } from '../course/engine.js';
import { t } from '../i18n.js';

export function el(tag, attrs, ...kids) {
  const node = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'text') node.textContent = v;
    else if (k === 'class') node.className = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) node.setAttribute(k, '');
    else node.setAttribute(k, String(v));
  }
  const add = (c) => { if (c === null || c === undefined || c === false) return; if (Array.isArray(c)) c.forEach(add); else node.append(c instanceof Node ? c : document.createTextNode(String(c))); };
  kids.forEach(add);
  return node;
}

/** **bold**, *italic*, ___ blanks — built as nodes, never innerHTML. */
export function md(text) {
  const frag = document.createDocumentFragment();
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|_{3,}/g;
  const s = String(text || '');
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) frag.append(s.slice(last, m.index));
    if (m[1] !== undefined) frag.append(el('b', null, m[1]));
    else if (m[2] !== undefined) frag.append(el('i', null, m[2]));
    else frag.append(el('span', { class: 'v6-blank', 'aria-label': t('common.blank') }, '＿＿'));
    last = re.lastIndex;
  }
  if (last < s.length) frag.append(s.slice(last));
  return frag;
}
export const plain = (s) => String(s || '').replace(/\*\*|\*/g, '').replace(/_{3,}/g, '…').replace(/\s+/g, ' ').trim();

let toastTimer = null;
export function toast(msg) {
  let t = document.getElementById('v6-toast');
  if (!t) { t = el('div', { id: 'v6-toast', class: 'v6-toast', role: 'status', 'aria-live': 'polite' }); document.body.append(t); }
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3800);
}

export function say(text, slow) {
  const s = settings();
  const r = speakFrench(plain(text), { rate: (slow ?? s.slow) ? 0.62 : 0.9 });
  if (!r.ok && r.hint) toast(r.hint);
  return r;
}
export function speakBtn(text, opts = {}) {
  return el('button', { type: 'button', class: 'v6-say' + (opts.small ? ' small' : ''), 'aria-label': t(opts.slow ? 'common.listenSlowAria' : 'common.listenAria', { text: plain(text) }), onClick: (e) => { e.stopPropagation(); say(text, opts.slow); } }, opts.slow ? '🐢' : '🔊');
}

export const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ } }
};

const cache = new Map();
export function loadJson(url) {
  if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }).catch(e => { cache.delete(url); throw e; }));
  return cache.get(url);
}
export function shuffle(list, rnd = Math.random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'").trim();
export const hasLetters = (s) => /[a-zàâçéèêëîïôûùüÿœ]/i.test(String(s || ''));
