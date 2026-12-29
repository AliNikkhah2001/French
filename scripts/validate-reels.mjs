#!/usr/bin/env node
/**
 * Validates assets/data/reels.json:
 * - 30+ reels across 5+ topics;
 * - YouTube items have videoId/start/end and no copied caption or transcript fields;
 * - audio items point at bundled Tatoeba files with an allowed licence;
 * - every reel has credits, a glossary and tap-only questions.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/reels.json'), 'utf8'));
const listen = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/data/listen.json'), 'utf8'));
const frenchAudio = new Map();
for (const set of listen.sets || []) {
  for (const seg of set.segments || []) {
    if (seg.audio) frenchAudio.set(seg.audio, seg);
  }
}
const errors = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const TOPICS = new Set(['cafe', 'travail', 'logement', 'voyage', 'culture', 'tcf']);
const LEVELS = new Set(['A1', 'A2', 'B1', 'B2']);
const OPEN = /^(Public domain|Domaine public|CC0 1\.0|CC BY(-SA)? [34]\.0|CC BY-NC [34]\.0|YouTube embed \(official IFrame player\))$/;
const FORBIDDEN_YT = ['sentences', 'captions', 'caption', 'transcript', 'vtt', 'srt', 'subtitle', 'subtitles', 'captionText', 'cc'];
const TYPES = new Set(['choose', 'gist', 'meaning', 'tfng']);

if (!Array.isArray(data.reels)) err('reels.json', 'reels array missing');
if ((data.reels || []).length < 30) err('reels.json', 'need 30 or more reels');
const topics = new Set((data.reels || []).map(r => r.topic));
if (topics.size < 5) err('reels.json', 'need 5 or more topics');

const ids = new Set();
for (const r of data.reels || []) {
  const where = 'reel ' + r.id;
  if (!r.id) err(where, 'missing id');
  if (ids.has(r.id)) err(where, 'duplicate id');
  ids.add(r.id);
  if (!TOPICS.has(r.topic)) err(where, 'unknown topic ' + r.topic);
  if (!LEVELS.has(r.level)) err(where, 'unknown level ' + r.level);
  if (!r.title) err(where, 'missing title');
  if (r.lang !== 'fr' || r.audioLang !== 'fr' || r.captionLang !== 'fr') err(where, 'reel must declare lang, audioLang and captionLang as fr');
  if (!r.langEvidence) err(where, 'reel must record how French audio and captions were verified');
  if (!r.poster) err(where, 'missing poster');
  if (r.kind === 'youtube' && !/^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/hqdefault\.jpg$/.test(r.poster || '')) err(where, 'YouTube poster must be the official i.ytimg thumbnail');
  if (r.kind !== 'youtube' && r.poster && !fs.existsSync(path.join(ROOT, r.poster))) err(where, 'missing poster file ' + r.poster);
  if (!r.posterCredit?.by || !r.posterCredit?.url || !r.posterCredit?.licence) err(where, 'poster credit needs by, url and licence');
  if (!r.credits?.length) err(where, 'missing credits');
  (r.credits || []).forEach(c => {
    if (!c.by || !c.url) err(where, 'credit needs by and url');
    if (!OPEN.test(c.licence || '')) err(where, 'licence not allowed: ' + c.licence);
  });
  if (!Array.isArray(r.glossary) || r.glossary.length < 5) err(where, 'need 5+ glossary items');
  (r.glossary || []).forEach(g => { if (!g.fr) err(where, 'glossary item needs fr'); });
  if (!Array.isArray(r.qs) || r.qs.length < 2 || r.qs.length > 3) err(where, 'need 2–3 questions');
  (r.qs || []).forEach(q => {
    if (!TYPES.has(q.type)) err(where + ' ' + q.id, 'question type not tap-only');
    if ('input' in q || q.typed) err(where + ' ' + q.id, 'typed answers are not allowed');
    if (!Array.isArray(q.options) || q.options.length < 3) err(where + ' ' + q.id, 'needs 3+ options');
    if (!(q.answer >= 0 && q.answer < (q.options || []).length)) err(where + ' ' + q.id, 'answer index out of range');
    if (r.level === 'A1' && !q.hint) err(where + ' ' + q.id, 'A1 question needs an English hint');
  });
  if (r.pending) {
    if (r.subs !== 'pending') err(where, 'pending reel must set subs to pending');
  } else if (r.kind === 'youtube') {
    if (r.subs !== 'youtube') err(where, 'YouTube reel must declare subs youtube');
    if (!Array.isArray(r.cues) || !r.cues.length) err(where, 'YouTube reel needs timed glossary cues');
    (r.cues || []).forEach((cue) => {
      if (!cue.fr) err(where, 'cue needs fr');
      if (String(cue.fr).trim().split(/\s+/).length > 4) err(where, 'YouTube cue must stay a short glossary cue');
      if (!(cue.start >= r.start && cue.end <= r.end + 0.05 && cue.end > cue.start)) err(where, 'cue falls outside the clip');
    });
  } else if (r.kind === 'audio') {
    if (r.subs !== 'own') err(where, 'audio reel must declare its own synced track');
    if (!Array.isArray(r.track) || !r.track.length) err(where, 'audio reel needs a synced track');
    (r.track || []).forEach((cue) => {
      if (!(cue.start >= 0 && cue.end <= (r.dur || 0) + 0.05 && cue.end > cue.start)) err(where, 'track cue falls outside the clip');
    });
  }
  if (r.kind === 'youtube') {
    const allowed = new Set(['Easy French', 'innerFrench', 'Alice Ayel', 'alice ayel', 'Français avec Pierre', 'Le français des affaires', 'Le français des affaires / CCI Paris Île-de-France']);
    if (!allowed.has(r.channel)) err(where, 'YouTube reel must be from a verified French-speaking channel');
    if (!/^[A-Za-z0-9_-]{11}$/.test(r.videoId || '')) err(where, 'bad videoId');
    if (!(r.start >= 0) || !(r.end > r.start)) err(where, 'start/end required');
    for (const key of FORBIDDEN_YT) if (key in r) err(where, 'YouTube item must not store caption field ' + key);
    const blob = JSON.stringify(r);
    if (/"sentences"\s*:|"captions"\s*:|"transcript"\s*:/.test(blob)) err(where, 'YouTube item must not store caption payloads');
  } else if (r.kind === 'video') {
    if (!r.video || !fs.existsSync(path.join(ROOT, r.video))) err(where, 'missing video ' + r.video);
    if (r.pending) {
      /* transcript comes later from the Kaggle notebook */
    } else {
      if (!r.vtt || !fs.existsSync(path.join(ROOT, r.vtt))) err(where, 'missing vtt ' + r.vtt);
      const vtt = fs.readFileSync(path.join(ROOT, r.vtt), 'utf8');
      if (!vtt.startsWith('WEBVTT')) err(where, 'vtt must start with WEBVTT');
    }
  } else if (r.kind === 'audio') {
    if (!r.audio || !fs.existsSync(path.join(ROOT, r.audio))) err(where, 'missing audio ' + r.audio);
    if (!r.sentences?.length) err(where, 'audio reel needs Tatoeba sentences');
    const seg = frenchAudio.get(r.audio);
    if (!seg || seg.lang !== 'fr') err(where, 'Tatoeba audio is not verified as French in listen.json');
    (r.sentences || []).forEach(s => {
      if (!s.fr) err(where, 'audio sentence needs French text');
      if (!s.tatoeba) err(where, 'audio sentence needs a Tatoeba id');
      const hit = (seg?.sentences || []).find(x => x.tatoeba === s.tatoeba);
      if (hit && hit.lang && hit.lang !== 'fr') err(where, 'Tatoeba sentence ' + s.tatoeba + ' is not French');
    });
    (r.credits || []).forEach(c => {
      if (!/CC BY/.test(c.licence || '')) err(where, 'audio licence must be a reusable CC BY licence');
    });
  } else err(where, 'kind must be youtube, audio or video');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('reels check: ' + data.reels.length + ' reels, ' + topics.size + ' topics.');
