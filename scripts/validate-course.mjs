#!/usr/bin/env node
/**
 * Build-time validator for the v4 course (Units in assets/course/content.js).
 * Generates every lesson, checkpoint and drill over many seeds and enforces the rules:
 *  R1 no meta questions  R2 French content  R3 allowed types only, no free typing  R4 clean tiles, no speaker labels
 *  R5 exactly one right answer, unique options, distractor tiles never accepted  R6 only introduced material
 *  R7 sound glosses  R8 alternates accepted  + lesson shape (12–20 exercises, ≤10 new items, listening, coverage).
 * Exit code 1 when any error is found.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { COURSE } from '../assets/course/content.js';
import { buildIndex, buildLesson, buildCheckpoint, buildDrill, variantOf, numbersKnown, SESSION_MAX, SESSION_MIN } from '../assets/course/generator.js';
import { norm, tokensOf, sameTokens, makeRng } from '../assets/course/text.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const index = buildIndex(COURSE);
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(where + ': ' + msg);

const TYPES = new Set(['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'match', 'build', 'listen-build', 'gap', 'reply', 'reply-listen', 'choose', 'sort', 'spell', 'keypad', 'minimal', 'conj', 'speak', 'story-read', 'story-q']);
const BANNED = ['unite', 'unites', 'lecon', 'lecons', 'lesson', 'lessons', 'grammaire', 'grammar', 'concept', 'concepts', 'section', 'overview', 'explication', 'tableau', 'exercice', 'exercices', 'chapitre', 'chapter'];
const TITLES = [...COURSE.units.map(u => u.title), ...index.nodes.map(n => n.title)].map(norm).filter(t => t.length >= 12);
const SPEAKER = /^[A-ZÀ-Ý][\p{L}-]{1,15}\s?:\s/u;
const HAS_WORD = /[\p{L}\p{N}]/u;

function textsOf(ex) {
  const out = [];
  const pr = ex.prompt || {};
  ['fr', 'text', 'sit', 'audio'].forEach(k => pr[k] && out.push(String(pr[k])));
  (pr.ctx || []).forEach(l => out.push(l.fr));
  (ex.options || []).forEach(o => out.push(o.text));
  (ex.pairs || []).forEach(p => { out.push(p.left); out.push(p.right); });
  (ex.cards || []).forEach(c => out.push(c.t));
  (ex.lines || []).forEach(l => out.push(l.fr));
  if (ex.tiles) out.push(ex.tiles.join(' '));
  return out;
}

function checkExercise(ex, where, nodeId) {
  if (!ex || typeof ex !== 'object') { err(where, 'empty exercise'); return; }
  // R3
  if (!TYPES.has(ex.type)) err(where, 'type not allowed: ' + ex.type);
  // R1
  const texts = textsOf(ex);
  texts.forEach(t => {
    const words = norm(t).split(/[^a-z0-9]+/);
    BANNED.forEach(b => { if (words.includes(b)) err(where, 'meta word "' + b + '" in "' + t + '"'); });
    if (ex.type !== 'story-read') TITLES.forEach(title => { if (norm(t).includes(title)) err(where, 'unit/lesson title used as content: "' + t + '"'); });
  });
  // R2
  const pr = ex.prompt || {};
  const french = [pr.fr, pr.audio, ex.answerFr, ...(pr.ctx || []).map(l => l.fr), ...(ex.pairs || []).map(p => p.left), ...(ex.lines || []).map(l => l.fr), ...(ex.cards || []).map(c => c.t)].filter(Boolean);
  if (!french.length) err(where, 'no French content');
  // R4
  (ex.tiles || []).forEach(t => { if (!HAS_WORD.test(t)) err(where, 'punctuation tile "' + t + '"'); });
  const sentenceTexts = [pr.fr, ...(ex.options || []).map(o => o.text), ...(ex.lines || []).map(l => l.fr), ...(pr.ctx || []).map(l => l.fr), ex.type === 'spell' ? null : ex.answerFr];
  sentenceTexts.filter(Boolean).forEach(t => { if (SPEAKER.test(t)) err(where, 'speaker label inside sentence "' + t + '"'); });
  if (ex.tiles && ex.tiles.length && SPEAKER.test(ex.tiles.join(' ') + ' ')) err(where, 'speaker label as tile');
  // R5
  if (ex.options) {
    const right = ex.options.filter(o => o.correct).length;
    if (right !== 1) err(where, right + ' correct options');
    const seen = new Set();
    ex.options.forEach(o => { const k = (ex.type === 'spell' || o.text.length <= 2) ? o.text : norm(o.text) + '|' + (o.gloss || ''); if (seen.has(k)) err(where, 'duplicate option "' + o.text + '"'); seen.add(k); });
    if (ex.options.length < 2) err(where, 'fewer than 2 options');
  }
  if (ex.tiles) {
    const answer = ex.answer || [];
    if (!answer.length) err(where, 'tiles without answer');
    const pool = ex.tiles.slice();
    answer.forEach(a => { const i = pool.indexOf(a); if (i < 0) err(where, 'answer tile missing "' + a + '"'); else pool.splice(i, 1); });
    const acceptedTokens = new Set((ex.accept || [answer]).flat().map(t => ex.type === 'spell' ? t : norm(t)));
    pool.forEach(d => { if (acceptedTokens.has(ex.type === 'spell' ? d : norm(d))) err(where, 'distractor tile is also accepted: "' + d + '"'); });
    if (ex.accept && !ex.accept.some(a => sameTokens(a, answer))) err(where, 'answer not in accept list');
  }
  if (ex.pairs) {
    if (new Set(ex.pairs.map(p => norm(p.left))).size !== ex.pairs.length) err(where, 'duplicate match left side');
    if (new Set(ex.pairs.map(p => norm(p.right))).size !== ex.pairs.length) err(where, 'duplicate match right side');
  }
  if (ex.cards) ex.cards.forEach(c => { if (!(c.b >= 0 && c.b < ex.buckets.length)) err(where, 'sort card without bucket'); });
  if (ex.type === 'keypad' && !/^[0-9]+(,[0-9]+)?$/.test(ex.answerDigits || '')) err(where, 'keypad answer not digits');
  // R6
  const introduced = index.introduced.get(nodeId) || new Set();
  const known = new Set(numbersKnown(index, nodeId));
  const flags = index.flags.get(nodeId) || new Set();
  const verbs = index.verbs.get(nodeId) || new Set();
  const phoneLike = ex.type === 'keypad' && (ex.groups || ex.comma);
  (ex.itemIds || []).forEach(id => {
    if (index.items.has(id)) { if (!introduced.has(id)) err(where, 'item not introduced yet: ' + id); return; }
    const [kind, value] = id.split(':');
    if (kind === 'num') { if (!known.has(Number(value)) && !phoneLike) err(where, 'number not introduced yet: ' + value); return; }
    if (kind === 'letter') { if (!flags.has('letters')) err(where, 'letters not introduced yet'); return; }
    if (kind === 'conj') { if (!verbs.has(value)) err(where, 'verb not introduced yet: ' + value); return; }
    if (kind === 'phone' || kind === 'price') { if (!flags.has(kind)) err(where, kind + ' not introduced yet'); return; }
    err(where, 'unknown item id ' + id);
  });
  if (ex.type === 'keypad' && ex.groups && !flags.has('phone')) err(where, 'phone keypad before phone numbers');
  if (ex.type === 'keypad' && ex.comma && !flags.has('price')) err(where, 'price keypad before prices');
}

// R7 / R8 on the data itself
COURSE.items.forEach(item => {
  if (!item.fr || !item.en) err('item ' + item.id, 'missing fr/en');
  if (norm(item.fr) === norm(item.en)) err('item ' + item.id, 'gloss equals French');
  if (item.kind === 'noun' && !item.g) err('item ' + item.id, 'noun without gender');
  if (SPEAKER.test(item.fr)) err('item ' + item.id, 'speaker label in item');
});
index.nodes.forEach(node => {
  (node.sentences || []).forEach(s => {
    if (SPEAKER.test(s.fr)) err(node.id + ' sentence', 'speaker label: ' + s.fr);
    if (s.alt) (Array.isArray(s.alt) ? s.alt : [s.alt]).forEach(a => {
      const lesson = buildLessonSafe(node.id, 1);
      const built = lesson.filter(e => (e.type === 'build' || e.type === 'listen-build') && sameTokens(e.answer, tokensOf(s.fr)));
      built.forEach(e => { if (!e.accept.some(acc => sameTokens(acc, tokensOf(a)))) err(node.id + ' sentence', 'alternate not accepted: ' + a); });
    });
  });
  (node.gaps || []).forEach(g => { if ((g.opts || []).map(norm).includes(norm(g.ans))) err(node.id + ' gap', 'answer repeated in distractors: ' + g.fr); });
});

function buildLessonSafe(id, seed) { try { return buildLesson(index, id, seed); } catch (e) { err(id, 'buildLesson threw: ' + e.message); return []; } }

// Generate everything
const stats = { lessons: 0, stories: 0, checkpoints: 0, drills: 0, exercisesChecked: 0, typesSeen: {} };
const SEEDS = 40;
index.nodes.forEach(node => {
  if (node.kind === 'lesson' || node.kind === 'story') {
    stats[node.kind === 'story' ? 'stories' : 'lessons'] += 1;
    if ((node.items || []).length > 10) err(node.id, 'more than 10 new items');
    for (let seed = 1; seed <= SEEDS; seed += 1) {
      [true, false].forEach(speaking => {
        const list = (() => { try { return buildLesson(index, node.id, seed, { speaking }); } catch (e) { err(node.id, 'buildLesson threw: ' + e.message); return []; } })();
        const where = node.id + ' seed ' + seed + (speaking ? '' : ' (no speaking)');
        if (list.length < SESSION_MIN || list.length > SESSION_MAX) err(where, 'session length ' + list.length);
        if (!list.some(e => e.fmt === 'listen' || /listen/.test(e.type) || e.type === 'story-read')) err(where, 'no listening exercise');
        if (speaking && !list.some(e => e.type === 'speak')) err(where, 'no speaking exercise');
        if (!speaking && list.some(e => e.type === 'speak')) err(where, 'speaking exercise while speaking is off');
        const keys = list.filter(e => e.type !== 'story-read').map(e => e.type + '|' + norm(e.answerFr || ''));
        const dup = keys.length - new Set(keys).size;
        if (dup / Math.max(1, keys.length) > 0.3) err(where, 'too many repeated exercises (' + dup + ')');
        list.forEach((ex, i) => {
          stats.exercisesChecked += 1; stats.typesSeen[ex.type] = (stats.typesSeen[ex.type] || 0) + 1;
          checkExercise(ex, where + ' #' + i + ' ' + ex.type, node.id);
          const v = variantOf(ex, index, node.id, makeRng(seed * 31 + i));
          if (v) checkExercise(v, where + ' #' + i + ' variant ' + v.type, node.id);
          if (v && ex.type !== 'story-read' && ex.type !== 'speak' && v.type === ex.type && JSON.stringify(v.prompt) === JSON.stringify(ex.prompt)) err(where + ' #' + i, 'retry variant is identical');
        });
        if (seed === 1 && speaking && !node.numbers) {
          (node.items || []).forEach(id => {
            const fmts = new Set(list.filter(e => (e.itemIds || []).includes(id)).map(e => e.fmt || e.type));
            if (fmts.size < 2) err(node.id, 'new item ' + id + ' practised in only ' + fmts.size + ' format(s)');
            else if (fmts.size < 3) warnings.push(node.id + ': ' + id + ' practised in ' + fmts.size + ' formats');
          });
        }
      });
    }
  } else if (node.kind === 'checkpoint') {
    stats.checkpoints += 1;
    for (let seed = 1; seed <= SEEDS; seed += 1) {
      const list = buildCheckpoint(index, node.id, seed, { speaking: true });
      if (list.length < 12 || list.length > 20) err(node.id + ' seed ' + seed, 'checkpoint length ' + list.length);
      list.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, node.id + ' seed ' + seed + ' #' + i + ' ' + ex.type, node.id); });
    }
  } else if (node.kind === 'drill') {
    stats.drills += 1;
    for (let seed = 1; seed <= 15; seed += 1) {
      const list = buildDrill(index, node.domain, node.id, seed, 60);
      if (list.length < 20) err(node.id + ' seed ' + seed, 'drill too short: ' + list.length);
      list.forEach((ex, i) => {
        stats.exercisesChecked += 1;
        if (!ex.drillKey) err(node.id + ' #' + i, 'drill exercise without SRS key');
        checkExercise(ex, node.id + ' seed ' + seed + ' #' + i + ' ' + ex.type, node.id);
      });
    }
  }
});
// Daily sprint domains: each must produce material once unlocked
COURSE.drills.forEach(d => {
  if (!index.byId.get(d.unlockAt)) { err('drill ' + d.id, 'unlockAt node missing: ' + d.unlockAt); return; }
  const list = buildDrill(index, d.id, d.unlockAt, 7, 40);
  if (list.length < 10) err('drill ' + d.id, 'too little material at unlock (' + list.length + ')');
  list.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, 'drill ' + d.id + ' #' + i, d.unlockAt); });
});

// R3 static scan: no free-typing inputs in the course UI or the app's practice/exam UI
const scanned = ['assets/course/engine.js', 'assets/app.js'];
scanned.forEach(file => {
  const src = readFileSync(join(root, file), 'utf8');
  [/fill-input/, /write-input/, /typing-input/, /addTypingF/, /type="text"[^>]*answer/i, /mistake-input/].forEach(rx => { if (rx.test(src)) err(file, 'free-typing answer UI found: ' + rx); });
});

const counts = {
  units: COURSE.units.length,
  lessons: stats.lessons, stories: stats.stories, checkpoints: stats.checkpoints, pathDrills: stats.drills,
  drillDomains: COURSE.drills.length, items: COURSE.items.length,
  sentences: index.nodes.reduce((n, x) => n + (x.sentences || []).length, 0),
  gaps: index.nodes.reduce((n, x) => n + (x.gaps || []).length, 0),
  replies: index.nodes.reduce((n, x) => n + (x.replies || []).length, 0),
  chooses: index.nodes.reduce((n, x) => n + (x.chooses || []).length, 0),
  storyLines: index.nodes.reduce((n, x) => n + (x.story ? x.story.lines.length : 0), 0),
  exercisesChecked: stats.exercisesChecked
};
console.log('Course v4 counts: ' + JSON.stringify(counts));
console.log('Exercise types: ' + JSON.stringify(stats.typesSeen));
const uniqWarn = Array.from(new Set(warnings));
if (uniqWarn.length) console.log('Warnings (' + uniqWarn.length + '):\n  ' + uniqWarn.slice(0, 30).join('\n  '));
const uniq = Array.from(new Set(errors.map(e => e.replace(/ seed \d+( \(no speaking\))?/, '').replace(/ #\d+ /, ' '))));
if (uniq.length) {
  console.log('ERRORS (' + uniq.length + '):\n  ' + uniq.slice(0, 80).join('\n  '));
  process.exit(1);
}
console.log('validate-course: 0 errors');

