/** Reels tab: vertical short clips with French study tools.
 * Kind A: official YouTube IFrame player only (no downloaded video or caption text).
 * Kind B: Tatoeba human audio + tappable French sentences.
 * Word taps reuse the v7 word sheet. Quiz answers are tap-only.
 */
import { el, store, toast, loadJson } from '../v6/util.js';
import { dicts, lookup, tappable, openWordSheet, renderQuestion, recordAnswer } from '../v7/common.js';
import { deckLoad } from '../v6/mots.js';
import { settings as appSettings } from '../course/engine.js';
import { isRtlText } from '../mots/cards.js';
import { t } from '../i18n.js';
import { parseVtt, cueAt, wordsOf, adaptiveSort, seriesMark, seriesLoad } from './expand.js';
import { loadReelsSettings, saveReelsSettings, presetOf, SUB_PRESETS } from './settings.js';
import {
  youtubeReelsEnabled, sessionYoutubeBlocked, markYoutubeBlocked, clearYoutubeBlocked,
  visibleReels, visibleSeries, nextPlayableReel, youtubeWatchUrl, watchYouTubePlayback,
  YT_PLAY_TIMEOUT_MS, YT_EMBED_HOST
} from './youtube-guard.js';
import {
  pickPracticeWords, spokenFromReel, indexCefr, knownLemmas, finishedUnitLemmas,
  buildQuestions, cueAtTime, buildCheckpoints, checkpointDue, clipBounds
} from './practice.js';
import { startSpeechAttempt } from '../course/speech-session.js';
import { speechMatch } from '../course/speech-check.js';

const DATA_URL = 'assets/data/reels.json';
const PROGRESS_KEY = 'lpf-reels-v1';
const TOPIC_KEY = 'lpf-reels-topic';
let DATA = null;
let CEFR = new Map();
let UNITS = { units: [], lemmas: {} };
let ytReady = null;
let activePlayer = null;
let activeAudio = null;
let activeVideo = null;
let cueTimer = null;
let ytWatch = null;
const LISTEN_KEY = 'lpf-reels-listen-first';
const ADAPT_KEY = 'lpf-reels-adaptive';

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

function playTimeoutMs() {
  const n = Number(globalThis.__LPF_YT_TIMEOUT_MS);
  return Number.isFinite(n) && n > 0 ? n : YT_PLAY_TIMEOUT_MS;
}

function catalogOf(data) {
  const showYoutube = youtubeReelsEnabled(appSettings());
  const preferLocal = sessionYoutubeBlocked();
  return {
    ...data,
    reels: visibleReels(data.reels, { showYoutube, preferLocal }),
    series: visibleSeries(data.series || [], data.reels, { showYoutube, preferLocal })
  };
}

function hidePracticeChrome(slide) {
  if (!slide) return;
  slide.classList.add('reels-yt-blocked');
  ['.reels-word-card', '.reels-caption', '#reels-practice-actions', '.reels-segs'].forEach((sel) => {
    const node = slide.querySelector(sel);
    if (node) node.hidden = true;
  });
}

function restorePracticeChrome(slide) {
  if (!slide) return;
  slide.classList.remove('reels-yt-blocked');
  ['.reels-word-card', '.reels-caption', '#reels-practice-actions', '.reels-segs'].forEach((sel) => {
    const node = slide.querySelector(sel);
    if (node) node.hidden = false;
  });
}

function paintBlockedCard(stage, reel, slide, handlers = {}) {
  hidePracticeChrome(slide);
  try { ytWatch?.cancel?.(); } catch { /* ignore */ }
  ytWatch = null;
  try { activePlayer?.pauseVideo?.(); } catch { /* player gone */ }
  try { activePlayer?.destroy?.(); } catch { /* player gone */ }
  activePlayer = null;
  const card = el('div', {
    class: 'reels-blocked glass',
    id: 'reels-blocked',
    role: 'alertdialog',
    'aria-labelledby': 'reels-blocked-title',
    'aria-describedby': 'reels-blocked-body'
  },
    el('h2', { id: 'reels-blocked-title' }, t('reels.blockedTitle')),
    el('p', { id: 'reels-blocked-body' }, t('reels.blockedBody')),
    el('div', { class: 'reels-blocked-actions' },
      el('button', { type: 'button', class: 'v6-btn primary', id: 'reels-next-reel', onClick: () => handlers.onNext?.() }, t('reels.nextReel')),
      el('a', { class: 'v6-btn', id: 'reels-open-youtube', href: youtubeWatchUrl(reel), target: '_blank', rel: 'noopener noreferrer' }, t('reels.openYoutube')),
      el('button', { type: 'button', class: 'v6-btn', id: 'reels-retry-youtube', onClick: () => handlers.onRetry?.() }, t('reels.retry'))
    )
  );
  stage.replaceChildren(card);
}

function stopMedia() {
  try { ytWatch?.cancel?.(); } catch { /* ignore */ }
  ytWatch = null;
  try { activePlayer?.pauseVideo?.(); } catch { /* player gone */ }
  try { activePlayer?.destroy?.(); } catch { /* player gone */ }
  activePlayer = null;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.removeAttribute('src');
    activeAudio.load();
    activeAudio = null;
  }
  if (cueTimer) { clearInterval(cueTimer); cueTimer = null; }
  if (activeVideo) {
    activeVideo.pause();
    activeVideo.removeAttribute('src');
    activeVideo.load();
    activeVideo = null;
  }
}

