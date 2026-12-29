/** Local calendar helpers. Day keys follow the device timezone unless a zone is passed (tests use Asia/Tehran). */

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function dayKey(date = new Date(), timeZone) {
  const d = date instanceof Date ? date : new Date(date);
  if (timeZone) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(d);
    const get = (type) => parts.find(p => p.type === type)?.value;
    return get('year') + '-' + get('month') + '-' + get('day');
  }
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}

export function hourInZone(date = new Date(), timeZone) {
  const d = date instanceof Date ? date : new Date(date);
  if (timeZone) {
    const hour = new Intl.DateTimeFormat('en-GB', { timeZone, hour: 'numeric', hour12: false }).format(d);
    return Number(hour);
  }
  return d.getHours();
}

export function parseDayKey(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  return { y, m, d };
}

export function addDays(key, n) {
  const { y, m, d } = parseDayKey(key);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return dt.getUTCFullYear() + '-' + pad2(dt.getUTCMonth() + 1) + '-' + pad2(dt.getUTCDate());
}

export function daysBetween(fromKey, toKey) {
  const a = parseDayKey(fromKey);
  const b = parseDayKey(toKey);
  const ms = Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d);
  return Math.round(ms / 86400000);
}

export function weekdayMon0(key) {
  const { y, m, d } = parseDayKey(key);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return (dow + 6) % 7;
}

export function startOfWeek(key) {
  return addDays(key, -weekdayMon0(key));
}

export function monthGrid(year, month) {
  const first = year + '-' + pad2(month) + '-01';
  const start = addDays(first, -weekdayMon0(first));
  const cells = [];
  for (let i = 0; i < 42; i++) cells.push(addDays(start, i));
  return cells;
}

export function isoWeekKey(key) {
  const monday = startOfWeek(key);
  return monday;
}
