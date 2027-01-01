/** Le Petit Français shell: five Liquid Glass tabs and the Réglages sheet. */
import { mountCourseHome, mountChallenges, settings, saveSettings } from './course/engine.js';
import { EXAM_IDS, examProfile } from './course/difficulty.js';
import { highScoreStreak, paceSummary } from './course/pacing.js';
import { SESSION_KEY } from './course/errors.js';
import { frenchVoices, frenchVoiceHint } from './speech.js';
import { el, store, toast } from './v6/util.js';
import { mountLearn, openChapter } from './v6/learn.js';
import { mountMots, openWord } from './v6/mots.js';
import { mountProgres, streak } from './v6/progres.js';
import { bootEngage, completeActivity, recordReelQuiz } from './engage/index.js';
import { mountEngageHome, mountGoalSettings, queueCelebration } from './engage/ui.js';
import { mountEcouter } from './v7/ecouter.js';
import { mountLire } from './v7/lire.js';
import { setHooks, openCredits } from './v7/common.js';
import { mountReels, unmountReels } from './reels/reels.js';
import { mountTcf, unmountTcf } from './reels/tcf.js';
import { mountObjectif, unmountObjectif } from './exam/objectif.js';
import { mountClasse } from './course/classe.js';
import { PACE_PRESETS, lessonPaceOf, paceLabel, NEW_SHARE_MIN, NEW_SHARE_MAX } from './course/lesson-pace.js';
import { defaultNotify, readNotify, writeNotify, permissionState, supportHint, requestNotifyPermission, sendTestNotification, startNotifyWatch, isStandalone, generateNtfyTopic, isValidNtfyTopic, ntfyTopicUrl, copyText, subscribePush, currentPushSubscription, subscriptionJson, isValidVapidPublicKey, testNotificationCopy } from './notify.js';
import { t, uiLang, setUiLang, applyChromeLang } from './i18n.js';

const TABS = ['accueil', 'pratique', 'reels', 'mots', 'moi'];
const VIEWS = ['parcours', 'apprendre', 'ecouter', 'lire', 'mots', 'defis', 'classe', 'progres', 'reels', 'tcf', 'objectif'];
const ROUTES = {
  accueil: { tab: 'accueil', view: 'parcours' },
  parcours: { tab: 'accueil', view: 'parcours' },
  apprendre: { tab: 'accueil', view: 'apprendre' },
  pratique: { tab: 'pratique', view: 'defis', seg: 'defis' },
  defis: { tab: 'pratique', view: 'defis', seg: 'defis' },
  ecouter: { tab: 'pratique', view: 'ecouter', seg: 'ecouter' },
  lire: { tab: 'pratique', view: 'lire', seg: 'lire' },
  reels: { tab: 'reels', view: 'reels' },
  tcf: { tab: 'reels', view: 'tcf' },
  mots: { tab: 'mots', view: 'mots' },
  moi: { tab: 'moi', view: 'progres', seg: 'progres' },
  progres: { tab: 'moi', view: 'progres', seg: 'progres' },
  classe: { tab: 'moi', view: 'classe', seg: 'classe' },
  objectif: { tab: 'moi', view: 'objectif', seg: 'objectif' },
  reglages: { tab: 'moi', view: 'progres', seg: 'reglages' }
};
const THEME_KEY = 'atelier-theme';
let current = null;
let currentRoute = 'accueil';

/* ---------- theme ---------- */
function systemTheme() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
function applyTheme() {
  const pref = localStorage.getItem(THEME_KEY);
  const theme = pref === 'dark' || pref === 'light' ? pref : systemTheme();
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', theme === 'dark' ? '#07090c' : '#f3f5f8'));
}
applyTheme();
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ---------- activity (streak, XP, quests) ---------- */
function todayKey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function recordActivity(kind = 'course', detail = {}) {
  const payload = typeof kind === 'string' ? { kind, detail } : { kind: 'course', detail: kind || {} };
  const result = completeActivity(payload);
  queueCelebration(result);
  return result;
}
function recordReelActivity(payload = {}) {
  const result = recordReelQuiz(payload);
  queueCelebration(result);
  return result;
}

