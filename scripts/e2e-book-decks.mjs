#!/usr/bin/env node
/** Book-linked Anki screenshots at 390×844, using synthetic on-device decks only. */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shots = process.argv[2] || join(root, 'docs/screenshots/book-decks');
mkdirSync(shots, { recursive: true });
const PORT = process.env.E2E_PORT || '8787';
const BASE = 'http://localhost:' + PORT + '/French/';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: Boolean(ok), detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const server = spawn(process.execPath, [join(root, 'scripts/serve.mjs')], { env: { ...process.env, PORT }, stdio: 'ignore' });

const synthetic = {
  imports: {
    'imp-synth': { id: 'imp-synth', name: 'Vocabulaire progressif débutant A1', level: 'A1', count: 6, at: 1 }
  },
  links: {
    version: 1,
    currentBookId: 'vocab-deb',
    links: {
      'imp-synth': {
        bookIds: ['vocab-deb'], suggestedBookId: 'vocab-deb', confirmed: true,
        editoLevel: '', editoUnit: null, chapterFrom: null, chapterTo: null
      }
    }
  },
  deck: {
    pain: { at: 1, src: 'import', importId: 'imp-synth', deck: 'Vocabulaire progressif débutant A1', ankiDeck: 'Vocab::Unité 1', front: 'le pain', back: 'bread', tags: ['Unité 1'] },
    lait: { at: 1, src: 'import', importId: 'imp-synth', deck: 'Vocabulaire progressif débutant A1', ankiDeck: 'Vocab::Unité 1', front: 'le lait', back: 'milk', tags: ['Unité 1'] },
    eau: { at: 1, src: 'import', importId: 'imp-synth', deck: 'Vocabulaire progressif débutant A1', ankiDeck: 'Vocab::Unité 2', front: 'l’eau', back: 'water', tags: ['Unité 2'] },
    cafe: { at: 1, src: 'import', importId: 'imp-synth', deck: 'Vocabulaire progressif débutant A1', ankiDeck: 'Vocab::Unité 2', front: 'le café', back: 'coffee', tags: ['Unité 2'] },
    the: { at: 1, src: 'import', importId: 'imp-synth', deck: 'Vocabulaire progressif débutant A1', ankiDeck: 'Vocab::Unité 2', front: 'le thé', back: 'tea', tags: ['Unité 2'] },
    sucre: { at: 1, src: 'import', importId: 'imp-synth', deck: 'Vocabulaire progressif débutant A1', ankiDeck: 'Vocab::Unité 3', front: 'le sucre', back: 'sugar', tags: ['Unité 3'] }
  },
  srs: {
    'word:pain': { box: 0, due: 1, seen: 0, state: 'new' },
    'word:lait': { box: 0, due: 1, seen: 0, state: 'new' },
    'word:eau': { box: 1, due: 1, seen: 1, state: 'learning' },
    'word:cafe': { box: 2, due: Date.now() + 86400000, seen: 2, state: 'review' },
    'word:the': { box: 0, due: 1, seen: 0, state: 'new' },
    'word:sucre': { box: 2, due: Date.now() + 86400000, seen: 2, state: 'review' }
  }
};

async function runEngine(name, launcher) {
  for (const theme of ['light', 'dark']) {
    let browser;
    try { browser = await launcher.launch(); }
    catch (e) { check(name + ' launch', false, e.message.split('\n')[0]); return; }
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme, serviceWorkers: 'block' });
    await context.addInitScript(({ theme, synthetic }) => {
      try {
        localStorage.setItem('lpf-test', '1');
        localStorage.setItem('atelier-theme', theme);
        localStorage.setItem('lpf-imported-decks-v1', JSON.stringify(synthetic.imports));
        localStorage.setItem('lpf-book-decks-v1', JSON.stringify(synthetic.links));
        localStorage.setItem('lpf-deck-v1', JSON.stringify(synthetic.deck));
        localStorage.setItem('lpf-srs-v2', JSON.stringify(synthetic.srs));
      } catch { /* ignore */ }
    }, { theme, synthetic });
    const page = await context.newPage();
    await page.goto(BASE + '#classe', { waitUntil: 'networkidle' });
    await page.waitForSelector('#book-practice', { timeout: 15000 });
    const practice = await page.locator('#book-practice').innerText();
    check(name + ' ' + theme + ' current book practice', /Anki|Cartes/i.test(practice) && /due|revoir/i.test(practice), practice.slice(0, 90));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-practice.png') });
    await page.locator('#book-card-vocab-deb').evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo(0, Math.max(0, top));
    });
    const book = await page.locator('#book-card-vocab-deb').innerText();
    check(name + ' ' + theme + ' book anki section', /cartes anki|anki cards/i.test(book) && /Vocabulaire progressif/.test(book), book.slice(0, 120));
    await page.screenshot({ path: join(shots, name + '-' + theme + '-livres.png') });
    await page.goto(BASE + '#mots', { waitUntil: 'networkidle' });
    await page.waitForSelector('#mots-import-btn', { timeout: 15000 });
    await page.setInputFiles('#mots-import-file', join(root, 'fixtures/tiny-french.apkg'));
    await page.waitForSelector('#mots-import-confirm', { timeout: 15000 });
    await page.click('#mots-import-confirm');
    await page.waitForSelector('#book-link-form', { timeout: 10000 });
    const link = await page.locator('#book-link-form').innerText();
    check(name + ' ' + theme + ' link form after import', /Mes livres|Link this deck/.test(link), link.slice(0, 90));
    await sleep(4200);
    await page.locator('#book-link-form').evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo(0, Math.max(0, top));
    });
    await page.screenshot({ path: join(shots, name + '-' + theme + '-link.png') });
    await page.locator('#mots-imported-list').evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo(0, Math.max(0, top));
    });
    await page.screenshot({ path: join(shots, name + '-' + theme + '-mots.png') });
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
