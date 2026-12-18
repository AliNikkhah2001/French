/** Apprendre — the guide v3 taught chapter by chapter (same chaptering as the path units), Duolingo-style stepper.
 *  Teaching cards, then 1–3 questions with instant feedback and a "why". No score, no hearts, no XP. */
import { el, md, plain, say, speakBtn, store, loadJson, shuffle, hasLetters } from './util.js';
import { CONCEPTS } from '../course/concepts.js';
import { COURSE } from '../course/content.js';
import { MONTHS, WEEKDAYS, timeInformal, itIs, daysInMonth, weekdayIndex } from '../course/fr-time.js';

const KEY = 'lpf-learn-v1';
const state = () => ({ pos: {}, done: {}, ...store.get(KEY, {}) });
const save = (s) => store.set(KEY, s);
let data = null;
let hooks = {};

export async function learnData() { if (!data) data = await loadJson('assets/data/learn.json'); return data; }

export function learnStats() {
  const s = state();
  return { done: Object.keys(s.done).length, started: Object.keys(s.pos).length, pos: s.pos };
}

export async function mountLearn(container, opts = {}) {
  hooks = opts;
  container.replaceChildren(el('p', { class: 'v6-sub' }, 'Chargement…'));
  let d;
  try { d = await learnData(); } catch { container.replaceChildren(el('p', { class: 'v6-sub' }, 'Le guide n’a pas pu être chargé. Réessayez en ligne.')); return; }
  const s = state();
  const list = el('div', { class: 'v6-list', id: 'learn-chapters' });
  d.chapters.forEach(ch => {
    const p = s.pos[ch.n];
    const done = s.done[ch.n];
    const total = p?.total || null;
    const label = done ? 'Revoir' : p ? 'Reprendre' : 'Commencer';
    list.append(el('article', { class: 'v6-card v6-chapter', 'data-chapter': String(ch.n) },
      el('div', { class: 'v6-chapter-top' },
        el('span', { class: 'v6-emoji', 'aria-hidden': 'true' }, ch.emoji),
        el('div', null,
          el('span', { class: 'v6-kicker' }, 'Chapitre ' + ch.n + (ch.n <= COURSE.units.length ? ' · Unité ' + ch.n + ' du parcours' : '')),
          el('h3', null, ch.title),
          el('p', { class: 'v6-sub' }, ch.guide.map(g => g.replace(/^Unité (\d+) — /, '§$1 ')).join(' · ')))),
      el('div', { class: 'v6-chapter-foot' },
        el('div', { class: 'v6-meter', role: 'img', 'aria-label': done ? 'terminé' : p ? 'étape ' + (p.i + 1) + ' sur ' + total : 'pas commencé' },
          el('span', { style: 'width:' + (done ? 100 : p && total ? Math.round(100 * p.i / total) : 0) + '%' })),
        el('small', { class: 'v6-sub' }, done ? 'Terminé ✓' : p ? (p.i + 1) + ' / ' + total : ch.parts.length + ' parties'),
        el('button', { type: 'button', class: 'v6-btn' + (done ? '' : ' primary'), 'data-open-chapter': String(ch.n), onClick: () => openChapter(ch.n) }, label))));
  });
  container.replaceChildren(
    el('header', { class: 'v6-head' },
      el('span', { class: 'v6-kicker' }, 'Apprendre'),
      el('h2', null, 'Le guide, pas à pas'),
      el('p', { class: 'v6-sub' }, 'Le guide A1, puis l’A2, dans le même ordre que le parcours. Une notion, puis une à trois questions. Pas de note : juste la réponse et le pourquoi.')),
    list);
}

