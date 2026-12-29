#!/usr/bin/env node
/**
 * Step 4 navigation: five tabs, old hash routes, Pratique/Moi segments, Reels placeholder.
 * Usage: node scripts/build-content.mjs && node scripts/e2e-nav.mjs
 */
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = process.env.E2E_PORT || '8771';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: 'chrome' }); }
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await context.addInitScript(() => { try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('lpf-course-v4-note-seen', '1'); } catch { /* ignore */ } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));

  const visibleView = () => page.evaluate(() => [...document.querySelectorAll('.v6-view')].filter(v => !v.hidden).map(v => v.id));
  const activeTab = () => page.evaluate(() => document.querySelector('#tabbar .v6-tab.active')?.dataset.tab || '');

  await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-home');
  const tabs = await page.$$eval('#tabbar [data-tab]', bs => bs.map(b => b.dataset.tab));
  check('five tabs: Accueil, Pratique, Reels, Mots, Moi', tabs.join('|') === 'accueil|pratique|reels|mots|moi', tabs.join('|'));
  check('old #parcours opens Accueil path', (await activeTab()) === 'accueil' && (await visibleView()).includes('view-parcours'));
  check('tab labels fit at 390 px', await page.evaluate(() => [...document.querySelectorAll('#tabbar .v6-tab span:last-child')].every(s => s.scrollWidth <= s.clientWidth + 1 && s.getBoundingClientRect().width > 12)));
  check('hero Play/Continue pill is present', await page.locator('#lpf-continue, #lpf-play').count() >= 1);
  check('sticky stats bar shows streak and XP', await page.locator('#lpf-stats').count() === 1);
  check('unit rail is present', await page.locator('#lpf-unit-rail').count() === 1);

  const hashes = [
    ['#ecouter', 'pratique', 'view-ecouter'],
    ['#lire', 'pratique', 'view-lire'],
    ['#defis', 'pratique', 'view-defis'],
    ['#mots', 'mots', 'view-mots'],
    ['#progres', 'moi', 'view-progres'],
    ['#classe', 'moi', 'view-classe'],
    ['#apprendre', 'accueil', 'view-apprendre'],
    ['#reels', 'reels', 'view-reels'],
    ['#accueil', 'accueil', 'view-parcours'],
    ['#pratique', 'pratique', 'view-defis'],
    ['#moi', 'moi', 'view-progres']
  ];
  for (const [hash, tab, view] of hashes) {
    await page.goto(BASE + hash, { waitUntil: 'networkidle' });
    await sleep(250);
    const views = await visibleView();
    check(hash + ' deep-links to ' + tab + '/' + view, (await activeTab()) === tab && views.includes(view), views.join(','));
  }

  await page.goto(BASE + '#pratique', { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-seg="ecouter"]');
  await page.click('[data-seg="ecouter"]');
  await page.waitForSelector('[data-open-set]');
  check('Pratique Écouter segment shows listening sets', await page.locator('[data-open-set]').count() >= 1);
  await page.click('[data-seg="lire"]');
  await page.waitForSelector('[data-open-text]');
  check('Pratique Lire segment shows reading texts', await page.locator('[data-open-text]').count() >= 1);

  await page.click('#tabbar [data-tab="moi"]');
  await page.waitForSelector('[data-seg="classe"]');
  await page.click('[data-seg="classe"]');
  await page.waitForSelector('#classe-home');
  check('Moi Classe segment lists weeks', await page.locator('[data-week]').count() === 20);
  await page.click('[data-seg="reglages"]');
  await page.waitForSelector('#settings-sheet');
  check('Moi Réglages opens the settings sheet', await page.locator('#settings-ui-lang').count() === 1);
  await page.click('#settings-close');

  await page.click('#tabbar [data-tab="reels"]');
  await page.waitForSelector('#reels-placeholder');
  check('Reels tab is a placeholder until Step 7', /reel/i.test(await page.textContent('#reels-placeholder')));

  await page.click('#tabbar [data-tab="accueil"]');
  await page.waitForSelector('[data-learn="1"]');
  await page.click('[data-learn="1"]');
  await page.waitForSelector('#lv-stepper, #learn-chapters');
  check('Apprendre stays reachable from a unit card', await page.locator('#lv-stepper, #learn-chapters').count() >= 1);

  check('no page errors', errors.length === 0, errors.join(' | '));
} catch (error) {
  check('e2e-nav run', false, error.stack || error.message);
} finally {
  await browser?.close();
  server.kill();
}
const failed = results.filter(r => !r.ok);
console.log(results.filter(r => r.ok).length + '/' + results.length + ' passed');
process.exit(failed.length ? 1 : 0);
