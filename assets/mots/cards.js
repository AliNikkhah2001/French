/** On-device Anki / CSV card helpers. Imported decks never leave the browser. */
import { emptyRecord } from '../course/srs.js';

export const DECK_KEY = 'lpf-deck-v1';
export const SRS_KEY = 'lpf-srs-v2';
export const IMPORTS_KEY = 'lpf-imported-decks-v1';
export const LEVELS = ['A1', 'A2', 'B1', 'B2'];

const RTL_RE = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const FIELD_SEP = '\u001f';

export function foldKey(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'").trim();
}

export function isRtlText(value) {
  return RTL_RE.test(String(value || ''));
}

export function stripCardText(value) {
  let text = String(value || '');
  text = text.replace(/\[sound:[^\]]+\]/gi, ' ');
  text = text.replace(/\[anki:play:[^\]]+\]/gi, ' ');
  text = text.replace(/<img\b[^>]*>/gi, ' ');
  text = text.replace(/<(audio|video|source|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  text = text.replace(/<(audio|video|source|iframe|object|embed)\b[^>]*\/?>/gi, ' ');
  text = text.replace(/<br\s*\/?>/gi, '\n');
  text = text.replace(/<\/(p|div|li|tr|h[1-6])>/gi, '\n');
  text = text.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/gi, ' ');
  text = text.replace(/&amp;/gi, '&');
  text = text.replace(/&lt;/gi, '<');
  text = text.replace(/&gt;/gi, '>');
  text = text.replace(/&quot;/gi, '"');
  text = text.replace(/&#39;|&apos;/gi, "'");
  text = text.replace(/&#(\d+);/g, (_, n) => {
    const code = Number(n);
    return code > 0 && code < 1114112 ? String.fromCodePoint(code) : ' ';
  });
  text = text.replace(/&#x([0-9a-f]+);/gi, (_, n) => {
    const code = parseInt(n, 16);
    return code > 0 && code < 1114112 ? String.fromCodePoint(code) : ' ';
  });
  return text.replace(/\s+/g, ' ').trim();
}

export function detectDelimiter(sample) {
  const line = String(sample || '').split(/\r?\n/).find((row) => row.trim()) || '';
  const counts = { '\t': 0, ',': 0, ';': 0 };
  let quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (!quoted && counts[ch] != null) counts[ch] += 1;
  }
  if (counts['\t'] >= counts[','] && counts['\t'] >= counts[';'] && counts['\t'] > 0) return '\t';
  if (counts[';'] > counts[',']) return ';';
  return ',';
}

export function parseDelimited(text, delimiter) {
  const src = String(text || '').replace(/^\uFEFF/, '');
  const sep = delimiter || detectDelimiter(src);
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cell += '"'; i += 1; }
        else quoted = false;
      } else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => String(c).trim()));
}

export function looksLikeHeader(row) {
  const joined = (row || []).map((c) => foldKey(c)).join(' ');
  return /\b(front|back|recto|verso|french|english|question|answer|word|meaning|persian|farsi)\b/.test(joined);
}

export function guessFields(headers, rows) {
  const names = (headers || []).map((h) => foldKey(h));
  const find = (needles) => names.findIndex((n) => needles.some((x) => n === x || n.includes(x)));
  let front = find(['front', 'recto', 'french', 'francais', 'question', 'word', 'expression']);
  let back = find(['back', 'verso', 'english', 'anglais', 'persian', 'farsi', 'answer', 'meaning', 'translation']);
  if (front < 0) front = 0;
  if (back < 0) back = Math.min(1, Math.max(0, (headers || []).length - 1));
  if (front === back && (headers || []).length > 1) back = front === 0 ? 1 : 0;
  const sampleBack = (rows || []).slice(0, 8).map((r) => r[back] || '').join(' ');
  return { front, back, rtl: isRtlText(sampleBack) };
}

export function tableFromDelimited(text) {
  const rows = parseDelimited(text);
  if (!rows.length) return { headers: [], rows: [], delimiter: detectDelimiter(text) };
  const header = looksLikeHeader(rows[0]);
  const headers = header ? rows[0].map((c, i) => stripCardText(c) || ('Field ' + (i + 1))) : rows[0].map((_, i) => 'Field ' + (i + 1));
  const body = header ? rows.slice(1) : rows;
  return { headers, rows: body, delimiter: detectDelimiter(text), header };
}

