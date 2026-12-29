/**
 * Four-part wrong-answer feedback: English, concept, correct answer, why.
 * Pure. The session sheet, Apprendre and Écouter/Lire all read this shape.
 */
import { CONCEPTS, tagsOf } from './concepts.js';
import { MONTHS_EN } from './fr-time.js';
import { norm } from './text.js';

const TYPE_CONCEPT = {
  clock: { title: 'Dire l’heure', rule: 'et quart, et demie, moins le quart. Heure is feminine (et demie). Midi and minuit take et demi.' },
  'clock-read': { title: 'Dire l’heure', rule: 'Read the hands: the short hand is the hour, the long hand is the minutes.' },
  calendar: { title: 'La date', rule: 'le premier for the 1st, then a cardinal: le deux mars. Months are not capitalised.' },
  conj: { title: 'La conjugaison', rule: 'Match the ending to the subject. je → -e, tu → -es, il/elle → -e, nous → -ons, vous → -ez, ils/elles → -ent on a regular -er verb.' },
  fix: { title: 'Corriger', rule: 'One word in the sentence is wrong. Tap it, then tap the form that repairs the sentence.' },
  match: { title: 'Associer', rule: 'Each French item has one English (or feminine) partner.' },
  sort: { title: 'Classer', rule: 'Each card belongs in exactly one group.' },
  keypad: { title: 'Les nombres', rule: 'Type the digits you heard. Phone numbers are pairs; prices use a comma.' },
  spell: { title: 'L’orthographe', rule: 'Accents and the cedilla change the written word. Say the letters, then tap them in order.' },
  minimal: { title: 'Les sons', rule: 'These two words differ by one sound. Tap the one you heard.' },
  shop: { title: 'Au magasin', rule: 'Size, colour agreement, price, and moins cher / plus cher.' },
  gap: { title: 'Le mot qui manque', rule: 'The blank takes the form that fits the gender, the number, or the structure around it.' },
  choose: { title: 'Choisir', rule: 'One option matches the English. The others are a near miss of form or meaning.' },
  'story-q': { title: 'Comprendre', rule: 'The answer is the line that matches what the story says.' },
  build: { title: 'Construire', rule: 'Put the French words in the order that says the English sentence.' },
  'pick-meaning': { title: 'Le sens', rule: 'Tap the English that matches the French.' },
  'pick-french': { title: 'Comment dit-on', rule: 'Tap the French that matches the English.' },
  'listen-pick': { title: 'Écouter', rule: 'Tap the French you heard.' },
  picture: { title: 'L’image', rule: 'The picture and the French word name the same thing.' },
  'pic-choice': { title: 'L’image', rule: 'Tap the picture that matches the French word.' },
  'pic-match': { title: 'Associer', rule: 'Each picture has one English partner.' },
  scene: { title: 'La scène', rule: 'Choose the French sentence that matches the pictures.' },
  reply: { title: 'Répondre', rule: 'The reply uses the same vous or tu as the question.' }
};

function textOf(value) {
  return value == null ? '' : String(value).trim();
}

function answerOf(ex) {
  if (textOf(ex.answerFr)) return textOf(ex.answerFr);
  const hit = (ex.options || []).find(o => o && o.correct);
  if (hit) return textOf(hit.text);
  if (ex.type === 'sort' && ex.cards && ex.buckets) return ex.cards.map(c => c.t + ' → ' + ex.buckets[c.b]).join(' · ');
  if (ex.type === 'match' && ex.pairs) return ex.pairs.map(p => p.left + ' = ' + p.right).join(' · ');
  if (ex.type === 'keypad' && ex.answerDigits) return String(ex.answerDigits);
  if (ex.fix) return textOf(ex.fix);
  return '';
}

function englishOf(ex, item, answer) {
  const right = (ex.options || []).find(o => o && o.correct);
  const prefer = [ex.en, ex.gloss, ex.answerText, ex.sourceEn, ex.prompt?.en, item?.en, right?.gloss];
  if (['pick-french', 'build', 'choose', 'spell', 'gap', 'fix', 'shop'].includes(ex.type)) prefer.push(ex.prompt?.text);
  for (const candidate of prefer) {
    const s = textOf(candidate);
    if (s && /[A-Za-z]/.test(s) && norm(s) !== norm(answer)) return s;
  }
  if (ex.type === 'clock' || ex.type === 'clock-read' || ex.time) {
    const stamp = textOf(ex.answerFr).match(/\((\d+:\d+)\)/);
    if (stamp) return "It's " + stamp[1] + '.';
    if (ex.answerH != null && ex.answerM != null) return "It's " + ex.answerH + ':' + String(ex.answerM).padStart(2, '0') + '.';
  }
  if (ex.type === 'calendar' && ex.answerDay && MONTHS_EN[ex.month]) return ex.answerDay + ' ' + MONTHS_EN[ex.month] + '.';
  if (ex.type === 'conj') return 'Present tense of « ' + textOf(ex.prompt?.text || 'the verb') + ' ».';
  if (ex.type === 'keypad') return 'The digits for the number, the time, the phone pair, or the price.';
  if (ex.type === 'sort') return 'Sort each card into the right group.';
  if (ex.type === 'match' || ex.type === 'pic-match') return 'Match each French item with its partner.';
  if (ex.type === 'minimal') return 'Two close sounds. Tap the word you heard.';
  if (ex.prompt?.text && /[A-Za-z]/.test(ex.prompt.text) && norm(ex.prompt.text) !== norm(answer)) return textOf(ex.prompt.text);
  return 'The English meaning of the French in this question.';
}

/** @returns {{ en: string, conceptTitle: string, conceptRule: string, answer: string, why: string, tag: string }} */
export function wrongAnswerParts(ex, itemLookup = () => null) {
  const item = (ex.itemIds || []).map(id => itemLookup(id)).find(Boolean) || null;
  const answer = answerOf(ex);
  const en = englishOf(ex, item, answer);
  const tags = tagsOf(ex, itemLookup);
  const tag = (ex.tags || []).find(t => CONCEPTS[t]) || tags.find(t => CONCEPTS[t]) || '';
  const card = tag ? CONCEPTS[tag] : null;
  const fallback = TYPE_CONCEPT[ex.type] || { title: 'Usage', rule: 'Use the form that matches the meaning.' };
  const conceptTitle = textOf(ex.conceptTitle) || card?.title || fallback.title;
  const conceptRule = textOf(ex.conceptRule) || (card ? [card.rule, card.en].filter(Boolean).join(' — ') : '') || fallback.rule;
  const why = textOf(ex.why) || textOf(card?.en) || ('The right answer is « ' + answer + ' ». It matches: ' + en);
  return { en, conceptTitle, conceptRule, answer, why, tag };
}
