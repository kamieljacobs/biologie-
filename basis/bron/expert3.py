"""Expertpagina blok 3 Stoffen van het leven (basis/expert.html?b=3).

Nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 3: daar stonden suikerklontje in thee, kampvuur,
boterham met kaas, ontbijt met boter en ei, zonnebloempit/aardappel als voorraad, ranja in water, zout in glazen,
komkommer met zout, rozijn in water, plantje in zeewater, sla):
1. een ei koken: atomen blijven, de keten blijft, de vorm van het eiwit gaat kapot (brug naar enzymen, 'Alles versneld');
2. een pantoffeldiertje in de sloot: zuurstof door diffusie, water door osmose, en de kloppende vacuole
   (brug naar 'Diffusie en osmose' uit het thema Cellen: actief transport).
   Het pantoffeldiertje kwam in blok 1 voor als voorbeeld van een eencellige; hier gaat het om iets anders (osmose).
Mini-proefje: aardappelstaafjes in kraanwater en in zout water (staat niet in de opdrachten van 3.3; daar komkommer,
rozijn en een zeeplantje). In de themafilm Diffusie en osmose staat een examenvraag met aardappelstaafjes in
suikeroplossingen: dit proefje is daar een voorproefje van.
"""
from tekeningen import GEG

LIJN = 'fill:none;stroke:var(--oe-lijn);stroke-width:2.2'
CEL = '#8FB7C9'
KERN = '#9C7FC0'
VAC = '#6FA8DC'


def _t(x, y, s, anchor='middle', size=16):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="{GEG.replace("17px", f"{size}px")}">{s}</text>'


def pantoffeldiertje():
    """Een pantoffeldiertje (± 0,2 mm lang, ± 4 keer zo lang als breed) in slootwater, van bovenaf.
    Trilhaartjes rondom, grote celkern, twee kloppende vacuoles met toevoerkanaaltjes (stervorm),
    een paar mitochondriën. Geen pijlen: de richting van zuurstof en water is de vraag. 640 × 330."""
    import math
    s = ''
    cx, cy, rx, ry = 320, 150, 230, 62
    # omtrek: pantoffelvorm (voorkant iets smaller, achterkant ronder), uit punten
    pts = []
    for i in range(120):
        a = 2 * math.pi * i / 120
        x = cx + rx * math.cos(a)
        bre = ry * (0.82 + 0.18 * math.cos(a))  # links (voorkant) iets smaller dan rechts
        y = cy + bre * math.sin(a) + (8 * math.sin(2 * a) if math.sin(a) > 0 else 0)
        pts.append((x, y))
    d = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + ' Z'
    # trilhaartjes
    for i in range(0, 120, 2):
        x, y = pts[i]; x2, y2 = pts[(i + 1) % 120]
        nx, ny = (y2 - y), -(x2 - x); l = math.hypot(nx, ny) or 1
        nx, ny = nx / l, ny / l
        s += f'<path d="M{x:.1f},{y:.1f} l{nx * 11:.1f},{ny * 11:.1f}" style="fill:none;stroke:{CEL};stroke-width:1.3;opacity:.85"/>'
    s += f'<path d="{d}" style="fill:rgba(143,183,201,.16);stroke:{CEL};stroke-width:2.6"/>'
    # celkern (boonvormig)
    s += f'<path d="M282,{cy - 26} C312,{cy - 40} 360,{cy - 34} 366,{cy - 10} C370,{cy + 8} 346,{cy + 4} 322,{cy - 2} C300,{cy - 6} 270,{cy - 6} 282,{cy - 26} Z" style="fill:rgba(156,127,192,.25);stroke:{KERN};stroke-width:2.2"/>'
    # kloppende vacuoles met toevoerkanaaltjes
    for vx in (178, 460):
        vy = cy - 18
        for k in range(8):
            a = 2 * math.pi * k / 8
            s += f'<path d="M{vx + 10 * math.cos(a):.1f},{vy + 10 * math.sin(a):.1f} L{vx + 30 * math.cos(a):.1f},{vy + 22 * math.sin(a):.1f}" style="fill:none;stroke:{VAC};stroke-width:2;stroke-linecap:round"/>'
        s += f'<circle cx="{vx}" cy="{vy}" r="10" style="fill:rgba(111,168,220,.35);stroke:{VAC};stroke-width:2"/>'
    # mitochondriën: kleine boontjes
    for (mx, my, r) in ((240, 168, 20), (400, 172, -15), (520, 150, 30), (130, 150, -25), (330, 190, 5), (250, 130, 40)):
        s += f'<ellipse cx="{mx}" cy="{my}" rx="9" ry="4.5" transform="rotate({r} {mx} {my})" style="fill:rgba(224,122,95,.30);stroke:#E07A5F;stroke-width:1.5"/>'

    def lab(tx, ty, px, py, tekst, anchor):
        return (f'<path d="M{tx + (6 if anchor == "start" else -6 if anchor == "end" else 0)},{ty - 18 if ty > py else ty + 4} L{px},{py}" '
                f'style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2;opacity:.6"/>' + _t(tx, ty, tekst, anchor, 15))
    s += lab(178, 268, 178, 132, 'kloppende vacuole', 'middle')
    s += lab(330, 34, 324, 112, 'celkern', 'middle')
    s += lab(470, 268, 520, 156, 'mitochondrium', 'middle')
    s += lab(560, 46, 520, 104, 'celmembraan met trilhaartjes', 'end')
    s += _t(40, 30, 'slootwater', 'start', 15)
    # schaalstreep: hele dier ± 0,2 mm
    s += f'<path d="M90,305 H550" style="{LIJN}"/><path d="M90,297 V313 M550,297 V313" style="{LIJN}"/>'
    s += _t(320, 296, '± 0,2 mm', size=14)
    return s


