#!/usr/bin/env node
/** Step 6 screenshots: celebration + calendar, 390×844, Chromium and WebKit, light and dark. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';
import { openTab } from './e2e-tabs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-6');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8770';
const BASE = 'http://localhost:' + PORT + '/French/';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

async function finishListenSet(page) {
  await page.goto(BASE + '#ecouter', { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-open-set="tat-a1-1"]');
  await page.click('[data-open-set="tat-a1-1"]');
  await page.waitForSelector('.v7-seg');
  await page.click('[data-speed="2"]');
  for (let n = 0; n < 12; n += 1) {
    if (/Terminer|Finish/.test(await page.textContent('#lv-next') || '')) break;
    await page.click('#v7-play');
    await page.waitForFunction(() => /Pause automatique|Auto-pause/.test(document.querySelector('#v7-status')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
    for (const q of await page.locator('.v7-seg .v7-q').all()) {
      const qt = await q.getAttribute('data-qtype');
      if (['choose', 'heard', 'meaning', 'reply', 'gist', 'tfng'].includes(qt)) await q.locator('.lv-option[data-correct]').first().click();
      else if (qt === 'gap') await q.locator('.v6-chip[data-correct]').first().click();
    }
    await page.click('#lv-next');
    await sleep(150);
  }
  if (/Terminer|Finish/.test(await page.textContent('#lv-next') || '')) await page.click('#lv-next');
  await page.waitForSelector('#engage-celebrate', { timeout: 6000 });
}

try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  for (const engine of [{ name: 'chromium', launch: () => chromium.launch() }, { name: 'webkit', launch: () => webkit.launch() }]) {
    const browser = await engine.launch();
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
        colorScheme: theme, serviceWorkers: 'block'
      });
      await context.addInitScript((saved) => {
        try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('lpf-note-v4', '1'); localStorage.setItem('atelier-theme', saved); } catch { /* ignore */ }
      }, theme);
      const page = await context.newPage();
      await page.goto(BASE + '#accueil', { waitUntil: 'networkidle' });
      await page.waitForSelector('#engage-home');
      await page.waitForSelector('#lpf-daily-goal .engage-ring');
      await page.screenshot({ path: join(shots, engine.name + '-' + theme + '-home.png') });
      await finishListenSet(page);
      await page.screenshot({ path: join(shots, engine.name + '-' + theme + '-celebration.png') });
      await page.click('#engage-cele-close');
      await openTab(page, 'progres', sleep);
      await page.waitForSelector('#engage-calendar');
      await page.screenshot({ path: join(shots, engine.name + '-' + theme + '-calendar.png') });
      await context.close();
    }
    await browser.close();
  }
  console.log('screenshots written to ' + shots);
} finally {
  server.kill();
}