export function mapTable(table, frontIdx, backIdx) {
  return (table.rows || []).map((row) => {
    const front = stripCardText(row[frontIdx]);
    const back = stripCardText(row[backIdx]);
    return { front, back, rtl: isRtlText(back), raw: row };
  }).filter((card) => card.front && card.back);
}

export function splitNoteFields(flds) {
  return String(flds || '').split(FIELD_SEP).map(stripCardText);
}

export function cardKey(front, dict) {
  const raw = String(front || '').trim();
  const folded = foldKey(raw);
  if (dict?.words?.[folded]) return folded;
  if (dict?.forms?.[folded] && dict.words?.[dict.forms[folded]]) return dict.forms[folded];
  return raw;
}

export function existingKeys(deck) {
  const set = new Set();
  Object.keys(deck || {}).forEach((key) => set.add(foldKey(key)));
  return set;
}

export function applyImport({ cards, deckName, level, deck, srs, dict, now = Date.now(), importId }) {
  const nextDeck = { ...(deck || {}) };
  const nextSrs = { ...(srs || {}) };
  const seen = existingKeys(nextDeck);
  const id = importId || ('imp-' + now.toString(36));
  const name = String(deckName || 'Imported').trim() || 'Imported';
  const lvl = LEVELS.includes(level) ? level : 'A1';
  let added = 0;
  let skipped = 0;
  (cards || []).forEach((card) => {
    const front = stripCardText(card.front);
    const back = stripCardText(card.back);
    if (!front || !back) { skipped += 1; return; }
    const key = cardKey(front, dict);
    if (seen.has(foldKey(key)) || seen.has(foldKey(front))) { skipped += 1; return; }
    seen.add(foldKey(key));
    seen.add(foldKey(front));
    const rtl = Boolean(card.rtl) || isRtlText(back);
    const ankiTags = String(card.tags || '').trim().split(/\s+/).filter(Boolean);
    const ankiDeck = String(card.deck || name).trim() || name;
    nextDeck[key] = {
      at: now,
      src: 'import',
      importId: id,
      deck: name,
      ankiDeck,
      ankiTags,
      level: lvl,
      front,
      back,
      rtl,
      tags: [...new Set([name, lvl, ankiDeck, ...ankiTags])]
    };
    const srsKey = 'word:' + key;
    if (!nextSrs[srsKey]) nextSrs[srsKey] = emptyRecord(now);
    added += 1;
  });
  return { deck: nextDeck, srs: nextSrs, added, skipped, importId: id, deckName: name, level: lvl };
}

export function deleteImportedDeck({ deck, srs, imports, importId }) {
  const nextDeck = { ...(deck || {}) };
  const nextSrs = { ...(srs || {}) };
  let removed = 0;
  Object.entries(nextDeck).forEach(([key, entry]) => {
    if (entry && entry.src === 'import' && entry.importId === importId) {
      delete nextDeck[key];
      delete nextSrs['word:' + key];
      removed += 1;
    }
  });
  const nextImports = { ...(imports || {}) };
  delete nextImports[importId];
  return { deck: nextDeck, srs: nextSrs, imports: nextImports, removed };
}

function csvCell(value) {
  const text = String(value ?? '');
  if (/[",\n\r]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
  return text;
}

export function exportAnkiCsv(deck, dict) {
  const lines = ['Front,Back,Tags,Level'];
  Object.entries(deck || {}).forEach(([key, entry]) => {
    const front = entry?.front || key;
    const back = entry?.back || dict?.words?.[key]?.en || '';
    if (!front || !back) return;
    const tags = (entry?.tags || [entry?.deck, entry?.level].filter(Boolean)).join(' ');
    lines.push([csvCell(front), csvCell(back), csvCell(tags), csvCell(entry?.level || '')].join(','));
  });
  return lines.join('\n') + '\n';
}

export function previewCards(cards, limit = 6) {
  return (cards || []).slice(0, limit).map((card) => ({
    front: card.front,
    back: card.back,
    rtl: Boolean(card.rtl) || isRtlText(card.back)
  }));
}
