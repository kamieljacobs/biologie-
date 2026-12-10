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


def blokkaart_svg(open_k):
    import math
    s = '<defs><marker id="bk-pijl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--oe-lijn);stroke:none"/></marker></defs>'
    vak = []
    for k, link in enumerate(LINKS):
        a, b, ww = link[:3]; tm = link[3] if len(link) > 3 else 0.5
        (x1, y1), (x2, y2) = KNOPEN[a], KNOPEN[b]
        d = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / d, (y2 - y1) / d
        ax, ay = x1 + ux * 80, y1 + uy * 30
        bx, by = x2 - ux * 90, y2 - uy * 34
        s += f'<line x1="{ax:.0f}" y1="{ay:.0f}" x2="{bx:.0f}" y2="{by:.0f}" style="stroke-width:2" marker-end="url(#bk-pijl)"/>'
        mx, my = x1 + (x2 - x1) * tm, y1 + (y2 - y1) * tm
        if k in open_k:
            vak.append({'naam': ww, 'x': round(mx), 'y': round(my), 'punt': [round(mx), round(my)], 'uitleg': f'{a} {ww} {b}'})
        else:
            w = 9.5 * len(ww) + 22
            s += (f'<rect x="{mx-w/2:.0f}" y="{my-14:.0f}" width="{w:.0f}" height="28" rx="6" style="fill:var(--oe-veld,#121A26);stroke:none"/>'
                  f'<text x="{mx:.0f}" y="{my+6:.0f}" text-anchor="middle" style="font:italic 600 16px \'Source Sans 3\',sans-serif;fill:var(--oe-zacht,#A9B5C6);stroke:none">{ww}</text>')
    for n, (x, y) in KNOPEN.items():
        w = 13 * len(n) + 34
        s += (f'<rect x="{x-w/2:.0f}" y="{y-24}" width="{w:.0f}" height="48" rx="12" style="fill:var(--oe-kaart2,#22314D);stroke:var(--oe-goud,#E0B64A);stroke-width:1.6"/>'
              f'<text x="{x}" y="{y+7}" text-anchor="middle" style="font:700 19px \'Source Sans 3\',sans-serif;fill:var(--oe-tekst,#EEF2F7);stroke:none">{n}</text>')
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


if __name__ == '__main__':
    for d in (b21(), b22(), b23(), blok2()):
        p = os.path.join(UIT, d['id'] + '.json')
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(p)
