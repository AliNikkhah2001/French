/** Le Petit Français — parcours v4: path screen, full-screen lesson runner, exercises, sprints, checkpoints. */
import { COURSE } from './content.js';
import { buildIndex, buildLesson, buildCheckpoint, buildDrill, variantOf } from './generator.js';
import { norm, normKeepAccents, sameTokens, speechAccepted, makeRng } from './text.js';
import { review as srsReview, storage as srsStorage, dueKeys, mastered } from './srs.js';
import { speakFrench, FRENCH_VOICE_HINT } from '../speech.js';

export const index = buildIndex(COURSE);
const PROGRESS_KEY = 'lpf-course-v4';
const SETTINGS_KEY = 'lpf-course-settings';
const NOTE_KEY = 'lpf-course-v4-note-seen';
const srs = srsStorage('lpf-srs-v1');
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
  return { done: p.done || {}, drills: p.drills || {}, xp: p.xp || 0, lessonsFinished: p.lessonsFinished || 0 };
}
function saveProgress(p) { writeJson(PROGRESS_KEY, p); }
export function settings() { return { speaking: true, slow: false, ...readJson(SETTINGS_KEY, {}) }; }
function saveSettings(s) { writeJson(SETTINGS_KEY, s); }

function say(text, slowOverride) {
  const clean = String(text || '').replace(/^.*? — /, '').trim();
  if (!clean) return;
  const s = settings();
  const result = speakFrench(clean, { rate: (slowOverride ?? s.slow) ? 0.68 : 0.92 });
  if (!result.ok && result.reason === 'no-french-voice' && !voiceWarned) {
    voiceWarned = true;
    toast(FRENCH_VOICE_HINT);
  }
}

function toast(message) {
  const t = el('div', { class: 'lpf-toast', role: 'status', text: message });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 5200);
}

function speakerButton(text, slow) {
  return el('button', { class: 'lpf-speak' + (slow ? ' slow' : ''), type: 'button', 'aria-label': slow ? 'Écouter lentement' : 'Écouter', onClick: (e) => { e.stopPropagation(); say(text, slow); } }, slow ? '🐢' : '🔊');
}

const GATING = new Set(['lesson', 'story', 'checkpoint']);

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

/* ---------------- home / path ---------------- */

export function mountCourseHome(container, options = {}) {
  hooks = options;
  homeContainer = container;
  const existing = container.querySelector('#lpf-home');
  if (existing) existing.remove();
  const root = el('section', { id: 'lpf-home', class: 'lpf-home', 'aria-label': 'Parcours' });
  container.prepend(root);
  renderHome(root);
  return root;
}

function refreshHome() {
  const root = homeContainer?.querySelector('#lpf-home');
  if (root) renderHome(root);
}

