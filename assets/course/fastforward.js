/**
 * Fast-Forward / placement: passing a locked Boss or band exam unlocks
 * every gating node up to that exam. A unit Boss never auto-passes a later band exam.
 */
const GATING = new Set(['lesson', 'story', 'checkpoint']);

export function isFastForwardExam(node) {
  return Boolean(node && node.kind === 'checkpoint');
}

export function nodesUnlockedByFastForward(index, examNode) {
  if (!examNode) return [];
  const pos = index.nodes.findIndex(n => n.id === examNode.id);
  if (pos < 0) return [];
  return index.nodes.slice(0, pos + 1).filter(n => {
    if (!GATING.has(n.kind)) return false;
    if (n.bandExam && n.id !== examNode.id) return false;
    return true;
  });
}

export function applyFastForward(progress, index, examNode, now = Date.now()) {
  const p = {
    done: { ...(progress.done || {}) },
    drills: { ...(progress.drills || {}) },
    xp: progress.xp || 0,
    lessonsFinished: progress.lessonsFinished || 0,
    fastForward: { ...(progress.fastForward || {}) }
  };
  const unlocked = [];
  nodesUnlockedByFastForward(index, examNode).forEach(n => {
    if (!p.done[n.id]) {
      p.done[n.id] = { at: now, viaFastForward: n.id !== examNode.id, exam: examNode.id };
      unlocked.push(n.id);
    }
  });
  p.fastForward[examNode.id] = { at: now, unlocked: unlocked.length };
  return { progress: p, unlocked };
}

export function canOfferFastForward(progress, index, node, nodeState) {
  if (!isFastForwardExam(node)) return false;
  if (progress?.done?.[node.id]) return false;
  return nodeState === 'locked' || nodeState === 'fastforward';
}
