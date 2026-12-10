"""Lijntekeningen (SVG-binnenkant) voor blok 6 Doorgeven. Zelfde stijl en afspraken als tekeningen.py.
Kleurtaal blok 6 (BEELDAFSPRAKEN palet B): chromosoom van vader donkerblauw, van moeder zandgeel, gen/allel goud, celkern paars."""
import math
from tekeningen import _pad, _blob
TEAL = '#34609A'  # chromosoom van vader: donkerblauw (BEELDAFSPRAKEN palet B)

OKER = '#F2CF7A'  # van moeder: zandgeel
OKER_TEKST = '#B08A2E'  # donkerder zandgeel voor letters (leesbaar op wit papier)
GOUD = '#E0B64A'
PAARS = '#A77BD1'
GEEL = '#E8D15A'
GROEN = '#7DB35A'


def _st(fill, stroke, w=2.0, extra=''):
    return f'style="fill:{fill};stroke:{stroke};stroke-width:{w}{";" + extra if extra else ""}"'


def chrom(x, y, h, kleur, xvorm=False, gen=None, hoek=0, w=None):
    """Chromosoom als afgerond staafje (of X-vorm na kopiëren); gen = 0..1 = plek van een goud bandje."""
    w = w or max(10, h * 0.22)
    s = f'<g transform="translate({x:.1f},{y:.1f}) rotate({hoek})">'
    arms = [(-w * 0.55, 8), (w * 0.55, -8)] if xvorm else [(0, 0)]
    for dx, rot in arms:
        rand = OKER_TEKST if kleur == OKER else kleur  # zandgeel krijgt een donkerder rand (leesbaar op wit papier)
        s += f'<g transform="translate({dx:.1f},0) rotate({rot})"><rect x="{-w/2:.1f}" y="{-h/2:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{w/2:.1f}" {_st(kleur + "55", rand, 2)}/>'
        if gen is not None:
            gy = -h / 2 + h * gen
            s += f'<rect x="{-w/2:.1f}" y="{gy-3:.1f}" width="{w:.1f}" height="6" style="fill:{GOUD};stroke:none"/>'
        s += '</g>'
    return s + '</g>'


def cel_dna():
    """Cel → celkern met chromosomen → één chromosoom vergroot met een gen → DNA-draad.
    Ankers: celkern, chromosoom, gen, DNA, celmembraan."""
    s = ''
    # cel links
    rand = _blob(150, 240, 120, 110, seed=3)
    s += f'<path d="{_pad(rand)}" {_st("rgba(140,160,190,.10)", "var(--oe-lijn)", 2.4)}/>'
    s += f'<circle cx="160" cy="235" r="46" {_st("rgba(167,123,209,.18)", PAARS, 2)}/>'
    for i, (dx, dy, k) in enumerate([(-22, -14, TEAL), (-6, -20, OKER), (12, -10, TEAL), (24, 8, OKER), (-16, 12, OKER), (4, 18, TEAL)]):
        s += chrom(160 + dx, 235 + dy, 20, k, hoek=i * 33)
    # zoomlijnen naar het vergrote chromosoom
    s += '<path d="M200,210 L330,110 M200,262 L330,360" style="stroke:var(--oe-lijn);stroke-width:1;stroke-dasharray:4 4;opacity:.6"/>'
    s += f'<circle cx="400" cy="235" r="130" {_st("rgba(140,160,190,.06)", "var(--oe-lijn)", 1.6, "stroke-dasharray:6 5")}/>'
    s += chrom(400, 235, 190, OKER, gen=0.32, w=40)
    # DNA-draad die uit het chromosoom 'afrolt' naar rechts
    d1 = 'M420,330 ' + ' '.join(f'L{430 + k * 9:.0f},{330 + 14 * math.sin(k * 0.7):.1f}' for k in range(22))
    d2 = 'M420,330 ' + ' '.join(f'L{430 + k * 9:.0f},{330 - 14 * math.sin(k * 0.7):.1f}' for k in range(22))
    s += f'<path d="{d1}" style="fill:none;stroke:#9AA6B8;stroke-width:3"/><path d="{d2}" style="fill:none;stroke:#9AA6B8;stroke-width:3"/>'
    for k in range(1, 22, 2):
        xx = 430 + k * 9
        a = 14 * math.sin(k * 0.7)
        s += f'<path d="M{xx},{330 + a:.1f} L{xx},{330 - a:.1f}" style="stroke:#C9CED6;stroke-width:2"/>'
    ank = {'celmembraan': (150 - 118, 250), 'celkern': (160, 190), 'chromosoom': (400, 290), 'gen': (420, 201), 'DNA': (560, 335)}
    return s, ank


