"""Meet dichtheid en niveau van de films op de site (alleen thema's).
Gebruik: python3 analyse.py <repo> <films.json> <uit.json>
"""
import json, re, sys, os, unicodedata

R, FJ, UIT = sys.argv[1].rstrip('/') + '/', sys.argv[2], sys.argv[3]
F = json.load(open(FJ))

def norm(s):
    s = unicodedata.normalize('NFKD', s.lower())
    s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

def sleutels(term):
    ks = {norm(term), norm(re.sub(r'\(.*?\)', '', term))}
    for x in re.findall(r'\((.*?)\)', term):
        ks |= {norm(y) for y in re.split(r'[/,;]| of ', x)}
    for y in re.split(r' / ', term):
        ks.add(norm(y))
    return {k for k in ks if len(k) > 1}

ATLAS = {}
for niv in ('havo', 'vwo'):
    d = json.load(open(R + f'examenatlas/{niv}.json'))
    A = {}
    for b in d['begrippen']:
        for k in sleutels(b['b']):
            A[k] = max(A.get(k, 0), b['n'])
    ATLAS[niv] = A

def examen(term):
    """(havo_n, vwo_n): hoe vaak het begrip in CE 2018-2026 voorkomt (0 = niet in atlas)."""
    out = []
    for niv in ('havo', 'vwo'):
        A = ATLAS[niv]; n = None
        for k in sleutels(term):
            if k in A: n = max(n or 0, A[k])
        k = norm(re.sub(r'\(.*?\)', '', term))
        if n is None:
            # meervoud/enkelvoud en samenstellingen grof
            for kk, nn in A.items():
                kort, lang_ = sorted((kk, k), key=len)
                if kk and (kk == k.rstrip('s') or kk == k.rstrip('en') or k == kk.rstrip('en') or k == kk.rstrip('s') or
                           (len(kort) >= 6 and lang_.startswith(kort) and len(lang_) - len(kort) <= 5)):
                    n = max(n or 0, nn)
        out.append(n or 0)
    return out

META = re.compile(r'(audio `|generation|eleven_|Stem[: ]|Bron:|flow |\.mp3|woordtijden|silalign|Tijden|Versie \d|versie \d|take)', re.I)

def gesproken(path):
    """Gesproken tekst per segment: lijst (tekst, vwo)."""
    t = open(path, encoding='utf8').read()
    t = re.split(r'\n##+ [^\n]*(Oude versie|oude film|Bijlage|Wijzigingen|Uitspraak|Versie 1\.|versie 1\.|Reconstructie|v1\.)', t)[0]
    segs, vwo_kop, vwo_seg, buf = [], False, False, []
    def flush():
        if buf:
            segs.append((' '.join(buf), vwo_kop or vwo_seg)); buf.clear()
    for ln in t.split('\n'):
        s = ln.strip()
        if s.startswith('#'):
            flush(); vwo_kop = bool(re.search(r'\bvwo\b', s, re.I)) and not s.startswith('# '); vwo_seg = False; continue
        if re.match(r'^Niveau:\s*vwo', s, re.I):
            vwo_kop = True; continue
        m = re.match(r'^\[\d+(?::\d+)?(?:[.,]\d+)?\]\s*(.*)', s)
        if m:
            x = m.group(1); v = bool(re.search(r'\(vwo\)', x, re.I)) or vwo_kop
            if '[havo]' in x: continue
            segs.append((re.sub(r'\*?\((vwo|verdieping)\)\*?', '', x, flags=re.I), v)); continue
        m = re.match(r'^\*\*[a-z]{0,2}\d+[a-z]?\*\*\s*\(([^)]*)\)\s*·\s*(.+)', s)
        if m and not META.search(m.group(2)):
            flush(); segs.append((m.group(2), 'vwo' in m.group(1).lower() or vwo_kop)); continue
        m2 = re.match(r'^- \*\*[a-z]{0,2}\d+[a-z]?\*\*\s*\(([^)]*)\)\s*([^:(].+)', s)
        if m2 and 'speech' not in s[:60]:
            segs.append((m2.group(2), 'vwo' in m2.group(1).lower() or vwo_kop)); continue
        m = re.match(r'^- \*\*[a-z]{0,2}\d+[a-z]?\*\*[^(]*\((\w+)\):\s*(.+)', s)
        if m:
            if m.group(1) == 'speech':
                segs.append((m.group(2), vwo_kop or 'vwo' in s[:40].lower()))
            continue
        m = re.match(r'^\|\s*[a-z]{0,2}\d+[a-z]?\s*\|\s*(\w+)\s*\|.*\|\s*([^|]{15,}?)\s*\|\s*$', s)
        if m:
            segs.append((m.group(2), m.group(1).lower() == 'vwo')); continue
        if re.match(r'^\*\*[a-z]{0,2}\d+[a-z]?\*\*', s):
            flush(); vwo_seg = bool(re.search(r'\bvwo\b', s, re.I)); continue
        if (not s or s.startswith(('|', '>', '-', '_', '`', '*', '[', '!')) or META.search(s)
                or re.match(r'^[a-c]\)', s) or s.startswith(('Audio:', 'Scène:', 'Tijden', 'Opties:', 'Uitleg na antwoord', 'Antwoordopties', 'Niveau:', 'Overnames', 'Uit `')) or re.match(r'^[\d.,]+ ?s$', s)):
            if not s: flush()
            continue
        buf.append(s)
    flush()
    return [x for x in segs if len(x[0].split()) >= 2]

