#!/usr/bin/env python3
"""Builds Écouter sets from Tatoeba French audio (human voices) — only clips whose licence field is CC BY, CC BY-SA or CC0.
Steps: pick sentences whose words are all in the Mots dictionary (A1) or >= 85 % (A2), filter tenses with Lexique 3.83,
download the clips (cache), trim edge silence, chain 2-4 clips from the same voice into one segment of the standard length
(A1 4-8 s, A2 6-12 s, cap 15 s), encode mono MP3 and write tap-only questions. Run on the Mac: python3 scripts/v7/build_listen.py
Inputs (cache, not committed): .v4-logs/cache/tatoeba/{fra_sentences,eng_sentences,fra-eng_links}.tsv, sentences_with_audio.csv,
.v4-logs/cache/Lexique383.tsv. Output: assets/audio/tatoeba/*.mp3 and the Tatoeba part of assets/data/listen.json."""
import json, os, re, random, subprocess, collections, urllib.request, time, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
C = os.path.join(ROOT, '.v4-logs/cache/tatoeba/')
OUT = os.path.join(ROOT, 'assets/audio/tatoeba')
NC = '--nc' in sys.argv  # Ali approved Tatoeba CC BY-NC clips for this personal app (13 Dec 2026); ND clips are not used
OPEN = {'CC BY-NC 4.0', 'CC BY-NC 3.0'} if NC else {'CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0', 'CC BY 3.0', 'CC BY-SA 3.0'}
WIN = {'A1': (4.0, 8.0), 'A2': (6.0, 12.0)}
GAP = 0.6
rnd = random.Random(7)
os.makedirs(OUT, exist_ok=True); os.makedirs(C + 'clips', exist_ok=True)

fra = {}
for l in open(C + 'fra_sentences.tsv', encoding='utf-8'):
    p = l.rstrip('\n').split('\t')
    if len(p) >= 3: fra[p[0]] = p[2]
aud = {}
for l in open(C + 'sentences_with_audio.csv', encoding='utf-8'):
    s, a, u, li, at = (l.rstrip('\n').split('\t') + [''] * 5)[:5]
    if s in fra and li in OPEN and s not in aud: aud[s] = dict(audio=a, user=u, lic=li, attr=at if at not in ('', '\\N') else '')
links = collections.defaultdict(list)
for l in open(C + 'fra-eng_links.tsv'):
    a, b = l.split()
    if a in aud: links[a].append(b)
need = {b for v in links.values() for b in v}
eng = {}
for l in open(C + 'eng_sentences.tsv', encoding='utf-8'):
    p = l.rstrip('\n').split('\t')
    if p[0] in need: eng[p[0]] = p[2]

D = json.load(open(os.path.join(ROOT, 'assets/data/dict.json')))
known = set(D['words'])
lex = {}; head = None
for l in open(os.path.join(ROOT, '.v4-logs/cache/Lexique383.tsv'), encoding='utf-8'):
    c = l.rstrip('\n').split('\t')
    if head is None: head = {n: i for i, n in enumerate(c)}; continue
    o = c[head['ortho']]; ff = float(c[head['freqfilms2']] or 0)
    row = (c[head['lemme']], ff, c[head['cgram']], c[head['infover']])
    if o not in lex or ff > lex[o][1]: lex[o] = row
EL = {"l'": 'le', "j'": 'je', "m'": 'me', "t'": 'te', "s'": 'se', "d'": 'de', "n'": 'ne', "c'": 'ce', "qu'": 'que'}
def toks(t):
    out = []
    for w in re.split(r"[^a-zàâäçéèêëîïôöùûüÿœæ'-]+", t.lower().replace('’', "'")):
        w = w.strip('-')
        if not w: continue
        m = re.match(r"^([a-z]{1,3}')(.+)$", w)
        if m and m.group(1) in EL: out.append(m.group(1)); w = m.group(2)
        out += [x for x in re.split(r"-(?=(?:je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|le|la|les|lui|y|en|ce|t)$)", w) if x]
    return out
