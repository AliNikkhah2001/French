#!/usr/bin/env node
/**
 * Build-time media for visual lessons.
 * - Bundles Fluent Emoji Color SVGs (MIT) for course picture cards.
 * - Optionally downloads Unsplash / Pexels photos when API keys are present.
 * - Downloads Lingua Libre word recordings (CC BY-SA 4.0) from Wikimedia Commons.
 *
 * Usage: node scripts/build-media.mjs
 * Env (optional): UNSPLASH_ACCESS_KEY, PEXELS_API_KEY, FLUENT_EMOJI_DIR
 */
import { COURSE } from '../assets/course/content.js';
import { mkdir, writeFile, readFile, copyFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mediaRoot = join(root, 'assets', 'media');
const emojiRoot = join(mediaRoot, 'emoji');
const audioRoot = join(mediaRoot, 'audio');
const photoRoot = join(mediaRoot, 'photos');
const fluentDir = process.env.FLUENT_EMOJI_DIR || '/tmp/fluentui-emoji';
const flagDir = process.env.FLAG_ICONS_DIR || '/tmp/flag-icons';
const FLAG_EMOJI = {
  '🇫🇷': 'fr', '🇨🇦': 'ca', '🇩🇪': 'de', '🇪🇸': 'es', '🇬🇧': 'gb',
  '🇮🇷': 'ir', '🇮🇹': 'it', '🇯🇵': 'jp', '🇺🇸': 'us', '🇧🇷': 'br'
};
const GLYPH_FALLBACK = { 'Ç': '🔤', '👨‍👩‍👧': '👥', '👩‍👦': '👥', '👪': '👥' };

const EXTRA_PICS = {
  'u1.cava': '🙂', 'u1.commentcava': '🙂', 'u1.commentallezvous': '🤝', 'u1.tresbien': '😄',
  'u1.ettoi': '👉', 'u1.etvous': '👉', 'u1.derien': '🤗', 'u1.jemappelle': '🪪',
  'u1.tutappelles': '🪪', 'u1.vousappelez': '🪪', 'u1.moicest': '🙋', 'u1.ilsappelle': '👨',
  'u1.ellesappelle': '👩', 'u1.enchante': '🤝', 'u1.enchantee': '🤝', 'u1.atous': '👋',
  'u1.oncommence': '▶️', 'u1.atoutalheure': '👋',
  'u2.jhabite': '🏠', 'u2.tuhabites': '🏠', 'u2.voushabitez': '🏠', 'u2.ilhabite': '🇨🇦',
  'u2.noushabitons': '🇮🇷', 'u2.ilshabitent': '🇺🇸', 'u2.enfrance': '🇫🇷', 'u2.aucanada': '🇨🇦',
  'u2.auxeu': '🇺🇸', 'u2.aparis': '🗼', 'u2.douviens': '🌍', 'u2.douvenez': '🌍',
  'u2.viensiran': '🇮🇷', 'u2.viensfrance': '🇫🇷', 'u2.nationalite': '🛂', 'u2.langues': '🗣️',
  'u2.persan': '🇮🇷', 'u2.langlais': '🇬🇧', 'u2.jeparle': '🗣️', 'u2.quelage': '🎂',
  'u2.quelagevous': '🎂', 'u2.jai25': '🎂', 'u2.ila30': '🎂', 'u2.elle26': '🎂',
  'u2.vingt': '🔢', 'u2.trente': '🔢', 'u2.dixhuit': '🔢', 'u2.mais': '↔️',
  'u3.zero': '0️⃣', 'u3.dix': '🔟', 'u3.quarante': '🔢', 'u3.cinquante': '🔢',
  'u3.soixante': '🔢', 'u3.etun': '🔢', 'u3.soixantedix': '🔢', 'u3.soixanteetonze': '🔢',
  'u3.quatrevingts': '🔢', 'u3.quatrevingtdix': '🔢', 'u3.cent': '💯', 'u3.deuxcents': '💯',
  'u3.mille': '🔢', 'u3.annee': '📅', 'u3.cestquoi': '📱', 'u3.apres': '➡️',
  'u3.cafait': '💶', 'u3.pascher': '🏷️',
  'u4.jesuis': '🧍', 'u4.tues': '🧍', 'u4.ilest': '🧍', 'u4.noussommes': '👥',
  'u4.vousetes': '👥', 'u4.ilssont': '👥', 'u4.jai': '🤲', 'u4.tuas': '🤲',
  'u4.ila': '🤲', 'u4.nousavons': '🤲', 'u4.vousavez': '🤲', 'u4.ilsont': '🤲',
  'u4.jevais': '🚶', 'u4.tuvas': '🚶', 'u4.ilva': '🚶', 'u4.nousallons': '🚶',
  'u4.vousallez': '🚶', 'u4.ilsvont': '🚶', 'u4.jefais': '🛠️', 'u4.ilfait': '🛠️',
  'u4.nousfaisons': '🛠️', 'u4.vousfaites': '🛠️', 'u4.ilsfont': '🛠️', 'u4.questcequetufais': '❓',
  'u4.jeprends': '✊', 'u4.nousprenons': '✊', 'u4.ilsprennent': '✊', 'u4.jemets': '📥',
  'u4.nousmettons': '📥', 'u4.tuveux': '💭', 'u4.nousvoulons': '📚', 'u4.jevien': '📅',
  'u4.ilsviennent': '🕙', 'u4.mangeons': '🍽️', 'u4.appelle': '📞', 'u4.appellons': '📞',
  'u4.pasfatigue': '😴', 'u4.pasparis': '🗼', 'u4.pasallemand': '🇩🇪', 'u4.pasfaim': '🍽️',
  'u4.pascinema': '🎬', 'u4.pasthe': '🍵', 'u4.pasdutout': '🙅',
  'u5.quelmetier': '💼', 'u5.tufaisquoi': '💼', 'u5.jesuismedecin': '🩺', 'u5.cestun': '👷',
  'u5.ouvous': '🏢', 'u5.outu': '🏢', 'u5.estceque': '💼', 'u5.travaillezvous': '🏢',
  'u5.quelleentreprise': '🏢', 'u5.cestou': '📍', 'u5.loin': '🛣️', 'u5.pres': '📍',
  'u5.netravaillepas': '🚫', 'u5.pasici': '📍', 'u5.cherche': '🔍', 'u5.collegue': '🧑‍💼',
  'u5.entreprise': '🏢', 'u5.partiel': '⏱️', 'u5.pleintemps': '🕗', 'u5.pasdetravail': '💼',
  'u5.unjour': '📅', 'u5.viensmanger': '🍽️', 'u5.etta': '👧', 'u5.chezpaul': '🏠',
  'u6.quelleheure': '🕐', 'u6.ilestquelle': '🕐', 'u6.lheure': '⌚', 'u6.minute': '⏱️',
  'u6.etquart': '🕒', 'u6.etdemie': '🕜', 'u6.dixvingt': '🕙', 'u6.cinqcinq': '🕔',
  'u6.trente': '🕢', 'u6.moinslequart': '🕗', 'u6.huitmoinsquart': '🕗', 'u6.huitmoinsdix': '🕗',
  'u6.midietdemi': '🌞', 'u6.presque': '⏳', 'u6.vingtheures': '🕗', 'u6.douzequarantecinq': '🕐',
  'u6.seizevingt': '🕓', 'u6.arrive': '🚆', 'u6.part': '🚆', 'u6.horaire': '📋',
  'u6.apresmidi': '🌤️', 'u6.amidi': '🌞', 'u6.aquelleheure': '🕐', 'u6.commence': '🏫',
  'u6.jedine': '🍽️', 'u6.ouvre': '🍝', 'u6.parfait': '✅', 'u6.jevousenprie': '🙏',
  'u6.boncours': '🏫', 'u6.presqueenretard': '⏰',
  'u7.lundi': '📅', 'u7.mardi': '📅', 'u7.mercredi': '📅', 'u7.jeudi': '📅',
  'u7.vendredi': '📅', 'u7.samedi': '📅', 'u7.dimanche': '📅', 'u7.semaine': '🗓️',
  'u7.hier': '⏪', 'u7.aujourdhui': '📍', 'u7.janvier': '❄️', 'u7.fevrier': '💝',
  'u7.mars': '🌱', 'u7.avril': '🌧️', 'u7.mai': '🌸', 'u7.juin': '☀️',
  'u7.juillet': '🏖️', 'u7.aout': '🌞', 'u7.septembre': '🍂', 'u7.octobre': '🎃',
  'u7.novembre': '🍁', 'u7.decembre': '🎄', 'u7.mois': '🗓️', 'u7.annee': '🎆',
  'u7.enmai': '🌸', 'u7.premierjanvier': '🎆', 'u7.quatorzefevrier': '💝', 'u7.vingtcinqdec': '🎄',
  'u7.quelledate': '📅', 'u7.cestle': '📅', 'u7.queljour': '📅', 'u7.sommeslundi': '📅',
  'u7.quand': '🎂', 'u7.monanniv': '🎂', 'u7.saisonpref': '🍂', 'u7.parceque': '💬',
  'u7.douzemois': '🗓️', 'u7.genial': '🤩', 'u7.joli': '✨', 'u7.feuilles': '🍂',
  'u7.jepreferes': '🌸',
  'u8.jevoudrais': '🙏', 'u8.prendrerdv': '📅', 'u8.pourmardi': '📅', 'u8.possible': '❓',
  'u8.cestpossible': '✅', 'u8.paspossible': '❌', 'u8.votrenom': '🪪', 'u8.cestnote': '📝',
  'u8.cabinet': '🏥', 'u8.disponible': '🟢', 'u8.etesvous': '📅', 'u8.tuesdispo': '📅',
  'u8.suisdispo': '✅', 'u8.passdispo': '🚫', 'u8.malheureusement': '🙁', 'u8.apartirde': '🕕',
  'u8.jetermine': '🕕', 'u8.desole': '😔', 'u8.jesuispasdispo': '🚫', 'u8.secretaire': '💁‍♀️',
  'u8.repousser': '⏭️', 'u8.avancer': '⏮️', 'u8.annuler': '❌', 'u8.probleme': '⚠️',
  'u8.uninstant': '⏳', 'u8.dure': '⏱️', 'u8.demiheure': '⏱️', 'u8.appareil': '📞',
  'u8.parlera': '📞', 'u8.nequittezpas': '📞', 'u8.absent': '🚪', 'u8.rappeler': '📞',
  'u8.message': '✉️', 'u8.entendu': '👍', 'u8.passe': '📞', 'u8.avecplaisir': '😊',
  'u8.biensur': '👍', 'u8.daccord': '👍', 'u8.onsevoit': '📅', 'u8.vers': '🕗',
  'u8.pasdeprobleme': '👍', 'u8.cabinetdu': '🏥', 'u8.cestparfait': '✅', 'u8.rdvmercredi': '📅'
};

const LINGUA_WORDS = [
  'bonjour', 'bonsoir', 'salut', 'merci', 'pardon', 'madame', 'monsieur', 'oui', 'non',
  'france', 'canada', 'iran', 'paris', 'persan', 'anglais', 'vingt', 'trente',
  'zéro', 'zero', 'dix', 'cent', 'mille', 'café', 'cafe', 'thé', 'the', 'croissant',
  'frère', 'frere', 'sœur', 'soeur', 'école', 'ecole', 'médecin', 'medecin',
  'boulanger', 'hôpital', 'hopital', 'bureau', 'heure', 'minute', 'midi', 'train',
  'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche',
  'janvier', 'février', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet',
  'août', 'aout', 'septembre', 'octobre', 'novembre', 'décembre', 'decembre',
  'semaine', 'mois', 'année', 'annee', 'printemps', 'hier', "aujourd'hui",
  'rendez-vous', 'rendezvous', 'téléphone', 'telephone', 'message', 'disponible',
  'maison', 'ville', 'livre', 'chat', 'chien', 'eau', 'pain', 'fromage'
];

function stripVS(glyph) {
  return String(glyph || '').replace(/\uFE0F/g, '').replace(/\uFE0E/g, '');
}

function fileSlug(glyph) {
  return [...String(glyph)].map(ch => ch.codePointAt(0).toString(16)).filter(h => h !== 'fe0f' && h !== 'fe0e').join('-');
}

async function walkMeta(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walkMeta(path, out);
    else if (entry.name === 'metadata.json') out.push(path);
  }
  return out;
}

