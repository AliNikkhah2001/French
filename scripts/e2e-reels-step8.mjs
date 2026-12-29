#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-8');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8778';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

async function runEngine(name, launcher) {
  for (const theme of ['light', 'dark']) {
    const browser = await launcher.launch();
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme, serviceWorkers: 'block' });
    await context.addInitScript((theme) => { try { localStorage.setItem('atelier-theme', theme); localStorage.setItem('lpf-reels-adaptive', '0'); } catch { /* ignore */ } }, theme);
    const page = await context.newPage();
    await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
    await page.waitForSelector('#reels-series');
    await page.screenshot({ path: join(shots, name + '-' + theme + '-series.png') });
    const video = page.locator('.reels-slide[data-kind="video"]').first();
    check(name + ' ' + theme + ' has an open video reel', await page.locator('.reels-slide[data-kind="video"]').count() >= 3);
    await video.evaluate((node) => node.scrollIntoView());
    await sleep(600);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-video.png') });
    const word = video.locator('.reels-k-word, .v7-w').first();
    if (name === 'chromium' && await word.count()) {
      await word.click({ force: true });
      await page.waitForSelector('#v7-word-sheet', { timeout: 8000 });
      await page.screenshot({ path: join(shots, name + '-' + theme + '-video-word.png') });
      await page.click('#v7-word-close');
    }
    await page.goto(BASE + '#tcf', { waitUntil: 'networkidle' });
    await page.waitForSelector('#tcf-prompt-text');
    const prompt = await page.locator('#tcf-prompt-text').textContent();
    check(name + ' ' + theme + ' TCF prompt is shown', Boolean(prompt && prompt.length > 20), prompt || '');
    await page.screenshot({ path: join(shots, name + '-' + theme + '-tcf.png') });
    await page.click('[data-tcf-skill="ee"]');
    await page.waitForSelector('#tcf-write');
    await page.fill('#tcf-write', 'Bonjour je pratique le TCF.');
    check(name + ' ' + theme + ' writing counter updates', (await page.locator('#tcf-words').textContent() || '').includes('5'));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-tcf-write.png') });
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
