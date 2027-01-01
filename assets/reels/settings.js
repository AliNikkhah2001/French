/** Reels player settings. Migrates older keys and never clears progress. */
import { store } from '../v6/util.js';

export const REELS_SETTINGS_KEY = 'lpf-reels-settings-v1';

export const SUB_PRESETS = {
  cinema: { id: 'cinema', color: '#ffffff', background: 'rgba(8, 10, 14, .82)' },
  paper: { id: 'paper', color: '#111111', background: 'rgba(255, 248, 230, .94)' },
  gold: { id: 'gold', color: '#ffe566', background: 'rgba(8, 10, 14, .88)' },
  navy: { id: 'navy', color: '#ffffff', background: 'rgba(12, 36, 84, .9)' }
};

export const DEFAULT_REELS_SETTINGS = {
  showFr: true,
  size: 'm',
  preset: 'cinema',
  showEn: false,
  nudge: 0,
  youtubeCc: true,
  checkpoints: true,
  density: 8
};

const SIZES = new Set(['s', 'm', 'l', 'xl']);
const DENSITIES = new Set([0, 5, 8, 10, 20]);

function clampNudge(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(48, Math.round(n)));
}

export function normalizeReelsSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const density = Number(src.density);
  return {
    showFr: src.showFr !== false,
    size: SIZES.has(src.size) ? src.size : 'm',
    preset: SUB_PRESETS[src.preset] ? src.preset : 'cinema',
    showEn: Boolean(src.showEn),
    nudge: clampNudge(src.nudge),
    youtubeCc: src.youtubeCc !== false,
    checkpoints: src.checkpoints !== false && density !== 0,
    density: DENSITIES.has(density) ? density : 8
  };
}

/** Read settings, copying older Reels keys forward without deleting them. */
export function loadReelsSettings() {
  const saved = store.get(REELS_SETTINGS_KEY, null);
  if (saved && typeof saved === 'object') return normalizeReelsSettings(saved);
  const migrated = normalizeReelsSettings({
    ...DEFAULT_REELS_SETTINGS,
    showFr: store.get('lpf-reels-cc', true) !== false
  });
  store.set(REELS_SETTINGS_KEY, migrated);
  return migrated;
}

export function saveReelsSettings(next) {
  const clean = normalizeReelsSettings(next);
  store.set(REELS_SETTINGS_KEY, clean);
  store.set('lpf-reels-cc', clean.showFr);
  return clean;
}

export function presetOf(settings) {
  return SUB_PRESETS[settings?.preset] || SUB_PRESETS.cinema;
}
