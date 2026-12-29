/** Objectif NCLC 7: TEF Canada by default, TCF as an option, timed practice and a mock-score log. */
import { el, store, toast, loadJson } from '../v6/util.js';
import { t } from '../i18n.js';
import { loadProgress } from '../course/engine.js';
import { EXAM_KEY, LOG_KEY, TCF_BANDS, TEF_BANDS, examChoice, estimateNclc } from './nclc.js';

const LINKS = [
  { id: 'tef', href: 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/preparation/', label: 'exam.linkTef' },
  { id: 'tcf', href: 'https://www.france-education-international.fr/test/exemples-epreuves-tcf', label: 'exam.linkTcf' },
  { id: 'tv5', href: 'https://apprendre.tv5monde.com/fr/tcf', label: 'exam.linkTv5' },
  { id: 'rfi', href: 'https://francaisfacile.rfi.fr/fr/tag/tcf/', label: 'exam.linkRfi' },
  { id: 'mocko', href: 'https://mocko.ai/sample-exams/tcf', label: 'exam.linkMocko' }
];

let timerId = null;
let audio = null;

function stopMedia() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  if (audio) { audio.pause(); audio = null; }
}

function choice() {
  return examChoice(store.get(EXAM_KEY, { exam: 'tef' }));
}

function saveChoice(exam) {
  store.set(EXAM_KEY, { exam: exam === 'tcf' ? 'tcf' : 'tef' });
}

function logLoad() {
  return store.get(LOG_KEY, { rows: [] });
}

function clockLabel(left) {
  const m = String(Math.floor(left / 60)).padStart(2, '0');
  const s = String(left % 60).padStart(2, '0');
  return t('exam.timeLeft', { t: m + ':' + s });
}

function startClock(seconds, node) {
  stopMedia();
  let left = seconds;
  node.textContent = clockLabel(left);
  timerId = setInterval(() => {
    left = Math.max(0, left - 1);
    node.textContent = clockLabel(left);
    if (!left) stopMedia();
  }, 1000);
}

function a2Done() {
  const p = loadProgress();
  return Boolean(p.done['u36.cp'] || p.done['u36.l1']);
}

function tcfPrompt(pack, skill) {
  const want = skill === 'writing' ? 'ee' : 'eo';
  const item = (pack?.prompts || []).find((row) => row.skill === want && row.prompt);
  if (!item) return null;
  return {
    skill,
    seconds: skill === 'writing' ? 60 * 60 : 5 * 60,
    prompt: item.prompt
  };
}

function bandTable(exam) {
  const bands = exam === 'tef' ? TEF_BANDS : TCF_BANDS;
  const headers = [t('exam.nclc'), t('exam.startRead'), t('exam.startListen'), t('exam.startWrite'), t('exam.startSpeak')];
  return el('table', { class: 'v6-table exam-bands', id: 'exam-score-table' },
    el('thead', null, el('tr', null, headers.map((h) => el('th', { scope: 'col' }, h)))),
    el('tbody', null, bands.map((row) => el('tr', { class: row.nclc === 7 ? 'exam-target' : '' },
      [String(row.nclc), row.reading, row.listening, row.writing, row.speaking].map((c) => el('td', null, c))))));
}

