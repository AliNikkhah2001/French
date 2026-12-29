/** Unit tests for streak, freeze, timezone midnight, goals, levels and quests. */
import assert from 'node:assert/strict';
import { dayKey, hourInZone } from '../assets/engage/clock.js';
import {
  earnFreeze, migrateActivity, reconcileFreezes, recordDay, streakAtRisk, streakCount
} from '../assets/engage/streak.js';
import { countsForStreak, goalProgress, normalizeGoal, xpForKind } from '../assets/engage/goals.js';
import { levelFromXp, levelProgress, soloLeague, xpForLevel } from '../assets/engage/levels.js';
import { applyQuestEvent, pickDailyQuests } from '../assets/engage/quests.js';
import {
  bootEngage, completeActivity, currentStreak, loadActivity, recordReelQuiz,
  resetEngageMemory, snapshot
} from '../assets/engage/index.js';

let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log('✓ ' + name); };

test('old numeric and {count} activity days stay valid after migrate', () => {
  const migrated = migrateActivity({ '2026-12-12': 2, '2026-12-11': { count: 3 }, junk: 1 });
  assert.equal(migrated['2026-12-12'].count, 2);
  assert.equal(migrated['2026-12-11'].count, 3);
  assert.equal(migrated.junk, undefined);
});

test('streak counts consecutive days ending today or yesterday', () => {
  assert.equal(streakCount({ '2026-12-13': 2, '2026-12-12': 1, '2026-12-10': 1 }, '2026-12-13'), 2);
  assert.equal(streakCount({ '2026-12-12': 1, '2026-12-11': { count: 3 } }, '2026-12-13'), 2);
  assert.equal(streakCount({}, '2026-12-13'), 0);
  assert.equal(currentStreak({ '2026-12-13': 2, '2026-12-12': 1, '2026-12-10': 1 }, new Date(2026, 11, 13)), 2);
});

test('a missed day with no freeze breaks the streak', () => {
  const start = migrateActivity({ '2026-12-10': 1, '2026-12-11': 1 });
  const out = reconcileFreezes(start, 0, '2026-12-13');
  assert.equal(out.broken, true);
  assert.equal(out.used.length, 0);
  assert.equal(streakCount(out.activity, '2026-12-13'), 0);
});

test('one freeze covers one missed day and keeps the streak', () => {
  const start = migrateActivity({ '2026-12-10': 1, '2026-12-11': 1 });
  const out = reconcileFreezes(start, 1, '2026-12-13');
  assert.equal(out.broken, false);
  assert.deepEqual(out.used, ['2026-12-12']);
  assert.equal(out.freezes, 0);
  assert.equal(out.activity['2026-12-12'].freeze, true);
  assert.equal(streakCount(out.activity, '2026-12-13'), 3);
});

test('two freezes cover two missed days; a third missed day breaks', () => {
  const start = migrateActivity({ '2026-12-08': 1 });
  const two = reconcileFreezes(start, 2, '2026-12-11');
  assert.equal(two.broken, false);
  assert.deepEqual(two.used, ['2026-12-09', '2026-12-10']);
  assert.equal(two.freezes, 0);
  assert.equal(streakCount(two.activity, '2026-12-11'), 3);
  const three = reconcileFreezes(start, 2, '2026-12-12');
  assert.equal(three.broken, true);
  assert.equal(three.used.length, 2);
  assert.equal(streakCount(three.activity, '2026-12-12'), 0);
});

test('earn one freeze each 7-day streak, hold at most 2', () => {
  assert.deepEqual(earnFreeze(7, 0, 0), { freezes: 1, lastAwarded: 7, earned: true });
  assert.deepEqual(earnFreeze(14, 1, 7), { freezes: 2, lastAwarded: 14, earned: true });
  assert.deepEqual(earnFreeze(21, 2, 14), { freezes: 2, lastAwarded: 21, earned: false });
  assert.equal(earnFreeze(8, 1, 7).earned, false);
});

test('timezone midnight: Tehran date differs from UTC around 20:30–21:00 UTC', () => {
  const before = new Date('2026-12-29T20:20:00Z'); // 23:50 in Tehran (UTC+3:30)
  const after = new Date('2026-12-29T20:40:00Z'); // 00:10 on 30 Dec in Tehran
  assert.equal(dayKey(before, 'Asia/Tehran'), '2026-12-29');
  assert.equal(dayKey(after, 'Asia/Tehran'), '2026-12-30');
  assert.equal(dayKey(before, 'UTC'), '2026-12-29');
  assert.equal(dayKey(after, 'UTC'), '2026-12-29');
  assert.equal(hourInZone(new Date('2026-12-29T16:40:00Z'), 'Asia/Tehran'), 20);
});

