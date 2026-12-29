/**
 * Session composer: mixes a lesson's new material with the mistake queue and earlier items answered right,
 * then orders them as a braid (new → mistake → earlier right), with spacing rules.
 * Pure and seeded: the validator runs it with synthetic memory stores.
 */
import { makeRng } from './text.js';
import { buildLesson, exListenPick, exPickMeaning, exPickFrench, exPicture, exBuild, SESSION_MAX } from './generator.js';
import { mistakeQueue, reviewQueue, weakestFmt, PRODUCTION } from './srs.js';
import { applyAdaptivePace } from './pacing.js';
import { applyLessonPace } from './lesson-pace.js';
import { picOf } from '../media/item-pics.js';

export const STAGES = [
  { id: 'start', mix: { new: 0.6, mistakes: 0.15, review: 0.25 } },
  { id: 'building', mix: { new: 0.5, mistakes: 0.2, review: 0.3 } },
  { id: 'consolidating', mix: { new: 0.4, mistakes: 0.2, review: 0.4 } },
  { id: 'a2', mix: { new: 0.35, mistakes: 0.2, review: 0.45 } }
];
export const MISTAKE_CAP = 0.25;

export function stageFor(unitIndex, knownItems = 0) {
  if (unitIndex <= 1 && knownItems < 80) return STAGES[0];
  if (unitIndex <= 7) return STAGES[1];
  if (unitIndex <= 16) return STAGES[2];
  return STAGES[3];
}

/** Accuracy under 70% over the last 2 lessons moves 10 points new → review; over 92% moves 10 points review → new. */
export function mixFor(stage, recentAcc = []) {
  const mix = { ...stage.mix };
  if (recentAcc.length >= 2) {
    const avg = recentAcc.reduce((a, b) => a + b, 0) / recentAcc.length;
    if (avg < 70) { mix.new -= 0.1; mix.review += 0.1; }
    else if (avg > 92 && mix.review >= 0.1) { mix.new += 0.1; mix.review -= 0.1; }
  }
  return mix;
}

const sentencesByItem = new WeakMap();
function sentenceIndex(index) {
  if (sentencesByItem.has(index)) return sentencesByItem.get(index);
  const map = new Map();
  index.nodes.forEach(node => (node.sentences || []).forEach(s => (s.uses || []).forEach(id => {
    if (!map.has(id)) map.set(id, []);
    map.get(id).push({ s, node });
  })));
  sentencesByItem.set(index, map);
  return map;
}

/** One exercise for an earlier item, in the format its memory calls for (box 1 see, box 2 listen, box 3+ produce). */
export function memoryExercise(index, nodeId, item, rec, rng, pool) {
  const pos = index.nodes.findIndex(n => n.id === nodeId);
  const fmt = weakestFmt(rec);
  const box = rec?.box ?? 2;
  let want = box <= 1 ? 'see' : box === 2 ? 'listen' : 'produce';
  if (pool === 'mistake' && fmt) want = fmt === 'see' || fmt === 'listen' ? fmt : 'produce';
  if (want === 'produce') {
    const options = (sentenceIndex(index).get(item.id) || []).filter(x => index.nodes.indexOf(x.node) <= pos && (x.s.uses || []).every(id => index.introduced.get(nodeId)?.has(id)));
    if (options.length && rng.next() < 0.5) {
      const pick = rng.pick(options);
      const unitSentences = index.course.units.find(u => u.id === pick.node.unitId).nodes.flatMap(n => n.sentences || []);
      return exBuild(pick.s, unitSentences, rng, false);
    }
    return exPickFrench(index, nodeId, item, rng) || exPickMeaning(index, nodeId, item, rng);
  }
  if (want === 'listen') return exListenPick(index, nodeId, item, rng) || exPickMeaning(index, nodeId, item, rng);
  return (picOf(item) ? exPicture(index, nodeId, item, rng) : null) || exPickMeaning(index, nodeId, item, rng);
}

