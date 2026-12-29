/** Levels: level n needs 50·n XP. Display starts at Level 1; Level 2 begins at 100 XP. */

export function xpForLevel(n) {
  const level = Math.max(1, Math.floor(Number(n) || 1));
  return 50 * level;
}

export function levelFromXp(totalXp) {
  const xp = Math.max(0, Number(totalXp) || 0);
  if (xp < 100) return 1;
  return Math.floor(xp / 50);
}

export function levelProgress(totalXp) {
  const xp = Math.max(0, Number(totalXp) || 0);
  const level = levelFromXp(xp);
  const currentFloor = level <= 1 ? 0 : 50 * level;
  const nextAt = level <= 1 ? 100 : 50 * (level + 1);
  const span = Math.max(1, nextAt - currentFloor);
  const into = Math.max(0, xp - currentFloor);
  return {
    level,
    xp,
    currentFloor,
    nextAt,
    into,
    span,
    pct: Math.min(100, Math.round(100 * into / span)),
    remaining: Math.max(0, nextAt - xp)
  };
}

function addDaysSafe(key, n) {
  const [y, m, d] = String(key).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  const pad = (v) => String(v).padStart(2, '0');
  return dt.getUTCFullYear() + '-' + pad(dt.getUTCMonth() + 1) + '-' + pad(dt.getUTCDate());
}

export function weeklyTotals(days, weekStart) {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const key = addDaysSafe(weekStart, i);
    const rec = days?.[key];
    const xp = rec && typeof rec === 'object' ? Number(rec.xp) || 0 : 0;
    out.push({ key, xp });
  }
  return out;
}

export function weekXp(days, weekStart) {
  return weeklyTotals(days, weekStart).reduce((a, d) => a + d.xp, 0);
}

/** Solo league: this week against the learner's own last 4 weeks. */
export function soloLeague(days, thisWeekStart) {
  const weeks = [];
  for (let i = 4; i >= 1; i--) {
    const start = addDaysSafe(thisWeekStart, -7 * i);
    weeks.push({ id: 'w-' + i, start, xp: weekXp(days, start), ghost: true });
  }
  const current = { id: 'you', start: thisWeekStart, xp: weekXp(days, thisWeekStart), ghost: false };
  const table = [...weeks, current].sort((a, b) => b.xp - a.xp || (a.ghost === b.ghost ? 0 : a.ghost ? 1 : -1));
  const rank = table.findIndex(r => r.id === 'you') + 1;
  return { table, rank, currentXp: current.xp, bestGhost: Math.max(0, ...weeks.map(w => w.xp)) };
}
