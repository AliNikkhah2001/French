#!/usr/bin/env node
/**
 * Builds assets/data/learn.json (the Apprendre tab) from Ali's guide v3 .tex (read-only input).
 * Chapters follow the path units (plan §15/§16). Édito boxes, class photos and source lines are dropped.
 * Usage: node scripts/build-learn.mjs [path/to/guide-francais-a1-1-v3.tex]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSE } from '../assets/course/content.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEX = process.argv[2] || path.join(process.env.HOME || '', 'Documents/01 Education/Languages/French/guide-francais-a1-1-v3.tex');
const src = fs.readFileSync(TEX, 'utf8');

// chapter = path unit; value = guide units it teaches
const CHAPTERS = [[0, 1, 2], [3], [4], [5, 6], [7], [8], [9], [10], [11], [12], [13], [14], [15, 16], [17], [18], [19], [20, 21]];
const EMOJI = ['👋', '🌍', '🔢', '🧩', '💼', '🕐', '📅', '☕', '🌅', '👪', '🔮', '🌦️', '🏠', '🚇', '⚖️', '🥖', '🧭'];

// ---------- brace helpers ----------
function group(s, i) { // s[i] === '{' → [content, endIndex]
  let d = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '\\') { j++; continue; }
    if (s[j] === '{') d++;
    else if (s[j] === '}') { d--; if (d === 0) return [s.slice(i + 1, j), j]; }
  }
  return [s.slice(i + 1), s.length - 1];
}
function bracket(s, i) { // s[i] === '['
  let d = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === '{') { j = group(s, j)[1]; continue; }
    if (s[j] === '[') d++;
    else if (s[j] === ']') { d--; if (d === 0) return [s.slice(i + 1, j), j]; }
  }
  return ['', i];
}
function replaceCmd(s, name, n, fn) {
  const needle = '\\' + name;
  let out = '', i = 0;
  while (true) {
    const k = s.indexOf(needle, i);
    if (k < 0) { out += s.slice(i); break; }
    const after = s[k + needle.length];
    if (after && /[A-Za-z]/.test(after)) { out += s.slice(i, k + needle.length); i = k + needle.length; continue; }
    out += s.slice(i, k);
    let j = k + needle.length;
    while (s[j] === ' ') j++;
    if (s[j] === '[') j = bracket(s, j)[1] + 1;
    const args = [];
    for (let a = 0; a < n; a++) {
      while (s[j] === ' ' || s[j] === '\n') j++;
      if (s[j] !== '{') break;
      const [c, e] = group(s, j); args.push(c); j = e + 1;
    }
    out += fn(...args);
    i = j;
  }
  return out;
}
function unwrapGroups(s, names) { // {\small text} → text
  let prev;
  do {
    prev = s;
    s = s.replace(new RegExp('\\{\\\\(?:' + names + ')\\b\\s*', 'g'), '{');
  } while (s !== prev);
  return s;
}

export function clean(raw) {
  let s = String(raw || '');
  s = s.replace(/(^|[^\\])%.*$/gm, '$1');
  s = replaceCmd(s, 'addcontentsline', 3, () => '');
  s = replaceCmd(s, 'markboth', 2, () => '');
  s = replaceCmd(s, 'includegraphics', 1, () => '');
  ['vspace', 'hspace', 'vspace*', 'hspace*', 'rule', 'setlength'].forEach(c => { s = replaceCmd(s, c, 1, () => ' '); });
  s = s.replace(/\\blank(\{\})?/g, '___');
  s = replaceCmd(s, 'textbf', 1, x => '**' + x.trim() + '**');
  ['textit', 'emph'].forEach(c => { s = replaceCmd(s, c, 1, x => '*' + x.trim() + '*'); });
  s = replaceCmd(s, 'textcolor', 2, (c, x) => x);
  s = replaceCmd(s, 'colorbox', 2, (c, x) => x);
  ['underline', 'textsuperscript', 'mbox', 'text', 'textsc', 'texttt', 'textrm', 'textsf', 'sout', 'uline', 'fbox', 'parbox'].forEach(c => { s = replaceCmd(s, c, 1, x => x); });
  s = unwrapGroups(s, 'small|footnotesize|scriptsize|large|Large|LARGE|huge|Huge|normalsize|sym|bfseries|itshape|centering|raggedright|color\\{[^}]*\\}');
  s = s.replace(/\\(?:og|guillemotleft)\b\s*/g, '« ').replace(/\s*\\(?:fg|guillemotright)\b/g, ' »');
  s = s.replace(/\$\\(?:to|rightarrow|Rightarrow|longrightarrow)\$|\\(?:to|rightarrow|textrightarrow)\b/g, '→');
  s = s.replace(/\$\\times\$/g, '×').replace(/\$\\neq\$/g, '≠').replace(/\$\\approx\$/g, '≈').replace(/\$\\checkmark\$|\\checkmark/g, '✓').replace(/\$\\cdot\$|\\textperiodcentered|\\cdot/g, '·');
  s = s.replace(/\\ldots|\\dots/g, '…').replace(/\\&/g, '&').replace(/\\%/g, '%').replace(/\\\$/g, '$').replace(/\\_/g, '_').replace(/\\#/g, '#');
  s = s.replace(/\\\\(\[[^\]]*\])?/g, '\n').replace(/~/g, ' ').replace(/\\,|\\;|\\ |\\quad|\\qquad|\\enspace/g, ' ');
  s = s.replace(/\\(?:par|medskip|smallskip|bigskip|noindent|centering|raggedright|hfill|newline|clearpage|phantomsection|arraybackslash|toprule|midrule|bottomrule|hline|small|footnotesize|large|Large|normalsize|item)\b/g, ' ');
  s = s.replace(/\\[a-zA-Z]+\*?/g, '').replace(/\$/g, '');
  s = s.replace(/[{}]/g, '');
  s = s.replace(/\*\*\s*\*\*/g, '').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
  return s;
}

