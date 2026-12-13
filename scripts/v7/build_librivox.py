#!/usr/bin/env python3
"""Écouter, harder tier: LibriVox recordings (public domain) of two La Fontaine fables, read by Ezwa (Fables, livre 01).
faster-whisper (run locally) gives word times; the known Wikisource text is aligned onto them (difflib), and the poem is cut at
line ends into segments of the standard B1 length (6-15 s). LibriVox intro/outro announcements are not used.
Run on the Mac: python3 scripts/v7/build_librivox.py   Output: assets/audio/librivox/*.mp3 + .v4-logs/cache/listen_librivox.json"""
import os, re, json, subprocess, difflib, urllib.request, unicodedata, random
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
C = os.path.join(ROOT, '.v4-logs/cache/librivox/'); OUT = os.path.join(ROOT, 'assets/audio/librivox')
os.makedirs(C, exist_ok=True); os.makedirs(OUT, exist_ok=True)
FABLES = [
 dict(id='lv-cigale', title='La Cigale et la Fourmi (La Fontaine)', url='https://www.archive.org/download/fables_lafontaine_01_librivox/fables_01_01_lafontaine_64kb.mp3', page='https://librivox.org/fables_la_fontaine_01', text='https://fr.wikisource.org/wiki/La_Cigale_et_la_Fourmi', lines='''La Cigale, ayant chanté
Tout l'été,
Se trouva fort dépourvue
Quand la bise fut venue :
Pas un seul petit morceau
De mouche ou de vermisseau.
Elle alla crier famine
Chez la Fourmi sa voisine,
La priant de lui prêter
Quelque grain pour subsister
Jusqu'à la saison nouvelle.
« Je vous paierai, lui dit-elle,
Avant l'Oût, foi d'animal,
Intérêt et principal. »
La Fourmi n'est pas prêteuse :
C'est là son moindre défaut.
« Que faisiez-vous au temps chaud ?
Dit-elle à cette emprunteuse.
— Nuit et jour à tout venant
Je chantais, ne vous déplaise.
— Vous chantiez ? j'en suis fort aise.
Eh bien ! dansez maintenant. »'''),
 dict(id='lv-corbeau', title='Le Corbeau et le Renard (La Fontaine)', url='https://www.archive.org/download/fables_lafontaine_01_librivox/fables_01_02_lafontaine_64kb.mp3', page='https://librivox.org/fables_la_fontaine_01', text='https://fr.wikisource.org/wiki/Le_Corbeau_et_le_Renard', lines='''Maître Corbeau, sur un arbre perché,
Tenait en son bec un fromage.
Maître Renard, par l'odeur alléché,
Lui tint à peu près ce langage :
« Hé ! bonjour, Monsieur du Corbeau.
Que vous êtes joli ! que vous me semblez beau !
Sans mentir, si votre ramage
Se rapporte à votre plumage,
Vous êtes le Phénix des hôtes de ces bois. »
À ces mots le Corbeau ne se sent pas de joie ;
Et pour montrer sa belle voix,
Il ouvre un large bec, laisse tomber sa proie.
Le Renard s'en saisit, et dit : « Mon bon Monsieur,
Apprenez que tout flatteur
Vit aux dépens de celui qui l'écoute :
Cette leçon vaut bien un fromage, sans doute. »
Le Corbeau, honteux et confus,
Jura, mais un peu tard, qu'on ne l'y prendrait plus.''')]
def norm(w): return unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode().strip(".,;:!?«»—-'\" ")
from faster_whisper import WhisperModel
model = WhisperModel('small', device='cpu', compute_type='int8')
res = []
for f in FABLES:
    mp3 = C + f['id'] + '.mp3'
    if not os.path.exists(mp3): open(mp3, 'wb').write(urllib.request.urlopen(urllib.request.Request(f['url'], headers={'User-Agent': 'LePetitFrancais/1.0'}), timeout=120).read())
    cache = C + f['id'] + '.words.json'
    if os.path.exists(cache): W = json.load(open(cache))
    else:
        segs, _ = model.transcribe(mp3, language='fr', word_timestamps=True, initial_prompt=f['lines'][:200])
        W = [dict(w=w.word, s=w.start, e=w.end) for s in segs for w in s.words]
        json.dump(W, open(cache, 'w'), ensure_ascii=False)
    lines = f['lines'].split('\n')
    toks = []  # (line index, word)
    for i, l in enumerate(lines):
        for w in re.findall(r"[\wÀ-ÿœ'’]+", l): toks.append((i, w))
    a = [norm(w) for _, w in toks]; b = [norm(x['w']) for x in W]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    t_of = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size): t_of[blk.a + k] = (W[blk.b + k]['s'], W[blk.b + k]['e'])
    print(f['id'], 'aligned words', len(t_of), '/', len(a), flush=True)
    span = {}
    for k, (i, _) in enumerate(toks):
        if k in t_of:
            s, e = t_of[k]; lo, hi = span.get(i, (s, e)); span[i] = (min(lo, s), max(hi, e))
    # group lines into 6-15 s segments
    groups = []; cur = []
    for i in range(len(lines)):
        if i not in span: cur.append(i); continue
        cur.append(i)
        st = min(span[j][0] for j in cur if j in span); en = max(span[j][1] for j in cur if j in span)
        if en - st >= 6.5 or i == len(lines) - 1:
            groups.append(cur); cur = []
    if cur: groups[-1] += cur
    if len(groups) > 1:
        g = groups[-1]; st = min(span[j][0] for j in g if j in span); en = max(span[j][1] for j in g if j in span)
        if en - st < 6:
            last = groups.pop(); groups[-1] = groups[-1] + last
    segs = []
    for gi, g in enumerate(groups):
        st = min(span[j][0] for j in g if j in span) - 0.25; en = max(span[j][1] for j in g if j in span) + 0.35
        if en - st > 15.0: print('too long', f['id'], gi, en - st)
        sid = f['id'] + '-' + str(gi + 1).zfill(2)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.2f' % max(0, st), '-to', '%.2f' % en, '-i', mp3, '-ac', '1', '-ar', '44100', '-b:a', '64k', OUT + '/' + sid + '.mp3'], check=True)
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', OUT + '/' + sid + '.mp3'], capture_output=True, text=True).stdout)
        segs.append(dict(id=sid, audio='assets/audio/librivox/' + sid + '.mp3', dur=round(d, 2), lang='fr', level='B1', voice='Ezwa (LibriVox)',
                         sentences=[dict(fr=' '.join(lines[j] for j in g), lang='fr')], lines=[lines[j] for j in g],
                         credits=[dict(by='Ezwa (LibriVox)', licence='Public domain', url=f['page'])], via='LibriVox · texte : Wikisource', qs=[]))
    res.append(dict(id=f['id'], title=f['title'], level='B1', source='LibriVox · voix humaine', desc='La fable originale, lue par une bénévole de LibriVox. Plus difficile : vers du XVIIe siècle.', text=f['text'], segments=segs))
json.dump(res, open(os.path.join(ROOT, '.v4-logs/cache/listen_librivox.json'), 'w'), ensure_ascii=False, indent=1)
print('done', [(s['id'], [g['dur'] for g in s['segments']]) for s in res], flush=True)