/* ---------- tabs ---------- */
const views = () => Object.fromEntries(VIEWS.map(id => [id, document.getElementById('view-' + id)]));
function routeOf(name) { return ROUTES[name] || ROUTES.accueil; }
function paintSegs(route) {
  const pratique = document.getElementById('pratique-segs');
  const moi = document.getElementById('moi-segs');
  if (pratique) {
    pratique.hidden = route.tab !== 'pratique';
    pratique.querySelectorAll('[data-seg]').forEach(b => b.classList.toggle('on', b.dataset.seg === route.seg));
  }
  if (moi) {
    moi.hidden = route.tab !== 'moi';
    moi.querySelectorAll('[data-seg]').forEach(b => b.classList.toggle('on', b.dataset.seg === (route.seg || 'progres')));
  }
}
function show(name, opts = {}) {
  const route = routeOf(name);
  const v = views();
  VIEWS.forEach(id => { if (v[id]) v[id].hidden = id !== route.view; });
  document.querySelectorAll('#tabbar [data-tab]').forEach(b => { const on = b.dataset.tab === route.tab; b.classList.toggle('active', on); b.setAttribute('aria-current', on ? 'page' : 'false'); });
  paintSegs(route);
  current = route.view;
  currentRoute = ROUTES[name] ? name : 'accueil';
  if (route.view !== 'reels') unmountReels();
  if (route.view !== 'tcf') unmountTcf();
  if (route.view !== 'objectif') unmountObjectif();
  document.body.classList.toggle('reels-open', route.view === 'reels');
  const hash = '#' + currentRoute;
  if (location.hash !== hash) history.replaceState(null, '', hash);
  render(route.view, opts);
  if (route.seg === 'reglages' || opts.settings) openSettings();
  if (!opts.keepScroll) window.scrollTo(0, 0);
}
function render(view, opts = {}) {
  const v = views()[view];
  if (!v) return;
  try {
    if (view === 'parcours') {
      mountCourseHome(v, { onActivity: recordActivity, streak: () => streak(), openLearn: (n) => { show('apprendre'); openChapter(n); }, onRefresh: () => { if (current === 'progres') render('progres'); } });
      mountEngageHome(v, { openReview: () => show('mots') });
      if (opts.unit) v.querySelector('#lpf-unit-u' + opts.unit)?.scrollIntoView({ block: 'start' });
    } else if (view === 'apprendre') mountLearn(v, { openPath: (n) => show('parcours', { unit: n }), onClose: () => { if (current === 'apprendre') mountLearn(v, {}); } });
    else if (view === 'ecouter') mountEcouter(v, { onActivity: recordActivity });
    else if (view === 'lire') mountLire(v, { onActivity: recordActivity });
    else if (view === 'mots') mountMots(v, { onActivity: recordActivity }).then(() => { if (opts.word) openWord(opts.word); });
    else if (view === 'defis') {
      mountChallenges(v, { onActivity: recordActivity });
      import('./mots/packs-ui.js').then((m) => m.mountPacksPanel(v, { practice: true })).catch(() => {});
    }
    else if (view === 'classe') mountClasse(v);
    else if (view === 'progres') mountProgres(v, { openWord: (w) => show('mots', { word: w }) });
    else if (view === 'reels') mountReels(v, { onActivity: recordReelActivity });
    else if (view === 'tcf') mountTcf(v);
    else if (view === 'objectif') mountObjectif(v);
  } catch (error) {
    console.error(error);
    v.replaceChildren(el('p', { class: 'v6-sub' }, t('app.pageError')));
  }
}
/* ---------- Réglages ---------- */
function openSettings() {
  closeSettings();
  const s = settings();
  const pref = localStorage.getItem(THEME_KEY) || 'system';
  const lang = uiLang();
  const themeBtn = (val, label) => el('button', { type: 'button', class: 'v6-seg' + (pref === val ? ' on' : ''), 'aria-pressed': String(pref === val), 'data-theme-choice': val, onClick: () => { if (val === 'system') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, val); applyTheme(); openSettings(); } }, label);
  const langBtn = (val, label) => el('button', { type: 'button', class: 'v6-seg' + (lang === val ? ' on' : ''), 'aria-pressed': String(lang === val), 'data-ui-lang': val, onClick: () => { setUiLang(val); } }, label);
  const toggle = (id, label, value, onChange) => {
    const input = el('input', { type: 'checkbox', id, role: 'switch' }); input.checked = Boolean(value);
    input.addEventListener('change', () => onChange(input.checked));
    return el('label', { class: 'v6-toggle', for: id }, el('span', null, label), input);
  };
  const file = el('input', { type: 'file', accept: 'application/json', hidden: true, id: 'settings-import-file' });
  file.addEventListener('change', async () => {
    const f = file.files?.[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const keys = Object.keys(data.storage || {}).filter(k => /^(lpf-|atelier-)/.test(k));
      if (!keys.length) throw new Error('empty');
      if (!confirm(t('settings.importConfirm', { n: keys.length }))) return;
      keys.forEach(k => localStorage.setItem(k, data.storage[k]));
      location.reload();
    } catch { toast(t('settings.importInvalid')); }
  });
  const sheet = el('div', { class: 'v6-sheet-backdrop', id: 'settings-sheet', lang, onClick: (e) => { if (e.target === sheet) closeSettings(); } },
    el('section', { class: 'v6-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'settings-title' },
      el('header', { class: 'v6-sheet-head' }, el('h2', { id: 'settings-title' }, t('settings.title')), el('button', { type: 'button', class: 'v6-icon-btn', 'aria-label': t('common.close'), id: 'settings-close', onClick: closeSettings }, '✕')),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.uiLang')), el('div', { class: 'v6-segs two', id: 'settings-ui-lang' }, langBtn('fr', t('settings.uiLangFr')), langBtn('en', t('settings.uiLangEn')))),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.theme')), el('div', { class: 'v6-segs' }, themeBtn('light', t('settings.themeLight')), themeBtn('dark', t('settings.themeDark')), themeBtn('system', t('settings.themeSystem')))),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.exam')),
        el('div', { class: 'v6-segs', id: 'settings-exam' }, EXAM_IDS.map(id => {
          const level = examProfile(id);
          const on = examProfile(s.exam).id === id;
          return el('button', { type: 'button', class: 'v6-seg' + (on ? ' on' : ''), 'data-exam': id, 'aria-pressed': String(on), onClick: () => { const n = settings(); n.exam = id; saveSettings(n); openSettings(); } }, level.label);
        })),
        el('p', { class: 'v6-sub', id: 'settings-exam-note' }, t('settings.examNote', { blurb: examProfile(s.exam).blurb }))),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.pace')),
        el('p', { class: 'v6-sub', id: 'settings-pace' }, paceSummary(highScoreStreak(store.get(SESSION_KEY, []))).label)),
      lessonPaceFields(s),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.persian')),
        toggle('set-persian-gloss', t('settings.persianGloss'), s.persianGloss, (v) => { const n = settings(); n.persianGloss = v; saveSettings(n); }),
        el('p', { class: 'v6-sub' }, t('settings.persianHelp'))),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.reels')),
        toggle('set-youtube-reels', t('settings.showYoutubeReels'), s.showYoutubeReels === true, (v) => {
          const n = settings(); n.showYoutubeReels = v; saveSettings(n);
          if (current === 'reels') render('reels');
        }),
        el('p', { class: 'v6-sub' }, t('settings.showYoutubeReelsHelp'))),
      notifyFields(),
      (() => { const box = el('div'); mountGoalSettings(box); return box; })(),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.voice')),
        toggle('set-slow', t('settings.slow'), s.slow, (v) => { const n = settings(); n.slow = v; saveSettings(n); }),
        toggle('set-speaking', t('settings.speaking'), s.speaking, (v) => { const n = settings(); n.speaking = v; saveSettings(n); }),
        toggle('set-mic-debug', t('settings.micDebug'), s.micDebug, (v) => { const n = settings(); n.micDebug = v; saveSettings(n); }),
        el('p', { class: 'v6-sub' }, t('settings.voiceHelp'))),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, t('settings.backup')),
        el('div', { class: 'v6-row' },
          el('button', { type: 'button', class: 'v6-btn', id: 'settings-export', onClick: exportProgress }, t('settings.export')),
          el('button', { type: 'button', class: 'v6-btn', id: 'settings-import', onClick: () => file.click() }, t('settings.import'))), file,
        el('p', { class: 'v6-sub' }, t('settings.backupHelp'))),
      el('details', { class: 'v6-field v6-credits', id: 'settings-credits' }, el('summary', null, t('common.credits')),
        el('ul', null,
          el('li', null, t('credits.lexique')),
          el('li', null, t('credits.wiktionary')),
          el('li', null, t('credits.twemoji')),
          el('li', null, t('credits.lessons')),
          el('li', null, t('credits.voices')),
          el('li', null, el('button', { type: 'button', class: 'v6-btn small', id: 'settings-credits-v7', onClick: () => { closeSettings(); openCredits(); } }, t('settings.creditsOpen')))))));
  document.body.append(sheet);
  document.getElementById('settings-close')?.focus();
}
function lessonPaceFields(s) {
  const pace = lessonPaceOf(s);
  const preset = s.lessonPreset || 'balanced';
  const share = pace.newShare == null ? 0.5 : pace.newShare;
  const setPreset = (id) => {
    const n = settings();
    n.lessonPreset = id;
    if (id !== 'custom') {
      n.newShare = PACE_PRESETS[id].newShare;
      n.choiceCount = PACE_PRESETS[id].choices;
    }
    saveSettings(n);
    openSettings();
  };
  const slider = el('input', { type: 'range', id: 'settings-new-share', class: 'lpf-pace-slider', min: String(Math.round(NEW_SHARE_MIN * 100)), max: String(Math.round(NEW_SHARE_MAX * 100)), step: '5', value: String(Math.round(share * 100)) });
  slider.addEventListener('change', () => {
    const n = settings();
    n.lessonPreset = 'custom';
    n.newShare = Number(slider.value) / 100;
    saveSettings(n);
    openSettings();
  });
  return el('div', { class: 'v6-field', id: 'settings-lesson-pace' },
    el('span', { class: 'v6-kicker' }, t('settings.lessonPace')),
    el('div', { class: 'v6-segs' },
      el('button', { type: 'button', class: 'v6-seg' + (preset === 'gentle' ? ' on' : ''), 'data-pace': 'gentle', onClick: () => setPreset('gentle') }, t('settings.gentle')),
      el('button', { type: 'button', class: 'v6-seg' + (preset === 'balanced' ? ' on' : ''), 'data-pace': 'balanced', onClick: () => setPreset('balanced') }, t('settings.balanced')),
      el('button', { type: 'button', class: 'v6-seg' + (preset === 'harder' ? ' on' : ''), 'data-pace': 'harder', onClick: () => setPreset('harder') }, t('settings.harder'))),
    el('p', { class: 'v6-sub', id: 'settings-pace-label' }, paceLabel(pace)),
    el('label', { class: 'v6-sub', for: 'settings-new-share' }, t('settings.newShare', { n: Math.round(share * 100) })),
    slider,
    el('div', { class: 'v6-segs', id: 'settings-choices' }, [3, 4, 5].map(n => el('button', {
      type: 'button', class: 'v6-seg' + ((s.choiceCount || pace.choices) === n ? ' on' : ''), 'data-choices': String(n),
      onClick: () => { const cur = settings(); cur.choiceCount = n; cur.lessonPreset = cur.lessonPreset || 'custom'; saveSettings(cur); openSettings(); }
    }, t('settings.choices', { n })))),
    el('p', { class: 'v6-sub' }, t('settings.paceHelp')));
}

