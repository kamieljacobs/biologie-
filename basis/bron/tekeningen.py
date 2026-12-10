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


# ------------------------------------------------------------------ blok 8 Werken als bioloog
# Kleurtaal als in de films: teal = wat je verandert, koraal = wat je meet, grijs = gelijk houden, goud = focus.
TEAL, KORAAL, OKER = '#5BA4C9', '#E07A5F', '#C9A35C'


def gistfles(x, yb, s=1.0, ballon=0.0):
    """Erlenmeyer met gist en suikerwater, ballon op de hals. (x, yb) = midden onderkant; ballon = doorsnede in px."""
    u = 10 * s
    H, B, N, nh = 14 * u, 4.25 * u, 1.4 * u, 3.2 * u
    yt = yb - H
    pad = (f'M{x-N:.1f},{yt:.1f} L{x-N:.1f},{yt+nh:.1f} L{x-B:.1f},{yb-5*s:.1f} Q{x-B:.1f},{yb:.1f} {x-B+6*s:.1f},{yb:.1f} '
           f'L{x+B-6*s:.1f},{yb:.1f} Q{x+B:.1f},{yb:.1f} {x+B:.1f},{yb-5*s:.1f} L{x+N:.1f},{yt+nh:.1f} L{x+N:.1f},{yt:.1f}')
    yv = yb - 3.6 * u
    s_ = f'<clipPath id="fl{int(x)}{int(yb)}"><path d="{pad} Z"/></clipPath>'
    s_ += f'<rect x="{x-B:.1f}" y="{yv:.1f}" width="{2*B:.1f}" height="{yb-yv:.1f}" clip-path="url(#fl{int(x)}{int(yb)})" style="fill:rgba(201,163,92,.35);stroke:none"/>'
    s_ += f'<path d="{pad}" style="stroke-width:2.5"/>'
    s_ += f'<rect x="{x-N-2:.1f}" y="{yt-9*s:.1f}" width="{2*N+4:.1f}" height="{12*s:.1f}" rx="3"/>'
    if ballon > 12 * s:
        r = ballon / 2; cy = yt - 9 * s - r * 0.92 - 4 * s
        s_ += f'<path d="M{x-N*0.8:.1f},{yt-9*s:.1f} C{x-N:.1f},{cy+r*0.8:.1f} {x-r:.1f},{cy+r*0.4:.1f} {x-r:.1f},{cy:.1f} A{r:.1f},{r:.1f} 0 0 1 {x+r:.1f},{cy:.1f} C{x+r:.1f},{cy+r*0.4:.1f} {x+N:.1f},{cy+r*0.8:.1f} {x+N*0.8:.1f},{yt-9*s:.1f} Z" style="fill:rgba(216,226,236,.15)"/>'
        top = cy - r
    else:
        s_ += f'<path d="M{x-N:.1f},{yt-9*s:.1f} Q{x-N*0.6:.1f},{yt-22*s:.1f} {x+2*s:.1f},{yt-26*s:.1f} Q{x+14*s:.1f},{yt-20*s:.1f} {x+N:.1f},{yt-9*s:.1f} Z"/>'
        top = yt - 26 * s
    return s_, {'ballon': (x, top + 6), 'vloeistof': (x, yb - 18 * s), 'fles': (x, yb - H * 0.45)}


def waterbak_svg(x, yb, w, h, temp=None):
    yw = yb - h * 0.62
    s = f'<rect x="{x+2}" y="{yw:.1f}" width="{w-4}" height="{yb-yw-2:.1f}" style="fill:rgba(46,111,191,.18);stroke:none"/>'
    s += f'<path d="M{x},{yb-h} V{yb} H{x+w} V{yb-h}" style="stroke-width:2.5"/>'
    tx = x + w - 20
    s += f'<rect x="{tx-5}" y="{yb-h-30}" width="10" height="{h+18}" rx="5"/><circle cx="{tx}" cy="{yb-16}" r="7" style="fill:{KORAAL};stroke:none"/>'
    if temp is not None:
        s += f'<text x="{tx}" y="{yb-h-40}" text-anchor="middle" style="fill:{TEAL};font-weight:700">{temp} °C</text>'
    return s, {'thermometer': (tx, yb - h - 10), 'water': (x + w * 0.3, yb - h * 0.3)}


def gistproef():
    """Drie waterbakken (10, 30, 50 °C) met een gistfles; ankers voor de puzzel/schema."""
    s = ''; ank = {}
    for i, (T, b) in enumerate([(10, 22), (30, 121), (50, 0)]):  # doorsnede = 0,55 × hoogte (4 / 22 / 2 cm) bij 10 px per cm
        x0 = 40 + i * 195
        w_, a1 = waterbak_svg(x0, 380, 160, 110, T)
        f_, a2 = gistfles(x0 + 66, 372, 1.0, b)
        s += w_ + f_
        if i == 1: ank.update(a1); ank.update(a2)
    return s, ank


