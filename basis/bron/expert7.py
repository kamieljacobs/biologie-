"""Expertpagina blok 7 Samenleven (basis/expert.html?b=7).

Nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 7: daar stonden de poel in het park met kikker,
reiger, riet en kroos, het gekapte bos, de glazen bol, het netje met herfstblad, algen-kikkervisje-waterkever, de
vinken van Daphne Major, groene/bruine kevers, sneeuwhazen en het antibioticum):
1. een sloot naast een bemest weiland: kroosdek, dode waterplanten, zuurstofgebrek, dode vissen
   (biotisch/abiotisch, producent, reducent, kringloop van mineralen);
2. olifanten zonder slagtanden in Gorongosa (Mozambique) na de burgeroorlog (variatie, selectie, de mens als
   selectiefactor).
Mini-proefje: brood in twee dichte zakjes, kamertemperatuur (donker kastje) tegen koelkast: schimmel als reducent.
"""
from tekeningen import GEG, TEAL, KORAAL, grafiek_svg

GROEN = '#7DB35A'
OKER = '#C9A35C'
WATER = 'rgba(91,164,201,.18)'


def _t(x, y, s, anchor='middle', size=19):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="{GEG.replace("17px", f"{size}px")}">{s}</text>'


def sloot():
    """Doorsnede van een sloot naast een weiland, met een dicht kroosdek. 640 × 360. Geen zon (zou het antwoord voorzeggen)."""
    s = ''
    # grond: weiland links hoog, sloot in het midden, overkant rechts
    s += ('<path d="M0,150 H230 Q262,152 280,190 L318,300 Q330,318 360,318 H430 Q456,318 468,296 L510,190 Q524,156 560,150 H640 V360 H0 Z" '
          'style="fill:rgba(140,100,60,.18);stroke:#8A6A40;stroke-width:2.2"/>')
    # water
    s += f'<path d="M268,170 H522 L510,190 L468,296 Q456,318 430,318 H360 Q330,318 318,300 L280,190 Z" style="fill:{WATER};stroke:none"/>'
    s += f'<path d="M268,170 H522" style="fill:none;stroke:{TEAL};stroke-width:2"/>'
    # kroosdek: dichte rij kleine blaadjes op het water
    for k in range(34):
        x = 272 + k * 7.4
        s += f'<ellipse cx="{x:.1f}" cy="168" rx="4.6" ry="2.6" style="fill:rgba(125,179,90,.75);stroke:{GROEN};stroke-width:1"/>'
    # gras op het weiland
    for x in range(14, 236, 16):
        s += f'<path d="M{x},150 l-4,-14 M{x},150 l3,-16 M{x},150 l8,-11" style="fill:none;stroke:{GROEN};stroke-width:1.8"/>'
    for x in range(566, 636, 16):
        s += f'<path d="M{x},150 l-4,-14 M{x},150 l3,-16 M{x},150 l8,-11" style="fill:none;stroke:{GROEN};stroke-width:1.8"/>'
    # mestkorrels / plakjes mest op het gras
    for x in (60, 130, 196):
        s += f'<ellipse cx="{x}" cy="146" rx="14" ry="5" style="fill:rgba(120,90,50,.55);stroke:#6E5230;stroke-width:1.4"/>'
    # waterplant onder water, slap en bruin
    s += f'<path d="M372,316 Q366,270 380,236 Q388,220 382,204" style="fill:none;stroke:{OKER};stroke-width:3"/>'
    s += f'<path d="M378,270 q16,-6 22,4 M374,250 q-16,-4 -20,8" style="fill:none;stroke:{OKER};stroke-width:2.4"/>'
    s += f'<path d="M430,316 Q440,280 428,250" style="fill:none;stroke:{OKER};stroke-width:3"/>'
    # dode vis (± 15 cm) met de buik boven, net onder het kroos aan het oppervlak (gespiegeld: rugvin wijst omlaag)
    s += '<g transform="translate(468,184) scale(1,-1)">'
    s += '<path d="M-8,-9 L0,-17 L8,-9" style="fill:rgba(180,190,200,.35);stroke:var(--oe-lijn);stroke-width:1.6"/>'
    s += '<path d="M-26,0 Q-6,-12 16,0 Q-6,12 -26,0 Z M16,0 L28,-9 L28,9 Z" style="fill:rgba(180,190,200,.35);stroke:var(--oe-lijn);stroke-width:1.8"/>'
    s += '<path d="M-22,2 Q-6,10 12,2" style="fill:rgba(235,238,242,.55);stroke:none"/>'
    s += '<path d="M-17,-3 l4,4 M-13,-3 l-4,4" style="stroke:var(--oe-lijn);stroke-width:1.4"/></g>'
    # labels
    s += _t(110, 110, 'weiland met mest')
    s += _t(395, 118, 'kroos op het water')
    s += '<path d="M395,126 V158" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2;opacity:.6"/>'
    s += _t(486, 150, 'sloot', size=18)
    s += _t(240, 290, 'waterplant', 'end', 17)
    s += '<path d="M244,285 L366,270" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2;opacity:.6"/>'
    s += _t(320, 352, 'niet op schaal', size=15)
    return '<g transform="translate(0,-80)">' + s + '</g>'


