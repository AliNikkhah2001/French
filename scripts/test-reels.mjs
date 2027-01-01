#!/usr/bin/env node
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeReelsSettings } from '../assets/reels/settings.js';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'assets/data/reels.json'), 'utf8'));

test('catalogue has 30+ reels and 5+ topics', () => {
  assert.ok(data.reels.length >= 30);
  assert.ok(new Set(data.reels.map(r => r.topic)).size >= 5);
});

test('YouTube reels store ids and timestamps only, never caption lines', () => {
  const yt = data.reels.filter(r => r.kind === 'youtube');
  assert.ok(yt.length >= 10);
  for (const r of yt) {
    assert.equal(r.videoId.length, 11);
    assert.ok(r.end > r.start);
    assert.equal(r.sentences, undefined);
    assert.equal(r.captions, undefined);
    assert.equal(r.transcript, undefined);
    assert.match(r.credits[0].licence, /YouTube embed/);
  }
});

test('audio reels reuse bundled Tatoeba files and French sentences', () => {
  const audio = data.reels.filter(r => r.kind === 'audio');
  assert.ok(audio.length >= 10);
  for (const r of audio) {
    assert.ok(r.audio.startsWith('assets/audio/tatoeba/'));
    assert.ok(r.sentences.length >= 1);
    assert.ok(r.sentences[0].fr);
    assert.match(r.credits[0].licence, /CC BY/);
  }
});

test('the Reels tab records a finished quiz through Step 6 recordReelQuiz', () => {
  const app = readFileSync(join(root, 'assets/app.js'), 'utf8');
  const feed = readFileSync(join(root, 'assets/reels/reels.js'), 'utf8');
  assert.match(app, /recordReelQuiz/);
  assert.match(app, /mountReels\(v, \{ onActivity: recordReelActivity \}\)/);
  assert.match(feed, /opts\.onActivity\?\.\(\{/);
  assert.match(feed, /reelId: reel\.id/);
});

test('every reel declares French audio and French captions', () => {
  for (const r of data.reels) {
    assert.equal(r.lang, 'fr');
    assert.equal(r.audioLang, 'fr');
    assert.equal(r.captionLang, 'fr');
  }
  assert.equal(data.reels.some(r => ['vid-goodness', 'vid-browser', 'vid-bitcoin'].includes(r.id)), false);
});

test('open video reels, if any, ship a local file and human-written WebVTT', () => {
  const video = data.reels.filter(r => r.kind === 'video');
  for (const r of video) {
    assert.ok(r.video.startsWith('assets/media/reels/'));
    assert.ok(r.vtt.startsWith('assets/reels/vtt/'));
    assert.match(r.credits[0].licence, /CC BY/);
  }
});

test('player CSS keeps captions and practice controls above the YouTube caption band', () => {
  const css = readFileSync(join(root, 'assets/reels/reels.css'), 'utf8');
  assert.match(css, /--reels-yt-captions:\s*calc\(env\(safe-area-inset-bottom, 0px\) \+ max\(156px, 20vh\)\)/);
  assert.match(css, /\.reels-caption\s*\{[^}]*bottom:\s*calc\(var\(--reels-yt-captions\) \+ 86px \+ var\(--reels-sub-nudge\)\)/s);
  assert.match(css, /\.reels-practice-actions\s*\{[^}]*bottom:\s*calc\(var\(--reels-yt-captions\) \+ 12px\)/s);
  assert.match(css, /@media \(orientation: landscape\), \(max-height: 640px\)/);
  assert.match(css, /flex-direction:\s*column/);
  assert.match(css, /\.reels-meaning, \.reels-gotit, \.reels-notyet\s*\{[^}]*min-height:\s*54px/s);
});

test('reels settings keep defaults and ignore unknown values', () => {
  const fresh = normalizeReelsSettings(null);
  assert.equal(fresh.showFr, true);
  assert.equal(fresh.size, 'm');
  assert.equal(fresh.density, 8);
  assert.equal(fresh.youtubeCc, true);
  const cleaned = normalizeReelsSettings({ size: 'huge', preset: 'nope', density: 7, nudge: 99, showEn: true });
  assert.equal(cleaned.size, 'm');
  assert.equal(cleaned.preset, 'cinema');
  assert.equal(cleaned.density, 8);
  assert.equal(cleaned.nudge, 48);
  assert.equal(cleaned.showEn, true);
});

test('every reel has a tap-only quiz of gist, detail and meaning', () => {
  for (const r of data.reels) {
    assert.ok(r.qs.length >= 2 && r.qs.length <= 3);
    const types = r.qs.map(q => q.type);
    assert.ok(types.includes('gist') || types.includes('choose'));
    for (const q of r.qs) {
      assert.equal(q.options.length >= 3, true);
      assert.equal('input' in q, false);
    }
  }
});
