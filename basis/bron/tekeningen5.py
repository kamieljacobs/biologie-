"""Lijntekeningen (SVG-binnenkant) voor blok 5 Je lichaam als systeem. Zelfde stijl en afspraken als tekeningen.py:
elke functie geeft (svg, ankers) of alleen svg; ankers = {naam: (x, y)} = punt op het onderdeel.
Kleurtaal blok 5 (reeksbrief): rood = bloed met veel zuurstof, donkerrood = weinig zuurstof (nooit blauw),
teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon.
"""
from tekeningen import _pad, TEAL, KORAAL

ROOD = '#D8574A'
DROOD = '#8E2F3C'
OKER = '#D1A04A'
PAARS = '#A77BD1'
GOUD = '#E0B64A'


def _st(fill, stroke, w=2.0, extra=''):
    return f'style="fill:{fill};stroke:{stroke};stroke-width:{w}{";" + extra if extra else ""}"'


def silhouet(cx=320, top=20, s=1.0):
    """Vooraanzicht van een mens (± 1,65 m = 440 px bij s=1), rustig silhouet."""
    def P(x, y):
        return (cx + x * s, top + y * s)
    rechts = [(0, 0), (22, 6), (30, 30), (26, 58), (14, 72), (14, 84), (58, 96), (72, 112), (80, 190), (86, 246), (74, 250),
              (64, 196), (58, 132), (56, 210), (54, 262), (48, 360), (46, 430), (16, 432), (12, 350), (6, 262)]
    links = [(-x, y) for (x, y) in reversed(rechts)][1:]
    pts = [P(*p) for p in rechts + [(0, 262)] + links]
    return f'<path d="{_pad(pts)}" {_st("rgba(140,160,190,.10)", "var(--oe-lijn)", 2.2)}/>'


def lichaam(cx=320, top=20, s=1.0, stelsels=('spijs', 'adem', 'bloed', 'uitsch', 'zenuw')):
    """Lichaam met organen op hun echte plek. Links van de persoon = rechts in beeld.
    Ankers: hersenen, longen, hart, maag, lever, darmen, nieren, blaas, ruggenmerg, luchtpijp."""
    def P(x, y):
        return (cx + x * s, top + y * s)
    svg = silhouet(cx, top, s)
    ank = {}
    if 'zenuw' in stelsels:
        hx, hy = P(0, 26)
        svg += f'<ellipse cx="{hx:.1f}" cy="{hy:.1f}" rx="{20*s:.1f}" ry="{15*s:.1f}" {_st("rgba(224,182,74,.22)", GOUD, 1.8)}/>'
        svg += f'<path d="M{hx-12*s:.1f},{hy-2*s:.1f} q{6*s:.1f},{-8*s:.1f} {12*s:.1f},0 q{6*s:.1f},{8*s:.1f} {12*s:.1f},0" style="fill:none;stroke:{GOUD};stroke-width:1.2;opacity:.8"/>'
        x0, y0 = P(0, 40); x1, y1 = P(0, 258)
        ank['hersenen'] = (hx, hy); ank['ruggenmerg'] = P(0, 120)
    if 'adem' in stelsels:
        a, b = P(0, 72), P(0, 108)
        svg += f'<path d="M{a[0]:.1f},{a[1]:.1f} L{b[0]:.1f},{b[1]:.1f}" style="stroke:{TEAL};stroke-width:5;stroke-linecap:round"/>'
        for k in (-1, 1):
            pts = [P(k * 8, 106), P(k * 30, 104), P(k * 44, 124), P(k * 48, 170), P(k * 40, 186), P(k * 14, 178), P(k * 10, 140)]
            svg += f'<path d="{_pad(pts)}" {_st("rgba(91,164,201,.18)", TEAL, 2)}/>'
        ank['luchtpijp'] = P(0, 90); ank['longen'] = P(-36, 150)
    if 'bloed' in stelsels:
        hx, hy = P(8, 150)
        pts = [P(-2, 134), P(14, 132), P(24, 146), P(18, 164), P(6, 176), P(-6, 162), P(-10, 146)]
        svg += f'<path d="{_pad(pts)}" {_st("rgba(216,87,74,.35)", ROOD, 2.2)}/>'
        ank['hart'] = (hx, hy)
    if 'spijs' in stelsels:
        lever = [P(-46, 190), P(-10, 186), P(8, 194), P(-8, 210), P(-40, 218), P(-48, 206)]
        svg += f'<path d="{_pad(lever)}" {_st("rgba(142,90,70,.35)", "#A9715A", 2)}/>'
        maag = [P(10, 192), P(32, 188), P(44, 200), P(40, 222), P(22, 230), P(10, 222), P(18, 208)]
        svg += f'<path d="{_pad(maag)}" {_st("rgba(209,160,74,.30)", OKER, 2)}/>'
        # dikke darm (omgekeerde U) en dunne darm (kronkels erbinnen)
        dik = [P(-38, 286), P(-40, 238), P(-30, 232), P(30, 232), P(40, 240), P(40, 286), P(28, 292)]
        svg += f'<path d="{_pad(dik, dicht=False)}" style="fill:none;stroke:{OKER};stroke-width:{9*s:.1f};stroke-linecap:round;opacity:.55"/>'
        kr = ''
        for i in range(4):
            yy = top + (246 + i * 10) * s
            kr += f'M{cx-26*s:.1f},{yy:.1f} q{13*s:.1f},{-7*s:.1f} {26*s:.1f},0 t{26*s:.1f},0 '
        svg += f'<path d="{kr}" style="fill:none;stroke:{OKER};stroke-width:2.2;opacity:.9"/>'
        ank['lever'] = P(-28, 202); ank['maag'] = P(28, 210); ank['darmen'] = P(0, 262)
    if 'uitsch' in stelsels:
        for k in (-1, 1):
            nx, ny = P(k * 38, 240)
            svg += f'<ellipse cx="{nx:.1f}" cy="{ny:.1f}" rx="{8*s:.1f}" ry="{13*s:.1f}" {_st("rgba(167,123,209,.18)", PAARS, 2, "stroke-dasharray:4 3")}/>'
        b = P(0, 300)
        svg += f'<ellipse cx="{b[0]:.1f}" cy="{b[1]:.1f}" rx="{14*s:.1f}" ry="{10*s:.1f}" {_st("rgba(224,200,90,.25)", "#C9B04A", 2)}/>'
        ank['nieren'] = P(38, 240); ank['blaas'] = b
    return svg, ank


