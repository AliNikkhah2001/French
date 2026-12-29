#!/usr/bin/env node
/** Step 11 screenshots at 390×844. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-11');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8781';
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
    await page.goto(BASE + '#objectif', { waitUntil: 'networkidle' });
    await page.waitForSelector('#exam-score-table', { timeout: 15000 });
    const table = await page.locator('#exam-score-table').innerText();
    check(name + ' ' + theme + ' TEF default table', table.includes('207') && table.includes('249') && table.includes('310'), table.slice(0, 120));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-objectif.png') });
    await page.click('[data-exam-choice="tcf"]');
    await page.waitForSelector('#exam-score-table');
    const tcf = await page.locator('#exam-score-table').innerText();
    check(name + ' ' + theme + ' TCF bands', tcf.includes('453') && tcf.includes('10') && tcf.includes('14'), tcf.slice(0, 120));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-tcf.png') });
    await page.click('[data-exam-choice="tef"]');
    await page.click('#exam-start-read');
    await page.waitForSelector('#exam-set');
    await page.locator('#exam-set').scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(shots, name + '-' + theme + '-reading.png') });
    await page.click('#exam-start-write');
    await page.waitForSelector('#exam-prompt');
    await page.locator('#exam-prompt').scrollIntoViewIfNeeded();
    await page.screenshot({ path: join(shots, name + '-' + theme + '-writing.png') });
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
