"""Expertpagina blok 6 Doorgeven (basis/expert.html?b=6).

Nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 6: daar stonden de familie van de leerling,
de eeneiige tweeling met litteken (raadsel 6.1), fruitvlieg, kat, aardbei met uitloper, muilezel (raadsel 6.2),
de erwten van opa met geel/groen en rond/gerimpeld (6.3); in expert 4 staat al een tomatenkas, dus geen tomaten):
1. een fokker van labradors: is een zwarte hond BB of Bb? Kruisen met een bruine hond (testkruising, Bb x bb geeft
   ongeveer de helft bruin; brug naar 'Monohybride kruisingen', waar dit de terugkruising heet).
2. de Cavendish-banaan: triploid (33 chromosomen), geen zaden, groeit uit scheuten = klonen met hetzelfde DNA,
   en daarom kwetsbaar voor één schimmelziekte (brug naar 'De mens als selectiefactor': veredelen en weinig variatie).
Geen proefje (brief).
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tekeningen6 import chrom, GROEN, _st  # noqa: E402

UITLEG_OPDR = 'Schrijf twee of drie zinnen.'


def _banaan_svg():
    """Twee cellen: wilde banaan (elk chromosoom 2 keer) en Cavendish (elk chromosoom 3 keer), met een stippellijn
    voor de reductiedeling en een vraagteken. Alleen chromosoom 1 getekend (er zijn er 11 soorten)."""
    t = lambda x, y, s, w=600, f=20: f'<text x="{x}" y="{y}" text-anchor="middle" style="font:{w} {f}px \'Source Sans 3\';fill:var(--oe-tekst);stroke:none">{s}</text>'
    cel = lambda cx, cy: f'<circle cx="{cx}" cy="{cy}" r="92" {_st("rgba(125,179,90,.10)", "var(--oe-lijn)", 2.2)}/>'
    s = cel(160, 160) + cel(480, 160)
    s += f'<g transform="translate(160,160)">{chrom(-16, 0, 96, GROEN, w=18)}{chrom(16, 0, 96, GROEN, w=18)}</g>'
    s += f'<g transform="translate(480,160)">{chrom(-34, 0, 96, GROEN, w=18)}{chrom(0, 0, 96, GROEN, w=18)}{chrom(34, 0, 96, GROEN, w=18)}</g>'
    # stippellijn = reductiedeling: bij de wilde banaan netjes 1 | 1, bij de Cavendish 2 | 1 met een vraagteken
    s += '<path d="M160,58 V262" style="stroke:var(--oe-lijn);stroke-width:2.5;stroke-dasharray:8 7"/>'
    s += '<path d="M497,58 V262" style="stroke:var(--oe-lijn);stroke-width:2.5;stroke-dasharray:8 7"/>'
    s += t(560, 92, '?', 800, 34)
    s += t(160, 36, 'wilde banaan', 700) + t(480, 36, 'Cavendish', 700)
    s += t(160, 290, 'chromosoom 1: twee keer') + t(480, 290, 'chromosoom 1: drie keer')
    s += t(320, 316, 'stippellijn = de reductiedeling', 400, 16)
    return s


def data():
    return {
        'id': 'expert-6', 'blok': 6, 'titel': 'Expert · Doorgeven',
        'intro': 'Je gebruikt allelen, chromosomen en celdeling in nieuwe situaties: een hondenfokker die een allel opspoort, en een banaan die geen zaden maakt.',
        'opdrachten': [
            {'id': 'e6-1', 'titel': 'Een verstopt allel bij labradors', 'sub': 'Hoe weet een fokker wat een zwarte hond kan doorgeven?',
             # bron: UC Davis Veterinary Genetics Laboratory, 'Yellow, chocolate and black Labrador Retriever puppies'
             #   (healthtopics.vetmed.ucdavis.edu/node/1281): 'the black coat color (B) is dominant to the chocolate (b)';
             #   bruin (chocolade) alleen bij bb. Geel komt van een ander gen (E/e); daarom 'we kijken alleen naar zwarte en bruine'.
             #   Bb x bb geeft verwacht 1 : 1 zwart : bruin (gewone mendelsplitsing); 'ongeveer de helft'.
             'context': ['Bij labradors is zwart (B) dominant over bruin (b). We kijken alleen naar zwarte en bruine labradors. Een bruine labrador heeft dus altijd bb.',
                         'Een fokker heeft een zwarte reu. Is hij BB of Bb? Aan zijn vacht zie je dat niet. De fokker laat hem pups krijgen met een bruine teef. Daarna kijkt hij naar de kleur van de pups.'],
             'oefeningen': [
                 {'id': 'e6-1a', 'soort': 'puzzel', 'titel': 'Stel: de reu is BB',
                  'opdracht': 'Elke ouder geeft per pup één allel door. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Welk allel geeft de bruine teef aan elke pup?',
                       'velden': [{'label': 'kies', 'opties': ['altijd een kleine b', 'altijd een grote B', 'soms B en soms b'], 'antwoord': 'altijd een kleine b'}],
                       'uitleg': 'De teef is bruin, dus bb. Ze heeft alleen kleine b om door te geven.'},
                      {'vraag': 'Stel dat de reu BB is. Welk allel geeft hij aan elke pup?',
                       'velden': [{'label': 'kies', 'opties': ['altijd een grote B', 'altijd een kleine b', 'soms B en soms b'], 'antwoord': 'altijd een grote B'}],
                       'uitleg': 'Een reu met BB heeft alleen grote B om door te geven.'},
                      {'vraag': 'Welke kleur hebben de pups dan?',
                       'velden': [{'label': 'kies', 'opties': ['allemaal zwart, want ze zijn Bb', 'allemaal bruin, want de teef is bb', 'half zwart, half bruin, want het mengt'], 'antwoord': 'allemaal zwart, want ze zijn Bb'}],
                       'uitleg': 'Elke pup krijgt B van de reu en b van de teef: Bb. Zwart is dominant, dus alle pups zijn zwart.'}]},
                 {'id': 'e6-1b', 'soort': 'puzzel', 'titel': 'Stel: de reu is Bb',
                  'opdracht': 'Nu de andere mogelijkheid. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Welk allel geeft een reu met Bb aan een pup?',
                       'velden': [{'label': 'kies', 'opties': ['B of b, elk bij ongeveer de helft', 'alleen B, want zwart is dominant', 'B en b allebei aan dezelfde pup'], 'antwoord': 'B of b, elk bij ongeveer de helft'}],
                       'uitleg': 'Elke zaadcel krijgt maar één van de twee allelen: de helft B, de helft b. Dominant zegt niets over welk allel vaker doorgaat.'},
                      {'vraag': 'Een pup krijgt b van de reu en b van de teef. Welke kleur heeft hij?',
                       'velden': [{'label': 'kies', 'opties': ['bruin', 'zwart', 'grijs'], 'antwoord': 'bruin'}],
                       'uitleg': 'Met bb is er geen allel voor zwart: de pup is bruin.'},
                      {'vraag': 'Welk deel van de pups is dan ongeveer bruin?',
                       'velden': [{'label': 'kies', 'opties': ['ongeveer de helft', 'ongeveer een kwart', 'geen enkele pup'], 'antwoord': 'ongeveer de helft'}],
                       'uitleg': 'Van de teef komt altijd b. Van de reu komt bij ongeveer de helft b. Die pups zijn bb: bruin. Een kwart krijg je pas als beide ouders Bb zijn; dat reken je uit in havo 4 / vwo 4.'}]},
                 {'id': 'e6-1c', 'soort': 'uitleg', 'titel': 'Leg het uit: de uitslag',
                  'opdracht': 'Er worden zes pups geboren: vier zwarte en twee bruine. Wat weet de fokker nu over de zwarte reu? Leg uit hoe hij dat weet. ' + UITLEG_OPDR,
                  'zinsstarters': ['Een bruine pup …', 'De zwarte reu …'],
                  'begrippen': [
                      {'naam': 'allelen van de pup', 'varianten': ['twee kleine', 'twee keer kleine', 'twee keer de kleine', 'twee keer b', 'twee recessieve', 'twee allelen voor bruin', 'twee keer het allel voor bruin', 'geen grote', 'alleen kleine', 'pups zijn bb', 'pup is bb', 'pups hebben bb', 'pup heeft bb', 'een b van', 'twee b']},
                      {'naam': 'herkomst', 'varianten': ['van beide ouders', 'van allebei', 'van elke ouder', 'van iedere ouder', 'van de reu', 'van de vader', 'van de zwarte', 'van de andere ouder', 'van hem']},
                      {'naam': 'conclusie', 'varianten': ['een verstopte', 'verstopt', 'een grote en een kleine', 'een grote en een kleine b', 'heterozygoot', 'draagt een kleine', 'heeft een kleine', 'heeft ook een kleine', 'ook een kleine', 'drager', 'niet bb', 'kan niet bb', 'en een kleine', 'een kleine b', 'kleine b heeft']}],
                  'checklist': ['Ik zeg welke allelen een bruine pup heeft.', 'Ik zeg van wie de pup die allelen kreeg.', 'Ik trek een conclusie over de zwarte reu.'],
                  'model': ['Bruin is recessief. Een bruine pup heeft dus twee keer de kleine b (bb).',
                            'Eén b kreeg de pup van de bruine teef. De andere b moet van de zwarte reu komen.',
                            'De reu heeft dus een verstopte kleine b: hij is Bb. Was hij BB geweest, dan waren alle pups zwart. Vier zwart en twee bruin past bij \'ongeveer de helft\': bij zes pups speelt toeval mee.']}],
             'brug': {'titel': 'Monohybride kruisingen', 'href': 'films/erfelijkheid/2-monohybride-kruisingen.html',
                      'tekst': 'Je leert het kruisingsschema maken en met kansen rekenen. Deze proef van de fokker heet daar de terugkruising.'}},
            {'id': 'e6-2', 'titel': 'Een banaan zonder zaden', 'sub': 'Waarom is één schimmel een gevaar voor bijna alle bananen in de winkel?',
             # bron: Britannica 'banana plant': Cavendish = AAA, triploïd; 'the sterile clones'; 'each banana variety is propagated
             #   clonally'; nieuwe planten uit 'suckers, or shoots, which arise from the rhizome'; 'lack of genetic diversity leaves
             #   it equally vulnerable' (Panamaziekte Tropical Race 4, sinds de jaren 1990); Gros Michel eind jaren 1950 opgegeven.
             # bron: Heslop-Harrison, Banana molecular cytogenetics (le.ac.uk/biology/phh4/openpubs/bananacytogenetics.htm):
             #   triploïde bananen 2n = 3x = 33, 'The triploid bananas are sterile'; diploïde wilde soorten 2n = 2x = 22 (x = 11).
             #   'Bijna alle bananen in de supermarkt' = Cavendish: veel genoemd (o.a. Britannica: exportbanaan); bewust 'bijna'.
             'context': ['Bijna alle bananen in de supermarkt zijn van één ras: de Cavendish. Een Cavendish-plant maakt geen zaden. Nieuwe planten groeien als scheuten uit de wortelstok van een oude plant.',
                         'Een wilde banaan heeft 22 chromosomen: elk chromosoom twee keer. De Cavendish heeft er 33: elk chromosoom drie keer.',
                         'Sinds de jaren negentig verspreidt zich een schimmelziekte die Cavendish-planten doodt.'],
             'svg': _banaan_svg(), 'breed': 640, 'hoog': 330,
             'alt': 'Links een cel van een wilde banaan met chromosoom 1 twee keer, rechts een cel van de Cavendish met chromosoom 1 drie keer, elk met een stippellijn voor de reductiedeling: bij de wilde banaan één chromosoom aan elke kant, bij de Cavendish twee aan de ene en één aan de andere kant, met een vraagteken.',
             'oefeningen': [
                 {'id': 'e6-2a', 'soort': 'puzzel', 'titel': 'Tellen en delen',
                  'opdracht': 'Gebruik wat je weet over de reductiedeling en de gewone celdeling.',
                  'stappen': [
                      {'vraag': 'Een wilde banaan heeft 22 chromosomen. Hoeveel chromosomen heeft een eicel van een wilde banaan?',
                       'velden': [{'label': 'aantal', 'antwoord': 11}],
                       'uitleg': 'Bij de reductiedeling gaat van elk paar één chromosoom mee: 22 / 2 = 11.',
                       'tip': 'Een geslachtscel krijgt de helft.'},
                      {'vraag': 'De Cavendish heeft elk chromosoom drie keer. Bij de reductiedeling moeten ze over twee cellen. Lukt dat eerlijk? Kijk naar de tekening.',
                       'velden': [{'label': 'kies', 'opties': ['nee, de ene cel krijgt er één meer', 'ja, elke cel krijgt er anderhalf', 'ja, het derde chromosoom verdwijnt'], 'antwoord': 'nee, de ene cel krijgt er één meer'}],
                       'uitleg': 'Drie kun je niet eerlijk in twee delen, en een half chromosoom bestaat niet. De eicellen en stuifmeelkorrels krijgen verkeerde aantallen en werken bijna nooit. Daarom maakt de Cavendish geen zaden.'},
                      {'vraag': 'Een nieuwe Cavendish groeit als scheut uit de oude plant. Welke deling maakt de cellen van die scheut?',
                       'velden': [{'label': 'kies', 'opties': ['de gewone celdeling', 'de reductiedeling', 'de bevruchting'], 'antwoord': 'de gewone celdeling'}],
                       'uitleg': 'Bij de gewone celdeling kopieert de cel alle 33 chromosomen en krijgt elke nieuwe cel ze allemaal. Er is geen bevruchting.'},
                      {'vraag': 'Hoe verschillen twee Cavendish-planten in hun DNA?',
                       'velden': [{'label': 'kies', 'opties': ['bijna niet: ze hebben (bijna) hetzelfde DNA', 'een beetje, zoals broer en zus', 'veel: elke plant is weer nieuw'], 'antwoord': 'bijna niet: ze hebben (bijna) hetzelfde DNA'}],
                       'uitleg': 'Alle Cavendish-planten komen van scheuten, door gewone celdeling. Ze zijn klonen: (bijna) hetzelfde DNA. Een broer en zus verschillen wel, want zij kregen elk een andere mix van hun ouders.'}]},
                 {'id': 'e6-2b', 'soort': 'uitleg', 'titel': 'Leg het uit: één ziekte voor allemaal',
                  'opdracht': '(1) De schimmel kan een Cavendish-plant doden. Waarom is dat een gevaar voor bijna alle Cavendish-bananen op de wereld? (2) Bij wilde bananen, die uit zaad groeien, is het gevaar kleiner. Waarom? ' + UITLEG_OPDR,
                  'zinsstarters': ['De Cavendish-planten …', 'De schimmel …', 'Wilde bananen …'],
                  'begrippen': [
                      {'naam': 'DNA van de planten', 'varianten': ['hetzelfde dna', 'zelfde dna', 'zelfde genen', 'dezelfde genen', 'zelfde allelen', 'dezelfde allelen', 'kloon', 'klonen', 'identiek', 'allemaal gelijk', 'precies gelijk', 'allemaal hetzelfde', 'zijn hetzelfde', 'genetisch gelijk']},
                      {'naam': 'gevolg van de ziekte', 'varianten': ['allemaal ziek', 'allemaal dood', 'alle planten', 'allemaal even', 'net zo vatbaar', 'vatbaar', 'geen enkele', 'niet een', 'geen plant', 'kan ze allemaal', 'ze allemaal', 'allemaal doden', 'bij allemaal', 'bij alle']},
                      {'naam': 'wat zaad anders maakt', 'varianten': ['variatie', 'verschillend', 'verschillen', 'ander dna', 'andere dna', 'anders dna', 'andere allelen', 'andere genen', 'nieuwe mix', 'een mix', 'bevruchting', 'geslachtelijk', 'twee ouders', 'reductiedeling']}],
                  'checklist': ['Ik zeg hoe het DNA van de Cavendish-planten op elkaar lijkt.', 'Ik leg uit wat de schimmel daardoor met alle planten kan doen.', 'Ik vergelijk met planten die uit zaad groeien.'],
                  'model': ['(1) De Cavendish-planten groeien uit scheuten, door gewone celdeling. Ze hebben allemaal precies hetzelfde DNA.',
                            'Kan de schimmel één plant doden, dan kan hij dat bij de andere planten ook: geen enkele plant is anders.',
                            '(2) Wilde bananen groeien uit zaad. Elk zaadje kreeg via de bevruchting een nieuwe mix van allelen van twee ouders. Daardoor verschillen de planten, en kunnen er planten tussen zitten die de ziekte beter aankunnen.']}],
             'brug': {'titel': 'De mens als selectiefactor', 'href': 'films/evolutie/4-de-mens-als-selectiefactor.html',
                      'tekst': 'Hoe mensen planten en dieren veredelen en fokken, en waarom weinig variatie (inteelt) een risico is.'}},
        ],
        'proefje': None,
    }
