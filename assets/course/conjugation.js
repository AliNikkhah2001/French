/** Conjugation for the course verbs.
 * Present is the default (Units 1–17). Passé composé, imparfait and futur simple
 * are added for A2 (Units 22–25). Conditionnel présent and plus-que-parfait
 * are added for Units 29 and 35. The present subjunctive is added for Units 38–39.
 * Six present slots: je, tu, il/elle/on, nous, vous, ils/elles.
 * `conjugate(verb, person, tense)` agrees the past participle for elle/elles.
 */

export const PERSONS = ['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'];
const SLOT = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
const VOWEL_START = /^[aeiouyhâàéèêëîïôûù]/i;

export const IRREGULAR = {
  'être': ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
  'avoir': ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
  'aller': ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
  'faire': ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
  'prendre': ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
  'mettre': ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
  'venir': ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
  'vouloir': ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
  'pouvoir': ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
  'devoir': ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
  'savoir': ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
  'voir': ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
  'dire': ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
  'lire': ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
  'écrire': ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
  'boire': ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
  'sortir': ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'],
  'partir': ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
  'dormir': ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'],
  'mourir': ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'],
  'naître': ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'],
  'ouvrir': ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent']
};

/** Movement verbs that take être in the passé composé (DR MRS VANDERTRAMP, plus passer). */
export const ETRE_VERBS = new Set([
  'aller', 'arriver', 'entrer', 'rentrer', 'rester', 'retourner', 'tomber',
  'monter', 'descendre', 'sortir', 'partir', 'passer', 'venir', 'devenir',
  'revenir', 'naître', 'mourir'
]);

const PARTICIPLE = {
  'être': 'été', 'avoir': 'eu', 'faire': 'fait', 'prendre': 'pris', 'mettre': 'mis',
  'voir': 'vu', 'boire': 'bu', 'lire': 'lu', 'écrire': 'écrit', 'dire': 'dit',
  'vouloir': 'voulu', 'pouvoir': 'pu', 'savoir': 'su', 'devoir': 'dû',
  'ouvrir': 'ouvert', 'offrir': 'offert', 'recevoir': 'reçu', 'vivre': 'vécu',
  'connaître': 'connu', 'naître': 'né', 'mourir': 'mort', 'venir': 'venu',
  'tenir': 'tenu', 'devenir': 'devenu', 'revenir': 'revenu'
};

const IMP_STEM = {
  'être': 'ét', 'avoir': 'av', 'aller': 'all', 'faire': 'fais', 'prendre': 'pren',
  'venir': 'ven', 'voir': 'voy', 'pouvoir': 'pouv', 'vouloir': 'voul', 'devoir': 'dev',
  'savoir': 'sav', 'dire': 'dis', 'boire': 'buv', 'lire': 'lis', 'écrire': 'écriv',
  'mettre': 'mett', 'mourir': 'mour'
};

const FUTUR_STEM = {
  'être': 'ser', 'avoir': 'aur', 'aller': 'ir', 'faire': 'fer', 'pouvoir': 'pourr',
  'vouloir': 'voudr', 'voir': 'verr', 'venir': 'viendr', 'devoir': 'devr', 'savoir': 'saur',
  'tenir': 'tiendr', 'envoyer': 'enverr', 'falloir': 'faudr', 'pleuvoir': 'pleuvr',
  'recevoir': 'recevr', 'mourir': 'mourr', 'courir': 'courr', 'voir': 'verr'
};

const ENDINGS = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
const REFLEX = ['me', 'te', 'se', 'nous', 'vous', 'se'];
const IMP_END = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUT_END = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];

/** 'se lever' → lever, "s'habiller" → habiller. Null when the verb is not pronominal. */
function pronominalStem(infinitive) {
  if (infinitive.startsWith("s'")) return infinitive.slice(2);
  if (infinitive.startsWith('se ')) return infinitive.slice(3);
  return null;
}

function withReflex(slot, form) {
  const pron = REFLEX[slot];
  if ((pron === 'me' || pron === 'te' || pron === 'se') && VOWEL_START.test(form)) return pron[0] + "'" + form;
  return pron + ' ' + form;
}

function reflexToken(person, next) {
  const map = { je: 'me', tu: 'te', il: 'se', elle: 'se', on: 'se', nous: 'nous', vous: 'vous', ils: 'se', elles: 'se' };
  let pron = map[person];
  if ((pron === 'me' || pron === 'te' || pron === 'se') && VOWEL_START.test(next)) pron = pron[0] + "'";
  return pron;
}

