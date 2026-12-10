"""Maakt de opdrachtdata van Basis biologie: basis/data/<bouwsteen>.json en basis/data/blok-<n>.json.

python3 basis/bron/maak.py

Bron van de inhoud: dit bestand (teksten) + tekeningen.py (SVG). Pas hier aan en draai opnieuw;
daarna ook `python3 basis/bron/werkbladen.py` (pdf's) want die lezen dezelfde JSON.

Opbouw van een bouwsteen (basis/ONTWERP.md):
  film     {href, duur, titel}
  meer     ['Wil je meer?': links naar kerndoelfilms]
  ophalen  4 meerkeuzevragen: {vraag, opties:[{t, uitleg}], goed}
  lagen    3 aanvulkaarten (oefeningen in het formaat van js/oefenen.js: schema of puzzel);
           laag 1 bijna alles gegeven, laag 2 de helft, laag 3 bijna leeg. Gegeven namen staan als tekst in de tekening.
  raadsel  {tekst, zinsstarters, oefening (soort uitleg)}
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tekeningen as T

R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
UIT = os.path.join(R, 'data')
os.makedirs(UIT, exist_ok=True)


def geg(naam, x, y, anker=None, align='middle'):
    """gegeven label: pilletje met tekst, met een korte stippellijn naar het onderdeel"""
    w = 11 * len(naam) + 26
    x0 = x - w / 2 if align == 'middle' else (x if align == 'start' else x - w)
    s = ''
    if anker:
        s += f'<line x1="{x}" y1="{y}" x2="{anker[0]:.1f}" y2="{anker[1]:.1f}" class="wijs"/><circle cx="{anker[0]:.1f}" cy="{anker[1]:.1f}" r="4.5" class="wijspunt"/>'
    s += (f'<rect x="{x0:.1f}" y="{y-17}" width="{w}" height="34" rx="17" style="fill:var(--oe-kaart2,#22314D);stroke:var(--oe-rand,rgba(143,160,181,.35));stroke-width:1"/>'
          f'<text x="{x0 + w/2:.1f}" y="{y+6}" text-anchor="middle" style="{T.GEG}">{naam}</text>')
    return s


def labelschema(teken, plekken, open_namen, id_, titel, opdracht, afleiders=(), breed=640, hoog=440, vakbreed=150):
    """plekken: {naam: (x, y)} positie van het label; open_namen = vakjes, de rest gegeven"""
    svg, ank = teken()
    gegeven = ''.join(geg(n, x, y, ank[n]) for n, (x, y) in plekken.items() if n not in open_namen)
    vakjes = [{'naam': n, 'x': plekken[n][0], 'y': plekken[n][1], 'punt': [round(ank[n][0], 1), round(ank[n][1], 1)]}
              for n in plekken if n in open_namen]
    vakjes.sort(key=lambda v: (round(v['y'] / 60), v['x']))  # nummering in leesvolgorde
    o = {'id': id_, 'soort': 'schema', 'titel': titel, 'opdracht': opdracht, 'svg': svg + gegeven,
         'breed': breed, 'hoog': hoog, 'vakbreed': vakbreed, 'vakjes': vakjes}
    if afleiders:
        o['afleiders'] = list(afleiders)
    return o


# ------------------------------------------------------------------ 2.1 De dierlijke cel
P21 = {'celmembraan': (560, 395), 'cytoplasma': (95, 60), 'celkern': (470, 45), 'mitochondrium': (90, 390)}
UITLEG21 = {'celmembraan': 'het dunne vlies om de cel; bepaalt wat erin en eruit gaat',
            'cytoplasma': 'de gelei waarin alle onderdelen liggen',
            'celkern': 'hierin liggen de instructies; de kern regelt wat de cel doet en wanneer hij zich deelt',
            'mitochondrium': 'haalt met zuurstof energie uit voedingsstoffen'}


def b21():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['mitochondrium'], 'Kaart 1 · bijna alles gegeven', 'Drie namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('celdeling',)),
        (['celkern', 'celmembraan'], 'Kaart 2 · de helft zelf', 'Twee namen staan er al. Zet de andere twee op de goede plek. Eén naam hoort er niet bij.', ('zuurstof',)),
        (list(P21), 'Kaart 3 · helemaal zelf', 'Zet alle vier de namen op de goede plek. Twee namen horen er niet bij.', ('celdeling', 'zuurstof')),
    ]):
        o = labelschema(T.dierlijke_cel, P21, open_, f'21-laag{k+1}', titel, opdr, afl)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG21[v['naam']]
        lagen.append(o)
    return {
        'id': '2-1', 'code': '2.1', 'blok': 2, 'blokTitel': 'De cel', 'titel': 'De dierlijke cel',
        'intro': 'Waaruit bestaat je lichaam, en wat zit er in een cel?',
        'film': {'href': 'films/basis/2-1-de-dierlijke-cel.html', 'titel': 'De dierlijke cel', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Alles is cel', 'href': 'films/onderbouw/32a/1-alles-is-cel/index.html', 'tekst': 'Een langere film over cellen in planten en dieren, met een raadsel over slappe sla.'}],
        'begrippen': ['cel', 'celdeling', 'celmembraan', 'cytoplasma', 'celkern', 'mitochondrium'],
        'ophalen': [
            {'vraag': 'Waaruit bestaan je botten?', 'goed': 2, 'opties': [
                {'t': 'Alleen uit kalk, zonder cellen', 'uitleg': 'In bot zit veel kalk. Maar er leven ook cellen in, en die maken die kalk. Je hele lichaam is opgebouwd uit cellen.'},
                {'t': 'Uit stoffen die niet leven', 'uitleg': 'Bot leeft: er zitten cellen in.'},
                {'t': 'Uit cellen, net als je huid', 'uitleg': 'Goed. Huid, bloed, botten, spieren en hersenen: allemaal opgebouwd uit cellen.'}]},
            {'vraag': 'Een schaafwond groeit in een week dicht. Hoe komt dat?', 'goed': 1, 'opties': [
                {'t': 'De korst wordt vanzelf nieuwe huid', 'uitleg': 'De korst beschermt de wond. De nieuwe huid komt van cellen die zich delen.'},
                {'t': 'Huidcellen delen zich: één cel wordt twee', 'uitleg': 'Goed. Door celdeling komen er nieuwe huidcellen bij.'},
                {'t': 'Het bloed in de wond wordt huid', 'uitleg': 'Bloed wordt geen huid. Nieuwe huidcellen ontstaan door celdeling.'}]},
            {'vraag': 'Welk deel ligt om de cel heen en bepaalt wat erin en eruit gaat?', 'goed': 0, 'opties': [
                {'t': 'Het celmembraan', 'uitleg': 'Goed. Het celmembraan is het dunne vlies om de cel.'},
                {'t': 'De celkern', 'uitleg': 'De celkern ligt binnenin. Daarin liggen de instructies.'},
                {'t': 'Het cytoplasma', 'uitleg': 'Het cytoplasma is de gelei binnenin de cel.'}]},
            {'vraag': 'Waar haalt een cel energie uit voedingsstoffen?', 'goed': 1, 'opties': [
                {'t': 'In de celkern', 'uitleg': 'In de kern liggen de instructies. Energie halen gebeurt vooral in de mitochondriën.'},
                {'t': 'In de mitochondriën', 'uitleg': 'Goed. Dat gaat met zuurstof. Een spiercel heeft er heel veel.'},
                {'t': 'Nergens, het eten is al energie', 'uitleg': 'In eten zit energie, maar je cellen moeten die er zelf uithalen. Dat doen de mitochondriën.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Je rode bloedcellen hebben geen celkern. Ze kunnen zich niet delen. Na ongeveer vier maanden zijn ze op. Je huidcellen kunnen zich wel delen. Waarom kan een rode bloedcel zich niet delen, en een huidcel wel?',
            'zinsstarters': ['In de celkern liggen …', 'Zonder celkern …', 'Een huidcel …'],
            'oefening': {'id': '21-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'celkern', 'varianten': ['celkern', 'kern']},
                                       {'naam': 'instructies', 'varianten': ['instructie', 'DNA', 'informatie']},
                                       {'naam': 'delen', 'varianten': ['delen', 'deling', 'deelt']}],
                         'checklist': ['Ik zeg wat er in de celkern ligt.', 'Ik leg uit waarom een cel zonder kern zich niet kan delen.', 'Ik zeg waarom een huidcel het wel kan.'],
                         'model': ['Een rode bloedcel heeft geen celkern. In de celkern liggen de instructies (het DNA). Daarmee regelt de kern wat de cel doet en wanneer hij zich deelt.',
                                   'Zonder kern heeft een rode bloedcel die instructies niet. Daardoor kan hij zich niet delen en ook niet herstellen. Na ongeveer vier maanden is hij op.',
                                   'Een huidcel heeft wel een kern. Daardoor kan hij zich delen, en zo groeit een wond dicht.', 'Extra: je lichaam maakt steeds nieuwe rode bloedcellen, in je beenmerg. Dat doen cellen die wél een kern hebben.']}},
    }


# ------------------------------------------------------------------ 2.2 Plantencel
P22 = {'celwand': (70, 400), 'celmembraan': (600, 400), 'cytoplasma': (210, 425), 'celkern': (70, 40),
       'vacuole': (610, 215), 'bladgroenkorrel': (330, 28), 'mitochondrium': (420, 425)}
UITLEG22 = {'celwand': 'stevige laag buiten het celmembraan; geeft stevigheid',
            'celmembraan': 'het vlies binnen de celwand; bepaalt wat erin en eruit gaat',
            'cytoplasma': 'de gelei waarin de onderdelen liggen',
            'celkern': 'bevat de instructies (DNA)',
            'vacuole': 'grote ruimte met vocht; houdt de cel stevig',
            'bladgroenkorrel': 'vangt licht; daarmee maakt de plant voedsel',
            'mitochondrium': 'haalt energie uit voedingsstoffen; ook planten hebben ze'}


def b22():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['vacuole'], 'Kaart 1 · bijna alles gegeven', 'Zes namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('bacterie',)),
        (['celwand', 'vacuole', 'bladgroenkorrel'], 'Kaart 2 · de drie extra delen', 'Een plantencel heeft drie delen die een dierlijke cel niet heeft. Zet ze op de goede plek. Eén naam hoort er niet bij.', ('bacterie',)),
        (list(P22), 'Kaart 3 · helemaal zelf', 'Zet alle zeven namen op de goede plek. Eén naam hoort er niet bij.', ('bacterie',)),
    ]):
        o = labelschema(T.plantencel, P22, open_, f'22-laag{k+1}', titel, opdr, afl, breed=700, vakbreed=150)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG22[v['naam']]
        lagen.append(o)
    return {
        'id': '2-2', 'code': '2.2', 'blok': 2, 'blokTitel': 'De cel', 'titel': 'Plantencel, dierencel, bacterie',
        'intro': 'Wat heeft een plantencel extra, en wat mist een bacterie?',
        'film': {'href': 'films/basis/2-2-plantencel-dierencel-bacterie.html', 'titel': 'Plantencel, dierencel, bacterie', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Alles is cel', 'href': 'films/onderbouw/32a/1-alles-is-cel/index.html', 'tekst': 'Waarom wordt sla slap, en weer stevig in koud water? Over de vacuole en de celwand.'},
                 {'titel': 'Microben: vriend en vijand', 'href': 'films/onderbouw/32c/3-microben-vriend-en-vijand/index.html', 'tekst': 'Meer over bacteriën: welke helpen je en welke maken je ziek?'}],
        'begrippen': ['celwand', 'vacuole', 'bladgroenkorrel', 'bacterie'],
        'ophalen': [
            {'vraag': 'Welk deel zit in een plantencel, maar niet in een dierlijke cel?', 'goed': 1, 'opties': [
                {'t': 'Een celkern', 'uitleg': 'Een celkern hebben ze allebei.'},
                {'t': 'Een celwand', 'uitleg': 'Goed. De stevige celwand zit om een plantencel. Ook bacteriën (en schimmels) hebben er een.'},
                {'t': 'Mitochondriën', 'uitleg': 'Mitochondriën hebben ze allebei: ook een plant gebruikt energie.'}]},
            {'vraag': 'Wat doen bladgroenkorrels?', 'goed': 2, 'opties': [
                {'t': 'Ze maken de cel stevig', 'uitleg': 'De celwand en de vacuole maken de cel stevig.'},
                {'t': 'Ze bevatten de instructies', 'uitleg': 'De instructies (DNA) liggen in de celkern.'},
                {'t': 'Ze vangen licht voor voedsel', 'uitleg': 'Goed. Met het licht maakt de plant zijn eigen voedsel.'}]},
            {'vraag': 'Een heel kleine cel heeft een celwand, maar geen celkern. Wat voor cel is dit?', 'goed': 0, 'opties': [
                {'t': 'Een bacterie', 'uitleg': 'Goed. Een bacterie heeft geen kern. Het DNA ligt los in de cel.'},
                {'t': 'Een plantencel', 'uitleg': 'Een plantencel heeft wel een celkern.'},
                {'t': 'Een dierlijke cel', 'uitleg': 'Een dierlijke cel heeft een kern en geen celwand.'}]},
            {'vraag': 'Een cel uit een ui is niet groen. Is het toch een plantencel?', 'goed': 1, 'opties': [
                {'t': 'Nee, een plantencel is altijd groen', 'uitleg': 'Bladgroen zit alleen in groene delen. In een ui komt geen licht.'},
                {'t': 'Ja, hij heeft celwand en kern', 'uitleg': 'Goed. Celwand én kern: dat is een plantencel, ook zonder bladgroen.'},
                {'t': 'Nee, zonder groen is het een bacterie', 'uitleg': 'Een uiencel heeft een celkern. Een bacterie niet.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Penicilline is een medicijn tegen bacteriën. Een bacterie kan daardoor geen goede celwand meer maken. Dan gaat hij kapot. Het medicijn komt via je bloed ook bij je eigen cellen. Toch gaan die niet kapot. Hoe kan dat?',
            'zinsstarters': ['Penicilline werkt op …', 'Jouw eigen cellen …', 'Daardoor …'],
            'oefening': {'id': '22-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'celwand', 'varianten': ['celwand', 'wand']},
                                       {'naam': 'bacterie', 'varianten': ['bacterie']},
                                       {'naam': 'jouw eigen cellen', 'varianten': ['dierlijke cel', 'dierlijke cellen', 'eigen cel', 'eigen cellen', 'mijn cel', 'mijn cellen', 'jouw cel', 'jouw cellen', 'je cellen', 'lichaamscel', 'lichaamscellen', 'menselijke cel', 'menselijke cellen']}],
                         'checklist': ['Ik zeg waar penicilline op werkt.', 'Ik zeg wat een dierlijke cel niet heeft.', 'Ik leg het verband: daardoor raakt het medicijn mijn cellen niet.'],
                         'model': ['Penicilline werkt op de celwand: een bacterie kan geen goede celwand meer maken en gaat kapot.',
                                   'Jouw cellen zijn dierlijke cellen. Een dierlijke cel heeft geen celwand. Daardoor heeft penicilline bij jouw cellen niets om kapot te maken, en doet het ze geen kwaad.']}},
    }


# ------------------------------------------------------------------ 2.3 Hoe klein?
def rekenkaart(x=360, y=70):
    """Schermpje met een cel en een liniaal, naast de microscoop (puzzelkaarten)"""
    s = T.microscoop(10, 40, 0.95)
    s += f'<rect x="{x}" y="{y}" width="250" height="250" rx="125" style="fill:rgba(91,164,201,.08);stroke:#5BA4C9;stroke-width:2.5"/>'
    s += f'<ellipse cx="{x+125}" cy="{y+125}" rx="78" ry="64" style="fill:rgba(140,160,190,.12);stroke:var(--oe-lijn);stroke-width:2"/>'
    s += f'<circle cx="{x+140}" cy="{y+118}" r="19" style="fill:rgba(110,90,158,.3);stroke:#A392D6;stroke-width:2"/>'
    s += f'<path d="M{x+47},{y+214} H{x+203}" class="acc" style="stroke-width:3"/><path d="M{x+47},{y+206} V{y+222} M{x+203},{y+206} V{y+222}" class="acc" style="stroke-width:3"/>'
    s += f'<text x="{x+125}" y="{y+290}" text-anchor="middle">VERGROOT BEELD</text>'
    return s


def b23():
    svg = rekenkaart()
    lagen = [
        {'id': '23-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': svg, 'breed': 640, 'hoog': 400,
         'opdracht': 'Een cel uit je mond is in het vergrote beeld 24 millimeter breed. De vergroting is 400 keer. De eerste stap is al gedaan.',
         'stappen': [
             {'vraag': 'Reken eerst om: 24 mm = 24 000 µm. Deel nu door de vergroting: 24 000 ÷ 400 = … µm', 'velden': [{'label': 'µm', 'antwoord': 60}],
              'uitleg': '24 000 ÷ 400 = 60. De cel is in het echt 60 micrometer breed.', 'tip': 'Deel 24 000 eerst door 4, dan door 100.'}]},
        {'id': '23-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': svg, 'breed': 640, 'hoog': 400,
         'opdracht': 'Een haar is in het vergrote beeld 7 millimeter dik. Het oculair vergroot 10 keer, het objectief 10 keer.',
         'stappen': [
             {'vraag': 'Hoeveel keer vergroot de microscoop? (oculair × objectief)', 'velden': [{'label': 'keer', 'antwoord': 100}],
              'uitleg': '10 × 10 = 100. Je vermenigvuldigt, je telt niet op.'},
             {'vraag': 'Dit stuk is al voor je gedaan: 7 mm = 7000 µm. Hoe dik is de haar echt? 7000 ÷ 100 = … µm', 'velden': [{'label': 'µm', 'antwoord': 70}],
              'uitleg': '7000 ÷ 100 = 70 micrometer: nog geen tiende millimeter.'}]},
        {'id': '23-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf', 'svg': svg, 'breed': 640, 'hoog': 400,
         'opdracht': 'Een cel uit een uienvlies is in het vergrote beeld 30 millimeter lang. Het oculair vergroot 10 keer, het objectief 10 keer.',
         'stappen': [
             {'vraag': 'Vergroting?', 'tip': 'Oculair keer objectief.', 'velden': [{'label': 'keer', 'antwoord': 100}], 'uitleg': '10 × 10 = 100 keer.'},
             {'vraag': 'Lengte in het vergrote beeld, in micrometer?', 'tip': 'Keer 1000.', 'velden': [{'label': 'µm', 'antwoord': 30000}], 'uitleg': '30 mm × 1000 = 30 000 µm.'},
             {'vraag': 'Echte lengte in micrometer?', 'tip': 'Deel door de vergroting.', 'velden': [{'label': 'µm', 'antwoord': 300}], 'uitleg': '30 000 ÷ 100 = 300 µm (0,3 mm).'},
             {'vraag': 'Kun je deze cel zonder microscoop los zien?', 'velden': [{'label': 'kies', 'opties': ['ja: hij is groter dan ± 100 µm', 'nee: hij is kleiner dan ± 100 µm'], 'antwoord': 'ja: hij is groter dan ± 100 µm'}],
              'uitleg': '300 µm is groter dan de grens van ongeveer 100 µm. Een uienvliescel kun je met een goed oog nog net zien.'}]},
    ]
    return {
        'id': '2-3', 'code': '2.3', 'blok': 2, 'blokTitel': 'De cel', 'titel': 'Hoe klein? Microscoop en schaal',
        'intro': 'Millimeter en micrometer, en terugrekenen van groot in beeld naar klein in het echt.',
        'film': {'href': 'films/basis/2-3-hoe-klein.html', 'titel': 'Hoe klein? Microscoop en schaal', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Alles is cel', 'href': 'films/onderbouw/32a/1-alles-is-cel/index.html', 'tekst': 'Met een proefje: wangcellen en uienvlies onder de microscoop.'}],
        'begrippen': ['micrometer', 'lichtmicroscoop', 'oculair', 'objectief', 'vergroting'],
        'ophalen': [
            {'vraag': 'Hoeveel micrometer is één millimeter?', 'goed': 1, 'opties': [
                {'t': '100 micrometer', 'uitleg': 'Een millimeter is duizend micrometer. Een micrometer is een duizendste millimeter.'},
                {'t': '1000 micrometer', 'uitleg': 'Goed.'},
                {'t': '10 000 micrometer', 'uitleg': 'Te veel: in één millimeter passen duizend micrometer.'}]},
            {'vraag': 'Het oculair vergroot 10 keer, het objectief 40 keer. Wat is de vergroting?', 'goed': 2, 'opties': [
                {'t': '50 keer', 'uitleg': 'Je telt niet op. Je vermenigvuldigt: 10 × 40.'},
                {'t': '40 keer', 'uitleg': 'Beide lenzen vergroten. Je vermenigvuldigt: 10 × 40.'},
                {'t': '400 keer', 'uitleg': 'Goed: 10 × 40 = 400.'}]},
            {'vraag': 'Je zet de microscoop van 100 keer op 400 keer. Wat zie je?', 'goed': 0, 'opties': [
                {'t': 'Minder cellen, maar groter', 'uitleg': 'Goed. Je kijkt naar een kleiner stukje.'},
                {'t': 'Meer cellen, maar kleiner', 'uitleg': 'Andersom: je ziet een kleiner stukje, dus minder cellen.'},
                {'t': 'Dezelfde cellen, maar scherper', 'uitleg': 'De cellen worden groter in beeld, en je ziet er minder.'}]},
            {'vraag': 'Wat is ongeveer het kleinste dat je met je oog nog los kunt zien?', 'goed': 2, 'opties': [
                {'t': 'Ongeveer 1 micrometer', 'uitleg': 'Veel te klein: dat is zo groot als een bacterie.'},
                {'t': 'Ongeveer 1 centimeter', 'uitleg': 'Veel kleiner kun je ook nog zien, bijvoorbeeld een korrel zand.'},
                {'t': 'Ongeveer 100 micrometer', 'uitleg': 'Goed: een tiende millimeter. Een cel uit je mond is kleiner.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Op een foto door de microscoop is een wangcel 2 centimeter breed. De vergroting is 400 keer. Een klasgenoot zegt: die cel is dus 2 centimeter. Dat klopt niet. (1) Waarom klopt het niet? (2) Reken uit hoe groot de cel echt is. (3) Kun je hem met je oog zien?',
            'zinsstarters': ['Het klopt niet, want de foto …', '2 cm = … mm = … µm. Dat deel je door …', 'De cel is dus … µm. Met je oog …'],
            'oefening': {'id': '23-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf je uitleg met je berekening erin. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'vergroting', 'varianten': ['vergroting', 'vergroot', '400']},
                                       {'naam': 'micrometer', 'varianten': ['micrometer', 'µm', 'um']},
                                       {'naam': 'echte grootte', 'varianten': ['echt', 'werkelijk', 'in het echt']}],
                         'checklist': ['Ik zeg wat er mis is: de foto is vergroot.', 'Ik reken terug: grootte op de foto gedeeld door de vergroting.', 'Ik vergelijk met wat mijn oog nog ziet (± 100 µm).'],
                         'model': ['De foto is 400 keer vergroot. De cel is in het echt dus 400 keer kleiner dan op de foto.',
                                   '2 cm = 20 mm = 20 000 µm. 20 000 ÷ 400 = 50. De cel is in het echt ongeveer 50 micrometer breed.',
                                   'Met je oog zie je dingen tot ongeveer 100 micrometer. 50 micrometer is kleiner. Zonder microscoop zie je deze cel dus niet los (hooguit een heel klein stipje).']}},
    }


# ------------------------------------------------------------------ blokkaart 2
KNOPEN = {  # naam: (x, y) in een vlak van 1040 × 620
    'celmembraan': (150, 60), 'cel': (520, 60), 'microscoop': (890, 60),
    'DNA': (150, 230), 'celkern': (520, 230), 'mitochondrium': (890, 230),
    'plantencel': (150, 400), 'energie': (890, 400),
    'bladgroenkorrel': (150, 560), 'celwand': (520, 560), 'bacterie': (890, 560),
}
LINKS = [  # (van, naar, werkwoord); werkwoorden uniek, zodat er maar één goede plek is
    ('cel', 'celmembraan', 'is omgeven door'),
    ('cel', 'celkern', 'wordt geregeld door'),
    ('celkern', 'DNA', 'bevat'),
    ('cel', 'mitochondrium', 'haalt energie via', 0.66),
    ('mitochondrium', 'energie', 'levert'),
    ('microscoop', 'cel', 'vergroot'),
    ('plantencel', 'celwand', 'heeft een stevige'),
    ('plantencel', 'bladgroenkorrel', 'vangt licht met'),
    ('bacterie', 'celkern', 'mist een'),
]


def blokkaart_svg(open_k, KNOPEN=KNOPEN, LINKS=LINKS, kfont=19, rand=False, lfont=16):
    import math
    s = '<defs><marker id="bk-pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--oe-lijn);stroke:none"/></marker></defs>'
    vak = []
    for k, link in enumerate(LINKS):
        a, b, ww = link[:3]; tm = link[3] if len(link) > 3 else 0.5
        (x1, y1), (x2, y2) = KNOPEN[a], KNOPEN[b]
        d = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / d, (y2 - y1) / d
        ax, ay = x1 + ux * 80, y1 + uy * 30
        bx, by = x2 - ux * 90, y2 - uy * 34
        if rand:  # pijlen precies van rand tot rand van de (brede) knopen
            def _r(n_, sgn):
                hw = (kfont * 13 / 19 * len(n_) + 34) / 2 + 8; hh = 32
                k_ = min(hw / abs(ux) if ux else 1e9, hh / abs(uy) if uy else 1e9)
                return k_
            ka, kb = _r(a, 1), _r(b, -1)
            ax, ay = x1 + ux * ka, y1 + uy * ka
            bx, by = x2 - ux * kb, y2 - uy * kb
        s += f'<line x1="{ax:.0f}" y1="{ay:.0f}" x2="{bx:.0f}" y2="{by:.0f}" style="stroke-width:2" marker-end="url(#bk-pijl)"/>'
        mx, my = x1 + (x2 - x1) * tm, y1 + (y2 - y1) * tm
        if rand and abs(uy) < 0.2: my -= 26  # label boven een liggende pijl, pijlpunt blijft zichtbaar
        if k in open_k:
            vak.append({'naam': ww, 'x': round(mx), 'y': round(my), 'punt': [round(mx), round(my)], 'uitleg': f'{a} {ww} {b}'})
            if rand: vak[-1].update({'van': a, 'naar': b})
        else:
            w = 9.5 * lfont / 16 * len(ww) + 22
            s += (f'<rect x="{mx-w/2:.0f}" y="{my-lfont*14/16:.0f}" width="{w:.0f}" height="{lfont*28/16:.0f}" rx="6" style="fill:var(--oe-veld,#121A26);stroke:none"/>'
                  f'<text x="{mx:.0f}" y="{my+6:.0f}" text-anchor="middle" style="font:italic 600 {lfont}px \'Source Sans 3\',sans-serif;fill:var(--oe-zacht,#A9B5C6);stroke:none">{ww}</text>')
    for n, (x, y) in KNOPEN.items():
        w = kfont * 13 / 19 * len(n) + 34
        s += (f'<rect x="{x-w/2:.0f}" y="{y-24}" width="{w:.0f}" height="48" rx="12" style="fill:var(--oe-kaart2,#22314D);stroke:var(--oe-goud,#E0B64A);stroke-width:1.6"/>'
              f'<text x="{x}" y="{y+7}" text-anchor="middle" style="font:700 {kfont}px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#EEF2F7);stroke:none">{n}</text>')
    return s, vak


def blok2():
    lagen = []
    alle = list(range(len(LINKS)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([4], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de begrippen van blok 2 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Eén past er niet.', ('eet',)),
        ([1, 2, 6, 8], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: een cel is omgeven door een celmembraan. Eén werkwoord past nergens.', ('eet',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('eet', 'groeit')),
    ]):
        svg, vak = blokkaart_svg(open_k)
        o = {'id': f'b2-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1040, 'hoog': 620, 'vakbreed': 150, 'vakjes': vak}
        if afl:
            o['afleiders'] = list(afl)
        lagen.append(o)
    return {'id': 'blok-2', 'blok': 2, 'titel': 'Blokkaart De cel',
            'intro': 'Alle begrippen van blok 2 op één kaart. Een pijl met een werkwoord maakt er een zin van: cel → wordt geregeld door → celkern.',
            'bouwstenen': ['2-1', '2-2', '2-3'], 'lagen': lagen}


# ================================================================== blok 8 Werken als bioloog
RAADSEL_OPDR = 'Schrijf twee of drie zinnen. Klik daarna op Bekijk je uitleg: dan zie je welke kernbegrippen je gebruikte, en een voorbeelduitleg om mee te vergelijken.'

# ------------------------------------------------------------------ 8.1 Onderzoek opzetten
P81 = {'onafhankelijke variabele': (470, 40), 'afhankelijke variabele': (120, 40), 'gelijk houden': (300, 440)}
UITLEG81 = {'onafhankelijke variabele': 'de temperatuur: die verander je zelf (10, 30 en 50 °C)',
            'afhankelijke variabele': 'de grootte van de ballon: die meet je; hij hangt af van de temperatuur',
            'gelijk houden': 'evenveel gist, suiker en water in dezelfde flessen: alleen de temperatuur is anders'}


def b81():
    svg, ank = T.gistproef()
    ank8 = {'onafhankelijke variabele': ank['thermometer'], 'afhankelijke variabele': ank['ballon'], 'gelijk houden': ank['vloeistof']}
    gegeven = ''.join(geg(n, x, y, ank8[n]) for n, (x, y) in P81.items() if n != 'afhankelijke variabele')
    laag1 = {'id': '81-laag1', 'soort': 'schema', 'titel': 'Kaart 1 · bijna alles gegeven',
             'opdracht': 'De gistproef uit de film. Twee namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.',
             'svg': svg + gegeven, 'breed': 640, 'hoog': 470, 'vakbreed': 250,
             'vakjes': [{'naam': 'afhankelijke variabele', 'x': 120, 'y': 40, 'punt': [round(ank8['afhankelijke variabele'][0], 1), round(ank8['afhankelijke variabele'][1], 1)], 'uitleg': UITLEG81['afhankelijke variabele']}],
             'afleiders': ['hypothese']}
    kers = T.kers_lamp()
    laag2 = {'id': '81-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': '<g transform="translate(0,-120)">' + kers + '</g>', 'breed': 640, 'hoog': 250,
             'opdracht': 'Een leerling wil weten of tuinkers beter groeit bij meer licht. Ze zet drie bakjes tuinkers op 20, 50 en 80 cm van een lamp. Na een week knipt ze de plantjes af en weegt ze. De onderzoeksvraag staat er al: wat is het effect van de afstand tot de lamp op de massa van tuinkers?',
             'stappen': [
                 {'vraag': 'Wat is de onafhankelijke variabele (wat verandert ze zelf)?', 'velden': [{'label': 'kies', 'opties': ['de massa van de plantjes', 'de hoeveelheid water', 'de afstand tot de lamp'], 'antwoord': 'de afstand tot de lamp'}],
                  'uitleg': 'Ze zet de bakjes zelf op 20, 50 en 80 cm. Dat verandert zij expres.'},
                 {'vraag': 'Wat is de afhankelijke variabele (wat meet ze)?', 'velden': [{'label': 'kies', 'opties': ['de afstand tot de lamp', 'de massa van de plantjes', 'de soort zaadjes'], 'antwoord': 'de massa van de plantjes'}],
                  'uitleg': 'Ze meet de massa (hoeveel gram). Die hangt af van de afstand tot de lamp. Lengte is hier geen goede maat: kers in het donker schiet door en wordt lang en dun.'},
                 {'vraag': 'Welke van deze houdt ze gelijk in alle drie de bakjes?', 'velden': [{'label': 'kies', 'opties': ['de afstand tot de lamp', 'de massa van de plantjes', 'de hoeveelheid water'], 'antwoord': 'de hoeveelheid water'}],
                  'uitleg': 'Krijgt één bakje meer water, dan weet je niet meer of het verschil door het licht komt. Ook de soort zaadjes, de aarde en de temperatuur houdt ze gelijk.'}]}
    laag3 = {'id': '81-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf', 'svg': T.appel(), 'breed': 640, 'hoog': 400,
             'opdracht': 'Een gesneden appel wordt bruin. Twee leerlingen willen weten of citroensap dat tegengaat. Zet hun proef op.',
             'stappen': [
                 {'vraag': 'Welke zin is een goede onderzoeksvraag?', 'velden': [{'label': 'kies', 'opties': ['Is citroensap eigenlijk zuur?', 'Wij gaan appels snijden met citroensap.', 'Wat doet citroensap met het bruin worden van appel?'], 'antwoord': 'Wat doet citroensap met het bruin worden van appel?'}],
                  'uitleg': 'Een onderzoeksvraag is een vraag. Erin staat wat je verandert (citroensap) en wat je meet (hoe bruin).'},
                 {'vraag': 'Welke zin is een goede hypothese?', 'velden': [{'label': 'kies', 'opties': ['Wordt appel minder bruin met citroensap?', 'Met citroensap minder bruin, want het sap is zuur.', 'Appel wordt bruin, want er komt lucht bij.'], 'antwoord': 'Met citroensap minder bruin, want het sap is zuur.'}],
                  'uitleg': 'Een hypothese is een verwachting over je proef, mét een reden. Geen vraag. "Appel wordt bruin, want er komt lucht bij" zegt niets over het citroensap.'},
                 {'vraag': 'Wat is de onafhankelijke variabele?', 'velden': [{'label': 'kies', 'opties': ['hoe bruin het plakje wordt', 'de soort appel', 'wel of geen citroensap'], 'antwoord': 'wel of geen citroensap'}],
                  'uitleg': 'Dat veranderen ze zelf: het ene plakje krijgt citroensap, het andere niet.'},
                 {'vraag': 'Wat is de afhankelijke variabele?', 'velden': [{'label': 'kies', 'opties': ['wel of geen citroensap', 'hoe bruin het plakje wordt', 'de dikte van het plakje'], 'antwoord': 'hoe bruin het plakje wordt'}],
                  'uitleg': 'Dat meten ze, bijvoorbeeld na 30 minuten met een kleurenkaart.'},
                 {'vraag': 'Wat moeten ze gelijk houden?', 'velden': [{'label': 'kies', 'opties': ['rode appel met sap, groene appel zonder', 'zelfde appel, even dik, even lang wachten', 'plakje met sap in de koelkast, de ander niet'], 'antwoord': 'zelfde appel, even dik, even lang wachten'}],
                  'uitleg': 'Alleen het citroensap mag anders zijn. Andere appel of de koelkast erbij: dan weet je niet meer waar het verschil door komt.'},
                 {'vraag': 'Hoe weten ze dat hun uitkomst geen toeval is?', 'velden': [{'label': 'kies', 'opties': ['één plakje met sap heel goed bekijken', 'het plakje zonder sap langer laten liggen', 'een paar plakjes met, een paar zonder sap'], 'antwoord': 'een paar plakjes met, een paar zonder sap'}],
                  'uitleg': 'Herhalen: met meer plakjes per groep zie je of het verschil steeds terugkomt.'}]}
    return {
        'id': '8-1', 'code': '8.1', 'blok': 8, 'blokTitel': 'Werken als bioloog', 'titel': 'Onderzoek opzetten',
        'intro': 'Van een vraag naar een eerlijke proef: hypothese, en wat je verandert, meet en gelijk houdt.',
        'film': {'href': 'films/basis/8-1-onderzoek-opzetten.html', 'titel': 'Onderzoek opzetten', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Onderzoek doen in de biologie', 'href': 'films/cellen/onderzoek-doen/index.html', 'tekst': 'Een langere film (havo 4 / vwo 4) met een kiemproef: ook controlegroep, meetfouten en betrouwbaar onderzoek.'}],
        'begrippen': ['onderzoeksvraag', 'hypothese', 'variabele', 'onafhankelijke variabele', 'afhankelijke variabele'],
        'ophalen': [
            {'vraag': 'Welke zin is een onderzoeksvraag?', 'goed': 0, 'opties': [
                {'t': 'Wat doet licht met de groei van kers?', 'uitleg': 'Goed. Een vraag die je met een proef beantwoordt: je verandert het licht en meet de groei.'},
                {'t': 'Kers groeit beter in het licht, want hij heeft licht nodig.', 'uitleg': 'Dit is een verwachting met een reden: een hypothese. Geen vraag.'},
                {'t': 'Ik zet morgen drie bakjes kers in de vensterbank.', 'uitleg': 'Dit is een plan. Een onderzoeksvraag is een vraag.'}]},
            {'vraag': 'Wat is een hypothese?', 'goed': 2, 'opties': [
                {'t': 'De vraag die je wilt beantwoorden', 'uitleg': 'Dat is de onderzoeksvraag. Een hypothese is geen vraag.'},
                {'t': 'De uitkomst die je hebt gemeten', 'uitleg': 'Een hypothese schrijf je vóór de proef. Het is wat je verwacht.'},
                {'t': 'Een verwachting, met een reden erbij', 'uitleg': 'Goed. Bijvoorbeeld: warm water geeft meer gas, want warmte versnelt gist.'}]},
            {'vraag': 'In de gistproef verander je de temperatuur en meet je de ballon. Wat is de afhankelijke variabele?', 'goed': 1, 'opties': [
                {'t': 'De temperatuur van het water', 'uitleg': 'Die verander je zelf. Dat is de onafhankelijke variabele.'},
                {'t': 'De grootte van de ballon', 'uitleg': 'Goed. Die meet je, en hij hangt af van de temperatuur.'},
                {'t': 'De hoeveelheid suiker in de fles', 'uitleg': 'Die houd je juist gelijk in alle flessen.'}]},
            {'vraag': 'Waarom doe je drie flessen per temperatuur, en niet één?', 'goed': 0, 'opties': [
                {'t': 'Eén fles kan toevallig afwijken', 'uitleg': 'Goed. Lijken drie flessen op elkaar, dan is de uitkomst geen toeval.'},
                {'t': 'Dan komt er bij elkaar meer gas', 'uitleg': 'Het gaat niet om meer gas, maar om zekerheid: één fles kan toevallig lekken.'},
                {'t': 'Dan kun je meer dingen veranderen', 'uitleg': 'Je verandert juist maar één ding tegelijk.'}]},
        ],
        'lagen': [laag1, laag2, laag3],
        'raadsel': {
            'tekst': 'Twee leerlingen willen weten of planten beter groeien met muziek. Plant A staat bij het raam, met muziek. Plant B staat in een donkere kast, zonder muziek. Na drie weken is plant A veel groter. Ze zeggen: muziek helpt. (1) Wat is er mis met deze proef? (2) Hoe zou jij hem eerlijk opzetten?',
            'zinsstarters': ['Plant A en plant B verschillen in …', 'Daarom weet je niet …', 'Ik zou …'],
            'oefening': {'id': '81-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'licht', 'varianten': ['licht', 'raam', 'donker', 'kast', 'zon']},
                                       {'naam': 'eerlijke proef', 'varianten': ['één ding', 'een ding', '1 ding', 'alleen de muziek', 'alleen muziek', 'maar één', 'behalve', 'hetzelfde', 'dezelfde plek', 'zelfde plek', 'gelijk houden', 'gelijk laten', 'rest gelijk']},
                                       {'naam': 'herhalen', 'varianten': ['herhal', 'herhaal', 'meer plant', 'meerdere plant', 'paar plant', 'drie plant', 'vijf plant', 'tien plant', 'planten per', 'plantjes per', 'meer plantjes']}],
                         'checklist': ['Ik noem wat er naast de muziek nog meer anders was.', 'Ik leg uit waarom je dan niet weet waar het verschil door komt.', 'Ik beschrijf een eerlijke proef: alleen de muziek anders, de rest gelijk, en meer planten per groep.'],
                         'model': ['Er zijn twee dingen tegelijk anders: muziek én licht. Plant A staat in het licht, plant B in een donkere kast. Een plant heeft licht nodig om te groeien.',
                                   'Daardoor weet je niet of plant A groter is door de muziek of door het licht. Waarschijnlijk komt het vooral door het licht.',
                                   'Eerlijk: zet beide groepen op dezelfde plek, met evenveel licht, water en dezelfde aarde. Alleen de muziek is anders. Neem een paar planten per groep, zodat één plant geen toeval kan geven.']}},
    }


# ------------------------------------------------------------------ 8.2 Grafieken en tabellen lezen
TEMP = [(10, 4), (20, 12), (30, 22), (40, 16), (50, 2)]
TIJD = [(0, 0), (10, 6), (20, 13), (30, 19), (40, 22), (50, 22), (60, 22)]


def b82():
    g1 = T.grafiek_svg(TEMP, 0, 50, 10, 0, 25, 5, 'temperatuur (°C)', 'hoogte ballon (cm)', hl=20)
    g2 = T.grafiek_svg(TIJD, 0, 60, 10, 0, 25, 5, 'tijd (min)', 'hoogte ballon (cm)')
    tab = T.tabel_svg([('dag', 'nummer', T.TEAL), ('lengte kers', 'mm', T.KORAAL)], [[0, 0], [1, 2], [2, 6], [3, 12], [4, 20], [5, 26], [6, 30]], x=110, y=20, kw=(200, 240), rh=40)
    lagen = [
        {'id': '82-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': g1, 'breed': 640, 'hoog': 400,
         'opdracht': 'De grafiek van de gistproef. Bij 20 °C is het aflezen al voorgedaan met de gouden stippellijn.',
         'stappen': [{'vraag': 'Volg de stippellijn: omhoog vanaf 20 °C tot de lijn, dan opzij naar de y-as. Hoe hoog is de ballon?', 'velden': [{'label': 'cm', 'antwoord': 12, 'marge': 1}],
                      'uitleg': 'Bij 20 °C komt de stippellijn uit bij 12 op de y-as: de ballon is 12 cm hoog.', 'tip': 'Lees af op de verticale as, links.'}]},
        {'id': '82-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': g2, 'breed': 640, 'hoog': 400,
         'opdracht': 'Dezelfde proef bij 30 °C, minuut voor minuut gemeten.',
         'stappen': [{'vraag': 'Wat staat er op de x-as?', 'velden': [{'label': 'kies', 'opties': ['de tijd, in minuten', 'de hoogte van de ballon, in cm', 'de temperatuur, in °C'], 'antwoord': 'de tijd, in minuten'}],
                      'uitleg': 'Op de x-as staat de tijd: daar kies je zelf wanneer je meet.'},
                     {'vraag': 'Lees af: hoe hoog is de ballon na 25 minuten? (Daar is niet gemeten: lees af op de lijn.)', 'velden': [{'label': 'cm', 'antwoord': 16, 'marge': 1}],
                      'uitleg': 'Halverwege 13 cm (20 min) en 19 cm (30 min): ongeveer 16 cm.', 'tip': 'Omhoog vanaf 25 tot de lijn, dan opzij.'},
                     {'vraag': 'Wat doet de lijn van 0 tot 40 minuten?', 'velden': [{'label': 'kies', 'opties': ['hij daalt', 'hij stijgt', 'hij blijft gelijk'], 'antwoord': 'hij stijgt'}],
                      'uitleg': 'De lijn gaat omhoog: de ballon wordt steeds groter, van 0 tot 22 cm.'}]},
        {'id': '82-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf', 'svg': tab, 'breed': 640, 'hoog': 384,
         'opdracht': 'Een leerling meet een week lang hoe lang tuinkers is. Je gaat haar tabel lezen en er een grafiek bij kiezen. Op het werkblad teken je de grafiek ook zelf.',
         'tekenen': 'Op papier: teken de grafiek van de tabel in het assenkruis. Zet bij elke as wat erop staat en de eenheid.',
         'stappen': [{'vraag': 'Wat zet je op de x-as van de grafiek?', 'velden': [{'label': 'kies', 'opties': ['de dag', 'de lengte van de kers'], 'antwoord': 'de dag'}],
                      'uitleg': 'De dag kies je zelf; de lengte meet je. Wat je meet komt op de y-as.'},
                     {'vraag': 'Welk soort grafiek past?', 'velden': [{'label': 'kies', 'opties': ['een lijngrafiek', 'een staafdiagram'], 'antwoord': 'een lijngrafiek'}],
                      'uitleg': 'De tijd loopt door van dag 0 tot dag 6. Dan past een lijngrafiek.'},
                     {'vraag': 'Hoeveel millimeter groeit de kers tussen dag 2 en dag 4?', 'velden': [{'label': 'mm', 'antwoord': 14}],
                      'uitleg': 'Dag 4: 20 mm. Dag 2: 6 mm. 20 − 6 = 14 mm.'},
                     {'vraag': 'Je vergelijkt de lengte van kers bij drie kleuren licht: rood, blauw en wit. Welke grafiek past dan?', 'velden': [{'label': 'kies', 'opties': ['een lijngrafiek', 'een staafdiagram'], 'antwoord': 'een staafdiagram'}],
                      'uitleg': 'Rood, blauw en wit zijn losse groepen. Er zit niets tussen. Dan teken je staven.'}]},
    ]
    return {
        'id': '8-2', 'code': '8.2', 'blok': 8, 'blokTitel': 'Werken als bioloog', 'titel': 'Grafieken en tabellen lezen',
        'intro': 'Meetresultaten in een tabel en een grafiek: wat staat waar, hoe lees je af, en wat doet de lijn?',
        'film': {'href': 'films/basis/8-2-grafieken-en-tabellen-lezen.html', 'titel': 'Grafieken en tabellen lezen', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Onderzoek doen in de biologie', 'href': 'films/cellen/onderzoek-doen/index.html', 'tekst': 'Wat zegt een grafiek wel en niet? Over meetfouten en over verband of oorzaak.'}],
        'begrippen': ['tabel', 'x-as', 'y-as', 'lijngrafiek', 'staafdiagram'],
        'ophalen': [
            {'vraag': 'Wat staat er in de kop van een kolom in een tabel?', 'goed': 1, 'opties': [
                {'t': 'Alleen het eerste meetgetal', 'uitleg': 'De getallen staan in de rijen eronder. De kop zegt wat er gemeten is.'},
                {'t': 'Wat er gemeten is, met de eenheid', 'uitleg': 'Goed. Bijvoorbeeld: hoogte ballon (cm). Zonder eenheid zegt een getal niets.'},
                {'t': 'De naam van de onderzoeker', 'uitleg': 'De kop zegt wat er in de kolom staat, met de eenheid.'}]},
            {'vraag': 'Wat zet je op de y-as, de verticale as?', 'goed': 2, 'opties': [
                {'t': 'Wat je zelf verandert', 'uitleg': 'Wat je verandert komt op de x-as, de liggende as.'},
                {'t': 'Altijd de tijd', 'uitleg': 'Tijd is iets wat je zelf kiest. Die komt meestal op de x-as.'},
                {'t': 'Wat je meet', 'uitleg': 'Goed. Bij de gistproef: de hoogte van de ballon.'}]},
            {'vraag': 'Je vergelijkt drie soorten gist. Welke grafiek past?', 'goed': 0, 'opties': [
                {'t': 'Een staafdiagram', 'uitleg': 'Goed. Drie soorten zijn losse groepen; er zit niets tussen.'},
                {'t': 'Een lijngrafiek', 'uitleg': 'Een lijn gebruik je als de getallen doorlopen, zoals temperatuur of tijd. Soorten lopen niet door.'},
                {'t': 'Dat maakt niet uit', 'uitleg': 'Het maakt wel uit. Een lijn suggereert dat er iets tussen de soorten zit. Bij losse groepen teken je staven.'}]},
            {'vraag': 'Bij 25 °C is niet gemeten. Hoe vind je de hoogte daar toch?', 'goed': 2, 'opties': [
                {'t': 'Neem de waarde die bij 20 °C hoort', 'uitleg': 'Dan neem je een ander punt. Tussen twee meetpunten lees je af op de lijn.'},
                {'t': 'Zonder meting kun je niets zeggen', 'uitleg': 'Een schatting kan wel: de lijn tussen twee meetpunten geeft hem.'},
                {'t': 'Lees af op de lijn tussen 20 en 30 °C', 'uitleg': 'Goed. Omhoog vanaf 25 °C tot de lijn, dan opzij naar de y-as.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een grafiek laat de hartslag zien van een leerling tijdens het hardlopen. Van minuut 2 tot minuut 4 loopt de lijn vlak, bij 150 slagen per minuut. Een klasgenoot zegt: toen stond haar hart stil. (1) Wat is er mis? (2) Wat deed haar hartslag echt in die twee minuten?',
            'zinsstarters': ['De lijn loopt vlak bij …', 'Een vlakke lijn betekent …', 'Een hart dat stilstaat …'],
            'oefening': {'id': '82-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'vlakke lijn', 'varianten': ['gelijk', 'hetzelfde', 'constant', 'even snel', 'veranderde niet', 'verandert niet']},
                                       {'naam': 'aflezen', 'varianten': ['150']},
                                       {'naam': 'stilstaan', 'varianten': ['0', 'nul', 'x-as', 'x as', 'onderaan', 'beneden', 'onderin', 'helemaal onder']}],
                         'checklist': ['Ik zeg wat een vlakke lijn betekent.', 'Ik lees de hartslag af in die twee minuten.', 'Ik leg uit hoe de lijn eruit zou zien als het hart stilstond.'],
                         'model': ['Een vlakke lijn betekent niet dat er niets gebeurt. Het betekent dat de hartslag gelijk bleef.',
                                   'Van minuut 2 tot minuut 4 klopte haar hart steeds 150 keer per minuut: snel, maar niet sneller of langzamer.',
                                   'Als het hart had stilgestaan, was de hartslag 0. Dan lag de lijn helemaal onderaan, op de x-as.']}},
    }


# ------------------------------------------------------------------ 8.3 Binas en rekenen
def b83():
    lagen = [
        {'id': '83-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': T.maatbeker(), 'breed': 640, 'hoog': 400,
         'opdracht': 'Eén liter is 1000 milliliter. Van groot (liter) naar klein (milliliter): keer 1000.',
         'stappen': [{'vraag': 'Een glas bevat 0,25 liter. Voorgedaan: 0,25 × 1000 = … mL', 'velden': [{'label': 'mL', 'antwoord': 250}],
                      'uitleg': '0,25 × 1000 = 250 mL.', 'tip': 'Keer 1000: de komma drie plaatsen naar rechts.'}]},
        {'id': '83-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': T.honderd_blokjes(21), 'breed': 640, 'hoog': 370,
         'opdracht': 'Lucht bestaat voor 21 % uit zuurstof. Procent betekent: per honderd. Een kind ademt rustig 300 mL lucht in.',
         'stappen': [{'vraag': 'Stap 1 is voorgedaan: 300 ÷ 100 = 3. Hoeveel mL zuurstof zit er in 300 mL lucht? 3 × 21 = … mL', 'velden': [{'label': 'mL', 'antwoord': 63}],
                      'uitleg': '3 × 21 = 63 mL zuurstof.'},
                     {'vraag': 'Is 21 % van 300 mL hetzelfde als 21 mL?', 'velden': [{'label': 'kies', 'opties': ['ja', 'nee'], 'antwoord': 'nee'}],
                      'uitleg': 'Nee. 21 % is 21 van elke 100. In 300 mL zitten drie keer 100, dus 63 mL.'}]},
        {'id': '83-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf', 'svg': T.ademteug(), 'breed': 640, 'hoog': 380,
         'opdracht': 'Bij één ademteug adem je 500 mL lucht in en 500 mL uit. Ingeademde lucht bevat 21 % zuurstof, uitgeademde lucht 16 %.',
         'stappen': [{'vraag': 'Hoeveel mL zuurstof adem je in?', 'tip': 'Deel door 100, keer het procent.', 'velden': [{'label': 'mL', 'antwoord': 105}], 'uitleg': '500 ÷ 100 = 5; 5 × 21 = 105 mL.'},
                     {'vraag': 'Hoeveel mL zuurstof adem je uit?', 'velden': [{'label': 'mL', 'antwoord': 80}], 'uitleg': '5 × 16 = 80 mL.'},
                     {'vraag': 'Hoeveel mL zuurstof houdt je lichaam per ademteug over?', 'velden': [{'label': 'mL', 'antwoord': 25}], 'uitleg': '105 − 80 = 25 mL. Die zuurstof gaat in je bloed.'},
                     {'vraag': 'Een vitaminetablet bevat 0,5 gram vitamine C. Hoeveel milligram is dat?', 'tip': 'Eén gram is 1000 milligram.', 'velden': [{'label': 'mg', 'antwoord': 500}], 'uitleg': '0,5 × 1000 = 500 mg.'}]},
    ]
    return {
        'id': '8-3', 'code': '8.3', 'blok': 8, 'blokTitel': 'Werken als bioloog', 'titel': 'Binas en rekenen',
        'intro': 'Opzoeken in Binas, kijken naar de eenheid, en rekenen met procent en met liter, milliliter, gram en milligram.',
        'film': {'href': 'films/basis/8-3-binas-en-rekenen.html', 'titel': 'Binas en rekenen', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Adem in, adem uit', 'href': 'films/gaswisseling/1-adem-in-adem-uit.html', 'tekst': 'Wat gebeurt er met de lucht die je inademt? Over je longen en gaswisseling.'}],
        'begrippen': ['Binas', 'register', 'eenheid', 'procent', 'milliliter'],
        'ophalen': [
            {'vraag': 'Hoe vind je iets in Binas?', 'goed': 2, 'opties': [
                {'t': 'Je bladert vanaf de eerste bladzijde', 'uitleg': 'Dat kan, maar het duurt lang. Achterin staat het register.'},
                {'t': 'Je zoekt het bladzijdenummer op', 'uitleg': 'Binas werkt met tabelnummers. Het register verwijst naar een tabel.'},
                {'t': 'Via het register achterin, naar een tabel', 'uitleg': 'Goed. Het register is een lijst van a tot z, met bij elk woord het nummer van de tabel.'}]},
            {'vraag': 'Hoeveel milliliter is 2 liter?', 'goed': 0, 'opties': [
                {'t': '2000 mL', 'uitleg': 'Goed. 2 × 1000 = 2000 mL.'},
                {'t': '200 mL', 'uitleg': 'Eén liter is 1000 mL, geen 100. Dus 2 × 1000.'},
                {'t': '0,002 mL', 'uitleg': 'Dat is de verkeerde kant op. Van liter naar milliliter doe je keer 1000.'}]},
            {'vraag': 'Wat betekent 21 procent?', 'goed': 1, 'opties': [
                {'t': 'Precies 21 milliliter', 'uitleg': 'Procent is geen hoeveelheid. Hoeveel het is, hangt af van het geheel.'},
                {'t': '21 van elke 100', 'uitleg': 'Goed. Procent = per honderd.'},
                {'t': '21 van elke 1000', 'uitleg': 'Procent is per honderd, niet per duizend.'}]},
            {'vraag': 'Hoeveel is 10 procent van 400 mL?', 'goed': 2, 'opties': [
                {'t': '10 mL', 'uitleg': 'Deel eerst door 100: 400 ÷ 100 = 4. Dan keer 10.'},
                {'t': '4 mL', 'uitleg': 'Dat is 1 procent. Je moet nog keer 10.'},
                {'t': '40 mL', 'uitleg': 'Goed. 400 ÷ 100 = 4; 4 × 10 = 40 mL.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Op een pak melk staat: per 100 mL 4,7 gram koolhydraten. Je schenkt een glas van 250 mL in. Een klasgenoot zegt: in mijn glas zit dus 4,7 gram koolhydraten. (1) Wat is er mis? (2) Hoeveel gram zit er echt in het glas?',
            'zinsstarters': ['Op het pak staat …', 'Dat klopt niet, want …', 'In het glas zit …'],
            'oefening': {'id': '83-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': 'Schrijf je uitleg met je berekening erin. Klik daarna op Bekijk je uitleg: dan zie je welke kernbegrippen je gebruikte, en een voorbeelduitleg om mee te vergelijken.',
                         'begrippen': [{'naam': 'per 100 mL', 'varianten': ['per 100', 'per honderd', '100 ml', 'honderd milliliter', 'honderd ml']},
                                       {'naam': 'omrekenen', 'varianten': ['2,5', '2.5', 'tweeënhalf', 'tweeenhalf', 'twee en een half', 'tweeënhalve']},
                                       {'naam': 'gram', 'varianten': ['11,75', '11.75', '11,8', '11.8', '12 g', '12 gram', 'twaalf', 'ruim elf', 'bijna 12']}],
                         'checklist': ['Ik zeg wat "per 100 mL" betekent.', 'Ik reken uit hoeveel keer 100 mL er in het glas zit.', 'Ik reken het aantal gram koolhydraten in het glas uit.'],
                         'model': ['Op het pak staat de hoeveelheid per 100 mL. Het glas bevat geen 100 mL, maar 250 mL.',
                                   'Het glas is 250 ÷ 100 = 2,5 keer zo groot. Dus 2,5 × 4,7 = 11,75 gram.',
                                   'In het glas zit dus ongeveer 12 gram koolhydraten, en niet 4,7 gram.']}},
    }


# ------------------------------------------------------------------ blokkaart 8
KNOPEN8 = {  # vlak 1200 × 780
    'onderzoeksvraag': (190, 60), 'proef': (600, 60), 'hypothese': (1010, 60),
    'onafhankelijke variabele': (190, 250), 'afhankelijke variabele': (1010, 250),
    'x-as': (190, 440), 'tabel': (600, 440), 'y-as': (1010, 440),
    'grafiek': (190, 600), 'Binas': (600, 600), 'register': (1010, 600),
    'eenheid': (600, 740),
}
LINKS8 = [
    ('proef', 'onderzoeksvraag', 'beantwoordt'),
    ('hypothese', 'proef', 'voorspelt de uitkomst van'),
    ('proef', 'onafhankelijke variabele', 'verandert maar één'),
    ('proef', 'afhankelijke variabele', 'meet de'),
    ('onafhankelijke variabele', 'x-as', 'komt horizontaal op de'),
    ('afhankelijke variabele', 'y-as', 'komt verticaal op de'),
    ('afhankelijke variabele', 'tabel', 'noteer je eerst in een'),
    ('tabel', 'grafiek', 'maak je zichtbaar in een', 0.62),
    ('Binas', 'register', 'heeft achterin een'),
    ('Binas', 'eenheid', 'noemt bij elk getal de'),
]


def blok8():
    lagen = []
    alle = list(range(len(LINKS8)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([3], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de begrippen van blok 8 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Eén past er niet.', ('rekent uit',)),
        ([0, 4, 7, 9], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: een proef meet de afhankelijke variabele. Eén werkwoord past nergens.', ('rekent uit',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('rekent uit', 'groeit in')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN8, LINKS8, kfont=22, rand=True, lfont=20)
        o = {'id': f'b8-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1200, 'hoog': 790, 'vakbreed': 170, 'vakjes': vak, 'afleiders': list(afl)}
        lagen.append(o)
    return {'id': 'blok-8', 'blok': 8, 'titel': 'Blokkaart Werken als bioloog',
            'intro': 'Alle begrippen van blok 8 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: thermometer → meet de → temperatuur.',
            'bouwstenen': ['8-1', '8-2', '8-3'], 'voorbeeld': 'een thermometer → meet de → temperatuur', 'lagen': lagen}


def rouleer(d):
    """Zet in keuzelijsten van puzzels het goede antwoord op een wisselende plek (0, 1, 2, …), deterministisch."""
    k = 0
    for o in d.get('lagen', []):
        for st in o.get('stappen', []):
            for v in st['velden']:
                if 'opties' in v:
                    op = [x for x in v['opties'] if x != v['antwoord']]
                    pos = (k * 2 + 1) % len(v['opties'])
                    v['opties'] = op[:pos] + [v['antwoord']] + op[pos:]
                    k += 1
    return d


if __name__ == '__main__':
    for d in (b21(), b22(), b23(), blok2(), rouleer(b81()), rouleer(b82()), rouleer(b83()), blok8()):
        p = os.path.join(UIT, d['id'] + '.json')
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(p)
