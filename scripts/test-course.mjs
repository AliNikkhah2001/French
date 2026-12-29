import test from 'node:test';
import assert from 'node:assert/strict';
import { numberToFrench, phoneToFrench, formatPhone, formatPrice, priceToFrench, priceDigits } from '../assets/course/fr-numbers.js';
import { forms, conjugate, negative, subjectFor } from '../assets/course/conjugation.js';
import { review, mastered, dueKeys } from '../assets/course/srs.js';
import { tokensOf, sameTokens, speechAccepted, makeRng } from '../assets/course/text.js';
import { COURSE } from '../assets/course/content.js';
import { nodesClearedByCheckpoint } from '../assets/course/engine.js';
import { buildIndex, buildLesson, buildDrill, buildCheckpoint, variantOf } from '../assets/course/generator.js';

test('numbers 0–999999 in traditional French spelling', () => {
  const cases = { 0: 'zéro', 16: 'seize', 17: 'dix-sept', 21: 'vingt et un', 22: 'vingt-deux', 31: 'trente et un', 70: 'soixante-dix', 71: 'soixante et onze', 77: 'soixante-dix-sept', 80: 'quatre-vingts', 81: 'quatre-vingt-un', 90: 'quatre-vingt-dix', 91: 'quatre-vingt-onze', 99: 'quatre-vingt-dix-neuf', 100: 'cent', 101: 'cent un', 180: 'cent quatre-vingts', 200: 'deux cents', 201: 'deux cent un', 1000: 'mille', 1990: 'mille neuf cent quatre-vingt-dix', 2026: 'deux mille vingt-six', 80000: 'quatre-vingt mille', 200000: 'deux cent mille' };
  Object.entries(cases).forEach(([n, fr]) => assert.equal(numberToFrench(Number(n)), fr, 'n=' + n));
});

test('phone numbers and prices', () => {
  assert.equal(formatPhone('0612345678'), '06 12 34 56 78');
  assert.equal(phoneToFrench('0612345678'), 'zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit');
  assert.equal(formatPrice(350), '3,50 €');
  assert.equal(formatPrice(100), '1 €');
  assert.equal(priceToFrench(350), 'trois euros cinquante');
  assert.equal(priceToFrench(100), 'un euro');
  assert.equal(priceDigits(1205), '12,05');
});

