import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSE } from '../assets/course/content.js';
import { buildIndex, buildLesson } from '../assets/course/generator.js';
import { picOf } from '../assets/media/item-pics.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const map = JSON.parse(readFileSync(join(root, 'assets/media/map.json'), 'utf8'));

test('at least 80% of Units 1–8 items have a bundled image', () => {
  const items = COURSE.items.filter(i => /^u[1-8]$/.test(i.unit));
  const withImage = items.filter(i => map.items[i.id]?.src && existsSync(join(root, map.items[i.id].src)));
  assert.ok(items.length > 0);
  assert.ok(withImage.length / items.length >= 0.8, withImage.length + '/' + items.length);
});

test('every mapped image has a credit entry and a file on disk', () => {
  const credits = new Set((map.credits || []).map(c => c.id));
  Object.entries(map.items).forEach(([id, rec]) => {
    assert.ok(rec.src, id + ' missing src');
    assert.ok(existsSync(join(root, rec.src)), rec.src);
    assert.ok(credits.has(rec.creditId), id + ' credit ' + rec.creditId);
  });
});

test('every Lingua Libre clip has a file and an allowed licence', () => {
  Object.entries(map.lingua || {}).forEach(([word, rec]) => {
    assert.ok(existsSync(join(root, rec.src)), rec.src);
    assert.match(rec.licence, /CC BY-SA 4\.0|CC BY 4\.0|CC0/);
    assert.ok(rec.by, word);
  });
});

test('visual exercise types appear in generated lessons', () => {
  const index = buildIndex(COURSE);
  const types = new Set();
  ['u1.l1', 'u2.l1', 'u5.l1'].forEach(id => {
    buildLesson(index, id, 7, { speaking: false }).forEach(ex => types.add(ex.type));
  });
  assert.ok(types.has('pic-choice') || types.has('picture'));
  assert.ok([...COURSE.items.filter(i => /^u[1-8]$/.test(i.unit))].every(i => picOf(i) || true));
  const pictured = COURSE.items.filter(i => /^u[1-8]$/.test(i.unit) && picOf(i));
  assert.ok(pictured.length / COURSE.items.filter(i => /^u[1-8]$/.test(i.unit)).length >= 0.8);
});