def olifanten_grafiek():
    """Staafdiagram: deel van de vrouwtjes olifanten zonder slagtanden in Gorongosa, vóór en na de oorlog."""
    # bron: Campbell-Staton et al. 2021, Science 374:483 (via Princeton-nieuwsbericht 1 nov 2021): 18,5 % vóór, 50,9 % na de oorlog
    import re
    x0, y0, w, h = 120, 30, 440, 270
    staven = [('vóór de oorlog', 18.5), ('na de oorlog', 50.9)]
    s = grafiek_svg(None, 0, 1, 1, 0, 60, 10, 'vrouwtjes olifanten in Gorongosa', 'zonder slagtanden (%)',
                    staven=staven, x0=x0, y0=y0, w=w, h=h)
    # rasterlijnen per 10 zichtbaar maken (class 'zacht' heeft buiten de oefenblokken geen lijnkleur)
    s = s.replace('class="zacht" style="stroke-width:1"', 'style="stroke:var(--oe-lijn,#3A4658);stroke-width:1;opacity:.28"')
    # tekst zonder fill (getallen, staaflabels) meekleuren met licht/donker
    tekstkleur = 'fill:var(--oe-tekst,#1B2433);stroke:none'
    s = re.sub(r'<text([^>]*?) style="(?![^"]*fill)([^"]*)"', lambda m: f'<text{m.group(1)} style="{tekstkleur};{m.group(2)}"', s)
    s = re.sub(r'<text((?:(?!style=)[^>])*)>', lambda m: f'<text{m.group(1)} style="{tekstkleur};font-size:19px">', s)
    # geen waarde boven de staven: in e7-2a lezen de leerlingen die zelf af
    return s


def _stap(vraag, opties, antwoord, uitleg, tip=None):
    d = {'vraag': vraag, 'velden': [{'label': 'kies', 'opties': list(opties), 'antwoord': antwoord}], 'uitleg': uitleg}
    if tip:
        d['tip'] = tip
    return d


