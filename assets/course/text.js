/** Text helpers shared by the lesson engine, generator and validator. No DOM. */

export function norm(value) {
  return String(value || '')
    .replace(/[’‘‛]/g, "'")
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[«»“”"!?.,;:…()\[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Same as norm but keeps accents (used to tell accent-only mistakes apart). */
export function normKeepAccents(value) {
  return String(value || '')
    .replace(/[’‘‛]/g, "'")
    .toLowerCase()
    .replace(/[«»“”"!?.,;:…()\[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const EDGE_PUNCT = /^[«»“”"!?.,;:…()\[\]\-–—]+|[«»“”"!?.,;:…()\[\]\-–—]+$/g;

/** Word tiles for a French sentence: punctuation is never a tile, apostrophes and hyphens stay inside words. */
export function tokensOf(sentence) {
  return String(sentence || '')
    .replace(/[’‘‛]/g, "'")
    .split(/\s+/)
    .map(token => token.replace(EDGE_PUNCT, ''))
    .filter(token => /[\p{L}\p{N}]/u.test(token));
}

export function sameTokens(a, b) {
  if (a.length !== b.length) return false;
  return a.every((token, i) => norm(token) === norm(b[i]));
}

export function levenshtein(a, b) {
  const s = String(a); const t = String(b);
  if (s === t) return 0;
  const row = Array.from({ length: t.length + 1 }, (_, i) => i);
  for (let i = 1; i <= s.length; i += 1) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= t.length; j += 1) {
      const temp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (s[i - 1] === t[j - 1] ? 0 : 1));
      prev = temp;
    }
  }
  return row[t.length];
}

/** Lenient speech check: share of target words heard (accents, punctuation, case ignored; small slips allowed). */
export function speechScore(target, heard) {
  const want = norm(target).split(' ').filter(Boolean);
  const got = norm(heard).split(' ').filter(Boolean);
  if (!want.length) return 0;
  let hit = 0;
  const used = new Set();
  want.forEach(word => {
    const allowance = word.length >= 6 ? 2 : word.length >= 4 ? 1 : 0;
    const index = got.findIndex((candidate, i) => !used.has(i) && levenshtein(word, candidate) <= allowance);
    if (index >= 0) { used.add(index); hit += 1; }
  });
  return hit / want.length;
}

export function speechAccepted(targets, heardList, threshold = 0.6) {
  const options = Array.isArray(targets) ? targets : [targets];
  const heard = Array.isArray(heardList) ? heardList : [heardList];
  return options.some(target => heard.some(h => speechScore(target, h) >= threshold));
}

export function digitsOnly(value) {
  return String(value || '').replace(/[^0-9,]/g, '');
}

/** Small seeded random generator so lessons are reproducible in tests. */
export function makeRng(seed = Date.now()) {
  let a = (Number(seed) >>> 0) || 1;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (n) => Math.floor(next() * n),
    pick: (list) => list[Math.floor(next() * list.length)],
    shuffle: (list) => {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(next() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
  };
}

export function hashString(value) {
  let h = 2166136261;
  const s = String(value);
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
