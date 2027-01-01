#!/usr/bin/env node
/** Blocked YouTube embed card at 390×844 in Chromium and WebKit. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';
import { contrastScan } from './contrast-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/reels-youtube-blocked');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8778';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

function mockBlockedYouTube() {
  window.__LPF_YT_TIMEOUT_MS = 400;
  window.YT = {
    PlayerState: { UNSTARTED: -1, ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 },
    Player: class {
      constructor(id, opts) {
        this.opts = opts;
        this.state = -1;
        setTimeout(() => { opts.events?.onReady?.({ target: this }); }, 10);
      }
      playVideo() {}
      pauseVideo() {}
      destroy() {}
      setPlaybackRate() {}
      loadModule() {}
      setOption() {}
      seekTo() {}
      getCurrentTime() { return 0; }
      getPlayerState() { return this.state; }
    }
  };
}

async function runEngine(name, launcher, theme) {
  let browser;
  try { browser = await launcher.launch(); }
  catch (e) { check(name + ' ' + theme + ' launch', false, e.message.split('\n')[0]); return; }
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    colorScheme: theme,
    serviceWorkers: 'block'
  });
  await context.addInitScript((THEME) => {
    try {
      localStorage.setItem('lpf-test', '1');
      localStorage.setItem('atelier-theme', THEME);
      localStorage.setItem('atelier-ui-lang', 'en');
      if (!localStorage.getItem('lpf-course-settings')) localStorage.setItem('lpf-course-settings', JSON.stringify({ showYoutubeReels: true, uiLang: 'en' }));
    } catch { /* ignore */ }
  }, theme);
  await context.addInitScript(mockBlockedYouTube);
  const page = await context.newPage();
  await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
  await page.waitForSelector('#reels-home', { timeout: 15000 });
  await page.locator('.reels-poster[data-reel="yt-cafe-coffee"]').first().click();
  await page.waitForSelector('#reels-blocked', { timeout: 8000 });
  const ui = await page.evaluate(() => ({
    title: document.querySelector('#reels-blocked-title')?.textContent || '',
    body: document.querySelector('#reels-blocked-body')?.textContent || '',
    next: document.querySelector('#reels-next-reel')?.textContent || '',
    open: document.querySelector('#reels-open-youtube')?.getAttribute('href') || '',
    retry: document.querySelector('#reels-retry-youtube')?.textContent || '',
    meaningHidden: document.querySelector('#reels-show-meaning')?.hidden || document.querySelector('#reels-show-meaning') == null || getComputedStyle(document.querySelector('#reels-practice-actions')).display === 'none',
    captionHidden: !document.querySelector('.reels-caption') || document.querySelector('.reels-caption').hidden || getComputedStyle(document.querySelector('.reels-caption')).display === 'none',
    nextH: document.querySelector('#reels-next-reel')?.getBoundingClientRect().height || 0
  }));
  check(name + ' ' + theme + ' blocked card title', /YouTube blocked this clip/i.test(ui.title), ui.title);
  check(name + ' ' + theme + ' blocked card hides practice overlays', ui.meaningHidden && ui.captionHidden, JSON.stringify(ui));
  check(name + ' ' + theme + ' Open in YouTube uses the official watch link', /^https:\/\/www\.youtube\.com\/watch\?v=/.test(ui.open), ui.open);
  check(name + ' ' + theme + ' blocked actions are tap-sized', ui.nextH >= 44, String(ui.nextH));
  const contrast = await contrastScan(page, '#reels-blocked');
  check(name + ' ' + theme + ' blocked card meets WCAG AA', contrast.fails.length === 0, contrast.fails.slice(0, 3).map((f) => f.sel + ' ' + f.ratio).join('; '));
  await page.screenshot({ path: join(shots, name + '-' + theme + '-blocked.png') });

  await page.click('#reels-next-reel');
  await page.waitForSelector('.reels-player', { timeout: 8000 });
  const nextKind = await page.locator('.reels-player').getAttribute('data-kind');
  check(name + ' ' + theme + ' Next reel prefers a non-YouTube clip after a block', nextKind !== 'youtube', nextKind || '');

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('#reels-home', { timeout: 15000 });
  await page.locator('#reels-profile').click();
  await page.waitForSelector('#set-youtube-reels', { state: 'attached', timeout: 8000 });
  check(name + ' ' + theme + ' settings toggle is on after the test setup', await page.locator('#set-youtube-reels').isChecked());
  await page.locator('label[for="set-youtube-reels"]').click();
  await page.locator('#settings-close').click();
  await page.waitForSelector('#reels-home');
  const kinds = await page.locator('.reels-poster').evaluateAll((nodes) => nodes.map((n) => n.getAttribute('data-kind')));
  check(name + ' ' + theme + ' hiding YouTube reels still leaves posters', kinds.length >= 10, String(kinds.length));
  check(name + ' ' + theme + ' hiding YouTube reels removes YouTube posters', kinds.every((k) => k !== 'youtube'), kinds.slice(0, 8).join(','));
  await context.close();
  await browser.close();
}

try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  for (const theme of ['dark', 'light']) {
    await runEngine('chromium', chromium, theme);
    await runEngine('webkit', webkit, theme);
  }
} finally {
  server.kill();
}
const failed = results.filter((r) => !r.ok);
console.log(results.filter((r) => r.ok).length + '/' + results.length + ' checks passed');
if (failed.length) process.exit(1);
