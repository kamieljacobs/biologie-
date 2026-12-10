"""Lijntekeningen (SVG-binnenkant) voor blok 7 Samenleven. Zelfde stijl en afspraken als tekeningen.py.
Kleurtaal blok 7 (reeksbrief): levend groen, niet-levend teal, voedselpijl goud (van gegeten naar eter),
producent groen, consument koraal, reducent oker."""
import math
from tekeningen import _pad, TEAL, KORAAL

GROEN = '#7DB35A'
OKER = '#C9A35C'
GOUD = '#E0B64A'
WATER = 'rgba(91,164,201,.18)'


def _st(fill, stroke, w=2.0, extra=''):
    return f'style="fill:{fill};stroke:{stroke};stroke-width:{w}{";" + extra if extra else ""}"'


def zon(x, y, r=26):
    s = f'<circle cx="{x}" cy="{y}" r="{r}" {_st("rgba(91,164,201,.25)", TEAL, 2)}/>'
    for k in range(8):
        a = k * math.pi / 4
        s += f'<path d="M{x + math.cos(a)*(r+6):.1f},{y + math.sin(a)*(r+6):.1f} L{x + math.cos(a)*(r+16):.1f},{y + math.sin(a)*(r+16):.1f}" style="stroke:{TEAL};stroke-width:2.5"/>'
    return s


def kikker(x, y, s=1.0):
    """zittende kikker van opzij, ± 60 px lang bij s=1"""
    return (f'<g transform="translate({x},{y}) scale({s})">'
            f'<path d="M-30,6 Q-28,-16 -4,-18 Q14,-20 24,-8 Q32,0 28,8 Q10,14 -30,6 Z" {_st("rgba(125,179,90,.35)", GROEN, 2)}/>'
            f'<circle cx="18" cy="-14" r="5" {_st("#fff", GROEN, 1.5)}/><circle cx="19" cy="-14" r="2" style="fill:#222"/>'
            f'<path d="M-22,6 Q-32,18 -14,20 M4,10 Q10,22 22,20" style="fill:none;stroke:{GROEN};stroke-width:2.5"/></g>')


def riet(x, yb, h):
    s = ''
    for k, dx in enumerate((-10, 0, 10)):
        s += f'<path d="M{x+dx},{yb} Q{x+dx+6},{yb-h*0.5} {x+dx+3*(k-1)},{yb-h}" style="fill:none;stroke:{GROEN};stroke-width:3"/>'
    s += f'<ellipse cx="{x+3}" cy="{yb-h*0.85}" rx="5" ry="16" {_st("rgba(140,100,60,.6)", "#8A6A40", 1.5)}/>'
    return s


def poel():
    """Doorsnede van een poel met zon, riet, kikker, waterplant, modder, thermometer. Ankers per onderdeel."""
    s = ''
    s += f'<path d="M20,190 Q120,180 170,200 L470,200 Q520,180 620,190 L620,420 L20,420 Z" style="fill:rgba(120,95,70,.25);stroke:none"/>'
    s += f'<path d="M170,200 Q320,380 470,200 Z" {_st(WATER, TEAL, 2)}/>'
    s += '<path d="M180,210 h280" style="stroke:#5BA4C9;stroke-width:1.5;stroke-dasharray:6 6;opacity:.6"/>'
    s += f'<path d="M230,300 Q320,350 410,300 Q320,330 230,300 Z" style="fill:rgba(120,95,70,.55);stroke:none"/>'
    s += zon(560, 60)
    s += riet(120, 192, 120)
    s += kikker(500, 182, 1.0)
    for k, dx in enumerate((-20, 0, 18)):  # waterplant onder water
        s += f'<path d="M{330+dx},{318} Q{320+dx+8*k},{270} {336+dx},{230}" style="fill:none;stroke:{GROEN};stroke-width:3"/>'
    # thermometer in het water
    s += f'<rect x="268" y="214" width="10" height="56" rx="5" {_st("rgba(255,255,255,.5)", TEAL, 1.8)}/><circle cx="273" cy="274" r="8" {_st("rgba(91,164,201,.6)", TEAL, 1.8)}/>'
    ank = {'zon': (560, 60), 'riet': (120, 110), 'kikker': (500, 170), 'waterplant': (334, 265), 'water': (400, 230), 'modder': (320, 320), 'temperatuur': (273, 240)}
    return s, ank


