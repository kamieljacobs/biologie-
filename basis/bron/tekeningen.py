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

# ================================================================== blok 1 Wat is leven? (10 dec 2026)
LIJN = 'fill:none;stroke:var(--oe-lijn);stroke-width:2.4'
B1_GROEN, B1_KORAAL, B1_OKER, B1_TEAL, B1_PAARS = '#5FA86E', '#D88E7A', '#C9A24A', '#5BA4C9', '#A392D6'


def _vogel(x, y, s=1.0, kleur=None):
    """Grutto-achtige weidevogel in profiel (kop naar links), x,y = midden lijf."""
    st = f'fill:rgba(201,162,74,.18);stroke:{kleur or "var(--oe-lijn)"};stroke-width:2.2'
    g = f'<g transform="translate({x},{y}) scale({s})">'
    g += f'<path d="M-30,-6 C-24,-22 8,-24 26,-10 C38,-2 44,6 40,10 C26,14 -6,16 -22,8 C-30,4 -32,-2 -30,-6 Z" style="{st}"/>'  # lijf
    g += f'<path d="M-26,-8 C-30,-20 -34,-28 -40,-30" style="{LIJN};stroke-width:2.2"/>'  # hals
    g += f'<circle cx="-42" cy="-32" r="6" style="{st}"/>'
    g += '<path d="M-48,-32 L-78,-26" style="fill:none;stroke:var(--oe-lijn);stroke-width:2"/>'  # lange snavel
    g += '<path d="M-4,14 L-8,40 M8,14 L10,40" style="fill:none;stroke:var(--oe-lijn);stroke-width:2"/>'  # poten
    return g + '</g>'


def _plantje(x, y, h, kleur=B1_GROEN):
    """Kiemplantje met twee blaadjes; x,y = voet op de grond, h = hoogte."""
    return (f'<path d="M{x},{y} C{x-2},{y-h*0.4} {x+2},{y-h*0.7} {x},{y-h}" style="fill:none;stroke:{kleur};stroke-width:2.4"/>'
            f'<ellipse cx="{x-h*0.18}" cy="{y-h}" rx="{h*0.2}" ry="{h*0.1}" transform="rotate(-25 {x-h*0.18} {y-h})" style="fill:rgba(95,168,110,.35);stroke:{kleur};stroke-width:2"/>'
            f'<ellipse cx="{x+h*0.18}" cy="{y-h}" rx="{h*0.2}" ry="{h*0.1}" transform="rotate(25 {x+h*0.18} {y-h})" style="fill:rgba(95,168,110,.35);stroke:{kleur};stroke-width:2"/>')


def kenmerken():
    """1.1: zes kenmerken van leven als pictogrammen rond een organisme, 700 × 460. Ankers = rand van elk pictogram."""
    cx, cy = 350, 225
    s = f'<circle cx="{cx}" cy="{cy}" r="70" style="fill:rgba(95,168,110,.10);stroke:{B1_GROEN};stroke-width:2.4"/>'
    s += _plantje(cx - 22, cy + 38, 58) + _vogel(cx + 26, cy - 2, 0.55)
    s += f'<text x="{cx}" y="{cy+58}" text-anchor="middle">ORGANISME</text>'
    R, r = 175, 42
    plek = {}
    namen = ['cellen', 'stofwisseling', 'groei en ontwikkeling', 'voortplanting', 'reageren op prikkels', 'beweging']
    hoeken = [-90, -30, 30, 90, 150, 210]
    for naam, a in zip(namen, hoeken):
        ax, ay = cx + math.cos(math.radians(a)) * R * 1.25, cy + math.sin(math.radians(a)) * R * 0.92
        plek[naam] = (ax, ay)
        s += f'<circle cx="{ax:.0f}" cy="{ay:.0f}" r="{r}" style="fill:rgba(140,160,190,.08);stroke:var(--oe-lijn);stroke-width:2"/>'
        g = f'<g transform="translate({ax:.0f},{ay:.0f})">'
        if naam == 'cellen':
            for dx, dy in [(-14, -8), (6, -12), (-6, 10), (14, 8), (-20, 10), (22, -6)]:
                g += f'<circle cx="{dx}" cy="{dy}" r="10" style="fill:rgba(95,168,110,.2);stroke:{B1_GROEN};stroke-width:1.8"/><circle cx="{dx+2}" cy="{dy}" r="3" style="fill:{B1_PAARS};stroke:none"/>'
        elif naam == 'stofwisseling':
            g += f'<path d="M-32,-6 L-10,-6" style="{LIJN}" marker-end="url(#kp)"/><circle cx="-24" cy="-16" r="5" style="fill:{B1_OKER};stroke:none"/>'
            g += f'<circle cx="0" cy="0" r="12" style="fill:rgba(216,142,122,.25);stroke:{B1_KORAAL};stroke-width:2"/>'
            g += f'<path d="M12,8 L32,8" style="{LIJN}"/><circle cx="24" cy="18" r="4" style="fill:var(--oe-zacht);stroke:none"/><circle cx="30" cy="20" r="3" style="fill:var(--oe-zacht);stroke:none"/>'
        elif naam == 'groei en ontwikkeling':
            g += _plantje(-20, 22, 14) + _plantje(0, 22, 26) + _plantje(22, 22, 38)
        elif naam == 'voortplanting':
            g += _vogel(-6, -2, 0.42) + _vogel(20, 14, 0.2) + _vogel(26, -6, 0.2)
        elif naam == 'reageren op prikkels':
            g += '<path d="M-6,-16 C10,-20 16,-4 8,6 C4,12 4,18 -2,20 C-8,22 -12,16 -8,12" style="fill:none;stroke:var(--oe-lijn);stroke-width:2.2"/>'  # oor
            for k in range(3):
                g += f'<path d="M{-18-k*7},-10 C{-24-k*7},-2 {-24-k*7},6 {-18-k*7},14" style="fill:none;stroke:{B1_TEAL};stroke-width:2"/>'
        elif naam == 'beweging':
            g += _vogel(6, 4, 0.42)
            g += '<path d="M24,-14 L36,-14 M26,-4 L38,-4 M24,6 L34,6" style="fill:none;stroke:var(--oe-goud,#E0B64A);stroke-width:2"/>'
        s += g + '</g>'
    s = '<defs><marker id="kp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--oe-lijn);stroke:none"/></marker></defs>' + s
    ank = {n: (x + (r if x > cx + 5 else -r if x < cx - 5 else 0), y + (r if abs(x - cx) <= 5 and y > cy else -r if abs(x - cx) <= 5 else 0)) for n, (x, y) in plek.items()}
    return s, ank


