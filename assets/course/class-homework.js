/**
 * Teacher homework converted to tap-only items.
 * PDF sheets C1–C9 follow the 537-item inventory. Dec 20 slides are extra week-19 practice.
 * Append a new sheet by exporting ITEMS and adding it to SHEETS.
 */
import { C1_ITEMS } from './class-homework-c1.js';
import { C2_ITEMS } from './class-homework-c2.js';
import { C3_ITEMS } from './class-homework-c3.js';
import { C4_ITEMS } from './class-homework-c4.js';
import { C5_ITEMS } from './class-homework-c5.js';
import { C6_ITEMS } from './class-homework-c6.js';
import { C7_ITEMS } from './class-homework-c7.js';
import { C8_ITEMS } from './class-homework-c8.js';
import { C9_ITEMS, DEC20_SLIDE_ITEMS } from './class-homework-c9.js';

export const PDF_SHEET_COUNTS = {
  c1: 61, c2: 58, c3: 18, c4: 32, c5: 50, c6: 62, c7: 152, c8: 69, c9: 35
};

export const SHEETS = [
  { id: 'c1', title: 'Blank 12 · L’heure, la date, les jours, les saisons', sent: '2026-10-08', items: C1_ITEMS },
  { id: 'c2', title: 'Blank 14 · Dates, rendez-vous et sorties', sent: '2026-10-14', items: C2_ITEMS },
  { id: 'c3', title: 'Blank 14 · Ma journée typique', sent: '2026-10-22', items: C3_ITEMS },
  { id: 'c4', title: 'Blank 15 · Famille et adjectifs possessifs', sent: '2026-10-28', items: C4_ITEMS },
  { id: 'c5', title: 'Blank 15 · Futur proche, météo', sent: '2026-11-04', items: C5_ITEMS },
  { id: 'c6', title: 'Blank 15 · Maison, meubles, couleurs, lieux', sent: '2026-11-19', items: C6_ITEMS },
  { id: 'c7', title: 'Blank 15 · Révision A1 transport, comparaison, aliments', sent: '2026-12-03', items: C7_ITEMS },
  { id: 'c8', title: 'Blank 15 · Aliments, quantités, choisir, restaurant', sent: '2026-12-12', items: C8_ITEMS },
  { id: 'c9', title: 'Blank 15 · Le corps et la santé', sent: '2026-12-24', items: C9_ITEMS },
  { id: 'slides-dec20', title: 'Diapos 20 déc. · Corps, santé, émotions', sent: '2026-12-20', items: DEC20_SLIDE_ITEMS }
];

export function allHomeworkItems() {
  return SHEETS.flatMap(s => s.items);
}

export function pdfHomeworkItems() {
  return SHEETS.filter(s => s.id !== 'slides-dec20').flatMap(s => s.items.filter(it => !it.extra));
}

export function sheetById(id) {
  return SHEETS.find(s => s.id === id) || null;
}

export function itemsForWeek(week) {
  const ids = new Set();
  return SHEETS.flatMap(s => s.items.filter(it => it.week === week.n || (week.homework || []).includes(s.id) || (week.homework || []).includes(it.sheet)))
    .filter(it => { if (ids.has(it.id)) return false; ids.add(it.id); return true; });
}
