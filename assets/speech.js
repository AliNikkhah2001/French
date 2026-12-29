/** French speech: never fall back to an English voice. */

import { t } from './i18n.js';

export const FRENCH_VOICE_HINT = 'Aucune voix française. Sur iPhone ou Mac : Réglages → Accessibilité → Contenu énoncé → Voix → Français, puis ajoutez Thomas, Amélie ou Audrey. Sur Android ou Chrome : installez « Google français ».';
export function frenchVoiceHint() { return t('speech.noVoice'); }

const PREFERRED = ['thomas', 'amélie', 'amelie', 'audrey', 'google français', 'google francais', 'thomas (enhanced)', 'amelie (enhanced)'];

export function frenchVoices(voices = []) {
  return voices.filter(voice => String(voice.lang || '').toLowerCase().startsWith('fr'));
}

export function pickFrenchVoice(voices = []) {
  const french = frenchVoices(voices);
  if (!french.length) return null;
  const ranked = [...french].sort((a, b) => score(b) - score(a));
  return ranked[0];
}

function score(voice) {
  const name = String(voice.name || '').toLowerCase();
  const lang = String(voice.lang || '').toLowerCase();
  let value = lang === 'fr-fr' ? 20 : 10;
  PREFERRED.forEach((needle, index) => {
    if (name.includes(needle)) value += 40 - index;
  });
  if (/premium|enhanced|siri|compact/.test(name)) value += 5;
  return value;
}

export function speakFrench(text, { rate = 0.9, voices } = {}) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return { ok: false, reason: 'empty' };
  if (typeof window === 'undefined' || !window.speechSynthesis) return { ok: false, reason: 'unsupported' };
  const list = voices || window.speechSynthesis.getVoices();
  const voice = pickFrenchVoice(list);
  if (!voice) return { ok: false, reason: 'no-french-voice', hint: frenchVoiceHint() };
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(trimmed);
  utterance.lang = voice.lang || 'fr-FR';
  utterance.voice = voice;
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
  return { ok: true, utterance, voice };
}
