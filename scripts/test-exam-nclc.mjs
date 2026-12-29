#!/usr/bin/env node
import { estimateNclc, examChoice, TEF_BANDS, TCF_BANDS } from '../assets/exam/nclc.js';
import { readFileSync } from 'node:fs';

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
};

check('default exam is TEF', examChoice({}) === 'tef' && examChoice({ exam: 'tcf' }) === 'tcf');
check('TEF reading 207 is NCLC 7', estimateNclc('tef', 'reading', 207) === 7);
check('TEF reading 232 is NCLC 7', estimateNclc('tef', 'reading', 232) === 7);
check('TEF listening 249 is NCLC 7', estimateNclc('tef', 'listening', 249) === 7);
check('TEF listening 279 is NCLC 7', estimateNclc('tef', 'listening', 279) === 7);
check('TEF writing 310 is NCLC 7', estimateNclc('tef', 'writing', 310) === 7);
check('TEF speaking 348 is NCLC 7', estimateNclc('tef', 'speaking', 348) === 7);
check('TCF reading 453 is NCLC 7', estimateNclc('tcf', 'reading', 453) === 7);
check('TCF writing 10 is NCLC 7', estimateNclc('tcf', 'writing', 10) === 7);
check('TCF speaking 14 is NCLC 9', estimateNclc('tcf', 'speaking', 14) === 9);
check('report TEF NCLC 7 reading band', TEF_BANDS.find((r) => r.nclc === 7).reading === '207–232');
check('IRCC TEF NCLC 7 writing band', TEF_BANDS.find((r) => r.nclc === 7).writing === '310–348');
check('report TCF NCLC 8 listening band', TCF_BANDS.find((r) => r.nclc === 8).listening === '503–522');

const sets = JSON.parse(readFileSync(new URL('../assets/data/exam-sets.json', import.meta.url)));
check('listening sets use bundled audio', sets.listen.length >= 3 && sets.listen[0].items[0].audio.startsWith('assets/audio/'));
check('reading sets reuse app texts', sets.read.length >= 3);
check('writing and speaking prompts exist', sets.writing.length >= 2 && sets.speaking.length >= 2);

if (failed) {
  console.error(failed + ' failed');
  process.exit(1);
}
console.log('exam nclc tests: all passed');
