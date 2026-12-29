/** NCLC estimates from IRCC bands in Ali's study report (checked 29 Dec 2026). */
export const EXAM_KEY = 'lpf-exam-choice-v1';
export const LOG_KEY = 'lpf-exam-log-v1';

export const TCF_BANDS = [
  { nclc: 9, reading: '524–548', listening: '523–548', writing: '14–15', speaking: '14–15' },
  { nclc: 8, reading: '499–523', listening: '503–522', writing: '12–13', speaking: '12–13' },
  { nclc: 7, reading: '453–498', listening: '458–502', writing: '10–11', speaking: '10–11' }
];

export const TEF_BANDS = [
  { nclc: 9, reading: '248–262', listening: '298–315', writing: '371–392', speaking: '371–392' },
  { nclc: 8, reading: '233–247', listening: '280–297', writing: '349–370', speaking: '349–370' },
  { nclc: 7, reading: '207–232', listening: '249–279', writing: '310–348', speaking: '310–348' }
];

const TCF_RANGES = {
  reading: [[549, 699, 10], [524, 548, 9], [499, 523, 8], [453, 498, 7], [406, 452, 6], [375, 405, 5], [342, 374, 4]],
  listening: [[549, 699, 10], [523, 548, 9], [503, 522, 8], [458, 502, 7], [398, 457, 6], [369, 397, 5], [331, 368, 4]],
  writing: [[16, 20, 10], [14, 15, 9], [12, 13, 8], [10, 11, 7], [7, 9, 6], [6, 6, 5], [4, 5, 4]],
  speaking: [[16, 20, 10], [14, 15, 9], [12, 13, 8], [10, 11, 7], [7, 9, 6], [6, 6, 5], [4, 5, 4]]
};

const TEF_RANGES = {
  reading: [[263, 300, 10], [248, 262, 9], [233, 247, 8], [207, 232, 7], [181, 206, 6], [151, 180, 5], [121, 150, 4]],
  listening: [[316, 360, 10], [298, 315, 9], [280, 297, 8], [249, 279, 7], [217, 248, 6], [181, 216, 5], [145, 180, 4]],
  writing: [[393, 450, 10], [371, 392, 9], [349, 370, 8], [310, 348, 7], [271, 309, 6], [226, 270, 5], [181, 225, 4]],
  speaking: [[393, 450, 10], [371, 392, 9], [349, 370, 8], [310, 348, 7], [271, 309, 6], [226, 270, 5], [181, 225, 4]]
};

export function examChoice(store) {
  const value = store?.exam;
  return value === 'tcf' ? 'tcf' : 'tef';
}

export function estimateNclc(exam, skill, score) {
  const n = Number(score);
  if (!Number.isFinite(n)) return null;
  const table = (exam === 'tcf' ? TCF_RANGES : TEF_RANGES)[skill];
  if (!table) return null;
  for (const [lo, hi, nclc] of table) if (n >= lo && n <= hi) return nclc;
  return n < table[table.length - 1][0] ? 3 : 10;
}

export function targetBand(exam, skill) {
  const bands = exam === 'tef' ? TEF_BANDS : TCF_BANDS;
  return bands.find((row) => row.nclc === 7)[skill] || '';
}
