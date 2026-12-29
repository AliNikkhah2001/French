/** Reels tab: vertical short clips with French study tools.
 * Kind A: official YouTube IFrame player only (no downloaded video or caption text).
 * Kind B: Tatoeba human audio + tappable French sentences.
 * Word taps reuse the v7 word sheet. Quiz answers are tap-only.
 */
import { el, store, toast, loadJson } from '../v6/util.js';
import { dicts, tappable, openWordSheet, renderQuestion, recordAnswer } from '../v7/common.js';
import { t } from '../i18n.js';

const DATA_URL = 'assets/data/reels.json';
const PROGRESS_KEY = 'lpf-reels-v1';
const TOPIC_KEY = 'lpf-reels-topic';
let DATA = null;
let ytReady = null;
let activePlayer = null;
let activeAudio = null;

export async function reelsData() {
  if (!DATA) DATA = await loadJson(DATA_URL);
  return DATA;
}

function progress() {
  return store.get(PROGRESS_KEY, { done: {}, lastId: null });
}
function saveProgress(p) { store.set(PROGRESS_KEY, p); }

function topicLabel(id) {
  return t('reels.topic.' + id);
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytReady) return ytReady;
  ytReady = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prev === 'function') prev();
      resolve(window.YT);
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => reject(new Error('youtube-api'));
    document.head.append(s);
    setTimeout(() => { if (!(window.YT && window.YT.Player)) reject(new Error('youtube-timeout')); }, 12000);
  });
  return ytReady;
}

function stopMedia() {
  try { activePlayer?.pauseVideo?.(); } catch { /* player gone */ }
  try { activePlayer?.destroy?.(); } catch { /* player gone */ }
  activePlayer = null;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.removeAttribute('src');
    activeAudio.load();
    activeAudio = null;
  }
}

async function mountYouTube(host, reel, rateRef) {
  host.replaceChildren(el('p', { class: 'reels-audio-title' }, t('reels.loadingPlayer')));
  try {
    const YT = await loadYouTubeApi();
    const node = el('div', { id: 'yt-' + reel.id });
    host.replaceChildren(node);
    await new Promise((resolve) => {
      activePlayer = new YT.Player(node.id, {
        videoId: reel.videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          playsinline: 1,
          cc_lang_pref: 'fr',
          cc_load_policy: 1,
          rel: 0,
          modestbranding: 1,
          start: reel.start || 0,
          end: reel.end || undefined,
          origin: location.origin
        },
        events: {
          onReady: (ev) => {
            try { ev.target.setPlaybackRate(rateRef.value); } catch { /* some embeds lock rate */ }
            try { ev.target.loadModule('captions'); ev.target.setOption('captions', 'track', { languageCode: 'fr' }); } catch { /* captions optional */ }
            resolve();
          },
          onStateChange: (ev) => {
            if (ev.data === YT.PlayerState.ENDED && reel.end) {
              try { ev.target.seekTo(reel.start || 0, true); ev.target.pauseVideo(); } catch { /* ignore */ }
            }
          },
          onError: () => resolve()
        }
      });
    });
  } catch {
    host.replaceChildren(
      el('div', { class: 'reels-audio-bg' },
        el('p', { class: 'reels-audio-title' }, t('reels.youtubeOffline')),
        el('a', { class: 'v6-btn', href: reel.watchUrl, target: '_blank', rel: 'noopener noreferrer' }, t('reels.openYoutube')))
    );
  }
}

function mountAudio(host, reel, rateRef, loopRef) {
  paintPlaceholder(host, reel);
  const playBtn = el('button', { type: 'button', class: 'v6-btn primary reels-yt-play', id: 'reels-audio-play', onClick: async () => {
    try {
      if (!activeAudio) {
        activeAudio = new Audio(reel.audio);
        activeAudio.preload = 'none';
        activeAudio.playbackRate = rateRef.value;
        activeAudio.loop = loopRef.value;
        activeAudio.addEventListener('ended', () => { if (!loopRef.value) playBtn.textContent = t('reels.play'); });
      }
      if (activeAudio.paused) { await activeAudio.play(); playBtn.textContent = t('reels.pause'); }
      else { activeAudio.pause(); playBtn.textContent = t('reels.play'); }
    } catch { toast(t('reels.audioFail')); }
  } }, t('reels.play'));
  host.querySelector('.reels-audio-bg')?.append(playBtn);
}