// ---------- environment scanner ----------
function nextEnv(s, from) {
  const re = /\\begin\{([a-zA-Z*]+)\}/g; re.lastIndex = from;
  const m = re.exec(s); if (!m) return null;
  const name = m[1];
  const open = new RegExp('\\\\(begin|end)\\{' + name.replace('*', '\\*') + '\\}', 'g'); open.lastIndex = m.index;
  let d = 0, x;
  while ((x = open.exec(s))) {
    if (x[1] === 'begin') d++; else { d--; if (d === 0) return { name, start: m.index, bodyStart: m.index + m[0].length, bodyEnd: x.index, end: x.index + x[0].length }; }
  }
  return { name, start: m.index, bodyStart: m.index + m[0].length, bodyEnd: s.length, end: s.length };
}
function stripArgs(body, n) { // leading [opt] and n {args}
  let j = 0; const args = []; let opt = '';
  while (/\s/.test(body[j] || '')) j++;
  if (body[j] === '[') { const [o, e] = bracket(body, j); opt = o; j = e + 1; }
  for (let a = 0; a < n; a++) { while (/\s/.test(body[j] || '')) j++; if (body[j] !== '{') break; const [c, e] = group(body, j); args.push(c); j = e + 1; }
  return { opt, args, rest: body.slice(j) };
}

const missingImg = new Set();
function imagePath(p) {
  const m = String(p).match(/guide-v3-assets\/(gen|tw)\/([^.\/]+)\.\w+$/);
  if (!m) return null;
  const rel = 'assets/classe/' + m[1] + '/' + m[2] + '.webp';
  if (!fs.existsSync(path.join(ROOT, rel))) { missingImg.add(rel); return null; }
  return rel;
}
const BAD_TEXT = /Édito|Edito|^Source ?:|IMG 20\d\d|CHAT 20\d\d|AUDIO 20\d\d/;

