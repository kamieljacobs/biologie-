"""Opdrachten blok 5 Je lichaam als systeem (5.1, 5.2, 5.3 en de blokkaart). Aangeroepen door maak.py.
Eigen bestand zodat de chats die tegelijk aan andere blokken werken maak.py niet in dezelfde regels wijzigen."""
from maak import geg, labelschema, blokkaart_svg, RAADSEL_OPDR
import tekeningen5 as T5

STELSELS = ['spijsverteringsstelsel', 'ademhalingsstelsel', 'bloedsomloop', 'uitscheidingsstelsel', 'zenuwstelsel', 'hormoonstelsel']

# ------------------------------------------------------------------ 5.1 De orgaanstelsels
P51 = {'hersenen': (95, 45), 'longen': (95, 150), 'lever': (95, 245), 'darmen': (95, 330),
       'hart': (545, 135), 'maag': (545, 225), 'nieren': (545, 300), 'blaas': (545, 385)}
UITLEG51 = {'hersenen': 'in je hoofd; sturen via je zenuwen (zenuwstelsel)',
            'longen': 'in je borst; zuurstof erin, koolstofdioxide eruit (ademhalingsstelsel)',
            'lever': 'rechts boven in je buik, onder je middenrif (spijsverteringsstelsel)',
            'darmen': 'rond je navel; nemen voedingsstoffen op (spijsverteringsstelsel)',
            'hart': 'midden in je borst, punt iets naar links; pompt bloed rond (bloedsomloop)',
            'maag': 'links boven in je buik, onder je ribben (spijsverteringsstelsel)',
            'nieren': 'achter in je buik; halen afval uit je bloed (uitscheidingsstelsel)',
            'blaas': 'onderin je buik; bewaart de urine (uitscheidingsstelsel)'}


def _lichaam():
    svg, ank = T5.lichaam(cx=320, top=14, s=1.0, stelsels=('spijs', 'adem', 'bloed', 'uitsch', 'zenuw'))
    return svg, ank