function glossaryRow(reel) {
  const items = reel.glossary || [];
  if (!items.length) return null;
  return el('div', { class: 'reels-gloss', 'aria-label': t('reels.glossary') },
    items.map((g) => el('button', {
      type: 'button',
      lang: 'fr',
      'data-gloss': g.fr,
      onClick: () => openWordSheet((g.fr || '').split(/\s+/).filter(Boolean).slice(-1)[0] || g.fr, { src: 'reel' })
    }, g.fr)));
}

function subtitleBlock(reel) {
  if (reel.kind !== 'audio' || !reel.sentences?.length) {
    return el('p', { class: 'reels-credit' }, t('reels.youtubeCaptions'));
  }
  return el('div', { class: 'reels-subs', lang: 'fr' },
    reel.sentences.map((s) => el('p', { class: 'reels-sub-line' }, tappable(s.fr, { src: 'reel' }))));
}

function creditLine(reel) {
  const c = (reel.credits || [])[0] || {};
  return el('p', { class: 'reels-credit' },
    t('reels.credit'), ' ',
    c.url ? el('a', { href: c.url, target: '_blank', rel: 'noopener noreferrer' }, c.by || '') : (c.by || ''),
    c.licence ? ' · ' + c.licence : '');
}

function deckWords() {
  const deck = store.get('lpf-deck-v1', {});
  return deck && typeof deck === 'object' ? Object.keys(deck) : [];
}

function markDone(reel, score, total, opts, savedWords = []) {
  const p = progress();
  p.done[reel.id] = { at: Date.now(), score, total };
  p.lastId = reel.id;
  saveProgress(p);
  opts.onActivity?.({
    reelId: reel.id,
    id: reel.id,
    correct: score,
    score,
    total,
    savedWords,
    newWords: savedWords.length,
    topic: reel.topic
  });
  if (typeof opts.onReelComplete === 'function') opts.onReelComplete({ id: reel.id, score, total, topic: reel.topic });
}

function closeQuizSheet() { document.getElementById('reels-quiz-sheet')?.remove(); }

function quizBlock(reel, slide, opts) {
  const wrap = el('div', { class: 'reels-quiz', 'data-quiz': reel.id });
  const done = progress().done[reel.id];
  if (done) {
    wrap.append(el('p', { class: 'reels-done' }, t('reels.quizDone', { n: done.score, total: done.total })));
    return wrap;
  }
  const open = () => {
    closeQuizSheet();
    let i = 0; let right = 0;
    const deckBefore = new Set(deckWords());
    const panel = el('div', { class: 'reels-quiz-panel v6-sheet glass' });
    const sheet = el('div', { class: 'reels-quiz-sheet', id: 'reels-quiz-sheet', onClick: (e) => { if (e.target === sheet) closeQuizSheet(); } }, panel);
    const show = () => {
      const q = reel.qs[i];
      panel.replaceChildren(
        el('header', { class: 'v6-sheet-head' },
          el('p', { class: 'v6-kicker' }, t('reels.quizStep', { n: i + 1, total: reel.qs.length })),
          el('button', { type: 'button', class: 'v6-icon-btn', 'aria-label': t('common.close'), onClick: closeQuizSheet }, '✕')),
        renderQuestion(q, (ok) => {
          recordAnswer('reel:' + reel.id + ':' + q.id, ok, q.type);
          if (ok) right += 1;
          i += 1;
          panel.append(el('button', { type: 'button', class: 'v6-btn primary', 'data-reel-next': reel.id, onClick: () => {
            if (i >= reel.qs.length) {
              const savedWords = deckWords().filter((w) => !deckBefore.has(w));
              markDone(reel, right, reel.qs.length, opts, savedWords);
              panel.replaceChildren(el('p', { class: 'reels-done' }, t('reels.quizDone', { n: right, total: reel.qs.length })),
                el('button', { type: 'button', class: 'v6-btn primary', onClick: () => { closeQuizSheet(); wrap.replaceChildren(el('p', { class: 'reels-done' }, t('reels.quizDone', { n: right, total: reel.qs.length }))); } }, t('common.finish')));
            } else show();
          } }, i >= reel.qs.length ? t('common.finish') : t('common.next')));
        })
      );
    };
    document.body.append(sheet);
    show();
  };
  wrap.append(el('button', { type: 'button', class: 'v6-btn primary', 'data-reel-quiz': reel.id, onClick: open }, t('reels.startQuiz')));
  return wrap;
}

