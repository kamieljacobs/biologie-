"""Printbare werkbladen (A4-pdf) met apart antwoordblad, uit dezelfde data als de online opdrachten.

python3 basis/bron/werkbladen.py            → basis/werkbladen/<id>-werkblad.pdf en <id>-antwoorden.pdf
python3 basis/bron/werkbladen.py --png DIR  → ook een png per pagina (om na te kijken)

Leest basis/data/*.json (maak.py). Lettertypes ingebed via fonts.css (Fraunces, Source Sans 3, IBM Plex Mono).
Licentie CC BY-NC-SA 4.0 onderaan elke pagina. Een QR-code verwijst naar de bouwsteenpagina met de film.
"""
import base64, glob, html, io, json, os, re, sys
import qrcode
from playwright.sync_api import sync_playwright

B = os.path.dirname(os.path.abspath(__file__))
R = os.path.normpath(os.path.join(B, '..'))
SITE = 'https://kamieljacobs.github.io/biologie-/basis/'
UIT = os.path.join(R, 'werkbladen')
os.makedirs(UIT, exist_ok=True)
FONTS = open(os.path.join(B, 'fonts.css')).read()
E = html.escape

CSS = FONTS + '''
@page{size:A4;margin:14mm 14mm 16mm}
*{box-sizing:border-box}
body{font:11.5pt/1.4 'Source Sans 3',sans-serif;color:#1B2433;margin:0;
 --oe-lijn:#3A4658;--oe-zacht:#545F70;--oe-tekst:#1B2433;--oe-kaart2:#F4F0E6;--oe-veld:#FFFFFF;--oe-goud:#9A6E0C;--oe-rand:rgba(40,52,72,.3)}
h1{font:700 22pt/1.1 Fraunces,serif;margin:2mm 0 1mm}
h2{font:700 14pt/1.2 Fraunces,serif;margin:0 0 2mm;display:flex;gap:3mm;align-items:center}
h2 .nr{display:inline-flex;width:8mm;height:8mm;border-radius:50%;background:#E0B64A;color:#1A1405;align-items:center;justify-content:center;font:700 12pt Fraunces,serif}
.meta{font:600 8pt 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#8A650C}
.kop{display:grid;grid-template-columns:1fr 26mm;gap:4mm;align-items:start;border-bottom:1.5px solid #E0B64A;padding-bottom:3mm;margin-bottom:4mm}
.kop img{width:26mm;height:26mm}
.kop .qrtekst{font-size:8pt;color:#545F70;text-align:center;line-height:1.2}
.naam{display:flex;gap:6mm;margin-top:2mm;font-size:10pt;color:#545F70}
.naam span{flex:1;border-bottom:1px solid #9AA3B2;padding-bottom:1mm}
.intro{margin:1mm 0 0;color:#3A4658}
section{margin:0 0 5mm;break-inside:avoid}
section.mag-breken{break-inside:auto}
.hulp{margin:0 0 2mm;color:#545F70;font-size:10.5pt}
ol.mc{margin:0;padding-left:5mm}
ol.mc>li{margin:0 0 2.5mm;break-inside:avoid}
ol.mc .opt{display:flex;gap:2mm;margin:.6mm 0 0 1mm}
ol.mc.kort .opt{display:inline-flex;margin-right:6mm}
ol.mc.kort li{margin-bottom:1.2mm}
ol.mc.kort li>b{display:block}
ol.mc .bol{flex:none;width:4mm;height:4mm;border:1.3px solid #3A4658;border-radius:50%;margin-top:.8mm}
ol.mc .bol.vol{background:#2C7A43;border-color:#2C7A43}
.ant{color:#2C7A43;font-size:10pt;margin:.5mm 0 0 6mm}
.kaart{border:1px solid #C9CED6;border-radius:3mm;padding:3mm 4mm;margin:0 0 3.5mm;break-inside:avoid}
.kaart h3{font:700 11.5pt 'Source Sans 3',sans-serif;margin:0 0 1mm}
.kaart p{margin:0 0 2mm}
.teken svg{display:block;height:68mm;width:auto;max-width:100%;margin:0 auto;fill:none;stroke:var(--oe-lijn);stroke-linecap:round;stroke-linejoin:round}
.teken svg text{fill:var(--oe-zacht);stroke:none;font:500 15px 'IBM Plex Mono',monospace}
.teken svg .acc{stroke:var(--oe-goud)} .teken svg .vul{fill:var(--oe-lijn);stroke:none} .teken svg .zacht{opacity:.45}
.teken svg .wijs{stroke:#545F70;stroke-width:1.2;stroke-dasharray:4 4} .teken svg .wijspunt{fill:#9A6E0C;stroke:none}
.teken.klein svg{height:72mm}
.teken.mini svg{height:38mm}
.teken.groot svg{height:118mm}
.teken.hoog svg{height:118mm}
.raster{display:block;margin:2mm auto 0;width:120mm;height:80mm}
.klad{border:1px dashed #9AA3B2;border-radius:2mm;height:18mm;margin-top:2mm;padding:1mm 2mm;font-size:8.5pt;color:#6B7687}
.bank{display:flex;flex-wrap:wrap;gap:2mm;margin-top:2mm;font-size:10.5pt}
.bank b{font:600 8pt 'IBM Plex Mono',monospace;color:#8A650C;letter-spacing:.06em;align-self:center}
.bank span{border:1px dashed #3A4658;border-radius:5mm;padding:.6mm 3mm}
.stap{margin:1.5mm 0;display:grid;grid-template-columns:1fr 48mm;gap:3mm;align-items:end}
.stap .lijn{border-bottom:1px solid #3A4658;height:7mm;text-align:center;color:#2C7A43;font-weight:700}
.raadsel{border-left:3px solid #6550AD;background:#F2EFFA;padding:2.5mm 4mm;margin:0 0 2.5mm;font-weight:600}
.starters{font-size:10.5pt;color:#3A4658;margin:0 0 2mm}
.starters i{display:inline-block;border:1px dashed #6550AD;border-radius:4mm;padding:.3mm 2.5mm;margin:0 1.5mm 1.5mm 0;font-style:normal}
.lijnen div{border-bottom:1px solid #9AA3B2;height:8.5mm}
.check{font-size:10.5pt;margin:2mm 0 0;padding-left:0;list-style:none}
.check li::before{content:'☐  ';}
.model{background:#EEF6F0;border-left:3px solid #2C7A43;padding:2.5mm 4mm}
.model p{margin:0 0 1.5mm}

.antwoord-kop{background:#2C7A43;color:#fff;display:inline-block;padding:.5mm 3mm;border-radius:2mm;font:600 8pt 'IBM Plex Mono',monospace;letter-spacing:.08em}
'''