NIVEAUS = ['molecuul', 'organel', 'cel', 'weefsel', 'orgaan', 'orgaanstelsel', 'organisme', 'populatie', 'levensgemeenschap', 'ecosysteem', 'biosfeer']


def ladder(niveaus=NIVEAUS):
    """1.2: ladder van organisatieniveaus, klein onder → groot boven, 640 × (60 + 58·n). Pictogram links, ankers rechts van het pictogram."""
    n = len(niveaus); stap = 58; H = 40 + stap * n
    s = f'<path d="M150,{H-20} L150,22" style="fill:none;stroke:var(--oe-goud,#E0B64A);stroke-width:2.5" marker-end="url(#lp)"/>'
    s = '<defs><marker id="lp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--oe-goud,#E0B64A);stroke:none"/></marker></defs>' + s
    s += f'<text x="150" y="{H-2}" text-anchor="middle">KLEIN</text><text x="196" y="30">GROOT</text>'
    ank = {}
    for i, nv in enumerate(niveaus):
        y = H - 40 - i * stap
        t = i / max(1, n - 1)
        kl = B1_TEAL if t < 0.5 else B1_OKER
        g = f'<g transform="translate(70,{y})">'
        if nv == 'molecuul':
            g += f'<circle cx="0" cy="0" r="11" style="fill:rgba(91,164,201,.3);stroke:{B1_TEAL};stroke-width:2"/><circle cx="-12" cy="9" r="6" style="fill:none;stroke:{B1_TEAL};stroke-width:2"/><circle cx="12" cy="9" r="6" style="fill:none;stroke:{B1_TEAL};stroke-width:2"/>'
        elif nv == 'organel':
            g += f'<rect x="-22" y="-10" width="44" height="20" rx="10" style="fill:rgba(216,142,122,.25);stroke:{B1_KORAAL};stroke-width:2"/><path d="M-10,-9 V3 M0,9 V-3 M10,-9 V3" style="fill:none;stroke:{B1_KORAAL};stroke-width:1.6"/>'
        elif nv == 'cel':
            g += f'<ellipse cx="0" cy="0" rx="24" ry="18" style="fill:rgba(140,160,190,.12);stroke:var(--oe-lijn);stroke-width:2"/><circle cx="4" cy="-2" r="7" style="fill:rgba(110,90,158,.35);stroke:{B1_PAARS};stroke-width:1.8"/>'
        elif nv == 'weefsel':
            for k in range(4):
                g += f'<rect x="{-28+k*14}" y="-12" width="13" height="24" rx="5" style="fill:rgba(216,142,122,.18);stroke:{B1_KORAAL};stroke-width:1.6"/>'
        elif nv == 'orgaan':
            g += f'<path d="M0,16 C-26,-2 -20,-20 -8,-18 C-3,-17 0,-12 0,-9 C0,-12 3,-17 8,-18 C20,-20 26,-2 0,16 Z" style="fill:rgba(216,142,122,.3);stroke:{B1_KORAAL};stroke-width:2"/>'
        elif nv == 'orgaanstelsel':
            g += f'<path d="M0,8 C-14,-2 -11,-12 -4,-11 C-1,-10 0,-7 0,-5 C0,-7 1,-10 4,-11 C11,-12 14,-2 0,8 Z" style="fill:rgba(216,142,122,.3);stroke:{B1_KORAAL};stroke-width:1.8"/>'
            g += f'<path d="M-6,-10 C-30,-20 -30,18 -6,6 M6,-10 C30,-20 30,18 6,6" style="fill:none;stroke:{B1_KORAAL};stroke-width:1.8"/>'
        elif nv == 'organisme':
            g += _vogel(4, -2, 0.42)
        elif nv == 'populatie':
            g += _vogel(-18, -2, 0.26) + _vogel(2, 4, 0.26) + _vogel(22, -4, 0.26)
        elif nv == 'levensgemeenschap':
            g += _vogel(-14, -2, 0.26) + _plantje(14, 14, 24) + f'<path d="M22,14 C26,8 30,16 34,10" style="fill:none;stroke:{B1_KORAAL};stroke-width:2"/>'
        elif nv == 'ecosysteem':
            g += f'<rect x="-34" y="-20" width="68" height="40" rx="6" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.6;stroke-dasharray:4 3"/>'
            g += _vogel(-12, -2, 0.22) + _plantje(10, 14, 20) + f'<circle cx="24" cy="-11" r="5" style="fill:{B1_OKER};stroke:none"/><path d="M-30,15 C-24,11 -18,19 -12,15" style="fill:none;stroke:{B1_TEAL};stroke-width:2"/>'
        elif nv == 'biosfeer':
            g += f'<circle cx="0" cy="0" r="20" style="fill:rgba(91,164,201,.25);stroke:{B1_TEAL};stroke-width:2"/><circle cx="0" cy="0" r="23" style="fill:none;stroke:{B1_GROEN};stroke-width:2.5"/><path d="M-12,-6 C-4,-12 4,-4 10,-10 M-8,8 C0,4 6,12 12,6" style="fill:none;stroke:{B1_GROEN};stroke-width:2"/>'
        g += '</g>'
        s += g + f'<circle cx="150" cy="{y}" r="5" style="fill:{kl};stroke:none"/>'
        ank[nv] = (150, y)
    return s, ank, H


