/** Mots — dictionary (Lexique 3.83 + Wiktionary, CC BY-SA 4.0) and the auto-filled flashcard deck (lpf-srs-v2, word:* keys). */
import { el, md, plain, say, speakBtn, store, loadJson, shuffle, fold, toast } from './util.js';
import { settings, startDeck } from '../course/engine.js';
import { bestSpeechMatch, wordAccepted } from '../course/speech-check.js';
import { abortActiveSpeech, recognitionClass, startSpeechAttempt } from '../course/speech-session.js';
import { t } from '../i18n.js';
import { noteNewWords } from '../engage/index.js';
import { mountImportPanel } from '../mots/import-ui.js';
import { isRtlText } from '../mots/cards.js';
import { mountPacksPanel } from '../mots/packs-ui.js';
import { cardsForBook, linksLoad, migrateBookDecks } from '../mots/book-decks.js';

const DECK_KEY = 'lpf-deck-v1';
const SRS_KEY = 'lpf-srs-v2';
let D = null;
let root = null;

export async function dictData() { if (!D) D = await loadJson('assets/data/dict.json'); return D; }
export const deckLoad = () => store.get(DECK_KEY, {});
const deckSave = (d) => store.set(DECK_KEY, d);
const srsLoad = () => store.get(SRS_KEY, {});

/** Words met in lessons (any item with a memory record) join the deck automatically; so do old word-list entries. */
export function syncDeck(dict = D) {
  if (!dict) return deckLoad();
  const deck = deckLoad();
  const mem = srsLoad();
  let added = 0;
  Object.keys(mem).forEach(k => {
    if (!k.startsWith('item:')) return;
    (dict.items[k.slice(5)] || []).forEach(l => { if (!deck[l] && dict.words[l]) { deck[l] = { at: Date.now(), src: 'cours' }; added++; } });
  });
  if (!store.get('lpf-deck-migrated', false)) {
    const old = store.get('atelier-wordlist-v1', []);
    (Array.isArray(old) ? old : Object.values(old || {})).forEach(w => {
      const raw = fold(typeof w === 'string' ? w : (w && (w.word || w.fr || w.term || w.french)) || '');
      const l = dict.words[raw] ? raw : dict.forms[raw];
      if (l && !deck[l]) { deck[l] = { at: Date.now(), src: 'liste' }; added++; }
    });
    store.set('lpf-deck-migrated', true);
  }
  if (added) deckSave(deck);
  return deck;
}

export function deckDue(deck = deckLoad(), now = Date.now()) {
  const mem = srsLoad();
  return Object.keys(deck).filter(w => { const r = mem['word:' + w]; return !r || r.due <= now; });
}

const art = (w, e) => e.p !== 'nom' || !e.g ? w : (/^[aeiouyhâéèêîôœ]/i.test(w) ? 'l’' : e.g === 'f' ? 'la ' : 'le ') + w;
const genderLabel = (e) => e.g === 'f' ? t('words.fem') : e.g === 'm' ? t('words.masc') : '';

