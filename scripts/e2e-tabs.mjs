/** Shared tab helper for the five-tab shell. Old view ids still work. */
export const TAB_PARENT = {
  accueil: 'accueil', parcours: 'accueil', apprendre: 'accueil',
  pratique: 'pratique', defis: 'pratique', ecouter: 'pratique', lire: 'pratique',
  reels: 'reels', mots: 'mots',
  moi: 'moi', progres: 'moi', classe: 'moi', reglages: 'moi'
};
export const VIEW_OF = {
  accueil: 'parcours', parcours: 'parcours', apprendre: 'apprendre',
  pratique: 'defis', defis: 'defis', ecouter: 'ecouter', lire: 'lire',
  reels: 'reels', mots: 'mots',
  moi: 'progres', progres: 'progres', classe: 'classe'
};

export async function openTab(page, id, sleep = (ms) => new Promise(r => setTimeout(r, ms))) {
  if (id === 'apprendre') {
    await page.goto(page.url().split('#')[0] + '#apprendre', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => !document.getElementById('view-apprendre').hidden);
    await sleep(300);
    return;
  }
  const parent = TAB_PARENT[id] || id;
  await page.click('#tabbar [data-tab="' + parent + '"]');
  const seg = ['defis', 'ecouter', 'lire', 'progres', 'classe'].includes(id) ? id : (id === 'pratique' ? 'defis' : id === 'moi' ? 'progres' : null);
  if (seg) {
    await page.waitForSelector('[data-seg="' + seg + '"]');
    await page.click('[data-seg="' + seg + '"]');
  }
  const view = VIEW_OF[id] || id;
  await page.waitForFunction(v => {
    const el = document.getElementById('view-' + v);
    return el && !el.hidden;
  }, view);
  await sleep(300);
}
