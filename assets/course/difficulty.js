/**
 * Tunable checkpoint / Boss difficulty. Stored on lpf-course-settings.exam.
 * Standard keeps the original Boss (80 %, 3 hearts, no per-question timer).
 */
import { t } from '../i18n.js';
export const EXAM_LEVELS = {
  standard: {
    id: 'standard',
    label: 'Standard',
    pass: 80,
    hearts: 3,
    perItem: 0,
    blurb: 'Standard · 80 % · 3 vies'
  },
  challenging: {
    id: 'challenging',
    label: 'Challenging',
    pass: 85,
    hearts: 2,
    perItem: 25,
    blurb: 'Challenging · 85 % · 2 vies · 25 s'
  },
  intensive: {
    id: 'intensive',
    label: 'Intensive',
    pass: 90,
    hearts: 1,
    perItem: 15,
    blurb: 'Intensive · 90 % · 1 vie · 15 s'
  }
};

export const EXAM_IDS = ['standard', 'challenging', 'intensive'];

export function examProfile(id) {
  const base = EXAM_LEVELS[id] || EXAM_LEVELS.standard;
  return { ...base, blurb: t('exam.' + base.id) };
}
