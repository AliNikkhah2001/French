/**
 * Adaptive lesson pacing. Consecutive lesson passes at or above PACE.high
 * move a slice of the review share into new material, inside a fixed cap and floor.
 * The two-lesson nudge in mixFor stays as it is; this layer is extra.
 */
export const PACE = {
  high: 90,
  step: 0.04,
  maxSteps: 5,
  newCap: 0.72,
  reviewFloor: 0.12
};

/** How many lesson sessions at the end of the log are all ≥ threshold. Other modes are ignored. */
export function highScoreStreak(sessions, threshold = PACE.high) {
  const lessons = (sessions || []).filter(s => s && s.mode === 'lesson');
  let n = 0;
  for (let i = lessons.length - 1; i >= 0; i -= 1) {
    if (Number(lessons[i].acc) >= threshold) n += 1;
    else break;
  }
  return n;
}

/** Shift review → new. Mistakes stay put. Review never drops under the floor; new never passes the cap. */
export function applyAdaptivePace(mix, streak = 0) {
  const out = { new: mix.new, mistakes: mix.mistakes, review: mix.review };
  const steps = Math.min(PACE.maxSteps, Math.max(0, streak | 0));
  if (!steps) return out;
  let take = Math.min(steps * PACE.step, Math.max(0, out.review - PACE.reviewFloor));
  out.review -= take;
  out.new += take;
  if (out.new > PACE.newCap) {
    const extra = out.new - PACE.newCap;
    out.new = PACE.newCap;
    out.review += extra;
  }
  return out;
}

export function paceSummary(streak) {
  const steps = Math.min(PACE.maxSteps, Math.max(0, streak | 0));
  const shift = Math.round(steps * PACE.step * 100);
  const cap = Math.round(PACE.maxSteps * PACE.step * 100);
  const floor = Math.round(PACE.reviewFloor * 100);
  if (!steps) {
    return { streak: 0, shift: 0, label: 'Rythme de départ : le mélange habituel de nouveau et de révision.' };
  }
  const noun = steps > 1 ? 'leçons' : 'leçon';
  return {
    streak,
    shift,
    label: `Rythme accéléré : ${streak} ${noun} à ${PACE.high} % ou plus d’affilée. +${shift} % de nouveau, pris sur la révision (plafond +${cap} %, révision au moins ${floor} %).`
  };
}
