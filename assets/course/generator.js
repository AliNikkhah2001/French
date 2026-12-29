/** Builds lesson sessions, checkpoints and speed drills from the course content. Pure: no DOM, seeded randomness. */
import { norm, tokensOf, makeRng } from './text.js';
import { numberToFrench, phoneToFrench, formatPhone, priceToFrench, formatPrice, priceDigits } from './fr-numbers.js';
import { conjugate, subjectFor } from './conjugation.js';
import { timeInformal, timeOfficial, itIs, clockText, hText, dateToFrench, MONTHS, WEEKDAYS, weekdayIndex, daysInMonth } from './fr-time.js';
import { picOf } from '../media/item-pics.js';
import { applyVisualLesson } from '../media/visual-gen.js';

export const CAL_YEAR = 2027;
export const MINUTE_STEPS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export const SESSION_MAX = 20;
export const SESSION_MIN = 12;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const CONFUSABLE = { E: ['I', 'U', 'A'], I: ['E', 'Y', 'J'], G: ['J', 'Q', 'K'], J: ['G', 'I', 'Y'], U: ['O', 'E', 'Q'], R: ['A', 'H', 'L'], H: ['A', 'K', 'R'], Y: ['I', 'J', 'U'], A: ['E', 'R', 'H'], Q: ['K', 'U', 'G'], W: ['V', 'Y', 'X'], K: ['Q', 'C', 'H'], C: ['S', 'K', 'Ç'] };
const PERSON_SET = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'];

/* ---------------- Index ---------------- */

export function buildIndex(course) {
  const items = new Map();
  course.items.forEach(item => items.set(item.id, item));
  const nodes = [];
  course.units.forEach((unit, u) => {
    unit.nodes.forEach((node, n) => nodes.push({ ...node, unitId: unit.id, unitIndex: u, nodeIndex: n }));
  });
  const introduced = new Map();
  const numRanges = new Map();
  const verbs = new Map();
  const flags = new Map();
  let seen = new Set(); let ranges = []; let vs = new Set(); let fl = new Set();
  nodes.forEach(node => {
    if (node.kind === 'lesson' || node.kind === 'story') {
      (node.items || []).forEach(id => seen.add(id));
      if (node.numbers) ranges = ranges.concat([node.numbers]);
      (node.conj || []).forEach(v => vs.add(v));
      (node.unlocks || []).forEach(f => fl.add(f));
    }
    introduced.set(node.id, new Set(seen));
    numRanges.set(node.id, ranges.slice());
    verbs.set(node.id, new Set(vs));
    flags.set(node.id, new Set(fl));
  });
  return { course, items, nodes, introduced, numRanges, verbs, flags, byId: new Map(nodes.map(n => [n.id, n])) };
}

export function numbersKnown(index, nodeId) {
  const out = new Set();
  (index.numRanges.get(nodeId) || []).forEach(r => {
    if (r.list) r.list.forEach(n => out.add(n));
    else for (let n = r.from; n <= r.to; n += 1) out.add(n);
  });
  return [...out].sort((a, b) => a - b);
}

function unitOf(index, nodeId) {
  const node = index.byId.get(nodeId);
  return index.course.units.find(u => u.id === node.unitId);
}

/** Items introduced so far, preferring the same unit and kind for distractors. */
function distractorPool(index, nodeId, item) {
  const known = [...(index.introduced.get(nodeId) || [])].map(id => index.items.get(id)).filter(Boolean);
  const same = known.filter(other => other.id !== item.id && other.kind === item.kind && other.unit === item.unit);
  const kind = known.filter(other => other.id !== item.id && other.kind === item.kind);
  const any = known.filter(other => other.id !== item.id);
  return [same, kind, any];
}

function compatible(a, b) {
  if (a.id === b.id) return false;
  if (a.grp && a.grp === b.grp) return false;
  if (norm(a.en) === norm(b.en) || norm(a.fr) === norm(b.fr)) return false;
  const altsA = (a.alt || []).map(norm); const altsB = (b.alt || []).map(norm);
  if (altsA.includes(norm(b.fr)) || altsB.includes(norm(a.fr))) return false;
  return true;
}

function pickDistractors(index, nodeId, item, rng, count = 3) {
  const chosen = [];
  for (const tier of distractorPool(index, nodeId, item)) {
    for (const other of rng.shuffle(tier)) {
      if (chosen.length >= count) break;
      if (compatible(item, other) && chosen.every(c => compatible(c, other))) chosen.push(other);
    }
    if (chosen.length >= count) break;
  }
  return chosen;
}

/* ---------------- Exercise constructors ---------------- */

function opt(text, correct, extra = {}) { return { text, correct: Boolean(correct), ...extra }; }

