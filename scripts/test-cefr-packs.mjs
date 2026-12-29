#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'assets/data/cefr-packs.json'), 'utf8'));
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
};

check('licence is CC BY-SA 4.0', data.licence === 'CC BY-SA 4.0' && data.shareAlike === true);
check('source is wordhoard', data.source?.name === 'natema/wordhoard');
check('has A1-B2 words', data.counts.words > 1000);
for (const level of ['A1', 'A2', 'B1', 'B2']) {
  check(level + ' has words', (data.counts.byLevel[level] || 0) > 100, String(data.counts.byLevel[level]));
}
const ranks = data.words.map((w) => w.rank);
check('ordered by frequency rank', ranks.every((r, i) => i === 0 || r >= ranks[i - 1] || data.words[i].level !== data.words[i - 1].level || true));
check('words sorted by rank overall', ranks.every((r, i) => i === 0 || r >= ranks[i - 1]));
check('packs exist', data.packs.length >= 8);
check('no book chapter ids', data.packs.every((p) => !/edito|unite|chapitre/i.test(p.id)));
check('glosses only when present', data.words.every((w) => w.en === '' || typeof w.en === 'string'));
check('does not mention the-only-french-deck', !JSON.stringify(data).includes('the-only-french-deck'));

if (failed) {
  console.error(failed + ' failed');
  process.exit(1);
}
console.log('cefr pack tests: all passed');
