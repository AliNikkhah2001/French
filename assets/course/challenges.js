/**
 * Challenge and exam modes: Match Madness, Mistake Blitz, Combo Run, Corrige l'erreur, the Boss checkpoint,
 * and Mini-leçons (teaching card + targeted practice). Pure, seeded builders; the engine runs them.
 */
import { makeRng, norm } from './text.js';
import { numberToFrench } from './fr-numbers.js';
import { buildCheckpoint, exListenPick, exPickMeaning, exPickFrench, exGap, exChoose, exConj, exKeypad, exNumberListen, exNumberWord, exClock, exTimeWords, exCalendar, exMinimal, exSpell, numbersKnown, randomPhone, randomPrice, MINUTE_STEPS } from './generator.js';
import { mistakeQueue } from './srs.js';
import { CONCEPTS, FIXES, fixSentence, wrongSentence } from './concepts.js';
import { memoryExercise } from './composer.js';

export const MODES = {
  madness: { title: 'Match Madness', seconds: 90, penalty: 2, unlockAt: 'u1.l3' },
  blitz: { title: 'Mistake Blitz', perItem: 8, items: 10, minQueue: 5 },
  combo: { title: 'Combo Run', hearts: 3, unlockUnit: 'u2' },
  fix: { title: 'Corrige l’erreur', count: 8, unlockAt: 'u4.l7' },
  boss: { title: 'Boss', size: 25, hearts: 3, pass: 80 }
};

const PERSONS = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'];

function nodePos(index, nodeId) { return index.nodes.findIndex(n => n.id === nodeId); }
export function knownItems(index, uptoNodeId) { return [...(index.introduced.get(uptoNodeId) || [])].map(id => index.items.get(id)).filter(Boolean); }
/** true when 'after' (a node id) is at or before uptoNodeId */
export function reached(index, after, uptoNodeId) { if (!after) return false; const a = nodePos(index, after); return a >= 0 && a <= nodePos(index, uptoNodeId); }

/** Match Madness: a long pool of unique pairs; the board shows 5 and refills. */
export function madnessPairs(index, uptoNodeId, seed = Date.now(), count = 60) {
  const rng = makeRng(seed);
  const pairs = [];
  const lefts = new Set(); const rights = new Set();
  const add = (id, left, right, audio, kind) => {
    const l = norm(left); const r = norm(right);
    if (!l || !r || lefts.has(l) || rights.has(r) || left.length > 34 || right.length > 34) return;
    lefts.add(l); rights.add(r); pairs.push({ id, left, right, audio: audio || left, kind });
  };
  rng.shuffle(knownItems(index, uptoNodeId)).forEach(item => {
    add(item.id, item.fr, item.en, item.say || item.fr, 'fr-en');
    if (item.fem) add(item.id + ':fem', item.fr, item.fem, item.fr, 'masc-fem');
  });
  rng.shuffle(numbersKnown(index, uptoNodeId)).slice(0, 12).forEach(n => add('num:' + n, numberToFrench(n), String(n), numberToFrench(n), 'digits'));
  return rng.shuffle(pairs).slice(0, count);
}

