#!/usr/bin/env node
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  YT_BLOCK_KEY,
  YT_PLAY_TIMEOUT_MS,
  youtubeReelsEnabled,
  sessionYoutubeBlocked,
  markYoutubeBlocked,
  clearYoutubeBlocked,
  visibleReels,
  visibleSeries,
  nextPlayableReel,
  watchYouTubePlayback
} from '../assets/reels/youtube-guard.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'assets/data/reels.json'), 'utf8'));

function memoryStore(init = {}) {
  const dataMap = { ...init };
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(dataMap, k) ? dataMap[k] : null; },
    setItem(k, v) { dataMap[k] = String(v); },
    removeItem(k) { delete dataMap[k]; }
  };
}

function fakePlayer({ playImpl } = {}) {
  const player = {
    state: -1,
    playCalls: 0,
    playVideo() {
      player.playCalls += 1;
      if (typeof playImpl === 'function') playImpl(player);
    },
    getPlayerState() { return player.state; }
  };
  return player;
}

test('YouTube reels are off unless the setting is explicitly true', () => {
  assert.equal(youtubeReelsEnabled({}), false);
  assert.equal(youtubeReelsEnabled({ showYoutubeReels: false }), false);
  assert.equal(youtubeReelsEnabled({ showYoutubeReels: true }), true);
});

test('default feed has no YouTube embed and still has enough clips', () => {
  const feed = visibleReels(data.reels, { showYoutube: youtubeReelsEnabled({}) });
  assert.equal(feed.some((r) => r.kind === 'youtube'), false);
  assert.ok(feed.length >= 20);
});

test('session flag remembers a YouTube block until Retry clears it', () => {
  const store = memoryStore();
  assert.equal(sessionYoutubeBlocked(store), false);
  markYoutubeBlocked(store);
  assert.equal(store.getItem(YT_BLOCK_KEY), '1');
  assert.equal(sessionYoutubeBlocked(store), true);
  clearYoutubeBlocked(store);
  assert.equal(sessionYoutubeBlocked(store), false);
});

test('hiding YouTube reels still leaves audio clips in the feed', () => {
  const hidden = visibleReels(data.reels, { showYoutube: false });
  assert.ok(hidden.length >= 10);
  assert.equal(hidden.every((r) => r.kind !== 'youtube'), true);
  assert.ok(hidden.some((r) => r.kind === 'audio'));
  const series = visibleSeries(data.series, data.reels, { showYoutube: false });
  assert.ok(series.length >= 1);
  assert.equal(series.some((s) => s.id === 'serie-alice'), false);
});

test('after a YouTube failure, local reels are preferred earlier in the feed', () => {
  const ranked = visibleReels(data.reels, { showYoutube: true, preferLocal: true });
  const firstYt = ranked.findIndex((r) => r.kind === 'youtube');
  const lastLocal = ranked.map((r) => r.kind !== 'youtube').lastIndexOf(true);
  assert.ok(firstYt === -1 || lastLocal < firstYt);
  const next = nextPlayableReel(ranked, ranked.find((r) => r.kind === 'youtube')?.id, { preferLocal: true });
  assert.ok(next);
  assert.notEqual(next.kind, 'youtube');
});

test('mocked player that never reaches PLAYING is treated as blocked', async () => {
  const player = fakePlayer();
  const result = await new Promise((resolve) => {
    watchYouTubePlayback(player, {
      timeoutMs: 30,
      onPlaying: () => resolve('playing'),
      onBlocked: () => resolve('blocked')
    });
  });
  assert.equal(result, 'blocked');
  assert.equal(player.playCalls, 1);
});

test('mocked player onError is treated as blocked immediately', async () => {
  const player = fakePlayer();
  const result = await new Promise((resolve) => {
    const watch = watchYouTubePlayback(player, {
      timeoutMs: 200,
      onPlaying: () => resolve('playing'),
      onBlocked: () => resolve('blocked')
    });
    watch.onError({ data: 150 });
  });
  assert.equal(result, 'blocked');
});

test('mocked player that reaches PLAYING is not blocked', async () => {
  const player = fakePlayer({
    playImpl(p) { p.state = 1; }
  });
  const result = await new Promise((resolve) => {
    const watch = watchYouTubePlayback(player, {
      timeoutMs: 80,
      onPlaying: () => resolve('playing'),
      onBlocked: () => resolve('blocked')
    });
    watch.onStateChange(1);
  });
  assert.equal(result, 'playing');
});

test('BUFFERING extends the wait instead of failing immediately', async () => {
  const player = fakePlayer();
  const started = Date.now();
  const result = await new Promise((resolve) => {
    const watch = watchYouTubePlayback(player, {
      timeoutMs: 40,
      bufferingGraceMs: 50,
      onPlaying: () => resolve({ kind: 'playing', ms: Date.now() - started }),
      onBlocked: () => resolve({ kind: 'blocked', ms: Date.now() - started })
    });
    watch.onStateChange(3);
    setTimeout(() => {
      player.state = 1;
      watch.onStateChange(1);
    }, 55);
  });
  assert.equal(result.kind, 'playing');
});

test('default play timeout stays short enough for a blocked embed', () => {
  assert.ok(YT_PLAY_TIMEOUT_MS >= 4000 && YT_PLAY_TIMEOUT_MS <= 9000);
});

test('Reels player source hides overlays and uses the official YouTube watch link', () => {
  const feed = readFileSync(join(root, 'assets/reels/reels.js'), 'utf8');
  const guard = readFileSync(join(root, 'assets/reels/youtube-guard.js'), 'utf8');
  const css = readFileSync(join(root, 'assets/reels/reels.css'), 'utf8');
  assert.match(feed, /watchYouTubePlayback/);
  assert.match(feed, /reels-blocked/);
  assert.match(feed, /YT_EMBED_HOST/);
  assert.match(guard, /youtube-nocookie\.com/);
  assert.match(feed, /reels\.blockedTitle/);
  assert.match(css, /\.reels-blocked/);
  assert.match(css, /\.reels-yt-blocked/);
});
