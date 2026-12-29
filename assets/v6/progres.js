/** Progrès — real numbers only: path (lpf-course-v4), memory (lpf-srs-v2), concepts (lpf-patterns-v1), Apprendre, deck and content-word coverage. */
import { el, store, loadJson } from './util.js';
import { COURSE } from '../course/content.js';
import { CONCEPTS } from '../course/concepts.js';
import { index, loadProgress, startMini, settings } from '../course/engine.js';
import { examProfile } from '../course/difficulty.js';
import { highScoreStreak, paceSummary } from '../course/pacing.js';
import { SESSION_KEY } from '../course/errors.js';
import { mastered } from '../course/srs.js';
import { weakPoints } from '../course/errors.js';
import { learnStats, learnData } from './learn.js';
import { dictData, deckLoad, deckDue } from './mots.js';
import { packsData, levelProgress, knownSet } from '../mots/packs.js';
import { t } from '../i18n.js';
import { currentStreak } from '../engage/index.js';
import { mountEngageProgress } from '../engage/ui.js';

export function streak(activity = store.get('atelier-activity-v1', {}), today = new Date()) {
  return currentStreak(activity, today);
}

const bar = (value, total, label) => el('div', { class: 'v6-stat-bar' },
  el('div', { class: 'v6-stat-label' }, el('span', null, label), el('b', null, value + ' / ' + total)),
  el('div', { class: 'v6-meter', role: 'img', 'aria-label': t('progress.barAria', { label, value, total }) }, el('span', { style: 'width:' + (total ? Math.round(100 * value / total) : 0) + '%' })));

