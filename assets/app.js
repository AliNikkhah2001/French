/** Le Petit Français v7 shell: seven tabs (Parcours, Apprendre, Écouter, Lire, Mots, Défis, Progrès) and the Réglages sheet. */
import { mountCourseHome, mountChallenges, settings, saveSettings } from './course/engine.js';
import { EXAM_IDS, examProfile } from './course/difficulty.js';
import { highScoreStreak, paceSummary } from './course/pacing.js';
import { SESSION_KEY } from './course/errors.js';
import { frenchVoices, FRENCH_VOICE_HINT } from './speech.js';
import { el, store, toast } from './v6/util.js';
import { mountLearn, openChapter } from './v6/learn.js';
import { mountMots, openWord } from './v6/mots.js';
import { mountProgres, streak } from './v6/progres.js';
import { mountEcouter } from './v7/ecouter.js';
import { mountLire } from './v7/lire.js';
import { setHooks, openCredits } from './v7/common.js';
import { mountClasse } from './course/classe.js';
import { PACE_PRESETS, lessonPaceOf, paceLabel, NEW_SHARE_MIN, NEW_SHARE_MAX } from './course/lesson-pace.js';
import { defaultNotify, readNotify, writeNotify, permissionState, supportHint, requestNotifyPermission, sendTestNotification, startNotifyWatch, isStandalone, generateNtfyTopic, isValidNtfyTopic, ntfyTopicUrl, copyText, subscribePush, currentPushSubscription, subscriptionJson, isValidVapidPublicKey, testNotificationCopy } from './notify.js';

const TABS = ['parcours', 'apprendre', 'ecouter', 'lire', 'mots', 'defis', 'classe', 'progres'];
const THEME_KEY = 'atelier-theme';
const ACTIVITY_KEY = 'atelier-activity-v1';
let current = null;

/* ---------- theme ---------- */
function systemTheme() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
function applyTheme() {
  const pref = localStorage.getItem(THEME_KEY);
  const theme = pref === 'dark' || pref === 'light' ? pref : systemTheme();
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', theme === 'dark' ? '#131b24' : '#f6f1e7'));
}
applyTheme();
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ---------- activity (streak) ---------- */
function todayKey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function recordActivity() {
  const a = store.get(ACTIVITY_KEY, {});
  const k = todayKey();
  const cur = a[k];
  a[k] = (typeof cur === 'number' ? cur : (cur && cur.count) || 0) + 1;
  store.set(ACTIVITY_KEY, a);
}

/* ---------- tabs ---------- */
const views = () => Object.fromEntries(TABS.map(t => [t, document.getElementById('view-' + t)]));
function show(tab, opts = {}) {
  if (!TABS.includes(tab)) tab = 'parcours';
  const v = views();
  TABS.forEach(t => { v[t].hidden = t !== tab; });
  document.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('active', on); b.setAttribute('aria-current', on ? 'page' : 'false'); });
  current = tab;
  if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
  render(tab, opts);
  if (!opts.keepScroll) window.scrollTo(0, 0);
}
function render(tab, opts = {}) {
  const v = views()[tab];
  try {
    if (tab === 'parcours') {
      mountCourseHome(v, { onActivity: recordActivity, streak: () => streak(), openLearn: (n) => { show('apprendre'); openChapter(n); }, onRefresh: () => { if (current === 'progres') render('progres'); } });
      if (opts.unit) v.querySelector('#lpf-unit-u' + opts.unit)?.scrollIntoView({ block: 'start' });
    } else if (tab === 'apprendre') mountLearn(v, { openPath: (n) => show('parcours', { unit: n }), onClose: () => { if (current === 'apprendre') mountLearn(v, {}); } });
    else if (tab === 'ecouter') mountEcouter(v, { onActivity: recordActivity });
    else if (tab === 'lire') mountLire(v, { onActivity: recordActivity });
    else if (tab === 'mots') mountMots(v).then(() => { if (opts.word) openWord(opts.word); });
    else if (tab === 'defis') mountChallenges(v, { onActivity: recordActivity });
    else if (tab === 'classe') mountClasse(v);
    else if (tab === 'progres') mountProgres(v, { openWord: (w) => show('mots', { word: w }) });
  } catch (error) {
    console.error(error);
    v.replaceChildren(el('p', { class: 'v6-sub' }, 'Cette page n’a pas pu s’afficher.'));
  }
}

