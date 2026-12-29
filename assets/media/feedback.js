/** Animated lesson feedback: Lottie marks, confetti, shake. Honours reduced motion. */
const reduceMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

let lottieReady = null;
function loadLottie() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.lottie) return Promise.resolve(window.lottie);
  if (!lottieReady) {
    lottieReady = new Promise(resolve => {
      const s = document.createElement('script');
      s.src = 'assets/vendor/lottie/lottie_light.min.js';
      s.onload = () => resolve(window.lottie || null);
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
    });
  }
  return lottieReady;
}

function loadConfetti() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.confetti) return Promise.resolve(window.confetti);
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = 'assets/vendor/confetti/confetti.browser.js';
    s.onload = () => resolve(window.confetti || null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}

export async function playMark(kind, host) {
  if (!host || reduceMotion()) return;
  const lottie = await loadLottie();
  if (!lottie) return;
  host.replaceChildren();
  const anim = lottie.loadAnimation({
    container: host,
    renderer: 'svg',
    loop: false,
    autoplay: true,
    path: 'assets/media/lottie/' + kind + '.json'
  });
  host._lottie = anim;
}

export function shakeWrong(node) {
  if (!node || reduceMotion()) return;
  node.classList.remove('media-shake');
  void node.offsetWidth;
  node.classList.add('media-shake');
}

export async function celebrateLesson() {
  if (reduceMotion()) return;
  const confetti = await loadConfetti();
  if (!confetti) return;
  confetti({ particleCount: 90, spread: 68, origin: { y: 0.7 }, disableForReducedMotion: true });
}

export async function playStreak(host) {
  return playMark('streak', host);
}
