/** Écouter — listening practice with real human recordings (Tatoeba CC BY / CC BY-SA / CC0, LibriVox public domain).
 * One segment at a time: play (auto-pause at the end of the segment), replay, 0.5× / 1× / 2×, a tap-only question,
 * then the transcript with every word tappable. English or mixed segments are shown but never quizzed. */
import { el, store, toast, loadJson } from '../v6/util.js';
import { dicts, tappable, renderQuestion, recordAnswer, toReview, logLoad, logSave, openCredits, storyCard, takePendingOpen } from './common.js';

let L = null;
const SPEEDS = [0.5, 1, 2];
const TIER_KEY = 'lpf-listen-tier';
export async function listenData() { if (!L) L = await loadJson('assets/data/listen.json'); return L; }
const mins = (s) => Math.max(1, Math.round(s / 60));

export async function mountEcouter(container, opts = {}) {
  container.replaceChildren(el('p', { class: 'v6-sub' }, 'Chargement…'));
  let data;
  let RD = { texts: [], stories: [] };
  try { data = await listenData(); await dicts(); RD = await loadJson('assets/data/read.json').catch(() => RD); } catch { container.replaceChildren(el('p', { class: 'v6-sub' }, 'Les audios n’ont pas pu être chargés.')); return; }
  const log = logLoad();
  const due = toReview('seg:');
  const segIndex = new Map(); data.sets.forEach(s => s.segments.forEach((g, i) => segIndex.set(g.id, { set: s, i })));
  const dueSegs = due.map(k => segIndex.get(k.slice(4))).filter(Boolean);
  const tier = store.get(TIER_KEY, 1);
  const tierBtn = (t, label) => el('button', { type: 'button', class: 'v6-seg' + (tier === t ? ' on' : ''), 'aria-pressed': String(tier === t), 'data-tier': t, onClick: () => { store.set(TIER_KEY, t); mountEcouter(container, opts); } }, label);
  const levels = ['A1', 'A2', 'B1'];
  const open = (id) => { const s = data.sets.find(x => x.id === id); if (s) startSession(s, container, opts); };
  const stories = (RD.stories || []).map(st => storyCard(st, data, RD, 'ecouter', open));
  container.replaceChildren(
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, 'Écouter'), el('h2', null, 'Compréhension orale'), el('p', { class: 'v6-sub' }, 'De vraies voix, un extrait à la fois. Écoutez, répondez, puis lisez la transcription.')),
    el('section', { class: 'v6-card' }, el('span', { class: 'v6-kicker' }, 'Niveau des questions'), el('div', { class: 'v6-segs', id: 'ecouter-tier' }, tierBtn(1, '1 · facile'), tierBtn(2, '2 · moyen'), tierBtn(3, '3 · difficile'))),
    dueSegs.length ? el('section', { class: 'v6-card', id: 'ecouter-review' }, el('b', null, '🔁 À réécouter (' + dueSegs.length + ')'), el('p', { class: 'v6-sub' }, 'Les extraits manqués reviennent ici, espacés dans le temps.'), el('button', { type: 'button', class: 'v6-btn primary', onClick: () => startSession({ title: 'À réécouter', segments: dueSegs.slice(0, 8).map(x => x.set.segments[x.i]), review: true }, container, opts) }, 'Réécouter')) : null,
    ...stories,
    el('h3', { class: 'v7-free' }, 'Pratique libre'),
    ...levels.filter(lv => data.sets.some(s => s.level === lv && !s.story)).map(lv => el('section', { class: 'v6-list' }, el('span', { class: 'v6-kicker' }, 'Niveau ' + lv),
      ...data.sets.filter(s => s.level === lv && !s.story).map(s => {
        const st = (log.sets || {})[s.id] || {};
        const doneN = Object.keys(st.done || {}).length;
        const secs = s.segments.reduce((a, g) => a + (g.dur || 0), 0);
        return el('article', { class: 'v6-card v7-set', 'data-set': s.id },
          el('div', null, el('h3', null, s.title), el('p', { class: 'v6-sub' }, s.segments.length + ' extraits · ' + mins(secs) + ' min · ' + s.source), s.desc ? el('p', { class: 'v6-sub' }, s.desc) : null),
          el('div', { class: 'v6-row' }, el('div', { class: 'v6-meter', role: 'img', 'aria-label': doneN + ' sur ' + s.segments.length }, el('span', { style: 'width:' + Math.round(100 * doneN / s.segments.length) + '%' })),
            el('button', { type: 'button', class: 'v6-btn primary', 'data-open-set': s.id, onClick: () => startSession(s, container, opts) }, doneN && doneN < s.segments.length ? 'Reprendre' : 'Écouter')));
      }))),
    el('section', { class: 'v6-card', id: 'ecouter-duolingo' }, el('span', { class: 'v6-kicker' }, 'À écouter à la source'),
      el('b', null, 'Duolingo French Podcast'),
      el('p', { class: 'v6-sub' }, 'Histoires vraies en français facile, avec un narrateur en anglais. Contenu Duolingo (tous droits réservés) : il s’écoute sur leur site, pas dans l’app.'),
      el('a', { class: 'v6-btn', href: 'https://podcast.duolingo.com/french', target: '_blank', rel: 'noopener noreferrer' }, 'Ouvrir le podcast ↗')),
    el('button', { type: 'button', class: 'v6-btn', id: 'ecouter-credits', onClick: openCredits }, 'Crédits et licences'));
  const pend = takePendingOpen('ecouter'); if (pend) open(pend);
}

