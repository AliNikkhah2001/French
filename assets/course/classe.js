/** Classe / Devoirs tab: 20 class weeks and tap-only homework. */
import { CLASS_WEEKS } from './class-weeks.js';
import { itemsForWeek, sheetById, pdfHomeworkItems } from './class-homework.js';
import { toEngineExercise } from './class-homework-util.js';
import { startClassSession } from './engine.js';
import { el } from '../v6/util.js';
import { t } from '../i18n.js';
import { mountSyncPanel } from './sync-ui.js';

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
    else {
      renderList(container, state, paint);
      mountSyncPanel(container, { onOpenUnit: (id) => { location.hash = '#parcours'; setTimeout(() => document.getElementById('lpf-unit-' + id)?.scrollIntoView({ block: 'start' }), 50); } });
    }
  };
  paint();
}

function renderList(container, state, paint) {
  const weeks = CLASS_WEEKS.slice().sort((a, b) => state.order === 'newest' ? b.n - a.n : a.n - b.n);
  const official = pdfHomeworkItems().length;
  container.replaceChildren(el('section', { class: 'classe-home', id: 'classe-home' },
    el('header', { class: 'v6-head' },
      el('span', { class: 'v6-kicker' }, t('class.kicker')),
      el('h2', null, t('class.title')),
      el('p', { class: 'v6-sub' }, t('class.intro', { n: official }))),
    el('div', { class: 'classe-toolbar' },
      el('button', { type: 'button', class: 'v6-btn' + (state.order === 'newest' ? ' primary' : ''), id: 'classe-newest', onClick: () => { state.order = 'newest'; saveOrder('newest'); paint(); } }, t('class.newest')),
      el('button', { type: 'button', class: 'v6-btn' + (state.order === 'oldest' ? ' primary' : ''), id: 'classe-oldest', onClick: () => { state.order = 'oldest'; saveOrder('oldest'); paint(); } }, t('class.oldest'))),
    ...weeks.map(week => el('button', {
      type: 'button',
      class: 'classe-week' + (week.latest ? ' latest' : ''),
      'data-week': week.id,
      onClick: () => { state.weekId = week.id; paint(); }
    },
      el('span', { class: 'v6-kicker' }, t('class.week', { n: week.n, dates: week.dates })),
      el('h3', { lang: 'fr' }, week.title),
      week.latest ? el('span', { class: 'classe-badge' }, t('class.latest')) : null,
      el('p', { class: 'v6-sub' }, week.homework.length ? t('class.hwCount', { n: weekItems(week).filter(i => !i.extra).length }) : t('class.noPdf'))
    ))
  ));
}

function renderWeek(container, state, paint) {
  const week = CLASS_WEEKS.find(w => w.id === state.weekId);
  if (!week) { state.weekId = null; paint(); return; }
  const items = weekItems(week);
  const sheets = [...new Set(items.map(i => i.sheet))].map(id => sheetById(id)).filter(Boolean);
  container.replaceChildren(el('section', { class: 'classe-detail', id: 'classe-week' },
    el('button', { type: 'button', class: 'v6-btn', id: 'classe-back', onClick: () => { state.weekId = null; paint(); } }, t('class.allWeeks')),
    el('header', { class: 'v6-head' },
      el('span', { class: 'v6-kicker' }, t('class.week', { n: week.n, dates: week.dates })),
      el('h2', { lang: 'fr' }, week.title),
      week.latest ? el('span', { class: 'classe-badge' }, t('class.current')) : null,
      week.note ? el('p', { class: 'v6-sub', lang: 'fr' }, week.note) : null),
    week.vocab.length ? el('section', { class: 'v6-card' },
      el('h3', null, t('class.vocab')),
      el('ul', { class: 'classe-vocab' }, week.vocab.map(v => el('li', null,
        el('b', { lang: 'fr' }, (v.g ? v.g + ' · ' : '') + v.fr),
        el('span', null, v.en))))) : null,
    week.expressions.length ? el('section', { class: 'v6-card' },
      el('h3', null, t('class.expressions')),
      el('ul', null, week.expressions.map(x => el('li', { lang: 'fr' }, x)))) : null,
    week.grammar.length ? el('section', { class: 'v6-card' },
      el('h3', null, t('class.grammar')),
      el('ul', null, week.grammar.map(x => el('li', { lang: 'fr' }, x)))) : null,
    el('section', { class: 'v6-card classe-hw' },
      el('h3', null, t('class.homework')),
      sheets.length ? sheets.map(sheet => el('div', null,
        el('b', { lang: 'fr' }, sheet.title),
        el('p', { class: 'v6-sub' }, t('class.sheetMeta', { n: sheet.items.filter(i => !i.extra).length, sent: sheet.sent })),
        el('button', {
          type: 'button', class: 'v6-btn primary', 'data-sheet': sheet.id,
          onClick: () => startSheet(sheet, week)
        }, t('class.doSheet')))) : el('p', { class: 'v6-sub' }, t('class.noSheet')),
      items.length ? el('button', {
        type: 'button', class: 'v6-btn', id: 'classe-week-all',
        onClick: () => startClassSession({ title: t('class.weekTitle', { n: week.n }), exercises: items.map(toEngineExercise) })
      }, t('class.practiceAll', { n: items.length })) : null)
  ));
}

function startSheet(sheet, week) {
  const exercises = sheet.items.map(toEngineExercise);
  startClassSession({ title: sheet.title, exercises, week: week.n });
}
