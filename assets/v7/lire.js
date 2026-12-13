/** Lire — reading paragraph by paragraph: the paragraph first with no dictionary, tap-only comprehension questions
 * (IELTS / DELF formats), then the same paragraph with every word tappable, then the next paragraph. */
import { el, store, loadJson } from '../v6/util.js';
import { dicts, tappable, renderQuestion, recordAnswer, toReview, logLoad, logSave, openCredits, storyCard, takePendingOpen } from './common.js';

let R = null;
export async function readData() { if (!R) R = await loadJson('assets/data/read.json'); return R; }

export async function mountLire(container, opts = {}) {
  container.replaceChildren(el('p', { class: 'v6-sub' }, 'Chargement…'));
  let data;
  let LD = { sets: [] };
  try { data = await readData(); await dicts(); LD = await loadJson('assets/data/listen.json').catch(() => LD); } catch { container.replaceChildren(el('p', { class: 'v6-sub' }, 'Les textes n’ont pas pu être chargés.')); return; }
  const log = logLoad();
  const due = toReview('read:');
  const paraIndex = new Map(); data.texts.forEach(t => t.paragraphs.forEach((p, i) => paraIndex.set(p.id, { t, i })));
  const dueParas = due.map(k => paraIndex.get(k.slice(5))).filter(Boolean);
  const groups = [...new Set(data.texts.filter(t => !t.story).map(t => t.kind))];
  const open = (id) => { const t = data.texts.find(x => x.id === id); if (t) startReading(t, container, opts); };
  const stories = (data.stories || []).map(st => storyCard(st, LD, data, 'lire', open));
  container.replaceChildren(
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, 'Lire'), el('h2', null, 'Compréhension écrite'), el('p', { class: 'v6-sub' }, 'Un paragraphe à la fois : lisez sans dictionnaire, répondez, puis touchez les mots inconnus.')),
    dueParas.length ? el('section', { class: 'v6-card', id: 'lire-review' }, el('b', null, '🔁 À relire (' + dueParas.length + ')'), el('button', { type: 'button', class: 'v6-btn primary', onClick: () => startReading({ id: 'review', title: 'À relire', paragraphs: dueParas.slice(0, 6).map(x => x.t.paragraphs[x.i]), review: true }, container, opts) }, 'Relire')) : null,
    ...stories,
    el('h3', { class: 'v7-free' }, 'Lecture libre'),
    ...groups.map(k => el('section', { class: 'v6-list' }, el('span', { class: 'v6-kicker' }, k),
      ...data.texts.filter(t => t.kind === k && !t.story).map(t => {
        const st = (log.texts || {})[t.id] || {};
        const doneN = Object.keys(st.done || {}).length;
        return el('article', { class: 'v6-card v7-set', 'data-text': t.id },
          el('div', null, el('h3', { lang: 'fr' }, t.title), el('p', { class: 'v6-sub' }, t.level + ' · ' + t.paragraphs.length + ' paragraphes · ' + t.credit), t.desc ? el('p', { class: 'v6-sub' }, t.desc) : null),
          el('div', { class: 'v6-row' }, el('div', { class: 'v6-meter', role: 'img', 'aria-label': doneN + ' sur ' + t.paragraphs.length }, el('span', { style: 'width:' + Math.round(100 * doneN / t.paragraphs.length) + '%' })),
            el('button', { type: 'button', class: 'v6-btn primary', 'data-open-text': t.id, onClick: () => startReading(t, container, opts) }, doneN && doneN < t.paragraphs.length ? 'Reprendre' : 'Lire')));
      }))),
    el('button', { type: 'button', class: 'v6-btn', id: 'lire-credits', onClick: openCredits }, 'Crédits et licences'));
  const pend = takePendingOpen('lire'); if (pend) open(pend);
}

