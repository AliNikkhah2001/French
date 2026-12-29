/** Lire — reading paragraph by paragraph: the paragraph first with no dictionary, tap-only comprehension questions
 * (IELTS / DELF formats), then the same paragraph with every word tappable, then the next paragraph. */
import { el, store, loadJson } from '../v6/util.js';
import { dicts, tappable, renderQuestion, recordAnswer, toReview, logLoad, logSave, openCredits, storyCard, takePendingOpen } from './common.js';
import { t } from '../i18n.js';

let R = null;
export async function readData() { if (!R) R = await loadJson('assets/data/read.json'); return R; }

export async function mountLire(container, opts = {}) {
  container.replaceChildren(el('p', { class: 'v6-sub' }, t('common.loading')));
  let data;
  let LD = { sets: [] };
  try { data = await readData(); await dicts(); LD = await loadJson('assets/data/listen.json').catch(() => LD); } catch { container.replaceChildren(el('p', { class: 'v6-sub' }, t('read.loadFail'))); return; }
  const log = logLoad();
  const due = toReview('read:');
  const paraIndex = new Map(); data.texts.forEach(item => item.paragraphs.forEach((p, i) => paraIndex.set(p.id, { t: item, i })));
  const dueParas = due.map(k => paraIndex.get(k.slice(5))).filter(Boolean);
  const groups = [...new Set(data.texts.filter(item => !item.story).map(item => item.kind))];
  const open = (id) => { const item = data.texts.find(x => x.id === id); if (item) startReading(item, container, opts); };
  const stories = (data.stories || []).map(st => storyCard(st, LD, data, 'lire', open));
  container.replaceChildren(...[
    el('header', { class: 'v6-head' }, el('span', { class: 'v6-kicker' }, t('nav.read')), el('h2', null, t('read.title')), el('p', { class: 'v6-sub' }, t('read.intro'))),
    dueParas.length ? el('section', { class: 'v6-card', id: 'lire-review' }, el('b', null, t('read.review', { n: dueParas.length })), el('button', { type: 'button', class: 'v6-btn primary', onClick: () => startReading({ id: 'review', title: t('read.reviewGo'), paragraphs: dueParas.slice(0, 6).map(x => x.t.paragraphs[x.i]), review: true }, container, opts) }, t('read.reviewGo'))) : null,
    ...stories,
    el('h3', { class: 'v7-free' }, t('read.free')),
    ...groups.map(k => el('section', { class: 'v6-list' }, el('span', { class: 'v6-kicker' }, k),
      ...data.texts.filter(item => item.kind === k && !item.story).map(item => {
        const st = (log.texts || {})[item.id] || {};
        const doneN = Object.keys(st.done || {}).length;
        return el('article', { class: 'v6-card v7-set', 'data-text': item.id },
          el('div', null, el('h3', { lang: 'fr' }, item.title), el('p', { class: 'v6-sub' }, t('read.meta', { level: item.level, n: item.paragraphs.length, credit: item.credit })), item.desc ? el('p', { class: 'v6-sub', lang: 'fr' }, item.desc) : null),
          el('div', { class: 'v6-row' }, el('div', { class: 'v6-meter', role: 'img', 'aria-label': t('common.of', { n: doneN, total: item.paragraphs.length }) }, el('span', { style: 'width:' + Math.round(100 * doneN / item.paragraphs.length) + '%' })),
            el('button', { type: 'button', class: 'v6-btn primary', 'data-open-text': item.id, onClick: () => startReading(item, container, opts) }, doneN && doneN < item.paragraphs.length ? t('common.resume') : t('nav.read'))));
      }))),
    el('button', { type: 'button', class: 'v6-btn', id: 'lire-credits', onClick: openCredits }, t('common.credits'))
  ].filter(Boolean));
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
  const back = el('button', { type: 'button', class: 'v6-btn', id: 'lv-back' }, t('common.back'));
  const next = el('button', { type: 'button', class: 'v6-btn primary', id: 'lv-next' }, t('common.continue'));
  const root = el('div', { id: 'lv-stepper', class: 'lv-stepper v7-reader-screen', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('read.readerAria', { title: text.title }), 'data-text': text.id },
    el('div', { class: 'lv-top' }, el('button', { type: 'button', class: 'lv-close', 'aria-label': t('common.close'), onClick: close }, '✕'), el('div', { class: 'lv-bar' }, fill), counter), body, el('div', { class: 'lv-foot' }, back, next));
  document.body.append(root); document.documentElement.classList.add('lv-open');
  back.addEventListener('click', () => { if (i > 0) { i -= 1; draw(); } });
  next.addEventListener('click', () => {
    if (next.dataset.end) { close(); return; }
    if (i < text.paragraphs.length - 1) { i += 1; save(); draw(); }
    else { save(); body.replaceChildren(el('div', { class: 'lv-card center' }, el('div', { class: 'lv-big', 'aria-hidden': 'true' }, '📖'), el('h2', null, t('read.end')), el('p', { lang: 'fr' }, text.title), el('p', { class: 'v6-sub' }, text.credit ? t('read.credit', { credit: text.credit, licence: text.licence || '' }) : ''))); back.hidden = true; next.textContent = t('common.finish'); next.dataset.end = '1'; opts.onActivity?.('read', { textId: text.id, paragraphs: text.paragraphs.length }); }
  });
  function draw() {
    const p = text.paragraphs[i];
    fill.style.width = Math.round(100 * i / text.paragraphs.length) + '%';
    counter.textContent = (i + 1) + ' / ' + text.paragraphs.length;
    back.disabled = i === 0; next.disabled = Boolean(p.qs?.length); delete next.dataset.end; next.textContent = t('common.continue');
    const para = el('section', { class: 'v6-card v7-para', id: 'v7-para', 'data-phase': 'read' }, el('p', { class: 'v7-para-text', lang: 'fr' }, p.fr));
    const qBox = el('div', { class: 'v7-qs' });
    let left = (p.qs || []).length;
    const reveal = () => {
      para.dataset.phase = 'words';
      para.replaceChildren(el('span', { class: 'v6-kicker' }, t('read.tapWord')), el('p', { class: 'v7-para-text' }, tappable(p.fr, { src: 'lecture' })), p.en ? el('details', { class: 'v7-tr' }, el('summary', null, t('listen.translation')), el('p', { lang: 'en' }, p.en)) : null);
      next.disabled = false;
    };
    (p.qs || []).forEach(q => qBox.append(renderQuestion(q, (ok) => { recordAnswer('read:' + p.id, ok, 'see'); left -= 1; if (left <= 0) { st.done = st.done || {}; st.done[p.id] = 1; save(); reveal(); } })));
    if (!left) reveal();
    body.replaceChildren(el('div', { class: 'lv-card v7-reading', 'data-para': p.id },
      el('header', { class: 'lv-head' }, el('span', { class: 'v6-kicker', lang: 'fr' }, text.title + (p.part ? ' · ' + p.part : '')), el('h2', null, left ? t('read.thenAnswer') : t('read.read'))),
      para, qBox));
    body.scrollTop = 0;
  }
  draw();
}
