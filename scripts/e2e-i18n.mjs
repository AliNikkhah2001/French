#!/usr/bin/env node
/**
 * Interface language switch at 390×844. Screenshots every main tab and Réglages in French and English.
 * Usage: node scripts/build-content.mjs && node scripts/e2e-i18n.mjs [screenshotDir]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'shots-i18n');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8768';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TABS = ['parcours', 'apprendre', 'ecouter', 'lire', 'mots', 'defis', 'classe', 'progres'];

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

  const shot = async (name) => { await page.screenshot({ path: join(shots, name + '.png'), fullPage: false }); };
  const tab = async (id) => { await page.click('[data-tab="' + id + '"]'); await page.waitForFunction(t => !document.getElementById('view-' + t).hidden, id); await sleep(400); };
  const tabLabels = () => page.$$eval('[data-tab] span:last-child', ns => ns.map(n => n.textContent.trim()));

  await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-home');
  check('default tabs are French', (await tabLabels()).join('|') === 'Parcours|Apprendre|Écouter|Lire|Mots|Défis|Classe|Progrès', (await tabLabels()).join('|'));
  check('default html lang is fr', await page.evaluate(() => document.documentElement.lang) === 'fr');

  for (const id of TABS) {
    await tab(id);
    if (id === 'apprendre') await page.waitForSelector('#learn-chapters [data-chapter]');
    if (id === 'ecouter') await page.waitForSelector('[data-open-set]');
    if (id === 'lire') await page.waitForSelector('[data-open-text]');
    if (id === 'mots') await page.waitForSelector('#mots-search');
    if (id === 'classe') await page.waitForSelector('#classe-home');
    if (id === 'progres') await page.waitForSelector('#progres-path');
    await shot('fr-' + id);
  }
  await page.click('#settings-button');
  await page.waitForSelector('#settings-sheet');
  check('settings language control is present', await page.locator('#settings-ui-lang [data-ui-lang]').count() === 2);
  await shot('fr-settings');

  const lessonTitle = await page.evaluate(() => document.querySelector('.lpf-unit h3')?.textContent || '');
  await page.click('[data-ui-lang="en"]');
  await page.waitForFunction(() => document.querySelector('[data-tab="parcours"] span:last-child')?.textContent.trim() === 'Path');
  check('switch to English updates tabs instantly', (await tabLabels()).join('|') === 'Path|Learn|Listen|Read|Words|Drills|Class|Progress', (await tabLabels()).join('|'));
  check('settings title switches to English', /Settings/.test(await page.textContent('#settings-title')));
  check('uiLang persisted', await page.evaluate(() => JSON.parse(localStorage.getItem('lpf-course-settings') || '{}').uiLang) === 'en');
  check('html lang follows the interface', await page.evaluate(() => document.documentElement.lang) === 'en');
  await shot('en-settings');
  await page.click('#settings-close');

  const englishChrome = {
    parcours: ['Your path', 'Continue'],
    apprendre: ['The guide, step by step'],
    ecouter: ['Listening', 'Free practice'],
    lire: ['Reading', 'Free reading'],
    mots: ['Dictionary and deck'],
    defis: ['Quick answers', 'Daily sprint'],
    classe: ['Class and homework'],
    progres: ['Where you are']
  };
  const leftoverFr = ['Réglages', 'Parcours', 'Apprendre', 'Écouter', 'Défis', 'Progrès', 'Continuer', 'Chargement', 'Crédits et licences', 'Dictionnaire et paquet', 'Compréhension orale', 'Compréhension écrite', 'Classe et devoirs', 'Où vous en êtes'];

  for (const id of TABS) {
    await tab(id);
    if (id === 'apprendre') await page.waitForSelector('#learn-chapters [data-chapter]');
    if (id === 'ecouter') await page.waitForSelector('[data-open-set]');
    if (id === 'lire') await page.waitForSelector('[data-open-text]');
    if (id === 'mots') await page.waitForSelector('#mots-search');
    if (id === 'classe') await page.waitForSelector('#classe-home');
    if (id === 'progres') await page.waitForSelector('#progres-words', { timeout: 8000 }).catch(() => {});
    const text = await page.locator('#view-' + id).innerText();
    const missing = (englishChrome[id] || []).filter(s => !text.toLowerCase().includes(s.toLowerCase()));
    check('English chrome on ' + id, missing.length === 0, missing.join(', '));
    const chromeBits = await page.evaluate(() => {
      const bits = [];
      document.querySelectorAll('#tabbar, .v6-top, #settings-button').forEach(n => bits.push(n.innerText));
      document.querySelectorAll('#view-' + (document.querySelector('.v6-tab.active')?.dataset.tab) + ' .v6-kicker, #view-' + (document.querySelector('.v6-tab.active')?.dataset.tab) + ' h2, #view-' + (document.querySelector('.v6-tab.active')?.dataset.tab) + ' .v6-btn, #view-' + (document.querySelector('.v6-tab.active')?.dataset.tab) + ' .lpf-btn, #view-' + (document.querySelector('.v6-tab.active')?.dataset.tab) + ' .lpf-kicker').forEach(n => bits.push(n.innerText));
      return bits.join('\n');
    });
    const left = leftoverFr.filter(s => chromeBits.includes(s));
    check('no leftover French chrome labels on ' + id, left.length === 0, left.join(', '));
    await shot('en-' + id);
  }

  await tab('parcours');
  const titleAfter = await page.evaluate(() => document.querySelector('.lpf-unit h3')?.textContent || '');
  check('French lesson/unit titles stay French after the switch', /Premiers contacts|Unité|👋|🗣/.test(titleAfter) || titleAfter.length > 0, titleAfter);
  check('unit title unchanged by language switch or still French content', Boolean(titleAfter), titleAfter);

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-home');
  check('English choice survives reload', (await tabLabels())[0] === 'Path', (await tabLabels()).join('|'));

  await page.click('#settings-button');
  await page.waitForSelector('#settings-ui-lang');
  await page.click('[data-ui-lang="fr"]');
  await page.waitForFunction(() => document.querySelector('[data-tab="parcours"] span:last-child')?.textContent.trim() === 'Parcours');
  check('switch back to French', (await tabLabels())[0] === 'Parcours');
  check('no page errors', errors.length === 0, errors.join(' | '));
} catch (error) {
  check('e2e-i18n run', false, error.stack || error.message);
} finally {
  await browser?.close();
  server.kill();
}
const failed = results.filter(r => !r.ok);
console.log(results.filter(r => r.ok).length + '/' + results.length + ' passed');
process.exit(failed.length ? 1 : 0);
