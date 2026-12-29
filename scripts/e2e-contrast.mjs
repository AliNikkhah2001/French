#!/usr/bin/env node
/**
 * Theme contrast e2e (Chrome, 390×844). Emulates light and dark (system setting and the in-app toggle),
 * walks every app view and every course screen/question type, and fails when any visible text element
 * is below WCAG AA (4.5:1, or 3:1 for large text) against its effective background.
 * Usage: node scripts/e2e-contrast.mjs [screenshotDir]   (E2E_SHOTS=0 to skip screenshots)
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { contrastScan } from './contrast-lib.mjs';
import { openTab } from './e2e-tabs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'shots-contrast');
const takeShots = process.env.E2E_SHOTS !== '0';
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8766';
const BASE = 'http://localhost:' + PORT + '/French/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SCENARIOS = [
  { name: 'light', scheme: 'light', saved: null, full: true },
  { name: 'dark', scheme: 'dark', saved: null, full: true },
  { name: 'light-system-dark-app', scheme: 'light', saved: 'dark', full: false },
  { name: 'dark-system-light-app', scheme: 'dark', saved: 'light', full: false }
];
const TYPES = ['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'pic-choice', 'pic-match', 'scene', 'match', 'build', 'listen-build', 'gap', 'reply', 'reply-listen', 'choose', 'sort', 'spell', 'keypad', 'minimal', 'conj', 'speak', 'story-read', 'story-q', 'teach', 'fix', 'clock', 'calendar'];

const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });
let browser;
const failures = new Map();
let scans = 0; let elements = 0; const labelsSeen = [];
const errors = [];

try {
  for (let i = 0; i < 50; i += 1) { try { const r = await fetch(BASE); if (r.ok) break; } catch { /* not up yet */ } await sleep(150); }
  try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: 'chrome' }); }

  for (const sc of SCENARIOS) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: sc.scheme, serviceWorkers: 'block' });
    await context.addInitScript(({ saved }) => { try { localStorage.setItem('lpf-test', '1'); localStorage.setItem('lpf-note-v4', '1'); if (saved) localStorage.setItem('atelier-theme', saved); } catch { /* ignore */ } }, { saved: sc.saved });
    await context.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '*,*::before,*::after{transition:none !important;animation:none !important}'; document.head.appendChild(st); }); });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(sc.name + ' pageerror: ' + e.message));
    const expectDark = sc.saved ? sc.saved === 'dark' : sc.scheme === 'dark';
    const tag = sc.name;

    const scan = async (label, rootSel = 'body') => {
      const res = await contrastScan(page, rootSel);
      scans += 1; elements += res.checked; labelsSeen.push(tag + ':' + label);
      res.fails.forEach(f => {
        const key = f.sel + '|' + f.fg + '|' + f.bg;
        const prev = failures.get(key);
        if (prev) { prev.count += 1; if (!prev.where.includes(tag + ':' + label) && prev.where.length < 4) prev.where.push(tag + ':' + label); }
        else failures.set(key, { ...f, count: 1, where: [tag + ':' + label] });
      });
      return res;
    };
    const shot = async (name) => { if (takeShots) await page.screenshot({ path: join(shots, tag + '-' + name + '.png') }); };
    const current = () => page.evaluate(() => window.__lpfCurrent ? JSON.parse(JSON.stringify(window.__lpfCurrent)) : null);

    async function answer(ex, wrong) {
      const choiceTypes = ['pick-meaning', 'pick-french', 'listen-pick', 'picture', 'pic-choice', 'scene', 'gap', 'reply', 'reply-listen', 'choose', 'story-q', 'minimal', 'conj', 'shop', 'clock-read'];
      if (choiceTypes.includes(ex.type)) { const k = ex.options.findIndex(o => wrong ? !o.correct : o.correct); await page.click('.lpf-option[data-i="' + k + '"]'); await page.click('.lpf-check'); return 'graded'; }
      if (['build', 'listen-build', 'spell'].includes(ex.type)) {
        const want = wrong ? ex.answer.slice().reverse() : ex.answer;
        for (const token of want) { const tiles = page.locator('.lpf-bank .lpf-tile'); const n = await tiles.count(); for (let i = 0; i < n; i += 1) { if ((await tiles.nth(i).textContent()) === token) { await tiles.nth(i).click(); break; } } }
        await page.click('.lpf-check'); return 'graded';
      }
      if (ex.type === 'match' || ex.type === 'pic-match') { for (const p of ex.pairs) { const left = page.locator('.lpf-col').nth(0).locator('[data-pair="' + p.id + '"]'); const right = page.locator('.lpf-col').nth(1).locator('[data-pair="' + p.id + '"]'); if (await left.isEnabled()) await left.click(); if (await right.isEnabled()) await right.click(); } return 'auto'; }
      if (ex.type === 'sort') { for (let i = 0; i < ex.cards.length; i += 1) await page.click('.lpf-chip[data-card="' + i + '"][data-bucket="' + ex.cards[i].b + '"]'); await page.click('.lpf-check'); return 'graded'; }
      if (ex.type === 'keypad') { for (const ch of ex.answerDigits) await page.click('.lpf-key-btn[data-key="' + ch + '"]'); await page.click('.lpf-check'); return 'graded'; }
      if (ex.type === 'speak') { await page.click('#lpf-not-now'); return 'skipped'; }
      if (ex.type === 'story-read') { for (let i = 0; i < ex.lines.length + 1; i += 1) { if (await page.locator('#lpf-story-next').count()) await page.click('#lpf-story-next'); } return 'neutral'; }
      if (ex.type === 'teach') { await page.click('#lpf-teach-ok'); return 'neutral'; }
      if (ex.type === 'fix') { const tok = wrong ? (ex.bad === 0 ? 1 : 0) : ex.bad; await page.click('.lpf-fix-tok[data-tok="' + tok + '"]'); await page.locator('.lpf-fix-chips .lpf-chip').nth(ex.choices.indexOf(ex.fix)).click(); await page.click('.lpf-check'); return 'graded'; }
      if (ex.type === 'clock') { await page.click('.lpf-clock-row [data-h="' + (wrong ? (ex.answerH % 12) + 1 : ex.answerH) + '"]'); await page.click('.lpf-clock-row [data-m="' + ex.answerM + '"]'); await page.click('.lpf-check'); return 'graded'; }
      if (ex.type === 'calendar') { await page.click('.lpf-cal-day[data-day="' + (wrong ? (ex.answerDay % 27) + 1 : ex.answerDay) + '"]'); await page.click('.lpf-check'); return 'graded'; }
      throw new Error('unknown type ' + ex.type);
    }


    async function answerV7(scope, wrong) {
      for (const q of await page.locator(scope + ' .v7-q').all()) {
        const t = await q.getAttribute('data-qtype');
        if (['choose', 'heard', 'meaning', 'reply', 'gist', 'tfng'].includes(t)) await q.locator(wrong ? '.lv-option:not([data-correct])' : '.lv-option[data-correct]').first().click();
        else if (t === 'gap') await q.locator(wrong ? '.v6-chip:not([data-correct])' : '.v6-chip[data-correct]').first().click();
        else if (t === 'order') { const n = await q.locator('.v7-piece').count(); for (let i = 0; i < n; i++) await q.locator('.v7-piece[data-piece="' + (wrong ? n - 1 - i : i) + '"]').click(); }
        else if (t === 'match') { const n = await q.locator('.v7-col').first().locator('.v7-m').count(); for (let i = 0; i < n; i++) { await q.locator('.v7-col').nth(0).locator('[data-pair="' + i + '"]').click(); await q.locator('.v7-col').nth(1).locator('[data-pair="' + i + '"]').click(); } }
      }
    }
    const home = async () => {
      try { await page.waitForSelector('#lpf-home', { state: 'visible', timeout: 4000 }); }
      catch { const dbg = await page.evaluate(() => ({ hash: location.hash, homeHidden: document.querySelector('#home-view')?.hidden, session: Boolean(document.querySelector('#lpf-session')) })); errors.push(tag + ' home not visible: ' + JSON.stringify(dbg)); await page.evaluate(() => { location.hash = 'view=home'; }); await page.waitForSelector('#lpf-home', { state: 'visible', timeout: 8000 }); }
    };
    const seenTypes = new Set(); const sheets = new Set();
    /** Plays the open session; scans each new question type (and the first of each feedback colour). opts.scanAll scans every step. */
    async function play(opts = {}) {
      let n = 0;
      for (let guard = 0; guard < 60; guard += 1) {
        if (await page.locator('#engage-celebrate').count()) await page.click('#engage-cele-close').catch(() => {});
        if (await page.locator('#lpf-done').count()) break;
        const ex = await current(); if (!ex) break;
        if (ex.type === 'madness') return;
        const first = !seenTypes.has(ex.type);
        if (first || opts.scanAll) { seenTypes.add(ex.type); await scan('q-' + ex.type, '#lpf-session'); if (first && opts.shotTypes?.includes(ex.type)) await shot('q-' + ex.type); }
        const wrong = Boolean(opts.alwaysWrong && ['pick-meaning', 'pick-french', 'listen-pick', 'gap', 'reply', 'choose', 'conj', 'fix', 'clock', 'calendar', 'minimal', 'picture'].includes(ex.type)) || (opts.wrongOnce && n === 1 && ['pick-meaning', 'pick-french', 'listen-pick', 'gap', 'reply'].includes(ex.type));
        const how = await answer(ex, wrong);
        n += 1;
        if (how === 'graded' || how === 'skipped' || how === 'auto') {
          await page.waitForFunction(prev => document.querySelector('.lpf-sheet:not([hidden])') || document.querySelector('#lpf-done') || !window.__lpfCurrent || window.__lpfCurrent.uid !== prev, ex.uid, { timeout: 8000, polling: 50 }).catch(() => {});
          for (const kind of ['ok', 'ko']) { if (!sheets.has(kind) && await page.locator('.lpf-sheet.' + kind + ':not([hidden])').count()) { sheets.add(kind); await scan('sheet-' + kind, '#lpf-session'); await shot('sheet-' + kind); } }
          if (await page.locator('#lpf-next').count() && await page.locator('#lpf-next').isVisible()) await page.click('#lpf-next').catch(() => {});
        }
        await page.waitForFunction(prev => !window.__lpfCurrent || window.__lpfCurrent.uid !== prev || document.querySelector('#lpf-done') || !document.querySelector('#lpf-session'), ex.uid, { timeout: 8000 }).catch(() => {});
        if (opts.max && n >= opts.max) break;
      }
    }
    const leave = async () => {
      if (await page.locator('#lpf-stay').count()) await page.click('#lpf-stay').catch(() => {});
      else if (await page.locator('#lpf-back').count()) await page.click('#lpf-back').catch(() => {});
      else if (await page.locator('.lpf-close').count()) await page.click('.lpf-close').catch(() => {});
      await home();
      await sleep(400);
      if (await page.locator('#engage-celebrate').count()) {
        await scan('engage-celebrate');
        await page.click('#engage-cele-close').catch(() => {});
      }
    };

    // Theme actually applied?
    await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' });
    await page.waitForSelector('#lpf-home');
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    if ((theme === 'dark') !== expectDark) errors.push(tag + ': expected theme ' + (expectDark ? 'dark' : 'light') + ' but data-theme=' + theme);

    // Seed course state: units 1–2 done, a weak concept, a mistake queue.
    await page.evaluate(() => {
      const idx = window.__lpf.index;
      const done = {}; idx.nodes.filter(n => /^u[12]\./.test(n.id)).forEach(n => { done[n.id] = true; });
      localStorage.setItem('lpf-course-v4', JSON.stringify({ done, drills: {}, xp: 120, lessonsFinished: 12 }));
      const st = {}; const known = [...idx.introduced.get('u2.cp')].slice(0, 8);
      known.forEach(id => { st['item:' + id] = { box: 1, due: 0, seen: 3, correct: 1, rts: [], days: [], fmts: [], state: 'relearning', lapses: 2, lapseDates: [Date.now()], streak: 0, fmtStats: {}, lastErr: [], okDays: [], okProd: false, firstSeen: Date.now() }; });
      localStorage.setItem('lpf-srs-v2', JSON.stringify(st));
      const att = []; for (let i = 0; i < 8; i += 1) att.push({ ok: i % 2 === 0 ? false : i > 5, sid: 's' + (i % 3), d: '2027-01-0' + (1 + i % 3) });
      localStorage.setItem('lpf-patterns-v1', JSON.stringify({ 'etre-avoir': { att, state: 'remediate', codes: {}, n: 8, remAt: 4 }, 'elision': { att, state: 'watch', codes: {}, n: 8 } }));
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('#lpf-home');

    // 1. App views
    await scan('home'); await shot('home');
    await page.locator('#lpf-ch-madness').scrollIntoViewIfNeeded().catch(() => {});
    await shot('home-defis');
    // 1b. v6 tabs, dictionary entry, Réglages, Apprendre stepper
    const tabTo = async (t) => { await openTab(page, t, sleep); };
    for (const t of ['defis', 'apprendre', 'ecouter', 'lire', 'mots', 'classe', 'progres', 'reels']) { await tabTo(t); await sleep(400); await scan('tab-' + t); await shot('tab-' + t); }
    await page.waitForSelector('#reels-home');
    await tabTo('classe');
    if (await page.locator('[data-week="w19"]').count()) { await page.click('[data-week="w19"]'); await sleep(300); await scan('classe-week'); await page.click('#classe-back'); }
    await tabTo('defis');
    await page.click('#lpf-hub-open');
    await page.waitForSelector('#lpf-hub-setup');
    await scan('hub-setup', '#lpf-hub-setup');
    await shot('hub-setup');
    await page.click('[data-hub-cat="colors"]');
    await page.click('[data-hub-timer="aggregate"][data-hub-secs="120"]');
    await page.click('#lpf-hub-start');
    await page.waitForSelector('#lpf-session[data-mode="hub"]');
    await scan('hub-q', '#lpf-session');
    const hubEx = await current();
    await answer(hubEx, true);
    await page.waitForSelector('#lpf-wrong-feedback', { timeout: 8000 });
    await scan('hub-wrong', '#lpf-session');
    await shot('hub-wrong');
    await page.click('.lpf-close');
    await page.waitForSelector('#lpf-hub-open');
    await tabTo('mots'); await page.fill('#mots-search', 'heure'); await sleep(300); await scan('mots-results');
    if (await page.locator('#mots-results [data-word="heure"]').count()) { await page.click('#mots-results [data-word="heure"]'); await sleep(300); await scan('mots-entry'); await shot('mots-entry'); }
    await page.click('#settings-button'); await sleep(250); await page.click('#settings-credits summary'); await scan('reglages', '#settings-sheet'); await shot('reglages'); await page.click('#settings-close');
    // 1c. v7: Écouter player (tiers 1–3, feedback, transcript, word sheet), Lire reader, credits
    await tabTo('ecouter'); await page.waitForSelector('[data-open-set]');
    for (const t of [1, 2, 3]) {
      await page.click('#ecouter-tier [data-tier="' + t + '"]'); await sleep(200);
      if (t === 1) { await scan('ecouter-home'); }
      await page.locator('[data-open-set]').first().click(); await page.waitForSelector('.v7-seg .v7-q');
      await scan('ecouter-tier' + t, '#lv-stepper'); if (t === 1) await shot('ecouter-player');
      await answerV7('.v7-seg', t !== 2); await sleep(150);
      await scan('ecouter-fb-t' + t, '#lv-stepper'); if (t === 1) await shot('ecouter-transcript');
      if (t === 1) { await page.locator('.v7-transcript .v7-w').first().click(); await page.waitForSelector('#v7-word-sheet'); await scan('word-sheet', '#v7-word-sheet'); await shot('word-sheet'); await page.click('#v7-word-close'); }
      await page.click('.lv-close'); await page.waitForSelector('[data-open-set]');
    }
    await page.click('#ecouter-tier [data-tier="1"]'); await sleep(200);
    if (await page.locator('#ecouter-review').count()) await scan('ecouter-review');
    await page.click('[data-story-open="ecouter-1"]'); await page.waitForSelector('.v7-seg .v7-q'); await scan('story-listen', '#lv-stepper'); await shot('story-listen'); await answerV7('.v7-seg', false); await sleep(150); await scan('story-transcript', '#lv-stepper'); await page.click('.lv-close'); await page.waitForSelector('[data-story-card="ecouter"]');
    await tabTo('lire'); await page.waitForSelector('[data-open-text]'); await scan('lire-home'); await shot('lire-home');
    for (const id of ['chaperon', 'corbeau']) {
      await page.click(id === 'chaperon' ? '[data-story-open="lire-1"]' : '[data-open-text="' + id + '"]'); await page.waitForSelector('.v7-para');
      await scan('lire-read-' + id, '#lv-stepper'); if (id === 'chaperon') await shot('lire-read');
      await answerV7('.v7-reading', id === 'corbeau'); await sleep(150);
      await scan('lire-words-' + id, '#lv-stepper'); if (id === 'chaperon') await shot('lire-words');
      await page.click('.lv-close'); await page.waitForSelector('[data-open-text]');
    }
    await page.click('#lire-credits'); await page.waitForSelector('#v7-credits'); await scan('credits', '#v7-credits'); await shot('credits'); await page.click('#v7-credits-close');
    const learnSeen = new Set();
    const walkChapter = async (n, maxSteps, stopAt) => {
      await tabTo('apprendre'); await page.waitForSelector('[data-open-chapter="' + n + '"]'); await page.click('[data-open-chapter="' + n + '"]'); await page.waitForSelector('#lv-stepper');
      for (let k = 0; k < maxSteps; k++) {
        const card = page.locator('.lv-card').first();
        const kind = await card.getAttribute('data-step'); const qt = await card.getAttribute('data-qtype');
        const key = kind + (qt ? ':' + qt : '');
        if (!learnSeen.has(key)) { learnSeen.add(key); await scan('learn-' + key, '#lv-stepper'); if (['teach', 'concept', 'clock', 'calendar'].includes(kind)) await shot('learn-' + kind); }
        if (kind === 'q' && qt === 'choice') {
          const wrong = !learnSeen.has('fb-ko');
          const b = wrong ? page.locator('.lv-option:not([data-correct])').first() : page.locator('.lv-option[data-correct]').first();
          if (await b.count()) { await b.click(); const fk = wrong ? 'fb-ko' : 'fb-ok'; if (!learnSeen.has(fk)) { learnSeen.add(fk); await scan('learn-' + fk, '#lv-stepper'); await shot('learn-' + fk); } }
        }
        if (stopAt && kind === stopAt) break;
        await page.click('#lv-next'); await sleep(60);
        if (!(await page.locator('#lv-stepper').count())) break;
      }
      if (await page.locator('#lv-stepper').count()) await page.click('.lv-close');
    };
    await walkChapter(4, sc.full ? 60 : 25);
    await walkChapter(6, 40, 'clock');
    await walkChapter(7, 40, 'calendar');
    await page.goto(BASE + '#parcours', { waitUntil: 'networkidle' }); await page.waitForSelector('#lpf-home', { state: 'visible' });

    // 2. Course: lessons until every question type was seen
    const ids = await page.evaluate(() => window.__lpf.index.nodes.filter(n => n.kind === 'lesson' || n.kind === 'story').map(n => n.id));
    const shotTypes = ['reply', 'pick-meaning', 'build', 'keypad', 'clock', 'calendar', 'teach', 'fix', 'sort', 'story-q', 'match', 'conj'];
    const lessonSet = sc.full ? ids : ['u1.l1', 'u2.l2', 'u5.l1'];
    for (const id of lessonSet) {
      if (sc.full && TYPES.every(t => seenTypes.has(t)) && id > 'u8') break;
      await page.evaluate(nid => window.__lpf.startNode(nid, { force: true }), id);
      await page.waitForSelector('#lpf-session');
      await play({ shotTypes, wrongOnce: true });
      if (!sheets.has('done') && await page.locator('#lpf-done').count()) { sheets.add('done'); await scan('lesson-done', '#lpf-session'); await shot('lesson-done'); }
      await leave();
    }
    if (sc.full) {
      const drillIds = await page.evaluate(() => window.__lpf.index.nodes.filter(n => n.kind === 'drill').map(n => n.id));
      for (const id of drillIds) {
        await page.evaluate(nid => window.__lpf.startNode(nid, { force: true }), id);
        await page.waitForSelector('#lpf-session');
        await play({ max: 4, shotTypes: [] });
        await page.click('.lpf-close').catch(() => {}); await home();
        await sleep(400);
        if (await page.locator('#engage-celebrate').count()) await page.click('#engage-cele-close').catch(() => {});
      }
      const missing = TYPES.filter(t => !seenTypes.has(t));
      if (missing.length) console.log('note [' + tag + '] question types not rendered in this run (covered in other screens or not generated): ' + missing.join(','));
    }

    // 3. Challenge modes
    await page.evaluate(() => window.__lpf.startChallenge('madness')); await page.waitForSelector('#lpf-session[data-mode="madness"]'); await sleep(300);
    await scan('madness', '#lpf-session'); await shot('madness');
    await page.locator('.lpf-madness .lpf-col').nth(0).locator('.lpf-option').first().click();
    await scan('madness-picked', '#lpf-session');
    await page.click('.lpf-close'); await home();

    await page.evaluate(() => window.__lpf.startChallenge('blitz')); await page.waitForSelector('#lpf-session[data-mode="blitz"]');
    await scan('blitz', '#lpf-session'); await shot('blitz'); await page.click('.lpf-close'); await home();

    await page.evaluate(() => window.__lpf.startChallenge('combo', { upto: 'u2.cp' })); await page.waitForSelector('#lpf-session[data-mode="combo"]');
    await scan('combo', '#lpf-session'); await shot('combo');
    seenTypes.clear(); sheets.delete('ko');
    await play({ alwaysWrong: true, scanAll: false });
    if (await page.locator('#lpf-done').count()) { await scan('combo-done', '#lpf-session'); await shot('combo-done'); }
    await leave();

    await page.evaluate(() => window.__lpf.startChallenge('fix', { upto: 'u4.l7', seed: 3 })); await page.waitForSelector('#lpf-session[data-mode="fix"]');
    const fx = await current(); await page.click('.lpf-fix-tok[data-tok="' + fx.bad + '"]');
    await scan('fix-picked', '#lpf-session'); await shot('fix'); await page.click('.lpf-close'); await home();

    await page.evaluate(() => window.__lpf.startNode('u2.cp', { force: true })); await page.waitForSelector('#lpf-session[data-mode="checkpoint"]');
    await scan('boss', '#lpf-session'); await shot('boss');
    seenTypes.clear();
    await play({ alwaysWrong: true });
    if (await page.locator('#lpf-done').count()) { await scan('boss-failed', '#lpf-session'); await shot('boss-failed'); }
    await leave();

    await page.evaluate(() => window.__lpf.startMini('etre-avoir', { upto: 'u4.cp' })); await page.waitForSelector('#lpf-teach-ok');
    await scan('mini-card', '#lpf-session'); await shot('mini-card'); await page.click('#lpf-teach-ok'); await sleep(200); await scan('mini-first-question', '#lpf-session');
    await page.click('.lpf-close'); await home();

    await page.evaluate(() => window.__lpf.startDaily(5)); await page.waitForSelector('#lpf-session[data-mode="drill"]');
    await scan('drill', '#lpf-session'); await shot('drill'); await page.click('.lpf-close'); await home();
    await context.close();
  }
} catch (error) {
  errors.push('e2e run: ' + (error.stack || String(error)));
} finally {
  await browser?.close();
  server.kill();
}

const list = [...failures.values()].sort((a, b) => a.ratio - b.ratio);
console.log('Contrast scans: ' + scans + ' screens, ' + elements + ' text elements checked (4 theme scenarios, 390×844).');
list.slice(0, 150).forEach(f => console.log('FAIL ' + f.ratio + ':1 (need ' + f.need + ') ' + f.sel + ' "' + f.text + '" fg rgb(' + f.fg + ') on bg rgb(' + f.bg + ') ×' + f.count + ' in ' + f.where.join(', ') + (f.disabled ? ' [disabled]' : '')));
if (list.length > 150) console.log('… ' + (list.length - 150) + ' more');
errors.forEach(e => console.log('ERROR ' + e));
console.log('\nCONTRAST: ' + (list.length ? list.length + ' distinct failures' : 'all text meets WCAG AA') + (errors.length ? ', ' + errors.length + ' run errors' : ''));
process.exit(list.length || errors.length ? 1 : 0);
