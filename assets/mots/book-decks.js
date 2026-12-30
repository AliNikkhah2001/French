/** Link on-device imported decks to Mes livres. Deck files and card text never leave the browser. */
import { BOOK_PHASES } from '../course/books.js';
import { IMPORTS_KEY, foldKey } from './cards.js';

export const LINKS_KEY = 'lpf-book-decks-v1';

export function allBooks() {
  return BOOK_PHASES.flatMap((phase) => phase.books);
}

export function bookById(id) {
  return allBooks().find((book) => book.id === id) || null;
}

export function foldName(value) {
  return foldKey(value).replace(/[^a-z0-9]+/g, ' ').trim();
}

/** Map a deck name to a Mes livres book. Names only; no AnkiWeb content. */
export function suggestBookId(deckName) {
  const n = foldName(deckName);
  if (!n) return null;
  if (/vocabulaire progressif/.test(n) && /(debutant|a1)/.test(n) && !/a2|b1|b2|avance/.test(n)) return 'vocab-deb';
  if (/vocabulaire progressif/.test(n) && /(avance|b2)/.test(n)) return 'vocab-adv';
  if (/vocabulaire progressif/.test(n) && /(a2|b1)/.test(n)) return 'vocab-a2';
  if (/grammaire progressive/.test(n) && /b2/.test(n)) return 'gram-b2';
  if (/grammaire progressive/.test(n) && /(a2|b1)/.test(n)) return 'gram-a2';
  if (/grammaire progressive/.test(n) && /a1/.test(n)) return 'gram-a1';
  if (/\bedito\b/.test(n) && /\ba1\b/.test(n)) return 'edito-a1';
  if (/\bedito\b/.test(n) && /\ba2\b/.test(n)) return 'edito-a2';
  if (/\bedito\b/.test(n) && /\bb1\b/.test(n)) return 'edito-b1';
  if (/\bedito\b/.test(n) && /\bb2\b/.test(n)) return 'edito-b2';
  if (/\btcf\b/.test(n)) return 'abc-tcf';
  if (/\btef\b/.test(n)) return 'abc-tef';
  return null;
}

export function editoBookId(level) {
  return ({ A1: 'edito-a1', A2: 'edito-a2', B1: 'edito-b1', B2: 'edito-b2' })[level] || '';
}

export function parseHintNumbers(text) {
  const src = foldName(text);
  const out = new Set();
  const re = /(?:unite|unit|chapitre|chapter|lecon|lesson|u)\s*(\d{1,2})\b/g;
  let m;
  while ((m = re.exec(src))) {
    const n = Number(m[1]);
    if (n >= 0 && n <= 30) out.add(n);
  }
  return [...out];
}

export function cardHintNumbers(entry) {
  const bits = [
    entry?.ankiDeck,
    entry?.deck,
    ...(Array.isArray(entry?.ankiTags) ? entry.ankiTags : String(entry?.ankiTags || '').split(/\s+/)),
    ...(Array.isArray(entry?.tags) ? entry.tags : [])
  ];
  const nums = new Set();
  bits.forEach((bit) => parseHintNumbers(bit).forEach((n) => nums.add(n)));
  return [...nums];
}

function emptyState() {
  return { version: 1, currentBookId: '', links: {} };
}

export function linksLoad(store) {
  const raw = store?.get ? store.get(LINKS_KEY, null) : null;
  if (!raw || typeof raw !== 'object') return emptyState();
  return {
    version: 1,
    currentBookId: typeof raw.currentBookId === 'string' ? raw.currentBookId : '',
    links: raw.links && typeof raw.links === 'object' ? raw.links : {}
  };
}

export function linksSave(store, state) {
  store.set(LINKS_KEY, {
    version: 1,
    currentBookId: state.currentBookId || '',
    links: state.links || {}
  });
  return linksLoad(store);
}

function readStore(store, key, fallback) {
  return store?.get ? store.get(key, fallback) : fallback;
}