def _paddenstoel(x, y, s=1.0):
    return (f'<g transform="translate({x},{y}) scale({s})"><path d="M-40,0 C-38,-34 38,-34 40,0 Z" style="fill:rgba(201,162,74,.3);stroke:{B1_OKER};stroke-width:2.4"/>'
            f'<path d="M-10,0 L-12,44 L12,44 L10,0" style="fill:rgba(240,230,210,.15);stroke:var(--oe-lijn);stroke-width:2.2"/>'
            f'<path d="M-12,44 C-30,52 -44,48 -56,56 M12,44 C30,52 44,48 58,58 M0,44 C2,54 -4,60 0,68" style="fill:none;stroke:var(--oe-zacht);stroke-width:1.4"/></g>')


def _eikenblad(x, y, s=1.0):
    d = 'M0,-46 C10,-40 18,-38 14,-28 C26,-26 28,-16 18,-10 C30,-6 30,6 18,10 C28,16 24,28 12,26 C14,38 6,42 0,46 C-6,42 -14,38 -12,26 C-24,28 -28,16 -18,10 C-30,6 -30,-6 -18,-10 C-28,-16 -26,-26 -14,-28 C-18,-38 -10,-40 0,-46 Z'
    return (f'<g transform="translate({x},{y}) scale({s})"><path d="{d}" style="fill:rgba(95,168,110,.3);stroke:{B1_GROEN};stroke-width:2.2"/>'
            f'<path d="M0,-40 L0,60" style="fill:none;stroke:{B1_GROEN};stroke-width:2"/></g>')


def _pantoffel(x, y, s=1.0):
    g = f'<g transform="translate({x},{y}) scale({s}) rotate(-15)"><path d="M-44,-4 C-40,-24 30,-26 44,-8 C50,2 40,20 20,18 C4,16 -6,26 -26,22 C-44,18 -48,8 -44,-4 Z" style="fill:rgba(163,146,214,.22);stroke:{B1_PAARS};stroke-width:2.2"/>'
    for k in range(18):
        a = k / 18 * 6.283; g += f'<path d="M{math.cos(a)*46:.0f},{math.sin(a)*21:.0f} l{math.cos(a)*7:.0f},{math.sin(a)*5:.0f}" style="fill:none;stroke:{B1_PAARS};stroke-width:1.2"/>'
    return g + f'<circle cx="2" cy="0" r="8" style="fill:rgba(110,90,158,.45);stroke:none"/></g>'


def _bacterien(x, y):
    s = ''
    for dx, dy, r in [(-26, -8, 20), (4, 10, -15), (26, -14, 40), (-6, -24, 5)]:
        s += f'<rect x="{x+dx-16}" y="{y+dy-6}" width="32" height="12" rx="6" transform="rotate({r} {x+dx} {y+dy})" style="fill:rgba(91,164,201,.22);stroke:{B1_TEAL};stroke-width:2"/>'
    return s


def _merel(x, y, s=1.0):
    g = f'<g transform="translate({x},{y}) scale({s})">'
    g += '<path d="M-30,0 C-26,-20 10,-22 24,-8 L48,-14 L44,-2 C40,10 10,18 -14,12 C-26,10 -32,6 -30,0 Z" style="fill:rgba(140,160,190,.25);stroke:var(--oe-lijn);stroke-width:2.2"/>'
    g += '<circle cx="-24" cy="-14" r="11" style="fill:rgba(140,160,190,.25);stroke:var(--oe-lijn);stroke-width:2.2"/><path d="M-35,-14 L-46,-11 L-35,-9" style="fill:#E0A23A;stroke:none"/><circle cx="-26" cy="-17" r="2" style="fill:var(--oe-lijn);stroke:none"/>'
    g += '<path d="M-4,14 L-6,30 M6,14 L6,30" style="fill:none;stroke:var(--oe-lijn);stroke-width:2"/></g>'
    return g


def rijken(met_naam=False):
    """1.3: vijf organismen, elk met een plek voor het rijk; 700 × 440 (met_naam: + Homo sapiens onderaan, 700 × 520)."""
    s = ''
    org = [('dieren', 110, 120, _merel(110, 110, 1.0), (110, 150)),
           ('planten', 350, 120, _eikenblad(350, 100, 0.95), (350, 160)),
           ('schimmels', 590, 120, _paddenstoel(590, 100, 0.95), (590, 172)),
           ('bacteriën', 200, 320, _bacterien(200, 300), (200, 330)),
           ('protisten', 500, 320, _pantoffel(500, 300, 0.95), (500, 330))]
    ank = {}
    for naam, x, y, teken, a in org:
        s += teken; ank[naam] = a
    s += '<text x="200" y="262" text-anchor="middle" style="font-size:12px">± 0,002 mm</text><text x="500" y="262" text-anchor="middle" style="font-size:12px">± 0,2 mm</text>'
    if met_naam:
        s += ('<rect x="200" y="420" width="300" height="56" rx="10" style="fill:rgba(140,160,190,.08);stroke:var(--oe-lijn);stroke-width:1.6"/>'
              '<text x="292" y="456" text-anchor="middle" style="font:italic 700 26px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#1B2433);stroke:none">Homo</text>'
              '<text x="404" y="456" text-anchor="middle" style="font:italic 700 26px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#1B2433);stroke:none">sapiens</text>'
              '<text x="350" y="410" text-anchor="middle">DE MENS</text>')
        ank['geslachtsnaam'] = (292, 466); ank['soortnaam'] = (404, 466)
    return s, ank