def qr_data(url):
    img = qrcode.make(url, box_size=6, border=1)
    b = io.BytesIO(); img.save(b, format='PNG')
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()


def schema_svg(o, antwoorden=False):
    """de tekening met lege genummerde vakjes (of ingevuld op het antwoordblad)"""
    W, H, VB = o.get('breed', 640), o.get('hoog', 440), o.get('vakbreed', 150)
    s = o['svg']
    if __import__('re').match(r'b\d+-laag', o['id']):  # blokkaart: genummerde rondjes op de pijl, antwoorden op regels eronder
        for k, v in enumerate(o['vakjes']):
            s += f'<circle cx="{v["x"]}" cy="{v["y"]}" r="17" style="fill:#fff;stroke:#9A6E0C;stroke-width:2"/><text x="{v["x"]}" y="{v["y"]+6}" text-anchor="middle" style="font:700 17px \'IBM Plex Mono\';fill:#8A650C">{k+1}</text>'
        regels = ''.join(f'<div class="stap"><div><b>{k+1}.</b> {E(o["vakjes"][k].get("van") or o["vakjes"][k]["uitleg"].split(" ")[0])} → … → {E(o["vakjes"][k].get("naar") or o["vakjes"][k]["uitleg"].split(" ")[-1])}</div><div class="lijn">{E(v["naam"]) if antwoorden else ""}</div></div>' for k, v in enumerate(o['vakjes']))
        return f'<div class="teken groot"><svg viewBox="0 0 {W} {H}">{s}</svg></div>' + regels
    for k, v in enumerate(o['vakjes']):
        w = max(VB, 9.5 * len(v['naam']) + 30)
        s += f'<line class="wijs" x1="{v["x"]}" y1="{v["y"]}" x2="{v["punt"][0]}" y2="{v["punt"][1]}"/><circle class="wijspunt" cx="{v["punt"][0]}" cy="{v["punt"][1]}" r="4.5"/>'
        s += f'<rect x="{v["x"]-w/2:.0f}" y="{v["y"]-18}" width="{w:.0f}" height="36" rx="6" style="fill:#fff;stroke:#3A4658;stroke-width:1.6"/>'
        s += f'<text x="{v["x"]-w/2+10:.0f}" y="{v["y"]+5}" style="font:700 13px \'IBM Plex Mono\';fill:#8A650C">{k+1}</text>'
        if antwoorden:
            s += f'<text x="{v["x"]+8:.0f}" y="{v["y"]+6}" text-anchor="middle" style="font:700 16px \'Source Sans 3\';fill:#2C7A43">{E(v["naam"])}</text>'
    groot = ' groot' if o['id'].endswith('laag3') and o['id'][:1] in '4567' else ''  # blok 4+: kaart 3 groter, zodat lange namen in de vakjes passen
    return f'<div class="teken{" hoog" if H > W else groot}"><svg viewBox="0 0 {W} {H}">{s}</svg></div>'


