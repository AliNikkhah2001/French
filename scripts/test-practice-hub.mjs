import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSE } from '../assets/course/content.js';
import { buildIndex, buildLesson } from '../assets/course/generator.js';
import { composeLesson, mixOf } from '../assets/course/composer.js';
import { poolReport, buildAt, checkHubQuestion, questionSignature, radixRoundtrip, buildHubQueue, hubPlan, HUB_CATEGORIES, AGGREGATE_SECONDS, PER_QUESTION_SECONDS } from '../assets/course/practice-hub.js';
import { EXAM_LEVELS, examProfile } from '../assets/course/difficulty.js';
import { PACE, highScoreStreak, applyAdaptivePace, paceSummary } from '../assets/course/pacing.js';
import { STAGES } from '../assets/course/composer.js';
import { wrongAnswerParts } from '../assets/course/feedback.js';

test('practice hub pool is larger than 20,000, and numbers 1–20 alone are larger than 1,000', () => {
  const report = poolReport();
  assert.ok(report.total > 20000, 'total ' + report.total);
  assert.ok(report.numbers1to20 > 1000, 'n20 ' + report.numbers1to20);
  const ids = new Set(report.families.map(f => f.id));
  assert.equal(ids.size, report.families.length);
  assert.equal(report.families.reduce((n, f) => n + f.count, 0), report.total);
});

test('every number from 1 to 20 is a distinct valid question, and radix families are injective', () => {
  const report = poolReport();
  const sigs = new Set();
  let n20 = 0;
  for (const fam of report.families) {
    if (fam.dims) {
      assert.equal(fam.dims.reduce((a, b) => a * b, 1), fam.count, fam.id);
      for (const i of [0, 1, Math.floor(fam.count / 2), fam.count - 1]) {
        assert.equal(radixRoundtrip(fam.id, i), true, fam.id + ' ' + i);
      }
      const base = questionSignature(buildAt(fam.id, 0));
      let step = 1;
      for (let d = 0; d < fam.dims.length; d += 1) {
        if (fam.dims[d] < 2) continue;
        assert.notEqual(questionSignature(buildAt(fam.id, step)), base, fam.id + ' silent dim ' + d);
        step *= fam.dims[d];
      }
    }
    if (fam.band !== 'n20') continue;
    for (let i = 0; i < fam.count; i += 1) {
      const q = buildAt(fam.id, i);
      const errs = checkHubQuestion(q);
      assert.deepEqual(errs, [], fam.id + '#' + i + ' ' + errs.join(','));
      const sig = questionSignature(q);
      assert.equal(sigs.has(sig), false, 'duplicate ' + fam.id + '#' + i);
      sigs.add(sig);
      n20 += 1;
    }
  }
  assert.equal(n20, report.numbers1to20);
  assert.ok(n20 > 1000);
});

test('sampled hub questions stay tap-only, with one right answer, an English gloss and a why', () => {
  const report = poolReport();
  const formats = new Set();
  for (const fam of report.families) {
    const steps = fam.band === 'n20' ? 0 : Math.min(fam.count, 8);
    for (let k = 0; k < steps; k += 1) {
      const i = Math.round(k * (fam.count - 1) / Math.max(1, steps - 1));
      const q = buildAt(fam.id, i);
      formats.add(q.format || q.type);
      assert.deepEqual(checkHubQuestion(q), [], fam.id + '#' + i + ' ' + JSON.stringify(q.prompt).slice(0, 120));
    }
  }
  for (const kind of ['choice', 'intrus', 'emoji', 'match', 'clock', 'clock-read', 'calendar', 'shop']) {
    assert.ok(formats.has(kind), 'missing format ' + kind);
  }
  for (const cat of HUB_CATEGORIES) {
    const queue = buildHubQueue(cat.id, 7, 4);
    assert.ok(queue.length >= 4, cat.id);
    queue.forEach(q => assert.deepEqual(checkHubQuestion(q), [], cat.id + ' ' + q.poolKey));
    const keys = new Set(queue.map(q => q.poolKey));
    assert.equal(keys.size, queue.length, cat.id);
  }
});

test('hub timers: 60 s blitz by default, and 5 / 10 / 15 seconds per question', () => {
  assert.deepEqual(AGGREGATE_SECONDS, [30, 60, 90, 120]);
  assert.deepEqual(PER_QUESTION_SECONDS, [5, 10, 15]);
  const blitz = hubPlan({ timer: 'aggregate', seed: 1, count: 6 });
  assert.equal(blitz.seconds, 60);
  assert.equal(blitz.perItem, null);
  assert.equal(blitz.exercises.length, 6);
  const long = hubPlan({ timer: 'aggregate', seconds: 90, seed: 2, count: 3 });
  assert.equal(long.seconds, 90);
  const odd = hubPlan({ timer: 'aggregate', seconds: 45, seed: 2, count: 2 });
  assert.equal(odd.seconds, 60);
  for (const sec of PER_QUESTION_SECONDS) {
    const plan = hubPlan({ timer: 'per', seconds: sec, seed: 4, count: 3 });
    assert.equal(plan.perItem, sec);
    assert.equal(plan.seconds, null);
    plan.exercises.forEach(q => assert.deepEqual(checkHubQuestion(q), []));
  }
});

