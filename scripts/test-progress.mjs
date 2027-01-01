/** v6 unit checks: speech, streak, dictionary data, deck builder, Learn data, shell structure, service worker. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pickFrenchVoice } from '../assets/speech.js';
import { parseFrontmatter } from '../assets/content-parser.js';
import { streak } from '../assets/v6/progres.js';
import { search, deckExercises } from '../assets/v6/mots.js';
import { stepsFor } from '../assets/v6/learn.js';
import { COURSE } from '../assets/course/content.js';

let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log('✓ ' + name); };

test('French voice preferred, never English', () => {
  const v = pickFrenchVoice([{ name: 'Samantha', lang: 'en-US' }, { name: 'Amélie', lang: 'fr-CA' }, { name: 'Thomas', lang: 'fr-FR' }]);
  assert.equal(v.name, 'Thomas');
  assert.equal(pickFrenchVoice([{ name: 'Samantha', lang: 'en-US' }]), null);
});
test('frontmatter parser still works for the content build', () => {
  const r = parseFrontmatter('---\ntitle: Test\n---\nBody');
  assert.equal((r.data || r.frontmatter || r.meta || r).title || r.attributes?.title, 'Test');
});
test('streak counts consecutive days ending today or yesterday', () => {
  const today = new Date(2026, 11, 13);
  assert.equal(streak({ '2026-12-13': 2, '2026-12-12': 1, '2026-12-10': 1 }, today), 2);
  assert.equal(streak({ '2026-12-12': 1, '2026-12-11': { count: 3 } }, today), 2);
  assert.equal(streak({}, today), 0);
});

const D = JSON.parse(fs.readFileSync('assets/data/dict.json', 'utf8'));
test('dictionary: sources and licences declared', () => {
  assert.ok(D.meta.sources.length >= 3);
  D.meta.sources.forEach(s => assert.equal(s.licence, 'CC BY-SA 4.0'));
});
test('dictionary: entries well formed, IPA never empty or invented', () => {
  const words = Object.entries(D.words);
  assert.ok(words.length > 900, 'enough headwords');
  words.forEach(([w, e]) => {
    assert.ok(e.p, w + ' has a part of speech');
    if ('ipa' in e) assert.ok(typeof e.ipa === 'string' && e.ipa.trim() && !/[{}|]/.test(e.ipa), w + ' ipa clean');
    if (e.g) assert.ok(e.g === 'm' || e.g === 'f');
    (e.syn || []).forEach(s => assert.notEqual(s, w));
    (e.ex || []).forEach(([fr, en]) => assert.ok(fr && en));
  });
});
test('frequency list: content words only, no stop words', () => {
  const STOP = ['de', 'le', 'la', 'les', 'et', 'je', 'tu', 'il', 'que', 'qui', 'ne', 'pas', 'un', 'une', 'à', 'en', 'ce', 'ça', 'on', 'nous', 'vous', 'mais', 'ou', 'pour', 'dans', 'sur', 'avec', 'quoi', 'pourquoi', 'oui', 'non', 'est-ce que'];
  assert.equal(D.freq.length, 1000);
  STOP.forEach(s => assert.ok(!D.freq.includes(s), s + ' must not be in the frequency list'));
  D.freq.forEach(l => assert.ok(['nom', 'verbe', 'adjectif', 'adverbe'].includes(D.words[l]?.p), l + ' is a content word'));
  assert.deepEqual(D.freq.slice(0, 3), ['être', 'aller', 'faire']);
});
test('search: forms, accents, English', () => {
  assert.equal(search('vais', D)[0], 'aller');
  assert.equal(search('maison', D)[0], 'maison');
  assert.ok(search('house', D).includes('maison'));
  assert.ok(search('etre', D).includes('être'));
});
test('deck review: tap-only, one correct answer, unique options, word:* memory keys', () => {
  const deck = Object.fromEntries(['maison', 'aller', 'parler', 'heure', 'train', 'temps', 'faire'].map(w => [w, { at: 1 }]));
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const list = deckExercises(D, deck, {}, Date.now(), rnd);
  assert.ok(list.length >= 6);
  list.forEach(ex => {
    assert.ok(['pick-meaning', 'listen-pick', 'pick-french'].includes(ex.type));
    assert.ok(ex.drillKey.startsWith('word:'));
    assert.equal(ex.options.filter(o => o.correct).length, 1);
    assert.equal(new Set(ex.options.map(o => o.text)).size, ex.options.length);
  });
});

const L = JSON.parse(fs.readFileSync('assets/data/learn.json', 'utf8'));
test('Learn: same chaptering as the path, whole guide covered', () => {
  assert.equal(L.chapters.length, 36);
  COURSE.units.forEach((u, i) => assert.equal(L.chapters[i].title, u.title));
  const units = new Set(L.chapters.flatMap(c => c.guide.map(g => +g.match(/Unité (\d+)/)[1])));
  for (let n = 0; n <= 21; n++) assert.ok(units.has(n), 'guide unit ' + n + ' taught');
});
test('Learn: practice is answerable, images exist, no Édito text', () => {
  const raw = JSON.stringify(L);
  assert.ok(!/Édito|Edito/.test(raw));
  let q = 0;
  L.chapters.forEach(c => c.parts.forEach(p => {
    p.practice.forEach(x => {
      q++;
      if (x.type === 'choice') { assert.ok(x.options.includes(x.a), p.id + ' answer offered'); assert.equal(new Set(x.options).size, x.options.length, p.id + ' unique options'); }
      if (x.type === 'order') assert.ok(x.pieces.length >= 3);
    });
    const walk = (bs) => bs.forEach(b => { if (b.t === 'img') assert.ok(fs.existsSync(b.src), b.src); if (b.t === 'icons') b.cells.forEach(c => assert.ok(fs.existsSync(c.src), c.src)); if (b.t === 'tip') walk(b.body); });
    walk(p.blocks);
  }));
  assert.ok(q > 300);
});
test('Learn: every chapter has teaching then questions and an end step', () => {
  L.chapters.forEach(c => {
    const steps = stepsFor(c);
    assert.equal(steps[steps.length - 1].kind, 'end');
    assert.equal(steps[0].kind, 'teach');
    assert.ok(steps.some(s => s.kind === 'q'), 'chapter ' + c.n + ' has questions');
  });
  assert.ok(stepsFor(L.chapters[5]).some(s => s.kind === 'clock'));
  assert.ok(stepsFor(L.chapters[6]).some(s => s.kind === 'calendar'));
});
test('shell: five tabs, settings gear, no stale Atelier parts', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.deepEqual([...html.matchAll(/data-tab="(\w+)"/g)].map(m => m[1]), ['accueil', 'pratique', 'reels', 'mots', 'moi']);
  assert.ok(html.includes('id="settings-button"'));
  assert.ok(html.includes('id="view-reels"'));
  assert.ok(html.includes('assets/ui/tokens.css'));
  assert.ok(html.includes('assets/ui/glass.css'));
  ['library-button', 'slow-speech', 'ios-tabbar', 'dashboard-view', 'library-panel', 'Bibliothèque', 'Révision', 'jszip', 'styles.css'].forEach(s => assert.ok(!html.includes(s), s + ' removed'));
});
test('service worker v50 precaches design tokens, engagement files, visual media, reels, Anki import, CEFR packs, exam track, class sync, book decks, and only files that exist', () => {
  const sw = fs.readFileSync('assets/sw.js', 'utf8');
  assert.ok(sw.includes("'atelier-francais-v50'"));
  assert.ok(sw.includes('assets/reels/settings.js'));
  assert.ok(sw.includes('assets/mots/book-decks.js'));
  assert.ok(sw.includes('assets/mots/link-ui.js'));
  assert.ok(sw.includes('assets/data/exam-sets.json'));
  assert.ok(sw.includes('assets/course/edito-sync.js'));
  assert.ok(sw.includes('assets/course/books.js'));
  assert.ok(sw.includes('assets/reels/practice.js'));
  assert.ok(sw.includes('assets/data/unit-lemmas.json'));
  assert.ok(sw.includes('assets/data/cefr-packs.json'));
  assert.ok(sw.includes('assets/mots/import-ui.js'));
  assert.ok(sw.includes('assets/vendor/sqljs/sql-wasm.wasm'));
  assert.ok(sw.includes('assets/data/reels-posters.json'));
  assert.ok(sw.includes('assets/engage/index.js'));
  assert.ok(sw.includes('assets/engage/streak.js'));
  assert.ok(sw.includes('assets/media/map.json'));
  assert.ok(sw.includes('assets/reels/expand.js'));
  assert.ok(sw.includes('assets/reels/tcf.js'));
  assert.ok(sw.includes('assets/data/tcf.json'));
  assert.ok(sw.includes('assets/reels/reels.js'));
  assert.ok(sw.includes('assets/data/reels.json'));
  assert.ok(sw.includes('assets/i18n.js'));
  assert.ok(sw.includes('assets/i18n/fr.json'));
  assert.ok(sw.includes('assets/i18n/en.json'));
  assert.ok(sw.includes('assets/ui/tokens.css'));
  assert.ok(sw.includes('assets/ui/glass.css'));
  assert.ok(sw.includes('assets/ui/components.css'));
  assert.ok(sw.includes('assets/course/speech-check.js'));
  assert.ok(sw.includes('assets/course/speech-session.js'));
  assert.ok(sw.includes('assets/course/class-homework.js'));
  assert.ok(sw.includes('assets/notify.js'));
  assert.ok(sw.includes('periodicsync'));
  assert.ok(sw.includes("addEventListener('push'"));
  const list = [...sw.match(/PRECACHE_URLS = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]).filter(u => u !== './');
  list.forEach(u => assert.ok(fs.existsSync(u), u + ' exists'));
});
console.log(passed + ' checks passed');