async function mountYouTube(host, reel, rateRef, slide, handlers = {}) {
  if (sessionYoutubeBlocked() && !handlers.force) {
    paintBlockedCard(host, reel, slide, handlers);
    return;
  }
  host.replaceChildren(el('p', { class: 'reels-audio-title' }, t('reels.loadingPlayer')));
  try {
    const YT = await loadYouTubeApi();
    const node = el('div', { id: 'yt-' + reel.id });
    const poster = posterSrc(reel);
    host.replaceChildren(...[
      poster ? el('img', { class: 'reels-hero-img', src: poster, alt: '' }) : null,
      node
    ].filter(Boolean));
    await new Promise((resolve) => {
      let settled = false;
      const done = () => { if (!settled) { settled = true; resolve(); } };
      const blocked = () => {
        markYoutubeBlocked();
        paintBlockedCard(host, reel, slide, handlers);
        done();
      };
      activePlayer = new YT.Player(node.id, {
        videoId: reel.videoId,
        host: YT_EMBED_HOST,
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
            applyYoutubeCaptions(ev.target);
            ytWatch = watchYouTubePlayback(ev.target, {
              timeoutMs: playTimeoutMs(),
              onPlaying: () => done(),
              onBlocked: blocked
            });
            done();
          },
          onStateChange: (ev) => {
            ytWatch?.onStateChange?.(ev.data);
            if (ev.data === YT.PlayerState.ENDED && reel.end) {
              try { ev.target.seekTo(reel.start || 0, true); ev.target.pauseVideo(); } catch { /* ignore */ }
            }
          },
          onError: (ev) => { if (ytWatch) ytWatch.onError(ev); else blocked(); }
        }
      });
      setTimeout(() => { if (!settled) blocked(); }, 12000);
    });
  } catch {
    markYoutubeBlocked();
    paintBlockedCard(host, reel, slide, handlers);
  }
}

function mountAudio(host, reel, rateRef, loopRef) {
  paintPlaceholder(host, reel);
  const toggle = async () => {
    try {
      if (!activeAudio) {
        activeAudio = new Audio(reel.audio);
        activeAudio.preload = 'none';
        activeAudio.playbackRate = rateRef.value;
        activeAudio.loop = loopRef.value;
      }
      if (activeAudio.paused) await activeAudio.play();
      else activeAudio.pause();
    } catch { toast(t('reels.audioFail')); }
  };
  host.addEventListener('click', toggle);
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
  if (reel.kind === 'youtube') {
    return el('div', { class: 'reels-subs', lang: 'fr' },
      el('p', { class: 'reels-sub-kind' }, t('reels.subsYoutube')),
      el('p', { class: 'reels-credit' }, t('reels.youtubeCaptions')));
  }
  if (reel.kind === 'audio' && reel.track?.length) {
    return el('div', { class: 'reels-subs', lang: 'fr', 'data-sentences': reel.id },
      el('p', { class: 'reels-sub-kind' }, t('reels.subsOwn')),
      el('p', { class: 'reels-sub-line' }, tappable(reel.track[0].fr, { src: 'reel' })));
  }
  if (reel.kind === 'video') {
    return el('div', { class: 'reels-subs reels-karaoke', 'data-karaoke': reel.id, lang: 'fr' }, t('reels.subsWait'));
  }
  if (!reel.sentences?.length) return null;
  return el('div', { class: 'reels-subs', lang: 'fr', 'data-sentences': reel.id },
    el('p', { class: 'reels-sub-line' }, tappable(reel.sentences[0].fr, { src: 'reel' })));
}