def laag_html(o, antwoorden):
    opdr = (o['opdracht'].replace('Sleep de goede naam naar het vakje', 'Schrijf de goede naam in het vakje')
            .replace('Sleep het goede werkwoord naar het vakje', 'Schrijf het goede werkwoord op de regel'))
    lang = o['soort'] == 'puzzel' and len(o.get('stappen', [])) > 3
    h = f'<div class="kaart"><h3>{E(o["titel"])}</h3><p>{E(opdr)}</p>'
    if o['soort'] == 'schema':
        h += schema_svg(o, antwoorden)
        namen = sorted([v['naam'] for v in o['vakjes']] + o.get('afleiders', []), key=str.lower)
        if not antwoorden:
            h += '<div class="bank"><b>NAMEN</b>' + ''.join(f'<span>{E(n)}</span>' for n in namen) + '</div>'
            h += '<p class="hulp" style="margin-top:2mm">' + ('Schrijf bij elk nummer het goede werkwoord op de regel.' if __import__('re').match(r'b\d+-laag', o['id']) else 'Schrijf bij elk nummer de goede naam in het vakje.') + '</p>'
        else:
            h += '<ol style="margin:2mm 0 0;font-size:10pt">' + ''.join(f'<li><b>{E(v["naam"])}</b>: {E(v.get("uitleg", ""))}</li>' for v in o['vakjes']) + '</ol>'
            if o.get('afleiders'):
                h += f'<p class="hulp">Hoort er niet bij: {E(", ".join(o["afleiders"]))}.</p>'
    elif o['soort'] == 'puzzel':
        if o.get('svg'):
            h += f'<div class="teken klein{" mini" if lang else ""}" style="margin:0 auto 2mm"><svg viewBox="0 0 {o.get("breed",640)} {o.get("hoog",400)}">{o["svg"]}</svg></div>'
        for k, st in enumerate(o['stappen']):
            for v in st['velden']:
                if 'opties' in v:
                    ant = v['antwoord']
                    sep = '<br>' if max(len(x) for x in v['opties']) > 22 else ' &nbsp; '
                    keuze = sep.join(('● ' if antwoorden and x == ant else '○ ') + E(x) for x in v['opties'])
                    h += f'<div class="stap"><div><b>{k+1}.</b> {E(st["vraag"])}<br><span style="font-size:10.5pt">{keuze}</span></div><div></div></div>'
                else:
                    a = v['antwoord'] if not isinstance(v['antwoord'], list) else v['antwoord'][0]
                    a = f'{a:,}'.replace(',', ' ') if isinstance(a, int) and a >= 10000 else a
                    h += f'<div class="stap"><div><b>{k+1}.</b> {E(st["vraag"])}</div><div class="lijn">{E(str(a)) + " " + E(v.get("label","")) if antwoorden else ""}</div></div>'
            if not antwoorden and st.get('tip'):
                h += f'<p class="hulp" style="margin:0 0 1mm 5mm">Tip: {E(st["tip"])}</p>'
            if antwoorden and st.get('uitleg'):
                h += f'<p class="ant">{E(st["uitleg"])}</p>'
        if o.get('tekenen') and not antwoorden:
            g = ''.join(f'<path d="M{20+k*20},10 V250" style="stroke:#C9CED6;stroke-width:.6"/>' for k in range(19)) + ''.join(f'<path d="M20,{10+k*20} H380" style="stroke:#C9CED6;stroke-width:.6"/>' for k in range(13))
            g += '<path d="M20,250 H390 M20,250 V0" style="stroke:#3A4658;stroke-width:1.4"/>'
            h += f'<p style="margin:2mm 0 0">{E(o["tekenen"])}</p><svg class="raster" viewBox="0 0 400 260">{g}</svg>'
        if not antwoorden and any('opties' not in v for st in o['stappen'] for v in st['velden']):
            h += '<div class="klad">Ruimte om te rekenen</div>'
    return h + '</div>'


