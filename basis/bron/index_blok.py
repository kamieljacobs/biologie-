"""Zet een af blok open op basis/index.html: de bouwstenen van 'komt nog' naar beschikbaar, de werkbladen in de docentlijst
en de regel 'blok … staan open'. Idempotent; leest de titels uit basis/data/<id>.json.

python3 basis/bron/index_blok.py 5            # één blok
python3 basis/bron/index_blok.py --alle       # elk blok waarvan basis/data/blok-<n>.json bestaat

Handig na een rebase met een conflict in index.html: neem de versie van main en draai dit script opnieuw."""
import json, os, re, sys

R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
P = os.path.join(R, 'index.html')


def zet(n, s):
    bs = [json.load(open(os.path.join(R, 'data', f'{n}-{k}.json'))) for k in (1, 2, 3)]
    bk = json.load(open(os.path.join(R, 'data', f'blok-{n}.json')))
    m = re.search(rf'  <section class="blok[^"]*"(?: id="b{n}")?><div class="bnr">{n}</div><div><h2>([^<]*)</h2>.*?</ol></div></section>', s, re.S)
    if not m:
        raise SystemExit(f'blok {n} niet gevonden')
    naam = m.group(1)
    li = ''.join(f'\n    <li data-bouwsteen="{d["id"]}" data-film="{d["film"]["href"]}"><span class="code">{d["code"]}</span><a href="bouwsteen.html?b={d["id"]}">{d["titel"]}</a><span class="bs-plek"></span></li>' for d in bs)
    li += f'\n    <li class="bk"><span class="code">✦</span><a href="blok.html?b={n}" data-blokkaart="blok-{n}">Blokkaart {naam} <span class="bs-plek"></span></a></li>'
    s = s[:m.start()] + f'  <section class="blok open" id="b{n}"><div class="bnr">{n}</div><div><h2>{naam}</h2><ol>{li}\n  </ol></div></section>' + s[m.end():]
    # werkbladen in de docentlijst, op volgorde van blok
    items = [(d['id'], f'{d["code"]} {d["titel"]}') for d in bs] + [(f'blok-{n}', f'Blokkaart {naam}')]
    ul = re.search(r'(<section class="docent" id="werkbladen">.*?<ul>)(.*?)(\n  </ul>)', s, re.S)
    regels = [r for r in re.findall(r'\n    <li>.*?</li>', ul.group(2))]
    regels = [r for r in regels if not any(f'werkbladen/{i}-werkblad.pdf' in r for i, _ in items)]
    regels += [f'\n    <li>{t}: <a href="werkbladen/{i}-werkblad.pdf">werkblad</a> · <a href="werkbladen/{i}-antwoorden.pdf">antwoorden</a></li>' for i, t in items]

    def sleutel(r):
        m_ = re.search(r'werkbladen/(blok-)?(\d)-?(\d)?', r)
        return (int(m_.group(2)), 9 if m_.group(1) else int(m_.group(3) or 0))
    regels.sort(key=sleutel)
    s = s[:ul.start()] + ul.group(1) + ''.join(regels) + ul.group(3) + s[ul.end():]
    return s


def kop(s):
    open_ = sorted(int(x) for x in re.findall(r'<section class="blok open" id="b(\d)">', s))
    if len(open_) == 8:
        t = 'alle acht blokken staan open'
    else:
        t = 'blok ' + (', '.join(map(str, open_[:-1])) + ' en ' + str(open_[-1]) if len(open_) > 1 else str(open_[0])) + (' staan open' if len(open_) > 1 else ' staat open')
    return re.sub(r'(<div class="mono">Basis biologie · in aanbouw · )[^<]*(</div>)', lambda m: m.group(1) + t + m.group(2), s)


if __name__ == '__main__':
    s = open(P, encoding='utf-8').read()
    nrs = [int(os.path.basename(f)[5]) for f in sorted(os.listdir(os.path.join(R, 'data'))) if re.match(r'blok-\d\.json', f)] if '--alle' in sys.argv else [int(a) for a in sys.argv[1:]]
    for n in nrs:
        s = zet(n, s)
    s = kop(s)
    open(P, 'w', encoding='utf-8').write(s)
    print('open:', re.findall(r'<section class="blok open" id="b(\d)">', s))
