#!/usr/bin/env python3
"""The shared story for Écouter and Lire: Charles Perrault, « Le Petit Chaperon rouge » (1697, public domain).
Audio: LibriVox, « Histoires ou Contes du temps passé », section 02, read by Ezwa (public domain).
Text: Wikisource, Contes de Perrault (éd. 1902), revision 16249393 (public domain), cached in .v4-logs/cache/librivox/chaperon_ws.txt.
faster-whisper (local) gives word times; the Wikisource text is aligned onto them (difflib) and cut at sentence, dash or
semicolon boundaries into segments of the standard B1 length (6–15 s). The LibriVox announcements are not used.
Chapter 1 = paragraphs 1–4, chapter 2 = paragraphs 5–7 (same split as the adapted chapters in Lire).
Run on the Mac: python3 scripts/v7/build_story.py  → assets/audio/story/*.mp3 + .v4-logs/cache/listen_story.json"""
import os, re, json, subprocess, difflib, urllib.request, unicodedata, random
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
C = os.path.join(ROOT, '.v4-logs/cache/librivox/'); OUT = os.path.join(ROOT, 'assets/audio/story')
os.makedirs(OUT, exist_ok=True)
URL = 'https://www.archive.org/download/contes_temps_passe_librivox/contes_du_temps_passe_02_perrault_64kb.mp3'
PAGE = 'https://librivox.org/contes-du-temps-passe-avec-des-moralites-by-charles-perrault/'
WS = 'https://fr.wikisource.org/w/index.php?title=Contes_de_Perrault_(%C3%A9d._1902)/Le_petit_Chaperon_rouge&oldid=16249393'
CHAPTERS = [(1, 'Le loup dans le bois', range(0, 4)), (2, 'Chez la mère-grand', range(4, 7))]
rnd = random.Random(5)
def norm(w): return unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode().strip(".,;:!?«»—-'\" ")
paras = open(C + 'chaperon_ws.txt', encoding='utf-8').read().strip().split('\n')
mp3 = C + 'chaperon.mp3'
if not os.path.exists(mp3): open(mp3, 'wb').write(urllib.request.urlopen(urllib.request.Request(URL, headers={'User-Agent': 'LePetitFrancais/1.0'}), timeout=180).read())
cache = C + 'chaperon.words.json'
if os.path.exists(cache): W = json.load(open(cache))
else:
    from faster_whisper import WhisperModel
    model = WhisperModel('small', device='cpu', compute_type='int8')
    segs, _ = model.transcribe(mp3, language='fr', word_timestamps=True, initial_prompt=paras[0][:200])
    W = [dict(w=w.word, s=w.start, e=w.end) for s in segs for w in s.words]
    json.dump(W, open(cache, 'w'), ensure_ascii=False)
# units: sentences, then dialogue dashes and semicolons
units = []  # (para index, text)
for pi, p in enumerate(paras):
    for u in re.split(r'(?<=[.!?…»])\s+(?=[A-ZÀ-Ý«—])|\s+(?=— )|(?<=;)\s+', p):
        u = u.strip()
        if u: units.append((pi, u))
toks = []
for ui, (pi, u) in enumerate(units):
    for w in re.findall(r"[\wÀ-ÿœ]+", u): toks.append((ui, w))
a = [norm(w) for _, w in toks]; b = [norm(x['w']) for x in W]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
t_of = {}
for blk in sm.get_matching_blocks():
    for k in range(blk.size): t_of[blk.a + k] = (W[blk.b + k]['s'], W[blk.b + k]['e'])
print('aligned words', len(t_of), '/', len(a), flush=True)
span = {}
for k, (ui, _) in enumerate(toks):
    if k in t_of:
        s, e = t_of[k]; lo, hi = span.get(ui, (s, e)); span[ui] = (min(lo, s), max(hi, e))
