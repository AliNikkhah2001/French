/**
 * Shared Markdown builders for Classe A1-1 lessons.
 * Tables match assets/content-parser.js (French | English | … and exam columns).
 */

export function cell(value) {
  return String(value ?? '')
    .replace(/[’‘‛]/g, "'")
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ')
    .trim();
}

export function mc(question, options, answer, explanation = '') {
  const [a, b, c, d] = options;
  return { type: 'mc', question, a, b, c, d, answer, explanation };
}

export function fill(question, answer, explanation = '') {
  return { type: 'fill', question, a: '', b: '', c: '', d: '', answer, explanation };
}

export function order(question, answer, explanation = 'Remettez les mots dans l’ordre.') {
  return { type: 'order', question, a: '', b: '', c: '', d: '', answer, explanation };
}

export function write(question, answer, explanation = 'Exemple accepté.') {
  return { type: 'write', question, a: '', b: '', c: '', d: '', answer, explanation };
}

export function vocab(french, english, type = 'vocab', note = '') {
  return { french, english, type, note };
}

export function card(front, back, hint = '') {
  return { front, back, hint };
}

export function line(french, english, notes = '') {
  return { french, english, notes };
}

function table(headers, rows, pick) {
  const header = `| ${headers.join(' | ')} |`;
  const sep = `|${headers.map(() => '---').join('|')}|`;
  const body = rows.map(row => `| ${pick(row).map(cell).join(' | ')} |`).join('\n');
  return `${header}\n${sep}\n${body}`;
}

export function lessonMarkdown(pack) {
  const tags = (pack.tags || ['A1', 'classe']).map(tag => JSON.stringify(tag)).join(', ');
  const transcript = pack.transcript?.length
    ? `\n# Transcript\n\n${table(['French', 'English', 'Notes'], pack.transcript, row => [row.french, row.english, row.notes])}\n`
    : '';
  const notes = pack.notes ? `\n# Important notes\n\n${pack.notes.trim()}\n` : '';
  const examGuide = pack.examGuide ? `\n# Exam guide\n\n${pack.examGuide.trim()}\n` : '';
  const vocabulary = pack.vocabulary?.length
    ? table(['French', 'English', 'Type', 'Note'], pack.vocabulary, row => [row.french, row.english, row.type, row.note])
    : table(['French', 'English', 'Type', 'Note'], [{ french: '—', english: '—', type: 'note', note: '' }], row => [row.french, row.english, row.type, row.note]);
  const flashcards = pack.flashcards?.length
    ? table(['Front', 'Back', 'Hint'], pack.flashcards, row => [row.front, row.back, row.hint])
    : table(['Front', 'Back', 'Hint'], [{ front: '—', back: '—', hint: '' }], row => [row.front, row.back, row.hint]);
  const exam = table(
    ['Type', 'Question', 'A', 'B', 'C', 'D', 'Answer', 'Explanation'],
    pack.exam || [],
    row => [row.type, row.question, row.a, row.b, row.c, row.d, row.answer, row.explanation]
  );
  return `---
title: ${JSON.stringify(pack.title)}
slug: ${JSON.stringify(pack.slug)}
type: "guide"
level: "A1"
emoji: ${JSON.stringify(pack.emoji || '📘')}
description: ${JSON.stringify(pack.description || '')}
author: "Classe Français A1-1"
duration: ${JSON.stringify(pack.duration || '20 min')}
order: ${pack.order}
series: "Classe A1-1"
tags: [${tags}]
draft: false
---

# Overview

${pack.overview.trim()}

# Grammar

${pack.grammar.trim()}

# Vocabulary

${vocabulary}
${transcript}${notes}
# Flashcards

${flashcards}
${examGuide}
# Exam practice

${exam}
`;
}
