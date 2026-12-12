/**
 * Item memory v2: Leitner boxes 0..6 (0, 1, 3, 7, 14, 30, 60 days) plus a learning state machine:
 * new → learning → review → mastered, and relearning (the mistake queue) after any miss.
 * An item leaves the mistake queue after right answers on 2 different days, at least one in a production format.
 * Pure functions + a tiny storage adapter that migrates lpf-srs-v1 once (v1 is left untouched).
 */

export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30, 60];
export const PRODUCTION = new Set(['produce', 'use', 'conj', 'spell', 'fix']);
const DAY = 86400000;

export function dayOf(now) { return new Date(now).toISOString().slice(0, 10); }

export function emptyRecord(now = Date.now()) {
  return { box: 0, due: now, seen: 0, correct: 0, rts: [], days: [], fmts: [], state: 'new', lapses: 0, lapseDates: [], streak: 0, fmtStats: {}, lastErr: [], okDays: [], okProd: false, firstSeen: now };
}

export function review(record, { correct, rtMs = 0, fmt = '', now = Date.now(), code = '' } = {}) {
  const r = { ...emptyRecord(now), ...record };
  r.seen += 1;
  const day = dayOf(now);
  r.days = Array.from(new Set([...(r.days || []), day])).slice(-10);
  if (fmt) {
    r.fmts = Array.from(new Set([...(r.fmts || []), fmt])).slice(-8);
    const f = (r.fmtStats || {})[fmt] || { s: 0, c: 0 };
    r.fmtStats = { ...(r.fmtStats || {}), [fmt]: { s: f.s + 1, c: f.c + (correct ? 1 : 0) } };
  }
  if (rtMs) r.rts = [...(r.rts || []), Math.round(rtMs)].slice(-6);
  if (correct) {
    r.correct += 1;
    r.streak = (r.streak || 0) + 1;
    if (r.state === 'relearning') {
      r.okDays = Array.from(new Set([...(r.okDays || []), day]));
      if (PRODUCTION.has(fmt)) r.okProd = true;
      if (r.okDays.length >= 2 && r.okProd) { r.state = 'learning'; r.box = 2; r.okDays = []; r.okProd = false; }
      else r.box = 1;
    } else {
      r.box = Math.min(r.box + 1, INTERVAL_DAYS.length - 1);
      r.state = r.box >= 3 ? 'review' : 'learning';
      if (mastered(r)) r.state = 'mastered';
    }
  } else {
    r.lapses = (r.lapses || 0) + 1;
    r.lapseDates = [...(r.lapseDates || []), now].slice(-5);
    if (code) r.lastErr = [...(r.lastErr || []), code].slice(-5);
    r.streak = 0;
    r.box = 1;
    r.state = 'relearning';
    r.okDays = [];
    r.okProd = false;
  }
  r.due = now + INTERVAL_DAYS[r.box] * DAY;
  return r;
}

export function median(list) {
  if (!list?.length) return Infinity;
  const s = [...list].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Mastery: box ≥ 4, median answer under the limit, seen on 3 different days. */
export function mastered(record, limitMs = 2500) {
  if (!record) return false;
  return record.box >= 4 && median(record.rts) <= limitMs && (record.days || []).length >= 3;
}

export function dueKeys(store, keys, now = Date.now()) {
  return keys
    .map(key => ({ key, rec: store[key] }))
    .filter(entry => !entry.rec || entry.rec.due <= now)
    .sort((a, b) => (a.rec?.due ?? 0) - (b.rec?.due ?? 0))
    .map(entry => entry.key);
}

/** v1 → v2: keep box, due, seen, correct, rts, days, fmts; derive the state. */
export function migrateRecord(old, now = Date.now()) {
  const r = { ...emptyRecord(old.due || now), ...old };
  const misses = Math.max(0, (old.seen || 0) - (old.correct || 0));
  r.lapses = old.lapses ?? misses;
  if (!old.state) r.state = (old.box || 0) >= 3 ? 'review' : (misses > 0 && (old.box || 0) <= 1 ? 'relearning' : 'learning');
  if (r.state !== 'relearning' && mastered(r)) r.state = 'mastered';
  return r;
}

export function migrateStore(v1, now = Date.now()) {
  const out = {};
  Object.entries(v1 || {}).forEach(([key, rec]) => { if (rec && typeof rec === 'object') out[key] = migrateRecord(rec, now); });
  return out;
}

/** The mistake queue: records in relearning, most-lapsed and most recent first. */
export function mistakeQueue(store, filter = () => true) {
  return Object.entries(store || {})
    .filter(([key, rec]) => rec && rec.state === 'relearning' && filter(key, rec))
    .sort((a, b) => (b[1].lapses - a[1].lapses) || ((b[1].lapseDates?.slice(-1)[0] || 0) - (a[1].lapseDates?.slice(-1)[0] || 0)))
    .map(([key]) => key);
}

/** Earlier items answered right: due first, then the rest by due date. */
export function reviewQueue(store, filter = () => true, now = Date.now()) {
  return Object.entries(store || {})
    .filter(([key, rec]) => rec && rec.state !== 'relearning' && rec.correct > 0 && filter(key, rec))
    .sort((a, b) => ((a[1].due <= now ? 0 : 1) - (b[1].due <= now ? 0 : 1)) || (a[1].due - b[1].due))
    .map(([key]) => key);
}

/** The format with the lowest success rate for an item ('' when nothing is known). */
export function weakestFmt(record) {
  const stats = Object.entries(record?.fmtStats || {});
  if (!stats.length) return '';
  stats.sort((a, b) => (a[1].c / a[1].s) - (b[1].c / b[1].s));
  return stats[0][0];
}

export function storage(key = 'lpf-srs-v2') {
  const ls = typeof localStorage !== 'undefined' ? localStorage : null;
  return {
    load() {
      try {
        const raw = ls?.getItem(key);
        if (raw) return JSON.parse(raw) || {};
        if (key === 'lpf-srs-v2') {
          const v1 = ls?.getItem('lpf-srs-v1');
          if (v1) { const migrated = migrateStore(JSON.parse(v1)); ls?.setItem(key, JSON.stringify(migrated)); return migrated; }
        }
        return {};
      } catch { return {}; }
    },
    save(store) { try { ls?.setItem(key, JSON.stringify(store)); } catch { /* storage full or private mode */ } }
  };
}
