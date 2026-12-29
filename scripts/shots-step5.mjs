#!/usr/bin/env node
/** Step 5 screenshots at 390×844 in Chromium and WebKit, light and dark. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'docs/screenshots/step-5');
mkdirSync(out, { recursive: true });
const PORT = process.env.E2E_PORT || '8775';
const BASE = 'http://localhost:' + PORT + '/French/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

async function answer(page, ex) {
  if (['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'pic-choice', 'scene', 'gap', 'reply', 'reply-listen', 'choose', 'story-q', 'minimal', 'conj'].includes(ex.type)) {
    const k = ex.options.findIndex(o => o.correct);
    await page.click('.lpf-option[data-i="' + k + '"]');
    await page.click('.lpf-check');
    return;
  }
  if (ex.type === 'match' || ex.type === 'pic-match') {
    for (const p of ex.pairs) {
      const left = page.locator('.lpf-col').nth(0).locator('[data-pair="' + p.id + '"]');
      const right = page.locator('.lpf-col').nth(1).locator('[data-pair="' + p.id + '"]');
      if (await left.isEnabled()) await left.click();
      if (await right.isEnabled()) await right.click();
    }
    return;
  }
  if (['build', 'listen-build', 'spell'].includes(ex.type)) {
    for (const token of ex.answer) {
      const tiles = page.locator('.lpf-bank .lpf-tile');
      const n = await tiles.count();
      for (let i = 0; i < n; i += 1) { if ((await tiles.nth(i).textContent()) === token) { await tiles.nth(i).click(); break; } }
    }
    await page.click('.lpf-check');
    return;
  }
  if (ex.type === 'speak') { await page.click('#lpf-not-now'); return; }
  if (ex.type === 'teach') { await page.click('#lpf-teach-ok'); return; }
  if (ex.type === 'story-read') {
    for (let i = 0; i < (ex.lines || []).length + 1; i += 1) { if (await page.locator('#lpf-story-next').count()) await page.click('#lpf-story-next'); }
  }
}

async function runEngine(engine, engineName) {
  const browser = await engine.launch();
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme });
    await context.addInitScript(theme => {
      localStorage.setItem('lpf-test', '1');
      localStorage.setItem('atelier-theme', theme);
      localStorage.setItem('lpf-course-settings', JSON.stringify({ speaking: false, uiLang: 'fr' }));
    }, theme);
    const page = await context.newPage();
    const shot = async name => { await page.screenshot({ path: join(out, engineName + '-' + theme + '-' + name + '.png') }); };
    await page.goto(BASE + '#accueil', { waitUntil: 'networkidle' });
    await page.waitForSelector('#lpf-home');
    await page.click('[data-node="u1.l1"]');
    await page.waitForSelector('#lpf-session');
    const seen = new Set();
    for (let guard = 0; guard < 24; guard += 1) {
      if (await page.locator('#lpf-done').count()) break;
      const ex = await page.evaluate(() => window.__lpfCurrent);
      if (!ex) break;
      if (['pic-choice', 'picture', 'pic-match', 'scene', 'pick-meaning'].includes(ex.type) && !seen.has(ex.type)) {
        seen.add(ex.type);
        await shot(ex.type);
      }
      if (ex.type === 'pick-meaning' && !seen.has('wrong')) {
        const k = ex.options.findIndex(o => !o.correct);
        await page.click('.lpf-option[data-i="' + k + '"]');
        await page.click('.lpf-check');
        await page.waitForSelector('.lpf-sheet.ko:not([hidden])');
        await shot('wrong');
        seen.add('wrong');
        await page.click('#lpf-next');
        continue;
      }
      await answer(page, ex);
      if (await page.locator('#lpf-next').count() && await page.locator('#lpf-next').isVisible().catch(() => false)) {
        if (!seen.has('correct') && await page.locator('.lpf-sheet.ok:not([hidden])').count()) { await shot('correct'); seen.add('correct'); }
        await page.click('#lpf-next').catch(() => {});
      }
      await sleep(80);
    }
    if (await page.locator('#lpf-done').count()) await shot('complete');
    if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay').catch(() => {});
    else if (await page.locator('#lpf-back').count()) await page.click('#lpf-back').catch(() => {});
    await sleep(1000);
    if (await page.locator('#engage-celebrate').count()) {
      await shot('celebration');
      await page.click('#engage-cele-close').catch(() => {});
    }
    await page.goto(BASE + '#lire', { waitUntil: 'networkidle' });
    if (await page.locator('#lpf-session').count()) await page.click('.lpf-close').catch(() => {});
    await page.waitForSelector('[data-open-text]');
    await page.locator('[data-open-text]').first().click();
    await sleep(400);
    for (let i = 0; i < 16 && !(await page.locator('.v7-w').count()); i += 1) {
      for (const q of await page.locator('.v7-q').all()) {
        const t = await q.getAttribute('data-qtype');
        if (['choose', 'heard', 'meaning', 'reply', 'gist', 'tfng'].includes(t)) await q.locator('.lv-option[data-correct]').first().click().catch(() => {});
        else if (t === 'gap') await q.locator('.v6-chip[data-correct]').first().click().catch(() => {});
      }
      if (await page.locator('#lv-next:not([disabled])').count()) await page.click('#lv-next').catch(() => {});
      await sleep(200);
    }
    const word = page.locator('.v7-w').first();
    if (await word.count()) {
      await word.click();
      await page.waitForSelector('#v7-word-sheet');
      await shot('word-sheet');
      await page.click('#v7-word-close');
    }
    if (await page.locator('#lv-stepper').count()) await page.click('.lv-close').catch(() => {});
    if (await page.locator('#lpf-session').count()) await page.click('.lpf-close').catch(() => {});
    if (!seen.has('scene')) {
      const ids = ['u2.l1', 'u3.l1', 'u5.l1', 'u10.l1', 'u13.l1', 'u16.l1'];
      for (const id of ids) {
        await page.evaluate(nid => window.__lpf.startNode(nid, { force: true }), id);
        await page.waitForSelector('#lpf-session');
        for (let guard = 0; guard < 24; guard += 1) {
          if (await page.locator('#lpf-done').count()) break;
          const ex = await page.evaluate(() => window.__lpfCurrent);
          if (!ex) break;
          if (ex.type === 'scene') { await shot('scene'); seen.add('scene'); break; }
          await answer(page, ex);
          if (await page.locator('#lpf-next').count() && await page.locator('#lpf-next').isVisible().catch(() => false)) await page.click('#lpf-next').catch(() => {});
          await sleep(60);
        }
        if (await page.locator('.lpf-close').count()) await page.click('.lpf-close').catch(() => {});
        if (await page.locator('#engage-celebrate').count()) await page.click('#engage-cele-close').catch(() => {});
        if (seen.has('scene')) break;
      }
    }
    if (await page.locator('#lpf-session').count()) await page.click('.lpf-close').catch(() => {});
    await page.click('#settings-button');
    await page.waitForSelector('#settings-sheet');
    await page.click('#settings-credits summary');
    await page.click('#settings-credits-v7');
    await page.waitForSelector('#v7-credits');
    await page.locator('#v7-credits').evaluate(node => { node.scrollTop = node.scrollHeight; });
    await shot('credits');
    await context.close();
  }
  await browser.close();
}

try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  await runEngine(chromium, 'chromium');
  await runEngine(webkit, 'webkit');
  console.log('screenshots written to', out);
} finally {
  server.kill();
}
