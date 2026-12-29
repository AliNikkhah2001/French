/** Optional CEFR packs from wordhoard. Progress is counted from the existing deck and SRS. */
import { store, loadJson, fold } from '../v6/util.js';
import { emptyRecord } from '../course/srs.js';

const PACKS_URL = 'assets/data/cefr-packs.json';
const DECK_KEY = 'lpf-deck-v1';
const SRS_KEY = 'lpf-srs-v2';
const PREF_KEY = 'lpf-cefr-packs-v1';

let PACKS = null;

export async function packsData() {
  if (!PACKS) PACKS = await loadJson(PACKS_URL);
  return PACKS;
}

export function packPrefs() {
  return store.get(PREF_KEY, { enabled: {} });
}

export function setPackEnabled(id, on) {
  const prefs = packPrefs();
  prefs.enabled = prefs.enabled || {};
  prefs.enabled[id] = Boolean(on);
  store.set(PREF_KEY, prefs);
  return prefs;
}

export function knownSet(deck = store.get(DECK_KEY, {}), srs = store.get(SRS_KEY, {})) {
  const known = new Set();
  Object.keys(deck || {}).forEach((k) => known.add(fold(k)));
  Object.keys(srs || {}).forEach((k) => {
    if (k.startsWith('word:') && (srs[k].seen || 0) > 0) known.add(fold(k.slice(5)));
  });
  return known;
}

export function levelProgress(data, known = knownSet()) {
  const out = {};
  for (const level of ['A1', 'A2', 'B1', 'B2']) {
    const words = (data.words || []).filter((w) => w.level === level);
    const met = words.filter((w) => known.has(fold(w.lemma))).length;
    out[level] = { met, total: words.length };
  }
  return out;
}

export function addPackToDeck(pack, data, now = Date.now()) {
  const deck = store.get(DECK_KEY, {});
  const srs = store.get(SRS_KEY, {});
  const byLemma = new Map((data.words || []).map((w) => [w.lemma, w]));
  let added = 0;
  (pack.lemmas || []).forEach((lemma) => {
    const word = byLemma.get(lemma);
    if (!word) return;
    const key = fold(lemma) === lemma ? lemma : lemma;
    if (deck[lemma] || deck[fold(lemma)]) return;
    deck[lemma] = {
      at: now,
      src: 'pack',
      pack: pack.id,
      level: word.level,
      front: lemma,
      back: word.en || '',
      tags: [word.level, pack.topic]
    };
    if (!srs['word:' + lemma]) srs['word:' + lemma] = emptyRecord(now);
    added += 1;
  });
  store.set(DECK_KEY, deck);
  store.set(SRS_KEY, srs);
  setPackEnabled(pack.id, true);
  return added;
}
