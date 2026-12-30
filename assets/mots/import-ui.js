/** Mots import / export panel. Parsing stays on the device. */
import { el, store, toast } from '../v6/util.js';
import { t } from '../i18n.js';
import {
  DECK_KEY, SRS_KEY, IMPORTS_KEY, LEVELS,
  tableFromDelimited, guessFields, mapTable, applyImport, deleteImportedDeck,
  exportAnkiCsv, previewCards, isRtlText
} from './cards.js';
import { readApkg, mapApkgCards } from './apkg.js';
import { migrateBookDecks, saveDeckLink, suggestBookId, linksLoad } from './book-decks.js';
import { mountLinkForm } from './link-ui.js';

const deckLoad = () => store.get(DECK_KEY, {});
const srsLoad = () => store.get(SRS_KEY, {});
const importsLoad = () => store.get(IMPORTS_KEY, {});

let sqlLoader = null;
function loadSqlJs() {
  if (window.initSqlJs) return Promise.resolve(window.initSqlJs);
  if (sqlLoader) return sqlLoader;
  sqlLoader = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'assets/vendor/sqljs/sql-wasm.js';
    script.onload = () => window.initSqlJs ? resolve(window.initSqlJs) : reject(new Error('sql'));
    script.onerror = () => reject(new Error('sql'));
    document.head.append(script);
  });
  return sqlLoader;
}

