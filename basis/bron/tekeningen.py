"""Lijntekeningen (SVG-binnenkant) voor de opdrachten en werkbladen van Basis biologie.

Stijl zoals de oefeningen van de site (js/oefenen.js): lijnen in var(--oe-lijn), accent goud (klasse acc),
zachte vulling met rgba, zodat het in licht en donker werkt. Gegeven namen staan als <text class="geg">
in de tekening; open plekken worden vakjes van de schema-oefening.

Elke tekening is een functie die (svg, ankers) teruggeeft: ankers = {naam: (x, y)} = het punt op het onderdeel.
"""
import math, random

GEG = 'font:600 17px \'Source Sans 3\',system-ui,sans-serif;fill:var(--oe-tekst,#1B2433);stroke:none'


def _blob(cx, cy, rx, ry, n=48, amp=0.05, seed=1, faseX=0.0):
    r = random.Random(seed)
    k = [(r.uniform(-amp, amp), r.uniform(0, 6.28)) for _ in range(3)]
    pts = []
    for i in range(n):
        a = i / n * 2 * math.pi
        f = 1 + sum(A * math.sin((j + 2) * a + p) for j, (A, p) in enumerate(k))
        pts.append((cx + math.cos(a) * rx * f, cy + math.sin(a) * ry * f))
    return pts


def _pad(pts, dicht=True):
    # gladde Catmull-Rom → cubic bezier
    n = len(pts)
    d = f'M{pts[0][0]:.1f},{pts[0][1]:.1f}'
    rng = range(n) if dicht else range(n - 1)
    for i in rng:
        p0 = pts[(i - 1) % n]; p1 = pts[i]; p2 = pts[(i + 1) % n]; p3 = pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f' C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}'
    return d + (' Z' if dicht else '')


def mito(x, y, l, rot):
    h = l * 0.42
    s = (f'<g transform="translate({x},{y}) rotate({rot})">'
         f'<rect x="{-l/2}" y="{-h/2}" width="{l}" height="{h}" rx="{h/2}" style="fill:rgba(216,142,122,.28);stroke:#D88E7A;stroke-width:2"/>')
    # cristae
    for i in range(4):
        xx = -l / 2 + l * (0.22 + i * 0.19)
        y0, y1 = (-h / 2 + 3, h * 0.12) if i % 2 == 0 else (h / 2 - 3, -h * 0.12)
        s += f'<path d="M{xx:.1f},{y0:.1f} L{xx:.1f},{y1:.1f}" style="stroke:#D88E7A;stroke-width:1.6"/>'
    return s + '</g>'


def chloro(x, y, l, rot):
    h = l * 0.55
    s = (f'<g transform="translate({x},{y}) rotate({rot})">'
         f'<ellipse rx="{l/2}" ry="{h/2}" style="fill:rgba(95,168,110,.35);stroke:#5FA86E;stroke-width:2"/>')
    for i in range(3):
        xx = -l * 0.24 + i * l * 0.24
        s += f'<rect x="{xx-5:.1f}" y="{-h*0.22:.1f}" width="10" height="{h*0.44:.1f}" rx="2" style="fill:#5FA86E;stroke:none;opacity:.8"/>'
    return s + '</g>'


