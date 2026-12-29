/** Streak = any one completed activity per calendar day, separate from the daily XP goal.
 * Freezes: earn 1 per 7-day streak, hold at most 2, applied automatically on a missed day. */
import { addDays, dayKey, daysBetween } from './clock.js';

export const ACTIVITY_KEY = 'atelier-activity-v1';
export const FREEZE_MAX = 2;
export const MILESTONES = [7, 14, 30, 50, 100];

export function dayCount(value) {
  if (typeof value === 'number') return value;
  if (value && typeof value === 'object') return Number(value.count) || 0;
  return 0;
}

export function isFreezeDay(value) {
  return Boolean(value && typeof value === 'object' && value.freeze);
}

export function dayHasActivity(activity, key) {
  return dayCount(activity?.[key]) > 0;
}

export function dayCountsForStreak(activity, key) {
  return dayHasActivity(activity, key) || isFreezeDay(activity?.[key]);
}

/** Old days stored as a number or { count } stay valid. */
export function migrateActivity(raw) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const out = {};
  for (const [key, value] of Object.entries(src)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) continue;
    if (typeof value === 'number') {
      if (value > 0) out[key] = { count: value };
      continue;
    }
    if (value && typeof value === 'object') {
      const count = dayCount(value);
      const freeze = Boolean(value.freeze);
      const xp = Number(value.xp) || 0;
      if (count > 0 || freeze || xp > 0) {
        out[key] = {
          count,
          freeze: freeze || undefined,
          xp,
          kinds: Array.isArray(value.kinds) ? value.kinds.slice() : undefined
        };
        if (!out[key].freeze) delete out[key].freeze;
        if (!out[key].kinds) delete out[key].kinds;
        if (!out[key].xp) delete out[key].xp;
      }
    }
  }
  return out;
}

export function recordDay(activity, key, extra = {}) {
  const next = migrateActivity(activity);
  const cur = next[key] && typeof next[key] === 'object' ? next[key] : { count: dayCount(next[key]) };
  const kinds = new Set([...(cur.kinds || []), ...(extra.kind ? [extra.kind] : [])]);
  next[key] = {
    count: (cur.count || 0) + 1,
    xp: (cur.xp || 0) + (Number(extra.xp) || 0),
    kinds: [...kinds]
  };
  return next;
}

function latestCountedOnOrBefore(activity, key) {
  const keys = Object.keys(activity).filter(k => k <= key && dayCountsForStreak(activity, k)).sort();
  return keys.length ? keys[keys.length - 1] : null;
}

/**
 * Fill missed days between the last counted day and yesterday with freezes when available.
 * A freeze day keeps the streak alive and is marked freeze: true for the calendar card.
 */
export function reconcileFreezes(activity, freezes, today, opts = {}) {
  const days = migrateActivity(activity);
  let held = Math.max(0, Math.min(FREEZE_MAX, Number(freezes) || 0));
  const used = [];
  const last = latestCountedOnOrBefore(days, addDays(today, -1));
  if (!last) return { activity: days, freezes: held, used, broken: false };
  let cursor = addDays(last, 1);
  let broken = false;
  while (cursor < today) {
    if (dayCountsForStreak(days, cursor)) {
      cursor = addDays(cursor, 1);
      continue;
    }
    if (held > 0) {
      held -= 1;
      days[cursor] = { count: 0, freeze: true };
      used.push(cursor);
      cursor = addDays(cursor, 1);
    } else {
      broken = true;
      break;
    }
  }
  if (opts.keepGoing) { /* reserved for tests */ }
  return { activity: days, freezes: held, used, broken };
}

export function streakCount(activity, today = new Date(), timeZone) {
  const days = migrateActivity(activity);
  const todayK = typeof today === 'string' ? today : dayKey(today, timeZone);
  let cursor = todayK;
  if (!dayCountsForStreak(days, cursor)) cursor = addDays(cursor, -1);
  let n = 0;
  while (dayCountsForStreak(days, cursor) && n < 3650) {
    n += 1;
    cursor = addDays(cursor, -1);
  }
  return n;
}

export function earnFreeze(streak, freezes, lastAwarded) {
  const held = Math.max(0, Math.min(FREEZE_MAX, Number(freezes) || 0));
  const awarded = Number(lastAwarded) || 0;
  if (streak >= 7 && streak % 7 === 0 && streak !== awarded && held < FREEZE_MAX) {
    return { freezes: held + 1, lastAwarded: streak, earned: true };
  }
  if (streak >= 7 && streak % 7 === 0 && streak !== awarded) {
    return { freezes: held, lastAwarded: streak, earned: false };
  }
  return { freezes: held, lastAwarded: awarded, earned: false };
}

export function reachedMilestone(streak, seen = []) {
  const have = new Set(seen);
  return MILESTONES.find(n => streak >= n && !have.has(n)) || null;
}

export function streakAtRisk({ activity, today, hour, streak }) {
  const key = typeof today === 'string' ? today : dayKey(today);
  return hour >= 20 && (streak || 0) > 0 && !dayHasActivity(migrateActivity(activity), key);
}

export function missedDayCount(activity, today) {
  const days = migrateActivity(activity);
  const last = latestCountedOnOrBefore(days, addDays(today, -1));
  if (!last) return 0;
  return Math.max(0, daysBetween(last, today) - 1);
}