function fmtCount(list, id) { return new Set(list.filter(e => (e.itemIds || []).includes(id)).map(e => e.fmt || e.type)).size; }

/** Drops lesson exercises down to n while every new item keeps ≥2 formats and a listening exercise remains. */
export function trimCore(core, n, newIds) {
  const kept = core.slice();
  const dropped = [];
  const skill = e => e.type === 'clock' || e.type === 'calendar' || (e.itemIds || []).some(id => id === 'time' || id === 'date');
  const minSkill = Math.min(3, core.filter(skill).length);
  for (let i = kept.length - 1; i >= 0 && kept.length > n; i -= 1) {
    const ex = kept[i];
    if (i < newIds.size) continue;
    if (skill(ex) && kept.filter(skill).length <= minSkill) continue;
    if ((ex.type === 'clock' || ex.type === 'calendar') && kept.filter(e => e.type === ex.type).length <= 1) continue;
    if ((ex.type === 'scene' || ex.type === 'pic-choice' || ex.type === 'pic-match') && kept.filter(e => e.type === ex.type).length <= 1) continue;
    const rest = kept.filter((_, k) => k !== i);
    const coverageOk = (ex.itemIds || []).filter(id => newIds.has(id)).every(id => fmtCount(rest, id) >= 2 && rest.filter(e => (e.itemIds || []).includes(id)).length >= 2);
    const listenOk = rest.some(e => e.fmt === 'listen');
    if (coverageOk && listenOk) { dropped.unshift(ex); kept.splice(i, 1); }
  }
  return { kept, dropped };
}

function clash(a, b) {
  if (!a || !b) return false;
  const ids = new Set(a.itemIds || []);
  return (b.itemIds || []).some(id => ids.has(id) && !/^(time|date|phone|price)$/.test(id));
}

/** Braid: warm-up win, then new → mistake → earlier-right by deficit, with spacing (same item ≥3 apart, no type twice in a row, ≤2 production in a row). */
export function braid(lists, rng) {
  const pools = { n: lists.n.slice(), w: lists.w.slice(), c: lists.c.slice() };
  const total = pools.n.length + pools.w.length + pools.c.length;
  if (!total) return [];
  const share = { n: pools.n.length / total, w: pools.w.length / total, c: pools.c.length / total };
  const used = { n: 0, w: 0, c: 0 };
  const out = [];
  const next = { n: 'w', w: 'c', c: 'n' };
  let last = 'c';
  if (pools.c.length) { out.push(pools.c.shift()); used.c += 1; }
  const fits = (ex) => {
    const a = out[out.length - 1]; const b = out[out.length - 2];
    if (clash(a, ex) || clash(b, ex)) return false;
    if (a && a.type === ex.type && ex.type !== 'story-q') return false;
    const prod = e => e && PRODUCTION.has(e.fmt);
    if (prod(ex) && prod(a) && prod(b)) return false;
    return true;
  };
  while (pools.n.length + pools.w.length + pools.c.length) {
    const pos = out.length + 1;
    const order = ['n', 'w', 'c'].filter(k => pools[k].length)
      .sort((x, y) => ((share[y] * pos - used[y]) - (share[x] * pos - used[x])) || ((x === next[last] ? -1 : 0) - (y === next[last] ? -1 : 0)));
    let placed = false;
    for (const k of order) {
      const look = pools[k].slice(0, k === 'n' ? 3 : 5);
      const j = look.findIndex(fits);
      if (j >= 0) { out.push(pools[k].splice(j, 1)[0]); used[k] += 1; last = k; placed = true; break; }
    }
    if (!placed) { const k = order[0]; out.push(pools[k].shift()); used[k] += 1; last = k; }
  }
  return out;
}

/**
 * Builds a lesson session with the review mix.
 * opts.store: SRS v2 store (null = no history: earlier items fill the review share).
 */