function notifyFields() {
  const cfg = readNotify();
  const state = permissionState();
  const time = el('input', { type: 'time', id: 'settings-notify-time', value: cfg.dailyTime || '19:00' });
  time.addEventListener('change', () => { const n = readNotify(); n.dailyTime = time.value || '19:00'; writeNotify(n); });
  const enable = el('button', { type: 'button', class: 'v6-btn primary', id: 'settings-notify-enable', onClick: async () => {
    const perm = await requestNotifyPermission();
    const n = readNotify();
    n.enabled = perm === 'granted';
    writeNotify(n);
    if (n.enabled) startNotifyWatch();
    openSettings();
  } }, cfg.enabled ? t('notify.enabled') : t('notify.enable'));
  const topicInput = el('input', { type: 'text', id: 'settings-ntfy-topic', class: 'v6-input', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', value: cfg.ntfyTopic || '', placeholder: 'lpf-…' });
  const saveTopic = (value) => {
    const topic = String(value || '').trim();
    if (topic && !isValidNtfyTopic(topic)) { toast(t('notify.ntfyInvalid')); return false; }
    const n = readNotify(); n.ntfyTopic = topic; writeNotify(n); return true;
  };
  topicInput.addEventListener('change', () => { if (saveTopic(topicInput.value)) openSettings(); });
  const vapidInput = el('input', { type: 'text', id: 'settings-vapid-public', class: 'v6-input', spellcheck: 'false', autocomplete: 'off', value: cfg.vapidPublic || '', placeholder: t('notify.vapidPlaceholder') });
  vapidInput.addEventListener('change', () => {
    const key = vapidInput.value.trim();
    if (key && !isValidVapidPublicKey(key)) { toast(t('notify.vapidInvalid')); return; }
    const n = readNotify(); n.vapidPublic = key; writeNotify(n);
  });
  return el('div', { class: 'v6-field', id: 'settings-notify' },
    el('span', { class: 'v6-kicker' }, t('notify.kicker')),
    el('p', { class: 'settings-status', id: 'settings-notify-status' }, supportHint(state) + (state === 'unsupported' && !isStandalone() ? t('notify.browserHint') : '')),
    enable,
    el('label', { class: 'v6-toggle', for: 'settings-notify-daily' }, el('span', null, t('notify.daily')), (() => { const i = el('input', { type: 'checkbox', id: 'settings-notify-daily' }); i.checked = cfg.daily !== false; i.addEventListener('change', () => { const n = readNotify(); n.daily = i.checked; writeNotify(n); }); return i; })()),
    el('label', { class: 'v6-sub', for: 'settings-notify-time' }, t('notify.time')),
    time,
    el('p', { class: 'v6-sub' }, t('notify.openHelp')),
    el('label', { class: 'v6-toggle', for: 'settings-notify-class' }, el('span', null, t('notify.class')), (() => { const i = el('input', { type: 'checkbox', id: 'settings-notify-class' }); i.checked = cfg.classDays !== false; i.addEventListener('change', () => { const n = readNotify(); n.classDays = i.checked; writeNotify(n); }); return i; })()),
    el('button', { type: 'button', class: 'v6-btn', id: 'settings-notify-test', onClick: async () => {
      const result = await sendTestNotification();
      toast(result.note || testNotificationCopy(result));
    } }, t('notify.test')),
    el('button', { type: 'button', class: 'v6-btn', id: 'settings-notify-off', onClick: () => { const n = readNotify(); n.enabled = false; writeNotify(n); openSettings(); } }, t('notify.disable')),
    el('span', { class: 'v6-kicker' }, t('notify.ntfyKicker')),
    el('p', { class: 'v6-sub', id: 'settings-ntfy-help' }, t('notify.ntfyHelp')),
    el('div', { class: 'v6-row' },
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-ntfy-generate', onClick: () => {
        const n = readNotify(); n.ntfyTopic = generateNtfyTopic(); writeNotify(n); openSettings();
      } }, t('notify.ntfyGenerate')),
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-ntfy-copy', onClick: async () => {
        const topic = readNotify().ntfyTopic;
        if (!isValidNtfyTopic(topic)) { toast(t('notify.ntfyNeed')); return; }
        toast(await copyText(topic) ? t('notify.ntfyCopied') : t('notify.copyFail'));
      } }, t('notify.ntfyCopy'))),
    el('label', { class: 'v6-sub', for: 'settings-ntfy-topic' }, t('notify.ntfyTopic')),
    topicInput,
    cfg.ntfyTopic ? el('p', { class: 'v6-topic', id: 'settings-ntfy-url' }, ntfyTopicUrl(cfg.ntfyTopic)) : el('p', { class: 'v6-sub' }, t('notify.ntfyNone')),
    el('p', { class: 'v6-sub' }, t('notify.ntfyGuide')),
    el('span', { class: 'v6-kicker' }, t('notify.pushKicker')),
    el('p', { class: 'v6-sub', id: 'settings-push-help' }, t('notify.pushHelp')),
    el('label', { class: 'v6-sub', for: 'settings-vapid-public' }, t('notify.vapid')),
    vapidInput,
    el('div', { class: 'v6-row' },
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-push-subscribe', onClick: async () => {
        const key = (document.getElementById('settings-vapid-public')?.value || readNotify().vapidPublic || '').trim();
        const n = readNotify(); n.vapidPublic = key; writeNotify(n);
        const result = await subscribePush(key);
        if (result.ok) toast(t('notify.pushOk'));
        else if (result.reason === 'ios-home-screen') toast(t('notify.pushIos'));
        else if (result.reason === 'invalid-vapid') toast(t('notify.vapidNeed'));
        else toast(t('notify.pushFail'));
        openSettings();
      } }, t('notify.subscribe')),
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-push-copy', onClick: async () => {
        const sub = await currentPushSubscription();
        const json = subscriptionJson(sub);
        if (!json) { toast(t('notify.pushNone')); return; }
        toast(await copyText(json) ? t('notify.pushCopied') : t('notify.copyFailJson'));
      } }, t('notify.copyPush'))),
    el('p', { class: 'v6-sub' }, t('notify.docs')));
}

