#!/usr/bin/env node
/** Step 12 screenshots at 390×844. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/step-12');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8783';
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
    await page.goto(BASE + '#classe', { waitUntil: 'networkidle' });
    await page.waitForSelector('#classe-sync', { timeout: 15000 });
    await page.selectOption('#edito-level', 'A1');
    await page.selectOption('#edito-unit', '3');
    await page.click('#edito-save');
    await page.waitForSelector('#edito-suggest');
    const suggest = await page.locator('#edito-suggest').innerText();
    check(name + ' ' + theme + ' Édito suggestions', /café|Cafe|marché/i.test(suggest), suggest.slice(0, 80));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-classe.png') });
    await page.locator('#mes-livres').evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo(0, Math.max(0, top));
    });
    const books = await page.locator('#mes-livres').innerText();
    check(name + ' ' + theme + ' Mes livres', books.includes('Édito A1') && books.includes('ABC TEF'), books.slice(0, 80));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-livres.png') });
    await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
    await page.waitForSelector('#reels-home', { timeout: 15000 });
    await page.locator('[data-series="serie-alice"]').first().scrollIntoViewIfNeeded();
    const home = await page.locator('#reels-home').innerText();
    check(name + ' ' + theme + ' channel series', /Alice Ayel/.test(home) && /innerFrench/.test(home) && /Français avec Pierre/.test(home), home.slice(0, 120));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-reels.png') });
    await page.goto(BASE + '#classe', { waitUntil: 'networkidle' });
    await page.click('#settings-button');
    await page.waitForSelector('#set-persian-gloss');
    await page.locator('#set-persian-gloss').scrollIntoViewIfNeeded();
    check(name + ' ' + theme + ' Persian toggle', await page.locator('#set-persian-gloss').count() === 1);
    await page.screenshot({ path: join(shots, name + '-' + theme + '-settings.png') });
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