export function composeLesson(index, nodeId, seed = Date.now(), opts = {}) {
  const { store = null, speaking = true, now = Date.now(), recentAcc = [], paceStreak = 0, lessonPace = null } = opts;
  const node = index.byId.get(nodeId);
  const base = buildLesson(index, nodeId, seed, { speaking });
  const rng = makeRng((seed * 7919 + 17) >>> 0);
  const tail = base.filter(e => e.fmt === 'story');
  const speak = base.find(e => e.type === 'speak');
  const core = base.filter(e => e.fmt !== 'story' && e.type !== 'speak' && (!e.review || e.type === 'clock' || e.type === 'calendar'));
  const here = new Set(node.items || []);
  const known = index.introduced.get(nodeId) || new Set();
  const slots = SESSION_MAX - tail.length - (speak ? 1 : 0);
  const mix = applyLessonPace(applyAdaptivePace(mixFor(stageFor(node.unitIndex, known.size), recentAcc), paceStreak), lessonPace);
  const earlierId = key => { if (!key.startsWith('item:')) return null; const id = key.slice(5); return known.has(id) && !here.has(id) && index.items.has(id) ? id : null; };
  const mistakeIds = store ? mistakeQueue(store, key => Boolean(earlierId(key))).map(earlierId) : [];
  const mistakeSet = new Set(mistakeIds);
  const fromStore = store ? reviewQueue(store, key => Boolean(earlierId(key)), now).map(earlierId) : [];
  const earlier = rng.shuffle([...known].filter(id => !here.has(id) && index.items.has(id)));
  const otherUnitsFirst = earlier.filter(id => index.items.get(id).unit !== node.unitId).concat(earlier.filter(id => index.items.get(id).unit === node.unitId));
  const reviewIds = Array.from(new Set([...fromStore, ...otherUnitsFirst])).filter(id => !mistakeSet.has(id));

  let m = Math.min(Math.round(slots * mix.mistakes), Math.round(slots * MISTAKE_CAP), mistakeIds.length);
  if (mistakeIds.length && m < 2) m = Math.min(2, mistakeIds.length);
  let r = Math.round(slots * mix.review);
  let n = slots - m - r;
  if (core.length < n) { r += n - core.length; n = core.length; }
  const { kept, dropped } = trimCore(core, n, here);
  const make = (ids, count, pool) => {
    const out = [];
    for (const id of ids) {
      if (out.length >= count) break;
      const ex = memoryExercise(index, nodeId, index.items.get(id), store?.['item:' + id], rng, pool);
      if (ex) out.push({ ...ex, pool, review: true });
    }
    return out;
  };
  const wrong = make(mistakeIds, m, 'mistake');
  const right = make(reviewIds, r + (m - wrong.length), 'review');
  const fresh = kept.map(e => ({ ...e, pool: 'new' }));
  let room = slots - fresh.length - wrong.length - right.length;
  while (room > 0 && dropped.length) { fresh.push({ ...dropped.shift(), pool: 'new' }); room -= 1; }
  // trimCore keeps every new item in 2 formats, so the new share can exceed its slots: shrink review first, keep ≥2 mistakes.
  const budget = Math.max(0, slots - fresh.length);
  if (wrong.length + right.length > budget) {
    const keepW = Math.min(wrong.length, Math.max(Math.min(2, budget), Math.round(budget * (m / Math.max(1, m + r)))));
    wrong.splice(keepW);
    right.splice(Math.max(0, budget - wrong.length));
  }
  const out = braid({ n: fresh, w: wrong, c: right }, rng);
  if (speak) out.splice(Math.max(out.length - 2, 1), 0, { ...speak, pool: 'new' });
  tail.forEach(e => out.push({ ...e, pool: 'new' }));
  return out.map((ex, i) => ({ ...ex, uid: nodeId + '#' + i, nodeId }));
}

/** The mix actually used (for the session log and the validator). */
export function mixOf(list) {
  const c = { new: 0, mistake: 0, review: 0 };
  list.filter(e => e.fmt !== 'story' && e.type !== 'speak').forEach(e => { c[e.pool || 'new'] += 1; });
  return c;
}

