/** Present-tense conjugation for the verbs of Units 1–4. Six forms: je, tu, il/elle/on, nous, vous, ils/elles. */

export const PERSONS = ['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'];
const SLOT = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };

export const IRREGULAR = {
  'être': ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
  'avoir': ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
  'aller': ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
  'faire': ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
  'prendre': ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
  'mettre': ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
  'venir': ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
  'vouloir': ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
  'pouvoir': ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent']
};

const ENDINGS = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
const REFLEX = ['me', 'te', 'se', 'nous', 'vous', 'se'];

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

export function forms(infinitive) {
  const stem = pronominalStem(infinitive);
  if (stem) return regularEr(stem).map((form, slot) => withReflex(slot, form));
  return IRREGULAR[infinitive] || regularEr(infinitive);
}

export function conjugate(infinitive, person) {
  return forms(infinitive)[SLOT[person]];
}

const VOWEL_START = /^[aeiouyhâàéèêëîïôûù]/i;

/** 'je' + 'habite' → "j'habite"; returns the subject as written before the form. */
export function subjectFor(person, form) {
  if (person === 'je' && VOWEL_START.test(form)) return "j'";
  return person;
}

export function withSubject(person, form) {
  const subject = subjectFor(person, form);
  return subject.endsWith("'") ? subject + form : subject + ' ' + form;
}

/** Negative: je ne parle pas / je n'habite pas. */
export function negative(person, form) {
  const ne = VOWEL_START.test(form) ? "n'" : 'ne ';
  return person + ' ' + ne + form + ' pas';
}