# ------------------------------------------------------------------ blok 4 Energie
# Stofsymbolen in dezelfde kleuren als de films (teken_basis.js): glucose oker zeshoek, zuurstof teal 2 bolletjes,
# koolstofdioxide grijs 3 bolletjes (midden donker), water lichtblauwe druppel, licht goud, energie koraal flits.
def s_glucose(x, y, r=16):
    p = ' '.join(f'{x + math.cos(math.radians(60 * i + 30)) * r:.1f},{y + math.sin(math.radians(60 * i + 30)) * r:.1f}' for i in range(6))
    return f'<polygon points="{p}" style="fill:#C9A35C;stroke:rgba(13,20,32,.55);stroke-width:1.6"/>'


def s_zuurstof(x, y, r=10):
    return ''.join(f'<circle cx="{x + d:.1f}" cy="{y}" r="{r}" style="fill:#5BA4C9;stroke:rgba(13,20,32,.55);stroke-width:1.4"/>' for d in (-r * 0.8, r * 0.8))


def s_co2(x, y, r=9):
    return (f'<circle cx="{x - r*1.55:.1f}" cy="{y}" r="{r*0.85:.1f}" style="fill:#B9C1CE;stroke:rgba(13,20,32,.55);stroke-width:1.3"/>'
            f'<circle cx="{x + r*1.55:.1f}" cy="{y}" r="{r*0.85:.1f}" style="fill:#B9C1CE;stroke:rgba(13,20,32,.55);stroke-width:1.3"/>'
            f'<circle cx="{x}" cy="{y}" r="{r}" style="fill:#4A5568;stroke:rgba(13,20,32,.55);stroke-width:1.3"/>')


def s_water(x, y, r=11):
    return (f'<path d="M{x},{y-r*1.5:.1f} C{x+r*0.35:.1f},{y-r*0.9:.1f} {x+r},{y-r*0.2:.1f} {x+r},{y+r*0.25:.1f} A{r},{r} 0 0 1 {x-r},{y+r*0.25:.1f} '
            f'C{x-r},{y-r*0.2:.1f} {x-r*0.35:.1f},{y-r*0.9:.1f} {x},{y-r*1.5:.1f} Z" style="fill:#7FB6E6;stroke:rgba(13,20,32,.5);stroke-width:1.3"/>')


def s_energie(x, y, r=14):
    pts = [(0.15, -1), (-0.55, 0.12), (-0.02, 0.12), (-0.2, 1), (0.6, -0.18), (0.05, -0.18)]
    return '<polygon points="' + ' '.join(f'{x + a * r:.1f},{y + b * r:.1f}' for a, b in pts) + '" style="fill:#E07A5F;stroke:rgba(13,20,32,.5);stroke-width:1.2"/>'


def s_licht(x, y, l=70, hoek=35):
    s = f'<g transform="translate({x},{y}) rotate({hoek})">'
    for k in (-16, 0, 16):
        d = 'M' + ' L'.join(f'{-l + u * l:.1f},{k + math.sin(u * 12) * 5:.1f}' for u in [i / 24 for i in range(25)])
        s += f'<path d="{d}" style="fill:none;stroke:#E0B64A;stroke-width:3.2;stroke-linecap:round"/><path d="M-12,{k-7} L0,{k} L-12,{k+7}" style="fill:none;stroke:#E0B64A;stroke-width:3.2;stroke-linecap:round"/>'
    return s + '</g>'


STOF = {'glucose': s_glucose, 'zuurstof': s_zuurstof, 'koolstofdioxide': s_co2, 'water': s_water, 'energie': s_energie}


def pijl(x1, y1, x2, y2, kleur='var(--oe-lijn)', w=3, kop=12):
    a = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - math.cos(a - 0.45) * kop, y2 - math.sin(a - 0.45) * kop)
    p2 = (x2 - math.cos(a + 0.45) * kop, y2 - math.sin(a + 0.45) * kop)
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" style="stroke:{kleur};stroke-width:{w};stroke-linecap:round"/>'
            f'<path d="M{p1[0]:.1f},{p1[1]:.1f} L{x2:.1f},{y2:.1f} L{p2[0]:.1f},{p2[1]:.1f}" style="fill:none;stroke:{kleur};stroke-width:{w};stroke-linecap:round;stroke-linejoin:round"/>')


