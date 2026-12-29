/** Optional CEFR pack lists for Mots and Pratique. */
import { el, toast } from '../v6/util.js';
import { t } from '../i18n.js';
import { startDeck } from '../course/engine.js';
import { dictData, deckExercises, deckLoad } from '../v6/mots.js';
import { packsData, packPrefs, setPackEnabled, levelProgress, addPackToDeck, knownSet } from './packs.js';

function progressLines(progress) {
  return el('div', { class: 'cefr-progress', id: 'cefr-progress' }, ['A1', 'A2', 'B1', 'B2'].map((level) => {
    const row = progress[level] || { met: 0, total: 0 };
    return el('p', { class: 'v6-sub', 'data-cefr-level': level }, t('packs.levelLine', { level, met: row.met, total: row.total }));
  }));
}

export async function mountPacksPanel(container, { practice = false } = {}) {
  let data;
  try { data = await packsData(); } catch { return; }
  const progress = levelProgress(data, knownSet());
  const prefs = packPrefs();
  const box = el('section', { class: 'v6-card', id: practice ? 'pratique-packs' : 'mots-packs' },
    el('span', { class: 'v6-kicker' }, t('packs.kicker')),
    el('h3', null, t('packs.title')),
    el('p', { class: 'v6-sub' }, t('packs.help')),
    progressLines(progress)
  );
  const levels = ['A1', 'A2', 'B1', 'B2'];
  levels.forEach((level) => {
    const packs = (data.packs || []).filter((p) => p.level === level && (p.id.startsWith('level-') || p.topic !== 'core'));
    const wrap = el('div', { class: 'cefr-pack-level' }, el('span', { class: 'v6-kicker' }, level));
    packs.forEach((pack) => {
      const on = Boolean(prefs.enabled?.[pack.id]);
      wrap.append(el('div', { class: 'v6-row cefr-pack-row' },
        el('div', null, el('b', null, t(pack.titleKey)), el('p', { class: 'v6-sub' }, t('packs.count', { n: pack.lemmas.length }))),
        el('button', {
          type: 'button', class: 'v6-btn small' + (on ? '' : ' primary'), 'data-pack': pack.id,
          onClick: async () => {
            const added = addPackToDeck(pack, data);
            toast(t('packs.added', { n: added, title: t(pack.titleKey) }));
            if (practice) {
              const dict = await dictData();
              const deck = deckLoad();
              const slice = {};
              pack.lemmas.forEach((lemma) => { if (deck[lemma]) slice[lemma] = deck[lemma]; });
              const list = deckExercises(dict, slice);
              if (list.length) startDeck(list);
              else toast(t('packs.needGloss'));
            } else {
              mountPacksPanelRefresh(container, practice);
            }
          }
        }, practice ? t('packs.practice') : (on ? t('packs.addedShort') : t('packs.add')))));
    });
    box.append(wrap);
  });
  box.append(el('p', { class: 'v6-sub' }, t('packs.credit')));
  container.append(box);
}

async function mountPacksPanelRefresh(container, practice) {
  container.querySelector(practice ? '#pratique-packs' : '#mots-packs')?.remove();
  await mountPacksPanel(container, { practice });
}

export function togglePack(id, on) {
  return setPackEnabled(id, on);
}