def data():
    return {
        'id': 'expert-7', 'blok': 7, 'titel': 'Expert · Samenleven',
        'intro': 'Je past ecosysteem, kringloop en selectie toe op twee nieuwe situaties: een sloot naast een weiland en olifanten in Afrika. Met een mini-proefje om thuis te doen.',
        'opdrachten': [
            {'id': 'e7-1', 'titel': 'Dode vissen in de sloot', 'sub': 'Hoe kan mest op een weiland vissen in de sloot ernaast doden?',
             # bron: vermesting van sloten (mineralen → kroosdek → geen licht → afsterven → afbraak verbruikt zuurstof): standaardstof ecologie,
             # ook de startvraag van films/ecologie/7-stikstof-gaat-rond ('Waarom wordt een sloot naast een weiland groen?')
             'context': ['Naast een weiland ligt een sloot. In het voorjaar rijdt de boer mest uit over het gras. In mest zitten veel mineralen, zoals stikstof.',
                         'Na een paar regenbuien ligt er op de sloot een dikke laag kroos: kleine groene plantjes die op het water drijven. De waterplanten onder water worden bruin en slap. Een paar weken later drijven er dode vissen.'],
             'svg': sloot(), 'breed': 640, 'hoog': 285,
             'alt': 'Doorsnede van een weiland met mest en een sloot ernaast. Op het water een dichte laag kroos, onder water slappe bruine waterplanten en een dode vis die met de buik boven aan het oppervlak drijft.',
             'oefeningen': [
                 {'id': 'e7-1a', 'soort': 'puzzel', 'titel': 'Van mest naar kroos',
                  'opdracht': 'Volg wat er gebeurt, stap voor stap.',
                  'stappen': [
                      _stap('De mineralen uit de mest: wat voor factor zijn ze voor de planten in de sloot?', ('een biotische factor', 'een abiotische factor', 'geen factor, ze horen er niet bij'), 'een abiotische factor',
                            'Mineralen leven niet: een abiotische factor. Ze spoelen met de regen de sloot in.'),
                      _stap('Waarom groeit het kroos ineens zo hard?', ('het eet de mest op, want het is een consument', 'het krijgt meer mineralen, want die spoelen erin', 'het krijgt meer zuurstof, want mest maakt zuurstof'), 'het krijgt meer mineralen, want die spoelen erin',
                            'Kroos is een producent: het maakt zijn voedsel zelf met licht. Uit het water haalt het water en mineralen. Meer mineralen: veel snellere groei.'),
                      _stap('Waarom worden de waterplanten onder het kroos bruin en slap?', ('het kroos eet ze op', 'de mest is giftig voor ze', 'er komt bijna geen licht meer bij'), 'er komt bijna geen licht meer bij',
                            'Het kroos ligt als een dek op het water. Daaronder is het donker. Zonder licht geen fotosynthese: de waterplanten gaan dood.')]},
                 {'id': 'e7-1b', 'soort': 'puzzel', 'titel': 'Waar blijft de zuurstof?',
                  'opdracht': 'Vissen halen zuurstof uit het water. Waterplanten onder water maken die zuurstof.',
                  'stappen': [
                      _stap('Wie breekt de dode waterplanten af?', ('bacteriën en schimmels: reducenten', 'het kroos: een producent', 'de vissen: consumenten'), 'bacteriën en schimmels: reducenten',
                            'Reducenten breken dode resten af tot mineralen en koolstofdioxide.'),
                      _stap('Bacteriën die afbreken, gebruiken zuurstof. Er is veel dood materiaal. Wat gebeurt er met de zuurstof in het water?', ('die neemt toe', 'die neemt af', 'die blijft gelijk'), 'die neemt af',
                            'Veel dode planten = veel afbraak = veel zuurstof verbruikt. En de waterplanten die zuurstof maakten, zijn dood.'),
                      _stap('Bij het afbreken komen weer mineralen vrij. Wat doen die?', ('ze verdwijnen uit de sloot', 'ze worden weer zuurstof', 'ze laten het kroos nog harder groeien'), 'ze laten het kroos nog harder groeien',
                            'De mineralen gaan rond: van dood blad terug naar een producent. Hier maakt dat het probleem nog groter.')]},
                 {'id': 'e7-1c', 'soort': 'uitleg', 'titel': 'Leg het uit',
                  'opdracht': 'Leg uit waarom er na een paar weken dode vissen in de sloot liggen. Begin bij de mest op het weiland en eindig bij de vissen.',
                  'zinsstarters': ['De mest …', 'Het kroos …', 'Onder water …'],
                  'begrippen': [{'naam': 'begin bij de boer', 'varianten': ['mest', 'mineraal', 'mineralen', 'stikstof', 'bemest']},
                                {'naam': 'onder het kroos', 'varianten': ['licht', 'donker', 'zonlicht', 'fotosynthese']},
                                {'naam': 'wie opruimt', 'varianten': ['reducent', 'bacterie', 'bacterien', 'schimmel', 'afbreken', 'afgebroken', 'afbraak', 'rotten', 'verrotten']},
                                {'naam': 'wat vissen nodig hebben', 'varianten': ['zuurstof', 'stikken', 'adem']}],
                  'checklist': ['Ik begin bij de mest en eindig bij de vissen.', 'Ik leg uit waarom de waterplanten doodgaan.', 'Ik noem wie de dode planten afbreekt en wat dat met het water doet.'],
                  'model': ['De mest bevat veel mineralen. Met de regen spoelen ze de sloot in. Het kroos is een producent en groeit daardoor heel hard.',
                            'Het kroos ligt als een dek op het water. Daaronder komt bijna geen licht. De waterplanten kunnen geen fotosynthese meer doen en gaan dood. Ze maken dus ook geen zuurstof meer.',
                            'Bacteriën en schimmels (reducenten) breken de dode planten af. Daarbij gebruiken ze veel zuurstof. Er blijft te weinig zuurstof over voor de vissen, en ze stikken.']}],
             'brug': {'titel': 'Stikstof gaat rond', 'href': 'films/ecologie/7-stikstof-gaat-rond.html',
                      'tekst': 'Hoe stikstof rondgaat tussen lucht, bodem, planten en dieren, en waarom een sloot naast een weiland groen wordt.'}},

            {'id': 'e7-2', 'titel': 'Olifanten zonder slagtanden', 'sub': 'Hoe een oorlog een olifantenpopulatie veranderde.',
             # bron: Campbell-Staton et al. 2021 (Science), via Princeton-nieuws 1 nov 2021 en NPR 22 okt 2021:
             # Gorongosa (Mozambique), burgeroorlog 1977–1992, > 2500 → ± 200 olifanten (± 90 % gedood voor ivoor),
             # vrouwtjes zonder slagtanden 18,5 % vóór → 50,9 % na de oorlog; tandloosheid heeft een genetische basis
             'context': ['In Mozambique ligt het natuurpark Gorongosa. Van 1977 tot 1992 was er oorlog. Strijders schoten heel veel olifanten dood, om het ivoor van hun slagtanden te verkopen. Van ruim 2500 olifanten bleven er ongeveer 200 over.',
                         'Sommige olifanten krijgen van nature geen slagtanden. Dat zit in hun DNA. Onderzoekers telden de vrouwtjes vóór en na de oorlog.'],
             'svg': olifanten_grafiek(), 'breed': 640, 'hoog': 390,
             'alt': 'Staafdiagram: vóór de oorlog had 18,5 procent van de vrouwtjes olifanten geen slagtanden, na de oorlog 50,9 procent.',
             'oefeningen': [
                 {'id': 'e7-2a', 'soort': 'puzzel', 'titel': 'Lees de grafiek',
                  'opdracht': 'Het staafdiagram laat zien welk deel van de vrouwtjes geen slagtanden had.',
                  'stappen': [
                      {'vraag': 'Hoeveel procent van de vrouwtjes had vóór de oorlog geen slagtanden?', 'velden': [{'label': '%', 'antwoord': 18.5, 'marge': 1.5}],
                       'uitleg': 'Ongeveer 18,5 %: bijna 1 op de 5.', 'tip': 'Lees af op de y-as, links, waar de staaf ophoudt.'},
                      {'vraag': 'En na de oorlog?', 'velden': [{'label': '%', 'antwoord': 51, 'marge': 2}],
                       'uitleg': 'Ongeveer 51 %: ongeveer de helft.'},
                      _stap('Wat is hier de variatie?', ('olifanten met en zonder slagtanden', 'jaren met en zonder oorlog', 'parken met en zonder strijders'), 'olifanten met en zonder slagtanden',
                            'Variatie = verschillen tussen individuen van één soort. Hier: wel of geen slagtanden.'),
                      _stap('Welke olifanten werden in de oorlog vaker doodgeschoten?', ('die zonder slagtanden, want die vielen meer op', 'die met slagtanden, want daar zat ivoor aan', 'allebei even vaak, want strijders keken niet'), 'die met slagtanden, want daar zat ivoor aan',
                            'De strijders wilden ivoor. Een olifant zonder slagtanden leverde niets op.')]},
                 {'id': 'e7-2b', 'soort': 'puzzel', 'titel': 'Klopt dit?',
                  'opdracht': 'Drie uitspraken over de olifanten van Gorongosa.',
                  'stappen': [
                      _stap('Een krant schrijft: "De olifanten lieten hun slagtanden weg, om niet te worden doodgeschoten." Klopt dat?', ('ja, want ze wilden overleven', 'nee, want olifanten veranderen nooit', 'nee, want die variatie was er al'), 'nee, want die variatie was er al',
                            'Vóór de oorlog had al bijna 1 op de 5 geen slagtanden. Een olifant kiest dat niet. Wie geen slagtanden had, overleefde vaker.'),
                      _stap('Wie "kiest" hier welke olifanten overleven?', ('de olifanten zelf', 'de strijders met hun geweren', 'het weer in die jaren'), 'de strijders met hun geweren',
                            'Hier selecteert de mens. Dat werkt net als natuurlijke selectie: wie beter past bij de omgeving (hier: zonder ivoor), overleeft vaker.'),
                      _stap('De oorlog is voorbij en er wordt veel minder gestroopt. Wat verwacht je over veel generaties?', ('dat het deel zonder slagtanden langzaam weer daalt', 'dat alle olifanten hun slagtanden verliezen', 'dat de slagtanden bij de olifanten terugkomen'), 'dat het deel zonder slagtanden langzaam weer daalt',
                            'Slagtanden zijn nuttig, bijvoorbeeld om te graven en schors van bomen te halen. Zonder stropers zijn ze geen nadeel meer. Wat het beste past, hangt af van de omgeving.')]},
                 {'id': 'e7-2c', 'soort': 'uitleg', 'titel': 'Leg het uit',
                  'opdracht': 'Leg uit hoe het kan dat na de oorlog veel meer vrouwtjes geen slagtanden hadden. Gebruik variatie en selectie.',
                  'zinsstarters': ['Vóór de oorlog …', 'In de oorlog …', 'Na de oorlog …'],
                  'begrippen': [{'naam': 'verschillen', 'varianten': ['variatie', 'verschil', 'van nature', 'waren er al', 'was er al', 'al voor de oorlog', 'in hun dna', 'in het dna']},
                                {'naam': 'wie overleefde', 'varianten': ['selectie', 'overleef', 'overleven', 'overleefden', 'bleven leven', 'bleven over', 'doodgeschoten', 'gedood']},
                                {'naam': 'de volgende generatie', 'varianten': ['jongen', 'jong', 'kalf', 'kalveren', 'nakomeling', 'nakomelingen', 'doorgeven', 'doorgegeven', 'erven', 'erfden', 'geërfd', 'volgende generatie', 'dochters']}],
                  'checklist': ['Ik zeg wat er al vóór de oorlog verschilde.', 'Ik leg uit welke olifanten vaker overleefden, en waarom.', 'Ik zeg wat er met de volgende generatie gebeurt.', 'Ik leg uit dat geen olifant zelf veranderde.'],
                  'model': ['Vóór de oorlog was er al variatie: bijna 1 op de 5 vrouwtjes had van nature geen slagtanden. Dat zit in hun DNA.',
                            'In de oorlog schoten strijders vooral olifanten met slagtanden dood, voor het ivoor. Olifanten zonder slagtanden overleefden vaker. Dat is selectie, hier door de mens.',
                            'De overlevers kregen jongen en gaven hun DNA door. Zo had na de oorlog ongeveer de helft van de vrouwtjes geen slagtanden. Geen olifant is veranderd: de populatie is veranderd.']}],
             'brug': {'titel': 'De mens als selectiefactor', 'href': 'films/evolutie/4-de-mens-als-selectiefactor.html',
                      'tekst': 'Meer voorbeelden waarin de mens bepaalt wie overleeft: van antibiotica tot fokken.'}},
        ],
        # bron proefje: schimmel op vochtig brood binnen ± 3–7 dagen bij kamertemperatuur; kou remt schimmelgroei maar doodt
        # schimmels niet (algemene voedselveiligheidsinformatie); sporen zitten overal in de lucht
        'proefje': {
            'id': 'p7', 'titel': 'Wie eet je brood op?',
            'doel': 'Je ontdekt hoe de temperatuur het werk van reducenten (schimmels) op brood verandert.',
            'spullen': ['2 sneetjes van hetzelfde brood (liefst van de bakker)', '2 diepvrieszakjes die goed dichtgaan', 'een theelepel en water', 'een stift', 'een koelkast en een kastje of doos', 'je telefoon voor foto\'s'],
            'veilig': ['Doe de zakjes goed dicht en maak ze daarna niet meer open.', 'Niet aan de schimmel ruiken en het brood niet eten.', 'Gooi de dichte zakjes na afloop weg in de vuilnisbak (niet bij het gft).', 'Heb je astma of last van schimmel? Laat iemand anders de zakjes vullen en weggooien.', 'Vraag thuis of je de koelkast een week mag gebruiken.'],
            'voorspel': 'In welk zakje zie je na een week de meeste schimmel: in het kastje of in de koelkast? Waarom denk je dat?',
            'stappen': ['Schrijf met de stift op het ene zakje "A kastje" en op het andere "B koelkast", met de datum.',
                        'Leg beide sneetjes een uur open op een bord in de keuken.',
                        'Druppel op elk sneetje één theelepel water. Het brood is dan vochtig, niet nat.',
                        'Doe elk sneetje in zijn zakje en sluit het goed.',
                        'Zet zakje A in een kastje of doos in huis. Daar is het donker, net als in de koelkast. Zet zakje B in de koelkast.',
                        'Kijk elke dag door het zakje heen en maak een foto. Schrijf op: geen, een beetje of veel schimmel.',
                        'Vergelijk na een week. Gooi de dichte zakjes daarna weg.'],
            'oefeningen': [
                {'id': 'p7a', 'soort': 'puzzel', 'titel': 'Wat zag je?',
                 'opdracht': 'Vergelijk je twee zakjes na een week.',
                 'stappen': [
                     _stap('In welk zakje zat na een week de meeste schimmel?', ('in zakje A, in het kastje', 'in zakje B, in de koelkast', 'in allebei evenveel'), 'in zakje A, in het kastje',
                           'Meestal zie je in het kastje na 3 tot 7 dagen groene, grijze of zwarte plekken. In de koelkast veel minder of nog niets.'),
                     _stap('Welke abiotische factor was anders tussen de twee zakjes?', ('het licht', 'de temperatuur', 'het water'), 'de temperatuur',
                           'Allebei donker en allebei evenveel water. Alleen de temperatuur verschilde: een eerlijke proef.'),
                     _stap('Wat is de schimmel in het ecosysteem?', ('een producent', 'een consument', 'een reducent'), 'een reducent',
                           'Schimmel breekt het brood af. Zo halen reducenten hun voedsel uit dode resten, net als bij blad op de bosgrond.'),
                     _stap('Waar kwam de schimmel vandaan?', ('van sporen uit de lucht', 'vanzelf uit het brood', 'uit het water van de kraan'), 'van sporen uit de lucht',
                           'Schimmelsporen zweven overal in de lucht. Ze landden op het brood toen het open lag. Schimmel ontstaat niet vanzelf.')]},
                {'id': 'p7b', 'soort': 'uitleg', 'titel': 'Leg je resultaat uit',
                 'opdracht': 'Leg uit waarom het brood in de koelkast minder schimmelde. Ging het bij jou anders? Schrijf dan ook op wat de reden kan zijn.',
                 'zinsstarters': ['De schimmel …', 'In de koelkast …', 'Bij mij …'],
                 'begrippen': [{'naam': 'wie het brood afbreekt', 'varianten': ['reducent', 'reducenten', 'afbreken', 'afbreekt', 'afgebroken', 'afbraak']},
                               {'naam': 'wat er anders was', 'varianten': ['temperatuur', 'koud', 'kou', 'kouder', 'warm', 'warmer', 'graden']},
                               {'naam': 'hoe snel', 'varianten': ['langzaam', 'langzamer', 'trager', 'minder snel', 'minder hard', 'sneller', 'groeit minder', 'groeien minder', 'groeide minder']}],
                 'checklist': ['Ik zeg welke rol de schimmel heeft.', 'Ik noem wat er anders was tussen de zakjes.', 'Ik leg uit wat dat met de schimmel doet.'],
                 'model': ['De schimmel is een reducent: hij breekt het brood af en haalt er zo zijn voedsel uit.',
                           'In de koelkast is het koud. Bij een lage temperatuur groeien schimmels veel langzamer. In het kastje is het warmer, dus daar groeide de schimmel sneller.',
                           'Kou doodt de schimmel niet, hij remt hem alleen. Daarom bewaar je eten in de koelkast. Ging het bij jou anders? Misschien zat er in het brood een middel tegen schimmel, was het brood te droog, of ging een zakje niet goed dicht.']}]},
    }
