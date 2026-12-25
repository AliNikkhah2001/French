/** Compact helpers for tap-only class homework. */
export function choose(id, prompt, answer, wrongs, en, why, extra = {}) {
  const seen = new Set();
  const texts = [answer, ...wrongs].filter(t => {
    const k = String(t);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return {
    id,
    sheet: extra.sheet,
    week: extra.week,
    sourceCount: extra.sourceCount || 1,
    extra: Boolean(extra.extra),
    type: 'choose',
    prompt,
    answer,
    options: texts.map(text => ({ text, correct: text === answer })),
    en,
    why,
    answerFr: extra.answerFr || answer,
    label: extra.label || 'Choisissez la bonne réponse'
  };
}

export function gap(id, fr, answer, bank, en, why, extra = {}) {
  const chips = [answer, ...bank].filter((t, i, a) => t && a.indexOf(t) === i);
  return {
    id,
    sheet: extra.sheet,
    week: extra.week,
    sourceCount: extra.sourceCount || 1,
    extra: Boolean(extra.extra),
    type: 'gap',
    prompt: fr.includes('___') ? fr : fr.replace('____', '___').replace('__', '___'),
    answer,
    options: chips.map(text => ({ text, correct: text === answer })),
    en,
    why,
    answerFr: extra.answerFr || String(fr).replace('___', answer).replace('____', answer),
    label: extra.label || 'Complétez'
  };
}

export function toEngineExercise(item, index = 0) {
  const options = (item.options || []).map(o => ({ ...o }));
  if (item.type === 'gap') {
    return {
      type: 'gap', fmt: 'see', uid: item.id + '#' + index, itemIds: [],
      prompt: { fr: item.prompt, text: item.en, label: item.label },
      options, answerFr: item.answerFr, en: item.en, why: item.why,
      conceptTitle: 'Devoir de classe', conceptRule: item.why
    };
  }
  return {
    type: 'choose', fmt: 'see', uid: item.id + '#' + index, itemIds: [],
    prompt: { text: item.prompt, label: item.label },
    options, answerFr: item.answerFr, en: item.en, why: item.why,
    conceptTitle: 'Devoir de classe', conceptRule: item.why
  };
}
