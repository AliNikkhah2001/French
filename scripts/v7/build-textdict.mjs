#!/usr/bin/env node
/**
 * Builds assets/data/textdict.json so every word in Écouter and Lire can be tapped offline.
 * For each word form in listen.json / read.json: if the Mots dictionary (dict.json) already resolves it, nothing is added;
 * otherwise Lexique 3.83 gives the lemma, class and gender (forms[form] = lemma) and, when the lemma is not in Mots,
 * en.wiktionary.org (REST definitions, French section) gives a short English gloss. Both CC BY-SA 4.0, credited in the app.
 * Run on a machine with network: node scripts/v7/build-textdict.mjs   (--check: offline coverage check only)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CACHE = path.join(ROOT, '.v4-logs', 'cache', 'textdict');
const check = process.argv.includes('--check');
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/dict.json'), 'utf8'));
const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/listen.json'), 'utf8'));
const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/read.json'), 'utf8'));
const OUT = path.join(ROOT, 'assets/data/textdict.json');
const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'").trim();
const ELIDE = { "l'": 'le', "j'": 'je', "m'": 'me', "t'": 'te', "s'": 'se', "d'": 'de', "n'": 'ne', "c'": 'ce', "qu'": 'que', "jusqu'": 'jusque', "lorsqu'": 'lorsque', "puisqu'": 'puisque' };
const WORD_RE = /([A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+(?:-[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+)*['’]?)/;
export function words(text) {
  const out = [];
  String(text || '').split(WORD_RE).forEach((part, i) => {
    if (i % 2 === 0 || !part) return;
    const m = part.match(/^((?:jusqu|lorsqu|puisqu|[ljmtsdnc]|qu)['’])(.+)$/i);
    const CLITIC = /-(?=(?:t-)?(?:je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|le|la|les|lui|leur|y|en|ce)$)/i;
    const push = (w) => w.split(CLITIC).forEach(x => { if (x) out.push(x.replace(/^t-/, '')); });
    if (m) { out.push(m[1]); push(m[2]); } else push(part);
  });
  return out.map(w => w.toLowerCase().replace(/’/g, "'"));
}
const texts = [];
L.sets.forEach(s => s.segments.forEach(g => g.sentences.forEach(x => { if ((x.lang || 'fr') === 'fr') texts.push(x.fr); })));
R.texts.forEach(t => t.paragraphs.forEach(p => texts.push(p.fr)));
const forms = new Set(texts.flatMap(words));
const TD = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { forms: {}, words: {} };
const inMots = (w) => [w, ELIDE[w], w.replace(/'$/, ''), fold(w)].filter(Boolean).some(c => D.words[c] || (D.forms[c] && D.words[D.forms[c]]) || (D.forms[fold(c)] && D.words[D.forms[fold(c)]]));
const resolved = (w) => inMots(w) || [w, ELIDE[w], w.replace(/'$/, '')].filter(Boolean).some(c => (TD.forms[c] && (D.words[TD.forms[c]] || TD.words[TD.forms[c]])) || TD.words[c]);
if (check) {
  const miss = [...forms].filter(w => !resolved(w));
  console.log('textdict: ' + forms.size + ' word forms in Écouter/Lire, ' + (forms.size - miss.length) + ' tappable offline' + (miss.length ? '; missing: ' + miss.slice(0, 40).join(', ') : ''));
  process.exit(miss.length / Math.max(1, forms.size) > 0.02 ? 1 : 0);
}
fs.mkdirSync(CACHE, { recursive: true });
const lex = new Map();
{
  const lines = fs.readFileSync(path.join(ROOT, '.v4-logs/cache/Lexique383.tsv'), 'utf8').split('\n');
  const h = lines[0].split('\t'); const c = (n) => h.indexOf(n);
  const I = { o: c('ortho'), l: c('lemme'), g: c('cgram'), ge: c('genre'), f: c('freqfilms2'), ipa: c('phon') };
  for (const line of lines.slice(1)) {
    const x = line.split('\t'); if (x.length < h.length) continue;
    const row = { l: x[I.l], p: x[I.g], g: x[I.ge], f: +x[I.f] || 0 };
    const prev = lex.get(x[I.o]); if (!prev || row.f > prev.f) lex.set(x[I.o], row);
  }
}
const PNAME = { NOM: 'nom', VER: 'verbe', AUX: 'verbe', ADJ: 'adjectif', ADV: 'adverbe', PRE: 'préposition', CON: 'conjonction', ONO: 'interjection', 'ADJ:num': 'nombre', 'ART:def': 'article', 'ART:ind': 'article', 'PRO:per': 'pronom', 'PRO:dem': 'pronom', 'PRO:rel': 'pronom', 'PRO:int': 'pronom', 'PRO:ind': 'pronom', 'PRO:pos': 'pronom', 'ADJ:pos': 'déterminant', 'ADJ:dem': 'déterminant', 'ADJ:ind': 'déterminant', 'ADJ:int': 'déterminant' };
const UA = 'LePetitFrancais-textdict/1.0 (personal study app; github.com/AliNikkhah2001)';
const strip = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim();
async function gloss(lemma) {
  const f = path.join(CACHE, encodeURIComponent(lemma) + '.json');
  let data;
  if (fs.existsSync(f)) data = JSON.parse(fs.readFileSync(f, 'utf8'));
  else {
    for (let i = 0; i < 4 && data === undefined; i++) {
      try { const r = await fetch('https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(lemma), { headers: { 'User-Agent': UA } }); if (r.ok) data = await r.json(); else if (r.status === 404) data = {}; else await new Promise(s => setTimeout(s, 4000 * (i + 1))); } catch { await new Promise(s => setTimeout(s, 2000)); }
    }
    if (data === undefined) data = null;
    if (data) fs.writeFileSync(f, JSON.stringify(data));
    await new Promise(s => setTimeout(s, 400));
  }
  const fr = (data && data.fr) || [];
  for (const sense of fr) for (const d of sense.definitions || []) { const t = strip(d.definition).replace(/\.$/, ''); if (t && !/^(plural|feminine|masculine|inflection|first|second|third|present|past|singular)\b/i.test(t)) return t.slice(0, 90); }
  for (const sense of fr) for (const d of sense.definitions || []) { const t = strip(d.definition); if (t) return t.slice(0, 90); }
  return '';
}
let added = 0; let glossed = 0;
for (const w of [...forms].sort()) {
  if (inMots(w)) continue;
  const base = ELIDE[w] || w.replace(/'$/, '');
  const row = lex.get(base);
  const lemma = row ? row.l : base;
  if (lemma !== w) TD.forms[w] = lemma;
  if (D.words[lemma] || TD.words[lemma]) { added++; continue; }
  const en = await gloss(lemma);
  TD.words[lemma] = { p: row ? (PNAME[row.p] || row.p.toLowerCase()) : '', g: row && row.p === 'NOM' ? row.g : '', en };
  if (en) glossed++; added++;
}
fs.writeFileSync(OUT, JSON.stringify(TD));
console.log('textdict: ' + forms.size + ' forms, ' + added + ' added beyond Mots, ' + glossed + ' new English glosses, ' + Object.keys(TD.words).length + ' extra lemmas');
