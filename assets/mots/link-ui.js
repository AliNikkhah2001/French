/** Confirm which Mes livres books an imported deck belongs to. */
import { el, store, toast } from '../v6/util.js';
import { t } from '../i18n.js';
import { BOOK_PHASES } from '../course/books.js';
import { editoLevels, editoUnits } from '../course/edito-sync.js';
import {
  allBooks, bookById, linksLoad, migrateBookDecks, saveDeckLink, suggestBookId
} from './book-decks.js';

export function mountLinkForm(container, { importId, deckName, onDone } = {}) {
  migrateBookDecks(store);
  const state = linksLoad(store);
  const existing = state.links[importId] || {};
  const suggested = existing.suggestedBookId || suggestBookId(deckName);
  const selected = new Set(existing.bookIds?.length ? existing.bookIds : (suggested ? [suggested] : []));
  let editoLevel = existing.editoLevel || '';
  let editoUnit = existing.editoUnit;
  let chapterFrom = existing.chapterFrom;
  let chapterTo = existing.chapterTo;

  const booksBox = el('div', { class: 'book-link-books', id: 'book-link-books' });
  BOOK_PHASES.forEach((phase) => {
    booksBox.append(el('p', { class: 'v6-sub' }, t('books.phase', { n: phase.phase, when: t('books.when.' + phase.when) })));
    phase.books.forEach((book) => {
      const input = el('input', { type: 'checkbox', id: 'link-book-' + importId + '-' + book.id });
      input.checked = selected.has(book.id);
      input.addEventListener('change', () => {
        if (input.checked) selected.add(book.id); else selected.delete(book.id);
      });
      const label = book.id === suggested ? book.name + ' · ' + t('books.suggested') : book.name;
      booksBox.append(el('label', { class: 'v6-toggle', for: input.id }, el('span', null, label), input));
    });
  });

  const levelSel = el('select', { id: 'link-edito-level', class: 'v6-input', 'aria-label': t('books.linkEdito') });
  levelSel.append(el('option', { value: '' }, t('books.linkEditoNone')));
  editoLevels().forEach((level) => levelSel.append(el('option', { value: level }, level)));
  levelSel.value = editoLevel;
  const unitSel = el('select', { id: 'link-edito-unit', class: 'v6-input', 'aria-label': t('sync.unit') });
  const fillUnits = () => {
    unitSel.replaceChildren();
    unitSel.append(el('option', { value: '' }, t('books.linkEditoNone')));
    if (!levelSel.value) return;
    editoUnits(levelSel.value).forEach((n) => unitSel.append(el('option', { value: String(n) }, t('sync.unitN', { n }))));
    unitSel.value = editoUnit != null ? String(editoUnit) : '';
  };
  fillUnits();
  levelSel.addEventListener('change', () => { editoLevel = levelSel.value; editoUnit = null; fillUnits(); });
  unitSel.addEventListener('change', () => { editoUnit = unitSel.value === '' ? null : Number(unitSel.value); });

  const fromInput = el('input', { id: 'link-chapter-from', class: 'v6-input', type: 'number', min: '0', max: '30', value: chapterFrom ?? '', 'aria-label': t('books.linkChapterFrom') });
  const toInput = el('input', { id: 'link-chapter-to', class: 'v6-input', type: 'number', min: '0', max: '30', value: chapterTo ?? '', 'aria-label': t('books.linkChapterTo') });

  const form = el('section', { class: 'v6-card', id: 'book-link-form' },
    el('span', { class: 'v6-kicker' }, t('books.anki')),
    el('h3', null, t('books.linkTitle')),
    el('p', { class: 'v6-sub' }, t('books.linkHelp', { name: deckName || '' })),
    suggested ? el('p', { class: 'v6-sub', id: 'book-link-suggest' }, t('books.linkSuggest', { book: bookById(suggested)?.name || suggested })) : null,
    booksBox,
    el('label', { class: 'v6-sub', for: 'link-edito-level' }, t('books.linkEdito')),
    el('div', { class: 'v6-row' }, levelSel, unitSel),
    el('div', { class: 'v6-row' },
      el('label', { class: 'v6-sub', for: 'link-chapter-from' }, t('books.linkChapterFrom')), fromInput,
      el('label', { class: 'v6-sub', for: 'link-chapter-to' }, t('books.linkChapterTo')), toInput),
    el('div', { class: 'v6-row' },
      el('button', {
        type: 'button', class: 'v6-btn primary', id: 'book-link-confirm',
        onClick: () => {
          saveDeckLink(store, importId, {
            bookIds: [...selected],
            suggestedBookId: suggested,
            confirmed: true,
            editoLevel: levelSel.value,
            editoUnit: unitSel.value === '' ? null : Number(unitSel.value),
            chapterFrom: fromInput.value === '' ? null : Number(fromInput.value),
            chapterTo: toInput.value === '' ? null : Number(toInput.value)
          });
          toast(t('books.linkSaved'));
          onDone?.();
        }
      }, t('books.linkConfirm')),
      el('button', {
        type: 'button', class: 'v6-btn', id: 'book-link-later',
        onClick: () => {
          saveDeckLink(store, importId, { suggestedBookId: suggested, confirmed: false, bookIds: [...selected] });
          onDone?.();
        }
      }, t('books.linkLater')))
  );
  container.replaceChildren(form);
  return form;
}

export function pendingLinks(store) {
  const state = migrateBookDecks(store);
  return Object.entries(state.links).filter(([, link]) => !link.confirmed);
}

export { allBooks };