/* ---------- steps ---------- */
function guideRefs(c) { return (c.guide || '').split(/[,;]/).map(x => (x.match(/§\s*(\d+)\.(\d+)/) || []).slice(1).join('.')).filter(Boolean); }
function chunk(blocks) {
  const out = []; let cur = [], w = 0;
  blocks.forEach(b => {
    const bw = b.t === 'table' ? Math.max(1, Math.ceil(b.rows.length / 6)) : b.t === 'tip' ? 1 : b.t === 'dlg' ? 2 : b.t === 'img' || b.t === 'icons' ? 1.5 : b.t === 'list' ? Math.max(1, b.items.length / 5) : 0.6;
    if (cur.length && w + bw > 3.2) { out.push(cur); cur = []; w = 0; }
    cur.push(b); w += bw;
  });
  if (cur.length) out.push(cur);
  return out;
}
function conceptQuestions(tag) {
  const c = CONCEPTS[tag];
  return (c.practice || []).filter(p => p.fr && p.ans && Array.isArray(p.opts) && p.opts.length).slice(0, 3)
    .map(p => ({ type: 'choice', q: p.fr, a: p.ans, options: [p.ans, ...p.opts.filter(o => o !== p.ans)].slice(0, 3), en: p.en, why: c.rule + (p.en ? ' — ' + p.en : ''), instr: c.title }));
}
export function stepsFor(ch) {
  const steps = [];
  const rest = [];
  const ids = new Set(ch.parts.map(p => p.id));
  const byPart = new Map();
  const tail = [];
  Object.entries(CONCEPTS).forEach(([tag, c]) => {
    const refs = guideRefs(c);
    const hit = refs.find(r => ids.has(r));
    if (hit) { if (!byPart.has(hit)) byPart.set(hit, []); byPart.get(hit).push(tag); }
  });
  const usedConcepts = new Set();
  ch.parts.forEach(part => {
    const chunks = chunk(part.blocks);
    if (!chunks.length) steps.push({ kind: 'teach', part, blocks: [], k: 0, of: 1 });
    chunks.forEach((blocks, k) => steps.push({ kind: 'teach', part, blocks, k, of: chunks.length }));
    if (part.id === '8.2' || part.id === '8.1') { if (!steps.some(s => s.kind === 'clock')) steps.push({ kind: 'clock', part }); }
    if (/^9\./.test(part.id) && !steps.some(s => s.kind === 'calendar')) steps.push({ kind: 'calendar', part });
    part.practice.slice(0, 3).forEach(q => steps.push({ kind: 'q', part, q }));
    part.practice.slice(3).forEach(q => rest.push({ kind: 'q', part, q, review: true }));
    (byPart.get(part.id) || []).forEach(tag => {
      if (usedConcepts.has(tag)) return; usedConcepts.add(tag);
      steps.push({ kind: 'concept', part, tag });
      conceptQuestions(tag).forEach(q => steps.push({ kind: 'q', part, q, concept: tag }));
    });
  });
  tail.forEach(t => t);
  if (rest.length) { steps.push({ kind: 'review-intro', n: rest.length }); steps.push(...rest); }
  steps.push({ kind: 'end' });
  return steps;
}

