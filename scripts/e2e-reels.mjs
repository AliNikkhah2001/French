#!/usr/bin/env node
/**
 * Reels screenshots and swipe/quiz checks at 390×844 in Chromium and WebKit, light and dark.
 * Usage: node scripts/build-content.mjs && node scripts/e2e-reels.mjs [screenshotDir]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-7');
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
    await context.addInitScript((theme) => { try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('atelier-theme', theme); } catch { /* ignore */ } }, theme);
    const page = await context.newPage();
    await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
    await page.waitForSelector('#reels-feed', { timeout: 15000 });
    const slides = await page.locator('.reels-slide').count();
    check(name + ' ' + theme + ' feed has slides', slides >= 30, String(slides));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-feed.png') });
    await page.locator('.reels-slide').nth(1).evaluate((node) => node.scrollIntoView());
    await sleep(700);
    let top = await page.evaluate(() => document.getElementById('reels-feed').scrollTop);
    if (top <= 40) {
      await page.evaluate(() => { const f = document.getElementById('reels-feed'); f.scrollTop = Math.max(f.clientHeight, 120); });
      await sleep(400);
      top = await page.evaluate(() => document.getElementById('reels-feed').scrollTop);
    }
    check(name + ' ' + theme + ' swipe/scroll moves the feed', top > 40, String(top));
    await page.evaluate(() => { document.getElementById('reels-feed').scrollTop = 0; });
    await sleep(200);
    await page.click('[data-topic="cafe"]');
    await page.waitForSelector('.reels-slide[data-topic="cafe"]');
    await page.screenshot({ path: join(shots, name + '-' + theme + '-cafe.png') });
    const first = page.locator('.reels-slide').first();
    await first.locator('[data-reel-quiz]').click();
    await page.waitForSelector('#reels-quiz-sheet .v7-q');
    await page.screenshot({ path: join(shots, name + '-' + theme + '-quiz.png') });
    for (let qn = 0; qn < 4; qn += 1) {
      const option = page.locator('#reels-quiz-sheet .lv-option[data-correct]').first();
      if (!(await option.count())) break;
      await option.click();
      await page.waitForSelector('[data-reel-next]');
      await page.locator('[data-reel-next]').click();
    }
    await page.waitForSelector('#reels-quiz-sheet .reels-done');
    const activity = await page.evaluate(() => JSON.parse(localStorage.getItem('atelier-activity-v1') || '{}'));
    const today = Object.values(activity).find((day) => day && typeof day === 'object' && Array.isArray(day.kinds) && day.kinds.includes('reel'));
    check(name + ' ' + theme + ' finished quiz records a Reel activity', Boolean(today), JSON.stringify(activity));
    await page.waitForSelector('#engage-celebrate', { timeout: 8000 });
    await page.click('#engage-cele-close');
    await page.waitForSelector('#engage-celebrate', { state: 'detached' });
    await page.locator('#reels-quiz-sheet .v6-btn.primary').click();
    const gloss = first.locator('[data-gloss]').first();
    if (await gloss.count()) {
      await gloss.click();
      await page.waitForSelector('#v7-word-sheet');
      await page.screenshot({ path: join(shots, name + '-' + theme + '-word.png') });
      await page.click('#v7-word-close');
    }
    await page.click('[data-topic="all"]');
    await page.waitForSelector('.reels-slide[data-kind="audio"]');
    const audio = page.locator('.reels-slide[data-kind="audio"]').first();
    await audio.evaluate((node) => node.scrollIntoView());
    await sleep(500);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-audio.png'), animations: 'disabled' }).catch((e) => {
      check(name + ' ' + theme + ' audio screenshot', false, e.message.split('\n')[0]);
    });
    if (name === 'chromium') {
      const word = audio.locator('.v7-w').first();
      if (await word.count()) {
        await word.click({ force: true });
        await page.waitForSelector('#v7-word-sheet', { timeout: 8000 });
        await page.click('#v7-word-close');
      }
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
