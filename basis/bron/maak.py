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
    for m in ('kp', 'lp'):  # pijlpunt-markers per laag een eigen id (een verborgen laag maakt url(#…) anders leeg)
        svg = svg.replace(f'id="{m}"', f'id="{m}-{id_}"').replace(f'url(#{m})', f'url(#{m}-{id_})')
    o = {'id': id_, 'soort': 'schema', 'titel': titel, 'opdracht': opdracht, 'svg': svg + gegeven,
         'breed': breed, 'hoog': hoog, 'vakbreed': vakbreed, 'vakjes': vakjes}
    if afleiders:
        o['afleiders'] = list(afleiders)
    return o


# ------------------------------------------------------------------ 2.1 De dierlijke cel
P21 = {'celmembraan': (560, 395), 'cytoplasma': (95, 60), 'celkern': (470, 45), 'mitochondrium': (90, 390)}
UITLEG21 = {'celmembraan': 'het dunne vlies om de cel; bepaalt wat erin en eruit gaat',
            'cytoplasma': 'de gelei waarin alle organellen (onderdelen van de cel) liggen',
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
        'terugblik': {'titel': 'Eerst even terug: blok 1 Wat is leven?', 'tekst': 'Drie vragen uit blok 1, als opwarmer. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 1.1, 1.2 en 1.3.', 'vragen': [
            {'vraag': 'Iets leeft pas als het … (1.1)', 'goed': 1, 'opties': [
                {'t': 'één kenmerk van leven heeft', 'uitleg': 'Eén kenmerk is niet genoeg: ook een kristal groeit.'},
                {'t': 'alle kenmerken van leven heeft', 'uitleg': 'Goed. Cellen, stofwisseling, groei, voortplanting, reageren en beweging.'},
                {'t': 'zelf van plek kan veranderen', 'uitleg': 'Een robotstofzuiger beweegt ook, en leeft niet. En een plant leeft wel.'}]},
            {'vraag': 'Wat is een weefsel? (1.2)', 'goed': 0, 'opties': [
                {'t': 'Cellen die samen één taak doen', 'uitleg': 'Goed. Bijvoorbeeld hartspierweefsel.'},
                {'t': 'Eén grote cel met een taak', 'uitleg': 'Een weefsel bestaat uit heel veel cellen.'},
                {'t': 'Alle organen van een lichaam', 'uitleg': 'Dat is het organisme. Een weefsel is veel kleiner.'}]},
            {'vraag': 'Bij welk rijk hoort een paddenstoel? (1.3)', 'goed': 2, 'opties': [
                {'t': 'Bij de planten', 'uitleg': 'Een paddenstoel heeft geen bladgroen en maakt geen voedsel met licht.'},
                {'t': 'Bij de dieren', 'uitleg': 'Hij eet geen andere organismen op, en loopt niet rond.'},
                {'t': 'Bij de schimmels', 'uitleg': 'Goed. Hij haalt voedsel uit wat hij afbreekt.'}]}]},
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
             {'vraag': 'Kun je deze cel zonder microscoop los zien?', 'velden': [{'label': 'kies', 'opties': ['ja: hij is groter dan ± 100 µm', 'nee: hij is kleiner dan ± 100 µm', 'dat hangt af van de vergroting'], 'antwoord': 'ja: hij is groter dan ± 100 µm'}],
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


# ------------------------------------------------------------------ 3.1 Atomen, moleculen en water
P31 = {'watermolecuul': (300, 40), 'zuurstofatoom': (700, 45), 'waterstofatoom': (690, 300), 'opgeloste suiker': (150, 420)}
UITLEG31 = {'watermolecuul': 'een groepje van drie atomen dat vastzit: twee waterstof en één zuurstof',
            'zuurstofatoom': 'het grote atoom in het midden van een watermolecuul (O)',
            'waterstofatoom': 'een van de twee kleine atomen van een watermolecuul (H)',
            'opgeloste suiker': 'een los suikermolecuul tussen de watermoleculen: de suiker is niet weg'}

TERUG3 = {'titel': 'Eerst even terug: blok 2 De cel', 'tekst': 'Drie vragen uit blok 2. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 2.1, 2.2 en 2.3.',
          'vragen': [
              {'vraag': 'Wat ligt er in de celkern? (2.1)', 'goed': 2, 'opties': [
                  {'t': 'De energie voor de cel', 'uitleg': 'Energie halen gebeurt in de mitochondriën.'},
                  {'t': 'Het vocht dat de cel stevig houdt', 'uitleg': 'Dat is de vacuole, in een plantencel.'},
                  {'t': 'De instructies voor de cel (DNA)', 'uitleg': 'Goed. Daarmee regelt de kern wat de cel doet.'}]},
              {'vraag': 'Welke drie delen heeft een plantencel extra, vergeleken met een dierlijke cel? (2.2)', 'goed': 0, 'opties': [
                  {'t': 'Celwand, vacuole en bladgroenkorrels', 'uitleg': 'Goed.'},
                  {'t': 'Celkern, celmembraan en cytoplasma', 'uitleg': 'Die heeft een dierlijke cel ook.'},
                  {'t': 'Mitochondriën, celkern en celwand', 'uitleg': 'Mitochondriën en een kern heeft een dierlijke cel ook.'}]},
              {'vraag': 'Hoeveel micrometer is één millimeter? (2.3)', 'goed': 1, 'opties': [
                  {'t': '100 micrometer', 'uitleg': 'Te weinig: in één millimeter passen duizend micrometer.'},
                  {'t': '1000 micrometer', 'uitleg': 'Goed.'},
                  {'t': '10 micrometer', 'uitleg': 'Veel te weinig: een cel is al zo\'n 10 tot 100 micrometer.'}]},
          ]}


def b31():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['zuurstofatoom'], 'Kaart 1 · bijna alles gegeven', 'Een glas suikerwater, heel ver ingezoomd. Drie namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('koolstofatoom',)),
        (['waterstofatoom', 'opgeloste suiker'], 'Kaart 2 · de helft zelf', 'Twee namen staan er al. Zet de andere twee op de goede plek. Eén naam hoort er niet bij.', ('cel',)),
        (list(P31), 'Kaart 3 · helemaal zelf', 'Zet alle vier de namen op de goede plek. Twee namen horen er niet bij.', ('koolstofatoom', 'cel')),
    ]):
        o = labelschema(T.suikerwater_zoom, P31, open_, f'31-laag{k+1}', titel, opdr, afl, breed=820, hoog=460, vakbreed=150)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG31[v['naam']]
        lagen.append(o)
    return {
        'id': '3-1', 'code': '3.1', 'blok': 3, 'blokTitel': 'Stoffen van het leven', 'titel': 'Atomen, moleculen en water',
        'intro': 'Waar ben je van gemaakt? En waar blijft suiker als hij oplost?',
        'terugblik': TERUG3,
        'film': {'href': 'films/basis/3-1-atomen-moleculen-en-water.html', 'titel': 'Atomen, moleculen en water', 'duur': '± 3 min'},
        'meer': [{'titel': 'Van molecuul tot biosfeer', 'href': 'films/cellen/van-molecuul-tot-biosfeer.html', 'tekst': 'Voor havo 4 en vwo 4: van atoom en molecuul tot cel, organisme en de hele aarde. Leeft een virus eigenlijk?'}],
        'begrippen': ['atoom', 'molecuul', 'watermolecuul', 'oplossen', 'oplosmiddel'],
        'ophalen': [
            {'vraag': 'Wat is een molecuul?', 'goed': 1, 'opties': [
                {'t': 'Gewoon een ander woord voor een atoom', 'uitleg': 'Een atoom en een molecuul zijn niet hetzelfde. Een molecuul is een groepje atomen.'},
                {'t': 'Een groepje atomen dat vastzit', 'uitleg': 'Goed. Een watermolecuul is bijvoorbeeld een groepje van drie atomen.'},
                {'t': 'Een heel klein levend celletje, net als een cel', 'uitleg': 'Moleculen leven niet. Leven begint pas bij de cel.'}]},
            {'vraag': 'Waaruit bestaat een watermolecuul?', 'goed': 0, 'opties': [
                {'t': 'Twee waterstof en één zuurstof', 'uitleg': 'Goed. Dat is H₂O.'},
                {'t': 'Eén waterstof en twee zuurstof', 'uitleg': 'Andersom: twee kleine waterstofatomen aan één zuurstofatoom.'},
                {'t': 'Eén waterstof en één zuurstof', 'uitleg': 'Er zitten twee waterstofatomen aan het zuurstofatoom.'}]},
            {'vraag': 'Je roert een suikerklontje door je thee. Je ziet het niet meer. Wat is er gebeurd?', 'goed': 2, 'opties': [
                {'t': 'De suiker is verdwenen', 'uitleg': 'De suiker is er nog: je proeft hem, en thee en klontje wegen samen nog net zoveel.'},
                {'t': 'De suiker is water geworden', 'uitleg': 'Laat je het water verdampen, dan blijft er gewoon suiker over.'},
                {'t': 'De suiker is opgelost', 'uitleg': 'Goed. Het klontje is uiteengevallen in losse suikermoleculen tussen de watermoleculen.'}]},
            {'vraag': 'Een kampvuur is uitgebrand. Er ligt nog maar een hoopje as. Waar zijn de meeste atomen van het hout?', 'goed': 1, 'opties': [
                {'t': 'Ze zijn opgebrand en bestaan niet meer', 'uitleg': 'Atomen verdwijnen niet. Ze zitten nu in andere moleculen.'},
                {'t': 'In nieuwe moleculen in de lucht', 'uitleg': 'Goed. Een paar blijven in de as, de meeste zweven in nieuwe moleculen de lucht in.'},
                {'t': 'Allemaal in het hoopje as', 'uitleg': 'Dan zou de as net zo zwaar zijn als het hout. Er blijven maar een paar atomen in de as.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Je eet een boterham met kaas. Een paar weken later zitten atomen uit die boterham in je eigen spieren. Hoe kunnen atomen uit brood en kaas een deel van jou worden?',
            'zinsstarters': ['Brood en kaas bestaan uit …', 'Atomen …', 'In je lichaam …'],
            'oefening': {'id': '31-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'atoom', 'varianten': ['atoom', 'atomen']},
                                       {'naam': 'molecuul', 'varianten': ['molecuul', 'moleculen']},
                                       {'naam': 'water of bloed', 'varianten': ['water', 'bloed', 'opgelost', 'oplossen', 'vervoer']}],
                         'checklist': ['Ik zeg waar eten en mijn lichaam uit bestaan.', 'Ik zeg wat er met de moleculen en de atomen gebeurt.', 'Ik zeg hoe de stoffen bij mijn spieren komen.'],
                         'model': ['Brood en kaas bestaan uit moleculen, gemaakt van dezelfde soorten atomen als jij: vooral koolstof, waterstof, zuurstof en stikstof.',
                                   'Atomen verdwijnen niet. Moleculen kunnen uit elkaar vallen. Kleine stukken lossen op in water, en je bloed (vooral water) vervoert opgeloste stoffen door je lichaam.',
                                   'Met dezelfde atomen ontstaan nieuwe moleculen, zoals met blokjes waarmee je iets nieuws bouwt. Zo kunnen atomen uit je boterham in je spieren terechtkomen.']}},
    }


# ------------------------------------------------------------------ 3.2 Koolhydraten, vetten, eiwitten
P32 = {'zetmeel': (110, 180), 'glucose': (330, 40), 'aminozuur': (110, 320), 'eiwit': (560, 120), 'vet': (560, 290)}
UITLEG32 = {'zetmeel': 'een lange keten van glucose; de voorraad van planten',
            'glucose': 'één ringetje: een kleine suiker, brandstof voor je cellen',
            'aminozuur': 'één kraal: de bouwsteen van een eiwit (er zijn 20 soorten)',
            'eiwit': 'een keten van aminozuren die zich opvouwt',
            'vet': 'een kopje met drie lange staarten'}


def b32():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['glucose'], 'Kaart 1 · bijna alles gegeven', 'Vier namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('water',)),
        (['zetmeel', 'aminozuur'], 'Kaart 2 · de helft zelf', 'Zet de ontbrekende namen op de goede plek. Let op: een keten en één bouwsteen ervan hebben elk een eigen naam. Eén naam hoort er niet bij.', ('water',)),
        (list(P32), 'Kaart 3 · helemaal zelf', 'Zet alle vijf de namen op de goede plek. Twee namen horen er niet bij.', ('water', 'celmembraan')),
    ]):
        o = labelschema(T.drie_moleculen, P32, open_, f'32-laag{k+1}', titel, opdr, afl, breed=640, hoog=440, vakbreed=140)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG32[v['naam']]
        lagen.append(o)
    return {
        'id': '3-2', 'code': '3.2', 'blok': 3, 'blokTitel': 'Stoffen van het leven', 'titel': 'Koolhydraten, vetten, eiwitten',
        'intro': 'Drie soorten grote moleculen: waar zijn ze van gemaakt, en wat doen ze?',
        'film': {'href': 'films/basis/3-2-koolhydraten-vetten-eiwitten.html', 'titel': 'Koolhydraten, vetten, eiwitten', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Wat zit er in je eten?', 'href': 'films/voeding/1-wat-zit-er-in-je-eten.html', 'tekst': 'Voor havo 4 en vwo 4: voedingsstoffen, en waarom een vegan extra op eiwit let.'},
                 {'titel': 'Voeding en beweging', 'href': 'films/onderbouw/32c/1-voeding-en-beweging/index.html', 'tekst': 'Wat heeft je lichaam nodig, en waarom werden zeelui ziek?'}],
        'begrippen': ['koolhydraat', 'glucose', 'zetmeel', 'vet', 'eiwit', 'aminozuur'],
        'ophalen': [
            {'vraag': 'Waar is zetmeel van gemaakt?', 'goed': 0, 'opties': [
                {'t': 'Uit glucose-ringetjes, aan elkaar vast', 'uitleg': 'Goed. Honderden tot duizenden glucose-ringetjes vormen samen één keten zetmeel.'},
                {'t': 'Uit één grote suiker, in één stuk', 'uitleg': 'Zetmeel is geen één stuk. Het is een lange keten van kleine ringetjes.'},
                {'t': 'Uit een eigen stof, los van suiker', 'uitleg': 'Zetmeel en suiker horen bij elkaar: zetmeel is een keten van glucose, een suiker.'}]},
            {'vraag': 'In welk eten zit veel eiwit?', 'goed': 2, 'opties': [
                {'t': 'In brood, pasta en aardappel', 'uitleg': 'Daarin zit vooral zetmeel: een koolhydraat.'},
                {'t': 'In boter, olie en slagroom', 'uitleg': 'Daarin zit vooral vet.'},
                {'t': 'In vlees, vis, bonen en ei', 'uitleg': 'Goed. Eiwit zit niet alleen in het wit van een ei.'}]},
            {'vraag': 'Waarvoor gebruikt je lichaam vet?', 'goed': 1, 'opties': [
                {'t': 'Vooral om je spieren mee te bouwen', 'uitleg': 'Spieren worden gebouwd met eiwitten.'},
                {'t': 'Als voorraad en voor je celmembraan', 'uitleg': 'Goed. Vet is een voorraad energie, en elk celmembraan is gemaakt van een soort vet.'},
                {'t': 'Voor niets: je lichaam heeft het niet nodig', 'uitleg': 'Je lichaam heeft vet nodig. Te veel is niet goed, maar zonder vet gaat het ook niet.'}]},
            {'vraag': 'Hoe ziet een eiwit eruit?', 'goed': 0, 'opties': [
                {'t': 'Als een opgevouwen keten van kralen', 'uitleg': 'Goed. Elke kraal is een aminozuur. De keten vouwt zich tot een eigen vorm.'},
                {'t': 'Als een rond bolletje uit één stuk', 'uitleg': 'Een eiwit lijkt soms een bolletje, maar het is een keten die zich heeft opgevouwen.'},
                {'t': 'Als een kopje met drie lange staartjes', 'uitleg': 'Zo ziet een vetmolecuul eruit.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een zonnebloempit zit vol vet. Een aardappel zit vol zetmeel. Allebei zijn ze een voorraad voor een nieuwe plant. Een zonnebloempit is klein en licht; vogels nemen hem mee. Een aardappel ligt in de grond. Waarom is vet zo handig voor een klein, licht zaadje?',
            'zinsstarters': ['Een zonnebloempit is …', 'Een aardappel is …', 'Vet …'],
            'oefening': {'id': '32-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'vet', 'varianten': ['vet']},
                                       {'naam': 'energie', 'varianten': ['energie']},
                                       {'naam': 'per gram', 'varianten': ['gram', 'gewicht', 'licht', 'zwaar', 'weinig ruimte']}],
                         'checklist': ['Ik zeg hoeveel energie er in een gram vet zit, vergeleken met zetmeel.', 'Ik leg uit waarom dat handig is voor iets kleins en lichts.', 'Ik zeg waarom een aardappel niet licht hoeft te zijn.'],
                         'model': ['Een gram vet bevat ruim twee keer zoveel energie als een gram zetmeel.',
                                   'Een zonnebloempit moet klein en licht blijven, anders kunnen vogels hem niet zo makkelijk meenemen. Met vet past er veel energie in weinig gewicht.',
                                   'Een aardappel hoeft nergens heen. Hij mag zwaar zijn, dus zetmeel is daar geen probleem.']}},
    }


# ------------------------------------------------------------------ 3.3 Diffusie en osmose
def b33():
    def stap_conc(antw):
        return {'vraag': 'Waar is de concentratie zout het hoogst?', 'velden': [{'label': 'kies', 'opties': ['links', 'rechts', 'overal even hoog'], 'antwoord': antw}],
                'uitleg': f'{antw.capitalize()} zitten de meeste zoutdeeltjes in evenveel water.'}
    stap_wat = {'vraag': 'Wat gaat er vooral door het membraan?', 'velden': [{'label': 'kies', 'opties': ['water', 'zout', 'allebei evenveel'], 'antwoord': 'water'}],
                'uitleg': 'Het membraan is halfdoorlatend: water gaat er makkelijk door, zout bijna niet. Het zout blijft waar het is.'}
    def stap_kant(antw):
        return {'vraag': 'Welke kant gaat het water vooral op?', 'velden': [{'label': 'kies', 'opties': ['naar links', 'naar rechts', 'geen kant op'], 'antwoord': antw}],
                'uitleg': 'Water gaat naar de kant met de hoogste concentratie opgeloste stof. Dat heet osmose.'}
    lagen = [
        {'id': '33-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': T.beker_membraan(8, 2, 'zout', seed=5), 'breed': 640, 'hoog': 410,
         'opdracht': 'Een bak met in het midden een halfdoorlatend membraan (gele stippellijn). Grijs blokje = zout, V-vormpje = watermolecuul. Je weet al: links is de concentratie zout het hoogst, en alleen het water kan door het membraan. Maak de laatste stap.',
         'stappen': [stap_kant('naar links')]},
        {'id': '33-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': T.beker_membraan(2, 9, 'zout', seed=8), 'breed': 640, 'hoog': 410,
         'opdracht': 'Weer een bak met een halfdoorlatend membraan. Kijk goed waar het zout zit. Je weet al: alleen het water kan door het membraan.',
         'stappen': [stap_conc('rechts'), stap_kant('naar rechts')]},
        {'id': '33-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf', 'svg': T.cel_in_zeewater(), 'breed': 640, 'hoog': 410,
         'opdracht': 'Een plantje uit zoet water komt in zout zeewater terecht. Kijk naar de grijze blokjes (zout) binnen en buiten de cel. Wat gebeurt er? Werk het stap voor stap uit.',
         'stappen': [
             {'vraag': 'Waar is de concentratie opgeloste stof het hoogst?', 'velden': [{'label': 'kies', 'opties': ['in de cel', 'buiten de cel', 'overal even hoog'], 'antwoord': 'buiten de cel'}],
              'uitleg': 'In het zeewater zit veel meer zout dan er opgeloste stof in de cel zit.', 'tip': 'Tel de grijze blokjes binnen en buiten.'},
             {'vraag': 'Wat gaat er vooral door het celmembraan?', 'velden': [{'label': 'kies', 'opties': ['water', 'zout', 'allebei evenveel'], 'antwoord': 'water'}],
              'uitleg': 'Het celmembraan is halfdoorlatend: water wel, zout bijna niet.'},
             {'vraag': 'Welke kant gaat het water vooral op?', 'velden': [{'label': 'kies', 'opties': ['de cel in', 'de cel uit', 'geen kant op'], 'antwoord': 'de cel uit'}],
              'uitleg': 'Water gaat naar de kant met de meeste opgeloste stof: hier is dat buiten de cel.'},
             {'vraag': 'Wat gebeurt er met de cel?', 'velden': [{'label': 'kies', 'opties': ['hij wordt slap', 'hij wordt stevig', 'hij knapt'], 'antwoord': 'hij wordt slap'}],
              'uitleg': 'De cel verliest water. De vacuole krimpt en de cel wordt slap. Knappen kan hier niet: de cel wordt juist kleiner.'}]},
    ]
    return {
        'id': '3-3', 'code': '3.3', 'blok': 3, 'blokTitel': 'Stoffen van het leven', 'titel': 'Diffusie en osmose',
        'intro': 'Waarom verspreidt een stof zich vanzelf, en waarom wordt komkommer met zout slap?',
        'film': {'href': 'films/basis/3-3-diffusie-en-osmose.html', 'titel': 'Diffusie en osmose', 'duur': '± 3 min'},
        'meer': [{'titel': 'Alles is cel', 'href': 'films/onderbouw/32a/1-alles-is-cel/index.html', 'tekst': 'Waarom wordt sla slap, en weer stevig in koud water?'},
                 {'titel': 'Diffusie en osmose (havo 4 / vwo 4)', 'href': 'films/cellen/diffusie-osmose/index.html', 'tekst': 'De film uit het thema Cellen: verder dan de basis, met rode bloedcellen en transport door het membraan.'}],
        'begrippen': ['diffusie', 'concentratie', 'halfdoorlatend', 'osmose'],
        'ophalen': [
            {'vraag': 'Je laat een druppel ranja in water vallen en roert niet. Waarom wordt toch het hele glas oranje?', 'goed': 2, 'opties': [
                {'t': 'De kleurstof wil zich graag over het glas verspreiden', 'uitleg': 'Deeltjes willen niets. Ze botsen toevallig alle kanten op.'},
                {'t': 'Het water trekt de kleurstof naar alle kanten', 'uitleg': 'Er trekt niets. De deeltjes bewegen vanzelf, zonder doel.'},
                {'t': 'Deeltjes botsen kriskras, van veel naar weinig', 'uitleg': 'Goed. Zo gaan ze vanzelf van hoge naar lage concentratie: diffusie.'}]},
            {'vraag': 'Glas A: één schepje zout in een glas water. Glas B: drie schepjes zout in een even groot glas water. Wat klopt over de concentratie zout?', 'goed': 0, 'opties': [
                {'t': 'In glas B is hij het hoogst', 'uitleg': 'Goed. Meer zout in evenveel water: een hogere concentratie.'},
                {'t': 'In glas A is hij het hoogst', 'uitleg': 'In A zit minder zout in evenveel water. De concentratie is daar lager.'},
                {'t': 'Hij is in allebei de glazen even hoog', 'uitleg': 'Er is evenveel water, maar niet evenveel zout. Dan verschilt de concentratie.'}]},
            {'vraag': 'Wat betekent het dat een celmembraan halfdoorlatend is?', 'goed': 1, 'opties': [
                {'t': 'Er gaat maar de helft door', 'uitleg': '"Half" slaat niet op de hoeveelheid water, maar op wat er wel en niet door kan.'},
                {'t': 'Water kan erdoor, veel opgeloste stoffen niet', 'uitleg': 'Goed. Water gaat er makkelijk door, zout bijvoorbeeld bijna niet.'},
                {'t': 'Er kan niets door, want het is helemaal dicht', 'uitleg': 'Water gaat er juist makkelijk door.'}]},
            {'vraag': 'Je strooit zout op plakjes komkommer. Ze worden slap. Wat is er door de celmembranen gegaan?', 'goed': 2, 'opties': [
                {'t': 'Er is zout de cellen in gegaan', 'uitleg': 'Het zout komt bijna niet door het membraan. Het blijft buiten.'},
                {'t': 'Er is water de cellen in gegaan', 'uitleg': 'Dan zou de komkommer juist stevig worden. Kijk welke kant de meeste opgeloste stof heeft.'},
                {'t': 'Water ging de cellen uit', 'uitleg': 'Goed. Buiten is de concentratie opgeloste stof nu het hoogst. Water gaat die kant op: osmose.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een rozijn is een gedroogde druif, vol suiker. Je legt een rozijn een nacht in een glas gewoon water. De volgende ochtend is hij dik en rond. Hoe kan dat?',
            'zinsstarters': ['In de rozijn …', 'In het glas …', 'Het water …'],
            'oefening': {'id': '33-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'concentratie', 'varianten': ['concentratie', 'veel suiker', 'meeste suiker', 'meer suiker', 'opgeloste stof']},
                                       {'naam': 'membraan', 'varianten': ['membraan', 'membranen', 'halfdoorlatend', 'vel', 'schil']},
                                       {'naam': 'osmose', 'varianten': ['osmose']}],
                         'checklist': ['Ik zeg aan welke kant de meeste opgeloste stof zit.', 'Ik zeg wat er door het membraan gaat en wat niet.', 'Ik leg uit waarom de rozijn dik wordt.'],
                         'model': ['In de rozijn zit veel suiker: daar is de concentratie opgeloste stof hoog. In het glas gewoon water is die concentratie heel laag.',
                                   'De membranen van de cellen in de rozijn laten water door, maar de suiker bijna niet. Water gaat naar de kant met de hoogste concentratie opgeloste stof: de rozijn in. Dat is osmose.',
                                   'Zo neemt de rozijn water op. Hij wordt dik en rond.']}},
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


_BK_NR = [0]  # elke kaart een eigen marker-id: met dezelfde id verdwenen de pijlpunten op laag 2 en 3 (blok 4, 10 dec 2026)


def blokkaart_svg(open_k, KNOPEN=KNOPEN, LINKS=LINKS, kfont=19, rand=False, lfont=16):
    import math
    _BK_NR[0] += 1; mid = f'bk-pijl{_BK_NR[0]}'
    s = f'<defs><marker id="{mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--oe-lijn);stroke:none"/></marker></defs>'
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
        s += f'<line x1="{ax:.0f}" y1="{ay:.0f}" x2="{bx:.0f}" y2="{by:.0f}" style="stroke-width:2" marker-end="url(#{mid})"/>'
        mx, my = x1 + (x2 - x1) * tm, y1 + (y2 - y1) * tm
        if rand and abs(uy) < 0.2: my -= 26  # label boven een liggende pijl, pijlpunt blijft zichtbaar
        if k in open_k:
            vak.append({'naam': ww, 'x': round(mx), 'y': round(my), 'punt': [round(mx), round(my)], 'uitleg': link[4] if len(link) > 4 else f'{a} {ww} {b}'})
            if rand: vak[-1].update({'van': a, 'naar': b})
            vak[-1]['zin'] = f'{a} → … → {b}'  # op smalle schermen boven het vakje (js/oefenen.js)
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
        svg, vak = blokkaart_svg(open_k, rand=True)
        svg = svg.replace('bk-pijl', f'bk-pijl-2{k}')
        o = {'id': f'b2-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1040, 'hoog': 620, 'vakbreed': 150, 'vakjes': vak}
        if afl:
            o['afleiders'] = list(afl)
        lagen.append(o)
    return {'id': 'blok-2', 'blok': 2, 'titel': 'Blokkaart De cel',
            'intro': 'De kernbegrippen van blok 2 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: cel → wordt geregeld door → celkern.',
            'voorbeeld': 'cel → wordt geregeld door → celkern',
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
         'stappen': [{'vraag': 'Wat zet je op de x-as van de grafiek?', 'velden': [{'label': 'kies', 'opties': ['de dag', 'de lengte van de kers', 'de dag én de lengte'], 'antwoord': 'de dag'}],
                      'uitleg': 'De dag kies je zelf; de lengte meet je. Wat je meet komt op de y-as. Op elke as staat maar één ding.'},
                     {'vraag': 'Welk soort grafiek past?', 'velden': [{'label': 'kies', 'opties': ['een lijngrafiek', 'een staafdiagram', 'allebei passen even goed'], 'antwoord': 'een lijngrafiek'}],
                      'uitleg': 'De tijd loopt door van dag 0 tot dag 6. Dan past een lijngrafiek.'},
                     {'vraag': 'Hoeveel millimeter groeit de kers tussen dag 2 en dag 4?', 'velden': [{'label': 'mm', 'antwoord': 14}],
                      'uitleg': 'Dag 4: 20 mm. Dag 2: 6 mm. 20 − 6 = 14 mm.'},
                     {'vraag': 'Je vergelijkt de lengte van kers bij drie kleuren licht: rood, blauw en wit. Welke grafiek past dan?', 'velden': [{'label': 'kies', 'opties': ['een lijngrafiek', 'een staafdiagram', 'allebei passen even goed'], 'antwoord': 'een staafdiagram'}],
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
                     {'vraag': 'Is 21 % van 300 mL hetzelfde als 21 mL?', 'velden': [{'label': 'kies', 'opties': ['ja: het is precies 21 mL', 'nee: het is meer dan 21 mL', 'nee: het is minder dan 21 mL'], 'antwoord': 'nee: het is meer dan 21 mL'}],
                      'uitleg': 'Nee, het is meer. 21 % is 21 van elke 100. In 300 mL zitten drie keer 100, dus 63 mL.'}]},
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
        svg = svg.replace('bk-pijl', f'bk-pijl-8{k}')  # eigen marker-id per laag
        o = {'id': f'b8-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1200, 'hoog': 790, 'vakbreed': 170, 'vakjes': vak, 'afleiders': list(afl)}
        lagen.append(o)
    return {'id': 'blok-8', 'blok': 8, 'titel': 'Blokkaart Werken als bioloog',
            'intro': 'De kernbegrippen van blok 8 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: een thermometer → meet de → temperatuur.',
            'bouwstenen': ['8-1', '8-2', '8-3'], 'voorbeeld': 'een thermometer → meet de → temperatuur', 'lagen': lagen}


def _experts():
    """expertpagina per blok: basis/bron/expert<n>.py met data() (toepassen in een nieuwe context + eventueel een mini-proefje)"""
    import importlib, os as _os
    uit = []
    for n in range(1, 9):
        if _os.path.exists(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), f'expert{n}.py')):
            uit.append(rouleer(importlib.import_module(f'expert{n}').data()))
    return uit


def rouleer(d):
    """Zet in keuzelijsten van puzzels het goede antwoord op een wisselende plek (0, 1, 2, …), deterministisch."""
    k = 0
    oefs = list(d.get('lagen', []))
    for op in d.get('opdrachten', []):
        oefs += op.get('oefeningen', [])
    if d.get('proefje'):
        oefs += d['proefje'].get('oefeningen', [])
    for o in oefs:
        for st in o.get('stappen', []):
            for v in st['velden']:
                if 'opties' in v:
                    if v['antwoord'] not in v['opties']:
                        raise ValueError(f"{d.get('id')} {o.get('id')}: antwoord {v['antwoord']!r} staat niet in de opties {v['opties']}")
                    op = [x for x in v['opties'] if x != v['antwoord']]
                    pos = (k * 2 + 1) % len(v['opties'])
                    v['opties'] = op[:pos] + [v['antwoord']] + op[pos:]
                    k += 1
    return d



# ================================================================== blok 1 Wat is leven? (10 dec 2026)
import math as _m


def _rand(c, r, naar):
    """punt op de rand van een cirkel (c, r) in de richting van 'naar'"""
    dx, dy = naar[0] - c[0], naar[1] - c[1]; d = _m.hypot(dx, dy) or 1
    return (c[0] + dx / d * r, c[1] + dy / d * r)


OPDR1 = 'Schrijf twee of drie zinnen. Gebruik daarin de begrippen die bij de zinsstarters horen. Klik daarna op Bekijk je uitleg: je ziet dan welke begrippen je gebruikt hebt, en een voorbeelduitleg.'


P11 = {'cellen': (492, 30), 'stofwisseling': (590, 76), 'groei en ontwikkeling': (565, 405),
       'voortplanting': (200, 425), 'reageren op prikkels': (128, 232), 'beweging': (130, 76)}
UITLEG11 = {'cellen': 'alle organismen zijn opgebouwd uit heel kleine bouwsteentjes: cellen',
            'stofwisseling': 'stoffen opnemen, omzetten en afvalstoffen afgeven: eten (of zelf voedsel maken), ademen, uitscheiden',
            'groei en ontwikkeling': 'een organisme wordt groter en verandert: een kuiken wordt een vogel',
            'voortplanting': 'nakomelingen maken die op de ouders lijken',
            'reageren op prikkels': 'reageren op iets uit de omgeving, zoals licht of geluid',
            'beweging': 'een dier vliegt of loopt; ook een plant beweegt, heel traag: blaadjes draaien naar het licht'}


def _teken11():
    svg, ank = T.kenmerken()
    cx, cy, R = 350, 225, 175
    hoek = {'cellen': -90, 'stofwisseling': -30, 'groei en ontwikkeling': 30, 'voortplanting': 90, 'reageren op prikkels': 150, 'beweging': 210}
    mid = {n: (cx + _m.cos(_m.radians(a)) * R * 1.25, cy + _m.sin(_m.radians(a)) * R * 0.92) for n, a in hoek.items()}
    return svg, {n: _rand(mid[n], 44, P11[n]) for n in mid}


def b11():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['voortplanting'], 'Kaart 1 · bijna alles gegeven', 'Rond het organisme staan de zes kenmerken van leven. Vijf namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('organisme',)),
        (['cellen', 'stofwisseling', 'beweging'], 'Kaart 2 · de helft zelf', 'Drie namen staan er al. Zet de andere drie op de goede plek. Eén naam hoort er niet bij.', ('afvalstoffen',)),
        (list(P11), 'Kaart 3 · helemaal zelf', 'Zet alle zes de kenmerken van leven bij het goede plaatje. Twee namen horen er niet bij.', ('organisme', 'afvalstoffen')),
    ]):
        o = labelschema(_teken11, P11, open_, f'11-laag{k+1}', titel, opdr, afl, breed=700, hoog=460, vakbreed=185)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG11[v['naam']]
        lagen.append(o)
    return {
        'id': '1-1', 'code': '1.1', 'blok': 1, 'blokTitel': 'Wat is leven?', 'titel': 'Kenmerken van leven',
        'intro': 'Hoe weet je of iets leeft? Zes kenmerken, en waarom één kenmerk niet genoeg is.',
        'film': {'href': 'films/basis/1-1-kenmerken-van-leven.html', 'titel': 'Kenmerken van leven', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Van molecuul tot biosfeer (havo 4 / vwo 4)', 'href': 'films/cellen/van-molecuul-tot-biosfeer.html', 'tekst': 'Over leven en grensgevallen, zoals een griepvirus.'}],
        'begrippen': ['organisme', 'kenmerken van leven', 'stofwisseling', 'prikkel', 'voortplanting'],
        'ophalen': [
            {'vraag': 'Een kristal in zout water wordt elke dag groter. Leeft het kristal?', 'goed': 1, 'opties': [
                {'t': 'Ja, het groeit, dus het leeft', 'uitleg': 'Groeien is één kenmerk. Eén kenmerk is niet genoeg: iets leeft pas als het alle kenmerken heeft.'},
                {'t': 'Nee, het mist de andere kenmerken', 'uitleg': 'Goed. Een kristal bestaat niet uit cellen, heeft geen stofwisseling en plant zich niet voort.'},
                {'t': 'Nee, want het staat stil in het glas', 'uitleg': 'Stilstaan zegt niet zoveel: een plant staat ook stil, en leeft wel. Het kristal mist de meeste kenmerken van leven.'}]},
            {'vraag': 'Een plant loopt niet weg en eet niets. Leeft een plant echt?', 'goed': 2, 'opties': [
                {'t': 'Nee, want een plant beweegt niet', 'uitleg': 'Een plant beweegt wel, alleen heel traag: zijn blaadjes draaien naar het licht.'},
                {'t': 'Ja, want een plant is altijd groen', 'uitleg': 'Groen zijn is geen kenmerk van leven. Een plant leeft omdat hij alle zes de kenmerken heeft.'},
                {'t': 'Ja, hij heeft alle zes kenmerken', 'uitleg': 'Goed. Cellen, stofwisseling, groei, voortplanting, reageren en (trage) beweging: een plant heeft ze allemaal.'}]},
            {'vraag': 'Een houten tafel. Leeft hij, leefde hij of heeft hij nooit geleefd?', 'goed': 0, 'opties': [
                {'t': 'Hij leefde: hout komt van een boom', 'uitleg': 'Goed. De boom leefde. Het hout bestaat nog uit de cellen van die boom, maar die leven niet meer.'},
                {'t': 'Hij leeft: hout bestaat uit cellen', 'uitleg': 'Er zitten cellen in het hout, maar ze leven niet meer: geen stofwisseling, geen groei.'},
                {'t': 'Nooit geleefd: een tafel is een ding', 'uitleg': 'Het hout van de tafel kwam van een boom, en die leefde wel.'}]},
            {'vraag': 'Wat betekent stofwisseling?', 'goed': 1, 'opties': [
                {'t': 'Van de ene plek naar de andere gaan', 'uitleg': 'Dat is beweging.'},
                {'t': 'Stoffen opnemen, omzetten en afgeven', 'uitleg': 'Goed. Eten, ademen en afvalstoffen kwijtraken horen er allemaal bij.'},
                {'t': 'Nieuwe organismen maken die op je lijken', 'uitleg': 'Dat is voortplanting.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Vuur groeit. Het gebruikt zuurstof en geeft afvalstoffen af: rook en as. Een vonk kan een nieuw vuurtje maken. Toch noemen biologen vuur niet levend. Waarom niet?',
            'zinsstarters': ['Vuur doet wel …', 'Kijk naar de zes kenmerken: …', 'Daarom …'],
            'oefening': {'id': '11-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': OPDR1,
                         'begrippen': [{'naam': 'kenmerken van leven', 'varianten': ['kenmerk']},
                                       {'naam': 'organisme', 'varianten': ['organisme', 'levend', 'leeft', 'leven']}],
                         'checklist': ['Ik noem wat vuur wel doet.', 'Ik vergelijk vuur met de zes kenmerken van leven.', 'Ik geef antwoord op de vraag, met een reden.'],
                         'model': ['Vuur lijkt een paar kenmerken van leven te hebben: het groeit, het gebruikt zuurstof en het geeft afvalstoffen af.',
                                   'Maar iets leeft pas als het alle kenmerken heeft. Vuur bestaat niet uit cellen. En een nieuw vuurtje is geen nakomeling die op het oude vuur lijkt: het is gewoon weer brandend hout of papier.',
                                   'Daarom noemen biologen vuur niet levend.']}},
    }


P12 = None  # wordt gevuld uit de ladder
UITLEG12 = {'molecuul': 'piepklein deeltje, zoals water; leeft zelf niet',
            'organel': 'onderdeel in een cel',
            'cel': 'het kleinste stukje dat leeft',
            'weefsel': 'cellen die op elkaar lijken en samen één taak doen',
            'orgaan': 'verschillende weefsels samen, met een eigen taak (hart)',
            'orgaanstelsel': 'organen die samen één grote taak doen (bloedsomloop)',
            'organisme': 'één levend wezen',
            'populatie': 'alle organismen van één soort in één gebied',
            'levensgemeenschap': 'alle populaties in een gebied samen',
            'ecosysteem': 'alle populaties in een gebied, met water, bodem en licht erbij',
            'biosfeer': 'alle plekken op aarde waar leven is'}


def b12():
    lagen = []
    svg0, ank, H = T.ladder()
    P = {n: (340, y) for n, (x, y) in ank.items()}
    for k, (open_, titel, opdr, afl) in enumerate([
        (['weefsel'], 'Kaart 1 · bijna alles gegeven', 'De ladder gaat van klein (onder) naar groot (boven). Tien niveaus staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('stad',)),
        (['cel', 'orgaan', 'populatie', 'ecosysteem', 'biosfeer'], 'Kaart 2 · de helft zelf', 'Zes niveaus staan er al. Zet de andere vijf op de goede tree. Eén naam hoort er niet bij.', ('kaartapp',)),
        (list(P), 'Kaart 3 · helemaal zelf', 'Zet alle elf niveaus op de goede tree, van klein (onder) naar groot (boven). De plaatjes helpen je. Twee namen horen er niet bij.', ('stad', 'kaartapp')),
    ]):
        o = labelschema(lambda: (svg0, ank), P, open_, f'12-laag{k+1}', titel, opdr, afl, breed=640, hoog=H, vakbreed=190)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG12[v['naam']]
        lagen.append(o)
    return {
        'id': '1-2', 'code': '1.2', 'blok': 1, 'blokTitel': 'Wat is leven?', 'titel': 'Van molecuul tot biosfeer',
        'intro': 'Van een molecuul tot de hele aarde: de niveaus waarop biologen naar het leven kijken.',
        'film': {'href': 'films/basis/1-2-van-molecuul-tot-biosfeer.html', 'titel': 'Van molecuul tot biosfeer', 'duur': '± 3 min'},
        'meer': [{'titel': 'Van cel tot lichaam', 'href': 'films/onderbouw/32a/2-van-cel-tot-lichaam/index.html', 'tekst': 'Je sprint in de gymles. Waarom doet de rest van je lichaam mee?'}],
        'begrippen': ['weefsel', 'orgaan', 'orgaanstelsel', 'populatie', 'ecosysteem', 'biosfeer'],
        'ophalen': [
            {'vraag': 'Welke groep is een populatie?', 'goed': 2, 'opties': [
                {'t': 'Alle dieren en planten in een park', 'uitleg': 'Dat zijn veel soorten door elkaar. Een populatie is maar één soort.'},
                {'t': 'Alle eekhoorns op de hele aarde', 'uitleg': 'Een populatie hoort bij één gebied, niet bij de hele aarde.'},
                {'t': 'Alle eekhoorns in één bos', 'uitleg': 'Goed. Eén soort, in één gebied.'}]},
            {'vraag': 'Wat hoort bij een ecosysteem?', 'goed': 0, 'opties': [
                {'t': 'Levende dingen plus water, bodem en licht', 'uitleg': 'Goed. De levenloze omgeving hoort er ook bij.'},
                {'t': 'Alleen alle planten en dieren die er leven', 'uitleg': 'Water, bodem en licht horen er ook bij. Zonder vijver geen vissen.'},
                {'t': 'Alleen water, bodem en licht, zonder leven', 'uitleg': 'Het levende hoort er juist bij: alle populaties in het gebied.'}]},
            {'vraag': 'Waaruit bestaat een orgaan, zoals je hart?', 'goed': 1, 'opties': [
                {'t': 'Uit één hele grote hartcel', 'uitleg': 'Een hartspiercel is maar een tiende millimeter. Je hart bestaat uit heel veel cellen.'},
                {'t': 'Uit verschillende weefsels', 'uitleg': 'Goed. Hartspierweefsel, en binnen en buiten een dun vlies.'},
                {'t': 'Uit heel veel dezelfde cellen', 'uitleg': 'Er zitten verschillende soorten cellen in, in verschillende weefsels.'}]},
            {'vraag': 'Welke rij gaat van klein naar groot?', 'goed': 2, 'opties': [
                {'t': 'weefsel – cel – orgaan – organisme', 'uitleg': 'Een weefsel bestaat uit cellen, dus de cel komt eerst.'},
                {'t': 'cel – orgaan – weefsel – organisme', 'uitleg': 'Een orgaan bestaat uit weefsels, dus het weefsel komt vóór het orgaan.'},
                {'t': 'cel – weefsel – orgaan – organisme', 'uitleg': 'Goed. Elk niveau is gemaakt van het niveau ervoor.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'In een laboratorium kun je hartspiercellen los in een schaaltje houden. Elke cel trekt dan vanzelf samen, maar ieder op zijn eigen moment. Bloed rondpompen lukt zo niet. In je hart lukt dat wel, met dezelfde soort cellen. Hoe kan dat?',
            'zinsstarters': ['In je hart liggen de cellen …', 'Een weefsel …', 'Het hart is een orgaan: …'],
            'oefening': {'id': '12-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': OPDR1,
                         'begrippen': [{'naam': 'weefsel', 'varianten': ['weefsel']},
                                       {'naam': 'orgaan', 'varianten': ['orgaan', 'organen']},
                                       {'naam': 'cel', 'varianten': ['cel', 'cellen']}],
                         'checklist': ['Ik zeg wat er anders is tussen het schaaltje en het hart.', 'Ik gebruik het woord weefsel.', 'Ik gebruik het woord orgaan.'],
                         'model': ['In het schaaltje liggen de hartspiercellen los. Elke cel trekt samen wanneer hij wil, en zo komt er geen pompbeweging.',
                                   'In je hart zitten de cellen aan elkaar vast in een weefsel: hartspierweefsel. Die cellen werken samen en trekken tegelijk samen.',
                                   'Het hart is een orgaan: hartspierweefsel en andere weefsels samen. Samen kunnen ze pompen. Eén losse cel kan dat niet.',
                                   'Extra: hartspiercellen zijn met elkaar verbonden, zodat een signaal van cel naar cel gaat. Een klein stukje van het hart geeft het ritme aan.']}},
    }


P13 = {'dieren': (110, 205), 'planten': (350, 205), 'schimmels': (590, 222), 'bacteriën': (200, 380), 'protisten': (500, 380),
       'geslachtsnaam': (240, 500), 'soortnaam': (460, 500)}
UITLEG13 = {'dieren': 'eten andere organismen; de meeste kunnen zich verplaatsen',
            'planten': 'maken zelf voedsel met licht; ze zijn groen',
            'schimmels': 'geen bladgroen; halen voedsel uit wat ze afbreken (paddenstoel, gist)',
            'bacteriën': 'heel klein, met maar één cel',
            'protisten': 'één cel, vaak veel groter dan een bacterie (pantoffeldiertje)',
            'geslachtsnaam': 'het eerste deel van de wetenschappelijke naam: Homo',
            'soortnaam': 'het tweede deel van de wetenschappelijke naam: sapiens'}


def b13():
    lagen = []
    rijk = ['dieren', 'planten', 'schimmels', 'bacteriën', 'protisten']
    for k, (open_, titel, opdr, afl, naam) in enumerate([
        (['schimmels'], 'Kaart 1 · bijna alles gegeven', 'Elk organisme hoort bij een rijk. Vier rijken staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('soort',), False),
        (['schimmels', 'bacteriën', 'protisten'], 'Kaart 2 · de helft zelf', 'Twee rijken staan er al. Zet de andere drie bij het goede organisme. Eén naam hoort er niet bij.', ('organisme',), False),
        (rijk + ['geslachtsnaam', 'soortnaam'], 'Kaart 3 · helemaal zelf', 'Zet bij elk organisme zijn rijk. Benoem onderaan ook de twee delen van de wetenschappelijke naam van de mens. Twee namen horen er niet bij.', ('organisme', 'rijk'), True),
    ]):
        plek = {n: P13[n] for n in (rijk + (['geslachtsnaam', 'soortnaam'] if naam else []))}
        o = labelschema(lambda naam=naam: T.rijken(naam), plek, open_, f'13-laag{k+1}', titel, opdr, afl, breed=700, hoog=520 if naam else 420, vakbreed=150)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG13[v['naam']]
        lagen.append(o)
    return {
        'id': '1-3', 'code': '1.3', 'blok': 1, 'blokTitel': 'Wat is leven?', 'titel': 'Ordenen: soorten en rijken',
        'intro': 'Wat is een soort, waarom een wetenschappelijke naam, en in welke rijken delen biologen het leven in?',
        'film': {'href': 'films/basis/1-3-soorten-en-rijken.html', 'titel': 'Ordenen: soorten en rijken', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Organismen aan het werk', 'href': 'films/onderbouw/32a/9-organismen-aan-het-werk/index.html', 'tekst': 'Gist in het deeg en bacteriën in yoghurt: wat doen schimmels en bacteriën voor ons?'}],
        'begrippen': ['soort', 'vruchtbare nakomelingen', 'wetenschappelijke naam', 'rijk', 'schimmel'],
        'ophalen': [
            {'vraag': 'Een kikkermannetje en een kikkervrouwtje lijken precies op elkaar. Toch krijgen ze samen nooit jongen. Wat zegt dat?', 'goed': 0, 'opties': [
                {'t': 'Ze horen bij twee verschillende soorten', 'uitleg': 'Goed. Alleen organismen die samen vruchtbare jongen krijgen, zijn één soort. Hoe ze eruitzien, beslist dat niet.'},
                {'t': 'Ze horen bij één soort: ze lijken op elkaar', 'uitleg': 'Uiterlijk beslist niet welke soort het is. Een chihuahua en een Duitse herder lijken niet op elkaar en zijn toch één soort.'},
                {'t': 'Dat zegt niets over de soort', 'uitleg': 'Het zegt juist veel: alleen organismen die samen vruchtbare jongen krijgen, zijn één soort.'}]},
            {'vraag': 'Waarom heeft elke soort een wetenschappelijke naam?', 'goed': 2, 'opties': [
                {'t': 'Omdat gewone namen vaak te lang zijn', 'uitleg': 'Het gaat niet om de lengte. Merel, blackbird en Amsel: drie talen, drie namen, één soort.'},
                {'t': 'Omdat alleen biologen hem mogen gebruiken', 'uitleg': 'Iedereen mag hem gebruiken. Het is juist een naam voor de hele wereld.'},
                {'t': 'Omdat hij overal ter wereld hetzelfde is', 'uitleg': 'Goed. In elk land en elke taal betekent Homo sapiens hetzelfde: de mens.'}]},
            {'vraag': 'Bij welk rijk hoort gist, waarmee je brood bakt?', 'goed': 1, 'opties': [
                {'t': 'Bij de planten', 'uitleg': 'Gist heeft geen bladgroen en maakt geen voedsel met licht.'},
                {'t': 'Bij de schimmels', 'uitleg': 'Goed. Gist, schimmel op brood en paddenstoelen horen allemaal bij de schimmels.'},
                {'t': 'Bij de bacteriën', 'uitleg': 'Gist is ook klein, maar het is een schimmel.'}]},
            {'vraag': 'Een pantoffeldiertje zwemt rond. Bij welk rijk hoort het?', 'goed': 2, 'opties': [
                {'t': 'Bij de dieren: het zwemt', 'uitleg': 'Bewegen is geen goede sorteerregel. Een pantoffeldiertje is één cel en geen dier.'},
                {'t': 'Bij de bacteriën: één cel', 'uitleg': 'Het is wel één cel, maar veel groter dan een bacterie.'},
                {'t': 'Bij de protisten: één cel', 'uitleg': 'Goed. Eén cel, en veel groter dan een bacterie.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een paard en een ezel kunnen samen een jong krijgen: een muilezel. Een muilezel kan zelf geen jongen krijgen. Horen het paard en de ezel bij dezelfde soort?',
            'zinsstarters': ['Bij één soort …', 'Een muilezel …', 'Het paard en de ezel …'],
            'oefening': {'id': '13-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': OPDR1,
                         'begrippen': [{'naam': 'soort', 'varianten': ['soort', 'soorten']},
                                       {'naam': 'vruchtbaar', 'varianten': ['vruchtba', 'onvruchtba']},
                                       {'naam': 'jongen', 'varianten': ['jong', 'nakomeling']}],
                         'checklist': ['Ik zeg wanneer organismen bij één soort horen.', 'Ik zeg wat ik weet over de muilezel.', 'Ik geef antwoord op de vraag, met een reden.'],
                         'model': ['Organismen horen bij één soort als ze samen jongen krijgen die zelf ook weer jongen kunnen krijgen: vruchtbare nakomelingen.',
                                   'Een paard en een ezel krijgen samen wel een jong, maar die muilezel kan zelf geen jongen krijgen. Hij is niet vruchtbaar.',
                                   'Dus horen het paard en de ezel niet bij dezelfde soort: het zijn twee soorten. Extra: ze lijken wel veel op elkaar, en hebben dezelfde geslachtsnaam: Equus.']}},
    }


# ------------------------------------------------------------------ blokkaart 1
KNOPEN1 = {'kenmerken van leven': (170, 70), 'organisme': (570, 70), 'ecosysteem': (880, 70),
           'weefsel': (190, 250), 'orgaan': (570, 250), 'populatie': (880, 250),
           'cel': (190, 430), 'soort': (880, 420),
           'rijk': (520, 570), 'wetenschappelijke naam': (858, 570)}
LINKS1 = [  # werkwoorden passen alleen op hun eigen pijl (controleur 10 dec 2026)
          ('organisme', 'kenmerken van leven', 'heeft alle zes', 0.5, 'Een organisme heeft alle zes de kenmerken van leven.'),
          ('orgaan', 'organisme', 'is een deel van', 0.5, 'Een orgaan is een deel van een organisme.'),
          ('orgaan', 'weefsel', 'bestaat uit verschillende', 0.5, 'Een orgaan bestaat uit verschillende weefsels.'),
          ('weefsel', 'cel', 'is een groep gelijke', 0.5, 'Een weefsel is een groep gelijke cellen.'),
          ('populatie', 'ecosysteem', 'leeft met andere populaties in een', 0.5, 'Een populatie leeft met andere populaties in een ecosysteem (met water, bodem en licht).'),
          ('populatie', 'soort', 'bevat maar één', 0.5, 'Een populatie bevat maar één soort.'),
          ('rijk', 'soort', 'bevat heel veel', 0.5, 'Een rijk bevat heel veel soorten.'),
          ('soort', 'wetenschappelijke naam', 'heeft een', 0.5, 'Een soort heeft een wetenschappelijke naam.')]


def blok1():
    lagen = []
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([6], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de begrippen van blok 1 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Eén past er niet.', ('groeit',)),
        ([0, 3, 4, 7], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: een orgaan is een deel van een organisme. Eén werkwoord past nergens.', ('groeit',)),
        (list(range(len(LINKS1))), 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('groeit', 'eet')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN=KNOPEN1, LINKS=LINKS1, rand=True)
        svg = svg.replace('bk-pijl', f'bk-pijl-1{k}')
        o = {'id': f'b1-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1040, 'hoog': 620, 'vakbreed': 150, 'vakjes': vak}
        if afl:
            o['afleiders'] = list(afl)
        lagen.append(o)
    return {'id': 'blok-1', 'blok': 1, 'titel': 'Blokkaart Wat is leven?',
            'intro': 'De kernbegrippen van blok 1 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: orgaan → is een deel van → organisme.',
            'voorbeeld': 'orgaan → is een deel van → organisme',
            'bouwstenen': ['1-1', '1-2', '1-3'], 'lagen': lagen}



# ------------------------------------------------------------------ 4.1 Fotosynthese
P41 = {'lichtenergie': (480, 40), 'koolstofdioxide': (530, 300), 'water': (470, 400), 'zuurstof': (95, 245), 'glucose': (535, 112)}
UITLEG41 = {'lichtenergie': 'de energie uit (zon)licht; daarmee doet de plant fotosynthese',
            'koolstofdioxide': 'gas uit de lucht; gaat het blad in',
            'water': 'uit de grond; via de wortels en de stengel naar het blad',
            'zuurstof': 'komt vrij bij fotosynthese en gaat het blad uit',
            'glucose': 'wordt in het blad gemaakt; voedsel voor de hele plant'}


def b41():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['glucose'], 'Kaart 1 · bijna alles gegeven', 'Deze plant doet aan fotosynthese. Vier namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('aarde',)),
        (['koolstofdioxide', 'zuurstof'], 'Kaart 2 · de helft zelf', 'Twee namen ontbreken: wat gaat het blad in, en wat komt eruit? Eén naam hoort er niet bij.', ('aarde',)),
        (list(P41), 'Kaart 3 · helemaal zelf', 'Zet bij elk symbool de naam van de stof of de energie. Twee namen horen er niet bij.', ('aarde', 'stengel')),
    ]):
        o = labelschema(T.plant_fotosynthese, P41, open_, f'41-laag{k+1}', titel, opdr, afl, vakbreed=170)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG41[v['naam']]
        lagen.append(o)
    return {
        'id': '4-1', 'code': '4.1', 'blok': 4, 'blokTitel': 'Energie', 'titel': 'Fotosynthese',
        'intro': 'Een plant eet niet. Waar haalt hij dan zijn voedsel vandaan?',
        'film': {'href': 'films/basis/4-1-fotosynthese.html', 'titel': 'Fotosynthese', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Hoe een plant in leven blijft', 'href': 'films/onderbouw/32a/8-hoe-een-plant-in-leven-blijft/index.html', 'tekst': 'Een langere film: hoe wordt een zonnebloempit in één zomer een plant van twee meter? Kijk hem na het raadsel.'}],
        'terugblik': {'titel': 'Eerst even terug: blok 2 en 3', 'tekst': 'Drie vragen uit blok 2 en 3. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 2.2, 3.1 en 3.2.',
                      'vragen': [
            {'vraag': 'Wat is een molecuul? (3.1)', 'goed': 1, 'opties': [
                {'t': 'Een los atoom, maar dan wat groter', 'uitleg': 'Een atoom is het kleinste bouwsteentje. Een molecuul bestaat uit meerdere atomen.'},
                {'t': 'Een groepje atomen dat aan elkaar vastzit', 'uitleg': 'Goed. Een watermolecuul is bijvoorbeeld één zuurstofatoom met twee waterstofatomen.'},
                {'t': 'Een heel klein levend deeltje in je cel', 'uitleg': 'Een molecuul leeft niet: het is een stof. Pas een cel leeft.'}]},
            {'vraag': 'Wat is glucose? (3.2)', 'goed': 2, 'opties': [
                {'t': 'Een groot molecuul: bouwstof voor spieren', 'uitleg': 'Glucose is juist een klein molecuul. Bouwstof voor je spieren zijn vooral eiwitten.'},
                {'t': 'Geen stof, maar de energie in je eten', 'uitleg': 'Glucose is wel een stof: een molecuul. Je cellen halen er energie uit.'},
                {'t': 'Een kleine suiker: brandstof voor je cellen', 'uitleg': 'Goed. Zetmeel is een lange keten van glucose.'}]},
            {'vraag': 'Wat vangt een bladgroenkorrel? (2.2)', 'goed': 0, 'opties': [
                {'t': 'Licht van de zon', 'uitleg': 'Goed. In deze bouwsteen zie je wat de plant met dat licht doet.'},
                {'t': 'Water uit de grond', 'uitleg': 'Water komt via de wortels binnen. Een bladgroenkorrel vangt licht.'},
                {'t': 'Zuurstof uit de lucht', 'uitleg': 'Een bladgroenkorrel vangt licht. In deze bouwsteen zie je wat de plant daarmee doet.'}]}]},
        'begrippen': ['fotosynthese', 'lichtenergie', 'koolstofdioxide', 'glucose', 'zuurstof', 'bladgroenkorrel'],
        'ophalen': [
            {'vraag': 'Een boom wordt in vijf jaar veel zwaarder. Waar komt dat gewicht vooral vandaan?', 'goed': 1, 'opties': [
                {'t': 'Uit de aarde waar hij in staat', 'uitleg': 'De aarde werd bijna niet lichter. De boom haalt er bijna geen gewicht uit.'},
                {'t': 'Uit koolstofdioxide en water', 'uitleg': 'Goed. Daar maakt de boom glucose van, en daarmee groeit hij.'},
                {'t': 'Uit het zonlicht dat hij vangt', 'uitleg': 'Licht levert de energie, maar licht weegt niets.'}]},
            {'vraag': 'Welke stoffen gebruikt een plant bij fotosynthese?', 'goed': 0, 'opties': [
                {'t': 'Koolstofdioxide en water', 'uitleg': 'Goed. Met lichtenergie maakt hij daar glucose van.'},
                {'t': 'Glucose en zuurstof', 'uitleg': 'Andersom: die komen eruit.'},
                {'t': 'Zuurstof en water', 'uitleg': 'Water klopt, maar zuurstof komt juist vrij. Het andere gas is koolstofdioxide.'}]},
            {'vraag': 'Waar in een plant gebeurt de meeste fotosynthese?', 'goed': 2, 'opties': [
                {'t': 'In de wortels in de grond', 'uitleg': 'Wortels zitten in het donker. Ze nemen water op, maar doen bijna geen fotosynthese.'},
                {'t': 'In de hele plant evenveel', 'uitleg': 'Fotosynthese gebeurt vooral waar licht komt en bladgroenkorrels zitten.'},
                {'t': 'In de bladeren van de plant', 'uitleg': 'Goed. In de bladgroenkorrels van de bladcellen.'}]},
            {'vraag': 'Wat doet een plant met de glucose die hij maakt?', 'goed': 1, 'opties': [
                {'t': 'Hij geeft het af aan de lucht', 'uitleg': 'Wat de plant afgeeft, is zuurstof. De glucose houdt hij zelf.'},
                {'t': 'Hij groeit ervan en leeft ervan', 'uitleg': 'Goed. Glucose is bouwstof en brandstof. Van glucose maakt de plant grotere stoffen om te groeien. In je boek heet dat maken van grote stoffen uit kleine assimilatie; verbranding (4.2) heet dissimilatie. Samen horen ze bij de stofwisseling (1.1).'},
                {'t': 'Hij maakt er zuurstof voor ons van', 'uitleg': 'De zuurstof komt vrij bij het maken van glucose. Dat de plant het voor ons doet, klopt niet.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een kamerplant staat een maand in een donkere kast. Hij krijgt genoeg water en de potgrond is goed. Toch wordt hij slap en geel. Blijft hij in de kast, dan gaat hij dood. Waarom?',
            'zinsstarters': ['In de kast …', 'Daardoor …', 'Water en potgrond …'],
            'oefening': {'id': '41-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'licht', 'varianten': ['licht', 'lichtenergie', 'donker']},
                                       {'naam': 'fotosynthese', 'varianten': ['fotosynthese']},
                                       {'naam': 'glucose', 'varianten': ['glucose', 'suiker', 'voedsel']}],
                         'checklist': ['Ik zeg wat er in de kast ontbreekt.', 'Ik leg uit wat de plant daardoor niet meer kan maken.', 'Ik zeg waarom water en potgrond niet genoeg zijn.'],
                         'model': ['In de donkere kast krijgt de plant geen licht. Zonder lichtenergie kan hij geen fotosynthese doen.',
                                   'Dan maakt hij geen glucose meer. Glucose is zijn voedsel: zijn brandstof en zijn bouwstof.',
                                   'Water en potgrond helpen niet: zonder licht maakt de plant daar geen glucose van. Zonder voedsel wordt hij slap en geel, en gaat hij dood.',
                                   'Extra: in het begin leeft de plant nog op de glucose die hij eerder had gemaakt en opgeslagen. Als die op is, gaat het mis.']}},
    }


# ------------------------------------------------------------------ 4.3 Voeding en vertering
P43 = {'mond': (175, 92), 'slokdarm': (175, 165), 'maag': (545, 225), 'dunne darm': (110, 330), 'dikke darm': (555, 420)}
UITLEG43 = {'mond': 'hier kauw je het eten in stukjes; speeksel begint de vertering',
            'slokdarm': 'brengt de hap naar de maag',
            'maag': 'kneedt en mengt; het maagsap begint met de eiwitten',
            'dunne darm': 'hier gaat de vertering verder en worden de voedingsstoffen opgenomen in je bloed',
            'dikke darm': 'neemt vooral water op'}


def b43():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['maag'], 'Kaart 1 · bijna alles gegeven', 'Dit is je spijsverteringskanaal: de weg van je eten. Vier organen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('speeksel',)),
        (['slokdarm', 'dunne darm'], 'Kaart 2 · de helft zelf', 'Twee namen ontbreken. Volg de weg van het eten van boven naar beneden. Eén naam hoort er niet bij.', ('speeksel',)),
        (list(P43), 'Kaart 3 · helemaal zelf', 'Zet de namen van de organen op de goede plek. Twee namen horen er niet bij.', ('speeksel', 'bloed')),
    ]):
        o = labelschema(T.spijsvertering, P43, open_, f'43-laag{k+1}', titel, opdr, afl, hoog=520, vakbreed=160)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG43[v['naam']]
        lagen.append(o)
    return {
        'id': '4-3', 'code': '4.3', 'blok': 4, 'blokTitel': 'Energie', 'titel': 'Voeding en vertering',
        'intro': 'Hoe komt een boterham in je cellen terecht?',
        'film': {'href': 'films/basis/4-3-voeding-en-vertering.html', 'titel': 'Voeding en vertering', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Vertering', 'href': 'films/onderbouw/32a/3-vertering/index.html', 'tekst': 'Een langere film: je slikt een appelpit door. Waarom komt de pit heel terug en de appel niet?'},
                 {'titel': 'De reis door je buik (havo 4 / vwo 4)', 'href': 'films/voeding/2-de-reis-door-je-buik.html', 'tekst': 'Van mond tot anus, met maagzuur en gal. Kijk hem pas na het raadsel: hij gaat verder op de vraag zonder maag.'}],
        'begrippen': ['vertering', 'spijsverteringskanaal', 'enzym', 'opname', 'dunne darm'],
        'ophalen': [
            {'vraag': 'Waarom moet je eten verteerd worden?', 'goed': 0, 'opties': [
                {'t': 'Alleen kleine deeltjes gaan je bloed in', 'uitleg': 'Goed. Grote stukken en grote moleculen passen niet door de darmwand.'},
                {'t': 'Anders past al het eten niet in je maag', 'uitleg': 'Je maag kan flink uitrekken. Vertering is nodig omdat alleen kleine deeltjes je bloed in kunnen.'},
                {'t': 'Dan proef je de smaak van je eten beter', 'uitleg': 'Vertering gaat niet om smaak. Alleen kleine deeltjes kunnen je bloed in.'}]},
            {'vraag': 'Wat doen de enzymen in je verteringssappen?', 'goed': 2, 'opties': [
                {'t': 'Ze kauwen het eten in kleine stukjes', 'uitleg': 'Kauwen doe je met je tanden. Enzymen werken op moleculen.'},
                {'t': 'Ze brengen het eten naar je maag toe', 'uitleg': 'Dat doet je slokdarm. Enzymen knippen moleculen.'},
                {'t': 'Ze knippen grote moleculen in kleine', 'uitleg': 'Goed. Een enzym is een eiwit dat een reactie versnelt. Bij de vertering knippen enzymen grote moleculen in kleine, bijvoorbeeld zetmeel in kleinere suikers.'}]},
            {'vraag': 'Welke volgorde klopt voor de weg van je eten?', 'goed': 1, 'opties': [
                {'t': 'Mond, maag, slokdarm, dikke darm, dunne darm', 'uitleg': 'Na de mond komt eerst de slokdarm, en de dunne darm komt vóór de dikke darm.'},
                {'t': 'Mond, slokdarm, maag, dunne darm, dikke darm', 'uitleg': 'Goed.'},
                {'t': 'Mond, slokdarm, dunne darm, maag, dikke darm', 'uitleg': 'De maag komt direct na de slokdarm, vóór de dunne darm.'}]},
            {'vraag': 'Wat neemt je dikke darm vooral op?', 'goed': 2, 'opties': [
                {'t': 'Glucose uit de brij', 'uitleg': 'De voedingsstoffen zijn dan al bijna allemaal opgenomen, in de dunne darm.'},
                {'t': 'Eiwit uit de brij', 'uitleg': 'Eiwit is dan al klein geknipt en opgenomen, in de dunne darm.'},
                {'t': 'Water uit de brij', 'uitleg': 'Goed. De voedingsstoffen zijn dan al bijna allemaal opgenomen.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Sommige mensen hebben door een ziekte geen maag meer. Ze eten gewoon, wel vaker kleine porties. Mist iemand het grootste deel van de dunne darm, dan lukt dat vaak niet: dan is voeding via een infuus nodig. (1) Waarom gaat het wel zonder maag? (2) Waarom bijna niet zonder dunne darm?',
            'zinsstarters': ['(1) In de maag …', '(2) In de dunne darm …', 'Zonder dunne darm …'],
            'oefening': {'id': '43-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'opname', 'varianten': ['opgenomen', 'opname', 'opneem', 'in je bloed', 'bloed']},
                                       {'naam': 'vertering', 'varianten': ['verter', 'enzym', 'klein']},
                                       {'naam': 'voedingsstoffen', 'varianten': ['voedingsstof', 'glucose', 'moleculen']}],
                         'checklist': ['Ik zeg wat de maag doet, en dat het daarna nog verder gaat.', 'Ik zeg wat er in de dunne darm gebeurt.', 'Ik leg uit waarom je zonder dunne darm te weinig voedingsstoffen binnenkrijgt.'],
                         'model': ['(1) De maag kneedt en mengt het eten en begint met de vertering van eiwitten. Maar de vertering gaat daarna in de dunne darm verder. Zonder maag kan de dunne darm dat werk dus grotendeels nog doen.',
                                   'In de dunne darm worden de voedingsstoffen klein gemaakt en opgenomen in je bloed. Daar gebeurt bijna alle opname.',
                                   '(2) Zonder (het grootste deel van) de dunne darm komen de voedingsstoffen dus niet in je bloed, en niet bij je cellen. Daarom is dan voeding via een infuus nodig: die gaat direct in het bloed.']}},
    }


# ------------------------------------------------------------------ 4.2 Verbranding in je cellen
P42 = {'glucose': (85, 82), 'zuurstof': (440, 30), 'koolstofdioxide': (392, 422), 'water': (88, 382),
       'energie': (552, 104), 'mitochondrium': (168, 228)}
UITLEG42 = {'glucose': 'de brandstof: een suiker uit je eten; gaat de cel in',
            'zuurstof': 'nodig voor de verbranding; komt via je longen en je bloed',
            'koolstofdioxide': 'komt uit de verbranding; gaat met je bloed naar je longen en je ademt het uit',
            'water': 'komt ook uit de verbranding',
            'energie': 'komt vrij bij de verbranding; de cel gebruikt die om te werken (een deel is warmte)',
            'mitochondrium': 'hier gebeurt de verbranding'}


def b42():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['koolstofdioxide'], 'Kaart 1 · bijna alles gegeven', 'Een spiercel verbrandt glucose. Vijf namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('longen',)),
        (['zuurstof', 'water', 'mitochondrium'], 'Kaart 2 · de helft zelf', 'Drie namen ontbreken. Wat gaat de cel in, wat komt eruit, en waar gebeurt het? Eén naam hoort er niet bij.', ('longen',)),
        (list(P42), 'Kaart 3 · helemaal zelf', 'Zet alle zes de namen op de goede plek. Twee namen horen er niet bij.', ('longen', 'vlammen')),
    ]):
        o = labelschema(T.spiercel_verbranding, P42, open_, f'42-laag{k+1}', titel, opdr, afl, vakbreed=170)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG42[v['naam']]
        lagen.append(o)
    return {
        'id': '4-2', 'code': '4.2', 'blok': 4, 'blokTitel': 'Energie', 'titel': 'Verbranding in je cellen',
        'intro': 'Waar haalt je lichaam energie uit je eten, en waarom hijg je na een sprint?',
        'film': {'href': 'films/basis/4-2-verbranding-in-je-cellen.html', 'titel': 'Verbranding in je cellen', 'duur': '± 3½ min'},
        'meer': [{'titel': 'Alles op adem', 'href': 'films/stofwisseling/2-alles-op-adem.html', 'tekst': 'Een langere film voor havo en vwo: waarom houd je een sprint zo kort vol, en een duurloop zo lang? Kijk hem na het raadsel.'}],
        'begrippen': ['verbranding', 'dissimilatie', 'mitochondrium', 'glucose', 'zuurstof', 'koolstofdioxide', 'energie'],
        'ophalen': [
            {'vraag': 'In welk deel van een cel gebeurt de verbranding?', 'goed': 1, 'opties': [
                {'t': 'In de celkern', 'uitleg': 'In de celkern liggen de instructies. De verbranding gebeurt in de mitochondriën.'},
                {'t': 'In de mitochondriën', 'uitleg': 'Goed. Een spiercel heeft er heel veel, want spieren gebruiken veel energie.'},
                {'t': 'In het celmembraan', 'uitleg': 'Het celmembraan laat glucose en zuurstof door. De verbranding zelf gebeurt in de mitochondriën.'}]},
            {'vraag': 'Wanneer verbrandt een plant glucose?', 'goed': 2, 'opties': [
                {'t': "Alleen 's nachts, in het donker", 'uitleg': 'Ook overdag. Alleen de fotosynthese stopt in het donker; de verbranding gaat altijd door.'},
                {'t': 'Nooit: hij doet alleen fotosynthese', 'uitleg': 'Een plant heeft ook energie nodig om te groeien. Ook zijn cellen hebben mitochondriën.'},
                {'t': 'Dag en nacht, net als jij', 'uitleg': "Goed. Overdag doet hij daarnaast fotosynthese; 's nachts gaat alleen de verbranding door."}]},
            {'vraag': 'Je rent de trap op. Waarom ga je sneller ademen?', 'goed': 0, 'opties': [
                {'t': 'Je spieren verbranden meer en hebben meer zuurstof nodig', 'uitleg': 'Goed. Ze maken ook meer koolstofdioxide, en dat adem je uit.'},
                {'t': 'Je longen hebben meer zuurstof nodig om te verbranden', 'uitleg': 'De verbranding gebeurt niet in je longen, maar in je cellen. In je longen komt de zuurstof alleen binnen.'},
                {'t': 'Je spieren maken bij het rennen zelf zuurstof aan', 'uitleg': 'Je spieren maken geen zuurstof: ze gebruiken het. Daarom hebben ze bij het rennen meer nodig.'}]},
            {'vraag': 'Waar komt de energie vandaan die je cellen gebruiken?', 'goed': 2, 'opties': [
                {'t': 'Je cellen maken de energie zelf', 'uitleg': 'Je cellen maken geen energie. Die zat al in de glucose; bij de verbranding komt ze vrij.'},
                {'t': 'Uit de zuurstof die je bij elke ademhaling inademt', 'uitleg': 'Zuurstof is nodig voor de verbranding, maar de energie zat in de glucose.'},
                {'t': 'Uit de glucose: daar zat de energie al in', 'uitleg': 'Goed. Bij de verbranding komt die energie vrij. Een deel is warmte.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Wie afvalt, raakt vet kwijt. Maar waar blijft dat vet? Onderzoekers rekenden het uit: het meeste vet verlaat je lichaam als je uitademt. Hoe kan dat?',
            'zinsstarters': ['In je cellen …', 'Daarbij …', 'Via je bloed …'],
            'oefening': {'id': '42-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op',
                         'opdracht': 'Schrijf twee of drie zinnen. Gebruik de begrippen hieronder. Klik daarna op Bekijk je uitleg en vergelijk met het voorbeeld.',
                         'begrippen': [{'naam': 'verbranding', 'varianten': ['verbrand', 'verbranding', 'dissimilatie']},
                                       {'naam': 'koolstofdioxide', 'varianten': ['koolstofdioxide', 'CO2', 'co₂', 'koolzuur']},
                                       {'naam': 'uitademen', 'varianten': ['uitadem', 'adem', 'longen']}],
                         'checklist': ['Ik zeg wat er in je cellen met vet gebeurt.', 'Ik noem wat er bij de verbranding ontstaat.', 'Ik leg uit hoe dat je lichaam via je mond verlaat.'],
                         'model': ['Je cellen verbranden niet alleen glucose, maar ook vet. Dat gebeurt met zuurstof, in de mitochondriën.',
                                   'Bij de verbranding wordt het vet afgebroken tot koolstofdioxide en water. Daarbij komt energie vrij.',
                                   'Het koolstofdioxide gaat met je bloed naar je longen. Daar adem je het uit. Zo verlaat het meeste van het vet je lichaam via je mond.',
                                   'Extra: onderzoekers berekenden dat ongeveer 84 procent als koolstofdioxide wordt uitgeademd. De rest wordt water, dat je kwijtraakt via plas, zweet en adem.']}},
    }


# ------------------------------------------------------------------ blokkaart 4
KNOPEN4 = {  # vlak 1200 × 620
    'zonlicht': (150, 60), 'fotosynthese': (600, 60), 'zuurstof': (1050, 60),
    'koolstofdioxide': (150, 225), 'glucose': (600, 225),
    'voedsel': (150, 395), 'vertering': (600, 395), 'verbranding': (1050, 395),
    'dunne darm': (150, 560), 'bloed': (600, 560), 'energie': (1050, 560),
}
LINKS4 = [  # werkwoorden die maar op één plek passen (controle als zwakke leerling, 10 dec 2026)
    ('zonlicht', 'fotosynthese', 'levert licht voor'),
    ('zuurstof', 'fotosynthese', 'komt vrij bij'),
    ('koolstofdioxide', 'fotosynthese', 'is samen met water nodig voor', 0.45),
    ('fotosynthese', 'glucose', 'maakt'),
    ('glucose', 'voedsel', 'zit in', 0.45),
    ('voedsel', 'vertering', 'wordt klein gemaakt door'),
    ('vertering', 'dunne darm', 'gebeurt vooral in', 0.4),
    ('bloed', 'dunne darm', 'neemt voedingsstoffen op uit'),
    ('glucose', 'verbranding', 'is brandstof voor', 0.42),
    ('zuurstof', 'verbranding', 'wordt ingeademd voor', 0.3),
    ('bloed', 'verbranding', 'brengt glucose en zuurstof voor de', 0.58),
    ('verbranding', 'energie', 'levert'),
]


def blok4():
    lagen = []
    alle = list(range(len(LINKS4)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([11], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de begrippen van blok 4 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Eén past er niet.', ('ademt uit',)),
        ([0, 1, 5, 7, 9, 11], 'Laag 2 · de helft zelf', 'Bij zes pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: fotosynthese maakt glucose. Eén werkwoord past nergens.', ('ademt uit',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('ademt uit', 'groeit van')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN4, LINKS4, rand=True)
        o = {'id': f'b4-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1200, 'hoog': 620, 'vakbreed': 150, 'vakjes': vak}
        if afl:
            o['afleiders'] = list(afl)
        lagen.append(o)
    return {'id': 'blok-4', 'blok': 4, 'titel': 'Blokkaart Energie',
            'intro': 'De kernbegrippen van blok 4 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: fotosynthese → maakt → glucose. Volg de kaart van het zonlicht tot de energie in je cellen.',
            'voorbeeld': 'fotosynthese → maakt → glucose', 'bouwstenen': ['4-1', '4-2', '4-3'], 'lagen': lagen}

# ------------------------------------------------------------------ blokkaart 3
KNOPEN3 = {  # naam: (x, y) in een vlak van 1240 × 660
    'aminozuur': (110, 60), 'atoom': (450, 60), 'molecuul': (790, 60), 'diffusie': (1130, 60),
    'eiwit': (110, 240), 'zetmeel': (450, 240), 'glucose': (790, 240), 'concentratie': (1130, 240),
    'vet': (110, 420), 'energie': (450, 420), 'water': (790, 420), 'osmose': (1130, 420),
    'celmembraan': (790, 600),
}
LINKS3 = [  # (van, naar, werkwoord[, plek 0..1]); werkwoorden uniek en elk bij één soort verband
    ('molecuul', 'atoom', 'bestaat uit'),
    ('glucose', 'molecuul', 'is een klein'),
    ('glucose', 'zetmeel', 'is een ringetje in'),
    ('aminozuur', 'eiwit', 'is een kraal in'),
    ('vet', 'energie', 'bevat per gram veel'),
    ('glucose', 'water', 'lost op in'),
    ('diffusie', 'concentratie', 'gaat van hoge naar lage'),
    ('osmose', 'water', 'verplaatst'),
    ('water', 'celmembraan', 'gaat makkelijk door'),
]


def blok3():
    lagen = []
    alle = list(range(len(LINKS3)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([4], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de begrippen van blok 3 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Eén past er niet.', ('verdwijnt',)),
        ([2, 3, 5, 8], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: een molecuul bestaat uit atomen. Eén werkwoord past nergens.', ('verdwijnt',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('verdwijnt', 'smelt')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN=KNOPEN3, LINKS=LINKS3, rand=True)
        svg = svg.replace('bk-pijl', f'bk-pijl-3{k}')
        o = {'id': f'b3-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
             'breed': 1240, 'hoog': 660, 'vakbreed': 150, 'vakjes': vak}
        if afl:
            o['afleiders'] = list(afl)
        lagen.append(o)
    return {'id': 'blok-3', 'blok': 3, 'titel': 'Blokkaart Stoffen van het leven', 'voorbeeld': 'molecuul → bestaat uit → atoom',
            'intro': 'De kernbegrippen van blok 3 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: molecuul → bestaat uit → atoom.',
            'bouwstenen': ['3-1', '3-2', '3-3'], 'lagen': lagen}


if __name__ == '__main__':
    import blok5, blok6, blok7  # blok 5, 6 en 7 staan in een eigen bestand (blok5.py …)
    for d in (b11(), b12(), b13(), blok1(), b21(), b22(), b23(), blok2(), b31(), b32(), rouleer(b33()), blok3(), b41(), b42(), b43(), blok4(), rouleer(b81()), rouleer(b82()), rouleer(b83()), blok8(), *blok5.alles(), *blok6.alles(), *blok7.alles(), *_experts()):
        p = os.path.join(UIT, d['id'] + '.json')
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(p)