function textBlocks(chunk) {
  const out = [];
  chunk.split(/\n\s*\n/).forEach(par => {
    const x = clean(par);
    if (!x || BAD_TEXT.test(x) || /^[*\s·]+$/.test(x)) return;
    out.push({ t: 'p', x });
  });
  return out;
}
function splitRows(body) {
  return body.split(/\\\\(?:\s*\[[^\]]*\])?/).map(r => r.replace(/\\(?:toprule|midrule|bottomrule|hline|cline\{[^}]*\}|addlinespace(\[[^\]]*\])?)/g, '').trim()).filter(r => r && !/^\\end/.test(r));
}
function splitCells(row) {
  const cells = []; let cur = '', d = 0;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '\\' && row[i + 1] === '&') { cur += '\\&'; i++; continue; }
    if (ch === '{') d++; if (ch === '}') d--;
    if (ch === '&' && d === 0) { cells.push(cur); cur = ''; } else cur += ch;
  }
  cells.push(cur); return cells;
}
function tableBlock(body, cols) {
  const rows = splitRows(body);
  let head = null; const out = [];
  const boldCols = (cols.match(/>\{\\bfseries\}/g) || []).length;
  rows.forEach(r => {
    const isHead = /\\rowcolor\{hdr\}/.test(r);
    const cells = splitCells(r.replace(/\\rowcolor\{[^}]*\}/, '')).map(c => ({ gray: /\\textcolor\{gray\}/.test(c), x: clean(c) }));
    if (cells.every(c => !c.x) || cells.some(c => BAD_TEXT.test(c.x))) return;
    if (isHead && !head && !out.length) head = cells.map(c => c.x.replace(/\*\*/g, ''));
    else out.push(cells.map(c => c.gray ? { x: c.x, g: 1 } : c.x));
  });
  if (!out.length) return null;
  // dialogue: 2 columns, short bold speaker
  if (!head && out.every(r => r.length === 2 && typeof r[0] === 'string' && /^\*\*[^*]{1,16}\*\*$/.test(r[0]))) {
    return { t: 'dlg', lines: out.map(r => ({ s: r[0].replace(/\*/g, ''), fr: typeof r[1] === 'string' ? r[1] : r[1].x })) };
  }
  const b = { t: 'table', rows: out };
  if (head) b.head = head;
  if (boldCols) b.bold = 1;
  return b;
}
function listBlock(body) {
  const items = body.split(/\\item\b/).slice(1).map(it => {
    const m = it.match(/^([\s\S]*?)\\hfill\s*(\{[\s\S]*\})\s*$/);
    if (m) return { fr: clean(m[1]), en: clean(m[2]).replace(/^\*|\*$/g, '') };
    return { fr: clean(it) };
  }).filter(i => i.fr && !BAD_TEXT.test(i.fr));
  return items.length ? { t: 'list', items } : null;
}

function parseBlocks(s, ctx) {
  const blocks = [];
  let i = 0;
  while (true) {
    const env = nextEnv(s, i);
    const upto = env ? env.start : s.length;
    blocks.push(...textBlocks(s.slice(i, upto)));
    if (!env) break;
    const body = s.slice(env.bodyStart, env.bodyEnd);
    if (env.name === 'tcolorbox') {
      const { opt, rest } = stripArgs(body, 0);
      const style = (opt.match(/^(\w+box)/) || [])[1] || 'notebox';
      const title = clean((opt.match(/title=\{((?:[^{}]|\{[^{}]*\})*)\}/) || [])[1] || '');
      if (style === 'editobox' || /Édito/.test(title)) { /* skip: no Édito text */ }
      else if (style === 'exobox') ctx.exercise(title, rest, blocks);
      else if (style === 'iconbox') {
        const cells = [];
        replaceCmd(rest, 'iconcell', 2, (p, cap) => { const src = imagePath(p); if (src) cells.push({ src, cap: clean(cap) }); return ''; });
        if (cells.length) blocks.push({ t: 'icons', title: title || 'Le vocabulaire en images', cells });
        const tail = rest.replace(/\\iconcell\{[^}]*\}\{[^}]*\}/g, '');
        blocks.push(...textBlocks(tail));
      } else {
        const inner = parseBlocks(rest, ctx);
        if (inner.length) blocks.push({ t: 'tip', k: style === 'tipbox' ? 'tip' : style === 'flagbox' ? 'flag' : 'note', title, body: inner });
      }
    } else if (env.name === 'tabularx' || env.name === 'tabular' || env.name === 'longtable') {
      const { args } = stripArgs(body, env.name === 'tabularx' ? 2 : 1);
      const rest = stripArgs(body, env.name === 'tabularx' ? 2 : 1).rest;
      const tb = tableBlock(rest, args[args.length - 1] || '');
      if (tb) blocks.push(tb);
    } else if (env.name === 'itemize' || env.name === 'enumerate') {
      const lb = listBlock(stripArgs(body, 0).rest);
      if (lb) { if (env.name === 'enumerate') lb.ol = 1; blocks.push(lb); }
    } else if (env.name === 'minipage') {
      const g = body.match(/\\includegraphics(?:\[[^\]]*\])?\{([^}]+)\}/);
      const src = g ? imagePath(g[1]) : null;
      if (src) {
        const cap = clean(body.replace(/^\{[^}]*\}/, '').replace(/\\includegraphics(?:\[[^\]]*\])?\{[^}]+\}/, ''));
        blocks.push({ t: 'img', src, cap: BAD_TEXT.test(cap) ? '' : cap });
      } else if (!g) blocks.push(...parseBlocks(stripArgs(body, 1).rest, ctx));
    } else {
      blocks.push(...parseBlocks(body, ctx));
    }
    i = env.end;
  }
  return blocks;
}

