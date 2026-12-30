#!/usr/bin/env node
import { editoUnits, parseEditoUnit, suggestedUnits } from '../assets/course/edito-sync.js';
import { BOOK_PHASES, booksLoad, booksToggle, booksProgress } from '../assets/course/books.js';
import { readFileSync } from 'node:fs';

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
};

check('A1 has units 0–10', editoUnits('A1')[0] === 0 && editoUnits('A1').at(-1) === 10);
check('A2 has units 1–12', editoUnits('A2')[0] === 1 && editoUnits('A2').at(-1) === 12);
check('B2 unit 12 parses', parseEditoUnit('B2-12')?.n === 12);
check('invalid unit rejected', parseEditoUnit('A1-99') == null);
check('A1 unit 3 suggests café unit', suggestedUnits({ level: 'A1', n: 3 }).some((u) => u.id === 'u16'));
check('five buying phases', BOOK_PHASES.length === 5 && BOOK_PHASES[0].books.length >= 3);
check('phase 5 lists exam books', BOOK_PHASES[4].books.some((b) => /TEF/.test(b.name)));

const mem = { data: {}, get(k, f) { return this.data[k] ?? f; }, set(k, v) { this.data[k] = v; } };
booksToggle(mem, 'edito-a1', true);
check('checklist stores owned books', booksLoad(mem).owned['edito-a1'] === true);
check('checklist progress counts owned books', booksProgress(mem).done === 1);

const reels = JSON.parse(readFileSync(new URL('../assets/data/reels.json', import.meta.url)));
const hosts = new Set((reels.series || []).map((s) => s.host));
['innerFrench', 'Easy French', 'Alice Ayel', 'Français avec Pierre', 'Le français des affaires'].forEach((host) => {
  check('series for ' + host, [...hosts].some((h) => String(h).includes(host.split(' ')[0]) || h === host));
});
const yt = reels.reels.filter((r) => r.kind === 'youtube');
check('new channel reels stay caption-free', yt.every((r) => !r.captions && !r.transcript && !r.sentences));

if (failed) {
  console.error(failed + ' failed');
  process.exit(1);
}
console.log('step 12 tests: all passed');
