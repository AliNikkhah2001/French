/** Pure rules for sequential unlock, mistake mastery, and streaks. */

export function lessonCompleted(progress, examCount) {
  if (!progress?.quizAttempted) return false;
  const total = Number(examCount || 0);
  if (!total) return true;
  return (Number(progress.quizScore) || 0) / total >= 0.5;
}

export function lessonUnlocked({ pathOrder = 0, archived = false, previousCompleted = true, hasPath = true } = {}) {
  if (!hasPath || archived) return true;
  if (pathOrder <= 0) return true;
  return Boolean(previousCompleted);
}

export function recordMistake(store, entry) {
  const key = `${entry.slug || 'practice'}:${entry.prompt}`;
  const next = { ...store };
  const current = next[key] || { ...entry, wrong: 0, correctStreak: 0, mastered: false };
  current.wrong += 1;
  current.correctStreak = 0;
  current.mastered = false;
  current.lastAt = entry.at || Date.now();
  current.answer = entry.answer;
  next[key] = current;
  return next;
}

export function recordMistakeSuccess(store, key) {
  const current = store[key];
  if (!current) return store;
  const next = { ...store, [key]: { ...current } };
  next[key].correctStreak = (current.correctStreak || 0) + 1;
  next[key].mastered = next[key].correctStreak >= 2;
  return next;
}

export function dueMistakes(store) {
  return Object.values(store || {}).filter(item => !item.mastered);
}

export function streakAfterPractice(previous, todayKey, { freeze = 0 } = {}) {
  if (previous.lastDay === todayKey) return { ...previous, today: (previous.today || 0) + 1 };
  const yesterday = shiftKey(todayKey, -1);
  let streak = previous.streak || 0;
  let freezes = freeze;
  if (previous.lastDay === yesterday) streak += 1;
  else if (previous.lastDay && shiftKey(previous.lastDay, 1) !== todayKey && freezes > 0) {
    freezes -= 1;
    streak += 1;
  } else streak = 1;
  return { streak, lastDay: todayKey, today: 1, freezes, longest: Math.max(previous.longest || 0, streak) };
}

function shiftKey(key, days) {
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}
