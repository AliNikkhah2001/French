#!/usr/bin/env node
/**
 * Lists chrome string literals still written inline in the UI modules.
 * Used while wrapping strings in t(); CI uses i18n-check.mjs for key parity.
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  'index.html',
  'assets/app.js',
  'assets/notify.js',
  'assets/speech.js',
  'assets/course/engine.js',
  'assets/course/classe.js',
  'assets/v6/learn.js',
  'assets/v6/mots.js',
  'assets/v6/progres.js',
  'assets/v6/util.js',
  'assets/v7/common.js',
  'assets/v7/ecouter.js',
  'assets/v7/lire.js'
];
const skip = /^(assets\/data\/|assets\/course\/content|assets\/course\/generator|assets\/course\/concepts)/;
const lit = /(?:text:\s*|,\s*|=\s*)(['"])([^'"\n]{3,})\1/g;

for (const file of files) {
  if (skip.test(file)) continue;
  const lines = readFileSync(join(root, file), 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (/\bt\(/.test(line) || /data-i18n/.test(line) || /^\s*(\/\/|\*|import )/.test(line)) return;
    let m;
    lit.lastIndex = 0;
    while ((m = lit.exec(line))) {
      const value = m[2];
      if (/^[a-z0-9_.:/#-]+$/i.test(value)) continue;
      if (!/[A-Za-zÀ-ÿ]/.test(value)) continue;
      console.log(file + ':' + (i + 1) + ': ' + value);
    }
  });
}
