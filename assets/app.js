import { escapeHtml, inlineMarkdown, parseLesson } from './content-parser.js';
import { dateFromKey, localDateKey, normalizeFrench } from './analytics-utils.js';
import { FRENCH_VOICE_HINT, frenchVoices, speakFrench } from './speech.js';
import { dueMistakes, lessonCompleted, lessonUnlocked, recordMistake, recordMistakeSuccess } from './progress-rules.js';
import * as pdfjsLib from './vendor/pdfjs/pdf.mjs';

const ACTIVITY_KEY = 'atelier-activity-v1';
const MISTAKES_KEY = 'atelier-mistakes-v1';
const FREQUENCY_KEY = 'atelier-frequency-known-v1';
const WORDLIST_KEY = 'atelier-wordlist-v1';
const LAST_KEY = 'atelier-last-lesson';
const UNLOCK_KEY = 'atelier-unlocked-lessons';
const PATH_KEY = 'atelier-active-path';
const FULL_LIBRARY_KEY = 'atelier-full-library';
const CUSTOM_PACKS_KEY = 'atelier-custom-packs-v1';
const DEFAULT_PATH_ID = 'classe-a1-1';
const PRIMARY_PATH_IDS = new Set(['classe-a1-1', 'cahier-classe', 'semestre-a1', 'edito-a1-companion', 'mes-devoirs', 'suite-a1-a2']);
const isPrimaryPath = id => PRIMARY_PATH_IDS.has(id);
const state = {
  manifest: null,
  analytics: null,
  paths: null,
  type: 'all',
  search: '',
  selected: null,
  lesson: null,
  activeTab: null,
  wordType: 'all',
  cardIndex: 0,
  cardRevealed: false,
  entityType: 'all',
  entitySearch: '',
  view: 'home',
  wordlistFilter: 'all',
  reviewFilter: 'due',
  reviewIndex: 0,
  reviewRevealed: false,
  installEvent: null,
  showFullLibrary: false
};

const $ = id => document.getElementById(id);
const titleCase = value => String(value || '').replace(/\b\w/g, letter => letter.toUpperCase());
const normalize = value => String(value || '')
  .replace(/[’‘‛]/g, "'")
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .trim();

function looseAnswer(value) {
  return normalize(value)
    .replace(/\s+([.,!?;:…])/g, '$1')
    .replace(/[.,!?;:…]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
const percent = (value, total) => total ? Math.min(100, Math.round(value / total * 100)) : 0;
const shuffle = array => {
  const copy = [...array];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const pick = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[pick]] = [copy[pick], copy[index]];
  }
  return copy;
};
const encodePath = value => value.split('/').map(encodeURIComponent).join('/');

// Robust base for GitHub Pages project sites (e.g. /French/) and local dev
const SITE_BASE = new URL('..', import.meta.url);
function siteFetch(path) {
  const clean = String(path).replace(/^\.?\//, '');
  const url = new URL(clean, SITE_BASE);
  return fetch(url, { cache: 'no-store' });
}

function externalUrl(value) {
  try {
    const parsed = new URL(value);
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
  } catch {
    return '';
  }
}

function readRoute() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw || raw === 'home') return { view: 'home', slug: null, tab: null };
  if (raw === 'dashboard') return { view: 'dashboard', slug: null, tab: null };
  if (raw === 'wordlist') return { view: 'wordlist', slug: null, tab: null };
  if (raw === 'review') return { view: 'review', slug: null, tab: null };
  if (raw === 'library') return { view: 'library', slug: null, tab: null };
  if (raw === 'practice') return { view: 'practice', slug: null, tab: null };
  if (raw === 'phonetics') return { view: 'phonetics', slug: null, tab: null };
  if (raw === 'credits') return { view: 'credits', slug: null, tab: null };
  if (raw === 'mistakes') return { view: 'mistakes', slug: null, tab: null };
  const params = new URLSearchParams(raw);
  return {
    view: params.get('view') || 'lesson',
    slug: params.get('lesson'),
    tab: params.get('tab'),
    wordlistFilter: params.get('wl'),
    reviewFilter: params.get('rv'),
    file: params.get('file')
  };
}

function replaceRoute(updates = {}) {
  const current = readRoute();
  const params = new URLSearchParams();
  const view = updates.view ?? current.view ?? 'lesson';
  if (view !== 'lesson') params.set('view', view);
  const slug = updates.slug ?? current.slug;
  const tab = updates.tab ?? current.tab;
  if (view === 'lesson' && slug) params.set('lesson', slug);
  if (view === 'lesson' && tab) params.set('tab', tab);
  if (updates.wordlistFilter) params.set('wl', updates.wordlistFilter);
  if (updates.reviewFilter) params.set('rv', updates.reviewFilter);
  const next = params.toString();
  history.replaceState(null, '', `${location.pathname}${location.search}${next ? `#${next}` : ''}`);
}

function progressKey(slug = state.selected?.slug) {
  return `atelier-progress:${slug || 'unknown'}`;
}

function emptyProgress() {
  return { revealed: [], known: [], learnedWords: [], learnedGrammar: [], quizAttempted: false, quizScore: 0 };
}

function getProgress(slug = state.selected?.slug) {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey(slug))) || {};
    return { ...emptyProgress(), ...saved, revealed: saved.revealed || [], known: saved.known || [], learnedWords: saved.learnedWords || [], learnedGrammar: saved.learnedGrammar || [] };
  } catch {
    return emptyProgress();
  }
}

function setProgress(progress, slug = state.selected?.slug) {
  localStorage.setItem(progressKey(slug), JSON.stringify(progress));
  if (slug === state.selected?.slug) updateProgress();
}

function getActivePath() {
  const saved = localStorage.getItem(PATH_KEY);
  if (!state.paths?.paths?.length) return saved || DEFAULT_PATH_ID;
  if (saved && getPathById(saved)) return saved;
  return DEFAULT_PATH_ID;
}

function setActivePath(pathId) {
  localStorage.setItem(PATH_KEY, pathId);
}

function isFullLibraryEnabled() {
  return state.showFullLibrary === true || localStorage.getItem(FULL_LIBRARY_KEY) === '1';
}

function setFullLibraryEnabled(enabled) {
  state.showFullLibrary = Boolean(enabled);
  localStorage.setItem(FULL_LIBRARY_KEY, enabled ? '1' : '0');
}

function visiblePaths() {
  const paths = state.paths?.paths || [];
  if (isFullLibraryEnabled()) return paths;
  return paths.filter(path => !path.archived);
}

function primaryLessonSlugs() {
  const paths = state.paths?.paths || [];
  const slugs = new Set();
  for (const path of paths) {
    if (!isFullLibraryEnabled() && !isPrimaryPath(path.id)) continue;
    for (const slug of path.lessonSlugs || []) slugs.add(slug);
  }
  return slugs;
}

function getPathById(pathId) {
  return state.paths?.paths?.find(p => p.id === pathId) || null;
}

function isLessonCompleted(slug) {
  const progress = getProgress(slug);
  const lesson = state.manifest?.lessons?.find(item => item.slug === slug);
  return lessonCompleted(progress, lesson?.counts?.exam || 0);
}

function getPathProgress(pathId) {
  const path = getPathById(pathId);
  if (!path) return { completed: 0, total: 0, currentSlug: null, allDone: false };
  const slugs = path.lessonSlugs || [];
  let currentSlug = null;
  let completed = 0;
  for (let i = 0; i < slugs.length; i += 1) {
    if (isLessonCompleted(slugs[i])) {
      completed += 1;
    } else if (!currentSlug) {
      currentSlug = slugs[i];
    }
  }
  return { completed, total: slugs.length, currentSlug, allDone: completed === slugs.length };
}

function getNextPathId(currentPathId) {
  const paths = state.paths?.paths || [];
  const idx = paths.findIndex(p => p.id === currentPathId);
  if (idx < 0 || idx >= paths.length - 1) return null;
  return paths[idx + 1].id;
}

function isLessonUnlocked(slug) {
  const lesson = state.manifest?.lessons?.find(l => l.slug === slug);
  if (!lesson) return false;
  if (!lesson.pathId) return lessonUnlocked({ hasPath: false });
  const path = getPathById(lesson.pathId);
  if (!path) return lessonUnlocked({ hasPath: false });
  const pathOrder = lesson.pathOrder ?? 0;
  const prevSlug = pathOrder > 0 ? path.lessonSlugs[pathOrder - 1] : null;
  return lessonUnlocked({
    pathOrder,
    archived: Boolean(path.archived),
    hasPath: true,
    previousCompleted: prevSlug ? isLessonCompleted(prevSlug) : true
  });
}

function unlockNextLesson() { /* path-based locking is derived from completion state */ }

function getActivity() {
  try { return JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || {}; }
  catch { return {}; }
}

function activityCount(entry) {
  return typeof entry === 'number' ? entry : Number(entry?.count || 0);
}

function recordActivity(kind) {
  const activity = getActivity();
  const key = localDateKey();
  const current = typeof activity[key] === 'object' ? activity[key] : { count: activityCount(activity[key]), kinds: {} };
  current.count += 1;
  current.kinds = current.kinds || {};
  current.kinds[kind] = (current.kinds[kind] || 0) + 1;
  activity[key] = current;
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
}

function getFrequencyKnown() {
  try { return JSON.parse(localStorage.getItem(FREQUENCY_KEY)) || []; }
  catch { return []; }
}

function updateProgress() {
  if (!state.lesson) return;
  const progress = getProgress();
  const total = state.lesson.transcript.length + state.lesson.vocabulary.length + state.lesson.grammar.length + state.lesson.flashcards.length + state.lesson.exam.length;
  const completed = progress.revealed.length + progress.learnedWords.length + progress.learnedGrammar.length + progress.known.length + (progress.quizAttempted ? state.lesson.exam.length : 0);
  const value = percent(completed, total);
  $('progress-value').textContent = `${value}%`;
  $('progress-fill').style.width = `${value}%`;
}

async function loadManifest() {
  showLoading();
  state.showFullLibrary = localStorage.getItem(FULL_LIBRARY_KEY) === '1';
  try {
    const manifestResponse = await siteFetch('content/index.json');
    if (!manifestResponse.ok) throw new Error(`Content manifest returned ${manifestResponse.status} at ${manifestResponse.url}.`);
    state.manifest = await manifestResponse.json();
    state.analytics = { totals: { lessons: state.manifest.lessons?.length || 0 } };
    try {
      const libraryResponse = await siteFetch('content/library.json');
      if (libraryResponse.ok) state.library = await libraryResponse.json();
    } catch { /* library optional */ }
    try {
      const pathsResponse = await siteFetch('content/paths.json');
      if (pathsResponse.ok) state.paths = await pathsResponse.json();
    } catch { /* paths optional */ }
    mergeCustomPacksIntoState();
    if (!localStorage.getItem(PATH_KEY) || !getPathById(localStorage.getItem(PATH_KEY))) {
      setActivePath(DEFAULT_PATH_ID);
    }
    if (state.paths) console.info(`[Atelier] learning paths ready: ${state.paths.paths.length} paths`);
    renderTypeFilters();
    renderLibrary();
    const route = readRoute();
    if (route.view === 'dashboard') showDashboard();
    else if (route.view === 'wordlist') showWordList();
    else if (route.view === 'review') showReview();
    else if (route.view === 'library') showLibrary();
    else if (route.view === 'reader' && route.file) showReader(route.file, route.type);
    else if (route.view === 'practice') showPractice();
    else if (route.view === 'phonetics') showPhonetics();
    else if (route.view === 'credits') showCredits();
    else if (route.view === 'mistakes') showMistakes();
    else if (route.view === 'home' || !route.slug) showHome();
    else {
      const selected = state.manifest.lessons.find(item => item.slug === route.slug);
      if (selected) await loadLesson(selected, route.tab);
      else showHome();
    }
    // Heavy banks load after first paint so home/cahier practice is usable immediately.
    const analyticsPath = state.manifest.analytics || 'data/analytics.json';
    siteFetch(analyticsPath).then(async analyticsResponse => {
      if (!analyticsResponse.ok) return;
      state.analytics = await analyticsResponse.json();
    }).catch(() => {});
    siteFetch('data/vocab.json').then(async vocabResponse => {
      if (!vocabResponse.ok) return;
      state.vocab = await vocabResponse.json();
      console.info(`[Atelier] vocabulary bank ready: ${state.vocab.total} words by ${state.vocab.levelOrder.join(' / ')}`);
    }).catch(() => {});
  } catch (error) {
    console.error(error);
    showError(`${error.message} Run “npm run build” and serve the dist folder through a local web server. (base: ${SITE_BASE.href})`);
  }
}

function showLoading() {
  $('loading-state').hidden = false;
  $('error-state').hidden = true;
  $('lesson-view').hidden = true;
  $('home-view').hidden = true;
  $('library-view').hidden = true;
  $('reader-view').hidden = true;
  $('practice-view').hidden = true;
  $('phonetics-view').hidden = true;
  $('dashboard-view').hidden = true;
  $('wordlist-view').hidden = true;
  $('review-view').hidden = true;
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('dashboard-button')?.classList.remove('active');
}

function showError(message) {
  $('loading-state').hidden = true;
  $('lesson-view').hidden = true;
  $('home-view').hidden = true;
  $('library-view').hidden = true;
  $('reader-view').hidden = true;
  $('practice-view').hidden = true;
  $('phonetics-view').hidden = true;
  $('dashboard-view').hidden = true;
  $('wordlist-view').hidden = true;
  $('review-view').hidden = true;
  $('error-state').hidden = false;
  $('error-message').textContent = message;
}

function showLesson() {
  window.scrollTo(0, 0);
  $('loading-state').hidden = true;
  $('error-state').hidden = true;
  $('dashboard-view').hidden = true;
  $('home-view').hidden = true;
  $('library-view').hidden = true;
  $('reader-view').hidden = true;
  $('practice-view').hidden = true;
  $('phonetics-view').hidden = true;
  $('wordlist-view').hidden = true;
  $('review-view').hidden = true;
  $('lesson-view').hidden = false;
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('dashboard-button').classList.remove('active');
  document.documentElement.classList.remove('view-home');
  state.view = 'lesson';
}

function filteredLessons() {
  const query = normalize(state.search);
  const allowed = isFullLibraryEnabled() ? null : primaryLessonSlugs();
  return state.manifest.lessons.filter(item => {
    if (allowed && !allowed.has(item.slug)) return false;
    const typeMatch = state.type === 'all' || item.type === state.type;
    const haystack = normalize([item.title, item.description, item.author, item.level, ...(item.tags || [])].join(' '));
    return typeMatch && (!query || haystack.includes(query));
  });
}

function renderTypeFilters() {
  const pool = isFullLibraryEnabled()
    ? state.manifest.lessons
    : state.manifest.lessons.filter(item => primaryLessonSlugs().has(item.slug));
  const types = ['all', ...new Set(pool.map(item => item.type))];
  if (state.type !== 'all' && !types.includes(state.type)) state.type = 'all';
  $('type-filters').innerHTML = types.map(type => `<button class="filter-chip ${type === state.type ? 'active' : ''}" type="button" data-type="${escapeHtml(type)}">${escapeHtml(type === 'all' ? 'All' : type)}</button>`).join('');
  $('type-filters').querySelectorAll('[data-type]').forEach(button => button.addEventListener('click', () => {
    state.type = button.dataset.type;
    renderTypeFilters();
    renderLibrary();
  }));
}

function renderLibrary() {
  const lessons = filteredLessons();
  $('lesson-count').textContent = `${lessons.length} ${lessons.length === 1 ? 'lesson' : 'lessons'} on today’s menu`;
  if (!lessons.length) {
    $('lesson-list').replaceChildren($('empty-library-template').content.cloneNode(true));
    return;
  }
  $('lesson-list').innerHTML = lessons.map(item => {
    const detail = [titleCase(item.type), item.level, item.duration].filter(Boolean).join(' · ');
    const unlocked = isLessonUnlocked(item.slug);
    return `<button class="lesson-card ${item.slug === state.selected?.slug && !$('lesson-view').hidden ? 'active' : ''} ${!unlocked ? 'locked' : ''}" type="button" data-slug="${escapeHtml(item.slug)}" ${!unlocked ? 'disabled' : ''}><span class="lesson-card-emoji">${unlocked ? escapeHtml(item.emoji) : '🔒'}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(detail)}</small></span><span class="lesson-arrow">${unlocked ? '›' : ''}</span></button>`;
  }).join('');
  $('lesson-list').querySelectorAll('[data-slug]').forEach(button => button.addEventListener('click', async () => {
    if (button.disabled) return;
    const item = state.manifest.lessons.find(lesson => lesson.slug === button.dataset.slug);
    if (item) await loadLesson(item);
    closeMobileLibrary();
  }));
}

/* ------------------- Home (history summary) ------------------- */

const HOME_EMBLEM = '🥐';

function lessonProgress(item) {
  const progress = getProgress(item.slug);
  const counts = item.counts || {};
  const total = counts.transcript + counts.vocabulary + counts.grammar + counts.flashcards + counts.exam;
  const done = progress.revealed.length + progress.learnedWords.length + progress.learnedGrammar.length + progress.known.length + (progress.quizAttempted ? (counts.exam || 0) : 0);
  return percent(done, total);
}

function lastLesson() {
  const slug = localStorage.getItem(LAST_KEY);
  return state.manifest?.lessons.find(item => item.slug === slug) || null;
}

function renderHomeFilters() {
  const types = ['all', ...new Set(state.manifest.lessons.map(item => item.type))];
  $('home-filters').innerHTML = types.map(type => `<button class="filter-chip ${type === state.type ? 'active' : ''}" type="button" data-type="${escapeHtml(type)}">${escapeHtml(type === 'all' ? 'All' : type)}</button>`).join('');
  $('home-filters').querySelectorAll('[data-type]').forEach(button => button.addEventListener('click', () => {
    state.type = button.dataset.type;
    renderHomeFilters();
    renderHomeLibrary();
  }));
}

function renderHomeLibrary() {
  if (!$('home-count') || !$('home-list')) return;
  if (!state.paths?.paths?.length) {
    const lessons = filteredLessons();
    $('home-count').textContent = `${lessons.length} ${lessons.length === 1 ? 'lesson' : 'lessons'} on today’s menu`;
    if (!lessons.length) {
      $('home-list').replaceChildren($('empty-library-template').content.cloneNode(true));
      return;
    }
    const sorted = [...lessons].sort((a, b) => (a.order || 0) - (b.order || 0));
    $('home-list').innerHTML = sorted.map(item => {
      const detail = [titleCase(item.type), item.level, item.duration].filter(Boolean).join(' · ');
      const progress = lessonProgress(item);
      return `<button class="lesson-card" type="button" data-slug="${escapeHtml(item.slug)}"><span class="lesson-card-emoji">${escapeHtml(item.emoji)}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(detail)}</small>${progress > 0 ? `<span class="card-progress" aria-label="${progress}% complete" title="${progress}% complete"><i style="width:${progress}%"></i></span>` : ''}<span class="lesson-arrow">›</span></span></button>`;
    }).join('');
    $('home-list').querySelectorAll('[data-slug]').forEach(button => button.addEventListener('click', async () => {
      if (button.disabled) return;
      const item = state.manifest.lessons.find(lesson => lesson.slug === button.dataset.slug);
      if (item) await loadLesson(item);
    }));
    return;
  }
  const activePathId = getActivePath();
  const activePath = getPathById(activePathId);
  if (!activePath) return;
  const pathLessons = activePath.lessonSlugs.map(slug => state.manifest?.lessons?.find(l => l.slug === slug)).filter(Boolean);
  $('home-count').textContent = `${pathLessons.length} lessons in ${activePath.title}`;
  if (!pathLessons.length) {
    $('home-list').replaceChildren($('empty-library-template').content.cloneNode(true));
    return;
  }
  const firstUnlockedIdx = pathLessons.findIndex(l => isLessonUnlocked(l.slug));
  $('home-list').innerHTML = pathLessons.map((item, idx) => {
    const detail = [titleCase(item.type), item.level, item.duration].filter(Boolean).join(' · ');
    const progress = lessonProgress(item);
    const unlocked = isLessonUnlocked(item.slug);
    const isCurrent = unlocked && idx === firstUnlockedIdx;
    return `<button class="lesson-card ${!unlocked ? 'locked' : ''} ${isCurrent ? 'current-lesson' : ''}" type="button" data-slug="${escapeHtml(item.slug)}" ${!unlocked ? 'disabled' : ''}><span class="lesson-card-emoji">${unlocked ? escapeHtml(item.emoji) : '🔒'}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(detail)}${!unlocked ? ' — Complete previous lesson to unlock' : ''}${progress > 0 ? `<span class="card-progress" aria-label="${progress}% complete" title="${progress}% complete"><i style="width:${progress}%"></i></span>` : ''}<span class="lesson-arrow">${unlocked ? '›' : ''}</span></span></button>`;
  }).join('');
  $('home-list').querySelectorAll('[data-slug]').forEach(button => button.addEventListener('click', async () => {
    if (button.disabled) return;
    const item = state.manifest.lessons.find(lesson => lesson.slug === button.dataset.slug);
    if (item) await loadLesson(item);
  }));
}

function renderPathHero() {
  if (!state.paths?.paths?.length) return '';
  const activePathId = getActivePath();
  const activePath = getPathById(activePathId);
  if (!activePath) return '';
  const progress = getPathProgress(activePathId);
  const pct = progress.total ? Math.round(progress.completed / progress.total * 100) : 0;
  const currentLesson = progress.currentSlug ? state.manifest?.lessons?.find(l => l.slug === progress.currentSlug) : null;
  const pathSelector = visiblePaths().map(p => {
    const pProgress = getPathProgress(p.id);
    const isActive = p.id === activePathId;
    return `<button class="path-selector-btn ${isActive ? 'active' : ''}" type="button" data-path-id="${escapeHtml(p.id)}">${escapeHtml(p.emoji)} ${escapeHtml(p.title)} <small>${pProgress.completed}/${pProgress.total}</small></button>`;
  }).join('');
  const upcomingSlugs = (activePath.lessonSlugs || []).slice(0).filter(s => !isLessonCompleted(s)).slice(0, 3);
  const upcomingCards = upcomingSlugs.map((slug, idx) => {
    const lesson = state.manifest?.lessons?.find(l => l.slug === slug);
    if (!lesson) return '';
    const isCurrent = idx === 0 && currentLesson;
    const detail = [titleCase(lesson.type), lesson.level, lesson.duration].filter(Boolean).join(' · ');
    return `<button class="path-lesson-card ${isCurrent ? 'current' : 'upcoming'}" type="button" data-path-lesson="${escapeHtml(slug)}"><span class="lesson-number">${isCurrent ? '▶' : progress.completed + idx + 1}</span><span><strong>${escapeHtml(lesson.title)}</strong><small>${escapeHtml(detail)}</small></span><span class="lesson-arrow">›</span></button>`;
  }).join('');
  return `
    <section class="path-hero">
      <div class="path-hero-head">
        <span class="path-hero-emoji">${escapeHtml(activePath.emoji)}</span>
        <div>
          <span class="kicker">${escapeHtml(activePath.subtitle)}</span>
          <h3 class="path-hero-title">${escapeHtml(activePath.title)}</h3>
        </div>
        <span class="path-hero-level">${escapeHtml(activePath.level)}</span>
      </div>
      <div class="path-progress-bar"><div class="path-progress-fill" style="width:${pct}%"></div></div>
      <div class="path-progress-label">${progress.completed} / ${progress.total} lessons completed · ${pct}%</div>
      <div class="path-selector">${pathSelector}</div>
      ${progress.allDone ? '<div class="path-done">All lessons in this path completed! 🎉</div>' : ''}
      ${upcomingCards ? `<div class="path-lessons">${upcomingCards}</div>` : ''}
    </section>`;
}

function renderPathLibrary() {
  if (!state.paths?.paths?.length) {
    return `<section class="home-library"><h3>La bibliothèque</h3><p>Pick today's adventure — search and filter the lessons, then tap to open.</p><label class="search-box"><span aria-hidden="true">⌕</span><input id="home-search" type="search" value="${escapeHtml(state.search)}" placeholder="Search lessons…" autocomplete="off"></label><div class="filter-scroller" id="home-filters" aria-label="Filter by content type"></div><div class="lesson-count" id="home-count"></div><div class="lesson-list" id="home-list" aria-live="polite"></div></section>`;
  }
  const shown = visiblePaths();
  const assignedSlugs = new Set((state.paths.paths || []).flatMap(p => p.lessonSlugs));
  const unassigned = (state.manifest?.lessons || []).filter(l => !assignedSlugs.has(l.slug));
  const archivedCount = (state.paths.paths || []).filter(p => p.archived).length;
  const pathCards = shown.map(path => {
    const progress = getPathProgress(path.id);
    const pct = progress.total ? Math.round(progress.completed / progress.total * 100) : 0;
    return `<button class="path-card" type="button" data-goto-path="${escapeHtml(path.id)}"><span class="path-card-emoji">${escapeHtml(path.emoji)}</span><span><strong>${escapeHtml(path.title)}</strong><small>${escapeHtml(path.description)}</small><span class="card-progress"><i style="width:${pct}%"></i></span></span><span class="lesson-arrow">›</span></button>`;
  }).join('');
  const exploreCount = isFullLibraryEnabled() ? unassigned.length : 0;
  const archiveToggle = archivedCount
    ? `<label class="archive-toggle"><input type="checkbox" id="full-library-toggle" ${isFullLibraryEnabled() ? 'checked' : ''}> Bibliothèque complète <small>(${archivedCount} parcours archivés)</small></label>`
    : '';
  return `
    <section class="home-library">
      <h3>Parcours A1</h3>
      <p>Le cours A1-1, dans l’ordre, plus le cahier et le companion Édito. <a href="#view=credits">Crédits des images</a>.</p>
      <div class="path-cards">${pathCards}</div>
      ${archiveToggle}
      ${exploreCount ? `<div class="explore-link"><a href="#view=library">🔍 Explore ${exploreCount} more lessons in the library</a></div>` : ''}
      ${renderCustomPackPanel()}
      <div class="edito-links narrow-panel">
        <strong>Édito A1 — ressources légales</strong>
        <p>Pas de PDF pirate ici. Extraits officiels + free A1 pour compléter. Hub détaillé dans le parcours Companion.</p>
        <p>
          <a class="button blue small" href="https://didierfle.com/produit/edito-a1-edition-2022-2024-livre-numerique/" target="_blank" rel="noopener">Livre numérique</a>
          <a class="button paper small" href="https://mesmanuels.fr/demo/9782278103799" target="_blank" rel="noopener">Feuilleter extrait</a>
          <a class="button paper small" href="https://www.calameo.com/books/005419417e89d0d9cb7bb" target="_blank" rel="noopener">Extrait cahier</a>
          <a class="button paper small" href="https://didierfle.app/" target="_blank" rel="noopener">didierfle.app</a>
          <a class="button paper small" href="https://apprendre.tv5monde.com/fr/exercices/a1-debutant" target="_blank" rel="noopener">TV5MONDE A1</a>
          <a class="button paper small" href="https://everydayfrench.fr/exercices/" target="_blank" rel="noopener">Everyday French</a>
        </p>
      </div>
    </section>`;
}

