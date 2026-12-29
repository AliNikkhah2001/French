/** Daily XP goal (10 / 20 / 30 / 50), separate from the streak. */

export const GOAL_CHOICES = [10, 20, 30, 50];
export const DEFAULT_GOAL = 20;

export function normalizeGoal(value) {
  const n = Number(value);
  return GOAL_CHOICES.includes(n) ? n : DEFAULT_GOAL;
}

export function goalProgress(xpToday, goal) {
  const target = normalizeGoal(goal);
  const xp = Math.max(0, Number(xpToday) || 0);
  const ratio = Math.min(1, xp / target);
  return {
    xp,
    goal: target,
    ratio,
    pct: Math.round(ratio * 100),
    met: xp >= target,
    remaining: Math.max(0, target - xp)
  };
}

export function xpForKind(kind, detail = {}) {
  if (Number(detail.xp) > 0) return Math.round(Number(detail.xp));
  if (kind === 'lesson' || kind === 'course') {
    const acc = Number(detail.accuracy);
    const base = 10;
    if (Number.isFinite(acc)) return base + Math.round(Math.max(0, Math.min(100, acc)) / 20);
    return 12;
  }
  if (kind === 'listen') return 10;
  if (kind === 'read') return 10;
  if (kind === 'cards') {
    const n = Number(detail.cards) || 0;
    return Math.max(4, Math.min(12, n || 8));
  }
  if (kind === 'reel') return 12;
  if (kind === 'classe') return 10;
  if (kind === 'learn') return 6;
  if (kind === 'challenge') return 8;
  return 8;
}

export function countsForStreak(kind, detail = {}, cardsToday = 0) {
  if (kind === 'cards') return (Number(detail.cards) || 0) + (Number(cardsToday) || 0) >= 10 || Boolean(detail.forceStreak);
  return ['lesson', 'course', 'listen', 'read', 'reel', 'classe', 'challenge', 'learn'].includes(kind);
}