def ribos(cx, cy, rx, ry, n, seed, mijd=()):
    r = random.Random(seed); s = ''
    k = 0
    while k < n:
        a = r.uniform(0, 6.283); d = math.sqrt(r.uniform(0, 1))
        x, y = cx + math.cos(a) * rx * d, cy + math.sin(a) * ry * d
        if any(math.hypot(x - mx, y - my) < mr for mx, my, mr in mijd):
            continue
        s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.2" style="fill:var(--oe-zacht,#A9B5C6);stroke:none;opacity:.45"/>'
        k += 1
    return s


def dierlijke_cel(cx=310, cy=225):
    """Dierlijke cel ± wangcel, 640 × 440."""
    rand = _blob(cx, cy, 190, 150, seed=4, amp=0.045)
    binnen = _blob(cx, cy, 182, 142, seed=4, amp=0.045)
    kx, ky, kr = cx + 40, cy - 20, 62
    s = f'<path d="{_pad(rand)}" style="fill:rgba(140,160,190,.10);stroke:var(--oe-lijn);stroke-width:2.5"/>'
    s += f'<path d="{_pad(binnen)}" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2;opacity:.7"/>'
    s += ribos(cx, cy, 165, 125, 70, 7, mijd=[(kx, ky, kr + 10)])
    s += f'<circle cx="{kx}" cy="{ky}" r="{kr}" style="fill:rgba(110,90,158,.30);stroke:#A392D6;stroke-width:2.5"/>'
    s += f'<circle cx="{kx+14}" cy="{ky+8}" r="17" style="fill:rgba(163,146,214,.55);stroke:none"/>'
    mitos = [(cx - 110, cy + 40, 62, -25), (cx - 60, cy - 90, 54, 20), (cx + 90, cy + 85, 58, 10), (cx - 20, cy + 95, 48, -60)]
    for m in mitos:
        s += mito(*m)
    ank = {
        'celmembraan': (cx + 160, cy + 100),   # op de rand rechtsonder
        'cytoplasma': (cx - 125, cy - 30),
        'celkern': (kx - 8, ky - 30),
        'mitochondrium': (mitos[0][0], mitos[0][1]),
    }
    # rand precies: punt op de blob onder 35°
    a = math.radians(35); ank['celmembraan'] = (cx + math.cos(a) * 190 * 1.0, cy + math.sin(a) * 150 * 1.0)
    return s, ank


def plantencel(cx=320, cy=225):
    """Plantencel ± uit een blad, 640 × 440: hoekig-rond, dikke celwand, grote vacuole."""
    w, h = 400, 300
    x0, y0 = cx - w / 2, cy - h / 2
    def rr(x, y, w, h, r):
        return f'M{x+r},{y} H{x+w-r} A{r},{r} 0 0 1 {x+w},{y+r} V{y+h-r} A{r},{r} 0 0 1 {x+w-r},{y+h} H{x+r} A{r},{r} 0 0 1 {x},{y+h-r} V{y+r} A{r},{r} 0 0 1 {x+r},{y} Z'
    s = f'<path fill-rule="evenodd" d="{rr(x0, y0, w, h, 34)} {rr(x0+12, y0+12, w-24, h-24, 24)}" style="fill:rgba(127,196,143,.22);stroke:#7FC48F;stroke-width:2.6"/>'
    # membraan direct tegen de wand
    s += f'<rect x="{x0+15}" y="{y0+15}" width="{w-30}" height="{h-30}" rx="23" style="fill:rgba(140,160,190,.10);stroke:var(--oe-lijn);stroke-width:2"/>'
    # vacuole groot in het midden
    vac = _blob(cx + 10, cy + 8, 120, 92, seed=9, amp=0.04)
    s += f'<path d="{_pad(vac)}" style="fill:rgba(91,164,201,.20);stroke:#5BA4C9;stroke-width:2.2"/>'
    # kern tegen de rand linksboven
    kx, ky = x0 + 62, y0 + 70
    s += f'<circle cx="{kx}" cy="{ky}" r="34" style="fill:rgba(110,90,158,.30);stroke:#A392D6;stroke-width:2.5"/>'
    s += f'<circle cx="{kx+8}" cy="{ky+5}" r="10" style="fill:rgba(163,146,214,.55);stroke:none"/>'
    # bladgroenkorrels langs de rand
    chl = [(x0 + 150, y0 + 34, 46, 5), (x0 + 240, y0 + 33, 44, -4), (x0 + 330, y0 + 40, 44, 20), (x0 + w - 32, y0 + 140, 44, 88),
           (x0 + w - 40, y0 + 228, 42, 115), (x0 + 270, y0 + h - 33, 46, 3), (x0 + 170, y0 + h - 34, 44, -8), (x0 + 36, y0 + 200, 44, 85)]
    for c in chl:
        s += chloro(*c)
    s += mito(x0 + 84, y0 + h - 58, 34, 30) + mito(x0 + w - 95, y0 + 255, 32, -35)
    ank = {
        'celwand': (x0 + 4, cy + 60),
        'celmembraan': (x0 + w - 15, cy + 20),
        'cytoplasma': (x0 + 110, y0 + h - 30),
        'celkern': (kx, ky),
        'vacuole': (cx + 40, cy + 20),
        'bladgroenkorrel': (chl[1][0], chl[1][1]),
        'mitochondrium': (x0 + 84, y0 + h - 58),
    }
    return s, ank


def bacterie(cx=320, cy=220):
    """Staafbacterie, vergroot, 640 × 440: celwand, membraan, cytoplasma, DNA los (kluwen), geen kern."""
    L, H = 420, 170
    x0, y0 = cx - L / 2, cy - H / 2
    s = f'<rect x="{x0}" y="{y0}" width="{L}" height="{H}" rx="{H/2}" style="fill:rgba(91,164,201,.10);stroke:#5BA4C9;stroke-width:3"/>'
    s += f'<rect x="{x0+10}" y="{y0+10}" width="{L-20}" height="{H-20}" rx="{(H-20)/2}" style="fill:rgba(140,160,190,.10);stroke:var(--oe-lijn);stroke-width:1.8"/>'
    s += ribos(cx, cy, L / 2 - 50, H / 2 - 30, 45, 3, mijd=[(cx, cy, 60)])
    # DNA-kluwen
    r = random.Random(5); pts = []
    for i in range(26):
        a = i * 0.9; rr = 18 + 34 * abs(math.sin(i * 1.7))
        pts.append((cx + math.cos(a) * rr * 1.5, cy + math.sin(a) * rr * 0.75))
    s += f'<path d="{_pad(pts)}" style="fill:none;stroke:#8C7BBF;stroke-width:2.2"/>'
    ank = {'celwand': (x0 + 30, y0 + 22), 'celmembraan': (x0 + L - 40, y0 + H - 30), 'cytoplasma': (x0 + 70, cy + 10), 'DNA (los)': (cx + 50, cy - 10)}
    return s, ank


def microscoop(x=150, y=40, s=1.0):
    """Lichtmicroscoop in zijaanzicht als lijntekening (Part C4 lab-bibliotheek). Ankers in tekeningcoördinaten."""
    g = f'<g transform="translate({x},{y}) scale({s})" style="fill:none;stroke:var(--oe-lijn);stroke-width:2.4">'
    g += '<path d="M188,330 C198,290 206,250 200,214 C194,170 176,130 150,104 L166,90 C196,120 218,165 222,214 C226,256 220,296 214,330 Z"/>'  # arm
    g += '<g transform="rotate(-14 128 150)"><rect x="113" y="40" width="30" height="110" rx="4"/><rect x="109" y="0" width="38" height="44" rx="5"/></g>'  # tubus + oculair
    g += '<rect x="104" y="148" width="52" height="18" rx="5"/>'                    # revolver
    g += '<rect x="120" y="166" width="18" height="38" rx="4"/>'                    # objectief
    g += '<rect x="141" y="166" width="12" height="24" rx="3" class="zacht"/>'
    g += '<rect x="46" y="214" width="166" height="11" rx="3"/>'                    # tafel
    g += '<rect x="88" y="208" width="82" height="6" rx="1" class="acc"/>'          # preparaat
    g += '<rect x="112" y="225" width="34" height="12" rx="3"/>'                    # condensor
    g += '<circle cx="129" cy="300" r="15"/><path d="M129,272 L129,280 M110,282 L115,287 M148,282 L143,287" class="acc"/>'  # lamp
    g += '<circle cx="210" cy="262" r="14"/><circle cx="210" cy="262" r="5"/>'      # knop
    g += '<rect x="30" y="330" width="230" height="24" rx="8"/>'                    # voet
    g += '</g>'
    return g


MICRO_ANK = {'oculair': (128 - 12, 20), 'objectief': (129, 190), 'preparaat': (100, 211), 'lamp': (129, 300)}
