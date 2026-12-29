/** Engagement system v2: streak, daily goal, quests, levels, freeze, celebration hooks.
 * Step 7 calls recordReelQuiz() after a Reel and its quiz. */
import { dayKey, hourInZone, startOfWeek } from './clock.js';
import {
  ACTIVITY_KEY, FREEZE_MAX, dayHasActivity, earnFreeze, migrateActivity,
  reachedMilestone, reconcileFreezes, recordDay, streakAtRisk, streakCount
} from './streak.js';
import { countsForStreak, DEFAULT_GOAL, goalProgress, normalizeGoal, xpForKind } from './goals.js';
import { applyQuestEvent, ensureQuests, newlyCompleted } from './quests.js';
import { levelFromXp, levelProgress, soloLeague, weeklyTotals } from './levels.js';

export const ENGAGE_KEY = 'lpf-engage-v2';
export { ACTIVITY_KEY };

const memory = {
  activity: null,
  engage: null
};

function canStore() {
  try { return typeof localStorage !== 'undefined'; } catch { return false; }
}

function readJson(key, fallback) {
  if (!canStore()) {
    if (key === ACTIVITY_KEY) return memory.activity ?? fallback;
    if (key === ENGAGE_KEY) return memory.engage ?? fallback;
    return fallback;
  }
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (!canStore()) {
    if (key === ACTIVITY_KEY) memory.activity = value;
    if (key === ENGAGE_KEY) memory.engage = value;
    return;
  }
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
}

export function defaultEngage() {
  return {
    version: 2,
    goal: DEFAULT_GOAL,
    gems: 0,
    totalXp: 0,
    freezes: 0,
    lastFreezeAward: 0,
    milestones: [],
    cardsToday: { date: '', n: 0 },
    quests: null,
    lastReconcile: '',
    freezeNotices: []
  };
}

export function loadActivity() {
  return migrateActivity(readJson(ACTIVITY_KEY, {}));
}

export function saveActivity(activity) {
  writeJson(ACTIVITY_KEY, migrateActivity(activity));
}

export function loadEngage() {
  const raw = readJson(ENGAGE_KEY, null);
  const base = defaultEngage();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    goal: normalizeGoal(raw.goal),
    gems: Math.max(0, Number(raw.gems) || 0),
    totalXp: Math.max(0, Number(raw.totalXp) || 0),
    freezes: Math.max(0, Math.min(FREEZE_MAX, Number(raw.freezes) || 0)),
    lastFreezeAward: Number(raw.lastFreezeAward) || 0,
    milestones: Array.isArray(raw.milestones) ? raw.milestones.slice() : [],
    cardsToday: raw.cardsToday && typeof raw.cardsToday === 'object' ? raw.cardsToday : { date: '', n: 0 },
    freezeNotices: Array.isArray(raw.freezeNotices) ? raw.freezeNotices.slice() : []
  };
}

export function saveEngage(state) {
  writeJson(ENGAGE_KEY, state);
}

export function setGoal(goal) {
  const state = loadEngage();
  state.goal = normalizeGoal(goal);
  saveEngage(state);
  return state.goal;
}

function cardsOn(state, today) {
  return state.cardsToday?.date === today ? Number(state.cardsToday.n) || 0 : 0;
}

export function bootEngage(now = new Date(), timeZone) {
  const today = dayKey(now, timeZone);
  let activity = loadActivity();
  const state = loadEngage();
  const reconciled = reconcileFreezes(activity, state.freezes, today);
  activity = reconciled.activity;
  state.freezes = reconciled.freezes;
  if (reconciled.used.length) {
    state.freezeNotices = [...new Set([...(state.freezeNotices || []), ...reconciled.used])];
  }
  if (reconciled.broken) state.lastFreezeAward = 0;
  state.quests = ensureQuests(state, today);
  state.lastReconcile = today;
  saveActivity(activity);
  saveEngage(state);
  return snapshot(now, timeZone);
}

export function snapshot(now = new Date(), timeZone) {
  const today = dayKey(now, timeZone);
  const activity = loadActivity();
  const state = loadEngage();
  const todayRec = activity[today] && typeof activity[today] === 'object' ? activity[today] : { count: 0, xp: 0 };
  const xpToday = Number(todayRec.xp) || 0;
  const streak = streakCount(activity, today);
  const hour = hourInZone(now, timeZone);
  const weekStart = startOfWeek(today);
  return {
    today,
    activity,
    state,
    streak,
    xpToday,
    totalXp: state.totalXp,
    gems: state.gems,
    freezes: state.freezes,
    goal: goalProgress(xpToday, state.goal),
    level: levelProgress(state.totalXp),
    quests: ensureQuests(state, today),
    week: weeklyTotals(activity, weekStart),
    league: soloLeague(activity, weekStart),
    atRisk: streakAtRisk({ activity, today, hour, streak }),
    practicedToday: dayHasActivity(activity, today),
    freezeNotices: state.freezeNotices || [],
    cardsToday: cardsOn(state, today)
  };
}

function kindFromDetail(kind, detail) {
  if (kind && kind !== 'course') return kind;
  const mode = detail.mode;
  if (mode === 'lesson' || mode === 'checkpoint') return 'lesson';
  if (mode === 'deck') return 'cards';
  if (mode === 'classe') return 'classe';
  if (mode) return 'challenge';
  return kind || 'course';
}

