#!/usr/bin/env node
/** Step 10 screenshots at 390×844. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-10');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8780';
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
    await page.goto(BASE + '#mots', { waitUntil: 'networkidle' });
    await page.waitForSelector('#mots-packs', { timeout: 15000 });
    const line = await page.locator('[data-cefr-level="A2"]').innerText();
    check(name + ' ' + theme + ' A2 progress line', /A2/.test(line) && /\d+\/\d+/.test(line), line);
    await page.locator('#mots-packs').scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(shots, name + '-' + theme + '-mots-packs.png') });
    await page.locator('#mots-packs [data-pack="a1-food"]').click();
    await sleep(400);
    const deck = await page.evaluate(() => JSON.parse(localStorage.getItem('lpf-deck-v1') || '{}'));
    check(name + ' ' + theme + ' pack words added', Object.values(deck).some((e) => e && e.src === 'pack'));
    await page.goto(BASE + '#pratique', { waitUntil: 'networkidle' });
    await page.waitForSelector('#pratique-packs', { timeout: 15000 });
    await page.locator('#pratique-packs').scrollIntoViewIfNeeded();
    await sleep(4000);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-pratique-packs.png') });
    await page.goto(BASE + '#progres', { waitUntil: 'networkidle' });
    await page.waitForSelector('#progres-words [data-cefr-level="A2"]', { timeout: 15000 });
    await page.locator('#progres-words').scrollIntoViewIfNeeded();
    await sleep(4000);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-progres.png') });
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
const failed = results.filter((r) => !r.ok);
console.log(results.filter((r) => r.ok).length + '/' + results.length + ' passed');
if (failed.length) process.exit(1);