function startSession(set, container, opts) {
  const tier = store.get(TIER_KEY, 1);
  const log = logLoad();
  const st = set.review ? { done: {} } : ((log.sets || {})[set.id] || { pos: 0, done: {} });
  let i = set.review ? 0 : Math.min(st.pos || 0, set.segments.length - 1);
  if (!set.review && Object.keys(st.done || {}).length >= set.segments.length) i = 0;
  let rate = store.get('lpf-listen-rate', 1);
  const audio = new Audio(); audio.preload = 'auto'; audio.preservesPitch = true;
  let started = 0;
  const close = () => { audio.pause(); audio.src = ''; document.getElementById('lv-stepper')?.remove(); document.documentElement.classList.remove('lv-open'); mountEcouter(container, opts); };
  const save = () => { if (set.review) return; const l = logLoad(); l.sets = l.sets || {}; l.sets[set.id] = { pos: i, done: st.done || {} }; logSave(l); };
  const fill = el('span', { class: 'lv-fill' });
  const counter = el('span', { class: 'lv-counter' });
  const body = el('div', { class: 'lv-body' });
  const back = el('button', { type: 'button', class: 'v6-btn', id: 'lv-back' }, '← Retour');
  const next = el('button', { type: 'button', class: 'v6-btn primary', id: 'lv-next' }, 'Continuer');
  const root = el('div', { id: 'lv-stepper', class: 'lv-stepper v7-player-screen', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Écouter : ' + set.title, 'data-set': set.id || 'review' },
    el('div', { class: 'lv-top' }, el('button', { type: 'button', class: 'lv-close', 'aria-label': 'Fermer', onClick: close }, '✕'), el('div', { class: 'lv-bar' }, fill), counter),
    body, el('div', { class: 'lv-foot' }, back, next));
  document.body.append(root); document.documentElement.classList.add('lv-open');
  back.addEventListener('click', () => { if (i > 0) { i -= 1; draw(); } });
  next.addEventListener('click', () => { if (i < set.segments.length - 1) { i += 1; save(); draw(); } else { save(); finish(); } });

  function finish() {
    audio.pause();
    const l = logLoad(); l.secs = (l.secs || 0) + Math.round((Date.now() - started) / 1000); logSave(l);
    body.replaceChildren(el('div', { class: 'lv-card center' }, el('div', { class: 'lv-big', 'aria-hidden': 'true' }, '🎧'), el('h2', null, 'Bravo !'), el('p', null, set.segments.length + ' extraits écoutés.'), el('p', { class: 'v6-sub' }, 'Les extraits manqués reviendront dans « À réécouter ».')));
    back.hidden = true; next.textContent = 'Terminer'; next.onclick = null; next.replaceWith(next.cloneNode(true)); root.querySelector('#lv-next').addEventListener('click', close);
  }

  function draw() {
    const g = set.segments[i];
    started = started || Date.now();
    fill.style.width = Math.round(100 * i / set.segments.length) + '%';
    counter.textContent = (i + 1) + ' / ' + set.segments.length;
    back.disabled = i === 0;
    audio.pause(); audio.src = g.audio; audio.playbackRate = rate;
    let plays = 0;
    const playBtn = el('button', { type: 'button', class: 'v6-btn primary v7-play', id: 'v7-play', 'aria-label': 'Écouter l’extrait' }, '▶︎ Écouter');
    const replay = el('button', { type: 'button', class: 'v6-btn', id: 'v7-replay', disabled: true }, '↺ Rejouer');
    const status = el('p', { class: 'v6-sub', id: 'v7-status', 'aria-live': 'polite' }, (g.dur ? g.dur.toFixed(1) + ' s' : '') + ' · ' + g.voice);
    const speedBox = el('div', { class: 'v6-segs v7-speeds', role: 'group', 'aria-label': 'Vitesse' }, SPEEDS.map(s => el('button', { type: 'button', class: 'v6-seg' + (s === rate ? ' on' : ''), 'aria-pressed': String(s === rate), 'data-speed': s, onClick: (e) => { rate = s; store.set('lpf-listen-rate', s); audio.playbackRate = s; speedBox.querySelectorAll('.v6-seg').forEach(b => { const on = Number(b.dataset.speed) === s; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); } }, s === 0.5 ? '0,5×' : s + '×')));
    const play = () => { audio.currentTime = 0; audio.playbackRate = rate; audio.play().then(() => { plays += 1; status.textContent = 'Lecture… (écoute ' + plays + ')'; }).catch(() => { status.textContent = 'Lecture impossible (fichier audio).'; }); };
    audio.onended = () => { status.textContent = 'Pause automatique — fin de l’extrait.'; playBtn.textContent = '▶︎ Réécouter'; replay.disabled = false; };
    playBtn.addEventListener('click', play); replay.addEventListener('click', play);
    const reveal = el('div', { class: 'v7-reveal', id: 'v7-reveal' });
    const showTranscript = () => {
      reveal.replaceChildren(el('section', { class: 'v6-card v7-transcript' }, el('span', { class: 'v6-kicker' }, 'Transcription — touchez un mot'),
        ...g.sentences.map(s => el('div', { class: 'v7-sent' + (s.lang && s.lang !== 'fr' ? ' v7-en' : '') }, s.lang && s.lang !== 'fr' ? [el('span', { class: 'v7-lang' }, 'English — pas pratiqué'), el('p', { lang: 'en' }, s.fr)] : el('p', null, tappable(s.fr, { src: 'ecoute' })),
          s.en ? el('details', { class: 'v7-tr' }, el('summary', null, 'Traduction'), el('p', { lang: 'en' }, s.en)) : null)),
        el('p', { class: 'v6-sub v7-credit' }, 'Voix : ', ...(g.credits || []).flatMap((c, k) => [k ? ', ' : '', el('a', { href: c.url, target: '_blank', rel: 'noopener noreferrer' }, c.by), ' (' + c.licence + ')']), g.via ? ' · ' + g.via : '')));
    };
    const fr = g.lang === 'fr';
    const pool = fr ? (g.qs || []) : [];
    let qs = pool.filter(q => q.tier === tier);
    if (!qs.length) qs = pool.filter(q => q.tier < tier).sort((a, b) => b.tier - a.tier);
    if (!qs.length) qs = pool.slice().sort((a, b) => a.tier - b.tier);
    qs = qs.slice(0, 1);
    const qBox = el('div', { class: 'v7-qs' });
    let left = qs.length;
    qs.forEach(q => qBox.append(renderQuestion(q, (ok) => {
      recordAnswer('seg:' + g.id, ok, 'listen');
      left -= 1; if (left <= 0) { st.done = st.done || {}; st.done[g.id] = ok ? 1 : 0; save(); showTranscript(); }
    })));
    if (!qs.length) showTranscript();
    body.replaceChildren(el('div', { class: 'lv-card v7-seg', 'data-seg': g.id, 'data-lang': g.lang },
      el('header', { class: 'lv-head' }, el('span', { class: 'v6-kicker' }, set.title + ' · ' + (g.level || set.level || '')), el('h2', null, fr ? 'Écoutez l’extrait' : 'Passage en anglais (non pratiqué)')),
      el('div', { class: 'v6-card v7-player' }, el('div', { class: 'v6-row' }, playBtn, replay), speedBox, status),
      fr && qs.length ? el('p', { class: 'v6-sub' }, 'Lisez la question, écoutez autant de fois que nécessaire, puis touchez une réponse.') : null,
      qBox, reveal, !qs.length && fr ? null : el('button', { type: 'button', class: 'v6-btn small', id: 'v7-show-transcript', onClick: (e) => { e.currentTarget.remove(); showTranscript(); } }, 'Voir la transcription sans répondre')));
    body.scrollTop = 0;
  }
  draw();
}