test('activity just before and after Tehran midnight lands on different days', () => {
  resetEngageMemory();
  const late = new Date('2026-12-29T20:20:00Z');
  const early = new Date('2026-12-29T20:40:00Z');
  completeActivity({ kind: 'listen', detail: { setId: 'tat-a1-1' } }, late, 'Asia/Tehran');
  assert.equal(streakCount(loadActivity(), '2026-12-29'), 1);
  completeActivity({ kind: 'read', detail: { textId: 'cigale' } }, early, 'Asia/Tehran');
  const days = loadActivity();
  assert.ok(days['2026-12-29']);
  assert.ok(days['2026-12-30']);
  assert.equal(streakCount(days, '2026-12-30'), 2);
});

test('daily goal is separate from the streak and clamps to 10/20/30/50', () => {
  assert.equal(normalizeGoal(20), 20);
  assert.equal(normalizeGoal(7), 20);
  const g = goalProgress(12, 20);
  assert.equal(g.met, false);
  assert.equal(g.remaining, 8);
  assert.equal(goalProgress(20, 20).met, true);
});

test('10 flashcards are required before cards extend the streak', () => {
  assert.equal(countsForStreak('cards', { cards: 4 }, 0), false);
  assert.equal(countsForStreak('cards', { cards: 4 }, 6), true);
  assert.equal(countsForStreak('listen', {}, 0), true);
});

test('levels: level n needs 50·n XP', () => {
  assert.equal(xpForLevel(1), 50);
  assert.equal(xpForLevel(2), 100);
  assert.equal(levelFromXp(0), 1);
  assert.equal(levelFromXp(50), 1);
  assert.equal(levelFromXp(100), 2);
  assert.equal(levelFromXp(150), 3);
  assert.equal(levelProgress(100).level, 2);
});

test('daily quests pick 3 stable items and advance on events', () => {
  const a = pickDailyQuests('2026-12-29');
  const b = pickDailyQuests('2026-12-29');
  assert.equal(a.length, 3);
  assert.deepEqual(a.map(q => q.id), b.map(q => q.id));
  const quests = { date: '2026-12-29', items: [{ id: 'listen1', target: 1, progress: 0, done: false, gems: 1, xp: 5 }] };
  const next = applyQuestEvent(quests, { kind: 'listen' });
  assert.equal(next.items[0].done, true);
});

test('recordReelQuiz is the Step 7 hook and extends the streak', () => {
  resetEngageMemory();
  const now = new Date('2026-12-29T10:00:00Z');
  const result = recordReelQuiz({ reelId: 'cafe-1', correct: 3, total: 3, savedWords: ['café'] }, now, 'UTC');
  assert.equal(result.kind, 'reel');
  assert.ok(result.xp >= 12);
  assert.equal(result.streak, 1);
  assert.equal(snapshot(now, 'UTC').practicedToday, true);
});

test('streak-at-risk after 20:00 when today is empty', () => {
  assert.equal(streakAtRisk({ activity: { '2026-12-28': 1 }, today: '2026-12-29', hour: 20, streak: 1 }), true);
  assert.equal(streakAtRisk({ activity: { '2026-12-29': 1 }, today: '2026-12-29', hour: 21, streak: 1 }), false);
  assert.equal(streakAtRisk({ activity: { '2026-12-28': 1 }, today: '2026-12-29', hour: 19, streak: 1 }), false);
});

test('solo league ranks this week against the last four', () => {
  const days = {
    '2026-12-01': { count: 1, xp: 10 },
    '2026-12-08': { count: 1, xp: 40 },
    '2026-12-15': { count: 1, xp: 20 },
    '2026-12-22': { count: 1, xp: 5 },
    '2026-12-29': { count: 1, xp: 30 }
  };
  const league = soloLeague(days, '2026-12-29');
  assert.equal(league.table.length, 5);
  assert.equal(league.currentXp, 30);
  assert.ok(league.rank >= 1 && league.rank <= 5);
});

test('boot migrates legacy activity without wiping days', () => {
  resetEngageMemory();
  completeActivity({ kind: 'lesson', detail: { accuracy: 90 } }, new Date('2026-12-20T12:00:00Z'), 'UTC');
  const before = loadActivity();
  bootEngage(new Date('2026-12-20T18:00:00Z'), 'UTC');
  assert.equal(loadActivity()['2026-12-20'].count, before['2026-12-20'].count);
});

test('xpForKind awards listen and reel amounts', () => {
  assert.equal(xpForKind('listen'), 10);
  assert.equal(xpForKind('reel'), 12);
});

test('recordDay keeps a running count', () => {
  const next = recordDay({ '2026-12-13': 1 }, '2026-12-13', { kind: 'listen', xp: 10 });
  assert.equal(next['2026-12-13'].count, 2);
  assert.equal(next['2026-12-13'].xp, 10);
});

console.log(passed + ' engage checks passed');
