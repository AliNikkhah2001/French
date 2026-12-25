/** Classe / Devoirs tab: 20 class weeks and tap-only homework. */
import { CLASS_WEEKS } from './class-weeks.js';
import { itemsForWeek, sheetById, pdfHomeworkItems } from './class-homework.js';
import { toEngineExercise } from './class-homework-util.js';
import { startClassSession } from './engine.js';
import { el } from '../v6/util.js';

const ORDER_KEY = 'lpf-classe-order';

function orderPref() {
  try { return localStorage.getItem(ORDER_KEY) === 'oldest' ? 'oldest' : 'newest'; } catch { return 'newest'; }
}

function saveOrder(value) {
  try { localStorage.setItem(ORDER_KEY, value); } catch { /* ignore */ }
}

function weekItems(week) {
  return itemsForWeek(week);
}

export function mountClasse(container) {
  const state = { order: orderPref(), weekId: null };
  const paint = () => {
    if (state.weekId) renderWeek(container, state, paint);
    else renderList(container, state, paint);
  };
  paint();
}

function renderList(container, state, paint) {
  const weeks = CLASS_WEEKS.slice().sort((a, b) => state.order === 'newest' ? b.n - a.n : a.n - b.n);
  const official = pdfHomeworkItems().length;
  container.replaceChildren(el('section', { class: 'classe-home', id: 'classe-home' },
    el('header', { class: 'v6-head' },
      el('span', { class: 'v6-kicker' }, 'Français A1-1'),
      el('h2', null, 'Classe et devoirs'),
      el('p', { class: 'v6-sub' }, '20 semaines de cours, du 13 septembre au 23 décembre 2026. ' + official + ' questions des fiches du professeur, toutes au toucher.')),
    el('div', { class: 'classe-toolbar' },
      el('button', { type: 'button', class: 'v6-btn' + (state.order === 'newest' ? ' primary' : ''), id: 'classe-newest', onClick: () => { state.order = 'newest'; saveOrder('newest'); paint(); } }, 'Plus récent d’abord'),
      el('button', { type: 'button', class: 'v6-btn' + (state.order === 'oldest' ? ' primary' : ''), id: 'classe-oldest', onClick: () => { state.order = 'oldest'; saveOrder('oldest'); paint(); } }, 'Ordre du cours')),
    ...weeks.map(week => el('button', {
      type: 'button',
      class: 'classe-week' + (week.latest ? ' latest' : ''),
      'data-week': week.id,
      onClick: () => { state.weekId = week.id; paint(); }
    },
      el('span', { class: 'v6-kicker' }, 'Semaine ' + week.n + ' · ' + week.dates),
      el('h3', null, week.title),
      week.latest ? el('span', { class: 'classe-badge' }, 'Dernière semaine · corps, santé, émotions') : null,
      el('p', { class: 'v6-sub' }, week.homework.length ? weekItems(week).filter(i => !i.extra).length + ' questions de devoir' : 'Pas de fiche PDF cette semaine')
    ))
  ));
}

function renderWeek(container, state, paint) {
  const week = CLASS_WEEKS.find(w => w.id === state.weekId);
  if (!week) { state.weekId = null; paint(); return; }
  const items = weekItems(week);
  const sheets = [...new Set(items.map(i => i.sheet))].map(id => sheetById(id)).filter(Boolean);
  container.replaceChildren(el('section', { class: 'classe-detail', id: 'classe-week' },
    el('button', { type: 'button', class: 'v6-btn', id: 'classe-back', onClick: () => { state.weekId = null; paint(); } }, '← Toutes les semaines'),
    el('header', { class: 'v6-head' },
      el('span', { class: 'v6-kicker' }, 'Semaine ' + week.n + ' · ' + week.dates),
      el('h2', null, week.title),
      week.latest ? el('span', { class: 'classe-badge' }, 'Semaine actuelle') : null,
      week.note ? el('p', { class: 'v6-sub' }, week.note) : null),
    week.vocab.length ? el('section', { class: 'v6-card' },
      el('h3', null, 'Vocabulaire'),
      el('ul', { class: 'classe-vocab' }, week.vocab.map(v => el('li', null,
        el('b', { lang: 'fr' }, (v.g ? v.g + ' · ' : '') + v.fr),
        el('span', null, v.en))))) : null,
    week.expressions.length ? el('section', { class: 'v6-card' },
      el('h3', null, 'Expressions'),
      el('ul', null, week.expressions.map(x => el('li', { lang: 'fr' }, x)))) : null,
    week.grammar.length ? el('section', { class: 'v6-card' },
      el('h3', null, 'Grammaire'),
      el('ul', null, week.grammar.map(x => el('li', null, x)))) : null,
    el('section', { class: 'v6-card classe-hw' },
      el('h3', null, 'Devoirs et évaluations'),
      sheets.length ? sheets.map(sheet => el('div', null,
        el('b', null, sheet.title),
        el('p', { class: 'v6-sub' }, sheet.items.filter(i => !i.extra).length + ' questions · envoyé ' + sheet.sent),
        el('button', {
          type: 'button', class: 'v6-btn primary', 'data-sheet': sheet.id,
          onClick: () => startSheet(sheet, week)
        }, 'Faire le devoir'))) : el('p', { class: 'v6-sub' }, 'Pas de fiche cette semaine. Relisez le vocabulaire.'),
      items.length ? el('button', {
        type: 'button', class: 'v6-btn', id: 'classe-week-all',
        onClick: () => startClassSession({ title: 'Semaine ' + week.n, exercises: items.map(toEngineExercise) })
      }, 'Tout pratiquer (' + items.length + ')') : null)
  ));
}

function startSheet(sheet, week) {
  const exercises = sheet.items.map(toEngineExercise);
  startClassSession({ title: sheet.title, exercises, week: week.n });
}