function karaokeLine(text, video) {
  return el('p', { class: 'reels-sub-line' }, wordsOf(text).map((part) => {
    if (/^\s+$/.test(part) || !part) return part;
    return el('button', { type: 'button', class: 'v7-w reels-k-word', 'data-w': part, onClick: (e) => {
      e.stopPropagation();
      try { video?.pause(); } catch { /* ignore */ }
      openWordSheet(part.replace(/[^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ'-]/g, ''), { src: 'reel' });
    } }, part);
  }));
}

async function mountVideo(stage, reel, slide) {
  const poster = posterSrc(reel);
  stage.replaceChildren(el('button', {
    type: 'button',
    class: 'reels-video-hit',
    'aria-label': t('reels.play'),
    onClick: async () => {
      const video = el('video', { playsinline: true, preload: 'metadata', controls: false, poster });
      video.src = reel.video;
      video.setAttribute('playsinline', '');
      activeVideo = video;
      stage.replaceChildren(video);
      video.playbackRate = store.get('lpf-reels-rate', 1);
      video.addEventListener('click', async () => {
        try { if (video.paused) await video.play(); else video.pause(); }
        catch { toast(t('reels.audioFail')); }
      });
      try { await video.play(); } catch { toast(t('reels.audioFail')); }
    }
  }, poster ? el('img', { src: poster, alt: '' }) : null));
  let cues = [];
  try { cues = parseVtt(await (await fetch(reel.vtt)).text()); } catch { cues = []; }
  slide._cues = cues;
  slide.dispatchEvent(new Event('reels-cues'));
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

async function activateSlide(slide, reel, opts, handlers = {}) {
  stopMedia();
  restorePracticeChrome(slide);
  const stage = slide.querySelector('.reels-stage');
  const rateRef = { value: store.get('lpf-reels-rate', 1) };
  const loopRef = { value: Boolean(store.get('lpf-reels-loop', false)) };
  if (reel.kind === 'youtube') {
    paintPlaceholder(stage, reel);
    if (slide.classList.contains('reels-player')) await mountYouTube(stage, reel, rateRef, slide, handlers);
    else {
      const play = el('button', { type: 'button', class: 'v6-btn primary reels-yt-play', 'data-yt-play': reel.id, onClick: () => mountYouTube(stage, reel, rateRef, slide, handlers) }, t('reels.play'));
      stage.append(play);
    }
  } else if (reel.kind === 'video') await mountVideo(stage, reel, slide);
  else mountAudio(stage, reel, rateRef, loopRef);
  if (reel.series) seriesMark(reel.series, reel.id);
  const rateBtn = slide.querySelector('[data-reels-rate]');
  const loopBtn = slide.querySelector('[data-reels-loop]');
  if (rateBtn) rateBtn.textContent = rateRef.value + '×';
  if (loopBtn) loopBtn.setAttribute('aria-pressed', String(loopRef.value));
}

function currentWord(reel) {
  const on = document.querySelector('.reels-player .reels-k-word.on, .reels-player .v7-w');
  if (on) return (on.dataset.w || on.textContent || '').replace(/[^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ'-]/g, '');
  const g = (reel.glossary || [])[0];
  return g ? (g.fr || '').split(/\s+/).filter(Boolean).slice(-1)[0] : '';
}

function sideControls(reel) {
  const rateBtn = el('button', { type: 'button', class: 'glass-round', 'data-reels-rate': reel.id, 'aria-label': t('reels.speed'), onClick: () => {
    const cur = store.get('lpf-reels-rate', 1);
    const next = cur === 1 ? 0.75 : cur === 0.75 ? 1.25 : 1;
    store.set('lpf-reels-rate', next);
    rateBtn.textContent = next + '×';
    try { activePlayer?.setPlaybackRate?.(next); } catch { /* ignore */ }
    if (activeAudio) activeAudio.playbackRate = next;
    if (activeVideo) activeVideo.playbackRate = next;
  } }, (store.get('lpf-reels-rate', 1)) + '×');
  const loopBtn = el('button', { type: 'button', class: 'glass-round', 'data-reels-loop': reel.id, 'aria-label': t('reels.loop'), 'aria-pressed': String(Boolean(store.get('lpf-reels-loop', false))), onClick: () => {
    const next = !store.get('lpf-reels-loop', false);
    store.set('lpf-reels-loop', next);
    loopBtn.setAttribute('aria-pressed', String(next));
    if (activeAudio) activeAudio.loop = next;
    if (activeVideo) activeVideo.loop = next;
  } }, '↻');
  const ccBtn = el('button', { type: 'button', class: 'glass-round', 'data-reels-cc': reel.id, 'aria-label': t('reels.cc'), 'aria-pressed': 'true', onClick: () => {
    const box = document.querySelector('.reels-player .reels-subs');
    if (reel.kind === 'youtube') { toast(t('reels.youtubeCaptions')); return; }
    const on = ccBtn.getAttribute('aria-pressed') !== 'true';
    ccBtn.setAttribute('aria-pressed', String(on));
    if (box) box.hidden = !on;
  } }, 'CC');
  const saveBtn = el('button', { type: 'button', class: 'glass-round', 'data-reels-save': reel.id, 'aria-label': t('reels.saveWord'), onClick: () => {
    const word = currentWord(reel);
    if (word) openWordSheet(word, { src: 'reel' });
  } }, '＋');
  const glossBtn = el('button', { type: 'button', class: 'glass-round', 'data-reels-translate': reel.id, 'aria-label': t('reels.translate'), onClick: () => {
    const box = document.querySelector('.reels-player .reels-translate');
    if (box) box.hidden = !box.hidden;
  } }, 'EN');
  const kids = [ccBtn, rateBtn, loopBtn, saveBtn, glossBtn];
  if (reel.kind === 'video' || reel.kind === 'audio') {
    kids.push(el('button', { type: 'button', class: 'glass-round', 'data-reels-repeat': reel.id, 'aria-label': t('reels.repeat') }, t('reels.repeatShort')));
  }
  return el('div', { class: 'reels-side' }, kids);
}

function posterSrc(reel) {
  if (reel.poster) return reel.poster;
  if (reel.kind === 'youtube' && reel.videoId) return 'https://i.ytimg.com/vi/' + reel.videoId + '/hqdefault.jpg';
  return '';
}

function heroSrc(reel) {
  if (reel?.kind === 'youtube' && reel.topic) return 'assets/media/reels/posters/' + reel.topic + '.jpg';
  return posterSrc(reel);
}

function paintPlaceholder(stage, reel) {
  const src = posterSrc(reel);
  stage.replaceChildren(el('div', { class: 'reels-audio-bg' },
    src ? el('img', { src, alt: '', width: '480', height: '720' }) : null,
    el('p', { class: 'reels-audio-title', lang: 'fr' }, reel.title)));
}

function seriesEpisodes(data, seriesId) {
  const series = (data.series || []).find((s) => s.id === seriesId);
  if (series?.reelIds?.length) {
    return series.reelIds.map((id) => data.reels.find((r) => r.id === id)).filter(Boolean);
  }
  return data.reels.filter((r) => r.series === seriesId).sort((a, b) => (a.episode || 0) - (b.episode || 0));
}

function nextEpisode(data, series) {
  const eps = seriesEpisodes(data, series.id);
  const done = seriesLoad().done[series.id] || {};
  if (sessionYoutubeBlocked()) {
    const local = eps.find((r) => r.kind !== 'youtube' && !done[r.id]) || eps.find((r) => r.kind !== 'youtube');
    if (local) return local;
  }
  return eps.find((r) => !done[r.id]) || eps[0];
}

function upNextLine(data, series) {
  const eps = seriesEpisodes(data, series.id);
  const next = nextEpisode(data, series);
  return t('reels.upNextLine', { n: next?.episode || 1, total: eps.length || 1 });
}

function posterButton(reel, onOpen) {
  return el('button', {
    type: 'button',
    class: 'reels-poster',
    'data-reel': reel.id,
    'data-kind': reel.kind,
    'data-topic': reel.topic,
    'aria-label': reel.title,
    onClick: () => onOpen(reel)
  },
    el('img', { src: posterSrc(reel), alt: '', width: '240', height: '320' }),
    el('span', { class: 'reels-poster-shade' },
      el('span', { class: 'reels-poster-title', lang: 'fr' }, reel.title)));
}

function rail(title, reels, onOpen, onMore) {
  if (!reels.length) return null;
  return el('section', { class: 'reels-rail-wrap' },
    el('button', { type: 'button', class: 'reels-rail-title', onClick: onMore || (() => {}) }, title + ' ›'),
    el('div', { class: 'reels-rail' }, reels.map((reel) => posterButton(reel, onOpen))));
}

function lookupWord(word) {
  const clean = String(word || '').replace(/[^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ'-]/g, '');
  if (!clean) return null;
  return lookup(clean) || lookup(clean.split(/[-'’]/)[0]) || null;
}

function lemmaLine(word, label) {
  const hit = lookupWord(word);
  const raw = label || word;
  if (!hit) return { shown: raw, meta: '', en: '' };
  const e = hit.e || {};
  const noun = e.p === 'nom' && e.g;
  const shown = noun
    ? ((/^[aeiouyhâéèêîôœ]/i.test(hit.lemma) ? 'l’' : e.g === 'f' ? 'la ' : 'le ') + hit.lemma)
    : raw;
  const meta = noun
    ? ((e.g === 'f' ? 'une ' : 'un ') + hit.lemma + ' (' + e.g + ')')
    : (hit.lemma && hit.lemma.toLowerCase() !== String(word).toLowerCase() ? hit.lemma : '');
  return { shown, meta, en: e.en || '' };
}

function marksTarget(token, target) {
  const a = String(token || '').toLowerCase().replace(/[^a-zà-öø-ÿœæ'-]/gi, '');
  const b = String(target || '').toLowerCase().replace(/[^a-zà-öø-ÿœæ'-]/gi, '');
  if (!a || !b) return false;
  return a === b || b.split(/[-'’]/).includes(a) || a.includes(b) || b.includes(a);
}

function icon(kind) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'reels-ico');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.8');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  const d = {
    person: 'M12 12a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM5.5 19.2c.8-3 3.3-4.6 6.5-4.6s5.7 1.6 6.5 4.6',
    back: 'M14.5 5.5 8 12l6.5 6.5',
    share: 'M12 4v10M8.5 7.5 12 4l3.5 3.5M6 13.5V19h12v-5.5'
  }[kind];
  path.setAttribute('d', d || '');
  svg.append(path);
  return svg;
}

function seriesMeta(series, reel) {
  return [series?.place, topicLabel(series?.topic || reel?.topic), reel?.level].filter(Boolean).join(' · ');
}

function hostLine(series, reel) {
  return [series?.host || reel?.channel || reel?.voice, series?.place].filter(Boolean).join(' · ');
}

function learnerKnown() {
  return knownLemmas({
    deck: store.get('lpf-deck-v1', {}),
    srs: store.get('lpf-srs-v2', {}),
    finished: finishedUnitLemmas(UNITS, store.get('lpf-course-v4', { done: {} }))
  });
}

function practiceWords(reel) {
  const picked = pickPracticeWords(spokenFromReel(reel), { reel, cefr: CEFR, known: learnerKnown() });
  if (picked.length) {
    return picked.map((w) => ({
      fr: w.fr,
      lemma: w.lemma,
      en: w.en || '',
      label: w.sentence || w.fr,
      sentence: w.sentence || '',
      start: w.start,
      end: w.end
    }));
  }
  return (reel.glossary || []).map((g) => {
    const raw = (g.fr || '').replace(/^(un|une|le|la|les|des|l’|l')\s+/i, '').trim();
    return { fr: raw || g.fr, en: g.en || '', label: g.fr, sentence: '' };
  }).filter((w) => w.fr);
}

function pauseMedia() {
  try { activePlayer?.pauseVideo?.(); } catch { /* player gone */ }
  try { activeAudio?.pause(); } catch { /* ignore */ }
  try { activeVideo?.pause(); } catch { /* ignore */ }
}

function playMedia() {
  try { activePlayer?.playVideo?.(); } catch { /* player gone */ }
  try { activeAudio?.play?.(); } catch { /* ignore */ }
  try { activeVideo?.play?.(); } catch { /* ignore */ }
}

function mediaTime(reel) {
  const forced = document.querySelector('.reels-player')?._testTime;
  if (forced != null) return forced;
  try {
    if (reel.kind === 'youtube' && activePlayer?.getCurrentTime) {
      const now = activePlayer.getCurrentTime() || 0;
      return now < (reel.start || 0) ? (reel.start || 0) : now;
    }
  } catch { /* player gone */ }
  if (activeAudio) return activeAudio.currentTime || 0;
  if (activeVideo) return activeVideo.currentTime || 0;
  return reel.kind === 'youtube' ? (reel.start || 0) : 0;
}

let reelSettings = null;
let translationState = 'idle';

function currentReelSettings() {
  if (!reelSettings) reelSettings = loadReelsSettings();
  return reelSettings;
}

function applyYoutubeCaptions(player = activePlayer) {
  const prefs = currentReelSettings();
  if (!player) return;
  try {
    if (!prefs.youtubeCc) {
      player.unloadModule?.('captions');
      player.setOption?.('captions', 'track', {});
      return;
    }
    player.loadModule?.('captions');
    const track = { languageCode: 'fr' };
    if (prefs.showEn) track.translationLanguage = 'en';
    player.setOption?.('captions', 'track', track);
    translationState = prefs.showEn ? 'youtube' : 'idle';
  } catch {
    translationState = prefs.showEn ? 'missing' : 'idle';
  }
}

function applySubtitleChrome(player) {
  const prefs = currentReelSettings();
  const preset = presetOf(prefs);
  const size = { s: '.92rem', m: '1.08rem', l: '1.28rem', xl: '1.48rem' }[prefs.size] || '1.08rem';
  player.style.setProperty('--reels-sub-size', size);
  player.style.setProperty('--reels-sub-color', preset.color);
  player.style.setProperty('--reels-sub-bg', preset.background);
  player.style.setProperty('--reels-sub-nudge', prefs.nudge + 'px');
  const caption = player.querySelector('.reels-caption');
  if (caption) caption.hidden = !prefs.showFr;
}

function cueLineText(cue, reel) {
  if (!cue) return '';
  if (reel.kind === 'youtube') return cue.context || cue.fr || '';
  return cue.fr || cue.text || '';
}

function activeCue(reel, slide) {
  const time = mediaTime(reel);
  const pick = (cues) => cueAtTime(cues, time) || (cues || []).find((cue) => cue.start >= time) || (cues || [])[0] || null;
  if (reel.kind === 'audio' && reel.track?.length) return pick(reel.track);
  if (reel.kind === 'youtube') return pick(reel.cues);
  if (reel.kind === 'video') return cueAt(slide?._cues || [], time) || (slide?._cues || [])[0] || null;
  return null;
}

function karaokeWords(cue, time) {
  if (!cue) return [];
  if (Array.isArray(cue.words) && cue.words.length) {
    return cue.words.map((row) => ({
      w: row.w,
      on: time >= row.start && time < row.end
    }));
  }
  const text = cue.fr || cue.text || cue.context || '';
  const parts = wordsOf(text).filter((part) => part && !/^\s+$/.test(part));
  if (!parts.length) return [];
  const start = Number(cue.start) || 0;
  const end = Number(cue.end) || start + 1;
  const span = Math.max(0.2, end - start);
  const idx = Math.min(parts.length - 1, Math.max(0, Math.floor(((time - start) / span) * parts.length)));
  return parts.map((w, i) => ({ w, on: i === idx }));
}

function glossForWord(word, reel) {
  const clean = String(word || '').replace(/[^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ'-]/g, '');
  const folded = clean.toLowerCase();
  const glossHit = (reel.glossary || []).find((g) => {
    const bag = String(g.fr || '').toLowerCase();
    const words = bag.split(/\s+/).filter((part) => part.length > 2 && !/^(les|des|une|aux)$/.test(part));
    return bag === folded || words.includes(folded) || words.slice(-1)[0] === folded;
  });
  if (glossHit?.en) return { text: glossHit.en, note: t('reels.glossFromGlossary'), lang: 'en' };
  const hit = lookupWord(clean);
  const lemma = hit?.lemma || folded;
  const deck = deckLoad() || {};
  const entry = deck[lemma] || deck[clean] || deck[folded];
  if (entry?.back && !(entry.rtl || isRtlText(entry.back))) {
    return { text: entry.back, note: t('reels.glossFromDeck'), lang: 'en' };
  }
  if (appSettings().persianGloss && entry?.back && (entry.rtl || isRtlText(entry.back))) {
    return { text: entry.back, note: t('reels.glossFromPersian'), lang: 'fa', dir: 'rtl' };
  }
  if (hit?.e?.en) return { text: hit.e.en, note: '', lang: 'en' };
  if (glossHit?.en === '') return { text: t('reels.glossMissing'), note: '', lang: 'en' };
  return { text: t('reels.glossMissing'), note: '', lang: 'en' };
}

function showGlossPop(player, word, reel) {
  const pop = player.querySelector('#reels-gloss-pop');
  if (!pop) return;
  const gloss = glossForWord(word, reel);
  const hit = lookupWord(word);
  const lemma = hit?.lemma || String(word || '').toLowerCase();
  const deck = deckLoad() || {};
  const add = el('button', {
    type: 'button',
    class: 'reels-set-btn',
    id: 'reels-add-word',
    onClick: () => {
      const next = deckLoad() || {};
      if (!next[lemma]) next[lemma] = { at: Date.now(), src: 'reel' };
      store.set('lpf-deck-v1', next);
      add.textContent = t('reels.wordAdded');
      add.disabled = true;
    }
  }, deck[lemma] ? t('words.inDeckDone') : t('reels.addWord'));
  if (deck[lemma]) add.disabled = true;
  pop.hidden = false;
  pop.replaceChildren(...[
    el('p', { lang: 'fr' }, word),
    el('p', { lang: gloss.lang, dir: gloss.dir || 'ltr' }, gloss.text),
    gloss.note ? el('p', { class: 'reels-sub-note' }, gloss.note) : null,
    add
  ].filter(Boolean));
}

function cueKaraokeLine(text, cue, time, player, reel) {
  const words = karaokeWords({ ...cue, fr: text }, time);
  return el('p', { class: 'reels-sub-line' }, words.flatMap((row, i) => {
    const btn = el('button', {
      type: 'button',
      class: 'v7-w reels-k-word' + (row.on ? ' on' : ''),
      'data-w': row.w,
      onClick: (e) => {
        e.stopPropagation();
        showGlossPop(player, row.w, reel);
      },
      onMouseEnter: () => {
        if (window.matchMedia('(hover: hover)').matches) showGlossPop(player, row.w, reel);
      }
    }, row.w);
    return i ? [' ', btn] : [btn];
  }));
}

function paintSyncedSubs(subs, reel, item) {
  if (!subs) return;
  const player = subs.closest('.reels-player');
  const prefs = currentReelSettings();
  const time = mediaTime(reel);
  const cue = activeCue(reel, player) || (item?.sentence ? { fr: item.sentence, en: item.en || '' } : null);
  subs.hidden = !prefs.showFr;
  subs.className = 'reels-subs';
  const kind = reel.kind === 'youtube' ? t('reels.subsYoutube') : t('reels.subsOwn');
  const text = window.__longSub || cueLineText(cue, reel) || item?.sentence || item?.fr || '';
  const kids = [el('p', { class: 'reels-sub-kind' }, kind)];
  if (text && player) kids.push(cueKaraokeLine(text, cue || { fr: text, start: time, end: time + 1 }, time, player, reel));
  else kids.push(el('p', { class: 'reels-credit' }, t('reels.youtubeCaptions')));
  if (prefs.showEn) {
    if (cue?.en) kids.push(el('p', { class: 'reels-sub-en', lang: 'en' }, cue.en));
    else if (reel.kind === 'youtube' && translationState === 'missing') kids.push(el('p', { class: 'reels-sub-note' }, t('reels.translationMissing')));
    else if (reel.kind === 'youtube') kids.push(el('p', { class: 'reels-sub-note' }, t('reels.translationYoutube')));
    else kids.push(el('p', { class: 'reels-sub-note' }, t('reels.translationMissing')));
  }
  subs.replaceChildren(...kids);
  if (item?.fr) {
    subs.querySelectorAll('.v7-w').forEach((btn) => btn.classList.toggle('target', marksTarget(btn.dataset.w, item.fr)));
  }
}

function settingsSheet(player, reel) {
  const sheet = el('div', { class: 'reels-settings', id: 'reels-settings', hidden: true });
  const card = el('div', { class: 'reels-settings-card glass', role: 'dialog', 'aria-label': t('reels.playerSettings') });
  const paint = () => {
    const prefs = currentReelSettings();
    const row = (label, buttons) => el('div', null, el('p', { class: 'reels-sub-note' }, label), el('div', { class: 'reels-settings-row' }, buttons));
    const choice = (label, pressed, onClick) => el('button', { type: 'button', 'aria-pressed': String(pressed), onClick }, label);
    card.replaceChildren(
      el('h2', null, t('reels.playerSettings')),
      row(t('reels.subShow'), [
        choice(t('reels.subShow'), prefs.showFr, () => { reelSettings = saveReelsSettings({ ...prefs, showFr: true }); refresh(); }),
        choice(t('reels.subHide'), !prefs.showFr, () => { reelSettings = saveReelsSettings({ ...prefs, showFr: false }); refresh(); })
      ]),
      row(t('reels.subSize'), ['s', 'm', 'l', 'xl'].map((size) => choice(t('reels.subSize' + size.toUpperCase()), prefs.size === size, () => {
        reelSettings = saveReelsSettings({ ...prefs, size }); refresh();
      }))),
      row(t('reels.subColour'), Object.keys(SUB_PRESETS).map((id) => choice(t('reels.preset.' + id), prefs.preset === id, () => {
        reelSettings = saveReelsSettings({ ...prefs, preset: id }); refresh();
      }))),
      row(t('reels.subEnglish'), [
        choice(t('reels.subEnglishOn'), prefs.showEn, () => { reelSettings = saveReelsSettings({ ...prefs, showEn: true }); refresh(); }),
        choice(t('reels.subEnglishOff'), !prefs.showEn, () => { reelSettings = saveReelsSettings({ ...prefs, showEn: false }); refresh(); })
      ]),
      row(t('reels.subNudge'), [0, 12, 24, 36].map((nudge) => choice(String(nudge), prefs.nudge === nudge, () => {
        reelSettings = saveReelsSettings({ ...prefs, nudge }); refresh();
      }))),
      reel.kind === 'youtube' ? row(t('reels.youtubeCc'), [
        choice(t('reels.youtubeCcOn'), prefs.youtubeCc, () => { reelSettings = saveReelsSettings({ ...prefs, youtubeCc: true }); refresh(); }),
        choice(t('reels.youtubeCcOff'), !prefs.youtubeCc, () => { reelSettings = saveReelsSettings({ ...prefs, youtubeCc: false }); refresh(); })
      ]) : null,
      row(t('reels.checkpointDensity'), [
        choice(t('reels.checkpointOff'), !prefs.checkpoints || prefs.density === 0, () => { reelSettings = saveReelsSettings({ ...prefs, checkpoints: false, density: 0 }); refresh(); }),
        ...[5, 8, 10, 20].map((density) => choice(t('reels.checkpointEvery', { n: density }), prefs.checkpoints && prefs.density === density, () => {
          reelSettings = saveReelsSettings({ ...prefs, checkpoints: true, density }); refresh();
        }))
      ]),
      el('button', { type: 'button', class: 'reels-set-btn', id: 'reels-settings-close', onClick: () => { sheet.hidden = true; } }, t('common.close'))
    );
  };
  const refresh = () => {
    applySubtitleChrome(player);
    applyYoutubeCaptions();
    paint();
    const subs = player.querySelector('.reels-subs');
    if (subs) paintSyncedSubs(subs, reel, null);
  };
  paint();
  sheet.append(card);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.hidden = true; });
  return sheet;
}

function saveLemma(word) {
  const hit = lookup(word);
  const lemma = hit ? hit.lemma : word;
  const deck = store.get('lpf-deck-v1', {});
  if (!deck[lemma]) {
    deck[lemma] = { at: Date.now(), src: 'reel' };
    store.set('lpf-deck-v1', deck);
  }
  return lemma;
}

function durationLabel(reel) {
  if (reel.kind === 'youtube' && reel.end > reel.start) {
    const s = Math.round(reel.end - reel.start);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  if (reel.dur) {
    const s = Math.round(reel.dur);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  return reel.level || '';
}

function playerNode(reel, data, opts, onBack) {
  const slide = el('article', { class: 'reels-slide reels-player', 'data-reel': reel.id, 'data-kind': reel.kind, 'data-topic': reel.topic });
  const stage = el('div', { class: 'reels-stage' });
  paintPlaceholder(stage, reel);
  const prefs = currentReelSettings();
  const checkpoints = prefs.checkpoints ? buildCheckpoints(reel, { interval: prefs.density || 8, cues: reel.kind === 'video' ? slide._cues : null }) : [];
  const segs = el('div', { class: 'reels-segs', 'aria-hidden': 'true' }, (checkpoints.length ? checkpoints : [0]).map(() => el('i')));
  const card = el('div', { class: 'reels-word-card glass', id: 'reels-word-card' });
  const subs = subtitleBlock(reel);
  const actions = el('div', { class: 'reels-practice-actions', id: 'reels-practice-actions' });
  const answered = new Set();
  const skipped = new Set();
  const missed = [];
  const deckBefore = new Set(deckWords());
  let right = 0;
  let asking = null;
  let finished = false;
  let lastTime = mediaTime(reel);
  let resumeTimer = null;

  const paintSegs = () => {
    [...segs.children].forEach((node, i) => node.classList.toggle('on', i < answered.size + skipped.size));
  };
  const paintLiveWord = () => {
    if (asking || finished) return;
    card.classList.remove('is-quiz');
    const cue = activeCue(reel, slide);
    const word = cue?.lemma || cue?.fr || practiceWords(reel)[0]?.fr || reel.title;
    const info = lemmaLine(word, word);
    card.replaceChildren(...[
      el('strong', { lang: 'fr' }, info.shown),
      info.meta ? el('span', null, '[' + info.meta + ']') : null
    ].filter(Boolean));
    paintSyncedSubs(subs, reel, cue);
    actions.replaceChildren();
    paintSegs();
  };
  const finishClip = () => {
    if (finished) return;
    finished = true;
    pauseMedia();
    const total = answered.size;
    const savedWords = deckWords().filter((w) => !deckBefore.has(w));
    const p = progress();
    p.missed = p.missed || {};
    p.missed[reel.id] = missed;
    saveProgress(p);
    markDone(reel, right, total, opts, savedWords);
    card.classList.remove('is-quiz');
    card.replaceChildren(el('strong', null, t('reels.quizDone', { n: right, total })));
    actions.replaceChildren(el('button', { type: 'button', class: 'reels-meaning', id: 'reels-finish', onClick: onBack }, t('common.finish')));
  };
  const openCheckpoint = (point) => {
    asking = point;
    pauseMedia();
    card.classList.add('is-quiz');
    card.replaceChildren(renderQuestion(point.question, (ok) => {
      recordAnswer('reel:' + reel.id + ':' + point.question.id, ok, point.question.type);
      answered.add(point.id);
      if (ok) right += 1;
      else missed.push(point.question.why || point.id);
      paintSegs();
      const beat = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 900;
      resumeTimer = setTimeout(() => {
        asking = null;
        if (!slide.isConnected) return;
        paintLiveWord();
        playMedia();
      }, beat);
    }));
    card.querySelectorAll('.lv-option, .v6-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.lv-option').forEach((other) => other.classList.remove('sel'));
        btn.classList.add('sel');
      });
    });
    actions.replaceChildren();
  };
  const tick = () => {
    if (!slide.isConnected || asking || finished || slide.classList.contains('reels-yt-blocked')) return;
    const time = mediaTime(reel);
    const bounds = clipBounds(reel);
    const due = checkpointDue(checkpoints, time, { answered, skipped }, lastTime);
    lastTime = time;
    paintSyncedSubs(subs, reel, activeCue(reel, slide));
    paintLiveWord();
    if (due) openCheckpoint(due);
    else if (bounds.end && time >= bounds.end - 0.2 && time > bounds.start + 0.4) finishClip();
  };
  const glossPop = el('div', { class: 'reels-gloss-pop glass', id: 'reels-gloss-pop', hidden: true, role: 'status' });
  const settings = settingsSheet(slide, reel);
  slide.append(
    segs,
    el('button', { type: 'button', class: 'glass-round reels-close', 'aria-label': t('common.close'), onClick: onBack }, '✕'),
    el('button', {
      type: 'button',
      class: 'glass-round reels-player-tools',
      id: 'reels-player-settings',
      'aria-label': t('reels.playerSettings'),
      onClick: () => { settings.hidden = false; }
    }, '⚙'),
    stage,
    card,
    el('div', { class: 'reels-caption' }, subs),
    glossPop,
    actions,
    settings
  );
  applySubtitleChrome(slide);
  slide.dataset.practice = '1';
  slide.addEventListener('reels-cues', () => {
    if (reel.kind === 'video' && slide._cues?.length && currentReelSettings().checkpoints) {
      checkpoints.splice(0, checkpoints.length, ...buildCheckpoints(reel, { interval: currentReelSettings().density || 8, cues: slide._cues }));
    }
    paintLiveWord();
  });
  if (cueTimer) clearInterval(cueTimer);
  cueTimer = setInterval(tick, 200);
  try {
    if (localStorage.getItem('lpf-test') === '1') {
      slide._reelsTest = {
        seek(time) {
          try { activePlayer?.seekTo?.(time, true); } catch { /* ignore */ }
          if (activeAudio) activeAudio.currentTime = time;
          if (activeVideo) activeVideo.currentTime = time;
          slide._testTime = time;
          lastTime = Math.max(0, time - 0.3);
          tick();
        },
        checkpoints: () => checkpoints.map((point) => ({ id: point.id, at: point.at }))
      };
    }
  } catch { /* storage blocked */ }
  queueMicrotask(paintLiveWord);
  return slide;
}

function showPlayer(container, data, reel, opts, back) {
  stopMedia();
  document.body.classList.add('reels-player-open');
  document.body.classList.remove('reels-browse', 'reels-series-open');
  const view = catalogOf(data);
  const playable = view.reels.find((item) => item.id === reel.id) || reel;
  const slide = playerNode(playable, view, opts, () => {
    stopMedia();
    document.body.classList.remove('reels-player-open');
    back();
  });
  const handlers = {
    onNext: () => {
      const next = nextPlayableReel(data.reels, playable.id, {
        showYoutube: youtubeReelsEnabled(appSettings()),
        preferLocal: sessionYoutubeBlocked() || playable.kind === 'youtube'
      });
      if (next && next.id !== playable.id) showPlayer(container, data, next, opts, back);
      else back();
    },
    onRetry: () => {
      clearYoutubeBlocked();
      handlers.force = true;
      restorePracticeChrome(slide);
      activateSlide(slide, playable, opts, handlers);
    }
  };
  container.replaceChildren(slide);
  activateSlide(slide, playable, opts, handlers);
}

function shareSeries(series) {
  return async () => {
    const url = location.href;
    try { if (navigator.share) await navigator.share({ title: series.title, url }); else { await navigator.clipboard.writeText(url); toast(t('reels.shared')); } } catch { /* share cancelled */ }
  };
}

function showSeries(container, data, series, opts) {
  stopMedia();
  document.body.classList.add('reels-browse', 'reels-series-open');
  document.body.classList.remove('reels-player-open');
  data = catalogOf(data);
  const eps = seriesEpisodes(data, series.id);
  const next = nextEpisode(data, series);
  const open = (reel) => showPlayer(container, data, reel, opts, () => showSeries(container, data, series, opts));
  const similar = (data.series || []).filter((s) => s.id !== series.id).flatMap((s) => seriesEpisodes(data, s.id).slice(0, 1)).slice(0, 6);
  const tags = [...new Set([topicLabel(series.topic), series.place, ...eps.map((reel) => reel.level), ...eps.slice(0, 4).flatMap((reel) => (reel.glossary || []).slice(0, 1).map((g) => g.fr))].filter(Boolean))];
  const play = () => open(next || eps[0]);
  container.replaceChildren(el('div', { class: 'reels-home reels-series-page', id: 'reels-series-page', 'data-series': series.id },
    el('div', { class: 'reels-series-hero' },
      el('img', { class: 'reels-hero-img', src: heroSrc(next || eps[0]), alt: '' }),
      el('div', { class: 'reels-topbar' },
        el('button', { type: 'button', class: 'glass-round', 'aria-label': t('reels.back'), onClick: () => mountReels(container, opts) }, icon('back')),
        el('button', { type: 'button', class: 'glass-round', 'aria-label': t('reels.more'), onClick: () => toast(series.title) }, '…')),
      el('div', { class: 'reels-hero-copy reels-series-copy' },
        el('h2', { lang: 'fr' }, series.title),
        el('p', { class: 'reels-meta-line' }, hostLine(series, next || eps[0])),
        el('p', { class: 'reels-desc' }, t('reels.seriesDesc', { title: series.title, n: eps.length })),
        el('div', { class: 'reels-hero-actions' },
          el('button', { type: 'button', class: 'ui-play', id: 'reels-lecture', onClick: play }, '▶ ' + t('reels.playSeries')),
          el('button', { type: 'button', class: 'glass-round', 'aria-label': t('reels.share'), onClick: shareSeries(series) }, icon('share'))))),
    el('div', { class: 'reels-sticky glass', hidden: true },
      el('button', { type: 'button', class: 'ui-play', onClick: play }, '▶ ' + t('reels.playSeries')),
      el('button', { type: 'button', class: 'glass-round', 'aria-label': t('reels.share'), onClick: shareSeries(series) }, icon('share'))),
    el('section', { class: 'reels-rail-wrap' },
      el('h3', null, t('reels.episodes')),
      el('div', { class: 'reels-rail reels-episode-rail' }, eps.map((reel) => el('button', {
        type: 'button', class: 'reels-episode-card', 'data-reel': reel.id, onClick: () => open(reel)
      },
        el('img', { src: posterSrc(reel), alt: '' }),
        el('span', { class: 'reels-ep-kicker' }, t('reels.episodeN', { n: reel.episode || 1 })),
        el('b', { lang: 'fr' }, reel.title),
        el('small', null, durationLabel(reel)))))),
    rail(t('reels.moreLike'), similar, (reel) => {
      const other = (data.series || []).find((s) => s.id === reel.series);
      if (other) showSeries(container, data, other, opts);
      else open(reel);
    }),
    el('section', { class: 'reels-about' },
      el('h3', null, t('reels.about')),
      el('div', { class: 'reels-tags' }, tags.map((tag) => el('span', { class: 'reels-tag' }, tag)))),
    series.place ? el('div', { class: 'reels-filmed' }, el('span', null, t('reels.filmedIn')), el('b', null, series.place + ' ›')) : null));
  const page = container.querySelector('#reels-series-page');
  const sticky = page?.querySelector('.reels-sticky');
  page?.addEventListener('scroll', () => { if (sticky) sticky.hidden = page.scrollTop < 240; });
}

function showHome(container, data, opts) {
  stopMedia();
  document.body.classList.add('reels-browse');
  document.body.classList.remove('reels-player-open', 'reels-series-open');
  data = catalogOf(data);
  const topic = store.get(TOPIC_KEY, 'all');
  let list = data.reels.filter((r) => topic === 'all' || r.topic === topic);
  if (store.get(ADAPT_KEY, true)) list = adaptiveSort(list);
  if (sessionYoutubeBlocked()) list = visibleReels(list, { preferLocal: true });
  const series = (data.series || []).filter((s) => topic === 'all' || s.topic === topic);
  const featured = series.find((s) => s.id === 'serie-cafe') || series[0] || { id: '', title: t('reels.title'), topic: 'culture' };
  const heroReel = featured.id ? nextEpisode(data, featured) : list[0];
  const open = (reel) => showPlayer(container, data, reel, opts, () => showHome(container, data, opts));
  const recent = [...data.reels].slice(-8).reverse();
  const picks = data.reels.filter((r) => r.kind === 'youtube' || r.kind === 'video' || r.kind === 'audio').slice(0, 8);

  const heroes = [...series].sort((a, b) => (a.id === 'serie-cafe' ? -1 : b.id === 'serie-cafe' ? 1 : 0)).slice(0, 5);
  let heroIndex = 0;
  const heroHost = el('div', { class: 'reels-hero-carousel', id: 'reels-hero' });
  const paintHero = () => {
    const s = heroes[heroIndex] || featured;
    const reel = s.id ? nextEpisode(data, s) : heroReel;
    heroHost.replaceChildren(el('article', { class: 'reels-hero' },
      el('img', { class: 'reels-hero-img', src: heroSrc(reel), alt: '' }),
      el('div', { class: 'reels-topbar' },
        el('img', { class: 'reels-logo', src: 'assets/logo.svg', alt: '', width: '36', height: '36' }),
        el('button', { type: 'button', class: 'glass-round', id: 'reels-profile', 'aria-label': t('app.settings'), onClick: () => document.getElementById('settings-button')?.click() }, icon('person'))),
      el('div', { class: 'reels-hero-copy' },
        el('p', { class: 'reels-upnext glass' }, s.id ? upNextLine(data, s) : t('reels.title')),
        el('h2', { lang: 'fr' }, s.title || reel.title),
        el('p', { class: 'reels-meta-line' }, seriesMeta(s, reel)),
        el('button', { type: 'button', class: 'ui-play', id: 'reels-lecture', onClick: () => open(reel) }, '▶ ' + t('reels.lecture')),
        el('div', { class: 'reels-dots' }, heroes.map((_, i) => el('button', { type: 'button', class: i === heroIndex ? 'on' : '', 'aria-label': t('reels.heroN', { n: i + 1 }), onClick: () => { heroIndex = i; paintHero(); } }))))));
  };
  paintHero();
  const selections = series.filter((s) => seriesEpisodes(data, s.id).length >= 3);
  const home = el('div', { class: 'reels-home', id: 'reels-home' },
    heroHost,
    rail(t('reels.railRecent'), recent, open),
    rail(t('reels.railPicks'), picks, open),
    el('section', { class: 'reels-rail-wrap' },
      el('h3', { class: 'reels-rail-title' }, t('reels.railSelection')),
      el('div', { class: 'reels-rail reels-feature-rail' }, selections.map((s) => {
        const eps = seriesEpisodes(data, s.id);
        const reel = eps[0];
        return el('button', { type: 'button', class: 'reels-feature', 'data-series': s.id, onClick: () => showSeries(container, data, s, opts) },
          el('img', { src: heroSrc(reel), alt: '' }),
          el('span', { class: 'reels-feature-copy' },
            el('span', { class: 'reels-upnext glass' }, t('reels.episodesN', { n: eps.length })),
            el('strong', { lang: 'fr' }, s.title),
            el('small', null, seriesMeta(s, reel))));
      }))),
    ...series.map((s) => {
      const eps = seriesEpisodes(data, s.id);
      return el('section', { class: 'reels-rail-wrap', id: s.id === series[0]?.id ? 'reels-series' : null },
        el('button', { type: 'button', class: 'reels-rail-title', 'data-series': s.id, onClick: () => showSeries(container, data, s, opts) }, s.title + ' ›'),
        el('div', { class: 'reels-rail' }, eps.map((reel) => posterButton(reel, open))));
    }),
    el('div', { class: 'reels-feed', id: 'reels-feed', hidden: true }, list.map((reel) => posterButton(reel, open)))
  );
  container.replaceChildren(home);
}

export async function mountReels(container, opts = {}) {
  container.replaceChildren(el('p', { class: 'v6-sub' }, t('common.loading')));
  let data;
  try {
    data = await reelsData();
    await dicts();
    try { CEFR = indexCefr(await loadJson('assets/data/cefr-packs.json')); } catch { CEFR = new Map(); }
    try { UNITS = await loadJson('assets/data/unit-lemmas.json'); } catch { UNITS = { units: [], lemmas: {} }; }
  } catch {
    container.replaceChildren(el('p', { class: 'v6-sub' }, t('reels.loadFail')));
    return;
  }
  const view = catalogOf(data);
  if (!view.reels.length) {
    container.replaceChildren(el('p', { class: 'v6-sub' }, t('reels.empty')));
    return;
  }
  showHome(container, data, opts);
}

export function continueWatching() {
  const last = seriesLoad().last;
  return last;
}

export function unmountReels() {
  stopMedia();
  document.body.classList.remove('reels-browse', 'reels-player-open', 'reels-series-open');
}
