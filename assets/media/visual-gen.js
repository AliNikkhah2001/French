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
  return 'Voici ' + left + ' et ' + right + '.';
}

export function exScene(items, rng) {
  const nouns = uniquePicItems(items.filter(i => i.kind === 'noun' || /^(un |une |le |la |l'|les )/i.test(i.fr)));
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

/** Swap a few intro/match slots for the new visual types when enough pictures exist. */
export function applyVisualLesson(exercises, index, nodeId, items, rng) {
  const pool = visualPool(index, nodeId);
  const picturedHere = pictured(items);
  const out = exercises.slice();
  if (picturedHere.length && pool.length >= 4) {
    const idx = out.findIndex(ex => ex.type === 'picture' || ex.type === 'pick-meaning');
    const choice = exPicChoice(index, nodeId, picturedHere[0], rng, pool);
    if (choice && idx >= 0) out[idx] = choice;
    else if (choice) out.splice(Math.min(1, out.length), 0, choice);
  }
  const matchIdx = out.findIndex(ex => ex.type === 'match');
  const picMatch = exPicMatch(picturedHere.length >= 3 ? picturedHere : pool, rng);
  if (picMatch && matchIdx >= 0) out[matchIdx] = picMatch;
  const scene = exScene(pool, rng);
  if (scene) {
    const replaceAt = out.findIndex(ex => ex.type === 'pick-french' || ex.type === 'choose');
    if (replaceAt >= 0) out[replaceAt] = scene;
    else if (out.length < 20) out.push(scene);
  }
  return out;
}