function renderHome() {
  const activity = getActivity();
  const streak = streakStats(activity);
  const today = activityCount(activity[localDateKey()]);
  const wordList = getWordList();
  const now = Date.now();
  const due = wordList.filter(word => {
    const bucket = spacedRepetitionBucket(word, now);
    return bucket === 'due' || bucket === 'fresh';
  }).length;
  const totals = state.analytics?.totals;
  const hour = new Date().getHours();
  const greeting = hour >= 6 && hour < 18 ? 'Bonjour' : 'Bonsoir';
  const dateLabel = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const lastItem = lastLesson();
  const continueBlock = renderContinueReading();
  $('home-view').innerHTML = `
    <section class="home-hero">
      <div class="home-hero-inner">
        <div class="home-emblem">${HOME_EMBLEM}</div>
        <div>
          <span class="kicker" style="color:rgba(246,241,231,.72)">${escapeHtml(dateLabel)}</span>
          <h2>${greeting}.</h2>
          <p>Votre petit atelier français — continuez lentement, un mot à la fois.</p>
        </div>
      </div>
      <div class="home-hairline"></div>
      <div class="home-facts">
        <div class="home-fact"><b>${streak.current} ${streak.current === 1 ? 'jour' : 'jours'}</b><small>streak actuel</small></div>
        <div class="home-fact"><b>${today}</b><small>actions aujourd’hui</small></div>
        <div class="home-fact"><b>${totals ? totals.lessons : 0}</b><small>leçons</small></div>
        <div class="home-fact"><b style="color:${streak.longest >= 7 ? '#f5c84b' : 'inherit'}">${streak.longest}</b><small>record</small></div>
      </div>
    </section>
    <div class="home-stats">
      <div class="home-stat"><a href="#view=review"><span><svg viewBox="0 0 24 24" width="15" height="15" style="vertical-align:-2px;display:inline-block"><use href="#ic-review"/></svg> Révision</span><b>${due}</b><small>due now</small></a></div>
      <div class="home-stat"><a href="#view=wordlist"><span><svg viewBox="0 0 24 24" width="15" height="15" style="vertical-align:-2px;display:inline-block"><use href="#ic-words"/></svg> Mots</span><b>${wordList.length}</b><small>in your list</small></a></div>
      <div class="home-stat"><span>🔥 Streak</span><b>${streak.current}</b><small>longest ${streak.longest}</small></div>
      <div class="home-stat"><span>✨ Today</span><b>${today}</b><small>learning actions</small></div>
    </div>
    ${lastItem ? `<button class="home-continue" id="home-continue" type="button"><span class="hc-art">${escapeHtml(lastItem.emoji)}</span><span><small>Continue learning</small><b>${escapeHtml(lastItem.title)}</b></span><span class="hc-cta">›</span></button>` : ''}
    <p class="voice-hint">Objectif : 10 actions aujourd’hui (${today}/10). Gels de série : ${localStorage.getItem('atelier-freezes') || 0}. <button type="button" id="add-freeze">+ 1 gel</button> <button type="button" id="enable-reminders">Rappels</button></p>
    <div class="home-shortcuts">
      <a class="home-shortcut" href="#view=practice"><span>🎲</span><div><b>Practice</b><small>games, XP &amp; streak</small></div></a>
      <a class="home-shortcut" href="#view=library"><span>📚</span><div><b>${isFullLibraryEnabled() ? 'Books' : 'Parcours'}</b><small>${isFullLibraryEnabled() ? 'PDF &amp; EPUB reader' : 'A1 paths &amp; lessons'}</small></div></a>
      <a class="home-shortcut" href="#view=dashboard"><span>🎓</span><div><b>Exams</b><small>your progress &amp; scores</small></div></a>
      <a class="home-shortcut" href="#view=review"><span>🔁</span><div><b>Review</b><small>spaced repetition</small></div></a>
      <a class="home-shortcut" href="#view=mistakes"><span>🩹</span><div><b>Erreurs</b><small>${dueMistakes(loadMistakes()).length} à revoir</small></div></a>
    </div>
    ${continueBlock}
    ${renderPathHero()}
    ${renderPathLibrary()}`;
  $('home-search')?.addEventListener('input', event => { state.search = event.target.value; renderHomeLibrary(); });
  $('home-view').querySelectorAll('[data-continue-doc]').forEach(button => button.addEventListener('click', () => {
    location.hash = `view=reader&file=${encodeURIComponent(button.dataset.continueDoc)}&type=${button.dataset.docKind}`;
  }));
  $('add-freeze')?.addEventListener('click', () => {
  const n = Number(localStorage.getItem('atelier-freezes') || 0) + 1;
  localStorage.setItem('atelier-freezes', String(n));
  showToast('Gel de série ajouté. Il couvre un jour manqué.', 'success');
  renderHome();
});
$('enable-reminders')?.addEventListener('click', async () => {
  if (!('Notification' in window)) {
    showToast('Pas de notifications ici. Ouvrez l’app chaque jour : c’est le rappel de secours. Sur iPhone, le web push demande iOS 16.4+ et l’app sur l’écran d’accueil.', 'error');
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') {
    showToast('Notifications refusées. Le rappel dans l’app reste le calendrier de série.', 'error');
    return;
  }
  localStorage.setItem('atelier-reminders', '1');
  new Notification('Le Petit Atelier', { body: 'Rappel activé. iPhone : installez l’app (iOS 16.4+) pour un rappel hors de Safari.' });
});
const continueButton = $('home-continue');
  if (continueButton) continueButton.addEventListener('click', async () => { if (lastItem) await loadLesson(lastItem); });
  $('home-view').querySelectorAll('[data-path-id]').forEach(button => button.addEventListener('click', () => {
    setActivePath(button.dataset.pathId);
    renderHome();
  }));
  $('home-view').querySelectorAll('[data-path-lesson]').forEach(button => button.addEventListener('click', async () => {
    const item = state.manifest.lessons.find(l => l.slug === button.dataset.pathLesson);
    if (item) await loadLesson(item);
  }));
  bindCustomPackPanel($('home-view'));
  $('home-view').querySelectorAll('[data-goto-path]').forEach(button => button.addEventListener('click', () => {
    setActivePath(button.dataset.gotoPath);
    renderHome();
  }));
  const fullToggle = $('full-library-toggle');
  if (fullToggle) {
    fullToggle.addEventListener('change', () => {
      setFullLibraryEnabled(fullToggle.checked);
      const active = getActivePath();
      const activePath = getPathById(active);
      if (!isFullLibraryEnabled() && activePath?.archived) setActivePath(DEFAULT_PATH_ID);
      renderTypeFilters();
      renderHome();
      renderLibrary();
    });
  }
  if (!state.paths?.paths?.length) {
    renderHomeFilters();
    renderHomeLibrary();
  }
}

function showHome() {
  window.scrollTo(0, 0);
  if (!state.manifest) return;
  $('loading-state').hidden = true;
  $('error-state').hidden = true;
  $('lesson-view').hidden = true;
  $('dashboard-view').hidden = true;
  $('library-view').hidden = true;
  $('reader-view').hidden = true;
  $('practice-view').hidden = true;
  $('wordlist-view').hidden = true;
  $('review-view').hidden = true;
  $('phonetics-view').hidden = true;
  $('home-view').hidden = false;
  document.documentElement.classList.add('view-home');
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('dashboard-button').classList.remove('active');
  closeMobileLibrary();
  state.view = 'home';
  document.title = 'Le Petit Atelier Français';
  renderHome();
  renderLibrary();
}

/* ------------------- Library ------------------- */

function documentUrl(path) {
  return new URL(encodePath(path), SITE_BASE).href;
}

function hideAllMainViews() {
  $('loading-state').hidden = true;
  $('error-state').hidden = true;
  $('lesson-view').hidden = true;
  $('home-view').hidden = true;
  $('library-view').hidden = true;
  $('reader-view').hidden = true;
  $('practice-view').hidden = true;
  $('phonetics-view').hidden = true;
  $('dashboard-view').hidden = true;
  $('wordlist-view').hidden = true;
  $('review-view').hidden = true;
}

function clearNavActive() {
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('dashboard-button')?.classList.remove('active');
}

function showLibrary() {
  window.scrollTo(0, 0);
  if (!state.library) { showError('Library not found. Run “npm run build”.'); return; }
  hideAllMainViews();
  $('library-view').hidden = false;
  document.documentElement.classList.remove('view-home');
  clearNavActive();
  $('library-button')?.classList.add('active');
  closeMobileLibrary();
  state.view = 'library';
  document.title = 'Bibliothèque · Le Petit Atelier Français';
  renderLibraryView();
  renderLibrary();
}

function renderLibraryView() {
  const collections = state.library.collections || [];
  const showArchive = isFullLibraryEnabled();
  const totalDocs = showArchive
    ? collections.reduce((sum, collection) => sum + collection.items.filter(item => item.kind !== 'lesson').length, 0)
    : 0;

  let pathHtml = '';
  if (state.paths?.paths?.length) {
    const visible = visiblePaths();
    const assignedSlugs = new Set(visible.flatMap(p => p.lessonSlugs));
    const unassigned = showArchive
      ? (state.manifest?.lessons || []).filter(l => !assignedSlugs.has(l.slug))
      : [];
    let pathSections = visible.map(path => {
      const progress = getPathProgress(path.id);
      const pct = progress.total ? Math.round(progress.completed / progress.total * 100) : 0;
      const pathLessons = path.lessonSlugs.map(slug => state.manifest?.lessons?.find(l => l.slug === slug)).filter(Boolean);
      const lessonCards = pathLessons.map(item => libraryLessonCard(item)).join('');
      return `<section class="library-collection">
        <div class="library-col-head"><span class="library-emoji">${escapeHtml(path.emoji)}</span><div><h3>${escapeHtml(path.title)}</h3><p>${escapeHtml(path.description)}</p></div><span class="mini-stat">${progress.completed}/${progress.total}</span></div>
        <div class="path-progress-bar" style="margin:0 16px 10px"><div class="path-progress-fill" style="width:${pct}%"></div></div>
        <div class="library-lessons">${lessonCards}</div>
      </section>`;
    }).join('');
    if (unassigned.length) {
      const unassignedCards = unassigned.map(item => libraryLessonCard(item)).join('');
      pathSections += `<section class="library-collection">
        <div class="library-col-head"><span class="library-emoji">🔍</span><div><h3>Explore</h3><p>${unassigned.length} lessons not yet assigned to a learning path</p></div><span class="mini-stat">${unassigned.length}</span></div>
        <div class="library-lessons">${unassignedCards}</div>
      </section>`;
    }
    pathHtml = pathSections;
  }

  const docHtml = showArchive ? collections.map(collection => {
    const docs = collection.items.filter(item => item.kind !== 'lesson');
    const sections = new Map();
    docs.forEach(doc => { if (!sections.has(doc.section)) sections.set(doc.section, []); sections.get(doc.section).push(doc); });
    const docBlocks = [...sections.entries()].map(([section, items]) => `
      <h4 class="library-section">${escapeHtml(section)} <span>${items.length}</span></h4>
      <div class="library-docs">${items.map(doc => libraryDocCard(doc)).join('')}</div>`).join('');
    return docBlocks ? `<section class="library-collection">
      <div class="library-col-head"><span class="library-emoji">${escapeHtml(collection.emoji)}</span><div><h3>${escapeHtml(collection.label)}</h3><p>${escapeHtml(collection.blurb)}</p></div><span class="mini-stat">${collection.items.length}</span></div>
      ${docBlocks}
    </section>` : '';
  }).join('') : '';

  const allHtml = (pathHtml + docHtml) || '<div class="empty-section">No library content yet. Activez Bibliothèque complète pour les anciens parcours.</div>';
  const pathCount = visiblePaths().length;
  const lessonCount = filteredLessons().length;
  $('library-view').innerHTML = `
    <header class="wordlist-hero">
      <div>
        <span class="kicker">La bibliothèque</span>
        <h2>${showArchive ? 'Your French bookshelf' : 'Parcours A1'}</h2>
        <p>Classe A1-1, cahier et companion Édito. <a href="#view=credits">Crédits des images</a>.</p>
      </div>
      <div class="wordlist-stats"><div class="wordlist-stat"><small>Paths</small><b>${pathCount}</b></div><div class="wordlist-stat"><small>Lessons</small><b>${lessonCount}</b></div>${totalDocs ? `<div class="wordlist-stat"><small>Readings & PDFs</small><b>${totalDocs}</b></div>` : ''}</div>
    </header>
    ${renderContinueReading()}
    <div class="library-list">${allHtml}</div>`;
  $('library-view').querySelectorAll('[data-open-lesson]').forEach(button => button.addEventListener('click', async () => {
    const item = state.manifest.lessons.find(lesson => lesson.slug === button.dataset.openLesson);
    if (item) await loadLesson(item);
  }));
  libraryBind();
}

function libraryLessonCard(item) {
  const detail = [titleCase(item.type), item.level, item.duration].filter(Boolean).join(' · ');
  const progress = lessonProgress(item);
  const unlocked = isLessonUnlocked(item.slug);
  const done = isLessonCompleted(item.slug);
  const status = !unlocked ? 'Locked' : done ? 'Done' : 'Open';
  return `<button class="library-item ${!unlocked ? 'locked' : ''} ${done ? 'done' : ''}" type="button" data-open-lesson="${escapeHtml(item.slug)}" ${!unlocked ? 'disabled' : ''}><span class="library-item-emoji" aria-hidden="true">${escapeHtml(item.emoji || '📘')}</span><span class="library-item-copy"><b>${escapeHtml(item.title)}</b><small>${escapeHtml(detail)}</small>${progress > 0 ? `<span class="card-progress"><i style="width:${progress}%"></i></span>` : ''}</span><span class="status-pill ${status.toLowerCase()}">${status}</span></button>`;
}

function renderLibraryLessons(lessonItems) {
  const groups = new Map();
  lessonItems.forEach(item => {
    const series = item.series || 'Lessons';
    if (!groups.has(series)) groups.set(series, []);
    groups.get(series).push(item);
  });
  return [...groups.entries()].map(([series, items]) => `
    <h4 class="library-section">${escapeHtml(series)} <span>${items.length}</span></h4>
    <div class="library-lessons">${items.map(item => libraryLessonCard(item)).join('')}</div>`).join('');
}

function libraryDocCard(doc) {
  const badge = doc.kind === 'pdf' ? '<span class="doc-badge pdf">PDF</span>' : '<span class="doc-badge epub">EPUB</span>';
  if (doc.kind === 'pdf') {
    return `<button class="library-item" type="button" data-open-doc="${escapeHtml(doc.path)}" data-doc-kind="pdf"><span class="library-item-emoji">📕</span><span><b>${escapeHtml(doc.title)}</b><small>${badge}<span>Read, bookmark &amp; take notes</span></small></span><span class="lesson-arrow">›</span></button>`;
  }
  return `<button class="library-item" type="button" data-open-doc="${escapeHtml(doc.path)}" data-doc-kind="epub"><span class="library-item-emoji">📘</span><span><b>${escapeHtml(doc.title)}</b><small>${badge}<span>Read in-app, highlight &amp; look up words</span></small></span><span class="lesson-arrow">›</span></button>`;
}

function libraryBind() {
  $('library-view').querySelectorAll('[data-open-doc], [data-continue-doc]').forEach(button => {
    button.addEventListener('click', () => {
      const path = button.dataset.openDoc || button.dataset.continueDoc;
      const kind = button.dataset.docKind;
      if (path) location.hash = `view=reader&file=${encodeURIComponent(path)}&type=${kind}`;
    });
  });
}

function allLibraryDocs() {
  const docs = [];
  (state.library?.collections || []).forEach(collection => collection.items.forEach(item => {
    if (item.kind === 'pdf' || item.kind === 'epub') docs.push(item);
  }));
  return docs;
}

function docMemory(kind, path) {
  const key = kind === 'pdf' ? `atelier-pdf:${path}` : `atelier-epub:${path}`;
  try {
    const memory = JSON.parse(localStorage.getItem(key) || 'null');
    return memory && (memory.lastRead || (kind === 'pdf' ? memory.page > 0 : memory.section > 0) || memory.note) ? memory : null;
  } catch { return null; }
}

function continueReadingDocs() {
  const opened = [];
  allLibraryDocs().forEach(doc => {
    const memory = docMemory(doc.kind, doc.path);
    if (memory) opened.push({ ...doc, memory, lastRead: memory.lastRead || 0 });
  });
  return opened.sort((a, b) => b.lastRead - a.lastRead).slice(0, 5);
}

function renderContinueReading() {
  const docs = continueReadingDocs();
  if (!docs.length) return '';
  const cards = docs.map(doc => {
    const badge = doc.kind === 'pdf' ? '<span class="doc-badge pdf">PDF</span>' : '<span class="doc-badge epub">EPUB</span>';
    const position = doc.kind === 'pdf' ? `Page ${doc.memory.page || 1}` : `Section ${(doc.memory.section || 0) + 1}`;
    return `<button class="library-item" type="button" data-continue-doc="${escapeHtml(doc.path)}" data-doc-kind="${doc.kind}"><span class="library-item-emoji">${doc.kind === 'pdf' ? '📕' : '📘'}</span><span><b>${escapeHtml(doc.title)}</b><small>${badge}<span>${escapeHtml(position)} · bookmark &amp; notes</span></small></span><span class="lesson-arrow">›</span></button>`;
  }).join('');
  return `<section class="home-library home-continue-block"><h3>📖 Continue reading — <span class="kicker">open books</span></h3><p>Resume exactly where you left off.</p><div class="library-docs">${cards}</div></section>`;
}

/* ------------------- PDF reader ------------------- */

const pdfMemoryPrefix = 'atelier-pdf:';
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('vendor/pdfjs/pdf.worker.mjs', import.meta.url).href;
state.pdfDoc = null;
state.pdfPage = 1;
state.pdfZoom = 1;
state.pdfFitted = false;
state.pdfMemory = { page: 1, zoom: 0, bookmarks: [], note: '' };

function pdfMemoryKey(file) { return `${pdfMemoryPrefix}${file}`; }

function loadPdfMemory(file) {
  try { state.pdfMemory = { page: 1, zoom: 0, bookmarks: [], note: '', ...(JSON.parse(localStorage.getItem(pdfMemoryKey(file))) || {}) }; }
  catch { state.pdfMemory = { page: 1, zoom: 0, bookmarks: [], note: '' }; }
  state.pdfFitted = state.pdfMemory.zoom > 0;
}

function savePdfMemory(file) {
  localStorage.setItem(pdfMemoryKey(file), JSON.stringify(state.pdfMemory));
}

function showReader(file, kind) {
  window.scrollTo(0, 0);
  hideAllMainViews();
  $('reader-view').hidden = false;
  document.documentElement.classList.remove('view-home');
  clearNavActive();
  closeMobileLibrary();
  state.view = 'reader';
  state.pdfFile = file || '';
  const isPdf = /\.pdf$/i.test(state.pdfFile);
  if (!isPdf) { showEpubReader(state.pdfFile); return; }
  state.pdfDoc = null;
  state.pdfPage = 1;
  state.pdfTextView = false;
  loadPdfMemory(state.pdfFile);
  const title = decodeURIComponent(state.pdfFile.split('/').pop() || '');
  $('reader-view').innerHTML = `
    <div class="reader-shell">
      <header class="reader-bar">
        <button class="reader-back" id="reader-back" type="button">← Bibliothèque</button>
        <strong class="reader-title" id="reader-title">${escapeHtml(title)}</strong>
        <div class="reader-controls">
          <button class="reader-btn" data-pdf="prev" type="button" aria-label="Previous page">‹</button>
          <input id="reader-page" type="number" min="1" value="1" aria-label="Page number">
          <span class="reader-count" id="reader-count">/ 1</span>
          <button class="reader-btn" data-pdf="next" type="button" aria-label="Next page">›</button>
          <button class="reader-btn" data-pdf="text" id="pdf-text-toggle" type="button">📄 Text</button>
          <button class="reader-btn" data-pdf="zoomout" type="button" aria-label="Zoom out">−</button>
          <button class="reader-btn" data-pdf="zoomin" type="button" aria-label="Zoom in">+</button>
          <button class="reader-btn bookmark" id="reader-bookmark" type="button">☆ Read</button>
        </div>
      </header>
      <div class="reader-body" id="reader-body"><div class="reader-loading">Opening the book… 🥐</div></div>
      <footer class="reader-footer">
        <div class="reader-progress"><i id="reader-progress" style="width:0%"></i></div>
        <textarea id="reader-note" placeholder="Vos notes sur cette lecture… (saved on this device)"></textarea>
        <button class="reader-reset" id="reader-reset" type="button">Reset position</button>
      </footer>
    </div>`;
  document.title = `${title} · Le Petit Atelier Français`;
  $('reader-back').addEventListener('click', () => { location.hash = '#view=library'; });
  $('reader-note').value = state.pdfMemory.note || '';
  $('reader-note').addEventListener('input', event => { state.pdfMemory.note = event.target.value; savePdfMemory(state.pdfFile); });
  $('reader-note').addEventListener('blur', () => { if (state.pdfMemory.note && state.pdfMemory.note.trim()) recordActivity('reading'); });
  $('reader-reset').addEventListener('click', () => { state.pdfMemory = { page: 1, zoom: 0, bookmarks: [], highlights: [], note: $('reader-note').value || '' }; state.pdfFitted = false; savePdfMemory(state.pdfFile); goToPage(1); });
  $('reader-page').addEventListener('change', event => { const page = Math.max(1, Math.min(state.pdfDoc?.numPages || 1, Number(event.target.value) || 1)); goToPage(page); });
  $('reader-bookmark').addEventListener('click', toggleBookmark);
  $('reader-view').querySelectorAll('[data-pdf]').forEach(button => button.addEventListener('click', () => {
    const action = button.dataset.pdf;
    if (action === 'prev') goToPage(state.pdfPage - 1);
    else if (action === 'next') goToPage(state.pdfPage + 1);
    else if (action === 'zoomin') setZoom(state.pdfZoom * 1.18);
    else if (action === 'zoomout') setZoom(state.pdfZoom / 1.18);
    else if (action === 'text') togglePdfTextView();
  }));
  loadPdfDocument();
}

async function loadPdfDocument() {
  try {
    const response = await fetch(documentUrl(state.pdfFile));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data });
    state.pdfDoc = await loadingTask.promise;
    $('reader-count').textContent = `/ ${state.pdfDoc.numPages}`;
    state.pdfPage = Math.min(state.pdfDoc.numPages, state.pdfMemory.page || 1);
    state.pdfZoom = Math.max(0.5, state.pdfMemory.zoom || 1);
    $('reader-page').max = state.pdfDoc.numPages;
    await goToPage(state.pdfPage);
  } catch (error) {
    console.error(error);
    $('reader-body').innerHTML = `<div class="reader-loading">Could not open this PDF.<br><small>${escapeHtml(error.message || '')}</small></div>`;
  }
}

async function goToPage(page) {
  if (!state.pdfDoc) return;
  const target = Math.max(1, Math.min(state.pdfDoc.numPages, Math.round(Number(page)) || 1));
  if (state._renderTask) { try { state._renderTask.cancel(); } catch { /* ignore */ } }
  state._renderTask = null;
  let pageObj;
  try { pageObj = await state.pdfDoc.getPage(target); } catch { return; }
  state.pdfPageObj = pageObj;
  state.pdfPageNum = target;
  const baseViewport = pageObj.getViewport({ scale: 1 });
  if (!state.pdfFitted) {
    const body = $('reader-body');
    const availableWidth = Math.max(240, body.clientWidth - 20);
    state.pdfZoom = Math.min(1, availableWidth / baseViewport.width);
    state.pdfFitted = true;
    state.pdfMemory.zoom = state.pdfZoom;
  }
  const viewport = pageObj.getViewport({ scale: state.pdfZoom });
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const canvas = document.createElement('canvas');
  canvas.className = 'reader-canvas';
  canvas.width = Math.floor(viewport.width * dpr);
  canvas.height = Math.floor(viewport.height * dpr);
  canvas.style.width = `${Math.floor(viewport.width)}px`;
  canvas.style.height = `${Math.floor(viewport.height)}px`;
  $('reader-body').replaceChildren(canvas);
  const context = canvas.getContext('2d');
  const transform = dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined;
  const renderTask = pageObj.render({ canvasContext: context, viewport, transform });
  state._renderTask = renderTask;
  try { await renderTask.promise; } catch (error) {
    if (!error || error.name !== 'RenderingCancelledException') {
      $('reader-body').innerHTML = `<div class="reader-loading">Could not draw this page.<br><small>${escapeHtml(error?.message || '')}</small></div>`;
      return;
    }
  }
  state.pdfPage = target;
  $('reader-page').value = target;
  $('reader-count').textContent = `/ ${state.pdfDoc.numPages}`;
  $('reader-progress').style.width = `${percent(target, state.pdfDoc.numPages)}%`;
  updateBookmarkButton();
  state.pdfMemory.lastRead = Date.now();
  savePdfMemory(state.pdfFile);
  if (state.pdfTextView) mountPdfTextView();
}

function setZoom(nextZoom) {
  state.pdfZoom = Math.max(0.5, Math.min(3, nextZoom));
  state.pdfMemory.zoom = state.pdfZoom;
  goToPage(state.pdfPage);
}

