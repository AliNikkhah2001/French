#!/usr/bin/env node
/** Step 9 screenshots and import checks at 390×844. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-9');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8779';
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
    await page.waitForSelector('#mots-import-btn', { timeout: 15000 });
    check(name + ' ' + theme + ' import button', await page.locator('#mots-import-btn').count() === 1);
    check(name + ' ' + theme + ' no stray null text', !(await page.locator('#view-mots').innerText()).includes('\nnull\n'));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-mots.png') });
    await page.setInputFiles('#mots-import-file', join(root, 'fixtures/tiny-french.apkg'));
    await page.waitForSelector('#mots-import-preview .mots-preview-card', { timeout: 15000 });
    await page.locator('#mots-import-preview').scrollIntoViewIfNeeded();
    const rtl = await page.locator('.mots-preview-card [dir="rtl"]').count();
    check(name + ' ' + theme + ' persian preview rtl', rtl >= 1, String(rtl));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-preview.png') });
    await page.click('#mots-import-confirm');
    await page.waitForSelector('[data-delete-import]', { timeout: 10000 });
    await page.locator('#mots-imported-list').scrollIntoViewIfNeeded();
    const deck = await page.evaluate(() => JSON.parse(localStorage.getItem('lpf-deck-v1') || '{}'));
    check(name + ' ' + theme + ' imported cards stored', Object.values(deck).some((e) => e && e.src === 'import'));
    await sleep(4000);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-imported.png') });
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
