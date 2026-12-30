#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';
import initSqlJs from 'sql.js';
import { applyImport } from '../assets/mots/cards.js';
import { readApkg, mapApkgCards } from '../assets/mots/apkg.js';
import {
  LINKS_KEY, suggestBookId, parseHintNumbers, cardHintNumbers, migrateBookDecks,
  saveDeckLink, cardsForBook, bookCardCounts, setCurrentBook, currentBookId, linksLoad
} from '../assets/mots/book-decks.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
};

check('vocab débutant maps to A1 book', suggestBookId('Vocabulaire progressif débutant A1') === 'vocab-deb');
check('vocab A2 maps to A2–B1 book', suggestBookId('Vocabulaire progressif A2') === 'vocab-a2');
check('grammaire A2/B1 maps', suggestBookId('Grammaire progressive A2/B1') === 'gram-a2');
check('Édito B1 maps', suggestBookId('Édito B1 vocabulaire') === 'edito-b1');
check('TCF maps to exam book', suggestBookId('French TCF 2588') === 'abc-tcf');
check('unknown name stays empty', suggestBookId('Tiny French') == null);
check('parses unité numbers', parseHintNumbers('Vocab::Unité 3').includes(3));
check('card hints read subdeck and tags', cardHintNumbers({ ankiDeck: 'Édito::Unité 4', ankiTags: ['chapitre5'] }).includes(4));

const mem = {
  data: {
    'lpf-srs-v2': { 'word:merci': { box: 2, due: 1, seen: 3, state: 'review' } },
    'lpf-deck-v1': { merci: { at: 1, src: 'cours' } },
    'atelier-activity-v1': { '2026-12-30': 2 },
    'lpf-course-v4': { xp: 9, done: { u1: true } },
    'lpf-course-settings': { uiLang: 'fr', persianGloss: true },
    'lpf-imported-decks-v1': {
      'imp-old': { id: 'imp-old', name: 'Vocabulaire progressif débutant A1', level: 'A1', count: 2, at: 1 }
    }
  },
  get(k, f) { return this.data[k] ?? f; },
  set(k, v) { this.data[k] = v; }
};
const before = JSON.stringify({
  srs: mem.data['lpf-srs-v2'],
  deck: mem.data['lpf-deck-v1'],
  activity: mem.data['atelier-activity-v1'],
  progress: mem.data['lpf-course-v4'],
  settings: mem.data['lpf-course-settings'],
  imports: mem.data['lpf-imported-decks-v1']
});
const migrated = migrateBookDecks(mem);
check('migrate suggests book for existing import', migrated.links['imp-old']?.suggestedBookId === 'vocab-deb');
check('migrate leaves link unconfirmed', migrated.links['imp-old']?.confirmed === false);
const after = JSON.stringify({
  srs: mem.data['lpf-srs-v2'],
  deck: mem.data['lpf-deck-v1'],
  activity: mem.data['atelier-activity-v1'],
  progress: mem.data['lpf-course-v4'],
  settings: mem.data['lpf-course-settings'],
  imports: mem.data['lpf-imported-decks-v1']
});
check('migrate never resets stored progress', before === after);

saveDeckLink(mem, 'imp-old', { bookIds: ['vocab-deb'], confirmed: true, chapterFrom: 1, chapterTo: 2 });
setCurrentBook(mem, 'vocab-deb');
check('current book stores', currentBookId(mem) === 'vocab-deb');

const deck = {
  pain: { src: 'import', importId: 'imp-old', ankiDeck: 'Vocab::Unité 1', back: 'bread', front: 'pain' },
  lait: { src: 'import', importId: 'imp-old', ankiDeck: 'Vocab::Unité 8', back: 'milk', front: 'lait' },
  merci: { src: 'cours' }
};
const srs = {
  'word:pain': { due: 1, seen: 0, state: 'new' },
  'word:lait': { due: Date.now() + 86400000, seen: 2, state: 'review' }
};
const links = linksLoad(mem);
const filtered = cardsForBook({ deck, links, bookId: 'vocab-deb' });
check('chapter range keeps matching cards', Boolean(filtered.pain) && !filtered.lait && !filtered.merci);
const counts = bookCardCounts({ deck, srs, links, bookId: 'vocab-deb', now: 10 });
check('due and new counts', counts.due === 1 && counts.new === 1 && counts.total === 1);

const bytes = new Uint8Array(readFileSync(join(root, 'fixtures/tiny-french.apkg')));
const parsed = await readApkg(bytes, {
  unzipSync,
  initSqlJs: () => initSqlJs({ locateFile: (file) => join(root, 'node_modules/sql.js/dist', file) })
});
const mapped = mapApkgCards(parsed, 0, 1);
const imported = applyImport({
  cards: mapped, deckName: parsed.deckName, level: 'A1', deck: {}, srs: {}, now: 50, importId: 'imp-tiny'
});
check('import keeps synthetic fixture local', imported.added === 4 && imported.deck.merci.ankiDeck);
check('links key is dedicated', LINKS_KEY === 'lpf-book-decks-v1');

if (failed) {
  console.error(failed + ' failed');
  process.exit(1);
}
console.log('book deck tests: all passed');