def lem(t): return EL.get(t) or (lex.get(t) or (t,))[0]
A1_TENSES = ('ind:pre', 'inf', 'par:pas', 'imp:pre', 'par:pre')
A2_TENSES = A1_TENSES + ('ind:imp', 'ind:fut', 'cnd:pre')
def tenses_ok(ts, allowed):
    for t in ts:
        r = lex.get(t)
        if r and r[2] in ('VER', 'AUX') and r[3]:
            if not any(x.startswith(allowed) for x in r[3].split(';') if x): return False
    return True

cands = []
for s, a in aud.items():
    t = fra[s]; ts = toks(t)
    en = [eng[e] for e in links.get(s, []) if e in eng]
    if not ts or not en or len(ts) > 12 or re.search(r'\d', t): continue
    k = sum(1 for x in ts if lem(x) in known) / len(ts)
    lvl = 'A1' if k >= 0.999 and tenses_ok(ts, A1_TENSES) and len(ts) <= 9 else ('A2' if k >= 0.85 and tenses_ok(ts, A2_TENSES) else None)
    if lvl: cands.append(dict(sid=s, fr=t, en=min(en, key=len), lvl=lvl, ts=ts, known=round(k, 3), **a))
print('candidates', collections.Counter(c['lvl'] for c in cands), collections.Counter(c['user'] for c in cands))
if '--count' in sys.argv: sys.exit()

def clip(c):
    raw = C + 'clips/' + c['sid'] + '.mp3'
    if not os.path.exists(raw):
        for i in range(4):
            try:
                req = urllib.request.Request('https://tatoeba.org/audio/download/' + c['audio'], headers={'User-Agent': 'LePetitFrancais-build/1.0 (personal study app)'})
                open(raw, 'wb').write(urllib.request.urlopen(req, timeout=40).read()); break
            except Exception as e:
                print('retry', c['sid'], e); time.sleep(3 * (i + 1))
        time.sleep(0.4)
    trimmed = C + 'clips/' + c['sid'] + '.trim.wav'
    if not os.path.exists(trimmed):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse', '-ac', '1', '-ar', '44100', trimmed], check=True)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', trimmed], capture_output=True, text=True).stdout.strip())
    return trimmed, d

PLAN = [('A1', 'a1', 5, 8), ('A2', 'a2', 4, 8)] if NC else [('A1', 'a1', 4, 8), ('A2', 'a2', 3, 8)]  # NC: up to 72 extra segments (~300 source clips)
if NC:
    import json as _j
    _used = {str(x.get('tatoeba')) for st in _j.load(open(os.path.join(ROOT, 'assets/data/listen.json')))['sets'] if not st['id'].startswith('tat-nc-') for sg in st['segments'] for x in sg['sentences']}
    cands = [c for c in cands if c['sid'] not in _used]
MINS = {'A1': 3, 'A2': 3}
MAXS = {'A1': 6, 'A2': 8}
TITLES = {'A1': ['Phrases du quotidien', 'À la maison', 'Les gens et les choses', 'Petites conversations'], 'A2': ['Ce qu’on dit', 'Souvenirs et projets', 'Avis et sentiments']}
sets = []; used = set()
for lvl, pfx, nsets, nsegs in PLAN:
    pool = [c for c in cands if c['lvl'] == lvl]
    rnd.shuffle(pool)
    pool.sort(key=lambda c: (os.path.exists(C + 'clips/' + c['sid'] + '.trim.wav'), len(c['fr'])))  # cached and longer first (pop from the end)
    lo, hi = WIN[lvl]
    segs = []
    by_user = collections.defaultdict(list)
    for c in pool: by_user[c['user']].append(c)
    users = sorted(by_user, key=lambda u: -len(by_user[u]))
    for u in users:
        q = by_user[u]; cur = []; tot = 0.0
        while q and len(segs) < nsets * nsegs:
            c = q.pop()
            try: path, d = clip(c)
            except Exception as e: print('skip', c['sid'], e); continue
            if d < 0.55 or d > hi: continue
            add = d + (GAP if cur else 0)
            if tot + add > hi: continue
            cur.append((c, path, d)); tot += add
            if tot >= lo and len(cur) >= MINS[lvl]:
                segs.append(cur); cur = []; tot = 0.0; print(lvl, 'segment', len(segs), flush=True)
            elif len(cur) >= MAXS[lvl]:
                cur = []; tot = 0.0
    print(lvl, 'segments', len(segs))
    for si in range(nsets):
        chunk = segs[si * nsegs:(si + 1) * nsegs]
        if len(chunk) < 4: break
        sets.append(dict(lvl=lvl, id=('tat-nc-' if NC else 'tat-') + pfx + '-' + str(si + 1), title=TITLES[lvl][si % len(TITLES[lvl])] + ' (' + lvl + ' · ' + str(si + 1) + ')', segs=chunk))