/** Mistake Blitz: each queued item twice, recognition then production. */
export function blitzSet(index, uptoNodeId, store, seed = Date.now(), maxItems = MODES.blitz.items) {
  const rng = makeRng(seed);
  const known = index.introduced.get(uptoNodeId) || new Set();
  const keys = mistakeQueue(store || {}, key => {
    if (key.startsWith('item:')) return known.has(key.slice(5));
    if (key.startsWith('num:')) return numbersKnown(index, uptoNodeId).includes(Number(key.slice(4)));
    if (key.startsWith('conj:')) return (index.verbs.get(uptoNodeId) || new Set()).has(key.split(':')[1]);
    if (key.startsWith('fix:')) { const f = FIXES.find(x => 'fix:' + x.id === key); return Boolean(f && reached(index, f.after, uptoNodeId)); }
    return false;
  }).slice(0, maxItems);
  const out = [];
  keys.forEach(key => {
    let pair = [];
    if (key.startsWith('item:')) {
      const item = index.items.get(key.slice(5));
      pair = [rng.next() < 0.5 ? exListenPick(index, uptoNodeId, item, rng) : exPickMeaning(index, uptoNodeId, item, rng), memoryExercise(index, uptoNodeId, item, { box: 3 }, rng, 'mistake')];
    } else if (key.startsWith('num:')) {
      const n = Number(key.slice(4)); const known2 = numbersKnown(index, uptoNodeId);
      pair = [exNumberListen(n, known2, rng), exKeypad('num', n)];
    } else if (key.startsWith('conj:')) {
      const parts = key.split(':');
      const verb = parts[1];
      const person = parts[2] || 'je';
      const tense = parts[3] || 'present';
      pair = [exConj(verb, person, rng, [], tense), exConj(verb, rng.pick(PERSONS.filter(p => p !== person)), rng, [], tense)];
    } else if (key.startsWith('fix:')) {
      const f = FIXES.find(x => 'fix:' + x.id === key);
      if (f) pair = [exFix(f, rng)];
    }
    pair.filter(Boolean).forEach(ex => out.push({ ...ex, blitz: key }));
  });
  return out.map((ex, i) => ({ ...ex, uid: 'blitz#' + i, nodeId: uptoNodeId, noRequeue: true }));
}

/** Combo Run: difficulty climbs every 5 right answers (recognition → listening → production). */
export function comboSet(index, uptoNodeId, seed = Date.now(), count = 60) {
  const rng = makeRng(seed);
  const items = knownItems(index, uptoNodeId);
  const pos = nodePos(index, uptoNodeId);
  const gaps = index.nodes.slice(0, pos + 1).flatMap(n => n.gaps || []);
  const verbs = [...(index.verbs.get(uptoNodeId) || [])];
  const nums = numbersKnown(index, uptoNodeId);
  const flags = index.flags.get(uptoNodeId) || new Set();
  const out = [];
  for (let i = 0; out.length < count && i < count * 3; i += 1) {
    const tier = Math.min(3, Math.floor(out.length / 5));
    const item = rng.pick(items);
    let ex = null;
    if (tier === 0) ex = exPickMeaning(index, uptoNodeId, item, rng);
    else if (tier === 1) ex = rng.next() < 0.3 && nums.length > 4 ? exNumberListen(rng.pick(nums), nums, rng) : exListenPick(index, uptoNodeId, item, rng);
    else if (tier === 2) ex = rng.next() < 0.5 && gaps.length ? exGap(rng.pick(gaps), rng) : exPickFrench(index, uptoNodeId, item, rng);
    else {
      const r = rng.next();
      if (r < 0.25 && verbs.length) ex = exConj(rng.pick(verbs), rng.pick(PERSONS), rng);
      else if (r < 0.4 && flags.has('time')) ex = rng.next() < 0.5 ? exClock(rng.int(24), rng.pick(MINUTE_STEPS), rng) : exTimeWords(rng.int(24), rng.pick(MINUTE_STEPS), rng);
      else if (r < 0.6 && gaps.length) ex = exGap(rng.pick(gaps), rng);
      else ex = exPickFrench(index, uptoNodeId, item, rng);
    }
    if (ex) out.push(ex);
  }
  return out.map((ex, i) => ({ ...ex, uid: 'combo#' + i, nodeId: uptoNodeId, noRequeue: true }));
}

/** Corrige l'erreur: tap the wrong word, then tap the fix. */
export function exFix(f, rng) {
  const choices = rng.shuffle([f.fix, ...f.opts]);
  return { type: 'fix', fmt: 'fix', itemIds: [], drillKey: 'fix:' + f.id, tags: [f.tag], prompt: { text: f.en, label: 'Trouvez l’erreur, puis corrigez' }, tokens: f.tokens.slice(), end: f.end, bad: f.bad, fix: f.fix, choices, wrongFr: wrongSentence(f), answerFr: fixSentence(f), src: f.src };
}