/**
 * Record a completed activity. Writes atelier-activity-v1 (migrated, never reset)
 * and lpf-engage-v2. Returns the celebration payload.
 */
export function completeActivity(input = {}, now = new Date(), timeZone) {
  bootEngage(now, timeZone);
  const today = dayKey(now, timeZone);
  const detail = input.detail && typeof input.detail === 'object' ? input.detail : input;
  const kind = kindFromDetail(input.kind || detail.kind || 'course', detail);
  const state = loadEngage();
  let cardsToday = cardsOn(state, today);
  if (kind === 'cards') {
    cardsToday += Number(detail.cards || detail.graded) || 0;
    state.cardsToday = { date: today, n: cardsToday };
  }
  const sessionCards = kind === 'cards' ? (Number(detail.cards || detail.graded) || 0) : 0;
  const xp = xpForKind(kind, { ...detail, cards: sessionCards || detail.cards });
  const streakOk = countsForStreak(kind, { ...detail, cards: sessionCards }, cardsToday - sessionCards);
  let activity = loadActivity();
  if (streakOk) {
    activity = recordDay(activity, today, { kind, xp });
  } else {
    const cur = activity[today] && typeof activity[today] === 'object' ? activity[today] : { count: 0, xp: 0, kinds: [] };
    activity[today] = { ...cur, count: cur.count || 0, xp: (cur.xp || 0) + xp, kinds: [...new Set([...(cur.kinds || []), kind])] };
  }
  state.totalXp += xp;
  const beforeQuests = ensureQuests(state, today);
  const event = {
    kind,
    accuracy: detail.accuracy,
    newWords: Number(detail.newWords) || 0,
    reviews: kind === 'cards' ? (Number(detail.cards || detail.graded) || 0) : (Number(detail.reviews) || 0)
  };
  const afterQuests = applyQuestEvent(beforeQuests, event);
  const finished = newlyCompleted(beforeQuests, afterQuests);
  let questXp = 0;
  let questGems = 0;
  finished.forEach(q => { questXp += q.xp; questGems += q.gems; });
  state.quests = afterQuests;
  state.totalXp += questXp;
  state.gems += questGems;
  if (questXp) {
    const cur = activity[today];
    if (cur && typeof cur === 'object') cur.xp = (cur.xp || 0) + questXp;
  }
  const streak = streakCount(activity, today);
  const earned = earnFreeze(streak, state.freezes, state.lastFreezeAward);
  state.freezes = earned.freezes;
  state.lastFreezeAward = earned.lastAwarded;
  const milestone = reachedMilestone(streak, state.milestones);
  if (milestone) state.milestones = [...state.milestones, milestone];
  saveActivity(activity);
  saveEngage(state);
  const snap = snapshot(now, timeZone);
  return {
    kind,
    xp: xp + questXp,
    sessionXp: xp,
    questXp,
    questGems,
    questsDone: finished,
    streak: snap.streak,
    freezeEarned: earned.earned,
    milestone,
    goal: snap.goal,
    level: snap.level,
    gems: snap.gems,
    practicedToday: snap.practicedToday
  };
}

/** Public hook for Step 7: a Reel counts once its quiz is done. */
export function recordReelQuiz(payload = {}, now = new Date(), timeZone) {
  return completeActivity({
    kind: 'reel',
    detail: {
      kind: 'reel',
      reelId: payload.reelId || payload.id,
      accuracy: payload.total ? Math.round(100 * (payload.correct || 0) / payload.total) : payload.accuracy,
      newWords: Array.isArray(payload.savedWords) ? payload.savedWords.length : Number(payload.newWords) || 0,
      xp: payload.xp
    }
  }, now, timeZone);
}

export function noteNewWords(n, now = new Date(), timeZone) {
  if (!n) return snapshot(now, timeZone);
  bootEngage(now, timeZone);
  const today = dayKey(now, timeZone);
  const state = loadEngage();
  const before = ensureQuests(state, today);
  const after = applyQuestEvent(before, { newWords: n });
  const finished = newlyCompleted(before, after);
  finished.forEach(q => { state.totalXp += q.xp; state.gems += q.gems; });
  state.quests = after;
  saveEngage(state);
  return snapshot(now, timeZone);
}

export function currentStreak(activity, today = new Date()) {
  return streakCount(activity || loadActivity(), today);
}

export function masteryCounts(srs = {}, deck = {}, now = Date.now()) {
  const learned = new Set(Object.keys(deck || {}));
  Object.keys(srs || {}).forEach(k => {
    if (k.startsWith('item:') || k.startsWith('word:')) learned.add(k);
  });
  const dueSrs = Object.keys(srs || {}).filter(k => srs[k] && srs[k].due <= now).length;
  const dueDeck = Object.keys(deck || {}).filter(w => {
    const r = srs['word:' + w];
    return !r || r.due <= now;
  }).length;
  const due = Math.max(dueSrs, dueDeck);
  return { learned: learned.size, due, dueDeck, dueSrs };
}

export function resetEngageMemory() {
  memory.activity = null;
  memory.engage = null;
  try {
    localStorage?.removeItem(ACTIVITY_KEY);
    localStorage?.removeItem(ENGAGE_KEY);
  } catch { /* node tests without storage */ }
}

if (typeof window !== 'undefined') {
  window.__lpfEngage = {
    completeActivity, recordReelQuiz, snapshot, bootEngage, currentStreak, setGoal, noteNewWords
  };
}
