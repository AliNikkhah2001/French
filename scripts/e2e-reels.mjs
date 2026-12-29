#!/usr/bin/env node
/** Reels home, player practice, and quiz checks at 390×844. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/reels-redesign');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8777';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

async function runEngine(name, launcher) {
  for (const theme of ['light', 'dark']) {
    let browser;
    try { browser = await launcher.launch(); }
    catch (e) { check(name + ' launch', false, e.message.split('\n')[0]); return; }
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme, serviceWorkers: 'block' });
    await context.addInitScript((theme) => { try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('atelier-theme', theme); localStorage.setItem('atelier-ui-lang', 'fr'); } catch { /* ignore */ } }, theme);
    const page = await context.newPage();
    await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
    await page.waitForSelector('#reels-home', { timeout: 15000 });
    check(name + ' ' + theme + ' home has poster cards', await page.locator('.reels-poster').count() >= 30, String(await page.locator('.reels-poster').count()));
    check(name + ' ' + theme + ' home shows Lecture and tab bar', await page.locator('#reels-lecture').count() === 1 && await page.locator('#tabbar').isVisible());
    await page.screenshot({ path: join(shots, name + '-' + theme + '-home.png') });
    await page.locator('.reels-rail-title[data-series="serie-cafe"]').click();
    await page.waitForSelector('#reels-series-page');
    await page.screenshot({ path: join(shots, name + '-' + theme + '-series.png') });
    await page.click('#reels-series-page .glass-round');
    await page.waitForSelector('#reels-home');
    await page.locator('.reels-poster[data-reel="vid-goodness"]').first().scrollIntoViewIfNeeded();
    await page.locator('.reels-poster[data-reel="vid-goodness"]').first().click();
    await page.waitForSelector('.reels-player[data-kind="video"]');
    await page.waitForSelector('#reels-show-meaning');
    await page.waitForSelector('.reels-word-card span');
    await sleep(600);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-player.png') });
    await page.click('#reels-show-meaning');
    await page.waitForSelector('#reels-got-it');
    await sleep(400);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-player-meaning.png') });
    for (let i = 0; i < 8; i += 1) {
      if (await page.locator('#reels-got-it').count()) await page.click('#reels-got-it');
      else if (await page.locator('#reels-show-meaning').count()) {
        await page.click('#reels-show-meaning');
        await page.click('#reels-got-it');
      } else break;
    }
    for (let qn = 0; qn < 4; qn += 1) {
      const option = page.locator('.reels-word-card .lv-option[data-correct]').first();
      if (!(await option.count())) break;
      await option.click();
      const next = page.locator('[data-reel-next]');
      if (await next.count()) await next.click();
    }
    const activity = await page.evaluate(() => JSON.parse(localStorage.getItem('atelier-activity-v1') || '{}'));
    const today = Object.values(activity).find((day) => day && typeof day === 'object' && Array.isArray(day.kinds) && day.kinds.includes('reel'));
    check(name + ' ' + theme + ' finished practice records a Reel activity', Boolean(today), JSON.stringify(activity).slice(0, 180));
    if (await page.locator('#engage-celebrate').count()) {
      await page.click('#engage-cele-close');
      await page.waitForSelector('#engage-celebrate', { state: 'detached' });
    }
    await context.close();
    await browser.close();
  }
}

try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  await runEngine('chromium', chromium);
  await runEngine('webkit', webkit);
} finally {
  server.kill();
}
const failed = results.filter(r => !r.ok);
console.log(results.filter(r => r.ok).length + '/' + results.length + ' checks passed');
if (failed.length) process.exit(1);
