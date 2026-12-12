/** French clock times and calendar dates, built from the number rules in fr-numbers.js. Pure functions. */
import { numberToFrench } from './fr-numbers.js';

export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
export const WEEKDAYS_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** heure and minute are feminine: un → une (21 h = vingt et une heures). */
export function fem(words) { return words.replace(/(^|[ -])un$/, '$1une'); }

function hourPhrase(h) {
  if (h === 0 || h === 24) return 'minuit';
  if (h === 12) return 'midi';
  return fem(numberToFrench(h)) + (h === 1 ? ' heure' : ' heures');
}

/** Everyday (12-hour) French: 7:45 → « huit heures moins le quart », 12:30 → « midi et demi ». */
export function timeInformal(h24, m) {
  const h = h24 % 24;
  const base = h === 0 || h === 12 ? h : h % 12;
  if (m === 0) return hourPhrase(base);
  if (m === 15) return hourPhrase(base) + ' et quart';
  if (m === 30) return hourPhrase(base) + (base === 0 || base === 12 ? ' et demi' : ' et demie');
  if (m > 30 && m % 5 === 0) {
    const nh = (h + 1) % 24;
    const next = nh === 0 || nh === 12 ? nh : nh % 12;
    return hourPhrase(next) + (m === 45 ? ' moins le quart' : ' moins ' + fem(numberToFrench(60 - m)));
  }
  return hourPhrase(base) + ' ' + fem(numberToFrench(m));
}

/** Official 24-hour French: 20:45 → « vingt heures quarante-cinq ». */
export function timeOfficial(h24, m) {
  const h = h24 % 24;
  const hour = h === 0 ? 'zéro heure' : fem(numberToFrench(h)) + (h === 1 ? ' heure' : ' heures');
  return m === 0 ? hour : hour + ' ' + fem(numberToFrench(m));
}

export function itIs(words) { return 'Il est ' + words + '.'; }
export function clockText(h24, m) { return String(h24) + ':' + String(m).padStart(2, '0'); }
export function hText(h24, m) { return h24 + ' h' + (m ? ' ' + String(m).padStart(2, '0') : ''); }

/** le premier mars, le deux mars, le vingt et un mars (cardinal after 1, as in Ali's class workbook). */
export function dateToFrench(day, month) {
  return 'le ' + (day === 1 ? 'premier' : numberToFrench(day)) + ' ' + MONTHS[month];
}

export function daysInMonth(year, month) { return new Date(Date.UTC(year, month + 1, 0)).getUTCDate(); }
/** 0 = lundi … 6 = dimanche */
export function weekdayIndex(year, month, day) { return (new Date(Date.UTC(year, month, day)).getUTCDay() + 6) % 7; }