function updateBookmarkButton() {
  const btn = $('reader-bookmark');
  if (!btn) return;
  const bookmarked = (state.pdfMemory.bookmarks || []).includes(state.pdfPage);
  btn.textContent = bookmarked ? '★ Read' : '☆ Read';
  btn.classList.toggle('active', bookmarked);
}

function toggleBookmark() {
  const bookmarks = state.pdfMemory.bookmarks || [];
  const index = bookmarks.indexOf(state.pdfPage);
  if (index >= 0) bookmarks.splice(index, 1);
  else bookmarks.push(state.pdfPage);
  bookmarks.sort((a, b) => a - b);
  state.pdfMemory.bookmarks = bookmarks;
  savePdfMemory(state.pdfFile);
  updateBookmarkButton();
  recordActivity('reading');
}

function togglePdfTextView() {
  state.pdfTextView = !state.pdfTextView;
  const btn = $('pdf-text-toggle');
  if (btn) btn.classList.toggle('active', state.pdfTextView);
  if (state.pdfTextView) mountPdfTextView();
  else goToPage(state.pdfPage);
}

async function mountPdfTextView() {
  const body = $('reader-body');
  body.innerHTML = '<div class="reader-loading">Extracting text…</div>';
  try {
    if (!state.pdfPageObj) throw new Error('No page loaded.');
    const content = await state.pdfPageObj.getTextContent();
    const lines = content.items.filter(item => item.str && item.str.trim()).map(item => item.str.trim());
    if (!lines.length) { body.innerHTML = '<div class="reader-loading">This page has no selectable text (scanned image). Use the page view.</div>'; return; }
    const container = document.createElement('div');
    container.className = 'epub-section pdf-text';
    const doc = document.createElement('div');
    lines.forEach(line => { const p = document.createElement('p'); p.textContent = line; doc.appendChild(p); });
    renderEpubContent(container, doc);
    body.replaceChildren(container);
    bindPdfText(container);
    restorePdfHighlights();
  } catch (error) {
    body.innerHTML = `<div class="reader-loading">Could not extract text.<br><small>${escapeHtml(error?.message || '')}</small></div>`;
  }
}

function bindPdfText(container) {
  container.addEventListener('click', event => {
    const wordEl = event.target.closest('.epub-word');
    if (wordEl) { openDictionary(wordEl, wordEl.dataset.word); return; }
  });
  container.addEventListener('mouseup', () => pdfHighlightSelection(container));
}

function pdfHighlightSelection(container) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) return;
  const text = selection.toString().trim();
  if (!text || text.length < 2) return;
  const range = selection.getRangeAt(0);
  if (!container.contains(range.commonAncestorContainer)) return;
  const mark = document.createElement('mark');
  mark.className = 'epub-highlight';
  try { range.surroundContents(mark); } catch { return; }
  selection.removeAllRanges();
  state.pdfMemory.highlights = state.pdfMemory.highlights || [];
  state.pdfMemory.highlights.push({ section: state.pdfPage, text: text.slice(0, 200) });
  savePdfMemory(state.pdfFile);
  recordActivity('highlight');
  showToast('Passage highlighted.', 'success');
}

function restorePdfHighlights() {
  const container = document.querySelector('.pdf-text');
  if (!container) return;
  container.querySelectorAll('.epub-highlight').forEach(mark => {
    const parent = mark.parentNode;
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    mark.remove();
    parent.normalize();
  });
  const highlights = (state.pdfMemory.highlights || []).filter(h => h && h.section === state.pdfPage);
  highlights.forEach(highlight => {
    if (!highlight.text) return;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const index = node.textContent.indexOf(highlight.text);
      if (index >= 0) {
        const range = document.createRange();
        range.setStart(node, index);
        range.setEnd(node, index + highlight.text.length);
        const mark = document.createElement('mark');
        mark.className = 'epub-highlight';
        try { range.surroundContents(mark); } catch { /* ignore */ }
        break;
      }
      node = walker.nextNode();
    }
  });
}

/* ------------------- EPUB reader ------------------- */

const epubMemoryPrefix = 'atelier-epub:';
state.epub = null;
state.epubIndex = 0;
state.epubSections = [];
state.epubMemory = { section: 0, highlights: [], note: '' };

function epubMemoryKey(file) { return `${epubMemoryPrefix}${file}`; }

function loadEpubMemory(file) {
  try { state.epubMemory = { section: 0, highlights: [], note: '', ...(JSON.parse(localStorage.getItem(epubMemoryKey(file))) || {}) }; }
  catch { state.epubMemory = { section: 0, highlights: [], note: '' }; }
}

function saveEpubMemory(file) {
  localStorage.setItem(epubMemoryKey(file), JSON.stringify(state.epubMemory));
}

function epubTitleFromPath(file) {
  let base = decodeURIComponent(file).split('/').pop() || '';
  base = base.replace(/\.epub$/i, '');
  return base.replace(/\s*-\s*Albert Camus$/i, '');
}

function showEpubReader(file) {
  window.scrollTo(0, 0);
  state.epubFile = file;
  state.epub = null;
  state.epubIndex = 0;
  state.epubSections = [];
  loadEpubMemory(file);
  const title = epubTitleFromPath(file);
  $('reader-view').innerHTML = `
    <div class="reader-shell">
      <header class="reader-bar">
        <button class="reader-back" id="reader-back" type="button">← Bibliothèque</button>
        <strong class="reader-title" id="reader-title">${escapeHtml(title)}</strong>
        <div class="reader-controls">
          <button class="reader-btn" data-epub="prev" type="button" aria-label="Previous section">‹</button>
          <input id="reader-page" type="number" min="1" value="1" aria-label="Section">
          <span class="reader-count" id="reader-count"></span>
          <button class="reader-btn" data-epub="next" type="button" aria-label="Next section">›</button>
          <button class="reader-btn bookmark" id="reader-bookmark" type="button">☆</button>
          <button class="reader-btn" data-epub="font-plus" type="button" title="Increase text size">A+</button>
          <button class="reader-btn" data-epub="font-minus" type="button" title="Decrease text size">A−</button>
        </div>
      </header>
      <div class="reader-body epub-body" id="reader-body"><div class="reader-loading">Opening the book… 🥐</div></div>
      <footer class="reader-footer">
        <div class="reader-progress"><i id="reader-progress" style="width:0%"></i></div>
        <textarea id="reader-note" placeholder="Vos notes sur cette lecture… (saved on this device)"></textarea>
        <div class="epub-tools"><span>Tap a word for the dictionary · select a passage to highlight.</span></div>
      </footer>
    </div>`;
  document.title = `${title} · Le Petit Atelier Français`;
  $('reader-back').addEventListener('click', () => { location.hash = '#view=library'; });
  $('reader-note').value = state.epubMemory.note || '';
  $('reader-note').addEventListener('input', event => { state.epubMemory.note = event.target.value; saveEpubMemory(state.epubFile); });
  $('reader-view').querySelectorAll('[data-epub]').forEach(button => button.addEventListener('click', () => {
    const action = button.dataset.epub;
    if (action === 'prev') epubNavigate(-1);
    else if (action === 'next') epubNavigate(1);
    else if (action === 'font-plus') epubFont(1);
    else if (action === 'font-minus') epubFont(-1);
  }));
  $('reader-bookmark').addEventListener('click', epubToggleBookmark);
  loadEpubDocument();
}

async function loadEpubDocument() {
  if (!window.JSZip) { $('reader-body').innerHTML = '<div class="reader-loading">The EPUB reader is unavailable.</div>'; return; }
  try {
    const response = await fetch(documentUrl(state.epubFile));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = await response.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    state.epubSections = await extractEpubSpine(zip);
    if (!state.epubSections.length) throw new Error('No content found in this EPUB.');
    state.epubIndex = Math.max(0, Math.min(state.epubSections.length - 1, state.epubMemory.section || 0));
    $('reader-count').textContent = `/ ${state.epubSections.length}`;
    $('reader-page').max = state.epubSections.length;
    $('reader-page').addEventListener('change', event => {
      const target = Math.max(1, Math.min(state.epubSections.length, Number(event.target.value) || 1));
      epubGoTo(target - 1);
    });
    $('reader-body').addEventListener('click', event => {
      const wordEl = event.target.closest('.epub-word');
      if (wordEl) { openDictionary(wordEl, wordEl.dataset.word); return; }
      const section = event.target.closest('.epub-section');
      if (section) epubHighlightSelection(event);
    });
    await epubGoTo(state.epubIndex);
  } catch (error) {
    console.error(error);
    $('reader-body').innerHTML = `<div class="reader-loading">Could not open this EPUB.<br><small>${escapeHtml(error.message || '')}</small></div>`;
  }
}

async function extractEpubSpine(zip) {
  const containerFile = zip.file('META-INF/container.xml');
  if (!containerFile) throw new Error('Not a valid EPUB (missing container.xml).');
  let containerXml = await containerFile.async('text');
  const rootfileMatch = containerXml.match(/full-path\s*=\s*["']([^"']+)["']/i)
    || containerXml.match(/<rootfile[^>]*full-path\s*:\s*([^>\s]+)/i);
  if (!rootfileMatch) throw new Error('Cannot locate the EPUB package file.');
  const opfPath = rootfileMatch[1].replace(/^\//, '');
  const opf = zip.file(opfPath);
  if (!opf) throw new Error('Cannot find the EPUB package.');
  const opfText = await opf.async('text');
  const baseDir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
  const spineIds = [];
  const spineMatch = opfText.match(/<spine[^>]*>([\s\S]*?)<\/spine>/i);
  if (spineMatch) {
    const idrefs = spineMatch[1].match(/idref\s*=\s*["']([^"']+)["']/gi) || [];
    idrefs.forEach(ref => { const m = ref.match(/idref\s*=\s*["']([^"']+)["']/i); if (m) spineIds.push(m[1]); });
  }
  const hrefById = {};
  const mediaById = {};
  const itemRe = /<item\b([^>]*)\/?>/gi;
  let itemMatch;
  while ((itemMatch = itemRe.exec(opfText))) {
    const attrs = itemMatch[1];
    const id = (attrs.match(/\bid\s*=\s*["']([^"']+)["']/i) || [])[1];
    const href = (attrs.match(/\bhref\s*=\s*["']([^"']+)["']/i) || [])[1];
    const mediaType = (attrs.match(/media-type\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (id && href) {
      hrefById[id] = href;
      mediaById[id] = mediaType || '';
    }
  }
  const sections = [];
  for (const id of spineIds) {
    if (!/xhtml|html/i.test(mediaById[id] || '')) continue;
    const href = hrefById[id];
    if (!href) continue;
    const full = normalizeEpubHref(baseDir + href);
    const decoded = decodeURIComponent(full.split('#')[0]);
    const file = zip.file(decoded);
    if (!file) continue;
    const text = await file.async('text');
    sections.push({ href: full, text });
  }
  if (!sections.length) {
    const seen = new Set();
    for (const id of Object.keys(mediaById)) {
      if (!/xhtml|html/i.test(mediaById[id] || '')) continue;
      const href = hrefById[id];
      if (!href) continue;
      const full = normalizeEpubHref(baseDir + href);
      const decoded = decodeURIComponent(full.split('#')[0]);
      if (seen.has(decoded)) continue;
      seen.add(decoded);
      const file = zip.file(decoded);
      if (!file) continue;
      const text = await file.async('text');
      sections.push({ href: full, text });
    }
  }
  return sections;
}

function normalizeEpubHref(href) {
  const parts = href.split('/');
  const stack = [];
  for (const part of parts) {
    if (part === '..') stack.pop();
    else if (part === '.' || part === '') continue;
    else stack.push(part);
  }
  return stack.join('/');
}

function htmlToPlain(html) {
  const el = document.createElement('div');
  el.innerHTML = html;
  el.querySelectorAll('script, style, head, title, meta').forEach(node => node.remove());
  return el;
}

function epubFontDir() {
  const saved = Number(localStorage.getItem('atelier-epub-font') || 0);
  return saved;
}

function epubGoTo(index, jumpToId) {
  const section = state.epubSections[index];
  if (!section) return;
  const body = $('reader-body');
  const fontPx = 17 + epubFontDir();
  body.style.fontSize = `${fontPx}px`;
  const container = document.createElement('div');
  container.className = 'epub-section';
  const doc = htmlToPlain(section.text);
  renderEpubContent(container, doc);
  body.replaceChildren(container);
  restoreEpubHighlights();
  state.epubIndex = index;
  state.epubMemory.section = index;
  state.epubMemory.lastRead = Date.now();
  saveEpubMemory(state.epubFile);
  $('reader-page').value = index + 1;
  $('reader-count').textContent = `/ ${state.epubSections.length}`;
  $('reader-progress').style.width = `${percent(index + 1, state.epubSections.length)}%`;
  updateEpubBookmarkButton();
  if (jumpToId) {
    const target = document.getElementById(jumpToId);
    if (target) target.scrollIntoView();
  } else {
    body.scrollTop = 0;
  }
}

function renderEpubContent(container, doc) {
  const allowed = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'em', 'strong', 'b', 'i', 'ol', 'ul', 'li', 'blockquote', 'br', 'div']);
  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) return;
    if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName.toLowerCase();
      if (tag === 'img') { node.remove(); return; }
      if (!allowed.has(tag)) { while (node.firstChild) node.parentNode?.insertBefore(node.firstChild, node); node.remove(); return; }
    }
    [...node.childNodes].forEach(walk);
  }
  walk(doc);
  // wrap text words for highlighting/dictionary
  const tags = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'BLOCKQUOTE', 'EM', 'STRONG', 'B', 'I', 'DIV']);
  doc.querySelectorAll('*').forEach(el => {
    if (!el.children.length && el.textContent.trim()) {
      [...el.childNodes].forEach(child => {
        if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
          const span = document.createElement('span');
          span.innerHTML = wordify(child.textContent);
          child.replaceWith(span);
        }
      });
    }
  });
  container.appendChild(doc);
}

function wordify(text) {
  const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return escaped.replace(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/gu, '<span class="epub-word" data-word="$1">$1</span>');
}

function epubNavigate(delta) {
  const target = state.epubIndex + delta;
  if (target >= 0 && target < state.epubSections.length) epubGoTo(target);
}

function epubFont(delta) {
  let size = epubFontDir() + delta;
  size = Math.max(-6, Math.min(8, size));
  localStorage.setItem('atelier-epub-font', String(size));
  epubGoTo(state.epubIndex);
}

function updateEpubBookmarkButton() {
  const btn = $('reader-bookmark');
  if (!btn) return;
  const bookmarked = (state.epubMemory.highlights || []).includes(state.epubIndex);
  btn.textContent = bookmarked ? '★' : '☆';
  btn.classList.toggle('active', bookmarked);
}

function epubToggleBookmark() {
  const highlights = state.epubMemory.highlights || [];
  const index = highlights.indexOf(state.epubIndex);
  if (index >= 0) highlights.splice(index, 1);
  else highlights.push(state.epubIndex);
  state.epubMemory.highlights = highlights;
  saveEpubMemory(state.epubFile);
  updateEpubBookmarkButton();
  recordActivity('reading');
}

function epubHighlightSelection(event) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) return;
  const text = selection.toString().trim();
  if (!text || text.length < 2) return;
  const range = selection.getRangeAt(0);
  const container = $('reader-body').querySelector('.epub-section');
  if (!container || !container.contains(range.commonAncestorContainer)) return;
  const highlight = document.createElement('mark');
  highlight.className = 'epub-highlight';
  try { range.surroundContents(highlight); } catch { return; }
  selection.removeAllRanges();
  const highlights = state.epubMemory.highlights || [];
  highlights.push({ section: state.epubIndex, id: `h-${Date.now()}`, text: text.slice(0, 200) });
  state.epubMemory.highlights = highlights;
  saveEpubMemory(state.epubFile);
  recordActivity('highlight');
  showToast('Passage highlighted.', 'success');
}

async function restoreEpubHighlights() {
  const marks = Array.from(document.querySelectorAll('.epub-highlight'));
  marks.forEach(mark => { const parent = mark.parentNode; while (mark.firstChild) parent.insertBefore(mark.firstChild, mark); mark.remove(); parent.normalize(); });
  const highlights = (state.epubMemory.highlights || []).filter(h => h && h.section === state.epubIndex);
  if (!highlights.length) return;
  for (const h of highlights) {
    if (!h.text) continue;
    const escaped = h.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const walker = document.createTreeWalker($('reader-body').querySelector('.epub-section'), NodeFilter.SHOW_TEXT);
    let node, found = false;
    while ((node = walker.nextNode())) {
      if (found) break;
      const idx = node.textContent.indexOf(h.text);
      if (idx >= 0) {
        const range = document.createRange();
        range.setStart(node, idx);
        range.setEnd(node, idx + h.text.length);
        const mark = document.createElement('mark');
        mark.className = 'epub-highlight';
        try { range.surroundContents(mark); found = true; } catch { /* partial */ }
      }
    }
  }
}

/* ------------------- Practice (dedicated section) ------------------- */

const PRACTICE_KEY = 'atelier-practice-v1';
let practiceQuestions = [];
let practiceIndex = 0;
let practiceMode = 'mixed';
let practiceSource = 'words';
let practiceDifficulty = 'all';
let practiceLength = 10;
let practiceLevel = 'A1';
let practiceRetryQueue = null;

const ROADMAP_KEY = 'atelier-roadmap-v1';
const ANSWERED_KEY = 'atelier-practice-ledger-v1';
const HISTORY_KEY = 'atelier-practice-history-v1';

const PRACTICE_DIFFICULTY = {
  easy: ['mc', 'matching', 'typing'],
  medium: ['mc', 'matching', 'typing', 'synonym', 'fill'],
  hard: ['mc', 'matching', 'typing', 'synonym', 'fill', 'order', 'grammar', 'spoken'],
  all: ['mc', 'matching', 'typing', 'synonym', 'fill', 'order', 'grammar', 'spoken']
};
let practiceRound = 0;
let practiceAnswers = [];

function practiceStats() {
  try { return JSON.parse(localStorage.getItem(PRACTICE_KEY)) || { xp: 0, streak: 0, best: 0, rounds: 0, answers: 0, correct: 0, last: null, days: {} }; }
  catch { return { xp: 0, streak: 0, best: 0, rounds: 0, answers: 0, correct: 0, last: null, days: {} }; }
}

function savePracticeStats(stats) {
  localStorage.setItem(PRACTICE_KEY, JSON.stringify(stats));
}

const PRACTICE_MODES = [
  { id: 'mixed', label: 'Mixed', emoji: '🎲', blurb: 'A bit of everything, auto‑picked.' },
  { id: 'matching', label: 'Matching', emoji: '🔗', blurb: 'Match French ↔ English pairs.' },
  { id: 'synonym', label: 'Synonyms', emoji: '🔁', blurb: 'Pick the closest meaning.' },
  { id: 'fill', label: 'Fill the blank', emoji: '✍️', blurb: 'Complete the sentence in French.' },
  { id: 'order', label: 'Word order', emoji: '🔀', blurb: 'Rebuild the sentence.' },
  { id: 'grammar', label: 'Grammar', emoji: '🧩', blurb: 'Choose the correct form.' },
  { id: 'spoken', label: 'Listen & write', emoji: '🎧', blurb: 'Hear it, then write it.' },
  { id: 'mc', label: 'Choice', emoji: '☑️', blurb: 'Classic multiple choice.' },
  { id: 'typing', label: 'Type it', emoji: '⌨️', blurb: 'Type the translation.' }
];

function practicePool() {
  let words = [];
  if (practiceSource === 'bank' && state.vocab?.levels?.[practiceLevel]) {
    words = state.vocab.levels[practiceLevel].map(word => ({ french: word.f, english: word.e, type: word.pos || 'vocab' }));
  } else if (practiceSource === 'lesson' && state.lesson?.vocabulary?.length) {
    words = state.lesson.vocabulary.map(word => ({
      french: (word.french || '').replace(/<[^>]+>/g, '').split('/')[0].trim(),
      english: word.english || '',
      type: word.type || 'vocab'
    })).filter(word => word.french);
  } else {
    const myWords = getWordList();
    if (myWords.length >= 6) {
      words = myWords.map(word => ({ french: word.french, english: word.english || '', type: word.type || 'vocab' }));
    } else {
      const fromAnalytics = state.analytics?.entities?.vocabulary || [];
      words = shuffle(fromAnalytics.map(entity => ({ french: entity.french, english: entity.english, type: entity.type }))).slice(0, 40);
    }
  }
  return unmasteredPool(words);
}

function practiceLines() {
  if (practiceSource === 'bank' && state.vocab?.levels?.[practiceLevel]) {
    return state.vocab.levels[practiceLevel]
      .map(word => word.f)
      .filter(phrase => { const words = phrase.split(/\s+/); return words.length >= 3 && words.length <= 8; })
      .slice(0, 120);
  }
  if (state.lesson?.transcript?.length) {
    return state.lesson.transcript
      .map(line => (line.french || '').replace(/<[^>]+>/g, '').trim().replace(/[«»“”]/g, ''))
      .filter(Boolean);
  }
  return [];
}

function grammarQuestions() {
  if (state.lesson?.grammar?.length) {
    return state.lesson.grammar.map((item, index) => ({
      title: item.title,
      answer: item.title,
      lesson: state.selected?.title || 'This lesson'
    }));
  }
  const entities = state.analytics?.entities?.grammar || [];
  return entities.map(item => ({
    title: item.title,
    lesson: item.lesson,
    answer: item.title,
    example: item.lesson
  }));
}

function synonymsFor(word, pool) {
  // If word has 2+ french tokens, treat each as a potential synonym-free check.
  // We approximate "synonym" practice: pick the french word whose english translation is closest.
  return shuffle(pool.filter(other => normalizeFrench(other.french) !== normalizeFrench(word.french))).slice(0, 3);
}

function distractorEnglish(word, pool) {
  return shuffle(pool.filter(other => normalizeFrench(other.french) !== normalizeFrench(word.french) && normalize(other.english) !== normalize(word.english))).slice(0, 3);
}

function buildPracticeQuestions(mode) {
  const pool = practicePool();
  if (!pool.length) return [];
  const lines = practiceLines();
  const questions = [];
  const used = new Set();

  const addMc = (word) => {
    const options = distractorEnglish(word, pool);
    questions.push({ type: 'mc', mode: 'mc', question: `What does “${word.french}” mean?`, options: shuffle([{ text: word.english, correct: true }, ...options.map(d => ({ text: d.english, correct: false }))]), answer: word.english, points: 10 });
  };

  const addTypingF = (word) => {
    questions.push({ type: 'typing', mode: 'typing', question: `Type the French for “${word.english}”:`, answer: word.french, hint: word.type, points: 12 });
  };

  const addSynonym = (word) => {
    const alternatives = [...distractorEnglish(word, pool).map(d => d.english)];
    const choices = shuffle([...alternatives, word.english]);
    questions.push({ type: 'mc', mode: 'synonym', question: `Which word is a close match for “${word.french}”?`, options: choices.map(text => ({ text, correct: normalize(text) === normalize(word.english) })), answer: word.english, points: 12 });
  };

  const addFill = (word) => {
    const sentence = lines.find(l => l.includes(word.french)) || lines[0];
    if (!sentence) return;
    const blanked = sentence.replace(word.french, '______');
    questions.push({ type: 'fill', mode: 'fill', question: `Complete: “${blanked}”`, answer: word.french, hint: word.english, points: 15 });
  };

  const addOrder = () => {
    const line = shuffle(lines).find(l => l.split(/\s+/).length >= 4 && l.split(/\s+/).length <= 8);
    if (!line) return;
    questions.push({ type: 'order', mode: 'order', question: 'Arrange these words into a French sentence:', answer: line.split(/\s+/).slice(0, 8).join(' '), points: 15 });
  };

  const addGrammar = () => {
    const grammar = grammarQuestions();
    if (!grammar.length) return;
    const item = shuffle(grammar)[0];
    questions.push({ type: 'grammar', mode: 'grammar', question: `Grammar: what is the concept from “${item.lesson}”?`, answer: item.title, hint: item.lesson, points: 15 });
  };

  const addSpoken = (word) => {
    questions.push({ type: 'spoken', mode: 'spoken', question: 'Listen, then write what you hear:', audio: word.french, answer: word.french, hint: word.english, points: 20 });
  };

  const addMatchingBatch = (words, pairs = 4) => {
    const batch = shuffle(words.slice()).slice(0, pairs);
    if (batch.length < 2) return;
    questions.push({ type: 'matching', mode: 'matching', prompt: 'Match each French word to its English meaning.', pairs: batch.map(w => ({ fr: w.french, en: w.english })), points: 30 });
  };

  const modes = mode === 'mixed' ? PRACTICE_DIFFICULTY[practiceDifficulty] || PRACTICE_DIFFICULTY.all : [mode];

  const sample = shuffle(pool).slice(0, practiceLength + 2);
  sample.forEach(word => {
    const m = shuffle(modes)[0];
    if (m === 'mc') addMc(word);
    else if (m === 'typing') addTypingF(word);
    else if (m === 'synonym') addSynonym(word);
    else if (m === 'fill') addFill(word);
    else if (m === 'spoken') addSpoken(word);
    else if (m === 'grammar') addGrammar();
  });

  if (modes.includes('order')) addOrder();
  if (modes.includes('matching')) addMatchingBatch(sample);
  const finalQuestions = shuffle(questions.filter(q => q.answer || q.pairs)).slice(0, practiceLength);
  if (practiceSource === 'bank') finalQuestions.forEach(q => { q.level = practiceLevel; });
  return finalQuestions;
}

function showPractice() {
  window.scrollTo(0, 0);
  hideAllMainViews();
  $('practice-view').hidden = false;
  document.documentElement.classList.remove('view-home');
  clearNavActive();
  $('practice-button')?.classList.add('active');
  closeMobileLibrary();
  state.view = 'practice';
  document.title = 'Practice · Le Petit Atelier Français';
  renderPractice();
}

function renderPractice() {
  const stats = practiceStats();
  const today = localDateKey();
  const streak = practiceToday(stats);
  renderPracticeHero(stats, streak);
}

function practiceToday(stats) {
  return stats.days?.[localDateKey()]?.rounds || 0;
}

