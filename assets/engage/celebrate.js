/** Celebration overlay after a session: XP count-up, goal ring, streak flame, confetti. */

function reducedMotion() {
  return Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
}

function reducedTransparency() {
  return Boolean(globalThis.matchMedia?.('(prefers-reduced-transparency: reduce)')?.matches);
}

export function countUp(node, from, to, ms = 700) {
  if (!node) return;
  if (reducedMotion() || ms <= 0) {
    node.textContent = String(to);
    return;
  }
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = String(Math.round(from + (to - from) * eased));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function burstConfetti(canvas) {
  if (!canvas || reducedMotion()) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width = canvas.clientWidth || 390;
  const h = canvas.height = canvas.clientHeight || 844;
  const colors = ['#f5c542', '#1f7a45', '#2457c5', '#c0392b', '#ffffff'];
  const bits = Array.from({ length: 80 }, () => ({
    x: Math.random() * w,
    y: -20 - Math.random() * 80,
    r: 3 + Math.random() * 4,
    vy: 2 + Math.random() * 3,
    vx: -1.5 + Math.random() * 3,
    c: colors[Math.floor(Math.random() * colors.length)],
    a: 1
  }));
  const t0 = performance.now();
  const frame = (now) => {
    ctx.clearRect(0, 0, w, h);
    bits.forEach(b => {
      b.x += b.vx;
      b.y += b.vy;
      b.a = Math.max(0, 1 - (now - t0) / 1600);
      ctx.globalAlpha = b.a;
      ctx.fillStyle = b.c;
      ctx.fillRect(b.x, b.y, b.r, b.r * 1.4);
    });
    ctx.globalAlpha = 1;
    if (now - t0 < 1600) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, w, h);
  };
  requestAnimationFrame(frame);
}

export function celebrateClassNames() {
  return {
    motion: reducedMotion() ? ' reduce-motion' : '',
    transparency: reducedTransparency() ? ' reduce-transparency' : ''
  };
}