export function fixSet(index, uptoNodeId, seed = Date.now(), count = MODES.fix.count) {
  const rng = makeRng(seed);
  const ready = FIXES.filter(f => reached(index, f.after, uptoNodeId));
  return rng.shuffle(ready).slice(0, count).map((f, i) => ({ ...exFix(f, rng), uid: 'fix#' + i, nodeId: uptoNodeId, noRequeue: true }));
}

/** Teaching card as an exercise (neutral: no grading). */
export function exTeach(tag) {
  const c = CONCEPTS[tag];
  return { type: 'teach', fmt: 'teach', itemIds: [], tags: [tag], prompt: { label: c.title }, card: { tag, title: c.title, en: c.en, rule: c.rule, rows: c.rows, examples: c.examples, guide: c.guide }, answerFr: c.examples[0]?.fr || c.rule };
}

/** Targeted practice for a tag, limited to what the learner has met. */
export function conceptPractice(index, tag, uptoNodeId, seed = Date.now(), count = 6) {
  const rng = makeRng(seed);
  const c = CONCEPTS[tag];
  if (!c) return [];
  const out = [];
  rng.shuffle((c.practice || []).filter(p => reached(index, p.after, uptoNodeId))).forEach(p => {
    const ex = p.fr ? exGap({ ...p, tags: [tag] }, rng) : exChoose({ ...p, tags: [tag] }, rng);
    out.push(ex);
  });
  const k = c.practiceKind || {};
  const nums = numbersKnown(index, uptoNodeId);
  for (let i = 0; out.length < count && i < count * 2; i += 1) {
    let ex = null;
    if (k.numbers) { const pool = nums.filter(n => n >= k.numbers[0] && n <= k.numbers[1]); if (pool.length) { const n = rng.pick(pool); ex = i % 2 ? exKeypad('num', n) : exNumberListen(n, nums, rng); } }
    else if (k.phone) ex = i % 2 ? exKeypad('phone', randomPhone(rng)) : exKeypad('price', randomPrice(rng));
    else if (k.conj) { const verbs = k.conj.filter(v => (index.verbs.get(uptoNodeId) || new Set()).has(v)); if (verbs.length) ex = exConj(rng.pick(verbs), rng.pick(PERSONS), rng); }
    else if (k.clock) ex = i % 2 ? exTimeWords(rng.int(24), rng.pick(MINUTE_STEPS), rng) : exClock(rng.int(24), rng.pick(MINUTE_STEPS), rng);
    else if (k.calendar) { const mo = rng.int(12); ex = exCalendar(1 + rng.int(28), mo, rng); }
    else if (k.minimal) { const pairs = index.nodes.slice(0, nodePos(index, uptoNodeId) + 1).flatMap(n => n.minimal || []); if (pairs.length) ex = exMinimal(rng.pick(pairs), rng); }
    else if (k.spell) { const words = index.course.drills.find(d => d.id === 'letters')?.words || []; if (words.length) ex = exSpell(rng.pick(words), rng); }
    if (ex) out.push(ex);
    if (!k.numbers && !k.phone && !k.conj && !k.clock && !k.calendar && !k.minimal && !k.spell) break;
  }
  return out.slice(0, Math.max(count, 2)).map((ex, i) => ({ ...ex, tags: Array.from(new Set([...(ex.tags || []), tag])), uid: 'mini-' + tag + '#' + i, nodeId: uptoNodeId }));
}

/** Mini-leçon: the card, then 6–8 targeted items. */
export function miniLesson(index, tag, uptoNodeId, seed = Date.now()) {
  const practice = conceptPractice(index, tag, uptoNodeId, seed, 7);
  return [{ ...exTeach(tag), uid: 'mini-' + tag + '#card', nodeId: uptoNodeId }, ...practice];
}

/** Concept tags that have a card and practice the learner can do at this point. */
export function teachableTags(index, uptoNodeId) {
  return Object.keys(CONCEPTS).filter(tag => reached(index, CONCEPTS[tag].after, uptoNodeId) && conceptPractice(index, tag, uptoNodeId, 1, 2).length >= 2);
}