async function parseFile(file) {
  const name = file.name || 'deck';
  const lower = name.toLowerCase();
  if (lower.endsWith('.apkg')) {
    const [{ unzipSync }, initSqlJs] = await Promise.all([
      import('../vendor/fflate/browser.js'),
      loadSqlJs()
    ]);
    const parsed = await readApkg(new Uint8Array(await file.arrayBuffer()), {
      unzipSync,
      initSqlJs,
      locateFile: (fileName) => 'assets/vendor/sqljs/' + fileName
    });
    return { kind: 'apkg', fileName: name, ...parsed };
  }
  if (/\.(csv|tsv|txt)$/.test(lower)) {
    const table = tableFromDelimited(await file.text());
    return { kind: 'csv', fileName: name, deckName: name.replace(/\.(csv|tsv|txt)$/i, ''), headers: table.headers, rows: table.rows, cards: table.rows.map((fields) => ({ fields, deck: name })) };
  }
  throw new Error('type');
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = el('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
}

export function mountImportPanel(container, { dict, onChange } = {}) {
  const box = el('section', { class: 'v6-card', id: 'mots-import' });
  const file = el('input', { type: 'file', id: 'mots-import-file', accept: '.apkg,.csv,.tsv,.txt,text/csv,text/tab-separated-values', hidden: true });
  const status = el('p', { class: 'v6-sub', id: 'mots-import-status', role: 'status' });
  const preview = el('div', { id: 'mots-import-preview' });
  let parsed = null;
  let frontIdx = 0;
  let backIdx = 1;
  let level = 'A1';
  let deckName = '';

  const paintImports = () => {
    migrateBookDecks(store);
    const imports = importsLoad();
    const links = linksLoad(store);
    const list = Object.values(imports);
    const wrap = el('div', { id: 'mots-imported-list' });
    if (!list.length) {
      wrap.append(el('p', { class: 'v6-sub' }, t('words.importNone')));
      return wrap;
    }
    list.sort((a, b) => (b.at || 0) - (a.at || 0)).forEach((item) => {
      const link = links.links[item.id];
      wrap.append(el('div', { class: 'v6-row mots-import-row' },
        el('div', null,
          el('b', null, item.name),
          el('p', { class: 'v6-sub' }, t('words.importMeta', { n: item.count, level: item.level })),
          el('p', { class: 'v6-sub' }, link?.confirmed ? t('books.linkOn', { n: (link.bookIds || []).length }) : t('books.linkPending'))),
        el('div', { class: 'v6-row' },
          el('button', {
            type: 'button', class: 'v6-btn small', 'data-link-import': item.id,
            onClick: () => {
              const host = box.querySelector('#mots-import-preview');
              mountLinkForm(host, { importId: item.id, deckName: item.name, onDone: () => onChange?.() });
              host.scrollIntoView({ block: 'start' });
            }
          }, t('books.linkBtn')),
          el('button', {
            type: 'button', class: 'v6-btn small', 'data-delete-import': item.id,
            onClick: () => {
              if (!confirm(t('words.importDeleteConfirm', { name: item.name }))) return;
              const result = deleteImportedDeck({ deck: deckLoad(), srs: srsLoad(), imports: importsLoad(), importId: item.id });
              store.set(DECK_KEY, result.deck);
              store.set(SRS_KEY, result.srs);
              store.set(IMPORTS_KEY, result.imports);
              migrateBookDecks(store);
              toast(t('words.importDeleted', { n: result.removed }));
              onChange?.();
            }
          }, t('words.importDelete')))));
    });
    return wrap;
  };

  const paintPreview = () => {
    preview.replaceChildren();
    if (!parsed) return;
    const headers = parsed.headers || [];
    const fieldSelect = (id, value, onPick) => {
      const sel = el('select', { id, class: 'v6-input', 'aria-label': t(id === 'mots-front-field' ? 'words.importFront' : 'words.importBack') });
      headers.forEach((label, i) => sel.append(el('option', { value: String(i) }, label || t('words.importFieldN', { n: i + 1 }))));
      sel.value = String(value);
      sel.addEventListener('change', () => onPick(Number(sel.value)));
      return sel;
    };
    const nameInput = el('input', { id: 'mots-import-name', class: 'v6-input', value: deckName, 'aria-label': t('words.importDeckName') });
    nameInput.addEventListener('input', () => { deckName = nameInput.value; });
    const levelSel = el('select', { id: 'mots-import-level', class: 'v6-input', 'aria-label': t('words.importLevel') });
    LEVELS.forEach((lv) => levelSel.append(el('option', { value: lv }, lv)));
    levelSel.value = level;
    levelSel.addEventListener('change', () => { level = levelSel.value; });
    const mapped = parsed.kind === 'apkg' ? mapApkgCards(parsed, frontIdx, backIdx) : mapTable({ rows: parsed.rows }, frontIdx, backIdx);
    const samples = previewCards(mapped);
    preview.append(
      el('p', { class: 'v6-sub' }, t('words.importPreviewHelp', { n: mapped.length })),
      el('label', { class: 'v6-sub', for: 'mots-import-name' }, t('words.importDeckName')),
      nameInput,
      el('label', { class: 'v6-sub', for: 'mots-front-field' }, t('words.importFront')),
      fieldSelect('mots-front-field', frontIdx, (n) => { frontIdx = n; paintPreview(); }),
      el('label', { class: 'v6-sub', for: 'mots-back-field' }, t('words.importBack')),
      fieldSelect('mots-back-field', backIdx, (n) => { backIdx = n; paintPreview(); }),
      el('label', { class: 'v6-sub', for: 'mots-import-level' }, t('words.importLevel')),
      levelSel,
      el('div', { class: 'mots-preview', id: 'mots-preview-cards' }, samples.map((card) => el('article', { class: 'v6-card mots-preview-card' },
        el('p', { lang: 'fr' }, card.front),
        el('p', { class: 'mots-back', lang: card.rtl || isRtlText(card.back) ? 'fa' : 'en', dir: card.rtl || isRtlText(card.back) ? 'rtl' : 'ltr' }, card.back)))),
      el('button', {
        type: 'button', class: 'v6-btn primary', id: 'mots-import-confirm',
        onClick: () => {
          const cards = parsed.kind === 'apkg' ? mapApkgCards(parsed, frontIdx, backIdx) : mapTable({ rows: parsed.rows }, frontIdx, backIdx);
          const result = applyImport({
            cards, deckName: deckName || parsed.deckName, level, deck: deckLoad(), srs: srsLoad(), dict
          });
          store.set(DECK_KEY, result.deck);
          store.set(SRS_KEY, result.srs);
          const imports = importsLoad();
          imports[result.importId] = { id: result.importId, name: result.deckName, level: result.level, count: result.added, at: Date.now() };
          store.set(IMPORTS_KEY, imports);
          const suggested = suggestBookId(result.deckName);
          saveDeckLink(store, result.importId, {
            bookIds: suggested ? [suggested] : [],
            suggestedBookId: suggested,
            confirmed: false
          });
          toast(t('words.importDone', { added: result.added, skipped: result.skipped }));
          parsed = null;
          status.textContent = t('words.importDone', { added: result.added, skipped: result.skipped });
          mountLinkForm(preview, {
            importId: result.importId,
            deckName: result.deckName,
            onDone: () => onChange?.()
          });
        }
      }, t('words.importConfirm'))
    );
  };

  file.addEventListener('change', async () => {
    const chosen = file.files?.[0];
    file.value = '';
    if (!chosen) return;
    status.textContent = t('words.importReading');
    try {
      parsed = await parseFile(chosen);
      deckName = parsed.deckName || chosen.name;
      const guess = guessFields(parsed.headers, parsed.rows);
      frontIdx = guess.front;
      backIdx = guess.back;
      status.textContent = t('words.importReady', { name: deckName, n: (parsed.rows || []).length });
      paintPreview();
    } catch {
      parsed = null;
      preview.replaceChildren();
      status.textContent = t('words.importFail');
    }
  });

  const redraw = () => {
    box.replaceChildren(
      el('span', { class: 'v6-kicker' }, t('words.importKicker')),
      el('h3', null, t('words.importTitle')),
      el('p', { class: 'v6-sub' }, t('words.importHelp')),
      el('div', { class: 'v6-row' },
        el('button', { type: 'button', class: 'v6-btn primary', id: 'mots-import-btn', onClick: () => file.click() }, t('words.importBtn')),
        el('button', {
          type: 'button', class: 'v6-btn', id: 'mots-export-btn',
          onClick: () => {
            download('petit-francais-anki.csv', exportAnkiCsv(deckLoad(), dict), 'text/csv;charset=utf-8');
            toast(t('words.exportDone'));
          }
        }, t('words.exportBtn'))),
      file,
      status,
      preview,
      el('span', { class: 'v6-kicker' }, t('words.importList')),
      paintImports()
    );
  };
  redraw();
  container.append(box);
  return { refresh: redraw };
}