function glue(pron, rest) {
  return pron.endsWith("'") ? pron + rest : pron + ' ' + rest;
}

export function regularEr(infinitive) {
  if (!infinitive.endsWith('er')) throw new Error('not an -er verb: ' + infinitive);
  const stem = infinitive.slice(0, -2);
  return ENDINGS.map((ending, slot) => {
    const silent = slot === 0 || slot === 1 || slot === 2 || slot === 5;
    let s = stem;
    if (infinitive === 'appeler' && silent) s = 'appell';
    if (infinitive === 'acheter' && silent) s = 'achèt';
    if (infinitive === 'lever' && silent) s = 'lèv';
    if (/é[^aeiouyé]+$/.test(stem) && silent && infinitive !== 'acheter') s = stem.replace(/é([^aeiouyé]+)$/, 'è$1');
    if (slot === 3 && stem.endsWith('g')) return s + 'e' + ending;
    if (slot === 3 && stem.endsWith('c')) return s.slice(0, -1) + 'ç' + ending;
    return s + ending;
  });
}

function regularIr(infinitive) {
  const stem = infinitive.slice(0, -2);
  return [stem + 'is', stem + 'is', stem + 'it', stem + 'issons', stem + 'issez', stem + 'issent'];
}

function regularRe(infinitive) {
  const stem = infinitive.slice(0, -2);
  return [stem + 's', stem + 's', stem, stem + 'ons', stem + 'ez', stem + 'ent'];
}

function presentForms(infinitive) {
  const stem = pronominalStem(infinitive);
  if (stem) return regularEr(stem).map((form, slot) => withReflex(slot, form));
  if (IRREGULAR[infinitive]) return IRREGULAR[infinitive];
  if (infinitive.endsWith('er')) return regularEr(infinitive);
  if (infinitive.endsWith('ir')) return regularIr(infinitive);
  if (infinitive.endsWith('re')) return regularRe(infinitive);
  throw new Error('no present: ' + infinitive);
}

export function participle(infinitive) {
  if (PARTICIPLE[infinitive]) return PARTICIPLE[infinitive];
  if (infinitive.endsWith('er')) return infinitive.slice(0, -2) + 'é';
  if (infinitive.endsWith('ir')) return infinitive.slice(0, -2) + 'i';
  if (infinitive.endsWith('re')) return infinitive.slice(0, -2) + 'u';
  throw new Error('no participle: ' + infinitive);
}

function agreeParticiple(pp, person) {
  if (pp === 'été') return pp;
  const fem = person === 'elle' || person === 'elles';
  const pl = person === 'nous' || person === 'vous' || person === 'ils' || person === 'elles';
  if (pp === 'dû') {
    if (fem && pl) return 'dues';
    if (fem) return 'due';
    if (pl) return 'dus';
    return 'dû';
  }
  let out = pp;
  if (fem && !out.endsWith('e')) out += 'e';
  if (pl && !out.endsWith('s')) out += 's';
  return out;
}

function usesEtre(lexical, reflex) {
  return reflex || ETRE_VERBS.has(lexical);
}

function pcForm(infinitive, person) {
  const stem = pronominalStem(infinitive);
  const lexical = stem || infinitive;
  const etre = usesEtre(lexical, Boolean(stem));
  const aux = presentForms(etre ? 'être' : 'avoir')[SLOT[person]];
  const pp = agreeParticiple(etre ? participle(lexical) : participle(lexical), etre ? person : 'il');
  if (stem) return glue(reflexToken(person, aux), aux + ' ' + pp);
  return aux + ' ' + pp;
}

function impStem(infinitive) {
  if (IMP_STEM[infinitive]) return IMP_STEM[infinitive];
  if (infinitive.endsWith('er')) return infinitive.slice(0, -2);
  if (infinitive.endsWith('ir')) {
    const nous = (IRREGULAR[infinitive] || regularIr(infinitive))[3];
    return nous.includes('iss') ? infinitive.slice(0, -2) + 'iss' : infinitive.slice(0, -2);
  }
  if (infinitive.endsWith('re')) return infinitive.slice(0, -2);
  throw new Error('no imparfait: ' + infinitive);
}

function imparfaitForm(infinitive, person) {
  const stem = pronominalStem(infinitive);
  const lexical = stem || infinitive;
  const form = impStem(lexical) + IMP_END[SLOT[person]];
  if (stem) return glue(reflexToken(person, form), form);
  return form;
}