function closeSettings() { document.getElementById('settings-sheet')?.remove(); }
function exportProgress() {
  const storage = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(lpf-|atelier-)/.test(k)) storage[k] = localStorage.getItem(k); }
  const blob = new Blob([JSON.stringify({ app: 'le-petit-francais', version: 6, at: new Date().toISOString(), storage }, null, 1)], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: 'petit-francais-progression-' + todayKey() + '.json' });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

function refreshChrome() {
  applyChromeLang();
  if (currentRoute) show(currentRoute, { keepScroll: true });
  if (document.getElementById('settings-sheet')) openSettings();
}

/* ---------- boot ---------- */
applyChromeLang();
bootEngage();
setHooks({ openMots: (w) => show('mots', { word: w }) });
document.querySelectorAll('#tabbar [data-tab]').forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
document.querySelectorAll('[data-seg]').forEach(b => b.addEventListener('click', () => show(b.dataset.seg)));
document.getElementById('settings-button')?.addEventListener('click', openSettings);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSettings(); });
window.addEventListener('hashchange', () => { const name = location.hash.slice(1); if (ROUTES[name] && name !== currentRoute) show(name); });
window.addEventListener('lpf-lang', refreshChrome);
show(location.hash.slice(1) || 'accueil');
startNotifyWatch();

if ('speechSynthesis' in window) {
  const check = () => { const hint = document.getElementById('voice-hint'); if (hint) { hint.textContent = frenchVoiceHint(); hint.hidden = frenchVoices(speechSynthesis.getVoices()).length > 0 || !speechSynthesis.getVoices().length; } };
  speechSynthesis.addEventListener?.('voiceschanged', check); setTimeout(check, 1200);
}
let deferred = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; const b = document.getElementById('install-button'); if (b) b.hidden = false; });
document.getElementById('install-button')?.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; document.getElementById('install-button').hidden = true; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