function findColorSvg(folder) {
  const candidates = [
    join(folder, 'Color'),
    join(folder, 'Default', 'Color')
  ];
  for (const dir of candidates) {
    if (!existsSync(dir)) continue;
    const files = spawnSync('ls', [dir], { encoding: 'utf8' }).stdout.trim().split('\n').filter(Boolean);
    const svg = files.find(name => name.endsWith('.svg') && name.includes('color'));
    if (svg) return join(dir, svg);
  }
  return null;
}

async function indexFluent() {
  const assets = join(fluentDir, 'assets');
  if (!existsSync(assets)) throw new Error('Fluent Emoji checkout missing at ' + fluentDir);
  const metas = await walkMeta(assets);
  const byGlyph = new Map();
  for (const metaPath of metas) {
    let meta;
    try { meta = JSON.parse(await readFile(metaPath, 'utf8')); } catch { continue; }
    const folder = dirname(metaPath);
    const svg = findColorSvg(folder);
    if (!svg) continue;
    const glyphs = [meta.glyph, ...(meta.glyphAsUtfInEmoticons || [])].filter(Boolean);
    if (meta.unicode) {
      const fromUni = String(meta.unicode).split(/[\s-]+/).map(h => String.fromCodePoint(parseInt(h, 16))).join('');
      glyphs.push(fromUni);
    }
    glyphs.forEach(g => {
      byGlyph.set(g, { svg, folder, cldr: meta.cldr || '' });
      byGlyph.set(stripVS(g), { svg, folder, cldr: meta.cldr || '' });
    });
  }
  return byGlyph;
}