def hart_schema(x=320, y=230, s=1.0):
    """Hart in doorsnede (vooraanzicht): rechterhelft van de persoon links in beeld (donkerrood), linkerhelft rechts (rood).
    Ankers: rechterhelft, linkerhelft, tussenschot."""
    def P(a, b):
        return (x + a * s, y + b * s)
    buiten = [P(-90, -70), P(-20, -96), P(40, -92), P(98, -60), P(104, 10), P(60, 80), P(0, 130), P(-60, 80), P(-104, 0)]
    svg = f'<path d="{_pad(buiten)}" {_st("rgba(216,87,74,.10)", "var(--oe-lijn)", 2.4)}/>'
    links = [P(-80, -56), P(-14, -78), P(-6, 0), P(-10, 104), P(-52, 66), P(-90, 0)]
    rechts = [P(14, -78), P(84, -50), P(90, 8), P(52, 66), P(8, 104), P(6, 0)]
    svg += f'<path d="{_pad(links)}" {_st("rgba(142,47,60,.45)", DROOD, 2)}/>'
    svg += f'<path d="{_pad(rechts)}" {_st("rgba(216,87,74,.45)", ROOD, 2)}/>'
    a, b = P(0, -84), P(0, 118)
    svg += f'<path d="M{a[0]:.1f},{a[1]:.1f} L{b[0]:.1f},{b[1]:.1f}" style="stroke:var(--oe-lijn);stroke-width:5"/>'
    return svg, {'rechterhelft': P(-46, 10), 'linkerhelft': P(46, 10), 'tussenschot': P(0, 40)}