/**
 * Boss checkpoint: 25 items — 40% this unit, 30% the unit's mistakes (or more unit items), 30% older units,
 * with the unit story's questions included. 3 hearts; pass at 80%.
 */
export function buildBoss(index, nodeId, seed = Date.now(), opts = {}) {
  const { store = null, speaking = true } = opts;
  const rng = makeRng(seed);
  const node = index.byId.get(nodeId);
  const unit = index.course.units.find(u => u.id === node.unitId);
  const size = MODES.boss.size;
  const unitPool = buildCheckpoint(index, nodeId, seed, { speaking: false });
  const unitItems = new Set(unit.nodes.flatMap(n => n.items || []));
  const known = index.introduced.get(nodeId) || new Set();
  const older = rng.shuffle([...known].filter(id => !unitItems.has(id)).map(id => index.items.get(id)).filter(Boolean));
  const mistakes = store ? mistakeQueue(store, key => key.startsWith('item:') && unitItems.has(key.slice(5))).map(k => index.items.get(k.slice(5))).filter(Boolean) : [];
  const story = unit.nodes.find(n => n.story);
  const storyQs = story ? rng.shuffle(story.story.qs).slice(0, 2).map(q => ({ type: 'story-q', fmt: 'story', itemIds: (q.uses || []).filter(id => known.has(id)), prompt: { ctx: story.story.lines.filter((_, i) => (q.lines || []).includes(i)), fr: q.q, label: 'Compréhension' }, options: rng.shuffle([{ text: q.ans, correct: true }, ...q.opts.map(o => ({ text: o, correct: false }))]), answerFr: q.ans })) : [];
  const nUnit = Math.round(size * 0.4); const nMist = Math.round(size * 0.3); const nOld = size - nUnit - nMist - storyQs.length - (speaking ? 1 : 0);
  const out = [];
  const seen = new Set();
  const push = ex => { if (!ex) return false; const k = ex.type + '|' + norm(ex.answerFr || ''); if (seen.has(k)) return false; seen.add(k); out.push(ex); return true; };
  const unitQueue = unitPool.slice();
  while (out.length < nUnit && unitQueue.length) push(unitQueue.shift());
  let m = 0;
  for (const item of mistakes) { if (m >= nMist) break; if (push(memoryExercise(index, nodeId, item, store['item:' + item.id], rng, 'mistake'))) m += 1; }
  const unitItemsList = rng.shuffle([...unitItems].map(id => index.items.get(id)).filter(Boolean));
  for (let i = 0; m < nMist && i < unitItemsList.length; i += 1) { if (push(memoryExercise(index, nodeId, unitItemsList[i], { box: 3 }, rng, 'review'))) m += 1; }
  let o = 0;
  for (const item of older) { if (o >= nOld) break; if (push(memoryExercise(index, nodeId, item, { box: 2 + (o % 2) }, rng, 'review'))) o += 1; }
  while (out.length < size - storyQs.length - (speaking ? 1 : 0) && unitQueue.length) push(unitQueue.shift());
  for (let i = 0; out.length < size - storyQs.length - (speaking ? 1 : 0) && i < unitItemsList.length; i += 1) push(memoryExercise(index, nodeId, unitItemsList[i], { box: 1 + (i % 3) }, rng, 'review'));
  const body = rng.shuffle(out);
  storyQs.forEach(q => body.push(q));
  if (speaking) {
    const sent = rng.pick(unit.nodes.flatMap(l => l.sentences || []));
    if (sent) body.splice(Math.max(1, body.length - 3), 0, { type: 'speak', fmt: 'speak', itemIds: sent.uses || [], prompt: { fr: sent.fr, text: sent.en, audio: sent.fr, label: 'Dites-le à voix haute' }, answerFr: sent.fr });
  }
  return body.slice(0, size).map((ex, i) => ({ ...ex, uid: nodeId + '#' + i, nodeId, checkpoint: true, noRequeue: true }));
}
