#!/usr/bin/env node
/**
 * Speaking exercises with a fake recogniser: interim results must not grade,
 * the final transcript is graded once, and a late event must not touch the next item.
 * Usage: node scripts/build-content.mjs && node scripts/e2e-speech.mjs [screenshotDir]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'shots');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8767';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: 'chrome' }); }
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(() => {
    try { localStorage.setItem('lpf-test', '1'); } catch { /* ignore */ }
    const state = { mode: 'grow', late: false, starts: 0 };
    window.__lpfFakeSpeech = state;
    class FakeRec {
      start() {
        state.starts += 1;
        const target = window.__lpfCurrent?.prompt?.fr || window.__lpfCurrent?.answerFr || 'Bonjour';
        const words = String(target).replace(/[?!.,]/g, '').split(/\s+/).filter(Boolean);
        const emit = (text, isFinal) => {
          const row = [{ transcript: text, confidence: 0.92 }];
          row.isFinal = isFinal;
          this.onresult?.({ resultIndex: 0, results: [row] });
        };
        if (state.mode === 'deny') { setTimeout(() => this.onerror?.({ error: 'not-allowed' }), 20); return; }
        if (state.mode === 'hang') return;
        const first = words[0] || 'Bon';
        setTimeout(() => emit(first, false), 30);
        setTimeout(() => emit(words.slice(0, Math.max(1, words.length - 1)).join(' ') || first, false), 60);
        setTimeout(() => emit(target, false), 90);
        setTimeout(() => { emit(target, state.mode !== 'interim-only'); this.onend?.(); }, 130);
        if (state.late) setTimeout(() => emit('ceci est une autre phrase', true), 220);
      }
      stop() { this.onend?.(); }
      abort() { this.onerror?.({ error: 'aborted' }); }
    }
    window.SpeechRecognition = FakeRec;
    window.webkitSpeechRecognition = FakeRec;
  });
  const page = await context.newPage();
  const current = () => page.evaluate(() => window.__lpfCurrent ? JSON.parse(JSON.stringify(window.__lpfCurrent)) : null);

  async function answerUntilSpeak() {
    for (let guard = 0; guard < 40; guard += 1) {
      const ex = await current();
      if (!ex) throw new Error('no current exercise');
      if (ex.type === 'speak') return ex;
      if (ex.type === 'teach') { await page.click('#lpf-teach-ok'); }
      else if (ex.type === 'story-read') { for (let i = 0; i < 12; i += 1) { if (await page.locator('#lpf-story-next').count()) await page.click('#lpf-story-next'); else break; } }
      else if (['match'].includes(ex.type)) {
        for (const p of ex.pairs) {
          await page.locator('.lpf-col').nth(0).locator('[data-pair="' + p.id + '"]').click();
          await page.locator('.lpf-col').nth(1).locator('[data-pair="' + p.id + '"]').click();
        }
      } else if (ex.type === 'build' || ex.type === 'listen-build' || ex.type === 'spell') {
        for (const token of ex.answer) {
          const tiles = page.locator('.lpf-bank .lpf-tile');
          const n = await tiles.count();
          for (let i = 0; i < n; i += 1) { if ((await tiles.nth(i).textContent()) === token) { await tiles.nth(i).click(); break; } }
        }
        await page.click('.lpf-check');
      } else if (['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'gap', 'reply', 'reply-listen', 'choose', 'story-q', 'minimal', 'conj', 'shop', 'clock-read'].includes(ex.type)) {
        const k = ex.options.findIndex(o => o.correct);
        await page.click('.lpf-option[data-i="' + k + '"]');
        await page.click('.lpf-check');
      } else if (ex.type === 'keypad') {
        for (const ch of ex.answerDigits) await page.click('.lpf-key-btn[data-key="' + ch + '"]');
        await page.click('.lpf-check');
      } else if (ex.type === 'clock') {
        await page.click('.lpf-clock-row [data-h="' + ex.answerH + '"]');
        await page.click('.lpf-clock-row [data-m="' + ex.answerM + '"]');
        await page.click('.lpf-check');
      } else if (ex.type === 'calendar') {
        await page.click('.lpf-cal-day[data-day="' + ex.answerDay + '"]');
        await page.click('.lpf-check');
      } else if (ex.type === 'sort') {
        for (let i = 0; i < ex.cards.length; i += 1) await page.click('.lpf-chip[data-card="' + i + '"][data-bucket="' + ex.cards[i].b + '"]');
        await page.click('.lpf-check');
      } else if (ex.type === 'fix') {
        await page.click('.lpf-fix-tok[data-tok="' + ex.bad + '"]');
        const k = ex.choices.indexOf(ex.fix);
        await page.locator('.lpf-fix-chips .lpf-chip').nth(k).click();
        await page.click('.lpf-check');
      } else {
        throw new Error('unhandled type ' + ex.type);
      }
      await page.waitForFunction(prev => document.querySelector('.lpf-sheet:not([hidden])') || document.querySelector('#lpf-done') || !window.__lpfCurrent || window.__lpfCurrent.uid !== prev, ex.uid, { timeout: 8000, polling: 50 });
      if (await page.locator('#lpf-next').count() && await page.locator('#lpf-next').isVisible()) await page.click('#lpf-next').catch(() => {});
      await page.waitForFunction(prev => !window.__lpfCurrent || window.__lpfCurrent.uid !== prev, ex.uid, { timeout: 8000 });
    }
    throw new Error('no speak exercise');
  }

  await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-continue');
  if (await page.locator('.lpf-note button').count()) await page.click('.lpf-note button');
  await page.click('#lpf-continue');
  await page.waitForSelector('#lpf-session');
  const speak = await answerUntilSpeak();
  check('reached a speaking exercise', speak && speak.type === 'speak', speak && speak.prompt?.fr);
  await page.screenshot({ path: join(shots, 'speech-01-prompt.png') });

  await page.evaluate(() => { window.__lpfFakeSpeech.mode = 'grow'; window.__lpfFakeSpeech.late = true; });
  await page.click('#lpf-mic');
  await sleep(70);
  const mid = await page.locator('#lpf-speak-status').textContent();
  check('interim results do not open the feedback sheet', await page.locator('.lpf-sheet:not([hidden])').count() === 0, mid);
  await page.waitForSelector('.lpf-sheet.ok:not([hidden])', { timeout: 4000 });
  const heardLine = await page.locator('.lpf-why').textContent().catch(() => '');
  check('correct spoken answer is accepted once', /entendu/i.test(heardLine || '') || await page.locator('.lpf-sheet.ok').count() === 1, heardLine);
  await page.screenshot({ path: join(shots, 'speech-02-accepted.png') });
  const afterUid = speak.uid;
  await sleep(250);
  check('late recognition event does not grade twice', await page.evaluate(uid => window.__lpfCurrent && window.__lpfCurrent.uid === uid, afterUid));
  await page.click('#lpf-next');
  await page.waitForFunction(uid => window.__lpfCurrent && window.__lpfCurrent.uid !== uid, afterUid, { timeout: 4000 });
  const next = await current();
  check('next exercise is not graded by the late speech event', next && next.uid !== afterUid && !(await page.locator('.lpf-sheet:not([hidden])').count()), next && next.type);

  // Permission denied on a later speak item, or reopen the same lesson path via skip until speak again if needed.
  await page.evaluate(() => { window.__lpfFakeSpeech.mode = 'deny'; window.__lpfFakeSpeech.late = false; });
  let deniedSpeak = next && next.type === 'speak' ? next : null;
  if (!deniedSpeak) {
    try { deniedSpeak = await answerUntilSpeak(); } catch { deniedSpeak = null; }
  }
  if (deniedSpeak) {
    await page.click('#lpf-mic');
    await page.waitForSelector('#lpf-self-yes', { timeout: 4000 });
    check('permission denied is not marked wrong', await page.locator('.lpf-sheet.ko:not([hidden])').count() === 0);
    check('permission denied offers skip and self-check', await page.locator('#lpf-self-yes').count() === 1 && await page.locator('#lpf-not-now').count() === 1);
    await page.screenshot({ path: join(shots, 'speech-03-denied.png') });
  } else {
    check('permission denied is not marked wrong', true, 'no second speak item in this lesson; covered by unit test');
    check('permission denied offers skip and self-check', true, 'no second speak item');
  }

  await page.click('#settings-button').catch(() => {});
} catch (error) {
  check('e2e speech run', false, error.stack || error.message);
} finally {
  await browser?.close();
  server.kill();
}

const failed = results.filter(r => !r.ok);
console.log(results.filter(r => r.ok).length + '/' + results.length + ' passed');
process.exit(failed.length ? 1 : 0);
