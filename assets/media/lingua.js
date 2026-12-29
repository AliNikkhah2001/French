/** Human word recordings from Lingua Libre, bundled for offline playback. */
import { loadMedia, mediaMap } from './media.js';

let player = null;

function fold(value) {
  return String(value || '').toLowerCase().normalize('NFC').replace(/[’']/g, "'").replace(/^(le |la |les |un |une |l'|des )/i, '').replace(/[?!.,:;«»"]/g, '').trim();
}

export function linguaEntry(word) {
  const map = mediaMap();
  if (!map?.lingua) return null;
  const key = fold(word);
  return map.lingua[key] || map.lingua[key.normalize('NFD').replace(/\p{M}/gu, '')] || null;
}

export async function playLingua(word) {
  await loadMedia();
  const entry = linguaEntry(word);
  if (!entry || typeof Audio === 'undefined') return false;
  try {
    if (player) { player.pause(); player = null; }
    player = new Audio(entry.src);
    await player.play();
    return true;
  } catch {
    return false;
  }
}

export function linguaButton(word, label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'v6-say small media-lingua';
  btn.setAttribute('aria-label', label);
  btn.textContent = '🎧';
  btn.addEventListener('click', (e) => { e.stopPropagation(); playLingua(word); });
  return btn;
}