def b51():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['maag'], 'Kaart 1 · bijna alles gegeven', 'Je kijkt van voren naar het lichaam: links in het lichaam is rechts in de tekening. Zeven organen hebben al een naam. Sleep de goede naam naar het vakje. Twee namen horen er niet bij.', ('bloedvaten', 'spieren')),
        (['hart', 'lever', 'nieren', 'darmen'], 'Kaart 2 · de helft zelf', 'Vier namen staan er al. Zet de andere vier op de goede plek. Eén naam hoort er niet bij.', ('bloedvaten',)),
    ]):
        o = labelschema(_lichaam, P51, open_, f'51-laag{k+1}', titel, opdr, afl, breed=640, hoog=470, vakbreed=120)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG51[v['naam']]
        lagen.append(o)
    paren = [('maag', 'spijsverteringsstelsel', 'De maag maakt je eten kleiner. Hij hoort bij het spijsverteringsstelsel, met mond, darmen en lever. Het spijsverteringskanaal (4.3) is alleen de weg die je eten aflegt; het spijsverteringsstelsel is dat kanaal plus organen zoals de lever.'),
             ('longen', 'ademhalingsstelsel', 'In je longen gaat zuurstof je bloed in en koolstofdioxide eruit.'),
             ('nieren', 'uitscheidingsstelsel', 'De nieren halen afval uit je bloed en maken er urine van.'),
             ('hart', 'bloedsomloop', 'Het hart pompt het bloed door de bloedvaten: samen de bloedsomloop.'),
             ('hersenen', 'zenuwstelsel', 'De hersenen sturen snelle signalen via je zenuwen.'),
             ('blaas', 'uitscheidingsstelsel', 'De blaas bewaart de urine die de nieren maken. Samen het uitscheidingsstelsel.')]
    laag3 = {'id': '51-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
             'opdracht': 'Bij welk orgaanstelsel hoort elk orgaan? Kies steeds het stelsel.',
             'stappen': [{'vraag': f'Bij welk stelsel hoort {"de " if o_ in ("maag", "blaas") else ""}{o_}?', 'velden': [{'label': 'kies', 'opties': [s for s in STELSELS if s != st][:2] + [st], 'antwoord': st}], 'uitleg': u}
                         for o_, st, u in paren]}
    # opties per stap: twee andere stelsels, verschillend per stap
    for i, stp in enumerate(laag3['stappen']):
        st = stp['velden'][0]['antwoord']
        anders = [s for s in STELSELS if s != st]
        stp['velden'][0]['opties'] = [anders[(i + 1) % 5], anders[(i + 3) % 5], st]
    lagen.append(laag3)
    return {
        'id': '5-1', 'code': '5.1', 'blok': 5, 'blokTitel': 'Je lichaam als systeem', 'titel': 'De orgaanstelsels',
        'intro': 'Organen met een eigen taak, stelsels die samenwerken: wat gebeurt er in je lichaam bij één sprint?',
        'film': {'href': 'films/basis/5-1-de-orgaanstelsels.html', 'titel': 'De orgaanstelsels', 'duur': '± 3 min'},
        'meer': [{'titel': 'Een rondleiding door je lichaam', 'href': 'films/onderbouw/32a/2b-rondleiding-door-je-lichaam/index.html', 'tekst': 'Een langere film: een dag uit je leven, met veel meer organen en bij welk stelsel ze horen.'}],
        'begrippen': ['orgaan', 'orgaanstelsel', 'spijsverteringsstelsel', 'ademhalingsstelsel', 'uitscheidingsstelsel'],
        'terugblik': {'titel': 'Eerst even terug: blok 4 Energie', 'tekst': 'Drie vragen uit blok 4. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 4.1, 4.2 en 4.3.', 'vragen': [
            {'vraag': 'Waarvoor hebben je cellen zuurstof nodig? (4.2)', 'goed': 2, 'opties': [
                {'t': 'Om voedsel kleiner te maken', 'uitleg': 'Dat doet je spijsvertering, met enzymen.'},
                {'t': 'Om koolstofdioxide te maken', 'uitleg': 'Koolstofdioxide komt vrij, maar dat is niet het doel.'},
                {'t': 'Om energie uit voedsel te halen', 'uitleg': 'Goed. Bij die verbranding in je cellen komt koolstofdioxide vrij.'}]},
            {'vraag': 'Waar gaan voedingsstoffen na de vertering heen? (4.3)', 'goed': 0, 'opties': [
                {'t': 'Vanuit je darm je bloed in', 'uitleg': 'Goed. Het bloed brengt ze naar al je cellen.'},
                {'t': 'Rechtstreeks naar je spieren', 'uitleg': 'Ze moeten eerst je bloed in. Het bloed brengt ze rond.'},
                {'t': 'Vanuit je maag naar je longen', 'uitleg': 'Voedingsstoffen gaan in de darm je bloed in, niet naar je longen.'}]},
            {'vraag': 'Wat maakt een plant bij fotosynthese? (4.1)', 'goed': 1, 'opties': [
                {'t': 'Koolstofdioxide en water', 'uitleg': 'Die neemt de plant juist op.'},
                {'t': 'Glucose en zuurstof', 'uitleg': 'Goed. Met de energie van licht.'},
                {'t': 'Alleen zuurstof, geen voedsel', 'uitleg': 'De plant maakt ook glucose: zijn eigen voedsel.'}]}]},
        'ophalen': [
            {'vraag': 'Wat is een orgaanstelsel?', 'goed': 1, 'opties': [
                {'t': 'Eén orgaan met een heel grote taak', 'uitleg': 'Eén orgaan is nog geen stelsel. Een stelsel is een groep organen.'},
                {'t': 'Een groep organen met samen één taak', 'uitleg': 'Goed. Bijvoorbeeld hart en bloedvaten samen: de bloedsomloop.'},
                {'t': 'Alle cellen van één soort bij elkaar', 'uitleg': 'Cellen van één soort samen vormen een weefsel. Organen samen vormen een stelsel.'}]},
            {'vraag': 'Je ademt diep in. Waar gaat de lucht naartoe?', 'goed': 0, 'opties': [
                {'t': 'Naar je longen, in je borst', 'uitleg': 'Goed. Je buik bolt wel mee, maar de lucht blijft in je longen.'},
                {'t': 'Naar je buik, onder je navel', 'uitleg': 'Je buik bolt mee, maar er komt geen lucht in. De lucht blijft in je longen, in je borst.'},
                {'t': 'Naar je maag, net als je eten', 'uitleg': 'Je eten gaat naar je maag. Lucht gaat naar je longen, in je borst.'}]},
            {'vraag': 'Welk stelsel haalt afval uit je bloed?', 'goed': 2, 'opties': [
                {'t': 'Het spijsverteringsstelsel', 'uitleg': 'Dat maakt je eten klein en neemt het op. Afval uit het bloed halen doen de nieren.'},
                {'t': 'Het ademhalingsstelsel', 'uitleg': 'De longen geven wel koolstofdioxide af. Maar het afval waar urine van komt, halen de nieren eruit.'},
                {'t': 'Het uitscheidingsstelsel', 'uitleg': 'Goed. De nieren halen afval uit het bloed en maken er urine van. De blaas bewaart die.'}]},
            {'vraag': 'Het fluitje gaat. Welk stelsel geeft het startsein aan je beenspieren?', 'goed': 0, 'opties': [
                {'t': 'Het zenuwstelsel', 'uitleg': 'Goed. Je hersenen sturen een snel signaal via je zenuwen.'},
                {'t': 'De bloedsomloop', 'uitleg': 'Die vervoert stoffen. Het startsein is een snel signaal: dat gaat via je zenuwen.'},
                {'t': 'Het hormoonstelsel', 'uitleg': 'Hormonen regelen ook, maar langzamer. Een startsein moet snel: dat doen je zenuwen.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Na de gymles eet een leerling een banaan. Een uur later gebruikt een spier in haar been de suiker (glucose) uit die banaan. (1) Langs welke stelsels reist die suiker, van haar mond naar die beenspier? (2) Welk stelsel brengt de zuurstof die de spier ook nodig heeft?',
            'zinsstarters': ['Eerst komt de banaan in …', 'Daarna …', 'De zuurstof …'],
            'oefening': {'id': '51-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'verteren', 'varianten': ['spijsvertering', 'maag', 'darm', 'verteer', 'verter']},
                                       {'naam': 'vervoeren', 'varianten': ['bloedsomloop', 'bloedvat', 'bloedbaan', 'via het bloed', 'in het bloed', 'met het bloed', 'in je bloed', 'via je bloed']},
                                       {'naam': 'inademen', 'varianten': ['ademhalingsstelsel', 'longen', 'in je long', 'via je long', 'via de long']}],
                         'checklist': ['Ik beschrijf de weg van de suiker, stap voor stap.', 'Ik noem bij elke stap het stelsel.', 'Ik beschrijf ook de weg van de zuurstof.'],
                         'model': ['Eerst gaat de banaan door het spijsverteringsstelsel: mond, maag en darmen maken hem klein. In de darmen gaat de suiker het bloed in.',
                                   'Daarna vervoert de bloedsomloop de suiker: het hart pompt het bloed door de bloedvaten naar de beenspier.',
                                   'De zuurstof komt via het ademhalingsstelsel binnen, in de longen. Ook die zuurstof brengt de bloedsomloop naar de spier. Zo werken drie stelsels samen voor één spier.']}},
    }


# ------------------------------------------------------------------ 5.2 Bloed, hart en longen
P52 = {'longen': (470, 40), 'hart': (470, 230), 'lichaam': (320, 455), 'slagader': (80, 140),
       'ader': (80, 330), 'haarvaten': (110, 425)}
UITLEG52 = {'longen': 'hier gaat zuurstof het bloed in en koolstofdioxide eruit',
            'hart': 'pompt: de rechterhelft naar de longen, de linkerhelft naar het lichaam',
            'lichaam': 'organen en spieren; hier geeft het bloed zuurstof af',
            'slagader': 'bloedvat van het hart af; deze gaat naar de longen en heeft juist weinig zuurstof',
            'ader': 'bloedvat naar het hart toe; bloed met weinig zuurstof is donkerrood',
            'haarvaten': 'heel dunne bloedvaten; hier wisselt het bloed stoffen uit met de cellen'}


def _baan():
    svg, ank = T5.bloedbaan(60, 20, 520, 420)
    ank['slagader'] = (170, 150)  # de longslagader: van het hart af, met weinig zuurstof
    svg += ('<text x="140" y="292" text-anchor="middle" style="font-size:13px;fill:#B85B66;stroke:none">weinig zuurstof</text>'
            '<text x="500" y="292" text-anchor="middle" style="font-size:13px;fill:#D8574A;stroke:none">veel zuurstof</text>')
    return svg, ank


def b52():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['ader'], 'Kaart 1 · bijna alles gegeven', 'De bloedsomloop als schema: longen boven, hart in het midden, lichaam onder. Je kijkt van voren: de rechterhelft van het hart staat links in de tekening. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('middenrif',)),
        (['slagader', 'haarvaten', 'longen'], 'Kaart 2 · de helft zelf', 'Drie namen staan er al. Zet de andere drie op de goede plek. Eén naam hoort er niet bij.', ('middenrif',)),
    ]):
        o = labelschema(_baan, P52, open_, f'52-laag{k+1}', titel, opdr, afl, breed=640, hoog=470, vakbreed=120)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG52[v['naam']]
        lagen.append(o)
    svg3, _ = T5.bloedbaan(60, 20, 520, 420)
    laag3 = {'id': '52-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf', 'svg': svg3, 'breed': 640, 'hoog': 460,
             'opdracht': 'Volg één rode bloedcel. Hij vertrekt uit een haarvat in je beenspier. Waar gaat hij steeds naartoe?',
             'stappen': [
                 {'vraag': 'Uit de beenspier gaat hij eerst door een …', 'velden': [{'label': 'kies', 'opties': ['slagader', 'ader', 'longblaasje'], 'antwoord': 'ader'}],
                  'uitleg': 'Bloed dat naar het hart toe gaat, stroomt door een ader.'},
                 {'vraag': 'Hij komt in het hart. In welke helft van het hart? (In de tekening kijk je van voren: de rechterhelft staat links.)', 'velden': [{'label': 'kies', 'opties': ['de linkerhelft', 'de rechterhelft', 'maakt niet uit'], 'antwoord': 'de rechterhelft'}],
                  'uitleg': 'Bloed met weinig zuurstof komt in de rechterhelft. Die pompt het naar de longen.'},
                 {'vraag': 'Van het hart naar de longen gaat hij door een …', 'velden': [{'label': 'kies', 'opties': ['ader', 'haarvat', 'slagader'], 'antwoord': 'slagader'}],
                  'uitleg': 'Van het hart af = slagader. Deze slagader heeft juist bloed met weinig zuurstof.'},
                 {'vraag': 'Wat gebeurt er bij een longblaasje?', 'velden': [{'label': 'kies', 'opties': ['koolstofdioxide erin, zuurstof eruit', 'zuurstof erin, koolstofdioxide eruit', 'alleen lucht erin, niets eruit'], 'antwoord': 'zuurstof erin, koolstofdioxide eruit'}],
                  'uitleg': 'Zuurstof gaat het bloed in, koolstofdioxide gaat het blaasje in en je ademt het uit.'},
                 {'vraag': 'Daarna komt hij terug in het hart. Waar pompt die helft hem heen?', 'velden': [{'label': 'kies', 'opties': ['naar de rest van je lichaam', 'terug naar je longen toe', 'alleen naar je nieren'], 'antwoord': 'naar de rest van je lichaam'}],
                  'uitleg': 'De linkerhelft pompt het bloed met veel zuurstof naar de rest van je lichaam, ook naar je beenspier.'}]}
    lagen.append(laag3)
    return {
        'id': '5-2', 'code': '5.2', 'blok': 5, 'blokTitel': 'Je lichaam als systeem', 'titel': 'Bloed, hart en longen',
        'intro': 'Hoe komt zuurstof uit de lucht in je beenspier? Volg één rode bloedcel.',
        'film': {'href': 'films/basis/5-2-bloed-hart-en-longen.html', 'titel': 'Bloed, hart en longen', 'duur': '± 3 min'},
        'meer': [{'titel': 'Ademhaling en bloedsomloop', 'href': 'films/onderbouw/32a/4-ademhaling-en-bloedsomloop/index.html', 'tekst': 'Een langere film: de reis van een zuurstofdeeltje, van je neus tot in je spier.'}],
        'begrippen': ['longblaasje', 'rode bloedcel', 'slagader', 'ader', 'haarvat'],
        'ophalen': [
            {'vraag': 'Wat vervoeren rode bloedcellen?', 'goed': 2, 'opties': [
                {'t': 'Voedingsstoffen uit je darmen', 'uitleg': 'Die worden vervoerd door het bloedplasma, het vocht waarin de cellen drijven.'},
                {'t': 'Afval naar je nieren toe', 'uitleg': 'Afval gaat vooral mee in het bloedplasma.'},
                {'t': 'Zuurstof naar je cellen', 'uitleg': 'Goed. Het plasma eromheen vervoert voedingsstoffen en afval.'}]},
            {'vraag': 'Wat is een slagader?', 'goed': 0, 'opties': [
                {'t': 'Een bloedvat dat van het hart af gaat', 'uitleg': 'Goed. Ook de slagader naar je longen, en die heeft juist weinig zuurstof.'},
                {'t': 'Een bloedvat met altijd veel zuurstof', 'uitleg': 'Niet altijd: de slagader naar je longen heeft weinig zuurstof. Slagader = van het hart af.'},
                {'t': 'Een heel dun bloedvat in je spieren', 'uitleg': 'Dat is een haarvat. Een slagader gaat van het hart af.'}]},
            {'vraag': 'Welke kleur heeft het bloed in een ader bij je pols?', 'goed': 1, 'opties': [
                {'t': 'Blauw, want er zit weinig zuurstof in', 'uitleg': 'Bloed is nooit blauw. Een ader lijkt alleen blauw door je huid heen.'},
                {'t': 'Donkerrood, met weinig zuurstof', 'uitleg': 'Goed. Bloed met weinig zuurstof is donkerrood. Door je huid heen lijkt de ader blauw.'},
                {'t': 'Felrood, want het komt uit het hart', 'uitleg': 'Een ader gaat juist naar het hart toe. Het bloed erin heeft weinig zuurstof en is donkerrood.'}]},
            {'vraag': 'Wat zit er in de lucht die je uitademt?', 'goed': 2, 'opties': [
                {'t': 'Alleen koolstofdioxide, geen zuurstof', 'uitleg': 'Maar een deel van de zuurstof gaat je bloed in. Er zit nog veel zuurstof in.'},
                {'t': 'Precies hetzelfde als je inademde', 'uitleg': 'Er gaat zuurstof je bloed in en koolstofdioxide eruit. De lucht is dus veranderd.'},
                {'t': 'Nog veel zuurstof en meer koolstofdioxide', 'uitleg': 'Goed. Maar een deel van de zuurstof ging je bloed in.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Sommige mensen wonen hun hele leven hoog in de Andes, op zo\'n 4000 meter. Zij hebben meer rode bloedcellen dan mensen in Nederland. Daar boven zit in elke hap lucht minder zuurstof. Waarom is het handig om dan meer rode bloedcellen te hebben?',
            'zinsstarters': ['Hoog in de bergen …', 'Rode bloedcellen …', 'Met meer rode bloedcellen …'],
            'oefening': {'id': '52-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'lucht in de bergen', 'varianten': ['minder zuurstof', 'weinig zuurstof', 'minder o2', 'ijle', 'dunne lucht', 'ijl']},
                                       {'naam': 'taak van een rode bloedcel', 'varianten': ['neemt zuurstof', 'nemen zuurstof', 'zuurstof op', 'zuurstof mee', 'zuurstof vervoer', 'vervoeren zuurstof', 'vervoert zuurstof', 'vervoeren de zuurstof', 'brengen zuurstof', 'brengt zuurstof', 'zuurstof naar', 'zuurstof brengen', 'zuurstof dragen', 'dragen zuurstof']},
                                       {'naam': 'meer cellen', 'varianten': ['genoeg zuurstof', 'toch genoeg', 'toch veel zuurstof', 'evenveel zuurstof', 'meer zuurstof op', 'meer zuurstof mee', 'meer zuurstof vervoer', 'meer zuurstof naar', 'meer zuurstof brengen', 'meer zuurstof kunnen']}],
                         'checklist': ['Ik zeg wat er hoog in de bergen anders is aan de lucht.', 'Ik zeg wat rode bloedcellen doen.', 'Ik leg uit waarom meer rode bloedcellen dan helpt.'],
                         'model': ['Hoog in de bergen zit in elke hap lucht minder zuurstof. Er komt dus per ademhaling minder zuurstof in je longblaasjes.',
                                   'Rode bloedcellen nemen in de longen zuurstof op en vervoeren die naar je cellen.',
                                   'Met meer rode bloedcellen kan het bloed toch veel zuurstof opnemen en vervoeren. Zo krijgen spieren en organen genoeg zuurstof, ook in de ijle lucht.']}},
    }


# ------------------------------------------------------------------ 5.3 Zenuwen en hormonen
Z, H = 'zenuwen', 'hormonen'
SIT53 = [('Er vliegt iets naar je oog en je knippert meteen.', Z, 'Een snelle reactie zonder nadenken: een reflex, via zenuwen.', (H, Z, 'allebei')),
         ('Je trapt op een punaise en trekt je voet terug.', Z, 'Weer een reflex: via een zenuw naar je ruggenmerg en terug naar je beenspier.', (Z, 'allebei', H)),
         ('Na je boterham nemen de spieren in je been suiker op.', H, 'De alvleesklier geeft insuline af aan het bloed; het bloed brengt dit hormoon naar je spieren.', (Z, 'allebei', H)),
         ('Je raakt een brandnetel en je hand schiet weg, nog voor je pijn voelt.', Z, 'Via een zenuw naar je ruggenmerg en meteen terug naar je armspier: een reflex.', (H, 'allebei', Z)),
         ('Een uur na het eten is de suiker in je bloed weer gedaald.', H, 'Insuline in je bloed zorgt dat cellen suiker opnemen. Zo daalt de suiker weer.', (H, Z, 'allebei'))]
P53 = {'zintuig': (90, 270), 'zenuw': (250, 400), 'spier': (350, 200), 'ruggenmerg': (420, 440), 'hersenen': (390, 60)}
UITLEG53 = {'zintuig': 'de huid van je hand voelt de hitte',
            'zenuw': 'geeft het signaal door als elektrische impuls',
            'spier': 'trekt samen: je hand schiet terug',
            'ruggenmerg': 'bij een reflex gaat het signaal hier meteen terug naar de spier',
            'hersenen': 'krijgen het signaal pas daarna: dan voel je de pijn'}


def _baan53():
    svg, ank = T5.zenuwbaan()
    return svg, {'zintuig': ank['zintuig'], 'zenuw': ank['zenuw heen'], 'spier': ank['spier'], 'ruggenmerg': ank['ruggenmerg'], 'hersenen': ank['hersenen']}


def b53():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['ruggenmerg'], 'Kaart 1 · bijna alles gegeven', 'Je pakt een hete pan en je hand schiet terug. Vier namen staan er al. Sleep de goede naam naar het vakje. Eén naam hoort er niet bij.', ('hormoonklier',)),
        (['zintuig', 'zenuw', 'hersenen'], 'Kaart 2 · de helft zelf', 'Twee namen staan er al. Zet de andere drie op de goede plek. Eén naam hoort er niet bij.', ('hormoonklier',)),
    ]):
        o = labelschema(_baan53, P53, open_, f'53-laag{k+1}', titel, opdr, afl, breed=640, hoog=470, vakbreed=130)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG53[v['naam']]
        lagen.append(o)
    Z, H = 'zenuwen', 'hormonen'
    sit = SIT53
    laag3 = {'id': '53-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
             'opdracht': 'Wordt dit vooral geregeld door zenuwen of door hormonen? Kies steeds.',
             'stappen': [{'vraag': s, 'velden': [{'label': 'kies', 'opties': list(o), 'antwoord': a}], 'uitleg': u} for s, a, u, o in sit]
             + [{'vraag': 'Hoe reist een hormoon door je lichaam?', 'velden': [{'label': 'kies', 'opties': ['via een zenuw', 'via het bloed', 'via het ruggenmerg'], 'antwoord': 'via het bloed'}],
                 'uitleg': 'Een hormoonklier geeft het hormoon af aan het bloed. Het bloed brengt het overal heen.'}]}
    lagen.append(laag3)
    return {
        'id': '5-3', 'code': '5.3', 'blok': 5, 'blokTitel': 'Je lichaam als systeem', 'titel': 'Regelen: zenuwen en hormonen',
        'intro': 'Je hand schiet terug van een hete pan, en na het eten regelt een hormoon de suiker (glucose) in je bloed. Twee manieren van regelen.',
        'film': {'href': 'films/basis/5-3-zenuwen-en-hormonen.html', 'titel': 'Regelen: zenuwen en hormonen', 'duur': '± 3 min'},
        'meer': [{'titel': 'Zenuw- en hormoonstelsel', 'href': 'films/onderbouw/32a/7-zenuw-en-hormoonstelsel/index.html', 'tekst': 'Een langere film: het brandalarm gaat. Hoe weten je benen en je hart dat?'}],
        'begrippen': ['zenuw', 'impuls', 'reflex', 'hormoon', 'hormoonklier'],
        'ophalen': [
            {'vraag': 'Wat is een impuls?', 'goed': 1, 'opties': [
                {'t': 'Een stof die je bloed overal meeneemt', 'uitleg': 'Dat is een hormoon. Een impuls is een elektrisch signaal in een zenuw.'},
                {'t': 'Een elektrisch signaal in een zenuw', 'uitleg': 'Goed. Een impuls gaat heel snel.'},
                {'t': 'Een snelle gedachte in je hoofd', 'uitleg': 'Een impuls hoeft niet naar je hersenen. Het is het signaal in een zenuw.'}]},
            {'vraag': 'Je hand schiet terug van iets heets. Waar gaat het signaal dan meteen terug naar je spier?', 'goed': 2, 'opties': [
                {'t': 'In je hersenen, als je de pijn voelt', 'uitleg': 'De pijn voel je pas daarna. Bij een reflex gaat het signaal al eerder terug.'},
                {'t': 'In je huid, die trekt je hand terug', 'uitleg': 'De huid is het zintuig: die voelt het alleen.'},
                {'t': 'In je ruggenmerg, zonder nadenken', 'uitleg': 'Goed. Dat heet een reflex. Je hersenen krijgen het signaal pas daarna.'}]},
            {'vraag': 'Wat is een hormoon?', 'goed': 0, 'opties': [
                {'t': 'Een stof die een klier aan het bloed afgeeft', 'uitleg': 'Goed. Het bloed brengt het naar organen die erop reageren.'},
                {'t': 'Een signaal dat via een zenuw naar je spier gaat', 'uitleg': 'Dat is een impuls. Een hormoon reist via het bloed.'},
                {'t': 'Een stof die je alleen in de puberteit hebt', 'uitleg': 'Je maakt je hele leven hormonen, bijvoorbeeld insuline na elke maaltijd.'}]},
            {'vraag': 'Welke hormoonklier geeft na het eten insuline af?', 'goed': 1, 'opties': [
                {'t': 'Je maag', 'uitleg': 'De maag verteert je eten. Insuline komt uit de alvleesklier, achter je maag.'},
                {'t': 'Je alvleesklier', 'uitleg': 'Goed. Daardoor nemen je cellen suiker op uit het bloed.'},
                {'t': 'Je hersenen', 'uitleg': 'Je hersenen sturen vooral via zenuwen. Insuline komt uit de alvleesklier.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Je fietst naar school. Ineens komt er een auto. In een flits stuur je opzij. Een tel later is het gevaar voorbij. Toch bonkt je hart nog minutenlang. Tip: bij schrik maakt je lichaam ook het hormoon adrenaline; dat laat je hart sneller kloppen. (1) Waarom reageer je in een flits? (2) Waarom blijft je hart daarna zo lang bonken?',
            'zinsstarters': ['Opzij sturen gaat via …', 'Adrenaline is …', 'Daarom …'],
            'oefening': {'id': '53-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'snel signaal', 'varianten': ['zenuw', 'elektrisch', 'impuls']},
                                       {'naam': 'weg van de adrenaline', 'varianten': ['via het bloed', 'in het bloed', 'met het bloed', 'in je bloed', 'via je bloed', 'door het bloed', 'door je bloed', 'bloedbaan']},
                                       {'naam': 'werkduur', 'varianten': ['langer', 'werkt door', 'werkt nog', 'nog een tijd in', 'blijft in je bloed', 'blijft in het bloed', 'langzaam afgebroken', 'langzaam weg', 'blijft werken']}],
                         'checklist': ['Ik leg uit waarom je zo snel reageert.', 'Ik zeg hoe de adrenaline bij je hart komt.', 'Ik leg uit waarom je hart nog zo lang bonkt.'],
                         'model': ['Opzij sturen gaat via je zenuwen. Een impuls is een elektrisch signaal en gaat heel snel. Zo reageer je in een flits.',
                                   'Adrenaline is een hormoon. Een hormoonklier geeft het af aan het bloed, en het bloed brengt het naar je hart.',
                                   'Een hormoon werkt langzamer, maar langer door. De adrenaline blijft nog een tijd in je bloed. Daardoor bonkt je hart nog minuten, ook als het gevaar al voorbij is.']}},
    }


# ------------------------------------------------------------------ blokkaart 5
KNOPEN5 = {  # vlak 1200 × 790
    'orgaanstelsel': (190, 60), 'orgaan': (600, 60), 'hart': (1010, 60),
    'longen': (190, 230), 'bloed': (600, 230), 'nieren': (1010, 230),
    'zuurstof': (190, 400), 'rode bloedcel': (600, 400), 'hormoon': (1010, 400),
    'impuls': (190, 570), 'zenuw': (600, 570), 'hormoonklier': (1010, 570),
    'reflex': (190, 740), 'ruggenmerg': (600, 740),
}
LINKS5 = [
    ('orgaanstelsel', 'orgaan', 'is een groep van'),
    ('hart', 'orgaan', 'is een'),
    ('hart', 'bloed', 'pompt het', 0.35),
    ('longen', 'zuurstof', 'zijn de ingang voor'),
    ('bloed', 'rode bloedcel', 'bevat'),
    ('rode bloedcel', 'zuurstof', 'vervoert'),
    ('nieren', 'bloed', 'halen afval uit het'),
    ('hormoon', 'bloed', 'reist via het', 0.35),
    ('hormoonklier', 'hormoon', 'maakt een'),
    ('zenuw', 'impuls', 'geleidt een'),
    ('reflex', 'ruggenmerg', 'gaat via het'),
]


def blok5():
    lagen = []
    alle = list(range(len(LINKS5)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([2], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de kernbegrippen van blok 5 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Eén past er niet.', ('ademt',)),
        ([0, 5, 8, 9], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: het hart pompt het bloed. Eén werkwoord past nergens.', ('groeit',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('ademt', 'groeit')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN5, LINKS5, kfont=22, rand=True, lfont=20)
        lagen.append({'id': f'b5-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
                      'breed': 1200, 'hoog': 790, 'vakbreed': 170, 'vakjes': vak, 'afleiders': list(afl)})
    return {'id': 'blok-5', 'blok': 5, 'titel': 'Blokkaart Je lichaam als systeem',
            'intro': 'De kernbegrippen van blok 5 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: je dunne darm → neemt op → voedingsstoffen.',
            'bouwstenen': ['5-1', '5-2', '5-3'], 'voorbeeld': 'je dunne darm → neemt op → voedingsstoffen', 'lagen': lagen}


def alles():
    from maak import rouleer
    d53 = rouleer(b53())
    for st, (_, _, _, o) in zip(d53['lagen'][2]['stappen'], SIT53):  # twee keuzes: volgorde uit SIT53, niet uit rouleer
        st['velden'][0]['opties'] = list(o)
    return [rouleer(b51()), rouleer(b52()), d53, blok5()]
