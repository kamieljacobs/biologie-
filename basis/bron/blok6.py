"""Opdrachten blok 6 Doorgeven (6.1, 6.2, 6.3 en de blokkaart). Aangeroepen door maak.py (zoals blok5.py)."""
from maak import labelschema, blokkaart_svg, RAADSEL_OPDR
import tekeningen6 as T6

# ------------------------------------------------------------------ 6.1 DNA, gen, chromosoom
P61 = {'celmembraan': (75, 70), 'celkern': (120, 420), 'chromosoom': (560, 60), 'gen': (585, 160), 'DNA': (560, 420)}
UITLEG61 = {'celmembraan': 'het vlies om de cel',
            'celkern': 'hier ligt het DNA, opgerold in chromosomen',
            'chromosoom': 'een opgerold stuk DNA; een mens heeft er 46 in elke lichaamscel',
            'gen': 'een stukje DNA met de instructie voor één eiwit',
            'DNA': 'de lange draad met alle instructies'}


def b61():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['gen'], 'Kaart 1 · bijna alles gegeven', 'Van cel tot DNA: links een cel, in het midden één chromosoom vergroot. Vier namen staan er al. Sleep de goede naam naar het vakje. Twee namen horen er niet bij.', ('eiwit', 'celwand')),
        (['celkern', 'chromosoom', 'DNA'], 'Kaart 2 · de helft zelf', 'Twee namen staan er al. Zet de andere drie op de goede plek. Eén naam hoort er niet bij.', ('eiwit',)),
    ]):
        o = labelschema(T6.cel_dna, P61, open_, f'61-laag{k+1}', titel, opdr, afl, breed=680, hoog=470, vakbreed=130)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG61[v['naam']]
        lagen.append(o)
    lagen.append({'id': '61-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
                  'opdracht': 'Tel en denk na. Gebruik wat je over DNA, chromosomen en genen weet.',
                  'stappen': [
                      {'vraag': 'Hoeveel chromosomen zitten er in één huidcel van een mens?', 'velden': [{'label': 'chromosomen', 'antwoord': 46}], 'uitleg': '46 chromosomen, in 23 paren.'},
                      {'vraag': 'Hoeveel daarvan kreeg je van je vader?', 'velden': [{'label': 'chromosomen', 'antwoord': 23}], 'uitleg': 'Van elk paar één: 23 van je vader, 23 van je moeder.'},
                      {'vraag': 'Heeft een spiercel van jou hetzelfde DNA als een huidcel van jou?', 'velden': [{'label': 'kies', 'opties': ['nee, een spiercel heeft spier-DNA', 'ja, hetzelfde DNA', 'nee, alleen een deel ervan'], 'antwoord': 'ja, hetzelfde DNA'}],
                       'uitleg': '(Bijna) elke cel van je lichaam heeft hetzelfde DNA.'},
                      {'vraag': 'Wat is groter?', 'velden': [{'label': 'kies', 'opties': ['een gen', 'een chromosoom', 'ze zijn even groot'], 'antwoord': 'een chromosoom'}],
                       'uitleg': 'Een chromosoom is een lang stuk opgerold DNA met heel veel genen. Een gen is maar een klein stukje daarvan.'},
                      {'vraag': 'Wat staat er in een gen?', 'velden': [{'label': 'kies', 'opties': ['de instructie voor één eiwit', 'alle instructies van je lichaam', 'een opgerold stuk DNA'], 'antwoord': 'de instructie voor één eiwit'}],
                       'uitleg': 'Een gen is één instructie. Alle instructies samen staan in je DNA.'}]})
    return {
        'id': '6-1', 'code': '6.1', 'blok': 6, 'blokTitel': 'Doorgeven', 'titel': 'DNA, gen, chromosoom',
        'intro': 'Waarom lijk je op je ouders? Waar liggen je instructies, en hoe zijn ze verpakt?',
        'film': {'href': 'films/basis/6-1-dna-gen-chromosoom.html', 'titel': 'DNA, gen, chromosoom', 'duur': '± 3 min'},
        'meer': [{'titel': 'Wat is DNA?', 'href': 'films/dna/1-wat-is-dna.html', 'tekst': 'Een langere film over DNA (havo 4 / vwo 4).'}],
        'begrippen': ['DNA', 'chromosoom', 'chromosomenpaar', 'gen', 'erfelijke eigenschap'],
        'terugblik': {'titel': 'Eerst even terug: blok 2 en 3', 'tekst': 'Drie vragen uit blok 2 en 3. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 2.1 en 3.2.', 'vragen': [
            {'vraag': 'Wat ligt er in de celkern? (2.1)', 'goed': 1, 'opties': [
                {'t': 'De energie waarmee de cel werkt', 'uitleg': 'Energie halen gebeurt in de mitochondriën.'},
                {'t': 'De instructies die de cel sturen', 'uitleg': 'Goed. Hoe die instructies eruitzien, zie je in deze bouwsteen.'},
                {'t': 'Het vocht dat de hele cel vult', 'uitleg': 'Dat is het cytoplasma, en dat ligt om de kern heen.'}]},
            {'vraag': 'Wat gebeurt er bij celdeling? (2.1)', 'goed': 2, 'opties': [
                {'t': 'Twee cellen worden samen één', 'uitleg': 'Dat gebeurt bij de bevruchting. Bij celdeling gaat het andersom.'},
                {'t': 'Een cel wordt twee keer zo groot', 'uitleg': 'Een cel groeit eerst wel, maar daarna deelt hij.'},
                {'t': 'Uit één cel worden er twee', 'uitleg': 'Goed. Zo komen er bijvoorbeeld nieuwe huidcellen bij.'}]},
            {'vraag': 'Wat doen eiwitten? (3.2)', 'goed': 0, 'opties': [
                {'t': 'Ze zijn bouwstof en doen werk in je cellen', 'uitleg': 'Goed. Spieren, haar en enzymen zijn van eiwit.'},
                {'t': 'Ze zijn de snelste brandstof voor je cellen', 'uitleg': 'Dat is glucose, een koolhydraat.'},
                {'t': 'Ze vormen een voorraad energie onder je huid', 'uitleg': 'Dat doet vet.'}]}]},
        'ophalen': [
            {'vraag': 'Waar ligt jouw DNA?', 'goed': 2, 'opties': [
                {'t': 'Alleen in je zaadcellen of eicellen', 'uitleg': 'Ook daar, maar niet alleen daar. Bijna elke cel van je lichaam heeft DNA.'},
                {'t': 'Alleen in je bloed, in het plasma', 'uitleg': 'DNA ligt in de celkern van (bijna) al je cellen, niet los in je bloed.'},
                {'t': 'In de celkern van bijna elke cel', 'uitleg': 'Goed. Huidcel, spiercel, hersencel: allemaal met hetzelfde DNA in de kern.'}]},
            {'vraag': 'Wat is een chromosoom?', 'goed': 0, 'opties': [
                {'t': 'Een opgerold stuk DNA', 'uitleg': 'Goed. Zo past de lange draad in de kleine celkern.'},
                {'t': 'Eén stukje DNA met één instructie', 'uitleg': 'Dat is een gen. Een chromosoom bevat heel veel genen.'},
                {'t': 'Een cel met DNA erin', 'uitleg': 'Een chromosoom is geen cel. Het ligt ín de celkern.'}]},
            {'vraag': 'Hoeveel chromosomen heeft een lichaamscel van een mens?', 'goed': 1, 'opties': [
                {'t': '23, één van elk paar', 'uitleg': 'Een lichaamscel heeft er twee keer zoveel: 23 paren, dus 46.'},
                {'t': '46, in 23 paren', 'uitleg': 'Goed. Van elk paar één van je moeder en één van je vader.'},
                {'t': '92, twee keer 46', 'uitleg': 'Een lichaamscel heeft 46 chromosomen, in 23 paren.'}]},
            {'vraag': 'Je lijkt veel meer op je moeder dan op je vader. Wat klopt?', 'goed': 1, 'opties': [
                {'t': 'Je kreeg meer chromosomen van haar', 'uitleg': 'Nee, van elke ouder krijg je er 23. Je lijkt op wie je lijkt door wélke genen je kreeg.'},
                {'t': 'Van elke ouder kreeg je de helft', 'uitleg': 'Goed. Van elk paar één chromosoom van elke ouder. Welke genen opvallen, verschilt.'},
                {'t': 'Je kreeg alleen genen van haar', 'uitleg': 'Je krijgt altijd van allebei je ouders de helft van je chromosomen.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een eeneiige tweeling heeft precies hetzelfde DNA. Toch heeft de één een litteken op haar knie. En de ander is langer, omdat ze veel meer sport en anders eet. Hoe kan dat, als je DNA de instructies bevat?',
            'zinsstarters': ['Ze hebben allebei …', 'Een verschil …', 'Het litteken …'],
            'oefening': {'id': '61-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'wat ze delen', 'varianten': ['hetzelfde dna', 'zelfde dna', 'dezelfde genen', 'zelfde genen', 'dezelfde instructie']},
                                       {'naam': 'wat verschilt', 'varianten': ['omgeving', 'meemaak', 'meegemaakt', 'ervaring', 'beleefd', 'ongeluk', 'gevallen', 'valpartij', 'wond', 'sporten', 'sport', 'voeding', 'eten', 'levensstijl', 'leefstijl', 'training']},
                                       {'naam': 'een andere oorzaak', 'varianten': ['meer dan alleen', 'niet alleen door', 'niet alles', 'ook door', 'niet alleen je dna', 'niet alleen dna', 'niet alleen de genen', 'niet alleen genen', 'niet door dna', 'niet door je dna']}],
                         'checklist': ['Ik zeg wat de tweeling hetzelfde heeft.', 'Ik leg uit waar het litteken vandaan komt.', 'Ik leg uit waarom de één toch langer is.'],
                         'model': ['De tweeling heeft hetzelfde DNA, dus dezelfde instructies.',
                                   'Maar niet elke eigenschap komt alleen uit je DNA. Een litteken komt door een wond, bijvoorbeeld door een val. Dat staat niet in je genen.',
                                   'Ook lengte hangt niet alleen van je genen af. Je genen geven een aanleg, maar eten, sporten en slapen bepalen mee hoe lang je wordt. Eigenschappen komen dus door je DNA én door wat je meemaakt (je omgeving).']}},
    }


# ------------------------------------------------------------------ 6.2 Celdeling en voortplanting
def b62():
    lagen = [
        {'id': '62-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': T6.deling('gewoon'), 'breed': 500, 'hoog': 400,
         'opdracht': 'Gewone celdeling bij de mens. In de tekening staan maar 2 paren, maar het gaat met alle 23 paren zo. Eerst kopieert de cel alle chromosomen, dan deelt hij zich.',
         'stappen': [{'vraag': 'Voorgedaan: de cel heeft 46 chromosomen. Na de gewone celdeling heeft elke nieuwe cel … chromosomen.', 'velden': [{'label': 'chromosomen', 'antwoord': 46}],
                      'uitleg': 'Elke nieuwe cel heeft weer 46, want de cel kopieerde eerst alles.', 'tip': 'Eerst kopiëren, dan verdelen: dus evenveel als eerst.'}]},
        {'id': '62-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': T6.deling('reductie'), 'breed': 500, 'hoog': 400,
         'opdracht': 'Een fruitvlieg heeft 8 chromosomen in elke lichaamscel: 4 paren.',
         'stappen': [{'vraag': 'De tekening laat de reductiedeling zien (2 paren als voorbeeld): van elk paar gaat er één mee. Hoeveel chromosomen heeft een eicel van de fruitvlieg?', 'velden': [{'label': 'chromosomen', 'antwoord': 4}], 'uitleg': 'Een geslachtscel heeft de helft: van elk paar één, dus 4.'},
                     {'vraag': 'Een zaadcel bevrucht die eicel. Hoeveel chromosomen heeft de bevruchte eicel?', 'velden': [{'label': 'chromosomen', 'antwoord': 8}], 'uitleg': '4 + 4 = 8: weer evenveel als een lichaamscel.'},
                     {'vraag': 'Later deelt een lichaamscel van de vlieg zich gewoon. Hoeveel chromosomen heeft elke nieuwe cel?', 'velden': [{'label': 'chromosomen', 'antwoord': 8}], 'uitleg': 'Gewone celdeling: eerst kopiëren, dan verdelen. Weer 8.'}]},
        {'id': '62-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
         'opdracht': 'Een kat heeft 38 chromosomen in elke lichaamscel.',
         'stappen': [{'vraag': 'Hoeveel paren chromosomen heeft een kat?', 'velden': [{'label': 'paren', 'antwoord': 19}], 'uitleg': '38 ÷ 2 = 19 paren.'},
                     {'vraag': 'Hoeveel chromosomen heeft een zaadcel van een kater?', 'velden': [{'label': 'chromosomen', 'antwoord': 19}], 'uitleg': 'De helft: van elk paar één, dus 19.'},
                     {'vraag': 'Hoe ontstaat die zaadcel?', 'velden': [{'label': 'kies', 'opties': ['door gewone celdeling', 'door reductiedeling', 'door het kopiëren van de kern'], 'antwoord': 'door reductiedeling'}], 'uitleg': 'Geslachtscellen ontstaan door reductiedeling: de helft van de chromosomen.'},
                     {'vraag': 'Een kitten groeit en zijn pootje geneest. Welke deling zorgt daarvoor?', 'velden': [{'label': 'kies', 'opties': ['reductiedeling', 'geen deling, de cellen groeien', 'gewone celdeling'], 'antwoord': 'gewone celdeling'}], 'uitleg': 'Groeien en herstellen: gewone celdeling, steeds weer 38 chromosomen.'},
                     {'vraag': 'Een aardbeiplant maakt een nieuwe plant aan een uitloper. Hoe lijkt die op de moederplant?', 'velden': [{'label': 'kies', 'opties': ['precies hetzelfde: een kopie', 'een mix van twee ouders', 'maar voor de helft'], 'antwoord': 'precies hetzelfde: een kopie'}],
                      'uitleg': 'Een uitloper groeit door gewone celdeling uit de moederplant. Er is geen bevruchting, dus het is een kopie.'}]},
    ]
    return {
        'id': '6-2', 'code': '6.2', 'blok': 6, 'blokTitel': 'Doorgeven', 'titel': 'Celdeling en voortplanting',
        'intro': 'Hoe groei je, en hoe begon je? Twee soorten celdeling en de bevruchting: 23 + 23 = 46.',
        'film': {'href': 'films/basis/6-2-celdeling-en-voortplanting.html', 'titel': 'Celdeling en voortplanting', 'duur': '± 3 min'},
        'meer': [{'titel': 'Celdeling', 'href': 'films/voortplanting/celdeling/index.html', 'tekst': 'Een langere film (havo 4 / vwo 4) over gewone celdeling en reductiedeling, met de fases.'}],
        'begrippen': ['gewone celdeling', 'geslachtscel', 'reductiedeling', 'bevruchting', 'bevruchte eicel'],
        'ophalen': [
            {'vraag': 'Na een gewone celdeling: hoeveel chromosomen heeft elke nieuwe cel van een mens?', 'goed': 0, 'opties': [
                {'t': '46, net als de cel ervoor', 'uitleg': 'Goed. Eerst kopieert de cel alle chromosomen, dan verdeelt hij ze.'},
                {'t': '23, de helft van ervoor', 'uitleg': 'Bij gewone celdeling wordt eerst alles gekopieerd. Dus elke cel krijgt alle 46.'},
                {'t': '92, het dubbele van ervoor', 'uitleg': 'De kopieën worden verdeeld over twee cellen. Elke cel krijgt er 46.'}]},
            {'vraag': 'Waarvoor gebruikt je lichaam gewone celdeling?', 'goed': 2, 'opties': [
                {'t': 'Om zaadcellen of eicellen te maken', 'uitleg': 'Daarvoor is reductiedeling: die geeft cellen met de helft.'},
                {'t': 'Om je eten kleiner te maken', 'uitleg': 'Dat doet je spijsvertering, niet celdeling.'},
                {'t': 'Om te groeien en te herstellen', 'uitleg': 'Goed. Er komen cellen bij, bijvoorbeeld als een wond dichtgroeit.'}]},
            {'vraag': 'Hoeveel chromosomen heeft een eicel van een mens?', 'goed': 1, 'opties': [
                {'t': '46, net als een huidcel', 'uitleg': 'Dan zou een baby er 92 krijgen. Een eicel heeft de helft.'},
                {'t': '23, van elk paar één', 'uitleg': 'Goed. Bij de bevruchting komt er 23 van de zaadcel bij: 46.'},
                {'t': '0, want hij moet nog bevrucht worden', 'uitleg': 'Een eicel heeft wel chromosomen: 23.'}]},
            {'vraag': 'Waarom lijken een broer en een zus niet precies op elkaar?', 'goed': 0, 'opties': [
                {'t': 'Elke eicel en zaadcel is anders', 'uitleg': 'Goed. Daardoor krijgt elk kind een andere combinatie van de chromosomen van de ouders.'},
                {'t': 'De oudste kreeg meer DNA mee', 'uitleg': 'Elk kind krijgt evenveel: 23 van elke ouder.'},
                {'t': 'Ze kregen elk maar één ouder mee', 'uitleg': 'Elk kind krijgt van allebei de ouders de helft.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Een paard heeft 64 chromosomen. Een ezel heeft er 62. Een muilezel is het jong van een paard en een ezel. Hij heeft 63 chromosomen. Hoe komt hij aan precies 63?',
            'zinsstarters': ['Het paard …', 'De ezel …', 'De muilezel …'],
            'oefening': {'id': '62-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': 'Schrijf je uitleg met je berekening erin. Klik daarna op Bekijk je uitleg: dan zie je welke kernbegrippen je gebruikte, en een voorbeelduitleg om mee te vergelijken.',
                         'begrippen': [{'naam': 'getal van het paard', 'varianten': ['32', 'tweeendertig', 'tweeëndertig']},
                                       {'naam': 'getal van de ezel', 'varianten': ['31', 'eenendertig']},
                                       {'naam': 'de muilezel', 'varianten': ['32 + 31', '31 + 32', '32 en 31', '31 en 32', '32 plus 31', '31 plus 32']}],
                         'checklist': ['Ik gebruik de getallen uit de vraag.', 'Ik leg uit wat elke ouder doorgeeft.', 'Ik leg uit hoe je op 63 komt.'],
                         'model': ['Een geslachtscel (eicel of zaadcel) heeft de helft van de chromosomen. Bij het paard is dat 64 ÷ 2 = 32.',
                                   'Een geslachtscel van de ezel heeft 62 ÷ 2 = 31 chromosomen.',
                                   'Bij de bevruchting smelten ze samen: 32 + 31 = 63. Daarom heeft een muilezel 63 chromosomen.',
                                   'Extra: daarom kan een muilezel zelf geen jongen krijgen (1.3). Bij de reductiedeling gaat van elk paar één chromosoom mee, maar 63 chromosomen kun je niet in paren verdelen.']}},
    }


# ------------------------------------------------------------------ 6.3 Eigenschappen erven
def b63():
    lagen = [
        {'id': '63-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': T6.erwten('GG', 'gg', 'Gg'), 'breed': 640, 'hoog': 390,
         'opdracht': 'Bij erwten is geel (G) dominant en groen (g) recessief. Een gele plant GG wordt gekruist met een groene plant gg. Elke ouderplant geeft één allel door.',
         'stappen': [{'vraag': 'Voorgedaan: het kind krijgt G van de ene en g van de andere ouder. Genotype Gg. Welke kleur heeft de erwt?', 'velden': [{'label': 'kies', 'opties': ['groen', 'geel', 'dat weet je niet'], 'antwoord': 'geel'}],
                      'uitleg': 'G is dominant: je ziet geel al als je één G hebt. De g zit er wel in, maar je ziet hem niet.'}]},
        {'id': '63-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf',
         'opdracht': 'Bij erwten is geel (G) dominant en groen (g) recessief. Welke kleur hoort bij elk genotype?',
         'stappen': [{'vraag': 'Genotype GG: welke kleur?', 'velden': [{'label': 'kies', 'opties': ['geel', 'groen', 'kan allebei'], 'antwoord': 'geel'}], 'uitleg': 'Twee keer G: geel.'},
                     {'vraag': 'Genotype gg: welke kleur?', 'velden': [{'label': 'kies', 'opties': ['kan allebei', 'geel', 'groen'], 'antwoord': 'groen'}], 'uitleg': 'Twee keer g: dan zie je het recessieve allel. Groen.'},
                     {'vraag': 'Genotype Gg: welke kleur?', 'velden': [{'label': 'kies', 'opties': ['groen', 'geel', 'kan allebei'], 'antwoord': 'geel'}], 'uitleg': 'Eén G is genoeg: geel. GG en gg heten homozygoot, Gg heterozygoot.'},
                     {'vraag': 'Een erwt is geel. Wat kan zijn genotype zijn?', 'velden': [{'label': 'kies', 'opties': ['alleen GG', 'GG of Gg', 'alleen Gg'], 'antwoord': 'GG of Gg'}], 'uitleg': 'Aan het fenotype (geel) zie je niet of er een g verstopt zit. Het kan GG of Gg zijn.'}]},
        {'id': '63-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
         'opdracht': 'Bij erwten is ook de vorm erfelijk. Rond (R) is dominant, gerimpeld (r) is recessief. Een ronde plant RR wordt gekruist met een gerimpelde plant rr.',
         'stappen': [{'vraag': 'Welk allel geeft de ronde plant door?', 'velden': [{'label': 'allel', 'antwoord': ['R'], 'hoofdletters': True}], 'uitleg': 'RR heeft alleen R. Elke erwt krijgt dus R van deze ouder.'},
                     {'vraag': 'Welk allel geeft de gerimpelde plant door?', 'velden': [{'label': 'allel', 'antwoord': ['r'], 'hoofdletters': True}], 'uitleg': 'rr heeft alleen r.'},
                     {'vraag': 'Wat is het genotype van de erwten van de kinderen?', 'velden': [{'label': 'genotype', 'antwoord': ['Rr', 'rR'], 'hoofdletters': True}], 'uitleg': 'Eén R van de ene ouder, één r van de andere: Rr.'},
                     {'vraag': 'Wat is hun fenotype?', 'velden': [{'label': 'kies', 'opties': ['gerimpeld', 'half rond', 'rond'], 'antwoord': 'rond'}], 'uitleg': 'R is dominant. Met één R is de erwt al rond.'},
                     {'vraag': 'Is het allel voor gerimpeld nu verdwenen?', 'velden': [{'label': 'kies', 'opties': ['ja, het is weg', 'nee, het zit er nog in', 'het is half verdwenen'], 'antwoord': 'nee, het zit er nog in'}],
                      'uitleg': 'Het recessieve allel r zit er nog in. Je ziet het alleen niet, en de plant kan het doorgeven.'}]},
    ]
    return {
        'id': '6-3', 'code': '6.3', 'blok': 6, 'blokTitel': 'Doorgeven', 'titel': 'Eigenschappen erven',
        'intro': 'Twee versies van elk gen: welke zie je, en welke zit er verstopt? Met de erwten uit de moestuin.',
        'film': {'href': 'films/basis/6-3-eigenschappen-erven.html', 'titel': 'Eigenschappen erven', 'duur': '± 3 min'},
        'meer': [{'titel': 'Monohybride kruisingen', 'href': 'films/erfelijkheid/2-monohybride-kruisingen.html', 'tekst': 'De volgende stap (havo 4 / vwo 4): kruisingsschema\'s en verhoudingen.'}],
        'begrippen': ['allel', 'dominant', 'recessief', 'genotype', 'fenotype'],
        'ophalen': [
            {'vraag': 'Wat is een allel?', 'goed': 1, 'opties': [
                {'t': 'Een opgerold stuk DNA', 'uitleg': 'Dat is een chromosoom.'},
                {'t': 'Een versie van een gen', 'uitleg': 'Goed. Van elk gen heb je twee allelen: één van elke ouder.'},
                {'t': 'Een eigenschap die je ziet', 'uitleg': 'Wat je ziet heet het fenotype. Een allel is een versie van een gen.'}]},
            {'vraag': 'Wat betekent dominant?', 'goed': 2, 'opties': [
                {'t': 'Dat allel komt het vaakst voor', 'uitleg': 'Dominant zegt niets over hoe vaak een allel voorkomt.'},
                {'t': 'Dat allel is sterker en beter', 'uitleg': 'Dominant is niet beter. Het betekent alleen: je ziet het al bij één allel.'},
                {'t': 'Dat allel zie je al bij één', 'uitleg': 'Goed. Een recessief allel zie je alleen als je er twee van hebt.'}]},
            {'vraag': 'Een erwt is geel. Geel (G) is dominant. Wat weet je zeker?', 'goed': 0, 'opties': [
                {'t': 'Genotype GG of Gg, want dat zie je niet', 'uitleg': 'Goed. Aan de kleur zie je niet of er een g verstopt zit.'},
                {'t': 'Genotype zeker GG, want hij is geel', 'uitleg': 'Gg is ook geel. Je weet het genotype dus niet zeker.'},
                {'t': 'Genotype zeker Gg, want geel wint', 'uitleg': 'GG is ook geel. Je weet alleen dat er minstens één G is.'}]},
            {'vraag': 'Een gele plant GG wordt gekruist met een groene plant gg. Hoe zien de erwten van de kinderen eruit?', 'goed': 1, 'opties': [
                {'t': 'Geelgroen: een mengsel van allebei', 'uitleg': 'Het wordt geen mengsel. G is dominant: de erwten zijn geel.'},
                {'t': 'Allemaal geel: genotype Gg', 'uitleg': 'Goed. Ze krijgen G van de ene en g van de andere ouder.'},
                {'t': 'Half geel en half groen', 'uitleg': 'Elk kind krijgt G van de gele ouder en g van de groene. Allemaal Gg, allemaal geel.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Opa zaait een paar van die gele erwten. De planten hebben allemaal grote G en kleine g (Gg). Hij kruist er twee met elkaar. In de rijpe peulen zitten veel gele erwten, maar ook een paar groene. Beide ouderplanten groeiden uit een gele erwt. Hoe kan dat?',
            'zinsstarters': ['De ouderplanten …', 'Een groene erwt …', 'Daarom …'],
            'oefening': {'id': '63-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'wat de ouderplanten dragen', 'varianten': ['verstopt', 'allebei een g', 'beide een g', 'allebei g', 'beide g', 'kleine g', 'recessieve allel', 'recessief allel', 'allel voor groen']},
                                       {'naam': 'wat een groene erwt kreeg', 'varianten': ['doorgeven', 'doorgeeft', 'doorgegeven', 'geven allebei', 'twee keer g', 'twee g', 'twee kleine', 'van elke ouder een g', 'van allebei een g', 'van beide ouders een g', 'van beide een g']},
                                       {'naam': 'wanneer je groen ziet', 'varianten': ['recessief', 'alleen als', 'alleen bij', 'pas als', 'pas bij', 'twee van']}],
                         'checklist': ['Ik zeg welke allelen de ouderplanten hebben.', 'Ik leg uit welke allelen een groene erwt heeft, en van wie.', 'Ik leg uit waarom die erwt groen is.'],
                         'model': ['Beide ouderplanten zijn Gg. Ze zijn geel, want G is dominant. Maar ze dragen allebei ook het allel g voor groen.',
                                   'Elke ouderplant geeft één allel door: G of g. Soms krijgt een erwt van allebei de ouders een g. Dan is het genotype gg.',
                                   'g is recessief: je ziet groen alleen als je twee g hebt. Een erwt met gg is dus groen, ook al waren beide ouders geel.']}},
    }


# ------------------------------------------------------------------ blokkaart 6
KNOPEN6 = {  # vlak 1200 × 790
    'celkern': (190, 60), 'DNA': (600, 60), 'gen': (1010, 60),
    'chromosoom': (600, 230), 'allel': (1010, 230),
    'gewone celdeling': (190, 400), 'geslachtscel': (600, 400), 'dominant': (1010, 400),
    'reductiedeling': (190, 570), 'bevruchting': (600, 570), 'fenotype': (1010, 570),
    'bevruchte eicel': (600, 740), 'genotype': (1010, 740),
}
LINKS6 = [
    ('celkern', 'DNA', 'bevat het'),
    ('DNA', 'gen', 'heeft als stukje een'),
    ('DNA', 'chromosoom', 'is opgerold tot een'),
    ('allel', 'gen', 'is een versie van een'),
    ('gewone celdeling', 'chromosoom', 'kopieert elk', 0.45),
    ('reductiedeling', 'geslachtscel', 'maakt een', 0.45),
    ('geslachtscel', 'bevruchting', 'smelt samen bij de'),
    ('bevruchting', 'bevruchte eicel', 'geeft een'),
    ('dominant', 'allel', 'beschrijft een'),
    ('genotype', 'fenotype', 'bepaalt (mede) het'),
]


def blok6():
    lagen = []
    alle = list(range(len(LINKS6)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([6], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de kernbegrippen van blok 6 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Twee passen er niet.', ('mengt', 'halveert')),
        ([1, 3, 5, 9], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: de celkern bevat het DNA. Eén werkwoord past nergens.', ('mengt',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('mengt', 'halveert')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN6, LINKS6, kfont=22, rand=True, lfont=20)
        lagen.append({'id': f'b6-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
                      'breed': 1200, 'hoog': 790, 'vakbreed': 190, 'vakjes': vak, 'afleiders': list(afl)})
    return {'id': 'blok-6', 'blok': 6, 'titel': 'Blokkaart Doorgeven',
            'intro': 'De kernbegrippen van blok 6 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: een zaadcel → zwemt naar → een eicel.',
            'bouwstenen': ['6-1', '6-2', '6-3'], 'voorbeeld': 'een zaadcel → zwemt naar → een eicel', 'lagen': lagen}


def alles():
    from maak import rouleer
    d63 = b63()
    twee = {st['vraag']: st['velden'][0]['opties'][:] for o in d63['lagen'] for st in o.get('stappen', []) if len(st['velden'][0].get('opties', [])) == 2}
    d63 = rouleer(d63)
    for o in d63['lagen']:
        for st in o.get('stappen', []):
            if st['vraag'] in twee:
                st['velden'][0]['opties'] = twee[st['vraag']]
    return [rouleer(b61()), rouleer(b62()), d63, blok6()]