// ---------- answers ----------
const corr = src.slice(src.indexOf('\\section*{Corrigés}'), src.indexOf('\\section*{Crédits'));
const ANSWERS = {};
corr.replace(/\\textbf\{(Exercice [^:}]+?)\s*:[^}]*\}\\par\s*\\begin\{enumerate\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{enumerate\}/g, (m, key, body) => {
  ANSWERS[key.trim()] = body.split(/\\item\b/).slice(1).map(a => clean(a));
  return '';
});

const norm = s => String(s || '').toLowerCase().normalize('NFC').replace(/[*«»"“”.!?…,;:]/g, '').replace(/\s+/g, ' ').trim();
const dot = s => /[.!?…»]\*{0,2}$/.test(s) ? s : s + '.';
const OPEN = /réponse(s)? (personnelle|libre)|exemple|par ex\.|plusieurs réponses|à vous/i;
let qCount = 0, revealCount = 0, orderCount = 0, skipped = 0;
function makeExercise(part) {
  return (title, rest, blocks) => {
    const key = (title.match(/^(Exercice [\d.]+-?[A-Z]?)/) || [])[1];
    const answers = key ? ANSWERS[key] : null;
    const items = rest.split(/\\item\b/).slice(1).map(q => clean(q.replace(/\\end\{enumerate\}[\s\S]*$/, '')));
    const instr = clean(title.replace(/^Exercice [\d.]+-?[A-Z]?\s*:?\s*/, ''));
    if (!answers || !items.length) { skipped += items.length; return; }
    const mains = answers.map(a => a.replace(/\s*\((?:ou|or)\s*:?[^)]*\)\s*/g, '').trim());
    items.forEach((q, k) => {
      const a = answers[k]; if (!a || OPEN.test(a) || OPEN.test(q)) { skipped++; return; }
      const main = mains[k];
      const alts = [...a.matchAll(/\((?:ou|or)\s*:?\s*([^)]*)\)/g)].map(m => m[1].trim());
      const base = { ex: key, instr };
      if (/→/.test(main) && / \/ /.test(q)) {
        const pieces = main.split(/\s*→\s*/).filter(Boolean);
        if (pieces.length >= 3 && pieces.length <= 7) { part.practice.push({ ...base, type: 'order', q: instr, pieces }); orderCount++; return; }
      }
      let prompt = q, options = null;
      const inline = q.match(/\(([^()]{1,60}\s\/\s[^()]{1,60})\)\s*$/);
      if (inline) {
        const opts = inline[1].split(/\s*\/\s*/).map(x => x.trim()).filter(Boolean);
        if (opts.some(o => norm(o) === norm(main))) { options = opts; prompt = q.slice(0, inline.index).trim(); }
      }
      if (!options) {
        const sib = [...new Set(mains.filter((m, j) => j !== k && m && norm(m) !== norm(main) && !OPEN.test(answers[j]) && !alts.some(x => norm(x) === norm(m))))];
        if (sib.length >= 1 && main.length <= 80) options = [main, ...sib.sort((x, y) => Math.abs(x.length - main.length) - Math.abs(y.length - main.length)).slice(0, 2)];
      }
      const filled = /___/.test(prompt) ? prompt.replace('___', '**' + main + '**') : '';
      const why = (filled ? 'Phrase complète : ' + dot(filled) + ' ' : 'Réponse : ' + dot(main) + ' ') + (alts.length ? 'Aussi juste : ' + alts.join(' · ') + '.' : '');
      if (options && options.length >= 2) { part.practice.push({ ...base, type: 'choice', q: prompt, a: main, options, why: why.trim() }); qCount++; }
      else if (main.length <= 160) { part.practice.push({ ...base, type: 'reveal', q: prompt, a: main, why: alts.length ? 'Aussi juste : ' + alts.join(' · ') : '' }); revealCount++; }
      else skipped++;
    });
  };
}