/* ---------- blocks ---------- */
function renderBlocks(blocks) {
  return blocks.map(renderBlock).filter(Boolean);
}
function cellText(c) { return typeof c === 'string' ? c : c.x; }
function renderBlock(b) {
  if (b.t === 'p') return el('p', { class: 'lv-p' }, md(b.x));
  if (b.t === 'table' && !b.head && b.rows.length && b.rows.every(r => r.length === 4 && typeof r[1] !== 'string' && typeof r[3] !== 'string')) {
    // pairRows: 4-column vocab tables become 2 columns on a phone
    const rows = []; b.rows.forEach(r => { rows.push([r[0], r[1]]); if (cellText(r[2])) rows.push([r[2], r[3]]); });
    b = { ...b, rows };
  }
  if (b.t === 'table') {
    const glossy = b.rows.some(r => r.some(c => typeof c !== 'string')) || b.bold;
    const conj = b.head && b.rows.length <= 3 && b.head.length >= 4;
    const table = el('table', { class: 'lv-table' + (conj ? ' conj' : '') },
      b.head ? el('thead', null, el('tr', null, b.head.map(h => el('th', { scope: 'col' }, h)))) : null,
      el('tbody', null, b.rows.map(r => el('tr', null, r.map((c, i) => {
        const gloss = typeof c !== 'string';
        const x = cellText(c);
        const speakable = !gloss && x && hasLetters(x) && (glossy || conj || (b.head && i > 0) || !b.head);
        const sayText = conj && b.head ? b.head[i].split('/')[0].trim() + ' ' + plain(x) : x;
        return el('td', { class: gloss ? 'gloss' : null, lang: gloss ? 'en' : 'fr' }, md(x), speakable && x.length < 90 ? speakBtn(sayText, { small: true }) : null);
      })))));
    return el('div', { class: 'lv-table-wrap' }, table);
  }
  if (b.t === 'list') {
    const tag = b.ol ? 'ol' : 'ul';
    return el(tag, { class: 'lv-list' }, b.items.map(it => el('li', null,
      el('span', { lang: 'fr' }, md(it.fr)),
      it.en ? el('span', { class: 'gloss', lang: 'en' }, ' — ' + it.en) : null,
      it.en && hasLetters(it.fr) ? speakBtn(it.fr, { small: true }) : null)));
  }
  if (b.t === 'tip') {
    const icon = b.k === 'tip' ? '⚠️' : b.k === 'flag' ? '🔎' : '💡';
    return el('aside', { class: 'lv-tip ' + b.k }, el('b', null, icon + ' ' + (b.title || (b.k === 'tip' ? 'Point difficile' : 'À savoir'))), ...renderBlocks(b.body || []));
  }
  if (b.t === 'dlg') {
    const playAll = () => { let i = 0; const next = () => { if (i >= b.lines.length) return; const r = say(b.lines[i++].fr); if (r && r.utterance) r.utterance.onend = () => setTimeout(next, 250); }; next(); };
    return el('div', { class: 'lv-dlg' },
      el('button', { type: 'button', class: 'v6-btn small', onClick: playAll }, '▶ Écouter le dialogue'),
      b.lines.map(l => el('div', { class: 'lv-bubble' + (/^Ali$/i.test(l.s) ? ' me' : '') }, el('small', null, l.s), el('span', { lang: 'fr' }, md(l.fr)), speakBtn(l.fr, { small: true }))));
  }
  if (b.t === 'img') return el('figure', { class: 'lv-fig' }, el('img', { src: b.src, alt: plain(b.cap) || 'Schéma du guide', loading: 'lazy', decoding: 'async' }), b.cap ? el('figcaption', null, md(b.cap)) : null);
  if (b.t === 'icons') return el('div', { class: 'lv-icons' }, el('b', { class: 'v6-kicker' }, b.title), el('div', { class: 'lv-icon-grid' }, b.cells.map(c => el('button', { type: 'button', class: 'lv-icon', onClick: () => say(c.cap), 'aria-label': 'Écouter : ' + plain(c.cap) }, el('img', { src: c.src, alt: '', loading: 'lazy' }), el('span', { lang: 'fr' }, plain(c.cap))))));
  return null;
}

