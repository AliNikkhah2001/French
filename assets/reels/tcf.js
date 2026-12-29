/** TCF Canada practice: bundled MIT prompts, tap filters, writing timer and speaking record/playback. */
import { el, toast, loadJson } from '../v6/util.js';
import { t } from '../i18n.js';

const DATA_URL = 'assets/data/tcf.json';
let DATA = null;
let recorder = null;
let chunks = [];
let recordedUrl = null;
let timerId = null;
let skill = 'eo';
let task = 2;

const NCLC = [
  ['10+', '549–699', '16–20'],
  ['9', '523–548', '14–15'],
  ['8', '499–522', '12–13'],
  ['7', '453–498', '10–11'],
  ['6', '406–452', '7–9'],
  ['5', '375–405', '6'],
  ['4', '342–374', '4–5']
];

async function data() {
  if (!DATA) DATA = await loadJson(DATA_URL);
  return DATA;
}

function stopTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; }
}

export async function mountTcf(container) {
  container.replaceChildren(el('p', { class: 'v6-sub' }, t('common.loading')));
  let pack;
  try { pack = await data(); } catch { container.replaceChildren(el('p', { class: 'v6-sub' }, t('tcf.loadFail'))); return; }
  const promptBox = el('div', { class: 'v6-card', id: 'tcf-prompt' });
  const work = el('div', { class: 'v6-card', id: 'tcf-work' });
  const draw = () => {
    const pool = pack.prompts.filter((p) => p.skill === skill && (!task || p.task === task));
    const item = pool[Math.floor(Math.random() * pool.length)];
    promptBox.replaceChildren(
      el('span', { class: 'v6-kicker' }, skill === 'eo' ? t('tcf.speaking') : t('tcf.writing')),
      el('p', { lang: 'fr', id: 'tcf-prompt-text' }, item ? item.prompt : t('tcf.empty')),
      el('p', { class: 'v6-sub' }, t('tcf.pool', { n: pool.length }))
    );
    renderWork(item);
  };
  const skillBtn = (id, label) => el('button', { type: 'button', class: 'v6-seg' + (skill === id ? ' on' : ''), 'data-tcf-skill': id, onClick: () => { skill = id; task = id === 'eo' ? 2 : 1; mountTcf(container); } }, label);
  const taskBtn = (n) => el('button', { type: 'button', class: 'v6-seg' + (task === n ? ' on' : ''), 'data-tcf-task': String(n), onClick: () => { task = n; draw(); [...container.querySelectorAll('[data-tcf-task]')].forEach((b) => b.classList.toggle('on', b.dataset.tcfTask === String(n))); } }, t('tcf.task', { n }));
  container.replaceChildren(
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, t('tcf.kicker')), el('h2', null, t('tcf.title')), el('p', { class: 'v6-sub' }, t('tcf.intro'))),
    el('div', { class: 'v6-segs', id: 'tcf-skill' }, skillBtn('eo', t('tcf.speaking')), skillBtn('ee', t('tcf.writing'))),
    el('div', { class: 'v6-segs', id: 'tcf-task' }, (skill === 'eo' ? [2, 3] : [1, 2, 3]).map(taskBtn)),
    el('button', { type: 'button', class: 'v6-btn primary', id: 'tcf-random', onClick: draw }, t('tcf.random')),
    promptBox,
    work,
    el('section', { class: 'v6-card', id: 'tcf-nclc' },
      el('span', { class: 'v6-kicker' }, t('tcf.nclc')),
      el('p', { class: 'v6-sub' }, t('tcf.nclcHelp')),
      el('table', { class: 'v6-table' },
        el('thead', null, el('tr', null, el('th', null, 'NCLC'), el('th', null, t('tcf.score')), el('th', null, t('tcf.clb')))),
        el('tbody', null, NCLC.map((row) => el('tr', null, row.map((c) => el('td', null, c))))))),
    el('p', { class: 'v6-sub' }, t('tcf.credit'))
  );
  draw();
}

function renderWork(item) {
  stopTimer();
  const work = document.getElementById('tcf-work');
  if (!work) return;
  if (!item) { work.replaceChildren(el('p', { class: 'v6-sub' }, t('tcf.empty'))); return; }
  if (item.skill === 'ee') {
    const area = el('textarea', { id: 'tcf-write', class: 'v6-input', rows: '8', lang: 'fr', 'aria-label': t('tcf.writing') });
    const count = el('p', { class: 'v6-sub', id: 'tcf-words' }, t('tcf.words', { n: 0 }));
    const clock = el('p', { class: 'v6-sub', id: 'tcf-clock' }, t('tcf.timeLeft', { t: '60:00' }));
    let left = 60 * 60;
    area.addEventListener('input', () => {
      const n = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
      count.textContent = t('tcf.words', { n });
    });
    timerId = setInterval(() => {
      left = Math.max(0, left - 1);
      const m = String(Math.floor(left / 60)).padStart(2, '0');
      const s = String(left % 60).padStart(2, '0');
      clock.textContent = t('tcf.timeLeft', { t: m + ':' + s });
      if (!left) stopTimer();
    }, 1000);
    work.replaceChildren(el('span', { class: 'v6-kicker' }, t('tcf.writing')), clock, area, count);
    return;
  }
  const status = el('p', { class: 'v6-sub', id: 'tcf-rec-status' }, t('tcf.ready'));
  const audio = el('audio', { id: 'tcf-playback', controls: true, hidden: true });
  const recBtn = el('button', { type: 'button', class: 'v6-btn primary', id: 'tcf-record', onClick: async () => {
    if (recorder && recorder.state === 'recording') {
      recorder.stop();
      recBtn.textContent = t('tcf.record');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        recordedUrl = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
        audio.src = recordedUrl;
        audio.hidden = false;
        status.textContent = t('tcf.recorded');
      };
      recorder.start();
      recBtn.textContent = t('tcf.stop');
      status.textContent = t('tcf.recording');
    } catch { toast(t('tcf.micFail')); }
  } }, t('tcf.record'));
  work.replaceChildren(el('span', { class: 'v6-kicker' }, t('tcf.speaking')), status, recBtn, audio);
}

export function unmountTcf() {
  stopTimer();
  try { recorder?.state === 'recording' && recorder.stop(); } catch { /* ignore */ }
}