def plant_fotosynthese():
    """4.1: plantje in een pot (640 × 440) met de stofstromen: licht op het blad, koolstofdioxide het blad in, water uit de grond omhoog,
    zuurstof het blad uit, glucose gemaakt in het blad en via de stengel naar de rest van de plant. Ankers = het symbool."""
    s = ''
    s += '<path d="M250,350 L390,350 L375,430 L265,430 Z" style="fill:rgba(176,138,92,.30);stroke:var(--oe-lijn);stroke-width:2.2"/>'
    s += '<rect x="242" y="340" width="156" height="14" rx="5" style="fill:rgba(176,138,92,.45);stroke:var(--oe-lijn);stroke-width:2"/>'
    for d in ('M320,352 C318,375 300,390 292,410', 'M320,352 C324,380 340,392 350,412', 'M320,352 L320,418'):
        s += f'<path d="{d}" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.6;opacity:.7"/>'
    s += '<path d="M320,352 C318,300 326,250 320,150" style="fill:none;stroke:#5FA86E;stroke-width:6;stroke-linecap:round"/>'

    def blad(x, y, l, rot):
        return (f'<g transform="translate({x},{y}) rotate({rot})"><path d="M0,0 C{l*0.3},{-l*0.32} {l*0.75},{-l*0.3} {l},0 C{l*0.75},{l*0.3} {l*0.3},{l*0.32} 0,0 Z" '
                f'style="fill:rgba(95,168,110,.40);stroke:#5FA86E;stroke-width:2.2"/><path d="M0,0 L{l*0.92},0" style="stroke:#5FA86E;stroke-width:1.4"/></g>')
    s += blad(320, 300, 120, -20) + blad(320, 250, 130, 200) + blad(322, 200, 150, -30) + blad(320, 160, 100, 215)
    s += s_licht(400, 100, 70, 40)                                       # licht valt op het grote blad rechtsboven
    s += pijl(585, 200, 470, 160) + s_co2(600, 210)                      # koolstofdioxide het blad in
    s += pijl(320, 408, 320, 330, '#7FB6E6', 3) + s_water(352, 395)      # water uit de grond omhoog
    s += pijl(225, 225, 120, 190) + s_zuurstof(95, 180)                  # zuurstof het blad uit
    s += s_glucose(392, 172, 15) + pijl(375, 185, 332, 238, '#C9A35C')   # glucose in het blad gemaakt, via de stengel verder
    ank = {'lichtenergie': (355, 70), 'koolstofdioxide': (600, 210), 'water': (352, 395), 'zuurstof': (95, 180), 'glucose': (392, 172)}
    return s, ank


def spiercel_verbranding():
    """4.2: spiercel met een groot mitochondrium (640 × 440); stoffen gaan erin en eruit. Ankers bij elk symbool en het mitochondrium."""
    s = ''
    # spiercel: lange rechthoekige vezel, afgerond, met strepen
    s += '<rect x="40" y="110" width="560" height="230" rx="40" style="fill:rgba(224,122,95,.08);stroke:var(--oe-lijn);stroke-width:2.5"/>'
    s += '<rect x="48" y="118" width="544" height="214" rx="34" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.1;opacity:.6"/>'
    for x in range(70, 580, 26):
        s += f'<line x1="{x}" y1="128" x2="{x}" y2="322" style="stroke:var(--oe-zacht,#A9B5C6);stroke-width:1;opacity:.18"/>'
    s += '<ellipse cx="130" cy="290" rx="34" ry="18" style="fill:rgba(110,90,158,.30);stroke:#A392D6;stroke-width:2"/>'  # kern (plat, aan de rand)
    for m in ((520, 160, 46, 10), (480, 300, 44, -12), (180, 160, 40, 15)):
        s += mito(*m)
    # groot mitochondrium in het midden
    # het grote mitochondrium is een uitvergroting: gestippelde zoomcirkel eromheen
    s += '<circle cx="320" cy="225" r="98" style="fill:var(--oe-veld,#121A26);fill-opacity:.7;stroke:var(--oe-lijn);stroke-width:1.6;stroke-dasharray:6 5"/>'
    s += '<g transform="translate(320,225) scale(2.3)">' + mito(0, 0, 64, 0) + '</g>'
    # stoffen
    s += pijl(150, 40, 240, 180) + s_glucose(128, 34)                  # glucose erin
    s += pijl(320, 40, 315, 165) + s_zuurstof(320, 30)                 # zuurstof erin
    s += pijl(420, 265, 540, 392) + s_co2(572, 410)                    # koolstofdioxide eruit
    s += pijl(260, 275, 190, 400, '#7FB6E6') + s_water(170, 408)       # water eruit
    s += pijl(400, 190, 560, 60, '#E07A5F') + s_energie(585, 45, 18)   # energie
    ank = {'glucose': (128, 34), 'zuurstof': (320, 30), 'koolstofdioxide': (572, 410), 'water': (170, 408), 'energie': (585, 45), 'mitochondrium': (290, 222)}
    return s, ank


