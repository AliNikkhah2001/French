import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASS_WEEKS } from '../assets/course/class-weeks.js';
import { SHEETS, PDF_SHEET_COUNTS, pdfHomeworkItems, allHomeworkItems } from '../assets/course/class-homework.js';
import { toEngineExercise } from '../assets/course/class-homework-util.js';
import { applyFastForward, nodesUnlockedByFastForward } from '../assets/course/fastforward.js';
import { applyLessonPace, lessonPaceOf, trimChoices, PACE_PRESETS } from '../assets/course/lesson-pace.js';
import { defaultNotify, dueReminders, CLASS_DAYS } from '../assets/notify.js';
import { COURSE } from '../assets/course/content.js';
import { buildIndex } from '../assets/course/generator.js';
import { composeLesson, mixOf } from '../assets/course/composer.js';

test('class weeks: 20 chronological weeks, latest body/health highlighted', () => {
  assert.equal(CLASS_WEEKS.length, 20);
  CLASS_WEEKS.forEach((w, i) => assert.equal(w.n, i + 1));
  assert.equal(CLASS_WEEKS[18].latest, true);
  assert.equal(CLASS_WEEKS[19].latest, true);
  assert.match(CLASS_WEEKS[18].title, /corps|santé|émotions/i);
  CLASS_WEEKS.forEach(w => {
    (w.vocab || []).forEach(v => {
      assert.ok(v.fr && v.en, w.id + ' vocab gloss');
      assert.notEqual(v.en.toLowerCase(), v.fr.toLowerCase());
    });
  });
});

test('teacher PDF homework: 537 tap-only items, one correct option, English feedback', () => {
  const official = pdfHomeworkItems();
  assert.equal(official.length, 537);
  Object.entries(PDF_SHEET_COUNTS).forEach(([id, n]) => {
    const sheet = SHEETS.find(s => s.id === id);
    assert.equal(sheet.items.filter(i => !i.extra).length, n, id);
  });
  assert.equal(SHEETS.find(s => s.id === 'c9').items.length, 35);
  assert.ok(SHEETS.find(s => s.id === 'slides-dec20').items.length >= 14);
  official.forEach(item => {
    assert.ok(['choose', 'gap'].includes(item.type), item.id);
    assert.equal(item.options.filter(o => o.correct).length, 1, item.id);
    assert.equal(new Set(item.options.map(o => o.text)).size, item.options.length, item.id + ' unique');
    assert.ok(item.en && /[A-Za-z]/.test(item.en), item.id + ' English gloss');
    assert.ok(item.why, item.id + ' why');
    if (item.type === 'gap') assert.ok(item.prompt.includes('___'), item.id);
    const ex = toEngineExercise(item);
    assert.ok(ex.options.some(o => o.correct));
  });
  const ids = allHomeworkItems().map(i => i.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('fast-forward unlocks up to the exam and a unit Boss does not skip a band exam', () => {
  const index = buildIndex(COURSE);
  const u17 = index.byId.get('u17.cp');
  const examA1 = index.byId.get('u17.exam');
  const unlockedBoss = nodesUnlockedByFastForward(index, u17).map(n => n.id);
  assert.ok(unlockedBoss.includes('u1.l1') && unlockedBoss.includes('u17.cp'));
  assert.ok(!unlockedBoss.includes('u17.exam'));
  const unlockedExam = nodesUnlockedByFastForward(index, examA1).map(n => n.id);
  assert.ok(unlockedExam.includes('u17.exam') && unlockedExam.includes('u17.cp'));
  const before = { done: { 'u1.l1': { at: 1 } }, drills: {}, xp: 40, lessonsFinished: 3 };
  const applied = applyFastForward(before, index, u17, 99);
  assert.equal(applied.progress.xp, 40);
  assert.equal(applied.progress.lessonsFinished, 3);
  assert.ok(applied.progress.done['u1.l1']);
  assert.ok(applied.progress.done['u17.cp']);
  assert.equal(applied.progress.done['u17.exam'], undefined);
  assert.equal(applied.progress.done['u17.l1'].viaFastForward, true);
});

test('lesson pace defaults stay compatible; custom share changes the mix', () => {
  assert.equal(lessonPaceOf({}).preset, 'balanced');
  assert.equal(lessonPaceOf({}).newShare, null);
  const gentle = applyLessonPace({ new: 0.5, mistakes: 0.2, review: 0.3 }, lessonPaceOf({ lessonPreset: 'gentle' }));
  assert.ok(gentle.new < 0.5);
  const custom = applyLessonPace({ new: 0.5, mistakes: 0.2, review: 0.3 }, lessonPaceOf({ lessonPreset: 'custom', newShare: 0.8 }));
  assert.ok(Math.abs(custom.new - 0.75) < 0.06);
  const index = buildIndex(COURSE);
  const base = composeLesson(index, 'u3.l2', 4, { store: null });
  const hard = composeLesson(index, 'u3.l2', 4, { store: null, lessonPace: lessonPaceOf({ lessonPreset: 'harder' }) });
  assert.ok(mixOf(hard).new >= mixOf(base).new - 1);
  const trimmed = trimChoices([{ options: [{ text: 'a', correct: true }, { text: 'b', correct: false }, { text: 'c', correct: false }, { text: 'd', correct: false }] }], 3);
  assert.equal(trimmed[0].options.length, 3);
  assert.equal(PACE_PRESETS.balanced.choices, 4);
});

test('reminders: daily time and Wednesday/Saturday class days', () => {
  const cfg = { ...defaultNotify(), enabled: true, daily: true, dailyTime: '19:00', classDays: true };
  const wed = new Date(2026, 11, 23, 17, 5); // Wednesday
  assert.equal(wed.getDay(), 3);
  assert.ok(CLASS_DAYS.includes(3) && CLASS_DAYS.includes(6));
  const classDue = dueReminders(cfg, wed);
  assert.ok(classDue.some(x => x.id === 'class'));
  const evening = new Date(2026, 11, 23, 19, 1);
  const both = dueReminders(cfg, evening);
  assert.ok(both.some(x => x.id === 'daily'));
  const early = dueReminders(cfg, new Date(2026, 11, 23, 10, 0));
  assert.equal(early.length, 0);
});
