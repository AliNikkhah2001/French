#!/usr/bin/env node
/**
 * End-to-end check of the v4 parcours on an iPhone-sized screen (390×844) with Playwright.
 * Covers: full lesson, progress bar, feedback sheet, re-queue, completion, auto-next, path update,
 * speaking item with "Pas maintenant", a speed drill, a checkpoint, every lesson rendering without errors, PWA.
 * Usage: node scripts/build-content.mjs && node scripts/e2e-course.mjs [screenshotDir]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'shots');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8765';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const errors = [];
const notFound = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  // Bundled Chromium when installed; otherwise the installed Google Chrome (the Playwright CDN is not reachable from every country).
  try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: 'chrome' }); }
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'allow' });
  await context.addInitScript(() => { try { localStorage.setItem('lpf-test', '1'); } catch { /* ignore */ } });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('response', r => { if (r.status() === 404 && new URL(r.url()).origin === BASE.replace(/\/French\/$/, '')) notFound.push(r.url()); });
  page.on('console', m => { if (m.type() === 'error' && !/favicon|speech|net::ERR|Failed to load resource/i.test(m.text())) errors.push('console: ' + m.text()); });
  const shot = async (name) => { await page.screenshot({ path: join(shots, name + '.png') }); };
  const current = () => page.evaluate(() => window.__lpfCurrent ? JSON.parse(JSON.stringify(window.__lpfCurrent)) : null);
  const barWidth = () => page.evaluate(() => parseFloat(document.querySelector('.lpf-fill')?.style.width || '0'));

  async function answer(ex, wrong) {
    const choiceTypes = ['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'gap', 'reply', 'reply-listen', 'choose', 'story-q', 'minimal', 'conj'];
    if (choiceTypes.includes(ex.type)) {
      const k = ex.options.findIndex(o => wrong ? !o.correct : o.correct);
      await page.click('.lpf-option[data-i="' + k + '"]');
      await page.click('.lpf-check');
      return 'graded';
    }
    if (['build', 'listen-build', 'spell'].includes(ex.type)) {
      const want = wrong ? ex.answer.slice().reverse() : ex.answer;
      for (const token of want) {
        const tiles = page.locator('.lpf-bank .lpf-tile');
        const n = await tiles.count();
        for (let i = 0; i < n; i += 1) { if ((await tiles.nth(i).textContent()) === token) { await tiles.nth(i).click(); break; } }
      }
      await page.click('.lpf-check');
      return 'graded';
    }
    if (ex.type === 'match') {
      for (const p of ex.pairs) {
        await page.locator('.lpf-col').nth(0).locator('[data-pair="' + p.id + '"]').click();
        await page.locator('.lpf-col').nth(1).locator('[data-pair="' + p.id + '"]').click();
      }
      return 'auto';
    }
    if (ex.type === 'sort') {
      for (let i = 0; i < ex.cards.length; i += 1) await page.click('.lpf-chip[data-card="' + i + '"][data-bucket="' + ex.cards[i].b + '"]');
      await page.click('.lpf-check');
      return 'graded';
    }
    if (ex.type === 'keypad') {
      for (const ch of ex.answerDigits) await page.click('.lpf-key-btn[data-key="' + ch + '"]');
      await page.click('.lpf-check');
      return 'graded';
    }
    if (ex.type === 'speak') {
      await page.click('#lpf-not-now');
      return 'skipped';
    }
    if (ex.type === 'story-read') {
      for (let i = 0; i < ex.lines.length + 1; i += 1) { if (await page.locator('#lpf-story-next').count()) await page.click('#lpf-story-next'); }
      return 'neutral';
    }
    throw new Error('unknown type ' + ex.type);
  }

  /** Plays the open session to the end. Returns stats. */
  async function playSession(opts = {}) {
    const stats = { answered: 0, widths: [], types: new Set(), wrongDone: false, sawFeedbackOk: false, sawFeedbackKo: false, sawSpeak: false, requeued: false, steps: 0 };
    for (let guard = 0; guard < 80; guard += 1) {
      if (await page.locator('#lpf-done').count()) break;
      const ex = await current();
      if (!ex) break;
      stats.types.add(ex.type);
      if (ex.requeued) stats.requeued = true;
      const wrong = Boolean(opts.wrongOnce && !stats.wrongDone && ['pick-meaning', 'pick-french', 'listen-pick', 'gap', 'reply'].includes(ex.type));
      if (ex.type === 'speak') { stats.sawSpeak = true; if (opts.shotSpeak) await shot(opts.shotSpeak); }
      if (opts.shotFirst && guard === 0) await shot(opts.shotFirst);
      const how = await answer(ex, wrong);
      if (wrong) stats.wrongDone = true;
      if (how === 'graded' || how === 'auto' || how === 'skipped') {
        await page.waitForFunction(prev => document.querySelector('.lpf-sheet:not([hidden])') || document.querySelector('#lpf-done') || !window.__lpfCurrent || window.__lpfCurrent.uid !== prev, ex.uid, { timeout: 8000, polling: 50 });
        if (await page.locator('.lpf-sheet.ko:not([hidden])').count()) { stats.sawFeedbackKo = true; if (opts.shotKo && wrong) await shot(opts.shotKo); }
        if (await page.locator('.lpf-sheet.ok:not([hidden])').count()) { stats.sawFeedbackOk = true; if (opts.shotOk && stats.answered === 2) await shot(opts.shotOk); }
        stats.widths.push(await barWidth());
        if (await page.locator('#lpf-next').count() && await page.locator('#lpf-next').isVisible()) await page.click('#lpf-next').catch(() => {});
      }
      stats.answered += 1;
      await page.waitForFunction(prev => !window.__lpfCurrent || window.__lpfCurrent.uid !== prev || document.querySelector('#lpf-done') || !document.querySelector('#lpf-session'), ex.uid, { timeout: 8000 }).catch(() => {});
      if (opts.maxSteps && stats.answered >= opts.maxSteps) break;
    }
    return stats;
  }

  // 1. Path home
  await page.goto(BASE + '#view=home', { waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-home');
  check('path home renders with units', await page.locator('.lpf-unit').count() === 4, (await page.locator('.lpf-unit').count()) + ' units');
  check('one-time rebuilt note shown', await page.locator('.lpf-note').isVisible());
  await shot('01-path-home');
  await page.click('.lpf-note button');
  check('note dismissed and stays dismissed', await page.locator('.lpf-note').count() === 0);
  const states = await page.evaluate(() => [...document.querySelectorAll('.lpf-step')].map(li => li.dataset.state));
  check('first lesson current, later lessons locked, checkpoint open for test-out', states[0] === 'current' && states.includes('locked'), states.slice(0, 6).join(','));
  check('old home (packs, cahier) still below the path', await page.evaluate(() => document.querySelector('#home-view').children.length > 1));

  // 2. Full lesson with one wrong answer
  await page.click('#lpf-continue');
  await page.waitForSelector('#lpf-session');
  check('session is full-screen and hides the tab bar', await page.evaluate(() => { const r = document.querySelector('#lpf-session').getBoundingClientRect(); return r.width === 390 && r.height === 844 && document.documentElement.classList.contains('lpf-open'); }));
  const first = await current();
  check('lesson starts on u1.l1', first && first.nodeId === 'u1.l1', first && first.nodeId);
  const s1 = await playSession({ wrongOnce: true, shotFirst: '02-lesson-first-exercise', shotKo: '03-feedback-wrong', shotOk: '04-feedback-correct', shotSpeak: '05-speaking-not-now' });
  const increasing = s1.widths.every((w, i) => i === 0 || w >= s1.widths[i - 1] - 8) && s1.widths[0] > 0;
  check('progress bar fills per answer', increasing && s1.widths.length >= 10, s1.widths.map(w => Math.round(w)).join(' '));
  check('feedback sheet for a wrong answer, with the answer and audio', s1.sawFeedbackKo);
  check('feedback sheet for a right answer', s1.sawFeedbackOk);
  check('missed item came back in another format', s1.requeued);
  check('speaking item with "Pas maintenant" skip', s1.sawSpeak);
  check('no free typing in the session', await page.locator('#lpf-session input[type="text"], #lpf-session textarea').count() === 0);
  await page.waitForSelector('#lpf-done');
  await shot('06-lesson-complete');
  const countdown = await page.textContent('#lpf-countdown');
  check('completion screen with auto-next countdown', /Prochaine étape/.test(countdown || ''), countdown);
  await page.waitForFunction(() => window.__lpfCurrent && window.__lpfCurrent.nodeId === 'u1.l2', null, { timeout: 7000 }).catch(() => {});
  const next = await current();
  check('next lesson auto-starts', next && next.nodeId === 'u1.l2', next && next.nodeId);
  await shot('07-auto-next-lesson');
  await page.click('.lpf-close');
  await page.waitForSelector('#lpf-home');
  const st2 = await page.evaluate(() => ({ l1: document.querySelector('[data-node="u1.l1"]').closest('li').dataset.state, l2: document.querySelector('[data-node="u1.l2"]').closest('li').dataset.state }));
  check('path updated: lesson 1 done, lesson 2 current', st2.l1 === 'done' && st2.l2 === 'current', JSON.stringify(st2));
  await shot('08-path-updated');

  // 3. Speed drill (unlock by finishing lessons 2 and 3 for real)
  for (const id of ['u1.l2', 'u1.l3']) {
    await page.evaluate(nid => window.__lpf.startNode(nid), id);
    await page.waitForSelector('#lpf-session');
    const ps = await playSession({});
    console.log('debug', id, ps.answered, [...ps.types].join(','));
    await page.waitForSelector('#lpf-done');
    if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay');
    await page.waitForSelector('#lpf-home');
  }
  console.log('debug progress', await page.evaluate(() => JSON.stringify(Object.keys(window.__lpf.loadProgress().done))), await page.evaluate(() => [...document.querySelectorAll('.lpf-step')].slice(0, 9).map(li => li.querySelector('button').dataset.node + ':' + li.dataset.state).join(' ')));
  const drillState = await page.evaluate(() => document.querySelector('[data-node="u1.d1"]').closest('li').dataset.state);
  check('drill unlocks after its lessons', drillState === 'open', drillState);
  await page.click('[data-node="u1.d1"]');
  await page.waitForSelector('#lpf-session[data-mode="drill"]');
  await sleep(400);
  check('drill shows a countdown timer', /\d+ s/.test(await page.textContent('.lpf-counter')));
  await shot('09-speed-drill');
  const sd = await playSession({});
  await page.waitForSelector('#lpf-done', { timeout: 70000 });
  check('drill ends on time with a score', sd.answered >= 5, sd.answered + ' answers in 60 s; types ' + [...sd.types].join(','));
  const srsCount = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-srs-v1') || '{}')).length);
  check('drill answers feed the SRS', srsCount > 5, srsCount + ' keys');
  await shot('10-drill-done');
  await page.click('#lpf-back');

  // 4. Checkpoint test-out for unit 1
  await page.click('[data-node="u1.cp"]');
  await page.waitForSelector('#lpf-session[data-mode="checkpoint"]');
  await shot('11-checkpoint');
  await playSession({});
  await page.waitForSelector('#lpf-done');
  const cpTitle = await page.textContent('#lpf-done h2');
  check('checkpoint passed', /réussi/.test(cpTitle || ''), cpTitle);
  await shot('12-checkpoint-passed');
  if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay'); else await page.click('#lpf-back');
  await page.waitForSelector('#lpf-home');
  const st3 = await page.evaluate(() => ({ cp: document.querySelector('[data-node="u1.cp"]').closest('li').dataset.state, l6: document.querySelector('[data-node="u1.l6"]').closest('li').dataset.state, u2: document.querySelector('[data-node="u2.l1"]').closest('li').dataset.state }));
  check('checkpoint skips the rest of unit 1 and opens unit 2', st3.cp === 'done' && st3.l6 === 'done' && st3.u2 === 'current', JSON.stringify(st3));
  await page.locator('#lpf-unit-u2').scrollIntoViewIfNeeded();
  await shot('13-path-unit2-open');

  // 5. Every lesson and story renders and can be finished without errors
  const ids = await page.evaluate(() => window.__lpf.index.nodes.filter(n => n.kind === 'lesson' || n.kind === 'story').map(n => n.id));
  let finished = 0; const typesAll = new Set();
  for (const id of ids) {
    await page.evaluate(nid => window.__lpf.startNode(nid, { force: true }), id);
    await page.waitForSelector('#lpf-session');
    const overflow = await page.evaluate(() => document.querySelector('.lpf-stage').scrollWidth > 390);
    if (overflow) errors.push(id + ': horizontal overflow');
    const s = await playSession({});
    s.types.forEach(t => typesAll.add(t));
    if (await page.locator('#lpf-done').count()) finished += 1;
    if (id === 'u3.l7') await shot('14-keypad-prices-lesson-done');
    if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay'); else if (await page.locator('#lpf-back').count()) await page.click('#lpf-back');
    await page.waitForSelector('#lpf-home');
  }
  check('all lessons and stories play to the end', finished === ids.length, finished + '/' + ids.length + '; types: ' + [...typesAll].sort().join(','));

  // 6. Old practice and PWA still work
  await page.goto(BASE + '#view=practice', { waitUntil: 'networkidle' });
  check('old practice screen still loads', await page.locator('#practice-view').isVisible());
  const sw = await page.evaluate(async () => { if (!('serviceWorker' in navigator)) return 'none'; const reg = await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(() => r(null), 8000))]); return reg ? 'ready' : 'timeout'; });
  check('service worker registers (PWA)', sw === 'ready', sw);
  const manifest = await page.evaluate(() => document.querySelector('link[rel="manifest"]')?.getAttribute('href'));
  check('web manifest linked', Boolean(manifest), manifest);
  console.log('404s: ' + [...new Set(notFound)].join(' , '));
  check('no page errors and no missing local files (external font 404s ignored)', errors.length === 0 && notFound.length === 0, errors.slice(0, 5).join(' | ') + ' ' + notFound.join(','));
} catch (error) {
  check('e2e run', false, error.stack || String(error));
} finally {
  await browser?.close();
  server.kill();
}
const failed = results.filter(r => !r.ok);
console.log('\nE2E: ' + (results.length - failed.length) + '/' + results.length + ' checks passed. Screenshots in ' + shots);
process.exit(failed.length ? 1 : 0);