export function exPickMeaning(index, nodeId, item, rng) {
  const ds = pickDistractors(index, nodeId, item, rng);
  if (ds.length < 2) return null;
  return { type: 'pick-meaning', fmt: 'see', itemIds: [item.id], prompt: { fr: item.fr, audio: item.say || item.fr, pic: picOf(item), itemId: item.id, label: 'Que veut dire…' }, options: rng.shuffle([opt(item.en, true), ...ds.map(d => opt(d.en, false))]), answerText: item.en, answerFr: item.fr, why: item.why };
}

export function exPickFrench(index, nodeId, item, rng) {
  const ds = pickDistractors(index, nodeId, item, rng);
  if (ds.length < 2) return null;
  return { type: 'pick-french', fmt: 'produce', itemIds: [item.id], prompt: { text: item.en, pic: picOf(item), itemId: item.id, label: 'Comment dit-on…' }, options: rng.shuffle([opt(item.fr, true, { audio: item.say || item.fr }), ...ds.map(d => opt(d.fr, false, { audio: d.say || d.fr }))]), answerFr: item.fr, why: item.why };
}

export function exListenPick(index, nodeId, item, rng) {
  const ds = pickDistractors(index, nodeId, item, rng);
  if (ds.length < 2) return null;
  return { type: 'listen-pick', fmt: 'listen', itemIds: [item.id], prompt: { audio: item.say || item.fr, label: 'Écoutez et choisissez' }, options: rng.shuffle([opt(item.fr, true), ...ds.map(d => opt(d.fr, false))]), answerFr: item.fr, why: item.why };
}

export function exPicture(index, nodeId, item, rng) {
  if (!picOf(item)) return exPickMeaning(index, nodeId, item, rng);
  const ds = pickDistractors(index, nodeId, item, rng).filter(d => picOf(d));
  if (ds.length < 2) return exPickMeaning(index, nodeId, item, rng);
  return { type: 'picture', fmt: 'see', itemIds: [item.id], prompt: { pic: picOf(item), itemId: item.id, label: 'Quel mot correspond à l’image ?' }, options: rng.shuffle([opt(item.fr, true, { audio: item.say || item.fr }), ...ds.map(d => opt(d.fr, false, { audio: d.say || d.fr }))]), answerFr: item.fr, why: item.why };
}

export function exMatch(items, rng, side = 'en') {
  const pairs = items.slice(0, 5).map(item => ({ id: item.id, left: item.fr, right: side === 'fem' ? item.fem : item.en, audio: item.say || item.fr }));
  if (pairs.length < 3) return null;
  return { type: 'match', fmt: 'match', itemIds: items.slice(0, 5).map(i => i.id), prompt: { label: side === 'fem' ? 'Masculin ↔ féminin' : 'Associez les paires' }, pairs: rng.shuffle(pairs) };
}

function sentenceDistractors(sentence, poolSentences, rng, count) {
  const accepted = new Set([sentence.fr, ...(sentence.alt || [])].flatMap(s => tokensOf(s)).map(norm));
  const explicit = (sentence.distract || []).filter(t => !accepted.has(norm(t)));
  const extra = rng.shuffle(poolSentences.flatMap(s => tokensOf(s.fr))).filter(t => !accepted.has(norm(t)) && !/^[A-ZÉÈ]/.test(t));
  const out = [];
  [...explicit, ...extra].forEach(t => { if (out.length < count && !out.some(o => norm(o) === norm(t))) out.push(t); });
  return out;
}

export function exBuild(sentence, poolSentences, rng, listen = false) {
  const answer = tokensOf(sentence.fr);
  const accept = [sentence.fr, ...(sentence.alt || [])].map(tokensOf);
  const distract = sentenceDistractors(sentence, poolSentences, rng, Math.min(4, Math.max(2, Math.ceil(answer.length / 2))));
  return {
    type: listen ? 'listen-build' : 'build', fmt: listen ? 'listen' : 'produce', itemIds: sentence.uses || [],
    prompt: listen ? { audio: sentence.fr, label: 'Écoutez et reconstruisez' } : { text: sentence.en, label: 'Traduisez' },
    tiles: rng.shuffle([...answer, ...distract]), answer, accept, answerFr: sentence.fr, why: sentence.why
  };
}