test('conjugation', () => {
  assert.deepEqual(forms('être'), ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']);
  assert.deepEqual(forms('avoir'), ['ai', 'as', 'a', 'avons', 'avez', 'ont']);
  assert.deepEqual(forms('aller'), ['vais', 'vas', 'va', 'allons', 'allez', 'vont']);
  assert.equal(forms('manger')[3], 'mangeons');
  assert.equal(forms('commencer')[3], 'commençons');
  assert.equal(forms('appeler')[0], 'appelle');
  assert.equal(forms('acheter')[0], 'achète');
  assert.equal(forms('lever')[0], 'lève');
  assert.equal(forms('lever')[3], 'levons');
  assert.deepEqual(forms('se lever'), ['me lève', 'te lèves', 'se lève', 'nous levons', 'vous levez', 'se lèvent']);
  assert.equal(forms("s'habiller")[0], "m'habille");
  assert.equal(forms("s'habiller")[3], 'nous habillons');
  assert.equal(negative('je', forms('se lever')[0]), 'je ne me lève pas');
  assert.equal(forms('parler')[5], 'parlent');
  assert.equal(subjectFor('je', 'aime'), "j'");
  assert.equal(negative('je', 'aime').replace(/^je /, ''), "n'aime pas");
  assert.ok(conjugate('faire', 'nous').includes('faisons'));
  assert.equal(conjugate('parler', 'je', 'pc'), 'ai parlé');
  assert.equal(conjugate('aller', 'elle', 'pc'), 'est allée');
  assert.equal(conjugate('se lever', 'elle', 'pc'), "s'est levée");
  assert.equal(conjugate('prendre', 'je', 'pc'), 'ai pris');
  assert.equal(conjugate('être', 'nous', 'imparfait'), 'étions');
  assert.equal(conjugate('finir', 'je', 'imparfait'), 'finissais');
  assert.equal(conjugate('aller', 'je', 'futur'), 'irai');
  assert.equal(conjugate('être', 'je', 'futur'), 'serai');
  assert.equal(conjugate('avoir', 'tu', 'futur'), 'auras');
  assert.equal(conjugate('parler', 'je', 'cond'), 'parlerais');
  assert.equal(conjugate('parler', 'nous', 'cond'), 'parlerions');
  assert.equal(conjugate('parler', 'ils', 'cond'), 'parleraient');
  assert.equal(conjugate('vouloir', 'je', 'cond'), 'voudrais');
  assert.equal(conjugate('pouvoir', 'vous', 'cond'), 'pourriez');
  assert.equal(conjugate('être', 'je', 'cond'), 'serais');
  assert.equal(conjugate('aller', 'je', 'cond'), 'irais');
  assert.equal(conjugate('faire', 'il', 'cond'), 'ferait');
  assert.equal(conjugate('parler', 'je', 'pqp'), 'avais parlé');
  assert.equal(conjugate('parler', 'nous', 'pqp'), 'avions parlé');
  assert.equal(conjugate('aller', 'elle', 'pqp'), 'était allée');
  assert.equal(conjugate('aller', 'ils', 'pqp'), 'étaient allés');
  assert.equal(conjugate('se lever', 'elle', 'pqp'), "s'était levée");
  assert.equal(conjugate('avoir', 'je', 'pqp'), 'avais eu');
  assert.equal(conjugate('finir', 'tu', 'pqp'), 'avais fini');
  assert.deepEqual(forms('devoir'), ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent']);
});

test('SRS: Leitner boxes, misses reset, mastery needs speed and spread', () => {
  const now = Date.UTC(2026, 0, 1);
  let r = review(undefined, { correct: true, rtMs: 1200, fmt: 'see', now });
  assert.equal(r.box, 1);
  r = review(r, { correct: true, rtMs: 1100, now: now + 86400000 });
  r = review(r, { correct: true, rtMs: 900, now: now + 4 * 86400000 });
  r = review(r, { correct: true, rtMs: 1000, now: now + 11 * 86400000 });
  assert.equal(r.box, 4);
  assert.equal(mastered(r), true);
  const miss = review(r, { correct: false, now: now + 12 * 86400000 });
  assert.equal(miss.box, 1);
  assert.equal(mastered(miss), false);
  assert.deepEqual(dueKeys({ a: { due: now - 1 }, b: { due: now + 99999999 } }, ['a', 'b', 'c'], now), ['c', 'a']);
});

test('text helpers: tokens without punctuation, lenient speech', () => {
  assert.deepEqual(tokensOf("Bonjour, je m'appelle Ali !"), ['Bonjour', 'je', "m'appelle", 'Ali']);
  assert.ok(sameTokens(['Ça', 'va'], ['ça', 'va']));
  assert.ok(speechAccepted(["Je m'appelle Ali."], ['je mappelle ali']));
  assert.ok(speechAccepted(['Comment ça va ?'], ['comment sa va']));
  assert.ok(!speechAccepted(['Comment ça va ?'], ['bonne nuit']));
  const a = makeRng(5); const b = makeRng(5);
  assert.equal(a.next(), b.next());
});

test('generator: every lesson builds 12–20 exercises, deterministic per seed, with a re-queue variant in a new format', () => {
  const index = buildIndex(COURSE);
  index.nodes.filter(n => n.kind === 'lesson' || n.kind === 'story').forEach(node => {
    const one = buildLesson(index, node.id, 3);
    const two = buildLesson(index, node.id, 3);
    assert.deepEqual(one.map(e => e.type), two.map(e => e.type), node.id);
    assert.ok(one.length >= 12 && one.length <= 20, node.id + ' length ' + one.length);
    one.forEach((ex, i) => {
      if (ex.type === 'story-read' || ex.type === 'speak') return;
      const v = variantOf(ex, index, node.id, makeRng(i));
      assert.ok(v, node.id + ' has a variant for ' + ex.type);
      assert.ok(v.type !== ex.type || JSON.stringify(v.prompt) !== JSON.stringify(ex.prompt), node.id + ' variant differs');
    });
  });
});

test('drills and checkpoints', () => {
  const index = buildIndex(COURSE);
  index.nodes.filter(n => n.kind === 'drill').forEach(node => {
    const list = buildDrill(index, node.domain, node.id, 1, 60);
    assert.ok(list.length >= 20, node.id);
    assert.ok(list.every(e => e.drillKey), node.id + ' drill keys');
  });
  index.nodes.filter(n => n.kind === 'checkpoint').forEach(node => {
    const list = buildCheckpoint(index, node.id, 1);
    assert.ok(list.length >= 12 && list.length <= 20, node.id);
  });
});

// ---- Phase 2 ----
import { timeInformal, timeOfficial, dateToFrench, daysInMonth, weekdayIndex } from '../assets/course/fr-time.js';
import { migrateStore, mistakeQueue, emptyRecord, storage } from '../assets/course/srs.js';
import { evaluate, recordAttempt } from '../assets/course/errors.js';
import { composeLesson, mixOf, braid, mixFor, STAGES } from '../assets/course/composer.js';
import { tagsOf, FIXES, fixSentence, wrongSentence, SEED_21_2 } from '../assets/course/concepts.js';
import { exClock, exCalendar, exTimeKeypad, CAL_YEAR } from '../assets/course/generator.js';
import { buildBoss, fixSet, madnessPairs, MODES } from '../assets/course/challenges.js';

test('fr-time: informal and official clock French, dates', () => {
  assert.equal(timeInformal(7, 45), 'huit heures moins le quart');
  assert.equal(timeInformal(12, 30), 'midi et demi');
  assert.equal(timeInformal(0, 45), 'une heure moins le quart');
  assert.equal(timeInformal(23, 45), 'minuit moins le quart');
  assert.equal(timeInformal(9, 15), 'neuf heures et quart');
  assert.equal(timeInformal(1, 0), 'une heure');
  assert.equal(timeOfficial(21, 0), 'vingt et une heures');
  assert.equal(timeOfficial(20, 45), 'vingt heures quarante-cinq');
  assert.ok(dateToFrench(1, 4).includes('premier'));
  assert.equal(daysInMonth(2027, 1), 28);
  assert.equal(weekdayIndex(2027, 0, 4), 0, '4 January 2027 is a Monday');
});

test('SRS v2: migration from v1 keeps boxes and derives states', () => {
  const now = Date.UTC(2027, 0, 10);
  const v2 = migrateStore({ 'item:a': { box: 3, due: now, seen: 4, correct: 4, rts: [900], days: ['x'] }, 'item:b': { box: 1, due: now, seen: 3, correct: 1 }, 'item:c': { box: 2, due: now, seen: 2, correct: 2 } }, now);
  assert.equal(v2['item:a'].box, 3);
  assert.equal(v2['item:a'].state, 'review');
  assert.equal(v2['item:b'].state, 'relearning');
  assert.equal(v2['item:b'].lapses, 2);
  assert.equal(v2['item:c'].state, 'learning');
  assert.deepEqual(mistakeQueue(v2), ['item:b']);
  assert.equal(typeof storage('lpf-srs-v2').load, 'function');
});

test('SRS v2: leaving the mistake queue needs 2 different days and one production answer', () => {
  const d0 = Date.UTC(2027, 0, 4, 10);
  let r = review(emptyRecord(d0), { correct: true, fmt: 'see', now: d0 });
  r = review(r, { correct: false, fmt: 'listen', now: d0 + 1000, code: 'wrong-choice' });
  assert.equal(r.state, 'relearning');
  assert.deepEqual(r.lastErr, ['wrong-choice']);
  r = review(r, { correct: true, fmt: 'see', now: d0 + 2000 });
  r = review(r, { correct: true, fmt: 'see', now: d0 + 3000 });
  assert.equal(r.state, 'relearning', 'same day does not count twice');
  r = review(r, { correct: true, fmt: 'see', now: d0 + 86400000 });
  assert.equal(r.state, 'relearning', 'two days but no production yet');
  r = review(r, { correct: true, fmt: 'produce', now: d0 + 2 * 86400000 });
  assert.notEqual(r.state, 'relearning');
});

test('patterns: watch → remediate → fixed', () => {
  const day = k => Date.UTC(2027, 0, 4 + k, 12);
  const pats = {};
  [false, true, false].forEach(ok => recordAttempt(pats, { tags: ['etre-avoir'], ok, sid: 's1', now: day(0), code: 'wrong-choice' }));
  assert.equal(pats['etre-avoir'].state, 'watch');
  [false, true, false].forEach(ok => recordAttempt(pats, { tags: ['etre-avoir'], ok, sid: 's2', now: day(1) }));
  assert.equal(pats['etre-avoir'].state, 'remediate');
  for (let k = 0; k < 8; k += 1) recordAttempt(pats, { tags: ['etre-avoir'], ok: true, sid: 's' + (3 + k), now: day(2 + (k % 2)) });
  assert.equal(pats['etre-avoir'].state, 'fixed');
  assert.equal(evaluate({ att: [] }), 'ok');
});

test('composer: mix stages, adaptive nudge, caps and spacing', () => {
  assert.deepEqual(mixFor(STAGES[1], [60, 65]), { new: 0.4, mistakes: 0.2, review: 0.4 });
  const up = mixFor(STAGES[1], [95, 96]);
  assert.ok(Math.abs(up.new - 0.6) < 1e-9 && Math.abs(up.review - 0.2) < 1e-9);
  const index = buildIndex(COURSE);
  const node = 'u3.l2';
  const store = {};
  const t0 = Date.UTC(2027, 0, 4);
  [...index.introduced.get(node)].forEach((id, i) => {
    let r = review(emptyRecord(t0), { correct: true, fmt: 'see', now: t0 });
    if (i % 3 === 0) r = review(r, { correct: false, fmt: 'produce', now: t0 + 1000 });
    store['item:' + id] = r;
  });
  const list = composeLesson(index, node, 4, { store, now: t0 + 5 * 86400000 });
  const mix = mixOf(list);
  assert.ok(list.length >= 12 && list.length <= 20, 'length ' + list.length);
  assert.ok(mix.mistake >= 2, 'mistakes present: ' + JSON.stringify(mix));
  assert.ok(mix.mistake <= Math.round((mix.new + mix.mistake + mix.review) * 0.25) + 1, 'cap: ' + JSON.stringify(mix));
  assert.ok(mix.review >= 2, 'review present');
  assert.equal(list[0].pool, 'review', 'warm-up first');
  const fresh = composeLesson(index, 'u1.l1', 1, { store: null });
  assert.ok(fresh.length >= 12 && fresh.length <= 20);
  const b = braid({ n: [{ type: 'a', itemIds: ['x'] }, { type: 'a', itemIds: ['y'] }], w: [{ type: 'b', itemIds: ['z'] }], c: [{ type: 'c', itemIds: ['q'] }] }, makeRng(1));
  assert.equal(b.length, 4);
  for (let i = 1; i < b.length; i += 1) assert.notEqual(b[i].type, b[i - 1].type);
});

test('concept tags, Corrige l’erreur sentences and the §21.2 seeds', () => {
  const index = buildIndex(COURSE);
  const look = id => index.items.get(id);
  assert.ok(tagsOf({ type: 'keypad', itemIds: ['num:75'] }, look).includes('num-70-99'));
  assert.ok(FIXES.length >= 20);
  FIXES.forEach(f => assert.notEqual(fixSentence(f), wrongSentence(f), f.id));
  SEED_21_2.forEach(id => assert.ok(index.items.has(id), id));
  const fixes = fixSet(index, 'u4.l7', 2);
  assert.ok(fixes.length >= 4 && fixes.every(e => e.choices.includes(e.fix)));
});

test('clock, keypad time and calendar makers', () => {
  const c = exClock(19, 45, makeRng(1));
  assert.equal(c.answerH, 7); assert.equal(c.answerM, 45);
  assert.ok(c.prompt.audio.includes('huit heures moins le quart'));
  assert.equal(exTimeKeypad(20, 5).answerDigits, '2005');
  const cal = exCalendar(14, 6, makeRng(1));
  assert.equal(cal.year, CAL_YEAR); assert.equal(cal.month, 6); assert.equal(cal.answerDay, 14);
  assert.ok(/quatorze juillet/.test(cal.prompt.audio));
});

test('challenges: Boss length and hearts, Match Madness pairs', () => {
  const index = buildIndex(COURSE);
  index.nodes.filter(n => n.kind === 'checkpoint').forEach(node => {
    const list = buildBoss(index, node.id, 5, { store: null });
    assert.ok(list.length >= 18 && list.length <= MODES.boss.size, node.id + ' ' + list.length);
  });
  assert.equal(MODES.boss.hearts, 3); assert.equal(MODES.combo.hearts, 3);
  assert.ok(madnessPairs(index, 'u1.l3', 1).length >= 10);
  const clearedByBoss = nodesClearedByCheckpoint(COURSE.units.find(u => u.id === 'u17'), COURSE.units.find(u => u.id === 'u17').nodes.find(n => n.id === 'u17.cp')).map(n => n.id);
  assert.ok(clearedByBoss.includes('u17.l1') && clearedByBoss.includes('u17.cp'));
  assert.ok(!clearedByBoss.includes('u17.exam'));
  const clearedByExam = nodesClearedByCheckpoint(COURSE.units.find(u => u.id === 'u17'), COURSE.units.find(u => u.id === 'u17').nodes.find(n => n.id === 'u17.exam')).map(n => n.id);
  assert.ok(clearedByExam.includes('u17.exam') && clearedByExam.includes('u17.cp'));
  assert.equal(COURSE.units.length, 36);
  assert.ok(COURSE.units.some(u => u.id === 'u9'));
  assert.ok(COURSE.units.some(u => u.id === 'u17'));
  const u17 = COURSE.units.find(u => u.id === 'u17');
  const exam = u17.nodes.find(n => n.id === 'u17.exam');
  assert.equal(exam.bandExam, 'A1');
  assert.equal(exam.kind, 'checkpoint');
  const u30 = COURSE.units.find(u => u.id === 'u30');
  assert.equal(u30.title, 'Grande révision A2');
  assert.ok(!u30.nodes.some(n => n.bandExam), 'unit 30 is the mid-A2 review, not the band exam');
  const u36 = COURSE.units.find(u => u.id === 'u36');
  const examA2 = u36.nodes.find(n => n.id === 'u36.exam');
  assert.equal(examA2.bandExam, 'A2');
  assert.equal(examA2.kind, 'checkpoint');
  const clearedByBossA2 = nodesClearedByCheckpoint(u36, u36.nodes.find(n => n.id === 'u36.cp')).map(n => n.id);
  assert.ok(clearedByBossA2.includes('u36.l1') && clearedByBossA2.includes('u36.cp'));
  assert.ok(!clearedByBossA2.includes('u36.exam'));
  const clearedByExamA2 = nodesClearedByCheckpoint(u36, examA2).map(n => n.id);
  assert.ok(clearedByExamA2.includes('u36.exam') && clearedByExamA2.includes('u36.cp'));
});

import { speechAccepted as speechAcceptedV2, speechMatch, wordAccepted } from '../assets/course/speech-check.js';
import { startSpeechAttempt } from '../assets/course/speech-session.js';

test('speech matcher: numbers, elision, homophones and near misses', () => {
  assert.ok(speechAcceptedV2(['Il est dix-sept heures.'], ['il est 17 h']));
  assert.ok(speechAcceptedV2(["C'est l'heure."], ["c'est leur"]));
  assert.ok(speechAcceptedV2(["Qu'est-ce que c'est ?"], ["qu'est ce que c'est"]));
  assert.ok(speechAcceptedV2(["J'habite à Téhéran."], ["j' habite a teheran"]));
  assert.ok(speechAcceptedV2(["Je m'appelle Ali."], ['je mappelle ali']));
  assert.ok(speechAcceptedV2(['Comment ça va ?'], ['comment sa va']));
  assert.ok(speechAcceptedV2(["J'ai vingt-cinq ans."], ["j'ai 25 ans"]));
  assert.ok(!speechAcceptedV2(['Comment ça va ?'], ['bonne nuit']));
  assert.ok(!speechAcceptedV2(['Il est dix-sept heures.'], ['il est dix-huit heures']));
  assert.ok(!speechAcceptedV2(['Il est dix-sept heures.'], ['il est 18 h']));
  assert.ok(wordAccepted("l'heure", ['leur']));
  assert.ok(wordAccepted('le café', ['café']));
  assert.ok(!wordAccepted('bonjour', ['bonne nuit']));
  const close = speechMatch('Il est dix-sept heures.', 'il est 17 h');
  assert.ok(close.ok && close.score >= 0.75);
});

function speechRow(transcript, isFinal, alts = []) {
  const row = [{ transcript, confidence: 0.9 }, ...alts.map(text => ({ transcript: text, confidence: 0.5 }))];
  row.isFinal = isFinal;
  return row;
}

function speechEvent(rows, resultIndex = 0) {
  return { resultIndex, results: rows };
}

class FakeRecognizer {
  constructor() { FakeRecognizer.instances.push(this); this.started = 0; }
  start() { this.started += 1; this.onstart?.(); FakeRecognizer.onStart?.(this); }
  stop() { this.onend?.(); }
  abort() { this.aborted = true; this.onerror?.({ error: 'aborted' }); this.onend?.(); }
}
FakeRecognizer.instances = [];

test('speech session waits for end, grades once, ignores late events', async () => {
  FakeRecognizer.instances = [];
  FakeRecognizer.onStart = (rec) => {
    rec.onresult(speechEvent([speechRow('Bonne', false)]));
    rec.onresult(speechEvent([speechRow('Bonne jour', false)]));
    rec.onresult(speechEvent([speechRow('Bonne journée', false)]));
  };
  let settled = false;
  const pending = startSpeechAttempt({ Rec: FakeRecognizer, timeoutMs: 1000 }).then(result => { settled = true; return result; });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(settled, false, 'interim results must not finish the attempt');
  const rec = FakeRecognizer.instances[0];
  const lateResult = rec.onresult;
  const lateEnd = rec.onend;
  rec.onresult(speechEvent([speechRow('Bonne journée', true, ['Bonne journee'])]));
  rec.onend?.();
  const result = await pending;
  assert.equal(result.status, 'ok');
  assert.equal(result.heard, 'Bonne journée');
  assert.ok(result.alternatives.includes('Bonne journée'));
  lateResult?.(speechEvent([speechRow('au revoir', true)]));
  lateEnd?.();
  assert.equal(result.heard, 'Bonne journée');
  assert.equal(FakeRecognizer.instances.length, 1);
});

test('speech session: permission denied is not a transcript', async () => {
  FakeRecognizer.instances = [];
  FakeRecognizer.onStart = (rec) => { rec.onerror({ error: 'not-allowed' }); };
  const result = await startSpeechAttempt({ Rec: FakeRecognizer, timeoutMs: 500 });
  assert.equal(result.status, 'denied');
  assert.equal(result.heard, '');
});
