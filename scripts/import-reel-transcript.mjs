#!/usr/bin/env node
/** Import a Kaggle Whisper JSON transcript into a reel's timed track.
 * Usage: node scripts/import-reel-transcript.mjs path/to/reel-id.json
 * The JSON must contain reelId and segments with start, end, text, and optional words.
 * YouTube reels are rejected: their caption text must stay on YouTube.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2];
if (!input) {
  console.error('usage: node scripts/import-reel-transcript.mjs transcript.json');
  process.exit(1);
}
const payload = JSON.parse(fs.readFileSync(input, 'utf8'));
const reelsPath = path.join(ROOT, 'assets/data/reels.json');
const data = JSON.parse(fs.readFileSync(reelsPath, 'utf8'));
const reel = data.reels.find((r) => r.id === payload.reelId);
if (!reel) {
  console.error('unknown reel ' + payload.reelId);
  process.exit(1);
}
if (reel.kind === 'youtube') {
  console.error('YouTube caption text cannot be imported');
  process.exit(1);
}
const dur = reel.kind === 'youtube' ? (reel.end - reel.start) : (reel.dur || 0);
const track = (payload.segments || []).map((seg) => ({
  start: Number(seg.start) || 0,
  end: Number(seg.end) || 0,
  fr: String(seg.text || seg.fr || '').trim(),
  en: seg.en || '',
  words: (seg.words || []).map((w) => ({
    w: w.word || w.w,
    start: Number(w.start) || 0,
    end: Number(w.end) || 0
  }))
})).filter((seg) => seg.fr);
if (!track.length) {
  console.error('no segments');
  process.exit(1);
}
for (const cue of track) {
  if (!(cue.start >= 0 && cue.end > cue.start && (!dur || cue.end <= dur + 0.25))) {
    console.error('segment outside clip: ' + cue.fr);
    process.exit(1);
  }
}
reel.track = track;
reel.subs = 'own';
reel.pending = false;
if (reel.kind === 'audio' && !reel.sentences) {
  reel.sentences = track.map((cue) => ({ fr: cue.fr, en: cue.en || '' }));
}
fs.writeFileSync(reelsPath, JSON.stringify(data, null, 2) + '\n');
console.log('imported ' + track.length + ' cues into ' + reel.id);