function renderPracticeHero(stats, todayRounds) {
  const today = localDateKey();
  const currentLesson = state.selected;
  $('practice-view').innerHTML = `
    <header class="dashboard-hero practice-hero">
      <div><span class="kicker">Entraînement</span><h2>Practice, graded.</h2>
      <p>Pick a game or let it mix — every answer earns XP, builds your practice streak and tracks your best round.</p></div>
      <div class="practice-stats">
        <div class="practice-stat"><small>XP</small><b>${stats.xp}</b></div>
        <div class="practice-stat"><small>🔥 Streak</small><b>${stats.streak}${stats.streak === 1 ? ' day' : ' days'}</b></div>
        <div class="practice-stat"><small>Best round</small><b>${stats.best}%</b></div>
        <div class="practice-stat"><small>Rounds today</small><b>${todayRounds}</b></div>
      </div>
      <div class="practice-actions"><button class="button blue" id="practice-start" type="button">▶ Start</button><button class="button paper" id="practice-roadmap" type="button">🗺️ Roadmap</button><button class="button paper" id="practice-history" type="button">📜 History</button><button class="button paper" id="practice-reset" type="button">Reset stats</button></div>
    </header>
    <div class="practice-source">
      <span class="kicker" style="margin-right:10px">Source</span>
      <button class="word-filter ${practiceSource === 'lesson' ? 'active' : ''}" type="button" data-source="lesson" ${currentLesson ? '' : 'disabled'}>📖 This lesson${currentLesson ? ` — ${escapeHtml(currentLesson.title)}` : ''}</button>
      <button class="word-filter ${practiceSource === 'words' ? 'active' : ''}" type="button" data-source="words">🗒️ My word list</button>
      <button class="word-filter ${practiceSource === 'bank' ? 'active' : ''}" type="button" data-source="bank">📍 Vocabulary bank ${state.vocab ? `(${state.vocab.total})` : ''}</button>
      <span class="practice-source-hint">${practiceSource === 'lesson' ? `Questions come from “${escapeHtml(currentLesson?.title || 'this lesson')}” (${currentLesson?.type || ''}).` : practiceSource === 'bank' ? `Merged word bank from Duolingo, popmots and UFLF — filtered to level ${practiceLevel}.` : 'Questions come from every word you added.'}</span>
    </div>
    ${practiceSource === 'bank' ? `<div class="practice-source">
      <span class="kicker" style="margin-right:10px">Level</span>
      ${['A1', 'A2', 'B1', 'B2', 'C1'].map(level => `<button class="word-filter ${practiceLevel === level ? 'active' : ''}" type="button" data-level="${level}">${level}</button>`).join('')}
    </div>` : ''}
    <div class="practice-source">
      <span class="kicker" style="margin-right:10px">Difficulty</span>
      ${[['all','Tous'],['easy','Débutant'],['medium','Intermédiaire'],['hard','Avancé']].map(([id, label]) => `<button class="word-filter ${practiceDifficulty === id ? 'active' : ''}" type="button" data-difficulty="${id}">${label}</button>`).join('')}
      <span class="kicker" style="margin-right:10px;margin-left:14px">Length</span>
      ${[5, 10, 15].map(n => `<button class="word-filter ${practiceLength === n ? 'active' : ''}" type="button" data-length="${n}">${n} Q</button>`).join('')}
      <span class="practice-source-hint">Difficulty selects which question types appear — Débutant keeps it simple, Avancé adds word order, grammar and listen-and-write.</span>
    </div>
    <div class="practice-modes" role="tablist" aria-label="Practice formats">${PRACTICE_MODES.map(mode => `<button class="practice-mode ${mode.id === practiceMode ? 'active' : ''}" type="button" data-mode="${mode.id}" role="tab" aria-selected="${mode.id === practiceMode}"><span class="practice-mode-emoji">${mode.emoji}</span><div><b>${mode.label}</b><small>${mode.blurb}</small></div></button>`).join('')}</div>
    <div class="practice-stage" id="practice-stage"></div>`;
  $('practice-view').querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
    practiceMode = button.dataset.mode;
    renderPractice();
  }));
  $('practice-view').querySelectorAll('[data-source]').forEach(button => button.addEventListener('click', () => {
    if (button.disabled) return;
    practiceSource = button.dataset.source;
    renderPractice();
  }));
  $('practice-view').querySelectorAll('[data-difficulty]').forEach(button => button.addEventListener('click', () => {
    practiceDifficulty = button.dataset.difficulty;
    renderPractice();
  }));
  $('practice-view').querySelectorAll('[data-length]').forEach(button => button.addEventListener('click', () => {
    practiceLength = Number(button.dataset.length);
    renderPractice();
  }));
  $('practice-start').addEventListener('click', () => startPractice(practiceMode));
  $('practice-roadmap').addEventListener('click', () => renderRoadmap());
  $('practice-history').addEventListener('click', () => renderPracticeHistory());
  $('practice-reset').addEventListener('click', () => {
    if (confirm('Reset all practice stats?')) { localStorage.removeItem(PRACTICE_KEY); renderPractice(); }
  });
  $('practice-view').querySelectorAll('[data-level]').forEach(button => button.addEventListener('click', () => {
    practiceLevel = button.dataset.level;
    renderPractice();
  }));
}

function renderRoadmap() {
  const stats = roadmapStats();
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const cards = levels.map(level => {
    const bank = state.vocab?.levels?.[level] || [];
    const track = stats[level] || { done: 0, correct: 0, xp: 0 };
    const accuracy = track.done ? Math.round(track.correct / track.done * 100) : 0;
    const pct = bank.length ? Math.min(100, Math.round(track.done / bank.length * 100)) : 0;
    const badge = pct >= 90 ? '🏆' : pct >= 60 ? '⭐' : pct >= 25 ? '🔥' : '🌱';
    return `<div class="roadmap-level">
      <div class="roadmap-head"><span class="roadmap-badge">${badge}</span><div><b>${level}</b><small>${track.done}/${bank.length} words · ${accuracy}% accuracy</small></div><span class="roadmap-xp">${track.xp} XP</span></div>
      <div class="mastery-track"><i style="width:${pct}%"></i></div>
      <div class="roadmap-formats">all formats · reorder · choice · fill · matching · listen&amp;write</div>
      <button class="button blue small" type="button" data-practice-level="${level}">Practice ${level} →</button>
    </div>`;
  }).join('');
  $('practice-view').innerHTML = `
    <header class="wordlist-hero">
      <div><span class="kicker">Parcours</span><h2>French word roadmap</h2>
      <p>A1 → C1, from the merged Duolingo · popmots · UFLF bank (${state.vocab?.total || 0} words). Practice each level across every format — the roadmap tracks your words, accuracy and XP.</p></div>
      <div class="dashboard-actions"><button class="button blue" id="roadmap-practice" type="button">▶ Mixed round</button><button class="button paper" id="roadmap-back" type="button">← Back to practice</button></div>
    </header>
    <div class="roadmap">${cards}</div>`;
  $('practice-view').querySelectorAll('[data-practice-level]').forEach(button => button.addEventListener('click', () => {
    practiceSource = 'bank';
    practiceLevel = button.dataset.practiceLevel;
    renderPractice();
    startPractice(practiceMode);
  }));
  $('roadmap-practice').addEventListener('click', () => { practiceSource = 'bank'; renderPractice(); startPractice('mixed'); });
  $('roadmap-back').addEventListener('click', () => renderPractice());
}

function renderPracticeHistory() {
  const history = practiceHistory();
  const rounds = history.map((round, index) => {
    const date = new Date(round.at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const items = round.items.map((item, i) => {
      const ok = item.correct === true;
      const q = item.question || {};
      const user = escapeHtml(item.userAnswer || '(no answer)');
      const correctText = q.type === 'matching' ? 'all matching pairs' : escapeHtml(q.answer || '');
      return `<li class="review-row ${ok ? 'ok' : 'bad'}"><span class="review-mark">${ok ? '✓' : '✗'}</span><div><b>${inlineMarkdown(q.question || q.prompt || '')}</b><small class="review-user">You: ${user}</small>${ok ? '' : `<small class="review-correct">Answer: ${correctText}</small>`}</div></li>`;
    }).join('');
    return `<details class="history-round" ${index === 0 ? 'open' : ''}>
      <summary class="history-head"><span>${date}</span><span>${escapeHtml(round.mode)}${round.source === 'bank' ? ` · ${round.level}` : ''}</span><span class="history-score">${round.correct}/${round.total} · ${round.pct}%</span></summary>
      <ol class="history-items">${items || '<li>No items.</li>'}</ol>
      ${round.total - round.correct > 0 ? `<button class="button red small" type="button" data-redo-round="history-${index}">↺ Redo ${round.total - round.correct} missed</button>` : ''}
    </details>`;
  }).join('') || '<div class="empty-section">No practice history yet — finish a round to see it here.</div>';
  $('practice-view').innerHTML = `
    <header class="wordlist-hero">
      <div><span class="kicker">Historique</span><h2>Done exams &amp; practice</h2>
      <p>Completed rounds with your answers. Words you answered correctly are not asked again — you only see review &amp; mistakes here.</p></div>
      <div class="dashboard-actions"><button class="button paper" id="history-back" type="button">← Back to practice</button></div>
    </header>
    <div class="history-list">${rounds}</div>`;
  $('practice-view').querySelectorAll('[data-redo-round]').forEach(button => {
    const index = Number(button.dataset.redoRound.replace('history-', ''));
    button.addEventListener('click', () => {
      const round = history[index];
      if (!round) return;
      practiceRetryQueue = round.items.filter(item => item.correct !== true).map(item => ({ ...item.question }));
      renderPractice();
      startPractice('mixed');
    });
  });
  $('history-back').addEventListener('click', () => renderPractice());
}

async function startPractice(mode) {
  if (practiceSource === 'lesson') {
    const target = state.selected || state.manifest?.lessons?.[0];
    if (target && (!state.lesson || state.selected?.slug !== state.lesson?.slug)) {
      try {
        const response = await siteFetch(target.path);
        if (response.ok) { state.selected = target; state.lesson = parseLesson(await response.text()); }
      } catch { /* keep whatever lesson is loaded */ }
    }
  } else if (!state.lesson?.transcript?.length && state.manifest?.lessons?.[0]) {
    try {
      const response = await siteFetch(state.manifest.lessons[0].path);
      if (response.ok) state.lesson = parseLesson(await response.text());
    } catch { /* keep whatever lesson is loaded */ }
  }
  practiceMode = mode || practiceMode;
  if (practiceRetryQueue && practiceRetryQueue.length) {
    practiceQuestions = practiceRetryQueue;
    practiceRetryQueue = null;
  } else {
    practiceQuestions = buildPracticeQuestions(practiceMode, practiceDifficulty, practiceLength);
  }
  practiceIndex = 0;
  practiceAnswers = [];
  if (!practiceQuestions.length) {
    const stage = $('practice-stage');
    if (stage) stage.innerHTML = '<div class="empty-section">No material yet — add some words, or open a lesson and choose “This lesson”.</div>';
    return;
  }
  practiceRound += 1;
  renderPracticeQuestion();
}

function renderPracticeQuestion() {
  const question = practiceQuestions[practiceIndex];
  const count = practiceQuestions.length;
  const stage = $('practice-stage');
  let body = '';
  if (question.type === 'mc') {
    body = `<div class="quiz-form">${question.options.map((option, index) => `<label class="answer-label"><input type="radio" name="practicemc" value="${index}"><span>${inlineMarkdown(option.text)}</span></label>`).join('')}</div>`;
  } else if (question.type === 'typing' || question.type === 'fill') {
    body = `<label class="answer-label fill"><span>✍ ${question.type === 'fill' ? 'Complete the sentence:' : 'Type your answer:'}</span><input class="fill-input" type="text" autocomplete="off" spellcheck="false" aria-label="Your answer"></label>`;
  } else if (question.type === 'spoken') {
    body = `<div class="spoken-wrap"><button class="button paper" id="practice-speak" type="button">🔊 Hear it again</button><label class="answer-label fill"><span>✍ Write what you heard:</span><input class="fill-input" type="text" autocomplete="off" spellcheck="false" aria-label="Your answer"></label></div>`;
  } else if (question.type === 'grammar') {
    body = `<label class="answer-label fill"><span>🧩 Type the grammar concept:</span><input class="fill-input" type="text" autocomplete="off" spellcheck="false" aria-label="Your answer"></label>`;
  } else if (question.type === 'order') {
    body = `<div class="order-area"><div class="order-src" id="practice-src"></div><ol class="order-target" id="practice-target"></ol></div>`;
  } else if (question.type === 'matching') {
    body = `<div class="matching-area" id="practice-matching"></div>`;
  }
  stage.innerHTML = `
    <div class="quiz-question practice-question" data-qtype="${question.type}">
      <div class="quiz-prompt">${practiceIndex + 1} / ${count} · ${question.points} XP · ${escapeHtml(question.mode || question.type)}</div>
      <div class="quiz-prompt-title">${inlineMarkdown(question.question || question.prompt || '')}</div>
      ${question.hint ? `<div class="practice-hint">💡 ${escapeHtml(question.hint)}</div>` : ''}
      ${body}
      <p class="question-feedback practice-feedback" hidden></p>
    </div>
    <div class="quiz-footer">
      <button class="button blue" id="practice-check" type="button"${question.type === 'matching' ? ' disabled' : ''}>Check</button>
      <button class="button paper" id="practice-skip" type="button">Skip</button>
      <span class="quiz-score">${practiceIndex + 1} / ${count}</span>
    </div>`;
  if (question.type === 'order') {
    const expected = question.answer.split(/\s+/).slice(0, 8);
    const source = shuffle(expected);
    const src = $('practice-src');
    const target = $('practice-target');
    source.forEach(word => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'order-chip'; chip.textContent = word;
      chip.addEventListener('click', () => {
        chip.remove();
        const item = document.createElement('li');
        item.className = 'order-chip'; item.textContent = word;
        item.addEventListener('click', () => { item.remove(); src.appendChild(chip); });
        target.appendChild(item);
      });
      src.appendChild(chip);
    });
  } else if (question.type === 'matching') {
    renderMatching($('practice-matching'), question);
  } else if (question.type === 'spoken') {
    const speakBtn = $('practice-speak');
    if (speakBtn) speakBtn.addEventListener('click', () => speak(question.audio, speakBtn));
    const repeat = document.createElement('button');
    repeat.type = 'button';
    repeat.className = 'button paper';
    repeat.textContent = '🎤 Répéter';
    repeat.addEventListener('click', () => {
      const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Rec) { showToast('Pas de reconnaissance vocale. Écrivez ce que vous entendez.', 'error'); return; }
      const rec = new Rec();
      rec.lang = 'fr-FR';
      rec.onresult = event => {
        const input = document.querySelector('#practice-stage input');
        if (input) input.value = event.results[0][0].transcript;
      };
      rec.onerror = () => showToast('Micro indisponible. Écrivez la phrase.', 'error');
      rec.start();
    });
    speakBtn?.parentElement?.appendChild(repeat);
  }
  $('practice-check').addEventListener('click', checkPractice);
  $('practice-skip').addEventListener('click', () => { practiceAnswers.push({ q: practiceIndex, correct: null }); advancePractice(); });
  stage.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function speakInline(text) {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    const frenchVoice = voices.find(voice => voice.lang?.toLowerCase().startsWith('fr'));
    if (frenchVoice) utterance.voice = frenchVoice;
    window.speechSynthesis.speak(utterance);
  }
}

function renderMatching(container, question) {
  const pairs = question.pairs;
  const left = shuffle(pairs.map((pair, i) => ({ id: i, label: pair.fr, pair: pair.en })));
  const right = shuffle(pairs.map((pair, i) => ({ id: i, label: pair.en, pair: pair.fr })));
  question.__matched = 0;
  const field = container.closest('.practice-question');
  if (field) field.dataset.done = '0';
  const sel = { fr: null, en: null };
  const byId = (side, id) => container.querySelector(`.match-chip[data-side="${side}"][data-id="${id}"]`);
  container.innerHTML = `
    <div class="matching-col">${left.map(i => `<button class="match-chip" type="button" data-side="fr" data-id="${i.id}">${escapeHtml(i.label)}</button>`).join('')}</div>
    <div class="matching-col">${right.map(i => `<button class="match-chip" type="button" data-side="en" data-id="${i.id}">${escapeHtml(i.label)}</button>`).join('')}</div>
    <div class="matching-status" id="m-status">Tap a French word, then its meaning. Correct pairs lock green.</div>`;
  const status = container.querySelector('#m-status');
  const markSel = () => container.querySelectorAll('.match-chip').forEach(b => b.classList.toggle('selected', sel[b.dataset.side] === Number(b.dataset.id) && !b.classList.contains('matched')));
  container.querySelectorAll('.match-chip').forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('matched')) return;
    const side = btn.dataset.side;
    sel[side] = sel[side] === Number(btn.dataset.id) ? null : Number(btn.dataset.id);
    markSel();
    if (sel.fr !== null && sel.en !== null) {
      if (sel.fr === sel.en) {
        byId('fr', sel.fr).classList.add('matched', 'ok');
        byId('en', sel.en).classList.add('matched', 'ok');
        question.__matched += 1;
        status.className = 'matching-status ok';
        status.textContent = question.__matched === pairs.length ? '✓ Tout est correct ! All matched!' : `✓ ${question.__matched}/${pairs.length} matched`;
        sel.fr = sel.en = null;
        markSel();
        if (question.__matched === pairs.length) {
          const done = container.closest('.practice-question');
          if (done) done.dataset.done = '1';
          const check = $('practice-check');
          if (check) check.disabled = false;
        }
      } else {
        const fr = left.find(l => l.id === sel.fr);
        const en = right.find(r => r.id === sel.en);
        byId('fr', sel.fr).classList.add('wrong');
        byId('en', sel.en).classList.add('wrong');
        status.className = 'matching-status bad';
        status.textContent = `✗ “${fr.label}” is “${fr.pair}”, not “${en.label}”.`;
        const tempF = sel.fr; const tempE = sel.en;
        sel.fr = sel.en = null;
        markSel();
        setTimeout(() => { byId('fr', tempF).classList.remove('wrong'); byId('en', tempE).classList.remove('wrong'); }, 700);
      }
    }
  }));
}

function gradeAnswerValue(question, element) {
  if (question.type === 'mc') {
    const selected = element.querySelector('input:checked');
    return selected ? question.options[Number(selected.value)].correct : false;
  }
  if (question.type === 'matching') {
    return element.dataset.done === '1';
  }
  if (question.type === 'order') {
    const words = [...element.querySelectorAll('.order-target .order-chip')].map(node => node.textContent.trim()).join(' ');
    return normalize(words) === normalize(question.answer);
  }
  if (question.type === 'spoken' || question.type === 'fill' || question.type === 'grammar' || question.type === 'typing') {
    const value = element.querySelector('.fill-input')?.value || '';
    if (question.type === 'grammar') return answerKey(value) === answerKey(question.answer);
    return answerKey(value) === answerKey(question.answer);
  }
  return false;
}

function expectedAnswerText(question) {
  let expected = '';
  if (question.type === 'mc') expected = question.answer;
  else if (question.type === 'matching') expected = '';
  else if (question.type === 'order' || question.type === 'fill' || question.type === 'spoken' || question.type === 'grammar') expected = question.answer;
  return expected || 'Try again.';
}

function checkPractice() {
  const question = practiceQuestions[practiceIndex];
  const field = document.querySelector('.practice-question');
  const check = $('practice-check');
  const isCorrect = gradeAnswerValue(question, field);
  const feedback = field.querySelector('.question-feedback');
  if (!isCorrect && question.type === 'matching') {
    field.classList.remove('correct', 'incorrect');
    if (feedback) { feedback.hidden = false; feedback.innerHTML = '⚠️ Match all pairs correctly first.'; }
    return;
  }
  recordAnswered(question, isCorrect);
  field.classList.remove('correct', 'incorrect');
  field.classList.add(isCorrect ? 'correct' : 'incorrect');
  if (feedback) {
    feedback.hidden = false;
    feedback.innerHTML = isCorrect ? '✓ Correct.' : `The answer: <b>${inlineMarkdown(expectedAnswerText(question))}</b>`;
  }
  if (!isCorrect) {
    check.innerHTML = '↺ Try again';
    check.onclick = () => checkPractice();
    return;
  }
  recordPracticeCorrect(question.points);
  check.innerHTML = 'Next →';
  check.onclick = () => {
    const userAnswer = capturePracticeAnswer(question);
    practiceAnswers.push({ q: practiceIndex, correct: true, userAnswer, question });
    creditRoadmap(question, true);
    advancePractice();
  };
}

function answeredLedger() {
  try { return JSON.parse(localStorage.getItem(ANSWERED_KEY)) || {}; }
  catch { return {}; }
}

function answeredWordKey(wordOrQuestion) {
  const french = wordOrQuestion?.french || wordOrQuestion?.audio || (wordOrQuestion?.question || '').replace(/<[^>]+>/g, '');
  return normalizeFrench(french).slice(0, 80);
}

function recordAnswered(question, isCorrect) {
  const key = answeredWordKey(question);
  if (!key) return;
  const ledger = answeredLedger();
  const entry = ledger[key] || { ok: false, tries: 0 };
  entry.tries += 1;
  if (isCorrect) entry.ok = true;
  entry.at = Date.now();
  ledger[key] = entry;
  localStorage.setItem(ANSWERED_KEY, JSON.stringify(ledger));
}

function unmasteredPool(pool) {
  if (!pool.length) return pool;
  const ledger = answeredLedger();
  const fresh = pool.filter(word => {
    const entry = ledger[answeredWordKey(word)];
    return !entry || !entry.ok;
  });
  return fresh.length ? fresh : pool;
}

function practiceHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; }
  catch { return []; }
}

function savePracticeHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
}

function roadmapStats() {
  try { return JSON.parse(localStorage.getItem(ROADMAP_KEY)) || {}; }
  catch { return {}; }
}

function creditRoadmap(question, isCorrect) {
  if (!question || !question.level) return;
  const stats = roadmapStats();
  const level = stats[question.level] || { done: 0, correct: 0, xp: 0 };
  level.done += 1;
  if (isCorrect) {
    level.correct += 1;
    level.xp += question.points || 10;
  }
  stats[question.level] = level;
  localStorage.setItem(ROADMAP_KEY, JSON.stringify(stats));
}

function capturePracticeAnswer(question) {
  const field = document.querySelector('.practice-question');
  if (!field) return '';
  if (question.type === 'mc') {
    const selected = field.querySelector('input:checked');
    if (!selected) return '(no answer)';
    const option = question.options[Number(selected.value)];
    return option ? option.text : '(no answer)';
  }
  if (question.type === 'order') {
    return [...field.querySelectorAll('.order-target .order-chip')].map(node => node.textContent.trim()).join(' ') || '(no answer)';
  }
  if (question.type === 'matching') {
    return field.querySelector('.matching-status')?.classList.contains('ok') ? '✓ matched' : '(no match)';
  }
  const value = field.querySelector('.fill-input, .write-input')?.value;
  return value && value.trim() ? value.trim() : '(no answer)';
}

function recordPracticeCorrect(points = 10) {
  const stats = practiceStats();
  stats.xp = (stats.xp || 0) + points;
  stats.answers = (stats.answers || 0) + 1;
  stats.correct = (stats.correct || 0) + 1;
  updatePracticeStreak(stats);
  savePracticeStats(stats);
  recordActivity('practice');
}

function updatePracticeStreak(stats) {
  const today = localDateKey();
  stats.days = stats.days || {};
  stats.days[today] = { rounds: (stats.days[today]?.rounds || 0) + 1, xp: (stats.days[today]?.xp || 0) };
  const yesterday = localDateKey(new Date(Date.now() - 86400000));
  if (stats.last !== today) {
    stats.streak = stats.last === yesterday ? (stats.streak || 0) + 1 : 1;
  }
  stats.last = today;
}

function advancePractice() {
  practiceIndex += 1;
  if (practiceIndex >= practiceQuestions.length) finishPractice();
  else renderPracticeQuestion();
}

function finishPractice() {
  const total = practiceQuestions.length;
  const reviewed = practiceAnswers.filter(a => a && a.correct !== null && a.correct !== undefined);
  const correct = reviewed.filter(a => a.correct === true).length;
  const pct = total ? Math.round(correct / total * 100) : 0;
  const stats = practiceStats();
  stats.best = Math.max(stats.best || 0, pct);
  stats.rounds = (stats.rounds || 0) + 1;
  savePracticeStats(stats);
  const rows = practiceQuestions.map((question, index) => {
    const answer = practiceAnswers[index];
    if (!answer) return '';
    const ok = answer.correct === true;
    const user = escapeHtml(answer.userAnswer || '(no answer)');
    const correctAnswer = question.type === 'matching' ? 'the matching pairs' : escapeHtml(question.answer || '');
    return `<li class="review-row ${ok ? 'ok' : 'bad'}"><span class="review-mark">${ok ? '✓' : '✗'}</span><div><b>${inlineMarkdown(question.question || question.prompt || '')}</b><small class="review-user">You: ${user}</small>${ok ? '' : `<small class="review-correct">Answer: ${correctAnswer}</small>`}</div></li>`;
  }).join('');
  const missed = practiceQuestions.filter((_, index) => !(practiceAnswers[index]?.correct === true));
  const history = practiceHistory();
  history.unshift({
    at: Date.now(),
    mode: practiceMode,
    source: practiceSource,
    level: practiceLevel,
    total, correct, pct,
    items: practiceQuestions.map((question, index) => {
      const answer = practiceAnswers[index];
      return { question, correct: answer?.correct === true, userAnswer: answer?.userAnswer || '' };
    })
  });
  savePracticeHistory(history);
  $('practice-stage').innerHTML = `<div class="practice-done">
    <span>🎉</span><b>Round finished!</b>
    <p>${correct}/${total} correct · <b>${pct}%</b></p>
    <div class="practice-stats-inline"><span>🔥 Streak <b>${stats.streak}</b></span><span>✨ XP <b>${stats.xp}</b></span><span>🏆 Best <b>${stats.best}%</b></span></div>
    <div class="practice-review"><h4>Answer review</h4><ol>${rows || '<li>No answers recorded.</li>'}</ol></div>
    ${missed.length ? `<button class="button red" id="practice-retry" type="button">↺ Retry ${missed.length} missed</button>` : ''}
    <button class="button blue" id="practice-round" type="button">Another round</button>
  </div>`;
  const retry = $('practice-retry');
  if (retry) retry.addEventListener('click', () => {
    practiceRetryQueue = missed.map(question => ({ ...question }));
    startPractice(practiceMode);
  });
  $('practice-round').addEventListener('click', () => startPractice(practiceMode));
  const statEls = document.querySelectorAll('.practice-stat b');
  if (statEls.length >= 4) {
    statEls[0].textContent = stats.xp;
    statEls[1].textContent = `${stats.streak}${stats.streak === 1 ? ' day' : ' days'}`;
    statEls[2].textContent = `${stats.best}%`;
    statEls[3].textContent = practiceToday(stats);
  }
}