def uitleg_html(o, antwoorden):
    h = f'<div class="kaart"><h3>{E(o["titel"])}</h3><p>{E(o["opdracht"])}</p>'
    if not antwoorden:
        if o.get('zinsstarters'):
            h += '<p class="starters">Zinsstarters: ' + ''.join(f'<i>{E(z)}</i>' for z in o['zinsstarters']) + '</p>'
        if o.get('begrippen'):
            h += '<p class="starters">Denk aan: <b>' + E(', '.join(b['naam'] for b in o['begrippen'])) + '</b></p>'
        h += '<div class="lijnen">' + '<div></div>' * o.get('regels', 6) + '</div>'
        if o.get('checklist'):
            h += '<ul class="check">' + ''.join(f'<li>{E(c)}</li>' for c in o['checklist']) + '</ul>'
    else:
        h += '<div class="model">' + ''.join(f'<p>{E(p)}</p>' for p in o.get('model', [])) + '</div>'
        if o.get('checklist'):
            h += '<p class="hulp" style="margin-top:2mm">Let bij het nakijken op: ' + E(' · '.join(o['checklist'])) + '</p>'
    return h + '</div>'


def oef_html(o, antwoorden):
    return uitleg_html(o, antwoorden) if o['soort'] == 'uitleg' else laag_html(o, antwoorden)


def expert_pagina(d, antwoorden):
    url = SITE + f'expert.html?b={d["blok"]}'
    h = '<div class="kop"><div>'
    h += f'<div class="meta">Basis biologie · Blok {d["blok"]} · Expert{" · antwoordblad" if antwoorden else " · werkblad"}</div>'
    h += f'<h1>{E(d["titel"])}</h1><p class="intro">{E(d["intro"])}</p>'
    h += '<div class="naam"><span>Naam:</span><span>Klas:</span><span>Datum:</span></div>' if not antwoorden else '<p><span class="antwoord-kop">ANTWOORDEN</span></p>'
    h += f'</div><div><img src="{qr_data(url)}" alt=""><div class="qrtekst">Online oefenen</div></div></div>'
    for k, op in enumerate(d.get('opdrachten', [])):
        h += f'<section class="mag-breken"{" style=\"break-before:page\"" if k else ""}><h2><span class="nr">★{k+1}</span>{E(op["titel"])}</h2>'
        h += ''.join(f'<p>{E(t)}</p>' for t in op.get('context', []))
        if op.get('svg'):
            h += f'<div class="teken klein" style="margin:0 auto 2mm"><svg viewBox="0 0 {op.get("breed",640)} {op.get("hoog",400)}">{op["svg"]}</svg></div>'
        h += ''.join(oef_html(o, antwoorden) for o in op.get('oefeningen', []))
        if op.get('brug') and not antwoorden:
            h += f'<p class="hulp">Verder in havo 4 / vwo 4: {E(op["brug"]["titel"])} (film op de site). {E(op["brug"]["tekst"])}</p>'
        h += '</section>'
    p = d.get('proefje')
    if p:
        h += f'<section class="mag-breken" style="break-before:page"><h2><span class="nr">⚗</span>Mini-proefje: {E(p["titel"])}</h2><p>{E(p["doel"])}</p>'
        if not antwoorden:
            h += '<p><b>Dit heb je nodig:</b> ' + E('; '.join(p['spullen'])) + '.</p>'
            if p.get('veilig'):
                h += '<p class="hulp"><b>Let op:</b> ' + E(' '.join(p['veilig'])) + '</p>'
            if p.get('voorspel'):
                h += f'<div class="raadsel">Voorspel eerst: {E(p["voorspel"])}</div><div class="lijnen"><div></div><div></div></div>'
            h += '<ol style="font-size:10.5pt;margin:2mm 0">' + ''.join(f'<li>{E(x)}</li>' for x in p['stappen']) + '</ol>'
        h += ''.join(oef_html(o, antwoorden) for o in p.get('oefeningen', [])) + '</section>'
    return h


