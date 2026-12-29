#!/usr/bin/env node
/** Fail if en.json and fr.json keys or interpolation placeholders diverge, or if t() keys are missing. */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fr = JSON.parse(readFileSync(join(root, 'assets/i18n/fr.json'), 'utf8'));
const en = JSON.parse(readFileSync(join(root, 'assets/i18n/en.json'), 'utf8'));
const errors = [];

const frKeys = Object.keys(fr).sort();
const enKeys = Object.keys(en).sort();
for (const key of frKeys) if (!(key in en)) errors.push('missing in en.json: ' + key);
for (const key of enKeys) if (!(key in fr)) errors.push('missing in fr.json: ' + key);

const placeholders = (value) => [...String(value).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');
for (const key of frKeys) {
  if (!(key in en)) continue;
  if (!String(fr[key]).trim()) errors.push('empty fr: ' + key);
  if (!String(en[key]).trim()) errors.push('empty en: ' + key);
  if (placeholders(fr[key]) !== placeholders(en[key])) {
    errors.push('placeholder mismatch for ' + key + ': fr={' + placeholders(fr[key]) + '} en={' + placeholders(en[key]) + '}');
  }
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { if (name === 'vendor') continue; walk(path, out); }
    else if (/\.(js|mjs|html)$/.test(name)) out.push(path);
  }
  return out;
}

const used = new Set();
for (const file of [...walk(join(root, 'assets')), join(root, 'index.html')]) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/\bt\(\s*['"]([^'"]+)['"]/g)) {
    if (!m[1].endsWith('.')) used.add(m[1]);
  }
  for (const m of text.matchAll(/data-i18n(?:-aria|-title|-placeholder|-content)?="([^"]+)"/g)) used.add(m[1]);
}
for (const key of used) {
  if (!(key in fr) || !(key in en)) errors.push('t() key missing from dictionaries: ' + key);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('i18n check: ' + frKeys.length + ' keys, ' + used.size + ' used in source.');
