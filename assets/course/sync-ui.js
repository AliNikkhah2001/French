/** Classe extras: Édito unit suggestions and the Mes livres checklist. */
import { el, store } from '../v6/util.js';
import { t } from '../i18n.js';
import { COURSE } from './content.js';
import { BOOK_PHASES, booksLoad, booksToggle, booksProgress } from './books.js';
import { currentEditoUnit, editoLevels, editoUnits, saveEditoUnit, suggestedLessons, suggestedUnits } from './edito-sync.js';

export function mountSyncPanel(container, { onOpenUnit } = {}) {
  const choice = currentEditoUnit();
  const levelSelect = el('select', { id: 'edito-level', class: 'v6-input', 'aria-label': t('sync.level') });
  editoLevels().forEach((level) => levelSelect.append(el('option', { value: level }, level)));
  levelSelect.value = choice?.level || 'A1';
  const unitSelect = el('select', { id: 'edito-unit', class: 'v6-input', 'aria-label': t('sync.unit') });
  const fillUnits = () => {
    unitSelect.replaceChildren();
    editoUnits(levelSelect.value).forEach((n) => unitSelect.append(el('option', { value: String(n) }, t('sync.unitN', { n }))));
    unitSelect.value = String(choice && choice.level === levelSelect.value ? choice.n : editoUnits(levelSelect.value)[0]);
  };
  fillUnits();
  levelSelect.addEventListener('change', fillUnits);

  const lessons = suggestedLessons(choice);
  const units = suggestedUnits(choice);
  const progress = booksProgress(store);
  const owned = booksLoad(store).owned;

  const panel = el('section', { class: 'v6-card', id: 'classe-sync' },
    el('span', { class: 'v6-kicker' }, t('sync.kicker')),
    el('h3', null, t('sync.title')),
    el('p', { class: 'v6-sub' }, t('sync.help')),
    el('div', { class: 'v6-row' }, levelSelect, unitSelect,
      el('button', { type: 'button', class: 'v6-btn primary', id: 'edito-save', onClick: () => {
        saveEditoUnit(levelSelect.value + '-' + unitSelect.value);
        mountSyncPanel(container, { onOpenUnit });
      } }, t('sync.save'))),
    choice ? el('p', { class: 'v6-sub', id: 'edito-current' }, t('sync.current', { level: choice.level, n: choice.n })) : el('p', { class: 'v6-sub' }, t('sync.none')),
    units.length ? el('div', { id: 'edito-suggest' },
      el('span', { class: 'v6-kicker' }, t('sync.suggest')),
      el('div', { class: 'v6-chips' }, units.map((unit) => el('button', {
        type: 'button', class: 'v6-chip', 'data-suggest-unit': unit.id, lang: 'fr',
        onClick: () => onOpenUnit ? onOpenUnit(unit.id) : document.getElementById('lpf-unit-' + unit.id)?.scrollIntoView({ block: 'start' })
      }, unit.title))),
      el('ul', { class: 'v6-list' }, lessons.map((lesson) => el('li', null, lesson.unitTitle + ' · ' + lesson.title)))
    ) : null
  );

  const books = el('section', { class: 'v6-card', id: 'mes-livres' },
    el('span', { class: 'v6-kicker' }, t('books.kicker')),
    el('h3', null, t('books.title')),
    el('p', { class: 'v6-sub' }, t('books.help', { done: progress.done, total: progress.total })),
    ...BOOK_PHASES.map((phase) => el('div', { class: 'books-phase', 'data-phase': String(phase.phase) },
      el('p', null, t('books.phase', { n: phase.phase, when: t('books.when.' + phase.when) })),
      ...phase.books.map((book) => {
        const input = el('input', { type: 'checkbox', id: 'book-' + book.id });
        input.checked = Boolean(owned[book.id]);
        input.addEventListener('change', () => {
          booksToggle(store, book.id, input.checked);
          mountSyncPanel(container, { onOpenUnit });
        });
        return el('label', { class: 'v6-toggle', for: 'book-' + book.id }, el('span', null, book.name), input);
      })
    ))
  );

  const old = container.querySelector('#classe-sync');
  const oldBooks = container.querySelector('#mes-livres');
  if (old) old.replaceWith(panel); else container.prepend(panel);
  if (oldBooks) oldBooks.replaceWith(books); else panel.after(books);
}

export function unitTitle(id) {
  return COURSE.units.find((unit) => unit.id === id)?.title || id;
}
