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

export function streak(activity = store.get('atelier-activity-v1', {}), today = new Date()) {
  const key = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const has = (d) => { const v = activity[key(d)]; return typeof v === 'number' ? v > 0 : Boolean(v && (v.count || Object.keys(v).length)); };
  const d = new Date(today);
  if (!has(d)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (has(d) && n < 3650) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

const bar = (value, total, label) => el('div', { class: 'v6-stat-bar' },
  el('div', { class: 'v6-stat-label' }, el('span', null, label), el('b', null, value + ' / ' + total)),
  el('div', { class: 'v6-meter', role: 'img', 'aria-label': label + ' : ' + value + ' sur ' + total }, el('span', { style: 'width:' + (total ? Math.round(100 * value / total) : 0) + '%' })));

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
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, 'Progrès'), el('h2', null, 'Où vous en êtes')),
    el('section', { class: 'v6-facts', id: 'progres-facts' },
      el('div', null, el('b', null, String(days)), el('small', null, '🔥 jours de suite')),
      el('div', null, el('b', null, String(itemKeys.length)), el('small', null, 'expressions vues')),
      el('div', null, el('b', null, String(itemsDue)), el('small', null, 'à revoir'))),
    el('section', { class: 'v6-card', id: 'progres-pace' }, el('span', { class: 'v6-kicker' }, 'Rythme et examens'),
      el('p', { id: 'progres-pace-line' }, paceSummary(highScoreStreak(store.get(SESSION_KEY, []))).label),
      el('p', { class: 'v6-sub', id: 'progres-exam' }, 'Examens : ' + examProfile(settings().exam).blurb + '.')),
    el('section', { class: 'v6-card', id: 'progres-path' }, el('span', { class: 'v6-kicker' }, 'Parcours'),
      bar(lessonsDone, lessons.length, 'Leçons terminées'),
      bar(cpDone, checkpoints.length, 'Checkpoints passés'),
      bar(itemsMastered, totalItems, 'Expressions maîtrisées (rapides et sûres, 3 jours ou plus)'))
  ];
  container.replaceChildren(...sections, el('p', { class: 'v6-sub', id: 'progres-loading' }, 'Calcul…'));
  let learnCard = null, wordCard = null;
  try {
    const L = await learnData();
    const ls = learnStats();
    learnCard = el('section', { class: 'v6-card', id: 'progres-learn' }, el('span', { class: 'v6-kicker' }, 'Apprendre'),
      bar(ls.done, L.chapters.length, 'Chapitres du guide terminés'),
      ls.started ? el('p', { class: 'v6-sub' }, 'En cours : ' + Object.entries(ls.pos).map(([n, v]) => 'ch. ' + n + ' (' + (v.i + 1) + '/' + v.total + ')').join(' · ')) : null);
  } catch { /* offline */ }
  try {
    const D = await dictData();
    const deck = deckLoad();
    const met = new Set(Object.keys(deck));
    itemKeys.forEach(k => (D.items[k.slice(5)] || []).forEach(l => met.add(l)));
    const cov = (n) => D.freq.slice(0, n).filter(l => met.has(l)).length;
    const next = D.freq.filter(l => !met.has(l) && D.words[l]?.en).slice(0, 10);
    wordCard = el('section', { class: 'v6-card', id: 'progres-words' }, el('span', { class: 'v6-kicker' }, 'Mots fréquents'),
      el('p', { class: 'v6-sub' }, 'Les mots de contenu (noms, verbes, adjectifs, adverbes) les plus fréquents du français parlé, d’après Lexique 3.83 (sous-titres de films). Les petits mots (de, le, et…) ne sont pas comptés.'),
      bar(cov(100), 100, 'Top 100'), bar(cov(500), 500, 'Top 500'), bar(cov(1000), 1000, 'Top 1000'),
      el('p', null, el('b', null, '🃏 Paquet : '), Object.keys(deck).length + ' mots · ' + deckDue(deck).length + ' à revoir'),
      next.length ? el('div', null, el('span', { class: 'v6-kicker' }, 'Prochains mots fréquents à apprendre'), el('div', { class: 'v6-chips' }, next.map(w => el('button', { type: 'button', class: 'v6-chip', lang: 'fr', onClick: () => opts.openWord?.(w) }, w)))) : null);
  } catch { /* offline */ }
  const conceptCard = el('section', { class: 'v6-card', id: 'progres-concepts' }, el('span', { class: 'v6-kicker' }, 'Notions de grammaire'),
    bar(conceptsSeen, Object.keys(CONCEPTS).length, 'Notions déjà pratiquées'),
    weak.length ? el('ul', { class: 'v6-weak' }, weak.map(w => el('li', null,
      el('span', null, el('b', null, CONCEPTS[w.tag].title), el('small', { class: 'v6-sub' }, ' · ' + Math.round(100 * w.rate) + ' % d’erreurs')),
      el('button', { type: 'button', class: 'v6-btn small', onClick: () => startMini(w.tag) }, 'Fiche')))) : el('p', { class: 'v6-sub' }, 'Pas encore de point faible repéré.'));
  const lg = store.get('lpf-listen-v1', { sets: {}, texts: {} });
  const segsDone = Object.values(lg.sets || {}).reduce((a, v) => a + Object.keys(v.done || {}).length, 0);
  const parasDone = Object.values(lg.texts || {}).reduce((a, v) => a + Object.keys(v.done || {}).length, 0);
  const segMiss = Object.keys(mem).filter(k => (k.startsWith('seg:') || k.startsWith('read:')) && mem[k].state === 'relearning').length;
  const lrCard = el('section', { class: 'v6-card', id: 'progres-ecoute' }, el('span', { class: 'v6-kicker' }, 'Écouter et Lire'),
    el('p', null, el('b', null, segsDone + ' extraits écoutés'), ' · ', el('b', null, parasDone + ' paragraphes lus')),
    el('p', { class: 'v6-sub' }, (lg.answers ? Math.round(100 * (lg.right || 0) / lg.answers) + ' % de bonnes réponses sur ' + lg.answers + ' questions' : 'Pas encore de question.') + (lg.secs ? ' · ' + Math.max(1, Math.round(lg.secs / 60)) + ' min d’écoute' : '') + (segMiss ? ' · ' + segMiss + ' à revoir' : '')));
  container.querySelector('#progres-loading')?.remove();
  container.append(...[learnCard, lrCard, wordCard, conceptCard].filter(Boolean));
}
