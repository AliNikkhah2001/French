/** v7 shared helpers for Écouter and Lire: tappable words + word sheet (Mots dictionary, build-time text dictionary,
 * Wiktionnaire fallback, YouGlish in a new tab), tap-only questions (IELTS / TOEFL / DELF formats) and memory ties
 * (lpf-srs-v2 seg:/read: keys feed the mistake queue; tapped words feed the deck lpf-deck-v1). */
import { el, store, toast, fold, shuffle, speakBtn, loadJson } from '../v6/util.js';
import { dictData, deckLoad } from '../v6/mots.js';
import { review } from '../course/srs.js';

const DECK_KEY = 'lpf-deck-v1';
const SRS_KEY = 'lpf-srs-v2';
export const LOG_KEY = 'lpf-listen-v1';
const TAPS_KEY = 'lpf-taps-v1';
const WIKT_KEY = 'lpf-wikt-cache-v1';
let D = null; let TD = null;
let hooks = { openMots: null };
export function setHooks(h) { hooks = { ...hooks, ...h }; }

export async function dicts() {
  if (!D) D = await dictData();
  if (!TD) TD = await loadJson('assets/data/textdict.json').catch(() => ({ forms: {}, words: {} }));
  return { D, TD };
}

/* ---------- words ---------- */
const ELIDE = { "l'": 'le', "j'": 'je', "m'": 'me', "t'": 'te', "s'": 'se', "d'": 'de', "n'": 'ne', "c'": 'ce', "qu'": 'que', "jusqu'": 'jusque', "lorsqu'": 'lorsque', "puisqu'": 'puisque' };
const WORD_RE = /([A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+(?:-[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ]+)*['’]?)/;
const CLITIC = /-(?=(?:t-)?(?:je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|le|la|les|lui|leur|y|en|ce)$)/i;
/** Splits text into [{w}|{t}] keeping punctuation; elided articles become their own words (l’ + école). */
export function splitWords(text) {
  const out = [];
  String(text || '').split(WORD_RE).forEach((part, i) => {
    if (!part) return;
    if (i % 2 === 0) { out.push({ t: part }); return; }
    const m = part.match(/^((?:jusqu|lorsqu|puisqu|[ljmtsdnc]|qu)['’])(.+)$/i);
    const push = (w) => w.split(CLITIC).forEach((x, k) => { if (x) { if (k) out.push({ t: '-' }); out.push({ w: x.replace(/^t-/, '') }); } });
    if (m) { out.push({ w: m[1] }); push(m[2]); } else push(part);
  });
  return out;
}
const norm = (w) => String(w || '').toLowerCase().replace(/’/g, "'").trim();
/** Returns { lemma, e (entry), src: 'mots' | 'texte' } or null. */
export function lookup(word) {
  if (!D) return null;
  const w = norm(word);
  const cands = [w, ELIDE[w], w.replace(/'$/, ''), fold(w)].filter(Boolean);
  for (const c of cands) {
    if (D.words[c]) return { lemma: c, e: D.words[c], src: 'mots' };
    const f = D.forms[c] || D.forms[fold(c)];
    if (f && D.words[f]) return { lemma: f, e: D.words[f], src: 'mots' };
    const l = TD.forms[c];
    if (l && D.words[l]) return { lemma: l, e: D.words[l], src: 'mots' };
    if (l && TD.words[l]) return { lemma: l, e: TD.words[l], src: 'texte' };
    if (TD.words[c]) return { lemma: c, e: TD.words[c], src: 'texte' };
  }
  return null;
}

/** Text as tappable word buttons (after the first pass). */
export function tappable(text, ctx = {}) {
  return el('span', { class: 'v7-text', lang: 'fr' }, splitWords(text).map(p => p.w
    ? el('button', { type: 'button', class: 'v7-w', 'data-w': p.w, onClick: (e) => { e.stopPropagation(); openWordSheet(p.w, ctx); } }, p.w)
    : p.t));
}

const art = (w, e) => e.p !== 'nom' || !e.g ? w : (/^[aeiouyhâéèêîôœ]/i.test(w) ? 'l’' : e.g === 'f' ? 'la ' : 'le ') + w;

function addToDeck(lemma, src) {
  const d = store.get(DECK_KEY, {});
  if (d[lemma]) return false;
  d[lemma] = { at: Date.now(), src };
  store.set(DECK_KEY, d);
  return true;
}
/** Second tap on the same word (any text) adds it to the deck automatically. */
function countTap(lemma, src) {
  const t = store.get(TAPS_KEY, {});
  t[lemma] = (t[lemma] || 0) + 1;
  store.set(TAPS_KEY, t);
  if (t[lemma] >= 2 && D.words[lemma] && addToDeck(lemma, src)) toast('« ' + lemma + ' » ajouté au paquet (2e recherche).');
}

export function closeWordSheet() { document.getElementById('v7-word-sheet')?.remove(); }
export async function openWordSheet(word, ctx = {}) {
  await dicts();
  closeWordSheet();
  const hit = lookup(word);
  const src = ctx.src || 'ecoute';
  const body = el('div', { class: 'v7-word-body' });
  const yg = el('a', { class: 'v6-btn small', id: 'v7-youglish', href: 'https://youglish.com/pronounce/' + encodeURIComponent((hit ? hit.lemma : norm(word)).replace(/'$/, '')) + '/french', target: '_blank', rel: 'noopener noreferrer' }, 'YouGlish ↗');
  if (hit) {
    countTap(hit.lemma, src);
    const e = hit.e; const shown = art(hit.lemma, e);
    const inDeck = Boolean(deckLoad()[hit.lemma]);
    const canDeck = Boolean(D.words[hit.lemma]);
    const addBtn = el('button', { type: 'button', class: 'v6-btn small' + (inDeck || !canDeck ? '' : ' primary'), id: 'v7-add', disabled: inDeck || !canDeck, onClick: () => { addToDeck(hit.lemma, src); addBtn.textContent = '✓ Dans le paquet'; addBtn.disabled = true; addBtn.classList.remove('primary'); } }, inDeck ? '✓ Dans le paquet' : canDeck ? '＋ Paquet' : 'Hors paquet');
    body.append(
      el('p', { class: 'v6-sub' }, norm(word) !== hit.lemma ? 'Forme « ' + word + ' » → ' : '', [e.p, e.g === 'f' ? 'féminin' : e.g === 'm' ? 'masculin' : ''].filter(Boolean).join(' · ')),
      el('h3', { lang: 'fr', class: 'v7-word-head' }, shown, ' ', speakBtn(shown, { small: true })),
      e.ipa ? el('p', { class: 'v6-ipa' }, el('span', { lang: 'fr-Latn-fonipa' }, '/' + e.ipa + '/')) : null,
      el('p', { class: 'v6-gloss', lang: 'en' }, e.en || 'Traduction anglaise manquante'),
      e.en ? null : wiktBox(hit.lemma),
      el('p', { class: 'v6-sub' }, hit.src === 'mots' ? 'Dictionnaire Mots' : 'Dictionnaire des textes (Lexique 3.83 + Wiktionary, CC BY-SA 4.0)'),
      el('div', { class: 'v6-row' }, addBtn, D.words[hit.lemma] && hooks.openMots ? el('button', { type: 'button', class: 'v6-btn small', onClick: () => { closeWordSheet(); hooks.openMots(hit.lemma); } }, 'Ouvrir dans Mots') : null, yg));
  } else {
    const out = el('div', { class: 'v7-wikt', 'aria-live': 'polite' });
    body.append(el('h3', { lang: 'fr', class: 'v7-word-head' }, word), el('p', { class: 'v6-sub' }, 'Pas dans le dictionnaire de l’app.'), out,
      el('div', { class: 'v6-row' }, el('button', { type: 'button', class: 'v6-btn small primary', id: 'v7-wikt', onClick: async () => { out.replaceChildren(el('p', { class: 'v6-sub' }, 'Recherche dans le Wiktionnaire…')); try { const r = await wiktionary(word); out.replaceChildren(el('p', { class: 'v6-sub' }, [r.pos, r.ipa ? '/' + r.ipa + '/' : ''].filter(Boolean).join(' · ')), el('ul', { class: 'lv-list', lang: 'fr' }, r.defs.map(d => el('li', null, d))), el('p', { class: 'v6-sub' }, 'Source : fr.wiktionary.org, CC BY-SA 4.0')); } catch { out.replaceChildren(el('p', { class: 'v6-sub' }, 'Pas de résultat (ou pas de connexion).')); } } }, 'Chercher dans le Wiktionnaire'), yg));
  }
  const sheet = el('div', { class: 'v6-sheet-backdrop', id: 'v7-word-sheet', onClick: (e) => { if (e.target === sheet) closeWordSheet(); } },
    el('section', { class: 'v6-sheet v7-word-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mot : ' + word },
      el('header', { class: 'v6-sheet-head' }, el('span', { class: 'v6-kicker' }, 'Dictionnaire'), el('button', { type: 'button', class: 'v6-icon-btn', 'aria-label': 'Fermer', id: 'v7-word-close', onClick: closeWordSheet }, '✕')), body));
  document.body.append(sheet);
  document.getElementById('v7-word-close')?.focus();
}

function wiktBox(word) {
  const out = el('div', { class: 'v7-wikt', 'aria-live': 'polite' });
  const b = el('button', { type: 'button', class: 'v6-btn small', id: 'v7-wikt', onClick: async () => { b.remove(); out.replaceChildren(el('p', { class: 'v6-sub' }, 'Recherche dans le Wiktionnaire…')); try { const r = await wiktionary(word); out.replaceChildren(el('ul', { class: 'lv-list', lang: 'fr' }, r.defs.map(d => el('li', null, d))), el('p', { class: 'v6-sub' }, 'Source : fr.wiktionary.org, CC BY-SA 4.0')); } catch { out.replaceChildren(el('p', { class: 'v6-sub' }, 'Pas de résultat (ou pas de connexion).')); } } }, 'Définition (Wiktionnaire)');
  out.append(b);
  return out;
}

/* Wiktionnaire fallback (ported from the v3 lookup: action=parse wikitext, French section, first definitions). */
function cleanWiki(v = '') {
  return String(v).replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\[\[[^\]|]*\|([^\]]+)\]\]/g, '$1').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/\{\{[^{}]*\}\}/g, '').replace(/'''/g, '').replace(/\s+/g, ' ').replace(/^[:*#-]+\s*/, '').trim();
}
export function parseWikitextFrench(wikitext = '') {
  const start = wikitext.search(/==\s*\{\{langue\|fr\}\}\s*==/);
  if (start < 0) throw new Error('no fr');
  const rest = wikitext.slice(start + 5);
  const end = rest.search(/\n==\s*\{\{langue\|/);
  const section = end < 0 ? rest : rest.slice(0, end);
  const pos = section.match(/\{\{S\|([^}|]+)\|fr/i)?.[1] || '';
  const ipa = section.match(/\{\{pron\|([^}|]+)\|fr\}\}/i)?.[1] || '';
  const defs = [];
  const re = /^#\s*([^#:*].*)$/gm; let m;
  while ((m = re.exec(section)) && defs.length < 4) { const c = cleanWiki(m[1]); if (c && !defs.includes(c)) defs.push(c); }
  if (!defs.length) throw new Error('no def');
  return { pos, ipa, defs };
}
async function wiktionary(word) {
  const cache = store.get(WIKT_KEY, {});
  const cands = [...new Set([norm(word), ELIDE[norm(word)], norm(word).replace(/'$/, '')].filter(Boolean))];
  for (const c of cands) {
    if (cache[c]) return cache[c];
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 6000);
      const r = await fetch('https://fr.wiktionary.org/w/api.php?action=parse&page=' + encodeURIComponent(c) + '&prop=wikitext&format=json&redirects=1&origin=*', { signal: ctl.signal });
      clearTimeout(t);
      const data = await r.json();
      const res = parseWikitextFrench(data?.parse?.wikitext?.['*'] || '');
      cache[c] = res; store.set(WIKT_KEY, cache); return res;
    } catch { /* next candidate */ }
  }
  throw new Error('none');
}

/* ---------- memory ---------- */
export function logLoad() { return store.get(LOG_KEY, { sets: {}, texts: {}, answers: 0, right: 0, secs: 0 }); }
export function logSave(l) { store.set(LOG_KEY, l); }
/** A graded answer: SRS record for the segment/paragraph (a miss puts it in the mistake queue) + log. */
export function recordAnswer(key, correct, fmt) {
  const mem = store.get(SRS_KEY, {});
  mem[key] = review(mem[key], { correct, fmt, code: correct ? '' : 'comprehension' });
  store.set(SRS_KEY, mem);
  const l = logLoad(); l.answers = (l.answers || 0) + 1; if (correct) l.right = (l.right || 0) + 1; logSave(l);
}
/** Keys with this prefix that are in the mistake queue (relearning) or due. */
export function toReview(prefix, now = Date.now()) {
  const mem = store.get(SRS_KEY, {});
  return Object.keys(mem).filter(k => k.startsWith(prefix) && (mem[k].state === 'relearning' || mem[k].due <= now)).sort((a, b) => (mem[a].state === 'relearning' ? 0 : 1) - (mem[b].state === 'relearning' ? 0 : 1));
}

/* ---------- tap-only questions ---------- */
export const QTYPES = {
  choose: 'QCM (DELF, IELTS)',
  heard: 'Qu’avez-vous entendu ?',
  meaning: 'Sens (TOEFL détail)',
  reply: 'Réponse (TOEFL)',
  tfng: 'Vrai / Faux / On ne sait pas (IELTS)',
  gap: 'Phrase à compléter (IELTS)',
  match: 'Associer (IELTS)',
  order: 'Remettre dans l’ordre (DELF)',
  gist: 'Idée générale (TOEFL)'
};
function correctLabel(q) {
  if (q.answerFr) return q.answerFr;
  if (['choose', 'heard', 'meaning', 'reply', 'gist'].includes(q.type)) return q.options?.[q.answer] || '';
  if (q.type === 'tfng') return q.answer === 'V' ? 'Vrai' : q.answer === 'F' ? 'Faux' : 'On ne sait pas';
  if (q.type === 'gap') return q.answer || '';
  if (q.type === 'order') return (q.pieces || []).join(' · ');
  if (q.type === 'match') return (q.pairs || []).map(p => p[0] + ' = ' + p[1]).join(' · ');
  return q.answer || '';
}
/** Renders one question; calls done(correct) once. Options are buttons only, never typing. */
export function renderQuestion(q, done, opts = {}) {
  let answered = false;
  const fb = el('div', { class: 'v7-fb', 'aria-live': 'polite' });
  const finish = (ok, extra) => {
    if (answered) return; answered = true;
    const head = el('p', null, el('b', null, ok ? '✓ Bien !' : '✗ Pas tout à fait.'), extra ? ' ' + extra : '');
    const body = ok
      ? [head, q.why ? el('p', { lang: 'fr' }, q.why) : null]
      : [head, el('div', { class: 'lpf-fb', id: 'lpf-wrong-feedback' },
        el('div', { class: 'lpf-fb-row', id: 'lpf-fb-en' }, el('span', { class: 'lpf-fb-k' }, 'English'), el('p', { lang: 'en' }, q.en || q.hint || 'The English hint for this question.')),
        el('div', { class: 'lpf-fb-row', id: 'lpf-fb-concept' }, el('span', { class: 'lpf-fb-k' }, 'Concept'), el('p', null, q.concept || 'The right tap is the line that matches the clip or the paragraph.')),
        el('div', { class: 'lpf-fb-row', id: 'lpf-fb-answer' }, el('span', { class: 'lpf-fb-k' }, 'Correct answer'), el('p', { lang: 'fr' }, correctLabel(q))),
        el('div', { class: 'lpf-fb-row', id: 'lpf-fb-why' }, el('span', { class: 'lpf-fb-k' }, 'Why'), el('p', null, q.why || 'That choice is the one supported by the text.')))];
    fb.replaceChildren(el('div', { class: 'lv-feedback ' + (ok ? 'ok' : 'ko') }, body.filter(Boolean)));
    done(ok);
  };
  const wrap = el('section', { class: 'v7-q', 'data-qtype': q.type, 'data-qid': q.id || '' },
    el('span', { class: 'v6-kicker' }, QTYPES[q.type] || 'Question'),
    q.stem ? el('p', { class: 'v7-stem', lang: 'fr' }, q.stem) : null,
    q.hint ? el('p', { class: 'v7-hint', lang: 'en' }, q.hint) : null);
  const optionList = (labels, isRight, lang = 'fr') => {
    const box = el('div', { class: 'lv-options' });
    labels.forEach((t, i) => box.append(el('button', { type: 'button', class: 'lv-option', lang, 'data-i': i, 'data-correct': isRight(i) ? '1' : null, onClick: (e) => {
      if (answered) return;
      const ok = isRight(i);
      box.querySelectorAll('.lv-option').forEach((b, j) => { b.disabled = true; if (isRight(j)) b.classList.add('right'); });
      if (!ok) e.currentTarget.classList.add('wrong');
      finish(ok);
    } }, t)));
    return box;
  };
  if (['choose', 'heard', 'meaning', 'reply', 'gist'].includes(q.type)) {
    wrap.append(optionList(q.options, i => i === q.answer, q.optLang || 'fr'));
  } else if (q.type === 'tfng') {
    wrap.append(el('p', { class: 'v7-statement', lang: 'fr' }, '« ' + q.statement + ' »'));
    const keys = ['V', 'F', '?'];
    wrap.append(optionList(['Vrai', 'Faux', 'On ne sait pas'], i => keys[i] === q.answer));
  } else if (q.type === 'gap') {
    const [a, b] = String(q.text).split('___');
    const slot = el('span', { class: 'v7-slot', 'aria-label': 'blanc' }, '＿＿＿');
    wrap.append(el('p', { class: 'v7-gap', lang: 'fr' }, a, slot, b || ''));
    const chips = el('div', { class: 'v6-chips v7-bank' });
    q.chips.forEach((c, i) => chips.append(el('button', { type: 'button', class: 'v6-chip', lang: 'fr', 'data-i': i, 'data-correct': c === q.answer ? '1' : null, onClick: (e) => {
      if (answered) return;
      slot.textContent = c; const ok = c === q.answer;
      slot.classList.add(ok ? 'right' : 'wrong');
      chips.querySelectorAll('button').forEach(x => { x.disabled = true; });
      finish(ok, ok ? '' : 'Réponse : « ' + q.answer + ' ».');
    } }, c)));
    wrap.append(chips);
  } else if (q.type === 'order') {
    const picked = [];
    const line = el('div', { class: 'lv-order-line v7-order-line', 'aria-label': 'Votre ordre' });
    const bank = el('div', { class: 'v7-order-bank' });
    const items = shuffle(q.pieces.map((p, i) => ({ p, i })), opts.rnd);
    if (items.every((x, k) => x.i === k) && items.length > 1) items.reverse();
    items.forEach(x => bank.append(el('button', { type: 'button', class: 'lv-option v7-piece', lang: 'fr', 'data-piece': x.i, onClick: (e) => {
      if (answered) return;
      picked.push(x.i); e.currentTarget.disabled = true;
      line.append(el('span', { class: 'lv-chip' }, (picked.length) + '. ' + x.p));
      if (picked.length === q.pieces.length) { const ok = picked.every((v, k) => v === k); finish(ok, ok ? '' : 'Ordre : ' + q.pieces.map((p, k) => (k + 1) + '. ' + p).join(' / ')); }
    } }, x.p)));
    wrap.append(line, bank);
  } else if (q.type === 'match') {
    let left = null; let misses = 0; let matched = 0;
    const L = el('div', { class: 'v7-col' }); const Rc = el('div', { class: 'v7-col' });
    const rights = shuffle(q.pairs.map((p, i) => ({ t: p[1], i })), opts.rnd);
    q.pairs.forEach((p, i) => L.append(el('button', { type: 'button', class: 'lv-option v7-m', lang: 'fr', 'data-pair': i, onClick: (e) => { if (answered || e.currentTarget.disabled) return; L.querySelectorAll('.v7-m').forEach(b => b.classList.remove('sel')); left = i; e.currentTarget.classList.add('sel'); } }, p[0])));
    rights.forEach(r => Rc.append(el('button', { type: 'button', class: 'lv-option v7-m', lang: q.rightLang || 'en', 'data-pair': r.i, onClick: (e) => {
      if (answered || left === null) return;
      const b = e.currentTarget;
      if (r.i === left) { b.disabled = true; b.classList.add('right'); const lb = L.querySelector('[data-pair="' + left + '"]'); lb.disabled = true; lb.classList.remove('sel'); lb.classList.add('right'); left = null; matched += 1; if (matched === q.pairs.length) finish(misses === 0, misses ? misses + ' erreur(s) en route.' : ''); }
      else { misses += 1; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); }
    } }, r.t)));
    wrap.append(el('div', { class: 'v7-match' }, L, Rc));
  }
  wrap.append(fb);
  return wrap;
}


/* ---------- the shared story (Lire chapter N = simple version; Écouter chapter N = the real recording) ---------- */
export function storyCounts(ch, L, R, log = logLoad()) {
  const t = R.texts.find(x => x.id === ch.read); const s = L.sets.find(x => x.id === ch.listen);
  const rd = Object.keys(((log.texts || {})[ch.read] || {}).done || {}).length;
  const ld = Object.keys(((log.sets || {})[ch.listen] || {}).done || {}).length;
  return { rd, rt: t ? t.paragraphs.length : 0, ld, lt: s ? s.segments.length : 0 };
}
/** Story card shown at the top of both Lire and Écouter, with progress from both tabs. */
export function storyCard(story, L, R, here, openHere) {
  const log = logLoad();
  const counts = story.chapters.map(ch => storyCounts(ch, L, R, log));
  const done = counts.reduce((a, c) => a + c.rd + c.ld, 0); const total = counts.reduce((a, c) => a + c.rt + c.lt, 0);
  const other = here === 'lire' ? 'ecouter' : 'lire';
  const goOther = (ch) => { try { sessionStorage.setItem('lpf-open', JSON.stringify({ tab: other, id: other === 'lire' ? ch.read : ch.listen })); } catch { /* ignore */ } location.hash = '#' + other; };
  const line = (icon, label, d, t) => el('div', { class: 'v6-stat-bar' }, el('div', { class: 'v6-stat-label' }, el('span', null, icon + ' ' + label), el('span', null, d + ' / ' + t)), el('div', { class: 'v6-meter', role: 'img', 'aria-label': label + ' : ' + d + ' sur ' + t }, el('span', { style: 'width:' + (t ? Math.round(100 * d / t) : 0) + '%' })));
  return el('section', { class: 'v6-card v7-story', id: 'story-card-' + here, 'data-story-card': here, 'data-story': story.id },
    el('span', { class: 'v6-kicker' }, 'Notre histoire'),
    el('h3', { lang: 'fr' }, story.title), el('p', { class: 'v6-sub' }, story.author + ' · ' + done + ' / ' + total + ' étapes faites (Lire + Écouter)'),
    el('p', { class: 'v6-sub' }, story.blurb),
    ...story.chapters.map((ch, i) => {
      const c = counts[i];
      return el('article', { class: 'v7-chapter', 'data-chapter': ch.n },
        el('b', { lang: 'fr' }, 'Chapitre ' + ch.n + ' · ' + ch.title),
        line('📖', 'Lire (version simple)', c.rd, c.rt), line('🎧', 'Écouter (texte original)', c.ld, c.lt),
        el('div', { class: 'v6-row' },
          el('button', { type: 'button', class: 'v6-btn primary', 'data-story-open': here + '-' + ch.n, onClick: () => openHere(here === 'lire' ? ch.read : ch.listen) }, here === 'lire' ? 'Lire le chapitre ' + ch.n : 'Écouter le chapitre ' + ch.n),
          el('button', { type: 'button', class: 'v6-btn', 'data-story-other': other + '-' + ch.n, onClick: () => goOther(ch) }, here === 'lire' ? 'Puis l’écouter →' : '← Le lire d’abord')));
    }),
    el('p', { class: 'v6-sub v7-credit' }, story.credit));
}
/** A chapter opened from the other tab. */
export function takePendingOpen(tab) {
  try { const p = JSON.parse(sessionStorage.getItem('lpf-open') || 'null'); if (p && p.tab === tab) { sessionStorage.removeItem('lpf-open'); return p.id; } } catch { /* ignore */ }
  return null;
}

/* ---------- credits ---------- */
export async function openCredits() {
  const [L, R] = await Promise.all([loadJson('assets/data/listen.json').catch(() => ({ sets: [] })), loadJson('assets/data/read.json').catch(() => ({ texts: [] }))]);
  const people = new Map();
  L.sets.forEach(s => s.segments.forEach(g => (g.credits || []).forEach(c => { const k = c.by + '|' + c.licence; const p = people.get(k) || { ...c, n: 0 }; p.n += 1; people.set(k, p); })));
  closeCredits();
  const sheet = el('div', { class: 'v6-sheet-backdrop', id: 'v7-credits', onClick: (e) => { if (e.target === sheet) closeCredits(); } },
    el('section', { class: 'v6-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'v7-credits-title' },
      el('header', { class: 'v6-sheet-head' }, el('h2', { id: 'v7-credits-title' }, 'Crédits et licences'), el('button', { type: 'button', class: 'v6-icon-btn', 'aria-label': 'Fermer', id: 'v7-credits-close', onClick: closeCredits }, '✕')),
      el('p', { class: 'v6-sub' }, 'Seuls des contenus sous licence libre sont utilisés. Les audios sont des voix humaines enregistrées par leurs auteurs.'),
      el('section', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Écouter : sources'), el('ul', { class: 'v7-credit-list' }, (L.sources || []).map(s => el('li', null, el('b', null, s.name), ' — ', s.licence, ' · ', el('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.urlLabel || s.url), s.note ? el('span', { class: 'v6-sub' }, ' ' + s.note) : null)))),
      el('section', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Écouter : voix (' + people.size + ')'), el('ul', { class: 'v7-credit-list' }, [...people.values()].sort((a, b) => b.n - a.n).map(p => el('li', null, el('a', { href: p.url, target: '_blank', rel: 'noopener noreferrer' }, p.by), ' — ', p.licence, ' · ', p.n + ' extrait' + (p.n > 1 ? 's' : ''), p.via ? ' · ' + p.via : '')))),
      el('section', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Lire : textes'), el('ul', { class: 'v7-credit-list' }, R.texts.map(t => el('li', null, el('b', null, t.title), ' — ', t.credit, ' · ', t.licence, t.url ? [' · ', el('a', { href: t.url, target: '_blank', rel: 'noopener noreferrer' }, 'source')] : null)))),
      el('p', { class: 'v6-sub' }, 'Modifications : les extraits audio sont découpés et parfois enchaînés (2 à 4 phrases d’une même voix) ; les contes sont des adaptations simplifiées écrites pour l’app à partir des originaux du domaine public.')));
  document.body.append(sheet);
  document.getElementById('v7-credits-close')?.focus();
}
export function closeCredits() { document.getElementById('v7-credits')?.remove(); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeWordSheet(); closeCredits(); } });
