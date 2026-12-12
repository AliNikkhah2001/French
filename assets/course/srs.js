/** Item memory: Leitner-style boxes 0..6 with intervals of 0, 1, 3, 7, 14, 30 and 60 days. Pure functions + a tiny storage adapter. */

export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30, 60];
const DAY = 86400000;

export function emptyRecord(now = Date.now()) {
  return { box: 0, due: now, seen: 0, correct: 0, rts: [], days: [], fmts: [] };
}

export function review(record, { correct, rtMs = 0, fmt = '', now = Date.now() } = {}) {
  const r = { ...emptyRecord(now), ...record };
  r.seen += 1;
  const day = new Date(now).toISOString().slice(0, 10);
  r.days = Array.from(new Set([...(r.days || []), day])).slice(-10);
  if (fmt) r.fmts = Array.from(new Set([...(r.fmts || []), fmt])).slice(-8);
  if (rtMs) r.rts = [...(r.rts || []), Math.round(rtMs)].slice(-6);
  if (correct) {
    r.correct += 1;
    r.box = Math.min(r.box + 1, INTERVAL_DAYS.length - 1);
  } else {
    r.box = 1;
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

/** Proposed mastery: box ≥ 4, median answer under the limit, seen on 3 different days. */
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

export function storage(key = 'lpf-srs-v1') {
  const ls = typeof localStorage !== 'undefined' ? localStorage : null;
  return {
    load() { try { return JSON.parse(ls?.getItem(key) || '{}') || {}; } catch { return {}; } },
    save(store) { try { ls?.setItem(key, JSON.stringify(store)); } catch { /* storage full or private mode */ } }
  };
}