function renderHome(root) {
  const p = loadProgress();
  const s = settings();
  root.replaceChildren();
  if (!localStorage.getItem(NOTE_KEY)) {
    root.appendChild(el('div', { class: 'lpf-note', role: 'note' },
      el('div', null, el('b', { text: 'Nouveau parcours ✨ ' }), 'Le cours a été reconstruit : des leçons bien plus riches, des sprints de vitesse et des checkpoints. Le parcours repart du début ; votre streak et vos réglages sont gardés.'),
      el('button', { class: 'lpf-btn small', type: 'button', onClick: () => { localStorage.setItem(NOTE_KEY, '1'); refreshHome(); } }, 'Compris')));
  }
  const front = frontierNode(p);
  const unit = front ? COURSE.units.find(u => u.id === front.unitId) : COURSE.units[COURSE.units.length - 1];
  const up = unitProgress(p, unit);
  const due = dueCount(p);
  const streak = hooks.streak ? hooks.streak() : null;
  root.appendChild(el('div', { class: 'lpf-hero' },
    el('div', { class: 'lpf-hero-top' },
      el('div', null,
        el('span', { class: 'lpf-kicker', text: 'Votre parcours' }),
        el('h2', { text: front ? front.title : 'Unités 1–4 terminées 🎉' }),
        el('p', { class: 'lpf-muted', text: unit.emoji + ' ' + unit.title + ' · ' + up.done + '/' + up.total })),
      el('div', { class: 'lpf-facts' },
        streak !== null ? el('div', null, el('b', { text: String(streak) }), el('small', { text: '🔥 jours' })) : null,
        el('div', null, el('b', { text: String(p.xp) }), el('small', { text: 'XP' })),
        el('div', null, el('b', { text: String(due) }), el('small', { text: 'à revoir' })))),
    el('div', { class: 'lpf-hero-actions' },
      front ? el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-continue', onClick: () => startNode(front.id) }, 'Continuer ▸') : null,
      unlockedDomains(p).length ? el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-daily', onClick: () => startDaily() }, '⚡ Sprint du jour') : null),
    el('div', { class: 'lpf-settings' },
      toggle('Exercices oraux', s.speaking, (v) => { const n = settings(); n.speaking = v; saveSettings(n); }),
      toggle('Voix lente', s.slow, (v) => { const n = settings(); n.slow = v; saveSettings(n); }))));

  COURSE.units.forEach((u, ui) => {
    const prog = unitProgress(p, u);
    const unitEl = el('section', { class: 'lpf-unit', id: 'lpf-unit-' + u.id },
      el('header', { class: 'lpf-unit-head' },
        el('div', null,
          el('span', { class: 'lpf-kicker', text: 'Unité ' + (ui + 1) + ' · ' + prog.done + '/' + prog.total }),
          el('h3', { text: u.emoji + ' ' + u.title }),
          el('p', { class: 'lpf-muted', text: u.can }),
          el('small', { class: 'lpf-muted', text: u.classRef })),
        el('button', { class: 'lpf-btn small', type: 'button', onClick: () => openGuide(u) }, 'Guide')));
    const list = el('ol', { class: 'lpf-path' });
    u.nodes.forEach((node, ni) => {
      const state = nodeState(p, node);
      const icon = state === 'done' ? (node.kind === 'drill' ? '⚡' : '✓') : state === 'locked' ? '🔒' : node.kind === 'checkpoint' ? '🏁' : node.kind === 'drill' ? '⚡' : node.kind === 'story' ? '📖' : '★';
      const sub = node.kind === 'checkpoint'
        ? (state === 'open' ? 'Tester l’unité pour la passer' : 'Checkpoint de l’unité')
        : node.kind === 'drill' ? 'Sprint de vitesse · 60 s' : node.topic;
      const li = el('li', { class: 'lpf-step off' + (ni % 4), 'data-state': state, 'data-kind': node.kind },
        el('button', { class: 'lpf-node', type: 'button', 'data-node': node.id, disabled: state === 'locked', 'aria-label': node.title + ' — ' + state, onClick: () => startNode(node.id) },
          el('span', { class: 'lpf-dot', text: icon })),
        el('div', { class: 'lpf-step-label' }, el('b', { text: node.title }), el('small', { text: sub })));
      list.appendChild(li);
    });
    unitEl.appendChild(list);
    root.appendChild(unitEl);
  });
  root.appendChild(el('p', { class: 'lpf-muted lpf-small', text: 'Les unités suivantes (5–14) et la Suite A1–A2 arrivent dans les prochaines phases.' }));
}

function toggle(label, value, onChange) {
  const input = el('input', { type: 'checkbox' });
  input.checked = Boolean(value);
  input.addEventListener('change', () => onChange(input.checked));
  return el('label', { class: 'lpf-toggle' }, input, el('span', { text: label }));
}

function openGuide(unit) {
  const close = () => overlay.remove();
  const overlay = el('div', { class: 'lpf-modal', role: 'dialog', 'aria-label': 'Guide de l’unité', onClick: (e) => { if (e.target === overlay) close(); } },
    el('div', { class: 'lpf-modal-card' },
      el('h3', { text: unit.emoji + ' ' + unit.title }),
      el('ul', null, unit.guide.notes.map(n => el('li', { text: n }))),
      el('p', { class: 'lpf-muted lpf-small', text: unit.guide.edito }),
      el('p', { class: 'lpf-muted lpf-small', text: unit.classRef }),
      el('button', { class: 'lpf-btn primary', type: 'button', onClick: close }, 'Fermer')));
  document.body.appendChild(overlay);
}

/* ---------------- starting sessions ---------------- */

export function startNode(nodeId, opts = {}) {
  const node = index.byId.get(nodeId);
  if (!node) return;
  const p = loadProgress();
  if (nodeState(p, node) === 'locked' && !opts.force) return;
  const s = settings();
  const seed = opts.seed ?? (Date.now() ^ Math.floor(Math.random() * 1e9));
  if (node.kind === 'drill') {
    const domain = COURSE.drills.find(d => d.id === node.domain);
    return openSession({ node, mode: 'drill', title: node.title, exercises: prioritise(buildDrill(index, domain.id, nodeId, seed, 80)), seconds: 60 });
  }
  if (node.kind === 'checkpoint') return openSession({ node, mode: 'checkpoint', title: node.title, exercises: buildCheckpoint(index, nodeId, seed, { speaking: s.speaking }) });
  return openSession({ node, mode: 'lesson', title: node.title, exercises: buildLesson(index, nodeId, seed, { speaking: s.speaking }) });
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
  openSession({ node: { id: 'daily', kind: 'drill', title: 'Sprint du jour' }, mode: 'drill', title: 'Sprint du jour', exercises, seconds: 90 });
}

/* ---------------- session runner ---------------- */

let session = null;

function openSession(cfg) {
  closeSession(true);
  const s = {
    ...cfg, queue: cfg.exercises.slice(), pos: 0, answered: 0, correct: 0, wrong: 0, skipped: 0,
    missed: new Set(), started: Date.now(), shownAt: Date.now(), rng: makeRng(Date.now()), ended: false,
    deadline: cfg.seconds ? Date.now() + cfg.seconds * 1000 : null, timer: null
  };
  session = s;
  document.documentElement.classList.add('lpf-open');
  const bar = el('div', { class: 'lpf-fill' });
  const counter = el('span', { class: 'lpf-counter' });
  const stage = el('main', { class: 'lpf-stage' });
  const check = el('button', { class: 'lpf-btn primary lpf-check', type: 'button', disabled: true, onClick: () => doCheck() }, 'Vérifier');
  const foot = el('footer', { class: 'lpf-foot' }, check);
  const sheet = el('div', { class: 'lpf-sheet', hidden: true, role: 'status', 'aria-live': 'polite' });
  const overlay = el('div', { class: 'lpf-session', id: 'lpf-session', 'data-mode': cfg.mode, role: 'dialog', 'aria-label': cfg.title },
    el('header', { class: 'lpf-top' },
      el('button', { class: 'lpf-close', type: 'button', 'aria-label': 'Quitter', onClick: () => { closeSession(); } }, '✕'),
      el('div', { class: 'lpf-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100' }, bar),
      counter),
    stage, foot, sheet);
  document.body.appendChild(overlay);
  Object.assign(s, { overlay, bar, counter, stage, check, sheet, foot });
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

export function closeSession(silent) {
  if (!session) return;
  if (session.timer) clearInterval(session.timer);
  if (session.autoTimer) clearInterval(session.autoTimer);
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
  updateBar();
  if (s.pos >= s.queue.length || s.timeUp) { finishSession(); return; }
  const ex = s.queue[s.pos];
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
  s.check.hidden = true;
  if (result.neutral) { s.answered += 1; s.pos += 1; showExercise(); return; }
  if (result.skipped) {
    s.skipped += 1; s.answered += 1; s.pos += 1;
    showFeedback(ex, { correct: true, skipped: true });
    return;
  }
  s.answered += 1;
  if (result.correct) s.correct += 1; else { s.wrong += 1; s.missed.add(ex.uid); }
  recordMemory(ex, result.correct, rt);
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

function recordMemory(ex, correct, rt) {
  const store = srs.load();
  const keys = ex.drillKey ? [ex.drillKey] : (ex.itemIds || []).map(id => 'item:' + id);
  keys.forEach(key => { store[key] = srsReview(store[key], { correct, rtMs: rt, fmt: ex.fmt }); });
  if (keys.length) srs.save(store);
}

const PRAISE = ['Bravo !', 'Excellent !', 'Parfait !', 'Super !', 'Très bien !'];

function showFeedback(ex, result) {
  const s = session;
  updateBar();
  const ok = result.correct;
  const title = result.skipped ? 'D’accord, on continue.' : ok ? PRAISE[s.answered % PRAISE.length] : (result.almost ? 'Presque ! Attention aux accents.' : 'Pas tout à fait.');
  const answer = speakable(ex);
  const sheet = s.sheet;
  sheet.className = 'lpf-sheet ' + (ok ? 'ok' : 'ko');
  sheet.replaceChildren(...[
    el('div', { class: 'lpf-sheet-title', text: title }),
    (!ok || ex.type === 'pick-french' || ex.type === 'build' || ex.type === 'gap') && answer ? el('div', { class: 'lpf-sheet-answer' },
      el('span', { text: ok ? '' : 'Bonne réponse : ' }), el('b', { lang: 'fr', text: ex.answerFr }), speakerButton(answer), speakerButton(answer, true)) : null,
    result.heard ? el('div', { class: 'lpf-muted', text: 'Entendu : « ' + result.heard + ' »' }) : null,
    !ok && ex.why ? el('div', { class: 'lpf-why', text: ex.why }) : null,
    el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-next', onClick: () => { sheet.hidden = true; showExercise(); } }, 'Continuer')].filter(Boolean));
  sheet.hidden = false;
  if (answer && !result.skipped && (!ok || !['listen-pick', 'listen-build', 'keypad', 'minimal', 'reply-listen'].includes(ex.type))) say(answer);
  if (s.mode === 'drill' && ok) setTimeout(() => { if (session === s && !sheet.hidden) { sheet.hidden = true; showExercise(); } }, 650);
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
  if (s.mode === 'checkpoint') {
    passed = accuracy >= 80;
    if (passed) {
      const unit = COURSE.units.find(u => u.id === s.node.unitId);
      unit.nodes.forEach(n => { if (GATING.has(n.kind) && !p.done[n.id]) p.done[n.id] = { at: Date.now(), viaCheckpoint: true }; });
    }
  } else if (s.mode === 'lesson') {
    p.done[s.node.id] = { at: Date.now(), accuracy };
    p.lessonsFinished += 1;
  } else if (s.node.id !== 'daily') {
    const prev = p.drills[s.node.id];
    p.drills[s.node.id] = { at: Date.now(), best: Math.max(prev?.best || 0, s.correct) };
  }
  if (passed) p.xp += xp;
  saveProgress(p);
  hooks.onActivity?.('course');
  const next = passed && s.mode !== 'drill' ? nextGatingAfter(p, s.node.id) : null;
  s.check.hidden = true;
  s.sheet.hidden = true;
  s.bar.style.width = '100%';
  const minutes = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  const countdown = el('p', { class: 'lpf-countdown', id: 'lpf-countdown' });
  const titleText = s.mode === 'checkpoint' ? (passed ? 'Checkpoint réussi ! 🏁' : 'Pas encore — on reprend ?') : s.mode === 'drill' ? 'Sprint terminé ⚡' : 'Leçon terminée ! 🎉';
  const stats = el('div', { class: 'lpf-stats' },
    el('div', null, el('b', { text: accuracy + '%' }), el('small', { text: 'précision' })),
    el('div', null, el('b', { text: s.mode === 'drill' ? String(s.correct) : minutes }), el('small', { text: s.mode === 'drill' ? 'bonnes réponses' : 'temps' })),
    el('div', null, el('b', { text: passed ? '+' + xp : '0' }), el('small', { text: 'XP' })));
  const buttons = el('div', { class: 'lpf-done-actions' });
  s.stage.replaceChildren(el('div', { class: 'lpf-done', id: 'lpf-done' },
    el('div', { class: 'lpf-done-emoji', text: passed ? '🥐' : '🌱' }),
    el('h2', { text: titleText }),
    s.mode === 'checkpoint' && !passed ? el('p', { class: 'lpf-muted', text: 'Il faut 80 %. Vous avez ' + accuracy + ' %. Les leçons de l’unité sont toujours là.' }) : null,
    s.mode === 'lesson' && s.node.items?.length ? el('p', { class: 'lpf-muted', text: s.node.items.length + ' nouvelles expressions dans votre mémoire.' }) : null,
    stats, countdown, buttons));
  s.foot.hidden = true;
  const goHome = () => closeSession();
  if (next) {
    let left = 3;
    const startNext = () => { clearInterval(s.autoTimer); const id = next.id; closeSession(true); startNode(id); };
    countdown.textContent = 'Prochaine étape : ' + next.title + ' — dans ' + left + '…';
    s.autoTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) startNext();
      else countdown.textContent = 'Prochaine étape : ' + next.title + ' — dans ' + left + '…';
    }, 1000);
    buttons.append(
      el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-go-next', onClick: startNext }, 'Continuer maintenant'),
      el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-stay', onClick: () => { clearInterval(s.autoTimer); countdown.textContent = 'D’accord, on reste ici.'; goHome(); } }, 'Rester ici'));
  } else {
    buttons.append(el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-back', onClick: goHome }, 'Retour au parcours'));
  }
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
  if (pr.pic) block.appendChild(el('div', { class: 'lpf-pic', 'aria-hidden': 'true', text: pr.pic }));
  if (pr.audio && !pr.fr) {
    const big = el('button', { class: 'lpf-audio-big', type: 'button', 'aria-label': 'Écouter', onClick: () => say(pr.spellAudio || pr.audio) }, '🔊');
    block.appendChild(el('div', { class: 'lpf-audio-row' }, big, el('button', { class: 'lpf-speak slow', type: 'button', 'aria-label': 'Écouter lentement', onClick: () => say(pr.spellAudio || pr.audio, true) }, '🐢')));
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
    case 'sort': return renderSort(card, ex, ctx);
    case 'keypad': return renderKeypad(card, ex, ctx);
    case 'speak': return renderSpeak(card, ex, ctx);
    case 'story-read': return renderStory(card, ex, ctx);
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

function renderGap(card, ex, ctx) {
  const parts = ex.prompt.fr.split('___');
  const blank = el('span', { class: 'lpf-blank', text: '      ' });
  const line = el('div', { class: 'lpf-fr', lang: 'fr' }, parts[0], blank, parts[1] || '');
  card.appendChild(line);
  if (ex.prompt.text) card.appendChild(el('div', { class: 'lpf-en', text: ex.prompt.text }));
  renderChoices(card, ex, ctx, (option) => { blank.textContent = option.text; blank.classList.add('filled'); });
}

function renderTiles(card, ex, ctx) {
  const answerZone = el('div', { class: 'lpf-answer' + (ex.type === 'spell' ? ' letters' : ''), 'aria-label': 'Votre réponse' });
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
      if (done === left.length) setTimeout(() => ctx.finish({ correct: mistakes <= 1, given: mistakes + ' erreurs' }), 300);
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
    const shown = ex.groups ? (value.match(/.{1,2}/g) || []).join(' ') : value;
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

function recognitionClass() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function renderSpeak(card, ex, ctx) {
  ctx.hideCheck();
  const status = el('p', { class: 'lpf-muted', id: 'lpf-speak-status' });
  const actions = el('div', { class: 'lpf-speak-actions' });
  const notNow = el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-not-now', onClick: () => ctx.finish({ skipped: true }) }, 'Pas maintenant');
  const selfCheck = (reason) => {
    status.textContent = (reason ? reason + ' ' : '') + 'Dites la phrase à voix haute, écoutez le modèle, puis jugez vous-même.';
    actions.replaceChildren(
      el('button', { class: 'lpf-btn', type: 'button', onClick: () => say(ex.prompt.fr) }, '🔊 Modèle'),
      el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-self-yes', onClick: () => ctx.finish({ correct: true, given: 'auto-évaluation' }) }, 'Je l’ai dit ✓'),
      el('button', { class: 'lpf-btn', type: 'button', id: 'lpf-self-no', onClick: () => ctx.finish({ skipped: true }) }, 'Pas encore'),
      notNow);
  };
  const Rec = recognitionClass();
  if (!Rec) { selfCheck('La reconnaissance vocale n’est pas disponible ici.'); }
  else {
    const mic = el('button', { class: 'lpf-mic', type: 'button', id: 'lpf-mic', 'aria-label': 'Parler' }, '🎤');
    let tries = 0;
    mic.addEventListener('click', () => {
      let rec;
      try { rec = new Rec(); } catch { selfCheck('Le micro ne répond pas.'); return; }
      rec.lang = 'fr-FR'; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
      mic.classList.add('live'); status.textContent = 'Je vous écoute…';
      let got = false;
      rec.onresult = (event) => {
        got = true;
        const heard = [];
        for (let i = 0; i < event.results.length; i += 1) for (let j = 0; j < event.results[i].length; j += 1) heard.push(event.results[i][j].transcript);
        const ok = speechAccepted([ex.prompt.fr], heard);
        tries += 1;
        if (ok) ctx.finish({ correct: true, heard: heard[0] });
        else if (tries >= 2) ctx.finish({ correct: false, heard: heard[0] || '' });
        else status.textContent = 'J’ai entendu « ' + (heard[0] || '…') + ' ». Encore une fois ?';
      };
      rec.onerror = () => { mic.classList.remove('live'); if (!got) selfCheck('Je n’ai pas pu vous entendre.'); };
      rec.onend = () => { mic.classList.remove('live'); };
      try { rec.start(); } catch { selfCheck('Le micro ne répond pas.'); }
    });
    actions.append(mic, notNow);
    status.textContent = 'Touchez le micro et dites la phrase.';
  }
  card.append(status, actions);
}

function renderStory(card, ex, ctx) {
  ctx.hideCheck();
  const list = el('div', { class: 'lpf-story' });
  let shown = 0;
  const next = el('button', { class: 'lpf-btn primary', type: 'button', id: 'lpf-story-next' }, 'Suivant');
  const showLine = () => {
    const line = ex.lines[shown];
    const en = el('div', { class: 'lpf-story-en', hidden: true, text: line.en });
    list.appendChild(el('div', { class: 'lpf-bubble' + (line.s === 'Ali' ? ' me' : ''), onClick: () => { en.hidden = !en.hidden; } },
      el('small', { text: line.s }), el('span', { lang: 'fr', text: line.fr }), speakerButton(line.fr), en));
    say(line.fr);
    shown += 1;
    if (shown >= ex.lines.length) next.textContent = 'Aux questions ▸';
    list.lastChild.scrollIntoView?.({ block: 'nearest' });
  };
  next.addEventListener('click', () => { if (shown >= ex.lines.length) ctx.finish({ neutral: true }); else showLine(); });
  card.append(el('p', { class: 'lpf-muted lpf-small', text: 'Touchez une bulle pour voir la traduction.' }), list, next);
  showLine();
}

/* test hook */
if (typeof window !== 'undefined') window.__lpf = { index, startNode, startDaily, loadProgress, nodeState, frontierNode };