/* ---------- stepper ---------- */
let run = null;
export async function openChapter(n) {
  const d = await learnData();
  const ch = d.chapters.find(c => c.n === Number(n));
  if (!ch) return;
  const steps = stepsFor(ch);
  const s = state();
  let i = s.done[ch.n] ? 0 : Math.min(s.pos[ch.n]?.i || 0, steps.length - 1);
  closeStepper();
  const bar = el('span', { class: 'lv-fill' });
  const counter = el('span', { class: 'lv-counter' });
  const body = el('main', { class: 'lv-body', tabindex: '-1' });
  const back = el('button', { type: 'button', class: 'v6-btn', id: 'lv-back', onClick: () => go(i - 1) }, '← Retour');
  const next = el('button', { type: 'button', class: 'v6-btn primary', id: 'lv-next', onClick: () => go(i + 1) }, 'Continuer');
  const overlay = el('div', { class: 'lv-stepper', id: 'lv-stepper', role: 'dialog', 'aria-label': 'Chapitre ' + ch.n + ' : ' + ch.title },
    el('header', { class: 'lv-top' },
      el('button', { type: 'button', class: 'lv-close', 'aria-label': 'Fermer', onClick: () => closeStepper() }, '✕'),
      el('div', { class: 'lv-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(steps.length) }, bar),
      counter),
    body,
    el('footer', { class: 'lv-foot' }, back, next));
  document.body.append(overlay);
  document.documentElement.classList.add('lv-open');
  run = { overlay, ch, steps };
  function persist() {
    const st = state();
    if (steps[i].kind === 'end') { st.done[ch.n] = Date.now(); delete st.pos[ch.n]; }
    else st.pos[ch.n] = { i, total: steps.length, at: Date.now() };
    save(st);
  }
  function go(k) {
    if (k < 0) return;
    if (k >= steps.length) { closeStepper(); return; }
    i = k; persist(); paint();
  }
  function paint() {
    const step = steps[i];
    bar.style.width = Math.round(100 * (i + 1) / steps.length) + '%';
    bar.parentElement.setAttribute('aria-valuenow', String(i + 1));
    counter.textContent = (i + 1) + ' / ' + steps.length;
    back.disabled = i === 0;
    next.textContent = step.kind === 'q' ? 'Passer' : step.kind === 'end' ? 'Terminer' : 'Continuer';
    next.classList.toggle('primary', step.kind !== 'q');
    const answered = () => { next.textContent = 'Continuer'; next.classList.add('primary'); };
    body.replaceChildren(renderStep(ch, step, answered, { next: () => go(i + 1) }));
    body.scrollTop = 0;
  }
  paint();
}
export function closeStepper() {
  if (!run) return;
  run.overlay.remove();
  run = null;
  document.documentElement.classList.remove('lv-open');
  hooks.onClose?.();
}

function stepHead(ch, step, extra) {
  return el('div', { class: 'lv-head' },
    el('span', { class: 'v6-kicker' }, 'Chapitre ' + ch.n + (step.part ? ' · ' + step.part.id : '') + (extra ? ' · ' + extra : '')),
    step.part ? el('h2', null, step.part.title + (step.of > 1 ? ' (' + (step.k + 1) + '/' + step.of + ')' : '')) : null);
}

function renderStep(ch, step, answered, nav) {
  if (step.kind === 'teach') return el('article', { class: 'lv-card', 'data-step': 'teach' }, stepHead(ch, step), step.k === 0 && step.part === ch.parts[0] ? el('p', { class: 'lv-hello' }, ch.emoji + ' ' + ch.title) : null, ...renderBlocks(step.blocks));
  if (step.kind === 'concept') {
    const c = CONCEPTS[step.tag];
    return el('article', { class: 'lv-card', 'data-step': 'concept' },
      el('div', { class: 'lv-head' }, el('span', { class: 'v6-kicker' }, 'Notion clé · ' + c.guide), el('h2', null, '📘 ' + c.title)),
      el('p', { class: 'lv-p', lang: 'en' }, c.en),
      el('p', { class: 'lv-rule' }, c.rule),
      c.rows?.length ? el('div', { class: 'lv-rows' }, c.rows.map(([bad, good]) => el('div', { class: 'lv-row' },
        el('span', { class: 'ko' }, el('b', { 'aria-hidden': 'true' }, '✗ '), el('s', { lang: 'fr' }, bad)),
        el('span', { class: 'ok' }, el('b', { 'aria-hidden': 'true' }, '✓ '), el('span', { lang: 'fr' }, good), speakBtn(good, { small: true }))))) : null,
      c.examples?.length ? el('ul', { class: 'lv-list' }, c.examples.map(x => el('li', null, el('span', { lang: 'fr' }, x.fr), el('span', { class: 'gloss', lang: 'en' }, ' — ' + x.en), speakBtn(x.fr, { small: true })))) : null);
  }
  if (step.kind === 'clock') return clockCard(ch, step);
  if (step.kind === 'calendar') return calendarCard(ch, step);
  if (step.kind === 'review-intro') return el('article', { class: 'lv-card center', 'data-step': 'review' }, el('div', { class: 'lv-big', 'aria-hidden': 'true' }, '🔁'), el('h2', null, 'Encore un peu de pratique'), el('p', { class: 'v6-sub' }, step.n + ' questions de plus du guide pour ce chapitre. Passez-les si vous voulez.'));
  if (step.kind === 'end') {
    const st = state();
    return el('article', { class: 'lv-card center', 'data-step': 'end' }, el('div', { class: 'lv-big', 'aria-hidden': 'true' }, '🎉'), el('h2', null, 'Chapitre ' + ch.n + ' terminé'), el('p', { class: 'v6-sub' }, ch.title + ' — bravo. Le parcours vous fait maintenant pratiquer ces notions.'),
      el('div', { class: 'v6-row' },
        ch.n <= COURSE.units.length && hooks.openPath ? el('button', { type: 'button', class: 'v6-btn primary', onClick: () => { closeStepper(); hooks.openPath(ch.n); } }, 'Aller au parcours') : null,
        el('button', { type: 'button', class: 'v6-btn', onClick: () => { closeStepper(); openChapter(ch.n + 1); } }, 'Chapitre suivant ▸')), st ? null : null);
  }
  return questionCard(ch, step, answered);
}

function feedback(ok, step, extra) {
  const q = step.q || {};
  const spoken = /___/.test(q.q || '') ? plain(q.q).replace('…', q.a || '') : (q.a || '');
  const nodes = [el('b', null, ok ? '✓ Exact !' : '✗ Pas tout à fait.')];
  if (!ok) {
    nodes.push(el('div', { class: 'lpf-fb', id: 'lpf-wrong-feedback' },
      el('div', { class: 'lpf-fb-row', id: 'lpf-fb-en' }, el('span', { class: 'lpf-fb-k' }, 'English'), el('p', { lang: 'en' }, q.en || 'Meaning of the French in this question.')),
      el('div', { class: 'lpf-fb-row', id: 'lpf-fb-concept' }, el('span', { class: 'lpf-fb-k' }, 'Concept'), el('p', null, q.instr || 'The rule for this step.')),
      el('div', { class: 'lpf-fb-row', id: 'lpf-fb-answer' }, el('span', { class: 'lpf-fb-k' }, 'Correct answer'), el('p', null, el('b', { lang: 'fr' }, q.a || ''), hasLetters(q.a) ? speakBtn(spoken, { small: true }) : null)),
      el('div', { class: 'lpf-fb-row', id: 'lpf-fb-why' }, el('span', { class: 'lpf-fb-k' }, 'Why'), el('p', { class: 'lv-why' }, q.why ? md(q.why) : 'Use the form that matches the English.'))));
  } else if (q.a && hasLetters(q.a)) nodes.push(el('p', null, el('span', { lang: 'fr' }, plain(spoken)), speakBtn(spoken, { small: true })));
  if (ok && q.why) nodes.push(el('p', { class: 'lv-why' }, el('span', { 'aria-hidden': 'true' }, '💡 '), md(q.why)));
  if (extra) nodes.push(extra);
  return el('div', { class: 'lv-feedback ' + (ok ? 'ok' : 'ko'), role: 'status', 'aria-live': 'polite' }, nodes);
}

function questionCard(ch, step, answered) {
  const q = step.q;
  const card = el('article', { class: 'lv-card', 'data-step': 'q', 'data-qtype': q.type });
  card.append(el('div', { class: 'lv-head' }, el('span', { class: 'v6-kicker' }, (step.concept ? 'Notion · ' + q.instr : (q.ex || 'Question') + (q.instr ? ' · ' + q.instr : '')) + (step.review ? ' · révision' : '')), el('h2', { class: 'lv-q', lang: 'fr' }, md(q.q))));
  if (q.en) card.append(el('p', { class: 'v6-sub', lang: 'en' }, q.en));
  const fb = el('div', { class: 'lv-fb-slot' });
  if (q.type === 'choice') {
    const opts = shuffle(q.options);
    const box = el('div', { class: 'lv-options' });
    opts.forEach(o => box.append(el('button', { type: 'button', class: 'lv-option', lang: 'fr', 'data-correct': o === q.a ? '1' : null, onClick: (e) => {
      const ok = o === q.a;
      box.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.dataset.correct) b.classList.add('right'); });
      if (!ok) e.currentTarget.classList.add('wrong');
      fb.replaceChildren(feedback(ok, step));
      answered();
    } }, o)));
    card.append(box);
  } else if (q.type === 'reveal') {
    card.append(el('button', { type: 'button', class: 'v6-btn primary', id: 'lv-reveal', onClick: (e) => { e.currentTarget.remove(); fb.replaceChildren(el('div', { class: 'lv-feedback info', role: 'status' }, el('b', null, 'Réponse'), el('p', { lang: 'fr' }, q.a, hasLetters(q.a) ? speakBtn(q.a, { small: true }) : null), q.why ? el('p', { class: 'lv-why' }, q.why) : null)); answered(); } }, 'Voir la réponse'));
  } else if (q.type === 'order') {
    const pool = el('div', { class: 'lv-options tiles' });
    const line = el('div', { class: 'lv-order-line', 'aria-label': 'Votre ordre' });
    const picked = [];
    const reset = () => { picked.length = 0; line.replaceChildren(); pool.querySelectorAll('button').forEach(b => { b.disabled = false; }); fb.replaceChildren(); };
    shuffle(q.pieces).forEach(p => pool.append(el('button', { type: 'button', class: 'lv-option', lang: 'fr', onClick: (e) => {
      e.currentTarget.disabled = true; picked.push(p); line.append(el('span', { class: 'lv-chip' }, p));
      if (picked.length === q.pieces.length) {
        const ok = picked.every((x, k) => x === q.pieces[k]);
        fb.replaceChildren(feedback(ok, { q: { a: q.pieces.join(' → '), why: '' } }, ok ? null : el('button', { type: 'button', class: 'v6-btn small', onClick: reset }, 'Recommencer')));
        answered();
      }
    } }, p)));
    card.append(line, pool);
  }
  card.append(fb);
  return card;
}