def bloedbaan(x0=60, y0=20, w=520, h=420):
    """Dubbele bloedsomloop: longen boven, hart midden, lichaam onder. Links in beeld: weinig zuurstof (donkerrood),
    rechts: veel zuurstof (rood). Ankers: longen, hart, lichaam, slagader (naar het lichaam), ader (terug van het lichaam),
    haarvaten (in het lichaam)."""
    cx = x0 + w / 2
    yl, yh, yb = y0 + 50, y0 + h * 0.5, y0 + h - 50
    svg = ''
    # longen (haarvaten) boven, lichaam (haarvaten) onder
    svg += f'<rect x="{cx-110}" y="{yl-34}" width="220" height="68" rx="34" {_st("rgba(91,164,201,.14)", TEAL, 2)}/>'
    svg += f'<rect x="{cx-140}" y="{yb-38}" width="280" height="76" rx="22" {_st("rgba(140,160,190,.10)", "var(--oe-lijn)", 2)}/>'
    for k in range(6):
        xx = cx - 80 + k * 32
        svg += f'<path d="M{xx},{yl-20} q8,20 0,40" style="fill:none;stroke:{ROOD};stroke-width:1.6;opacity:.8"/>'
        xx = cx - 100 + k * 40
        svg += f'<path d="M{xx},{yb-24} q10,24 0,48" style="fill:none;stroke:{ROOD};stroke-width:1.6;opacity:.8"/>'
    # hart
    svg += f'<path d="M{cx-58},{yh-36} h116 v72 h-116 z" {_st("rgba(216,87,74,.12)", "var(--oe-lijn)", 2.4)}/>'
    svg += f'<rect x="{cx-56}" y="{yh-34}" width="54" height="68" {_st("rgba(142,47,60,.40)", "none", 0)}/>'
    svg += f'<rect x="{cx+2}" y="{yh-34}" width="54" height="68" {_st("rgba(216,87,74,.40)", "none", 0)}/>'
    svg += f'<path d="M{cx},{yh-36} V{yh+36}" style="stroke:var(--oe-lijn);stroke-width:4"/>'
    # vaten: buizen als dikke lijnen met pijlpunt
    def buis(pts, kleur):
        d = 'M' + ' L'.join(f'{a:.0f},{b:.0f}' for a, b in pts)
        (xa, ya), (xb, yb_) = pts[-2], pts[-1]
        import math
        an = math.atan2(yb_ - ya, xb - xa)
        p1 = (xb - 16 * math.cos(an - 0.45), yb_ - 16 * math.sin(an - 0.45))
        p2 = (xb - 16 * math.cos(an + 0.45), yb_ - 16 * math.sin(an + 0.45))
        return (f'<path d="{d}" style="fill:none;stroke:{kleur};stroke-width:9;stroke-linejoin:round;opacity:.75"/>'
                f'<path d="M{p1[0]:.0f},{p1[1]:.0f} L{xb:.0f},{yb_:.0f} L{p2[0]:.0f},{p2[1]:.0f}" style="fill:none;stroke:{kleur};stroke-width:4"/>')
    L, R = cx - 150, cx + 150
    svg += buis([(cx - 30, yh - 36), (cx - 30, yh - 70), (L + 40, yh - 70), (L + 40, yl + 6), (cx - 112, yl + 6)], DROOD)     # longslagader
    svg += buis([(cx + 112, yl + 6), (R - 40, yl + 6), (R - 40, yh - 70), (cx + 30, yh - 70), (cx + 30, yh - 38)], ROOD)      # longader
    svg += buis([(cx + 30, yh + 36), (cx + 30, yh + 70), (R, yh + 70), (R, yb - 6), (cx + 142, yb - 6)], ROOD)                # lichaamsslagader
    svg += buis([(cx - 142, yb - 6), (L, yb - 6), (L, yh + 70), (cx - 30, yh + 70), (cx - 30, yh + 38)], DROOD)              # lichaamsader
    ank = {'longen': (cx, yl), 'hart': (cx, yh), 'lichaam': (cx, yb + 20), 'slagader': (R, (yh + 70 + yb) / 2),
           'ader': (L, (yh + 70 + yb) / 2), 'haarvaten': (cx - 60, yb)}
    return svg, ank