def spijsvertering():
    """4.3: spijsverteringskanaal in vooraanzicht (640 × 520), organen op hun echte plek
    (maag links in het lichaam = rechts in beeld, hoog onder het middenrif; dikke darm als omlijsting om de dunne darm)."""
    s = ''
    s += '<ellipse cx="320" cy="62" rx="48" ry="56" style="fill:rgba(143,160,181,.08);stroke:var(--oe-lijn);stroke-width:1.6;opacity:.8"/>'
    s += '<path d="M290,112 L290,140 C200,150 175,185 172,240 L168,470 C168,500 190,515 220,515 L420,515 C450,515 472,500 472,470 L468,240 C465,185 440,150 350,140 L350,112" style="fill:rgba(143,160,181,.06);stroke:var(--oe-lijn);stroke-width:1.6;opacity:.8"/>'
    s += '<path d="M302,88 Q320,100 338,88" style="fill:none;stroke:#E07A5F;stroke-width:3;stroke-linecap:round"/>'
    s += '<path d="M320,98 L320,150 C320,190 330,212 345,226" style="fill:none;stroke:#C9A35C;stroke-width:9;stroke-linecap:round;opacity:.85"/>'
    # dunne darm (eerst, dus onder de dikke darm): korte bocht uit de maag, dan een slinger in het midden
    d = 'M364,300 C366,318 360,332 350,342 L290,352'
    rijen = [352, 374, 396, 418, 440]
    for k in range(1, len(rijen)):
        y0, y1 = rijen[k - 1], rijen[k]
        if k % 2 == 1:
            d += f' L392,{y0} C410,{y0} 410,{y1} 392,{y1}'
        else:
            d += f' L292,{y0} C274,{y0} 274,{y1} 292,{y1}'
    d += f' L392,{rijen[-1]} C412,{rijen[-1]} 400,462 380,462 L262,462'
    s += f'<path d="{d}" style="fill:none;stroke:#C9A35C;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;opacity:.9"/>'
    # dikke darm: omhoog langs links in beeld, dwars onder de maag, omlaag rechts, dan naar het midden-onder
    s += '<path d="M250,470 L250,338 C250,326 258,320 272,320 L412,320 C428,320 438,328 438,343 L438,462 C438,482 422,490 398,490 L335,490 L322,508" style="fill:none;stroke:#8C7BBF;stroke-width:20;stroke-linecap:round;stroke-linejoin:round;opacity:.78"/>'
    # maag bovenop
    s += '<path d="M340,222 C360,198 412,200 422,230 C432,262 412,292 378,300 C356,305 340,296 344,284 C356,288 378,284 390,268 C400,252 390,236 374,236 C362,236 354,244 346,238 Z" style="fill:rgba(224,122,95,.32);stroke:#E07A5F;stroke-width:2.4"/>'
    ank = {'mond': (320, 92), 'slokdarm': (321, 165), 'maag': (402, 246), 'dunne darm': (340, 396), 'dikke darm': (438, 400)}
    return s, ank
# ================================================================== blok 3 Stoffen van het leven
# Vaste reekskleuren (hw REEKSBRIEF blok 3): O koraal, H licht, C grijs, N lichtblauw; glucose oker zeshoek;
# eiwit = kralenketen; vet = kopje met drie staarten (geel); zout = lichtgrijze blokjes.
O_KL, H_KL, C_KL, N_KL, OKER, GEEL = '#D88E7A', '#DDE4EE', '#6F7A8A', '#7FB2E5', '#D7A84A', '#E8C65A'


def atoom(x, y, r, soort):
    kl = {'O': O_KL, 'H': H_KL, 'C': C_KL, 'N': N_KL}[soort]
    tk = '#1B2433' if soort in ('H',) else '#FFFFFF'
    fs = max(10, r * 1.05)
    return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" style="fill:{kl};stroke:rgba(0,0,0,.25);stroke-width:1.2"/>'
            f'<text x="{x:.1f}" y="{y + fs*0.36:.1f}" text-anchor="middle" style="font:700 {fs:.0f}px \'Source Sans 3\',sans-serif;fill:{tk};stroke:none">{soort}</text>')


def water(x, y, s=1.0, hoek=0, letters=True):
    """watermolecuul: O met twee H in een V (± 105°); s=1 → O straal 13"""
    ro, rh, d = 13 * s, 8.5 * s, 17 * s
    g = ''
    for a in (-52.5, 52.5):
        t = math.radians(hoek + 90 + a)
        hx, hy = x + d * math.cos(t), y + d * math.sin(t)
        g += (atoom(hx, hy, rh, 'H') if letters else f'<circle cx="{hx:.1f}" cy="{hy:.1f}" r="{rh:.1f}" style="fill:{H_KL};stroke:rgba(0,0,0,.25);stroke-width:1"/>')
    g += atoom(x, y, ro, 'O') if letters else f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{ro:.1f}" style="fill:{O_KL};stroke:rgba(0,0,0,.25);stroke-width:1"/>'
    return g


def zeshoek(x, y, r, kl=OKER, vul=.28, rot=0, lw=2.2):
    p = ' '.join(f'{x + r*math.cos(math.radians(rot + 30 + 60*i)):.1f},{y + r*math.sin(math.radians(rot + 30 + 60*i)):.1f}' for i in range(6))
    a = int(vul * 255)
    return f'<polygon points="{p}" style="fill:{kl}{a:02x};stroke:{kl};stroke-width:{lw}"/>'


def zoutblokje(x, y, s=9, rot=0):
    return f'<rect x="{x-s/2:.1f}" y="{y-s/2:.1f}" width="{s}" height="{s}" rx="1.5" transform="rotate({rot} {x:.1f} {y:.1f})" style="fill:#B8C2D0;stroke:#8C97A8;stroke-width:1"/>'


def suiker_dubbel(x, y, r=12, rot=0):
    """suikermolecuul (tafelsuiker) zoals in film 3.1: zeshoek + vijfhoek, oker"""
    g = f'<g transform="rotate({rot:.0f} {x:.1f} {y:.1f})">' + zeshoek(x - r * 1.15, y, r, lw=2)
    p5 = ' '.join(f'{x + r*1.25 + r*0.9*math.cos(math.radians(-90 + 72*i + 18)):.1f},{y + r*0.9*math.sin(math.radians(-90 + 72*i + 18)):.1f}' for i in range(5))
    g += f'<line x1="{x - r*0.3:.1f}" y1="{y:.1f}" x2="{x + r*0.45:.1f}" y2="{y:.1f}" style="stroke:{OKER};stroke-width:2"/>'
    return g + f'<polygon points="{p5}" style="fill:{OKER}47;stroke:{OKER};stroke-width:2"/></g>'