def begrippen(film):
    base = film['script'].rsplit('/bron/', 1)[0]
    info = R + base + '/bron/info.md'
    terms = []
    if os.path.exists(info):
        t = open(info, encoding='utf8').read()
        m = re.search(r'^## Begrippen[^\n]*\n(.*?)(?=\n## )', t, re.S | re.M)
        if m:
            blok = m.group(1)
            lijnen = [l.strip() for l in blok.split('\n') if l.strip()]
            def_lijnen = [l for l in lijnen if (l.startswith(('-', '*')) and re.search(r' [—–-] |:', l)) or l.startswith('|')]
            if len(def_lijnen) >= 3:
                for l in def_lijnen:
                    if l.startswith('|'):
                        cel = [c.strip() for c in l.strip('|').split('|')]
                        if not cel or set(cel[0]) <= set('-: ') or cel[0].lower() == 'begrip':
                            continue
                        term = cel[0]; v = 'vwo' in ' '.join(cel[1:]).lower() and 'vwo' in l.lower().split('|')[-2:][0] if len(cel) > 2 else False
                    else:
                        l2 = l.lstrip('-* ')
                        term = re.split(r' [—–-] |:', l2, 1)[0]
                        v = bool(re.search(r'\bvwo\b', term, re.I))
                    term = re.sub(r'[*`]|\bvwo\b|\(\s*\)', '', term, flags=re.I).strip(' .-:')
                    if 1 < len(term) < 50:
                        terms.append((term, v))
            else:
                vwo_deel = ''
                mm = re.search(r'vwo[^:\n]*:\s*(.*)', blok, re.I)
                if mm:
                    vwo_deel = mm.group(1); blok = blok[:mm.start()]
                def split(x):
                    x = re.sub(r'[*`]', '', x)
                    parts = re.split(r'[,;\n·]| - ', x)
                    return [p.strip(' .-:') for p in parts if 1 < len(p.strip(' .-:')) < 45]
                for p in split(blok):
                    v = bool(re.search(r'\(vwo\)', p, re.I))
                    terms.append((re.sub(r'\(vwo\)', '', p, flags=re.I).strip(), v))
                for p in split(vwo_deel):
                    terms.append((p, True))
    if len(terms) < 3:  # terugval: GLOSSARY in de HTML
        h = R + film['href']
        if os.path.exists(h):
            html = open(h, encoding='utf8', errors='ignore').read()
            m = re.search(r'GLOSSARY\s*=\s*(\[.*?\])\s*;', html, re.S)
            if m:
                try:
                    for g in json.loads(m.group(1)):
                        if isinstance(g, dict):
                            terms.append((g.get('t') or g.get('term') or '', bool(g.get('vwo'))))
                        elif isinstance(g, list):
                            terms.append((g[0], 'vwo' in json.dumps(g[2:])))
                except Exception:
                    for mm in re.finditer(r'["\']?t["\']?\s*:\s*["\']([^"\']{2,45})["\']', m.group(1)):
                        terms.append((mm.group(1), False))
            terms += [(m.group(1), 'vwo' in m.group(0)) for m in
                      re.finditer(r'class="term[^"]*"[^>]*>\s*<b>([^<]{2,45})</b>', html)]
    seen, out = set(), []
    for t_, v in terms:
        k = norm(t_)
        if t_.count('(') != t_.count(')') or re.search(r'\.(py|js|md)|glossary', t_, re.I):
            continue
        if k and k not in seen and not k.startswith(('alle beweringen', 'zie ')):
            seen.add(k); out.append((t_, v))
    return out

def lettergrepen(w):
    return max(1, len(re.findall(r'[aeiouyáéíóúëïöü]+', w.lower())))

rows = []
for f in F:
    if not f.get('script') or 'test-' in f['href']:
        continue
    segs = gesproken(R + f['script'])
    alle = ' '.join(s for s, _ in segs)
    woorden = re.findall(r"[A-Za-zÀ-ÿ'’-]+", alle)
    vwo_w = sum(len(s.split()) for s, v in segs if v)
    zinnen = [z for z in re.split(r'(?<=[.!?])\s+', alle) if len(z.split()) >= 2]
    lang = [w for w in woorden if lettergrepen(w) >= 4]
    B = begrippen(f)
    kl = {'havo': 0, 'vwo': 0, 'plus': 0}
    blijst = []
    for t_, v in B:
        hn, vn = examen(t_)
        cat = 'havo' if hn >= 1 and not v else ('vwo' if vn >= 1 or hn >= 1 else 'plus')
        kl[cat] += 1
        blijst.append({'b': t_, 'vwo': v, 'havo_n': hn, 'vwo_n': vn, 'laag': cat})
    duur = f.get('duur') or 0
    rows.append({
        'thema': f['thema'], 'extra': f['extra'], 'href': f['href'], 'titel': f['titel'],
        'datum': f.get('datum'), 'bij': f.get('bij', ''), 'duur': duur,
        'segmenten': len(segs), 'woorden': len(woorden),
        'wpm': round(len(woorden) / duur, 1) if duur else None,
        'zinslengte': round(len(woorden) / max(1, len(zinnen)), 1),
        'lange_woorden_pct': round(100 * len(lang) / max(1, len(woorden)), 1),
        'vwo_pct': round(100 * vwo_w / max(1, len(woorden)), 1),
        'begrippen': len(B), 'begrippen_per_min': round(len(B) / duur, 2) if duur else None,
        'b_havo': kl['havo'], 'b_vwo': kl['vwo'], 'b_plus': kl['plus'],
        'begrippenlijst': blijst,
        'opening': segs[0][0][:300] if segs else '',
    })

json.dump(rows, open(UIT, 'w'), ensure_ascii=False, indent=1)
print(len(rows), 'films gemeten')