def keten():
    """Kroos → waterslak → kikker → reiger (gouden pijlen naar de eter) en onder een dood blad met schimmel.
    Ankers: producent (kroos), consument (kikker), reducent (schimmel)."""
    s = ''
    xs = [70, 230, 390, 550]
    # kroos
    for k in range(5):
        s += f'<ellipse cx="{xs[0]-24+k*12}" cy="{120+(k%2)*6}" rx="9" ry="5" {_st("rgba(125,179,90,.5)", GROEN, 1.5)}/>'
    # waterslak
    s += f'<path d="M{xs[1]-26},130 Q{xs[1]-26},110 {xs[1]+16},116 L{xs[1]+28},132 Z" {_st("rgba(201,163,92,.3)", OKER, 1.8)}/>'
    s += f'<circle cx="{xs[1]-4}" cy="112" r="16" {_st("rgba(201,163,92,.35)", OKER, 2)}/><path d="M{xs[1]-4},112 m-8,0 a8,8 0 1,1 8,8" style="fill:none;stroke:{OKER};stroke-width:1.5"/>'
    s += kikker(xs[2], 124, 1.0)
    # reiger (simpel)
    s += (f'<path d="M{xs[3]-20},120 Q{xs[3]},96 {xs[3]+18},110 Q{xs[3]+10},128 {xs[3]-20},120 Z" {_st("rgba(169,181,198,.35)", "var(--oe-lijn)", 2)}/>'
          f'<path d="M{xs[3]+12},104 Q{xs[3]+20},70 {xs[3]+8},56" style="fill:none;stroke:var(--oe-lijn);stroke-width:3"/>'
          f'<path d="M{xs[3]+8},56 L{xs[3]+40},60" style="stroke:{OKER};stroke-width:3"/>'
          f'<path d="M{xs[3]-4},126 L{xs[3]-8},176 M{xs[3]+4},126 L{xs[3]+6},176" style="stroke:var(--oe-lijn);stroke-width:2"/>')
    for a, b in zip(xs, xs[1:]):
        s += f'<path d="M{a+36},122 H{b-40}" style="stroke:{GOUD};stroke-width:3"/><path d="M{b-50},114 L{b-38},122 L{b-50},130" style="fill:none;stroke:{GOUD};stroke-width:3"/>'
    # dood blad met schimmel onderin
    blad = [(260, 330), (310, 300), (380, 310), (420, 340), (370, 370), (300, 368)]
    s += f'<path d="{_pad(blad)}" {_st("rgba(140,110,70,.35)", "#8A6A40", 2)}/>'
    for k in range(7):
        x0 = 290 + k * 16
        s += f'<path d="M{x0},{350 - (k%3)*6} q8,-14 16,-4 t14,-10" style="fill:none;stroke:{OKER};stroke-width:1.6"/>'
    ank = {'producent': (70, 122), 'consument': (390, 120), 'reducent': (340, 340)}
    return s, ank


def kevers(groen, bruin, weg=(), x0=40, y0=60, kol=10):
    """Populatie kevers op groene bladeren: `groen` groene en `bruin` bruine kevers in een raster. weg = indices die
    gevangen zijn (kruisje). Laat zien wat er gebeurt met variatie in kleur."""
    s = f'<rect x="{x0-20}" y="{y0-30}" width="{kol*52+20}" height="{((groen+bruin+kol-1)//kol)*52+40}" rx="14" style="fill:rgba(125,179,90,.18);stroke:none"/>'
    for i in range(groen + bruin):
        r, k = divmod(i, kol)
        cx, cy = x0 + k * 52, y0 + r * 52
        kl = GROEN if i < groen else '#8A6A40'
        s += f'<ellipse cx="{cx}" cy="{cy}" rx="14" ry="18" {_st(kl, "var(--oe-lijn)", 1.4)}/><path d="M{cx},{cy-18} V{cy+18}" style="stroke:var(--oe-lijn);stroke-width:1"/>'
        if i in weg:
            s += f'<path d="M{cx-14},{cy-14} L{cx+14},{cy+14} M{cx+14},{cy-14} L{cx-14},{cy+14}" style="stroke:{KORAAL};stroke-width:3"/>'
    return s
