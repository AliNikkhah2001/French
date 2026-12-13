#!/usr/bin/env python3
"""Assembles assets/data/listen.json from the build caches (Tatoeba sets + LibriVox sets) and adds the LibriVox questions
(tap-only: which line did you hear, gap with a word bank, put the lines in order). Run after build_listen.py / build_librivox.py."""
import json, os, re, random
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
rnd = random.Random(11)
tat = json.load(open(os.path.join(ROOT, '.v4-logs/cache/tatoeba/listen_tatoeba.json')))
ncp = os.path.join(ROOT, '.v4-logs/cache/tatoeba/listen_tatoeba_nc.json')
nc = json.load(open(ncp)) if os.path.exists(ncp) else []
tat = tat + nc  # extra A1/A2 sets from CC BY-NC clips (approved by Ali for this personal app)
lvp = os.path.join(ROOT, '.v4-logs/cache/listen_librivox.json')
lv = json.load(open(lvp)) if os.path.exists(lvp) else []
for s in lv:
    other = [l for o in lv if o is not s for g in o['segments'] for l in g['lines']]
    owords = sorted({w for l in other for w in re.findall(r"[A-Za-zÀ-ÿœ]{5,}", l)})
    for k, g in enumerate(s['segments']):
        lines = g['lines']; qs = []; sid = g['id']
        tgt = rnd.choice(lines); ds = rnd.sample(other, 2)
        opts = [tgt] + ds; rnd.shuffle(opts)
        qs.append(dict(id=sid + '-q1', type='heard', tier=1, stem='Quel vers avez-vous entendu ?', hint='Which line is in the recording?', options=opts, answer=opts.index(tgt), evidence=tgt, why='On entend : « ' + tgt + ' »'))
        line = max(lines, key=len); words = re.findall(r"[A-Za-zÀ-ÿœ]{4,}", line); w = max(words, key=len)
        chips = [x for x in rnd.sample(owords, 6) if x.lower() != w.lower()][:3] + [w]; rnd.shuffle(chips)
        qs.append(dict(id=sid + '-q2', type='gap', tier=2, stem='Complétez le vers entendu.', hint='Tap the word you heard.', text=re.sub(r'\b' + re.escape(w) + r'\b', '___', line, count=1), chips=chips, answer=w, why='On entend : « ' + line + ' »'))
        if len(lines) >= 3:
            qs.append(dict(id=sid + '-q3', type='order', tier=3, stem='Dans quel ordre avez-vous entendu ces vers ?', hint='Tap the lines in the order you heard them.', pieces=lines[:4], why=' / '.join(lines[:4])))
        else:
            l2 = min(lines, key=len); ws = re.findall(r"[A-Za-zÀ-ÿœ]{4,}", l2); w2 = ws[0] if ws else w
            ch2 = [x for x in rnd.sample(owords, 6) if x.lower() != w2.lower()][:3] + [w2]; rnd.shuffle(ch2)
            qs.append(dict(id=sid + '-q3', type='gap', tier=3, stem='Complétez l’autre vers.', hint='Tap the word you heard.', text=re.sub(r'\b' + re.escape(w2) + r'\b', '___', l2, count=1), chips=ch2, answer=w2, why='On entend : « ' + l2 + ' »'))
        g['qs'] = qs
for s in lv:
    for g in s['segments']: g.pop('lines', None)
# meaning questions: Tatoeba often has the same English for different sentences; keep options distinct
pool_en = sorted({x['en'] for st in tat for g in st['segments'] for x in g['sentences'] if x.get('en')})
for st in tat:
    for g in st['segments']:
        for q in g['qs']:
            if q['type'] != 'meaning': continue
            right = q['options'][q['answer']]; seen = {right.lower()}; opts = [right]
            for o in q['options'] + rnd.sample(pool_en, 12):
                if o.lower() not in seen and len(opts) < 3: seen.add(o.lower()); opts.append(o)
            rnd.shuffle(opts); q['options'] = opts; q['answer'] = opts.index(right)
sources = [
  dict(name='Tatoeba', licence='phrases CC BY 2.0 FR · audio : licence propre à chaque enregistrement (CC BY-SA 4.0, et, pour cette app personnelle, des enregistrements CC BY-NC signalés comme tels)', url='https://tatoeba.org/fr/terms_of_use', urlLabel='tatoeba.org — conditions', note='Traductions anglaises : phrases liées de Tatoeba (CC BY 2.0 FR).'),
  dict(name='LibriVox', licence='Domaine public (enregistrements et textes)', url='https://librivox.org/pages/public-domain/', urlLabel='librivox.org — domaine public', note='Fables de La Fontaine, livre 01, lues par Ezwa ; texte : Wikisource.')]
stp = os.path.join(ROOT, '.v4-logs/cache/listen_story.json')
story = json.load(open(stp)) if os.path.exists(stp) else []
sources.insert(0, dict(name='Le Petit Chaperon rouge (Perrault)', licence='Domaine public (audio LibriVox et texte Wikisource)', url='https://librivox.org/contes-du-temps-passe-avec-des-moralites-by-charles-perrault/', urlLabel='librivox.org — Contes du temps passé', note='Lu par Ezwa ; texte : Contes de Perrault (éd. 1902), Wikisource.'))
data = dict(version=1, note='Écouter: human recordings only. Built by scripts/v7/build_listen.py, build_librivox.py and assemble_listen.py.', sources=sources, sets=story + tat + lv)
json.dump(data, open(os.path.join(ROOT, 'assets/data/listen.json'), 'w'), ensure_ascii=False, indent=1)
print('listen.json:', len(data['sets']), 'sets', sum(len(s['segments']) for s in data['sets']), 'segments')