async function activateSlide(slide, reel, opts) {
  stopMedia();
  const stage = slide.querySelector('.reels-stage');
  const rateRef = { value: store.get('lpf-reels-rate', 1) };
  const loopRef = { value: Boolean(store.get('lpf-reels-loop', false)) };
  if (reel.kind === 'youtube') {
    paintPlaceholder(stage, reel);
    const play = el('button', { type: 'button', class: 'v6-btn primary reels-yt-play', 'data-yt-play': reel.id, onClick: () => mountYouTube(stage, reel, rateRef) }, t('reels.play'));
    stage.append(play);
  } else mountAudio(stage, reel, rateRef, loopRef);
  const rateBtn = slide.querySelector('[data-reels-rate]');
  const loopBtn = slide.querySelector('[data-reels-loop]');
  if (rateBtn) rateBtn.textContent = rateRef.value + '×';
  if (loopBtn) loopBtn.setAttribute('aria-pressed', String(loopRef.value));
}

function sideControls(reel) {
  const rateBtn = el('button', { type: 'button', 'data-reels-rate': reel.id, 'aria-label': t('reels.speed'), onClick: () => {
    const cur = store.get('lpf-reels-rate', 1);
    const next = cur === 1 ? 0.75 : cur === 0.75 ? 1.25 : 1;
    store.set('lpf-reels-rate', next);
    rateBtn.textContent = next + '×';
    try { activePlayer?.setPlaybackRate?.(next); } catch { /* ignore */ }
    if (activeAudio) activeAudio.playbackRate = next;
  } }, (store.get('lpf-reels-rate', 1)) + '×');
  const loopBtn = el('button', { type: 'button', 'data-reels-loop': reel.id, 'aria-label': t('reels.loop'), 'aria-pressed': String(Boolean(store.get('lpf-reels-loop', false))), onClick: () => {
    const next = !store.get('lpf-reels-loop', false);
    store.set('lpf-reels-loop', next);
    loopBtn.setAttribute('aria-pressed', String(next));
    if (activeAudio) activeAudio.loop = next;
  } }, '↻');
  const ccBtn = el('button', { type: 'button', 'data-reels-cc': reel.id, 'aria-label': t('reels.cc'), onClick: () => {
    const box = document.querySelector('.reels-slide[data-reel="' + reel.id + '"] .reels-subs, .reels-slide[data-reel="' + reel.id + '"] .reels-credit');
    box?.scrollIntoView({ block: 'nearest' });
    toast(reel.kind === 'youtube' ? t('reels.youtubeCaptions') : t('reels.ccOn'));
  } }, 'CC');
  return el('div', { class: 'reels-side' }, ccBtn, rateBtn, loopBtn);
}

function paintPlaceholder(stage, reel) {
  if (reel.kind === 'audio') {
    stage.replaceChildren(el('div', { class: 'reels-audio-bg' },
      el('div', { class: 'reels-emoji', 'aria-hidden': 'true' }, reel.emoji || '🎧'),
      el('p', { class: 'reels-audio-title', lang: 'fr' }, reel.title)));
    return;
  }
  stage.replaceChildren(el('div', { class: 'reels-audio-bg' },
    el('img', { src: 'https://i.ytimg.com/vi/' + reel.videoId + '/hqdefault.jpg', alt: '', width: '480', height: '360' }),
    el('p', { class: 'reels-audio-title', lang: 'fr' }, reel.title)));
}

