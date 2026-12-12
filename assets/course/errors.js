/**
 * Error log and mistake-pattern detection per concept tag. Pure functions over plain objects + a storage adapter.
 * States: ok → watch → remediate (a Mini-leçon is offered) → fixed, or persistent if it keeps failing.
 */
import { dayOf } from './srs.js';

export const LOG_KEY = 'lpf-errors-v1';
export const PATTERN_KEY = 'lpf-patterns-v1';
export const SESSION_KEY = 'lpf-sessions-v1';

/** Thresholds (Phase 2 plan, section 11). */
export const RULES = { window: 10, remediateRate: 0.4, remediateErrors: 4, remediateSessions: 2, fixedWindow: 8, fixedRate: 0.85, fixedDays: 2, persistentAfter: 15, persistentRate: 0.3, confusion: 3 };

export function evaluate(p) {
  const att = p.att || [];
  const last = att.slice(-RULES.window);
  const errs = last.filter(a => !a.ok);
  const rate = last.length ? errs.length / last.length : 0;
  const errSessions = new Set(errs.map(a => a.sid)).size;
  const recent = att.slice(-RULES.fixedWindow);
  const okRate = recent.length ? recent.filter(a => a.ok).length / recent.length : 0;
  const days = new Set(recent.map(a => a.d)).size;
  const prev = p.state || 'ok';
  if (['remediate', 'persistent', 'watch'].includes(prev) && recent.length >= RULES.fixedWindow && okRate >= RULES.fixedRate && days >= RULES.fixedDays) return 'fixed';
  if (prev === 'remediate' || prev === 'persistent') {
    const since = att.slice(p.remAt ?? 0);
    if (since.length >= RULES.persistentAfter && since.filter(a => !a.ok).length / since.length >= RULES.persistentRate) return 'persistent';
    return prev;
  }
  if (errs.length >= RULES.remediateErrors && rate >= RULES.remediateRate && errSessions >= RULES.remediateSessions) return 'remediate';
  if (errs.length >= 2 && rate >= 0.25) return 'watch';
  return prev === 'fixed' ? 'fixed' : 'ok';
}

/** Records one graded answer for each of its tags. Mutates and returns 'patterns'. */
export function recordAttempt(patterns, { tags = [], ok, sid = '', now = Date.now(), code = '' }) {
  tags.forEach(tag => {
    const p = patterns[tag] || { att: [], state: 'ok', codes: {}, n: 0 };
    p.att = [...(p.att || []), { ok: Boolean(ok), sid, d: dayOf(now) }].slice(-30);
    p.n = (p.n || 0) + 1;
    if (!ok && code) p.codes = { ...(p.codes || {}), [code]: ((p.codes || {})[code] || 0) + 1 };
    const next = evaluate(p);
    if (next === 'remediate' && p.state !== 'remediate') p.remAt = p.att.length;
    p.state = next;
    patterns[tag] = p;
  });
  return patterns;
}

export function errorRate(p, window = RULES.window) {
  const last = (p?.att || []).slice(-window);
  return last.length ? last.filter(a => !a.ok).length / last.length : 0;
}

/** Tags whose pattern trigger fired, worst first. */
export function remediationTags(patterns) {
  return Object.entries(patterns || {}).filter(([, p]) => p.state === 'remediate' || p.state === 'persistent')
    .sort((a, b) => errorRate(b[1]) - errorRate(a[1])).map(([tag]) => tag);
}

/** 'Mes points faibles': watch, remediate and persistent tags, with confusion pairs seen 3+ times. */
export function weakPoints(patterns) {
  return Object.entries(patterns || {}).filter(([, p]) => ['watch', 'remediate', 'persistent'].includes(p.state))
    .map(([tag, p]) => ({ tag, state: p.state, rate: errorRate(p), confusions: Object.entries(p.codes || {}).filter(([, n]) => n >= RULES.confusion).map(([code, n]) => ({ code, n })) }))
    .sort((a, b) => b.rate - a.rate);
}

/** Adaptive nudge from the last two lesson sessions. */
export function recentAccuracy(sessions, mode = 'lesson', count = 2) {
  return (sessions || []).filter(s => s.mode === mode).slice(-count).map(s => s.acc);
}

export function store(key) {
  const ls = typeof localStorage !== 'undefined' ? localStorage : null;
  const fallback = key === PATTERN_KEY ? {} : [];
  return {
    load() { try { return JSON.parse(ls?.getItem(key) || 'null') ?? fallback; } catch { return fallback; } },
    save(value) { try { ls?.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } }
  };
}

export function appendCapped(key, entry, cap) {
  const s = store(key);
  const list = s.load();
  list.push(entry);
  s.save(list.slice(-cap));
}
