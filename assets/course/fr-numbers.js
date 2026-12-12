/** French numbers, phone numbers and prices, built by rule (traditional spelling). */

const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };

function under100(n) {
  if (n < 20) return UNITS[n];
  if (n < 70) {
    const t = Math.floor(n / 10); const u = n % 10;
    if (u === 0) return TENS[t];
    if (u === 1) return TENS[t] + ' et un';
    return TENS[t] + '-' + UNITS[u];
  }
  if (n < 80) {
    if (n === 71) return 'soixante et onze';
    return 'soixante-' + UNITS[n - 60];
  }
  const r = n - 80;
  if (r === 0) return 'quatre-vingts';
  return 'quatre-vingt-' + UNITS[r];
}

function under1000(n) {
  const h = Math.floor(n / 100); const r = n % 100;
  if (h === 0) return under100(r);
  let head = h === 1 ? 'cent' : UNITS[h] + ' cent';
  if (r === 0) return h > 1 ? head + 's' : head;
  return head + ' ' + under100(r);
}

export function numberToFrench(value) {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 0 || n > 999999) throw new Error('numberToFrench: out of range ' + value);
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000); const r = n % 1000;
  let head = th === 1 ? 'mille' : under1000(th).replace(/(cent|vingt)s$/, '$1') + ' mille';
  return r ? head + ' ' + under1000(r) : head;
}

/** '09 12 34 56 18' → 'zéro neuf, douze, trente-quatre, cinquante-six, dix-huit' */
export function phoneToFrench(phone) {
  const pairs = String(phone).replace(/\D/g, '').match(/.{1,2}/g) || [];
  return pairs.map(pair => (pair.length === 2 && pair[0] === '0') ? 'zéro ' + UNITS[Number(pair[1])] : numberToFrench(Number(pair))).join(', ');
}

export function formatPhone(digits) {
  return (String(digits).replace(/\D/g, '').match(/.{1,2}/g) || []).join(' ');
}

/** cents → '3,50 €' */
export function formatPrice(cents) {
  const euros = Math.floor(cents / 100); const c = cents % 100;
  return c ? euros + ',' + String(c).padStart(2, '0') + ' €' : euros + ' €';
}

/** cents → 'trois euros cinquante' / 'un euro' / 'cinquante centimes' */
export function priceToFrench(cents) {
  const euros = Math.floor(cents / 100); const c = cents % 100;
  if (euros === 0) return numberToFrench(c) + ' centimes';
  const head = numberToFrench(euros) + (euros === 1 ? ' euro' : ' euros');
  return c ? head + ' ' + numberToFrench(c) : head;
}

/** Digits a learner should key in for a price (comma for cents). */
export function priceDigits(cents) {
  const euros = Math.floor(cents / 100); const c = cents % 100;
  return c ? euros + ',' + String(c).padStart(2, '0') : String(euros);
}