function slideNode(reel, opts) {
  const slide = el('article', { class: 'reels-slide', 'data-reel': reel.id, 'data-kind': reel.kind, 'data-topic': reel.topic });
  const stage = el('div', { class: 'reels-stage' });
  paintPlaceholder(stage, reel);
  const meta = el('div', { class: 'reels-meta' },
    el('div', { class: 'reels-kicker' },
      el('span', { class: 'reels-badge' }, reel.level),
      el('span', { class: 'reels-badge' }, topicLabel(reel.topic)),
      el('span', { class: 'v6-sub' }, reel.kind === 'youtube' ? t('reels.kindYoutube') : t('reels.kindAudio'))),
    el('h3', { class: 'reels-title', lang: 'fr' }, reel.title),
    subtitleBlock(reel),
    glossaryRow(reel),
    creditLine(reel),
    quizBlock(reel, slide, opts));
  slide.append(stage, sideControls(reel), meta);
  return slide;
}

export async function mountReels(container, opts = {}) {
  container.replaceChildren(el('p', { class: 'v6-sub' }, t('common.loading')));
  let data;
  try {
    data = await reelsData();
    await dicts();
  } catch {
    container.replaceChildren(el('p', { class: 'v6-sub' }, t('reels.loadFail')));
    return;
  }
  const topic = store.get(TOPIC_KEY, 'all');
  const list = data.reels.filter((r) => topic === 'all' || r.topic === topic);
  const chips = el('div', { class: 'reels-chips', role: 'tablist', 'aria-label': t('reels.topics') },
    ['all', ...data.topics].map((id) => el('button', {
      type: 'button',
      class: 'reels-chip glass-chip' + (topic === id ? ' on' : ''),
      'data-topic': id,
      'aria-pressed': String(topic === id),
      onClick: () => { store.set(TOPIC_KEY, id); mountReels(container, opts); }
    }, id === 'all' ? t('reels.topicAll') : topicLabel(id))));

  const feed = el('div', { class: 'reels-feed', id: 'reels-feed', tabindex: '0', 'aria-label': t('reels.feed') });
  if (!list.length) feed.append(el('p', { class: 'reels-empty' }, t('reels.empty')));
  list.forEach((reel) => feed.append(slideNode(reel, opts)));

  container.replaceChildren(
    el('div', { class: 'reels-toolbar' },
      el('header', { class: 'v6-head' },
        el('span', { class: 'v6-kicker' }, t('nav.reels')),
        el('h2', null, t('reels.title')),
        el('p', { class: 'v6-sub' }, t('reels.intro', { n: data.reels.length }))),
      chips),
    feed
  );

  const slides = [...feed.querySelectorAll('.reels-slide')];
  const byId = new Map(list.map((r) => [r.id, r]));
  let currentId = null;
  const io = new IntersectionObserver((entries) => {
    const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!vis) return;
    const id = vis.target.dataset.reel;
    if (id === currentId) return;
    currentId = id;
    const reel = byId.get(id);
    if (reel) activateSlide(vis.target, reel, opts);
  }, { root: feed, threshold: 0.65 });
  slides.forEach((s) => io.observe(s));
  if (slides[0]) activateSlide(slides[0], list[0], opts);

  feed.addEventListener('scroll', () => {
    const mid = feed.scrollTop + feed.clientHeight / 2;
    const hit = slides.find((s) => mid >= s.offsetTop && mid < s.offsetTop + s.offsetHeight);
    if (!hit || hit.dataset.reel === currentId) return;
    currentId = hit.dataset.reel;
    const reel = byId.get(currentId);
    if (reel) activateSlide(hit, reel, opts);
  }, { passive: true });
  feed.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const idx = Math.max(0, list.findIndex((r) => r.id === currentId));
    const next = e.key === 'ArrowDown' ? Math.min(list.length - 1, idx + 1) : Math.max(0, idx - 1);
    slides[next]?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

export function unmountReels() { stopMedia(); }