/** Add link records for imported decks. Never rewrite SRS, activity, progress or settings. */
export function migrateBookDecks(store) {
  const imports = readStore(store, IMPORTS_KEY, {});
  const state = linksLoad(store);
  let changed = !store.get(LINKS_KEY, null);
  Object.values(imports || {}).forEach((item) => {
    if (!item?.id || state.links[item.id]) return;
    const suggested = suggestBookId(item.name);
    state.links[item.id] = {
      bookIds: suggested ? [suggested] : [],
      suggestedBookId: suggested,
      confirmed: false,
      editoLevel: '',
      editoUnit: null,
      chapterFrom: null,
      chapterTo: null
    };
    changed = true;
  });
  Object.keys(state.links).forEach((id) => {
    if (!imports[id]) {
      delete state.links[id];
      changed = true;
    }
  });
  if (changed) linksSave(store, state);
  return linksLoad(store);
}

export function saveDeckLink(store, importId, patch) {
  const state = migrateBookDecks(store);
  const prev = state.links[importId] || {
    bookIds: [], suggestedBookId: null, confirmed: false,
    editoLevel: '', editoUnit: null, chapterFrom: null, chapterTo: null
  };
  const bookIds = Array.isArray(patch.bookIds) ? [...new Set(patch.bookIds.filter((id) => bookById(id)))] : prev.bookIds;
  state.links[importId] = {
    bookIds,
    suggestedBookId: patch.suggestedBookId !== undefined ? patch.suggestedBookId : prev.suggestedBookId,
    confirmed: patch.confirmed !== undefined ? Boolean(patch.confirmed) : prev.confirmed,
    editoLevel: patch.editoLevel !== undefined ? String(patch.editoLevel || '') : prev.editoLevel,
    editoUnit: patch.editoUnit !== undefined ? (patch.editoUnit == null || patch.editoUnit === '' ? null : Number(patch.editoUnit)) : prev.editoUnit,
    chapterFrom: patch.chapterFrom !== undefined ? (patch.chapterFrom == null || patch.chapterFrom === '' ? null : Number(patch.chapterFrom)) : prev.chapterFrom,
    chapterTo: patch.chapterTo !== undefined ? (patch.chapterTo == null || patch.chapterTo === '' ? null : Number(patch.chapterTo)) : prev.chapterTo
  };
  return linksSave(store, state);
}

export function setCurrentBook(store, bookId) {
  const state = migrateBookDecks(store);
  state.currentBookId = bookById(bookId) ? bookId : '';
  return linksSave(store, state);
}

export function currentBookId(store) {
  return migrateBookDecks(store).currentBookId || '';
}

function rangeOf(link) {
  const from = link?.chapterFrom ?? link?.editoUnit;
  const to = link?.chapterTo ?? link?.editoUnit;
  if (from == null && to == null) return null;
  const a = Number(from ?? to);
  const b = Number(to ?? from);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return { from: Math.min(a, b), to: Math.max(a, b) };
}

export function cardMatchesLink(entry, link) {
  const range = rangeOf(link);
  if (!range) return true;
  const nums = cardHintNumbers(entry);
  if (!nums.length) return true;
  return nums.some((n) => n >= range.from && n <= range.to);
}

export function cardsForBook({ deck, links, bookId }) {
  const state = links || emptyState();
  const importIds = Object.entries(state.links || {})
    .filter(([, link]) => link?.confirmed && (link.bookIds || []).includes(bookId))
    .map(([id]) => id);
  const out = {};
  Object.entries(deck || {}).forEach(([key, entry]) => {
    if (!entry || entry.src !== 'import' || !importIds.includes(entry.importId)) return;
    const link = state.links[entry.importId];
    if (!cardMatchesLink(entry, link)) return;
    out[key] = entry;
  });
  return out;
}

export function bookCardCounts({ deck, srs, links, bookId, now = Date.now() }) {
  const cards = cardsForBook({ deck, links, bookId });
  const keys = Object.keys(cards);
  let due = 0;
  let fresh = 0;
  keys.forEach((key) => {
    const rec = srs?.['word:' + key];
    if (!rec || rec.state === 'new' || !rec.seen) fresh += 1;
    if (!rec || rec.due <= now) due += 1;
  });
  return { total: keys.length, due, new: fresh, cards };
}

export function decksForBook({ imports, links, bookId }) {
  return Object.values(imports || {}).filter((item) => {
    const link = links?.links?.[item.id];
    return link?.confirmed && (link.bookIds || []).includes(bookId);
  });
}

export function filterDeckByImport(deck, importId) {
  const out = {};
  Object.entries(deck || {}).forEach(([key, entry]) => {
    if (entry?.src === 'import' && entry.importId === importId) out[key] = entry;
  });
  return out;
}