/* ---------- Réglages ---------- */
function openSettings() {
  closeSettings();
  const s = settings();
  const pref = localStorage.getItem(THEME_KEY) || 'system';
  const themeBtn = (val, label) => el('button', { type: 'button', class: 'v6-seg' + (pref === val ? ' on' : ''), 'aria-pressed': String(pref === val), 'data-theme-choice': val, onClick: () => { if (val === 'system') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, val); applyTheme(); openSettings(); } }, label);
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
      if (!confirm('Remplacer votre progression sur cet appareil par ce fichier (' + keys.length + ' éléments) ?')) return;
      keys.forEach(k => localStorage.setItem(k, data.storage[k]));
      location.reload();
    } catch { toast('Ce fichier n’est pas une sauvegarde valide.'); }
  });
  const sheet = el('div', { class: 'v6-sheet-backdrop', id: 'settings-sheet', onClick: (e) => { if (e.target === sheet) closeSettings(); } },
    el('section', { class: 'v6-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'settings-title' },
      el('header', { class: 'v6-sheet-head' }, el('h2', { id: 'settings-title' }, '⚙️ Réglages'), el('button', { type: 'button', class: 'v6-icon-btn', 'aria-label': 'Fermer', id: 'settings-close', onClick: closeSettings }, '✕')),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Thème'), el('div', { class: 'v6-segs' }, themeBtn('light', '☀️ Clair'), themeBtn('dark', '🌙 Sombre'), themeBtn('system', 'Système'))),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Difficulté des examens'),
        el('div', { class: 'v6-segs', id: 'settings-exam' }, EXAM_IDS.map(id => {
          const level = examProfile(id);
          const on = examProfile(s.exam).id === id;
          return el('button', { type: 'button', class: 'v6-seg' + (on ? ' on' : ''), 'data-exam': id, 'aria-pressed': String(on), onClick: () => { const n = settings(); n.exam = id; saveSettings(n); openSettings(); } }, level.label);
        })),
        el('p', { class: 'v6-sub', id: 'settings-exam-note' }, examProfile(s.exam).blurb + '. Standard garde 80 % et 3 vies. Challenging monte le seuil et réduit les vies. Intensive ajoute un chrono par question.')),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Rythme des leçons'),
        el('p', { class: 'v6-sub', id: 'settings-pace' }, paceSummary(highScoreStreak(store.get(SESSION_KEY, []))).label)),
      lessonPaceFields(s),
      notifyFields(),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Voix'),
        toggle('set-slow', 'Voix lente', s.slow, (v) => { const n = settings(); n.slow = v; saveSettings(n); }),
        toggle('set-speaking', 'Exercices oraux (micro)', s.speaking, (v) => { const n = settings(); n.speaking = v; saveSettings(n); }),
        toggle('set-mic-debug', 'Diagnostic micro', s.micDebug, (v) => { const n = settings(); n.micDebug = v; saveSettings(n); }),
        el('p', { class: 'v6-sub' }, 'Voix françaises (fr-FR) de votre appareil uniquement. Le diagnostic affiche les événements du micro pendant un exercice oral.')),
      el('div', { class: 'v6-field' }, el('span', { class: 'v6-kicker' }, 'Sauvegarde'),
        el('div', { class: 'v6-row' },
          el('button', { type: 'button', class: 'v6-btn', id: 'settings-export', onClick: exportProgress }, '⬇︎ Exporter'),
          el('button', { type: 'button', class: 'v6-btn', id: 'settings-import', onClick: () => file.click() }, '⬆︎ Importer')), file,
        el('p', { class: 'v6-sub' }, 'Votre progression reste sur cet appareil. Exportez-la pour la copier sur un autre.')),
      el('details', { class: 'v6-field v6-credits', id: 'settings-credits' }, el('summary', null, 'Crédits et licences'),
        el('ul', null,
          el('li', null, 'Dictionnaire : ', el('b', null, 'Lexique 3.83'), ' (B. New, C. Pallier — lexique.org), CC BY-SA 4.0 : lemmes, catégories, genre, fréquences (sous-titres de films).'),
          el('li', null, el('b', null, 'Wiktionnaire'), ' (fr.wiktionary.org) : prononciation API et synonymes ; ', el('b', null, 'Wiktionary'), ' (en.wiktionary.org) : traductions anglaises manquantes. CC BY-SA 4.0. Les données du dictionnaire de l’app sont partagées sous la même licence.'),
          el('li', null, 'Emojis : ', el('b', null, 'Twemoji'), ' (Twitter / X), CC BY 4.0.'),
          el('li', null, 'Leçons, schémas et dialogues : guide A1-1 personnel et cours. Aucun texte d’Édito n’est reproduit.'),
          el('li', null, 'Voix des leçons et du dictionnaire : synthèse vocale française de votre appareil. Écouter n’utilise que des voix humaines enregistrées.'),
          el('li', null, el('button', { type: 'button', class: 'v6-btn small', id: 'settings-credits-v7', onClick: () => { closeSettings(); openCredits(); } }, 'Crédits des audios et des textes (Écouter, Lire)'))))));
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
    el('span', { class: 'v6-kicker' }, 'Difficulté et rythme des leçons'),
    el('div', { class: 'v6-segs' },
      el('button', { type: 'button', class: 'v6-seg' + (preset === 'gentle' ? ' on' : ''), 'data-pace': 'gentle', onClick: () => setPreset('gentle') }, 'Doux'),
      el('button', { type: 'button', class: 'v6-seg' + (preset === 'balanced' ? ' on' : ''), 'data-pace': 'balanced', onClick: () => setPreset('balanced') }, 'Équilibré'),
      el('button', { type: 'button', class: 'v6-seg' + (preset === 'harder' ? ' on' : ''), 'data-pace': 'harder', onClick: () => setPreset('harder') }, 'Plus dur')),
    el('p', { class: 'v6-sub', id: 'settings-pace-label' }, paceLabel(pace)),
    el('label', { class: 'v6-sub', for: 'settings-new-share' }, 'Nouveau vs révision : ' + Math.round(share * 100) + ' % nouveau'),
    slider,
    el('div', { class: 'v6-segs', id: 'settings-choices' }, [3, 4, 5].map(n => el('button', {
      type: 'button', class: 'v6-seg' + ((s.choiceCount || pace.choices) === n ? ' on' : ''), 'data-choices': String(n),
      onClick: () => { const cur = settings(); cur.choiceCount = n; cur.lessonPreset = cur.lessonPreset || 'custom'; saveSettings(cur); openSettings(); }
    }, n + ' choix'))),
    el('p', { class: 'v6-sub' }, 'Doux = plus de révision et 3 choix. Équilibré garde le mélange d’origine. Plus dur = plus de contenu nouveau et 5 choix. Un curseur personnalisé va de 20 % à 90 % de nouveau.'));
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
  } }, cfg.enabled ? 'Rappels activés' : 'Activer les rappels');
  const topicInput = el('input', { type: 'text', id: 'settings-ntfy-topic', class: 'v6-input', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', value: cfg.ntfyTopic || '', placeholder: 'lpf-…' });
  const saveTopic = (value) => {
    const topic = String(value || '').trim();
    if (topic && !isValidNtfyTopic(topic)) { toast('Le sujet ntfy doit avoir 16 à 64 caractères (lettres, chiffres, - ou _).'); return false; }
    const n = readNotify(); n.ntfyTopic = topic; writeNotify(n); return true;
  };
  topicInput.addEventListener('change', () => { if (saveTopic(topicInput.value)) openSettings(); });
  const vapidInput = el('input', { type: 'text', id: 'settings-vapid-public', class: 'v6-input', spellcheck: 'false', autocomplete: 'off', value: cfg.vapidPublic || '', placeholder: 'Clé publique VAPID' });
  vapidInput.addEventListener('change', () => {
    const key = vapidInput.value.trim();
    if (key && !isValidVapidPublicKey(key)) { toast('Cette clé VAPID publique n’est pas valide.'); return; }
    const n = readNotify(); n.vapidPublic = key; writeNotify(n);
  });
  return el('div', { class: 'v6-field', id: 'settings-notify' },
    el('span', { class: 'v6-kicker' }, 'Notifications'),
    el('p', { class: 'settings-status', id: 'settings-notify-status' }, supportHint(state) + (state === 'unsupported' && !isStandalone() ? ' Mode navigateur : installez l’app si le téléphone le demande.' : '')),
    enable,
    el('label', { class: 'v6-toggle', for: 'settings-notify-daily' }, el('span', null, 'Rappel d’étude quotidien'), (() => { const i = el('input', { type: 'checkbox', id: 'settings-notify-daily' }); i.checked = cfg.daily !== false; i.addEventListener('change', () => { const n = readNotify(); n.daily = i.checked; writeNotify(n); }); return i; })()),
    el('label', { class: 'v6-sub', for: 'settings-notify-time' }, 'Heure du rappel'),
    time,
    el('p', { class: 'v6-sub' }, 'Ces réglages contrôlent les rappels tant que l’app est ouverte. L’heure du rappel fermé est 19:00 Asia/Tehran dans le workflow GitHub, sauf si vous la changez là-bas.'),
    el('label', { class: 'v6-toggle', for: 'settings-notify-class' }, el('span', null, 'Rappel les jours de cours (mercredi et samedi, 17:00)'), (() => { const i = el('input', { type: 'checkbox', id: 'settings-notify-class' }); i.checked = cfg.classDays !== false; i.addEventListener('change', () => { const n = readNotify(); n.classDays = i.checked; writeNotify(n); }); return i; })()),
    el('button', { type: 'button', class: 'v6-btn', id: 'settings-notify-test', onClick: async () => {
      const result = await sendTestNotification();
      toast(result.note || testNotificationCopy(result));
    } }, 'Envoyer une notification de test'),
    el('button', { type: 'button', class: 'v6-btn', id: 'settings-notify-off', onClick: () => { const n = readNotify(); n.enabled = false; writeNotify(n); openSettings(); } }, 'Désactiver les rappels'),
    el('span', { class: 'v6-kicker' }, 'Rappels fermés · ntfy'),
    el('p', { class: 'v6-sub', id: 'settings-ntfy-help' }, 'Canal principal. Générez un sujet privé, abonnez-vous dans l’app ntfy, puis collez le même sujet dans le secret GitHub NTFY_TOPIC. Le sujet n’est pas publié dans le dépôt.'),
    el('div', { class: 'v6-row' },
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-ntfy-generate', onClick: () => {
        const n = readNotify(); n.ntfyTopic = generateNtfyTopic(); writeNotify(n); openSettings();
      } }, 'Générer un sujet privé'),
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-ntfy-copy', onClick: async () => {
        const topic = readNotify().ntfyTopic;
        if (!isValidNtfyTopic(topic)) { toast('Générez ou collez d’abord un sujet privé.'); return; }
        toast(await copyText(topic) ? 'Sujet ntfy copié.' : 'Copie impossible. Sélectionnez le sujet à la main.');
      } }, 'Copier le sujet')),
    el('label', { class: 'v6-sub', for: 'settings-ntfy-topic' }, 'Sujet ntfy (reste sur cet appareil)'),
    topicInput,
    cfg.ntfyTopic ? el('p', { class: 'v6-topic', id: 'settings-ntfy-url' }, ntfyTopicUrl(cfg.ntfyTopic)) : el('p', { class: 'v6-sub' }, 'Aucun sujet pour l’instant.'),
    el('p', { class: 'v6-sub' }, 'iPhone : installez ntfy depuis l’App Store, touchez Subscribe, collez le sujet. Mac : ouvrez https://ntfy.sh/app dans Safari, Add to Dock, puis abonnez-vous au même sujet. Guide : docs/NOTIFICATIONS.md dans le dépôt.'),
    el('span', { class: 'v6-kicker' }, 'Web Push (optionnel)'),
    el('p', { class: 'v6-sub', id: 'settings-push-help' }, 'Deuxième canal pour les navigateurs qui le permettent. Collez la clé publique VAPID, abonnez cet appareil, puis copiez le JSON dans le secret PUSH_SUBSCRIPTIONS. Sur iPhone, ouvrez d’abord l’app depuis l’icône d’accueil.'),
    el('label', { class: 'v6-sub', for: 'settings-vapid-public' }, 'Clé publique VAPID'),
    vapidInput,
    el('div', { class: 'v6-row' },
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-push-subscribe', onClick: async () => {
        const key = (document.getElementById('settings-vapid-public')?.value || readNotify().vapidPublic || '').trim();
        const n = readNotify(); n.vapidPublic = key; writeNotify(n);
        const result = await subscribePush(key);
        if (result.ok) toast('Cet appareil est abonné au Web Push. Copiez ensuite le JSON.');
        else if (result.reason === 'ios-home-screen') toast('Sur iPhone, ajoutez l’app à l’écran d’accueil et ouvrez-la depuis l’icône.');
        else if (result.reason === 'invalid-vapid') toast('Collez d’abord une clé publique VAPID valide.');
        else toast('Abonnement Web Push impossible sur ce navigateur. Utilisez ntfy.');
        openSettings();
      } }, 'Abonner cet appareil'),
      el('button', { type: 'button', class: 'v6-btn', id: 'settings-push-copy', onClick: async () => {
        const sub = await currentPushSubscription();
        const json = subscriptionJson(sub);
        if (!json) { toast('Aucun abonnement Web Push sur cet appareil.'); return; }
        toast(await copyText(json) ? 'JSON d’abonnement copié.' : 'Copie impossible. Affichez le JSON et copiez-le à la main.');
      } }, 'Copier l’abonnement push')),
    el('p', { class: 'v6-sub' }, 'Les étapes exactes pour l’iPhone et le Mac sont dans docs/NOTIFICATIONS.md.'));
}

