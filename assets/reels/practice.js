/** Reels practice: useful word picks, adaptive questions, timed cue lookup.
 * Pure functions so the same rules run in the player and in unit tests.
 */

export const SKIP = new Set([
  'bonjour', 'bonsoir', 'salut', 'coucou', 'merci', 'pardon', 'oui', 'non',
  'et', 'ou', 'où', 'le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'au', 'aux',
  'je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles', 'me', 'te', 'se',
  'moi', 'toi', 'lui', 'leur', 'y', 'en', 'ce', 'cet', 'cette', 'ces',
  'qui', 'que', 'quoi', 'dont', 'à', 'a', 'dans', 'sur', 'sous', 'pour', 'par',
  'avec', 'sans', 'chez', 'pas', 'ne', 'plus', 'très', 'tres', 'bien', 'mal',
  'être', 'etre', 'avoir', 'faire', 'aller', 'dire', 'voir', 'ça', 'ca',
  'est', 'sont', 'suis', 'es', 'sommes', 'êtes', 'etes', 'ai', 'as', 'avons', 'avez', 'ont',
  'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'son', 'sa', 'ses', 'notre', 'votre',
  'mais', 'donc', 'car', 'si', 'comme', 'aussi', 'ici', 'là', 'la',
  'monsieur', 'madame', 'mademoiselle', 'svp', 'sil', 'vous',
  'j', 'l', 'd', 'n', 's', 'c', 'qu', 'm', 't', 'ai', 'as', 'ont'
]);

const FUNCTION_POS = new Set(['DET', 'PRON', 'ADP', 'AUX', 'CONJ', 'PART', 'SCONJ', 'CCONJ']);
const CONTENT_POS = new Set(['NOUN', 'VERB', 'ADJ', 'ADV', 'nom', 'verbe', 'adj', 'adv']);