def pagina(d, antwoorden):
    if d['id'].startswith('expert'):
        return expert_pagina(d, antwoorden)
    blok = d['id'].startswith('blok')
    url = SITE + (f'blok.html?b={d["blok"]}' if blok else f'bouwsteen.html?b={d["id"]}')
    code = '' if blok else f' · Bouwsteen {d["code"]}'
    h = '<div class="kop"><div>'
    h += f'<div class="meta">Basis biologie · Blok {d["blok"]}{" " + E(d.get("blokTitel","")) if not blok else ""}{code}{" · antwoordblad" if antwoorden else " · werkblad"}</div>'
    h += f'<h1>{E(d["titel"])}</h1><p class="intro">{E(d["intro"])}</p>'
    if not antwoorden:
        h += '<div class="naam"><span>Naam:</span><span>Klas:</span><span>Datum:</span></div>'
    else:
        h += '<p><span class="antwoord-kop">ANTWOORDEN</span></p>'
    h += f'</div><div><img src="{qr_data(url)}" alt=""><div class="qrtekst">{"Online oefenen" if blok else "Film en online oefenen"}</div></div></div>'
    if blok:
        h += f'<section class="mag-breken"><h2><span class="nr">✦</span>Begrippenkaart in drie lagen</h2><p class="hulp">Lees elke pijl als een zin, bijvoorbeeld: ' + E(d.get('voorbeeld', 'een cel → wordt geregeld door → celkern')) + '. Begin bij laag 1; laag 3 doe je helemaal zelf.</p>'
        h += ''.join(laag_html(o, antwoorden) for o in d['lagen']) + '</section>'
        return h
    tb = d.get('terugblik')
    if tb:  # 3 ophaalvragen uit het vorige blok (telt niet mee), compact
        h += f'<section><h2><span class="nr">↺</span>Eerst even terug</h2><p class="hulp">{E(tb.get("tekst") or tb["titel"])}</p><ol class="mc kort">'
        for q in tb['vragen']:
            h += f'<li><b>{E(q["vraag"])}</b>'
            for j, o in enumerate(q['opties']):
                vol = ' vol' if antwoorden and j == q['goed'] else ''
                h += f'<div class="opt"><span class="bol{vol}"></span><span>{"ABC"[j]}. {E(o["t"])}</span></div>'
            if antwoorden:
                h += f'<div class="ant"><b>Goed: {"ABC"[q["goed"]]}.</b> {E(q["opties"][q["goed"]]["uitleg"].replace("Goed. ", "").replace("Goed.", ""))}</div>'
            h += '</li>'
        h += '</ol></section>'
    if not antwoorden:
        h += f'<section><h2><span class="nr">1</span>Kijken</h2><p>Bekijk eerst de film <b>{E(d["film"]["titel"])}</b> ({E(d["film"]["duur"])}): scan de QR-code of ga naar Basis biologie op de site. Aan het eind krijg je een raadsel. Dat los je op in stap 4.</p></section>'
    h += '<section><h2><span class="nr">2</span>Ophalen</h2>' + ('' if antwoorden else '<p class="hulp">Kleur het rondje van het goede antwoord.</p>') + '<ol class="mc">'
    for q in d['ophalen']:
        h += f'<li><b>{E(q["vraag"])}</b>'
        for j, o in enumerate(q['opties']):
            vol = ' vol' if antwoorden and j == q['goed'] else ''
            h += f'<div class="opt"><span class="bol{vol}"></span><span>{"ABC"[j]}. {E(o["t"])}</span></div>'
        if antwoorden:
            h += f'<div class="ant"><b>Goed: {"ABC"[q["goed"]]}.</b> {E(q["opties"][q["goed"]]["uitleg"].replace("Goed. ", "").replace("Goed.", ""))}</div>'
        h += '</li>'
    h += '</ol></section>'
    h += '<section class="mag-breken" style="break-before:page"><h2><span class="nr">3</span>Aanvullen</h2><p class="hulp">Drie kaarten. Op kaart 1 is bijna alles gegeven, op kaart 3 doe je het helemaal zelf.</p>'
    h += ''.join(laag_html(o, antwoorden) for o in d['lagen']) + '</section>'
    r = d['raadsel']
    h += f'<section><h2><span class="nr">4</span>Raadsel oplossen</h2><div class="raadsel">{E(r["tekst"])}</div>'
    if not antwoorden:
        h += '<p class="starters">Zinsstarters: ' + ''.join(f'<i>{E(z)}</i>' for z in r['zinsstarters']) + '</p>'
        h += '<p class="starters">Gebruik deze begrippen: <b>' + E(', '.join(b['naam'] for b in r['oefening']['begrippen'])) + '</b></p>'
        h += '<div class="lijnen">' + '<div></div>' * 7 + '</div>'
        h += '<ul class="check">' + ''.join(f'<li>{E(c)}</li>' for c in r['oefening']['checklist']) + '</ul>'
    else:
        h += '<div class="model">' + ''.join(f'<p>{E(p)}</p>' for p in r['oefening']['model']) + '</div>'
        h += '<p class="hulp" style="margin-top:2mm">Let bij het nakijken op: ' + E(' · '.join(r['oefening']['checklist'])) + '</p>'
    return h + '</section>'