function startReading(text, container, opts) {
  const log = logLoad();
  const st = text.review ? { done: {} } : ((log.texts || {})[text.id] || { pos: 0, done: {} });
  let i = text.review ? 0 : Math.min(st.pos || 0, text.paragraphs.length - 1);
  if (!text.review && Object.keys(st.done || {}).length >= text.paragraphs.length) i = 0;
  const close = () => { document.getElementById('lv-stepper')?.remove(); document.documentElement.classList.remove('lv-open'); mountLire(container, opts); };
  const save = () => { if (text.review) return; const l = logLoad(); l.texts = l.texts || {}; l.texts[text.id] = { pos: i, done: st.done || {} }; logSave(l); };
  const fill = el('span', { class: 'lv-fill' }); const counter = el('span', { class: 'lv-counter' });
  const body = el('div', { class: 'lv-body' });
  const back = el('button', { type: 'button', class: 'v6-btn', id: 'lv-back' }, '← Retour');
  const next = el('button', { type: 'button', class: 'v6-btn primary', id: 'lv-next' }, 'Continuer');
  const root = el('div', { id: 'lv-stepper', class: 'lv-stepper v7-reader-screen', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Lire : ' + text.title, 'data-text': text.id },
    el('div', { class: 'lv-top' }, el('button', { type: 'button', class: 'lv-close', 'aria-label': 'Fermer', onClick: close }, '✕'), el('div', { class: 'lv-bar' }, fill), counter), body, el('div', { class: 'lv-foot' }, back, next));
  document.body.append(root); document.documentElement.classList.add('lv-open');
  back.addEventListener('click', () => { if (i > 0) { i -= 1; draw(); } });
  next.addEventListener('click', () => {
    if (next.dataset.end) { close(); return; }
    if (i < text.paragraphs.length - 1) { i += 1; save(); draw(); }
    else { save(); body.replaceChildren(el('div', { class: 'lv-card center' }, el('div', { class: 'lv-big', 'aria-hidden': 'true' }, '📖'), el('h2', null, 'Fin du texte'), el('p', null, text.title), el('p', { class: 'v6-sub' }, text.credit ? 'Texte : ' + text.credit + ' · ' + (text.licence || '') : ''))); back.hidden = true; next.textContent = 'Terminer'; next.dataset.end = '1'; }
  });
  function draw() {
    const p = text.paragraphs[i];
    fill.style.width = Math.round(100 * i / text.paragraphs.length) + '%';
    counter.textContent = (i + 1) + ' / ' + text.paragraphs.length;
    back.disabled = i === 0; next.disabled = Boolean(p.qs?.length); delete next.dataset.end; next.textContent = 'Continuer';
    const para = el('section', { class: 'v6-card v7-para', id: 'v7-para', 'data-phase': 'read' }, el('p', { class: 'v7-para-text', lang: 'fr' }, p.fr));
    const qBox = el('div', { class: 'v7-qs' });
    let left = (p.qs || []).length;
    const reveal = () => {
      para.dataset.phase = 'words';
      para.replaceChildren(el('span', { class: 'v6-kicker' }, 'Touchez un mot pour son sens'), el('p', { class: 'v7-para-text' }, tappable(p.fr, { src: 'lecture' })), p.en ? el('details', { class: 'v7-tr' }, el('summary', null, 'Traduction'), el('p', { lang: 'en' }, p.en)) : null);
      next.disabled = false;
    };
    (p.qs || []).forEach(q => qBox.append(renderQuestion(q, (ok) => { recordAnswer('read:' + p.id, ok, 'see'); left -= 1; if (left <= 0) { st.done = st.done || {}; st.done[p.id] = 1; save(); reveal(); } })));
    if (!left) reveal();
    body.replaceChildren(el('div', { class: 'lv-card v7-reading', 'data-para': p.id },
      el('header', { class: 'lv-head' }, el('span', { class: 'v6-kicker' }, text.title + (p.part ? ' · ' + p.part : '')), el('h2', null, left ? 'Lisez, puis répondez' : 'Lisez')),
      para, qBox));
    body.scrollTop = 0;
  }
  draw();
}
