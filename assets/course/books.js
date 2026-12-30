/** Buying-phase checklist from Ali's study report. Book names only, no prices. */
export const BOOKS_KEY = 'lpf-books-v1';

export const BOOK_PHASES = [
  {
    id: 'p1',
    phase: 1,
    when: 'now',
    books: [
      { id: 'edito-a1', name: 'Édito A1, Livre + Cahier + MP3' },
      { id: 'gram-a1', name: 'Grammaire progressive du français A1' },
      { id: 'vocab-deb', name: 'Vocabulaire progressif du français, débutant' },
      { id: 'co-1', name: 'Compréhension orale 1' }
    ]
  },
  {
    id: 'p2',
    phase: 2,
    when: 'a2',
    books: [
      { id: 'edito-a2', name: 'Édito A2, Livre + Cahier + MP3' },
      { id: 'gram-a2', name: 'Grammaire progressive du français A2–B1' },
      { id: 'vocab-a2', name: 'Vocabulaire progressif du français A2–B1' }
    ]
  },
  {
    id: 'p3',
    phase: 3,
    when: 'b1',
    books: [
      { id: 'edito-b1', name: 'Édito B1, Livre + Cahier' },
      { id: 'co-2', name: 'Compréhension orale 2' }
    ]
  },
  {
    id: 'p4',
    phase: 4,
    when: 'b2',
    books: [
      { id: 'edito-b2', name: 'Édito B2, Livre + Cahier + MP3' },
      { id: 'gram-b2', name: 'Grammaire progressive du français B1–B2' },
      { id: 'vocab-adv', name: 'Vocabulaire progressif du français, avancé' },
      { id: 'co-3', name: 'Compréhension orale 3' }
    ]
  },
  {
    id: 'p5',
    phase: 5,
    when: 'exam',
    books: [
      { id: 'abc-tef', name: 'ABC TEF, tous niveaux + MP3' },
      { id: 'tef-entrain', name: 'TEF, Livre d’entraînement' },
      { id: 'abc-tcf', name: 'ABC TCF version Québec' },
      { id: 'reussir-tcf', name: 'Réussir le TCF' }
    ]
  }
];

export function booksLoad(store) {
  const raw = store?.get ? store.get(BOOKS_KEY, { owned: {} }) : { owned: {} };
  return { owned: raw?.owned && typeof raw.owned === 'object' ? raw.owned : {} };
}

export function booksToggle(store, id, owned) {
  const state = booksLoad(store);
  state.owned[id] = Boolean(owned);
  store.set(BOOKS_KEY, state);
  return state;
}

export function booksProgress(store) {
  const owned = booksLoad(store).owned;
  const all = BOOK_PHASES.flatMap((phase) => phase.books);
  return { done: all.filter((book) => owned[book.id]).length, total: all.length };
}
