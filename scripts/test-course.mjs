import test from 'node:test';
import assert from 'node:assert/strict';
import { numberToFrench, phoneToFrench, formatPhone, formatPrice, priceToFrench, priceDigits } from '../assets/course/fr-numbers.js';
import { forms, conjugate, negative, subjectFor } from '../assets/course/conjugation.js';
import { review, mastered, dueKeys } from '../assets/course/srs.js';
import { tokensOf, sameTokens, speechAccepted, makeRng } from '../assets/course/text.js';
import { COURSE } from '../assets/course/content.js';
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
  assert.equal(forms('parler')[5], 'parlent');
  assert.equal(subjectFor('je', 'aime'), "j'");
  assert.equal(negative('je', 'aime').replace(/^je /, ''), "n'aime pas");
  assert.ok(conjugate('faire', 'nous').includes('faisons'));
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
