#!/usr/bin/env python3
"""Film-eigen uitspraakregels voor de erfelijkheidspodcasts (na maak_segmenten.py draaien).

Gebruik: python3 podcasts/erfelijkheid/fix_stem.py <map van de aflevering>
Regels uit films/erfelijkheid/{1,2,3}-*/bron/uitspraak_film.json (goedgekeurd in de films),
plus herstel van 'kleine aa.' (de centrale regel voor antwoordletter 'a.' greep daar in).
Raakt alleen 'stem' van segmenten zonder generation_id.
"""
import json, os, re, sys

R = [
    (r'^X-chromosomen([:.,?!]?)$', r'iks-chromosomen\1'), (r'^X-chromosoom([:.,?!]?)$', r'iks-chromosoom\1'),
    (r'^Y-chromosoom([:.,?!]?)$', r'ei-chromosoom\1'), (r'^X([:.,?!]?)$', r'iks\1'),
    (r'^2n([:.,?!]?)$', r'twee-en\1'), (r'^n([:.,?!]?)$', r'en\1'),
    (r'^F1-(\w+)([:.,?!]?)$', r'F-één-\1\2'), (r'^F2-(\w+)([:.,?!]?)$', r'F-twee-\1\2'),
    (r'^F1([:.,?!]?)$', r'F-één\1'), (r'^F2([:.,?!]?)$', r'F-twee\1'),
    (r'^RR([:.,?!]?)$', r'R R\1'), (r'^RW([:.,?!]?)$', r'R W\1'), (r'^WW([:.,?!]?)$', r'W W\1'),
    (r'^AB([:.,?!]?)$', r'A B\1'),
]
R = [(re.compile(a), b) for a, b in R]

afl = sys.argv[1]
pad = os.path.join(afl, 'segmenten.json')
d = json.load(open(pad))
for s in d['segmenten']:
    if s.get('generation_id'):
        continue
    uit = []
    for tok in re.split(r'(\s+)', s['stem']):
        for p, r in R:
            n = p.sub(r, tok, count=1)
            if n != tok:
                tok = n
                break
        uit.append(tok)
    st = re.sub(r'\bkleine aa([.:,?!])', r'kleine a\1', ''.join(uit))
    if st != s['stem']:
        print('aangepast:', s['id'])
    s['stem'] = st
json.dump(d, open(pad, 'w'), ensure_ascii=False, indent=1)
print('tekens:', sum(len(s['stem']) for s in d['segmenten']))
