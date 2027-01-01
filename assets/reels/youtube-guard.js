/** Detect a YouTube embed that never plays, and keep Reels usable without it. */

export const YT_BLOCK_KEY = 'lpf-reels-yt-blocked';
export const YT_PLAY_TIMEOUT_MS = 7000;
export const YT_BUFFER_GRACE_MS = 4000;
export const YT_EMBED_HOST = 'https://www.youtube-nocookie.com';

export function youtubeReelsEnabled(settings) {
  return settings?.showYoutubeReels === true;
}

export function sessionYoutubeBlocked(storage = globalThis.sessionStorage) {
  try { return storage?.getItem(YT_BLOCK_KEY) === '1'; } catch { return false; }
}

export function markYoutubeBlocked(storage = globalThis.sessionStorage) {
  try { storage?.setItem(YT_BLOCK_KEY, '1'); } catch { /* private mode */ }
}

export function clearYoutubeBlocked(storage = globalThis.sessionStorage) {
  try { storage?.removeItem(YT_BLOCK_KEY); } catch { /* private mode */ }
}

export function visibleReels(reels, { showYoutube = true, preferLocal = false } = {}) {
  const list = (reels || []).filter((reel) => showYoutube || reel.kind !== 'youtube');
  if (!preferLocal) return list;
  return [...list.filter((reel) => reel.kind !== 'youtube'), ...list.filter((reel) => reel.kind === 'youtube')];
}

export function visibleSeries(series, reels, opts = {}) {
  const vis = visibleReels(reels, opts);
  return (series || []).filter((item) => vis.some((reel) => reel.series === item.id));
}

export function nextPlayableReel(reels, currentId, opts = {}) {
  const list = visibleReels(reels, opts);
  if (!list.length) return null;
  const index = list.findIndex((reel) => reel.id === currentId);
  const start = index < 0 ? 0 : index + 1;
  if (opts.preferLocal || opts.skipYoutube) {
    for (let n = 0; n < list.length; n += 1) {
      const reel = list[(start + n) % list.length];
      if (reel.kind !== 'youtube') return reel;
    }
  }
  return list[start % list.length];
}

export function youtubeWatchUrl(reel) {
  if (reel?.watchUrl) return reel.watchUrl;
  if (reel?.videoId) return 'https://www.youtube.com/watch?v=' + reel.videoId;
  return 'https://www.youtube.com/';
}

export function watchYouTubePlayback(player, opts = {}) {
  const timeoutMs = opts.timeoutMs ?? YT_PLAY_TIMEOUT_MS;
  const bufferingGraceMs = opts.bufferingGraceMs ?? YT_BUFFER_GRACE_MS;
  const setT = opts.setTimeoutFn || setTimeout;
  const clearT = opts.clearTimeoutFn || clearTimeout;
  let done = false;
  let timer = null;

  const finish = (ok) => {
    if (done) return;
    done = true;
    if (timer != null) clearT(timer);
    if (ok) opts.onPlaying?.();
    else opts.onBlocked?.();
  };

  const arm = (ms) => {
    if (done) return;
    if (timer != null) clearT(timer);
    timer = setT(() => {
      let state = -1;
      try { state = player.getPlayerState?.() ?? -1; } catch { state = -1; }
      finish(state === 1);
    }, ms);
  };

  const api = {
    onStateChange(state) {
      const code = state && typeof state === 'object' ? state.data : state;
      if (code === 1) finish(true);
      else if (code === 3) arm(timeoutMs + bufferingGraceMs);
    },
    onError() { finish(false); },
    cancel() {
      done = true;
      if (timer != null) clearT(timer);
      timer = null;
    }
  };

  arm(timeoutMs);
  try { player.playVideo?.(); } catch { /* embed may ignore play */ }
  try { if (player.getPlayerState?.() === 1) finish(true); } catch { /* ignore */ }
  return api;
}