/* ------------------- Phonétique ------------------- */

const PHONEMES = [
  {
    group: 'Voyelles orales', tip: 'Vowels — short, tense, never diphthongised.',
    items: [
      { ipa: 'i', letters: 'i · î · y', words: ['si', 'ville', 'fini'], note: 'like “see” but shorter and tenser.' },
      { ipa: 'e', letters: 'é · er · ez', words: ['été', 'café', 'parler'], note: 'closed e, like “lay” without the diphthong.' },
      { ipa: 'ɛ', letters: 'è · ê · ai · ei', words: ['tête', 'sel', 'mais'], note: 'open e, like “bed”.' },
      { ipa: 'a', letters: 'a · à', words: ['chat', 'table', 'là'], note: 'like “father” but shorter.' },
      { ipa: 'ɑ', letters: 'â · some a', words: ['pâte', 'âge'], note: 'back a — less common, merges with “a”.' },
      { ipa: 'o', letters: 'o · au · eau', words: ['mot', 'eau', 'rose'], note: 'closed o, like “go” without the w.' },
      { ipa: 'ɔ', letters: 'o · au', words: ['port', 'bonjour', 'or'], note: 'open o, like “pot”.' },
      { ipa: 'u', letters: 'ou', words: ['tout', 'cou', 'vous'], note: 'like “moon”.' },
      { ipa: 'y', letters: 'u · û', words: ['tu', 'rue', 'sûr'], note: 'like “ee” but with rounded lips.' },
      { ipa: 'ø', letters: 'eu · œu (closed)', words: ['peu', 'deux', 'creux'], note: 'rounded “ay”, like German ö.' },
      { ipa: 'œ', letters: 'eu · œ (open)', words: ['seur', 'cœur', 'heure'], note: 'rounded “eh”, between “eh” and “uh”.' },
      { ipa: 'ə', letters: 'e (weak)', words: ['le', 'petit', 'de'], note: 'the whispered “uh” of unstressed e.' }
    ]
  },
  {
    group: 'Voyelles nasales', tip: 'Nasal vowels — air escapes through the nose. The following n/m is not pronounced.',
    items: [
      { ipa: 'ɑ̃', letters: 'an · am · en · em', words: ['sans', 'temps', 'enfant'], note: 'nasal “ah”, like a hummed “ah”.' },
      { ipa: 'ɛ̃', letters: 'in · im · ain · ein · yn', words: ['pain', 'vin', 'main'], note: 'nasal “eh”, like “sam” through the nose.' },
      { ipa: 'ɔ̃', letters: 'on · om', words: ['bon', 'mon', 'nom'], note: 'nasal “oh”, hummed.' },
      { ipa: 'œ̃', letters: 'un · um', words: ['un', 'parfum', 'brun'], note: 'nasal “uh” — merges with “in” for many speakers.' }
    ]
  },
  {
    group: 'Semi-voyelles', tip: 'Glides — the lips/tongue in transition.',
    items: [
      { ipa: 'j', letters: 'i + vowel · ill · y', words: ['pied', 'fille', 'yeux', 'travailler'], note: 'like “y” in “yes”.' },
      { ipa: 'w', letters: 'ou + vowel · oi', words: ['oui', 'moi', 'toi'], note: 'like “w” in “water”.' },
      { ipa: 'ɥ', letters: 'u + vowel', words: ['huit', 'nuit', 'suis'], note: 'rounded “w” — like the glide before “ü”.' }
    ]
  },
  {
    group: 'Consonnes', tip: 'Consonants are crisp; final ones are usually silent.',
    items: [
      { ipa: 'ʁ', letters: 'r', words: ['Paris', 'rouge', 'regarder'], note: 'uvular r — a soft gargle at the back of the throat.' },
      { ipa: 'ʃ', letters: 'ch', words: ['chat', 'chercher', 'cochon'], note: 'like “sh” in “shop”.' },
      { ipa: 'ʒ', letters: 'j · ge', words: ['je', 'jour', 'rouge'], note: 'like the “s” in “measure”.' },
      { ipa: 'ɲ', letters: 'gn', words: ['agneau', 'montagne', 'signe'], note: 'like “ny” in “canyon”.' },
      { ipa: 'ŋ', letters: 'ng (loanwords)', words: ['parking', 'camping'], note: 'like “ng” in “sing”.' },
      { ipa: 'k', letters: 'c · qu · k · ch', words: ['café', 'quoi', 'kilo'], note: 'like “k”, always — never soft before e/i.' },
      { ipa: 'g', letters: 'g (before a/o/u) · gu (before e/i)', words: ['gare', 'guitare', 'long'], note: 'like “g” in “go”.' },
      { ipa: 's', letters: 's · ss · ç · c (before e/i)', words: ['sac', 'poisson', 'français'], note: 'like “s” in “see”.' },
      { ipa: 'z', letters: 'z · s between vowels', words: ['zéro', 'maison', 'rose'], note: 'like “z” in “zoo”.' },
      { ipa: 'f', letters: 'f · ph', words: ['fille', 'photo', 'chatte'], note: 'like “f” in “fine”.' },
      { ipa: 'v', letters: 'v', words: ['vous', 'verre', 'vive'], note: 'like “v” in “very”.' },
      { ipa: 'l', letters: 'l', words: ['livre', 'aller', 'table'], note: 'like “l”, always clear (no dark l).' }
    ]
  },
  {
    group: 'Sons liés', tip: 'Special connections between words.',
    items: [
      { ipa: 'liaison', letters: 'consonants between vowels', words: ['les amis', 'nous avons', 'un ami'], note: 'silent final consonant becomes pronounced before a vowel.' },
      { ipa: 'h muet', letters: 'h', words: ['l’homme', 'les hôtels'], note: 'silent h acts like no consonant — liaison and elision apply.' }
    ]
  }
];

function showPhonetics() {
  window.scrollTo(0, 0);
  hideAllMainViews();
  $('phonetics-view').hidden = false;
  document.documentElement.classList.remove('view-home');
  clearNavActive();
  $('phonetics-button')?.classList.add('active');
  closeMobileLibrary();
  state.view = 'phonetics';
  document.title = 'Phonétique · Le Petit Atelier Français';
  renderPhonetics();
}

function renderPhonetics() {
  const sections = PHONEMES.map(group => `
    <section class="library-collection">
      <div class="library-col-head"><span class="library-emoji">🔤</span><div><h3>${escapeHtml(group.group)}</h3><p>${escapeHtml(group.tip || '')}</p></div><span class="mini-stat">${group.items.length}</span></div>
      <div class="phoneme-grid">${group.items.map(sound => `
        <article class="phoneme-card">
          <div class="phoneme-head"><span class="phoneme-ipa">/${sound.ipa}/</span><div><b>${escapeHtml(sound.letters)}</b></div>
          <button class="speak-button" type="button" data-sound-example="${escapeHtml(sound.words.join(' '))}" aria-label="Pronounce ${escapeHtml(sound.ipa)}" title="Pronounce">🔊</button></div>
          <div class="phoneme-words">${sound.words.map(word => `<button class="phoneme-word" type="button" data-sound-word="${escapeHtml(word)}">${escapeHtml(word)}</button>`).join('<span>·</span>')}</div>
          <p class="phoneme-note">${escapeHtml(sound.note)}</p>
        </article>`).join('')}</div>
    </section>`).join('');
  $('phonetics-view').innerHTML = `
    <header class="wordlist-hero">
      <div><span class="kicker">Phonétique</span>
      <h2>The sounds of French</h2>
      <p>Every phoneme with the letters that spell it, examples to hear — and what to watch for. Tap 🔊 to listen.</p></div>
      <div class="wordlist-stats"><div class="wordlist-stat"><small>Sound groups</small><b>${PHONEMES.length}</b></div><div class="wordlist-stat"><small>Phonemes</small><b>${PHONEMES.reduce((sum, g) => sum + g.items.length, 0)}</b></div></div>
    </header>
    <div class="library-list">${sections}</div>`;
  $('phonetics-view').querySelectorAll('[data-sound-word]').forEach(button => button.addEventListener('click', () => speak(button.dataset.soundWord, button)));
  $('phonetics-view').querySelectorAll('[data-sound-example]').forEach(button => button.addEventListener('click', event => speak(button.dataset.soundExample, event.currentTarget)));
}

async function loadLesson(item, requestedTab = null) {
  if (!item) return;
  if (!item.custom && !isLessonUnlocked(item.slug)) {
    showToast('Finish the previous lesson with at least 50% on the exam to unlock this one.');
    replaceRoute({ view: 'home' });
    showHome();
    return;
  }
  showLoading();
  try {
    state.selected = item;
    if (item.custom) {
      const pack = getCustomPacks().find(p => p.id === item.customId || p.slug === item.slug);
      if (!pack) throw new Error('Custom homework pack not found.');
      state.lesson = customPackToLesson(pack);
    } else {
      const response = await siteFetch(item.path);
      if (!response.ok) throw new Error(`Lesson returned ${response.status} at ${response.url}.`);
      state.lesson = parseLesson(await response.text());
    }
    localStorage.setItem(LAST_KEY, item.slug);
    state.wordType = 'all';
    state.cardIndex = 0;
    state.cardRevealed = false;
    hydrateLessonHeader();
    const tabs = availableTabs();
    const preferred = item.type === 'guide' ? 'overview' : 'transcript';
    state.activeTab = tabs.some(tab => tab.id === requestedTab) ? requestedTab : (tabs.find(tab => tab.id === preferred)?.id || tabs[0]?.id);
    renderTabs();
    renderActiveTab();
    updateProgress();
    replaceRoute({ slug: item.slug, tab: state.activeTab });
    showLesson();
    renderLibrary();
    document.title = `${item.title} · Le Petit Atelier Français`;
  } catch (error) {
    console.error(error);
    showError(`${error.message} Check the lesson path and rebuild the content manifest. (tried: ${item?.path}, base: ${SITE_BASE.href})`);
  }
}

function hydrateLessonHeader() {
  const item = state.selected;
  const metadata = state.lesson.metadata;
  $('lesson-emoji').textContent = item.emoji;
  $('lesson-type').textContent = item.type;
  $('lesson-level').textContent = item.level;
  $('lesson-duration').textContent = item.duration || '';
  $('lesson-title').textContent = item.title;
  $('lesson-description').textContent = item.description || '';
  $('poster-word').textContent = ({ podcast: 'ÉCOUTEZ!', book: 'LISEZ!', article: 'LISEZ!', video: 'REGARDEZ!', guide: 'RÉVISEZ!' })[item.type] || 'APPRENEZ!';
  const source = externalUrl(metadata.source_url || item.source_url);
  const apple = externalUrl(metadata.apple_url || item.apple_url);
  $('source-actions').innerHTML = [`<button class="button paper" id="practice-this-lesson" type="button">🎲 Practice this lesson</button>`, source ? `<a class="button blue" href="${escapeHtml(source)}" target="_blank" rel="noopener">Open original source ↗</a>` : '', apple ? `<a class="button paper" href="${escapeHtml(apple)}" target="_blank" rel="noopener">Apple Podcasts ↗</a>` : ''].join('');
  const practiceLesson = $('practice-this-lesson');
  if (practiceLesson) practiceLesson.addEventListener('click', () => {
    practiceSource = 'lesson';
    location.hash = '#view=practice';
  });
  renderAudio(metadata);
}

function renderAudio(metadata) {
  const embed = externalUrl(metadata.audio_embed);
  const audio = externalUrl(metadata.audio_url);
  const section = $('audio-section');
  if (!embed && !audio) { section.hidden = true; $('audio-player').innerHTML = ''; return; }
  section.hidden = false;
  $('audio-player').innerHTML = embed ? `<iframe title="Embedded audio player" src="${escapeHtml(embed)}" loading="lazy" allow="autoplay" sandbox="allow-scripts allow-same-origin allow-popups allow-forms"></iframe>` : `<audio controls preload="metadata" src="${escapeHtml(audio)}">Your browser does not support the audio element.</audio>`;
}

function availableTabs() {
  const lesson = state.lesson;
  const tabs = [];
  if (lesson.overview) tabs.push({ id: 'overview', label: '☕ Overview' });
  if (lesson.transcript.length) tabs.push({ id: 'transcript', label: `💬 Transcript (${lesson.transcript.length})` });
  if (lesson.grammar.length) tabs.push({ id: 'grammar', label: `🧩 Grammar (${lesson.grammar.length})` });
  if (lesson.vocabulary.length) tabs.push({ id: 'vocabulary', label: `📚 Words (${lesson.vocabulary.length})` });
  if (lesson.collocations.length) tabs.push({ id: 'collocations', label: '🧠 Collocations' });
  if (lesson.notes) tabs.push({ id: 'notes', label: '📌 Notes' });
  if (lesson.flashcards.length) tabs.push({ id: 'flashcards', label: `🃏 Flashcards (${lesson.flashcards.length})` });
  if (lesson.examGuide || lesson.exam.length) tabs.push({ id: 'exam', label: `🎓 Exam${lesson.exam.length ? ` (${lesson.exam.length})` : ''}` });
  lesson.extras.forEach((extra, index) => tabs.push({ id: `extra-${index}`, label: `📝 ${extra.title}` }));
  return tabs;
}

function renderTabs() {
  $('lesson-tabs').innerHTML = availableTabs().map(tab => `<button class="tab-button ${tab.id === state.activeTab ? 'active' : ''}" type="button" role="tab" aria-selected="${tab.id === state.activeTab}" data-tab="${tab.id}">${escapeHtml(tab.label)}</button>`).join('');
  $('lesson-tabs').querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
    state.activeTab = button.dataset.tab;
    renderTabs(); renderActiveTab(); replaceRoute({ slug: state.selected.slug, tab: state.activeTab });
    $('tab-panel').focus({ preventScroll: true });
  }));
}

function sectionHeading(kicker, title, description, stat = '') {
  return `<div class="section-intro"><div><span class="kicker">${escapeHtml(kicker)}</span><h3>${escapeHtml(title)}</h3>${description ? `<p>${escapeHtml(description)}</p>` : ''}</div>${stat ? `<span class="mini-stat">${escapeHtml(stat)}</span>` : ''}</div>`;
}

function renderActiveTab() {
  const id = state.activeTab;
  if (id === 'overview') renderOverview();
  else if (id === 'transcript') renderTranscript();
  else if (id === 'grammar') renderGrammar();
  else if (id === 'vocabulary') renderVocabulary();
  else if (id === 'collocations') renderCollocations();
  else if (id === 'notes') renderNotes();
  else if (id === 'flashcards') renderFlashcards();
  else if (id === 'exam') renderExam();
  else if (id?.startsWith('extra-')) renderExtra(Number(id.split('-')[1]));
}

function renderOverview() {
  $('tab-panel').innerHTML = `${sectionHeading('Le point de départ', 'Before you begin', 'Understand the context, then decide what one useful thing you want to remember.')}<div class="rich-copy">${state.lesson.overview}</div>`;
  wordifyContainer($('tab-panel'), '.rich-copy');
}

function renderTranscript(query = '') {
  const progress = getProgress();
  const q = normalize(query);
  const matches = state.lesson.transcript.map((line, index) => ({ line, index })).filter(({ line }) => !q || normalize([line.french, line.english, line.notes].join(' ')).includes(q));
  $('tab-panel').innerHTML = `${sectionHeading('Écoutez, puis regardez', 'Transcript lab', 'Reveal translations one at a time. Listening before reading trains your ear.', `${progress.revealed.length}/${state.lesson.transcript.length} revealed`)}<div class="transcript-controls"><label class="compact-search"><span>⌕</span><input id="transcript-search" type="search" value="${escapeHtml(query)}" placeholder="Search the transcript…"></label><button class="button paper small" id="reveal-all" type="button">Reveal all</button><button class="button paper small" id="hide-all" type="button">Hide all</button></div><div class="transcript-list">${matches.map(({ line, index }) => transcriptCard(line, index, progress.revealed.includes(index))).join('') || '<div class="empty-section">No matching line. Try another word.</div>'}</div>`;
  let transcriptDebounce;
  $('transcript-search').addEventListener('input', event => {
    clearTimeout(transcriptDebounce);
    transcriptDebounce = setTimeout(() => renderTranscript(event.target.value), 200);
  });
  $('reveal-all').addEventListener('click', () => { const next = getProgress(); if (next.revealed.length < state.lesson.transcript.length) recordActivity('translation'); next.revealed = state.lesson.transcript.map((_, index) => index); setProgress(next); renderTranscript(query); });
  $('hide-all').addEventListener('click', () => { const next = getProgress(); next.revealed = []; setProgress(next); renderTranscript(query); });
  $('tab-panel').querySelectorAll('[data-reveal-line]').forEach(button => button.addEventListener('click', () => toggleTranslation(Number(button.dataset.revealLine), query)));
  $('tab-panel').querySelectorAll('[data-speak]').forEach(button => button.addEventListener('click', event => speak(button.dataset.speak, event.currentTarget)));
  wordifyContainer($('tab-panel'), '.french-line');
}

function transcriptCard(line, index, revealed) {
  const frenchText = (line.french || '').replace(/<[^>]+>/g, '').trim();
  const hasEnglish = Boolean((line.english || '').trim());
  return `<article class="transcript-card"><div class="transcript-french">${hasEnglish ? `<span class="line-number">${String(index + 1).padStart(2, '0')}</span>` : ''}<div class="french-line">${inlineMarkdown(line.french || '')}<button class="speak-button" type="button" data-speak="${escapeHtml(frenchText)}" aria-label="Pronounce line" title="Pronounce line" style="margin-left:8px;">🔊</button></div>${hasEnglish ? `<button class="translation-button" type="button" data-reveal-line="${index}" aria-expanded="${revealed}">${revealed ? 'Hide English' : 'Reveal English'}</button>` : ''}</div>${hasEnglish ? `<div class="transcript-english" ${revealed ? '' : 'hidden'}><p>${inlineMarkdown(line.english || '')}</p>${line.notes ? `<span class="transcript-note">💡 ${inlineMarkdown(line.notes)}</span>` : ''}</div>` : ''}</article>`;
}

function toggleTranslation(index, query) {
  const progress = getProgress();
  const adding = !progress.revealed.includes(index);
  progress.revealed = adding ? [...progress.revealed, index] : progress.revealed.filter(value => value !== index);
  if (adding) recordActivity('translation');
  setProgress(progress); renderTranscript(query);
}

function renderGrammar() {
  const progress = getProgress();
  $('tab-panel').innerHTML = `${sectionHeading('Le laboratoire', 'Grammar you can reuse', 'Open one card, make your own sentence, then mark the pattern learned.', `${progress.learnedGrammar.length}/${state.lesson.grammar.length} learned`)}<div class="grammar-list">${state.lesson.grammar.map((item, index) => { const learned = progress.learnedGrammar.includes(index); return `<details class="grammar-card ${learned ? 'learned' : ''}" ${index === 0 ? 'open' : ''}><summary>${escapeHtml(item.title)}</summary><div class="rich-copy">${item.html}</div><button class="mastery-button ${learned ? 'learned' : ''}" type="button" data-learn-grammar="${index}">${learned ? '✓ Learned' : 'Mark learned'}</button></details>`; }).join('')}</div>`;
  $('tab-panel').querySelectorAll('[data-learn-grammar]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); toggleLearned('learnedGrammar', Number(button.dataset.learnGrammar), renderGrammar, 'grammar'); }));
  wordifyContainer($('tab-panel'), '.grammar-card .rich-copy');
}

function toggleLearned(field, index, rerender, activityKind) {
  const progress = getProgress();
  const adding = !progress[field].includes(index);
  progress[field] = adding ? [...progress[field], index] : progress[field].filter(value => value !== index);
  if (adding) recordActivity(activityKind);
  setProgress(progress); rerender();
}

function vocabularyTypes() {
  return ['all', ...new Set(state.lesson.vocabulary.map(word => normalize(word.type || 'other')).filter(Boolean))];
}

function renderVocabulary(query = '') {
  const q = normalize(query);
  const progress = getProgress();
  const words = state.lesson.vocabulary.map((word, index) => ({ word, index })).filter(({ word }) => (state.wordType === 'all' || normalize(word.type) === state.wordType) && (!q || normalize(Object.values(word).join(' ')).includes(q)));
  $('tab-panel').innerHTML = `${sectionHeading('Le panier de mots', 'Vocabulary market', 'Search, filter, and mark each useful word as learned.', `${progress.learnedWords.length}/${state.lesson.vocabulary.length} learned`)}<div class="word-controls"><label class="compact-search"><span>⌕</span><input id="word-search" type="search" value="${escapeHtml(query)}" placeholder="Search French or English…"></label><div class="word-filter-row">${vocabularyTypes().map(type => `<button class="word-filter ${type === state.wordType ? 'active' : ''}" type="button" data-word-type="${escapeHtml(type)}">${escapeHtml(type)}</button>`).join('')}</div></div><div class="table-scroll"><table class="vocabulary-table"><thead><tr><th>French</th><th>English</th><th>Type</th><th>Note</th><th>Actions</th></tr></thead><tbody>${words.map(({ word, index }) => { const learned = progress.learnedWords.includes(index); const french = (word.french || '').replace(/<[^>]+>/g, '').split('/')[0].trim(); return `<tr class="${learned ? 'learned-row' : ''}"><td><span class="word-link" data-lookup="${escapeHtml(french)}" tabindex="0">${inlineMarkdown(word.french || '')}</span> <button class="speak-button" type="button" data-speak="${escapeHtml(french)}" aria-label="Pronounce" title="Pronounce">🔊</button></td><td>${inlineMarkdown(word.english || '')}</td><td>${inlineMarkdown(word.type || '')}</td><td>${inlineMarkdown(word.note || '')}</td><td><button class="mastery-button ${learned ? 'learned' : ''}" type="button" data-learn-word="${index}">${learned ? '✓ Learned' : 'Learn'}</button> <button class="mastery-button" type="button" data-add-wordlist="${index}" title="Add to my word list">+ List</button></td></tr>`; }).join('')}</tbody></table></div>`;
  $('word-search').addEventListener('input', event => renderVocabulary(event.target.value));
  $('tab-panel').querySelectorAll('[data-word-type]').forEach(button => button.addEventListener('click', () => { state.wordType = button.dataset.wordType; renderVocabulary(query); }));
  $('tab-panel').querySelectorAll('[data-learn-word]').forEach(button => button.addEventListener('click', () => toggleLearned('learnedWords', Number(button.dataset.learnWord), () => renderVocabulary(query), 'vocabulary')));
  $('tab-panel').querySelectorAll('[data-add-wordlist]').forEach(button => button.addEventListener('click', () => addLessonWordToList(Number(button.dataset.addWordlist))));
  $('tab-panel').querySelectorAll('[data-speak]').forEach(button => button.addEventListener('click', event => speak(button.dataset.speak, event.currentTarget)));
}

function addLessonWordToList(index) {
  const word = state.lesson.vocabulary[index];
  if (!word) return;
  const french = (word.french || '').replace(/<[^>]+>/g, '').split('/')[0].trim();
  const list = getWordList();
  if (list.some(item => normalizeFrench(item.french) === normalizeFrench(french))) {
    showToast(`“${french}” is already in your list.`, 'success');
    return;
  }
  list.unshift({
    id: `word-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    french,
    english: word.english || '',
    type: word.type || 'vocab',
    createdAt: Date.now()
  });
  saveWordList(list);
  recordActivity('word-add');
  showToast(`Added "${french}" to your list.`, 'success');
}

function autoAddLessonWords() {
  if (!state.lesson?.vocabulary?.length) return;
  const list = getWordList();
  const existing = new Set(list.map(w => normalizeFrench(w.french)));
  let added = 0;
  for (const word of state.lesson.vocabulary) {
    const french = (word.french || '').replace(/<[^>]+>/g, '').split('/')[0].trim();
    if (!french || existing.has(normalizeFrench(french))) continue;
    existing.add(normalizeFrench(french));
    list.unshift({
      id: `word-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      french,
      english: word.english || '',
      type: word.type || 'vocab',
      createdAt: Date.now()
    });
    added++;
  }
  if (added) {
    saveWordList(list);
    showToast(`Added ${added} new word${added === 1 ? '' : 's'} from this lesson to your word list.`, 'success');
  }
}

function renderCollocations() {
  $('tab-panel').innerHTML = `${sectionHeading('Des mots qui voyagent ensemble', 'Collocations', 'Memorize useful word partnerships as complete chunks.')}<div class="collocation-grid">${state.lesson.collocations.map(item => `<article class="collocation-card"><b>${inlineMarkdown(item.french || '')}</b><span>${inlineMarkdown(item.english || '')}</span><em>${inlineMarkdown(item.example || '')}</em></article>`).join('')}</div>`;
  wordifyContainer($('tab-panel'), '.collocation-card b');
}

function renderNotes() {
  $('tab-panel').innerHTML = `${sectionHeading('À ne pas oublier', 'Important notes', 'Pronunciation, culture, and the small details textbooks sometimes hide.')}<div class="notes-board"><div class="rich-copy">${state.lesson.notes}</div></div>`;
  wordifyContainer($('tab-panel'), '.notes-board .rich-copy');
}