export async function mountProgres(container, opts = {}) {
  const p = loadProgress();
  const lessons = index.nodes.filter(n => n.kind === 'lesson');
  const checkpoints = index.nodes.filter(n => n.kind === 'checkpoint');
  const lessonsDone = lessons.filter(n => p.done[n.id]).length;
  const cpDone = checkpoints.filter(n => p.done[n.id]).length;
  const mem = store.get('lpf-srs-v2', {});
  const itemKeys = Object.keys(mem).filter(k => k.startsWith('item:'));
  const now = Date.now();
  const itemsMastered = itemKeys.filter(k => mastered(mem[k])).length;
  const itemsDue = itemKeys.filter(k => mem[k].due <= now).length;
  const totalItems = Object.keys(COURSE.items).length;
  const pats = store.get('lpf-patterns-v1', {});
  const weak = weakPoints(pats).filter(w => CONCEPTS[w.tag]).slice(0, 5);
  const conceptsSeen = Object.keys(pats).filter(t => CONCEPTS[t]).length;
  const days = streak();
  const sections = [
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, t('nav.progress')), el('h2', null, t('progress.title'))),
    el('section', { class: 'v6-facts', id: 'progres-facts' },
      el('div', null, el('b', null, String(days)), el('small', null, t('progress.days'))),
      el('div', null, el('b', null, String(itemKeys.length)), el('small', null, t('progress.seen'))),
      el('div', null, el('b', null, String(itemsDue)), el('small', null, t('progress.due')))),
    el('section', { class: 'v6-card', id: 'progres-pace' }, el('span', { class: 'v6-kicker' }, t('progress.pace')),
      el('p', { id: 'progres-pace-line' }, paceSummary(highScoreStreak(store.get(SESSION_KEY, []))).label),
      el('p', { class: 'v6-sub', id: 'progres-exam' }, t('progress.exams', { blurb: examProfile(settings().exam).blurb }))),
    el('section', { class: 'v6-card', id: 'progres-path' }, el('span', { class: 'v6-kicker' }, t('nav.path')),
      bar(lessonsDone, lessons.length, t('progress.lessons')),
      bar(cpDone, checkpoints.length, t('progress.checkpoints')),
      bar(itemsMastered, totalItems, t('progress.mastered')))
  ];
  container.replaceChildren(...sections, el('p', { class: 'v6-sub', id: 'progres-loading' }, t('progress.loading')));
  mountEngageProgress(container);
  let learnCard = null, wordCard = null;
  try {
    const L = await learnData();
    const ls = learnStats();
    learnCard = el('section', { class: 'v6-card', id: 'progres-learn' }, el('span', { class: 'v6-kicker' }, t('nav.learn')),
      bar(ls.done, L.chapters.length, t('progress.chapters')),
      ls.started ? el('p', { class: 'v6-sub' }, t('progress.inProgress', { list: Object.entries(ls.pos).map(([n, v]) => 'ch. ' + n + ' (' + (v.i + 1) + '/' + v.total + ')').join(' · ') })) : null);
  } catch { /* offline */ }
  try {
    const D = await dictData();
    const deck = deckLoad();
    const met = new Set(Object.keys(deck));
    itemKeys.forEach(k => (D.items[k.slice(5)] || []).forEach(l => met.add(l)));
    const cov = (n) => D.freq.slice(0, n).filter(l => met.has(l)).length;
    const next = D.freq.filter(l => !met.has(l) && D.words[l]?.en).slice(0, 10);
    wordCard = el('section', { class: 'v6-card', id: 'progres-words' }, el('span', { class: 'v6-kicker' }, t('progress.freq')),
      el('p', { class: 'v6-sub' }, t('progress.freqHelp')),
      bar(cov(100), 100, 'Top 100'), bar(cov(500), 500, 'Top 500'), bar(cov(1000), 1000, 'Top 1000'),
      el('p', null, el('b', null, t('progress.deck')), t('progress.deckLine', { n: Object.keys(deck).length, due: deckDue(deck).length })),
      next.length ? el('div', null, el('span', { class: 'v6-kicker' }, t('progress.nextWords')), el('div', { class: 'v6-chips' }, next.map(w => el('button', { type: 'button', class: 'v6-chip', lang: 'fr', onClick: () => opts.openWord?.(w) }, w)))) : null);
    try {
      const packs = await packsData();
      const prog = levelProgress(packs, knownSet());
      wordCard.append(el('span', { class: 'v6-kicker' }, t('packs.kicker')), ...['A1', 'A2', 'B1', 'B2'].map((level) => el('p', { class: 'v6-sub', 'data-cefr-level': level }, t('packs.levelLine', { level, met: prog[level].met, total: prog[level].total }))));
    } catch { /* packs optional */ }
  } catch { /* offline */ }
  const conceptCard = el('section', { class: 'v6-card', id: 'progres-concepts' }, el('span', { class: 'v6-kicker' }, t('progress.concepts')),
    bar(conceptsSeen, Object.keys(CONCEPTS).length, t('progress.conceptsSeen')),
    weak.length ? el('ul', { class: 'v6-weak' }, weak.map(w => el('li', null,
      el('span', null, el('b', { lang: 'fr' }, CONCEPTS[w.tag].title), el('small', { class: 'v6-sub' }, t('progress.errorRate', { n: Math.round(100 * w.rate) }))),
      el('button', { type: 'button', class: 'v6-btn small', onClick: () => startMini(w.tag) }, t('challenges.card'))))) : el('p', { class: 'v6-sub' }, t('progress.noWeak')));
  const lg = store.get('lpf-listen-v1', { sets: {}, texts: {} });
  const segsDone = Object.values(lg.sets || {}).reduce((a, v) => a + Object.keys(v.done || {}).length, 0);
  const parasDone = Object.values(lg.texts || {}).reduce((a, v) => a + Object.keys(v.done || {}).length, 0);
  const segMiss = Object.keys(mem).filter(k => (k.startsWith('seg:') || k.startsWith('read:')) && mem[k].state === 'relearning').length;
  const lrCard = el('section', { class: 'v6-card', id: 'progres-ecoute' }, el('span', { class: 'v6-kicker' }, t('progress.listenRead')),
    el('p', null, el('b', null, t('progress.clips', { n: segsDone })), ' · ', el('b', null, t('progress.paras', { n: parasDone }))),
    el('p', { class: 'v6-sub' }, (lg.answers ? t('progress.lrScore', { pct: Math.round(100 * (lg.right || 0) / lg.answers), n: lg.answers }) : t('progress.noQ')) + (lg.secs ? t('progress.listenMin', { n: Math.max(1, Math.round(lg.secs / 60)) }) : '') + (segMiss ? t('progress.lrDue', { n: segMiss }) : '')));
  container.querySelector('#progres-loading')?.remove();
  container.append(...[learnCard, lrCard, wordCard, conceptCard].filter(Boolean));
}