def suikerwater_zoom():
    """3.1: glas suikerwater (links) → zoomcirkel met watermoleculen en opgeloste suiker (rechts) → één watermolecuul groot."""
    s = ''
    # glas (± 12 cm hoog, niet op schaal met de deeltjes: zie meta-tekst)
    s += '<path d="M60,120 L76,380 Q78,396 94,396 L176,396 Q192,396 194,380 L210,120" style="fill:none;stroke:var(--oe-lijn);stroke-width:2.6"/>'
    s += '<path d="M66,190 L76,380 Q78,392 94,392 L176,392 Q190,392 194,380 L204,190 Z" style="fill:rgba(91,164,201,.18);stroke:none"/>'
    s += '<path d="M66,190 Q135,198 204,190" style="fill:none;stroke:#5BA4C9;stroke-width:2"/>'
    s += '<circle cx="150" cy="300" r="10" class="acc" style="fill:none;stroke-width:2.4"/>'
    # zoomlijnen
    s += '<path d="M158,292 L318,118 M158,308 L318,402" style="fill:none;stroke:var(--oe-zacht,#A9B5C6);stroke-width:1.4;stroke-dasharray:5 5"/>'
    # zoomcirkel
    cx, cy, R = 440, 260, 145
    s += f'<circle cx="{cx}" cy="{cy}" r="{R}" style="fill:rgba(91,164,201,.08);stroke:#5BA4C9;stroke-width:2.6"/>'
    rnd = random.Random(31)
    plekken = []
    for _ in range(400):
        if len(plekken) >= 17: break
        x, y = cx + rnd.uniform(-R + 26, R - 26), cy + rnd.uniform(-R + 26, R - 26)
        if math.hypot(x - cx, y - cy) > R - 28: continue
        if any(math.hypot(x - a, y - b) < 52 for a, b, _ in plekken): continue
        plekken.append((x, y, rnd.uniform(0, 360)))
    ank = {}
    suiker = plekken[:3]; waters = plekken[3:]
    for x, y, h in waters:
        s += water(x, y, 0.85, h, letters=False)
    for x, y, h in suiker:
        s += suiker_dubbel(x, y, 10, rot=h)
    ank['opgeloste suiker'] = (suiker[0][0], suiker[0][1])
    wx, wy, _ = waters[0]
    ank['watermolecuul'] = (wx, wy)
    s += f'<text x="{cx}" y="{cy + R + 26}" text-anchor="middle" class="mono" style="font:600 13px \'IBM Plex Mono\',monospace;fill:var(--oe-zacht,#A9B5C6);stroke:none;letter-spacing:.06em">VEEL KLEINER DAN EEN CEL · NIET OP SCHAAL</text>'
    # één watermolecuul groot, rechtsboven
    bx, by = 700, 150
    s += water(bx, by, 3.0, 0)
    ank['zuurstofatoom'] = (bx, by)
    t = math.radians(90 + 52.5)
    ank['waterstofatoom'] = (bx + 17 * 3.0 * math.cos(t) - 14, by + 17 * 3.0 * math.sin(t) + 14)
    s += f'<path d="M{wx+14:.0f},{wy-6:.0f} Q{(wx+bx)/2:.0f},{min(wy,by)-60:.0f} {bx-40},{by-10}" style="fill:none;stroke:var(--oe-zacht,#A9B5C6);stroke-width:1.4;stroke-dasharray:5 5"/>'
    return s, ank


def drie_moleculen():
    """3.2: zetmeel (keten van glucose), eiwit (kralenketen van aminozuren die vouwt) en een vetmolecuul."""
    s, ank = '', {}
    # zetmeel: keten van zeshoeken met een kleine bocht
    pts = []
    for i in range(9):
        x = 70 + i * 40; y = 95 + 12 * math.sin(i * 0.8)
        pts.append((x, y))
    for i in range(len(pts) - 1):
        (a, b), (c, d) = pts[i], pts[i + 1]
        s += f'<line x1="{a+16:.1f}" y1="{b:.1f}" x2="{c-16:.1f}" y2="{d:.1f}" style="stroke:{OKER};stroke-width:2.6"/>'
    for i, (x, y) in enumerate(pts):
        s += zeshoek(x, y, 16, vul=.5 if i == 4 else .28, lw=3 if i == 4 else 2.2)
    s += '<path d="M52,128 L52,136 L396,136 L396,128" style="fill:none;stroke:var(--oe-zacht,#A9B5C6);stroke-width:2"/>'
    ank['zetmeel'] = (150, 136); ank['glucose'] = pts[4]
    s += zeshoek(pts[4][0], pts[4][1], 22, kl='#E0B64A', vul=0, lw=1.8)
    # eiwit: kralenketen die opvouwt
    kl = ['#D88E7A', '#5BA4C9', '#8FC47A', '#B49AD9']
    rnd = random.Random(7)
    keten = []
    for i in range(24):
        if i < 9:
            x, y = 70 + i * 26, 245
        else:
            u = (i - 9) / 15
            a = math.pi + u * 2 * math.pi * 1.15
            rr = 64 - 26 * u
            x, y = 366 + rr * math.cos(a), 245 + rr * 0.85 * math.sin(a)
        keten.append((x, y))
    for i in range(len(keten) - 1):
        (a, b), (c, d) = keten[i], keten[i + 1]
        s += f'<line x1="{a:.1f}" y1="{b:.1f}" x2="{c:.1f}" y2="{d:.1f}" style="stroke:var(--oe-lijn);stroke-width:2"/>'
    for i, (x, y) in enumerate(keten):
        s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="10" style="fill:{kl[rnd.randrange(4)]};stroke:rgba(0,0,0,.3);stroke-width:1.2"/>'
    s += f'<circle cx="{keten[3][0]:.1f}" cy="{keten[3][1]:.1f}" r="15" class="acc" style="fill:none;stroke-width:2"/>'
    s += '<ellipse cx="368" cy="245" rx="84" ry="70" style="fill:none;stroke:var(--oe-zacht,#A9B5C6);stroke-width:1.8;stroke-dasharray:6 5"/>'
    ank['aminozuur'] = keten[3]; ank['eiwit'] = (368 + 84 * 0.8, 245 - 70 * 0.6)
    # vet: kopje met drie staarten
    hx, hy = 330, 365
    s += f'<rect x="{hx-18}" y="{hy-48}" width="36" height="96" rx="10" style="fill:{GEEL}55;stroke:{GEEL};stroke-width:2.4"/>'
    for k, yy in enumerate((hy - 32, hy, hy + 32)):
        d = f'M{hx+18},{yy}'
        for j in range(1, 11):
            d += f' L{hx + 18 + j*16},{yy + (6 if j % 2 else -6)}'
        s += f'<path d="{d}" style="fill:none;stroke:{GEEL};stroke-width:3;stroke-linejoin:round"/>'
    ank['vet'] = (hx, hy)
    return s, ank


