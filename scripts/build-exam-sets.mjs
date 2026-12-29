#!/usr/bin/env node
/** Build timed TEF/TCF-style practice sets from the app's licensed Écouter and Lire content. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const listen = JSON.parse(readFileSync(join(root, 'assets/data/listen.json'), 'utf8'));
const read = JSON.parse(readFileSync(join(root, 'assets/data/read.json'), 'utf8'));

const listenSets = [];
for (const set of listen.sets || []) {
  const items = [];
  for (const seg of set.segments || []) {
    const q = (seg.qs || []).find((item) => Array.isArray(item.options) && item.options.length >= 3 && typeof item.answer === 'number');
    if (!q || !seg.audio) continue;
    const options = q.options.map((o) => (typeof o === 'string' ? o : o.text || ''));
    if (options.some((o) => !o)) continue;
    items.push({
      id: seg.id,
      audio: seg.audio,
      stem: q.stem || q.q || 'Que comprenez-vous ?',
      options,
      answer: q.answer,
      credit: (seg.credits && seg.credits[0]?.by) || set.source || 'licensed audio'
    });
    if (items.length >= 6) break;
  }
  if (items.length >= 3) {
    listenSets.push({
      id: 'listen-' + set.id,
      skill: 'listening',
      title: set.title,
      level: set.level,
      seconds: 8 * 60,
      source: set.source,
      items
    });
  }
  if (listenSets.length >= 6) break;
}

const readSets = [];
for (const text of read.texts || []) {
  const items = [];
  for (const para of text.paragraphs || []) {
    const q = (para.qs || []).find((item) => Array.isArray(item.options) && item.options.length >= 3 && typeof item.answer === 'number');
    if (!q) continue;
    items.push({
      id: q.id || para.id,
      text: para.fr,
      stem: q.stem,
      options: q.options.map((o) => (typeof o === 'string' ? o : o.text || '')),
      answer: q.answer,
      credit: text.credit
    });
    if (items.length >= 6) break;
  }
  if (items.length >= 3) {
    readSets.push({
      id: 'read-' + text.id,
      skill: 'reading',
      title: text.title,
      level: text.level,
      seconds: 10 * 60,
      source: text.credit,
      items
    });
  }
}

const writing = [
  { id: 'tef-ee-a', exam: 'tef', skill: 'writing', task: 'A', seconds: 25 * 60, prompt: 'Vous écrivez à un ami pour raconter un changement récent dans votre ville et expliquer ce que vous en pensez.' },
  { id: 'tef-ee-b', exam: 'tef', skill: 'writing', task: 'B', seconds: 35 * 60, prompt: 'Certaines personnes pensent que les cours en ligne remplacent mal la classe. Donnez votre avis avec deux arguments.' },
  { id: 'tcf-ee-1', exam: 'tcf', skill: 'writing', task: '1', seconds: 15 * 60, prompt: 'Vous laissez un message à votre propriétaire : le chauffage ne marche plus depuis deux jours.' }
];
const speaking = [
  { id: 'tef-eo-a', exam: 'tef', skill: 'speaking', task: 'A', seconds: 5 * 60, prompt: 'Vous téléphonez à une école de langues. Posez des questions sur les horaires, le prix et le niveau.' },
  { id: 'tef-eo-b', exam: 'tef', skill: 'speaking', task: 'B', seconds: 10 * 60, prompt: 'Un ami hésite à s’inscrire à un cours du soir. Présentez le cours et convainquez-le.' },
  { id: 'tcf-eo-2', exam: 'tcf', skill: 'speaking', task: '2', seconds: 5 * 60, prompt: 'Vous demandez des renseignements sur un logement : quartier, loyer, transports et date de visite.' }
];

const out = {
  version: 1,
  note: 'Timed practice built only from the app’s licensed listening and reading. Official sample papers stay on the publishers’ sites.',
  listen: listenSets,
  read: readSets,
  writing,
  speaking
};
writeFileSync(join(root, 'assets/data/exam-sets.json'), JSON.stringify(out, null, 2) + '\n');
console.log('exam sets', { listen: listenSets.length, read: readSets.length, writing: writing.length, speaking: speaking.length });