function clockSvg(h, m) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 120 120'); svg.setAttribute('class', 'lv-clock'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', h + ':' + String(m).padStart(2, '0'));
  const add = (tag, attrs) => { const n = document.createElementNS(ns, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v))); svg.append(n); return n; };
  add('circle', { cx: 60, cy: 60, r: 54, class: 'face' });
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; add('line', { x1: 60 + 46 * Math.sin(a), y1: 60 - 46 * Math.cos(a), x2: 60 + 52 * Math.sin(a), y2: 60 - 52 * Math.cos(a), class: 'tick' }); }
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  add('line', { x1: 60, y1: 60, x2: 60 + 28 * Math.sin(ha), y2: 60 - 28 * Math.cos(ha), class: 'hand h' });
  add('line', { x1: 60, y1: 60, x2: 60 + 42 * Math.sin(ma), y2: 60 - 42 * Math.cos(ma), class: 'hand m' });
  add('circle', { cx: 60, cy: 60, r: 3, class: 'pin' });
  return svg;
}
function clockCard(ch, step) {
  const card = el('article', { class: 'lv-card', 'data-step': 'clock' });
  const MIN = [0, 5, 10, 15, 20, 30, 40, 45, 50, 55];
  const paint = () => {
    const h = 1 + Math.floor(Math.random() * 12), m = MIN[Math.floor(Math.random() * MIN.length)];
    const text = itIs(timeInformal(h, m));
    card.replaceChildren(
      el('div', { class: 'lv-head' }, el('span', { class: 'v6-kicker' }, 'Chapitre ' + ch.n + ' · horloge'), el('h2', null, '🕐 Quelle heure est-il ?')),
      el('div', { class: 'lv-clock-wrap' }, clockSvg(h, m)),
      el('p', { class: 'lv-big-fr', lang: 'fr' }, text, speakBtn(text, { small: true })),
      el('p', { class: 'v6-sub' }, 'Regardez la petite aiguille (heures) et la grande (minutes). Après la demie, on dit « moins » avec l’heure suivante.'),
      el('button', { type: 'button', class: 'v6-btn', id: 'lv-clock-again', onClick: paint }, '↻ Une autre heure'));
  };
  paint();
  return card;
}
function calendarCard(ch, step) {
  const now = new Date();
  const y = now.getFullYear(), mo = now.getMonth(), today = now.getDate();
  const n = daysInMonth(y, mo), first = weekdayIndex(y, mo, 1);
  const dateText = (d) => 'le ' + WEEKDAYS[weekdayIndex(y, mo, d)] + ' ' + (d === 1 ? '1er' : d) + ' ' + MONTHS[mo];
  const out = el('p', { class: 'lv-big-fr', lang: 'fr' }, 'Aujourd’hui, c’est ' + dateText(today).replace(/^le /, '') + '.');
  const grid = el('div', { class: 'lv-cal', role: 'grid', 'aria-label': MONTHS[mo] + ' ' + y },
    WEEKDAYS.map(w => el('span', { class: 'lv-cal-h', role: 'columnheader', title: w }, w.slice(0, 3))),
    Array.from({ length: first }, () => el('span', { class: 'lv-cal-x', 'aria-hidden': 'true' })),
    Array.from({ length: n }, (_, k) => el('button', { type: 'button', class: 'lv-cal-d' + (k + 1 === today ? ' today' : ''), onClick: () => { const t = 'C’est ' + dateText(k + 1) + '.'; out.textContent = t; say(t); } }, String(k + 1))));
  return el('article', { class: 'lv-card', 'data-step': 'calendar' },
    el('div', { class: 'lv-head' }, el('span', { class: 'v6-kicker' }, 'Chapitre ' + ch.n + ' · calendrier'), el('h2', null, '📅 ' + MONTHS[mo] + ' ' + y)),
    grid, out,
    el('p', { class: 'v6-sub' }, 'Touchez un jour : on dit « le » + jour + date + mois. Le premier jour du mois : « le 1er ».'));
}