def encode(seg, name):
    inputs = []; filt = []
    for k, (c, path, d) in enumerate(seg):
        inputs += ['-i', path]
    n = len(seg)
    parts = ''.join('[%d:a]apad=pad_dur=%.2f[a%d];' % (k, GAP if k < n - 1 else 0.15, k) for k in range(n))
    cmd = ['ffmpeg', '-v', 'error', '-y'] + inputs + ['-filter_complex', parts + ''.join('[a%d]' % k for k in range(n)) + 'concat=n=%d:v=0:a=1[o]' % n, '-map', '[o]', '-ac', '1', '-ar', '44100', '-b:a', '64k', OUT + '/' + name + '.mp3']
    subprocess.run(cmd, check=True)
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', OUT + '/' + name + '.mp3'], capture_output=True, text=True).stdout.strip())

# ---- questions ----
allc = cands
POS = {}
for c in allc:
    for t in c['ts']:
        r = lex.get(t)
        if r and r[2] in ('NOM', 'VER', 'ADJ') and len(t) >= 3 and lem(t) in known: POS.setdefault(r[2], set()).add(t)
def distract_sent(c, exclude, n=2):
    lem_c = {lem(t) for t in c['ts']}
    pool = [x for x in allc if x['sid'] not in exclude and x['fr'] != c['fr'] and abs(len(x['fr']) - len(c['fr'])) < 18]
    pool.sort(key=lambda x: (-len(lem_c & {lem(t) for t in x['ts']}), rnd.random()))
    out = []
    for x in pool:
        if x['fr'] not in out and x['en'] not in [o for o in out]: out.append(x)
        if len(out) >= n: break
    return out
def variant(c):
    """Same sentence with one content word swapped for another known word of the same class (tier 3 'exact sentence')."""
    words = re.findall(r"[A-Za-zÀ-ÿœ]+", c['fr'])
    opts = [w for w in words if lex.get(w.lower()) and lex[w.lower()][2] in ('NOM', 'VER', 'ADJ') and len(w) >= 3 and w.lower() in POS.get(lex[w.lower()][2], ())]
    rnd.shuffle(opts)
    for w in opts:
        alt = [x for x in POS[lex[w.lower()][2]] if x != w.lower() and lem(x) != lem(w.lower())]
        rnd.shuffle(alt)
        for a2 in alt[:2]:
            v = re.sub(r'\b' + re.escape(w) + r'\b', a2, c['fr'], count=1)
            if v != c['fr']: return v
    return None
def gapq(c, qid):
    words = [w for w in re.findall(r"[A-Za-zÀ-ÿœ]+", c['fr']) if lex.get(w.lower()) and lex[w.lower()][2] in ('NOM', 'VER', 'ADJ') and len(w) >= 3]
    if not words: return None
    w = max(words, key=len)
    cls = lex[w.lower()][2]
    alt = [x for x in POS.get(cls, ()) if lem(x) != lem(w.lower()) and x != w.lower()]
    rnd.shuffle(alt)
    if len(alt) < 3: return None
    text = re.sub(r'\b' + re.escape(w) + r'\b', '___', c['fr'], count=1)
    chips = alt[:3] + [w]; rnd.shuffle(chips)
    return dict(id=qid, type='gap', tier=2, stem='Complétez la phrase entendue.', hint='Fill the gap with the word you heard.', text=text, chips=chips, answer=w, why='On entend : « ' + c['fr'] + ' »')