def beker_membraan(links, rechts, soort='suiker', pijl=None, seed=5):
    """3.3: bak met een halfdoorlatend membraan in het midden (stippellijn met gaatjes).
    links/rechts = aantal opgeloste deeltjes; soort 'suiker' (zeshoek) of 'zout' (blokje); pijl 'links'/'rechts' = waterpijl."""
    s = '<rect x="40" y="60" width="560" height="300" rx="14" style="fill:rgba(91,164,201,.12);stroke:var(--oe-lijn);stroke-width:2.6"/>'
    for y in range(64, 360, 22):
        s += f'<line x1="320" y1="{y}" x2="320" y2="{y+12}" style="stroke:#E0B64A;stroke-width:5;stroke-linecap:round"/>'
    rnd = random.Random(seed)
    alle = []
    def vul(x0, x1, n, deel):
        out = ''; pl = []
        for _ in range(2000):
            if len(pl) >= n: break
            x, y = rnd.uniform(x0, x1), rnd.uniform(90, 330)
            if any(math.hypot(x - a, y - b) < 40 for a, b in alle): continue
            pl.append((x, y)); alle.append((x, y))
        for x, y in pl:
            out += deel(x, y)
        return out, pl
    # watermoleculen (klein) aan beide kanten
    for x0, x1 in ((70, 295), (345, 570)):
        w, _ = vul(x0, x1, 9, lambda x, y: water(x, y, 0.55, rnd.uniform(0, 360), letters=False))
        s += w
    deel = (lambda x, y: zeshoek(x, y, 12, rot=rnd.uniform(0, 60))) if soort == 'suiker' else (lambda x, y: zoutblokje(x, y, 15, rnd.uniform(0, 45)))
    a, pl1 = vul(70, 295, links, deel); b, pl2 = vul(345, 570, rechts, deel)
    s += a + b
    if pijl:
        x1, x2 = (380, 260) if pijl == 'links' else (260, 380)
        s += f'<path d="M{x1},40 L{x2},40" style="stroke:#5BA4C9;stroke-width:4;fill:none"/><path d="M{x2},40 l{12 if pijl=="links" else -12},-8 v16 z" style="fill:#5BA4C9;stroke:none"/>'
    s += '<text x="180" y="392" text-anchor="middle" style="font:700 18px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#1B2433);stroke:none">LINKS</text>'
    s += '<text x="460" y="392" text-anchor="middle" style="font:700 18px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#1B2433);stroke:none">RECHTS</text>'
    return s


def cel_in_zeewater():
    """3.3 kaart 3: één plantencel (celwand, membraan, vacuole) in zeewater met veel zout erbuiten."""
    s = '<rect x="30" y="40" width="580" height="330" rx="16" style="fill:rgba(91,164,201,.12);stroke:var(--oe-lijn);stroke-width:2.4"/>'
    s += '<rect x="200" y="110" width="240" height="190" rx="26" style="fill:rgba(127,196,143,.10);stroke:#7FC48F;stroke-width:7"/>'
    s += '<rect x="212" y="122" width="216" height="166" rx="20" style="fill:none;stroke:var(--oe-lijn);stroke-width:2"/>'
    s += '<rect x="250" y="145" width="150" height="118" rx="36" style="fill:rgba(91,164,201,.25);stroke:#5BA4C9;stroke-width:2"/>'
    s += '<circle cx="235" cy="160" r="15" style="fill:rgba(140,123,191,.4);stroke:#8C7BBF;stroke-width:2"/>'
    rnd = random.Random(9)
    for x, y in ((300, 190), (350, 230)):
        s += zoutblokje(x, y, 13, rnd.uniform(0, 45))
    pl = []
    for _ in range(3000):
        if len(pl) >= 18: break
        x, y = rnd.uniform(52, 588), rnd.uniform(62, 350)
        if 180 < x < 460 and 90 < y < 320: continue
        if any(math.hypot(x - a, y - b) < 42 for a, b in pl): continue
        pl.append((x, y)); s += zoutblokje(x, y, 14, rnd.uniform(0, 45))
    s += '<text x="320" y="395" text-anchor="middle" style="font:700 17px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#1B2433);stroke:none">EEN PLANTENCEL IN ZEEWATER</text>'
    return s