function picFor(item) {
  const pic = item.pic || EXTRA_PICS[item.id] || null;
  return pic ? (GLYPH_FALLBACK[pic] || pic) : null;
}

async function download(url, dest) {
  for (let i = 0; i < 6; i += 1) {
    const res = await fetch(url, { headers: WIKI_HEADERS });
    if (res.status === 429) { await new Promise(r => setTimeout(r, 2000 * (i + 1))); continue; }
    if (!res.ok) throw new Error(url + ' ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(dest, buf);
    return buf.length;
  }
  throw new Error(url + ' 429');
}

async function maybePhotos(items) {
  const unsplash = process.env.UNSPLASH_ACCESS_KEY;
  const pexels = process.env.PEXELS_API_KEY;
  if (!unsplash && !pexels) return [];
  await mkdir(photoRoot, { recursive: true });
  const photos = [];
  const nouns = items.filter(i => i.kind === 'noun' && picFor(i)).slice(0, 24);
  for (const item of nouns) {
    const query = (item.en || item.fr).replace(/\(.*?\)/g, '').trim();
    try {
      if (unsplash) {
        const api = 'https://api.unsplash.com/search/photos?per_page=1&orientation=squarish&query=' + encodeURIComponent(query);
        const res = await fetch(api, { headers: { Authorization: 'Client-ID ' + unsplash, 'Accept-Version': 'v1' } });
        if (!res.ok) continue;
        const data = await res.json();
        const hit = data.results?.[0];
        if (!hit) continue;
        const dest = join(photoRoot, item.id.replace(/\./g, '-') + '.webp');
        const tmp = dest.replace(/\.webp$/, '.jpg');
        await download(hit.urls.small, tmp);
        spawnSync('ffmpeg', ['-y', '-i', tmp, '-vf', 'scale=512:512:force_original_aspect_ratio=increase,crop=512:512', dest], { stdio: 'ignore' });
        photos.push({
          id: item.id,
          src: 'assets/media/photos/' + item.id.replace(/\./g, '-') + '.webp',
          credit: {
            id: 'unsplash-' + hit.id,
            title: hit.alt_description || query,
            by: hit.user?.name || 'Unsplash photographer',
            licence: 'Unsplash License',
            url: hit.links?.html || 'https://unsplash.com',
            source: 'Unsplash'
          }
        });
      } else if (pexels) {
        const api = 'https://api.pexels.com/v1/search?per_page=1&query=' + encodeURIComponent(query);
        const res = await fetch(api, { headers: { Authorization: pexels } });
        if (!res.ok) continue;
        const data = await res.json();
        const hit = data.photos?.[0];
        if (!hit) continue;
        const dest = join(photoRoot, item.id.replace(/\./g, '-') + '.webp');
        const tmp = dest.replace(/\.webp$/, '.jpg');
        await download(hit.src.medium, tmp);
        spawnSync('ffmpeg', ['-y', '-i', tmp, '-vf', 'scale=512:512:force_original_aspect_ratio=increase,crop=512:512', dest], { stdio: 'ignore' });
        photos.push({
          id: item.id,
          src: 'assets/media/photos/' + item.id.replace(/\./g, '-') + '.webp',
          credit: {
            id: 'pexels-' + hit.id,
            title: hit.alt || query,
            by: hit.photographer || 'Pexels photographer',
            licence: 'Pexels License',
            url: hit.url || 'https://www.pexels.com',
            source: 'Pexels'
          }
        });
      }
    } catch (err) {
      console.warn('photo skip', item.id, err.message);
    }
  }
  return photos;
}

function lemmaOf(word) {
  return String(word || '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[’']/g, "'")
    .replace(/^(le |la |les |un |une |l'|des |du |de la |au |aux |à |en )/i, '')
    .replace(/[?!.,:;«»"]/g, '')
    .trim();
}

const WIKI_HEADERS = { 'User-Agent': 'LePetitFrancais/1.0 (https://github.com/AliNikkhah2001/French; educational; offline PWA)' };

async function wikiJson(url) {
  for (let i = 0; i < 5; i += 1) {
    const res = await fetch(url, { headers: WIKI_HEADERS });
    if (res.status === 429) { await new Promise(r => setTimeout(r, 1500 * (i + 1))); continue; }
    if (!res.ok) throw new Error(url + ' ' + res.status);
    return res.json();
  }
  throw new Error('rate limited ' + url);
}

async function commonsSearch(word) {
  const q = 'intitle:"LL-Q150 (fra)" intitle:"' + word.replace(/"/g, '') + '"';
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=8&format=json&srsearch=' + encodeURIComponent(q);
  const data = await wikiJson(url);
  return (data.query?.search || []).map(s => s.title);
}

async function linguaCatalog() {
  const wanted = new Map();
  LINGUA_WORDS.forEach(raw => {
    const word = lemmaOf(raw);
    if (word) wanted.set(foldWord(word), word);
  });
  const found = new Map();
  let cont = '';
  for (let page = 0; page < 80 && found.size < wanted.size; page += 1) {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers&gcmtitle='
      + encodeURIComponent('Category:Lingua_Libre_pronunciation_by_LoquaxFR')
      + '&gcmnamespace=6&gcmlimit=500&format=json' + (cont ? '&gcmcontinue=' + encodeURIComponent(cont) : '');
    const data = await wikiJson(url);
    Object.values(data.query?.pages || {}).forEach(p => {
      const title = p.title || '';
      const m = title.match(/^File:LL-Q150 \(fra\)-LoquaxFR-(.+)\.wav$/i);
      if (!m) return;
      const key = foldWord(m[1]);
      if (wanted.has(key) && !found.has(key)) found.set(key, title);
    });
    cont = data.continue?.gcmcontinue;
    if (!cont) break;
    await new Promise(r => setTimeout(r, 200));
  }
  return found;
}

function foldWord(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, "'").trim();
}

async function commonsInfo(title) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|mime|extmetadata&format=json&titles=' + encodeURIComponent(title);
  const data = await wikiJson(url);
  const page = Object.values(data.query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) return null;
  const meta = info.extmetadata || {};
  return {
    url: info.url.split('?')[0],
    mime: info.mime,
    licence: meta.LicenseShortName?.value || '',
    artist: String(meta.Artist?.value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    page: info.descriptionurl
  };
}

function titleMatchesWord(title, word) {
  const base = title.replace(/^File:/, '').replace(/\.wav$/i, '').toLowerCase();
  const needle = word.toLowerCase();
  return base.endsWith('-' + needle) || base.endsWith('-' + needle.normalize('NFD').replace(/\p{M}/gu, ''));
}

async function buildLingua() {
  await mkdir(audioRoot, { recursive: true });
  const words = {};
  const credits = [];
  const seen = new Set();
  const catalog = await linguaCatalog();
  for (const raw of LINGUA_WORDS) {
    const word = lemmaOf(raw);
    if (!word || seen.has(word)) continue;
    seen.add(word);
    const slug = word.normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-');
    const mp3 = join(audioRoot, slug + '.mp3');
    const existing = existsSync(mp3);
    try {
      let info = null;
      let title = catalog.get(foldWord(word)) || catalog.get(foldWord(raw));
      if (!existing) {
        if (!title) {
          const titles = await commonsSearch(word);
          title = titles.find(t => titleMatchesWord(t, word)) || titles.find(t => titleMatchesWord(t, raw));
        }
        if (!title) { console.log('lingua miss', word); continue; }
        info = await commonsInfo(title);
        if (!info || !/CC BY-SA 4\.0|CC BY 4\.0|CC0/i.test(info.licence)) { console.log('lingua licence skip', word, info?.licence); continue; }
        const wav = join(audioRoot, slug + '.wav');
        await download(info.url, wav);
        const conv = spawnSync('ffmpeg', ['-y', '-i', wav, '-codec:a', 'libmp3lame', '-q:a', '6', mp3], { encoding: 'utf8' });
        if (conv.status !== 0) { console.warn('ffmpeg failed', word); continue; }
        spawnSync('rm', ['-f', wav]);
      }
      const sidecar = join(audioRoot, slug + '.json');
      if (!info && existsSync(sidecar)) info = JSON.parse(await readFile(sidecar, 'utf8'));
      if (!info) {
        const titles = await commonsSearch(word);
        title = titles.find(t => titleMatchesWord(t, word));
        if (title) info = await commonsInfo(title);
      }
      if (info) await writeFile(sidecar, JSON.stringify(info, null, 2));
      words[word] = {
        src: 'assets/media/audio/' + slug + '.mp3',
        by: info?.artist || 'Lingua Libre speaker',
        licence: info?.licence || 'CC BY-SA 4.0',
        url: info?.page || 'https://lingualibre.org',
        creditId: 'lingua-' + slug
      };
      credits.push({
        id: 'lingua-' + slug,
        title: word,
        by: info?.artist || 'Lingua Libre speaker',
        licence: info?.licence || 'CC BY-SA 4.0',
        url: info?.page || 'https://commons.wikimedia.org',
        source: 'Lingua Libre / Wikimedia Commons'
      });
      console.log('lingua', word);
      await new Promise(r => setTimeout(r, 800));
    } catch (err) {
      console.warn('lingua skip', word, err.message);
    }
  }
  return { words, credits };
}

async function main() {
  await mkdir(emojiRoot, { recursive: true });
  await mkdir(audioRoot, { recursive: true });
  const fluent = await indexFluent();
  await copyFile(join(fluentDir, 'LICENSE'), join(emojiRoot, 'LICENSE'));

  const items = {};
  const emoji = {};
  const credits = [{
    id: 'fluent-emoji',
    title: 'Fluent Emoji Color',
    by: 'Microsoft Corporation',
    licence: 'MIT',
    url: 'https://github.com/microsoft/fluentui-emoji',
    source: 'Microsoft Fluent Emoji'
  }];
  const missingGlyphs = new Set();
  const unit18 = COURSE.items.filter(i => /^u[1-8]$/.test(i.unit));

  const needed = new Map();
  COURSE.items.forEach(item => {
    const pic = picFor(item);
    if (pic) needed.set(item.id, pic);
  });

  for (const [id, pic] of needed) {
    const hit = fluent.get(pic) || fluent.get(stripVS(pic));
    if (!hit) { missingGlyphs.add(pic + ' (' + id + ')'); continue; }
    const slug = fileSlug(pic);
    const dest = join(emojiRoot, slug + '.svg');
    if (!existsSync(dest)) await copyFile(hit.svg, dest);
    const src = 'assets/media/emoji/' + slug + '.svg';
    emoji[pic] = { src, creditId: 'fluent-emoji', cldr: hit.cldr };
    emoji[stripVS(pic)] = emoji[pic];
    items[id] = { emoji: pic, src, creditId: 'fluent-emoji', kind: 'emoji' };
  }

  const photos = await maybePhotos(COURSE.items);
  photos.forEach(photo => {
    items[photo.id] = { ...(items[photo.id] || {}), src: photo.src, creditId: photo.credit.id, kind: 'photo', photo: photo.src };
    credits.push(photo.credit);
  });

  const flagsRoot = join(mediaRoot, 'flags');
  await mkdir(flagsRoot, { recursive: true });
  if (existsSync(join(flagDir, 'LICENSE'))) await copyFile(join(flagDir, 'LICENSE'), join(flagsRoot, 'LICENSE'));
  credits.push({
    id: 'flag-icons',
    title: 'flag-icons',
    by: 'Panayiotis Lipiridis and contributors',
    licence: 'MIT',
    url: 'https://github.com/lipis/flag-icons',
    source: 'flag-icons'
  });
  for (const [glyph, code] of Object.entries(FLAG_EMOJI)) {
    const srcFile = join(flagDir, code + '.svg');
    if (!existsSync(srcFile)) continue;
    await copyFile(srcFile, join(flagsRoot, code + '.svg'));
    emoji[glyph] = { src: 'assets/media/flags/' + code + '.svg', creditId: 'flag-icons', cldr: 'flag ' + code };
  }
  COURSE.items.forEach(item => {
    const raw = item.pic || EXTRA_PICS[item.id];
    if (raw && FLAG_EMOJI[raw]) {
      items[item.id] = { emoji: raw, src: emoji[raw].src, creditId: 'flag-icons', kind: 'flag' };
    }
  });

  const lingua = await buildLingua();
  credits.push(...lingua.credits);

  const covered = unit18.filter(i => items[i.id]).length;
  const map = {
    version: 1,
    generatedAt: new Date().toISOString().slice(0, 10),
    photosEnabled: Boolean(process.env.UNSPLASH_ACCESS_KEY || process.env.PEXELS_API_KEY),
    coverage: { unit18: unit18.length, withImage: covered, ratio: Number((covered / unit18.length).toFixed(3)) },
    items,
    emoji,
    lingua: lingua.words,
    credits,
    precache: [
      'assets/media/map.json',
      'assets/media/media.js',
      'assets/media/visual-gen.js',
      'assets/media/item-pics.js',
      'assets/media/feedback.js',
      'assets/media/lingua.js',
      'assets/media/visual.css',
      'assets/vendor/lottie/lottie_light.min.js',
      'assets/vendor/confetti/confetti.browser.js',
      'assets/media/lottie/correct.json',
      'assets/media/lottie/wrong.json',
      'assets/media/lottie/streak.json',
      ...new Set(Object.values(items).map(x => x.src)),
      ...Object.values(lingua.words).map(x => x.src)
    ]
  };

  await writeFile(join(mediaRoot, 'map.json'), JSON.stringify(map, null, 2));
  const picIndex = {};
  Object.entries(items).forEach(([id, rec]) => { picIndex[id] = rec.emoji; });
  await writeFile(join(mediaRoot, 'item-pics.js'),
    '/** Generated by scripts/build-media.mjs. Item id → emoji used for picture cards. */\nexport const ITEM_PICS = ' + JSON.stringify(picIndex, null, 2) + ';\nexport function picOf(item) {\n  if (!item) return null;\n  return item.pic || ITEM_PICS[item.id] || null;\n}\n');

  console.log('images', Object.keys(items).length, 'u1-8 coverage', covered + '/' + unit18.length, (100 * covered / unit18.length).toFixed(1) + '%');
  console.log('emoji files', (await readdir(emojiRoot)).filter(n => n.endsWith('.svg')).length);
  console.log('lingua', Object.keys(lingua.words).length);
  if (missingGlyphs.size) {
    console.log('missing glyphs:');
    [...missingGlyphs].sort().forEach(x => console.log(' ', x));
  }
  if (covered / unit18.length < 0.8) {
    console.error('coverage below 80%');
    process.exit(1);
  }
}

main().catch(err => { console.error(err); process.exit(1); });