data_sets = []
for s in sets:
    segs = []
    for k, seg in enumerate(s['segs']):
        sid = s['id'] + '-' + str(k + 1).zfill(2)
        dur = round(encode(seg, sid), 2)
        sents = [c for c, _, _ in seg]
        ex = {c['sid'] for c in sents}
        qs = []
        tgt = sents[rnd.randrange(len(sents))]
        ds = distract_sent(tgt, ex)
        if len(ds) == 2:
            opts = [tgt['fr']] + [d['fr'] for d in ds]; rnd.shuffle(opts)
            qs.append(dict(id=sid + '-q1', type='heard', tier=1, stem='Quelle phrase avez-vous entendue ?', hint='Which sentence is in the recording?', options=opts, answer=opts.index(tgt['fr']), evidence=tgt['fr'], why='On entend : « ' + tgt['fr'] + ' »'))
        last = sents[-1]
        dl = distract_sent(last, ex)
        if len(dl) == 2:
            opts = [last['en']] + [d['en'] for d in dl]; rnd.shuffle(opts)
            qs.append(dict(id=sid + '-q2', type='meaning', tier=1, stem='Que veut dire la dernière phrase ?', hint='What does the last sentence mean?', optLang='en', options=opts, answer=opts.index(last['en']), evidence=last['fr'], why='« ' + last['fr'] + ' » = ' + last['en']))
        if k % 2 == 0 or len(sents) < 2:
            g = gapq(sents[rnd.randrange(len(sents))], sid + '-q3')
            if g: qs.append(g)
        else:
            qs.append(dict(id=sid + '-q3', type='match', tier=2, stem='Associez chaque phrase à sa traduction.', hint='Match each sentence with its meaning.', pairs=[[c['fr'], c['en']] for c in sents[:4]], rightLang='en'))
        if len(sents) >= 3:
            idx = sorted(rnd.sample(range(len(sents)), min(4, len(sents))))
            qs.append(dict(id=sid + '-q4', type='order', tier=3, stem='Dans quel ordre les avez-vous entendues ?', hint='Tap these sentences in the order you heard them.', pieces=[sents[j]['fr'] for j in idx], why='Ordre : ' + ' / '.join(sents[j]['fr'] for j in idx)))
        else:
            c0 = sents[0]; v = variant(c0); d1 = distract_sent(c0, ex, 1)
            if v and d1:
                opts = [c0['fr'], v, d1[0]['fr']]; rnd.shuffle(opts)
                qs.append(dict(id=sid + '-q4', type='heard', tier=3, stem='Quelle est la phrase exacte (la première) ?', hint='Which is the exact first sentence? Listen to every word.', options=opts, answer=opts.index(c0['fr']), evidence=c0['fr'], why='On entend : « ' + c0['fr'] + ' »'))
        for q in qs:
            if q['tier'] == 1 and s['lvl'] != 'A1': q['hint'] = q['hint']
        credits = []
        for c in sents:
            cr = dict(by=c['user'], licence=c['lic'], url=c['attr'] or 'https://tatoeba.org/user/profile/' + c['user'])
            if cr not in credits: credits.append(cr)
        segs.append(dict(id=sid, audio='assets/audio/tatoeba/' + sid + '.mp3', dur=dur, lang='fr', level=s['lvl'], voice=sents[0]['user'] + ' (Tatoeba)',
                         sentences=[dict(fr=c['fr'], en=c['en'], lang='fr', tatoeba=int(c['sid'])) for c in sents],
                         credits=credits, via='Tatoeba ' + ', '.join('#' + c['sid'] for c in sents), qs=qs))
    data_sets.append(dict(id=s['id'], title=s['title'], level=s['lvl'], source=('Tatoeba · voix humaine · CC BY-NC (usage personnel)' if NC else 'Tatoeba · voix humaine'), desc='Courtes phrases lues par une voix humaine (Tatoeba), enchaînées par 3 à 8.', segments=segs))
json.dump(data_sets, open(C + ('listen_tatoeba_nc.json' if NC else 'listen_tatoeba.json'), 'w'), ensure_ascii=False, indent=1)
print('sets', [(s['id'], len(s['segments'])) for s in data_sets])