// ---------- sections ----------
const sections = [];
const secRe = /\\section\*\{Unité (\d+) — ([^}]*)\}/g; let sm;
const marks = [];
while ((sm = secRe.exec(src))) marks.push({ n: +sm[1], title: clean(sm[2]), at: sm.index, bodyAt: sm.index + sm[0].length });
const endAll = src.indexOf('\\section*{Corrigés}');
marks.forEach((m, k) => { m.body = src.slice(m.bodyAt, k + 1 < marks.length ? marks[k + 1].at : endAll).replace(/\\clearpage\\markboth[\s\S]*$/, ''); sections.push(m); });

function parseUnit(sec) {
  const parts = [];
  const subRe = /\\subsection\*\{([\d.]+)\s+([^}]*)\}/g; let x; const subs = [];
  while ((x = subRe.exec(sec.body))) subs.push({ id: x[1], title: clean(x[2]), at: x.index, bodyAt: x.index + x[0].length });
  const intro = clean((sec.body.slice(0, subs[0]?.at ?? 0).match(/\\textit\{([^}]*)\}/) || [])[1] || '');
  subs.forEach((s, k) => {
    if (/Édito/.test(s.title) || /Comment utiliser ce guide/.test(s.title)) return; // meta about the PDF, not teaching
    const body = sec.body.slice(s.bodyAt, k + 1 < subs.length ? subs[k + 1].at : sec.body.length).replace(/^\\phantomsection\\addcontentsline\{[^}]*\}\{[^}]*\}\{[^}]*\}/, '');
    const part = { id: s.id, title: s.title, blocks: [], practice: [] };
    part.blocks = parseBlocks(body, { exercise: makeExercise(part) });
    if (part.blocks.length || part.practice.length) parts.push(part);
  });
  return { intro, parts };
}

const chapters = CHAPTERS.map((units, ci) => {
  const pu = COURSE.units[ci];
  const secs = units.map(n => sections.find(s => s.n === n)).filter(Boolean);
  const parsed = secs.map(parseUnit);
  return {
    n: ci + 1,
    title: pu ? pu.title : secs[0].title,
    emoji: pu?.emoji || EMOJI[ci],
    guide: secs.map(s => 'Unité ' + s.n + ' — ' + s.title),
    en: parsed.map(p => p.intro).filter(Boolean).join(' · '),
    parts: parsed.flatMap(p => p.parts)
  };
});

const learn = { version: 1, source: 'Guide de français A1-1 v3 (Ali’s own guide)', chapters };
fs.mkdirSync(path.join(ROOT, 'assets', 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets', 'data', 'learn.json'), JSON.stringify(learn));
const nParts = chapters.reduce((a, c) => a + c.parts.length, 0);
const nBlocks = chapters.reduce((a, c) => a + c.parts.reduce((b, p) => b + p.blocks.length, 0), 0);
console.log('chapters', chapters.length, 'parts', nParts, 'blocks', nBlocks, 'choice', qCount, 'reveal', revealCount, 'order', orderCount, 'skipped', skipped, 'answerKeys', Object.keys(ANSWERS).length, 'bytes', JSON.stringify(learn).length);
console.log(chapters.map(c => c.n + ':' + c.parts.length + 'p/' + c.parts.reduce((a, p) => a + p.practice.length, 0) + 'q').join(' '));
if (missingImg.size) console.log('missing images', [...missingImg].slice(0, 10).join(' '));