function closeSettings() { document.getElementById('settings-sheet')?.remove(); }
function exportProgress() {
  const storage = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(lpf-|atelier-)/.test(k)) storage[k] = localStorage.getItem(k); }
  const blob = new Blob([JSON.stringify({ app: 'le-petit-francais', version: 6, at: new Date().toISOString(), storage }, null, 1)], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: 'petit-francais-progression-' + todayKey() + '.json' });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ---------- boot ---------- */
setHooks({ openMots: (w) => show('mots', { word: w }) });
document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
document.getElementById('settings-button')?.addEventListener('click', openSettings);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSettings(); });
window.addEventListener('hashchange', () => { const t = location.hash.slice(1); if (TABS.includes(t) && t !== current) show(t); });
show(location.hash.slice(1) || 'parcours');
startNotifyWatch();

if ('speechSynthesis' in window) {
  const check = () => { const hint = document.getElementById('voice-hint'); if (hint) { hint.textContent = FRENCH_VOICE_HINT; hint.hidden = frenchVoices(speechSynthesis.getVoices()).length > 0 || !speechSynthesis.getVoices().length; } };
  speechSynthesis.addEventListener?.('voiceschanged', check); setTimeout(check, 1200);
}
let deferred = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; const b = document.getElementById('install-button'); if (b) b.hidden = false; });
document.getElementById('install-button')?.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; document.getElementById('install-button').hidden = true; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
