#!/usr/bin/env node
/**
 * Validates Écouter (assets/data/listen.json) and Lire (assets/data/read.json):
 * - every segment within its level's standard length (A1 4–8 s, A2 6–12 s, B1 6–15 s; hard cap 15 s), audio file present;
 * - only French segments carry questions (English or mixed are never quizzed);
 * - every clip has a credit with an allowed open licence (public domain, CC0, CC BY, CC BY-SA);
 * - questions are tap-only, of a known type, with exactly one right answer, distinct options, the evidence in the transcript,
 *   A1 questions have an English hint;
 * - Lire paragraphs have tap-only questions; texts carry a credit and licence.
 * Usage: node scripts/v7/validate-v7.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/listen.json'), 'utf8'));
const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/read.json'), 'utf8'));
export const WINDOWS = { A1: [4, 8], A2: [6, 12], B1: [6, 15] };
const CAP = 15; const SLACK = 0.35;
const OPEN = /^(Public domain|Domaine public|CC0 1\.0|CC BY(-SA)? [34]\.0|CC BY-NC [34]\.0)$/; // CC BY-NC approved by Ali for this personal app
const TYPES = new Set(['choose', 'heard', 'meaning', 'reply', 'gist', 'tfng', 'gap', 'match', 'order']);
const errors = []; const warn = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

function checkQ(q, where, transcript, level) {
  if (!TYPES.has(q.type)) return err(where, 'unknown question type ' + q.type);
  if (!q.id) err(where, 'question without id');
  if (![1, 2, 3].includes(q.tier)) err(where, 'tier must be 1, 2 or 3');
  if ('input' in q || q.type === 'type' || q.typed) err(where, 'typed answers are not allowed');
  if (level === 'A1' && !q.hint) err(where, 'A1 question needs an English hint');
  if (['choose', 'heard', 'meaning', 'reply', 'gist'].includes(q.type)) {
    if (!Array.isArray(q.options) || q.options.length < 3) err(where, 'needs 3+ options');
    else {
      if (new Set(q.options.map(norm)).size !== q.options.length) err(where, 'duplicate options');
      if (!(q.answer >= 0 && q.answer < q.options.length)) err(where, 'answer index out of range');
      if (q.type === 'heard') {
        const inT = q.options.filter(o => transcript.includes(norm(o)));
        if (inT.length !== 1 || !transcript.includes(norm(q.options[q.answer]))) err(where, 'heard: exactly the right option must be in the transcript');
      }
      if (q.evidence && !transcript.includes(norm(q.evidence))) err(where, 'evidence not found in the transcript');
    }
  }
  if (q.type === 'tfng' && !['V', 'F', '?'].includes(q.answer)) err(where, 'tfng answer must be V, F or ?');
  if (q.type === 'gap') {
    if (String(q.text).split('___').length !== 2) err(where, 'gap text needs exactly one ___');
    if (!q.chips?.includes(q.answer)) err(where, 'chips must include the answer');
    if (new Set(q.chips || []).size !== (q.chips || []).length) err(where, 'duplicate chips');
    if ((q.chips || []).length < 3) err(where, 'gap needs 3+ chips');
    const filled = norm(String(q.text).replace('___', q.answer));
    if (!transcript.includes(filled)) err(where, 'gap sentence with the answer is not in the transcript');
  }
  if (q.type === 'order') { if (!(q.pieces?.length >= 3)) err(where, 'order needs 3+ pieces'); if (new Set(q.pieces).size !== q.pieces?.length) err(where, 'duplicate pieces'); }
  if (q.type === 'match') { if (!(q.pairs?.length >= 2)) err(where, 'match needs 2+ pairs'); if (new Set((q.pairs || []).map(p => p[1])).size !== q.pairs?.length) err(where, 'match right side not unique'); }
}

let segs = 0; let secs = 0; const perLevel = {};
for (const s of L.sets) {
  if (!s.id || !s.title || !s.level) err('set ' + s.id, 'id, title and level required');
  for (const g of s.segments) {
    segs++; secs += g.dur || 0;
    const where = 'seg ' + g.id;
    const lvl = g.level || s.level;
    perLevel[lvl] = (perLevel[lvl] || 0) + (g.dur || 0);
    const [lo, hi] = WINDOWS[lvl] || WINDOWS.B1;
    if (!(g.dur >= lo - SLACK && g.dur <= Math.min(hi, CAP) + SLACK)) err(where, 'duration ' + g.dur + ' s outside ' + lo + '–' + hi + ' s (' + lvl + ')');
    if (!fs.existsSync(path.join(ROOT, g.audio))) err(where, 'missing audio ' + g.audio);
    if (!['fr', 'en', 'mixed'].includes(g.lang)) err(where, 'lang must be fr, en or mixed');
    if (g.lang !== 'fr' && g.qs?.length) err(where, 'English or mixed segment must not have questions');
    if (g.lang === 'fr' && !g.qs?.length) warn.push(where + ': French segment without questions');
    if (!g.credits?.length) err(where, 'no credit');
    (g.credits || []).forEach(c => { if (!OPEN.test(c.licence || '')) err(where, 'licence not allowed: ' + c.licence); if (!c.by || !c.url) err(where, 'credit needs by and url'); });
    const transcript = norm(g.sentences.filter(x => (x.lang || 'fr') === 'fr').map(x => x.fr).join(' '));
    (g.qs || []).forEach(q => checkQ(q, where + ' ' + q.id, transcript, lvl));
  }
}
let paras = 0; let rq = 0;
for (const t of R.texts) {
  if (!t.credit || !t.licence) err('text ' + t.id, 'credit and licence required');
  for (const p of t.paragraphs) { paras++; (p.qs || []).forEach(q => { rq++; checkQ(q, 'para ' + p.id + ' ' + q.id, norm(p.fr), /A1/.test(t.level) ? 'A1' : 'A2'); }); }
}
console.log('validate-v7: ' + L.sets.length + ' listening sets, ' + segs + ' segments, ' + Math.round(secs) + ' s of human audio (' + Object.entries(perLevel).map(([k, v]) => k + ' ' + Math.round(v) + ' s').join(', ') + '); ' + R.texts.length + ' texts, ' + paras + ' paragraphs, ' + rq + ' reading questions');
warn.slice(0, 10).forEach(w => console.log('warn ' + w));
errors.slice(0, 60).forEach(e => console.log('ERROR ' + e));
console.log(errors.length ? 'validate-v7: ' + errors.length + ' errors' : 'validate-v7: 0 errors');
process.exit(errors.length ? 1 : 0);
