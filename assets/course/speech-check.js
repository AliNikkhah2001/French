/** Speech matching for microphone exercises. No DOM. */
import { levenshtein, norm } from './text.js';
import { numberToFrench } from './fr-numbers.js';
import { timeOfficial } from './fr-time.js';

const COVERAGE_MIN = 0.75;
const SIMILARITY_MIN = 0.85;
const NUMBER_WORDS = new Set([
  'zero', 'un', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
  'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'vingt', 'vingts', 'trente', 'quarante',
  'cinquante', 'soixante', 'cent', 'cents', 'mille'
]);

const CANON = {
  et: 'est', ai: 'est', est: 'est',
  a: 'a',
  ces: 'cest', ses: 'cest', cest: 'cest', sest: 'cest',
  leur: 'heure', lheure: 'heure', heure: 'heure',
  vin: 'vingt', vingt: 'vingt',
  sans: 'cent', cent: 'cent'
};

function safeNumber(n) {
  const v = Number(n);
  if (!Number.isFinite(v) || v < 0 || v > 999999) return String(n);
  try { return numberToFrench(v); } catch { return String(n); }
}

function safeTime(h, m) {
  const hour = Number(h); const minute = Number(m) || 0;
  if (!Number.isFinite(hour) || hour < 0 || hour > 24 || minute < 0 || minute > 59) return String(h) + ' h';
  try { return timeOfficial(hour, minute); } catch { return String(h) + ' h'; }
}

/** Digits, clock times, case, accents, punctuation, apostrophes and hyphens → comparable French words. */
export function prepareSpeechText(value) {
  let s = String(value || '').replace(/[’‘‛]/g, "'");
  s = s.replace(/\b(\d{1,2})\s*[:hH]\s*(\d{2})\b/g, (_, h, m) => ' ' + safeTime(h, m) + ' ');
  s = s.replace(/\b(\d{1,2})\s*[hH](?:eures?)?\b/g, (_, h) => ' ' + safeTime(h, 0) + ' ');
  s = s.replace(/\b\d{1,6}\b/g, n => ' ' + safeNumber(n) + ' ');
  s = norm(s).replace(/['\-]/g, ' ').replace(/\s+/g, ' ').trim();
  return s;
}

export function speechTokens(value) {
  const raw = prepareSpeechText(value).split(' ').filter(Boolean);
  const out = [];
  for (let i = 0; i < raw.length; i += 1) {
    const a = raw[i]; const b = raw[i + 1];
    if (a === 'l' && b === 'heure') { out.push('heure'); i += 1; continue; }
    if ((a === 'c' || a === 's') && b === 'est') { out.push('cest'); i += 1; continue; }
    out.push(CANON[a] || a);
  }
  return out;
}

function tokenMatch(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  if ((CANON[a] || a) === (CANON[b] || b)) return true;
  if (a.length >= 3 && b.length >= 3 && levenshtein(a, b) <= 1) return true;
  return false;
}

function lcsHits(want, got) {
  const n = want.length; const m = got.length;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      dp[i][j] = tokenMatch(want[i - 1], got[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[n][m];
}

function joinedSimilarity(want, got) {
  const a = want.join(''); const b = got.join('');
  const len = Math.max(a.length, b.length);
  if (!len) return 0;
  return 1 - levenshtein(a, b) / len;
}

function alignWords(want, got) {
  const used = new Set();
  return want.map(word => {
    const index = got.findIndex((candidate, i) => !used.has(i) && tokenMatch(word, candidate));
    if (index >= 0) { used.add(index); return { word, heard: got[index], hit: true }; }
    return { word, heard: '', hit: false };
  });
}

/** Compare one target sentence with one recogniser transcript. */
export function speechMatch(target, heard) {
  const want = speechTokens(target);
  const got = speechTokens(heard);
  if (!want.length) return { ok: false, score: 0, coverage: 0, similarity: 0, words: [], heard: String(heard || ''), target: String(target || '') };
  const coverage = lcsHits(want, got) / want.length;
  const similarity = joinedSimilarity(want, got);
  const score = Math.max(coverage, similarity);
  const words = alignWords(want, got);
  const missedNumber = words.some(row => !row.hit && NUMBER_WORDS.has(row.word));
  const ok = !missedNumber && (coverage >= COVERAGE_MIN || similarity >= SIMILARITY_MIN);
  return { ok, score, coverage, similarity, words, heard: String(heard || ''), target: String(target || '') };
}

export function speechScore(target, heard) {
  return speechMatch(target, heard).score;
}

/** True when any target matches any alternative. */
export function speechAccepted(targets, heardList) {
  return Boolean(bestSpeechMatch(targets, heardList)?.ok);
}

export function bestSpeechMatch(targets, heardList) {
  const options = (Array.isArray(targets) ? targets : [targets]).filter(Boolean);
  const heard = (Array.isArray(heardList) ? heardList : [heardList]).map(h => String(h || '').trim()).filter(Boolean);
  let best = null;
  options.forEach(target => {
    heard.forEach(h => {
      const match = speechMatch(target, h);
      if (!best || match.score > best.score || (match.ok && !best.ok)) best = match;
    });
  });
  return best;
}

const ARTICLE = /^(le|la|les|un|une|des|l'|l)\s+/i;

/** Dictionary speak-it: ignore a leading article on either side. */
export function stripSpeechArticles(value) {
  return String(value || '').replace(/[’‘‛]/g, "'").replace(ARTICLE, '').trim();
}

export function wordAccepted(target, heardList) {
  const bare = stripSpeechArticles(target);
  const heard = (Array.isArray(heardList) ? heardList : [heardList]).map(stripSpeechArticles);
  return speechAccepted([target, bare], heard.concat(Array.isArray(heardList) ? heardList : [heardList]));
}
