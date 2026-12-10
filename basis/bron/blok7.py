"""Opdrachten blok 7 Samenleven (7.1, 7.2, 7.3 en de blokkaart). Aangeroepen door maak.py (zoals blok5.py en blok6.py)."""
from maak import labelschema, blokkaart_svg, RAADSEL_OPDR
import tekeningen7 as T7

BIO, ABIO, NIET = 'biotisch', 'abiotisch', 'hoort niet bij het ecosysteem'


def _stap(vraag, opties, antwoord, uitleg):
    return {'vraag': vraag, 'velden': [{'label': 'kies', 'opties': list(opties), 'antwoord': antwoord}], 'uitleg': uitleg}


# ------------------------------------------------------------------ 7.1 Ecosysteem
def b71():
    svg, _ = T7.poel()
    lagen = [
        {'id': '71-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': svg, 'breed': 640, 'hoog': 430,
         'opdracht': 'De poel in het park. Voorgedaan: de kikker leeft, dus hij is een biotische factor. De zon leeft niet: het licht is een abiotische factor.',
         'stappen': [_stap('Het water in de poel: biotisch of abiotisch?', (BIO, 'alleen de kikker heeft er iets aan', ABIO), ABIO, 'Water leeft niet, maar is wel heel belangrijk voor alles wat in de poel leeft: een abiotische factor.')]},
        {'id': '71-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': svg, 'breed': 640, 'hoog': 430,
         'opdracht': 'Biotisch of abiotisch? Of hoort het er niet bij?',
         'stappen': [_stap('Het riet aan de oever', (ABIO, BIO, NIET), BIO, 'Riet is een plant: levend, dus biotisch.'),
                     _stap('De temperatuur van het water', (BIO, NIET, ABIO), ABIO, 'Temperatuur leeft niet: abiotisch. Toch bepaalt hij veel, bv. of de kikker actief is.'),
                     _stap('Het licht van de zon', (NIET, ABIO, BIO), ABIO, 'Licht hoort ook bij het ecosysteem. Het is een abiotische factor: zonder licht groeien de waterplanten niet.'),
                     _stap('Een reiger (niet getekend) die in de poel kikkers vangt', (BIO, ABIO, NIET), BIO, 'Voor de kikkers is de reiger een biotische factor: een vijand.')]},
        {'id': '71-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
         'opdracht': 'Welk woord past bij de beschrijving? Kies uit populatie, levensgemeenschap en ecosysteem.',
         'stappen': [_stap('Alle kikkers in de poel', ('levensgemeenschap', 'ecosysteem', 'populatie'), 'populatie', 'Eén soort op één plek: een populatie.'),
                     _stap('Alle planten, dieren, algen en bacteriën in de poel samen', ('populatie', 'levensgemeenschap', 'ecosysteem'), 'levensgemeenschap', 'Alle populaties samen: de levensgemeenschap. Zonder de niet-levende dingen.'),
                     _stap('Alles in de poel: alle organismen én het water, het licht en de temperatuur', ('ecosysteem', 'populatie', 'levensgemeenschap'), 'ecosysteem', 'Levend en niet-levend samen: het ecosysteem.'),
                     _stap('In de winter is het water koud. Wat doet de kikker in het koude water?', ('hij wordt traag en rust', 'hij zwemt sneller rond', 'hij eet juist meer'), 'hij wordt traag en rust', 'Een koud lichaam werkt traag. De kikker rust, bijvoorbeeld op de bodem.'),
                     _stap('Waterplanten maken zuurstof in het water. Wat laat dat zien?', ('organismen veranderen ook abiotische factoren', 'zuurstof is een biotische factor', 'planten horen niet bij het ecosysteem'), 'organismen veranderen ook abiotische factoren', 'Zuurstof leeft niet (abiotisch), maar de planten maken hem: organismen veranderen hun omgeving ook.')]},
    ]
    return {
        'id': '7-1', 'code': '7.1', 'blok': 7, 'blokTitel': 'Samenleven', 'titel': 'Ecosysteem: biotisch en abiotisch',
        'intro': 'Wat leeft er in de poel, en wat niet? En wat hebben ze met elkaar te maken?',
        'film': {'href': 'films/basis/7-1-ecosysteem.html', 'titel': 'Ecosysteem: biotisch en abiotisch', 'duur': '± 3 min'},
        'meer': [{'titel': 'Waar past een soort?', 'href': 'films/ecologie/2-waar-past-een-soort.html', 'tekst': 'Een langere film (havo 4 / vwo 4) over abiotische en biotische factoren.'}],
        'begrippen': ['ecosysteem', 'biotische factor', 'abiotische factor', 'populatie', 'levensgemeenschap'],
        'terugblik': {'titel': 'Eerst even terug: blok 1 en 4', 'tekst': 'Drie vragen uit eerdere blokken. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 1.2, 4.1 en 4.2.', 'vragen': [
            {'vraag': 'Alle meerkoeten op één meer samen noem je een … (1.2)', 'goed': 2, 'opties': [
                {'t': 'organisme', 'uitleg': 'Een organisme is één individu, bijvoorbeeld één meerkoet.'},
                {'t': 'weefsel', 'uitleg': 'Een weefsel is een groep cellen in één lichaam.'},
                {'t': 'populatie', 'uitleg': 'Goed. Eén soort op één plek.'}]},
            {'vraag': 'Wat maakt een plant bij fotosynthese? (4.1)', 'goed': 1, 'opties': [
                {'t': 'koolstofdioxide en water', 'uitleg': 'Dat zijn de stoffen die de plant opneemt.'},
                {'t': 'glucose en zuurstof', 'uitleg': 'Goed. Met licht als energie.'},
                {'t': 'mineralen en warmte', 'uitleg': 'Mineralen neemt een plant op, hij maakt ze niet.'}]},
            {'vraag': 'Wat komt er vrij bij verbranding in je cellen? (4.2)', 'goed': 0, 'opties': [
                {'t': 'koolstofdioxide, water en energie', 'uitleg': 'Goed. Glucose en zuurstof worden verbrand.'},
                {'t': 'glucose, zuurstof en energie', 'uitleg': 'Dat zijn de stoffen die je cellen gebruiken, niet wat er vrijkomt.'},
                {'t': 'zuurstof, water en mineralen', 'uitleg': 'Zuurstof wordt verbruikt, niet gemaakt.'}]}]},
        'ophalen': [
            {'vraag': 'Wat is een abiotische factor?', 'goed': 0, 'opties': [
                {'t': 'Iets niet-levends, zoals licht', 'uitleg': 'Goed. Ook temperatuur, water, zuurstof en de bodem.'},
                {'t': 'Een dier dat een ander dier eet', 'uitleg': 'Dat is iets levends: een biotische factor.'},
                {'t': 'Een plant die zuurstof maakt', 'uitleg': 'Een plant leeft: biotisch. De zuurstof zelf is wel abiotisch.'}]},
            {'vraag': 'Wat is een populatie?', 'goed': 2, 'opties': [
                {'t': 'Alle dieren in deze poel', 'uitleg': 'Dat zijn veel soorten. Een populatie is één soort.'},
                {'t': 'Eén kikker met zijn jongen', 'uitleg': 'Een populatie is groter: alle individuen van één soort op één plek.'},
                {'t': 'Alle kikkers in deze poel', 'uitleg': 'Goed. Eén soort op één plek.'}]},
            {'vraag': 'Welke is een biotische factor voor een kikker?', 'goed': 1, 'opties': [
                {'t': 'De temperatuur van het water', 'uitleg': 'Temperatuur leeft niet: abiotisch.'},
                {'t': 'Een reiger die kikkers eet', 'uitleg': 'Goed. Een vijand is levend: biotisch.'},
                {'t': 'Het licht van de zon', 'uitleg': 'Licht leeft niet: abiotisch.'}]},
            {'vraag': 'Wat hoort bij een ecosysteem?', 'goed': 0, 'opties': [
                {'t': 'De organismen én hun omgeving', 'uitleg': 'Goed. Levend en niet-levend samen.'},
                {'t': 'Alleen de dieren en planten', 'uitleg': 'Ook water, licht en temperatuur horen erbij.'},
                {'t': 'Alleen de populatie van één soort', 'uitleg': 'Een ecosysteem heeft alle soorten én de niet-levende omgeving.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'In een bos worden veel hoge bomen gekapt. Een jaar later groeien op de bosgrond ineens veel meer bloemen en struikjes. (1) Hoe kan dat? (2) Noem een biotische en een abiotische factor die veranderd is.',
            'zinsstarters': ['De bomen …', 'Op de bosgrond …', 'Daardoor …'],
            'oefening': {'id': '71-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'wat er weg is', 'varianten': ['bomen weg', 'boom weg', 'minder bomen', 'gekapt', 'kappen', 'kap', 'omgehakt', 'verdwe', 'geen bomen', 'zijn weg', 'bomen staan er niet']},
                                       {'naam': 'wat er meer is', 'varianten': ['meer licht', 'meer zon', 'licht', 'zonlicht', 'schaduw', 'warmer', 'temperatuur', 'vocht']},
                                       {'naam': 'gevolg voor de planten', 'varianten': ['fotosynthese', 'voedsel maken', 'meer voedsel', 'beter groeien', 'groeien beter', 'meer energie', 'glucose', 'groeien meer', 'kunnen groeien', 'meer groei', 'gaan groeien']}],
                         'checklist': ['Ik noem wat er veranderd is.', 'Ik zeg welke factor biotisch is en welke abiotisch.', 'Ik leg uit waarom de bloemen beter groeien.'],
                         'model': ['De hoge bomen zijn weg. Bomen zijn levend: een biotische factor die veranderd is.',
                                   'Daardoor komt er veel meer licht op de bosgrond. Licht is een abiotische factor.',
                                   'Met meer licht kunnen de kleine planten meer fotosynthese doen: ze maken meer voedsel en groeien beter. Zo verandert één factor het hele ecosysteem. Ook de temperatuur of het vocht kan veranderen.']}},
    }


# ------------------------------------------------------------------ 7.2 Voedselketens
P72 = {'producent': (90, 210), 'consument': (450, 220), 'reducent': (520, 400)}
UITLEG72 = {'producent': 'kroos maakt zijn eigen voedsel met licht',
            'consument': 'de kikker eet andere organismen (hier slakken)',
            'reducent': 'schimmels en bacteriën breken het dode blad af tot mineralen en koolstofdioxide. Mineralen zijn opgeloste stoffen in bodem en water die planten nodig hebben om te groeien. Reducenten verbranden de resten, net als jouw cellen (4.2)'}


def b72():
    lagen = []
    for k, (open_, titel, opdr, afl) in enumerate([
        (['reducent'], 'Kaart 1 · bijna alles gegeven', 'Een voedselketen in de poel. De gouden pijlen wijzen naar wie er eet. Onderin een dood blad. Sleep de goede naam naar het vakje. Twee namen horen er niet bij.', ('carnivoor', 'parasiet')),
        (['producent', 'reducent'], 'Kaart 2 · de helft zelf', 'Eén naam staat er al. Zet de andere twee op de goede plek. Twee namen horen er niet bij.', ('carnivoor', 'parasiet')),
    ]):
        o = labelschema(T7.keten, P72, open_, f'72-laag{k+1}', titel, opdr, afl, breed=640, hoog=440, vakbreed=130)
        for v in o['vakjes']:
            v['uitleg'] = UITLEG72[v['naam']]
        lagen.append(o)
    lagen.append({'id': '72-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
                  'opdracht': 'In een poel eten slakken kroos. Kikkers eten slakken. Reigers eten kikkers. Schimmels en bacteriën breken dode resten af.',
                  'stappen': [_stap('Wat is de producent?', ('de slak', 'de reiger', 'het kroos'), 'het kroos', 'Kroos maakt zijn eigen voedsel met licht.'),
                              _stap('Hoe teken je de pijl tussen slak en kikker?', ('slak → kikker', 'kikker → slak', 'geen pijl nodig'), 'slak → kikker', 'De pijl wijst naar wie er eet: van slak naar kikker.'),
                              _stap('Alle kikkers verdwijnen uit de poel. Wat verwacht je eerst bij de slakken?', ('er komen minder slakken', 'er gebeurt niets', 'er komen meer slakken'), 'er komen meer slakken', 'Er is niemand meer die ze eet. Eén soort weg raakt dus ook andere soorten.'),
                              _stap('En met de reigers in de poel?', ('ze vinden minder voedsel', 'ze vinden meer voedsel', 'ze worden producent'), 'ze vinden minder voedsel', 'Reigers eten kikkers. Zonder kikkers moeten ze ander voedsel zoeken of vertrekken.'),
                              _stap('Een reiger sterft. Wat gebeurt er met de stoffen in zijn lichaam?', ('ze verdwijnen voorgoed', 'reducenten maken er mineralen van', 'ze worden meteen nieuw kroos'), 'reducenten maken er mineralen van', 'Schimmels en bacteriën breken de resten af. De mineralen gebruiken planten weer: de stoffen gaan rond.')]})
    return {
        'id': '7-2', 'code': '7.2', 'blok': 7, 'blokTitel': 'Samenleven', 'titel': 'Voedselketens, -webben en kringlopen',
        'intro': 'Wie eet wie in de poel, en waar blijft het dode blad? Producenten, consumenten en reducenten.',
        'film': {'href': 'films/basis/7-2-voedselketens-en-kringlopen.html', 'titel': 'Voedselketens, -webben en kringlopen', 'duur': '± 3 min'},
        'meer': [{'titel': 'Wie eet wie?', 'href': 'films/ecologie/3-wie-eet-wie.html', 'tekst': 'Een langere film (havo 4 / vwo 4) over voedselketens en voedselwebben.'}],
        'begrippen': ['producent', 'consument', 'reducent', 'voedselketen', 'voedselweb'],
        'ophalen': [
            {'vraag': 'Wat is een producent?', 'goed': 0, 'opties': [
                {'t': 'Maakt zijn eigen voedsel met licht', 'uitleg': 'Goed. Planten en algen.'},
                {'t': 'Eet planten en algen in de poel op', 'uitleg': 'Dat is een consument.'},
                {'t': 'Breekt dode resten in de bodem af', 'uitleg': 'Dat is een reducent.'}]},
            {'vraag': 'Waar wijst de pijl in een voedselketen naartoe?', 'goed': 2, 'opties': [
                {'t': 'Naar wie er gegeten wordt', 'uitleg': 'Andersom: de pijl gaat van het voedsel naar de eter.'},
                {'t': 'Naar het grootste dier in de keten', 'uitleg': 'Grootte maakt niet uit. De pijl wijst naar wie er eet.'},
                {'t': 'Naar wie er eet', 'uitleg': 'Goed. Kroos → slak: de slak eet het kroos.'}]},
            {'vraag': 'Wat doen reducenten?', 'goed': 1, 'opties': [
                {'t': 'Ze maken voedsel met behulp van licht', 'uitleg': 'Dat doen producenten.'},
                {'t': 'Ze breken dode resten af tot mineralen', 'uitleg': 'Goed. Ze breken dode resten af tot mineralen en koolstofdioxide. Mineralen zijn opgeloste stoffen in bodem en water die planten nodig hebben om te groeien.'},
                {'t': 'Ze eten levende dieren en planten op', 'uitleg': 'Dat doen consumenten.'}]},
            {'vraag': 'Waar halen planten hun voedsel vandaan?', 'goed': 0, 'opties': [
                {'t': 'Ze maken het zelf met licht', 'uitleg': 'Goed. Uit de bodem halen ze water en mineralen.'},
                {'t': 'Ze halen het uit de bodem', 'uitleg': 'Uit de bodem komen water en mineralen. Hun voedsel (glucose) maken ze zelf met licht.'},
                {'t': 'Ze krijgen het van dieren', 'uitleg': 'Planten maken hun voedsel zelf met licht.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Je wilt een afgesloten glazen bol maken met leven erin. Er mag jarenlang niets in of uit, behalve licht. (1) Welke soorten organismen moeten er minstens in? (2) En waarom?',
            'zinsstarters': ['In de bol …', 'Het licht …', 'Als er niets in of uit mag …'],
            'oefening': {'id': '72-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'wie voedsel maakt', 'varianten': ['producent', 'planten', 'waterplant', 'alg', 'fotosynthese']},
                                       {'naam': 'wie opruimt', 'varianten': ['reducent', 'bacterie', 'schimmel']},
                                       {'naam': 'wat mag', 'varianten': ['hoeven niet', 'hoeft niet', 'hoeven er niet', 'hoeft er niet', 'hoeven geen', 'geen dieren', 'zonder dieren', 'dieren niet', 'niet nodig', 'niet per se', 'mag wel', 'mogen wel']}],
                         'checklist': ['Ik noem welke organismen er minstens in moeten.', 'Ik leg uit waarom elk nodig is.', 'Ik zeg of er ook dieren in moeten.'],
                         'model': ['Er moeten producenten in, zoals waterplanten of algen. Met het licht maken zij voedsel en zuurstof.',
                                   'Er moeten ook reducenten in: bacteriën en schimmels. Zij breken dode resten af tot mineralen en koolstofdioxide. Zonder hen raken de mineralen op en ligt alles vol dode resten.',
                                   'Consumenten (bijvoorbeeld kleine kreeftjes) mogen erin, maar zijn niet per se nodig. De stoffen gaan rond; alleen het licht komt er steeds bij.']}},
    }


# ------------------------------------------------------------------ 7.3 Evolutie
def b73():
    lagen = [
        {'id': '73-laag1', 'soort': 'puzzel', 'titel': 'Kaart 1 · bijna alles voorgedaan', 'svg': T7.kevers(10, 10, weg=(10, 11, 13, 14, 16, 18, 19, 3)), 'breed': 600, 'hoog': 190,
         'opdracht': 'Op groene bladeren leven groene en bruine kevers. Vogels vangen de kevers die ze goed zien (kruisjes). Voorgedaan: van de 10 bruine kevers zijn er 7 gevangen.',
         'stappen': [_stap('Welke kevers overleven hier vaker?', ('de bruine kevers', 'de groene kevers', 'allebei evenveel'), 'de groene kevers', 'Op een groen blad zien vogels de groene kevers slecht. Er overleven 9 van de 10 groene, en maar 3 van de 10 bruine.')]},
        {'id': '73-laag2', 'soort': 'puzzel', 'titel': 'Kaart 2 · de helft zelf', 'svg': T7.kevers(16, 4), 'breed': 600, 'hoog': 190,
         'opdracht': 'De kevers die overleven krijgen jongen. De kleur is erfelijk. Een paar generaties later ziet de populatie er zo uit.',
         'stappen': [{'vraag': 'Hoeveel van de 20 kevers zijn nu groen?', 'velden': [{'label': 'kevers', 'antwoord': 16}], 'uitleg': '16 groen, 4 bruin. Eerst was dat 10 en 10.'},
                     _stap('Hoe heet het als de verhouding in de populatie over generaties verandert?', ('mutatie', 'evolutie', 'aanpassing'), 'evolutie', 'Een populatie die over veel generaties verandert: evolutie. Een aanpassing is een eigenschap die helpt om te overleven. Hier gaat het om de hele populatie.'),
                     _stap('Hoe komt het dat er nu meer groene kevers zijn?', ('Bruine kevers werden groen omdat dat nodig was', 'Groene kevers overleefden vaker en kregen meer jongen', 'Bruine kevers werden groen door het groene voedsel'), 'Groene kevers overleefden vaker en kregen meer jongen', 'Een kever verandert niet van kleur. De groene overleefden vaker en kregen meer jongen.')]},
        {'id': '73-laag3', 'soort': 'puzzel', 'titel': 'Kaart 3 · helemaal zelf',
         'opdracht': 'In het hoge noorden leven hazen. Sommige hebben in de winter een witte vacht, andere een bruine. De vachtkleur is erfelijk. In de winter ligt er lang sneeuw.',
         'stappen': [_stap('Wat is hier de variatie?', ('de sneeuw in de winter', 'witte en bruine vachten', 'de vossen die hazen jagen'), 'witte en bruine vachten', 'Variatie = verschillen tussen individuen van één soort.'),
                     _stap('Welke hazen worden in de sneeuw vaker gevangen door vossen?', ('de witte', 'de bruine', 'allebei evenveel'), 'de bruine', 'Een bruine haas valt op in de sneeuw.'),
                     _stap('Wat gebeurt er over veel generaties?', ('steeds meer witte hazen', 'de bruine worden wit', 'er verandert niets'), 'steeds meer witte hazen', 'De witte overleven vaker en krijgen meer jongen: natuurlijke selectie.'),
                     _stap('Door het warmere klimaat ligt er minder lang sneeuw. Wat verwacht je dan?', ('nog meer witte hazen', 'meer bruine hazen', 'alle hazen worden grijs'), 'meer bruine hazen', 'Nu valt een witte haas op op de bruine grond. De omgeving bepaalt welke variant het beste past.'),
                     _stap('Een witte vacht in de sneeuw is een …', ('mutatie', 'aanpassing', 'populatie'), 'aanpassing', 'Een eigenschap die helpt om te overleven in een omgeving: een aanpassing.')]},
    ]
    return {
        'id': '7-3', 'code': '7.3', 'blok': 7, 'blokTitel': 'Samenleven', 'titel': 'Evolutie: variatie en selectie',
        'intro': 'Hoe verandert een populatie over generaties? Variatie, natuurlijke selectie en evolutie.',
        'film': {'href': 'films/basis/7-3-evolutie.html', 'titel': 'Evolutie: variatie en selectie', 'duur': '± 3 min'},
        'meer': [{'titel': 'Natuurlijke selectie', 'href': 'films/evolutie/2-natuurlijke-selectie.html', 'tekst': 'Een langere film (havo 4 / vwo 4) met de vinken op Daphne Major.'}],
        'begrippen': ['variatie', 'natuurlijke selectie', 'aanpassing', 'evolutie', 'mutatie'],
        'terugblik': {'titel': 'Eerst even terug: blok 6 Doorgeven', 'tekst': 'Drie vragen uit blok 6. Telt niet mee voor je niveau. Weet je het niet meer? Kijk nog eens bij 6.2 en 6.3.', 'vragen': [
            {'vraag': 'Waarom zijn twee kinderen van dezelfde ouders niet identiek? (6.2)', 'goed': 2, 'opties': [
                {'t': 'Het ene kind kreeg meer chromosomen mee', 'uitleg': 'Elk kind krijgt evenveel: 23 chromosomen van elke ouder.'},
                {'t': 'Het ene kind kreeg maar één ouder mee', 'uitleg': 'Elk kind krijgt van allebei de ouders de helft.'},
                {'t': 'Elk kind kreeg een andere mix van allelen', 'uitleg': 'Goed. Elke eicel en zaadcel is anders.'}]},
            {'vraag': 'Een gen bestaat in verschillende versies. Hoe heten die versies? (6.3)', 'goed': 1, 'opties': [
                {'t': 'chromosomen', 'uitleg': 'Een chromosoom is een opgerold stuk DNA met veel genen.'},
                {'t': 'allelen', 'uitleg': 'Goed. Van elk gen heb je er twee.'},
                {'t': 'fenotypen', 'uitleg': 'Het fenotype is wat je aan iemand ziet.'}]},
            {'vraag': 'Hoeveel chromosomen heeft een zaadcel van een mens? (6.2)', 'goed': 0, 'opties': [
                {'t': '23', 'uitleg': 'Goed. Bij de bevruchting komt er 23 van de eicel bij: 46.'},
                {'t': '46', 'uitleg': 'Dan zou een baby er 92 krijgen.'},
                {'t': '92', 'uitleg': 'Een lichaamscel heeft er 46, een zaadcel de helft.'}]}]},
        'ophalen': [
            {'vraag': 'Wat is variatie?', 'goed': 1, 'opties': [
                {'t': 'Een dier dat zich aanpast', 'uitleg': 'Een individu past zich niet zelf aan. Variatie gaat over verschillen.'},
                {'t': 'Verschillen binnen één soort', 'uitleg': 'Goed. Bijvoorbeeld vinken van één soort met een hogere of een lagere snavel.'},
                {'t': 'Het ontstaan van een soort', 'uitleg': 'Variatie gaat over verschillen tussen individuen van één soort.'}]},
            {'vraag': 'Wie krijgt bij natuurlijke selectie de meeste jongen?', 'goed': 0, 'opties': [
                {'t': 'Wie het best bij de omgeving past', 'uitleg': 'Goed. Die overleeft vaker en krijgt meer jongen.'},
                {'t': 'Wie het sterkst is van allemaal', 'uitleg': 'Het gaat niet om kracht, maar om passen bij de omgeving.'},
                {'t': 'Wie het allerhardst wil overleven', 'uitleg': 'Willen speelt geen rol. Wie beter past, overleeft vaker.'}]},
            {'vraag': 'Kan een dier zich tijdens zijn leven aanpassen en dat doorgeven?', 'goed': 2, 'opties': [
                {'t': 'Ja, als het dier die verandering heel hard nodig heeft', 'uitleg': 'Een verandering ontstaat niet omdat die nodig is. Wat een dier in zijn leven leert of traint, geeft het niet door.'},
                {'t': 'Nee, want dieren veranderen in hun hele leven nooit', 'uitleg': 'Dieren veranderen wel in hun leven (groter, sterker), maar dat geven ze niet door via hun DNA.'},
                {'t': 'Nee, wat een dier leert of traint, geeft het niet door', 'uitleg': 'Goed. Alleen wat in het DNA zit gaat door. Een populatie verandert doordat sommige varianten vaker overleven.'}]},
            {'vraag': 'Wat is evolutie?', 'goed': 1, 'opties': [
                {'t': 'Een dier verandert in zijn leven', 'uitleg': 'Evolutie gaat over een soort, over veel generaties.'},
                {'t': 'Een soort verandert over veel generaties', 'uitleg': 'Goed. Door variatie en natuurlijke selectie.'},
                {'t': 'Een soort krijgt ineens iets nieuws', 'uitleg': 'Evolutie gaat stap voor stap, generatie na generatie.'}]},
        ],
        'lagen': lagen,
        'raadsel': {
            'tekst': 'Iemand slikt een antibioticum tegen een infectie met bacteriën, maar stopt te vroeg met de kuur. De meeste bacteriën zijn dan dood, een paar niet. Later werkt hetzelfde antibioticum niet meer goed tegen die infectie. Hoe kan dat? Gebruik variatie en selectie.',
            'zinsstarters': ['De bacteriën …', 'Na de kuur …', 'Later …'],
            'oefening': {'id': '73-raadsel', 'soort': 'uitleg', 'titel': 'Los het raadsel op', 'opdracht': RAADSEL_OPDR,
                         'begrippen': [{'naam': 'verschillen', 'varianten': ['variatie', 'verschil', 'minder gevoelig', 'beter tegen', 'kunnen tegen', 'sommige bacteriën', 'een paar bacteriën', 'niet alle bacteriën']},
                                       {'naam': 'wie overblijft', 'varianten': ['selectie', 'overleef', 'overgebleven', 'blijven over', 'bleven over', 'niet dood']},
                                       {'naam': 'de volgende generatie', 'varianten': ['vermenigvuldig', 'delen zich', 'deelden zich', 'celdeling', 'doorgeven', 'doorgegeven', 'nakomeling', 'nieuwe bacteriën', 'dochtercel', 'volgende generatie', 'kinderen', 'kregen jongen', 'planten zich voort', 'voortplant']}],
                         'checklist': ['Ik gebruik variatie.', 'Ik gebruik selectie.', 'Ik leg uit waarom het antibioticum later niet meer werkt.'],
                         'model': ['Niet alle bacteriën zijn gelijk: er is variatie. Een paar bacteriën kunnen beter tegen het antibioticum.',
                                   'Het antibioticum doodt vooral de gevoelige bacteriën. De bacteriën die er beter tegen kunnen, blijven over: selectie.',
                                   'Die overgebleven bacteriën delen zich en geven hun eigenschap door. Zo ontstaat een populatie bacteriën waartegen het antibioticum niet meer goed werkt (resistente bacteriën). Penicilline uit 2.2 is zo\'n antibioticum.']}},
    }


# ------------------------------------------------------------------ blokkaart 7
KNOPEN7 = {  # vlak 1200 × 650
    'ecosysteem': (150, 60), 'levensgemeenschap': (560, 60), 'populaties': (1030, 60),
    'abiotische factor': (150, 230), 'voedselweb': (560, 230), 'variatie': (1030, 230),
    'consument': (150, 400), 'producent': (560, 400), 'natuurlijke selectie': (1030, 400),
    'reducent': (150, 570), 'mineralen': (560, 570), 'evolutie': (1030, 570),
}
LINKS7 = [
    ('ecosysteem', 'levensgemeenschap', 'bevat een'),
    ('levensgemeenschap', 'populaties', 'bestaat uit meerdere'),
    ('abiotische factor', 'ecosysteem', 'hoort ook bij het'),
    ('producent', 'voedselweb', 'is het begin van een'),
    ('consument', 'producent', 'eet onder andere een'),
    ('reducent', 'mineralen', 'breekt af tot'),
    ('mineralen', 'producent', 'worden opgenomen door'),
    ('variatie', 'natuurlijke selectie', 'is nodig voor'),
    ('natuurlijke selectie', 'evolutie', 'leidt tot'),
]


def blok7():
    lagen = []
    alle = list(range(len(LINKS7)))
    for k, (open_k, titel, opdr, afl) in enumerate([
        ([7], 'Laag 1 · bijna alles gegeven', 'Op deze begrippenkaart staan de kernbegrippen van blok 7 met pijlen ertussen. Bij één pijl ontbreekt het werkwoord. Sleep het goede werkwoord naar het vakje. Twee passen er niet. Let op: dit zijn zinpijlen, geen voedselpijlen.', ('past zich aan aan', 'wordt gegeten door')),
        ([0, 4, 5, 8], 'Laag 2 · de helft zelf', 'Bij vier pijlen ontbreekt het werkwoord. Lees elke pijl als een zin, bijvoorbeeld: een consument eet onder andere een producent. Eén werkwoord past nergens.', ('past zich aan aan',)),
        (alle, 'Laag 3 · helemaal zelf', 'Zet bij elke pijl het goede werkwoord. Lees elke pijl als een zin. Twee werkwoorden passen nergens.', ('past zich aan aan', 'wordt gegeten door')),
    ]):
        svg, vak = blokkaart_svg(open_k, KNOPEN7, LINKS7, kfont=22, rand=True, lfont=20)
        lagen.append({'id': f'b7-laag{k+1}', 'soort': 'schema', 'titel': titel, 'opdracht': opdr, 'svg': svg,
                      'breed': 1200, 'hoog': 650, 'vakbreed': 200, 'vakjes': vak, 'afleiders': list(afl)})
    return {'id': 'blok-7', 'blok': 7, 'titel': 'Blokkaart Samenleven',
            'intro': 'De kernbegrippen van blok 7 op één kaart. Een pijl met een werkwoord maakt er een zin van, zoals: de zon → geeft licht aan → de waterplanten.',
            'bouwstenen': ['7-1', '7-2', '7-3'], 'voorbeeld': 'de zon → geeft licht aan → de waterplanten', 'lagen': lagen}


def alles():
    from maak import rouleer
    return [rouleer(b71()), rouleer(b72()), rouleer(b73()), blok7()]