def doc(d, antwoorden):
    voet = ''
    _v = f'<div class="voet"><span>Basis biologie · {E(d["titel"])}{" · antwoordblad" if antwoorden else ""}</span><span>© 2026 Kamiel Jacobs · Biologie bij Kamiel · CC BY-NC-SA 4.0</span></div>'
    return f'<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><style>{CSS}</style></head><body>{voet}{pagina(d, antwoorden)}</body></html>'




def main():
    png = sys.argv[sys.argv.index('--png') + 1] if '--png' in sys.argv else None
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page()
        alleen = [a for a in sys.argv[1:] if not a.startswith('--') and a != png]  # bv. 4-1 4-2 4-3 blok-4: alleen die bladen opnieuw
        for f in sorted(glob.glob(os.path.join(R, 'data', '*.json'))):
            d = json.load(open(f))
            if alleen and d['id'] not in alleen:
                continue
            for ant in (False, True):
                naam = d['id'] + ('-antwoorden' if ant else '-werkblad')
                pg.set_content(doc(d, ant)); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(200)
                pdf = os.path.join(UIT, naam + '.pdf')
                voet = ('<div style="font:7.5pt sans-serif;color:#6B7687;width:100%;padding:0 14mm;display:flex;justify-content:space-between">'
                       f'<span>Basis biologie · {E(d["titel"])}{" · antwoordblad" if ant else ""} · blad <span class="pageNumber"></span>/<span class="totalPages"></span></span>'
                       '<span>© 2026 Kamiel Jacobs · Biologie bij Kamiel · CC BY-NC-SA 4.0</span></div>')
                pg.pdf(path=pdf, format='A4', print_background=True, display_header_footer=True, header_template='<span></span>', footer_template=voet,
                       margin={'top': '14mm', 'bottom': '18mm', 'left': '14mm', 'right': '14mm'})
                print(pdf)
                if png:
                    os.makedirs(png, exist_ok=True)
                    import subprocess
                    subprocess.run(['pdftoppm', '-r', '60', '-png', pdf, os.path.join(png, naam)], check=True)
        b.close()


if __name__ == '__main__':
    main()
