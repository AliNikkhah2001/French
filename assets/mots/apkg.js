/** Read an Anki .apkg on the device: zip (fflate) + SQLite collection (sql.js). Media files are ignored. */
import { splitNoteFields, stripCardText } from './cards.js';

function asBytes(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  throw new Error('apkg-bytes');
}

function collectionName(files) {
  const names = Object.keys(files);
  if (names.includes('collection.anki21')) return 'collection.anki21';
  if (names.includes('collection.anki2')) return 'collection.anki2';
  const hit = names.find((n) => /collection\.anki2/.test(n));
  return hit || '';
}

function parseJson(text, fallback) {
  try { return JSON.parse(text); } catch { return fallback; }
}

export async function readApkg(bytes, { unzipSync, initSqlJs, locateFile } = {}) {
  if (typeof unzipSync !== 'function') throw new Error('apkg-zip');
  if (typeof initSqlJs !== 'function') throw new Error('apkg-sql');
  const files = unzipSync(asBytes(bytes));
  const name = collectionName(files);
  if (!name) throw new Error('apkg-collection');
  const SQL = await initSqlJs(locateFile ? { locateFile } : {});
  const db = new SQL.Database(files[name]);
  try {
    const col = db.exec('SELECT decks, models FROM col LIMIT 1')[0];
    const decks = parseJson(col?.values?.[0]?.[0], {});
    const models = parseJson(col?.values?.[0]?.[1], {});
    const deckNameById = {};
    Object.values(decks || {}).forEach((deck) => {
      if (deck && deck.id != null) deckNameById[String(deck.id)] = deck.name || 'Imported';
    });
    const modelFields = {};
    Object.values(models || {}).forEach((model) => {
      if (!model || model.id == null) return;
      modelFields[String(model.id)] = (model.flds || []).map((f) => f.name || '');
    });
    const noteRows = db.exec('SELECT id, mid, flds, tags FROM notes')[0];
    const notes = new Map();
    (noteRows?.values || []).forEach((row) => {
      const id = row[0];
      const mid = String(row[1]);
      const fields = splitNoteFields(row[2]);
      notes.set(id, {
        id,
        mid,
        fields,
        fieldNames: modelFields[mid] || fields.map((_, i) => 'Field ' + (i + 1)),
        tags: String(row[3] || '').trim()
      });
    });
    const cardRows = db.exec('SELECT nid, did FROM cards')[0];
    const deckOfNote = {};
    (cardRows?.values || []).forEach((row) => {
      if (deckOfNote[row[0]] == null) deckOfNote[row[0]] = deckNameById[String(row[1])] || 'Imported';
    });
    const fieldNames = [];
    notes.forEach((note) => {
      note.fieldNames.forEach((label, i) => {
        if (!fieldNames[i]) fieldNames[i] = label || ('Field ' + (i + 1));
      });
    });
    const rows = [...notes.values()].map((note) => note.fields);
    const cards = [...notes.values()].map((note) => ({
      fields: note.fields,
      fieldNames: note.fieldNames,
      deck: deckOfNote[note.id] || Object.values(deckNameById)[0] || 'Imported',
      tags: note.tags
    }));
    const deckNames = [...new Set(cards.map((c) => c.deck).filter(Boolean))];
    return {
      deckName: deckNames[0] || 'Imported',
      deckNames,
      headers: fieldNames.length ? fieldNames : (rows[0] || []).map((_, i) => 'Field ' + (i + 1)),
      rows,
      cards,
      mediaIgnored: Object.keys(files).filter((n) => n !== name && n !== 'media').length
    };
  } finally {
    db.close();
  }
}

export function mapApkgCards(parsed, frontIdx, backIdx) {
  return (parsed.cards || []).map((card) => {
    const front = stripCardText(card.fields[frontIdx]);
    const back = stripCardText(card.fields[backIdx]);
    return { front, back, deck: card.deck, tags: card.tags };
  }).filter((card) => card.front && card.back);
}