def kers_lamp():
    """Lamp links; drie bakjes tuinkers op 20, 50 en 80 cm ervandaan (1 cm = 6 px). Hoe verder, hoe minder groen (laag 2 van 8.1)."""
    s = '<path d="M40,150 H70 V250 H40 Z" style="fill:rgba(224,182,74,.3)"/><path d="M70,165 L100,140 M70,200 H104 M70,235 L100,260" class="acc"/>'
    s += '<text x="55" y="138" text-anchor="middle" style="font-size:22px">LAMP</text><path d="M55,250 V320 M30,320 H80"/>'
    s += '<path d="M70,320 H630" class="zacht"/>'
    for i, cm in enumerate([20, 50, 80]):
        xx = 70 + cm * 6 - 45
        s += f'<rect x="{xx}" y="290" width="90" height="30" rx="5"/>'
        a = [0.75, 0.45, 0.2][i]
        for k in range(6):
            px = xx + 10 + k * 14
            s += f'<path d="M{px},290 V252" style="stroke:#7FC48F;stroke-width:2"/><ellipse cx="{px-5}" cy="252" rx="6" ry="3.5" style="fill:rgba(127,196,143,{a});stroke:#7FC48F;stroke-width:1.5"/><ellipse cx="{px+5}" cy="252" rx="6" ry="3.5" style="fill:rgba(127,196,143,{a});stroke:#7FC48F;stroke-width:1.5"/>'
        s += f'<path d="M70,{350+i*0}" /><text x="{xx+45}" y="350" text-anchor="middle" style="fill:{TEAL};font-weight:700;font-size:24px">{cm} cm</text>'
    return s


def appel():
    """Twee halve appelplakjes: links met citroensap, rechts zonder (laag 3 van 8.1)."""
    s = ''
    for i, (xx, bruin) in enumerate([(170, 0.1), (450, 0.6)]):
        s += f'<path d="M{xx-90},230 A90,95 0 1 0 {xx+90},230 Z" style="fill:rgba(240,230,200,{0.35})"/>'
        s += f'<path d="M{xx-90},230 A90,95 0 1 0 {xx+90},230 Z" style="fill:rgba(140,90,58,{bruin});stroke:none"/>'
        s += f'<path d="M{xx-90},230 A90,95 0 1 0 {xx+90},230 Z"/>'
        s += f'<circle cx="{xx-14}" cy="270" r="5" class="vul"/><circle cx="{xx+14}" cy="270" r="5" class="vul"/>'
        s += f'<text x="{xx}" y="380" text-anchor="middle">{"MET CITROENSAP" if i == 0 else "ZONDER"}</text>'
    s += '<path d="M120,150 q8,-30 20,-6 q-6,18 -20,6 z" style="fill:rgba(224,182,74,.35)"/>'
    return s


def grafiek_svg(punten, xmin, xmax, xstap, ymin, ymax, ystap, xtitel, ytitel, hl=None, x0=110, y0=40, w=460, h=280, staven=None, lijn=True):
    """Lijngrafiek of staafdiagram als SVG; hl = x-waarde om met gouden stippellijnen af te lezen."""
    X = lambda v: x0 + (v - xmin) / (xmax - xmin) * w
    Y = lambda v: y0 + h - (v - ymin) / (ymax - ymin) * h
    s = ''
    v = ymin + ystap
    while v <= ymax + 1e-9:
        s += f'<path d="M{x0},{Y(v):.1f} H{x0+w}" class="zacht" style="stroke-width:1"/>'; v += ystap
    s += f'<path d="M{x0},{y0+h} H{x0+w+14} M{x0+w+6},{y0+h-6} L{x0+w+14},{y0+h} L{x0+w+6},{y0+h+6}" style="stroke:{TEAL};stroke-width:2.5"/>'
    s += f'<path d="M{x0},{y0+h} V{y0-14} M{x0-6},{y0-6} L{x0},{y0-14} L{x0+6},{y0-6}" style="stroke:{KORAAL};stroke-width:2.5"/>'
    if not staven:
        v = xmin
        while v <= xmax + 1e-9:
            s += f'<path d="M{X(v):.1f},{y0+h} v7" style="stroke:{TEAL}"/><text x="{X(v):.1f}" y="{y0+h+26}" text-anchor="middle" style="font-size:20px">{str(v).replace(".", ",")}</text>'; v += xstap
    v = ymin
    while v <= ymax + 1e-9:
        s += f'<path d="M{x0-7},{Y(v):.1f} h7" style="stroke:{KORAAL}"/><text x="{x0-12}" y="{Y(v)+6:.1f}" text-anchor="end" style="font-size:20px">{str(v).replace(".", ",")}</text>'; v += ystap
    s += f'<text x="{x0+w/2}" y="{y0+h+56}" text-anchor="middle" style="fill:{TEAL};font-weight:700;font-size:21px">{xtitel}</text>'
    s += f'<text transform="translate({x0-62},{y0+h/2}) rotate(-90)" text-anchor="middle" style="fill:{KORAAL};font-weight:700;font-size:21px">{ytitel}</text>'
    if staven:
        n = len(staven); bw = w / n * 0.5
        for i, (lab, val) in enumerate(staven):
            cx = x0 + w * (i + .5) / n
            s += f'<rect x="{cx-bw/2:.1f}" y="{Y(val):.1f}" width="{bw:.1f}" height="{y0+h-Y(val):.1f}" style="fill:rgba(224,122,95,.4);stroke:{KORAAL}"/><text x="{cx:.1f}" y="{y0+h+26}" text-anchor="middle">{lab}</text>'
    elif punten:
        if lijn:
            s += '<path d="M' + ' L'.join(f'{X(a):.1f},{Y(b):.1f}' for a, b in punten) + f'" style="stroke:{KORAAL};stroke-width:3.5"/>'
        for a, b in punten:
            s += f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="5.5" style="fill:var(--oe-veld,#121A26);stroke:{KORAAL};stroke-width:2.5"/>'
    if hl is not None:
        for i in range(len(punten) - 1):
            (a0, b0), (a1, b1) = punten[i], punten[i + 1]
            if a0 <= hl <= a1:
                vy = b0 + (b1 - b0) * (hl - a0) / (a1 - a0)
                s += f'<path d="M{X(hl):.1f},{y0+h} V{Y(vy):.1f} H{x0}" class="acc" style="stroke-width:2.5;stroke-dasharray:7 6"/>'
                break
    return s


