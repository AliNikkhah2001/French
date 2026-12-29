/** Le Petit Français — parcours v4: path screen, full-screen lesson runner, exercises, sprints, checkpoints. */
import { COURSE } from './content.js';
import { buildIndex, buildLesson, buildCheckpoint, buildDrill, variantOf } from './generator.js';
import { composeLesson, mixOf } from './composer.js';
import { applyFastForward, canOfferFastForward } from './fastforward.js';
import { lessonPaceOf, trimChoices } from './lesson-pace.js';
import { MODES, madnessPairs, blitzSet, comboSet, fixSet, buildBoss, miniLesson, conceptPractice, teachableTags, reached } from './challenges.js';
import { examProfile } from './difficulty.js';
import { highScoreStreak, paceSummary } from './pacing.js';
import { wrongAnswerParts } from './feedback.js';
import { HUB_CATEGORIES, hubPlan, AGGREGATE_SECONDS, PER_QUESTION_SECONDS, DEFAULT_AGGREGATE } from './practice-hub.js';
import { CONCEPTS, FIXES, SEED_21_2, tagsOf } from './concepts.js';
import { recordAttempt, remediationTags, weakPoints, recentAccuracy, store as errStore, appendCapped, LOG_KEY, PATTERN_KEY, SESSION_KEY } from './errors.js';
import { MONTHS, WEEKDAYS, daysInMonth, weekdayIndex } from './fr-time.js';
import { norm, normKeepAccents, sameTokens, makeRng } from './text.js';
import { bestSpeechMatch } from './speech-check.js';
import { abortActiveSpeech, micDebugEnabled, recognitionClass, startSpeechAttempt } from './speech-session.js';
import { review as srsReview, storage as srsStorage, dueKeys, mastered, mistakeQueue } from './srs.js';
import { speakFrench, frenchVoiceHint } from '../speech.js';
import { t } from '../i18n.js';
import { loadMedia, picNode } from '../media/media.js';
import { playMark, shakeWrong, playStreak } from '../media/feedback.js';

export const index = buildIndex(COURSE);
const PROGRESS_KEY = 'lpf-course-v4';
const SETTINGS_KEY = 'lpf-course-settings';
const NOTE_KEY = 'lpf-course-v4-note-seen';
const srs = srsStorage('lpf-srs-v2');
const patterns = errStore(PATTERN_KEY);
const sessionsLog = errStore(SESSION_KEY);
const SEED_KEY = 'lpf-seed-21-2';
const BEST_KEY = 'lpf-best-v1';
const MINI_SKIP_KEY = 'lpf-mini-skip';
let hooks = {};
let homeContainer = null;
let voiceWarned = false;

/* ---------------- helpers ---------------- */

function el(tag, props, ...children) {
  const node = document.createElement(tag);
  if (props) {
    Object.entries(props).forEach(([key, value]) => {
      if (value === undefined || value === null || value === false) return;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
      else if (key === 'style' && typeof value === 'object') Object.assign(node.style, value);
      else node.setAttribute(key, value === true ? '' : String(value));
    });
  }
  children.flat(Infinity).forEach(child => {
    if (child === undefined || child === null || child === false) return;
    node.appendChild(typeof child === 'string' || typeof child === 'number' ? document.createTextNode(String(child)) : child);
  });
  return node;
}

function readJson(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}
function writeJson(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } }

export function loadProgress() {
  const p = readJson(PROGRESS_KEY, null) || {};
  return { done: p.done || {}, drills: p.drills || {}, xp: p.xp || 0, lessonsFinished: p.lessonsFinished || 0, fastForward: p.fastForward || {} };
}
function saveProgress(p) { writeJson(PROGRESS_KEY, p); }
export function settings() { return { speaking: true, slow: false, uiLang: 'fr', ...readJson(SETTINGS_KEY, {}) }; }
export function saveSettings(s) { writeJson(SETTINGS_KEY, s); }

function say(text, slowOverride) {
  const clean = String(text || '').replace(/^.*? — /, '').trim();
  if (!clean) return;
  const s = settings();
  const result = speakFrench(clean, { rate: (slowOverride ?? s.slow) ? 0.68 : 0.92 });
  if (!result.ok && result.reason === 'no-french-voice' && !voiceWarned) {
    voiceWarned = true;
    toast(frenchVoiceHint());
  }
}

function toast(message) {
  const t = el('div', { class: 'lpf-toast', role: 'status', text: message });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 5200);
}

function speakerButton(text, slow) {
  return el('button', { class: 'lpf-speak' + (slow ? ' slow' : ''), type: 'button', 'aria-label': t(slow ? 'common.listenSlow' : 'common.listen'), onClick: (e) => { e.stopPropagation(); say(text, slow); } }, slow ? '🐢' : '🔊');
}

const GATING = new Set(['lesson', 'story', 'checkpoint']);

/** Nodes a passed checkpoint marks done. A unit Boss does not skip the band exam. */
export function nodesClearedByCheckpoint(unit, passedNode) {
  return unit.nodes.filter(n => {
    if (!GATING.has(n.kind)) return false;
    if (n.bandExam && n.id !== passedNode.id) return false;
    return true;
  });
}

/* ---------------- path state ---------------- */

export function nodeDone(p, node) {
  return node.kind === 'drill' ? Boolean(p.drills[node.id]) : Boolean(p.done[node.id]);
}

export function frontierNode(p) {
  return index.nodes.find(n => GATING.has(n.kind) && !p.done[n.id]) || null;
}

export function nodeState(p, rawNode) {
  const node = index.byId.get(rawNode.id) || rawNode;
  if (nodeDone(p, node)) return 'done';
  const pos = index.nodes.indexOf(node);
  const blockers = index.nodes.slice(0, pos).filter(n => GATING.has(n.kind) && !p.done[n.id]);
  const front = frontierNode(p);
  if (GATING.has(node.kind)) {
    if (front && front.id === node.id) return 'current';
    if (node.kind === 'checkpoint' && front && front.unitId === node.unitId) return 'open';
    if (node.kind === 'checkpoint') return 'fastforward';
    return 'locked';
  }
  return blockers.length ? 'locked' : 'open';
}

function unitProgress(p, unit) {
  const gating = unit.nodes.filter(n => GATING.has(n.kind));
  return { done: gating.filter(n => p.done[n.id]).length, total: gating.length };
}

function nextGatingAfter(p, nodeId) {
  const pos = index.nodes.findIndex(n => n.id === nodeId);
  return index.nodes.slice(pos + 1).find(n => GATING.has(n.kind) && !p.done[n.id]) || null;
}

function unlockedDomains(p) {
  return COURSE.drills.filter(d => p.done[d.unlockAt]);
}

function dueCount(p) {
  const store = srs.load();
  const now = Date.now();
  return Object.values(store).filter(r => r.due <= now).length;
}

/** Ali's own group-chat slips (guide §21.2) go into the mistake queue once, from day one. */
export function seedOwnSlips() {
  if (localStorage.getItem(SEED_KEY)) return;
  const store = srs.load();
  const now = Date.now();
  SEED_21_2.forEach(id => { const key = 'item:' + id; if (index.items.has(id) && !store[key]) store[key] = { ...srsReview(undefined, { correct: false, fmt: 'see', now, code: '§21.2' }), seeded: '§21.2' }; });
  FIXES.filter(f => f.src === '§21.2' && f.after).forEach(f => { const key = 'fix:' + f.id; if (!store[key]) store[key] = { ...srsReview(undefined, { correct: false, fmt: 'fix', now, code: '§21.2' }), seeded: '§21.2' }; });
  srs.save(store);
  localStorage.setItem(SEED_KEY, String(now));
}

function uptoNode(p) {
  const done = index.nodes.filter(n => p.done[n.id]);
  return done.length ? done[done.length - 1].id : index.nodes[0].id;
}
function unitComplete(p, unitId) { const u = COURSE.units.find(x => x.id === unitId); return Boolean(u) && u.nodes.filter(n => GATING.has(n.kind)).every(n => p.done[n.id]); }
function queueSize(p) {
  const upto = uptoNode(p);
  return blitzSet(index, upto, srs.load(), 1, 50).reduce((set, ex) => set.add(ex.blitz), new Set()).size;
}
function bests() { return readJson(BEST_KEY, {}); }
function saveBest(mode, score) { const b = bests(); const prev = b[mode] || 0; if (score > prev) { b[mode] = score; writeJson(BEST_KEY, b); } return Math.max(prev, score); }
function miniOffer(p) {
  const upto = uptoNode(p);
  const skip = readJson(MINI_SKIP_KEY, {});
  const ok = new Set(teachableTags(index, upto));
  return remediationTags(patterns.load()).find(tag => ok.has(tag) && !skip[tag]) || null;
}

/* ---------------- home / path ---------------- */

export function mountCourseHome(container, options = {}) {
  hooks = options;
  homeContainer = container;
  try { seedOwnSlips(); } catch { /* storage unavailable */ }
  const existing = container.querySelector('#lpf-home');
  if (existing) existing.remove();
  const root = el('section', { id: 'lpf-home', class: 'lpf-home', 'aria-label': t('view.path') });
  container.prepend(root);
  renderHome(root);
  return root;
}

function refreshHome() {
  const root = homeContainer?.querySelector('#lpf-home');
  if (root) renderHome(root);
  const defis = defisContainer?.querySelector('#lpf-defis');
  if (defis) renderChallenges(defis, loadProgress());
  hooks.onRefresh?.();
}

