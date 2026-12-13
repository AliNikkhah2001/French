#!/usr/bin/env node
/**
 * Builds assets/data/dict.json — the Mots dictionary.
 * Sources (all CC BY-SA 4.0, credited in the app):
 *  - Lexique 3.83 (New & Pallier, lexique.org): lemma, part of speech, gender, film-subtitle frequency.
 *  - fr.wiktionary.org: IPA ({{pron}}) and the « Synonymes » section. Never invented: missing stays null.
 *  - en.wiktionary.org: English gloss when the course has none.
 *  - Course content (our own): English glosses and A1 example sentences.
 * Run on a machine with network: node scripts/build-dictionary.mjs
 */
import fs from 'node:fs';
import path from "node:path";
import { fileURLToPath } from "node:url";
import { COURSE } from '../assets/course/content.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, '.v4-logs', 'cache');
fs.mkdirSync(CACHE, { recursive: true });
const UA = 'LePetitFrancais-dict-build/1.0 (personal study app; github.com/AliNikkhah2001)';
const TOP = 1000;

async function get(url) {
  for (let i = 0; i < 6; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.ok) return await r.text();
      if (r.status === 429 || r.status >= 500) { await new Promise(s => setTimeout(s, (Number(r.headers.get("retry-after")) || 15) * 1000 * (i + 1))); console.error("status", r.status); continue; }
      throw new Error(url + ' → ' + r.status);
    } catch (e) { if (i === 5) throw e; await new Promise(s => setTimeout(s, 3000)); }
  }
  throw new Error("HTTP retries exhausted: " + url.slice(0, 120));
}

// ---------- Lexique ----------
const lexPath = path.join(CACHE, 'Lexique383.tsv');
if (!fs.existsSync(lexPath)) {
  console.log('Downloading Lexique 3.83…');
  fs.writeFileSync(lexPath, await get('http://www.lexique.org/databases/Lexique383/Lexique383.tsv'));
}
const lines = fs.readFileSync(lexPath, 'utf8').split('\n');
const head = lines[0].split('\t');
const col = n => head.indexOf(n);
const C = { ortho: col('ortho'), lemme: col('lemme'), cgram: col('cgram'), genre: col('genre'), flf: col('freqlemfilms2'), ff: col('freqfilms2') };
if (Object.values(C).some(v => v < 0)) throw new Error('Unexpected Lexique header: ' + head.join(','));
const byOrtho = new Map();   // ortho -> best row
const lemmaInfo = new Map(); // lemma -> {cgram, genre, f}
const lemFreq = new Map();
for (const line of lines.slice(1)) {
  const c = line.split('\t'); if (c.length < head.length) continue;
  const row = { ortho: c[C.ortho], lemme: c[C.lemme], cgram: c[C.cgram], genre: c[C.genre], flf: +c[C.flf] || 0, ff: +c[C.ff] || 0 };
  const prev = byOrtho.get(row.ortho);
  if (!prev || row.ff > prev.ff || (row.ff === prev.ff && row.flf > prev.flf)) byOrtho.set(row.ortho, row);
  const li = lemmaInfo.get(row.lemme);
  if (!li || row.flf > li.f) lemmaInfo.set(row.lemme, { cgram: row.cgram, genre: row.genre || (li && li.cgram === row.cgram ? li.genre : ''), f: row.flf });
  else if (li.cgram === row.cgram && !li.genre && row.genre) li.genre = row.genre;
}
for (const row of byOrtho.values()) lemFreq.set(row.lemme, (lemFreq.get(row.lemme) || 0) + row.ff);
for (const [l, li] of lemmaInfo) li.f = lemFreq.get(l) || 0;
const CONTENT = new Set(['NOM', 'VER', 'ADJ', 'ADV']);
const NOT_CONTENT = new Set(['ne', 'pas', 'plus', 'y', 'en', 'si', 'non', 'oui', 'là', 'ici', 'alors', 'très', 'bien', 'aussi', 'comme', 'comment', 'où', 'quand', 'déjà', 'encore', 'jamais', 'toujours', 'trop', 'peu', 'beaucoup', 'tout', 'tant', 'ainsi', 'puis', 'donc', 'même', 'moins', 'mieux', 'ça', 'ok', 'okay', 'euh', 'hein', 'ah', 'oh', 'hé', 'monsieur', 'madame', 'quoi', 'pourquoi', 'est-ce que', 'est-ce', 'voilà', 'voici']);
// Function-like adverbs/nouns that dominate film subtitles; kept searchable but out of frequency coverage.
const isContent = (lemma) => { const li = lemmaInfo.get(lemma); return !!li && CONTENT.has(li.cgram) && !NOT_CONTENT.has(lemma) && lemma.length > 1; };

