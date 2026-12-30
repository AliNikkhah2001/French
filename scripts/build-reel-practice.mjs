#!/usr/bin/env node
/** Build unit lemma index and timed Reels tracks.
 * Audio reels get our own sentence/word timings from the Tatoeba text and clip duration.
 * YouTube reels get short glossary cues only. Caption lines are never stored.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { foldWord, tokensOf } from '../assets/reels/practice.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reelsPath = path.join(ROOT, 'assets/data/reels.json');
const data = JSON.parse(fs.readFileSync(reelsPath, 'utf8'));
const dict = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/dict.json'), 'utf8'));
const cefr = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/cefr-packs.json'), 'utf8'));
const cefrMap = new Map((cefr.words || []).map((w) => [foldWord(w.lemma), w]));

function lemmaOf(word) {
  const folded = foldWord(word);
  if (dict.words?.[folded]) return folded;
  const form = dict.forms?.[folded];
  if (form) return foldWord(form);
  if (cefrMap.has(folded)) return folded;
  return folded;
}

function timeWords(text, start, end) {
  const words = tokensOf(text);
  const span = Math.max(0.2, end - start);
  return words.map((w, i) => {
    const a = start + (span * i) / words.length;
    const b = start + (span * (i + 1)) / words.length;
    return { w, lemma: lemmaOf(w), start: round(a), end: round(b) };
  });
}

function round(n) { return Math.round(n * 100) / 100; }

function audioTrack(reel) {
  const sentences = reel.sentences || [];
  const dur = Number(reel.dur) || sentences.length;
  const weights = sentences.map((s) => Math.max(8, tokensOf(s.fr).length));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  let t = 0;
  return sentences.map((s, i) => {
    const slice = dur * (weights[i] / total);
    const start = round(t);
    const end = round(i === sentences.length - 1 ? dur : t + slice);
    t = end;
    return { start, end, fr: s.fr, en: s.en || '', words: timeWords(s.fr, start, end) };
  });
}

function youtubeCues(reel) {
  const items = reel.glossary || [];
  const start = Number(reel.start) || 0;
  const end = Number(reel.end) || start + 1;
  const span = Math.max(1, end - start);
  return items.map((g, i) => {
    const word = tokensOf(g.fr).slice(-1)[0] || g.fr;
    const a = start + (span * (i + 0.15)) / items.length;
    const b = start + (span * (i + 0.85)) / items.length;
    return {
      fr: word,
      lemma: lemmaOf(word),
      en: g.en || cefrMap.get(lemmaOf(word))?.en || dict.words?.[lemmaOf(word)]?.en || '',
      start: round(a),
      end: round(Math.min(end, b)),
      context: g.fr
    };
  });
}

for (const reel of data.reels) {
  if (reel.kind === 'audio') {
    reel.subs = 'own';
    reel.track = audioTrack(reel);
    reel.pending = false;
  } else if (reel.kind === 'youtube') {
    reel.subs = 'youtube';
    reel.cues = youtubeCues(reel);
    reel.cueTiming = 'clip-window';
    reel.pending = false;
    delete reel.track;
    delete reel.sentences;
  } else if (reel.kind === 'video') {
    reel.subs = reel.vtt ? 'own' : 'pending';
    reel.pending = !reel.vtt;
  }
}

fs.writeFileSync(reelsPath, JSON.stringify(data, null, 2) + '\n');

const { COURSE } = await import(pathToFileURL(path.join(ROOT, 'assets/course/content.js')).href);
const units = [];
const lemmas = {};
for (const unit of COURSE.units || []) {
  const n = Number(String(unit.id || '').replace(/\D/g, ''));
  if (!(n >= 1 && n <= 36)) continue;
  units.push({
    id: unit.id,
    nodes: (unit.nodes || []).filter((node) => ['lesson', 'story', 'checkpoint'].includes(node.kind)).map((node) => node.id)
  });
  const bag = new Set();
  for (const item of COURSE.items || []) {
    if (item.unit !== unit.id) continue;
    for (const word of tokensOf(item.fr)) {
      const lemma = lemmaOf(word);
      if (lemma.length >= 3) bag.add(lemma);
    }
  }
  lemmas[unit.id] = [...bag].sort();
}
fs.writeFileSync(path.join(ROOT, 'assets/data/unit-lemmas.json'), JSON.stringify({ version: 1, units, lemmas }) + '\n');
console.log('reel practice data: ' + data.reels.length + ' reels, ' + units.length + ' units');
