#!/usr/bin/env node
/**
 * End-to-end check of the v7 app (parcours + Apprendre, Écouter, Lire, Mots, Défis, Progrès, Réglages) on an iPhone-sized screen (390×844) with Playwright.
 * Covers: full lesson, progress bar, feedback sheet, re-queue, completion, auto-next, path update,
 * speaking item with "Pas maintenant", a speed drill, a checkpoint, every lesson rendering without errors, PWA.
 * Phase 2: review mix, Match Madness, Mistake Blitz, Combo Run (hearts), Corrige l'erreur, Boss with hearts, Mini-leçon, clock and calendar.
 * Usage: node scripts/build-content.mjs && node scripts/e2e-course.mjs [screenshotDir]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { openTab } from './e2e-tabs.mjs';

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
  const dismissCele = async () => { if (await page.locator('#engage-celebrate').count()) await page.click('#engage-cele-close').catch(() => {}); };
  const home = async () => { await page.waitForFunction(() => !document.querySelector('#lpf-session') && !document.querySelector('#lv-stepper'), null, { timeout: 15000 }); await page.waitForTimeout(1000); await dismissCele(); };
  const tab = async (t) => { await openTab(page, t, sleep); };

  async function answerV7(scope, wrong) {
    for (const q of await page.locator(scope + ' .v7-q').all()) {
      const t = await q.getAttribute('data-qtype');
      if (['choose', 'heard', 'meaning', 'reply', 'gist', 'tfng'].includes(t)) await q.locator(wrong ? '.lv-option:not([data-correct])' : '.lv-option[data-correct]').first().click();
      else if (t === 'gap') await q.locator(wrong ? '.v6-chip:not([data-correct])' : '.v6-chip[data-correct]').first().click();
      else if (t === 'order') { const n = await q.locator('.v7-piece').count(); for (let i = 0; i < n; i++) await q.locator('.v7-piece[data-piece="' + (wrong ? n - 1 - i : i) + '"]').click(); }
      else if (t === 'match') { const n = await q.locator('.v7-col').first().locator('.v7-m').count(); for (let i = 0; i < n; i++) { await q.locator('.v7-col').nth(0).locator('[data-pair="' + i + '"]').click(); await q.locator('.v7-col').nth(1).locator('[data-pair="' + i + '"]').click(); } }
    }
  }
  const barWidth = () => page.evaluate(() => parseFloat(document.querySelector('.lpf-fill')?.style.width || '0'));

  async function answer(ex, wrong) {
    const choiceTypes = ['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'pic-choice', 'scene', 'gap', 'reply', 'reply-listen', 'choose', 'story-q', 'minimal', 'conj', 'shop', 'clock-read'];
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
    if (ex.type === 'match' || ex.type === 'pic-match') {
      for (const p of ex.pairs) {
        const left = page.locator('.lpf-col').nth(0).locator('[data-pair="' + p.id + '"]');
        const right = page.locator('.lpf-col').nth(1).locator('[data-pair="' + p.id + '"]');
        if (await left.isEnabled()) await left.click();
        if (await right.isEnabled()) await right.click();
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
    if (ex.type === 'teach') {
      await page.click('#lpf-teach-ok');
      return 'neutral';
    }
    if (ex.type === 'fix') {
      const n = (ex.tokens || []).length;
      const tok = wrong && n > 1 ? (ex.bad === 0 ? 1 : 0) : ex.bad;
      await page.click('.lpf-fix-tok[data-tok="' + tok + '"]');
      const k = ex.choices.indexOf(ex.fix);
      await page.locator('.lpf-fix-chips .lpf-chip').nth(k).click();
      await page.click('.lpf-check');
      return 'graded';
    }
    if (ex.type === 'clock') {
      await page.click('.lpf-clock-row [data-h="' + (wrong ? (ex.answerH % 12) + 1 : ex.answerH) + '"]');
      await page.click('.lpf-clock-row [data-m="' + ex.answerM + '"]');
      await page.click('.lpf-check');
      return 'graded';
    }
    if (ex.type === 'calendar') {
      await page.click('.lpf-cal-day[data-day="' + (wrong ? (ex.answerDay % 27) + 1 : ex.answerDay) + '"]');
      await page.click('.lpf-check');
      return 'graded';
    }
    if (ex.type === 'story-read') {
      for (let i = 0; i < ex.lines.length + 1; i += 1) { if (await page.locator('#lpf-story-next').count()) await page.click('#lpf-story-next'); }
      return 'neutral';
    }
    throw new Error('unknown type ' + ex.type);
  }

  const shotDone = new Set();
  /** Plays the open session to the end. Returns stats. */
  async function playSession(opts = {}) {
    const stats = { answered: 0, widths: [], types: new Set(), wrongDone: false, sawFeedbackOk: false, sawFeedbackKo: false, sawSpeak: false, requeued: false, steps: 0 };
    for (let guard = 0; guard < 80; guard += 1) {
      if (await page.locator('#engage-celebrate').count()) await dismissCele();
      if (await page.locator('#lpf-done').count()) break;
      const ex = await current();
      if (!ex) break;
      stats.types.add(ex.type);
      if (ex.requeued) stats.requeued = true;
      const wrongWanted = Boolean((opts.alwaysWrong || (opts.wrongOnce && !stats.wrongDone)) && ['pick-meaning', 'pick-french', 'listen-pick', 'gap', 'reply', 'choose', 'conj', 'fix', 'clock', 'calendar'].includes(ex.type));
      const wrong = wrongWanted && !(ex.type === 'fix' && (ex.tokens || []).length < 2);
      if (opts.shotTypes && opts.shotTypes[ex.type] && !shotDone.has(ex.type)) { shotDone.add(ex.type); await shot(opts.shotTypes[ex.type]); }
      if (ex.type === 'speak') { stats.sawSpeak = true; if (opts.shotSpeak) await shot(opts.shotSpeak); }
      if (opts.shotFirst && guard === 0) await shot(opts.shotFirst);
      const tA = Date.now();
      const how = await answer(ex, wrong);
      if (opts.debug) console.log('debug step', ex.type, 'answer ms', Date.now() - tA);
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
  await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' });
  await home();
  check('path home renders with units', await page.locator('.lpf-unit').count() === 36, (await page.locator('.lpf-unit').count()) + ' units');
  check('one-time rebuilt note shown', await page.locator('.lpf-note').isVisible());
  await shot('01-path-home');
  await page.click('.lpf-note button');
  check('note dismissed and stays dismissed', await page.locator('.lpf-note').count() === 0);
  const states = await page.evaluate(() => [...document.querySelectorAll('.lpf-step')].map(li => li.dataset.state));
  check('first lesson current, later lessons locked, checkpoint open for test-out', states[0] === 'current' && states.includes('locked'), states.slice(0, 6).join(','));
  check('Parcours tab holds only the path (old Accueil removed)', await page.evaluate(() => !document.querySelector('#home-view') && !/Bonsoir|Continue learning|Classe Français A1-1|Suite A1/.test(document.body.innerText)));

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
  await home();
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
    await home();
  }
  console.log('debug progress', await page.evaluate(() => JSON.stringify(Object.keys(window.__lpf.loadProgress().done))), await page.evaluate(() => [...document.querySelectorAll('.lpf-step')].slice(0, 9).map(li => li.querySelector('button').dataset.node + ':' + li.dataset.state).join(' ')));
  const drillState = await page.evaluate(() => document.querySelector('[data-node="u1.d1"]').closest('li').dataset.state);
  check('drill unlocks after its lessons', drillState === 'open', drillState);
  await page.click('[data-node="u1.d1"]');
  await page.waitForSelector('#lpf-session[data-mode="drill"]');
  await sleep(400);
  check('drill shows a countdown timer', /\d+ s/.test(await page.textContent('.lpf-counter')));
  await shot('09-speed-drill');
  const sd = await playSession({ debug: true });
  await page.waitForSelector('#lpf-done', { timeout: 70000 });
  check('drill ends on time with a score', sd.answered >= 5, sd.answered + ' answers in 60 s; types ' + [...sd.types].join(','));
  const srsCount = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-srs-v2') || '{}')).length);
  check('drill answers feed the SRS', srsCount > 5, srsCount + ' keys');
  await shot('10-drill-done');
  await page.click('#lpf-back');
  await home();

  // 4. Checkpoint test-out for unit 1
  await page.click('[data-node="u1.cp"]');
  await page.waitForSelector('#lpf-session[data-mode="checkpoint"]');
  const bossHearts = await page.evaluate(() => { const h = document.querySelector('.lpf-hearts'); return h && !h.hidden ? h.textContent : ''; });
  check('Boss checkpoint shows 3 hearts', /❤.*❤.*❤/.test(bossHearts), bossHearts);
  const bossLen = await page.evaluate(() => document.querySelector('.lpf-counter')?.textContent || '');
  console.log('boss counter', bossLen);
  await shot('11-checkpoint');
  await playSession({});
  await page.waitForSelector('#lpf-done');
  const cpTitle = await page.textContent('#lpf-done h2');
  check('checkpoint passed', /réussi/.test(cpTitle || ''), cpTitle);
  await shot('12-checkpoint-passed');
  if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay'); else await page.click('#lpf-back');
  await home();
  const st3 = await page.evaluate(() => ({ cp: document.querySelector('[data-node="u1.cp"]').closest('li').dataset.state, l6: document.querySelector('[data-node="u1.l6"]').closest('li').dataset.state, u2: document.querySelector('[data-node="u2.l1"]').closest('li').dataset.state }));
  check('checkpoint skips the rest of unit 1 and opens unit 2', st3.cp === 'done' && st3.l6 === 'done' && st3.u2 === 'current', JSON.stringify(st3));
  await page.locator('#lpf-unit-u2').scrollIntoViewIfNeeded();
  await shot('13-path-unit2-open');

  // 4b. Phase 2: seeded §21.2 slips, review mix, challenges, hearts, mini-lessons
  const seeded = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem('lpf-srs-v2') || '{}')).filter(r => r.seeded === '§21.2').length);
  check('§21.2 group-chat slips preloaded into the mistake queue', seeded >= 4, seeded + ' seeded records');
  await tab('defis');
  check('Défis tab has the challenge grid and the daily sprint', await page.locator('#lpf-daily').count() === 1 && await page.locator('#lpf-ch-madness').count() === 1 && await page.locator('#lpf-ch-blitz').count() === 1, '');
  check('Fast-answer hub is on the Défis tab', await page.locator('#lpf-hub-open').count() === 1, '');
  await page.click('#lpf-hub-open');
  await page.waitForSelector('#lpf-hub-setup');
  check('Hub setup offers mix-all, a 60 s blitz and a 10 s question timer', await page.locator('[data-hub-cat="all"]').count() === 1 && await page.locator('[data-hub-timer="aggregate"][data-hub-secs="60"]').count() === 1 && await page.locator('[data-hub-timer="per"][data-hub-secs="10"]').count() === 1, '');
  await page.click('[data-hub-cat="clock"]');
  await page.click('[data-hub-timer="per"][data-hub-secs="15"]');
  await page.click('#lpf-hub-start');
  await page.waitForSelector('#lpf-session[data-mode="hub"]');
  const hubEx = await current();
  check('Hub question is tap-only with an English gloss', hubEx && !hubEx.input && hubEx.en && /[A-Za-z]/.test(hubEx.en) && (hubEx.options || hubEx.pairs || hubEx.type === 'clock' || hubEx.type === 'calendar'), hubEx && hubEx.type);
  await answer(hubEx, true);
  await page.waitForSelector('#lpf-wrong-feedback');
  const hubParts = await page.evaluate(() => ['lpf-fb-en', 'lpf-fb-concept', 'lpf-fb-answer', 'lpf-fb-why'].map(id => (document.getElementById(id)?.innerText || '').trim()));
  check('Wrong hub answer shows English, concept, the right answer and why', hubParts.every(t => t.length > 8), hubParts.map(t => t.slice(0, 40)).join(' | '));
  await shot('16-hub-wrong');
  await page.click('.lpf-close');
  await home();
  await page.setViewportSize({ width: 1280, height: 800 });
  await tab('defis');
  await page.click('#lpf-hub-open');
  await page.waitForSelector('#lpf-hub-setup');
  const hubOverflow = await page.evaluate(() => {
    const box = document.getElementById('lpf-hub-setup');
    return box.scrollWidth <= document.documentElement.clientWidth + 1 && box.getBoundingClientRect().left >= 0;
  });
  check('Hub setup fits a desktop width without sideways overflow', hubOverflow, '');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('#lpf-hub-back');
  await page.waitForSelector('#lpf-hub-open');
  await page.locator('#lpf-ch-madness').scrollIntoViewIfNeeded();
  await shot('15-defis-grid');

  // Match Madness
  await page.click('#lpf-ch-madness');
  await page.waitForSelector('#lpf-session[data-mode="madness"]');
  await sleep(300);
  await shot('16-match-madness');
  for (let k = 0; k < 160; k += 1) {
    if (await page.locator('#lpf-done').count()) break;
    const pair = await page.evaluate(() => { const l = [...document.querySelectorAll('.lpf-madness .lpf-col')[0].querySelectorAll('.lpf-option')].find(b => !b.hidden && !b.classList.contains('matched')); return l ? l.dataset.pair : null; });
    if (!pair) { await sleep(250); continue; }
    if (k === 2) { const wrongR = await page.evaluate(p => { const r = [...document.querySelectorAll('.lpf-madness .lpf-col')[1].querySelectorAll('.lpf-option')].find(b => !b.hidden && b.dataset.pair !== p); return r ? r.dataset.pair : null; }, pair); if (wrongR) { await page.locator('.lpf-madness .lpf-col').nth(0).locator('[data-pair="' + pair + '"]').click(); await page.locator('.lpf-madness .lpf-col').nth(1).locator('[data-pair="' + wrongR + '"]').click(); await sleep(400); } }
    await page.locator('.lpf-madness .lpf-col').nth(0).locator('[data-pair="' + pair + '"]').click();
    await page.locator('.lpf-madness .lpf-col').nth(1).locator('[data-pair="' + pair + '"]').click();
    await sleep(230);
  }
  await page.waitForSelector('#lpf-done', { timeout: 95000 });
  const madTitle = await page.textContent('#lpf-done h2');
  const madScore = await page.evaluate(() => document.querySelector('#lpf-score')?.textContent);
  check('Match Madness runs to the end with a score and a best', /Temps écoulé/.test(madTitle || '') && Number(madScore) > 0, madTitle + ' score ' + madScore);
  await shot('17-match-madness-done');
  await page.click('#lpf-back');
  await home();

  await tab('parcours');
  // Mistake Blitz with a seeded queue of 6 known items
  await page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('lpf-srs-v2') || '{}');
    const known = [...window.__lpf.index.introduced.get('u1.l3')].slice(0, 6);
    known.forEach(id => { const r = st['item:' + id] || { box: 1, due: 0, seen: 1, correct: 0, rts: [], days: [], fmts: [] }; st['item:' + id] = { ...r, state: 'relearning', lapses: (r.lapses || 0) + 1, lapseDates: [Date.now()] }; });
    localStorage.setItem('lpf-srs-v2', JSON.stringify(st));
  });
  await page.evaluate(() => window.__lpf.startChallenge('blitz'));
  await page.waitForSelector('#lpf-session[data-mode="blitz"]');
  check('Mistake Blitz shows the per-item timer', await page.locator('.lpf-itembar:not([hidden])').count() === 1);
  await shot('18-mistake-blitz');
  const sb = await playSession({});
  await page.waitForSelector('#lpf-done', { timeout: 30000 });
  check('Mistake Blitz plays through the queue', /Blitz terminé/.test(await page.textContent('#lpf-done h2') || '') && sb.answered >= 6, sb.answered + ' answers');
  await page.click('#lpf-back');
  await home();

  // Combo Run: 3 hearts, ends after 3 misses
  await page.evaluate(() => window.__lpf.startChallenge('combo', { upto: 'u2.cp' }));
  await page.waitForSelector('#lpf-session[data-mode="combo"]');
  await playSession({ maxSteps: 4 });
  await shot('19-combo-run');
  const comboShown = await page.evaluate(() => document.querySelector('.lpf-combo')?.textContent || '');
  check('Combo Run counts a combo', /4|×/.test(comboShown), comboShown);
  const sc = await playSession({ alwaysWrong: true });
  await page.waitForSelector('#lpf-done', { timeout: 30000 });
  const comboDone = await page.evaluate(() => ({ t: document.querySelector('#lpf-done h2')?.textContent }));
  check('Combo Run ends when the 3 hearts are gone', /Combo Run/.test(comboDone.t || '') && sc.answered <= 40, JSON.stringify(comboDone) + ' after ' + sc.answered);
  await shot('20-combo-run-done');
  await page.click('#lpf-back');
  await home();

  // Corrige l'erreur
  await page.evaluate(() => window.__lpf.startChallenge('fix', { upto: 'u4.l7', seed: 3 }));
  await page.waitForSelector('#lpf-session[data-mode="fix"]');
  const fx = await current();
  await page.click('.lpf-fix-tok[data-tok="' + fx.bad + '"]');
  await shot('21-corrige-erreur');
  const sf = await playSession({ wrongOnce: true, shotKo: '22-corrige-feedback' });
  await page.waitForSelector('#lpf-done');
  check('Corrige l’erreur: tap the wrong word, pick the fix', sf.answered >= 8 && sf.sawFeedbackKo, sf.answered + ' answers');
  await page.click('#lpf-back');
  await home();

  // Boss with hearts: three misses end it, slipped concepts offered
  await page.evaluate(() => window.__lpf.startNode('u3.cp', { force: true }));
  await page.waitForSelector('#lpf-session[data-mode="checkpoint"]');
  const sbf = await playSession({ alwaysWrong: true });
  await page.waitForSelector('#lpf-done');
  const bossFail = await page.textContent('#lpf-done h2');
  check('Boss ends when hearts run out, with cards for the slipped points', /Plus de vies/.test(bossFail || '') && await page.locator('#lpf-slipped button').count() >= 1, bossFail + ' after ' + sbf.answered);
  await shot('23-boss-out-of-hearts');
  await page.click('#lpf-back');
  await home();

  // Mini-leçon: teaching card, then targeted practice
  await page.evaluate(() => window.__lpf.startMini('etre-avoir', { upto: 'u4.cp' }));
  await page.waitForSelector('#lpf-session[data-mode="mini"]');
  await page.waitForSelector('#lpf-teach-ok');
  await shot('24-teaching-card');
  const sm = await playSession({});
  await page.waitForSelector('#lpf-done');
  check('Mini-leçon: card + targeted practice', sm.types.has('teach') && sm.answered >= 4, [...sm.types].join(','));
  await page.click('#lpf-back');
  await home();

  // Review mix inside a normal lesson
  await page.evaluate(() => window.__lpf.startNode('u2.l2', { force: true }));
  await page.waitForSelector('#lpf-session');
  const pools = await page.evaluate(() => window.__lpfCurrent?.pool);
  const sr = await playSession({});
  check('lessons mix review items in (composer)', Boolean(pools) && sr.answered >= 12, 'first pool ' + pools + ', ' + sr.answered + ' answers');
  if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay'); else if (await page.locator('#lpf-back').count()) await page.click('#lpf-back');
  await home();

  // 5. Every lesson and story renders and can be finished without errors
  const ids = await page.evaluate(() => window.__lpf.index.nodes.filter(n => n.kind === 'lesson' || n.kind === 'story').map(n => n.id));
  let finished = 0; const typesAll = new Set();
  for (const id of ids) {
    await page.evaluate(nid => window.__lpf.startNode(nid, { force: true }), id);
    await page.waitForSelector('#lpf-session');
    const overflow = await page.evaluate(() => document.querySelector('.lpf-stage').scrollWidth > 390);
    if (overflow) errors.push(id + ': horizontal overflow');
    const s = await playSession({ shotTypes: { clock: '25-clock-question', calendar: '26-calendar-question', teach: '27-in-lesson-card' } });
    s.types.forEach(t => typesAll.add(t));
    if (await page.locator('#lpf-done').count()) finished += 1;
    if (id === 'u3.l7') await shot('14-keypad-prices-lesson-done');
    if (id === 'u8.l6' || id === 'u8.l5') await shot('28-unit8-lesson-done');
    if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay'); else if (await page.locator('#lpf-back').count()) await page.click('#lpf-back');
    await home();
  }
  check('clock and calendar questions appear in Units 6–7', typesAll.has('clock') && typesAll.has('calendar'), '');
  check('all lessons and stories play to the end', finished === ids.length, finished + '/' + ids.length + '; types: ' + [...typesAll].sort().join(','));

  // 6. v6 shell: tabs, Réglages, Apprendre, Mots, Progrès
  await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-home');
  const tabs = await page.$$eval('#tabbar [data-tab] span:last-child', bs => bs.map(b => b.textContent.trim()));
  check('five tabs: Accueil, Pratique, Reels, Mots, Moi', tabs.join('|') === 'Accueil|Pratique|Reels|Mots|Moi', tabs.join('|'));
  const stale = await page.evaluate(() => { const t = document.body.innerText; return ['Bibliothèque', 'Bonsoir', 'Continue learning', 'Your French, in motion', 'Classe Français A1-1', 'Suite A1', 'Library', 'Lent'].filter(x => t.includes(x)); });
  check('no stale Atelier parts on screen (header, tabs)', stale.length === 0, stale.join(','));
  await shot('v6-01-parcours');
  await page.click('#settings-button');
  await page.waitForSelector('#settings-sheet');
  check('Réglages sheet: theme, slow voice, speaking, export/import, credits', await page.locator('[data-theme-choice]').count() === 3 && await page.locator('#set-slow').count() === 1 && await page.locator('#set-speaking').count() === 1 && await page.locator('#settings-export').count() === 1 && await page.locator('#settings-import').count() === 1 && await page.locator('#settings-credits').count() === 1);
  check('Réglages: lesson pace presets, new/review slider, notification controls', await page.locator('[data-pace="balanced"]').count() === 1 && await page.locator('#settings-new-share').count() === 1 && await page.locator('#settings-notify-enable').count() === 1 && await page.locator('#settings-notify-test').count() === 1 && await page.locator('#settings-notify-time').count() === 1);
  const slow0 = await page.evaluate(() => Boolean(JSON.parse(localStorage.getItem('lpf-course-settings') || '{}').slow));
  await page.click('#set-slow');
  check('slow voice saved to the course settings', await page.evaluate(() => Boolean(JSON.parse(localStorage.getItem('lpf-course-settings') || '{}').slow)) === !slow0);
  await page.click('#set-slow');
  await page.click('#settings-credits summary');
  await shot('v6-02-reglages');
  await page.click('[data-theme-choice="dark"]');
  check('theme switch from Réglages', await page.evaluate(() => document.documentElement.dataset.theme) === 'dark');
  await shot('v6-03-reglages-dark');
  await page.click('[data-theme-choice="light"]');
  await page.click('#settings-close');
  await tab('apprendre');
  await page.waitForSelector('#learn-chapters [data-chapter]');
  check('Apprendre lists 36 chapters in path order', await page.locator('#learn-chapters [data-chapter]').count() === 36);
  await shot('v6-04-apprendre');
  await page.click('[data-open-chapter="1"]');
  await page.waitForSelector('#lv-stepper');
  check('stepper with top progress bar, Retour and Continuer', await page.locator('.lv-bar').count() === 1 && await page.locator('#lv-back').isDisabled() && await page.locator('#lv-next').isVisible());
  await shot('v6-05-learn-teach');
  let qFound = false;
  for (let k = 0; k < 40; k++) { if (await page.locator('[data-step="q"][data-qtype="choice"]').count()) { qFound = true; break; } await page.click('#lv-next'); }
  check('questions come right after the teaching cards', qFound);
  const before = await page.textContent('.lv-counter');
  const wrongBtn = page.locator('.lv-option:not([data-correct])').first();
  if (await wrongBtn.count()) await wrongBtn.click(); else await page.locator('.lv-option').first().click();
  check('instant feedback with the answer and a why', await page.locator('.lv-feedback .lv-why').count() === 1);
  check('no score, hearts or XP in Apprendre', await page.evaluate(() => !/\bXP\b|❤|score|\bpoints?\b/i.test(document.querySelector('#lv-stepper').innerText)));
  await shot('v6-06-learn-feedback');
  await page.click('#lv-next');
  await page.click('#lv-back');
  check('Retour goes back one step', (await page.textContent('.lv-counter')) === before, before);
  await page.click('.lv-close');
  await page.click('[data-open-chapter="1"]');
  check('chapter resumes where it was left', (await page.textContent('.lv-counter')) === before, before);
  await page.click('.lv-close');
  await page.click('[data-open-chapter="6"]');
  let clock = false;
  for (let k = 0; k < 40; k++) { if (await page.locator('[data-step="clock"]').count()) { clock = true; break; } await page.click('#lv-next'); }
  check('chapter 6 teaches with a clock visual', clock);
  if (clock) await shot('v6-07-learn-clock');
  await page.click('.lv-close');
  await tab('mots');
  await page.waitForSelector('#mots-search');
  await page.fill('#mots-search', 'vais');
  const found = await page.waitForSelector('#mots-results [data-word="aller"]', { timeout: 5000 }).then(() => true).catch(() => false);
  check('dictionary finds the lemma from a conjugated form', found);
  if (found) await page.click('#mots-results [data-word="aller"]');
  await page.waitForSelector('.v6-entry');
  const entry = await page.textContent('.v6-entry');
  check('entry: IPA, English gloss, A1 examples, speak-it practice', /\/a\.le\//.test(entry) && /to go/.test(entry) && await page.locator('.v6-entry .lv-list li').count() >= 1 && await page.locator('#mots-speak').count() === 1, entry.slice(0, 100));
  await shot('v6-08-mots-entry');
  const deckBefore = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-deck-v1') || '{}')).length);
  if (await page.locator('#mots-add:not([disabled])').count()) await page.click('#mots-add');
  const deckAfter = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-deck-v1') || '{}')).length);
  check('lesson words fill the deck automatically; Ajouter au paquet adds', deckBefore >= 4 && deckAfter >= deckBefore, deckBefore + ' → ' + deckAfter);
  await tab('mots');
  await page.click('#mots-review');
  await page.waitForSelector('#lpf-session');
  const sdeck = await playSession({ shotFirst: 'v6-09-deck-review' });
  check('deck review runs tap-only through the course engine', sdeck.answered >= 4 && [...sdeck.types].every(t => ['pick-meaning', 'listen-pick', 'pick-french'].includes(t)), sdeck.answered + ' ' + [...sdeck.types].join(','));
  check('deck answers saved as word:* memory in lpf-srs-v2', await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-srs-v2') || '{}')).filter(k => k.startsWith('word:')).length) >= 4);
  if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay'); else if (await page.locator('#lpf-back').count()) await page.click('#lpf-back'); else if (await page.locator('.lpf-close').count()) await page.click('.lpf-close');
  await home();
  await tab('progres');
  await page.waitForSelector('#progres-words', { timeout: 8000 });
  const prog = await page.textContent('#view-progres');
  check('Progrès: real path, memory, Apprendre and frequency coverage; no old plots', /Leçons terminées/.test(prog) && /Top 100/.test(prog) && /Chapitres du guide/.test(prog) && !/Corpus|EDA|heatmap|Inventaire|5 000 mots|Your French/i.test(prog));
  await shot('v6-10-progres');
  await tab('defis');
  await shot('v6-11-defis');
  // 7. v7: Écouter (human audio, segment player) and Lire (paragraph by paragraph)
  await tab('ecouter');
  await page.waitForSelector('[data-open-set]');
  check('five tabs, every label fully visible at 390 px', (await page.$$eval('#tabbar [data-tab]', bs => bs.map(b => b.dataset.tab))).join('|') === 'accueil|pratique|reels|mots|moi' && await page.evaluate(() => [...document.querySelectorAll('#tabbar .v6-tab span:last-child')].every(s => s.scrollWidth <= s.clientWidth + 1 && s.getBoundingClientRect().width > 12)));
  await page.goto(BASE + '#reels', { waitUntil: 'networkidle' });
  await page.waitForSelector('#reels-home');
  check('reels home opens from the hash route', await page.locator('.reels-poster').count() >= 30);
  await page.goto(BASE + '#accueil', { waitUntil: 'networkidle' });
  await page.waitForSelector('#lpf-home');
  await tab('classe');
  await page.waitForSelector('#classe-home');
  check('Classe lists 20 weeks and highlights the latest body/health week', await page.locator('[data-week]').count() === 20 && await page.locator('[data-week="w19"]').count() === 1);
  await page.click('[data-week="w19"]');
  await page.waitForSelector('#classe-week');
  check('week 19 shows vocabulary, grammar and the Dec 24 assessment', /Vocabulaire/.test(await page.textContent('#classe-week')) && await page.locator('[data-sheet="c9"]').count() === 1);
  await page.click('#classe-back');
  await tab('ecouter');
  await page.waitForSelector('[data-open-set]');
  check('Écouter: human-audio sets, Duolingo only as a link to the source (no embed)', await page.locator('[data-open-set]').count() >= 2 && await page.locator('#ecouter-duolingo a[href="https://podcast.duolingo.com/french"]').count() === 1 && await page.evaluate(() => !document.querySelector('#view-ecouter iframe') && !/libsyn/i.test(document.body.innerHTML)));
  await shot('v7-01-ecouter');
  await page.locator('[data-open-set]').first().click();
  await page.waitForSelector('.v7-seg');
  check('player: play, replay, 0.5× / 1× / 2×', await page.locator('#v7-play').count() === 1 && await page.locator('#v7-replay').count() === 1 && await page.locator('.v7-speeds [data-speed]').count() === 3);
  await page.click('[data-speed="2"]');
  check('speed choice is applied and remembered', await page.getAttribute('[data-speed="2"]', 'aria-pressed') === 'true' && await page.evaluate(() => localStorage.getItem('lpf-listen-rate')) === '2');
  await page.click('#v7-play');
  const paused = await page.waitForFunction(() => /Pause automatique/.test(document.querySelector('#v7-status')?.textContent || ''), null, { timeout: 15000 }).then(() => true).catch(() => false);
  check('segment plays and pauses by itself at its end; Rejouer enabled', paused && !(await page.locator('#v7-replay').isDisabled()), await page.textContent('#v7-status'));
  await shot('v7-02-player');
  await answerV7('.v7-seg', true);
  check('a wrong answer shows feedback and puts the segment in the mistake queue (lpf-srs-v2 seg:*)', await page.locator('.v7-seg .lv-feedback.ko').count() === 1 && await page.evaluate(() => Object.entries(JSON.parse(localStorage.getItem('lpf-srs-v2') || '{}')).some(([k, r]) => k.startsWith('seg:') && r.state === 'relearning')));
  check('transcript appears after the segment with every word tappable', await page.locator('.v7-transcript .v7-w').count() >= 3);
  await shot('v7-03-transcript');
  const deck0 = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-deck-v1') || '{}')).length);
  const w0 = page.locator('.v7-transcript .v7-w').first();
  await w0.click();
  await page.waitForSelector('#v7-word-sheet');
  const sheetText = await page.textContent('#v7-word-sheet');
  check('word sheet: meaning from the dictionary, YouGlish opens in a new tab', !/Pas dans le dictionnaire/.test(sheetText) && await page.getAttribute('#v7-youglish', 'target') === '_blank', sheetText.slice(0, 80));
  await shot('v7-04-word-sheet');
  await page.click('#v7-word-close');
  let auto = false;
  for (const b of await page.locator('.v7-transcript .v7-w').all()) { await b.click(); await page.waitForSelector('#v7-word-sheet'); const canAdd = await page.locator('#v7-add').count() && !(await page.locator('#v7-add').isDisabled()); await page.click('#v7-word-close'); if (canAdd) { await b.click(); await page.waitForSelector('#v7-word-sheet'); await page.click('#v7-word-close'); auto = true; break; } }
  const deck1 = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lpf-deck-v1') || '{}')).length);
  check('a word looked up twice joins the flashcard deck', auto && deck1 > deck0, deck0 + ' → ' + deck1);
  await page.click('#lv-next');
  await page.waitForFunction(() => /^2 \//.test(document.querySelector('.lv-counter')?.textContent || ''));
  await answerV7('.v7-seg', false);
  check('right answer: green feedback, then Continuer', await page.locator('.v7-seg .lv-feedback.ok').count() === 1);
  await page.click('.lv-close');
  await page.waitForSelector('#ecouter-review');
  check('missed segments come back under « À réécouter »', /À réécouter \(1\)/.test(await page.textContent('#ecouter-review')));
  for (const t of [2, 3]) {
    await page.click('#ecouter-tier [data-tier="' + t + '"]');
    await page.locator('[data-open-set]').first().click(); await page.waitForSelector('.v7-seg .v7-q');
    const qt = await page.getAttribute('.v7-seg .v7-q', 'data-qtype');
    check('difficulty tier ' + t + ' asks a tier-' + t + ' question type', t === 2 ? ['gap', 'match'].includes(qt) : ['order', 'heard'].includes(qt), qt);
    await shot('v7-05-tier' + t);
    await answerV7('.v7-seg', false);
    await page.click('.lv-close'); await page.waitForSelector('[data-open-set]');
  }
  await page.click('#ecouter-tier [data-tier="1"]');
  await tab('lire');
  await page.waitForSelector('[data-story-card="lire"] [data-story-open="lire-1"]');
  check('Lire and Écouter share one story, chapter by chapter', await page.locator('[data-story-card="lire"] .v7-chapter').count() >= 2 && /Petit Chaperon rouge/.test(await page.textContent('[data-story-card="lire"]')));
  await shot('v7-06-lire');
  await page.click('[data-story-open="lire-1"]');
  await page.waitForSelector('.v7-para');
  check('Lire: paragraph first with no dictionary, questions below, Continuer locked', await page.getAttribute('.v7-para', 'data-phase') === 'read' && await page.locator('.v7-para .v7-w').count() === 0 && await page.locator('.v7-reading .v7-q').count() >= 1 && await page.locator('#lv-next').isDisabled());
  await shot('v7-07-lire-read');
  await answerV7('.v7-reading', false);
  check('after the questions: same paragraph with tappable words, then the next paragraph', await page.getAttribute('.v7-para', 'data-phase') === 'words' && await page.locator('.v7-para .v7-w').count() > 10 && !(await page.locator('#lv-next').isDisabled()));
  await shot('v7-08-lire-words');
  await page.click('#lv-next');
  check('next paragraph', /^2 \//.test(await page.textContent('.lv-counter')));
  await page.click('.lv-close');
  await page.waitForSelector('[data-story-card="lire"]');
  check('story progress counts the paragraph read', /📖 Lire \(version simple\)1 \/ 5/.test((await page.textContent('[data-story-card="lire"]')).replace(/\s+/g, '')) || /1 \/ 5/.test(await page.textContent('[data-story-card="lire"] [data-chapter="1"]')));
  await page.click('[data-story-other="ecouter-1"]');
  await page.waitForSelector('.v7-seg', { timeout: 8000 });
  check('« Puis l’écouter » opens chapter 1 of the real recording in Écouter', (await page.getAttribute('#lv-stepper', 'data-set')) === 'story-chaperon-1' && await page.locator('#v7-play').count() === 1);
  await shot('v7-08b-story-listen');
  await page.click('.lv-close');
  await tab('lire');
  await page.click('#lire-credits');
  await page.waitForSelector('#v7-credits');
  const cred = await page.textContent('#v7-credits');
  check('credits and licences screen lists voices, licences and texts', /CC BY-SA 4\.0/.test(cred) && /Tatoeba/.test(cred) && /Perrault/.test(cred) && /Vikidia/.test(cred));
  await shot('v7-09-credits');
  await page.click('#v7-credits-close');
  const sw = await page.evaluate(async () => { if (!('serviceWorker' in navigator)) return 'none'; const reg = await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(() => r(null), 8000))]); return reg ? 'ready' : 'timeout'; });
  check('service worker registers (PWA)', sw === 'ready', sw);
  const fresh = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await fresh.addInitScript(() => { try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('lpf-note-v4', '1'); } catch { /* ignore */ } });
  const listenPage = await fresh.newPage();
  await listenPage.goto(BASE + '#ecouter', { waitUntil: 'networkidle' });
  await listenPage.waitForSelector('[data-open-set="tat-a1-1"]');
  const streakBefore = await listenPage.evaluate(() => window.__lpfEngage.snapshot().streak);
  await listenPage.click('[data-open-set="tat-a1-1"]');
  await listenPage.waitForSelector('.v7-seg');
  await listenPage.click('[data-speed="2"]');
  for (let n = 0; n < 12; n += 1) {
    if (/Terminer|Finish/.test(await listenPage.textContent('#lv-next') || '')) break;
    await listenPage.click('#v7-play');
    await listenPage.waitForFunction(() => /Pause automatique|Auto-pause/.test(document.querySelector('#v7-status')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
    for (const q of await listenPage.locator('.v7-seg .v7-q').all()) {
      const qt = await q.getAttribute('data-qtype');
      if (['choose', 'heard', 'meaning', 'reply', 'gist', 'tfng'].includes(qt)) await q.locator('.lv-option[data-correct]').first().click();
      else if (qt === 'gap') await q.locator('.v6-chip[data-correct]').first().click();
      else if (qt === 'order') { const c = await q.locator('.v7-piece').count(); for (let i = 0; i < c; i++) await q.locator('.v7-piece[data-piece="' + i + '"]').click(); }
      else if (qt === 'match') { const c = await q.locator('.v7-col').first().locator('.v7-m').count(); for (let i = 0; i < c; i++) { await q.locator('.v7-col').nth(0).locator('[data-pair="' + i + '"]').click(); await q.locator('.v7-col').nth(1).locator('[data-pair="' + i + '"]').click(); } }
    }
    await listenPage.click('#lv-next');
    await sleep(200);
  }
  if (/Terminer|Finish/.test(await listenPage.textContent('#lv-next') || '')) await listenPage.click('#lv-next');
  await listenPage.waitForSelector('[data-open-set="tat-a1-1"]');
  await listenPage.waitForSelector('#engage-celebrate', { timeout: 5000 }).catch(() => {});
  check('celebration screen after a finished listening set', await listenPage.locator('#engage-celebrate').count() === 1);
  await listenPage.screenshot({ path: join(shots, 'step6-celebration.png') });
  if (await listenPage.locator('#engage-cele-close').count()) await listenPage.click('#engage-cele-close');
  const streakAfter = await listenPage.evaluate(() => window.__lpfEngage.snapshot().streak);
  check('one Écouter set raises the streak', streakBefore === 0 && streakAfter >= 1, streakBefore + ' → ' + streakAfter);
  await openTab(listenPage, 'progres', sleep);
  await listenPage.waitForSelector('#engage-calendar');
  check('streak calendar is on Progrès', await listenPage.locator('#engage-cal-grid .engage-cal-day').count() === 42);
  await listenPage.screenshot({ path: join(shots, 'step6-calendar.png') });
  await fresh.close();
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