export function search(q, dict = D) {
  const f = fold(q);
  if (!f) return [];
  const out = new Map();
  const add = (w, why) => { if (dict.words[w] && !out.has(w)) out.set(w, why); };
  if (dict.words[f]) add(f, 'mot');
  if (dict.forms[f]) add(dict.forms[f], 'forme');
  const words = Object.keys(dict.words);
  words.forEach(w => { if (fold(w) === f) add(w, 'mot'); });
  words.filter(w => fold(w).startsWith(f)).sort((a, b) => (dict.words[a].r || 9999) - (dict.words[b].r || 9999)).forEach(w => add(w, 'début'));
  if (f.length >= 3) words.filter(w => fold(dict.words[w].en || '').split(/[^a-z']+/).includes(f) || fold(dict.words[w].en || '').startsWith(f)).forEach(w => add(w, 'anglais'));
  Object.entries(deckLoad()).forEach(([key, entry]) => {
    if (!entry || (entry.src !== 'import' && entry.src !== 'pack')) return;
    if (fold(key).includes(f) || fold(entry.front || '').includes(f) || fold(entry.back || '').includes(f)) {
      if (!out.has(key)) out.set(key, 'import');
    }
  });
  return [...out.keys()].slice(0, 30);
}

export async function mountMots(container, opts = {}) {
  root = container;
  container.replaceChildren(el('p', { class: 'v6-sub' }, t('words.loading')));
  try { await dictData(); } catch { container.replaceChildren(el('p', { class: 'v6-sub' }, t('words.loadFail'))); return; }
  const deck = syncDeck();
  const due = deckDue(deck);
  const input = el('input', { type: 'search', id: 'mots-search', class: 'v6-input', placeholder: t('words.searchPh'), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': t('words.searchAria') });
  const results = el('div', { class: 'v6-results', id: 'mots-results', 'aria-live': 'polite' });
  const entry = el('div', { id: 'mots-entry' });
  const showResults = () => {
    const list = search(input.value);
    results.replaceChildren(...(input.value.trim() && !list.length ? [el('p', { class: 'v6-sub' }, t('words.notFound'))] : list.map(w => {
      const e = D.words[w];
      const imported = deck[w];
      if (!e && imported) {
        return el('button', { type: 'button', class: 'v6-result', 'data-word': w, onClick: () => openWord(w) },
          el('b', { lang: 'fr' }, imported.front || w), el('small', { class: 'v6-sub' }, ' · '),
          el('span', { lang: imported.rtl ? 'fa' : 'en', dir: imported.rtl ? 'rtl' : 'ltr' }, imported.back || ''));
      }
      if (!e) return null;
      return el('button', { type: 'button', class: 'v6-result', 'data-word': w, onClick: () => openWord(w) },
        el('b', { lang: 'fr' }, art(w, e)), el('small', { class: 'v6-sub' }, ' · ' + e.p + (e.en ? ' · ' : '')), e.en ? el('span', { lang: 'en' }, e.en) : null);
    }).filter(Boolean)));
  };
  input.addEventListener('input', showResults);
  const recent = Object.entries(deck).sort((a, b) => b[1].at - a[1].at).slice(0, 14).map(([w]) => w);
  container.replaceChildren(...[
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, t('nav.words')), el('h2', null, t('words.title'))),
    el('section', { class: 'v6-card v6-deck', id: 'mots-deck' },
      el('div', null, el('b', null, t('words.deck')), el('p', { class: 'v6-sub' }, t('words.deckHelp', { n: Object.keys(deck).length, due: due.length }))),
      el('button', { type: 'button', class: 'v6-btn primary', id: 'mots-review', disabled: Object.keys(deck).length < 4, onClick: () => reviewDeck() }, due.length ? t('words.reviewN', { n: Math.min(due.length, 12) }) : t('words.review'))),
    el('label', { class: 'v6-search' }, el('span', { 'aria-hidden': 'true' }, '⌕'), input),
    results, entry,
    recent.length ? el('section', { class: 'v6-card' }, el('span', { class: 'v6-kicker' }, t('words.inDeck')), el('div', { class: 'v6-chips' }, recent.map(w => el('button', { type: 'button', class: 'v6-chip', lang: 'fr', onClick: () => openWord(w) }, deck[w]?.front || w)))) : null
  ].filter(Boolean));
  mountImportPanel(container, { dict: D, onChange: () => mountMots(container, opts) });
  await mountPacksPanel(container);
}

export async function openWord(w) {
  await dictData();
  const e = D.words[w];
  const imported = deckLoad()[w];
  const box = root?.querySelector('#mots-entry');
  if (!box) return;
  if (!e && imported && (imported.src === 'import' || imported.src === 'pack')) {
    const shown = imported.front || w;
    const rtl = imported.rtl || isRtlText(imported.back);
    box.replaceChildren(el('article', { class: 'v6-card v6-entry', 'data-word': w },
      el('div', { class: 'v6-entry-top' },
        el('div', null, el('h3', { lang: 'fr' }, shown), el('p', { class: 'v6-sub' }, imported.src === 'pack' ? t('packs.level.' + (imported.level || 'A1')) : t('words.importedFrom', { deck: imported.deck || '', level: imported.level || '' }))),
        el('div', { class: 'v6-row' }, speakBtn(shown), speakBtn(shown, { slow: true }))),
      el('p', { class: 'v6-gloss mots-back', lang: rtl ? 'fa' : 'en', dir: rtl ? 'rtl' : 'ltr' }, imported.back || t('words.glossMissing')),
      settings().persianGloss && rtl ? el('p', { class: 'v6-sub' }, t('words.persianFromImport')) : null,
      speakPractice(shown)));
    box.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
    return;
  }
  if (!e) return;
  const deck = deckLoad();
  const inDeck = Boolean(deck[w]);
  const shown = art(w, e);
  const addBtn = el('button', { type: 'button', class: 'v6-btn' + (inDeck ? '' : ' primary'), id: 'mots-add', disabled: inDeck, onClick: () => { const d = deckLoad(); d[w] = { at: Date.now(), src: 'moi' }; deckSave(d); noteNewWords(1); addBtn.textContent = t('words.inDeckDone'); addBtn.disabled = true; addBtn.classList.remove('primary'); toast(t('words.added', { word: w })); } }, inDeck ? t('words.inDeckDone') : t('words.add'));
  box.replaceChildren(el('article', { class: 'v6-card v6-entry', 'data-word': w },
    el('div', { class: 'v6-entry-top' },
      el('div', null,
        el('h3', { lang: 'fr' }, shown),
        el('p', { class: 'v6-sub' }, [e.p, genderLabel(e)].filter(Boolean).join(' · ') + (e.r ? t('words.rank', { n: e.r }) : ''))),
      el('div', { class: 'v6-row' }, speakBtn(shown), speakBtn(shown, { slow: true }))),
    el('p', { class: 'v6-ipa' }, e.ipa ? el('span', { lang: 'fr-Latn-fonipa' }, '/' + e.ipa + '/') : el('span', { class: 'v6-sub' }, t('words.ipaMissing'))),
    el('p', { class: 'v6-gloss', lang: 'en' }, e.en || t('words.glossMissing'), el('small', { class: 'v6-sub' }, e.en ? (e.es === 'c' ? t('words.fromCourse') : ' · Wiktionary') : '')),
    settings().persianGloss ? persianLine(deck[w]) : null,
    e.ex?.length ? el('section', null, el('span', { class: 'v6-kicker' }, t('words.examples')), el('ul', { class: 'lv-list' }, e.ex.map(([fr, en]) => el('li', null, el('span', { lang: 'fr' }, fr), el('span', { class: 'gloss', lang: 'en' }, ' — ' + en), speakBtn(fr, { small: true }))))) : el('p', { class: 'v6-sub' }, t('words.noExample')),
    e.syn?.length ? el('section', null, el('span', { class: 'v6-kicker' }, t('words.synonyms')), el('div', { class: 'v6-chips' }, e.syn.map(s => D.words[s] ? el('button', { type: 'button', class: 'v6-chip', lang: 'fr', onClick: () => openWord(s) }, s) : el('span', { class: 'v6-chip static', lang: 'fr' }, s)))) : null,
    speakPractice(shown),
    el('div', { class: 'v6-row' }, addBtn)));
  box.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
}

function speakPractice(word) {
  const out = el('p', { class: 'v6-sub', role: 'status', 'aria-live': 'polite' });
  const Rec = recognitionClass();
  const wrap = el('section', { class: 'v6-speak', id: 'mots-speak' }, el('span', { class: 'v6-kicker' }, t('words.speakKicker')));
  const selfCheck = () => wrap.append(el('div', { class: 'v6-row' },
    el('button', { type: 'button', class: 'v6-btn small', onClick: () => { out.textContent = t('words.saidOk'); } }, t('words.iSaid')),
    el('button', { type: 'button', class: 'v6-btn small', onClick: () => { out.textContent = t('words.saidLater'); } }, t('session.skipSpeak'))));
  if (Rec && settings().speaking) {
    let listening = false;
    const talk = el('button', { type: 'button', class: 'v6-btn small', onClick: () => {
      if (listening) return;
      listening = true;
      out.textContent = t('words.listening');
      startSpeechAttempt({ Rec, maxAlternatives: 5 }).then(result => {
        listening = false;
        if (result.status === 'aborted') return;
        if (result.status !== 'ok') {
          out.textContent = (result.status === 'denied' ? t('words.micBlocked') : t('words.hearFail')) + t('words.selfHint');
          return;
        }
        const heardList = result.alternatives.length ? result.alternatives : [result.heard];
        const ok = wordAccepted(word, heardList);
        const match = bestSpeechMatch([word], heardList);
        const pct = Math.round((match?.score || 0) * 100);
        out.textContent = ok
          ? t('words.wellSaid', { text: result.heard, n: pct })
          : t('words.heardRetry', { text: result.heard, n: pct });
      });
    } }, t('words.speakBtn'));
    wrap.append(el('div', { class: 'v6-row' },
      talk,
      el('button', { type: 'button', class: 'v6-btn small', onClick: () => { abortActiveSpeech(); out.textContent = t('words.saidLater'); } }, t('session.skipSpeak')),
      el('button', { type: 'button', class: 'v6-btn small', onClick: () => { out.textContent = t('words.saidOk'); } }, t('words.iSaid'))));
  } else {
    wrap.append(el('p', { class: 'v6-sub' }, t('words.listenThenSay')));
    selfCheck();
  }
  wrap.append(out);
  return wrap;
}

/** Due cards first (shuffled), then others, up to 12 — tap-only exercises through the course engine. */
function persianLine(entry) {
  if (!entry?.back) return el('p', { class: 'v6-sub mots-fa' }, t('words.persianMissing'));
  const rtl = entry.rtl || isRtlText(entry.back);
  if (!rtl) return el('p', { class: 'v6-sub mots-fa' }, t('words.persianMissing'));
  return el('p', { class: 'v6-gloss mots-fa', lang: 'fa', dir: 'rtl' }, entry.back);
}
function glossOf(dict, deck, w) {
  return dict.words[w]?.en || deck[w]?.back || '';
}
function shownOf(dict, deck, w) {
  if (dict.words[w]) return art(w, dict.words[w]);
  return deck[w]?.front || w;
}

export function deckExercises(dict, deck, mem = srsLoad(), now = Date.now(), rnd = Math.random) {
  const words = Object.keys(deck).filter(w => glossOf(dict, deck, w));
  const due = shuffle(words.filter(w => { const r = mem['word:' + w]; return !r || r.due <= now; }), rnd);
  const later = shuffle(words.filter(w => !due.includes(w)), rnd);
  const pick = due.concat(due.length >= 8 ? [] : later.slice(0, 8 - due.length)).slice(0, 12);
  const pool = Object.keys(dict.words).filter(w => dict.words[w].en && !dict.words[w].fn);
  const out = [];
  pick.forEach((w, i) => {
    const gloss = glossOf(dict, deck, w);
    const same = shuffle(words.filter(x => x !== w && glossOf(dict, deck, x) !== gloss), rnd).concat(shuffle(pool.filter(x => x !== w && dict.words[x].en !== gloss), rnd));
    const ds = [];
    for (const x of same) { if (ds.length >= 3) break; if (!ds.includes(x) && fold(glossOf(dict, deck, x) || dict.words[x]?.en) !== fold(gloss)) ds.push(x); }
    if (ds.length < 2) return;
    const box = (mem['word:' + w] || {}).box || 0;
    const kind = ['pick-meaning', 'listen-pick', 'pick-french'][(box + i) % 3];
    const shown = shownOf(dict, deck, w);
    const why = shown + ' = ' + gloss;
    const base = { itemIds: [], drillKey: 'word:' + w, uid: 'deck#' + i, answerFr: shown, why };
    const glossText = (x) => glossOf(dict, deck, x) || dict.words[x]?.en;
    const shownText = (x) => shownOf(dict, deck, x);
    if (kind === 'pick-meaning') out.push({ ...base, type: 'pick-meaning', fmt: 'see', prompt: { fr: shown, audio: shown, label: 'Que veut dire…' }, options: shuffle([{ text: gloss, correct: true }, ...ds.map(x => ({ text: glossText(x), correct: false }))], rnd), answerText: gloss });
    else if (kind === 'listen-pick') out.push({ ...base, type: 'listen-pick', fmt: 'listen', prompt: { audio: shown, label: 'Écoutez et choisissez' }, options: shuffle([{ text: shown, correct: true }, ...ds.map(x => ({ text: shownText(x), correct: false }))], rnd) });
    else out.push({ ...base, type: 'pick-french', fmt: 'produce', prompt: { text: gloss, label: 'Comment dit-on…' }, options: shuffle([{ text: shown, correct: true, audio: shown }, ...ds.map(x => ({ text: shownText(x), correct: false, audio: shownText(x) }))], rnd) });
  });
  return out;
}

export async function reviewDeck() {
  await dictData();
  const deck = syncDeck();
  const list = deckExercises(D, deck);
  if (list.length < 1) { toast(t('words.needDeck')); return; }
  startDeck(list);
}

export async function reviewBookCards(bookId) {
  await dictData();
  migrateBookDecks(store);
  const deck = cardsForBook({ deck: syncDeck(), links: linksLoad(store), bookId });
  const list = deckExercises(D, deck);
  if (list.length < 1) { toast(t('books.needCards')); return; }
  startDeck(list);
}
