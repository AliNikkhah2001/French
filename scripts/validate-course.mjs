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
import { norm, normKeepAccents, tokensOf, sameTokens, makeRng } from '../assets/course/text.js';
import { composeLesson, mixOf, MISTAKE_CAP } from '../assets/course/composer.js';
import { MODES, madnessPairs, blitzSet, comboSet, fixSet, miniLesson, teachableTags, buildBoss } from '../assets/course/challenges.js';
import { CONCEPTS, FIXES, SEED_21_2, fixSentence, wrongSentence, tagsOf } from '../assets/course/concepts.js';
import { emptyRecord, review, PRODUCTION } from '../assets/course/srs.js';
import { daysInMonth } from '../assets/course/fr-time.js';
import { MINUTE_STEPS } from '../assets/course/generator.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const index = buildIndex(COURSE);
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(where + ': ' + msg);

const TYPES = new Set(['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'pic-choice', 'pic-match', 'scene', 'match', 'build', 'listen-build', 'gap', 'reply', 'reply-listen', 'choose', 'sort', 'spell', 'keypad', 'minimal', 'conj', 'speak', 'story-read', 'story-q', 'teach', 'fix', 'clock', 'calendar', 'madness']);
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
    ex.options.forEach(o => { const k = (ex.type === 'spell' || o.text.length <= 2) ? o.text : normKeepAccents(o.text) + '|' + (o.gloss || ''); if (seen.has(k)) err(where, 'duplicate option "' + o.text + '"'); seen.add(k); });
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
  if (ex.type === 'clock') {
    if (!(ex.answerH >= 1 && ex.answerH <= 12)) err(where, 'clock hour out of range: ' + ex.answerH);
    if (!MINUTE_STEPS.includes(ex.answerM)) err(where, 'clock minutes not tappable: ' + ex.answerM);
  }
  if (ex.type === 'calendar' && !(ex.answerDay >= 1 && ex.answerDay <= daysInMonth(ex.year, ex.month))) err(where, 'calendar day out of range');
  if (ex.type === 'fix') {
    if (!(ex.bad >= 0 && ex.bad < ex.tokens.length)) err(where, 'fix: bad token index');
    if (ex.choices.filter(c => c === ex.fix).length !== 1) err(where, 'fix: correction not exactly once among choices');
    if (new Set(ex.choices.map(normKeepAccents)).size !== ex.choices.length) err(where, 'fix: duplicate choices');
    if (ex.tokens[ex.bad] === ex.fix) err(where, 'fix: correction equals the wrong token');
  }
  if (ex.type === 'teach' && !(ex.card && ex.card.examples && ex.card.examples.length)) err(where, 'teaching card without examples');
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
    if (kind === 'time') { if (!flags.has('time')) err(where, 'clock time not introduced yet'); return; }
    if (kind === 'date') { if (!flags.has('dates')) err(where, 'dates not introduced yet'); return; }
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

// ---- Phase 2: composer, challenges, Boss, concepts ----
const p2 = { composed: 0, bosses: 0, minis: 0, fixes: FIXES.length, concepts: Object.keys(CONCEPTS).length, spacingNotes: 0, madnessMin: Infinity };
function synthStore(nodeId, seed) {
  const rng = makeRng(seed * 13 + 5);
  const store = {};
  const t0 = Date.UTC(2027, 0, 4);
  [...(index.introduced.get(nodeId) || [])].forEach((id, i) => {
    let rec = review(emptyRecord(t0), { correct: true, rtMs: 2500, fmt: 'see', now: t0 });
    if (rng.next() < 0.3) rec = review(rec, { correct: false, rtMs: 4000, fmt: 'produce', now: t0 + 86400000 * 2, code: 'wrong-choice' });
    store['item:' + id] = rec;
  });
  return store;
}
const lessonNodes = index.nodes.filter(n => n.kind === 'lesson' || n.kind === 'story');
lessonNodes.forEach(node => {
  for (let seed = 1; seed <= 8; seed += 1) {
    [null, synthStore(node.id, seed)].forEach((store, si) => {
      const where = node.id + ' composed seed ' + seed + (si ? ' (memory)' : ' (fresh)');
      let list;
      try { list = composeLesson(index, node.id, seed, { store, speaking: true, now: Date.UTC(2027, 0, 20) }); } catch (e) { err(where, 'composeLesson threw: ' + e.message); return; }
      p2.composed += 1;
      if (list.length < SESSION_MIN || list.length > SESSION_MAX) err(where, 'composed length ' + list.length);
      const mix = mixOf(list);
      const baseTypes = new Set(buildLesson(index, node.id, seed, { speaking: true }).map(e => e.type));
      ['clock', 'calendar'].forEach(t => { if (baseTypes.has(t) && !list.some(e => e.type === t)) err(where, 'composer dropped every ' + t + ' question'); });
      const core = mix.new + mix.mistake + mix.review;
      if (mix.mistake > Math.max(2, Math.round(core * MISTAKE_CAP) + 1)) err(where, 'mistake share above cap: ' + JSON.stringify(mix));
      if (!list.some(e => e.fmt === 'listen' || /listen/.test(e.type) || e.type === 'story-read')) err(where, 'no listening exercise');
      if (!node.numbers) (node.items || []).forEach(id => { if (list.filter(e => (e.itemIds || []).includes(id)).length < 2) err(where, 'new item ' + id + ' seen fewer than 2 times'); });
      list.forEach((ex, i) => {
        stats.exercisesChecked += 1;
        checkExercise(ex, where + ' #' + i + ' ' + ex.type, node.id);
        const a = list[i - 1];
        if (a && a.type === ex.type && ex.type !== 'story-q' && ex.fmt !== 'story') p2.spacingNotes += 1;
        if (i >= 2 && [list[i - 2], a, ex].every(e => PRODUCTION.has(e.fmt))) p2.spacingNotes += 1;
      });
    });
  }
  teachableTags(index, node.id).forEach(tag => {
    const list = miniLesson(index, tag, node.id, 3);
    p2.minis += 1;
    if (!list.length || list[0].type !== 'teach') err(node.id + ' mini ' + tag, 'mini-lesson must open with its card');
    if (list.length < 3) err(node.id + ' mini ' + tag, 'mini-lesson has only ' + list.length + ' items');
    list.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, node.id + ' mini ' + tag + ' #' + i + ' ' + ex.type, node.id); });
  });
});
index.nodes.filter(n => n.kind === 'checkpoint').forEach(node => {
  for (let seed = 1; seed <= 12; seed += 1) {
    [null, synthStore(node.id, seed)].forEach((store, si) => {
      const where = node.id + ' boss seed ' + seed + (si ? ' (memory)' : '');
      const list = buildBoss(index, node.id, seed, { store, speaking: true });
      p2.bosses += 1;
      if (list.length < 18 || list.length > MODES.boss.size) err(where, 'boss length ' + list.length);
      list.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, where + ' #' + i + ' ' + ex.type, node.id); });
    });
  }
});
// Concept cards and Corrige l'erreur sentences
Object.entries(CONCEPTS).forEach(([tag, c]) => {
  if (c.after && !index.byId.get(c.after)) err('concept ' + tag, 'after node missing: ' + c.after);
  if (!c.title || !c.en || !c.guide) err('concept ' + tag, 'card missing title/en/guide');
  if (c.after && !(c.examples || []).length) err('concept ' + tag, 'card without examples');
  (c.practice || []).forEach((p, i) => { if (p.after && !index.byId.get(p.after)) err('concept ' + tag + ' practice ' + i, 'after node missing: ' + p.after); });
});
FIXES.forEach(f => {
  const where = 'fix ' + f.id;
  if (f.after && !index.byId.get(f.after)) err(where, 'after node missing: ' + f.after);
  if (!(f.bad >= 0 && f.bad < f.tokens.length)) err(where, 'bad index out of range');
  if (f.opts.map(normKeepAccents).includes(normKeepAccents(f.fix))) err(where, 'correction repeated among distractors');
  if (fixSentence(f) === wrongSentence(f)) err(where, 'wrong sentence equals the fixed one');
  if (!CONCEPTS[f.tag]) err(where, 'unknown tag ' + f.tag);
  if (!f.en) err(where, 'missing English gloss');
});
SEED_21_2.forEach(id => { if (!index.items.has(id)) err('seed 21.2', 'unknown item ' + id); });
// Challenge sets at their unlock points and at the end of the course
const lastNode = index.nodes[index.nodes.length - 1].id;
const unlocks = [MODES.madness.unlockAt, MODES.fix.unlockAt, index.course.units.find(u => u.id === MODES.combo.unlockUnit).nodes.slice(-1)[0].id, lastNode];
unlocks.forEach(at => {
  for (let seed = 1; seed <= 6; seed += 1) {
    const pairs = madnessPairs(index, at, seed);
    p2.madnessMin = Math.min(p2.madnessMin, pairs.length);
    if (pairs.length < 10) err('madness at ' + at, 'only ' + pairs.length + ' pairs');
    if (new Set(pairs.map(p => norm(p.left))).size !== pairs.length || new Set(pairs.map(p => norm(p.right))).size !== pairs.length) err('madness at ' + at, 'duplicate pair text');
    const combo = comboSet(index, at, seed);
    if (combo.length < 20) err('combo at ' + at, 'too short: ' + combo.length);
    combo.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, 'combo at ' + at + ' #' + i + ' ' + ex.type, at); });
    const blitz = blitzSet(index, at, synthStore(at, seed), seed);
    blitz.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, 'blitz at ' + at + ' #' + i + ' ' + ex.type, at); });
    if (at !== MODES.madness.unlockAt) {
      const fixes = fixSet(index, at, seed);
      if (fixes.length < 4) err('fix at ' + at, 'only ' + fixes.length + ' sentences');
      fixes.forEach((ex, i) => { stats.exercisesChecked += 1; checkExercise(ex, 'fix at ' + at + ' #' + i, at); });
    }
  }
});
// Every exercise type maps to at least one concept tag where the content allows it
const untagged = index.nodes.filter(n => n.kind === 'lesson').flatMap(n => buildLesson(index, n.id, 1)).filter(e => e.type !== 'speak' && e.type !== 'story-read' && !tagsOf(e, id => index.items.get(id)).length).length;

