/**
 * Fast-answer practice hub. Combinatorial questions from curated French pools.
 * Original sentences (no textbook text). Numbers, times and dates use the shared rule modules.
 * Every question is tap-only: options, a match, a clock, or a calendar. No TTS-only prompts.
 */
import { numberToFrench } from './fr-numbers.js';
import { forms, withSubject, negative } from './conjugation.js';
import { timeInformal, timeOfficial, itIs, dateToFrench, MONTHS, MONTHS_EN, WEEKDAYS, WEEKDAYS_EN, weekdayIndex, daysInMonth } from './fr-time.js';
import { makeRng, norm } from './text.js';

const CAL_YEAR = 2027;
const MINUTES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export const AGGREGATE_SECONDS = [30, 60, 90, 120];
export const PER_QUESTION_SECONDS = [5, 10, 15];
export const DEFAULT_AGGREGATE = 60;

export const HUB_CATEGORIES = [
  { id: 'all', fr: 'Tout mélanger', en: 'Mix all', emoji: '🎲' },
  { id: 'combo', fr: 'Situations mixtes', en: 'Mixed combos', emoji: '🧩' },
  { id: 'colors', fr: 'Couleurs', en: 'Colours', emoji: '🎨' },
  { id: 'gender', fr: 'Masculin / féminin', en: 'Gender', emoji: '♀️' },
  { id: 'conj', fr: 'Conjugaison', en: 'Conjugation', emoji: '🔤' },
  { id: 'grammar', fr: 'Grammaire', en: 'Grammar', emoji: '📘' },
  { id: 'clock', fr: 'L’heure', en: 'Clock', emoji: '🕐' },
  { id: 'calendar', fr: 'Dates et calendrier', en: 'Calendar', emoji: '📅' },
  { id: 'numbers', fr: 'Nombres', en: 'Numbers', emoji: '🔢' },
  { id: 'n20', fr: 'Nombres 1 à 20', en: 'Numbers 1–20', emoji: '🔟' },
  { id: 'clothes', fr: 'Vêtements', en: 'Clothes', emoji: '👕' },
  { id: 'shop', fr: 'Shopping', en: 'Shopping', emoji: '🛍️' },
  { id: 'body', fr: 'Le corps', en: 'Body', emoji: '🖐️' },
  { id: 'places', fr: 'Lieux', en: 'Places', emoji: '📍' },
  { id: 'jobs', fr: 'Métiers', en: 'Jobs', emoji: '💼' },
  { id: 'adj', fr: 'Adjectifs', en: 'Adjectives', emoji: '✨' },
  { id: 'weather', fr: 'Météo', en: 'Weather', emoji: '🌤️' },
  { id: 'compare', fr: 'Comparaisons', en: 'Comparisons', emoji: '⚖️' },
  { id: 'food', fr: 'Nourriture', en: 'Food and drink', emoji: '🍎' },
  { id: 'family', fr: 'Famille', en: 'Family', emoji: '👨‍👩‍👧' },
  { id: 'animals', fr: 'Animaux', en: 'Animals', emoji: '🐶' },
  { id: 'countries', fr: 'Pays', en: 'Countries', emoji: '🌍' },
  { id: 'objects', fr: 'Objets', en: 'Objects', emoji: '📦' },
  { id: 'words', fr: 'Mots du quotidien', en: 'Daily words', emoji: '💬' },
  { id: 'verbs', fr: 'Verbes fréquents', en: 'Common verbs', emoji: '⚡' }
];

const FAMILIES = [];

