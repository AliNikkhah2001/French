/** Édito unit picker: maps a chosen book unit to existing app lessons. No textbook text. */
import { COURSE } from './content.js';
import { settings, saveSettings } from './engine.js';

export const EDITO_KEY = 'editoUnit';

const LEVELS = {
  A1: { start: 0, end: 10 },
  A2: { start: 1, end: 12 },
  B1: { start: 1, end: 12 },
  B2: { start: 1, end: 12 }
};

/** Topic bridges from public unit numbers to existing course units. Titles stay ours. */
const MAP = {
  A1: {
    0: ['u1'],
    1: ['u1', 'u2'],
    2: ['u2', 'u10'],
    3: ['u16'],
    4: ['u13', 'u14'],
    5: ['u19', 'u15'],
    6: ['u6', 'u8', 'u9'],
    7: ['u13'],
    8: ['u20'],
    9: ['u14', 'u35'],
    10: ['u5', 'u27']
  },
  A2: {
    1: ['u18', 'u21'],
    2: ['u22', 'u24'],
    3: ['u13', 'u27'],
    4: ['u2', 'u34'],
    5: ['u11', 'u25'],
    6: ['u16', 'u18'],
    7: ['u20'],
    8: ['u33'],
    9: ['u19', 'u27'],
    10: ['u14', 'u35'],
    11: ['u5', 'u27'],
    12: ['u12', 'u32']
  },
  B1: {
    1: ['u29', 'u34'],
    2: ['u28', 'u33'],
    3: ['u27', 'u5'],
    4: ['u33'],
    5: ['u32'],
    6: ['u35', 'u14'],
    7: ['u33'],
    8: ['u20'],
    9: ['u34', 'u10'],
    10: ['u26', 'u31'],
    11: ['u25', 'u33'],
    12: ['u36', 'u30']
  },
  B2: {
    1: ['u36', 'u29'],
    2: ['u33', 'u19'],
    3: ['u27', 'u5'],
    4: ['u33'],
    5: ['u32', 'u28'],
    6: ['u35'],
    7: ['u33'],
    8: ['u20'],
    9: ['u34'],
    10: ['u31', 'u26'],
    11: ['u25', 'u33'],
    12: ['u36', 'u34']
  }
};

export function editoLevels() {
  return Object.keys(LEVELS);
}

export function editoUnits(level) {
  const spec = LEVELS[level];
  if (!spec) return [];
  const out = [];
  for (let n = spec.start; n <= spec.end; n += 1) out.push(n);
  return out;
}

export function parseEditoUnit(value) {
  const raw = String(value || '');
  const m = raw.match(/^(A1|A2|B1|B2)-(\d+)$/);
  if (!m) return null;
  const level = m[1];
  const n = Number(m[2]);
  if (!editoUnits(level).includes(n)) return null;
  return { id: level + '-' + n, level, n };
}

export function currentEditoUnit(storeSettings = settings()) {
  return parseEditoUnit(storeSettings?.[EDITO_KEY]);
}

export function saveEditoUnit(id) {
  const next = settings();
  const parsed = parseEditoUnit(id);
  next[EDITO_KEY] = parsed ? parsed.id : '';
  saveSettings(next);
  return parsed;
}

export function suggestedUnits(choice = currentEditoUnit()) {
  if (!choice) return [];
  const ids = MAP[choice.level]?.[choice.n] || [];
  return ids.map((id) => COURSE.units.find((unit) => unit.id === id)).filter(Boolean);
}

export function suggestedLessons(choice = currentEditoUnit()) {
  return suggestedUnits(choice).flatMap((unit) => (unit.nodes || []).filter((node) => node.kind === 'lesson' || node.kind === 'story' || node.kind === 'drill').slice(0, 3).map((node) => ({
    unitId: unit.id,
    unitTitle: unit.title,
    id: node.id,
    title: node.title,
    kind: node.kind
  })));
}