def zenuwbaan():
    """Hand op de hete pan → zenuw → ruggenmerg → zenuw → armspier; aftakking naar de hersenen.
    Ankers: zintuig (huid), zenuw heen, ruggenmerg, zenuw terug, spier, hersenen."""
    svg = ''
    # hersenen boven, ruggenmerg als band rechts
    svg += f'<ellipse cx="540" cy="70" rx="66" ry="46" {_st("rgba(224,182,74,.18)", GOUD, 2)}/>'
    svg += '<path d="M494,64 q23,-20 46,0 t46,0" style="fill:none;stroke:#E0B64A;stroke-width:1.5;opacity:.8"/>'
    svg += f'<rect x="526" y="116" width="28" height="320" rx="14" {_st("rgba(224,182,74,.18)", GOUD, 2)}/>'
    svg += '<path d="M540,116 V100" style="stroke:#E0B64A;stroke-width:3"/>'
    # arm: schouder rechts, hand links op het handvat van de pan
    svg += '<path d="M500,250 L320,300 L130,330" style="fill:none;stroke:var(--oe-lijn);stroke-width:46;stroke-linecap:round;stroke-linejoin:round;opacity:.16"/>'
    svg += f'<ellipse cx="405" cy="270" rx="58" ry="20" transform="rotate(-15 405 270)" {_st("rgba(216,142,122,.35)", KORAAL, 2)}/>'
    # pan met handvat onder de hand
    svg += '<rect x="20" y="360" width="90" height="36" rx="8" style="fill:rgba(140,160,190,.18);stroke:var(--oe-lijn);stroke-width:2"/><path d="M110,368 h46" style="stroke:var(--oe-lijn);stroke-width:8;stroke-linecap:round"/>'
    svg += '<path d="M40,350 q6,-14 0,-28 M65,350 q6,-14 0,-28 M90,350 q6,-14 0,-28" style="fill:none;stroke:#D8574A;stroke-width:2"/>'
    # zenuwen: heen (hand → ruggenmerg) doorgetrokken, terug (ruggenmerg → spier) gestippeld
    svg += '<path d="M140,338 C260,320 420,300 526,300" style="fill:none;stroke:#E0B64A;stroke-width:3"/>'
    svg += '<path d="M526,236 C490,234 460,240 440,256" style="fill:none;stroke:#E0B64A;stroke-width:3;stroke-dasharray:8 5"/>'
    ank = {'zintuig': (140, 338), 'zenuw heen': (300, 322), 'ruggenmerg': (540, 360), 'zenuw terug': (488, 236),
           'spier': (400, 272), 'hersenen': (540, 70)}
    return svg, ank


def hormoonroute():
    """Alvleesklier → bloedvat met paarse stipjes (insuline) → lichaamscellen nemen oker suiker op.
    Ankers: hormoonklier, bloed, doelcellen."""
    svg = ''
    klier = [(60, 140), (130, 110), (200, 120), (230, 150), (180, 176), (100, 180)]
    svg += f'<path d="{_pad(klier)}" {_st("rgba(209,160,74,.22)", OKER, 2)}/>'
    svg += f'<path d="M40,240 C200,250 420,230 600,250" style="fill:none;stroke:{ROOD};stroke-width:34;opacity:.25;stroke-linecap:round"/>'
    for k in range(9):
        xx = 120 + k * 52
        svg += f'<circle cx="{xx}" cy="{242 + (k % 2) * 6}" r="5" style="fill:{PAARS};stroke:none"/>'
    svg += '<path d="M150,178 L150,222" style="stroke:#A77BD1;stroke-width:3;stroke-dasharray:5 4"/>'
    for k in range(3):
        cx = 340 + k * 100
        svg += f'<circle cx="{cx}" cy="360" r="38" {_st("rgba(140,160,190,.12)", "var(--oe-lijn)", 2)}/>'
        svg += f'<circle cx="{cx-8}" cy="354" r="5" style="fill:{OKER}"/><circle cx="{cx+10}" cy="368" r="5" style="fill:{OKER}"/>'
        svg += f'<path d="M{cx},300 L{cx},318" style="stroke:{OKER};stroke-width:3"/>'
    return svg, {'hormoonklier': (140, 145), 'bloed': (420, 244), 'doelcellen': (440, 360)}