function seedOf(key) {
  let h = 2166136261;
  const s = String(key);
  for (let i = 0; i < s.length; i += 1) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function decode(dims, i) {
  const vals = new Array(dims.length);
  let n = i;
  for (let k = dims.length - 1; k >= 0; k -= 1) { vals[k] = n % dims[k]; n = Math.floor(n / dims[k]); }
  return vals;
}
function encode(vals, dims) {
  let n = 0;
  for (let k = 0; k < dims.length; k += 1) n = n * dims[k] + vals[k];
  return n;
}
function uniqOptions(correct, wrongs) {
  const seen = new Set([norm(correct)]);
  const options = [{ text: correct, correct: true }];
  for (const w of wrongs) {
    const t = String(w ?? '');
    const n = norm(t);
    if (!t || seen.has(n)) continue;
    seen.add(n);
    options.push({ text: t, correct: false });
    if (options.length >= 4) break;
  }
  return options;
}
function nearInts(n, lo, hi) {
  const out = [];
  for (const d of [1, -1, 2, -2, 10, -10, 3, 5, -5, 4]) {
    const x = n + d;
    if (x >= lo && x <= hi && x !== n && !out.includes(x)) out.push(x);
    if (out.length >= 3) break;
  }
  return out;
}
function pack(partial, poolKey, format) {
  const q = {
    type: partial.type || 'choose',
    fmt: 'hub',
    format: partial.format || format,
    itemIds: [],
    tags: partial.tags || [],
    prompt: partial.prompt,
    answerFr: partial.answerFr,
    en: partial.en,
    why: partial.why,
    conceptTitle: partial.conceptTitle,
    conceptRule: partial.conceptRule,
    poolKey,
    family: partial.family
  };
  if (partial.options) q.options = makeRng(seedOf(poolKey)).shuffle(partial.options);
  if (partial.pairs) q.pairs = partial.pairs;
  if (partial.answerH != null) { q.answerH = partial.answerH; q.answerM = partial.answerM; }
  if (partial.answerDay != null) { q.answerDay = partial.answerDay; q.month = partial.month; q.year = partial.year; }
  return q;
}
function addRadix(spec) {
  const count = spec.dims.reduce((a, b) => a * b, 1);
  FAMILIES.push({
    id: spec.id, cats: spec.cats, band: spec.band || '', format: spec.format, dims: spec.dims, count,
    build(i) {
      const vals = decode(spec.dims, i);
      const made = spec.make(vals);
      made.family = spec.id;
      return pack(made, spec.id + ':' + vals.join(':'), spec.format);
    }
  });
}
function addList(spec) {
  FAMILIES.push({
    id: spec.id, cats: spec.cats, band: spec.band || '', format: spec.format, count: spec.items.length,
    build(i) {
      const made = spec.make(spec.items[i], i);
      made.family = spec.id;
      return pack(made, spec.id + ':' + i, spec.format);
    }
  });
}
function choice(fields, correct, wrongs) {
  return { ...fields, type: fields.type || 'choose', options: uniqOptions(correct, wrongs), answerFr: fields.answerFr || correct };
}

/* ---------------- shared pools ---------------- */

const COLORS = [
  { id: 'rouge', m: 'rouge', f: 'rouge', mp: 'rouges', fp: 'rouges', en: 'red', emoji: '🔴' },
  { id: 'bleu', m: 'bleu', f: 'bleue', mp: 'bleus', fp: 'bleues', en: 'blue', emoji: '🔵' },
  { id: 'vert', m: 'vert', f: 'verte', mp: 'verts', fp: 'vertes', en: 'green', emoji: '🟢' },
  { id: 'jaune', m: 'jaune', f: 'jaune', mp: 'jaunes', fp: 'jaunes', en: 'yellow', emoji: '🟡' },
  { id: 'noir', m: 'noir', f: 'noire', mp: 'noirs', fp: 'noires', en: 'black', emoji: '⚫' },
  { id: 'blanc', m: 'blanc', f: 'blanche', mp: 'blancs', fp: 'blanches', en: 'white', emoji: '⚪' },
  { id: 'rose', m: 'rose', f: 'rose', mp: 'roses', fp: 'roses', en: 'pink', emoji: '🌸' },
  { id: 'violet', m: 'violet', f: 'violette', mp: 'violets', fp: 'violettes', en: 'purple', emoji: '🟣' },
  { id: 'gris', m: 'gris', f: 'grise', mp: 'gris', fp: 'grises', en: 'grey', emoji: '🩶' },
  { id: 'marron', m: 'marron', f: 'marron', mp: 'marron', fp: 'marron', en: 'brown', emoji: '🟤', inv: true },
  { id: 'orange', m: 'orange', f: 'orange', mp: 'orange', fp: 'orange', en: 'orange', emoji: '🟠', inv: true },
  { id: 'beige', m: 'beige', f: 'beige', mp: 'beige', fp: 'beige', en: 'beige', emoji: '🧥', inv: true }
];
function colorForm(color, gender, plural) {
  if (color.inv) return color.m;
  if (plural) return gender === 'f' || gender === 'p' ? color.fp : color.mp;
  return gender === 'f' ? color.f : color.m;
}
function wrongColor(color, gender) {
  const right = colorForm(color, gender, false);
  if (!color.inv && color.m !== color.f) return gender === 'f' ? color.m : color.f;
  if (!color.inv && color.mp !== right) return color.mp;
  return color.m + 's';
}
const COLOUR_NOUNS = [
  { fr: 'pantalon', g: 'm', en: 'trousers' }, { fr: 'pull', g: 'm', en: 'sweater' }, { fr: 'manteau', g: 'm', en: 'coat' },
  { fr: 'sac', g: 'm', en: 'bag' }, { fr: 'chapeau', g: 'm', en: 'hat' }, { fr: 'tee-shirt', g: 'm', en: 't-shirt' },
  { fr: 'jean', g: 'm', en: 'pair of jeans' }, { fr: 'blouson', g: 'm', en: 'jacket' },
  { fr: 'robe', g: 'f', en: 'dress' }, { fr: 'chemise', g: 'f', en: 'shirt' }, { fr: 'jupe', g: 'f', en: 'skirt' },
  { fr: 'veste', g: 'f', en: 'jacket' }, { fr: 'écharpe', g: 'f', en: 'scarf' }, { fr: 'casquette', g: 'f', en: 'cap' },
  { fr: 'cravate', g: 'f', en: 'tie' }, { fr: 'ceinture', g: 'f', en: 'belt' }
];
function artUn(g) { return g === 'f' ? 'une' : g === 'p' ? 'des' : 'un'; }
function artLe(g, vowel) { return g === 'f' ? 'la' : g === 'p' ? 'les' : vowel ? "l'" : 'le'; }

const CLOTHES = [
  { fr: 'robe', g: 'f', en: 'dress' }, { fr: 'jupe', g: 'f', en: 'skirt' }, { fr: 'chemise', g: 'f', en: 'shirt' },
  { fr: 'veste', g: 'f', en: 'jacket' }, { fr: 'écharpe', g: 'f', en: 'scarf' }, { fr: 'casquette', g: 'f', en: 'cap' },
  { fr: 'cravate', g: 'f', en: 'tie' }, { fr: 'ceinture', g: 'f', en: 'belt' },
  { fr: 'pantalon', g: 'm', en: 'trousers' }, { fr: 'pull', g: 'm', en: 'sweater' }, { fr: 'manteau', g: 'm', en: 'coat' },
  { fr: 'jean', g: 'm', en: 'pair of jeans' }, { fr: 'blouson', g: 'm', en: 'jacket' }, { fr: 'short', g: 'm', en: 'shorts' },
  { fr: 'tee-shirt', g: 'm', en: 't-shirt' }, { fr: 'chapeau', g: 'm', en: 'hat' }
];
const SHOES = [
  { fr: 'chaussures', g: 'p', en: 'shoes' }, { fr: 'baskets', g: 'p', en: 'trainers' }
];
const CLOTH_SIZES = [36, 38, 40, 42, 44, 46];
const SHOE_SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
const PRICES = [15, 20, 25, 30, 40, 50, 60, 75];
const SHOE_PRICES = [25, 35, 45, 55, 70, 90];

const EXTRA_FORMS = {
  devoir: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
  savoir: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
  voir: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
  dire: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
  partir: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
  finir: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'],
  sortir: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'],
  lire: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
  écrire: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
  boire: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent']
};
const VERBS = [
  ['être', 'to be'], ['avoir', 'to have'], ['aller', 'to go'], ['faire', 'to do'], ['prendre', 'to take'],
  ['mettre', 'to put'], ['venir', 'to come'], ['vouloir', 'to want'], ['pouvoir', 'to be able to'],
  ['devoir', 'to have to'], ['savoir', 'to know (a fact)'], ['voir', 'to see'], ['dire', 'to say'],
  ['partir', 'to leave'], ['finir', 'to finish'], ['sortir', 'to go out'], ['lire', 'to read'],
  ['écrire', 'to write'], ['boire', 'to drink'], ['parler', 'to speak'], ['aimer', 'to like'],
  ['habiter', 'to live'], ['manger', 'to eat'], ['appeler', 'to call'], ['acheter', 'to buy'],
  ['commencer', 'to start'], ['préférer', 'to prefer'], ['écouter', 'to listen'], ['donner', 'to give'],
  ['trouver', 'to find'], ['se lever', 'to get up'], ["s'habiller", 'to get dressed']
];
const PERSONS = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'];
const PSLOT = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
function presentForms(verb) {
  if (EXTRA_FORMS[verb]) return EXTRA_FORMS[verb];
  return forms(verb);
}
function negativePhrase(person, form) {
  if (form.startsWith("m'") || form.startsWith("t'") || form.startsWith("s'")) return person + ' ne ' + form + ' pas';
  return negative(person, form);
}
function nearFuture(person, verb) {
  const slot = PSLOT[person];
  const aller = withSubject(person, forms('aller')[slot]);
  if (verb.startsWith('se ') || verb.startsWith("s'")) {
    const stem = verb.startsWith("s'") ? verb.slice(2) : verb.slice(3);
    const reflex = { je: 'me', tu: 'te', il: 'se', elle: 'se', nous: 'nous', vous: 'vous', ils: 'se', elles: 'se' }[person];
    const bit = (/^[aeiouhâàéèêîïôûù]/i.test(stem) && reflex.length === 2) ? reflex[0] + "'" + stem : reflex + ' ' + stem;
    return aller + ' ' + bit;
  }
  return aller + ' ' + verb;
}

const AVOIR_PC = [
  ['parler', 'parlé', 'spoke'], ['manger', 'mangé', 'ate'], ['finir', 'fini', 'finished'],
  ['prendre', 'pris', 'took'], ['faire', 'fait', 'did'], ['voir', 'vu', 'saw'],
  ['boire', 'bu', 'drank'], ['dire', 'dit', 'said'], ['lire', 'lu', 'read'], ['écrire', 'écrit', 'wrote']
];
const AVOIR_SUBJ = [
  ["j'ai", 'I'], ['tu as', 'you'], ['il a', 'he'], ['elle a', 'she'],
  ['nous avons', 'we'], ['vous avez', 'you (polite)'], ['ils ont', 'they'], ['elles ont', 'they (women)']
];
const ETRE_PC = [['aller', 'allé', 'went'], ['venir', 'venu', 'came'], ['partir', 'parti', 'left'], ['sortir', 'sorti', 'went out'], ['arriver', 'arrivé', 'arrived']];
const ETRE_SUBJ = [
  ['je suis', 'm', 'I (Marc)'], ['je suis', 'f', 'I (Léa)'], ['tu es', 'm', 'you (Marc)'], ['tu es', 'f', 'you (Léa)'],
  ['il est', 'm', 'he'], ['elle est', 'f', 'she'], ['ils sont', 'mp', 'they (men)'], ['elles sont', 'fp', 'they (women)']
];
function participle(stem, g) {
  if (g === 'f') return stem + 'e';
  if (g === 'mp') return stem + 's';
  if (g === 'fp') return stem + 'es';
  return stem;
}

/* ---------------- numbers 1–20 ---------------- */

const MISSPELL = ['unn', 'deuse', 'troi', 'quattre', 'cink', 'siss', 'sett', 'uit', 'neufe', 'disse', 'onse', 'douz', 'treise', 'quatorz', 'quinse', 'seise', 'dixsept', 'dis-huit', 'dixneuf', 'ving'];
const EMOJI_SETS = [['⭐', 'stars'], ['🍎', 'apples'], ['🐱', 'cats'], ['🔵', 'blue dots'], ['🍞', 'loaves'], ['🔑', 'keys']];

function frameOf(id, n) {
  const w = numberToFrench(n);
  const one = n === 1;
  if (id === 'age') return { fr: one ? 'Il a un an.' : `Il a ${w} ans.`, en: `He is ${n}.`, why: one ? 'One year is « un an » (no s). Age uses avoir.' : 'Age uses avoir: il a … ans. Never « il est … ans ».' };
  if (id === 'price') return { fr: one ? 'C’est un euro.' : `C’est ${w} euros.`, en: `It costs ${n} euro${one ? '' : 's'}.`, why: one ? '1 euro: un euro, no s.' : 'Two or more: euros, with an s.' };
  if (id === 'cents') return { fr: one ? 'C’est un euro cinquante.' : `C’est ${w} euros cinquante.`, en: `It costs ${n}.50 euros.`, why: 'Cents are said after euros: vingt euros cinquante = 20.50 €.' };
  if (id === 'people') return { fr: one ? 'Il y a une personne.' : `Il y a ${w} personnes.`, en: `There ${one ? 'is' : 'are'} ${n} ${one ? 'person' : 'people'}.`, why: 'personne is feminine: une personne, deux personnes.' };
  if (id === 'minutes') return { fr: one ? 'Dans une minute.' : `Dans ${w} minutes.`, en: `In ${n} minute${one ? '' : 's'}.`, why: 'minute is feminine: une minute.' };
  if (id === 'hours') return { fr: one ? 'Pendant une heure.' : `Pendant ${w} heures.`, en: `For ${n} hour${one ? '' : 's'}.`, why: 'heure is feminine: une heure, deux heures.' };
  if (id === 'days') return { fr: one ? 'Pendant un jour.' : `Pendant ${w} jours.`, en: `For ${n} day${one ? '' : 's'}.`, why: 'jour takes un, then jours with an s.' };
  if (id === 'croissants') return { fr: one ? 'Je prends un croissant.' : `Je prends ${w} croissants.`, en: `I'll have ${n} croissant${one ? '' : 's'}.`, why: 'un croissant, then croissants.' };
  if (id === 'tickets') return { fr: one ? 'Deux places ? Non, un billet.' : `Je voudrais ${w} billets.`, en: one ? 'I want 1 ticket.' : `I would like ${n} tickets.`, why: 'un billet, des billets — the number is a cardinal.' };
  if (id === 'books') return { fr: one ? 'Il y a un livre.' : `Il y a ${w} livres.`, en: `There ${one ? 'is' : 'are'} ${n} book${one ? '' : 's'}.`, why: 'livre is masculine: un livre.' };
  if (id === 'coffees') return { fr: one ? 'Un café, s’il vous plaît.' : `${w[0].toUpperCase() + w.slice(1)} cafés, s’il vous plaît.`, en: `${n} coffee${one ? '' : 's'}, please.`, why: 'Ordering: un café, deux cafés.' };
  if (id === 'students') return { fr: one ? 'Il y a un étudiant.' : `Il y a ${w} étudiants.`, en: `There ${one ? 'is' : 'are'} ${n} student${one ? '' : 's'}.`, why: 'étudiant is masculine here: un étudiant.' };
  if (id === 'photos') return { fr: one ? 'J’ai une photo.' : `J’ai ${w} photos.`, en: `I have ${n} photo${one ? '' : 's'}.`, why: 'photo is feminine: une photo.' };
  if (id === 'messages') return { fr: one ? 'Tu as un message.' : `Tu as ${w} messages.`, en: `You have ${n} message${one ? '' : 's'}.`, why: 'un message, des messages.' };
  if (id === 'kilos') return { fr: one ? 'Je voudrais un kilo.' : `Je voudrais ${w} kilos.`, en: `I would like ${n} kilo${one ? '' : 's'}.`, why: 'un kilo, deux kilos.' };
  if (id === 'times') return { fr: one ? 'Encore une fois.' : `Encore ${w} fois.`, en: `${n} more time${one ? '' : 's'}.`, why: 'une fois, deux fois. fois does not take an s.' };
  if (id === 'page') return { fr: `Page ${w}.`, en: `Page ${n}.`, why: 'Say the page as a cardinal: page vingt, not page vingtième.' };
  if (id === 'bus') return { fr: `Le bus numéro ${w}.`, en: `Bus number ${n}.`, why: 'A route number is a cardinal after numéro.' };
  if (id === 'room') return { fr: `La salle ${w}.`, en: `Room ${n}.`, why: 'Room numbers are cardinals: la salle douze.' };
  if (id === 'table') return { fr: `La table ${w}.`, en: `Table ${n}.`, why: 'Table numbers are cardinals.' };
  if (id === 'class') return { fr: `La classe numéro ${w}.`, en: `Class number ${n}.`, why: 'numéro + a cardinal.' };
  if (id === 'exercise') return { fr: `L’exercice ${w}.`, en: `Exercise ${n}.`, why: 'exercice is masculine: l’exercice trois.' };
  if (id === 'percent') return { fr: `${w[0].toUpperCase() + w.slice(1)} pour cent.`, en: `${n} percent.`, why: 'pour cent stays singular: vingt pour cent.' };
  if (id === 'apples') return { fr: one ? 'Une pomme.' : `${w[0].toUpperCase() + w.slice(1)} pommes.`, en: `${n} apple${one ? '' : 's'}.`, why: 'pomme is feminine: une pomme, deux pommes.' };
  return null;
}
const FRAME_IDS = ['age', 'price', 'cents', 'people', 'minutes', 'hours', 'days', 'croissants', 'tickets', 'books', 'coffees', 'students', 'photos', 'messages', 'kilos', 'times', 'page', 'bus', 'room', 'table', 'class', 'exercise', 'percent', 'apples'];

const ADDS = [];
for (let a = 1; a <= 19; a += 1) for (let b = 1; b <= 20 - a; b += 1) ADDS.push([a, b]);
const SUBS = [];
for (let a = 2; a <= 20; a += 1) for (let b = 1; b <= a - 1; b += 1) SUBS.push([a, b]);
const CMPS = [];
for (let i = 1; i <= 20; i += 1) for (let j = i + 1; j <= 20; j += 1) CMPS.push([i, j]);
const MULS = [];
for (let a = 2; a <= 10; a += 1) for (let b = 2; b <= 10; b += 1) if (a * b <= 20) MULS.push([a, b]);

function numberChoice(n, en, why, conceptRule) {
  const correct = numberToFrench(n);
  const wrongs = nearInts(n, 0, 20).map(numberToFrench);
  return choice({
    prompt: { text: en, label: 'Comment dit-on… ?' },
    en, why, answerFr: correct,
    tags: ['num-phone-price'],
    conceptTitle: 'Numbers 1–20',
    conceptRule: conceptRule || 'Cardinals 1–20: seize, dix-sept, dix-huit, dix-neuf, vingt. Hyphen in 17–19.'
  }, correct, wrongs);
}

addList({
  id: 'n20-say', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  items: Array.from({ length: 20 }, (_, i) => i + 1),
  make(n) { return numberChoice(n, `How do you say the number ${n}?`, `${n} is « ${numberToFrench(n)} ».`); }
});
addList({
  id: 'n20-read', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  items: Array.from({ length: 20 }, (_, i) => i + 1),
  make(n) {
    const fr = numberToFrench(n);
    const wrongs = nearInts(n, 0, 20).map(String);
    return choice({
      prompt: { fr, label: 'Quel nombre ?', pic: '🔢' },
      en: `What number is « ${fr} »?`,
      why: `« ${fr} » is ${n}.`,
      answerFr: String(n),
      tags: ['num-phone-price'],
      conceptTitle: 'Numbers 1–20',
      conceptRule: 'Read the French cardinal, then tap the digits.'
    }, String(n), wrongs);
  }
});
addRadix({
  id: 'n20-emoji', cats: ['numbers', 'n20'], band: 'n20', format: 'emoji',
  dims: [20, EMOJI_SETS.length],
  make([ni, ei]) {
    const n = ni + 1;
    const [emoji, name] = EMOJI_SETS[ei];
    const pic = emoji.repeat(n);
    return numberChoice(n, `How many ${name}? ${pic}`, `There are ${n} ${name}: « ${numberToFrench(n)} ».`, 'Count, then say the cardinal.');
  }
});
addRadix({
  id: 'n20-frame', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  dims: [FRAME_IDS.length, 20],
  make([fi, ni]) {
    const n = ni + 1;
    const id = FRAME_IDS[fi];
    const right = frameOf(id, n);
    const wrongs = nearInts(n, 1, 20).map(k => frameOf(id, k).fr);
    return choice({
      prompt: { text: right.en, label: 'Choisissez la bonne phrase' },
      en: right.en, why: right.why, answerFr: right.fr,
      tags: ['num-phone-price'],
      conceptTitle: 'Numbers in a sentence',
      conceptRule: 'Agreement: un an / une heure / une fois, then a plural s when the noun takes one. fois and pour cent stay without an extra s.'
    }, right.fr, wrongs);
  }
});
addList({
  id: 'n20-add', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  items: ADDS,
  make([a, b]) {
    const s = a + b;
    return numberChoice(s, `What is ${a} + ${b}?`, `${a} + ${b} = ${s}, « ${numberToFrench(s)} ».`, 'Add, then say the sum in French.');
  }
});
addList({
  id: 'n20-sub', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  items: SUBS,
  make([a, b]) {
    const s = a - b;
    return numberChoice(s, `What is ${a} − ${b}?`, `${a} − ${b} = ${s}, « ${numberToFrench(s)} ».`, 'Subtract, then say the result.');
  }
});
addList({
  id: 'n20-mul', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  items: MULS,
  make([a, b]) {
    const s = a * b;
    return numberChoice(s, `What is ${a} × ${b}?`, `${a} × ${b} = ${s}, « ${numberToFrench(s)} ».`, 'Multiply, then say the result.');
  }
});
addList({
  id: 'n20-cmp', cats: ['numbers', 'n20'], band: 'n20', format: 'choice',
  items: CMPS,
  make([i, j]) {
    const big = numberToFrench(j);
    const small = numberToFrench(i);
    return choice({
      prompt: { text: `Which number is bigger, ${i} or ${j}?`, label: 'Le plus grand' },
      en: `Which is bigger, ${i} or ${j}?`,
      why: `${j} is bigger than ${i}: « ${big} » est plus grand que « ${small} ».`,
      answerFr: big,
      tags: ['comparatif'],
      conceptTitle: 'Comparing numbers',
      conceptRule: 'plus grand que = bigger than.'
    }, big, [small, numberToFrench(Math.max(1, j - 2)), numberToFrench(Math.min(20, j + 1))]);
  }
});
addList({
  id: 'n20-intrus', cats: ['numbers', 'n20'], band: 'n20', format: 'intrus',
  items: Array.from({ length: 20 }, (_, i) => i + 1),
  make(n) {
    const bad = MISSPELL[n - 1];
    const good = nearInts(n, 1, 20).slice(0, 3).map(numberToFrench);
    if (!good.includes(numberToFrench(n))) good[0] = numberToFrench(n);
    return choice({
      type: 'choose',
      prompt: { text: 'Which word is NOT a real French number?', label: 'Choisissez l’intrus' },
      en: `Find the misspelling. ${n} is « ${numberToFrench(n)} », not « ${bad} ».`,
      why: `« ${bad} » is not a number. ${n} is spelt « ${numberToFrench(n)} ».`,
      answerFr: `Intrus : « ${bad} ». Forme correcte : « ${numberToFrench(n)} ».`,
      tags: ['spelling'],
      conceptTitle: 'Spelling the numbers',
      conceptRule: '17–19 take a hyphen: dix-sept, dix-huit, dix-neuf. vingt has no t at the end until 80 (quatre-vingts).'
    }, bad, good);
  }
});

/* ---------------- numbers beyond 20, phones, plates, prices ---------------- */

function pairFrench(n) {
  const s = String(n).padStart(2, '0');
  if (s[0] === '0') return 'zéro ' + numberToFrench(Number(s[1]));
  return numberToFrench(n);
}
const ORDS = ['1re', '2e', '3e', '4e'];
addRadix({
  id: 'phone-pair', cats: ['numbers'], format: 'choice',
  dims: [2, 4, 100],
  make([pi, slot, pair]) {
    const prefix = pi === 0 ? '06' : '07';
    const digits = String(pair).padStart(2, '0');
    const said = pairFrench(pair);
    const wrongs = [pair + 1, pair + 10, pair + 23].map(x => String((x + 100) % 100).padStart(2, '0')).filter(x => x !== digits);
    return choice({
      prompt: { text: `A French mobile starts with ${prefix}. Pair ${slot + 1} is « ${said} ». Which digits?`, label: 'Numéro de portable' },
      en: `In a ${prefix} number, pair ${slot + 1} (« ${said} ») is ${digits}.`,
      why: `Phone numbers are said in pairs. « ${said} » is ${digits}. 06 and 07 are the mobile prefixes.`,
      answerFr: digits,
      tags: ['num-phone-price'],
      conceptTitle: 'Phone numbers',
      conceptRule: 'Say a French mobile in pairs: zéro six, douze, trente-quatre… A leading 0 in a pair is « zéro ».'
    }, digits, wrongs);
  }
});

addRadix({
  id: 'plate', cats: ['numbers'], format: 'choice',
  dims: [250, 2],
  make([ni, dir]) {
    const n = ni + 1;
    const plate = 'AB-' + String(n).padStart(3, '0') + '-CD';
    const fr = numberToFrench(n);
    if (dir === 0) {
      return choice({
        prompt: { text: `Plate ${plate}. How do you say ${n}?`, label: 'Plaque', big: false },
        en: `Say the number ${n} on plate ${plate}.`,
        why: `${plate} shows ${n}, « ${fr} ». You do not read the padding zero as a word of its own.`,
        answerFr: fr,
        tags: ['num-phone-price'],
        conceptTitle: 'Numbers on a plate',
        conceptRule: 'Say the whole number: 80 is quatre-vingts, 21 is vingt et un.'
      }, fr, nearInts(n, 1, 250).map(numberToFrench));
    }
    const plates = [plate, ...nearInts(n, 1, 250).map(k => 'AB-' + String(k).padStart(3, '0') + '-CD')];
    return choice({
      prompt: { fr, text: `Which plate shows « ${fr} »?`, label: 'Plaque' },
      en: `« ${fr} » is ${n}. Tap that plate.`,
      why: `« ${fr} » = ${n}, written ${String(n).padStart(3, '0')} on the plate.`,
      answerFr: plate,
      tags: ['num-phone-price'],
      conceptTitle: 'Numbers on a plate',
      conceptRule: 'The middle of a French plate is a three-digit number.'
    }, plate, plates.slice(1));
  }
});

addRadix({
  id: 'price-21', cats: ['numbers'], format: 'choice',
  dims: [80, 2, 2],
  make([ni, cents, dir]) {
    const euros = ni + 21;
    const fr = cents ? (euros === 1 ? 'un euro cinquante' : numberToFrench(euros) + ' euros cinquante') : (euros === 1 ? 'un euro' : numberToFrench(euros) + ' euros');
    const tag = cents ? euros + ',50 €' : euros + ' €';
    const en = cents ? `The price is ${euros}.50 euros.` : `The price is ${euros} euros.`;
    if (dir === 0) {
      return choice({
        prompt: { text: tag + ' — how do you say it?', label: 'Le prix' },
        en, why: `${tag} is « ${fr} ».`, answerFr: fr,
        tags: ['num-phone-price'],
        conceptTitle: 'Prices',
        conceptRule: 'un euro (no s). From 2: euros. 50 cents is cinquante after the euros.'
      }, fr, nearInts(euros, 1, 100).map(k => (cents ? numberToFrench(k) + ' euros cinquante' : (k === 1 ? 'un euro' : numberToFrench(k) + ' euros'))));
    }
    return choice({
      prompt: { fr, text: `What is the price tag for « ${fr} »?`, label: 'Le prix' },
      en: `« ${fr} » on a tag.`,
      why: `« ${fr} » is ${tag}.`,
      answerFr: tag,
      tags: ['num-phone-price'],
      conceptTitle: 'Prices',
      conceptRule: 'The tag uses a comma in French: 3,50 €. Here the choices are the euro amounts.'
    }, tag, nearInts(euros, 1, 100).map(k => cents ? k + ',50 €' : k + ' €'));
  }
});

const BIG_SUMS = [];
for (let a = 10; a <= 50; a += 1) for (let b = 10; b <= 50; b += 1) if (a + b >= 21 && a + b <= 100) BIG_SUMS.push([a, b]);
addList({
  id: 'sum-100', cats: ['numbers'], format: 'choice',
  items: BIG_SUMS,
  make([a, b]) {
    const s = a + b;
    const fr = numberToFrench(s);
    return choice({
      prompt: { text: `What is ${a} + ${b}?`, label: 'Calcul' },
      en: `What is ${a} plus ${b}? The sum is ${s}.`,
      why: `${a} plus ${b} is ${s}, « ${fr} ».`,
      answerFr: fr,
      tags: ['num-70-99'],
      conceptTitle: 'Numbers to 100',
      conceptRule: '70 is soixante-dix, 80 is quatre-vingts, 90 is quatre-vingt-dix. 21 is vingt et un.'
    }, fr, nearInts(s, 0, 100).map(numberToFrench));
  }
});

addList({
  id: 'age-21', cats: ['numbers'], format: 'choice',
  items: Array.from({ length: 79 }, (_, i) => i + 21),
  make(n) {
    const fr = `Elle a ${numberToFrench(n)} ans.`;
    return choice({
      prompt: { text: `She is ${n}.`, label: 'L’âge' },
      en: `She is ${n} years old.`,
      why: `Age uses avoir: elle a ${numberToFrench(n)} ans.`,
      answerFr: fr,
      tags: ['etre-avoir'],
      conceptTitle: 'être ou avoir ?',
      conceptRule: 'Age uses avoir. Never « elle est 30 ans ».'
    }, fr, nearInts(n, 1, 99).map(k => `Elle a ${numberToFrench(k)} ans.`).concat(['Elle est ' + numberToFrench(n) + ' ans.']));
  }
});

/* ---------------- clock and calendar ---------------- */

addRadix({
  id: 'clock-face', cats: ['clock'], format: 'clock',
  dims: [12, 12, 2],
  make([hi, mi, mode]) {
    const h = hi + 1;
    const m = MINUTES[mi];
    const words = itIs(timeInformal(h, m));
    const stamp = h + ':' + String(m).padStart(2, '0');
    const en = `It's ${stamp}.`;
    if (mode === 0) {
      return {
        type: 'clock',
        format: 'clock',
        prompt: { fr: words, text: en, label: 'Réglez l’horloge' },
        answerH: h, answerM: m, answerFr: words + ' (' + stamp + ')',
        en, why: `${stamp} in everyday French is « ${words} ».`,
        tags: ['time-telling'],
        conceptTitle: 'Dire l’heure',
        conceptRule: 'et quart, et demie (heure is feminine). moins le quart takes the next hour. midi et demi, minuit et demi.'
      };
    }
    const wrongTimes = [[h % 12 + 1, m], [h, (m + 15) % 60], [h, (m + 30) % 60]];
    const wrongs = wrongTimes.map(([hh, mm]) => itIs(timeInformal(hh === 0 ? 12 : hh, mm)));
    return choice({
      type: 'clock-read',
      format: 'clock-read',
      prompt: { text: 'What time is on the clock?', label: 'Quelle heure est-ce ?' },
      answerH: h, answerM: m, answerFr: words + ' (' + stamp + ')',
      en, why: `The clock shows ${stamp}: « ${words} ».`,
      tags: ['time-telling'],
      conceptTitle: 'Dire l’heure',
      conceptRule: 'Short hand = hour, long hand = minutes. 7:45 is huit heures moins le quart.'
    }, words, wrongs);
  }
});
addRadix({
  id: 'clock-24', cats: ['clock', 'numbers'], format: 'choice',
  dims: [24, 12],
  make([h, mi]) {
    const m = MINUTES[mi];
    const words = itIs(timeOfficial(h, m));
    const shown = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    const wrongs = [[(h + 1) % 24, m], [h, (m + 15) % 60], [(h + 12) % 24, m]].map(([hh, mm]) => itIs(timeOfficial(hh, mm)));
    return choice({
      prompt: { text: shown, big: true, label: 'Heure officielle' },
      en: `Official time ${shown}.`,
      why: `${shown} is « ${words} ». Heure is feminine: vingt et une heures.`,
      answerFr: words,
      tags: ['time-telling'],
      conceptTitle: 'L’heure officielle',
      conceptRule: '24-hour time: no et quart. 00:00 is zéro heure, 12:00 is douze heures (midi is the everyday word).'
    }, words, wrongs);
  }
});

addRadix({
  id: 'cal-tap', cats: ['calendar'], format: 'calendar',
  dims: [28, 12],
  make([di, month]) {
    const day = di + 1;
    const spoken = dateToFrench(day, month);
    const wd = WEEKDAYS[weekdayIndex(CAL_YEAR, month, day)];
    return {
      type: 'calendar',
      prompt: { fr: spoken, text: `Tap ${day} ${MONTHS_EN[month]} ${CAL_YEAR}.`, label: 'Touchez la date' },
      year: CAL_YEAR, month, answerDay: day,
      answerFr: spoken + ' (' + day + ' ' + MONTHS[month] + ')',
      en: `${day} ${MONTHS_EN[month]} ${CAL_YEAR}, a ${WEEKDAYS_EN[weekdayIndex(CAL_YEAR, month, day)]}.`,
      why: `${spoken} is ${day} ${MONTHS_EN[month]}. In ${CAL_YEAR} that ${MONTHS[month]} ${day} is a ${wd}.`,
      tags: ['dates'],
      conceptTitle: 'La date',
      conceptRule: 'Only the 1st uses premier. After that, a cardinal: le deux mars. Months are not capitalised.'
    };
  }
});
addRadix({
  id: 'cal-weekday', cats: ['calendar'], format: 'choice',
  dims: [28, 12],
  make([di, month]) {
    const day = di + 1;
    const idx = weekdayIndex(CAL_YEAR, month, day);
    const wd = WEEKDAYS[idx];
    const wrongs = [1, 2, 3].map(k => WEEKDAYS[(idx + k) % 7]);
    return choice({
      prompt: { text: `What day of the week is ${day} ${MONTHS_EN[month]} ${CAL_YEAR}?`, label: 'Quel jour ?' },
      en: `${day} ${MONTHS_EN[month]} ${CAL_YEAR} is a ${WEEKDAYS_EN[idx]}.`,
      why: `In the 2027 calendar used here, ${day} ${MONTHS[month]} is a ${wd}.`,
      answerFr: wd,
      tags: ['dates'],
      conceptTitle: 'Les jours',
      conceptRule: 'The week starts on lundi. Days and months are not capitalised.'
    }, wd, wrongs);
  }
});

const SEASON_OF = [
  { fr: 'hiver', en: 'winter', prep: 'en' }, { fr: 'hiver', en: 'winter', prep: 'en' },
  { fr: 'printemps', en: 'spring', prep: 'au' }, { fr: 'printemps', en: 'spring', prep: 'au' }, { fr: 'printemps', en: 'spring', prep: 'au' },
  { fr: 'été', en: 'summer', prep: 'en' }, { fr: 'été', en: 'summer', prep: 'en' }, { fr: 'été', en: 'summer', prep: 'en' },
  { fr: 'automne', en: 'autumn', prep: 'en' }, { fr: 'automne', en: 'autumn', prep: 'en' }, { fr: 'automne', en: 'autumn', prep: 'en' },
  { fr: 'hiver', en: 'winter', prep: 'en' }
];
addList({
  id: 'month-season', cats: ['calendar', 'weather'], format: 'choice',
  items: MONTHS.map((fr, i) => ({ fr, en: MONTHS_EN[i], i })),
  make(month) {
    const s = SEASON_OF[month.i];
    return choice({
      prompt: { text: `${month.en} is in which season?`, label: 'La saison' },
      en: `${month.en} is in ${s.en}.`,
      why: `${month.fr} is in ${s.en}: ${s.prep} ${s.fr}.`,
      answerFr: s.fr,
      tags: ['seasons'],
      conceptTitle: 'Les saisons',
      conceptRule: 'au printemps. en été, en automne, en hiver.'
    }, s.fr, ['printemps', 'été', 'automne', 'hiver'].filter(x => x !== s.fr));
  }
});
addList({
  id: 'days-en', cats: ['calendar', 'words'], format: 'choice',
  items: WEEKDAYS.map((fr, i) => ({ fr, en: WEEKDAYS_EN[i], i })),
  make(d) {
    const next = WEEKDAYS[(d.i + 1) % 7];
    return choice({
      prompt: { text: `How do you say ${d.en}? And which day comes after? Tap ${d.en}.`, label: 'Les jours' },
      en: `${d.en} is ${d.fr}. The next day is ${WEEKDAYS_EN[(d.i + 1) % 7]}.`,
      why: `${d.en} = ${d.fr}. The day after is ${next}. Days are not capitalised.`,
      answerFr: d.fr,
      tags: ['dates'],
      conceptTitle: 'Les jours',
      conceptRule: 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. No capital letter.'
    }, d.fr, WEEKDAYS.filter(x => x !== d.fr));
  }
});
addList({
  id: 'day-after', cats: ['calendar'], format: 'choice',
  items: WEEKDAYS.map((fr, i) => ({ fr, i })),
  make(d) {
    const next = WEEKDAYS[(d.i + 1) % 7];
    return choice({
      prompt: { fr: d.fr, text: `What day comes after ${d.fr}?`, label: 'Le jour d’après' },
      en: `The day after ${d.fr} is ${next}.`,
      why: `After ${d.fr} comes ${next}. Sunday (dimanche) is followed by lundi.`,
      answerFr: next,
      tags: ['dates'],
      conceptTitle: 'La semaine',
      conceptRule: 'The French week starts on lundi and ends on dimanche.'
    }, next, WEEKDAYS.filter(x => x !== next).slice(0, 3));
  }
});

/* ---------------- colours, clothes, shopping, combos ---------------- */

addRadix({
  id: 'color-agree', cats: ['colors', 'clothes', 'adj'], format: 'choice',
  dims: [COLOUR_NOUNS.length, COLORS.length],
  make([ni, ci]) {
    const noun = COLOUR_NOUNS[ni];
    const color = COLORS[ci];
    const right = colorForm(color, noun.g, false);
    const wrongs = [wrongColor(color, noun.g), color.mp, color.fp, color.m === right ? color.f : color.m];
    return choice({
      type: 'gap',
      prompt: { fr: `${artUn(noun.g)} ${noun.fr} ___`, text: `A ${color.en} ${noun.en}.`, label: 'Accord de la couleur', pic: color.emoji },
      en: `A ${color.en} ${noun.en}: ${artUn(noun.g)} ${noun.fr} ${right}.`,
      why: color.inv ? `${color.en} (${color.m}) does not change.` : `${noun.fr} is ${noun.g === 'f' ? 'feminine' : 'masculine'}, so ${color.en} is « ${right} ».`,
      answerFr: `${artUn(noun.g)} ${noun.fr} ${right}`,
      tags: ['adj-colour-agreement'],
      conceptTitle: 'Colour agreement',
      conceptRule: 'Most colours agree: bleu / bleue / bleus / bleues. marron, orange and beige do not change.'
    }, right, wrongs);
  }
});
addRadix({
  id: 'color-intrus', cats: ['colors', 'adj'], format: 'intrus',
  dims: [COLOUR_NOUNS.length, COLORS.length],
  make([ni, ci]) {
    const noun = COLOUR_NOUNS[ni];
    const color = COLORS[ci];
    const bad = `${artUn(noun.g)} ${noun.fr} ${wrongColor(color, noun.g)}`;
    const goods = [0, 1, 2].map(k => {
      const n2 = COLOUR_NOUNS[(ni + 1 + k) % COLOUR_NOUNS.length];
      const c2 = COLORS[(ci + 3 + k) % COLORS.length];
      return `${artUn(n2.g)} ${n2.fr} ${colorForm(c2, n2.g, false)}`;
    });
    const rightForm = colorForm(color, noun.g, false);
    return choice({
      prompt: { text: 'Which phrase has a wrong colour agreement?', label: 'Choisissez l’intrus', pic: color.emoji },
      en: `The mistake is « ${bad} ». It should be « ${artUn(noun.g)} ${noun.fr} ${rightForm} ».`,
      why: color.inv
        ? `${color.m} never takes an s or an e. Say « ${artUn(noun.g)} ${noun.fr} ${color.m} ».`
        : `« ${wrongColor(color, noun.g)} » does not agree with ${noun.fr}. The right form is « ${rightForm} ».`,
      answerFr: `Intrus : « ${bad} ». On dit « ${artUn(noun.g)} ${noun.fr} ${rightForm} ».`,
      tags: ['adj-colour-agreement'],
      conceptTitle: 'Colour agreement',
      conceptRule: 'The colour agrees with the noun, except marron, orange and beige.'
    }, bad, goods);
  }
});
addList({
  id: 'color-name', cats: ['colors'], format: 'emoji',
  items: COLORS,
  make(color) {
    return choice({
      prompt: { pic: color.emoji, text: `What colour is ${color.emoji}?`, label: 'La couleur' },
      en: `${color.emoji} is ${color.en}, « ${color.m} ».`,
      why: `${color.en} is « ${color.m} »${color.inv ? ', and it does not change.' : ''}.`,
      answerFr: color.m,
      tags: ['adj-colour-agreement'],
      conceptTitle: 'Colours',
      conceptRule: 'Learn the colour with a noun so the agreement is visible: un sac bleu, une robe bleue.'
    }, color.m, COLORS.filter(c => c.id !== color.id).map(c => c.m));
  }
});

function clothPhrase(item, color, plural) {
  const g = item.g === 'p' ? 'f' : item.g;
  const form = colorForm(color, g, plural || item.g === 'p');
  return { form, line: `${artUn(item.g)} ${item.fr} ${form}` };
}
addRadix({
  id: 'shop', cats: ['shop', 'combo', 'clothes'], format: 'shop',
  dims: [CLOTHES.length, CLOTH_SIZES.length, COLORS.length, PRICES.length, 4],
  make([ii, si, ci, pi, focus]) {
    const item = CLOTHES[ii];
    const size = CLOTH_SIZES[si];
    const color = COLORS[ci];
    const price = PRICES[pi];
    const other = COLORS[(ci + 1) % COLORS.length];
    const otherPrice = Math.max(10, price - 5);
    const mine = clothPhrase(item, color, false);
    const theirs = colorForm(other, item.g, false);
    const det = item.g === 'f' ? 'La' : 'Le';
    const cher = item.g === 'f' ? 'chère' : 'cher';
    const ctx = [
      { s: 'Vendeur', fr: 'Bonjour ! Je peux vous aider ?' },
      { s: 'Client', fr: `Je voudrais ${mine.line}, en taille ${size}.` },
      { s: 'Vendeur', fr: `${det} ${item.fr} ${mine.form} est à ${price} euros. ${det} ${item.fr} ${theirs} est à ${otherPrice} euros.` }
    ];
    const cheaper = `${det} ${item.fr} ${theirs} est moins ${cher}.`;
    let correct; let en; let why; let wrongs; let label;
    if (focus === 0) {
      label = 'La taille'; correct = 'du ' + size;
      en = `The customer wants a ${color.en} ${item.en} in size ${size}.`;
      why = `The client says « en taille ${size} », which shops call « du ${size} ».`;
      wrongs = CLOTH_SIZES.filter(s => s !== size).slice(0, 3).map(s => 'du ' + s);
    } else if (focus === 1) {
      label = 'La couleur'; correct = mine.form;
      en = `The ${item.en} is ${color.en}. The adjective must agree.`;
      why = `${item.fr} is ${item.g === 'f' ? 'feminine' : 'masculine'}: ${color.en} → « ${mine.form} ».`;
      wrongs = [wrongColor(color, item.g), colorForm(other, item.g, false), color.mp];
    } else if (focus === 2) {
      label = 'Le prix'; correct = price + ' euros';
      en = `The ${color.en} ${item.en} costs ${price} euros.`;
      why = `The vendor says the ${mine.form} one is ${price} euros. The ${theirs} one is ${otherPrice}.`;
      wrongs = [otherPrice + ' euros', (price + 10) + ' euros', Math.max(5, price - 10) + ' euros'];
    } else {
      label = 'Comparer'; correct = cheaper;
      en = `The ${other.en} one costs less (${otherPrice} € vs ${price} €).`;
      why = `${otherPrice} is less than ${price}, so moins ${cher}. cher agrees: ${cher}.`;
      wrongs = [
        `${det} ${item.fr} ${theirs} est plus ${cher}.`,
        `${det} ${item.fr} ${theirs} est aussi ${cher}.`,
        `${det} ${item.fr} ${mine.form} est moins ${cher}.`
      ];
    }
    return choice({
      type: 'shop',
      prompt: { ctx, text: label === 'La taille' ? 'What size does the customer want?' : label === 'La couleur' ? 'Which colour word is right?' : label === 'Le prix' ? 'How much is the one they want?' : 'Which comparison is right?', label, sit: 'Au magasin' },
      en, why, answerFr: correct,
      tags: ['adj-colour-agreement'],
      conceptTitle: 'Au magasin',
      conceptRule: 'Taille: du 36, du 38… Colour agrees with the garment. moins cher / moins chère when the other price is lower.'
    }, correct, wrongs);
  }
});
addRadix({
  id: 'shop-shoes', cats: ['shop', 'combo', 'clothes', 'numbers'], format: 'shop',
  dims: [SHOES.length, SHOE_SIZES.length, 8, SHOE_PRICES.length, 3],
  make([ii, si, ci, pi, focus]) {
    const item = SHOES[ii];
    const size = SHOE_SIZES[si];
    const color = COLORS[ci];
    const price = SHOE_PRICES[pi];
    const form = colorForm(color, 'f', true);
    const ctx = [
      { s: 'Vendeur', fr: 'Vous cherchez des chaussures ?' },
      { s: 'Client', fr: `Oui, des ${item.fr} ${form}. Je fais du ${size}.` },
      { s: 'Vendeur', fr: `Elles sont à ${price} euros.` }
    ];
    let correct; let en; let why; let wrongs; let ask;
    if (focus === 0) {
      ask = 'What shoe size?'; correct = 'du ' + size;
      en = `The customer takes a ${size} in ${color.en} ${item.en}.`;
      why = `« Je fais du ${size} » is the shoe size (la pointure).`;
      wrongs = SHOE_SIZES.filter(s => s !== size).slice(0, 3).map(s => 'du ' + s);
    } else if (focus === 1) {
      ask = 'Which colour agrees with the plural?'; correct = form;
      en = `The ${item.en} are ${color.en}.`;
      why = `${item.fr} is feminine plural, so ${color.en} is « ${form} ».`;
      wrongs = [color.m, color.f, wrongColor(color, 'f')];
    } else {
      ask = 'How much are they?'; correct = price + ' euros';
      en = `The ${item.en} cost ${price} euros.`;
      why = `The vendor says ${price} euros.`;
      wrongs = SHOE_PRICES.filter(p => p !== price).slice(0, 3).map(p => p + ' euros');
    }
    return choice({
      type: 'shop',
      prompt: { ctx, text: ask, label: 'Les chaussures', sit: 'Au magasin' },
      en, why, answerFr: correct,
      tags: ['num-phone-price', 'adj-colour-agreement'],
      conceptTitle: 'Pointure et prix',
      conceptRule: 'Shoe size: je fais du 39. chaussures is feminine plural, so bleues, noires, blanches.'
    }, correct, wrongs);
  }
});

const WEAR = [
  { fr: 'manteau', g: 'm', en: 'coat' }, { fr: 'écharpe', g: 'f', en: 'scarf' }, { fr: 'robe', g: 'f', en: 'dress' },
  { fr: 'short', g: 'm', en: 'shorts' }, { fr: 'pull', g: 'm', en: 'sweater' }, { fr: 'veste', g: 'f', en: 'jacket' },
  { fr: 'casquette', g: 'f', en: 'cap' }, { fr: 'imperméable', g: 'm', en: 'raincoat', vowel: true },
  { fr: 'gants', g: 'p', en: 'gloves' }, { fr: 'tee-shirt', g: 'm', en: 't-shirt' },
  { fr: 'parapluie', g: 'm', en: 'umbrella' }, { fr: 'bottes', g: 'p', en: 'boots' }
];
const WEATHERS = [
  { fr: 'il fait beau', en: 'the weather is fine' }, { fr: 'il fait chaud', en: 'it is hot' },
  { fr: 'il fait froid', en: 'it is cold' }, { fr: 'il pleut', en: 'it is raining' },
  { fr: 'il neige', en: 'it is snowing' }, { fr: 'il y a du soleil', en: 'it is sunny' },
  { fr: 'il y a du vent', en: 'it is windy' }, { fr: 'il fait mauvais', en: 'the weather is bad' }
];
const SEASONS = [
  { fr: 'printemps', en: 'spring', head: 'Au printemps' },
  { fr: 'été', en: 'summer', head: 'En été' },
  { fr: 'automne', en: 'autumn', head: 'En automne' },
  { fr: 'hiver', en: 'winter', head: 'En hiver' }
];
addRadix({
  id: 'mix-weather', cats: ['combo', 'weather', 'clothes'], format: 'choice',
  dims: [WEATHERS.length, SEASONS.length, WEAR.length, 3],
  make([wi, si, ci, focus]) {
    const weather = WEATHERS[wi];
    const season = SEASONS[si];
    const wear = WEAR[ci];
    const wearBit = wear.g === 'p' ? `des ${wear.fr}` : `${artUn(wear.g)} ${wear.fr}`;
    const sentence = `${season.head}, ${weather.fr}. Je porte ${wearBit}.`;
    let correct; let en; let why; let wrongs; let ask;
    if (focus === 0) {
      ask = 'Which season is it?'; correct = season.fr;
      en = `${sentence} — the season is ${season.en}.`;
      why = `${season.head} means in ${season.en}. au printemps; en été, en automne, en hiver.`;
      wrongs = SEASONS.filter(s => s.fr !== season.fr).map(s => s.fr);
    } else if (focus === 1) {
      ask = 'What is the weather?'; correct = weather.fr;
      en = `In ${season.en}, ${weather.en}.`;
      why = `« ${weather.fr} » means ${weather.en}.`;
      wrongs = WEATHERS.filter(w => w.fr !== weather.fr).slice(0, 3).map(w => w.fr);
    } else {
      ask = 'What are they wearing?'; correct = wearBit;
      en = `They are wearing a ${wear.en}.`;
      why = `${wear.en} is « ${wearBit} ».`;
      wrongs = [0, 1, 2].map(k => {
        const o = WEAR[(ci + 1 + k) % WEAR.length];
        return o.g === 'p' ? `des ${o.fr}` : `${artUn(o.g)} ${o.fr}`;
      });
    }
    return choice({
      prompt: { fr: sentence, text: ask, label: 'Météo et vêtements' },
      en, why, answerFr: correct,
      tags: ['meteo', 'seasons'],
      conceptTitle: 'Météo et saison',
      conceptRule: 'il fait + adjective (beau, chaud, froid). il pleut, il neige. il y a du soleil / du vent. au printemps, en hiver.'
    }, correct, wrongs);
  }
});

addRadix({
  id: 'mix-date-color', cats: ['combo', 'calendar', 'colors'], format: 'choice',
  dims: [28, 12, COLORS.length, 2],
  make([di, month, ci, focus]) {
    const day = di + 1;
    const color = COLORS[ci];
    const noun = COLOUR_NOUNS[(day + month) % COLOUR_NOUNS.length];
    const form = colorForm(color, noun.g, false);
    const date = dateToFrench(day, month);
    const sentence = `Aujourd’hui, c’est ${date}. Elle porte ${artUn(noun.g)} ${noun.fr} ${form}.`;
    if (focus === 0) {
      const wrongs = [1, 2, 3].map(k => dateToFrench(((day - 1 + k) % 28) + 1, (month + k) % 12));
      return choice({
        prompt: { fr: sentence, text: 'What is the date?', label: 'Date et couleur' },
        en: `Today is ${day} ${MONTHS_EN[month]}, and she wears a ${color.en} ${noun.en}.`,
        why: `${date} is ${day} ${MONTHS_EN[month]}.`,
        answerFr: date,
        tags: ['dates'],
        conceptTitle: 'La date',
        conceptRule: 'le + cardinal + month, except le premier.'
      }, date, wrongs);
    }
    return choice({
      prompt: { fr: sentence, text: 'Which colour word agrees?', label: 'Date et couleur', pic: color.emoji },
      en: `On ${day} ${MONTHS_EN[month]} she wears a ${color.en} ${noun.en}.`,
      why: `${noun.fr} takes « ${form} » for ${color.en}.`,
      answerFr: form,
      tags: ['adj-colour-agreement', 'dates'],
      conceptTitle: 'Colour on a date',
      conceptRule: 'The date does not change the colour. The colour still agrees with the noun.'
    }, form, [wrongColor(color, noun.g), color.mp, colorForm(COLORS[(ci + 1) % COLORS.length], noun.g, false)]);
  }
});

const BUY = [
  { fr: 'robe', p: 'robes', g: 'f', en: 'dress' },
  { fr: 'pull', p: 'pulls', g: 'm', en: 'sweater' },
  { fr: 'livre', p: 'livres', g: 'm', en: 'book' }
];
addRadix({
  id: 'mix-date-color-num', cats: ['combo'], format: 'choice',
  dims: [28, 12, 8, 10, 3],
  make([di, month, ci, ni, focus]) {
    const day = di + 1;
    const n = ni + 1;
    const color = COLORS[ci];
    const noun = BUY[(day + month + n) % BUY.length];
    const plural = n > 1;
    const form = colorForm(color, noun.g, plural);
    const thing = plural ? noun.p : noun.fr;
    const qty = n === 1 ? artUn(noun.g) : numberToFrench(n);
    const date = dateToFrench(day, month);
    const head = date.charAt(0).toUpperCase() + date.slice(1);
    const sentence = `${head}, elle achète ${qty} ${thing} ${form}.`;
    const nounEn = n === 1 ? noun.en : noun.en + (noun.en.endsWith('ss') ? 'es' : 's');
    const enBase = `On ${day} ${MONTHS_EN[month]} she buys ${n} ${color.en} ${nounEn}.`;
    if (focus === 0) {
      return choice({
        prompt: { fr: sentence, text: 'What is the date?', label: 'Date, nombre, couleur' },
        en: enBase, why: `${date} = ${day} ${MONTHS_EN[month]}.`, answerFr: date,
        tags: ['dates'], conceptTitle: 'Date + number + colour',
        conceptRule: 'Read the date first (le + day + month), then the quantity, then the colour that agrees.'
      }, date, [1, 2, 3].map(k => dateToFrench(((day - 1 + k) % 28) + 1, month)));
    }
    if (focus === 1) {
      return choice({
        prompt: { fr: sentence, text: 'How many does she buy?', label: 'Date, nombre, couleur' },
        en: enBase, why: `${n} is « ${numberToFrench(n)} ». With ${noun.fr}, ${n === 1 ? artUn(noun.g) + ' ' + noun.fr : numberToFrench(n) + ' ' + noun.p}.`,
        answerFr: numberToFrench(n),
        tags: ['num-phone-price'], conceptTitle: 'Date + number + colour',
        conceptRule: '1 uses un or une. From 2, the noun is plural and the colour agrees in the plural too.'
      }, numberToFrench(n), nearInts(n, 1, 12).map(numberToFrench));
    }
    return choice({
      prompt: { fr: sentence, text: 'Which colour form agrees?', label: 'Date, nombre, couleur', pic: color.emoji },
      en: enBase, why: `${n > 1 ? 'Plural' : 'Singular'} ${noun.g === 'f' ? 'feminine' : 'masculine'}: « ${form} ».`,
      answerFr: form,
      tags: ['adj-colour-agreement'], conceptTitle: 'Date + number + colour',
      conceptRule: 'Plural colours: bleues, noires, blanches. marron, orange, beige stay the same.'
    }, form, [colorForm(color, noun.g, !plural), wrongColor(color, noun.g), colorForm(COLORS[(ci + 2) % COLORS.length], noun.g, plural)]);
  }
});

/* ---------------- conjugation ---------------- */

addRadix({
  id: 'conj-present', cats: ['conj', 'verbs'], format: 'choice',
  dims: [VERBS.length, PERSONS.length],
  make([vi, pi]) {
    const [verb, enVerb] = VERBS[vi];
    const person = PERSONS[pi];
    const all = presentForms(verb);
    const form = all[PSLOT[person]];
    const full = withSubject(person, form);
    const wrongs = [...new Set(all.filter(f => f !== form))].slice(0, 3);
    return choice({
      prompt: { fr: person === 'je' && /^[aeiouhâàéèêîïôûù]/i.test(form) ? "j' ___" : person + ' ___', text: verb, label: 'Présent' },
      en: `${person} + ${enVerb} (${verb}), present tense.`,
      why: `Present of ${verb}: ${full}.`,
      answerFr: full,
      tags: verb.startsWith('se ') || verb.startsWith("s'") ? ['pronominal'] : (verb === 'être' || verb === 'avoir' ? ['etre-avoir'] : ['verb-forms']),
      conceptTitle: 'Présent',
      conceptRule: 'Regular -er: -e, -es, -e, -ons, -ez, -ent. Spelling verbs: nous mangeons, j’appelle / nous appelons, je préfère / nous préférons.'
    }, form, wrongs);
  }
});
addRadix({
  id: 'conj-future', cats: ['conj', 'verbs'], format: 'choice',
  dims: [VERBS.length, PERSONS.length],
  make([vi, pi]) {
    const [verb, enVerb] = VERBS[vi];
    const person = PERSONS[pi];
    const right = nearFuture(person, verb);
    const wrongs = [
      withSubject(person, presentForms(verb)[PSLOT[person]]) + ' ' + (verb.startsWith('se ') ? verb.slice(3) : verb),
      person + ' va ' + verb,
      nearFuture(PERSONS[(pi + 3) % PERSONS.length], verb)
    ];
    return choice({
      prompt: { text: `Tomorrow: ${enVerb}. Use the near future.`, label: 'Futur proche' },
      en: `Near future, ${person}: ${enVerb}.`,
      why: `aller (present) + infinitive: ${right}.`,
      answerFr: right,
      tags: ['futur-proche'],
      conceptTitle: 'Futur proche',
      conceptRule: 'Present of aller + infinitive. Pronominal: je vais me lever, je vais m’habiller.'
    }, right, wrongs);
  }
});
addRadix({
  id: 'conj-neg', cats: ['conj', 'grammar'], format: 'choice',
  dims: [VERBS.length, PERSONS.length],
  make([vi, pi]) {
    const [verb, enVerb] = VERBS[vi];
    const person = PERSONS[pi];
    const form = presentForms(verb)[PSLOT[person]];
    const right = negativePhrase(person, form);
    const bare = withSubject(person, form);
    const wrongs = [
      bare + ' pas',
      person + ' ne pas ' + form,
      person + ' ' + form + ' ne pas'
    ];
    return choice({
      prompt: { text: `Make it negative: ${enVerb}, ${person}.`, label: 'Ne … pas' },
      en: `Negative present: ${enVerb}, ${person}.`,
      why: `ne … pas wraps the verb: ${right}. Before a vowel, ne → n’.`,
      answerFr: right,
      tags: ['neg-ne-pas'],
      conceptTitle: 'ne … pas',
      conceptRule: 'ne before the verb, pas after it. je ne parle pas, je n’habite pas, je ne m’habille pas.'
    }, right, wrongs);
  }
});
addRadix({
  id: 'pc-avoir', cats: ['conj', 'verbs'], format: 'choice',
  dims: [AVOIR_PC.length, AVOIR_SUBJ.length],
  make([vi, si]) {
    const [verb, pp, enDid] = AVOIR_PC[vi];
    const [aux, who] = AVOIR_SUBJ[si];
    const right = aux + ' ' + pp;
    const wrongs = [aux + ' ' + verb, aux + ' ' + pp + 'e', AVOIR_SUBJ[(si + 2) % AVOIR_SUBJ.length][0] + ' ' + pp];
    return choice({
      prompt: { text: `${who} ${enDid} (passé composé of ${verb}).`, label: 'Passé composé' },
      en: `${who} ${enDid}.`,
      why: `avoir + past participle: ${right}. With avoir and no pronoun before the verb, the participle does not agree.`,
      answerFr: right,
      tags: ['verb-forms'],
      conceptTitle: 'Passé composé with avoir',
      conceptRule: 'j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont + participle (parlé, pris, fait, vu, bu).'
    }, right, wrongs);
  }
});
addRadix({
  id: 'pc-etre', cats: ['conj', 'verbs'], format: 'choice',
  dims: [ETRE_PC.length, ETRE_SUBJ.length],
  make([vi, si]) {
    const [verb, stem, enDid] = ETRE_PC[vi];
    const [aux, g, who] = ETRE_SUBJ[si];
    const pp = participle(stem, g);
    const right = aux + ' ' + pp;
    const bare = participle(stem, 'm');
    const wrongs = [aux + ' ' + verb, aux + ' ' + bare === right ? aux + ' ' + participle(stem, 'f') : aux + ' ' + bare, aux + ' ' + pp + 's'];
    return choice({
      prompt: { text: `${who} ${enDid}. Agree the past participle.`, label: 'Passé composé avec être' },
      en: `${who} ${enDid}: « ${right} ».`,
      why: `être-verbs agree with the subject: ${right}.`,
      answerFr: right,
      tags: ['verb-forms', 'gender-agreement'],
      conceptTitle: 'Passé composé with être',
      conceptRule: 'allé / allée / allés / allées. The participle agrees with the subject (je, tu, il, elle, ils, elles).'
    }, right, wrongs);
  }
});
addList({
  id: 'verb-en', cats: ['verbs', 'words'], format: 'choice',
  items: VERBS,
  make([verb, en]) {
    return choice({
      prompt: { fr: verb, label: 'Le verbe' },
      en: `« ${verb} » means ${en}.`,
      why: `${verb} = ${en}.`,
      answerFr: en,
      tags: ['verb-forms'],
      conceptTitle: 'Common verbs',
      conceptRule: 'Learn the infinitive with its English meaning, then the present endings.'
    }, en, VERBS.filter(v => v[1] !== en).map(v => v[1]));
  }
});

/* ---------------- grammar, gender, jobs, countries, family, and the rest ---------------- */

const GRAMMAR = [
  { fr: 'Je ___ parle pas allemand.', ans: 'ne', opts: ["n'", 'pas', 'non'], en: "I don't speak German.", why: 'parle starts with a consonant, so ne, not n’.', tag: 'neg-ne-pas', rule: 'ne before a consonant, n’ before a vowel.' },
  { fr: "Elle ___ habite pas ici.", ans: "n'", opts: ['ne', 'pas', 'non'], en: "She doesn't live here.", why: 'habite starts with a vowel: n’.', tag: 'neg-ne-pas', rule: 'n’ before a vowel or a silent h.' },
  { fr: "Je n'ai pas ___ frère.", ans: 'de', opts: ['un', 'le', 'du'], en: "I don't have a brother.", why: 'After ne … pas, un/une/des become de.', tag: 'neg-pas-de', rule: 'pas de + noun.' },
  { fr: "Il n'y a pas ___ lait.", ans: 'de', opts: ['du', 'le', 'un'], en: "There isn't any milk.", why: 'pas de replaces du in the negative.', tag: 'partitive', rule: 'Affirmative du lait, negative pas de lait.' },
  { fr: 'On va ___ cinéma.', ans: 'au', opts: ['à le', 'à la', 'en'], en: 'We are going to the cinema.', why: 'à + le = au.', tag: 'contraction-a', rule: 'à + le = au, à + les = aux.' },
  { fr: "Ils vont ___ école.", ans: "à l'", opts: ['au', 'à le', 'en'], en: 'They go to school.', why: 'école is feminine and starts with a vowel: à l’école.', tag: 'contraction-a', rule: 'à + la stays à la. à + l’ stays à l’.' },
  { fr: 'Elle travaille ___ banque.', ans: 'à la', opts: ['au', 'à le', 'en'], en: 'She works at the bank.', why: 'la banque → à la banque.', tag: 'work-prep', rule: 'à la + feminine place.' },
  { fr: "J'habite ___ France.", ans: 'en', opts: ['au', 'à', 'aux'], en: 'I live in France.', why: 'Feminine country: en France.', tag: 'prep-country', rule: 'en + feminine country, au + masculine, aux + plural, à + city.' },
  { fr: "J'habite ___ Canada.", ans: 'au', opts: ['en', 'à', 'aux'], en: 'I live in Canada.', why: 'le Canada → au Canada.', tag: 'prep-country', rule: 'au + masculine country.' },
  { fr: "J'habite ___ États-Unis.", ans: 'aux', opts: ['au', 'en', 'à'], en: 'I live in the United States.', why: 'les États-Unis → aux.', tag: 'prep-country', rule: 'aux + plural country.' },
  { fr: "J'habite ___ Paris.", ans: 'à', opts: ['en', 'au', 'aux'], en: 'I live in Paris.', why: 'A city takes à.', tag: 'prep-country', rule: 'à + city.' },
  { fr: 'Je viens ___ Iran.', ans: "d'", opts: ['de', 'du', 'des'], en: 'I come from Iran.', why: 'venir de, and de → d’ before a vowel.', tag: 'elision', rule: 'de → d’ before a vowel.' },
  { fr: 'Tu veux ___ café ?', ans: 'du', opts: ['de la', 'le', 'une'], en: 'Do you want some coffee?', why: 'café is masculine: du café.', tag: 'partitive', rule: 'du, de la, de l’, des for an unspecified amount.' },
  { fr: "Je bois ___ eau.", ans: "de l'", opts: ['du', 'de la', 'la'], en: 'I drink water.', why: 'eau is feminine and starts with a vowel: de l’eau.', tag: 'partitive', rule: 'de l’ before a vowel, masculine or feminine.' },
  { fr: 'Elle mange ___ salade.', ans: 'de la', opts: ['du', 'la', 'une'], en: 'She eats salad.', why: 'salade is feminine: de la salade.', tag: 'partitive', rule: 'de la + feminine noun.' },
  { fr: 'Nous mangeons ___ pâtes.', ans: 'des', opts: ['les', 'de la', 'du'], en: 'We eat pasta.', why: 'pâtes is plural: des pâtes.', tag: 'partitive', rule: 'des + plural.' },
  { fr: '___ tu habites ?', ans: 'Où', opts: ['Ou', 'Que', 'Qui'], en: 'Where do you live?', why: 'où has a grave accent when it means where. ou means or.', tag: 'question-words', rule: 'où = where, ou = or.' },
  { fr: '___ vous appelez-vous ?', ans: 'Comment', opts: ['Quel', 'Que', 'Quoi'], en: 'What is your name?', why: 'Comment + inversion for a polite name question.', tag: 'question-forms', rule: 'Comment vous appelez-vous ?' },
  { fr: 'C’est ___ heure ?', ans: 'quelle', opts: ['quel', 'quels', 'quelles'], en: 'What time is it? (which hour)', why: 'heure is feminine: quelle heure.', tag: 'question-words', rule: 'quel agrees: quel, quelle, quels, quelles.' },
  { fr: 'Vous êtes ___ ?', ans: 'française', opts: ['français', 'françaises', 'française'], en: 'Are you French? (to a woman)', why: 'Speaking to one woman: française.', tag: 'gender-agreement', rule: 'Nationality adjectives agree with the person.' },
  { fr: 'Il ___ vingt ans.', ans: 'a', opts: ['est', 'ai', 'as'], en: 'He is 20.', why: 'Age uses avoir.', tag: 'etre-avoir', rule: 'avoir for age, hunger, thirst. être for nationality and job.' },
  { fr: 'Elle ___ médecin.', ans: 'est', opts: ['a', 'est une', 'est un'], en: 'She is a doctor.', why: 'Job after être: no article. Elle est médecin.', tag: 'job-no-article', rule: 'Il est médecin. C’est un médecin is a different pattern.' },
  { fr: 'Je vais au travail ___ pied.', ans: 'à', opts: ['en', 'au', 'par'], en: 'I walk to work.', why: 'à pied, but en bus / en métro.', tag: 'prep-transport', rule: 'à pied, à vélo. en + a vehicle you sit inside.' },
  { fr: 'Mon frère va ___ bus.', ans: 'en', opts: ['à', 'au', 'par'], en: 'My brother goes by bus.', why: 'You sit inside a bus, so the preposition is en: en bus.', tag: 'prep-transport', rule: 'en bus, en train, en voiture, en métro.' },
  { fr: 'Le chat est ___ le lit.', ans: 'sous', opts: ['sur', 'dans', 'chez'], en: 'The cat is under the bed.', why: 'sous = under, sur = on.', tag: 'prep-place', rule: 'sur, sous, dans, devant, derrière, chez.' },
  { fr: 'Le livre est ___ la table.', ans: 'sur', opts: ['sous', 'chez', 'en'], en: 'The book is on the table.', why: 'sur la table = on the table.', tag: 'prep-place', rule: 'sur + noun = on.' },
  { fr: "J'habite ___ mes parents.", ans: 'chez', opts: ['à', 'en', 'au'], en: 'I live at my parents’ place.', why: 'chez + person.', tag: 'prep-place', rule: 'chez + a person, not a place name.' },
  { fr: '___ père est médecin.', ans: 'Mon', opts: ['Ma', 'Mes', 'Son'], en: 'My father is a doctor.', why: 'père is masculine: mon père.', tag: 'poss-gender', rule: 'mon, ma, mes agree with the thing owned.' },
  { fr: '___ mère habite à Lyon.', ans: 'Ma', opts: ['Mon', 'Mes', 'Sa'], en: 'My mother lives in Lyon.', why: 'mère is feminine and starts with a consonant: ma mère.', tag: 'poss-gender', rule: 'ma + feminine consonant. mon + feminine vowel: mon amie.' },
  { fr: 'Il aime ___ sœur.', ans: 'sa', opts: ['son', 'ses', 'sa'], en: 'He loves his sister.', why: 'sœur is feminine: sa sœur, even if the owner is male.', tag: 'poss-son-sa', rule: 'son/sa/ses agree with the noun, not with him or her.' },
];
const GRAMMAR_CLEAN = GRAMMAR.concat([
  { fr: 'Ce sac est ___ cher que l’autre.', ans: 'moins', opts: ['moin', 'moins de', 'pas'], en: 'This bag is less expensive than the other one.', why: 'moins is spelt with an s. moins cher que.', tag: 'comparatif', rule: 'plus / moins / aussi + adjective + que.' },
  { fr: 'Cette soupe est ___ que l’autre.', ans: 'meilleure', opts: ['meilleur', 'mieux', 'plus bon'], en: 'This soup is better than the other one.', why: 'bonne → meilleure. mieux is the adverb (she sings better).', tag: 'comparatif', rule: 'bon → meilleur / meilleure. bien → mieux.' },
  { fr: 'Tu veux du café ___ du thé ?', ans: 'ou', opts: ['où', 'et ou', 'au'], en: 'Do you want coffee or tea?', why: 'ou = or. où = where.', tag: 'question-words', rule: 'ou without an accent means or.' },
  { fr: "S'il ___ plaît.", ans: 'vous', opts: ['tu', 'te', 'toi'], en: 'Please (polite).', why: 's’il vous plaît to someone you call vous.', tag: 'tu-vous', rule: 'tu with friends, vous with strangers and groups.' }
]);
addList({
  id: 'grammar', cats: ['grammar'], format: 'choice',
  items: GRAMMAR_CLEAN,
  make(g) {
    return choice({
      type: 'gap',
      prompt: { fr: g.fr, text: g.en, label: 'Grammaire' },
      en: g.en, why: g.why, answerFr: g.fr.replace('___', g.ans),
      tags: [g.tag],
      conceptTitle: g.tag,
      conceptRule: g.rule
    }, g.ans, g.opts);
  }
});

const INTRUS = [
  { bad: 'Je suis 20 ans.', good: "J'ai vingt ans.", en: 'I am 20.', why: 'Age uses avoir, not être.', tag: 'etre-avoir', alts: ['Il a trente ans.', 'Elle a deux ans.', 'Nous avons dix ans.'] },
  { bad: 'Je suis faim.', good: "J'ai faim.", en: 'I am hungry.', why: 'Hunger uses avoir: j’ai faim.', tag: 'etre-avoir', alts: ["J'ai soif.", 'Il a faim.', 'Nous avons faim.'] },
  { bad: 'Je vais à le café.', good: 'Je vais au café.', en: 'I am going to the café.', why: 'à + le contracts to au.', tag: 'contraction-a', alts: ['Je vais au musée.', "Je vais à l'école.", 'Je vais à la banque.'] },
  { bad: 'J’habite à France.', good: "J'habite en France.", en: 'I live in France.', why: 'Feminine country: en France.', tag: 'prep-country', alts: ["J'habite au Canada.", "J'habite à Paris.", "J'habite en Iran."] },
  { bad: 'Elle est une médecin.', good: 'Elle est médecin.', en: 'She is a doctor.', why: 'No article after être + job.', tag: 'job-no-article', alts: ['Il est enseignant.', "C'est un médecin.", 'Elle est actrice.'] },
  { bad: 'Je ne parle allemand pas.', good: 'Je ne parle pas allemand.', en: "I don't speak German.", why: 'pas sits right after the verb.', tag: 'neg-ne-pas', alts: ['Je ne suis pas fatigué.', "Elle n'habite pas ici.", 'Nous ne travaillons pas le dimanche.'] },
  { bad: "Je n'ai pas un frère.", good: "Je n'ai pas de frère.", en: "I don't have a brother.", why: 'After the negative, un becomes de.', tag: 'neg-pas-de', alts: ["Il n'a pas de cours.", "Nous n'avons pas de voiture.", "Tu n'as pas de sœur ?"] },
  { bad: 'une robe bleu', good: 'une robe bleue', en: 'a blue dress', why: 'robe is feminine: bleue.', tag: 'adj-colour-agreement', alts: ['un pantalon bleu', 'une jupe noire', 'un sac rouge'] },
  { bad: 'un pantalon marrons', good: 'un pantalon marron', en: 'brown trousers', why: 'marron does not take an s.', tag: 'adj-colour-agreement', alts: ['une robe orange', 'un sac beige', 'des chaussures marron'] },
  { bad: 'au printemps est juste, en printemps non', good: 'au printemps', en: 'in spring', why: 'The right phrase is au printemps, not en printemps.', tag: 'seasons', alts: ['en été', 'en automne', 'en hiver'] },
  { bad: 'en printemps', good: 'au printemps', en: 'in spring', why: 'printemps takes au. été, automne and hiver take en.', tag: 'seasons', alts: ['en été', 'en hiver', 'en automne'] },
  { bad: 'Il est huit heures et demie ? midi', good: 'Il est midi et demi.', en: 'It is half past twelve.', why: 'midi is masculine: et demi, not et demie.', tag: 'time-telling', alts: ['Il est deux heures et demie.', 'Il est minuit et demi.', 'Il est sept heures et demie.'] },
  { bad: 'le un mars', good: 'le premier mars', en: '1 March', why: 'Only the 1st uses premier.', tag: 'dates', alts: ['le deux mars', 'le quinze août', 'le trente et un décembre'] },
  { bad: 'ma amie', good: 'mon amie', en: 'my (female) friend', why: 'mon before a feminine word that starts with a vowel.', tag: 'poss-gender', alts: ['ma mère', 'mon père', 'mes amis'] },
  { bad: 'je vais en pied', good: 'je vais à pied', en: 'I go on foot', why: 'à pied. en is for bus, train, car, metro.', tag: 'prep-transport', alts: ['je vais en bus', 'je vais en métro', 'je vais à vélo'] },
  { bad: 'plus bon', good: 'meilleur', en: 'better', why: 'The comparative of bon is meilleur, not plus bon.', tag: 'comparatif', alts: ['moins cher', 'aussi grand', 'mieux'] },
  { bad: 'Ou habites-tu ?', good: 'Où habites-tu ?', en: 'Where do you live?', why: 'où (where) has a grave accent. ou means or.', tag: 'question-words', alts: ['Comment tu t’appelles ?', 'Quand est-ce que tu arrives ?', 'Pourquoi tu ris ?'] },
  { bad: 'du eau', good: "de l'eau", en: 'some water', why: 'eau starts with a vowel: de l’eau, not du eau.', tag: 'partitive', alts: ['du pain', 'de la viande', 'des pâtes'] }
];
addList({
  id: 'grammar-intrus', cats: ['grammar'], format: 'intrus',
  items: INTRUS,
  make(item) {
    return choice({
      prompt: { text: 'Which one is wrong?', label: 'Choisissez l’intrus' },
      en: item.en + ' — the wrong French is « ' + item.bad + ' ».',
      why: item.why + ' Say « ' + item.good + ' ».',
      answerFr: 'Intrus : « ' + item.bad + ' ». On dit « ' + item.good + ' ».',
      tags: [item.tag],
      conceptTitle: 'Find the mistake',
      conceptRule: item.why
    }, item.bad, item.alts);
  }
});

const NOUNS_G = [
  ['chat', 'm', 'cat'], ['chien', 'm', 'dog'], ['oiseau', 'm', 'bird'], ['poisson', 'm', 'fish'], ['cheval', 'm', 'horse'],
  ['livre', 'm', 'book'], ['stylo', 'm', 'pen'], ['cahier', 'm', 'notebook'], ['sac', 'm', 'bag'], ['téléphone', 'm', 'phone'],
  ['ordinateur', 'm', 'computer'], ['parapluie', 'm', 'umbrella'], ['gare', 'f', 'station'], ['banque', 'f', 'bank'],
  ['poste', 'f', 'post office'], ['école', 'f', 'school'], ['voiture', 'f', 'car'], ['maison', 'f', 'house'],
  ['table', 'f', 'table'], ['chaise', 'f', 'chair'], ['pomme', 'f', 'apple'], ['eau', 'f', 'water'],
  ['ami', 'm', 'male friend'], ['amie', 'f', 'female friend'], ['hôtel', 'm', 'hotel'], ['hôpital', 'm', 'hospital']
];
addList({
  id: 'gender-article', cats: ['gender'], format: 'choice',
  items: NOUNS_G,
  make([fr, g, en]) {
    const vowel = /^[aeiouhâàéèêîïôûù]/i.test(fr);
    const right = vowel ? "l'" : g === 'f' ? 'la' : 'le';
    return choice({
      prompt: { fr: '___ ' + fr, text: `the ${en}`, label: 'le ou la ?' },
      en: `the ${en}: ${right}${fr}`,
      why: `${fr} is ${g === 'f' ? 'feminine' : 'masculine'}${vowel ? ' and starts with a vowel, so l’' : ''}.`,
      answerFr: right + fr,
      tags: ['gender-agreement'],
      conceptTitle: 'le, la, l’',
      conceptRule: 'le + masculine, la + feminine, l’ before a vowel or a silent h.'
    }, right, [right === 'le' ? 'la' : 'le', 'les', vowel ? (g === 'f' ? 'la' : 'le') : "l'"]);
  }
});

const JOBS = [
  ['médecin', 'médecin', 'doctor'], ['acteur', 'actrice', 'actor'], ['enseignant', 'enseignante', 'teacher'],
  ['serveur', 'serveuse', 'waiter'], ['infirmier', 'infirmière', 'nurse'], ['vendeur', 'vendeuse', 'shop assistant'],
  ['cuisinier', 'cuisinière', 'cook'], ['étudiant', 'étudiante', 'student'], ['ingénieur', 'ingénieure', 'engineer'],
  ['avocat', 'avocate', 'lawyer'], ['boulanger', 'boulangère', 'baker'], ['coiffeur', 'coiffeuse', 'hairdresser'],
  ['policier', 'policière', 'police officer'], ['musicien', 'musicienne', 'musician'], ['secrétaire', 'secrétaire', 'secretary']
];
addRadix({
  id: 'jobs', cats: ['jobs', 'gender'], format: 'choice',
  dims: [JOBS.length, 2],
  make([ji, woman]) {
    const [m, f, en] = JOBS[ji];
    const form = woman ? f : m;
    const who = woman ? 'Elle' : 'Il';
    const right = `${who} est ${form}.`;
    return choice({
      prompt: { text: woman ? `She is a ${en}.` : `He is a ${en}.`, label: 'Le métier' },
      en: `${who} is a ${en}: ${right}`,
      why: `After être, no article. ${woman ? 'Feminine' : 'Masculine'} form: ${form}.`,
      answerFr: right,
      tags: ['job-no-article', 'gender-agreement'],
      conceptTitle: 'Le métier',
      conceptRule: 'Il est médecin, elle est médecin. elle est actrice, il est acteur. No un/une after est.'
    }, right, [`${who} est un ${form}.`, `${who} est une ${form}.`, `${who} est ${woman ? m : f}.`]);
  }
});

const COUNTRIES = [
  ['France', 'en', 'français', 'française', 'France', 'French'],
  ['Canada', 'au', 'canadien', 'canadienne', 'Canada', 'Canadian'],
  ['États-Unis', 'aux', 'américain', 'américaine', 'the United States', 'American'],
  ['Iran', 'en', 'iranien', 'iranienne', 'Iran', 'Iranian'],
  ['Japon', 'au', 'japonais', 'japonaise', 'Japan', 'Japanese'],
  ['Italie', 'en', 'italien', 'italienne', 'Italy', 'Italian'],
  ['Espagne', 'en', 'espagnol', 'espagnole', 'Spain', 'Spanish'],
  ['Allemagne', 'en', 'allemand', 'allemande', 'Germany', 'German'],
  ['Chine', 'en', 'chinois', 'chinoise', 'China', 'Chinese'],
  ['Brésil', 'au', 'brésilien', 'brésilienne', 'Brazil', 'Brazilian'],
  ['Maroc', 'au', 'marocain', 'marocaine', 'Morocco', 'Moroccan'],
  ['Portugal', 'au', 'portugais', 'portugaise', 'Portugal', 'Portuguese'],
  ['Angleterre', 'en', 'anglais', 'anglaise', 'England', 'English'],
  ['Égypte', 'en', 'égyptien', 'égyptienne', 'Egypt', 'Egyptian'],
  ['Inde', 'en', 'indien', 'indienne', 'India', 'Indian'],
  ['Mexique', 'au', 'mexicain', 'mexicaine', 'Mexico', 'Mexican'],
  ['Turquie', 'en', 'turc', 'turque', 'Turkey', 'Turkish'],
  ['Suisse', 'en', 'suisse', 'suisse', 'Switzerland', 'Swiss'],
  ['Belgique', 'en', 'belge', 'belge', 'Belgium', 'Belgian'],
  ['Grèce', 'en', 'grec', 'grecque', 'Greece', 'Greek']
];
addRadix({
  id: 'countries', cats: ['countries'], format: 'choice',
  dims: [COUNTRIES.length, 3],
  make([ci, mode]) {
    const [name, prep, natM, natF, enC, enN] = COUNTRIES[ci];
    if (mode === 0) {
      const right = `J’habite ${prep} ${name}.`;
      return choice({
        prompt: { text: `I live in ${enC}.`, label: 'Le pays' },
        en: `I live in ${enC}.`,
        why: `${prep} ${name}. en for a feminine country, au for a masculine one, aux for a plural one.`,
        answerFr: right,
        tags: ['prep-country'],
        conceptTitle: 'en, au, aux',
        conceptRule: 'en France, au Canada, aux États-Unis, à Paris.'
      }, right, ['en', 'au', 'aux', 'à'].filter(p => p !== prep).map(p => `J’habite ${p} ${name}.`));
    }
    const woman = mode === 2;
    const nat = woman ? natF : natM;
    const right = woman ? `Elle est ${nat}.` : `Il est ${nat}.`;
    return choice({
      prompt: { text: woman ? `She is ${enN}.` : `He is ${enN}.`, label: 'La nationalité' },
      en: `${woman ? 'She' : 'He'} is ${enN}.`,
      why: `Nationality agrees: ${nat}. No capital letter, and no article after être.`,
      answerFr: right,
      tags: ['gender-agreement'],
      conceptTitle: 'Nationalities',
      conceptRule: 'il est français, elle est française. Nationality adjectives are not capitalised.'
    }, right, [`Il est ${natM}.`, `Elle est ${natF}.`, `Il est ${natF}.`].filter((x, i, a) => x !== right && a.indexOf(x) === i));
  }
});

const RELS = [
  { n: 'père', g: 'm', en: 'father' }, { n: 'mère', g: 'f', en: 'mother' }, { n: 'frère', g: 'm', en: 'brother' },
  { n: 'sœur', g: 'f', en: 'sister' }, { n: 'oncle', g: 'm', en: 'uncle' }, { n: 'tante', g: 'f', en: 'aunt' },
  { n: 'cousin', g: 'm', en: 'male cousin' }, { n: 'cousine', g: 'f', en: 'female cousin' },
  { n: 'fils', g: 'm', en: 'son' }, { n: 'fille', g: 'f', en: 'daughter' },
  { n: 'ami', g: 'm', en: 'male friend' }, { n: 'amie', g: 'f', en: 'female friend', vowel: true },
  { n: 'parents', g: 'p', en: 'parents' }, { n: 'enfants', g: 'p', en: 'children' },
  { n: 'grands-parents', g: 'p', en: 'grandparents' }
];
const OWNERS = [
  { id: 'mon', en: 'my', fem: 'ma', pl: 'mes' },
  { id: 'ton', en: 'your', fem: 'ta', pl: 'tes' },
  { id: 'son', en: 'his or her', fem: 'sa', pl: 'ses' },
  { id: 'notre', en: 'our', pl: 'nos' },
  { id: 'votre', en: 'your (polite)', pl: 'vos' },
  { id: 'leur', en: 'their', pl: 'leurs' }
];
function possPhrase(owner, rel) {
  if (rel.g === 'p') return owner.pl + ' ' + rel.n;
  if (rel.g === 'f' && !rel.vowel && owner.fem) return owner.fem + ' ' + rel.n;
  return owner.id + ' ' + rel.n;
}
addRadix({
  id: 'family', cats: ['family'], format: 'choice',
  dims: [RELS.length, OWNERS.length],
  make([ri, oi]) {
    const rel = RELS[ri];
    const owner = OWNERS[oi];
    const right = possPhrase(owner, rel);
    const wrongOwner = OWNERS[(oi + 1) % OWNERS.length];
    const wrongs = [possPhrase(wrongOwner, rel)];
    if (rel.g === 'f' && !rel.vowel && owner.fem) wrongs.push(owner.id + ' ' + rel.n);
    if (rel.g === 'm') wrongs.push((owner.fem || owner.id) + ' ' + rel.n);
    if (rel.vowel) wrongs.push('ma ' + rel.n);
    if (rel.g !== 'p') wrongs.push(owner.pl + ' ' + rel.n);
    return choice({
      prompt: { text: `${owner.en} ${rel.en}`, label: 'La famille' },
      en: `${owner.en} ${rel.en} = ${right}.`,
      why: rel.vowel ? 'amie starts with a vowel: mon amie, not ma amie.' : 'The possessive agrees with the person you talk about, not with who owns them.',
      answerFr: right,
      tags: ['poss-gender'],
      conceptTitle: 'mon, ma, mes',
      conceptRule: 'mon père, ma mère, mes parents. mon amie (vowel). son/sa/ses mean his or her.'
    }, right, wrongs);
  }
});

const BODY = [
  ["J'ai mal à la tête.", 'My head hurts.', 'à la', 'tête'],
  ["J'ai mal au dos.", 'My back hurts.', 'au', 'dos'],
  ["J'ai mal aux yeux.", 'My eyes hurt.', 'aux', 'yeux'],
  ["J'ai mal à l'oreille.", 'My ear hurts.', "à l'", 'oreille'],
  ["J'ai mal aux dents.", 'My teeth hurt.', 'aux', 'dents'],
  ["J'ai mal au ventre.", 'My stomach hurts.', 'au', 'ventre'],
  ["J'ai mal à la gorge.", 'My throat hurts.', 'à la', 'gorge'],
  ["J'ai mal au pied.", 'My foot hurts.', 'au', 'pied'],
  ["J'ai mal à la main.", 'My hand hurts.', 'à la', 'main'],
  ["J'ai mal aux jambes.", 'My legs hurt.', 'aux', 'jambes'],
  ["J'ai mal au bras.", 'My arm hurts.', 'au', 'bras'],
  ["J'ai mal au genou.", 'My knee hurts.', 'au', 'genou'],
  ["J'ai mal au cou.", 'My neck hurts.', 'au', 'cou'],
  ["J'ai mal à l'épaule.", 'My shoulder hurts.', "à l'", 'épaule'],
  ["J'ai mal au nez.", 'My nose hurts.', 'au', 'nez']
];
addList({
  id: 'body', cats: ['body'], format: 'choice',
  items: BODY,
  make([fr, en, prep]) {
    return choice({
      prompt: { text: en, label: 'Le corps' },
      en, why: `${en} → ${fr}. The preposition is ${prep}.`,
      answerFr: fr,
      tags: ['prep-place'],
      conceptTitle: 'J’ai mal à…',
      conceptRule: 'à + le = au, à + les = aux, à la, à l’. avoir mal, not être mal.'
    }, fr, BODY.filter(b => b[0] !== fr).slice(0, 3).map(b => b[0]));
  }
});

const PLACES = [
  ['à la gare', 'at the station'], ['au café', 'at the café'], ["à l'école", 'at school'],
  ['à la banque', 'at the bank'], ['au cinéma', 'at the cinema'], ['à la poste', 'at the post office'],
  ["à l'hôpital", 'at the hospital'], ['au musée', 'at the museum'], ['à la piscine', 'at the pool'],
  ['au parc', 'at the park'], ['à la bibliothèque', 'at the library'], ['au restaurant', 'at the restaurant'],
  ['à la maison', 'at home'], ['au travail', 'at work'], ['chez le médecin', "at the doctor's"],
  ['chez le dentiste', "at the dentist's"], ['en ville', 'in town'], ['à la campagne', 'in the country'],
  ['à la plage', 'at the beach'], ['à la montagne', 'in the mountains'], ['au marché', 'at the market'],
  ["à l'aéroport", 'at the airport'], ["à l'hôtel", 'at the hotel'], ['aux toilettes', 'in the toilets']
];
addList({
  id: 'places', cats: ['places'], format: 'choice',
  items: PLACES,
  make([fr, en]) {
    return choice({
      prompt: { text: en, label: 'Le lieu' },
      en: `${en} = ${fr}.`,
      why: `${fr} means ${en}.`,
      answerFr: fr,
      tags: ['prep-place', 'contraction-a'],
      conceptTitle: 'Les lieux',
      conceptRule: 'au café, à la gare, à l’école, aux toilettes, chez + person, en ville.'
    }, fr, PLACES.filter(p => p[0] !== fr).slice(0, 3).map(p => p[0]));
  }
});

const FOODS = [
  ['du pain', 'some bread'], ['de la viande', 'some meat'], ["de l'eau", 'some water'], ['des pâtes', 'some pasta'],
  ['du fromage', 'some cheese'], ['de la salade', 'some salad'], ['du café', 'some coffee'], ['du thé', 'some tea'],
  ['du lait', 'some milk'], ['des fruits', 'some fruit'], ['des légumes', 'some vegetables'], ['du riz', 'some rice'],
  ['du poulet', 'some chicken'], ['de la soupe', 'some soup'], ['un croissant', 'a croissant'], ['une pomme', 'an apple'],
  ['un sandwich', 'a sandwich'], ['une tasse de café', 'a cup of coffee'], ["Je n'ai pas de sucre.", "I don't have any sugar."],
  ['pas de lait', 'no milk']
];
addList({
  id: 'food', cats: ['food'], format: 'choice',
  items: FOODS,
  make([fr, en]) {
    return choice({
      prompt: { text: en, label: 'Au marché' },
      en, why: `${en} → ${fr}.`,
      answerFr: fr,
      tags: ['partitive'],
      conceptTitle: 'du, de la, des',
      conceptRule: 'du pain, de la viande, de l’eau, des pâtes. After ne … pas: pas de.'
    }, fr, FOODS.filter(f => f[0] !== fr).slice(0, 3).map(f => f[0]));
  }
});

const ANIMALS = [
  ['un chat', 'a cat', 'm'], ['une chatte', 'a female cat', 'f'], ['un chien', 'a dog', 'm'], ['un oiseau', 'a bird', 'm'],
  ['un poisson', 'a fish', 'm'], ['un cheval', 'a horse', 'm'], ['une vache', 'a cow', 'f'], ['un lapin', 'a rabbit', 'm'],
  ['une souris', 'a mouse', 'f'], ['un lion', 'a lion', 'm'], ['une lionne', 'a lioness', 'f'], ['un ours', 'a bear', 'm'],
  ['une girafe', 'a giraffe', 'f'], ['un éléphant', 'an elephant', 'm'], ['une poule', 'a hen', 'f'], ['un canard', 'a duck', 'm']
];
addList({
  id: 'animals', cats: ['animals', 'gender'], format: 'emoji',
  items: ANIMALS,
  make([fr, en]) {
    const emoji = { chat: '🐱', chatte: '🐱', chien: '🐶', oiseau: '🐦', poisson: '🐟', cheval: '🐴', vache: '🐄', lapin: '🐰', souris: '🐭', lion: '🦁', lionne: '🦁', ours: '🐻', girafe: '🦒', éléphant: '🐘', poule: '🐔', canard: '🦆' };
    const key = fr.split(' ').pop();
    return choice({
      prompt: { text: en, pic: emoji[key] || '🐾', label: 'L’animal' },
      en, why: `${en} = ${fr}.`,
      answerFr: fr,
      tags: ['gender-agreement'],
      conceptTitle: 'Les animaux',
      conceptRule: 'Learn the animal with un or une: un chat, une souris, un lion, une lionne.'
    }, fr, ANIMALS.filter(a => a[0] !== fr).slice(0, 3).map(a => a[0]));
  }
});

const OBJECTS = [
  ['une clé', 'a key'], ['un sac', 'a bag'], ['un livre', 'a book'], ['un stylo', 'a pen'],
  ['un cahier', 'a notebook'], ['un ordinateur', 'a computer'], ['une table', 'a table'], ['une chaise', 'a chair'],
  ['une lampe', 'a lamp'], ['une porte', 'a door'], ['une fenêtre', 'a window'], ['une montre', 'a watch'],
  ['des lunettes', 'glasses'], ['une bouteille', 'a bottle'], ['une tasse', 'a cup'], ['une assiette', 'a plate'],
  ['un téléphone', 'a phone'], ['un parapluie', 'an umbrella'], ['un lit', 'a bed'], ['une voiture', 'a car']
];
addList({
  id: 'objects', cats: ['objects'], format: 'choice',
  items: OBJECTS,
  make([fr, en]) {
    return choice({
      prompt: { text: en, label: 'L’objet' },
      en, why: `${en} = ${fr}.`, answerFr: fr,
      tags: ['gender-agreement'],
      conceptTitle: 'Les objets',
      conceptRule: 'Say the object with its article: une clé, un livre, des lunettes.'
    }, fr, OBJECTS.filter(o => o[0] !== fr).slice(0, 3).map(o => o[0]));
  }
});

const WORDS = [
  ['bonjour', 'hello'], ['merci', 'thank you'], ["s'il vous plaît", 'please (polite)'], ['oui', 'yes'], ['non', 'no'],
  ['pardon', 'sorry'], ['au revoir', 'goodbye'], ['salut', 'hi / bye (informal)'], ['bien', 'well'], ['mal', 'badly'],
  ["aujourd'hui", 'today'], ['demain', 'tomorrow'], ['hier', 'yesterday'], ['maintenant', 'now'], ['toujours', 'always'],
  ['souvent', 'often'], ['parfois', 'sometimes'], ['jamais', 'never'], ['ici', 'here'], ['là', 'there'],
  ['très', 'very'], ['peu', 'little / few'], ['beaucoup', 'a lot'], ['trop', 'too much'], ['assez', 'enough'],
  ['encore', 'again / still'], ['déjà', 'already'], ['vite', 'quickly'], ['avec', 'with'], ['sans', 'without'],
  ['parce que', 'because'], ['quand', 'when'], ['pourquoi', 'why'], ['comment', 'how'], ['combien', 'how much'],
  ['tout', 'all / everything'], ['rien', 'nothing'], ['personne', 'nobody'], ['quelque chose', 'something'],
  ['aussi', 'also / as'], ['alors', 'so / then'], ['donc', 'so'], ['mais', 'but'], ['et', 'and'],
  ['petit', 'small'], ['grand', 'big / tall'], ['bon', 'good'], ['cher', 'expensive / dear'], ['nouveau', 'new'],
  ['vieux', 'old'], ['chaud', 'hot'], ['froid', 'cold'], ['ouvert', 'open'], ['fermé', 'closed'],
  ['facile', 'easy'], ['difficile', 'hard'], ['content', 'glad'], ['fatigué', 'tired'], ['occupé', 'busy'],
  ['libre', 'free'], ['prêt', 'ready'], ['seul', 'alone'], ['ensemble', 'together'], ['tard', 'late'],
  ['tôt', 'early'], ['avant', 'before'], ['après', 'after'], ['pendant', 'during'], ['chez', 'at the home of']
];
addRadix({
  id: 'daily-words', cats: ['words'], format: 'choice',
  dims: [WORDS.length, 2],
  make([wi, dir]) {
    const [fr, en] = WORDS[wi];
    if (dir === 0) {
      return choice({
        prompt: { text: en, label: 'Mot du jour' },
        en: `${en} = ${fr}.`, why: `« ${fr} » means ${en}.`, answerFr: fr,
        tags: ['spelling'], conceptTitle: 'Daily words', conceptRule: 'A short English gloss, then the French word you would actually say.'
      }, fr, WORDS.filter(w => w[0] !== fr).slice(wi % 5, (wi % 5) + 3).map(w => w[0]).concat(WORDS[(wi + 3) % WORDS.length][0]));
    }
    return choice({
      prompt: { fr, label: 'Le sens' },
      en: `« ${fr} » means ${en}.`, why: `${fr} = ${en}.`, answerFr: en,
      tags: ['spelling'], conceptTitle: 'Daily words', conceptRule: 'Tap the English meaning. Glosses stay in English.'
    }, en, WORDS.filter(w => w[1] !== en).slice(0, 3).map(w => w[1]));
  }
});

const ADJ = [
  { m: 'grand', f: 'grande', mp: 'grands', fp: 'grandes', more: 'taller', less: 'less tall', as: 'as tall', en: 'tall' },
  { m: 'petit', f: 'petite', mp: 'petits', fp: 'petites', more: 'smaller', less: 'less small', as: 'as small', en: 'small' },
  { m: 'cher', f: 'chère', mp: 'chers', fp: 'chères', more: 'more expensive', less: 'less expensive', as: 'as expensive', en: 'expensive' },
  { m: 'jeune', f: 'jeune', mp: 'jeunes', fp: 'jeunes', more: 'younger', less: 'less young', as: 'as young', en: 'young' },
  { m: 'joli', f: 'jolie', mp: 'jolis', fp: 'jolies', more: 'prettier', less: 'less pretty', as: 'as pretty', en: 'pretty' },
  { m: 'long', f: 'longue', mp: 'longs', fp: 'longues', more: 'longer', less: 'less long', as: 'as long', en: 'long' },
  { m: 'chaud', f: 'chaude', mp: 'chauds', fp: 'chaudes', more: 'hotter', less: 'less hot', as: 'as hot', en: 'hot' },
  { m: 'froid', f: 'froide', mp: 'froids', fp: 'froides', more: 'colder', less: 'less cold', as: 'as cold', en: 'cold' }
];
const PAIRS = [
  { a: 'Paris', b: 'Lyon', g: 'm', ae: 'Paris', be: 'Lyon' },
  { a: 'ce pull', b: 'ce manteau', g: 'm', ae: 'this sweater', be: 'this coat' },
  { a: 'le café', b: 'le musée', g: 'm', ae: 'the café', be: 'the museum' },
  { a: 'Marc', b: 'Paul', g: 'm', ae: 'Marc', be: 'Paul' },
  { a: 'cette robe', b: 'cette jupe', g: 'f', ae: 'this dress', be: 'this skirt' },
  { a: 'Marie', b: 'Léa', g: 'f', ae: 'Marie', be: 'Léa' },
  { a: 'la gare', b: 'la poste', g: 'f', ae: 'the station', be: 'the post office' },
  { a: 'cette voiture', b: 'cette moto', g: 'f', ae: 'this car', be: 'this motorbike' }
];
const DEGS = [
  { fr: 'plus', key: 'more' }, { fr: 'moins', key: 'less' }, { fr: 'aussi', key: 'as' }
];
addRadix({
  id: 'compare', cats: ['compare', 'adj'], format: 'choice',
  dims: [ADJ.length, PAIRS.length, DEGS.length],
  make([ai, pi, di]) {
    const adj = ADJ[ai];
    const pair = PAIRS[pi];
    const deg = DEGS[di];
    const form = pair.g === 'f' ? adj.f : adj.m;
    const right = `${pair.a} est ${deg.fr} ${form} que ${pair.b}.`;
    const gloss = deg.key === 'as'
      ? `${pair.ae} is ${adj.as} as ${pair.be}.`
      : `${pair.ae} is ${adj[deg.key]} than ${pair.be}.`;
    const wrongs = DEGS.filter(d => d.fr !== deg.fr).map(d => `${pair.a} est ${d.fr} ${form} que ${pair.b}.`);
    wrongs.push(`${pair.a} est ${deg.fr} ${pair.g === 'f' ? adj.m : adj.f} que ${pair.b}.`);
    return choice({
      prompt: { text: gloss, label: 'Comparer' },
      en: gloss,
      why: `${gloss} → ${right}. The adjective agrees with ${pair.a}.`,
      answerFr: right,
      tags: ['comparatif', 'gender-agreement'],
      conceptTitle: 'plus, moins, aussi … que',
      conceptRule: 'plus / moins / aussi + adjective + que. moins has an s. The adjective agrees with the first noun.'
    }, right, wrongs);
  }
});
const BETTER = [
  ['Ce gâteau est meilleur.', 'This cake is better.', 'Ce gâteau est plus bon.'],
  ['Cette soupe est meilleure.', 'This soup is better.', 'Cette soupe est plus bonne.'],
  ['Ces gâteaux sont meilleurs.', 'These cakes are better.', 'Ces gâteaux sont plus bons.'],
  ['Ces tartes sont meilleures.', 'These pies are better.', 'Ces tartes sont plus bonnes.'],
  ['Elle chante mieux.', 'She sings better.', 'Elle chante plus bien.'],
  ['Il parle mieux français.', 'He speaks French better.', 'Il parle plus bien français.'],
  ['Ce film est pire.', 'This film is worse.', 'Ce film est plus mauvais.'],
  ['Cette idée est pire.', 'This idea is worse.', 'Cette idée est plus mauvaise.']
];
addList({
  id: 'meilleur', cats: ['compare'], format: 'choice',
  items: BETTER,
  make([right, en, bad]) {
    return choice({
      prompt: { text: en, label: 'meilleur ou mieux' },
      en, why: `Say « ${right} », not « ${bad} ».`,
      answerFr: right,
      tags: ['comparatif'],
      conceptTitle: 'meilleur, mieux, pire',
      conceptRule: 'bon → meilleur / meilleure. bien → mieux (adverb). mauvais → pire is the irregular comparative.'
    }, right, [bad, 'plus meilleur', 'plus mieux']);
  }
});

const MATCH_PAIRS = [
  ...COLORS.slice(0, 8).map(c => [c.m, c.en]),
  ...WEEKDAYS.map((fr, i) => [fr, WEEKDAYS_EN[i]]),
  ...MONTHS.map((fr, i) => [fr, MONTHS_EN[i]]),
  ...WORDS.slice(0, 16).map(([fr, en]) => [fr, en]),
  ...ANIMALS.slice(0, 8).map(([fr, en]) => [fr, en])
];
addList({
  id: 'match-boards', cats: ['words', 'colors', 'calendar'], format: 'match',
  items: Array.from({ length: Math.max(0, MATCH_PAIRS.length - 3) }, (_, i) => i),
  make(start) {
    const slice = MATCH_PAIRS.slice(start, start + 4);
    const pairs = slice.map(([left, right], k) => ({ id: 'p' + start + '-' + k, left, right, audio: left }));
    return {
      type: 'match',
      prompt: { label: 'Associez les paires' },
      pairs,
      answerFr: pairs.map(p => p.left + ' = ' + p.right).join(' · '),
      en: 'Match each French word with its English.',
      why: pairs.map(p => `${p.left} means ${p.right}.`).join(' '),
      tags: ['spelling'],
      conceptTitle: 'Matching',
      conceptRule: 'One French item, one English partner. Tap a pair.'
    };
  }
});

/* ---------------- public API ---------------- */

const byId = new Map(FAMILIES.map(f => [f.id, f]));

export function questionSignature(q) {
  const p = q.prompt || {};
  const ctx = (p.ctx || []).map(line => line.s + ':' + line.fr).join(' | ');
  return [q.type, p.label || '', p.text || '', p.fr || '', p.pic || '', ctx, q.answerFr || ''].join(' || ');
}

export function poolReport() {
  const byCat = {};
  let total = 0;
  let numbers1to20 = 0;
  for (const f of FAMILIES) {
    total += f.count;
    if (f.band === 'n20') numbers1to20 += f.count;
    for (const c of f.cats) byCat[c] = (byCat[c] || 0) + f.count;
  }
  return {
    total,
    numbers1to20,
    byCat,
    families: FAMILIES.map(f => ({ id: f.id, count: f.count, cats: f.cats, band: f.band, format: f.format, dims: f.dims || null }))
  };
}

export function buildAt(familyId, index) {
  const f = byId.get(familyId);
  if (!f) throw new Error('unknown family ' + familyId);
  if (index < 0 || index >= f.count) throw new Error('index out of range ' + familyId + ' ' + index);
  const q = f.build(index);
  q.uid = 'hub:' + q.poolKey;
  return q;
}

export function radixRoundtrip(familyId, index) {
  const f = byId.get(familyId);
  if (!f?.dims) return true;
  return encode(decode(f.dims, index), f.dims) === index;
}

export function checkHubQuestion(q) {
  const errors = [];
  if (!q || typeof q !== 'object') return ['empty'];
  if (!q.en || !/[A-Za-z]/.test(q.en)) errors.push('en');
  if (q.answerFr && norm(q.en) === norm(q.answerFr)) errors.push('en=answer');
  if (!q.why || q.why.length < 8) errors.push('why');
  if (!q.conceptTitle || !q.conceptRule) errors.push('concept');
  if (!q.answerFr) errors.push('answer');
  const tap = new Set(['choose', 'shop', 'gap', 'match', 'clock', 'calendar', 'clock-read']);
  if (!tap.has(q.type)) errors.push('type:' + q.type);
  if (q.type === 'match') {
    if (!q.pairs || q.pairs.length < 3) errors.push('pairs');
    const ids = new Set((q.pairs || []).map(p => p.id));
    const lefts = new Set((q.pairs || []).map(p => norm(p.left)));
    const rights = new Set((q.pairs || []).map(p => norm(p.right)));
    if (ids.size !== q.pairs.length || lefts.size !== q.pairs.length || rights.size !== q.pairs.length) errors.push('pair-unique');
  } else if (q.type === 'clock') {
    if (!(q.answerH >= 1 && q.answerH <= 12) || !MINUTES.includes(q.answerM)) errors.push('clock');
  } else if (q.type === 'calendar') {
    if (!(q.answerDay >= 1 && q.answerDay <= daysInMonth(q.year, q.month))) errors.push('calendar');
  } else {
    const opts = q.options || [];
    if (opts.length < 2) errors.push('opts');
    if (opts.filter(o => o.correct).length !== 1) errors.push('correct-count');
    if (new Set(opts.map(o => norm(o.text))).size !== opts.length) errors.push('dup-opt');
    if (q.type === 'clock-read' && (q.answerH == null || q.answerM == null)) errors.push('face');
    if (q.type === 'shop' && !(q.prompt?.ctx || []).length) errors.push('shop-dialog');
    if (q.type === 'gap' && !(q.prompt?.fr || '').includes('___')) errors.push('gap');
  }
  return errors;
}

function familiesFor(category) {
  if (category === 'combo') return FAMILIES.filter(f => f.cats.includes('combo'));
  if (category === 'all') return FAMILIES.slice();
  return FAMILIES.filter(f => f.cats.includes(category));
}

function pickFamily(category, rng) {
  let pool = familiesFor(category);
  if (!pool.length) pool = FAMILIES;
  if (category === 'all' || category === 'combo') {
    const weights = pool.map(f => Math.min(f.count, 1200));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = rng.int(total);
    for (let i = 0; i < pool.length; i += 1) { if (r < weights[i]) return pool[i]; r -= weights[i]; }
    return pool[0];
  }
  const total = pool.reduce((a, f) => a + f.count, 0);
  let r = rng.int(total);
  for (const f of pool) { if (r < f.count) return f; r -= f.count; }
  return pool[0];
}

export function buildHubQueue(category, seed, count) {
  const rng = makeRng(seed);
  const seen = new Set();
  const out = [];
  let guard = 0;
  while (out.length < count && guard < count * 30) {
    guard += 1;
    const fam = pickFamily(category, rng);
    const i = rng.int(fam.count);
    const key = fam.id + ':' + i;
    if (seen.has(key)) continue;
    seen.add(key);
    const q = buildAt(fam.id, i);
    q.uid = 'hub#' + out.length + ':' + key;
    out.push(q);
  }
  return out;
}

export function hubPlan({ category = 'all', timer = 'aggregate', seconds, seed = 1, count } = {}) {
  const aggregate = timer !== 'per';
  const secs = aggregate
    ? (AGGREGATE_SECONDS.includes(seconds) ? seconds : DEFAULT_AGGREGATE)
    : (PER_QUESTION_SECONDS.includes(seconds) ? seconds : 10);
  const n = count ?? (aggregate ? 80 : 24);
  return {
    category,
    timer: aggregate ? 'aggregate' : 'per',
    seconds: aggregate ? secs : null,
    perItem: aggregate ? null : secs,
    exercises: buildHubQueue(category, seed, n)
  };
}