def data():
    return {
        'id': 'expert-3', 'blok': 3, 'titel': 'Expert · Stoffen van het leven',
        'intro': 'Je gebruikt atomen, moleculen, eiwitten, diffusie en osmose in nieuwe situaties: een gekookt ei en een eencellig organisme in de sloot. En je doet een proefje met aardappel.',
        'opdrachten': [
            {'id': 'e3-1', 'titel': 'Een ei koken', 'sub': 'Wat verandert er in een ei als je het kookt?',
             # bron vakinhoud: eiwit (ovalbumine e.a.) denatureert bij verhitten: de vouwing gaat los, de keten (volgorde
             #   aminozuren) blijft heel; opengevouwen ketens klonteren aan elkaar (aggregatie), daardoor wit en stevig;
             #   in de keuken niet terug te draaien. Zelfde uitleg in de themafilm 'Alles versneld' (scène: verhitten tot
             #   80 °C, denatureren, afkoelen: ketens klonteren). Eiwit van een ei is ± 90 % water (Voeding 1 / 3.2: 'dat wit is vooral water').
             'context': ['Je kookt een ei. Het eiwit is eerst helder en vloeibaar. Na tien minuten is het wit en stevig. Laat je het ei afkoelen, dan blijft het wit.',
                         'Het eiwit van een ei is vooral water, met heel veel eiwitmoleculen erin. Door de hitte vouwen die eiwitmoleculen open. De open ketens raken in de war en plakken aan elkaar vast.'],
             'oefeningen': [
                 {'id': 'e3-1a', 'soort': 'puzzel', 'titel': 'Wat is er veranderd?',
                  'opdracht': 'Denk aan wat je weet over atomen, moleculen en eiwitten. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Zijn er bij het koken atomen uit de eiwitmoleculen verdwenen?',
                       'velden': [{'label': 'kies', 'opties': ['nee, het zijn nog dezelfde atomen', 'ja, de hitte heeft ze opgebrand', 'ja, een deel is in water veranderd'], 'antwoord': 'nee, het zijn nog dezelfde atomen'}],
                       'uitleg': 'Atomen verdwijnen niet. Ze zitten nog in dezelfde ketens; alleen de vorm is anders.'},
                      {'vraag': 'Wat is er met de keten van aminozuren gebeurd?',
                       'velden': [{'label': 'kies', 'opties': ['hij is opengevouwen, de kralen zitten nog vast', 'hij is in losse kralen geknipt, want hitte breekt hem', 'hij is in glucose veranderd, want het ei werd wit'], 'antwoord': 'hij is opengevouwen, de kralen zitten nog vast'}],
                       'uitleg': 'De kralen (aminozuren) zitten nog in dezelfde volgorde aan elkaar. Alleen de vouwing is weg. Knippen in losse aminozuren doen enzymen, bij de vertering.'},
                      {'vraag': 'Een eiwit doet zijn werk dankzij zijn vorm. Wat betekent dat voor een eiwit dat open is gevouwen?',
                       'velden': [{'label': 'kies', 'opties': ['het werkt juist sneller, door de warmte', 'het kan zijn werk niet meer goed doen', 'het werkt nog hetzelfde, de keten is heel'], 'antwoord': 'het kan zijn werk niet meer goed doen'}],
                       'uitleg': 'De vorm is de sleutel. Zonder zijn eigen vorm werkt een eiwit niet meer. Dat geldt ook voor de eiwitten die in je cellen het werk doen.'}]},
                 {'id': 'e3-1b', 'soort': 'uitleg', 'titel': 'Leg het uit: suiker terug, ei niet',
                  'opdracht': 'Los je suiker op in water en laat je het water verdampen, dan krijg je de suiker terug. Een gekookt ei wordt nooit meer helder. Leg uit wat het verschil is. Schrijf twee of drie zinnen.',
                  'zinsstarters': ['Bij de suiker …', 'Bij het ei …', 'Het verschil …'],
                  'begrippen': [
                      {'naam': 'suiker in water', 'varianten': ['suikermolecuul', 'suikermoleculen', 'losse moleculen', 'losse deeltjes', 'opgelost', 'lost op', 'oplossen', 'tussen de watermoleculen', 'uit elkaar', 'liggen los', 'los tussen', 'lost', 'blijven heel', 'blijft heel', 'moleculen heel']},
                      {'naam': 'keten', 'varianten': ['keten', 'aminozuur', 'aminozuren', 'kralen', 'eiwitmolecuul', 'eiwitmoleculen']},
                      {'naam': 'vorm', 'varianten': ['vorm', 'opengevouwen', 'open gevouwen', 'vouwen open', 'vouwt open', 'gevouwen', 'in de war', 'plakken', 'aan elkaar vast', 'vastgeplakt', 'klonter']}],
                  'checklist': ['Ik zeg wat er met de suiker gebeurt in water.', 'Ik zeg wat er met de eiwitmoleculen gebeurt bij het koken.', 'Ik leg uit waarom het ene terug kan en het andere niet.'],
                  'model': ['Bij de suiker blijven de moleculen heel. Ze liggen alleen los tussen de watermoleculen. Verdampt het water, dan gaan de suikermoleculen weer bij elkaar liggen: je hebt je suiker terug.',
                            'Bij het ei verandert er wel iets aan de moleculen. De ketens van aminozuren vouwen open, raken in de war en plakken aan elkaar vast.',
                            'Die ketens vinden hun oude vorm niet meer terug, ook niet als het ei afkoelt. Daarom blijft het eiwit wit en stevig. De atomen zijn nog allemaal hetzelfde.']}],
             'brug': {'titel': 'Alles versneld', 'href': 'films/stofwisseling/1-alles-versneld.html',
                      'tekst': 'Eiwitten die als enzym werken: waarom hun vorm alles is, en wat hitte met ze doet.'}},
            {'id': 'e3-2', 'titel': 'Een pantoffeldiertje in de sloot', 'sub': 'Hoe krijgt één cel zonder longen zuurstof, en waarom knapt hij niet?',
             # bron: pantoffeldiertje (Paramecium caudatum) ± 0,17–0,3 mm lang; zoetwater-eencellige zonder celwand; zuurstof
             #   door diffusie via het celmembraan; kloppende (contractiele) vacuole pompt water naar buiten, dat kost energie.
             #   Stock, Grønlien, Allen & Naitoh (2002) J Exp Biol 205: 'How external osmolarity affects the activity of the
             #   contractile vacuole complex ... in Paramecium multimicronucleatum': in sterk hypotoon water pompt de vacuole
             #   meer, in minder hypotoon water minder, in isotoon/hypertoon water valt hij stil (R_CVC → 0).
             'context': ['In slootwater leeft het pantoffeldiertje (geen dier, maar een protist). Het is één cel van ongeveer 0,2 millimeter. Het heeft geen longen, geen kieuwen en geen celwand. Alles gaat door zijn celmembraan. Zuurstof kan daar makkelijk door, net als water.',
                         'In de cel zitten veel meer opgeloste stoffen dan in het slootwater. De mitochondriën gebruiken steeds zuurstof. En de cel heeft een kloppende vacuole: een blaasje dat zich vult met water en dat naar buiten pompt.'],
             'svg': pantoffeldiertje(), 'breed': 640, 'hoog': 330,
             'alt': 'Een pantoffeldiertje van bovenaf: een langwerpige cel met trilhaartjes, een celkern, mitochondriën en twee kloppende vacuoles in de vorm van een sterretje. Schaalstreep: ongeveer 0,2 millimeter.',
             'oefeningen': [
                 {'id': 'e3-2a', 'soort': 'puzzel', 'titel': 'Zuurstof erin',
                  'opdracht': 'Hoe komt het pantoffeldiertje aan zuurstof? Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Waar is de concentratie zuurstof het hoogst?',
                       'velden': [{'label': 'kies', 'opties': ['in het slootwater buiten de cel', 'in de cel, bij de mitochondriën', 'binnen en buiten de cel even hoog'], 'antwoord': 'in het slootwater buiten de cel'}],
                       'uitleg': 'De mitochondriën gebruiken steeds zuurstof. Daardoor blijft de concentratie in de cel lager dan buiten.'},
                      {'vraag': 'Hoe komt de zuurstof de cel in?',
                       'velden': [{'label': 'kies', 'opties': ['door osmose, met het water mee', 'de cel zuigt hem naar binnen', 'door diffusie, van hoog naar laag'], 'antwoord': 'door diffusie, van hoog naar laag'}],
                       'uitleg': 'Zuurstofmoleculen botsen kriskras en gaan vanzelf van hoge naar lage concentratie: diffusie. Osmose gaat alleen over water.'},
                      {'vraag': 'Bij de ranja stopt het verspreiden als het glas overal even oranje is. Waarom stopt het bij de zuurstof niet?',
                       'velden': [{'label': 'kies', 'opties': ['de cel gebruikt de zuurstof steeds op', 'de zuurstof zoekt de mitochondriën op', 'het membraan trekt de zuurstof aan'], 'antwoord': 'de cel gebruikt de zuurstof steeds op'}],
                       'uitleg': 'Binnen blijft de concentratie laag. Zo gaan er steeds meer zuurstofmoleculen naar binnen dan naar buiten. Niets zoekt of trekt: het gaat vanzelf.'}]},
                 {'id': 'e3-2b', 'soort': 'puzzel', 'titel': 'Water erin',
                  'opdracht': 'Nu het water. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Waar is de concentratie opgeloste stof het hoogst?',
                       'velden': [{'label': 'kies', 'opties': ['in het slootwater', 'binnen en buiten even hoog', 'in de cel'], 'antwoord': 'in de cel'}],
                       'uitleg': 'In de cel zitten veel meer opgeloste stoffen dan in het slootwater.'},
                      {'vraag': 'Welke kant gaat het water vooral op?',
                       'velden': [{'label': 'kies', 'opties': ['de cel in', 'de cel uit', 'nergens heen'], 'antwoord': 'de cel in'}],
                       'uitleg': 'Water gaat naar de kant met de meeste opgeloste stof: de cel in. Dat is osmose.'},
                      {'vraag': 'Wat zou er gebeuren als de kloppende vacuole stopt met pompen?',
                       'velden': [{'label': 'kies', 'opties': ['de cel krimpt en wordt slap', 'de cel zwelt op en kan knappen', 'er gebeurt niets, er is evenwicht'], 'antwoord': 'de cel zwelt op en kan knappen'}],
                       'uitleg': 'Er blijft water binnenkomen. Er is geen celwand die de cel heel houdt, net als bij een dierlijke cel in gewoon water.'}]},
                 {'id': 'e3-2c', 'soort': 'uitleg', 'titel': 'Leg het uit: in zouter water',
                  'opdracht': 'Een pantoffeldiertje komt in water dat iets zouter is dan slootwater, maar nog minder zout dan zijn cel. Klopt de kloppende vacuole dan sneller, langzamer of even snel? Leg uit waarom. Schrijf twee of drie zinnen.',
                  'zinsstarters': ['In het zoutere water …', 'Het water …', 'De kloppende vacuole …'],
                  'begrippen': [
                      {'naam': 'binnen en buiten', 'varianten': ['verschil', 'concentratie', 'minder zout dan', 'opgeloste stof']},
                      {'naam': 'water naar binnen', 'varianten': ['osmose', 'minder water', 'water de cel in', 'water in de cel', 'water naar binnen', 'neemt water op', 'water komt binnen', 'water erin']},
                      {'naam': 'werk van de vacuole', 'varianten': ['langzamer', 'minder vaak', 'minder snel', 'minder hard', 'minder pompen', 'minder weg', 'trager', 'klopt minder']}],
                  'checklist': ['Ik vergelijk de concentratie in de cel en in het water.', 'Ik zeg wat er met het water gebeurt.', 'Ik zeg wat de vacuole doet, met een reden.'],
                  'model': ['In de cel is de concentratie opgeloste stof nog steeds hoger dan buiten. Maar in het zoutere water is het verschil tussen binnen en buiten kleiner.',
                            'Daardoor gaat er door osmose minder water de cel in.',
                            'De kloppende vacuole hoeft dan minder water weg te pompen: hij klopt langzamer. Is het water buiten even zout als de cel, dan stopt hij zelfs.',
                            'Extra: dat pompen kost de cel energie. In zoet water is de vacuole dus de hele dag aan het werk.']}],
             'brug': {'titel': 'Diffusie en osmose', 'href': 'films/cellen/diffusie-osmose/index.html',
                      'tekst': 'Waarom osmose eigenlijk werkt, en hoe een cel met energie stoffen naar binnen of buiten pompt.'}}],
        'proefje': {
            'id': 'p3', 'titel': 'Slappe en stevige aardappel',
            'doel': 'Je ziet en voelt wat osmose doet met de cellen van een aardappel.',
            # bron: klassieke osmoseproef met aardappelstaafjes (o.a. RSC/Nuffield 'Osmosis in potato strips'): in sterk zout water
            #   verliezen de staafjes water (lichter, buigzaam), in kraanwater nemen ze iets water op (iets zwaarder, stevig).
            #   Zichtbaar na ± 30–60 min; een nacht geeft een groter verschil.
            'spullen': ['een grote aardappel', 'een schilmesje en een snijplank', 'twee glazen', 'kraanwater', 'keukenzout (twee eetlepels)', 'keukenpapier', 'een keukenweegschaal (als je die hebt)', 'pen en papier'],
            'veilig': ['Snijd op een snijplank en van je vingers af. Vraag hulp als het snijden lastig gaat.', 'Eet de aardappel niet op. Gooi alles na afloop weg.'],
            'voorspel': 'Drie staafjes liggen een uur in kraanwater, drie in zout water. Welke worden slap en welke blijven stevig? Waarom denk je dat?',
            'stappen': ['Schil de aardappel. Snijd zes staafjes die zo gelijk mogelijk zijn: ongeveer 1 cm dik en 6 cm lang.',
                        'Doe in elk glas een half glas kraanwater. Los in één glas twee eetlepels zout op. Schrijf op een briefje bij elk glas wat erin zit.',
                        'Buig één staafje heel voorzichtig: zo voelt het aan het begin. Heb je een weegschaal? Weeg dan drie staafjes samen, en de andere drie ook. Schrijf het op.',
                        'Leg drie staafjes in het kraanwater en drie in het zoute water. Ze moeten helemaal onder water liggen.',
                        'Wacht minstens een uur. Een nacht mag ook: dan zie je het verschil nog beter.',
                        'Haal de staafjes eruit en dep ze droog met keukenpapier. Weeg ze weer, per glas samen.',
                        'Buig een staafje uit elk glas. Schrijf op wat je ziet en voelt.'],
            'oefeningen': [
                {'id': 'p3a', 'soort': 'puzzel', 'titel': 'Wat zag je?',
                 'opdracht': 'Kies wat je zag. Deed je de proef niet? Kies dan wat je verwacht.',
                 'stappen': [
                     {'vraag': 'Welke staafjes waren na een uur slap en buigzaam?',
                      'velden': [{'label': 'kies', 'opties': ['die uit het zoute water', 'die uit het kraanwater', 'ze waren allemaal even slap'], 'antwoord': 'die uit het zoute water'}],
                      'uitleg': 'In zout water worden de staafjes slap. Je kunt ze bijna dubbelvouwen.'},
                     {'vraag': 'Wat gebeurde er met het gewicht van de staafjes uit het zoute water?',
                      'velden': [{'label': 'kies', 'opties': ['ze werden zwaarder', 'ze werden lichter', 'ze bleven even zwaar'], 'antwoord': 'ze werden lichter'}],
                      'uitleg': 'Ze verloren water. Daardoor werden ze lichter.'},
                     {'vraag': 'En de staafjes uit het kraanwater?',
                      'velden': [{'label': 'kies', 'opties': ['ze werden slap en een beetje lichter', 'ze losten langzaam een beetje op', 'ze bleven stevig en werden iets zwaarder'], 'antwoord': 'ze bleven stevig en werden iets zwaarder'}],
                      'uitleg': 'Ze namen een beetje water op. Ze bleven stevig, of werden nog steviger. Ze werden iets zwaarder, of bleven op jouw weegschaal even zwaar.'}]},
                {'id': 'p3b', 'soort': 'uitleg', 'titel': 'Leg het uit: slap of stevig',
                 'opdracht': 'Leg uit waarom de staafjes in het zoute water slap werden, en die in het kraanwater stevig bleven. Ging het bij jou anders? Schrijf dan ook op wat er anders was, en wat de reden kan zijn.',
                 'zinsstarters': ['In het glas met zout …', 'In het glas kraanwater …', 'Door het membraan …'],
                 'begrippen': [
                     {'naam': 'binnen en buiten de cellen', 'varianten': ['concentratie', 'meer zout', 'veel zout', 'opgeloste stof', 'minder opgeloste']},
                     {'naam': 'wat erdoor kan', 'varianten': ['halfdoorlatend', 'laat water door', 'zout niet', 'zout kan er niet', 'zout bijna niet', 'water kan erdoor', 'water gaat erdoor', 'alleen water']},
                     {'naam': 'beweging van het water', 'varianten': ['osmose', 'water de cel uit', 'water uit de cel', 'water naar buiten', 'verliezen water', 'verliest water', 'verloren water', 'water de cel in', 'water in de cel', 'nemen water op', 'neemt water op', 'water naar binnen']}],
                 'checklist': ['Ik vergelijk de concentratie in de cellen en in het water, bij allebei de glazen.', 'Ik zeg wat er door het membraan gaat en wat niet.', 'Ik leg uit waarom het ene staafje slap werd en het andere stevig bleef.'],
                 'model': ['In het zoute water is de concentratie opgeloste stof hoger dan in de aardappelcellen. In kraanwater is hij juist lager dan in de cellen.',
                           'De celmembranen laten water door, maar zout bijna niet. Water gaat naar de kant met de meeste opgeloste stof: osmose.',
                           'In het zoute water verliezen de cellen water: de vacuoles krimpen en het staafje wordt slap en lichter. In kraanwater nemen de cellen water op. De celwand houdt ze heel, dus het staafje blijft stevig.',
                           'Ging het bij jou anders? Misschien zat er te weinig zout in, was een uur te kort, of lagen de staafjes niet helemaal onder water.']}]},
    }
