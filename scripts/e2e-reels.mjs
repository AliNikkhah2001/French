#!/usr/bin/env node
/** Reels home, player practice, and quiz checks at 390×844. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';
import { contrastScan } from './contrast-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/reels-redesign');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8777';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const LONG_SUB = "Je n'ai pas pu aller travailler parce que j'étais malade et je suis resté chez moi.";
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

async function holdLongSubtitle(page) {
  await page.evaluate((text) => {
    const keep = () => {
      const line = document.querySelector('.reels-sub-line');
      if (line && line.textContent !== text) line.textContent = text;
    };
    keep();
    window.__keepLongSub?.disconnect();
    const root = document.querySelector('.reels-caption');
    if (!root) return;
    window.__keepLongSub = new MutationObserver(keep);
    window.__keepLongSub.observe(root, { subtree: true, childList: true, characterData: true });
  }, LONG_SUB);
}

async function captionClearance(page) {
  return page.evaluate(() => {
    const box = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height };
    };
    const hits = (a, b) => a && b && !(a.bottom <= b.top + 1 || b.bottom <= a.top + 1 || a.right <= b.left + 1 || b.right <= a.left + 1);
    const player = box('.reels-player');
    const caption = box('.reels-caption');
    const actions = box('#reels-practice-actions');
    const card = box('#reels-word-card');
    const meaning = box('#reels-show-meaning') || box('#reels-got-it');
    const bandTop = player ? player.bottom - 156 : 0;
    const line = document.querySelector('.reels-sub-line')?.textContent || '';
    return {
      line,
      twoLines: caption ? caption.height >= 70 : false,
      captionAboveBand: caption ? caption.bottom <= bandTop + 1 : false,
      actionsAboveBand: actions ? actions.bottom <= bandTop + 1 : false,
      cardClear: !hits(card, caption) && !hits(card, actions),
      actionsClear: !hits(actions, caption),
      tap: meaning ? meaning.height >= 48 : false,
      bandTop,
      caption,
      actions
    };
  });
}

async function runEngine(name, launcher) {
  for (const theme of ['light', 'dark']) {
    let browser;
    try { browser = await launcher.launch(); }
    catch (e) { check(name + ' launch', false, e.message.split('\n')[0]); return; }
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme, serviceWorkers: 'block' });
    await context.addInitScript((theme) => {
      try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('atelier-theme', theme); localStorage.setItem('atelier-ui-lang', 'fr'); if (!localStorage.getItem('lpf-course-settings')) localStorage.setItem('lpf-course-settings', JSON.stringify({ showYoutubeReels: true })); } catch { /* ignore */ }
      window.YT = {
        PlayerState: { UNSTARTED: -1, ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 },
        Player: class {
          constructor(id, opts) {
            this.opts = opts;
            this.state = -1;
            setTimeout(() => {
              opts.events?.onReady?.({ target: this });
              this.state = 3;
              opts.events?.onStateChange?.({ data: 3, target: this });
              setTimeout(() => {
                this.state = 1;
                opts.events?.onStateChange?.({ data: 1, target: this });
              }, 30);
            }, 10);
          }
          playVideo() { this.state = 1; }
          pauseVideo() { this.state = 2; }
          destroy() {}
          setPlaybackRate() {}
          loadModule() {}
          setOption() {}
          seekTo() {}
          getCurrentTime() { return 1; }
          getPlayerState() { return this.state; }
        }
      };
    }, theme);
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
    await page.locator('.reels-poster[data-reel="yt-cafe-coffee"]').first().scrollIntoViewIfNeeded();
    await page.locator('.reels-poster[data-reel="yt-cafe-coffee"]').first().click();
    await page.waitForSelector('.reels-player[data-kind="youtube"]');
    await page.waitForSelector('#reels-show-meaning');
    await page.waitForSelector('.reels-word-card span');
    const practice = await page.evaluate(() => ({
      word: document.querySelector('.reels-word-card strong')?.textContent || '',
      kind: document.querySelector('.reels-sub-kind')?.textContent || ''
    }));
    check(name + ' ' + theme + ' practice word is not a cliché', !/bonjour|merci/i.test(practice.word) && practice.word.length > 1, practice.word);
    check(name + ' ' + theme + ' player labels the subtitle source', /YouTube|synchronis/i.test(practice.kind), practice.kind);
    await holdLongSubtitle(page);
    await sleep(600);
    const beforeReveal = await captionClearance(page);
    check(name + ' ' + theme + ' long subtitle stays two lines', beforeReveal.twoLines && beforeReveal.line.length > 60, JSON.stringify({ h: beforeReveal.caption?.height, line: beforeReveal.line }));
    check(name + ' ' + theme + ' meaning button stays clear of captions', beforeReveal.actionsClear && beforeReveal.captionAboveBand && beforeReveal.actionsAboveBand && beforeReveal.cardClear && beforeReveal.tap, JSON.stringify(beforeReveal));
    const captionContrast = await contrastScan(page, '.reels-caption');
    const actionContrast = await contrastScan(page, '#reels-practice-actions');
    const cardContrast = await contrastScan(page, '#reels-word-card');
    const contrastFails = [...captionContrast.fails, ...actionContrast.fails, ...cardContrast.fails];
    check(name + ' ' + theme + ' player captions and controls meet WCAG AA', contrastFails.length === 0, contrastFails.slice(0, 3).map((f) => f.sel + ' ' + f.ratio).join('; '));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-player.png') });
    await page.click('#reels-show-meaning');
    await page.waitForSelector('#reels-got-it');
    await holdLongSubtitle(page);
    await sleep(400);
    const afterReveal = await captionClearance(page);
    check(name + ' ' + theme + ' Pas encore and Compris stay clear of captions', afterReveal.actionsClear && afterReveal.captionAboveBand && afterReveal.actionsAboveBand && afterReveal.cardClear && afterReveal.tap, JSON.stringify(afterReveal));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-player-meaning.png') });
    for (let i = 0; i < 16; i += 1) {
      if (await page.locator('#reels-got-it').count()) await page.click('#reels-got-it');
      else if (await page.locator('#reels-show-meaning').count()) {
        await page.click('#reels-show-meaning');
        await page.click('#reels-got-it');
      } else break;
    }
    await page.waitForSelector('.reels-word-card.is-quiz .v7-q');
    const quizClear = await page.evaluate(() => {
      const card = document.querySelector('#reels-word-card')?.getBoundingClientRect();
      const caption = document.querySelector('.reels-caption')?.getBoundingClientRect();
      const player = document.querySelector('.reels-player')?.getBoundingClientRect();
      const bandTop = player ? player.bottom - 156 : 0;
      return {
        cardBottom: card ? Math.round(card.bottom) : 0,
        captionTop: caption ? Math.round(caption.top) : 0,
        clear: Boolean(card && caption && card.bottom <= caption.top + 1 && card.bottom <= bandTop + 1)
      };
    });
    check(name + ' ' + theme + ' quiz card stays clear of captions', quizClear.clear, JSON.stringify(quizClear));
    const quizContrast = await contrastScan(page, '.reels-word-card');
    check(name + ' ' + theme + ' quiz card text meets WCAG AA', quizContrast.fails.length === 0, quizContrast.fails.slice(0, 3).map((f) => f.sel + ' ' + f.ratio).join('; '));
    const quizPaint = await page.evaluate(() => {
      const q = document.querySelector('.reels-word-card .v7-q');
      const stem = document.querySelector('.reels-word-card .v7-stem');
      const option = document.querySelector('.reels-word-card .lv-option');
      const cs = (el) => el ? getComputedStyle(el) : null;
      return {
        qBg: cs(q)?.backgroundColor || '',
        stem: cs(stem)?.color || '',
        option: cs(option)?.color || '',
        highlights: [...document.querySelectorAll('.reels-word-card .v6-kicker, .reels-word-card .v7-stem, .reels-word-card .v7-hint')].some((el) => {
          const bg = getComputedStyle(el).backgroundColor;
          return bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
        })
      };
    });
    check(name + ' ' + theme + ' quiz card is dark with light text and no highlight boxes', /rgba?\(/.test(quizPaint.qBg) && quizPaint.qBg !== 'rgb(255, 253, 248)' && quizPaint.stem === 'rgb(255, 255, 255)' && quizPaint.option === 'rgb(255, 255, 255)' && !quizPaint.highlights, JSON.stringify(quizPaint));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-quiz.png') });
    for (let qn = 0; qn < 14; qn += 1) {
      const option = page.locator('.reels-word-card .lv-option[data-correct]').first();
      if (!(await option.count())) break;
      await option.click();
      const graded = await contrastScan(page, '.reels-word-card');
      check(name + ' ' + theme + ' quiz feedback ' + (qn + 1) + ' meets WCAG AA', graded.fails.length === 0, graded.fails.slice(0, 2).map((f) => f.sel + ' ' + f.ratio).join('; '));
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
  const browser = await launcher.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'light', serviceWorkers: 'block' });
  await context.addInitScript(() => {
    try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('atelier-theme', 'light'); localStorage.setItem('atelier-ui-lang', 'fr'); if (!localStorage.getItem('lpf-course-settings')) localStorage.setItem('lpf-course-settings', JSON.stringify({ showYoutubeReels: true })); } catch { /* ignore */ }
    window.YT = {
      PlayerState: { UNSTARTED: -1, ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3, CUED: 5 },
      Player: class {
        constructor(id, opts) {
          this.opts = opts;
          this.state = 1;
          setTimeout(() => {
            opts.events?.onReady?.({ target: this });
            opts.events?.onStateChange?.({ data: 1, target: this });
          }, 10);
        }
        playVideo() { this.state = 1; }
        pauseVideo() { this.state = 2; }
        destroy() {}
        setPlaybackRate() {}
        loadModule() {}
        setOption() {}
        seekTo() {}
        getCurrentTime() { return 1; }
        getPlayerState() { return this.state; }
      }
    };
  });
  const page = await context.newPage();
  const session = await context.newCDPSession(page).catch(() => null);
  if (session) await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] });
  else await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
  await page.click('#reels-lecture');
  await page.waitForSelector('#reels-show-meaning');
  for (let i = 0; i < 16; i += 1) {
    if (await page.locator('.reels-word-card.is-quiz .v7-q').count()) break;
    if (await page.locator('#reels-got-it').count()) await page.click('#reels-got-it');
    else if (await page.locator('#reels-show-meaning').count()) {
      await page.click('#reels-show-meaning');
      await page.click('#reels-got-it');
    } else break;
  }
  await page.waitForSelector('.reels-word-card.is-quiz .v7-q');
  const reduced = await contrastScan(page, '.reels-word-card');
  const reducedBg = await page.evaluate(() => getComputedStyle(document.querySelector('.reels-word-card')).backgroundColor);
  check(name + ' reduced transparency quiz card meets WCAG AA', reduced.fails.length === 0, reduced.fails.slice(0, 3).map((f) => f.sel + ' ' + f.ratio).join('; '));
  if (session) check(name + ' reduced transparency quiz card is solid dark', reducedBg === 'rgb(28, 28, 30)', reducedBg);
  await page.screenshot({ path: join(shots, name + '-reduced-quiz.png') });
  await context.close();
  await browser.close();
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