def sp(g): return min(span[j][0] for j in g if j in span), max(span[j][1] for j in g if j in span)
others_all = [u for _, u in units]
sets = []
for n, title, prange in CHAPTERS:
    uis = [i for i, (pi, _) in enumerate(units) if pi in prange]
    groups = []; cur = []
    for i in uis:
        if cur and i in span:
            st, en = sp(cur + [i])
            if en - st > 14.5: groups.append(cur); cur = []
        cur.append(i)
        if any(j in span for j in cur):
            st, en = sp(cur)
            if en - st >= 9: groups.append(cur); cur = []
    if cur: groups.append(cur)
    if len(groups) > 1 and sp(groups[-1])[1] - sp(groups[-1])[0] < 6:
        last = groups.pop(); groups[-1] = groups[-1] + last
    segs = []
    for gi, g in enumerate(groups):
        st, en = sp(g); st -= 0.2; en += 0.35
        sid = 'story-chaperon-' + str(n) + '-' + str(gi + 1).zfill(2)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.2f' % max(0, st), '-to', '%.2f' % en, '-i', mp3, '-ac', '1', '-ar', '44100', '-b:a', '64k', OUT + '/' + sid + '.mp3'], check=True)
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', OUT + '/' + sid + '.mp3'], capture_output=True, text=True).stdout)
        lines = [units[j][1] for j in g]
        others = [u for u in others_all if u not in lines and len(u) > 15]
        qs = []
        tgt = max(lines, key=len)
        ds = sorted(others, key=lambda u: (abs(len(u) - len(tgt)), rnd.random()))[:6]; ds = rnd.sample(ds, 2)
        opts = [tgt] + ds; rnd.shuffle(opts)
        qs.append(dict(id=sid + '-q1', type='heard', tier=1, stem='Quelle phrase avez-vous entendue ?', hint='Which sentence is in the recording?', options=opts, answer=opts.index(tgt), evidence=tgt, why='On entend : « ' + tgt + ' »'))
        words = re.findall(r"[A-Za-zÀ-ÿœ]{5,}", ' '.join(lines)); w = max(words, key=len) if words else None
        pool = sorted({x for u in others for x in re.findall(r"[A-Za-zÀ-ÿœ]{5,}", u) if x.lower() != (w or '').lower()})
        if w:
            line = next(l for l in lines if re.search(r'\b' + re.escape(w) + r'\b', l))
            chips = rnd.sample(pool, 3) + [w]; rnd.shuffle(chips)
            qs.append(dict(id=sid + '-q2', type='gap', tier=2, stem='Complétez la phrase entendue.', hint='Tap the word you heard.', text=re.sub(r'\b' + re.escape(w) + r'\b', '___', line, count=1), chips=chips, answer=w, why='On entend : « ' + line + ' »'))
        if len(lines) >= 3:
            qs.append(dict(id=sid + '-q3', type='order', tier=3, stem='Dans quel ordre avez-vous entendu ces phrases ?', hint='Tap them in the order you heard them.', pieces=lines[:4], why=' / '.join(lines[:4])))
        else:
            short = min(lines, key=len); ws = [x for x in re.findall(r"[A-Za-zÀ-ÿœ]{4,}", short) if x != w]
            if ws:
                w2 = ws[-1]; ch2 = rnd.sample([x for x in pool if x.lower() != w2.lower()], 3) + [w2]; rnd.shuffle(ch2)
                qs.append(dict(id=sid + '-q3', type='gap', tier=3, stem='Complétez cette phrase aussi.', hint='Tap the word you heard.', text=re.sub(r'\b' + re.escape(w2) + r'\b', '___', short, count=1), chips=ch2, answer=w2, why='On entend : « ' + short + ' »'))
        segs.append(dict(id=sid, audio='assets/audio/story/' + sid + '.mp3', dur=round(d, 2), lang='fr', level='B1', voice='Ezwa (LibriVox)',
                         sentences=[dict(fr=' '.join(lines), lang='fr')], credits=[dict(by='Ezwa (LibriVox)', licence='Public domain', url=PAGE)], via='LibriVox · texte : Wikisource (éd. 1902)', qs=qs))
    sets.append(dict(id='story-chaperon-' + str(n), story='chaperon', chapter=n, title='Chapitre ' + str(n) + ' · ' + title, level='B1', source='LibriVox · voix humaine (Ezwa)', desc='Le texte original de Perrault, lu par une bénévole de LibriVox.', text=WS, segments=segs))
    print(n, [g['dur'] for g in segs], flush=True)
json.dump(sets, open(os.path.join(ROOT, '.v4-logs/cache/listen_story.json'), 'w'), ensure_ascii=False, indent=1)
print('done', flush=True)