function renderHome(root) {
  const p = loadProgress();
  const s = settings();
  root.replaceChildren();
  if (!localStorage.getItem(NOTE_KEY)) {
    root.appendChild(el('div', { class: 'lpf-note', role: 'note' },
      el('div', null, el('b', { text: t('path.noteTitle') }), t('path.noteBody')),
      el('button', { class: 'lpf-btn small', type: 'button', onClick: () => { localStorage.setItem(NOTE_KEY, '1'); refreshHome(); } }, t('common.gotIt'))));
  }
  const front = frontierNode(p);
  const unit = front ? COURSE.units.find(u => u.id === front.unitId) : COURSE.units[COURSE.units.length - 1];
  const up = unitProgress(p, unit);
  const due = dueCount(p);
  const streak = hooks.streak ? hooks.streak() : null;
  const today = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
  const activity = readJson('atelier-activity-v1', {});
  const todayCount = (() => { const cur = activity[today]; return typeof cur === 'number' ? cur : (cur && cur.count) || 0; })();
  root.appendChild(el('div', { class: 'lpf-stats glass', id: 'lpf-stats' },
    el('div', null, el('b', { text: String(streak ?? 0) }), el('small', { text: t('path.days') })),
    el('div', null, el('b', { text: String(p.xp) }), el('small', { text: 'XP' })),
    el('div', null, el('b', { text: String(due) }), el('small', { text: t('path.due') }))));
  const slides = COURSE.units.slice(Math.max(0, COURSE.units.findIndex(u => u.id === unit.id)), Math.max(0, COURSE.units.findIndex(u => u.id === unit.id)) + 3);
  const heroWrap = el('div', { class: 'lpf-hero-carousel', id: 'lpf-hero-carousel' });
  const paintHero = (slideUnit) => {
    const slideFront = slideUnit.id === unit.id ? front : slideUnit.nodes[0];
    const slideProg = unitProgress(p, slideUnit);
    heroWrap.replaceChildren(
      el('div', { class: 'lpf-hero', id: 'lpf-hero' },
        el('div', { class: 'lpf-hero-top' },
          el('div', null,
            el('span', { class: 'lpf-kicker', text: t('path.upNext') }),
            el('h2', { lang: 'fr', text: slideFront ? slideFront.title : t('path.finished', { n: COURSE.units.length }) }),
            el('p', { class: 'lpf-muted', lang: 'fr', text: slideUnit.emoji + ' ' + slideUnit.title + ' · ' + slideProg.done + '/' + slideProg.total }))),
        el('div', { class: 'lpf-hero-actions' },
          slideFront && nodeState(p, slideFront) !== 'locked'
            ? el('button', { class: 'lpf-btn primary ui-play', type: 'button', id: slideUnit.id === unit.id ? 'lpf-continue' : 'lpf-play', onClick: () => startNode(slideFront.id) }, t('path.play'))
            : el('button', { class: 'lpf-btn primary ui-play', type: 'button', id: 'lpf-continue', disabled: true }, t('path.play')))),
      el('div', { class: 'lpf-dots', id: 'lpf-hero-dots' }, slides.map((s, i) => el('button', { type: 'button', class: s.id === slideUnit.id ? 'on' : '', 'aria-label': t('path.unit', { n: COURSE.units.indexOf(s) + 1, done: unitProgress(p, s).done, total: unitProgress(p, s).total }), onClick: () => paintHero(s) }))));
  };
  paintHero(unit);
  root.appendChild(heroWrap);
  root.appendChild(el('div', { class: 'lpf-goal', id: 'lpf-daily-goal' },
    el('div', null, el('span', { class: 'lpf-kicker', text: t('path.goal') }), el('b', { text: todayCount ? t('path.goalDone') : t('path.goalTodo') })),
    el('span', { class: 'lpf-muted', text: String(todayCount) })));
  const rail = el('div', { class: 'lpf-rail', id: 'lpf-unit-rail' }, COURSE.units.map((u, ui) => el('button', {
    type: 'button', class: 'lpf-rail-card', 'data-rail-unit': u.id,
    onClick: () => document.getElementById('lpf-unit-' + u.id)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, el('b', { 'aria-hidden': 'true', text: u.emoji }), el('span', { lang: 'fr', text: u.title }), el('small', { text: t('path.unit', { n: ui + 1, done: unitProgress(p, u).done, total: unitProgress(p, u).total }) }))));
  root.appendChild(el('div', { class: 'lpf-rail-wrap' }, el('h3', { text: t('path.rail') }), rail));

  renderMini(root, p);

  COURSE.units.forEach((u, ui) => {
    const prog = unitProgress(p, u);
    const unitEl = el('section', { class: 'lpf-unit', id: 'lpf-unit-' + u.id },
      el('header', { class: 'lpf-unit-head' },
        el('div', { class: 'lpf-unit-banner' },
          el('span', { class: 'emoji', 'aria-hidden': 'true', text: u.emoji }),
          el('div', null,
            el('span', { class: 'lpf-kicker', text: t('path.unit', { n: ui + 1, done: prog.done, total: prog.total }) }),
            el('h3', { lang: 'fr', text: u.title }),
            el('p', { class: 'lpf-muted', lang: 'fr', text: u.can }),
            el('small', { class: 'lpf-muted', text: u.classRef }))),
        el('button', { class: 'lpf-btn small', type: 'button', 'data-learn': String(ui + 1), onClick: () => (hooks.openLearn ? hooks.openLearn(ui + 1) : openGuide(u)) }, t('path.learn'))));
    const list = el('ol', { class: 'lpf-path' });
    u.nodes.forEach((node, ni) => {
      const state = nodeState(p, node);
      const icon = state === 'done' ? (node.kind === 'drill' ? '⚡' : '✓') : state === 'locked' ? '🔒' : state === 'fastforward' ? '⏩' : node.kind === 'checkpoint' ? '🏁' : node.kind === 'drill' ? '⚡' : node.kind === 'story' ? '📖' : '★';
      const exam = examProfile(s.exam);
      const sub = node.bandExam
        ? t('path.exam', { band: node.bandExam, blurb: exam.blurb })
        : node.kind === 'checkpoint'
          ? exam.blurb
          : node.kind === 'drill' ? t('path.sprint') : node.topic;
      const li = el('li', { class: 'lpf-step off' + (ni % 4), 'data-state': state, 'data-kind': node.kind },
        el('button', { class: 'lpf-node', type: 'button', 'data-node': node.id, disabled: state === 'locked', 'aria-label': node.title + ' — ' + state, onClick: () => state === 'fastforward' ? offerFastForward(node) : startNode(node.id) },
          el('span', { class: 'lpf-dot', text: icon })),
        el('div', { class: 'lpf-step-label' }, el('b', { lang: 'fr', text: node.title }), el('small', { text: state === 'fastforward' ? t('path.fastForward') : sub }),
          state === 'fastforward' ? el('button', { class: 'lpf-btn small lpf-ff', type: 'button', 'data-ff': node.id, onClick: () => offerFastForward(node) }, 'Fast-Forward') : null));
      list.appendChild(li);
    });
    unitEl.appendChild(list);
    root.appendChild(unitEl);
  });
  root.appendChild(el('p', { class: 'lpf-muted lpf-small', text: t('path.b1Soon') }));
}

function renderMini(root, p) {
  const mini = miniOffer(p);
  if (mini) {
    const c = CONCEPTS[mini];
    root.appendChild(el('div', { class: 'lpf-mini-banner', id: 'lpf-mini-banner' },
      el('div', null, el('span', { class: 'lpf-kicker', text: t('path.miniKicker') }), el('b', { lang: 'fr', text: c.title }), el('small', { class: 'lpf-muted', text: t('path.miniBody') })),
      el('div', { class: 'lpf-row' },
        el('button', { class: 'lpf-btn primary small', type: 'button', id: 'lpf-mini', onClick: () => startMini(mini) }, t('common.start')),
        el('button', { class: 'lpf-btn small', type: 'button', onClick: () => { const s = readJson(MINI_SKIP_KEY, {}); s[mini] = Date.now(); writeJson(MINI_SKIP_KEY, s); refreshHome(); } }, t('common.later')))));




  }
}

/* ---------------- Défis tab ---------------- */
let defisContainer = null;
export function mountChallenges(container, options = {}) {
  if (options && Object.keys(options).length) hooks = { ...hooks, ...options };
  defisContainer = container;
  const root = el('section', { id: 'lpf-defis', class: 'lpf-home', 'aria-label': t('view.challenges') });
  container.replaceChildren(root);
  renderChallenges(root, loadProgress());
  return root;
}

function chipRow(mode, values, state, paint) {
  return el('div', { class: 'lpf-row', 'data-hub-mode': mode }, values.map(sec => el('button', {
    type: 'button', class: 'lpf-chip' + (state.timer === mode && state.seconds === sec ? ' picked' : ''),
    'data-hub-timer': mode, 'data-hub-secs': String(sec), text: sec + ' s',
    onClick: () => { state.timer = mode; state.seconds = sec; paint(); }
  })));
}

function openHubSetup() {
  const root = defisContainer?.querySelector('#lpf-defis');
  if (!root) return;
  const state = { category: 'all', timer: 'aggregate', seconds: DEFAULT_AGGREGATE };
  const paint = () => {
    root.querySelectorAll('.lpf-hub-cat').forEach(b => b.classList.toggle('on', b.dataset.hubCat === state.category));
    root.querySelectorAll('[data-hub-secs]').forEach(b => b.classList.toggle('picked', b.dataset.hubTimer === state.timer && Number(b.dataset.hubSecs) === state.seconds));
  };
  const cats = el('div', { class: 'lpf-hub-grid', id: 'lpf-hub-cats' }, HUB_CATEGORIES.map(c => el('button', {
    type: 'button', class: 'lpf-hub-cat' + (c.id === state.category ? ' on' : ''), 'data-hub-cat': c.id,
    onClick: () => { state.category = c.id; paint(); }
  }, el('span', { text: c.emoji + ' ' + t('hub.' + c.id) }))));
  root.replaceChildren(el('section', { class: 'lpf-hub', id: 'lpf-hub-setup' },
    el('span', { class: 'lpf-kicker', text: t('challenges.hubKicker') }),
    el('b', { text: t('challenges.hubPick') }),
    el('p', { class: 'lpf-muted', text: t('challenges.hubTap') }),
    cats,
    el('span', { class: 'lpf-kicker', text: t('challenges.hubAll') }),
    el('p', { class: 'lpf-muted', text: t('challenges.hubAllHelp') }),
    chipRow('aggregate', AGGREGATE_SECONDS, state, paint),
    el('span', { class: 'lpf-kicker', text: t('challenges.hubEach') }),
    el('p', { class: 'lpf-muted', text: t('challenges.hubEachHelp') }),
    chipRow('per', PER_QUESTION_SECONDS, state, paint),
    el('div', { class: 'lpf-row' },
      el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-hub-back', onClick: () => renderChallenges(root, loadProgress()) }, t('common.backShort')),
      el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-hub-start', onClick: () => startHub({ category: state.category, timer: state.timer, seconds: state.seconds }) }, t('challenges.hubGo')))));
}

export function startHub(opts = {}) {
  const plan = hubPlan({
    category: opts.category || 'all',
    timer: opts.timer || 'aggregate',
    seconds: opts.seconds,
    seed: opts.seed ?? (Date.now() ^ Math.floor(Math.random() * 1e9)),
    count: opts.count
  });
  if (!plan.exercises.length) return toast(t('challenges.hubEmpty'));
  const cat = HUB_CATEGORIES.find(c => c.id === plan.category);
  return openSession({
    node: { id: 'hub:' + plan.category, kind: 'hub', title: t('challenges.hubKicker') },
    mode: 'hub',
    title: cat ? t('challenges.hubKicker') + ' · ' + t('hub.' + cat.id) : t('challenges.hubKicker'),
    exercises: plan.exercises,
    seconds: plan.seconds || null,
    perItem: plan.perItem || null
  });
}

function renderChallenges(root, p) {
  root.replaceChildren();
  root.appendChild(el('section', { class: 'lpf-hub', id: 'lpf-hub' },
    el('span', { class: 'lpf-kicker', text: t('challenges.hubKicker') }),
    el('b', { text: t('challenges.hubTitle') }),
    el('p', { class: 'lpf-muted', text: t('challenges.hubBody') }),
    el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-hub-open', onClick: () => openHubSetup() }, t('challenges.hubOpen'))));
  const domains = unlockedDomains(p);
  root.appendChild(el('div', { class: 'lpf-ch-daily' },
    el('div', null, el('span', { class: 'lpf-kicker', text: t('challenges.dailyKicker') }), el('b', { text: t('challenges.dailyTitle') }), el('small', { class: 'lpf-muted', text: domains.length ? t('challenges.dailyReady') : t('challenges.dailyLocked') })),
    el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-daily', disabled: !domains.length, onClick: () => startDaily() }, t('challenges.dailyGo'))));
  const q = queueSize(p);
  const b = bests();
  const cards = [];
  if (p.done[MODES.madness.unlockAt]) cards.push(['madness', '🧩', 'Match Madness', t('challenges.record', { n: 90, best: b.madness || 0 })]);
  if (unitComplete(p, MODES.combo.unlockUnit)) cards.push(['combo', '🔥', 'Combo Run', t('challenges.comboSub', { best: b.combo || 0 })]);
  if (p.done[MODES.fix.unlockAt]) cards.push(['fix', '🔎', t('challenges.fixTitle'), t('challenges.fixSub')]);
  cards.push(['blitz', '⚡', 'Mistake Blitz', q >= MODES.blitz.minQueue ? t('challenges.blitzReady', { n: q }) : t('challenges.blitzWait', { n: q })]);
  root.appendChild(el('section', { class: 'lpf-challenges', 'aria-label': t('view.challenges') },
    el('span', { class: 'lpf-kicker', text: t('nav.challenges') }),
    el('div', { class: 'lpf-ch-grid' }, cards.map(([id, icon, title, sub]) => el('button', { class: 'lpf-ch', type: 'button', id: 'lpf-ch-' + id, disabled: id === 'blitz' && q < MODES.blitz.minQueue, onClick: () => startChallenge(id) },
      el('span', { class: 'lpf-ch-icon', text: icon }), el('b', { text: title }), el('small', { text: sub }))))));
  const weak = weakPoints(patterns.load()).filter(w => CONCEPTS[w.tag]).slice(0, 4);
  if (weak.length) {
    root.appendChild(el('section', { class: 'lpf-weak', id: 'lpf-weak' },
      el('span', { class: 'lpf-kicker', text: t('challenges.weak') }),
      el('ul', null, weak.map(w => el('li', null,
        el('span', null, el('b', { lang: 'fr', text: CONCEPTS[w.tag].title }), el('small', { class: 'lpf-muted', text: t('challenges.weakRate', { n: Math.round(100 * w.rate), guide: CONCEPTS[w.tag].guide }) + (w.confusions.length ? ' · « ' + w.confusions[0].code + ' » ×' + w.confusions[0].n : '') })),
        el('button', { class: 'lpf-btn small', type: 'button', onClick: () => startMini(w.tag) }, t('challenges.card')) )))));
  } else root.appendChild(el('p', { class: 'lpf-muted lpf-small', text: t('challenges.weakEmpty') }));
}

function toggle(label, value, onChange) {
  const input = el('input', { type: 'checkbox' });
  input.checked = Boolean(value);
  input.addEventListener('change', () => onChange(input.checked));
  return el('label', { class: 'lpf-toggle' }, input, el('span', { text: label }));
}

function openGuide(unit) {
  const close = () => overlay.remove();
  const overlay = el('div', { class: 'lpf-modal', role: 'dialog', 'aria-label': t('path.guideAria'), onClick: (e) => { if (e.target === overlay) close(); } },
    el('div', { class: 'lpf-modal-card' },
      el('h3', { lang: 'fr', text: unit.emoji + ' ' + unit.title }),
      el('ul', null, unit.guide.notes.map(n => el('li', { lang: 'fr', text: n }))),
      el('p', { class: 'lpf-muted lpf-small', text: unit.guide.edito }),
      el('p', { class: 'lpf-muted lpf-small', text: unit.classRef }),
      el('button', { class: 'lpf-btn primary', type: 'button', onClick: close }, t('common.close'))));
  document.body.appendChild(overlay);
}

/* ---------------- starting sessions ---------------- */

export function startNode(nodeId, opts = {}) {
  const node = index.byId.get(nodeId);
  if (!node) return;
  const p = loadProgress();
  const state = nodeState(p, node);
  if (state === 'locked' && !opts.force) return;
  if (state === 'fastforward' && !opts.force && !opts.fastForward) return offerFastForward(node);
  const s = settings();
  const seed = opts.seed ?? (Date.now() ^ Math.floor(Math.random() * 1e9));
  if (node.kind === 'drill') {
    const domain = COURSE.drills.find(d => d.id === node.domain);
    return openSession({ node, mode: 'drill', title: node.title, exercises: prioritise(buildDrill(index, domain.id, nodeId, seed, 80)), seconds: 60 });
  }
  if (node.kind === 'checkpoint') {
    const exam = examProfile(s.exam);
    return openSession({ node, mode: 'checkpoint', title: node.title, exercises: trimChoices(buildBoss(index, nodeId, seed, { speaking: s.speaking, store: srs.load() }), lessonPaceOf(s).choices), hearts: exam.hearts, perItem: exam.perItem || null, pass: exam.pass, examLabel: exam.blurb, fastForward: Boolean(opts.fastForward || state === 'fastforward') });
  }
  const log = sessionsLog.load();
  const recentAcc = recentAccuracy(log);
  const paceStreak = highScoreStreak(log);
  const pace = lessonPaceOf(s);
  const exercises = trimChoices(composeLesson(index, nodeId, seed, { speaking: s.speaking, store: srs.load(), recentAcc, paceStreak, lessonPace: pace }), pace.choices);
  return openSession({ node, mode: 'lesson', title: node.title, exercises, mix: mixOf(exercises) });
}

export function startChallenge(kind, opts = {}) {
  const p = loadProgress();
  const upto = opts.upto || uptoNode(p);
  const seed = opts.seed ?? (Date.now() ^ Math.floor(Math.random() * 1e9));
  const node = { id: 'challenge:' + kind, kind: 'challenge', title: MODES[kind].title };
  if (kind === 'madness') return openSession({ node, mode: 'madness', title: node.title, exercises: [{ type: 'madness', fmt: 'match', itemIds: [], uid: 'madness#0', prompt: { label: t('challenges.madnessPrompt') }, pairs: madnessPairs(index, upto, seed) }], seconds: MODES.madness.seconds });
  if (kind === 'blitz') { const list = blitzSet(index, upto, srs.load(), seed); if (!list.length) return toast(t('challenges.blitzEmpty')); return openSession({ node, mode: 'blitz', title: node.title, exercises: list, perItem: MODES.blitz.perItem }); }
  if (kind === 'combo') return openSession({ node, mode: 'combo', title: node.title, exercises: comboSet(index, upto, seed), hearts: MODES.combo.hearts });
  if (kind === 'fix') { const list = fixSet(index, upto, seed); if (!list.length) return; return openSession({ node, mode: 'fix', title: t('challenges.fixTitle'), exercises: list }); }
}

/** Mots deck review: tap-only exercises keyed word:<lemma> in lpf-srs-v2. */
export function startClassSession(opts = {}) {
  const exercises = (opts.exercises || []).map((ex, i) => ({ ...ex, uid: ex.uid || ('classe#' + i) }));
  if (!exercises.length) return toast(t('challenges.classEmpty'));
  return openSession({ node: { id: 'classe', kind: 'classe', title: opts.title || t('challenges.homework') }, mode: 'classe', title: opts.title || t('challenges.homework'), exercises });
}

export function startDeck(exercises) {
  if (!exercises?.length) return;
  return openSession({ node: { id: 'deck', kind: 'deck', title: t('challenges.deck') }, mode: 'deck', title: t('challenges.deck'), exercises });
}

export function startMini(tag, opts = {}) {
  const p = loadProgress();
  const upto = opts.upto || uptoNode(p);
  const seed = opts.seed ?? Date.now();
  const c = CONCEPTS[tag];
  if (!c) return;
  return openSession({ node: { id: 'mini:' + tag, kind: 'mini', title: t('challenges.miniTitle', { title: c.title }), tag }, mode: 'mini', title: t('challenges.mini'), exercises: miniLesson(index, tag, upto, seed) });
}

function prioritise(list) {
  const store = srs.load();
  const now = Date.now();
  const score = ex => { const r = store[ex.drillKey]; if (!r) return 1; return r.due <= now ? 0 : 2 + (r.box || 0); };
  return list.map((ex, i) => ({ ex, i })).sort((a, b) => score(a.ex) - score(b.ex) || a.i - b.i).map(x => x.ex);
}

export function startDaily(seed) {
  const p = loadProgress();
  const domains = unlockedDomains(p);
  if (!domains.length) return;
  const front = frontierNode(p);
  const upto = front ? (index.nodes[index.nodes.indexOf(front) - 1] || front).id : index.nodes[index.nodes.length - 1].id;
  const rng = makeRng(seed ?? Date.now());
  let all = [];
  domains.forEach((d, k) => { all = all.concat(buildDrill(index, d.id, upto, (seed ?? Date.now()) + k, 24)); });
  const exercises = prioritise(rng.shuffle(all));
  openSession({ node: { id: 'daily', kind: 'drill', title: t('challenges.dailyKicker') }, mode: 'drill', title: t('challenges.dailyKicker'), exercises, seconds: 90 });
}

/* ---------------- session runner ---------------- */

let session = null;

function openSession(cfg) {
  closeSession(true);
  const s = {
    ...cfg, queue: cfg.exercises.slice(), pos: 0, answered: 0, correct: 0, wrong: 0, skipped: 0,
    missed: new Set(), started: Date.now(), shownAt: Date.now(), rng: makeRng(Date.now()), ended: false,
    deadline: cfg.seconds ? Date.now() + cfg.seconds * 1000 : null, timer: null,
    sid: 's' + Date.now().toString(36), hearts: cfg.hearts || 0, combo: 0, score: 0, tagMiss: {}, cardShown: false, wrongTags: {}
  };
  s.hearts0 = s.hearts;
  session = s;
  document.documentElement.classList.add('lpf-open');
  const bar = el('div', { class: 'lpf-fill' });
  const counter = el('span', { class: 'lpf-counter' });
  const heartsEl = el('span', { class: 'lpf-hearts', id: 'lpf-hearts', 'aria-label': t('session.lives'), hidden: !cfg.hearts });
  const comboEl = el('span', { class: 'lpf-combo', id: 'lpf-combo', hidden: cfg.mode !== 'combo' && cfg.mode !== 'madness' });
  const itemBar = el('div', { class: 'lpf-itembar', hidden: !cfg.perItem }, el('div', { class: 'lpf-itemfill' }));
  const stage = el('main', { class: 'lpf-stage' });
  const check = el('button', { class: 'lpf-btn primary lpf-check', type: 'button', disabled: true, onClick: () => doCheck() }, t('common.check'));
  const foot = el('footer', { class: 'lpf-foot' }, check);
  const sheet = el('div', { class: 'lpf-sheet', hidden: true, role: 'status', 'aria-live': 'polite' });
  const examLine = cfg.examLabel ? el('p', { class: 'lpf-exam-level', id: 'lpf-exam-level', text: cfg.examLabel }) : null;
  const overlay = el('div', { class: 'lpf-session', id: 'lpf-session', 'data-mode': cfg.mode, role: 'dialog', 'aria-label': cfg.title },
    el('header', { class: 'lpf-top' },
      el('button', { class: 'lpf-close', type: 'button', 'aria-label': t('session.quit'), onClick: () => { closeSession(); } }, '✕'),
      el('div', { class: 'lpf-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100' }, bar),
      heartsEl, comboEl, counter),
    examLine, itemBar, stage, foot, sheet);
  document.body.appendChild(overlay);
  Object.assign(s, { overlay, bar, counter, stage, check, sheet, foot, heartsEl, comboEl, itemBar });
  paintStatus();
  if (s.deadline) {
    s.timer = setInterval(() => {
      const left = Math.max(0, s.deadline - Date.now());
      s.counter.textContent = Math.ceil(left / 1000) + ' s';
      s.bar.style.width = (100 * left / (cfg.seconds * 1000)) + '%';
      if (left <= 0) { clearInterval(s.timer); s.timeUp = true; if (s.sheet.hidden) finishSession(); }
    }, 250);
  }
  showExercise();
}

function paintStatus() {
  const s = session;
  if (!s) return;
  if (s.hearts || s.heartsEl && !s.heartsEl.hidden) s.heartsEl.textContent = '❤️'.repeat(Math.max(0, s.hearts)) + '🤍'.repeat(Math.max(0, (s.hearts0 ?? s.hearts) - s.hearts));
  if (s.comboEl && !s.comboEl.hidden) s.comboEl.textContent = s.mode === 'combo' ? '×' + s.combo + ' · ' + s.score : s.score + ' pts';
}

export function closeSession(silent) {
  if (!session) return;
  if (session.timer) clearInterval(session.timer);
  if (session.itemTimer) clearInterval(session.itemTimer);
  if (session.autoTimer) clearInterval(session.autoTimer);
  abortActiveSpeech();
  session.overlay?.remove();
  session = null;
  document.documentElement.classList.remove('lpf-open');
  try { window.speechSynthesis?.cancel(); } catch { /* ignore */ }
  if (!silent) refreshHome();
}

function updateBar() {
  const s = session;
  if (s.deadline) return;
  const pct = s.queue.length ? (100 * s.answered / s.queue.length) : 0;
  s.bar.style.width = pct + '%';
  s.bar.parentElement.setAttribute('aria-valuenow', String(Math.round(pct)));
  s.counter.textContent = s.answered + ' / ' + s.queue.length;
}

function showExercise() {
  const s = session;
  abortActiveSpeech();
  updateBar();
  if (s.pos >= s.queue.length || s.timeUp || (s.hearts0 && s.hearts <= 0)) { finishSession(); return; }
  const ex = s.queue[s.pos];
  if (s.itemTimer) { clearInterval(s.itemTimer); s.itemTimer = null; }
  if (s.perItem) {
    const t0 = Date.now(); const fill = s.itemBar.firstChild;
    s.itemTimer = setInterval(() => {
      const left = Math.max(0, s.perItem * 1000 - (Date.now() - t0));
      fill.style.width = (100 * left / (s.perItem * 1000)) + '%';
      if (left <= 0 && session === s && s.sheet.hidden) { clearInterval(s.itemTimer); s.itemTimer = null; s.getResult = () => ({ correct: false, timeout: true, given: '⏱' }); doCheck(); }
    }, 100);
  }
  if (localStorage.getItem('lpf-test') === '1') window.__lpfCurrent = ex;
  s.getResult = null;
  s.check.disabled = true;
  s.check.hidden = false;
  s.foot.hidden = false;
  s.sheet.hidden = true;
  s.stage.replaceChildren();
  s.stage.scrollTop = 0;
  s.shownAt = Date.now();
  const ctx = {
    ready: (getResult) => { s.getResult = getResult; s.check.disabled = !getResult; },
    finish: (result) => { s.getResult = () => result; doCheck(); },
    hideCheck: () => { s.check.hidden = true; }
  };
  const card = el('div', { class: 'lpf-card', 'data-type': ex.type });
  s.stage.appendChild(card);
  renderExercise(card, ex, ctx);
}

function speakable(ex) {
  if (ex.type === 'spell') return ex.answerFr.split(' : ')[0];
  return ex.answerFr || '';
}

function doCheck() {
  const s = session;
  if (!s || !s.getResult) return;
  const ex = s.queue[s.pos];
  const result = s.getResult();
  const rt = Date.now() - s.shownAt;
  if (s.itemTimer) { clearInterval(s.itemTimer); s.itemTimer = null; }
  s.check.hidden = true;
  if (result.neutral) { s.answered += 1; s.pos += 1; showExercise(); return; }
  if (result.skipped) {
    s.skipped += 1; s.answered += 1; s.pos += 1;
    showFeedback(ex, { correct: true, skipped: true });
    return;
  }
  s.answered += 1;
  if (result.correct) s.correct += 1; else { s.wrong += 1; s.missed.add(ex.uid); }
  const code = !result.correct && result.given ? norm(result.given) + ' → ' + norm(ex.fix || ex.answerFr || '') : '';
  recordMemory(ex, result.correct, rt, code);
  noteTags(ex, result.correct, code);
  if (s.hearts0 && !result.correct) { s.hearts -= 1; }
  if (result.correct) { s.combo += 1; s.score += s.mode === 'combo' ? s.combo : 1; } else s.combo = 0;
  paintStatus();
  if (!result.correct && s.mode === 'lesson' && !ex.noRequeue) {
    const v = variantOf(ex, index, ex.nodeId, s.rng);
    v.uid = ex.uid + 'r' + s.pos;
    const at = Math.min(s.queue.length, s.pos + 2 + s.rng.int(3));
    s.queue.splice(at, 0, v);
    hooks.onMistake?.({ prompt: (ex.prompt.text || ex.prompt.fr || '🔊 Écoute'), answer: speakable(ex) });
  }
  s.pos += 1;
  showFeedback(ex, result);
}

function recordMemory(ex, correct, rt, code = '') {
  const store = srs.load();
  const keys = ex.drillKey ? [ex.drillKey] : (ex.itemIds || []).filter(id => index.items.has(id)).map(id => 'item:' + id);
  keys.forEach(key => { store[key] = srsReview(store[key], { correct, rtMs: rt, fmt: ex.fmt, code }); });
  if (keys.length) srs.save(store);
}

/** Concept tags: pattern log, error log, and the in-lesson trigger (same tag missed twice → card + 2 targeted items). */
function noteTags(ex, ok, code) {
  const s = session;
  const tags = tagsOf(ex, id => index.items.get(id));
  if (!tags.length) return;
  const pats = patterns.load();
  recordAttempt(pats, { tags, ok, sid: s.sid, code });
  patterns.save(pats);
  if (ok) return;
  appendCapped(LOG_KEY, { t: Date.now(), tags, ids: ex.itemIds || [], type: ex.type, code, sid: s.sid }, 500);
  tags.forEach(tag => { s.wrongTags[tag] = (s.wrongTags[tag] || 0) + 1; });
  if (s.mode !== 'lesson' || s.cardShown) return;
  const tag = tags.find(t => s.wrongTags[t] >= 2 && CONCEPTS[t] && reached(index, CONCEPTS[t].after, ex.nodeId));
  if (!tag) return;
  const extra = conceptPractice(index, tag, ex.nodeId, Date.now(), 2).slice(0, 2);
  const card = { type: 'teach', fmt: 'teach', itemIds: [], tags: [tag], prompt: { label: CONCEPTS[tag].title }, card: { tag, ...CONCEPTS[tag] }, answerFr: CONCEPTS[tag].examples[0]?.fr || '' };
  const items = [card, ...extra].map((x, i) => ({ ...x, uid: ex.uid + 'card' + i, nodeId: ex.nodeId, noRequeue: true }));
  s.queue.splice(s.pos + 1, 0, ...items);
  s.cardShown = tag;
}

const praise = () => [t('session.praise1'), t('session.praise2'), t('session.praise3'), t('session.praise4'), t('session.praise5')];

function fbRow(id, kicker, body, lang) {
  return el('div', { class: 'lpf-fb-row', id },
    el('span', { class: 'lpf-fb-k', text: kicker }),
    el('p', lang ? { lang } : null, body));
}

function showFeedback(ex, result) {
  const s = session;
  updateBar();
  const ok = result.correct;
  const title = result.skipped ? t('session.skipped') : ok ? praise()[s.answered % 5] : (result.timeout ? t('session.timeout') : result.almost ? t('session.almost') : t('session.wrong'));
  const answer = speakable(ex);
  const sheet = s.sheet;
  const parts = !ok && !result.skipped ? wrongAnswerParts(ex, id => index.items.get(id)) : null;
  sheet.className = 'lpf-sheet ' + (ok ? 'ok' : 'ko');
  const mark = el('div', { class: 'media-mark', 'aria-hidden': 'true' });
  playMark(ok ? 'correct' : 'wrong', mark);
  if (!ok) { shakeWrong(s.stage); s.stage.querySelector('.lpf-card')?.classList.add('ko-glow'); }
  const wrong = parts ? el('div', { class: 'lpf-fb', id: 'lpf-wrong-feedback' },
    fbRow('lpf-fb-en', t('session.english'), parts.en, 'en'),
    fbRow('lpf-fb-concept', t('session.concept'), parts.conceptTitle + ' — ' + parts.conceptRule),
    el('div', { class: 'lpf-fb-row', id: 'lpf-fb-answer' },
      el('span', { class: 'lpf-fb-k', text: t('session.correctAnswer') }),
      el('p', null, el('b', { lang: 'fr', text: parts.answer }), answer ? speakerButton(answer) : null, answer ? speakerButton(answer, true) : null)),
    fbRow('lpf-fb-why', t('session.why'), parts.why)) : null;
  sheet.replaceChildren(...[
    mark,
    el('div', { class: 'lpf-sheet-title', text: title }),
    wrong,
    !wrong && (!ok || ex.type === 'pick-french' || ex.type === 'build' || ex.type === 'gap') && answer ? el('div', { class: 'lpf-sheet-answer' },
      el('span', { text: ok ? '' : t('session.goodAnswer') }), el('b', { lang: 'fr', text: ex.answerFr }), speakerButton(answer), speakerButton(answer, true)) : null,
    result.heard ? el('div', { class: 'lpf-why', text: result.score != null ? t('session.heardScore', { text: result.heard, n: Math.round(result.score * 100) }) : t('session.heard', { text: result.heard }) }) : null,
    el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-next', onClick: () => { sheet.hidden = true; showExercise(); } }, t('common.continue'))].filter(Boolean));
  sheet.hidden = false;
  if (answer && !result.skipped && (!ok || !['listen-pick', 'listen-build', 'keypad', 'minimal', 'reply-listen'].includes(ex.type))) say(answer);
  if (['drill', 'blitz', 'combo', 'hub'].includes(s.mode) && ok) setTimeout(() => { if (session === s && !sheet.hidden) { sheet.hidden = true; showExercise(); } }, 650);
}

function finishSession() {
  const s = session;
  if (!s || s.ended) return;
  s.ended = true;
  if (s.timer) clearInterval(s.timer);
  const p = loadProgress();
  const graded = s.correct + s.wrong;
  const accuracy = graded ? Math.round(100 * s.correct / graded) : 100;
  const seconds = Math.round((Date.now() - s.started) / 1000);
  const xp = s.correct * 2 + (s.mode === 'lesson' ? 10 : s.mode === 'checkpoint' ? 20 : 5);
  let passed = true;
  const passAt = s.pass || MODES.boss.pass;
  if (s.mode === 'checkpoint') {
    passed = accuracy >= passAt && (!s.hearts0 || s.hearts > 0) && s.pos >= s.queue.length;
    if (passed) {
      if (s.fastForward) {
        const applied = applyFastForward(p, index, s.node);
        p.done = applied.progress.done;
        p.fastForward = applied.progress.fastForward;
      } else {
        const unit = COURSE.units.find(u => u.id === s.node.unitId);
        nodesClearedByCheckpoint(unit, s.node).forEach(n => {
          if (!p.done[n.id]) p.done[n.id] = { at: Date.now(), viaCheckpoint: n.id !== s.node.id };
        });
      }
    }
  } else if (s.mode === 'lesson') {
    p.done[s.node.id] = { at: Date.now(), accuracy };
    p.lessonsFinished += 1;
  } else if (s.mode === 'drill' && s.node.id !== 'daily') {
    const prev = p.drills[s.node.id];
    p.drills[s.node.id] = { at: Date.now(), best: Math.max(prev?.best || 0, s.correct) };
  }
  const scored = s.mode === 'madness' || s.mode === 'combo';
  const best = scored ? saveBest(s.mode, s.score) : 0;
  if (passed) p.xp += scored ? Math.round(s.score / 2) + 5 : xp;
  saveProgress(p);
  try { const log = sessionsLog.load(); log.push({ t: Date.now(), mode: s.mode, node: s.node.id, acc: accuracy, n: graded, score: s.score, mix: s.mix || null }); sessionsLog.save(log.slice(-60)); } catch { /* ignore */ }
  let cleared = 0;
  if (s.mode === 'blitz') { const st = srs.load(); cleared = new Set(s.queue.map(x => x.blitz).filter(k => k && st[k] && st[k].state !== 'relearning')).size; }
  if (s.mode === 'mini') { const pats = patterns.load(); if (pats[s.node.tag]) { pats[s.node.tag].cardAt = Date.now(); patterns.save(pats); } const sk = readJson(MINI_SKIP_KEY, {}); sk[s.node.tag] = Date.now(); writeJson(MINI_SKIP_KEY, sk); }
  hooks.onActivity?.('course', { mode: s.mode, accuracy, graded, node: s.node.id, cards: s.mode === 'deck' ? graded : 0 });
  const next = passed && (s.mode === 'lesson' || s.mode === 'checkpoint') ? nextGatingAfter(p, s.node.id) : null;
  s.check.hidden = true;
  s.sheet.hidden = true;
  s.bar.style.width = '100%';
  const minutes = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  const countdown = el('p', { class: 'lpf-countdown', id: 'lpf-countdown' });
  const titleText = s.mode === 'checkpoint' ? (passed ? (s.fastForward ? t('session.ffPass') : t('session.cpPass')) : (s.hearts0 && s.hearts <= 0 ? t('session.noLives') : t('session.notYet')))
    : s.mode === 'drill' ? t('session.drillDone') : s.mode === 'hub' ? t('session.hubDone') : s.mode === 'madness' ? t('session.madnessDone') : s.mode === 'combo' ? t('session.comboDone') : s.mode === 'blitz' ? t('session.blitzDone') : s.mode === 'fix' ? t('session.fixDone') : s.mode === 'deck' ? t('session.deckDone') : s.mode === 'mini' ? t('session.miniDone') : s.mode === 'classe' ? t('session.classDone') : t('session.lessonDone');
  const nextStreak = s.mode === 'lesson' ? highScoreStreak(sessionsLog.load()) : 0;
  const stats = el('div', { class: 'lpf-stats' },
    el('div', null, el('b', { text: accuracy + '%' }), el('small', { text: t('session.accuracy') })),
    el('div', null, el('b', { id: scored ? 'lpf-score' : null, text: scored ? String(s.score) : s.mode === 'blitz' ? String(cleared) : (s.mode === 'drill' || s.mode === 'hub') ? String(s.correct) : minutes }), el('small', { text: scored ? t('session.scoreBest', { best }) : s.mode === 'blitz' ? t('session.cleared') : (s.mode === 'drill' || s.mode === 'hub') ? t('session.right') : t('session.time') })),
    el('div', null, el('b', { text: passed ? '+' + xp : '0' }), el('small', { text: 'XP' })));
  const buttons = el('div', { class: 'lpf-done-actions' });
  let slipped = Object.entries(s.wrongTags).filter(([t]) => CONCEPTS[t] && reached(index, CONCEPTS[t].after, s.node.id)).sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (s.mode === 'checkpoint' && !slipped.length) { const unitIds = new Set((COURSE.units.find(u => u.id === s.node.unitId)?.nodes || []).map(n => n.id)); slipped = Object.entries(CONCEPTS).filter(([, c]) => c.after && unitIds.has(c.after)).slice(0, 3).map(([t]) => [t, 0]); }
  const streakHost = el('div', { class: 'media-mark', id: 'lpf-streak-mark', 'aria-hidden': 'true' });
  if (passed && nextStreak >= 2) playStreak(streakHost);
  s.stage.replaceChildren(el('div', { class: 'lpf-done', id: 'lpf-done' },
    streakHost,
    el('div', { class: 'lpf-done-emoji', text: passed ? '🥐' : '🌱' }),
    el('h2', { text: titleText }),
    s.mode === 'checkpoint' && !passed ? el('p', { class: 'lpf-muted', text: t('session.needPass', { pass: passAt, acc: accuracy }) }) : null,
    s.mode === 'lesson' ? el('p', { class: 'lpf-muted', id: 'lpf-pace', text: paceSummary(nextStreak).label }) : null,
    s.mode === 'lesson' && s.node.items?.length ? el('p', { class: 'lpf-muted', text: t('session.newItems', { n: s.node.items.length }) + (s.mix ? t('session.reviewMix', { mistakes: s.mix.mistake, review: s.mix.review }) : '') }) : null,
    s.mode === 'checkpoint' && !passed && slipped.length ? el('div', { class: 'lpf-slipped', id: 'lpf-slipped' }, el('p', { class: 'lpf-muted', text: t('session.slipped') }),
      ...slipped.map(([t]) => el('button', { class: 'lpf-btn small', type: 'button', onClick: () => { closeSession(true); startMini(t); } }, '📘 ' + CONCEPTS[t].title))) : null,
    stats, countdown, buttons));
  s.foot.hidden = true;
  const goHome = () => closeSession();
  if (next) {
    let left = 3;
    const startNext = () => { clearInterval(s.autoTimer); const id = next.id; closeSession(true); startNode(id); };
    countdown.textContent = t('session.nextIn', { title: next.title, n: left });
    s.autoTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) startNext();
      else countdown.textContent = t('session.nextIn', { title: next.title, n: left });
    }, 1000);
    buttons.append(
      el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-go-next', onClick: startNext }, t('session.continueNow')),
      el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-stay', onClick: () => { clearInterval(s.autoTimer); countdown.textContent = t('session.stayOk'); goHome(); } }, t('session.stay')));
  } else {
    buttons.append(el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-back', onClick: goHome }, s.mode === 'hub' ? t('session.backChallenges') : t('session.backPath')));
  }
  if (s.mode === 'lesson' && queueSize(p) >= MODES.blitz.minQueue) buttons.append(el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-offer-blitz', onClick: () => { clearInterval(s.autoTimer); closeSession(true); startChallenge('blitz'); } }, '⚡ Mistake Blitz'));
}

/* ---------------- exercise renderers ---------------- */

function promptBlock(ex) {
  const pr = ex.prompt || {};
  const block = el('div', { class: 'lpf-prompt' });
  if (pr.label) block.appendChild(el('div', { class: 'lpf-label', text: pr.label }));
  if (pr.sit) block.appendChild(el('div', { class: 'lpf-sit', text: pr.sit }));
  if (pr.ctx?.length) {
    const chat = el('div', { class: 'lpf-chat' });
    pr.ctx.forEach(line => chat.appendChild(el('div', { class: 'lpf-bubble' + (line.s === 'Ali' ? ' me' : '') },
      el('small', { text: line.s }),
      pr.listen ? el('span', { class: 'lpf-muted', text: '…' }) : el('span', { lang: 'fr', text: line.fr }),
      speakerButton(line.fr))));
    block.appendChild(chat);
    if (pr.listen) setTimeout(() => say(pr.ctx[pr.ctx.length - 1].fr), 250);
  }
  if (pr.pics?.length) {
    const scene = el('div', { class: 'lpf-pic media-pic scene', role: 'img', 'aria-label': t('visual.sceneAria') });
    pr.pics.forEach(p => scene.appendChild(picNode(p.pic, { itemId: p.itemId, small: true, credit: false })));
    block.appendChild(scene);
  } else if (pr.pic) block.appendChild(picNode(pr.pic, { itemId: pr.itemId, alt: '' }));
  if (pr.audio && !pr.fr) {
    const big = el('button', { class: 'lpf-audio-big', type: 'button', 'aria-label': t('common.listen'), onClick: () => say(pr.spellAudio || pr.audio) }, '🔊');
    block.appendChild(el('div', { class: 'lpf-audio-row' }, big, el('button', { class: 'lpf-speak slow', type: 'button', 'aria-label': t('common.listenSlow'), onClick: () => say(pr.spellAudio || pr.audio, true) }, '🐢')));
    setTimeout(() => say(pr.spellAudio || pr.audio), 250);
  }
  if (pr.fr && ex.type !== 'gap') {
    block.appendChild(el('div', { class: 'lpf-fr', lang: 'fr' }, el('span', { text: pr.fr }), pr.audio || ex.type === 'pick-meaning' ? speakerButton(pr.audio || pr.fr) : null));
    if (pr.audio && ex.type === 'pick-meaning') setTimeout(() => say(pr.audio), 250);
  }
  if (pr.text && ex.type !== 'gap') block.appendChild(el('div', { class: pr.big ? 'lpf-big' : 'lpf-en', text: pr.text }));
  return block;
}

function renderExercise(card, ex, ctx) {
  card.appendChild(promptBlock(ex));
  switch (ex.type) {
    case 'gap': return renderGap(card, ex, ctx);
    case 'build': case 'listen-build': case 'spell': return renderTiles(card, ex, ctx);
    case 'match': return renderMatch(card, ex, ctx);
    case 'pic-choice': return renderPicChoice(card, ex, ctx);
    case 'pic-match': return renderPicMatch(card, ex, ctx);
    case 'scene': return renderChoices(card, ex, ctx);
    case 'sort': return renderSort(card, ex, ctx);
    case 'keypad': return renderKeypad(card, ex, ctx);
    case 'speak': return renderSpeak(card, ex, ctx);
    case 'story-read': return renderStory(card, ex, ctx);
    case 'teach': return renderTeach(card, ex, ctx);
    case 'fix': return renderFix(card, ex, ctx);
    case 'clock': return renderClock(card, ex, ctx);
    case 'clock-read': return renderClockRead(card, ex, ctx);
    case 'calendar': return renderCalendar(card, ex, ctx);
    case 'shop': return renderChoices(card, ex, ctx);
    case 'madness': return renderMadness(card, ex, ctx);
    default: return renderChoices(card, ex, ctx);
  }
}

function renderChoices(card, ex, ctx, onPick) {
  const list = el('div', { class: 'lpf-options' + (ex.type === 'minimal' ? ' two' : '') });
  let chosen = null;
  ex.options.forEach((option, i) => {
    const b = el('button', { class: 'lpf-option', type: 'button', 'data-i': String(i), lang: /^[A-Za-z]/.test(option.text) && ex.type === 'pick-meaning' ? 'en' : 'fr' },
      el('span', { class: 'lpf-key', text: String(i + 1) }),
      el('span', { class: 'lpf-opt-text', text: option.text }),
      option.gloss ? el('small', { class: 'lpf-muted', text: option.gloss }) : null);
    b.addEventListener('click', () => {
      list.querySelectorAll('.lpf-option').forEach(x => x.classList.remove('picked'));
      b.classList.add('picked');
      chosen = option;
      if (option.audio) say(option.audio);
      onPick?.(option);
      ctx.ready(() => ({ correct: chosen.correct, given: chosen.text }));
    });
    list.appendChild(b);
  });
  card.appendChild(list);
}

function renderPicChoice(card, ex, ctx) {
  const list = el('div', { class: 'lpf-pic-grid' });
  let chosen = null;
  ex.options.forEach((option, i) => {
    const b = el('button', { class: 'lpf-option lpf-pic-choice', type: 'button', 'data-i': String(i), 'aria-label': option.text, lang: 'fr' },
      picNode(option.pic, { itemId: option.itemId, small: true, credit: false, alt: option.text }));
    b.addEventListener('click', () => {
      list.querySelectorAll('.lpf-option').forEach(x => x.classList.remove('picked'));
      b.classList.add('picked');
      chosen = option;
      if (option.audio) say(option.audio);
      ctx.ready(() => ({ correct: chosen.correct, given: chosen.text }));
    });
    list.appendChild(b);
  });
  card.appendChild(list);
}

function renderPicMatch(card, ex, ctx) {
  ctx.hideCheck();
  const left = ex.pairs.map(p => ({ ...p }));
  const rightOrder = makeRng(Date.now()).shuffle(ex.pairs.map(p => ({ ...p })));
  const grid = el('div', { class: 'lpf-match' });
  const colL = el('div', { class: 'lpf-col' }); const colR = el('div', { class: 'lpf-col' });
  let selL = null; let selR = null; let mistakes = 0; let done = 0;
  const tryPair = () => {
    if (!selL || !selR) return;
    if (selL.p.id === selR.p.id) {
      [selL.b, selR.b].forEach(b => { b.classList.remove('picked'); b.classList.add('matched'); b.disabled = true; });
      done += 1;
      if (done === left.length) setTimeout(() => ctx.finish({ correct: mistakes <= 1, given: t('session.matchErrors', { n: mistakes }) }), 300);
    } else {
      mistakes += 1;
      [selL.b, selR.b].forEach(b => { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong', 'picked'), 450); });
    }
    selL = null; selR = null;
  };
  left.forEach(p => {
    const b = el('button', { class: 'lpf-option', type: 'button', lang: 'fr', 'data-pair': p.id, 'aria-label': p.left },
      picNode(p.pic, { itemId: p.itemId, small: true, credit: false, alt: p.left }));
    b.addEventListener('click', () => { colL.querySelectorAll('.picked').forEach(x => x.classList.remove('picked')); b.classList.add('picked'); selL = { p, b }; say(p.audio); tryPair(); });
    colL.appendChild(b);
  });
  rightOrder.forEach(p => {
    const b = el('button', { class: 'lpf-option', type: 'button', 'data-pair': p.id, text: p.right });
    b.addEventListener('click', () => { colR.querySelectorAll('.picked').forEach(x => x.classList.remove('picked')); b.classList.add('picked'); selR = { p, b }; tryPair(); });
    colR.appendChild(b);
  });
  grid.append(colL, colR);
  card.appendChild(grid);
}

function renderGap(card, ex, ctx) {
  const parts = ex.prompt.fr.split('___');
  const blank = el('span', { class: 'lpf-blank', text: '      ' });
  const line = el('div', { class: 'lpf-fr', lang: 'fr' }, parts[0], blank, parts[1] || '');
  card.appendChild(line);
  if (ex.prompt.text) card.appendChild(el('div', { class: 'lpf-en', text: ex.prompt.text }));
  renderChoices(card, ex, ctx, (option) => { blank.textContent = option.text; blank.classList.add('filled'); });
}

function renderTiles(card, ex, ctx) {
  const answerZone = el('div', { class: 'lpf-answer' + (ex.type === 'spell' ? ' letters' : ''), 'aria-label': t('session.yourAnswer') });
  const bank = el('div', { class: 'lpf-bank' + (ex.type === 'spell' ? ' letters' : '') });
  const picked = [];
  const update = () => ctx.ready(picked.length ? () => grade() : null);
  const grade = () => {
    const tokens = picked.map(p => p.text);
    if (ex.type === 'spell') {
      const exact = tokens.join('') === ex.answer.join('');
      const almost = !exact && norm(tokens.join('')) === norm(ex.answer.join(''));
      return { correct: exact, almost, given: tokens.join('') };
    }
    return { correct: ex.accept.some(acc => sameTokens(tokens, acc)), given: tokens.join(' ') };
  };
  ex.tiles.forEach((text, i) => {
    const tile = el('button', { class: 'lpf-tile', type: 'button', 'data-i': String(i), lang: 'fr', text });
    const entry = { text, tile };
    tile.addEventListener('click', () => {
      if (tile.parentElement === bank) {
        answerZone.appendChild(tile); picked.push(entry);
        if (ex.type !== 'spell') say(text);
      } else {
        bank.insertBefore(tile, [...bank.children].find(c => Number(c.dataset.i) > i) || null);
        picked.splice(picked.indexOf(entry), 1);
      }
      update();
    });
    bank.appendChild(tile);
  });
  card.append(answerZone, bank);
}

function renderMatch(card, ex, ctx) {
  ctx.hideCheck();
  const left = ex.pairs.map(p => ({ ...p }));
  const rightOrder = makeRng(Date.now()).shuffle(ex.pairs.map(p => ({ ...p })));
  const grid = el('div', { class: 'lpf-match' });
  const colL = el('div', { class: 'lpf-col' }); const colR = el('div', { class: 'lpf-col' });
  let selL = null; let selR = null; let mistakes = 0; let done = 0;
  const tryPair = () => {
    if (!selL || !selR) return;
    if (selL.p.id === selR.p.id) {
      [selL.b, selR.b].forEach(b => { b.classList.remove('picked'); b.classList.add('matched'); b.disabled = true; });
      done += 1;
      if (done === left.length) setTimeout(() => ctx.finish({ correct: mistakes <= 1, given: t('session.matchErrors', { n: mistakes }) }), 300);
    } else {
      mistakes += 1;
      [selL.b, selR.b].forEach(b => { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong', 'picked'), 450); });
    }
    selL = null; selR = null;
  };
  left.forEach(p => {
    const b = el('button', { class: 'lpf-option', type: 'button', lang: 'fr', 'data-pair': p.id, text: p.left });
    b.addEventListener('click', () => { colL.querySelectorAll('.picked').forEach(x => x.classList.remove('picked')); b.classList.add('picked'); selL = { p, b }; say(p.audio); tryPair(); });
    colL.appendChild(b);
  });
  rightOrder.forEach(p => {
    const b = el('button', { class: 'lpf-option', type: 'button', 'data-pair': p.id, text: p.right });
    b.addEventListener('click', () => { colR.querySelectorAll('.picked').forEach(x => x.classList.remove('picked')); b.classList.add('picked'); selR = { p, b }; tryPair(); });
    colR.appendChild(b);
  });
  grid.append(colL, colR);
  card.appendChild(grid);
}

function renderSort(card, ex, ctx) {
  const assigned = new Map();
  const wrap = el('div', { class: 'lpf-sort' });
  ex.cards.forEach((c, ci) => {
    const row = el('div', { class: 'lpf-sort-row' }, el('span', { class: 'lpf-sort-card', lang: 'fr', text: c.t }));
    const chips = el('div', { class: 'lpf-chips' });
    ex.buckets.forEach((label, bi) => {
      const chip = el('button', { class: 'lpf-chip', type: 'button', 'data-card': String(ci), 'data-bucket': String(bi), text: label });
      chip.addEventListener('click', () => {
        chips.querySelectorAll('.lpf-chip').forEach(x => x.classList.remove('picked'));
        chip.classList.add('picked');
        assigned.set(ci, bi);
        ctx.ready(assigned.size === ex.cards.length ? () => {
          let ok = true;
          ex.cards.forEach((cc, k) => {
            const good = assigned.get(k) === cc.b;
            if (!good) ok = false;
            wrap.children[k].classList.add(good ? 'good' : 'bad');
          });
          return { correct: ok };
        } : null);
      });
      chips.appendChild(chip);
    });
    row.appendChild(chips);
    wrap.appendChild(row);
  });
  card.appendChild(wrap);
  ex.answerFr = ex.cards.map(c => c.t + ' → ' + ex.buckets[c.b]).join(' · ');
}

function renderKeypad(card, ex, ctx) {
  let value = '';
  const display = el('div', { class: 'lpf-display', 'aria-live': 'polite' });
  const paint = () => {
    const shown = ex.groups ? (value.match(/.{1,2}/g) || []).join(' ') : ex.time && value.length >= 3 ? value.slice(0, -2) + ' h ' + value.slice(-2) : value;
    display.textContent = (shown || '…') + (ex.prompt.unit ? ' ' + ex.prompt.unit : '');
    ctx.ready(value ? () => {
      const want = ex.answerDigits;
      const ok = ex.comma ? Number(value.replace(',', '.')) === Number(want.replace(',', '.')) : value === want;
      return { correct: ok, given: value };
    } : null);
  };
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ex.comma ? ',' : '', '0', '⌫'];
  const pad = el('div', { class: 'lpf-keypad' });
  keys.forEach(k => {
    if (!k) { pad.appendChild(el('span')); return; }
    pad.appendChild(el('button', { class: 'lpf-key-btn', type: 'button', 'data-key': k, text: k, onClick: () => {
      if (k === '⌫') value = value.slice(0, -1);
      else if (k === ',' && value.includes(',')) return;
      else if (value.length < 14) value += k;
      paint();
    } }));
  });
  card.append(display, pad);
  paint();
}

function speechReason(result) {
  if (result.status === 'denied') return t('speech.denied');
  if (result.status === 'unsupported') return t('speech.unsupported');
  if (result.status === 'timeout') return t('speech.timeout');
  if (result.error === 'no-speech' || result.status === 'empty') return t('speech.empty');
  if (result.status === 'error') return t('speech.error');
  return '';
}

function heardPanel(match) {
  if (!match) return null;
  const pct = Math.round((match.score || 0) * 100);
  const words = el('p', { class: 'lpf-heard', lang: 'fr', id: 'lpf-speak-heard' });
  (match.words || []).forEach((row, i) => {
    if (i) words.appendChild(document.createTextNode(' '));
    words.appendChild(el('span', { class: row.hit ? 'hit' : 'miss', text: row.word }));
  });
  return el('div', { class: 'lpf-heard-box', id: 'lpf-speak-match' },
    el('p', { class: 'lpf-muted', text: t('speech.heard', { text: match.heard || '…' }) }),
    words.childNodes.length ? words : null,
    el('div', { class: 'lpf-speech-meter', role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': t('speech.closeAria', { n: pct }) },
      el('span', { style: { width: pct + '%' } })),
    el('p', { class: 'lpf-muted lpf-small', text: t('speech.close', { n: pct }) }));
}

function renderSpeak(card, ex, ctx) {
  ctx.hideCheck();
  const status = el('p', { class: 'lpf-muted', id: 'lpf-speak-status' });
  const heardBox = el('div', { id: 'lpf-speak-heard-box' });
  const actions = el('div', { class: 'lpf-speak-actions' });
  const debug = micDebugEnabled() ? el('pre', { class: 'lpf-mic-debug', id: 'lpf-mic-debug', 'aria-live': 'polite' }) : null;
  const refreshDebug = () => {
    if (!debug) return;
    debug.textContent = (window.__lpfMicDebug || []).slice(-12).map(row => JSON.stringify(row)).join('\n');
  };
  if (debug) {
    window.__lpfMicDebug = window.__lpfMicDebug || [];
    if (!window.__lpfMicDebugBound) {
      window.__lpfMicDebugBound = true;
      window.addEventListener('lpf-mic-debug', (ev) => {
        window.__lpfMicDebug.push(ev.detail);
        const box = document.getElementById('lpf-mic-debug');
        if (box) box.textContent = window.__lpfMicDebug.slice(-12).map(row => JSON.stringify(row)).join('\n');
      });
    }
  }
  const notNow = el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-not-now', onClick: () => { abortActiveSpeech(); ctx.finish({ skipped: true }); } }, t('session.skipSpeak'));
  const selfYes = el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-self-yes', onClick: () => { abortActiveSpeech(); ctx.finish({ correct: true, given: 'auto-évaluation' }); } }, t('speech.selfYes'));
  const selfCheck = (reason) => {
    abortActiveSpeech();
    status.textContent = (reason ? reason + ' ' : '') + t('speech.selfCheck');
    actions.replaceChildren(
      el('button', { class: 'lpf-btn', type: 'button', onClick: () => say(ex.prompt.fr) }, t('speech.model')),
      selfYes,
      el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-self-no', onClick: () => ctx.finish({ skipped: true }) }, t('speech.notYet')),
      notNow);
  };
  const Rec = recognitionClass();
  if (!Rec) { selfCheck(t('speech.unsupported')); }
  else {
    const mic = el('button', { class: 'lpf-mic', type: 'button', id: 'lpf-mic', 'aria-label': t('speech.speak') }, '🎤');
    const retry = el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-speak-retry', onClick: () => mic.click() }, t('speech.retry'));
    let tries = 0;
    let listening = false;
    const paintIdle = (message) => {
      mic.classList.remove('live');
      status.textContent = message;
    };
    const afterFail = (match) => {
      heardBox.replaceChildren(...[heardPanel(match)].filter(Boolean));
      const left = 3 - tries;
      status.textContent = t(left > 1 ? 'speech.tryLeftMany' : 'speech.tryLeft', { n: left });
      actions.replaceChildren(mic, retry, selfYes, notNow);
    };
    mic.addEventListener('click', () => {
      if (listening) return;
      listening = true;
      mic.classList.add('live');
      status.textContent = t('speech.listening');
      heardBox.replaceChildren();
      const attempt = startSpeechAttempt({
        Rec,
        onPartial: (heard) => { if (heard) status.textContent = t('speech.hearing', { text: heard }); }
      });
      attempt.then(result => {
        listening = false;
        mic.classList.remove('live');
        if (result.status === 'aborted') return;
        if (result.status !== 'ok') {
          selfCheck(speechReason(result) || t('speech.couldNotHear'));
          actions.prepend(retry);
          return;
        }
        const heardList = result.alternatives.length ? result.alternatives : [result.heard];
        const match = bestSpeechMatch([ex.prompt.fr, ex.answerFr].filter(Boolean), heardList) || { ok: false, score: 0, heard: result.heard, words: [] };
        tries += 1;
        if (match.ok) ctx.finish({ correct: true, heard: match.heard || result.heard, score: match.score, given: result.heard });
        else if (tries >= 3) ctx.finish({ correct: false, heard: match.heard || result.heard, score: match.score, given: result.heard });
        else afterFail(match);
      });
    });
    actions.append(mic, notNow);
    status.textContent = t('speech.tapMic');
    paintIdle(t('speech.tapMic'));
  }
  card.append(status, heardBox, actions);
  if (debug) { card.append(debug); refreshDebug(); }
}

function renderStory(card, ex, ctx) {
  ctx.hideCheck();
  const list = el('div', { class: 'lpf-story' });
  let shown = 0;
  const next = el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-story-next' }, t('common.next'));
  const showLine = () => {
    const line = ex.lines[shown];
    const en = el('div', { class: 'lpf-story-en', hidden: true, text: line.en });
    list.appendChild(el('div', { class: 'lpf-bubble' + (line.s === 'Ali' ? ' me' : ''), onClick: () => { en.hidden = !en.hidden; } },
      el('small', { text: line.s }), el('span', { lang: 'fr', text: line.fr }), speakerButton(line.fr), en));
    say(line.fr);
    shown += 1;
    if (shown >= ex.lines.length) next.textContent = t('session.toQuestions');
    list.lastChild.scrollIntoView?.({ block: 'nearest' });
  };
  next.addEventListener('click', () => { if (shown >= ex.lines.length) ctx.finish({ neutral: true }); else showLine(); });
  card.append(el('p', { class: 'lpf-muted lpf-small', text: t('session.storyHint') }), list, next);
  showLine();
}

function renderTeach(card, ex, ctx) {
  ctx.hideCheck();
  const c = ex.card;
  card.classList.add('lpf-teach');
  card.append(
    el('p', { class: 'lpf-teach-en', text: c.en }),
    c.rule ? el('p', { class: 'lpf-teach-rule', lang: 'fr', text: c.rule }) : null,
    c.rows?.length ? el('div', { class: 'lpf-teach-rows' }, c.rows.map(([bad, good]) => el('div', { class: 'lpf-teach-row' }, el('s', { class: 'bad', lang: 'fr', text: '✗ ' + bad }), el('b', { class: 'good', lang: 'fr', text: '✓ ' + good })))) : null,
    el('div', { class: 'lpf-teach-ex' }, (c.examples || []).map(x => el('div', { class: 'lpf-teach-line' }, el('span', { lang: 'fr', text: x.fr }), speakerButton(x.fr), el('small', { class: 'lpf-muted', text: x.en })))),
    el('p', { class: 'lpf-muted lpf-small', text: t('session.guideRef', { guide: c.guide }) }),
    el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-teach-ok', onClick: () => ctx.finish({ neutral: true }) }, t('session.understood')));
  if (c.examples?.[0]) setTimeout(() => say(c.examples[0].fr), 300);
}

function renderFix(card, ex, ctx) {
  let tok = null; let chip = null;
  const line = el('div', { class: 'lpf-fix-line', lang: 'fr' });
  const chips = el('div', { class: 'lpf-chips lpf-fix-chips', hidden: true });
  const ready = () => ctx.ready(tok !== null && chip !== null ? () => ({ correct: tok === ex.bad && chip === ex.fix, given: ex.tokens[tok] + ' → ' + chip }) : null);
  ex.tokens.forEach((t, i) => {
    const b = el('button', { class: 'lpf-fix-tok', type: 'button', 'data-tok': String(i), text: t });
    b.addEventListener('click', () => { line.querySelectorAll('.lpf-fix-tok').forEach(x => x.classList.remove('picked')); b.classList.add('picked'); tok = i; chips.hidden = false; ready(); });
    line.appendChild(b);
  });
  if (ex.end) line.appendChild(el('span', { class: 'lpf-fix-end', text: ex.end.trim() }));
  ex.choices.forEach(cText => {
    const b = el('button', { class: 'lpf-chip', type: 'button', 'data-fix': cText, text: cText });
    b.addEventListener('click', () => { chips.querySelectorAll('.lpf-chip').forEach(x => x.classList.remove('picked')); b.classList.add('picked'); chip = cText; ready(); });
    chips.appendChild(b);
  });
  card.append(el('p', { class: 'lpf-muted lpf-small', text: t('session.fixHint') }), line, chips);
}

function clockFace(h, m) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '-100 -100 200 200'); svg.setAttribute('class', 'lpf-clock-face'); svg.setAttribute('aria-hidden', 'true');
  const add = (tag, attrs) => { const n = document.createElementNS(ns, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v))); svg.appendChild(n); return n; };
  add('circle', { r: 95, class: 'rim' });
  for (let k = 1; k <= 12; k += 1) { const a = k * Math.PI / 6; const t = add('text', { x: 78 * Math.sin(a), y: -78 * Math.cos(a) + 6, 'text-anchor': 'middle', class: 'num' }); t.textContent = String(k); }
  const hand = (len, angle, cls) => add('line', { x1: 0, y1: 0, x2: len * Math.sin(angle), y2: -len * Math.cos(angle), class: cls });
  if (h !== null) hand(48, ((h % 12) + (m || 0) / 60) * Math.PI / 6, 'hour');
  if (m !== null) hand(70, m * Math.PI / 30, 'min');
  add('circle', { r: 5, class: 'pin' });
  return svg;
}

function renderClock(card, ex, ctx) {
  let h = null; let m = null;
  const faceBox = el('div', { class: 'lpf-clock' });
  const paint = () => { faceBox.replaceChildren(clockFace(h, m)); ctx.ready(h !== null && m !== null ? () => ({ correct: h === ex.answerH && m === ex.answerM, given: h + ':' + String(m).padStart(2, '0') }) : null); };
  const hours = el('div', { class: 'lpf-clock-row hours' }, el('small', { class: 'lpf-muted', text: t('session.hour') }));
  const mins = el('div', { class: 'lpf-clock-row mins' }, el('small', { class: 'lpf-muted', text: t('session.minutes') }));
  for (let k = 1; k <= 12; k += 1) hours.appendChild(el('button', { class: 'lpf-chip', type: 'button', 'data-h': String(k), text: String(k), onClick: (ev) => { hours.querySelectorAll('.lpf-chip').forEach(x => x.classList.remove('picked')); ev.currentTarget.classList.add('picked'); h = k; paint(); } }));
  for (let k = 0; k < 60; k += 5) mins.appendChild(el('button', { class: 'lpf-chip', type: 'button', 'data-m': String(k), text: ':' + String(k).padStart(2, '0'), onClick: (ev) => { mins.querySelectorAll('.lpf-chip').forEach(x => x.classList.remove('picked')); ev.currentTarget.classList.add('picked'); m = k; paint(); } }));
  card.append(faceBox, hours, mins);
  paint();
}

function renderClockRead(card, ex, ctx) {
  card.appendChild(el('div', { class: 'lpf-clock' }, clockFace(ex.answerH, ex.answerM)));
  renderChoices(card, ex, ctx);
}

function renderCalendar(card, ex, ctx) {
  let day = null;
  const grid = el('div', { class: 'lpf-cal-grid' });
  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(d => grid.appendChild(el('span', { class: 'lpf-cal-wd', text: d })));
  const offset = weekdayIndex(ex.year, ex.month, 1);
  for (let k = 0; k < offset; k += 1) grid.appendChild(el('span'));
  for (let d = 1; d <= daysInMonth(ex.year, ex.month); d += 1) {
    grid.appendChild(el('button', { class: 'lpf-cal-day', type: 'button', 'data-day': String(d), text: String(d), onClick: (ev) => {
      grid.querySelectorAll('.lpf-cal-day').forEach(x => x.classList.remove('picked')); ev.currentTarget.classList.add('picked'); day = d;
      ctx.ready(() => ({ correct: day === ex.answerDay, given: String(day) }));
    } }));
  }
  card.append(el('div', { class: 'lpf-cal' }, el('div', { class: 'lpf-cal-head', lang: 'fr', text: MONTHS[ex.month] + ' ' + ex.year }), grid));
}

/** Match Madness: 5 pairs on the board; each match refills its slots; a mismatch costs 2 seconds. */
function renderMadness(card, ex, ctx) {
  ctx.hideCheck();
  const s = session;
  const pool = ex.pairs.slice();
  const rng = makeRng(Date.now());
  const board = el('div', { class: 'lpf-match lpf-madness' });
  const colL = el('div', { class: 'lpf-col' }); const colR = el('div', { class: 'lpf-col' });
  board.append(colL, colR);
  let selL = null; let selR = null; let streak = 0;
  const live = [];
  const mult = () => (streak >= 10 ? 3 : streak >= 5 ? 2 : 1);
  const fill = (slotL, slotR) => {
    const p = pool.shift();
    if (!p) { slotL.hidden = true; slotR.hidden = true; if (!live.some(x => x)) { s.timeUp = true; finishSession(); } return null; }
    slotL.dataset.pair = p.id; slotL.textContent = p.left; slotL.hidden = false; slotL.classList.remove('matched', 'picked', 'wrong');
    slotR.dataset.pair = p.id; slotR.textContent = p.right; slotR.hidden = false; slotR.classList.remove('matched', 'picked', 'wrong');
    slotL._p = p; slotR._p = p;
    return p;
  };
  const slotsL = []; const slotsR = [];
  for (let k = 0; k < 5; k += 1) {
    const bl = el('button', { class: 'lpf-option', type: 'button', lang: 'fr' });
    const br = el('button', { class: 'lpf-option', type: 'button' });
    slotsL.push(bl); slotsR.push(br);
  }
  rng.shuffle(slotsL.map((_, k) => k)).forEach(k => colL.appendChild(slotsL[k]));
  rng.shuffle(slotsR.map((_, k) => k)).forEach(k => colR.appendChild(slotsR[k]));
  const order = rng.shuffle([0, 1, 2, 3, 4]);
  for (let k = 0; k < 5; k += 1) live[k] = fill(slotsL[k], slotsR[order[k]]) ? true : false;
  const tryPair = () => {
    if (!selL || !selR) return;
    const a = selL; const b = selR; selL = null; selR = null;
    if (a._p.id === b._p.id) {
      streak += 1; s.correct += 1; s.answered += 1; s.score += mult(); paintStatus();
      const item = index.items.get(a._p.id);
      if (item) recordMemory({ itemIds: [item.id], fmt: 'match' }, true, 0);
      a.classList.add('matched'); b.classList.add('matched');
      setTimeout(() => {
        const k = slotsL.indexOf(a); const freeR = b;
        const p = fill(a, freeR);
        live[k] = Boolean(p);
        if (!live.some(x => x) && !s.ended) { s.timeUp = true; finishSession(); }
      }, 180);
    } else {
      streak = 0; s.wrong += 1; s.answered += 1;
      if (s.deadline) s.deadline -= MODES.madness.penalty * 1000;
      [a, b].forEach(x => { x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong', 'picked'), 350); });
    }
  };
  slotsL.forEach(b => b.addEventListener('click', () => { if (b.hidden || b.classList.contains('matched')) return; slotsL.forEach(x => x.classList.remove('picked')); b.classList.add('picked'); selL = b; say(b._p.audio); tryPair(); }));
  slotsR.forEach(b => b.addEventListener('click', () => { if (b.hidden || b.classList.contains('matched')) return; slotsR.forEach(x => x.classList.remove('picked')); b.classList.add('picked'); selR = b; tryPair(); }));
  card.append(el('p', { class: 'lpf-muted lpf-small', text: t('session.madnessHelp') }), board);
}

/* test hook */
function offerFastForward(node) {
  const close = () => overlay.remove();
  const overlay = el('div', { class: 'lpf-modal', id: 'lpf-ff-modal', role: 'dialog', 'aria-label': 'Fast-Forward', onClick: (e) => { if (e.target === overlay) close(); } },
    el('div', { class: 'lpf-modal-card' },
      el('h3', { text: t('session.ffTitle', { title: node.title }) }),
      el('p', { class: 'lpf-muted', text: t('session.ffBody') }),
      el('div', { class: 'lpf-row' },
        el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-ff-cancel', onClick: close }, t('common.cancel')),
        el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-ff-start', onClick: () => { close(); startNode(node.id, { force: true, fastForward: true }); } }, t('session.ffStart')))));
  document.body.appendChild(overlay);
}

if (typeof window !== 'undefined') {
  loadMedia();
  window.__lpf = { index, startNode, startDaily, startChallenge, startMini, startDeck, startHub, startClassSession, loadProgress, nodeState, frontierNode, srsLoad: () => srs.load(), patternsLoad: () => patterns.load(), applyFastForward };
}