export async function mountObjectif(container) {
  stopMedia();
  container.replaceChildren(el('p', { class: 'v6-sub' }, t('common.loading')));
  let sets;
  let tcfPack = null;
  try { sets = await loadJson('assets/data/exam-sets.json'); } catch {
    container.replaceChildren(el('p', { class: 'v6-sub' }, t('exam.loadFail')));
    return;
  }
  try { tcfPack = await loadJson('assets/data/tcf.json'); } catch { tcfPack = null; }
  const exam = choice();
  const examBtn = (id, label) => el('button', {
    type: 'button', class: 'v6-seg' + (exam === id ? ' on' : ''), 'data-exam-choice': id,
    onClick: () => { saveChoice(id); mountObjectif(container); }
  }, label);

  const practice = el('div', { id: 'exam-practice' });
  const logBox = el('div', { id: 'exam-log' });

  const paintLog = () => {
    const rows = logLoad().rows || [];
    logBox.replaceChildren(
      el('span', { class: 'v6-kicker' }, t('exam.log')),
      rows.length ? el('ul', { class: 'v6-list' }, rows.slice(-8).reverse().map((row) => el('li', null,
        t('exam.logLine', { exam: row.exam.toUpperCase(), skill: t('exam.' + row.skill), score: row.score, nclc: row.nclc ?? '—' }))))
        : el('p', { class: 'v6-sub' }, t('exam.logEmpty'))
    );
  };

  const skillSelect = el('select', { id: 'exam-log-skill', class: 'v6-input', 'aria-label': t('exam.skill') });
  ['reading', 'listening', 'writing', 'speaking'].forEach((skill) => skillSelect.append(el('option', { value: skill }, t('exam.' + skill))));
  const scoreInput = el('input', { id: 'exam-log-score', class: 'v6-input', type: 'number', inputmode: 'numeric', 'aria-label': t('exam.score') });

  const writePrompt = exam === 'tcf'
    ? (tcfPrompt(tcfPack, 'writing') || sets.writing.find((x) => x.exam === 'tcf') || sets.writing[0])
    : (sets.writing.find((x) => x.exam === 'tef') || sets.writing[0]);
  const speakPrompt = exam === 'tcf'
    ? (tcfPrompt(tcfPack, 'speaking') || sets.speaking.find((x) => x.exam === 'tcf') || sets.speaking[0])
    : (sets.speaking.find((x) => x.exam === 'tef') || sets.speaking[0]);

  container.replaceChildren(
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, t('nav.me')), el('h2', null, t('exam.title')), el('p', { class: 'v6-sub' }, t('exam.intro'))),
    el('div', { class: 'v6-segs', id: 'exam-choice' }, examBtn('tef', t('exam.tef')), examBtn('tcf', t('exam.tcf'))),
    el('p', { class: 'v6-sub' }, exam === 'tef' ? t('exam.tefWhy') : t('exam.tcfWhy')),
    el('section', { class: 'v6-card', id: 'exam-target' },
      el('span', { class: 'v6-kicker' }, t('exam.target')),
      el('p', null, t('exam.targetLine')),
      bandTable(exam),
      el('p', { class: 'v6-sub' }, exam === 'tef' ? t('exam.scoreNote') : t('exam.scoreNoteTcf'))),
    a2Done() ? el('section', { class: 'v6-card', id: 'exam-phase5' }, el('p', null, t('exam.phase5'))) : el('section', { class: 'v6-card', id: 'exam-phase5' }, el('p', { class: 'v6-sub' }, t('exam.phase5Wait'))),
    el('section', { class: 'v6-card' },
      el('span', { class: 'v6-kicker' }, t('exam.practice')),
      el('p', { class: 'v6-sub' }, t('exam.practiceHelp')),
      el('div', { class: 'v6-row' },
        el('button', { type: 'button', class: 'v6-btn', id: 'exam-start-read', onClick: () => startSet(practice, sets.read[0], 'reading') }, t('exam.startRead')),
        el('button', { type: 'button', class: 'v6-btn', id: 'exam-start-listen', onClick: () => startSet(practice, sets.listen[0], 'listening') }, t('exam.startListen')),
        el('button', { type: 'button', class: 'v6-btn', id: 'exam-start-write', onClick: () => startPrompt(practice, writePrompt) }, t('exam.startWrite')),
        el('button', { type: 'button', class: 'v6-btn', id: 'exam-start-speak', onClick: () => startPrompt(practice, speakPrompt) }, t('exam.startSpeak')))),
    practice,
    el('section', { class: 'v6-card' },
      el('span', { class: 'v6-kicker' }, t('exam.addScore')),
      el('p', { class: 'v6-sub' }, exam === 'tef' ? t('exam.scoreHintTef') : t('exam.scoreHintTcf')),
      skillSelect, scoreInput,
      el('button', { type: 'button', class: 'v6-btn primary', id: 'exam-log-save', onClick: () => {
        const skill = skillSelect.value;
        const score = Number(scoreInput.value);
        const nclc = estimateNclc(exam, skill, score);
        if (nclc == null) { toast(t('exam.scoreBad')); return; }
        const log = logLoad();
        log.rows = [...(log.rows || []), { at: Date.now(), exam, skill, score, nclc }];
        store.set(LOG_KEY, log);
        paintLog();
        toast(t('exam.estimate', { n: nclc }));
      } }, t('exam.saveScore'))),
    el('section', { class: 'v6-card' }, logBox),
    el('section', { class: 'v6-card', id: 'exam-links' },
      el('span', { class: 'v6-kicker' }, t('exam.links')),
      el('ul', { class: 'v6-list' }, LINKS.map((link) => el('li', null, el('a', { href: link.href, target: '_blank', rel: 'noopener noreferrer' }, t(link.label)))))),
    el('p', { class: 'v6-sub' }, t('exam.credit'))
  );
  paintLog();
}