def tabel_svg(koppen, rijen, x=60, y=30, kw=(240, 260), rh=40):
    """Tabel als SVG: koppen = [(naam, eenheid, kleur)], rijen = [[...]]"""
    W_ = sum(kw); kh = 64
    s = f'<rect x="{x}" y="{y}" width="{W_}" height="{kh + rh*len(rijen)}" rx="8" style="fill:var(--oe-kaart2,#22314D)"/>'
    cx = x
    for (naam, eenh, kl), w_ in zip(koppen, kw):
        s += f'<text x="{cx+w_/2}" y="{y+28}" text-anchor="middle" style="fill:{kl};font-weight:700;font-size:22px">{naam}</text><text x="{cx+w_/2}" y="{y+52}" text-anchor="middle" style="fill:{kl};font-size:18px">({eenh})</text>'
        if cx > x: s += f'<path d="M{cx},{y+6} V{y+kh+rh*len(rijen)-6}" class="zacht"/>'
        cx += w_
    s += f'<path d="M{x+6},{y+kh} H{x+W_-6}"/>'
    for i, r in enumerate(rijen):
        cx = x
        for v, w_ in zip(r, kw):
            s += f'<text x="{cx+w_/2}" y="{y+kh+rh*i+27}" text-anchor="middle" style="fill:var(--oe-tekst,#1B2433);font-size:22px">{v}</text>'; cx += w_
    return s


def maatbeker():
    """Maatbeker van 1 liter met 1000 mL-schaal, half gevuld (8.3 laag 1)."""
    s = '<path d="M200,60 L210,380 H390 L400,60" style="stroke-width:2.5"/><rect x="211" y="305" width="178" height="74" style="fill:rgba(46,111,191,.2);stroke:none"/>'
    for k in range(11):
        yy = 380 - k * 30
        s += f'<path d="M{392-k*0.3:.0f},{yy} h-{24 if k % 5 == 0 else 12}"/>'
        if k % 5 == 0: s += f'<text x="420" y="{yy+5}">{k*100} mL</text>'
    s += '<text x="300" y="40" text-anchor="middle" style="font-weight:700">1 LITER</text>'
    return s


def honderd_blokjes(n_vol=21, x=180, y=40, z=28):
    """10 × 10 blokjes, n_vol gekleurd: procent = per honderd."""
    s = ''
    for i in range(100):
        r, k = divmod(i, 10)
        st = f'fill:rgba(224,182,74,.55);stroke:#E0B64A' if i < n_vol else 'fill:none'
        s += f'<rect x="{x+k*z}" y="{y+r*z}" width="{z-4}" height="{z-4}" rx="3" style="{st}"/>'
    s += f'<text x="{x+5*z}" y="{y+10*z+30}" text-anchor="middle">{n_vol} VAN DE 100 = {n_vol} %</text>'
    return s


def ademteug():
    """Twee staven: ingeademde en uitgeademde lucht, met het deel zuurstof (8.3 laag 3)."""
    s = ''
    for i, (lab, pct) in enumerate([('INGEADEMD', 21), ('UITGEADEMD', 16)]):
        x0 = 140 + i * 230; top = 60; hh = 280
        s += f'<rect x="{x0}" y="{top}" width="120" height="{hh}" rx="6"/>'
        s += f'<rect x="{x0}" y="{top+hh-hh*pct/100:.0f}" width="120" height="{hh*pct/100:.0f}" rx="6" style="fill:rgba(91,164,201,.4);stroke:none"/>'
        s += f'<text x="{x0+60}" y="{top+hh-hh*pct/100-10:.0f}" text-anchor="middle" style="fill:{TEAL};font-weight:700">{pct} %</text>'
        s += f'<text x="{x0+60}" y="{top+hh+30}" text-anchor="middle">{lab}</text>'
    s += '<text x="320" y="36" text-anchor="middle">ÉÉN ADEMTEUG = 500 mL · BLAUW = ZUURSTOF</text>'
    return s
