#!/usr/bin/env node
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SKIP, pickPracticeWords, practiceCount, spokenFromReel, indexCefr,
  buildQuestions, questionCount, foldWord, clipSeconds,
  buildCheckpoints, checkpointDue
} from '../assets/reels/practice.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const reels = JSON.parse(readFileSync(join(root, 'assets/data/reels.json'), 'utf8'));
const cefr = indexCefr(JSON.parse(readFileSync(join(root, 'assets/data/cefr-packs.json'), 'utf8')));

test('cliché and function words are never chosen', () => {
  const spoken = ['bonjour', 'merci', 'et', 'le', 'la', 'un', 'je', 'appartement', 'loyer', 'cuisine'].map((word) => ({
    word, sentence: 'Dans cet appartement le loyer et la cuisine.', start: 1, end: 2
  }));
  const picked = pickPracticeWords(spoken, { reel: { kind: 'youtube', start: 0, end: 48, topic: 'logement' }, cefr, known: new Set() });
  const lemmas = picked.map((w) => foldWord(w.lemma || w.fr));
  for (const bad of ['bonjour', 'merci', 'et', 'le', 'la', 'un', 'je']) {
    assert.equal(lemmas.includes(bad), false, bad + ' was chosen');
    assert.equal(SKIP.has(bad), true);
  }
  assert.ok(picked.length >= 1);
});

test('known deck and finished-unit lemmas are skipped', () => {
  const spoken = [
    { word: 'loyer', sentence: 'Le loyer est cher.', start: 1 },
    { word: 'cuisine', sentence: 'La cuisine est petite.', start: 2 },
    { word: 'quartier', sentence: 'Le quartier est calme.', start: 3 }
  ];
  const picked = pickPracticeWords(spoken, {
    reel: { kind: 'youtube', start: 0, end: 50 },
    cefr,
    known: new Set(['loyer', 'cuisine'])
  });
  assert.deepEqual(picked.map((w) => w.lemma), ['quartier']);
});

test('practice count scales with clip length', () => {
  assert.equal(practiceCount(5, 8), 3);
  assert.equal(practiceCount(48, 8), 3);
  assert.equal(practiceCount(90, 10), 5);
  assert.equal(practiceCount(240, 20), 12);
  assert.equal(practiceCount(48, 2), 2);
});

test('question count drops after a perfect run and grows for misses', () => {
  assert.equal(questionCount(4, { allRight: true }), 3);
  assert.equal(questionCount(4, { missed: 2 }), 6);
  assert.ok(questionCount(20, {}) <= 12);
});

test('every reel yields practice words that are not clichés', () => {
  for (const reel of reels.reels) {
    const picked = pickPracticeWords(spokenFromReel(reel), { reel, cefr, known: new Set() });
    assert.ok(picked.length >= 1, reel.id);
    for (const word of picked) {
      assert.equal(SKIP.has(foldWord(word.lemma)), false, reel.id + ' ' + word.lemma);
    }
    const qs = buildQuestions(reel, picked, {});
    assert.ok(qs.length >= Math.min(3, picked.length), reel.id);
    assert.ok(qs.length <= 12, reel.id);
    for (const q of qs) assert.equal('input' in q, false);
  }
});

test('audio tracks and YouTube cues stay inside the clip', () => {
  for (const reel of reels.reels) {
    const dur = clipSeconds(reel);
    if (reel.kind === 'audio') {
      assert.equal(reel.subs, 'own');
      assert.ok(reel.track?.length);
      for (const cue of reel.track) {
        assert.ok(cue.start >= 0 && cue.end <= dur + 0.05 && cue.end > cue.start, reel.id);
      }
    }
    if (reel.kind === 'youtube') {
      assert.equal(reel.subs, 'youtube');
      assert.equal(reel.sentences, undefined);
      assert.ok(reel.cues?.length);
      for (const cue of reel.cues) {
        assert.ok(cue.start >= reel.start && cue.end <= reel.end + 0.05 && cue.end > cue.start, reel.id);
      }
    }
  }
});

test('every reel gets cue-aligned checkpoints across its length', () => {
  for (const reel of reels.reels) {
    const points = buildCheckpoints(reel, { interval: 8 });
    assert.ok(points.length >= 1, reel.id + ' has no checkpoint');
    const start = reel.kind === 'youtube' ? reel.start : 0;
    const end = reel.kind === 'youtube' ? reel.end : reel.dur;
    for (const point of points) {
      assert.ok(point.at > start && point.at <= end + 0.05, reel.id + ' checkpoint outside clip');
      assert.ok(point.question?.type);
      assert.equal('input' in point.question, false);
      const cues = reel.kind === 'audio' ? reel.track : reel.cues;
      assert.ok(cues.some((cue) => Math.abs(cue.end - point.at) < 0.06), reel.id + ' checkpoint is not on a cue end');
    }
  }
  assert.equal(buildCheckpoints(reels.reels[0], { interval: 0 }).length, 0);
});

test('seeking forward skips passed checkpoints and answered ones stay closed', () => {
  const reel = reels.reels.find((row) => row.kind === 'youtube');
  const points = buildCheckpoints(reel, { interval: 8 });
  const answered = new Set();
  const skipped = new Set();
  const first = points[0];
  const later = points[1] || points[0];
  const due = checkpointDue(points, later.at, { answered, skipped }, first.at - 0.2);
  assert.equal(due?.id, later.id);
  assert.equal(skipped.has(first.id), points.length > 1);
  answered.add(later.id);
  const again = checkpointDue(points, later.at, { answered, skipped }, later.at - 0.2);
  assert.equal(again, null);
});
