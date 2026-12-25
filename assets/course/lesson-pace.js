/**
 * Lesson difficulty and new-vs-review pace. Stored on lpf-course-settings.
 * Missing keys keep the historical composer mix (backwards compatible).
 */
export const PACE_PRESETS = {
  gentle: { id: 'gentle', label: 'Gentle / More Review', newShare: 0.28, choices: 3, reviewBoost: 0.08 },
  balanced: { id: 'balanced', label: 'Balanced (Default)', newShare: null, choices: 4, reviewBoost: 0 },
  harder: { id: 'harder', label: 'Harder / More New Content', newShare: 0.72, choices: 5, reviewBoost: -0.04 }
};

export const NEW_SHARE_MIN = 0.2;
export const NEW_SHARE_MAX = 0.9;
export const CHOICE_COUNTS = [3, 4, 5];

export function clampNewShare(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return Math.min(NEW_SHARE_MAX, Math.max(NEW_SHARE_MIN, n));
}

export function lessonPaceOf(settings = {}) {
  const preset = PACE_PRESETS[settings.lessonPreset] || PACE_PRESETS.balanced;
  const custom = settings.lessonPreset === 'custom';
  const newShare = custom ? clampNewShare(settings.newShare) : preset.newShare;
  const choices = CHOICE_COUNTS.includes(Number(settings.choiceCount)) ? Number(settings.choiceCount) : preset.choices;
  return {
    preset: custom ? 'custom' : preset.id,
    newShare,
    choices,
    reviewBoost: custom ? 0 : preset.reviewBoost
  };
}

/** Apply a user new-share onto the stage mix. Mistakes stay put. */
export function applyLessonPace(mix, pace) {
  const out = { new: mix.new, mistakes: mix.mistakes, review: mix.review };
  if (!pace || pace.newShare == null) {
    if (pace?.reviewBoost) {
      out.review = Math.min(0.8, Math.max(0.1, out.review + pace.reviewBoost));
      out.new = Math.max(0.1, 1 - out.mistakes - out.review);
    }
    return out;
  }
  const room = Math.max(0.05, 1 - out.mistakes);
  out.new = Math.min(room - 0.05, Math.max(0.1, pace.newShare));
  out.review = Math.max(0.05, room - out.new);
  return out;
}

export function trimChoices(exercises, count = 4) {
  const n = CHOICE_COUNTS.includes(count) ? count : 4;
  return (exercises || []).map(ex => {
    if (!Array.isArray(ex.options) || ex.options.length <= n) return ex;
    const right = ex.options.filter(o => o.correct);
    const wrong = ex.options.filter(o => !o.correct);
    return { ...ex, options: [...right, ...wrong.slice(0, Math.max(1, n - right.length))] };
  });
}

export function paceLabel(pace) {
  if (!pace || pace.newShare == null) return 'Balanced: the usual mix of new material and review.';
  const neu = Math.round(pace.newShare * 100);
  return neu + '% new · ' + (100 - neu) + '% review and mistakes · ' + pace.choices + ' choices';
}
