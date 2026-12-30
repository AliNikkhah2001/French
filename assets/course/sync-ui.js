/** Classe extras: Édito unit suggestions and the Mes livres checklist. */
import { el, store } from '../v6/util.js';
import { t } from '../i18n.js';
import { COURSE } from './content.js';
import { BOOK_PHASES, booksLoad, booksToggle, booksProgress } from './books.js';
import { currentEditoUnit, editoLevels, editoUnits, saveEditoUnit, suggestedLessons, suggestedUnits } from './edito-sync.js';
import { IMPORTS_KEY, DECK_KEY, SRS_KEY } from '../mots/cards.js';
import {
  allBooks, bookById, bookCardCounts, currentBookId, decksForBook, editoBookId,
  linksLoad, migrateBookDecks, setCurrentBook
} from '../mots/book-decks.js';
import { reviewBookCards } from '../v6/mots.js';

export function mountSyncPanel(container, { onOpenUnit } = {}) {
  migrateBookDecks(store);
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
  const links = linksLoad(store);
  const imports = store.get(IMPORTS_KEY, {});
  const deck = store.get(DECK_KEY, {});
  const srs = store.get(SRS_KEY, {});
  const currentId = currentBookId(store);
  const currentBook = bookById(currentId);
  const currentCounts = currentId ? bookCardCounts({ deck, srs, links, bookId: currentId }) : null;

  const bookSelect = el('select', { id: 'current-book', class: 'v6-input', 'aria-label': t('books.current') });
  bookSelect.append(el('option', { value: '' }, t('books.currentNone')));
  allBooks().forEach((book) => bookSelect.append(el('option', { value: book.id }, book.name)));
  bookSelect.value = currentId;

  const panel = el('section', { class: 'v6-card', id: 'classe-sync' },
    el('span', { class: 'v6-kicker' }, t('sync.kicker')),
    el('h3', null, t('sync.title')),
    el('p', { class: 'v6-sub' }, t('sync.help')),
    el('div', { class: 'v6-row' }, levelSelect, unitSelect,
      el('button', { type: 'button', class: 'v6-btn primary', id: 'edito-save', onClick: () => {
        const saved = saveEditoUnit(levelSelect.value + '-' + unitSelect.value);
        if (saved && !currentBookId(store)) setCurrentBook(store, editoBookId(saved.level));
        mountSyncPanel(container, { onOpenUnit });
      } }, t('sync.save'))),
    choice ? el('p', { class: 'v6-sub', id: 'edito-current' }, t('sync.current', { level: choice.level, n: choice.n })) : el('p', { class: 'v6-sub' }, t('sync.none')),
    el('label', { class: 'v6-sub', for: 'current-book' }, t('books.current')),
    el('div', { class: 'v6-row' }, bookSelect,
      el('button', { type: 'button', class: 'v6-btn', id: 'current-book-save', onClick: () => {
        setCurrentBook(store, bookSelect.value);
        mountSyncPanel(container, { onOpenUnit });
      } }, t('books.setCurrent'))),
    units.length ? el('div', { id: 'edito-suggest' },
      el('span', { class: 'v6-kicker' }, t('sync.suggest')),
      el('div', { class: 'v6-chips' }, units.map((unit) => el('button', {
        type: 'button', class: 'v6-chip', 'data-suggest-unit': unit.id, lang: 'fr',
        onClick: () => onOpenUnit ? onOpenUnit(unit.id) : document.getElementById('lpf-unit-' + unit.id)?.scrollIntoView({ block: 'start' })
      }, unit.title))),
      el('ul', { class: 'v6-list' }, lessons.map((lesson) => el('li', null, lesson.unitTitle + ' · ' + lesson.title)))
    ) : null
  );

  const practice = currentBook && currentCounts ? el('section', { class: 'v6-card', id: 'book-practice' },
    el('span', { class: 'v6-kicker' }, t('books.practiceKicker')),
    el('h3', null, t('books.practiceTitle', { book: currentBook.name })),
    el('p', { class: 'v6-sub', id: 'book-practice-due' }, t('books.practiceDue', { due: currentCounts.due, n: currentCounts.total })),
    el('button', {
      type: 'button', class: 'v6-btn primary', id: 'book-practice-study',
      disabled: currentCounts.total < 1,
      onClick: () => reviewBookCards(currentId)
    }, t('books.practiceStudy'))
  ) : null;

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
        const counts = bookCardCounts({ deck, srs, links, bookId: book.id });
        const linked = decksForBook({ imports, links, bookId: book.id });
        return el('article', { class: 'book-card', id: 'book-card-' + book.id, 'data-book': book.id },
          el('label', { class: 'v6-toggle', for: 'book-' + book.id }, el('span', null, book.name), input),
          el('div', { class: 'book-anki', id: 'book-anki-' + book.id },
            el('span', { class: 'v6-kicker' }, t('books.anki')),
            linked.length ? el('ul', { class: 'v6-list book-anki-list' }, linked.map((item) => {
              const itemCounts = bookCardCounts({
                deck: Object.fromEntries(Object.entries(deck).filter(([, entry]) => entry?.importId === item.id)),
                srs, links, bookId: book.id
              });
              return el('li', { 'data-import': item.id }, t('books.ankiDeck', { name: item.name, due: itemCounts.due, new: itemCounts.new }));
            })) : el('p', { class: 'v6-sub' }, t('books.ankiNone')),
            el('p', { class: 'v6-sub' }, t('books.ankiCounts', { due: counts.due, new: counts.new })),
            el('button', {
              type: 'button', class: 'v6-btn', 'data-study-book': book.id,
              disabled: counts.total < 1,
              onClick: () => reviewBookCards(book.id)
            }, t('books.study'))
          )
        );
      })
    ))
  );

  const old = container.querySelector('#classe-sync');
  const oldPractice = container.querySelector('#book-practice');
  const oldBooks = container.querySelector('#mes-livres');
  if (old) old.replaceWith(panel); else container.prepend(panel);
  if (oldPractice) oldPractice.remove();
  if (practice) panel.after(practice);
  const anchor = container.querySelector('#book-practice') || panel;
  if (oldBooks) oldBooks.replaceWith(books); else anchor.after(books);
}

export function unitTitle(id) {
  return COURSE.units.find((unit) => unit.id === id)?.title || id;
}