const ELIDE = { "l'": 'le', "j'": 'je', "m'": 'me', "t'": 'te', "s'": 'se', "d'": 'de', "n'": 'ne', "c'": 'ce', "qu'": 'que', "jusqu'": 'jusque', "lorsqu'": 'lorsque', "puisqu'": 'puisque' };
export function tokens(text) {
  const out = [];
  String(text || '').toLowerCase().replace(/[’ʼ]/g, "'").split(/[^a-zàâäçéèêëîïôöùûüÿœæ'-]+/).forEach(t => {
    if (!t) return;
    let w = t.replace(/^-+|-+$/g, '');
    const m = w.match(/^([a-z]{1,6}')(.+)$/);
    if (m && ELIDE[m[1]]) { out.push(m[1]); w = m[2]; }
    w.split(/-(?=(?:je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|le|la|les|lui|leur|y|en|ce|t)$)/).forEach(p => p && out.push(p));
  });
  return out;
}
const lemmaOf = (tok) => ELIDE[tok] || byOrtho.get(tok)?.lemme || (byOrtho.get(tok.replace(/'$/, ''))?.lemme) || null;

// ---------- course text ----------
const items = COURSE.items;
const sentences = [];
for (const u of COURSE.units) for (const n of u.nodes) {
  (n.sentences || []).forEach(s => s.fr && s.en && sentences.push({ fr: s.fr, en: s.en }));
  (n.gaps || []).forEach(g => g.fr && g.en && g.ans && sentences.push({ fr: g.fr.replace('___', g.ans), en: g.en }));
}
for (const it of Object.values(items)) if (it.fr && it.en && /\s/.test(it.fr.trim()) && it.fr.split(/\s+/).length >= 3) sentences.push({ fr: it.fr, en: it.en });
const seenSent = new Set();
const sents = sentences.filter(s => { const k = s.fr.trim(); if (seenSent.has(k)) return false; seenSent.add(k); return true; });

const forms = {};           // ortho -> lemma (course forms)
const courseLemmas = new Set();
const itemLemmas = {};
const glossFromCourse = {};
const ARTS = /^(le|la|les|l'|un|une|des|du|de la|de l'|se|s')\s*/i;
for (const [id, it] of (Array.isArray(items) ? items.map(x => [x.id, x]) : Object.entries(items))) {
  const ls = [];
  for (const t of tokens(it.fr)) { const l = lemmaOf(t); if (!l) continue; forms[t.replace(/'$/, "'")] = l; courseLemmas.add(l); if (isContent(l) && !ls.includes(l)) ls.push(l); }
  if (ls.length) itemLemmas[id] = ls;
  const bare = String(it.fr).toLowerCase().replace(/[’]/g, "'").replace(/[!?.…,;:«»()]/g, '').trim().replace(ARTS, '').trim();
  const l = !/\s/.test(bare) ? lemmaOf(bare) : null;
  if (l && it.en && bare === l) glossFromCourse[l] = String(it.en).replace(/^(the|a|an|to) (?=\w)/i, m => /^to /i.test(m) ? m : '').trim();
}
const sentLemmas = sents.map(s => new Set(tokens(s.fr).map(t => { const l = lemmaOf(t); if (l) { forms[t] = l; courseLemmas.add(l); } return l; }).filter(Boolean)));

// ---------- headwords ----------
const ranked = [...lemmaInfo.entries()].filter(([l]) => isContent(l) && /^[a-zàâäçéèêëîïôöùûüÿœæ' -]+$/.test(l)).sort((a, b) => b[1].f - a[1].f).map(([l]) => l);
const freq = ranked.slice(0, TOP);
const rank = new Map(ranked.slice(0, 5000).map((l, i) => [l, i + 1]));
const head_ = new Set([...courseLemmas, ...freq].filter(l => lemmaInfo.has(l)));
const words = [...head_];
console.log('headwords', words.length, 'course lemmas', courseLemmas.size);

// ---------- wiktionary ----------
async function wikitext(host, titles) {
  const key = path.join(CACHE, host.split('.')[0] + '-' + Buffer.from(titles.join('|')).toString('base64url').slice(0, 60) + '.json');
  if (fs.existsSync(key)) return JSON.parse(fs.readFileSync(key, 'utf8'));
  const url = 'https://' + host + '/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&maxlag=5&titles=' + encodeURIComponent(titles.join('|'));
  const j = JSON.parse(await get(url));
  const out = {};
  (j.query?.pages || []).forEach(p => { out[p.title] = p.revisions?.[0]?.slots?.main?.content || null; });
  fs.writeFileSync(key, JSON.stringify(out));
  await new Promise(s => setTimeout(s, 1500));
  return out;
}
async function fetchAll(host, list) {
  const res = {};
  for (let i = 0; i < list.length; i += 20) Object.assign(res, await wikitext(host, list.slice(i, i + 20)));
  return res;
}
function frSection(txt) {
  if (!txt) return '';
  const s = txt.indexOf('== {{langue|fr}} ==');
  if (s < 0) return '';
  const rest = txt.slice(s + 5);
  const e = rest.search(/\n== \{\{langue\|/);
  return e < 0 ? rest : rest.slice(0, e);
}
function pronArg(inner) {
  const ps = inner.split('|').map(x => x.trim());
  if (!ps.some(p => p === 'fr' || p === 'lang=fr')) return null;
  return ps.find(p => p && p !== 'fr' && !p.includes('=')) || null;
}
function ipaOf(sec) {
  const hw = sec.match(/'''[^'\n]+'''\s*\{\{pron\|([^}]*)\}\}/);
  const h = hw && pronArg(hw[1]);
  if (h) return h;
  const re = /\{\{pron\|([^}]*)\}\}/g; let m;
  while ((m = re.exec(sec))) { const v = pronArg(m[1]); if (v) return v; }
  return null;
}
function synonymsOf(sec, word) {
  const pos = lemmaInfo.get(word)?.cgram;
  const out = [];
  const re = /=+\s*\{\{S\|synonymes\}\}\s*=+\n([\s\S]*?)(?=\n=|$)/g; let m;
  while ((m = re.exec(sec))) {
    for (const line of m[1].split('\n')) {
      if (!/^\*/.test(line)) continue;
      const lm = line.match(/\[\[([^\]|#]+)(?:\|[^\]]*)?\]\]/);
      const w = lm?.[1]?.trim();
      if (w && w !== word && !out.includes(w) && !/[:]/.test(w) && (lemmaInfo.get(w)?.f || 0) >= 2 && (!pos || lemmaInfo.get(w)?.cgram === pos)) out.push(w);
      if (out.length >= 6) return out;
    }
  }
  return out;
}
function enGlossOf(txt) {
  if (!txt) return null;
  const s = txt.indexOf('==French==');
  if (s < 0) return null;
  const rest = txt.slice(s + 10);
  const e = rest.search(/\n==[^=]/);
  const sec = e < 0 ? rest : rest.slice(0, e);
  const posRe = /\n===+\s*(Noun|Verb|Adjective|Adverb|Pronoun|Preposition|Conjunction|Determiner|Article|Interjection|Numeral|Phrase|Particle)\s*===+\n([\s\S]*?)(?=\n===|$)/g; let m;
  while ((m = posRe.exec(sec))) {
    const line = m[2].split('\n').find(l => /^# (?![:*])/.test(l));
    if (!line) continue;
    let g = line.slice(2)
      .replace(/\{\{(?:lb|lbl|label|sense|q|qual|qualifier|i|tlb|defdate|attn|rfdef|rfclarify)\|[^{}]*\}\}/g, '')
      .replace(/\{\{(?:l|m|ll|w)\|[a-z-]+\|([^|}]+)[^{}]*\}\}/g, '$1')
      .replace(/\{\{gloss\|([^|}]+)\}\}/g, '($1)')
      .replace(/\{\{(?:non-gloss|n-g|ng)\|([^|}]+)\}\}/g, '$1')
      .replace(/\{\{[^{}]*\}\}/g, '')
      .replace(/\[\[(?:[^\]|]*\|)?([^\]]+)\]\]/g, '$1')
      .replace(/'''?/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/^[\s,;:]+|[\s,;:.]+$/g, '').trim();
    if (g && !/^(inflection|plural|feminine|masculine|form) of/i.test(g)) return g.length > 90 ? g.slice(0, 87).replace(/[ ,;][^ ,;]*$/, '') + '…' : g;
  }
  return null;
}

console.log('fetching fr.wiktionary…');
const frw = await fetchAll('fr.wiktionary.org', words);
const needEn = words.filter(w => !glossFromCourse[w]);
console.log('fetching en.wiktionary for', needEn.length);
const enw = await fetchAll('en.wiktionary.org', needEn);

const POS = { NOM: 'nom', VER: 'verbe', AUX: 'verbe', ADJ: 'adjectif', ADV: 'adverbe', PRE: 'préposition', CON: 'conjonction', 'ART:def': 'article', 'ART:ind': 'article', 'PRO:per': 'pronom', 'PRO:pos': 'pronom', 'PRO:dem': 'pronom', 'PRO:ind': 'pronom', 'PRO:int': 'pronom', 'PRO:rel': 'pronom', 'ADJ:pos': 'déterminant', 'ADJ:dem': 'déterminant', 'ADJ:ind': 'déterminant', 'ADJ:int': 'déterminant', 'ADJ:num': 'nombre', ONO: 'interjection' };
const out = {};
let ipaN = 0, synN = 0, glossN = 0;
for (const w of words) {
  const li = lemmaInfo.get(w);
  const sec = frSection(frw[w]);
  const ipa = ipaOf(sec);
  const syn = synonymsOf(sec, w);
  const en = glossFromCourse[w] || enGlossOf(enw[w]) || null;
  const ex = [];
  sents.forEach((s, i) => { if (sentLemmas[i].has(w)) ex.push([s.fr, s.en]); });
  ex.sort((a, b) => a[0].length - b[0].length);
  const e = { p: POS[li.cgram] || li.cgram.toLowerCase() };
  if (li.cgram === 'NOM' && /^[mf]$/.test(li.genre)) e.g = li.genre;
  if (en) { e.en = en; e.es = glossFromCourse[w] ? 'c' : 'w'; glossN++; }
  if (ipa) { e.ipa = ipa; ipaN++; }
  if (syn.length) { e.syn = syn; synN++; }
  if (ex.length) e.ex = ex.slice(0, 3);
  if (rank.has(w) && isContent(w)) e.r = rank.get(w);
  if (!isContent(w)) e.fn = 1;
  if (courseLemmas.has(w)) e.c = 1;
  out[w] = e;
}
for (const w of Object.keys(out)) if (!out[w].en && !out[w].r) delete out[w];
for (const f of Object.keys(forms)) if (!out[forms[f]] || f === forms[f]) delete forms[f];
const dict = {
  meta: {
    built: new Date().toISOString().slice(0, 10),
    licence: 'CC BY-SA 4.0',
    sources: [
      { name: 'Lexique 3.83', url: 'http://www.lexique.org', licence: 'CC BY-SA 4.0', use: 'lemma, part of speech, gender, frequency (film subtitles)' },
      { name: 'Wiktionnaire (fr.wiktionary.org)', url: 'https://fr.wiktionary.org', licence: 'CC BY-SA 4.0', use: 'IPA, synonyms' },
      { name: 'Wiktionary (en.wiktionary.org)', url: 'https://en.wiktionary.org', licence: 'CC BY-SA 4.0', use: 'English gloss when the course has none' }
    ],
    counts: { words: Object.keys(out).length, ipa: Object.values(out).filter(e => e.ipa).length, synonyms: Object.values(out).filter(e => e.syn).length, gloss: Object.values(out).filter(e => e.en).length }
  },
  words: out, forms, freq, items: itemLemmas
};
fs.mkdirSync(path.join(ROOT, 'assets', 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets', 'data', 'dict.json'), JSON.stringify(dict));
console.log('dict.json', JSON.stringify(dict.meta.counts), 'bytes', JSON.stringify(dict).length);
