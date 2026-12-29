#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';
import initSqlJs from 'sql.js';
import {
  stripCardText, parseDelimited, tableFromDelimited, guessFields, mapTable,
  applyImport, deleteImportedDeck, exportAnkiCsv, isRtlText
} from '../assets/mots/cards.js';
import { readApkg, mapApkgCards } from '../assets/mots/apkg.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
function check(name, ok, detail = '') {
  if (!ok) failed += 1;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
}

check('strips html and sound tags', stripCardText('<b>thank you</b> [sound:merci.mp3]') === 'thank you');
check('detects Persian as RTL', isRtlText('خداحافظ') && !isRtlText('hello'));

const csv = 'Front,Back\nbonjour,hello\n"merci","thank you"\n';
const table = tableFromDelimited(csv);
check('csv header detected', table.header && table.headers[0] === 'Front');
const guessed = guessFields(table.headers, table.rows);
check('csv field guess', guessed.front === 0 && guessed.back === 1);
const mappedCsv = mapTable(table, 0, 1);
check('csv maps two cards', mappedCsv.length === 2 && mappedCsv[0].front === 'bonjour');

const tsv = tableFromDelimited('recto\tverso\nau revoir\tgoodbye\n');
check('tsv delimiter', tsv.rows.length === 1 && tsv.rows[0][1] === 'goodbye');
check('quoted csv field', parseDelimited('"a,b",c')[0][0] === 'a,b');

const bytes = new Uint8Array(readFileSync(join(root, 'fixtures/tiny-french.apkg')));
const parsed = await readApkg(bytes, {
  unzipSync,
  initSqlJs: () => initSqlJs({ locateFile: (file) => join(root, 'node_modules/sql.js/dist', file) })
});
check('apkg deck name', parsed.deckName === 'Tiny French');
check('apkg field names', parsed.headers[0] === 'Front' && parsed.headers[1] === 'Back');
check('apkg note count', parsed.rows.length === 4);
const mapped = mapApkgCards(parsed, 0, 1);
check('apkg strips media html', mapped.find((c) => c.front === 'merci')?.back === 'thank you');
check('apkg keeps Persian back', mapped.find((c) => c.front === 'au revoir')?.back === 'خداحافظ');

const first = applyImport({
  cards: mapped,
  deckName: parsed.deckName,
  level: 'A1',
  deck: { bonjour: { at: 1, src: 'cours' } },
  srs: { 'word:bonjour': { box: 2, due: 1 } },
  now: 1000,
  importId: 'imp-test'
});
check('skips duplicate already in deck', first.skipped === 1 && first.added === 3);
check('schedules new cards in srs', Boolean(first.srs['word:merci'] && first.srs['word:merci'].due === 1000));
check('does not reset existing srs', first.srs['word:bonjour'].box === 2);
check('tags imported cards', first.deck.merci.tags.includes('Tiny French') && first.deck.merci.level === 'A1');
check('marks Persian card rtl', first.deck['au revoir'].rtl === true);

const csvOut = exportAnkiCsv(first.deck, { words: {} });
check('export has header and rows', csvOut.startsWith('Front,Back,Tags,Level\n') && csvOut.includes('merci'));

const removed = deleteImportedDeck({
  deck: first.deck,
  srs: first.srs,
  imports: { 'imp-test': { id: 'imp-test' } },
  importId: 'imp-test'
});
check('delete removes imported cards only', removed.removed === 3 && removed.deck.bonjour && !removed.deck.merci);
check('delete keeps original srs', Boolean(removed.srs['word:bonjour']) && !removed.srs['word:merci']);

if (failed) {
  console.error(failed + ' failed');
  process.exit(1);
}
console.log('anki import tests: all passed');
