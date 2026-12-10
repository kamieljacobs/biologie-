"""Zwaarte-score en advies per film uit metingen.json.
Gebruik: python3 score.py metingen.json <repo> overzicht.json
"""
import json, sys, statistics as st, re, os

R = json.load(open(sys.argv[1])); REPO = sys.argv[2].rstrip('/') + '/'

# vertelvorm uit het B15-logboek (winnende varianten)
vorm = {}
p = REPO + 'films/logboek/mutaties.jsonl'
for ln in open(p, encoding='utf8'):
    try:
        d = json.loads(ln)
    except Exception:
        continue
    if d.get('won') and d.get('pad'):
        vorm[d['pad']] = d.get('vertelvorm')

def z(vals):
    m, s = st.mean(vals), st.pstdev(vals) or 1
    return [(v - m) / s for v in vals]

# één rij per href (Transport in planten / Alles in het groen staan in twee thema's)
uniek = {}
for r in R:
    if r['href'] in uniek:
        uniek[r['href']]['thema'] += ' + ' + r['thema']
    else:
        uniek[r['href']] = dict(r)
R = list(uniek.values())

for r in R:
    r['plus_aandeel'] = round(100 * r['b_plus'] / max(1, r['begrippen']))
    r['wpm_c'] = min(r['wpm'], 170)  # zenuwstelsel: duur op de site is spreektijd; afkappen

kol = {
    'begrippen_per_min': 0.30,  # nieuwe begrippen per filmminuut
    'plus_aandeel': 0.25,       # begrippen die niet op het CE voorkomen
    'lange_woorden_pct': 0.15,
    'zinslengte': 0.10,
    'wpm_c': 0.20,              # tempo
}
Z = {k: z([r[k] for r in R]) for k in kol}
for i, r in enumerate(R):
    sc = sum(w * Z[k][i] for k, w in kol.items())
    r['zwaarte'] = round(50 + 15 * sc)  # ~gemiddeld 50

DOEL = {'begrippen_per_min': 1.0, 'wpm_c': 120, 'zinslengte': 9.0, 'plus_aandeel': 30}
def boven(r):
    return [k for k, g in DOEL.items() if (r[k] or 0) > g]

def advies(r):
    v = r['vwo_pct']; zw = r['zwaarte']; nb = len(boven(r))
    if r['extra']:
        return 'Expert', 'Laten zoals hij is: extra film hoort in de expertlaag.'
    if nb <= 1 and zw < 55:
        return 'Licht', 'Basis kan bijna zoals hij is; alleen labels per alinea zetten.'
    if nb >= 3 and r['duur'] >= 12:
        return 'Nieuwe basisfilm', 'Te lang en te vol om te knippen: korte basisfilm (4–5 min) maken, deze film wordt vwo/expert.'
    zw = max(zw, 60 if nb >= 3 else zw)
    if zw >= 60:
        if r['duur'] >= 12:
            return 'Nieuwe basisfilm', 'Te lang en te vol om te knippen: korte basisfilm (3–5 min) maken, deze film wordt vwo/expert.'
        if v >= 15:
            return 'Uitzetten + vervangen', f'{v:.0f}% is al vwo-blok: die uit, plus verdiepende alinea\'s in de basis vervangen door eenvoudigere takes.'
        return 'Vervangen (herinspreken)', 'Moeilijkheid zit door de hele tekst: basisalinea\'s herschrijven en inspreken.'
    if zw >= 50:
        if v >= 15:
            return 'Uitzetten', f'Basisstand = vwo-blokken ({v:.0f}%) uit, plus een paar losse detail-alinea\'s; hooguit 1–2 brugzinnen.'
        return 'Uitzetten + vervangen', 'Een paar detail-alinea\'s uit en 1–3 alinea\'s eenvoudiger inspreken.'
    return 'Licht', 'Basis kan bijna zoals hij is; alleen labels per alinea zetten.'

CASUS = re.compile(r'\b(man|vrouw|meisje|jongen|patiënt|patient|baby|opa|oma|moeder|vader|arts|huisarts|sporter|Noor|Esra|Bilal|Yasmin|Sara|Jens|Daan)\b', re.I)
for r in R:
    r['ingreep'], r['toelichting'] = advies(r)
    r['boven_doel'] = boven(r)
    r['vertelvorm'] = vorm.get(r['href'], '')
    # casus-signaal: begint de film met een persoon/situatie?
    r['casus_opening'] = bool(r.get('opening') and CASUS.search(r['opening']))

R.sort(key=lambda r: -r['zwaarte'])
json.dump(R, open(sys.argv[3], 'w'), ensure_ascii=False, indent=1)
for r in R[:15]:
    print(r['zwaarte'], r['thema'], '|', r['titel'], '|', r['ingreep'])
import collections
print(collections.Counter(r['ingreep'] for r in R))