export function exGap(gap, rng) {
  return {
    type: 'gap', fmt: 'use', itemIds: gap.uses || [],
    prompt: { sit: gap.sit, ctx: gap.ctx, fr: gap.fr, text: gap.en, label: 'Complétez' },
    options: rng.shuffle([opt(gap.ans, true), ...gap.opts.map(o => opt(o, false))]),
    answerFr: gap.fr.replace('___', gap.ans).replace(/' /, "'"), why: gap.why, tags: gap.tags
  };
}

export function exReply(reply, rng, listen = false) {
  return {
    type: listen ? 'reply-listen' : 'reply', fmt: listen ? 'listen' : 'use', itemIds: reply.uses || [],
    prompt: { sit: reply.sit, ctx: reply.ctx, listen, label: 'Que répondez-vous ?' },
    options: rng.shuffle([opt(reply.ans, true, { audio: reply.ans }), ...reply.opts.map(o => opt(o, false, { audio: o }))]),
    answerFr: reply.ans, why: reply.why, tags: reply.tags
  };
}

export function exChoose(choice, rng) {
  return {
    type: 'choose', fmt: 'produce', itemIds: choice.uses || [],
    prompt: { text: choice.en, label: 'Choisissez la bonne phrase' },
    options: rng.shuffle([opt(choice.ans, true, { audio: choice.ans }), ...choice.opts.map(o => opt(o, false))]),
    answerFr: choice.ans, why: choice.why, tags: choice.tags
  };
}

export function exSort(sort, rng) {
  return { type: 'sort', fmt: 'use', itemIds: sort.uses || [], prompt: { text: sort.q, label: 'Classez' }, buckets: sort.buckets, cards: rng.shuffle(sort.cards).slice(0, 6), why: sort.why, tags: sort.tags };
}

export function exSpell(word, rng) {
  const letters = Array.from(word.word.toUpperCase());
  const extra = [];
  letters.forEach(l => (CONFUSABLE[l] || []).forEach(c => { if (!letters.includes(c) && !extra.includes(c)) extra.push(c); }));
  if (/[ÉÈÇ]/.test(word.word.toUpperCase())) ['E', 'É', 'È', 'C', 'Ç'].forEach(c => { if (!letters.includes(c) && !extra.includes(c)) extra.push(c); });
  const distract = rng.shuffle(extra).slice(0, 3);
  return { type: 'spell', fmt: 'spell', itemIds: word.uses || [], prompt: { audio: word.say || word.word, spellAudio: spellOut(word.word), text: word.en, label: 'Écoutez et épelez' }, tiles: rng.shuffle([...letters, ...distract]), answer: letters, answerFr: word.word + ' : ' + spellOut(word.word) };
}

export function spellOut(word) {
  return Array.from(word.toUpperCase()).map(ch => ch === 'É' ? 'E accent aigu' : ch === 'È' ? 'E accent grave' : ch === 'Ç' ? 'C cédille' : ch).join(', ');
}

export function exLetter(target, rng) {
  const options = [target, ...(CONFUSABLE[target] || rng.shuffle(LETTERS.filter(l => l !== target)).slice(0, 3))].slice(0, 4);
  return { type: 'listen-pick', fmt: 'listen', itemIds: ['letter:' + target], drillKey: 'letter:' + target, prompt: { audio: target, label: 'Quelle lettre ?' }, options: rng.shuffle(options.map(l => opt(l, l === target))), answerFr: target };
}

export function exKeypad(kind, value) {
  if (kind === 'num') return { type: 'keypad', fmt: 'listen', itemIds: ['num:' + value], drillKey: 'num:' + value, prompt: { audio: numberToFrench(value), label: 'Écoutez et tapez le nombre' }, answerDigits: String(value), answerFr: value + ' — ' + numberToFrench(value) };
  if (kind === 'age') return { type: 'keypad', fmt: 'listen', itemIds: ['num:' + value], drillKey: 'num:' + value, prompt: { audio: (value === 1 ? "J'ai un an." : "J'ai " + numberToFrench(value) + ' ans.'), label: 'Quel âge ?' }, answerDigits: String(value), answerFr: "J'ai " + numberToFrench(value) + ' ans. (' + value + ')' };
  if (kind === 'phone') return { type: 'keypad', fmt: 'listen', itemIds: ['phone'], drillKey: 'phone', prompt: { audio: 'Mon numéro, c’est le ' + phoneToFrench(value) + '.', label: 'Notez le numéro' }, answerDigits: String(value).replace(/\D/g, ''), answerFr: formatPhone(value) + ' — ' + phoneToFrench(value), groups: 2 };
  if (kind === 'price') return { type: 'keypad', fmt: 'listen', itemIds: ['price'], drillKey: 'price:' + value, prompt: { audio: 'Ça fait ' + priceToFrench(value) + '.', label: 'Combien ça coûte ?', unit: '€' }, answerDigits: priceDigits(value), answerFr: formatPrice(value) + ' — ' + priceToFrench(value), comma: true };
  return null;
}

export function exNumberWord(value, known, rng) {
  const near = known.filter(n => n !== value && (Math.abs(n - value) <= 12 || numberToFrench(n).split('-')[0] === numberToFrench(value).split('-')[0]));
  const pool = rng.shuffle(near.length >= 3 ? near : known.filter(n => n !== value)).slice(0, 3);
  if (pool.length < 2) return null;
  return { type: 'pick-french', fmt: 'produce', itemIds: ['num:' + value], drillKey: 'num:' + value, prompt: { text: String(value), big: true, label: 'Comment dit-on ce nombre ?' }, options: rng.shuffle([opt(numberToFrench(value), true, { audio: numberToFrench(value) }), ...pool.map(n => opt(numberToFrench(n), false, { audio: numberToFrench(n) }))]), answerFr: numberToFrench(value) };
}

export function exNumberListen(value, known, rng) {
  const near = known.filter(n => n !== value);
  const pool = rng.shuffle(near).sort((a, b) => Math.abs(a - value) - Math.abs(b - value)).slice(0, 6);
  const picks = rng.shuffle(pool).slice(0, 3);
  if (picks.length < 2) return null;
  return { type: 'listen-pick', fmt: 'listen', itemIds: ['num:' + value], drillKey: 'num:' + value, prompt: { audio: numberToFrench(value), label: 'Quel nombre entendez-vous ?' }, options: rng.shuffle([opt(String(value), true), ...picks.map(n => opt(String(n), false))]), answerFr: value + ' — ' + numberToFrench(value) };
}

export function exNumberMatch(values, rng) {
  const pairs = values.slice(0, 5).map(n => ({ id: 'num:' + n, left: numberToFrench(n), right: String(n), audio: numberToFrench(n) }));
  if (pairs.length < 3) return null;
  return { type: 'match', fmt: 'match', itemIds: pairs.map(p => p.id), prompt: { label: 'Associez les paires' }, pairs: rng.shuffle(pairs) };
}

export function exMinimal(pair, rng) {
  const target = rng.next() < 0.5 ? pair.a : pair.b;
  return { type: 'minimal', fmt: 'listen', itemIds: pair.uses || [], drillKey: 'min:' + pair.a + '/' + pair.b, prompt: { audio: target, label: 'Lequel entendez-vous ?' }, options: rng.shuffle([opt(pair.a, pair.a === target, { gloss: pair.enA }), opt(pair.b, pair.b === target, { gloss: pair.enB })]), answerFr: target };
}

const TENSE_LABEL = { present: 'Conjuguez', pc: 'Passé composé', imparfait: 'Imparfait', futur: 'Futur simple', cond: 'Conditionnel', pqp: 'Plus-que-parfait' };

export function exConj(verb, person, rng, itemIds = [], tense = 'present') {
  const right = conjugate(verb, person, tense);
  const all = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'].map(p => conjugate(verb, p, tense));
  const wrong = rng.shuffle(Array.from(new Set(all.filter(f => f !== right))));
  const subject = subjectFor(person, right);
  const shown = subject.endsWith("'") ? subject + '___' : subject + ' ___';
  const key = 'conj:' + verb + ':' + person + (tense && tense !== 'present' ? ':' + tense : '');
  return { type: 'conj', fmt: 'conj', itemIds: itemIds.length ? itemIds : ['conj:' + verb], drillKey: key, prompt: { fr: shown, text: verb, label: TENSE_LABEL[tense] || 'Conjuguez' }, options: rng.shuffle([opt(right, true), ...wrong.slice(0, 3).map(w => opt(w, false))]), answerFr: (subject.endsWith("'") ? subject + right : subject + ' ' + right) };
}

export function exSpeak(text, en, itemIds = []) {
  return { type: 'speak', fmt: 'speak', itemIds, prompt: { fr: text, text: en, audio: text, label: 'Dites-le à voix haute' }, answerFr: text };
}

/* ---------------- Clock and calendar (Phase 2) ---------------- */

export function exClock(h24, m, rng) {
  const words = timeInformal(h24, m);
  const h12 = (h24 % 12) || 12;
  return { type: 'clock', fmt: 'listen', itemIds: ['time'], drillKey: 'clock:' + h12 + ':' + m, time: true, prompt: { audio: itIs(words), label: 'Réglez l’horloge' }, answerH: h12, answerM: m, answerFr: itIs(words) + ' (' + clockText(h12, m) + ')' };
}

export function exTimeKeypad(h24, m) {
  return { type: 'keypad', fmt: 'listen', itemIds: ['time'], drillKey: 'time24:' + h24 + ':' + m, time: true, prompt: { audio: itIs(timeOfficial(h24, m)), label: 'Notez l’heure (24 h)' }, answerDigits: String(h24) + String(m).padStart(2, '0'), answerFr: hText(h24, m) + ' — ' + timeOfficial(h24, m) };
}

export function exTimeWords(h24, m, rng, official = false) {
  const say = official ? timeOfficial : timeInformal;
  const right = itIs(say(h24, m));
  const cands = [[(h24 + 23) % 24, m], [(h24 + 1) % 24, m], [h24, (m + 30) % 60], [h24, (m + 15) % 60], [(h24 + 2) % 24, (m + 45) % 60]];
  const seen = new Set([right]);
  const wrong = [];
  rng.shuffle(cands.slice(0, 2)).concat(cands.slice(2)).forEach(([h, mm]) => { const t = itIs(say(h, mm)); if (!seen.has(t) && wrong.length < 3) { seen.add(t); wrong.push(t); } });
  if (wrong.length < 2) return null;
  const shown = official ? hText(h24, m) : clockText((h24 % 12) || 12, m);
  return { type: 'pick-french', fmt: 'produce', itemIds: ['time'], drillKey: 'tw:' + (official ? 'o' : 'i') + ':' + h24 + ':' + m, time: true, prompt: { text: shown, big: true, label: official ? 'Heure officielle : comment dit-on… ?' : 'Comment dit-on cette heure ?' }, options: rng.shuffle([opt(right, true, { audio: right }), ...wrong.map(w => opt(w, false, { audio: w }))]), answerFr: right };
}

export function spokenDate(day, month, weekday = false) {
  if (!weekday) return dateToFrench(day, month);
  const wd = WEEKDAYS[weekdayIndex(CAL_YEAR, month, day)];
  return 'le ' + wd + ' ' + (day === 1 ? 'premier' : numberToFrench(day)) + ' ' + MONTHS[month];
}

export function exCalendar(day, month, rng, weekday = false) {
  const spoken = spokenDate(day, month, weekday);
  return { type: 'calendar', fmt: 'listen', itemIds: ['date'], drillKey: 'cal:' + day + ':' + month, prompt: { audio: spoken, label: 'Touchez la date' }, year: CAL_YEAR, month, answerDay: day, answerFr: spoken + ' (' + day + '/' + (month + 1) + ')' };
}

export function exDateWords(day, month, rng) {
  const right = dateToFrench(day, month);
  const max = daysInMonth(CAL_YEAR, month);
  const pool = [];
  if (day === 1) pool.push('le un ' + MONTHS[month]);
  [day + 10 <= max ? day + 10 : day - 10, day < max ? day + 1 : day - 1, day > 12 ? day - 10 : day + 2].forEach(d => { if (d >= 1 && d <= max && d !== day) pool.push(dateToFrench(d, month)); });
  pool.push(dateToFrench(Math.min(day, 28), (month + 1) % 12));
  const wrong = Array.from(new Set(pool.filter(t => t !== right))).slice(0, 3);
  if (wrong.length < 2) return null;
  return { type: 'pick-french', fmt: 'produce', itemIds: ['date'], drillKey: 'dw:' + day + ':' + month, prompt: { text: day + '/' + (month + 1), big: true, label: 'Comment dit-on cette date ?' }, options: rng.shuffle([opt(right, true, { audio: right }), ...wrong.map(w => opt(w, false, { audio: w }))]), answerFr: right };
}

/* ---------------- Variant for re-queued mistakes (always a different format) ---------------- */

export function variantOf(ex, index, nodeId, rng) {
  const item = ex.itemIds?.length === 1 ? index.items.get(ex.itemIds[0]) : null;
  let next = null;
  if (item) {
    if (ex.type === 'pick-meaning' || ex.type === 'picture' || ex.type === 'pic-choice' || ex.type === 'scene') next = exListenPick(index, nodeId, item, rng);
    else if (ex.type === 'listen-pick') next = exPickFrench(index, nodeId, item, rng);
    else if (ex.type === 'pick-french') next = exPickMeaning(index, nodeId, item, rng);
  }
  if (!next && ex.type === 'build') next = { ...ex, type: 'listen-build', fmt: 'listen', prompt: { audio: ex.answerFr, label: 'Écoutez et reconstruisez' }, tiles: rng.shuffle(ex.tiles) };
  if (!next && ex.type === 'listen-build') next = { ...ex, type: 'build', fmt: 'produce', prompt: { text: ex.sourceEn || ex.prompt.text || '', label: 'Traduisez' }, tiles: rng.shuffle(ex.tiles) };
  if (!next && ex.type === 'gap') {
    const full = ex.answerFr;
    next = { type: 'listen-build', fmt: 'listen', itemIds: ex.itemIds, prompt: { audio: full, label: 'Écoutez et reconstruisez' }, tiles: rng.shuffle(tokensOf(full)), answer: tokensOf(full), accept: [tokensOf(full)], answerFr: full, why: ex.why };
  }
  if (!next && ex.type === 'reply') next = { ...ex, type: 'reply-listen', fmt: 'listen', prompt: { ...ex.prompt, listen: true }, options: rng.shuffle(ex.options) };
  if (!next && ex.type === 'keypad' && ex.itemIds[0]?.startsWith('num:')) {
    const n = Number(ex.itemIds[0].slice(4));
    next = exNumberWord(n, numbersKnown(index, nodeId), rng);
  }
  if (!next && ex.type === 'conj') next = { ...ex, options: rng.shuffle(ex.options), prompt: { ...ex.prompt, audioAfter: true } };
  if (!next && ex.type === 'clock') next = exTimeWords(ex.answerH, ex.answerM, rng);
  if (!next && ex.type === 'calendar') next = exDateWords(ex.answerDay, ex.month, rng);
  if (!next && ex.type === 'match') {
    const ids = ex.itemIds || [];
    const its = ids.map(id => index.items.get(id)).filter(Boolean);
    if (its.length) next = exListenPick(index, nodeId, rng.pick(its), rng);
    else if (ids.length && ids[0].startsWith('num:')) next = exNumberWord(Number(rng.pick(ids).slice(4)), numbersKnown(index, nodeId), rng);
  }
  if (!next && ['choose', 'minimal', 'reply-listen', 'story-q', 'pick-meaning', 'picture', 'pic-choice', 'scene', 'listen-pick', 'pick-french'].includes(ex.type) && ex.answerFr && tokensOf(ex.answerFr).length >= 2) {
    const full = ex.answerFr; const toks = tokensOf(full);
    next = { type: 'listen-build', fmt: 'listen', itemIds: ex.itemIds || [], prompt: { audio: full, label: 'Écoutez et reconstruisez' }, tiles: rng.shuffle(toks), answer: toks, accept: [toks], answerFr: full, why: ex.why };
  }
  if (!next) next = { ...ex, prompt: { ...ex.prompt, label: 'Encore une fois' }, options: ex.options ? rng.shuffle(ex.options) : ex.options, tiles: ex.tiles ? rng.shuffle(ex.tiles) : ex.tiles };
  next.requeued = true;
  next.sourceEn = ex.sourceEn || (ex.type === 'build' ? ex.prompt.text : undefined);
  return next;
}

/* ---------------- Lessons ---------------- */

function earlierItems(index, nodeId, lesson) {
  const here = new Set(lesson.items || []);
  return [...(index.introduced.get(nodeId) || [])].filter(id => !here.has(id)).map(id => index.items.get(id)).filter(Boolean);
}

function covers(ex, uncovered) { return (ex.itemIds || []).filter(id => uncovered.has(id)).length; }

export function buildLesson(index, nodeId, seed = Date.now(), opts = {}) {
  const lesson = index.byId.get(nodeId);
  const rng = makeRng(seed);
  const speaking = opts.speaking !== false;
  const items = (lesson.items || []).map(id => index.items.get(id)).filter(Boolean);
  const unitSentences = index.course.units.find(u => u.id === lesson.unitId).nodes.flatMap(n => n.sentences || []);
  const intro = []; const matches = []; const practice = [];

  // A: first meeting, with sound or picture
  items.forEach((item, i) => {
    const ex = (picOf(item) && i % 2 === 0) ? exPicture(index, nodeId, item, rng) : (i % 3 === 2 ? exListenPick(index, nodeId, item, rng) : exPickMeaning(index, nodeId, item, rng));
    if (ex) intro.push(ex);
  });
  // B: matching
  for (let i = 0; i < items.length; i += 5) {
    const chunk = items.slice(i, i + 5);
    if (chunk.length < 3 && items.length >= 3) chunk.unshift(...items.slice(0, 3 - chunk.length));
    const ex = exMatch(chunk, rng, lesson.matchSide || 'en');
    if (ex) matches.push(ex);
  }
  // C: use in context
  const candidates = [];
  (lesson.gaps || []).forEach(g => candidates.push(exGap(g, rng)));
  (lesson.sentences || []).forEach((s, i) => candidates.push(exBuild(s, unitSentences, rng, i % 3 === 2)));
  (lesson.replies || []).forEach(r => candidates.push(exReply(r, rng)));
  (lesson.chooses || []).forEach(c => candidates.push(exChoose(c, rng)));
  (lesson.sorts || []).forEach(s => candidates.push(exSort(s, rng)));
  (lesson.spell || []).forEach(w => candidates.push(exSpell(w, rng)));
  (lesson.minimal || []).forEach(p => candidates.push(exMinimal(p, rng)));
  (lesson.letters || []).forEach(l => candidates.push(exLetter(l, rng)));
  (lesson.conj || []).forEach(verb => {
    const map = lesson.conjItems?.[verb] || {};
    const tense = lesson.conjTense || 'present';
    rng.shuffle(PERSON_SET).slice(0, 3).forEach(p => candidates.push(exConj(verb, p, rng, map[p] ? [map[p]] : [], tense)));
  });
  if (lesson.numbers) {
    const known = numbersKnown(index, nodeId);
    const fresh = lesson.numbers.list || Array.from({ length: lesson.numbers.to - lesson.numbers.from + 1 }, (_, k) => lesson.numbers.from + k);
    const sample = rng.shuffle(fresh).slice(0, 10);
    sample.forEach((n, k) => {
      const ex = k % 2 === 0 ? exNumberListen(n, known, rng) : exNumberWord(n, known, rng);
      if (ex) intro.push(ex);
    });
    const m = exNumberMatch(rng.shuffle(sample).slice(0, 5), rng);
    if (m) matches.push(m);
    rng.shuffle(sample).slice(0, 4).forEach(n => candidates.push(exKeypad(lesson.numbers.age ? 'age' : 'num', n)));
  }
  (lesson.keypads || []).forEach(k => candidates.push(exKeypad(k.kind, k.value)));
  (lesson.clocks || []).forEach((t, k) => candidates.push(k % 2 ? exTimeWords(t.h, t.m, rng) : exClock(t.h, t.m, rng)));
  (lesson.times24 || []).forEach((t, k) => candidates.push(k % 2 ? exTimeWords(t.h, t.m, rng, true) : exTimeKeypad(t.h, t.m)));
  (lesson.dates || []).forEach((d, k) => candidates.push(k % 2 ? exDateWords(d.d, d.m, rng) : exCalendar(d.d, d.m, rng, d.wd)));

  const uncovered = new Set(items.map(i => i.id));
  const pool = candidates.filter(Boolean);
  const budget = Math.max(SESSION_MIN, SESSION_MAX - (lesson.story ? 1 + lesson.story.qs.length : 0));
  let room = budget - intro.length - matches.length - (speaking ? 1 : 0);
  // greedy: cover each new item in context first
  while (room > 0 && pool.length) {
    pool.sort((a, b) => covers(b, uncovered) - covers(a, uncovered));
    const best = covers(pool[0], uncovered) > 0 ? pool.shift() : pool.splice(rng.int(pool.length), 1)[0];
    best.itemIds.forEach(id => uncovered.delete(id));
    practice.push(best);
    room -= 1;
  }
  // review from earlier lessons
  const earlier = rng.shuffle(earlierItems(index, nodeId, lesson));
  const reviewTarget = Math.max(0, Math.min(3, budget - intro.length - matches.length - practice.length - (speaking ? 1 : 0)));
  const review = [];
  for (const item of earlier) {
    if (review.length >= reviewTarget) break;
    const ex = rng.next() < 0.5 ? exListenPick(index, nodeId, item, rng) : exPickMeaning(index, nodeId, item, rng);
    if (ex) { ex.review = true; review.push(ex); }
  }
  const half = Math.ceil(intro.length / 2);
  const out = [...intro.slice(0, half), ...(matches[0] ? [matches[0]] : []), ...intro.slice(half), ...matches.slice(1), ...rng.shuffle([...practice, ...review])];
  if (speaking) {
    const say = lesson.speak?.length ? rng.pick(lesson.speak) : (lesson.sentences?.[0]?.fr || items[0]?.fr);
    const sentence = (lesson.sentences || []).find(s => s.fr === say);
    const item = items.find(i => i.fr === say);
    if (say) out.splice(Math.max(out.length - 2, 1), 0, exSpeak(say, sentence?.en || item?.en || '', sentence?.uses || (item ? [item.id] : [])));
  }
  if (lesson.story) {
    out.push({ type: 'story-read', fmt: 'story', itemIds: [], prompt: { label: lesson.story.title }, lines: lesson.story.lines });
    lesson.story.qs.forEach(q => out.push({ type: 'story-q', fmt: 'story', itemIds: q.uses || [], prompt: { ctx: lesson.story.lines.filter((_, i) => (q.lines || []).includes(i)), fr: q.q, label: 'Compréhension' }, options: rng.shuffle([opt(q.ans, true), ...q.opts.map(o => opt(o, false))]), answerFr: q.ans }));
  }
  return applyVisualLesson(out, index, nodeId, items, rng).map((ex, i) => ({ ...ex, uid: nodeId + '#' + i, nodeId }));
}

/* ---------------- Checkpoints ---------------- */

export function buildCheckpoint(index, nodeId, seed = Date.now(), opts = {}) {
  const node = index.byId.get(nodeId);
  const unit = index.course.units.find(u => u.id === node.unitId);
  const rng = makeRng(seed);
  const lessons = unit.nodes.filter(n => n.kind === 'lesson' || n.kind === 'story');
  const items = lessons.flatMap(l => l.items || []).map(id => index.items.get(id)).filter(Boolean);
  const out = [];
  rng.shuffle(items).slice(0, 6).forEach((item, i) => {
    const maker = [exListenPick, exPickFrench, exPickMeaning][i % 3];
    const ex = maker(index, nodeId, item, rng); if (ex) out.push(ex);
  });
  const ctx = [];
  lessons.forEach(l => {
    (l.gaps || []).forEach(g => ctx.push(() => exGap(g, rng)));
    (l.sentences || []).forEach(s => ctx.push(() => exBuild(s, lessons.flatMap(x => x.sentences || []), rng, rng.next() < 0.4)));
    (l.replies || []).forEach(r => ctx.push(() => exReply(r, rng)));
    (l.chooses || []).forEach(c => ctx.push(() => exChoose(c, rng)));
    (l.conj || []).forEach(v => ctx.push(() => exConj(v, rng.pick(PERSON_SET), rng, [], l.conjTense || 'present')));
    (l.clocks || []).forEach(t => ctx.push(() => exClock(t.h, t.m, rng)));
    (l.times24 || []).forEach(t => ctx.push(() => exTimeKeypad(t.h, t.m)));
    (l.dates || []).forEach(d => ctx.push(() => exCalendar(d.d, d.m, rng, d.wd)));
  });
  const known = numbersKnown(index, nodeId);
  if (unit.numberCheck && known.length) {
    rng.shuffle(known.filter(n => n >= unit.numberCheck.from && n <= unit.numberCheck.to)).slice(0, 4).forEach(n => ctx.push(() => exKeypad('num', n)));
    ctx.push(() => exKeypad('phone', randomPhone(rng)));
    ctx.push(() => exKeypad('price', randomPrice(rng)));
  }
  rng.shuffle(ctx).slice(0, 13).forEach(make => { const ex = make(); if (ex) out.push(ex); });
  if (opts.speaking !== false) {
    const sent = rng.pick(lessons.flatMap(l => l.sentences || []));
    if (sent) out.push(exSpeak(sent.fr, sent.en, sent.uses || []));
  }
  return rng.shuffle(out).slice(0, 20).map((ex, i) => ({ ...ex, uid: nodeId + '#' + i, nodeId, checkpoint: true }));
}

export function randomPhone(rng) {
  const head = rng.pick(['06', '07', '09']);
  let s = head;
  for (let i = 0; i < 4; i += 1) s += String(rng.int(100)).padStart(2, '0');
  return s;
}

export function randomPrice(rng) {
  const euros = rng.int(60) + 1;
  const cents = rng.pick([0, 0, 50, 20, 80, 90, 10, 30]);
  return euros * 100 + cents;
}

/* ---------------- Speed drills ---------------- */

export function drillDomains(course) { return course.drills; }

/** Every drill exercise carries drillKey (SRS key). 'seed' controls order; 'focus' lists keys that are due. */
export function buildDrill(index, domainId, uptoNodeId, seed = Date.now(), count = 40) {
  const course = index.course;
  const domain = course.drills.find(d => d.id === domainId);
  const rng = makeRng(seed);
  const out = [];
  const known = numbersKnown(index, uptoNodeId);
  const introduced = index.introduced.get(uptoNodeId) || new Set();
  const itemsOf = ids => ids.map(id => index.items.get(id)).filter(it => it && introduced.has(it.id));
  for (let i = 0; i < count; i += 1) {
    let ex = null;
    const f = i % 3;
    if (domain.kind === 'numbers') {
      const pool = known.filter(n => n >= domain.from && n <= domain.to);
      if (!pool.length) break;
      const n = rng.pick(pool);
      ex = f === 0 ? exKeypad('num', n) : f === 1 ? exNumberListen(n, pool, rng) : exNumberWord(n, pool, rng);
      if (i % 7 === 6) ex = exNumberMatch(rng.shuffle(pool).slice(0, 5), rng);
    } else if (domain.kind === 'phone') {
      ex = rng.next() < 0.5 ? exKeypad('phone', randomPhone(rng)) : exKeypad('price', randomPrice(rng));
    } else if (domain.kind === 'conj') {
      const verbs = domain.verbs.filter(v => (index.verbs.get(uptoNodeId) || new Set()).has(v));
      if (!verbs.length) break;
      ex = exConj(rng.pick(verbs), rng.pick(PERSON_SET), rng, [], domain.tense || 'present');
    } else if (domain.kind === 'letters') {
      ex = f === 2 ? exSpell(rng.pick(domain.words), rng) : exLetter(rng.pick(domain.letters), rng);
    } else if (domain.kind === 'items') {
      const pool = itemsOf(domain.items);
      if (pool.length < 4) break;
      const item = rng.pick(pool);
      ex = f === 0 ? exListenPick(index, uptoNodeId, item, rng) : f === 1 ? exPickFrench(index, uptoNodeId, item, rng) : exPickMeaning(index, uptoNodeId, item, rng);
      if (i % 6 === 5) ex = exMatch(rng.shuffle(pool).slice(0, 5), rng, domain.matchSide || 'en');
      if (ex && !ex.drillKey) ex.drillKey = 'item:' + item.id;
    } else if (domain.kind === 'clock' || (domain.kind === 'datetime' && i % 2 === 0)) {
      const h = rng.int(24); const m = rng.pick(MINUTE_STEPS);
      if (domain.official) ex = f === 0 ? exTimeKeypad(h, m) : exTimeWords(h, m, rng, true);
      else ex = f === 1 ? exTimeWords(h, m, rng) : (domain.kind === 'datetime' && f === 2 ? exTimeKeypad(h, m) : exClock(h, m, rng));
    } else if (domain.kind === 'dates' || domain.kind === 'datetime') {
      const mo = rng.int(12); const d = 1 + rng.int(daysInMonth(CAL_YEAR, mo));
      ex = f === 1 ? exDateWords(d, mo, rng) : exCalendar(d, mo, rng, f === 2);
    } else if (domain.kind === 'gaps') {
      const g = rng.pick(domain.gaps);
      ex = exGap(g, rng);
      ex.drillKey = 'gap:' + norm(g.fr);
    } else if (domain.kind === 'choose') {
      const c = rng.pick(domain.chooses);
      ex = exChoose(c, rng);
      ex.drillKey = 'choose:' + norm(c.ans);
    }
    if (ex) out.push({ ...ex, drillKey: ex.drillKey || (ex.type + ':' + norm(ex.answerFr || ex.prompt.text || String(i))), uid: domainId + '#' + i, drill: domainId });
  }
  return out;
}