test('exam difficulty raises the pass mark and tightens hearts and the timer', () => {
  assert.equal(examProfile('nope').id, 'standard');
  assert.equal(EXAM_LEVELS.standard.pass, 80);
  assert.equal(EXAM_LEVELS.standard.hearts, 3);
  assert.equal(EXAM_LEVELS.standard.perItem, 0);
  assert.ok(EXAM_LEVELS.challenging.pass > EXAM_LEVELS.standard.pass);
  assert.ok(EXAM_LEVELS.challenging.hearts < EXAM_LEVELS.standard.hearts);
  assert.ok(EXAM_LEVELS.intensive.pass > EXAM_LEVELS.challenging.pass);
  assert.equal(EXAM_LEVELS.intensive.hearts, 1);
  assert.equal(EXAM_LEVELS.intensive.perItem, 15);
  assert.ok(EXAM_LEVELS.challenging.perItem > EXAM_LEVELS.intensive.perItem);
});

test('adaptive pace moves review into new material and stops at the cap and the floor', () => {
  assert.equal(highScoreStreak([]), 0);
  assert.equal(highScoreStreak([{ mode: 'drill', acc: 100 }, { mode: 'lesson', acc: 95 }, { mode: 'hub', acc: 10 }, { mode: 'lesson', acc: 91 }]), 2);
  assert.equal(highScoreStreak([{ mode: 'lesson', acc: 95 }, { mode: 'lesson', acc: 89 }, { mode: 'lesson', acc: 99 }]), 1);
  const base = { ...STAGES[1].mix };
  assert.deepEqual(applyAdaptivePace(base, 0), base);
  const two = applyAdaptivePace(base, 2);
  assert.ok(Math.abs(two.new - (base.new + 0.08)) < 1e-9);
  assert.ok(Math.abs(two.review - (base.review - 0.08)) < 1e-9);
  assert.equal(two.mistakes, base.mistakes);
  const capped = applyAdaptivePace({ new: 0.7, mistakes: 0.15, review: 0.15 }, 5);
  assert.ok(capped.new <= PACE.newCap + 1e-9);
  assert.ok(capped.review >= PACE.reviewFloor - 1e-9);
  const floor = applyAdaptivePace({ new: 0.5, mistakes: 0.2, review: 0.3 }, 9);
  assert.ok(floor.review >= PACE.reviewFloor - 1e-9);
  assert.ok(floor.new <= PACE.newCap + 1e-9);
  assert.equal(floor.mistakes, 0.2);
  assert.match(paceSummary(0).label, /départ/);
  assert.match(paceSummary(4).label, /90 %/);
  const index = buildIndex(COURSE);
  const calm = mixOf(composeLesson(index, 'u5.l4', 4, { store: null, paceStreak: 0 }));
  const fast = mixOf(composeLesson(index, 'u5.l4', 4, { store: null, paceStreak: 5 }));
  assert.ok(fast.new >= calm.new, JSON.stringify({ calm, fast }));
  assert.ok(fast.review <= calm.review, JSON.stringify({ calm, fast }));
});

test('a wrong answer always has English, a concept, the right answer and a why', () => {
  const index = buildIndex(COURSE);
  for (const id of ['u1.l1', 'u3.l3', 'u6.l2', 'u8.l4', 'u9.l2', 'u12.l1', 'u16.l4', 'u17.l2']) {
    for (const ex of buildLesson(index, id, 2)) {
      if (['speak', 'story-read', 'teach'].includes(ex.type)) continue;
      const parts = wrongAnswerParts(ex, itemId => index.items.get(itemId));
      assert.ok(parts.en && /[A-Za-z]/.test(parts.en), id + ' ' + ex.type + ' en');
      assert.ok(parts.conceptTitle && parts.conceptRule, id + ' ' + ex.type + ' concept');
      assert.ok(parts.answer, id + ' ' + ex.type + ' answer');
      assert.ok(parts.why && parts.why.length > 8, id + ' ' + ex.type + ' why');
    }
  }
  const hub = buildAt('shop', 0);
  const parts = wrongAnswerParts(hub);
  assert.match(parts.en, /size|dress|customer/i);
  assert.ok(parts.conceptTitle && parts.conceptRule && parts.answer && parts.why);
});
