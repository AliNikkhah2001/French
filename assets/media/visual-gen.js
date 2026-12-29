/** Visual exercise builders: picture choice, image-to-word match, scene sentences. Pure and seeded. */
import { picOf } from './item-pics.js';

function opt(text, correct, extra = {}) { return { text, correct: Boolean(correct), ...extra }; }

function pictured(items) {
  return items.filter(item => picOf(item));
}

function uniquePicItems(items) {
  const seen = new Set();
  const out = [];
  items.forEach(item => {
    const pic = picOf(item);
    if (!pic || seen.has(pic) || seen.has(item.fr)) return;
    seen.add(pic); seen.add(item.fr);
    out.push(item);
  });
  return out;
}

export function exPicChoice(index, nodeId, item, rng, pool) {
  const pic = picOf(item);
  if (!pic) return null;
  const others = uniquePicItems(rng.shuffle(pool.filter(other => other.id !== item.id && picOf(other) && picOf(other) !== pic)));
  if (others.length < 3) return null;
  const picks = [item, ...others.slice(0, 3)];
  return {
    type: 'pic-choice', fmt: 'see', itemIds: [item.id],
    prompt: { fr: item.fr, audio: item.say || item.fr, label: 'Touchez l’image' },
    options: rng.shuffle(picks.map(p => opt(p.fr, p.id === item.id, { pic: picOf(p), itemId: p.id, audio: p.say || p.fr }))),
    answerFr: item.fr, why: item.why
  };
}

export function exPicMatch(items, rng) {
  const picks = uniquePicItems(items).slice(0, 4);
  if (picks.length < 3) return null;
  const pairs = picks.map(item => ({ id: item.id, left: item.fr, right: item.en, audio: item.say || item.fr, pic: picOf(item), itemId: item.id }));
  return { type: 'pic-match', fmt: 'match', itemIds: picks.map(i => i.id), prompt: { label: 'Image ↔ mot' }, pairs: rng.shuffle(pairs), answerFr: picks.map(i => i.fr).join(', ') };
}

function sceneLine(a, b) {
  const left = a.fr.replace(/^[A-ZÀ-Ý]/, ch => ch.toLowerCase());
  const right = b.fr.replace(/^[A-ZÀ-Ý]/, ch => ch.toLowerCase());
  return 'Il y a ' + left + ' et ' + right + '.';
}

const ABSTRACT_NOUN = /accent|cédille|cedille|prénom|prenom|nom de famille|pause|nationalité|langue|numéro|minute|heure|semaine|mois|année|date|métier|question/i;

function concreteNoun(item) {
  if (item.kind !== 'noun') return false;
  if (ABSTRACT_NOUN.test(item.fr) || ABSTRACT_NOUN.test(item.en || '')) return false;
  const pic = picOf(item) || '';
  if (!pic || /[\u{1F1E6}-\u{1F1FF}]/u.test(pic)) return false;
  return /^(un |une |le |la |l'|les |des )/i.test(item.fr);
}

export function exScene(items, rng) {
  const nouns = uniquePicItems(items.filter(concreteNoun));
  if (nouns.length < 4) return null;
  const chosen = rng.shuffle(nouns).slice(0, 2);
  const rest = rng.shuffle(nouns.filter(n => !chosen.includes(n)));
  if (rest.length < 2) return null;
  const right = sceneLine(chosen[0], chosen[1]);
  const wrong = [sceneLine(chosen[0], rest[0]), sceneLine(rest[0], rest[1])];
  if (new Set([right, ...wrong]).size < 3) return null;
  return {
    type: 'scene', fmt: 'see', itemIds: chosen.map(i => i.id),
    prompt: {
      label: 'Que se passe-t-il ?',
      pics: chosen.map(i => ({ pic: picOf(i), itemId: i.id })),
      text: 'What is happening?'
    },
    options: rng.shuffle([opt(right, true), ...wrong.map(w => opt(w, false))]),
    answerFr: right
  };
}

export function visualPool(index, nodeId) {
  const known = [...(index.introduced.get(nodeId) || [])].map(id => index.items.get(id)).filter(Boolean);
  return pictured(known);
}

function itemCounts(list, items) {
  return items.map(item => list.filter(ex => (ex.itemIds || []).includes(item.id)).length);
}

function keepsCoverage(list, items) {
  return items.every(item => {
    const hits = list.filter(ex => (ex.itemIds || []).includes(item.id));
    const fmts = new Set(hits.map(ex => ex.fmt || ex.type));
    return hits.length >= 2 && fmts.size >= 2;
  });
}

function replaceIfSafe(list, idx, next, items) {
  if (idx < 0 || !next) return list;
  const copy = list.slice();
  copy[idx] = next;
  return keepsCoverage(copy, items) ? copy : list;
}

/** Swap a few intro/match slots for the new visual types when enough pictures exist. */
export function applyVisualLesson(exercises, index, nodeId, items, rng) {
  const pool = visualPool(index, nodeId);
  const picturedHere = pictured(items);
  let out = exercises.slice();
  if (picturedHere.length && pool.length >= 4) {
    const idx = out.findIndex(ex => ex.type === 'picture' || ex.type === 'pick-meaning');
    const choice = exPicChoice(index, nodeId, picturedHere[0], rng, pool);
    out = replaceIfSafe(out, idx, choice, items);
  }
  const matchIdx = out.findIndex(ex => ex.type === 'match');
  const picMatch = exPicMatch(picturedHere.length >= 3 ? picturedHere : pool, rng);
  out = replaceIfSafe(out, matchIdx, picMatch, items);
  const scene = exScene(pool, rng);
  if (scene && !out.some(ex => ex.type === 'scene')) {
    const preferred = out.findIndex(ex => ex.type === 'pick-french' || ex.type === 'choose');
    const next = replaceIfSafe(out, preferred, scene, items);
    if (next !== out) out = next;
    else {
      for (let i = out.length - 1; i >= 0; i -= 1) {
        if (out[i].type === 'speak' || out[i].fmt === 'story' || out[i].type === 'pic-choice' || out[i].type === 'pic-match') continue;
        const swapped = replaceIfSafe(out, i, scene, items);
        if (swapped !== out) { out = swapped; break; }
      }
    }
  }
  return out;
}
