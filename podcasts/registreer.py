#!/usr/bin/env python3
"""Zet een afgebouwde aflevering in podcasts/afleveringen.json (of werkt hem bij).

Gebruik:  python3 podcasts/registreer.py <map van de aflevering>

Leest <map>/meta.json:
  {"id", "titel", "thema", "themaId", "vraag", "beeld", "film", "filmtitel", "na"?}
  "na" = id van de aflevering waarachter hij komt (anders achteraan; een bestaande
  aflevering met hetzelfde id wordt op zijn plek vervangen).
en <map>/segmenten.json (met 'bestand' en 'duur' per hoofdstuk, gezet door bouw.py).
De uitgeschreven tekst per hoofdstuk: alinea's gescheiden door </p><p>, een denkstilte als ' … '.
"""
import datetime, html, json, os, sys

HIER = os.path.dirname(os.path.abspath(__file__))
PAD = os.path.join(HIER, 'afleveringen.json')


def tekst(segs):
    uit = ''
    for s in segs:
        t = '</p><p>'.join(html.escape(a.strip()) for a in s['tekst'].split('\n\n') if a.strip())
        uit += t + (' … ' if s.get('stilte') else '</p><p>')
    return uit.rstrip(' …').removesuffix('</p><p>')


def main(afl):
    meta = json.load(open(os.path.join(afl, 'meta.json')))
    seg = json.load(open(os.path.join(afl, 'segmenten.json')))
    S = {s['id']: s for s in seg['segmenten']}
    hfd = []
    for h in seg['hoofdstukken']:
        if 'bestand' not in h:
            sys.exit(f"hoofdstuk {h['nr']} is nog niet gebouwd (draai bouw.py)")
        r = {'titel': 'Opening' if h['nr'] == '0' else h['titel'], 'src': h['bestand'], 'duur': h['duur'],
             'tekst': tekst([S[i] for i in h['segmenten']])}
        if h.get('vwo'):
            r['vwo'] = True
        hfd.append(r)
    na = meta.pop('na', None)
    a = {'id': meta['id'], 'titel': meta['titel'], 'thema': meta['thema'], 'vraag': meta['vraag'],
         'beeld': meta['beeld'], 'stem': 'Remko', 'datum': meta.get('datum') or datetime.date.today().isoformat(),
         'film': meta['film'], 'filmtitel': meta['filmtitel'], 'themaId': meta['themaId'], 'hoofdstukken': hfd}
    d = json.load(open(PAD))
    L = d['afleveringen']
    ids = [x['id'] for x in L]
    if a['id'] in ids:
        L[ids.index(a['id'])] = a
    elif na in ids:
        L.insert(ids.index(na) + 1, a)
    else:
        L.append(a)
    open(PAD, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
    print(a['id'], len(hfd), 'hoofdstukken', sum(h['duur'] for h in hfd), 's')


if __name__ == '__main__':
    main(sys.argv[1])
