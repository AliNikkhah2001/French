/** Step 8 helpers: WebVTT karaoke, known-word share, series progress. */
import { store } from '../v6/util.js';

const SRS_KEY = 'lpf-srs-v2';
const DECK_KEY = 'lpf-deck-v1';
export const SERIES_KEY = 'lpf-reels-series-v1';

export function parseVtt(text) {
  const cues = [];
  const blocks = String(text || '').replace(/\r/g, '').split(/\n\n+/);
  for (const block of blocks) {
    const lines = block.split('\n').filter(Boolean);
    const time = lines.find((l) => l.includes('-->'));
    if (!time) continue;
    const [a, b] = time.split('-->').map((s) => s.trim().split(' ')[0]);
    const body = lines.slice(lines.indexOf(time) + 1).join(' ').replace(/<[^>]+>/g, '').trim();
    if (!body) continue;
    cues.push({ start: stamp(a), end: stamp(b), text: body });
  }
  return cues;
}

function stamp(value) {
  const p = String(value || '0').split(':').map(Number);
  if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
  if (p.length === 2) return p[0] * 60 + p[1];
  return Number(p[0]) || 0;
}

export function cueAt(cues, t) {
  return cues.find((c) => t >= c.start && t < c.end) || null;
}

export function wordsOf(text) {
  return String(text || '').split(/(\s+)/);
}

function knownSet() {
  const deck = store.get(DECK_KEY, {});
  const srs = store.get(SRS_KEY, {});
  const known = new Set(Object.keys(deck).map((w) => w.toLowerCase()));
  Object.entries(srs).forEach(([k, v]) => {
    if (k.startsWith('item:') && (v.box || 0) >= 3) known.add(k.slice(5).toLowerCase());
  });
  return known;
}

export function knownShare(reel) {
  const known = knownSet();
  const bag = [];
  (reel.glossary || []).forEach((g) => bag.push(...String(g.fr || '').toLowerCase().split(/\s+/)));
  (reel.sentences || []).forEach((s) => bag.push(...String(s.fr || '').toLowerCase().split(/\s+/)));
  const words = bag.map((w) => w.replace(/[^a-zàâäéèêëïîôùûüçœ'-]/gi, '')).filter((w) => w.length > 2);
  if (!words.length) return 0.5;
  const hit = words.filter((w) => known.has(w)).length;
  return hit / words.length;
}

export function adaptiveSort(reels) {
  return reels.slice().sort((a, b) => {
    const da = Math.abs(knownShare(a) - 0.9);
    const db = Math.abs(knownShare(b) - 0.9);
    if (da !== db) return da - db;
    return String(a.level).localeCompare(String(b.level));
  });
}

export function seriesLoad() {
  return store.get(SERIES_KEY, { done: {}, last: null });
}
export function seriesMark(seriesId, reelId) {
  const s = seriesLoad();
  s.done[seriesId] = s.done[seriesId] || {};
  s.done[seriesId][reelId] = Date.now();
  s.last = { seriesId, reelId, at: Date.now() };
  store.set(SERIES_KEY, s);
}
