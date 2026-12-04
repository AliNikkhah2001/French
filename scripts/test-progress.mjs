import assert from 'node:assert/strict';
import { dueMistakes, lessonCompleted, lessonUnlocked, recordMistake, recordMistakeSuccess, streakAfterPractice } from '../assets/progress-rules.js';
import { pickFrenchVoice, frenchVoices } from '../assets/speech.js';
import { parseFrontmatter } from '../assets/content-parser.js';

assert.equal(lessonCompleted({ quizAttempted: true, quizScore: 4 }, 10), false);
assert.equal(lessonCompleted({ quizAttempted: true, quizScore: 5 }, 10), true);
assert.equal(lessonCompleted({ quizAttempted: false, quizScore: 10 }, 10), false);

assert.equal(lessonUnlocked({ pathOrder: 0 }), true);
assert.equal(lessonUnlocked({ pathOrder: 2, previousCompleted: false }), false);
assert.equal(lessonUnlocked({ pathOrder: 2, previousCompleted: true }), true);
assert.equal(lessonUnlocked({ pathOrder: 3, archived: true, previousCompleted: false }), true);

let mistakes = recordMistake({}, { slug: 'u1', prompt: 'Je ___ Ali', answer: "m'appelle" });
const key = Object.keys(mistakes)[0];
assert.equal(dueMistakes(mistakes).length, 1);
mistakes = recordMistakeSuccess(mistakes, key);
assert.equal(dueMistakes(mistakes).length, 1);
mistakes = recordMistakeSuccess(mistakes, key);
assert.equal(dueMistakes(mistakes).length, 0);

const first = streakAfterPractice({}, '2026-12-01');
assert.equal(first.streak, 1);
const next = streakAfterPractice(first, '2026-12-02');
assert.equal(next.streak, 2);
const skipped = streakAfterPractice({ ...next, freezes: 1 }, '2026-12-04', { freeze: 1 });
assert.equal(skipped.streak, 3);
assert.equal(skipped.freezes, 0);

const voices = [
  { name: 'Samantha', lang: 'en-US' },
  { name: 'Amélie', lang: 'fr-FR' },
  { name: 'Google français', lang: 'fr-FR' },
  { name: 'Thomas', lang: 'fr-FR' }
];
assert.equal(frenchVoices(voices).length, 3);
assert.equal(pickFrenchVoice(voices).name, 'Thomas');
assert.equal(pickFrenchVoice([{ name: 'Samantha', lang: 'en-US' }]), null);

const parsed = parseFrontmatter('---\nemoji: "\\ud83c\\udf92"\ntitle: "Unité 0"\n---\n# Overview\n');
assert.equal(parsed.attributes.emoji, '🎒');
assert.equal(parsed.attributes.title, 'Unité 0');
console.log('progress and speech rules ok');