function startSet(host, set, skill) {
  if (!set) { toast(t('exam.noSet')); return; }
  let i = 0;
  let right = 0;
  const clock = el('p', { class: 'v6-sub', id: 'exam-clock' });
  startClock(set.seconds, clock);
  const paint = () => {
    if (audio) { audio.pause(); audio = null; }
    const item = set.items[i];
    if (!item) {
      stopMedia();
      const pct = Math.round(100 * right / set.items.length);
      host.replaceChildren(el('section', { class: 'v6-card', id: 'exam-set-done' },
        el('p', null, t('exam.setDone', { right, n: set.items.length, pct })),
        el('p', { class: 'v6-sub' }, t('exam.rough'))));
      return;
    }
    const body = [
      el('span', { class: 'v6-kicker' }, t('exam.' + skill)),
      clock,
      el('p', { class: 'v6-sub' }, t('exam.itemN', { n: i + 1, total: set.items.length })),
      item.text ? el('p', { lang: 'fr' }, item.text) : null,
      el('p', { lang: 'fr' }, item.stem)
    ];
    if (item.audio) {
      audio = el('audio', { id: 'exam-audio', controls: true, src: item.audio, preload: 'none' });
      body.push(audio);
    }
    item.options.forEach((opt, idx) => {
      body.push(el('button', { type: 'button', class: 'v6-btn', 'data-exam-opt': String(idx), onClick: () => {
        if (idx === item.answer) right += 1;
        i += 1;
        paint();
      } }, opt));
    });
    host.replaceChildren(el('section', { class: 'v6-card', id: 'exam-set' }, body));
  };
  paint();
}

function startPrompt(host, item) {
  if (!item) { toast(t('exam.noSet')); return; }
  const clock = el('p', { class: 'v6-sub', id: 'exam-clock' });
  startClock(item.seconds, clock);
  const checks = ['exam.rubricTask', 'exam.rubricClear', 'exam.rubricVocab', 'exam.rubricGrammar'];
  const area = item.skill === 'writing'
    ? el('textarea', { id: 'exam-write', class: 'v6-input', rows: '7', lang: 'fr', 'aria-label': t('exam.writing') })
    : null;
  host.replaceChildren(el('section', { class: 'v6-card', id: 'exam-prompt' },
    el('span', { class: 'v6-kicker' }, t('exam.' + item.skill)),
    clock,
    el('p', { lang: 'fr', id: 'exam-prompt-text' }, item.prompt),
    area,
    el('p', { class: 'v6-sub' }, t('exam.rubricHelp')),
    ...checks.map((key) => {
      const input = el('input', { type: 'checkbox', id: key });
      return el('label', { class: 'v6-toggle', for: key }, el('span', null, t(key)), input);
    })
  ));
}

export function unmountObjectif() {
  stopMedia();
}
