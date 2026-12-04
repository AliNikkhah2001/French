#!/usr/bin/env node
/**
 * Generate Classe Français A1-1 lessons (Sept 13 – Dec 1 2026)
 * from the class guide, topic outline, and unit dialogues.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessonMarkdown } from './classe/format.mjs';
import { partA } from './classe/part-a.mjs';
import { partB } from './classe/part-b.mjs';
import { partC } from './classe/part-c.mjs';
import { partD } from './classe/part-d.mjs';
import { partE } from './classe/part-e.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = join(root, 'content');
const lessons = [...partA, ...partB, ...partC, ...partD, ...partE];

const slugs = new Set();
for (const pack of lessons) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pack.slug)) throw new Error(`Bad slug ${pack.slug}`);
  if (slugs.has(pack.slug)) throw new Error(`Duplicate slug ${pack.slug}`);
  slugs.add(pack.slug);
  if (!pack.exam?.length) throw new Error(`${pack.slug} has no exam`);
  for (const item of pack.exam) {
    if (item.type === 'mc') {
      if (!['A', 'B', 'C', 'D'].includes(item.answer)) throw new Error(`${pack.slug} MC answer ${item.answer}: ${item.question}`);
      if ([item.a, item.b, item.c, item.d].some(option => !String(option || '').trim())) {
        throw new Error(`${pack.slug} MC missing option: ${item.question}`);
      }
    } else if (!String(item.answer || '').trim()) {
      throw new Error(`${pack.slug} empty answer: ${item.question}`);
    }
  }
}

await mkdir(contentRoot, { recursive: true });
for (const pack of lessons) {
  await writeFile(join(contentRoot, `${pack.slug}.md`), lessonMarkdown(pack), 'utf8');
}
console.log(`Generated ${lessons.length} classe lessons:\n- ${lessons.map(pack => pack.slug).join('\n- ')}`);