// R3 static scan: no free-typing inputs in the course UI or the app's practice/exam UI
const scanned = ['assets/course/engine.js', 'assets/course/practice-hub.js', 'assets/app.js'];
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
  exercisesChecked: stats.exercisesChecked,
  composedSessions: p2.composed, bossSessions: p2.bosses, miniLessons: p2.minis, concepts: p2.concepts, fixSentences: p2.fixes, madnessMinPairs: p2.madnessMin, untaggedLessonExercises: untagged
};
console.log('Spacing notes (soft rule, braid fallback): ' + p2.spacingNotes + ' over ' + p2.composed + ' composed sessions');
console.log('Course v' + COURSE.version + ' counts: ' + JSON.stringify(counts));
console.log('Exercise types: ' + JSON.stringify(stats.typesSeen));
const uniqWarn = Array.from(new Set(warnings));
if (uniqWarn.length) console.log('Warnings (' + uniqWarn.length + '):\n  ' + uniqWarn.slice(0, 30).join('\n  '));
const uniq = Array.from(new Set(errors.map(e => e.replace(/ seed \d+( \(no speaking\))?/, '').replace(/ #\d+ /, ' '))));
if (uniq.length) {
  console.log('ERRORS (' + uniq.length + '):\n  ' + uniq.slice(0, 80).join('\n  '));
  process.exit(1);
}
console.log('validate-course: 0 errors');