function futurStem(infinitive) {
  if (FUTUR_STEM[infinitive]) return FUTUR_STEM[infinitive];
  if (infinitive.endsWith('re')) return infinitive.slice(0, -1);
  return infinitive;
}

function futurForm(infinitive, person) {
  const stem = pronominalStem(infinitive);
  const lexical = stem || infinitive;
  const form = futurStem(lexical) + FUT_END[SLOT[person]];
  if (stem) return glue(reflexToken(person, form), form);
  return form;
}

/** Conditionnel présent: futur stem + imparfait endings (je parlerais, je voudrais). */
function conditionnelForm(infinitive, person) {
  const stem = pronominalStem(infinitive);
  const lexical = stem || infinitive;
  const form = futurStem(lexical) + IMP_END[SLOT[person]];
  if (stem) return glue(reflexToken(person, form), form);
  return form;
}

/** Present subjunctive of the verbs whose ils-stem is not the subjunctive stem. */
const SUBJ = {
  'être': ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
  'avoir': ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
  'aller': ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
  'faire': ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
  'pouvoir': ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
  'savoir': ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
  'vouloir': ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent']
};

/**
 * Present subjunctive. Regular verbs take the ils stem for je/tu/il/ils
 * and the nous stem for nous/vous (parle/parlions, finisse/finissions).
 */
function subjonctifForm(infinitive, person) {
  const stem = pronominalStem(infinitive);
  const lexical = stem || infinitive;
  let form;
  if (SUBJ[lexical]) form = SUBJ[lexical][SLOT[person]];
  else {
    const pres = presentForms(lexical);
    const ilsStem = pres[5].replace(/ent$/, '');
    let nousStem = pres[3].replace(/ons$/, '');
    if (nousStem.endsWith('ç')) nousStem = nousStem.slice(0, -1) + 'c';
    if (lexical.endsWith('ger') && nousStem.endsWith('ge')) nousStem = nousStem.slice(0, -1);
    const slot = SLOT[person];
    form = ((slot === 3 || slot === 4) ? nousStem : ilsStem) + ['e', 'es', 'e', 'ions', 'iez', 'ent'][slot];
  }
  if (stem) return glue(reflexToken(person, form), form);
  return form;
}

/** Plus-que-parfait: imparfait of avoir or être + past participle (j'avais parlé, elle était allée). */
function pqpForm(infinitive, person) {
  const stem = pronominalStem(infinitive);
  const lexical = stem || infinitive;
  const etre = usesEtre(lexical, Boolean(stem));
  const aux = imparfaitForm(etre ? 'être' : 'avoir', person);
  const pp = agreeParticiple(participle(lexical), etre ? person : 'il');
  if (stem) return glue(reflexToken(person, aux), aux + ' ' + pp);
  return aux + ' ' + pp;
}

/** Present by default. tense: 'present' | 'pc' | 'imparfait' | 'futur' | 'cond' | 'pqp' | 'subj'. */
export function forms(infinitive, tense = 'present') {
  if (tense === 'present') return presentForms(infinitive);
  const persons = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  return persons.map(p => conjugate(infinitive, p, tense));
}

export function conjugate(infinitive, person, tense = 'present') {
  if (tense === 'present') return presentForms(infinitive)[SLOT[person]];
  if (tense === 'pc') return pcForm(infinitive, person);
  if (tense === 'imparfait') return imparfaitForm(infinitive, person);
  if (tense === 'futur') return futurForm(infinitive, person);
  if (tense === 'cond') return conditionnelForm(infinitive, person);
  if (tense === 'pqp') return pqpForm(infinitive, person);
  if (tense === 'subj') return subjonctifForm(infinitive, person);
  throw new Error('unknown tense: ' + tense);
}

/** 'je' + 'habite' → "j'habite"; returns the subject as written before the form. */
export function subjectFor(person, form) {
  if (person === 'je' && VOWEL_START.test(form)) return "j'";
  return person;
}

export function withSubject(person, form) {
  const subject = subjectFor(person, form);
  return subject.endsWith("'") ? subject + form : subject + ' ' + form;
}

/** Negative present: je ne parle pas / je n'habite pas. */
export function negative(person, form) {
  const ne = VOWEL_START.test(form) ? "n'" : 'ne ';
  return person + ' ' + ne + form + ' pas';
}