export function foldWord(word) {
  return String(word || '')
    .toLowerCase()
    .replace(/[^a-zàâäéèêëïîôùûüçœ'-]/gi, '')
    .replace(/['’]$/g, '');
}

export function tokensOf(text) {
  const out = [];
  String(text || '').split(/[^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ'-]+/).forEach((raw) => {
    const word = raw.replace(/^['’-]+|['’-]+$/g, '');
    if (!word) return;
    const elided = word.match(/^(?:[jlmtcsd]|qu)['’](.+)$/i);
    out.push(elided ? elided[1] : word);
  });
  return out.filter(Boolean);
}

export function clipSeconds(reel) {
  if (reel?.kind === 'youtube') return Math.max(0, (reel.end || 0) - (reel.start || 0));
  return Number(reel?.dur) || 0;
}

/** About one item per 18 seconds, at least 3 and at most 12, never more than the candidates. */
export function practiceCount(seconds, candidates) {
  const n = Math.max(0, candidates | 0);
  if (!n) return 0;
  const byTime = Math.round((Number(seconds) || 0) / 18);
  const target = Math.min(12, Math.max(3, byTime || 3));
  return Math.min(n, Math.max(n < 3 ? n : 3, Math.min(target, n)));
}

export function indexCefr(pack) {
  const map = new Map();
  for (const row of pack?.words || []) {
    if (row?.lemma) map.set(foldWord(row.lemma), row);
  }
  return map;
}

function lemmaOf(word, cefr, dictLemma) {
  const folded = foldWord(word);
  if (dictLemma) return foldWord(dictLemma);
  if (cefr?.has(folded)) return folded;
  return folded;
}

export function isSkipped(word, lemma) {
  const a = foldWord(word);
  const b = foldWord(lemma || word);
  return !a || a.length < 3 || SKIP.has(a) || SKIP.has(b);
}

function levelScore(level) {
  if (level === 'A2' || level === 'B1') return 6;
  if (level === 'B2') return 4;
  if (level === 'A1') return 1;
  return 2;
}

function topicBoost(lemma, reel) {
  const bag = foldWord([reel?.topic, reel?.title, reel?.id].filter(Boolean).join(' '));
  return bag.includes(foldWord(lemma)) ? 2 : 0;
}

export function scoreCandidate(item, reel) {
  const pos = item.pos || '';
  let score = levelScore(item.level);
  if (CONTENT_POS.has(pos) || !pos) score += 3;
  if (FUNCTION_POS.has(pos)) score -= 8;
  if ((item.rank || 9999) < 80) score -= 2;
  if ((item.rank || 0) > 400 && (item.rank || 0) < 4000) score += 1;
  score += topicBoost(item.lemma, reel);
  return score;
}

/**
 * Rank words spoken in the clip. `spoken` is [{ word, lemma, sentence, start, end, en }].
 * known is a Set of folded lemmas.
 */
export function pickPracticeWords(spoken, opts = {}) {
  const reel = opts.reel || {};
  const known = opts.known || new Set();
  const cefr = opts.cefr || new Map();
  const seen = new Set();
  const ranked = [];
  for (const row of spoken || []) {
    const lemma = lemmaOf(row.word, cefr, row.lemma);
    const mapped = cefr.get(lemma)?.lemma || lemma;
    if (isSkipped(row.word, mapped) || isSkipped(mapped, mapped) || known.has(lemma) || known.has(foldWord(row.word))) continue;
    if (seen.has(lemma)) continue;
    const meta = cefr.get(lemma) || {};
    if (FUNCTION_POS.has(meta.pos)) continue;
    if (meta.level === 'A1' && (meta.rank || 999) < 250 && !CONTENT_POS.has(meta.pos)) continue;
    seen.add(lemma);
    ranked.push({
      fr: row.word,
      lemma,
      en: row.en || meta.en || '',
      sentence: row.sentence || '',
      start: row.start,
      end: row.end,
      level: meta.level || '',
      pos: meta.pos || '',
      rank: meta.rank || 9999,
      gender: row.gender || meta.g || '',
      score: 0
    });
  }
  ranked.forEach((item) => { item.score = scoreCandidate(item, reel); });
  ranked.sort((a, b) => b.score - a.score || a.rank - b.rank || a.lemma.localeCompare(b.lemma));

  const want = practiceCount(clipSeconds(reel), ranked.length);
  const picked = [];
  const usedSentence = new Set();
  for (const item of ranked) {
    if (picked.length >= want) break;
    const key = item.sentence || item.lemma;
    if (item.sentence && usedSentence.has(key) && picked.length + 1 < want && ranked.length > want) continue;
    usedSentence.add(key);
    picked.push(item);
  }
  if (picked.length < want) {
    for (const item of ranked) {
      if (picked.length >= want) break;
      if (!picked.includes(item)) picked.push(item);
    }
  }
  picked.sort((a, b) => (a.start ?? 0) - (b.start ?? 0));
  return picked;
}

export function spokenFromReel(reel) {
  const out = [];
  if (reel?.track?.length) {
    for (const cue of reel.track) {
      const words = cue.words?.length ? cue.words : tokensOf(cue.fr).map((w) => ({ w }));
      for (const word of words) {
        out.push({
          word: word.w || word.fr || word,
          lemma: word.lemma,
          sentence: cue.fr,
          start: word.start ?? cue.start,
          end: word.end ?? cue.end,
          en: cue.en || ''
        });
      }
    }
    return out;
  }
  if (reel?.sentences?.length) {
    for (const sentence of reel.sentences) {
      for (const word of tokensOf(sentence.fr)) {
        out.push({ word, sentence: sentence.fr, en: sentence.en || '' });
      }
    }
    return out;
  }
  for (const cue of reel?.cues || reel?.glossary || []) {
    const label = cue.fr || '';
    const word = tokensOf(label).slice(-1)[0] || label;
    out.push({
      word,
      lemma: cue.lemma,
      sentence: cue.context || label,
      start: cue.start,
      end: cue.end,
      en: cue.en || ''
    });
  }
  return out;
}

export function knownLemmas({ deck = {}, srs = {}, finished = [] } = {}) {
  const known = new Set();
  Object.keys(deck || {}).forEach((lemma) => known.add(foldWord(lemma)));
  Object.entries(srs || {}).forEach(([key, value]) => {
    const lemma = key.includes(':') ? key.slice(key.indexOf(':') + 1) : key;
    if ((value?.box || 0) >= 2) known.add(foldWord(lemma));
  });
  (finished || []).forEach((lemma) => known.add(foldWord(lemma)));
  return known;
}

export function finishedUnitLemmas(index, progress) {
  const done = progress?.done || {};
  const out = [];
  for (const unit of index?.units || []) {
    const nodes = unit.nodes || [];
    if (nodes.length && nodes.every((id) => done[id])) out.push(...(index.lemmas?.[unit.id] || []));
  }
  return out;
}

function shuffle(list, seed = 1) {
  const arr = list.slice();
  let s = seed;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function distractors(answer, pool, n = 2) {
  const out = [];
  for (const item of pool) {
    if (!item || item === answer || out.includes(item)) continue;
    out.push(item);
    if (out.length >= n) break;
  }
  while (out.length < n) out.push(out.length ? 'autre chose' : 'rien');
  return out;
}

export function questionCount(wordCount, { allRight = false, missed = 0 } = {}) {
  let n = Math.min(12, Math.max(3, wordCount || 3));
  if (allRight) n = Math.max(3, n - 1);
  if (missed) n = Math.min(12, n + Math.min(missed, 3));
  return n;
}

/** Mixed tap-only questions. Gap and true/false use our own sentence when the reel has one. */
export function buildQuestions(reel, words, opts = {}) {
  const missed = new Set((opts.missed || []).map(foldWord));
  const allRight = Boolean(opts.allRight);
  const poolFr = [...new Set([
    ...words.map((w) => w.lemma || w.fr),
    ...(reel.glossary || []).map((g) => tokensOf(g.fr).slice(-1)[0]).filter(Boolean),
    'train', 'médecin', 'fenêtre'
  ])];
  const poolEn = [...new Set([
    ...words.map((w) => w.en).filter(Boolean),
    'to sleep', 'a station', 'the window', 'yesterday'
  ])];
  const review = words.filter((w) => missed.has(foldWord(w.lemma || w.fr)));
  const ordered = [...review, ...words.filter((w) => !review.includes(w))];
  const want = questionCount(words.length, { allRight, missed: review.length });
  const qs = [];
  const scene = (reel.qs || []).filter((q) => q.type === 'gist' || q.type === 'choose');

  const push = (q) => { if (qs.length < want) qs.push(q); };

  ordered.forEach((word, i) => {
    const lemma = word.lemma || word.fr;
    if (i % 5 === 0 && word.en) {
      const options = shuffle([word.en, ...distractors(word.en, poolEn)], i + 3);
      push({
        id: 'm-' + lemma, type: 'meaning', stem: 'Que veut dire « ' + lemma + ' » ?',
        hint: 'What does this word mean?', options, answer: options.indexOf(word.en),
        optLang: 'en', en: word.en, why: word.sentence || lemma
      });
    } else if (i % 5 === 1) {
      const options = shuffle([lemma, ...distractors(lemma, poolFr)], i + 5);
      push({
        id: 'h-' + lemma, type: 'heard', stem: 'Quel mot avez-vous entendu ?',
        hint: 'Which word did you hear?', options, answer: options.indexOf(lemma),
        en: word.en || '', why: word.sentence || lemma
      });
    } else if (i % 5 === 2 && word.sentence && word.sentence.includes(' ')) {
      const blank = word.sentence.replace(new RegExp(word.fr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '___');
      if (blank.includes('___')) {
        push({
          id: 'g-' + lemma, type: 'gap', stem: 'Complétez la phrase.',
          hint: 'Fill the gap in the subtitle.', text: blank,
          chips: shuffle([word.fr, ...distractors(word.fr, poolFr).slice(0, 2)], i + 7),
          answer: word.fr, en: word.en || '', why: word.sentence
        });
      }
    } else if (i % 5 === 3 && word.sentence) {
      push({
        id: 't-' + lemma, type: 'tfng', stem: 'Vrai ou faux ?',
        hint: 'True or false?', statement: word.sentence, answer: 'V',
        en: word.en || '', why: 'This sentence is in the clip.'
      });
    } else if (scene.length) {
      const base = scene[i % scene.length];
      push({ ...base, id: 's-' + lemma + '-' + i });
    }
  });

  scene.forEach((q, i) => push({ ...q, id: q.id || ('scene-' + i) }));
  while (qs.length < Math.min(want, 3) && words[0]) {
    const word = words[qs.length % words.length];
    const lemma = word.lemma || word.fr;
    const options = shuffle([lemma, ...distractors(lemma, poolFr)], qs.length + 11);
    qs.push({
      id: 'fill-' + qs.length, type: 'heard', stem: 'Quel mot avez-vous entendu ?',
      hint: 'Which word did you hear?', options, answer: options.indexOf(lemma),
      en: word.en || '', why: word.sentence || lemma
    });
  }
  return qs.slice(0, want);
}

export function cueAtTime(cues, time) {
  return (cues || []).find((c) => time >= c.start && time < c.end) || null;
}

export function clipBounds(reel) {
  if (reel?.kind === 'youtube') return { start: Number(reel.start) || 0, end: Number(reel.end) || 0 };
  return { start: 0, end: Number(reel?.dur) || 0 };
}

export function timedCuesFor(reel, extra) {
  if (extra?.length) return extra;
  if (reel?.kind === 'audio') return reel.track || [];
  if (reel?.kind === 'youtube') return reel.cues || [];
  return reel?.track || reel?.cues || [];
}

function cueText(reel, cue) {
  if (!cue) return '';
  if (reel?.kind === 'youtube') return cue.context || cue.fr || '';
  return cue.fr || cue.text || '';
}

function cueWord(cue, reel, index) {
  const raw = cue?.lemma || cue?.fr || '';
  const word = tokensOf(raw).filter((part) => !isSkipped(part, part)).slice(-1)[0]
    || tokensOf(cueText(reel, cue)).filter((part) => !isSkipped(part, part)).slice(-1)[0];
  if (word) return word;
  const gloss = (reel?.glossary || [])[index % Math.max(1, (reel?.glossary || []).length)];
  return tokensOf(gloss?.fr || 'mot').slice(-1)[0] || 'mot';
}

function checkpointQuestion(reel, cue, index) {
  const text = cueText(reel, cue);
  const word = cueWord(cue, reel, index);
  const en = cue?.en || (reel.glossary || []).find((g) => foldWord(g.fr).includes(foldWord(word)))?.en || '';
  const pool = [...new Set([
    word,
    ...(reel.glossary || []).flatMap((g) => tokensOf(g.fr)),
    'train', 'médecin', 'fenêtre'
  ])].filter((item) => item && foldWord(item) !== foldWord(word));
  const kind = index % 4;
  if (kind === 0 && en) {
    const options = shuffle([en, ...distractors(en, ['to sleep', 'a station', 'the window', 'yesterday'])], index + 3);
    return {
      id: 'cp-m-' + index, type: 'meaning', stem: 'Que veut dire « ' + word + ' » ?',
      hint: 'What does this word mean?', options, answer: options.indexOf(en),
      optLang: 'en', en, why: text || word
    };
  }
  if (kind === 1) {
    const options = shuffle([word, ...distractors(word, pool)], index + 5);
    return {
      id: 'cp-h-' + index, type: 'heard', stem: 'Quel mot avez-vous entendu ?',
      hint: 'Which word did you hear?', options, answer: options.indexOf(word),
      en, why: text || word
    };
  }
  if (kind === 2 && text.includes(' ')) {
    const blank = text.replace(new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '___');
    if (blank.includes('___')) {
      return {
        id: 'cp-g-' + index, type: 'gap', stem: 'Complétez la phrase.',
        hint: 'Fill the gap from the line you just heard.', text: blank,
        chips: shuffle([word, ...distractors(word, pool).slice(0, 2)], index + 7),
        answer: word, en, why: text
      };
    }
  }
  return {
    id: 'cp-t-' + index, type: 'tfng', stem: 'Vrai ou faux ?',
    hint: 'True or false?', statement: text || ('On entend « ' + word + ' ».'),
    answer: 'V', en, why: text || word
  };
}

/** Checkpoints sit on cue ends, about one per `interval` seconds, and cover the whole clip. */
export function buildCheckpoints(reel, opts = {}) {
  const interval = Number(opts.interval);
  if (!interval) return [];
  const { start, end } = clipBounds(reel);
  if (!(end > start)) return [];
  const cues = timedCuesFor(reel, opts.cues).slice().sort((a, b) => a.start - b.start);
  const points = [];
  const pushAt = (cue, at) => {
    if (!(at > start + 0.25 && at < end - 0.05)) return;
    if (points.some((point) => Math.abs(point.at - at) < 0.35)) return;
    points.push({
      id: (reel.id || 'reel') + '@' + at.toFixed(2),
      at,
      cue: cue || null,
      question: checkpointQuestion(reel, cue, points.length)
    });
  };
  let cursor = start + Math.min(interval, Math.max(1.2, (end - start) / 2));
  while (cursor < end - 0.15) {
    const cue = cues.find((row) => row.end >= cursor - 0.05 && row.end <= cursor + interval * 0.55)
      || cueAtTime(cues, cursor)
      || cues.filter((row) => row.end <= cursor + 0.05).slice(-1)[0]
      || cues[0]
      || null;
    const at = cue && cue.end > start && cue.end < end ? cue.end : Math.min(end - 0.1, cursor);
    pushAt(cue, at);
    cursor = (points.length ? points[points.length - 1].at : cursor) + interval;
  }
  if (!points.length) {
    const cue = cues[0] || null;
    pushAt(cue, cue && cue.end < end ? cue.end : Math.min(end - 0.1, start + (end - start) * 0.6));
  }
  return points;
}

/** Seeking forward skips checkpoints already passed. Answered ones stay answered. */
export function checkpointDue(points, time, state, previousTime) {
  const answered = state?.answered || new Set();
  const skipped = state?.skipped || new Set();
  if (previousTime != null && time > previousTime + 1.25) {
    for (const point of points) {
      if (point.at > previousTime && point.at < time - 0.05 && !answered.has(point.id)) skipped.add(point.id);
    }
  }
  return points.find((point) => !answered.has(point.id) && !skipped.has(point.id) && time >= point.at && time < point.at + 1.4) || null;
}