function renderFlashcards() {
  const cards = state.lesson.flashcards;
  if (!cards.length) return;
  state.cardIndex = Math.min(state.cardIndex, cards.length - 1);
  const card = cards[state.cardIndex];
  const progress = getProgress();
  const known = progress.known.includes(state.cardIndex);
  const frontText = (card.front || '').replace(/<[^>]+>/g, '').split('/')[0].trim();
  $('tab-panel').innerHTML = `${sectionHeading('La mémoire, sans panique', 'Flashcards', 'Say the answer aloud before revealing it.', `${progress.known.length}/${cards.length} known`)}<div class="flashcard-stage"><div class="flashcard"><div class="flashcard-content"><button class="speak-button" type="button" id="flashcard-speak" data-speak="${escapeHtml(frontText)}" aria-label="Pronounce" title="Pronounce" style="position:absolute;top:18px;right:18px;">🔊</button><strong>${inlineMarkdown(state.cardRevealed ? card.back : card.front)}</strong>${state.cardRevealed && card.hint ? `<p class="flashcard-hint">💡 ${inlineMarkdown(card.hint)}</p>` : '<p>What does it mean?</p>'}</div></div><p class="card-position">Card ${state.cardIndex + 1} of ${cards.length}${known ? ' · marked known' : ''}</p><div class="card-controls"><button class="button paper" id="previous-card" type="button">← Previous</button><button class="button blue" id="reveal-card" type="button">${state.cardRevealed ? 'Show French' : 'Reveal answer'}</button><button class="button ${known ? 'paper' : 'red'}" id="know-card" type="button">${known ? 'Undo known' : 'I knew it ✓'}</button><button class="button paper" id="next-card" type="button">Next →</button><button class="button paper" id="add-flashcard-list" type="button" title="Add to my word list">+ List</button></div></div>`;
  $('previous-card').addEventListener('click', () => moveCard(-1));
  $('next-card').addEventListener('click', () => moveCard(1));
  $('reveal-card').addEventListener('click', () => { state.cardRevealed = !state.cardRevealed; renderFlashcards(); });
  $('know-card').addEventListener('click', markCardKnown);
  $('flashcard-speak').addEventListener('click', event => speak(frontText, event.currentTarget));
  wordifyContainer($('tab-panel'), '.flashcard-content strong');
  $('add-flashcard-list').addEventListener('click', () => {
    const list = getWordList();
    if (list.some(item => normalizeFrench(item.french) === normalizeFrench(frontText))) {
      showToast(`“${frontText}” is already in your list.`, 'success');
      return;
    }
    list.unshift({
      id: `word-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      french: frontText,
      english: card.back || '',
      type: 'phrase',
      createdAt: Date.now()
    });
    saveWordList(list);
    recordActivity('word-add');
    showToast(`Added “${frontText}” to your list.`, 'success');
  });
}

function moveCard(change) {
  const length = state.lesson.flashcards.length;
  state.cardIndex = (state.cardIndex + change + length) % length;
  state.cardRevealed = false; renderFlashcards();
}

function markCardKnown() {
  const progress = getProgress();
  const adding = !progress.known.includes(state.cardIndex);
  progress.known = adding ? [...progress.known, state.cardIndex] : progress.known.filter(index => index !== state.cardIndex);
  if (adding) recordActivity('flashcard');
  setProgress(progress); renderFlashcards();
}

function renderExam() {
  const lesson = state.lesson;
  const progress = getProgress();
  const guide = lesson.examGuide ? `<div class="rich-copy">${lesson.examGuide}</div>` : '';
  const quiz = lesson.exam.length ? `<form class="quiz-form" id="quiz-form">${lesson.exam.map((question, index) => quizField(question, index)).join('')}</form><div class="quiz-footer"><button class="button blue" id="check-quiz" type="button">Check my answers</button><button class="button paper" id="clear-quiz" type="button">Clear</button><span class="quiz-score" id="quiz-score">${progress.quizAttempted ? `Last score: ${progress.quizScore}/${lesson.exam.length}` : ''}</span></div>` : '';
  $('tab-panel').innerHTML = `${sectionHeading('Mode examen', 'Exam practice', 'Use the lesson first. Then answer from memory without opening another tab.', lesson.exam.length ? `${lesson.exam.length} questions` : '')}${guide}${quiz}`;
  if (lesson.exam.length) {
    $('check-quiz').addEventListener('click', checkQuiz);
    $('clear-quiz').addEventListener('click', renderExam);
    lesson.exam.forEach((question, index) => { if (question.type === 'order') mountOrder(index); });
  }
}

function quizField(question, index) {
  const legend = `${index + 1}. ${inlineMarkdown(question.question || '')}`;
  let body = '';
  if (question.type === 'mc') {
    body = question.options.map(option => `<label class="answer-label"><input type="radio" name="question-${index}" value="${option.key}"><span><b>${option.key}.</b> ${inlineMarkdown(option.text || '')}</span></label>`).join('');
  } else if (question.type === 'fill') {
    body = `<label class="answer-label fill"><span>✍ Type your answer:</span><input class="fill-input" type="text" autocomplete="off" spellcheck="false" aria-label="Your answer"></label>`;
  } else if (question.type === 'order') {
    body = `<div class="order-area"><div class="order-src" aria-label="Word bank"></div><ol class="order-target" aria-label="Your word order"></ol></div>`;
  } else {
    body = `<label class="answer-label write"><span>✍ Écrivez votre réponse:</span><textarea class="write-input" rows="2" aria-label="Your answer"></textarea></label>`;
  }
  return `<fieldset class="quiz-question" data-question="${index}" data-qtype="${question.type}" data-answer="${escapeHtml(question.answer || '')}"><legend>${legend}</legend>${body}<p class="question-feedback" hidden></p></fieldset>`;
}

function mountOrder(index) {
  const field = document.querySelector(`.quiz-question[data-question="${index}"]`);
  if (!field) return;
  const source = field.querySelector('.order-src');
  const target = field.querySelector('.order-target');
  const expected = (field.dataset.answer || '').trim().split(/\s+/).filter(Boolean);
  const sourceWords = shuffle(expected.slice());
  sourceWords.forEach(word => {
    const chip = document.createElement('button');
    chip.type = 'button'; chip.className = 'order-chip'; chip.textContent = word;
    chip.addEventListener('click', () => {
      if (!chip.isConnected) return;
      chip.remove();
      const item = document.createElement('li');
      item.className = 'order-chip';
      item.textContent = word;
      item.addEventListener('click', () => { item.remove(); sourceWord(word); });
      target.appendChild(item);
    });
    source.appendChild(chip);
  });
  function sourceWord(word) {
    const chip = document.createElement('button');
    chip.type = 'button'; chip.className = 'order-chip'; chip.textContent = word;
    chip.addEventListener('click', () => {
      chip.remove();
      const item = document.createElement('li');
      item.className = 'order-chip'; item.textContent = word;
      item.addEventListener('click', () => { item.remove(); sourceWord(word); });
      target.appendChild(item);
    });
    source.appendChild(chip);
  }
}

function answerKey(value) {
  return String(value || '')
    .replace(/[’‘‛]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .replace(/\s+([.,!?;:…])/g, '$1')
    .replace(/[.,!?;:…]+$/g, '')
    .trim();
}

function answerAlternatives(answer) {
  return String(answer || '').split('|').map(part => answerKey(part)).filter(Boolean);
}

function gradeAnswer(question, element) {
  if (question.type === 'mc') {
    const selected = element.querySelector('input:checked')?.value;
    return selected === String(question.answer || '').split('|')[0].trim().toUpperCase();
  }
  if (question.type === 'order') {
    const words = [...element.querySelectorAll('.order-target .order-chip')].map(node => node.textContent.trim()).join(' ');
    return answerAlternatives(question.answer).includes(answerKey(words));
  }
  const value = element.querySelector('.fill-input, .write-input')?.value || '';
  const alts = answerAlternatives(question.answer);
  if (!alts.length) return false;
  if (alts.includes(answerKey(value))) return true;
  if (question.type === 'write' && /exemple|libre|personnelle/i.test(question.explanation || '')) {
    return value.trim().split(/\s+/).filter(Boolean).length >= 4;
  }
  return false;
}

function checkQuiz() {
  let score = 0;
  document.querySelectorAll('.quiz-question').forEach((element, index) => {
    const question = state.lesson.exam[index];
    const correct = question.answer;
    const isCorrect = gradeAnswer(question, element);
    element.classList.remove('correct', 'incorrect'); element.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) score += 1;
    const feedback = element.querySelector('.question-feedback'); feedback.hidden = false;
    const primary = String(correct || '').split('|')[0].trim();
    const shownAnswer = question.type === 'mc' ? escapeHtml(primary.toUpperCase()) : `<b>${inlineMarkdown(primary)}</b>`;
    const typed = element.querySelector('.fill-input, .write-input')?.value?.trim() || '';
    const picked = element.querySelector('input:checked');
    let attempt = '';
    if (!isCorrect) {
      if (question.type === 'mc') attempt = picked ? '' : ' You left this blank.';
      else if (!typed) attempt = ' You left this blank.';
      else attempt = ` You wrote <b>${inlineMarkdown(typed)}</b>.`;
      saveMistakes(recordMistake(loadMistakes(), {
        slug: state.selected?.slug || '',
        prompt: question.question || '',
        answer: primary,
        at: Date.now()
      }));
    } else {
      const store = loadMistakes();
      const key = `${state.selected?.slug || 'practice'}:${question.question || ''}`;
      if (store[key]) saveMistakes(recordMistakeSuccess(store, key));
    }
    feedback.innerHTML = `${isCorrect ? '✓ Correct.' : `Not quite.${attempt} The answer is ${shownAnswer}.`} ${inlineMarkdown(question.explanation || '')}`;
  });
  const progress = getProgress(); progress.quizAttempted = true; progress.quizScore = score;
  recordActivity('exam'); setProgress(progress);
  $('quiz-score').textContent = `Score: ${score}/${state.lesson.exam.length}`;
  const total = state.lesson.exam.length;
  const passed = total > 0 && score / total >= 0.5;
  if (passed && state.selected) {
    showToast(`Lesson complete! +${score * 10} XP`, 'success');
    renderHomeLibrary();
    renderLibrary();
    if (state.selected.pathId) {
      const pathProgress = getPathProgress(state.selected.pathId);
      if (pathProgress.allDone) {
        const nextPathId = getNextPathId(state.selected.pathId);
        if (nextPathId) {
          const nextPath = getPathById(nextPathId);
          showToast(`Path "${nextPath?.title}" unlocked!`, 'success');
        }
      }
    }
  }
  autoAddLessonWords();
}

function renderExtra(index) {
  const extra = state.lesson.extras[index];
  if (extra) $('tab-panel').innerHTML = `${sectionHeading('Lecture', extra.title, 'Additional lesson notes.')}<div class="rich-copy">${extra.html}</div>`;
}

function streakStats(activity) {
  const active = new Set(Object.entries(activity).filter(([, entry]) => activityCount(entry) > 0).map(([key]) => key));
  const sorted = [...active].sort();
  let longest = 0;
  let run = 0;
  let previous = null;
  for (const key of sorted) {
    const date = dateFromKey(key);
    if (previous && Math.round((date - previous) / 86400000) === 1) run += 1;
    else run = 1;
    longest = Math.max(longest, run); previous = date;
  }
  let cursor = new Date();
  if (!active.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let current = 0;
  let freezesLeft = Number(localStorage.getItem('atelier-freezes') || 0);
  while (true) {
    const key = localDateKey(cursor);
    if (active.has(key)) { current += 1; cursor.setDate(cursor.getDate() - 1); continue; }
    if (freezesLeft > 0) { freezesLeft -= 1; cursor.setDate(cursor.getDate() - 1); continue; }
    break;
  }
  return { current, longest };
}

function allProgress() {
  return new Map(state.manifest.lessons.map(lesson => [lesson.slug, getProgress(lesson.slug)]));
}

function learnedTokenSet(progressMap) {
  const tokens = new Set(getFrequencyKnown().map(normalizeFrench));
  state.analytics.entities.vocabulary.forEach(entity => {
    if (progressMap.get(entity.slug)?.learnedWords.includes(entity.index)) entity.tokens.forEach(token => tokens.add(token));
  });
  return tokens;
}

function activityGrid(activity) {
  const days = [];
  const cursor = new Date(); cursor.setDate(cursor.getDate() - 364);
  for (let index = 0; index < 365; index += 1) {
    const key = localDateKey(cursor); const count = activityCount(activity[key]);
    const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
    days.push(`<span class="activity-cell level-${level}" title="${key}: ${count} learning action${count === 1 ? '' : 's'}" aria-label="${key}: ${count} actions"></span>`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return days.join('');
}

function metricCard(icon, label, value, note) {
  return `<article class="metric-card"><span>${icon}</span><div><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong><p>${escapeHtml(note)}</p></div></article>`;
}

function progressRow(label, value, total, color = '') {
  const valuePercent = percent(value, total);
  return `<div class="mastery-row"><div><b>${escapeHtml(label)}</b><span>${value}/${total} · ${valuePercent}%</span></div><div class="mastery-track"><i style="width:${valuePercent}%;${color ? `background:${color}` : ''}"></i></div></div>`;
}

function barChart(items, limit = 12) {
  const selected = items.slice(0, limit); const max = Math.max(1, ...selected.map(item => item.count));
  return `<div class="bar-chart">${selected.map(item => `<div class="bar-row"><span title="${escapeHtml(item.label)}">${escapeHtml(item.label)}</span><i><b style="width:${Math.max(2, item.count / max * 100)}%"></b></i><strong>${item.count}</strong></div>`).join('')}</div>`;
}

function countDistribution(values) {
  const counts = new Map();
  values.forEach(value => counts.set(value, (counts.get(value) || 0) + 1));
  return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count || String(a.label).localeCompare(String(b.label), 'fr'));
}

function showDashboard() {
  window.scrollTo(0, 0);
  if (!state.analytics) return;
  $('loading-state').hidden = true; $('error-state').hidden = true; $('lesson-view').hidden = true; $('dashboard-view').hidden = false;
  $('home-view').hidden = true; $('library-view').hidden = true; $('reader-view').hidden = true; $('practice-view').hidden = true; $('phonetics-view').hidden = true;
  $('wordlist-view').hidden = true; $('review-view').hidden = true;
  document.documentElement.classList.remove('view-home');
  $('dashboard-button').classList.add('active'); closeMobileLibrary(); renderDashboard(); renderLibrary();
  document.title = 'Learning dashboard · Le Petit Atelier Français';
  state.view = 'dashboard';
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('dashboard-button').classList.add('active');
}

/* ------------------- Custom homework packs (dynamic) ------------------- */

function getCustomPacks() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_PACKS_KEY)) || []; }
  catch { return []; }
}

function saveCustomPacks(packs) {
  localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(packs));
}

function slugifyCustom(title) {
  const base = normalize(title).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'devoir';
  return `custom-${base}`.slice(0, 48);
}

function customPackToLesson(pack) {
  const flashcards = (pack.flashcards || []).map(card => ({
    front: card.front || '',
    back: card.back || '',
    hint: card.hint || ''
  }));
  const vocabulary = (pack.vocabulary || []).map(row => ({
    french: row.french || row.front || '',
    english: row.english || row.back || '',
    type: row.type || 'vocab',
    note: row.note || ''
  }));
  const exam = (pack.exam || []).map(row => {
    const type = String(row.type || 'mc').toLowerCase();
    let qtype = 'mc';
    if (type === 'fill') qtype = 'fill';
    else if (type === 'order') qtype = 'order';
    else if (type === 'write') qtype = 'write';
    return {
      type: qtype,
      question: row.question || '',
      options: qtype === 'mc'
        ? ['a', 'b', 'c', 'd'].map(letter => ({ key: letter.toUpperCase(), text: row[letter] || row[letter.toUpperCase()] || '' }))
        : [],
      answer: String(row.answer || '').trim(),
      explanation: row.explanation || ''
    };
  });
  return {
    metadata: {
      title: pack.title,
      slug: pack.slug,
      type: 'guide',
      level: pack.level || 'A1',
      emoji: pack.emoji || '📝',
      description: pack.description || '',
      custom: true
    },
    overview: `<p>${escapeHtml(pack.description || 'Devoir personnalisé.')}</p><p><em>Pack local — stocké sur cet appareil.</em></p>`,
    transcript: [],
    grammar: pack.grammar ? [{ title: 'Notes', html: `<p>${escapeHtml(pack.grammar)}</p>` }] : [],
    vocabulary,
    collocations: [],
    notes: '',
    flashcards,
    examGuide: '',
    exam,
    extras: []
  };
}

function customPackManifestItem(pack) {
  return {
    title: pack.title,
    slug: pack.slug,
    type: 'guide',
    level: pack.level || 'A1',
    emoji: pack.emoji || '📝',
    description: pack.description || 'Devoir ajouté par vous',
    author: 'Moi',
    duration: pack.duration || '15 min',
    order: pack.order || 900,
    tags: ['custom', 'devoir', ...(pack.tags || [])],
    path: `custom://${pack.slug}`,
    custom: true,
    customId: pack.id,
    draft: false
  };
}

function mergeCustomPacksIntoState() {
  if (!state.manifest) return;
  const packs = getCustomPacks();
  const baseLessons = (state.manifest.lessons || []).filter(lesson => !lesson.custom);
  state.manifest = { ...state.manifest, lessons: baseLessons };
  const basePaths = (state.paths?.paths || []).filter(path => path.id !== 'mes-devoirs');
  if (!packs.length) {
    if (state.paths) state.paths = { ...state.paths, paths: basePaths };
    return;
  }
  const items = packs.map(customPackManifestItem);
  state.manifest = { ...state.manifest, lessons: [...items, ...baseLessons] };
  state.paths = {
    version: state.paths?.version || 1,
    paths: [{
      id: 'mes-devoirs',
      title: 'Mes devoirs',
      subtitle: 'Ajoutés sur cet appareil',
      emoji: '➕',
      description: 'Homeworks, flashcards et examens que vous avez créés ici.',
      level: 'A1',
      archived: false,
      lessonSlugs: packs.map(pack => pack.slug)
    }, ...basePaths]
  };
}

function parseFlashcardLines(text) {
  return String(text || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
    const parts = line.split(/\s*(?:—|–|-|=|\|)\s*/);
    return { front: parts[0] || '', back: parts[1] || '', hint: parts[2] || '' };
  }).filter(card => card.front && card.back);
}

function parseExamLines(text) {
  return String(text || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
    // fill: FILL | question | answer | explanation?
    // mc: MC | question | A | B | C | D | AnswerLetter | explanation?
    // order: ORDER | question | word1 word2 word3 | explanation?
    // write: WRITE | question | exampleAnswer | explanation?
    const parts = line.split(/\s*\|\s*/);
    const kind = (parts[0] || 'FILL').toUpperCase();
    if (kind === 'MC' || kind === 'QCM') {
      return {
        type: 'mc',
        question: parts[1] || '',
        a: parts[2] || '',
        b: parts[3] || '',
        c: parts[4] || '',
        d: parts[5] || '',
        answer: (parts[6] || 'A').trim().toUpperCase().slice(0, 1),
        explanation: parts[7] || ''
      };
    }
    if (kind === 'ORDER') {
      return { type: 'order', question: parts[1] || '', answer: parts[2] || '', explanation: parts[3] || '' };
    }
    if (kind === 'WRITE') {
      return { type: 'write', question: parts[1] || '', answer: parts[2] || '', explanation: parts[3] || '' };
    }
    if (kind === 'FILL' || kind === 'FILLIN' || kind === 'COMPLETER') {
      return { type: 'fill', question: parts[1] || '', answer: parts[2] || '', explanation: parts[3] || '' };
    }
    // bare "question | answer" without type prefix
    return { type: 'fill', question: parts[0] || '', answer: parts[1] || '', explanation: parts[2] || '' };
  }).filter(row => row.question && row.answer);
}

function addCustomPackFromForm() {
  const title = $('custom-pack-title')?.value.trim();
  if (!title) {
    showToast('Donnez un titre au devoir.', 'error');
    return;
  }
  const description = $('custom-pack-desc')?.value.trim() || 'Devoir personnalisé';
  const flashcards = parseFlashcardLines($('custom-pack-flash')?.value);
  const exam = parseExamLines($('custom-pack-exam')?.value);
  const vocabFromFlash = flashcards.map(card => ({ french: card.front, english: card.back, type: 'vocab', note: card.hint }));
  if (!flashcards.length && !exam.length) {
    showToast('Ajoutez au moins des flashcards ou des questions.', 'error');
    return;
  }
  const packs = getCustomPacks();
  const id = `pack-${Date.now()}`;
  let slug = slugifyCustom(title);
  if (packs.some(pack => pack.slug === slug) || state.manifest.lessons.some(lesson => lesson.slug === slug)) {
    slug = `${slug}-${String(Date.now()).slice(-4)}`;
  }
  packs.unshift({
    id,
    slug,
    title,
    description,
    emoji: '📝',
    level: 'A1',
    duration: '15 min',
    flashcards,
    vocabulary: vocabFromFlash,
    exam,
    createdAt: Date.now()
  });
  saveCustomPacks(packs);
  mergeCustomPacksIntoState();
  recordActivity('custom-pack');
  showToast(`Devoir « ${title} » ajouté.`, 'success');
  renderHome();
  const item = state.manifest.lessons.find(lesson => lesson.slug === slug);
  if (item) loadLesson(item, 'exam');
}

function deleteCustomPack(slug) {
  saveCustomPacks(getCustomPacks().filter(pack => pack.slug !== slug));
  mergeCustomPacksIntoState();
  showToast('Devoir supprimé.', 'success');
  renderHome();
}

function exportCustomPacks() {
  const blob = new Blob([JSON.stringify(getCustomPacks(), null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `atelier-custom-packs-${localDateKey()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function importCustomPacksJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const incoming = Array.isArray(data) ? data : data.packs;
      if (!Array.isArray(incoming)) throw new Error('Invalid JSON');
      const packs = getCustomPacks();
      incoming.forEach(pack => {
        if (!pack?.title) return;
        const id = pack.id || `pack-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        let slug = pack.slug || slugifyCustom(pack.title);
        if (packs.some(existing => existing.slug === slug)) slug = `${slug}-${String(Date.now()).slice(-4)}`;
        packs.unshift({ ...pack, id, slug, createdAt: pack.createdAt || Date.now() });
      });
      saveCustomPacks(packs);
      mergeCustomPacksIntoState();
      showToast(`Imported ${incoming.length} pack(s).`, 'success');
      renderHome();
    } catch {
      showToast('Could not import JSON.', 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function renderCustomPackPanel() {
  const packs = getCustomPacks();
  const list = packs.length
    ? `<ul class="custom-pack-list">${packs.map(pack => `<li><button type="button" data-open-custom="${escapeHtml(pack.slug)}">${escapeHtml(pack.emoji || '📝')} ${escapeHtml(pack.title)}</button> <button type="button" class="icon-action danger" data-delete-custom="${escapeHtml(pack.slug)}" title="Supprimer">✕</button></li>`).join('')}</ul>`
    : '<p class="muted">Aucun devoir perso pour l’instant.</p>';
  return `
    <section class="custom-pack-panel narrow-panel">
      <strong>➕ Ajouter un devoir / matériel</strong>
      <p>Flashcards + questions interactives (fill / QCM / ordre). Stocké sur cet appareil — exportez le JSON pour le garder.</p>
      <form id="custom-pack-form" class="custom-pack-form" autocomplete="off">
        <input id="custom-pack-title" type="text" required maxlength="80" placeholder="Titre du devoir (ex. Devoir semaine 6)" aria-label="Titre">
        <input id="custom-pack-desc" type="text" maxlength="160" placeholder="Description courte" aria-label="Description">
        <label class="field-label">Flashcards <small>(une par ligne : français — anglais — hint)</small>
          <textarea id="custom-pack-flash" rows="3" placeholder="ma mère — my mother — possessif&#10;Il fait beau — It's nice out — météo"></textarea>
        </label>
        <label class="field-label">Exercices <small>(une par ligne)</small>
          <textarea id="custom-pack-exam" rows="4" placeholder="FILL | Je ___ (se lever) | me lève&#10;MC | 08:30 | et quart | et demie | moins le quart | huit heures | B | demie&#10;ORDER | Dialogue | Bonjour RDV Oui Au-revoir&#10;WRITE | Présente ta famille | Voici ma famille."></textarea>
        </label>
        <button class="button blue" type="submit">Créer le devoir interactif</button>
      </form>
      <div class="custom-pack-tools">
        <button class="button paper small" type="button" id="export-custom-packs">Exporter JSON</button>
        <label class="button paper small" style="cursor:pointer">Importer JSON<input type="file" id="import-custom-packs" accept="application/json" hidden></label>
      </div>
      ${list}
    </section>`;
}

function bindCustomPackPanel(root = document) {
  root.querySelector('#custom-pack-form')?.addEventListener('submit', event => {
    event.preventDefault();
    addCustomPackFromForm();
  });
  root.querySelector('#export-custom-packs')?.addEventListener('click', exportCustomPacks);
  root.querySelector('#import-custom-packs')?.addEventListener('change', importCustomPacksJson);
  root.querySelectorAll('[data-open-custom]').forEach(button => button.addEventListener('click', async () => {
    const item = state.manifest.lessons.find(lesson => lesson.slug === button.dataset.openCustom);
    if (item) await loadLesson(item);
  }));
  root.querySelectorAll('[data-delete-custom]').forEach(button => button.addEventListener('click', () => {
    if (confirm('Supprimer ce devoir ?')) deleteCustomPack(button.dataset.deleteCustom);
  }));
}

/* ------------------- Word list & spaced repetition ------------------- */

function getWordList() {
  try { return JSON.parse(localStorage.getItem(WORDLIST_KEY)) || []; }
  catch { return []; }
}

function saveWordList(list) {
  localStorage.setItem(WORDLIST_KEY, JSON.stringify(list));
}

function spacedRepetitionBucket(word, now = Date.now()) {
  if (!word.lastReviewed) return 'fresh';
  const interval = word.interval || 0;
  const due = (word.dueAt || 0) - now;
  if (due <= 0) return 'due';
  if (due < 86400000) return 'soon';
  return 'later';
}

function recordReview(word, quality) {
  const now = Date.now();
  word.lastReviewed = now;
  word.repetitions = (word.repetitions || 0) + 1;
  word.reviews = word.reviews || [];
  word.reviews.push({ at: now, quality });
  let interval;
  if (quality < 2) {
    interval = 60 * 1000;
    word.repetitions = 0;
  } else if (quality === 2) {
    interval = Math.max(60 * 1000, (word.interval || 0) * 1.2);
  } else if (quality === 3) {
    interval = Math.max(24 * 3600 * 1000, (word.interval || 0) * 2.5 || 24 * 3600 * 1000);
  } else {
    interval = Math.max(3 * 24 * 3600 * 1000, (word.interval || 0) * 4 || 3 * 24 * 3600 * 1000);
  }
  word.interval = interval;
  word.dueAt = now + interval;
  return word;
}

function showWordList() {
  window.scrollTo(0, 0);
  if (!state.analytics) return;
  $('loading-state').hidden = true; $('error-state').hidden = true; $('lesson-view').hidden = true; $('dashboard-view').hidden = true;
  $('home-view').hidden = true; $('library-view').hidden = true; $('reader-view').hidden = true; $('practice-view').hidden = true; $('phonetics-view').hidden = true;
  $('wordlist-view').hidden = false; $('review-view').hidden = true;
  document.documentElement.classList.remove('view-home');
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('wordlist-button').classList.add('active');
  closeMobileLibrary();
  state.view = 'wordlist';
  document.title = 'My word list · Le Petit Atelier Français';
  renderWordList();
  renderLibrary();
}

function renderWordList() {
  const words = getWordList();
  const filter = state.wordlistFilter;
  const now = Date.now();
  const filtered = filter === 'all' ? words : words.filter(w => spacedRepetitionBucket(w, now) === filter);
  const stats = words.reduce((acc, word) => {
    const bucket = spacedRepetitionBucket(word, now);
    acc[bucket] = (acc[bucket] || 0) + 1;
    return acc;
  }, { fresh: 0, due: 0, soon: 0, later: 0 });
  const filterChip = (value, label) => `<button class="review-tab ${filter === value ? 'active' : ''}" data-wl-filter="${value}">${label}</button>`;
  $('wordlist-view').innerHTML = `
    <header class="wordlist-hero">
      <div>
        <span class="kicker">Mon carnet</span>
        <h2>My word list</h2>
        <p>Add any French word, mark what you remember, and the review queue keeps it fresh in long-term memory.</p>
      </div>
      <div class="wordlist-stats">
        <div class="wordlist-stat"><small>Total words</small><b>${words.length}</b></div>
        <div class="wordlist-stat"><small>Due today</small><b>${stats.due || 0}</b></div>
        <div class="wordlist-stat"><small>Coming up</small><b>${stats.soon || 0}</b></div>
        <div class="wordlist-stat"><small>Mastered</small><b>${stats.later || 0}</b></div>
      </div>
      <form class="add-word-form" id="add-word-form" autocomplete="off">
        <input id="add-french" type="text" placeholder="Mot français…" required maxlength="80" aria-label="French word">
        <input id="add-english" type="text" placeholder="English meaning…" maxlength="120" aria-label="English meaning">
        <input id="add-type" type="text" placeholder="Type (noun, verb…)" maxlength="40" aria-label="Type">
        <button class="button blue" type="submit" style="grid-column:1/-1;justify-self:stretch;">+ Add word</button>
      </form>
      <div class="review-tabs">${filterChip('all', 'All')} ${filterChip('fresh', 'New')} ${filterChip('due', 'Due')} ${filterChip('soon', 'Soon')} ${filterChip('later', 'Mastered')}</div>
      <a class="button paper practice-entry" href="#view=practice">🎲 Practice these words</a>
    </header>
    <details class="add-note" style="margin-top:18px;background:var(--cream);">
      <summary style="cursor:pointer;font-weight:800;color:var(--ink);">📥 Bulk import (paste lines like <em>chat — cat — noun</em>)</summary>
      <textarea id="bulk-import" rows="5" placeholder="chat — cat — noun&#10;chien — dog — noun&#10;manger — to eat — verb" style="width:100%;margin-top:10px;padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--paper);"></textarea>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <button class="button blue" type="button" id="bulk-import-button">Import words</button>
        <button class="button paper" type="button" id="bulk-export-button">Export JSON</button>
        <label class="button paper" style="cursor:pointer;">Import JSON<input type="file" id="bulk-import-file" accept="application/json" hidden></label>
      </div>
    </details>
    <div class="wordlist-table">
      <table>
        <thead><tr><th>French</th><th>English</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${filtered.length ? filtered.map(word => wordListRow(word, now)).join('') : '<tr><td colspan="5"><div class="empty-section">Your word list is empty. Add a word above to start studying.</div></td></tr>'}</tbody>
      </table>
    </div>`;
  $('add-word-form').addEventListener('submit', event => { event.preventDefault(); addWordFromForm(); });
  $('wordlist-view').querySelectorAll('[data-wl-filter]').forEach(button => button.addEventListener('click', () => {
    state.wordlistFilter = button.dataset.wlFilter;
    replaceRoute({ wordlistFilter: state.wordlistFilter });
    renderWordList();
  }));
  $('wordlist-view').querySelectorAll('[data-speak]').forEach(button => button.addEventListener('click', () => speak(button.dataset.speak, button)));
  $('wordlist-view').querySelectorAll('[data-lookup]').forEach(button => button.addEventListener('click', event => openDictionary(event.target, button.dataset.lookup)));
  $('wordlist-view').querySelectorAll('[data-delete-word]').forEach(button => button.addEventListener('click', () => deleteWord(button.dataset.deleteWord)));
  $('bulk-import-button')?.addEventListener('click', () => {
    const text = $('bulk-import').value;
    const added = importWords(text);
    if (added) showToast(`Imported ${added} word${added === 1 ? '' : 's'}.`, 'success');
    else showToast('Nothing to import — check the format.', 'error');
    renderWordList();
  });
  $('bulk-export-button')?.addEventListener('click', () => exportWordList());
  $('bulk-import-file')?.addEventListener('change', event => importWordListJson(event));
}

function wordListRow(word, now) {
  const bucket = spacedRepetitionBucket(word, now);
  const status = bucket === 'fresh' ? '<span class="review-now">New</span>' : bucket === 'due' ? '<span class="review-now">Due now</span>' : bucket === 'soon' ? '<span class="review-soon">Soon</span>' : '<span class="review-ok">Mastered</span>';
  const due = word.dueAt ? new Date(word.dueAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—';
  const speak = `<button class="speak-button" type="button" data-speak="${escapeHtml(word.french)}" aria-label="Pronounce ${escapeHtml(word.french)}" title="Pronounce">🔊</button>`;
  const lookup = `<button class="icon-action" type="button" data-lookup="${escapeHtml(word.french)}" title="Dictionary">📖</button>`;
  const del = `<button class="icon-action danger" type="button" data-delete-word="${escapeHtml(word.id)}" title="Remove">✕</button>`;
  return `<tr>
    <td class="french-cell" dir="auto" data-label="French"><span class="word-link" data-lookup="${escapeHtml(word.french)}" tabindex="0">${inlineMarkdown(word.french)}</span> ${speak}</td>
    <td dir="auto" data-label="English">${inlineMarkdown(word.english || '')}</td>
    <td data-label="Type">${inlineMarkdown(word.type || '')}</td>
    <td data-label="Status">${status}<br><small style="color:var(--muted)">${due}</small></td>
    <td class="actions" data-label="Actions">${lookup}${del}</td>
  </tr>`;
}

function addWordFromForm() {
  const french = $('add-french').value.trim();
  const english = $('add-english').value.trim();
  const type = $('add-type').value.trim();
  if (!french) return;
  const list = getWordList();
  list.unshift({
    id: `word-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    french,
    english,
    type: type || 'vocab',
    createdAt: Date.now()
  });
  saveWordList(list);
  recordActivity('word-add');
  showToast(`Added “${french}” to your list.`, 'success');
  $('add-french').value = '';
  $('add-english').value = '';
  $('add-type').value = '';
  renderWordList();
}

function deleteWord(id) {
  const list = getWordList().filter(word => word.id !== id);
  saveWordList(list);
  renderWordList();
  showToast('Word removed.', 'success');
}

function exportWordList() {
  const list = getWordList();
  const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `atelier-wordlist-${localDateKey()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function importWordListJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data)) throw new Error('Expected a JSON array of words.');
      const list = getWordList();
      for (const item of data) {
        if (!item || typeof item.french !== 'string' || !item.french.trim()) continue;
        list.unshift({
          id: item.id || `word-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          french: item.french.trim(),
          english: (item.english || '').trim(),
          type: (item.type || 'vocab').trim(),
          createdAt: item.createdAt || Date.now(),
          lastReviewed: item.lastReviewed || null,
          interval: item.interval || 0,
          dueAt: item.dueAt || 0,
          repetitions: item.repetitions || 0,
          reviews: item.reviews || []
        });
      }
      saveWordList(list);
      showToast(`Imported ${data.length} word${data.length === 1 ? '' : 's'}.`, 'success');
      renderWordList();
    } catch (error) {
      showToast(`Import failed: ${error.message}`, 'error');
    }
  };
  reader.readAsText(file);
}

function importWords(text) {
  const lines = String(text || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const list = getWordList();
  const existing = new Set(list.map(w => normalizeFrench(w.french)));
  let added = 0;
  for (const line of lines) {
    const parts = line.split(/[—–\-=:,;]\s*|\t+/).map(p => p.trim()).filter(Boolean);
    if (!parts.length) continue;
    const [french, english, type] = parts;
    if (!french) continue;
    const key = normalizeFrench(french);
    if (existing.has(key)) continue;
    existing.add(key);
    list.unshift({
      id: `word-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      french, english: english || '', type: type || 'vocab', createdAt: Date.now()
    });
    added += 1;
  }
  saveWordList(list);
  return added;
}

/* ------------------- Review (spaced repetition) ------------------- */

function reviewQueue(filter = state.reviewFilter) {
  const words = getWordList();
  const now = Date.now();
  if (filter === 'all') return [...words];
  if (filter === 'fresh') return words.filter(w => !w.lastReviewed);
  if (filter === 'due') return words.filter(w => {
    const bucket = spacedRepetitionBucket(w, now);
    return bucket === 'due' || bucket === 'fresh';
  });
  return words.filter(w => spacedRepetitionBucket(w, now) === filter);
}

function showReview() {
  window.scrollTo(0, 0);
  if (!state.analytics) return;
  $('loading-state').hidden = true; $('error-state').hidden = true; $('lesson-view').hidden = true; $('dashboard-view').hidden = true;
  $('home-view').hidden = true; $('library-view').hidden = true; $('reader-view').hidden = true; $('practice-view').hidden = true; $('phonetics-view').hidden = true;
  $('wordlist-view').hidden = true; $('review-view').hidden = false;
  document.documentElement.classList.remove('view-home');
  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));
  $('review-button').classList.add('active');
  closeMobileLibrary();
  state.view = 'review';
  state.reviewIndex = 0;
  state.reviewRevealed = false;
  document.title = 'Review · Le Petit Atelier Français';
  renderLibrary();
  renderReview();
}

function renderReview() {
  const queue = reviewQueue();
  const total = queue.length;
  const filterChip = (value, label) => `<button class="review-tab ${state.reviewFilter === value ? 'active' : ''}" data-rv-filter="${value}">${label}</button>`;
  const filters = `<div class="review-tabs">${filterChip('due', 'Due now')} ${filterChip('fresh', 'New')} ${filterChip('soon', 'Soon')} ${filterChip('later', 'Mastered')} ${filterChip('all', 'All')}</div>`;
  if (!total) {
    $('review-view').innerHTML = `<div class="review-empty"><span>🌿</span><b>No words in this queue.</b><p>New words from a lesson show up under Due now. Add words from <a href="#view=wordlist">My word list</a>.</p>${filters}</div>`;
    $('review-view').querySelectorAll('[data-rv-filter]').forEach(button => button.addEventListener('click', () => {
      state.reviewFilter = button.dataset.rvFilter;
      state.reviewIndex = 0;
      state.reviewRevealed = false;
      replaceRoute({ reviewFilter: state.reviewFilter });
      renderReview();
    }));
    return;
  }
  if (state.reviewIndex >= total) state.reviewIndex = total - 1;
  if (state.reviewIndex < 0) state.reviewIndex = 0;
  const word = queue[state.reviewIndex];
  const dueAt = word.dueAt ? new Date(word.dueAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—';
  const head = `${state.reviewIndex + 1} of ${total}`;
  const speak = `<button class="speak-button" type="button" id="review-speak" data-speak="${escapeHtml(word.french)}" aria-label="Pronounce" title="Pronounce">🔊</button>`;
  $('review-view').innerHTML = `
    <header class="review-hero">
      <div>
        <span class="kicker">La révision</span>
        <h2>Review due words</h2>
        <p>Spaced repetition picks the next card based on how well you remembered it last time. Speak the word aloud, then reveal the meaning.</p>
      </div>
      <div class="review-actions"><a class="button paper practice-entry" href="#view=practice">🎲 Practice your vocabulary</a>
      <div class="review-tabs">${filterChip('due', 'Due now')} ${filterChip('fresh', 'New')} ${filterChip('soon', 'Soon')} ${filterChip('later', 'Mastered')} ${filterChip('all', 'All')}</div></div>
    </header>
    <div class="review-stage">
      <div class="review-card-content">
        <div>${speak}<strong style="margin-left:8px;color:var(--blue-2);">${escapeHtml(word.type || 'vocab')}</strong></div>
        <div class="french-word">${inlineMarkdown(word.french)}</div>
        ${state.reviewRevealed ? `<div class="english-word">${inlineMarkdown(word.english || '—')}</div>` : `<div class="reveal-hint">Say it aloud, then reveal the meaning.</div>`}
      </div>
    </div>
    <div class="review-controls">
      <button class="button paper" id="review-prev" type="button" ${state.reviewIndex <= 0 ? 'disabled' : ''}>← Previous</button>
      <button class="button blue" id="review-reveal" type="button">${state.reviewRevealed ? 'Hide meaning' : 'Reveal meaning'}</button>
      <button class="button paper" id="review-skip" type="button">Skip →</button>
    </div>
    ${state.reviewRevealed ? `<div class="review-controls">
      <button class="button red" data-quality="1" type="button">Forgot</button>
      <button class="button paper" data-quality="2" type="button">Hard</button>
      <button class="button paper" data-quality="3" type="button">Good</button>
      <button class="button blue" data-quality="4" type="button">Easy</button>
    </div>` : ''}
    <div class="review-progress">
      <span>${head} · next due ${dueAt}</span>
      <span class="progress-fill-mini"><b style="width:${percent(state.reviewIndex + 1, total)}%"></b></span>
    </div>`;
  $('review-prev').addEventListener('click', () => { if (state.reviewIndex > 0) { state.reviewIndex -= 1; state.reviewRevealed = false; renderReview(); } });
  $('review-reveal').addEventListener('click', () => { state.reviewRevealed = !state.reviewRevealed; renderReview(); });
  $('review-skip').addEventListener('click', () => { state.reviewIndex = Math.min(total - 1, state.reviewIndex + 1); state.reviewRevealed = false; renderReview(); });
  $('review-speak').addEventListener('click', event => speak(word.french, event.currentTarget));
  wordifyContainer(document.querySelector('.review-card-content'), '.french-word');
  $('review-view').querySelectorAll('[data-rv-filter]').forEach(button => button.addEventListener('click', () => {
    state.reviewFilter = button.dataset.rvFilter;
    state.reviewIndex = 0;
    state.reviewRevealed = false;
    replaceRoute({ reviewFilter: state.reviewFilter });
    renderReview();
  }));
  $('review-view').querySelectorAll('[data-quality]').forEach(button => button.addEventListener('click', () => {
    const list = getWordList();
    const index = list.findIndex(item => item.id === word.id);
    if (index < 0) return;
    recordReview(list[index], Number(button.dataset.quality));
    saveWordList(list);
    recordActivity('review');
    const newQueue = reviewQueue();
    if (state.reviewIndex >= newQueue.length) state.reviewIndex = Math.max(0, newQueue.length - 1);
    state.reviewRevealed = false;
    showToast('Progress saved.', 'success');
    renderReview();
  }));
}

/* ------------------- Speech synthesis & dictionary ------------------- */

let activeUtterance = null;

function speechRate() {
  return localStorage.getItem('atelier-speech-slow') === '1' ? 0.65 : 0.92;
}

function speak(text, button) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return;
  const result = speakFrench(trimmed, { rate: speechRate() });
  if (!result.ok) {
    showToast(result.hint || (result.reason === 'unsupported' ? 'La synthèse vocale n’est pas disponible dans ce navigateur.' : 'Impossible de lire cette phrase.'), 'error');
    return;
  }
  activeUtterance = result.utterance;
  if (button) {
    button.classList.add('playing');
    result.utterance.onend = () => button.classList.remove('playing');
    result.utterance.onerror = () => button.classList.remove('playing');
  }
}

function loadMistakes() {
  try { return JSON.parse(localStorage.getItem(MISTAKES_KEY)) || {}; }
  catch { return {}; }
}
function saveMistakes(store) {
  localStorage.setItem(MISTAKES_KEY, JSON.stringify(store));
}

function refreshVoiceHint() {
  const slot = document.getElementById('voice-hint');
  if (!slot || !window.speechSynthesis) return;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;
  slot.hidden = frenchVoices(voices).length > 0;
}

const dictionaryCache = new Map();

function wordifyContainer(el, selector = '') {
  const roots = selector ? [...el.querySelectorAll(selector)] : [el];
  roots.forEach(root => {
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const parent = node.parentElement;
      if (parent && parent.closest('button, input, textarea, a, select, .epub-word, .inline-word, code, .speak-button')) continue;
      nodes.push(node);
    }
    nodes.forEach(textNode => {
      const fragment = document.createDocumentFragment();
      textNode.textContent.split(/([\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*)/gu).forEach(part => {
        if (!part) return;
        if (/^[\p{L}\p{M}]/u.test(part) && part.trim()) {
          const span = document.createElement('span');
          span.className = 'inline-word';
          span.dataset.lookup = part.replace(/[\u0300-\u036f]/g, '').length ? part : part;
          span.textContent = part;
          fragment.appendChild(span);
        } else {
          fragment.appendChild(document.createTextNode(part));
        }
      });
      textNode.replaceWith(fragment);
    });
  });
}

function dictionaryCandidates(word) {
  const stripped = String(word || '').replace(/[""«»]/g, '').replace(/[\u0300-\u036f]/g, '').trim();
  const raw = normalizeFrench(word).replace(/[""«»]/g, '').trim();
  if (!raw && !stripped) return [];
  const bases = { d: 'de', l: 'le', qu: 'que', s: 'se', n: 'ne', c: 'ce', j: 'je', m: 'me', t: 'te' };
  const candidates = raw ? [raw] : [];
  if (stripped && stripped !== raw) candidates.push(stripped);
  const apostrophe = raw.indexOf("'");
  if (apostrophe > 0) {
    const head = raw.slice(0, apostrophe);
    const tail = raw.slice(apostrophe + 1);
    if (tail && !tail.includes("'")) candidates.push(tail);
    if (bases[head]) candidates.push(bases[head]);
  } else if (bases[raw]) {
    candidates.push(bases[raw]);
  }
  return [...new Set(candidates)];
}

function vocabDefinition(candidate) {
  if (!state.vocab?.levels) return null;
  const key = normalizeFrench(candidate);
  for (const words of Object.values(state.vocab.levels)) {
    const found = words.find(entry => normalizeFrench(entry.f) === key);
    if (found) {
      return {
        word: found.f,
        partOfSpeech: found.pos || '',
        pronunciation: found.ipa || '',
        definitions: [found.e].filter(Boolean),
        bank: true
      };
    }
  }
  return null;
}

function cleanWikitextDefinition(value = '') {
  return String(value)
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[\[[^\]|]*\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\{\{[^{}]*\}\}/g, '')
    .replace(/'''/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[:*#-]+\s*/, '')
    .trim();
}

function parseWikitextFrench(candidate, wikitext = '') {
  const sectionMatch = wikitext.match(/^==\s*\{\{langue\|fr\}\}\s*==[^\n]*\n([\s\S]*?)(?=^==\s*\{\{langue\|[^}]*\}\}\s*==\s*$|$)/gim);
  const section = sectionMatch ? sectionMatch[1] : wikitext;
  const pos = section.match(/\{\{S\|([^}|]+)\|fr/i)?.[1] || '';
  const pronunciation = section.match(/\{\{pron\|([^}|]+)\|fr\}\}/i)?.[1] || '';
  const definitions = [];
  const definitionPattern = /^#\s*(.+)$/gim;
  let match;
  while ((match = definitionPattern.exec(section)) && definitions.length < 8) {
    const line = match[1].trim();
    if (!line || /^[#:*-]/.test(line)) continue;
    const cleaned = cleanWikitextDefinition(line);
    if (cleaned && !definitions.includes(cleaned)) definitions.push(cleaned);
  }
  if (!definitions.length) throw new Error('No French definition');
  return { word: candidate, partOfSpeech: pos, pronunciation, definitions: definitions.slice(0, 4) };
}

async function fetchWikitextFrench(candidate) {
  const url = `https://fr.wiktionary.org/w/api.php?action=parse&page=${encodeURIComponent(candidate)}&prop=wikitext&format=json&redirects=1&origin=*`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (data?.error) throw new Error(data.error?.info || 'No French definition');
  const wikitext = data?.parse?.wikitext?.['*'];
  if (!wikitext) throw new Error('No French definition');
  return parseWikitextFrench(candidate, wikitext);
}

async function lookupWord(word) {
  const raw = normalizeFrench(word);
  if (!raw) throw new Error('No definition found');
  if (dictionaryCache.has(raw)) return dictionaryCache.get(raw);
  const promise = lookupWordInner(word, raw);
  dictionaryCache.set(raw, promise);
  promise.catch(() => dictionaryCache.delete(raw));
  return promise;
}

async function lookupWordInner(word, raw, attempt = 0) {
  const MAX_ATTEMPTS = 2;
  for (const candidate of dictionaryCandidates(word)) {
    const local = vocabDefinition(candidate);
    if (local) return local;
    try {
      return await fetchWikitextFrench(candidate);
    } catch {
      continue;
    }
  }
  try {
    const summary = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(raw)}`).then(response => (response.ok ? response.json() : null)).catch(() => null);
    const extract = summary?.extract?.replace(/<[^>]+>/g, ' ').slice(0, 360);
    if (extract) return { word, partOfSpeech: '', pronunciation: '', definitions: [extract] };
  } catch { /* ignore */ }
  if (attempt < MAX_ATTEMPTS) {
    await new Promise(resolve => setTimeout(resolve, 300 * (attempt + 1)));
    return lookupWordInner(word, raw, attempt + 1);
  }
  throw new Error('No definition found');
}

let activeDictionary = null;
let dictionaryOpenTs = 0;

function openDictionary(target, word) {
  closeDictionary();
  const trimmed = String(word || '').trim();
  if (!trimmed) return;
  const rect = target.getBoundingClientRect();
  const pop = document.createElement('div');
  pop.className = 'dictionary-popover';
  let top = rect.bottom + window.scrollY + 6;
  let left = Math.min(window.innerWidth - 370, rect.left + window.scrollX);
  if (left < 8) left = 8;
  if (top + 300 > window.scrollY + window.innerHeight) top = rect.top + window.scrollY - 300;
  pop.style.top = `${top}px`;
  pop.style.left = `${left}px`;
  pop.innerHTML = `<button class="close" type="button" aria-label="Close">×</button><h4>${escapeHtml(trimmed)}</h4><div class="loading">Looking up definition…</div>`;
  document.body.appendChild(pop);
  activeDictionary = pop;
  dictionaryOpenTs = Date.now();
  pop.querySelector('.close').addEventListener('click', closeDictionary);
  setTimeout(() => {
    document.addEventListener('click', outsideClickHandler);
  }, 10);
  lookupWord(trimmed).then(result => {
    if (activeDictionary !== pop) return;
    pop.innerHTML = `
      <button class="close" type="button" aria-label="Close">×</button>
      <h4>${escapeHtml(result.word)} <span class="pos">${escapeHtml(result.partOfSpeech || '')}</span></h4>
      ${result.bank ? '<div class="pronunciation">Local vocabulary bank</div>' : ''}
      ${result.pronunciation ? `<div class="pronunciation">[${escapeHtml(result.pronunciation)}]</div>` : ''}
      <ol>${result.definitions.map(def => `<li>${escapeHtml(def.replace(/<[^>]+>/g, ' ').slice(0, 320))}</li>`).join('')}</ol>
      <div class="source">
        <button class="icon-action" type="button" data-speak="${escapeHtml(trimmed)}">🔊 Pronounce</button>
      </div>
      <div class="dict-embed" id="dict-embed"></div>`;
    pop.querySelector('.close').addEventListener('click', closeDictionary);
    pop.querySelector('[data-speak]').addEventListener('click', event => speak(trimmed, event.currentTarget));
    const embed = pop.querySelector('#dict-embed');
    if (embed) mountDictEmbeds(embed, trimmed);
  }).catch(error => {
    if (activeDictionary !== pop) return;
    pop.innerHTML = `<button class="close" type="button" aria-label="Close">×</button>
      <h4>${escapeHtml(trimmed)}</h4>
      <div class="error">No definition found. Try the sources below:</div>
      <div class="source">
        <button class="icon-action" type="button" data-speak="${escapeHtml(trimmed)}">🔊 Pronounce</button>
      </div>
      <div class="dict-embed" id="dict-embed"></div>`;
    pop.querySelector('.close').addEventListener('click', closeDictionary);
    pop.querySelector('[data-speak]').addEventListener('click', event => speak(trimmed, event.currentTarget));
    const embed = pop.querySelector('#dict-embed');
    if (embed) mountDictEmbeds(embed, trimmed);
  });
}

function mountDictEmbeds(container, word) {
  const enc = encodeURIComponent(word);
  container.innerHTML = `
    <div class="dict-embed-row">
      <button class="dict-embed-toggle" type="button" data-embed="youglish">Youglish</button>
      <button class="dict-embed-toggle" type="button" data-embed="forvo">Forvo</button>
      <a class="dict-embed-link" href="https://fr.wiktionary.org/wiki/${enc}" target="_blank" rel="noopener">Wiktionary ↗</a>
    </div>
    <div class="dict-embed-frame" id="dict-embed-frame"></div>`;
  container.querySelectorAll('[data-embed]').forEach(btn => btn.addEventListener('click', () => {
    const which = btn.dataset.embed;
    const frame = container.querySelector('#dict-embed-frame');
    if (!frame) return;
    container.querySelectorAll('.dict-embed-toggle').forEach(b => b.classList.toggle('active', b.dataset.embed === which));
    if (which === 'youglish') {
      frame.innerHTML = `<iframe src="https://youglish.com/pronounce/${enc}/french" loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups allow-forms" title="Youglish French pronunciation"></iframe>`;
    } else if (which === 'forvo') {
      frame.innerHTML = `<iframe src="https://forvo.com/word/${enc}/" loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups" title="Forvo pronunciation"></iframe>`;
    }
  }));

}

function outsideClickHandler(event) {
  if (Date.now() - dictionaryOpenTs < 80) return;
  if (activeDictionary && !activeDictionary.contains(event.target) && !event.target.closest('[data-lookup]')) {
    closeDictionary();
    document.removeEventListener('click', outsideClickHandler);
  }
}

function closeDictionary() {
  if (activeDictionary) { activeDictionary.remove(); activeDictionary = null; }
  document.removeEventListener('click', outsideClickHandler);
}

/* ------------------- Toast notifications ------------------- */

let toastTimeout = null;
function showToast(message, kind = 'success') {
  closeToast();
  const tpl = $('toast-template').content.firstElementChild.cloneNode(true);
  tpl.textContent = message;
  tpl.classList.add(kind);
  document.body.appendChild(tpl);
  toastTimeout = setTimeout(() => { tpl.remove(); }, 4000);
}
function closeToast() {
  document.querySelectorAll('.toast').forEach(node => node.remove());
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = null;
}

function renderDashboard() {
  const analytics = state.analytics;
  const progressMap = allProgress();
  const activity = getActivity();
  const streak = streakStats(activity);
  const wordList = getWordList();
  const now = Date.now();
  const wordListDue = wordList.filter(word => spacedRepetitionBucket(word, now) === 'due').length;
  const learnedWords = analytics.entities.vocabulary.filter(item => progressMap.get(item.slug)?.learnedWords.includes(item.index));
  const learnedGrammar = analytics.entities.grammar.filter(item => progressMap.get(item.slug)?.learnedGrammar.includes(item.index));
  const learnedTokens = learnedTokenSet(progressMap);
  const knownCommon = analytics.commonWords.filter(item => learnedTokens.has(item.word));
  const learnedTypes = countDistribution(learnedWords.map(item => normalizeFrench(item.type || 'other')));
  const learnedLengths = countDistribution(learnedWords.flatMap(item => item.tokens).map(token => token.replace(/'/g, '').length)).sort((a, b) => Number(a.label) - Number(b.label));
  const totals = analytics.totals;
  const revealed = analytics.entities.lessons.reduce((sum, lesson) => sum + progressMap.get(lesson.slug).revealed.length, 0);
  const knownCards = analytics.entities.lessons.reduce((sum, lesson) => sum + progressMap.get(lesson.slug).known.length, 0);
  const examCorrect = analytics.entities.lessons.reduce((sum, lesson) => sum + (progressMap.get(lesson.slug).quizAttempted ? progressMap.get(lesson.slug).quizScore : 0), 0);
  const nextWords = analytics.commonWords.filter(item => !learnedTokens.has(item.word)).slice(0, 18);
  $('dashboard-view').innerHTML = `<header class="dashboard-hero"><div><span class="kicker">Le tableau de bord</span><h2>Your French, in motion.</h2><p>Progress is stored privately in this browser. Export a backup before clearing browser data or changing devices.</p></div><div class="dashboard-actions"><button class="button paper" id="export-progress" type="button">Export progress</button><label class="button blue import-label">Import progress<input id="import-progress" type="file" accept="application/json,.json"></label></div></header>
  <div class="metric-grid">${metricCard('🔥', 'Current streak', `${streak.current} day${streak.current === 1 ? '' : 's'}`, `Longest: ${streak.longest} days`)}${metricCard('📚', 'Vocabulary learned', `${learnedWords.length}/${totals.vocabulary}`, `${percent(learnedWords.length, totals.vocabulary)}% of added vocabulary`)}${metricCard('🧩', 'Grammar learned', `${learnedGrammar.length}/${totals.grammar}`, `${percent(learnedGrammar.length, totals.grammar)}% of added patterns`)}${metricCard('🗒️', 'My word list', `${wordList.length} words`, `${wordListDue} due for review`)}</div>
  <section class="dashboard-card activity-card"><div class="card-heading"><div><span class="kicker">365 jours</span><h3>Learning activity</h3></div><span>${Object.values(activity).reduce((sum, entry) => sum + activityCount(entry), 0)} actions</span></div><div class="activity-scroll"><div class="activity-grid">${activityGrid(activity)}</div></div><div class="activity-legend"><span>Less</span>${[0,1,2,3,4].map(level => `<i class="activity-cell level-${level}"></i>`).join('')}<span>More</span></div></section>
  <section class="dashboard-card wordlist-card"><div class="card-heading"><div><span class="kicker">Mon carnet</span><h3>My word list snapshot</h3></div><a class="button paper" href="#view=review" id="dashboard-review-link">Review due →</a></div><div class="snapshot-grid"><span><b>${wordList.length}</b> total words</span><span><b>${wordListDue}</b> due now</span><span><b>${wordList.filter(w => spacedRepetitionBucket(w, now) === 'fresh').length}</b> new</span><span><b>${wordList.filter(w => spacedRepetitionBucket(w, now) === 'later').length}</b> mastered</span></div><p class="source-note">Use the <a href="#view=wordlist">word list</a> to add vocabulary from any lesson or paste your own. The review queue reschedules each card based on how confidently you recalled it.</p></section>
  <div class="dashboard-columns"><section class="dashboard-card"><div class="card-heading"><div><span class="kicker">Maîtrise</span><h3>Topic progress</h3></div></div>${progressRow('Transcript translations', revealed, totals.transcriptLines)}${progressRow('Vocabulary', learnedWords.length, totals.vocabulary)}${progressRow('Grammar', learnedGrammar.length, totals.grammar)}${progressRow('Flashcards', knownCards, totals.flashcards)}${progressRow('Exam answers', examCorrect, totals.examQuestions)}</section>
  <section class="dashboard-card"><div class="card-heading"><div><span class="kicker">Corpus</span><h3>Content snapshot</h3></div></div><div class="snapshot-grid"><span><b>${totals.transcriptTokens}</b> French tokens</span><span><b>${totals.uniqueTranscriptWords}</b> unique words</span><span><b>${totals.transcriptLines}</b> translated lines</span><span><b>${totals.lessons}</b> lessons</span></div><p class="source-note">The published catalogue contains <b>${totals.catalogueCommonWords}</b> of the benchmark’s 5,000 words (${totals.catalogueCoveragePercent}%). This is catalogue coverage, not personal mastery.</p></section></div>
  <div class="dashboard-columns"><section class="dashboard-card"><div class="card-heading"><div><span class="kicker">EDA</span><h3>Most frequent transcript words</h3></div></div>${barChart(analytics.distributions.topTranscriptWords, 12)}</section><section class="dashboard-card"><div class="card-heading"><div><span class="kicker">EDA</span><h3>Word-length distribution</h3></div></div>${barChart(analytics.distributions.wordLength.map(item => ({ label: `${item.label} letters`, count: item.count })), 14)}</section></div>
  <div class="dashboard-columns"><section class="dashboard-card"><div class="card-heading"><div><span class="kicker">Mes mots</span><h3>Learned vocabulary by type</h3></div></div>${learnedTypes.length ? barChart(learnedTypes, 12) : '<div class="empty-section">Mark vocabulary learned to build this distribution.</div>'}</section><section class="dashboard-card"><div class="card-heading"><div><span class="kicker">Mes mots</span><h3>Learned-word lengths</h3></div></div>${learnedLengths.length ? barChart(learnedLengths.map(item => ({ label: `${item.label} letters`, count: item.count })), 14) : '<div class="empty-section">Your learned-word EDA will appear here.</div>'}</section></div>
  <section class="dashboard-card"><div class="card-heading"><div><span class="kicker">Les 5 000 mots</span><h3>Frequency benchmark match</h3></div><span>${knownCommon.length} personally learned</span></div><div class="band-grid">${analytics.frequencyBands.map(band => { const personal = analytics.commonWords.slice(band.start - 1, band.end).filter(item => learnedTokens.has(item.word)).length; return `<div><b>Ranks ${band.label}</b><span>Personal: ${personal}/${band.total}</span><span>Catalogue: ${band.catalogue}/${band.total}</span></div>`; }).join('')}</div><h4 class="next-title">Next high-frequency words</h4><div class="common-word-grid">${nextWords.map(item => `<button type="button" data-common-word="${escapeHtml(item.word)}"><b>${escapeHtml(item.word)}</b><span>#${item.rank}</span></button>`).join('')}</div><p class="source-note">Source: <a href="${escapeHtml(analytics.benchmark.url)}" target="_blank" rel="noopener">${escapeHtml(analytics.benchmark.source)}</a> (${escapeHtml(analytics.benchmark.license)}). ${escapeHtml(analytics.benchmark.caveat)} For a pedagogical alternative, see <a href="https://www.lexique.org/" target="_blank" rel="noopener">Lexique</a>.</p></section>
  <section class="dashboard-card entity-section"><div class="card-heading"><div><span class="kicker">Inventaire</span><h3>Added learning entities</h3></div><span>${totals.lessons + totals.vocabulary + totals.grammar + totals.collocations} entries</span></div><div class="entity-controls"><label class="compact-search"><span>⌕</span><input id="entity-search" type="search" value="${escapeHtml(state.entitySearch)}" placeholder="Search words, grammar, lessons…"></label><div id="entity-filters"></div></div><div class="entity-list" id="entity-list"></div></section><p class="import-status" id="import-status" role="status"></p>`;
  bindDashboard(progressMap);
}

function dashboardEntities() {
  const entities = [
    ...state.analytics.entities.lessons.map(item => ({ kind: 'lesson', slug: item.slug, title: item.title, detail: `${titleCase(item.type)} · ${item.level}`, tab: 'overview' })),
    ...state.analytics.entities.vocabulary.map(item => ({ kind: 'vocabulary', slug: item.slug, index: item.index, title: item.french, detail: `${item.english} · ${item.type}${item.rank ? ` · rank #${item.rank}` : ''}`, tab: 'vocabulary' })),
    ...state.analytics.entities.grammar.map(item => ({ kind: 'grammar', slug: item.slug, index: item.index, title: item.title, detail: item.lesson, tab: 'grammar' })),
    ...state.analytics.entities.collocations.map(item => ({ kind: 'collocation', slug: item.slug, index: item.index, title: item.french, detail: `${item.english} · ${item.lesson}`, tab: 'collocations' }))
  ];
  const q = normalize(state.entitySearch);
  return entities.filter(item => (state.entityType === 'all' || item.kind === state.entityType) && (!q || normalize(`${item.title} ${item.detail}`).includes(q)));
}

function renderEntityList(progressMap = allProgress()) {
  const types = ['all', 'lesson', 'vocabulary', 'grammar', 'collocation'];
  $('entity-filters').innerHTML = types.map(type => `<button class="word-filter ${state.entityType === type ? 'active' : ''}" type="button" data-entity-type="${type}">${type}</button>`).join('');
  const entities = dashboardEntities();
  $('entity-list').innerHTML = entities.slice(0, 200).map(item => {
    const progress = progressMap.get(item.slug);
    const learned = item.kind === 'vocabulary' ? progress.learnedWords.includes(item.index) : item.kind === 'grammar' ? progress.learnedGrammar.includes(item.index) : false;
    return `<button type="button" class="entity-row" data-open-slug="${escapeHtml(item.slug)}" data-open-tab="${item.tab}"><span class="entity-kind">${escapeHtml(item.kind)}</span><span><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.detail)}</small></span>${learned ? '<strong class="entity-learned">✓ learned</strong>' : '<span>›</span>'}</button>`;
  }).join('') || '<div class="empty-section">No matching entity.</div>';
  $('entity-filters').querySelectorAll('[data-entity-type]').forEach(button => button.addEventListener('click', () => { state.entityType = button.dataset.entityType; renderEntityList(progressMap); }));
  $('entity-list').querySelectorAll('[data-open-slug]').forEach(button => button.addEventListener('click', () => { location.hash = new URLSearchParams({ lesson: button.dataset.openSlug, tab: button.dataset.openTab }).toString(); }));
}

function bindDashboard(progressMap) {
  renderEntityList(progressMap);
  $('entity-search').addEventListener('input', event => { state.entitySearch = event.target.value; renderEntityList(progressMap); });
  $('export-progress').addEventListener('click', exportProgress);
  $('import-progress').addEventListener('change', importProgress);
  $('dashboard-view').querySelectorAll('[data-common-word]').forEach(button => button.addEventListener('click', () => {
    const word = normalizeFrench(button.dataset.commonWord); const known = new Set(getFrequencyKnown());
    if (!known.has(word)) { known.add(word); recordActivity('frequency-word'); }
    localStorage.setItem(FREQUENCY_KEY, JSON.stringify([...known])); renderDashboard();
  }));
}

function exportProgress() {
  const payload = {
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    progress: Object.fromEntries(state.manifest.lessons.map(lesson => [lesson.slug, getProgress(lesson.slug)])),
    activity: getActivity(),
    frequencyKnown: getFrequencyKnown(),
    wordlist: getWordList()
  };
  const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], { type: 'application/json' });
  const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `atelier-progress-${localDateKey()}.json`; link.click(); URL.revokeObjectURL(link.href);
}

async function importProgress(event) {
  const file = event.target.files?.[0]; if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    if (payload.schemaVersion > 2 || typeof payload.progress !== 'object') throw new Error('This is not an Atelier progress export.');
    state.manifest.lessons.forEach(lesson => { if (payload.progress[lesson.slug]) localStorage.setItem(progressKey(lesson.slug), JSON.stringify({ ...emptyProgress(), ...payload.progress[lesson.slug] })); });
    if (payload.activity && typeof payload.activity === 'object') localStorage.setItem(ACTIVITY_KEY, JSON.stringify(payload.activity));
    if (Array.isArray(payload.frequencyKnown)) localStorage.setItem(FREQUENCY_KEY, JSON.stringify(payload.frequencyKnown.map(normalizeFrench)));
    if (Array.isArray(payload.wordlist)) saveWordList(payload.wordlist);
    recordActivity('import'); renderDashboard(); $('import-status').textContent = `Imported ${file.name} successfully.`;
    setTimeout(() => { if ($('import-status')) $('import-status').textContent = ''; }, 5000);
  } catch (error) {
    $('import-status').textContent = `Import failed: ${error.message}`;
    setTimeout(() => { if ($('import-status')) $('import-status').textContent = ''; }, 5000);
  }
}

function closeMobileLibrary() {
  $('library-panel').classList.remove('open');
  $('mobile-library-button').setAttribute('aria-expanded', 'false');
  const bd = document.querySelector('.library-backdrop');
  if (bd) bd.classList.remove('visible');
}

function initTheme() {
  const saved = localStorage.getItem('atelier-theme');
  const dark = saved === 'dark' || (!saved && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme-button').textContent = dark ? '☀' : '☾';
}

$('library-search').addEventListener('input', event => { state.search = event.target.value; renderLibrary(); });
$('mobile-library-button').addEventListener('click', () => { const open = $('library-panel').classList.toggle('open'); $('mobile-library-button').setAttribute('aria-expanded', String(open)); let backdrop = document.querySelector('.library-backdrop'); if (!backdrop) { backdrop = document.createElement('div'); backdrop.className = 'library-backdrop'; document.body.appendChild(backdrop); } backdrop.classList.toggle('visible', open); backdrop.onclick = closeMobileLibrary; });
$('dashboard-button').addEventListener('click', () => { location.hash = 'view=dashboard'; });
$('wordlist-button').addEventListener('click', () => { location.hash = 'view=wordlist'; });
$('review-button').addEventListener('click', () => { location.hash = 'view=review'; });
$('library-button')?.addEventListener('click', () => { location.hash = 'view=library'; });
$('practice-button')?.addEventListener('click', () => { location.hash = 'view=practice'; });
$('phonetics-button')?.addEventListener('click', () => { location.hash = '#phonetics'; });
$('theme-button').addEventListener('click', () => { const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = next; localStorage.setItem('atelier-theme', next); $('theme-button').textContent = next === 'dark' ? '☀' : '☾'; });
const slowButton = $('slow-speech');
if (slowButton) {
  const syncSlow = () => {
    const on = localStorage.getItem('atelier-speech-slow') === '1';
    slowButton.setAttribute('aria-pressed', on ? 'true' : 'false');
    slowButton.classList.toggle('active', on);
  };
  syncSlow();
  slowButton.addEventListener('click', () => {
    localStorage.setItem('atelier-speech-slow', localStorage.getItem('atelier-speech-slow') === '1' ? '0' : '1');
    syncSlow();
  });
}
if (window.speechSynthesis) {
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoiceHint);
  refreshVoiceHint();
}
$('reset-lesson').addEventListener('click', () => { localStorage.removeItem(progressKey()); state.cardIndex = 0; state.cardRevealed = false; updateProgress(); renderActiveTab(); });
$('retry-button').addEventListener('click', loadManifest);
window.addEventListener('hashchange', async () => {
  if (!state.manifest) return;
  const route = readRoute();
  if (route.view === 'dashboard') { showDashboard(); return; }
  if (route.view === 'wordlist') { showWordList(); return; }
  if (route.view === 'review') { showReview(); return; }
  if (route.view === 'library') { showLibrary(); return; }
  if (route.view === 'practice') { showPractice(); return; }
  if (route.view === 'phonetics') { showPhonetics(); return; }
  if (route.view === 'reader' && route.file) { showReader(route.file, route.type); return; }
  if (route.view === 'home') { showHome(); return; }
  if (route.view === 'credits') { showCredits(); return; }
  if (route.view === 'mistakes') { showMistakes(); return; }
  if (route.wordlistFilter) state.wordlistFilter = route.wordlistFilter;
  if (route.reviewFilter) state.reviewFilter = route.reviewFilter;
  const item = state.manifest.lessons.find(lesson => lesson.slug === route.slug) || state.selected || state.manifest.lessons[0];
  if (!item) return;
  if (item.slug !== state.selected?.slug || $('lesson-view').hidden) await loadLesson(item, route.tab);
  else if (route.tab && availableTabs().some(tab => tab.id === route.tab)) { state.activeTab = route.tab; renderTabs(); renderActiveTab(); }
});

function showMistakes() {
  window.scrollTo(0, 0);
  hideAllMainViews();
  $('home-view').hidden = false;
  document.documentElement.classList.add('view-home');
  state.view = 'mistakes';
  const items = dueMistakes(loadMistakes());
  const cards = items.map(item => `
    <article class="mistake-card" data-key="${escapeHtml(`${item.slug}:${item.prompt}`)}">
      <p>${inlineMarkdown(item.prompt || '')}</p>
      <button class="speak-button" type="button" data-speak="${escapeHtml(item.answer || '')}">🔊</button>
      <button class="speak-button" type="button" data-speak-slow="${escapeHtml(item.answer || '')}">🐢</button>
      <input class="fill-input" type="text" aria-label="Votre réponse" autocomplete="off">
      <button class="button blue small" type="button" data-retry-mistake>Vérifier</button>
      <p class="question-feedback" hidden></p>
    </article>`).join('') || '<p>Aucune erreur en attente. Une réponse fausse revient ici jusqu’à deux réussites.</p>';
  $('home-view').innerHTML = `<article class="credits-page"><span class="kicker">Révision</span><h2>Mes erreurs</h2>${cards}<p><a href="#view=home">← Retour</a></p></article>`;
  $('home-view').querySelectorAll('[data-speak]').forEach(button => button.addEventListener('click', event => speak(button.dataset.speak, event.currentTarget)));
  $('home-view').querySelectorAll('[data-speak-slow]').forEach(button => button.addEventListener('click', () => {
    localStorage.setItem('atelier-speech-slow', '1');
    speak(button.dataset.speakSlow, button);
  }));
  $('home-view').querySelectorAll('[data-retry-mistake]').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.mistake-card');
    const key = card.dataset.key;
    const store = loadMistakes();
    const item = store[key];
    const value = card.querySelector('input').value;
    const feedback = card.querySelector('.question-feedback');
    feedback.hidden = false;
    const ok = answerKey(value) === answerKey(item?.answer || '');
    feedback.textContent = ok ? '✓ Correct.' : `Pas encore. Réponse : ${item?.answer || ''}`;
    saveMistakes(ok ? recordMistakeSuccess(store, key) : recordMistake(store, { ...item, prompt: item.prompt, slug: item.slug, answer: item.answer }));
    if (ok && dueMistakes(loadMistakes()).every(row => `${row.slug}:${row.prompt}` !== key || row.mastered)) showMistakes();
  }));
}

function showCredits() {
  window.scrollTo(0, 0);
  hideAllMainViews();
  $('home-view').hidden = false;
  document.documentElement.classList.add('view-home');
  state.view = 'credits';
  document.title = 'Crédits · Le Petit Atelier Français';
  $('home-view').innerHTML = `
    <article class="credits-page">
      <span class="kicker">Sources</span>
      <h2>Crédits</h2>
      <p>Les leçons reprennent le guide de français A1-1, version 3 (13 septembre – 1er décembre 2026). Les exercices et les réponses sont ceux du guide.</p>
      <h3>Images de la classe</h3>
      <p>35 figures : diapositives, affiches et photos du tableau partagées dans le groupe WhatsApp du cours, recadrées pour l’étude personnelle. Les droits restent à leurs auteurs. Les pages de manuel et les cahiers d’autres élèves ne sont pas repris.</p>
      <h3>Icônes et drapeaux</h3>
      <p>Twemoji, © Twitter, Inc. et contributeurs (jdecked/twemoji, v15.1), licence <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Converties en WebP, sans autre dessin.</p>
      <h3>Schémas</h3>
      <p>Horloges, calendriers, plans, tableaux de nombres et fiches : créés pour le guide (Python, Pillow, police DejaVu) à partir d’icônes Twemoji. Le texte et la mise en page sont originaux. Aucune image n’a été générée par IA.</p>
      <p>Les figures dont la légende dit <b>Hors cours</b> ne viennent pas d’une diapositive : ce sont des ajouts du guide (aide-mémoire, exemples).</p>
      <h3>Dialogues et Édito</h3>
      <p>Dialogues originaux du guide. Édito A1 (Didier FLE, 2022) n’est cité que par le titre d’unité : aucun texte, exercice ou image du livre.</p>
      <h3>Suite A1–A2</h3>
      <p>Cent leçons originales. Le plan suit les descripteurs publics du CECR. Pas de phrase copiée d’un manuel. Voir aussi docs/SOURCES.md.</p>
      <h3>Rappels</h3>
      <p>Sur iPhone, une notification hors de Safari demande iOS 16.4 ou plus et l’app ajoutée à l’écran d’accueil. Sans ça, le rappel est la série et l’objectif du jour dans l’app.</p>
      <p><a href="#view=home">← Retour</a></p>
    </article>`;
}

/* ------------------- Service worker & PWA install ------------------- */

// One-time cache reset: open the app as ?reset to drop the old service worker + caches.
if (new URLSearchParams(location.search).has('reset')) {
  const cleanup = [
    ('caches' in window) ? caches.keys().then(keys => Promise.all(keys.map(key => caches.delete(key)))).catch(() => {}) : Promise.resolve(),
    ('serviceWorker' in navigator) ? navigator.serviceWorker.getRegistrations().then(registrations => Promise.all(registrations.map(registration => registration.unregister()))).catch(() => {}) : Promise.resolve()
  ];
  Promise.all(cleanup).then(() => { if (location.search.includes('reset')) location.replace(location.pathname + location.hash); });
}

if ('serviceWorker' in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    location.reload();
  });
  window.addEventListener('load', () => {
    const rootSw = new URL('../sw.js?v=17', import.meta.url);
    navigator.serviceWorker.register(rootSw, { scope: new URL('..', import.meta.url).pathname }).then(registration => {
      registration.update().catch(() => {});
    }).catch(() => {
      navigator.serviceWorker.register(new URL('sw.js', import.meta.url)).catch(error => console.warn('Service worker registration failed:', error));
    });
  });
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  state.installEvent = event;
  const btn = $('install-button');
  if (btn) btn.hidden = false;
});

const installButton = $('install-button');
if (installButton) {
  installButton.addEventListener('click', async () => {
    if (!state.installEvent) return;
    state.installEvent.prompt();
    await state.installEvent.userChoice;
    state.installEvent = null;
    installButton.hidden = true;
  });
}

window.addEventListener('appinstalled', () => {
  const btn = $('install-button');
  if (btn) btn.hidden = true;
  showToast('Installed! Open it from your home screen.', 'success');
});

document.addEventListener('click', event => {
  const link = event.target.closest('[data-lookup]');
  if (link) { event.preventDefault(); openDictionary(link, link.dataset.lookup); }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeDictionary();
});

// iOS standalone detection — adds minimal app chrome
function updateStandalone() {
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true || new URLSearchParams(location.search).has('standalone');
  const narrow = window.matchMedia('(max-width: 760px)').matches;
  document.documentElement.classList.toggle('is-standalone', isStandalone);
  const tabbar = $('ios-tabbar');
  if (tabbar) tabbar.hidden = !(isStandalone || narrow);
  updateIosTab();
}
function updateIosTab() {
  const view = readRoute().view;
  document.querySelectorAll('.ios-tab').forEach(btn => {
    const tab = btn.dataset.iosTab;
    const active = (tab === 'home' && (view === 'home' || view === 'lesson')) || tab === view || (tab === 'library' && (view === 'reader' || view === 'practice'));
    btn.classList.toggle('active', active);
  });
}
window.matchMedia('(display-mode: standalone)').addEventListener?.('change', updateStandalone);
window.matchMedia('(max-width: 760px)').addEventListener?.('change', updateStandalone);
document.querySelectorAll('.ios-tab').forEach(btn => btn.addEventListener('click', () => {
  const tab = btn.dataset.iosTab;
  if (tab === 'home') location.hash = '#home';
  else location.hash = `view=${tab}`;
}));
window.addEventListener('hashchange', updateIosTab);

initTheme();
updateStandalone();
loadManifest();
