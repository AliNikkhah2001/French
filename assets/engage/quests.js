/** Three daily quests, picked from a fixed pool. Completing one awards gems and XP. */
import { dayKey } from './clock.js';

export const QUEST_POOL = [
  { id: 'words5', target: 5, gems: 1, xp: 5 },
  { id: 'listen1', target: 1, gems: 1, xp: 5 },
  { id: 'lesson90', target: 1, gems: 2, xp: 8 },
  { id: 'reel1', target: 1, gems: 1, xp: 6 },
  { id: 'reviews10', target: 10, gems: 1, xp: 5 }
];

function hashDay(key) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pickDailyQuests(today = dayKey()) {
  const pool = QUEST_POOL.slice();
  let seed = hashDay(String(today));
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3).map(q => ({ id: q.id, target: q.target, progress: 0, done: false, gems: q.gems, xp: q.xp }));
}

export function ensureQuests(state, today) {
  if (state.quests && state.quests.date === today && Array.isArray(state.quests.items) && state.quests.items.length === 3) {
    return state.quests;
  }
  return { date: today, items: pickDailyQuests(today) };
}

function bump(item, amount) {
  if (item.done) return item;
  const progress = Math.min(item.target, (item.progress || 0) + amount);
  return { ...item, progress, done: progress >= item.target };
}

export function applyQuestEvent(quests, event) {
  const items = (quests.items || []).map(item => {
    if (item.id === 'words5' && event.newWords) return bump(item, event.newWords);
    if (item.id === 'listen1' && event.kind === 'listen') return bump(item, 1);
    if (item.id === 'lesson90' && (event.kind === 'lesson' || event.kind === 'course') && Number(event.accuracy) >= 90) return bump(item, 1);
    if (item.id === 'reel1' && event.kind === 'reel') return bump(item, 1);
    if (item.id === 'reviews10' && event.reviews) return bump(item, event.reviews);
    return item;
  });
  return { ...quests, items };
}

export function newlyCompleted(before, after) {
  const prev = new Map((before.items || []).map(i => [i.id, i.done]));
  return (after.items || []).filter(i => i.done && !prev.get(i.id));
}

export function questById(id) {
  return QUEST_POOL.find(q => q.id === id) || null;
}