def deling(fase='gewoon'):
    """Schema van een cel met 2 chromosomenparen (teal/oker) die zich deelt.
    fase 'gewoon': 1 cel → 2 cellen met elk 2 paren; 'reductie': 1 cel → 2 cellen met van elk paar één (geslachtscellen)."""
    s = ''
    def cel(cx, cy, r, inhoud):
        return f'<circle cx="{cx}" cy="{cy}" r="{r}" {_st("rgba(140,160,190,.10)", "var(--oe-lijn)", 2.2)}/>' + inhoud
    paren = chrom(-30, 0, 70, TEAL, w=14) + chrom(-10, 0, 70, OKER, w=14) + chrom(16, 6, 44, TEAL, w=14) + chrom(34, 6, 44, OKER, w=14)
    s += cel(110, 200, 85, f'<g transform="translate(110,200)">{paren}</g>')
    s += '<path d="M200,200 H260" style="stroke:var(--oe-lijn);stroke-width:2.5"/><path d="M250,192 L262,200 L250,208" style="fill:none;stroke:var(--oe-lijn);stroke-width:2.5"/>'
    if fase == 'gewoon':
        for cy in (110, 300):
            s += cel(380, cy, 80, f'<g transform="translate(380,{cy})">{paren}</g>')
    else:
        een = [chrom(-12, 0, 70, TEAL, w=14) + chrom(14, 6, 44, OKER, w=14), chrom(-12, 0, 70, OKER, w=14) + chrom(14, 6, 44, TEAL, w=14)]
        for cy, inh in zip((110, 300), een):
            s += cel(380, cy, 62, f'<g transform="translate(380,{cy})">{inh}</g>')
    return s


def erwten(links='GG', rechts='gg', kind=None):
    """Twee ouderplanten (als peul met erwten + allelletters) en eventueel de nakomelingen.
    G = geel (dominant), g = groen (recessief). Letters: van de ene ouder teal, van de andere oker."""
    def peul(x, y, kleur, n=4):
        s = f'<path d="M{x-70},{y} Q{x},{y-50} {x+70},{y} Q{x},{y+26} {x-70},{y} Z" {_st("rgba(125,179,90,.22)", GROEN, 2)}/>'
        for k in range(n):
            s += f'<circle cx="{x-45+k*30}" cy="{y-6}" r="11" {_st(kleur, "rgba(0,0,0,.25)", 1)}/>'
        return s
    def letters(x, y, gt, c1, c2):  # letters in de tekstkleur (zandgeel leest anders als 'geel'); streepje eronder = welke ouder
        t = ''
        for k, (ch, c) in enumerate(((gt[0], c1), (gt[1], c2))):
            xx = x - 14 + 28 * k
            t += f'<text x="{xx}" y="{y}" text-anchor="middle" style="font:700 30px \'Source Sans 3\';fill:var(--oe-tekst);stroke:none">{ch}</text>'
            t += f'<path d="M{xx-9},{y+7} h18" style="stroke:{c};stroke-width:4"/>'
        return t
    kl = lambda gt: GEEL if 'G' in gt else GROEN
    s = peul(150, 90, kl(links)) + letters(150, 150, links, TEAL, TEAL)
    s += peul(490, 90, kl(rechts)) + letters(490, 150, rechts, OKER_TEKST, OKER_TEKST)
    s += '<text x="320" y="100" text-anchor="middle" style="font:700 34px \'Source Sans 3\';fill:var(--oe-tekst);stroke:none">×</text>'
    if kind:
        s += '<path d="M320,170 V230" style="stroke:var(--oe-lijn);stroke-width:2.5"/><path d="M312,220 L320,232 L328,220" style="fill:none;stroke:var(--oe-lijn);stroke-width:2.5"/>'
        s += peul(320, 300, 'rgba(140,160,190,.25)') + letters(320, 360, kind, TEAL, OKER_TEKST)
        s += '<text x="320" y="300" text-anchor="middle" style="font:700 22px \'Source Sans 3\';fill:var(--oe-tekst);stroke:none">?</text>'
    return s
