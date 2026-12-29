#!/usr/bin/env node
/**
 * 390×844 screenshots in Chromium and WebKit, light and dark.
 * Usage: node scripts/shots-step.mjs <stepNumber> [screen...]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';
import { openTab } from './e2e-tabs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const step = process.argv[2] || '4';
const out = join(root, 'docs/screenshots/step-' + step);
mkdirSync(out, { recursive: true });
const PORT = process.env.E2E_PORT || '8772';
const BASE = 'http://localhost:' + PORT + '/French/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SCREENS = [
  ['accueil', 'accueil'],
  ['pratique', 'defis'],
  ['ecouter', 'ecouter'],
  ['lire', 'lire'],
  ['reels', 'reels'],
  ['mots', 'mots'],
  ['moi', 'progres'],
  ['classe', 'classe'],
  ['apprendre', 'apprendre']
];

const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });
try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  for (const engine of [['chromium', chromium], ['webkit', webkit]]) {
    const [engineName, launcher] = engine;
    const browser = await launcher.launch();
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme, serviceWorkers: 'block' });
      await context.addInitScript((th) => { try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('lpf-course-v4-note-seen', '1'); localStorage.setItem('atelier-theme', th); } catch { /* ignore */ } }, theme);
      const page = await context.newPage();
      await page.goto(BASE + '#accueil', { waitUntil: 'networkidle' });
      await page.waitForSelector('#lpf-home');
      for (const [name, tab] of SCREENS) {
        await openTab(page, tab, sleep);
        await sleep(250);
        await page.screenshot({ path: join(out, `${engineName}-${theme}-${name}.png`) });
      }
      await page.click('#settings-button');
      await page.waitForSelector('#settings-sheet');
      await page.screenshot({ path: join(out, `${engineName}-${theme}-settings.png`) });
      await context.close();
    }
    await browser.close();
  }
  console.log('wrote screenshots to ' + out);
} finally {
  server.kill();
}
