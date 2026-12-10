"""Expertpagina blok 4 Energie (basis/expert.html?b=4).

Nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 4: daar stonden de wilg van Van Helmont,
een kamerplant in een donkere kast, de trap op rennen, een plant 's nachts in een dichte bak, waar blijft vet bij
afvallen, het broodje kaas dat zoet wordt, mensen zonder maag of dunne darm):
1. extra koolstofdioxide in een tomatenkas (fotosynthese; brug naar 'Alles in het groen');
2. lactose-intolerantie en lactosevrije melk (vertering: enzym knipt, alleen kleine moleculen het bloed in;
   brug naar 'Knippen op maat').
Mini-proefje: gist + suiker + lauw water in een flesje met een ballon, met en zonder suiker.
Let op: in blok 8 is de gistfles met ballon de rode draad (daar verandert de temperatuur); hier verandert de suiker.
Vakinhoud gist: gist kan suiker verbranden met zuurstof, maar met veel suiker (Crabtree-effect) en zeker als de zuurstof in
het dichte flesje op is, breekt gist suiker vooral af zonder zuurstof: alcoholische gisting (koolstofdioxide + alcohol,
minder energie). In de modeluitleg daarom 'vooral gisting', zonder Crabtree te noemen.
"""


def data():
    return {
        'id': 'expert-4', 'blok': 4, 'titel': 'Expert · Energie',
        'intro': 'Je gebruikt fotosynthese, verbranding en vertering in nieuwe situaties: een tomatenkas en een glas melk. En je laat gist een ballon opblazen.',
        'opdrachten': [
            {'id': 'e4-1', 'titel': 'Extra koolstofdioxide in de kas', 'sub': 'Hoe tuinders hun tomaten harder laten groeien.',
             # bron: WUR / Onder Glas nr. 10 (dec 2004), edepot.wur.nl/13433: tuinders doseren CO2 tot ± 1000 ppm (1200 vaak
             #   maximum); zonder doseren zakt het in een kas op een zomerse dag tot ± 200 ppm; doseren heeft het meeste effect
             #   bij veel licht. Buitenlucht nu ± 420 ppm (NOAA Mauna Loa 2024–2025). 1000/420 ≈ 2,4: 'meer dan twee keer zoveel'.
             #   200 ppm is ongeveer de helft van de buitenlucht: 'ver onder'.
             'context': ['In Nederland staan veel kassen met tomaten, paprika\'s en bloemen. Veel tuinders blazen extra koolstofdioxide in hun kas. Er zit dan meer dan twee keer zoveel koolstofdioxide in de lucht als buiten.',
                         'Een tuinder merkt iets geks. Op een zonnige dag, met de ramen dicht en zonder extra koolstofdioxide, zakt de hoeveelheid koolstofdioxide in de kas ver onder die van de buitenlucht.'],
             'oefeningen': [
                 {'id': 'e4-1a', 'soort': 'puzzel', 'titel': 'Wat gebeurt er in de kas?',
                  'opdracht': 'Denk aan fotosynthese en verbranding. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Waarom zakt de koolstofdioxide in de dichte kas op een zonnige dag?',
                       'velden': [{'label': 'kies', 'opties': ['de planten gebruiken het voor hun verbranding', 'de planten gebruiken het voor fotosynthese', 'het zonlicht breekt het af in de lucht'], 'antwoord': 'de planten gebruiken het voor fotosynthese'}],
                       'uitleg': 'Bij fotosynthese neemt de plant koolstofdioxide op. Met veel licht gaat dat snel, en er komt in een dichte kas geen nieuwe lucht bij. Verbranding maakt juist koolstofdioxide.'},
                      {'vraag': 'Welke stof maakt de plant daarbij, die het blad uit gaat?',
                       'velden': [{'label': 'kies', 'opties': ['zuurstof', 'glucose', 'koolstofdioxide'], 'antwoord': 'zuurstof'}],
                       'uitleg': 'Zuurstof komt vrij en gaat het blad uit. De glucose houdt de plant zelf: dat is zijn voedsel.'},
                      {'vraag': 'Heeft het zin om \'s nachts extra koolstofdioxide in de kas te blazen?',
                       'velden': [{'label': 'kies', 'opties': ['ja, dan hebben de planten de meeste tijd', 'nee, zonder licht is er geen fotosynthese', 'ja, want dan verbranden ze meer glucose'], 'antwoord': 'nee, zonder licht is er geen fotosynthese'}],
                       'uitleg': 'Zonder lichtenergie maakt de plant geen glucose, dus gebruikt hij ook geen koolstofdioxide. \'s Nachts maakt de plant zelf juist koolstofdioxide, met zijn verbranding.'}]},
                 {'id': 'e4-1b', 'soort': 'uitleg', 'titel': 'Leg het uit: harder groeien',
                  'opdracht': 'Leg uit waarom tomatenplanten harder groeien als de tuinder overdag extra koolstofdioxide in de kas blaast. Schrijf twee of drie zinnen.',
                  'zinsstarters': ['Koolstofdioxide …', 'Met meer koolstofdioxide …', 'Daardoor …'],
                  'begrippen': [
                      {'naam': 'waarvoor het gas dient', 'varianten': ['fotosynthese', 'grondstof', 'ingredient', 'nodig om', 'nodig voor']},
                      {'naam': 'wat de plant maakt', 'varianten': ['glucose', 'suiker', 'maakt voedsel', 'maakt meer voedsel', 'maakt zijn voedsel', 'maakt zijn eigen voedsel', 'eigen voedsel', 'voedsel maken', 'voedsel te maken', 'meer voedsel maken']},
                      {'naam': 'waarvoor de plant het gebruikt', 'varianten': ['bouwstof', 'brandstof', 'bouwen', 'bouwt', 'nieuwe bladeren', 'nieuwe blad', 'nieuwe stengel', 'nieuwe tak', 'nieuwe cellen', 'meer tomaten', 'vruchten']}],
                  'checklist': ['Ik zeg waarvoor de plant koolstofdioxide gebruikt.', 'Ik zeg wat de plant daarmee maakt.', 'Ik leg uit waardoor de plant dan harder groeit.'],
                  'model': ['Koolstofdioxide is een grondstof voor fotosynthese, samen met water. Met lichtenergie maakt de plant daar glucose van.',
                            'Met meer koolstofdioxide in de lucht kan de plant meer glucose maken, als er genoeg licht is.',
                            'Glucose is bouwstof en brandstof. Met meer glucose kan de plant meer bladeren, stengels en tomaten maken: hij groeit harder.']}],
             'brug': {'titel': 'Alles in het groen', 'href': 'films/stofwisseling/3-alles-in-het-groen.html',
                      'tekst': 'Waar de massa van een eik vandaan komt, en wat de fotosynthese afremt: licht, koolstofdioxide of temperatuur.'}},
            {'id': 'e4-2', 'titel': 'Melk en buikpijn', 'sub': 'Waarom krijgen sommige mensen last van melk?',
             # bron: lactose = glucose + galactose; lactase uit de wand van de dunne darm knipt lactose (ook in de themafilm
             #   Knippen op maat en Van darm naar bloed); onverteerde lactose gaat door naar de dikke darm, waar bacteriën hem
             #   vergisten tot o.a. gas (NIDDK 'Definition & Facts for Lactose Intolerance'; Voeding 6 Je darmbewoners).
             #   Storhaug, Fosse & Fadnes (2017) Lancet Gastroenterol Hepatol 2:738 (PubMed 28690131): wereldwijd 68 % van de
             #   volwassenen lactosemalabsorptie, west-, zuid- en noord-Europa 28 %. 'Ongeveer twee op de drie' = 68 %.
             #   Lactosevrije melk: met enzym (lactase) gesplitst in glucose en galactose (RUG Science LinX, 'Lactosevrije melk').
             'context': ['Melk bevat melksuiker: lactose. Een lactosemolecuul bestaat uit twee kleine suikers die aan elkaar vastzitten. In je dunne darm knipt het enzym lactase de lactose in die twee kleine suikers.',
                         'Op de wereld maken ongeveer twee op de drie volwassenen weinig lactase; in Noordwest-Europa veel minder mensen. Drinken zij een groot glas melk, dan krijgen ze vaak buikpijn en gas. In hun dikke darm leven bacteriën die suiker eten en daarbij gas maken.'],
             'oefeningen': [
                 {'id': 'e4-2a', 'soort': 'puzzel', 'titel': 'Waar blijft de lactose?',
                  'opdracht': 'Iemand die weinig lactase maakt, drinkt een groot glas melk. Volg de lactose. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Wat gebeurt er met de meeste lactose in de dunne darm?',
                       'velden': [{'label': 'kies', 'opties': ['hij wordt niet geknipt en blijft heel', 'de maag heeft hem al eerder geknipt', 'hij wordt geknipt door het speeksel'], 'antwoord': 'hij wordt niet geknipt en blijft heel'}],
                       'uitleg': 'Zonder genoeg lactase blijft de meeste lactose heel. Een ander enzym kan dat werk niet overnemen: elk enzym knipt zijn eigen stof.'},
                      {'vraag': 'Kan die hele lactose door de darmwand je bloed in?',
                       'velden': [{'label': 'kies', 'opties': ['ja, want het zijn maar twee suikers', 'ja, maar pas in de dikke darm', 'nee, alleen de losse kleine suikers'], 'antwoord': 'nee, alleen de losse kleine suikers'}],
                       'uitleg': 'Alleen heel kleine moleculen kunnen je bloed in. Lactose moet eerst geknipt worden.'},
                      {'vraag': 'Waar gaat de lactose dan naartoe?',
                       'velden': [{'label': 'kies', 'opties': ['verder naar de dikke darm', 'terug naar de maag', 'via het bloed naar de lever'], 'antwoord': 'verder naar de dikke darm'}],
                       'uitleg': 'In de dikke darm eten bacteriën de lactose. Ze maken daarbij gas: dat geeft buikpijn en winden.'}]},
                 {'id': 'e4-2b', 'soort': 'uitleg', 'titel': 'Leg het uit: lactosevrije melk',
                  'opdracht': 'In de winkel ligt lactosevrije melk. In de fabriek doen ze lactase in de melk. Leg uit waarom iemand die weinig lactase maakt, van deze melk geen buikpijn krijgt. Schrijf twee of drie zinnen.',
                  'zinsstarters': ['In de fabriek …', 'In je dunne darm …', 'In je dikke darm …'],
                  'begrippen': [
                      {'naam': 'grootte van de suikers', 'varianten': ['geknipt', 'knipt', 'kleine suiker', 'twee suikers', 'losse suikers', 'kleine moleculen', 'klein genoeg', 'glucose', 'galactose']},
                      {'naam': 'naar je bloed', 'varianten': ['bloed', 'darmwand', 'opgenomen', 'opnemen', 'neemt op']},
                      {'naam': 'eten voor de bacteriën', 'varianten': ['niks bij de bacterie', 'niets bij de bacterie', 'niet bij de bacterie', 'bacterien krijgen geen', 'bacterien krijgen niks', 'bacterien krijgen niets', 'bacterien niks', 'bacterien niets', 'bacterien geen', 'bacterien kunnen er geen', 'geen voedsel voor de bacterie', 'niet in de dikke darm', 'niks in de dikke darm', 'niets in de dikke darm', 'geen suiker in de dikke darm', 'geen lactose in de dikke darm', 'geen gas', 'minder gas']}],
                  'checklist': ['Ik zeg wat er in de fabriek met de lactose gebeurt.', 'Ik zeg wat er in de dunne darm met de suikers gebeurt.', 'Ik leg uit waarom er dan geen gas ontstaat.'],
                  'model': ['In de fabriek knipt het lactase de lactose al in twee kleine suikers.',
                            'Die kleine suikers kunnen in de dunne darm meteen door de darmwand je bloed in. Daar is geen lactase meer voor nodig.',
                            'Er komt dus bijna geen suiker in de dikke darm. De bacteriën daar kunnen er geen gas van maken, dus je krijgt geen buikpijn.']}],
             'brug': {'titel': 'Knippen op maat', 'href': 'films/voeding/3-knippen-op-maat.html',
                      'tekst': 'Welk enzym welke stof knipt, waar in je buik, en waarom een enzym maar één soort molecuul knipt.'}}],
        'proefje': {
            'id': 'p4', 'titel': 'Gist blaast een ballon op',
            'doel': 'Je ziet dat levende gistcellen suiker afbreken en daarbij een gas maken. Misschien ken je de gistproef uit 8.1 al: daar verander je de temperatuur, hier verander je de suiker.',
            # bron: Science Buddies 'Single-Celled Science: Yeasty Beasties' (gist + suiker + heel warm water in een fles met
            #   ballon; na ± 45 min opgeblazen; zonder suiker blijft de ballon leeg). Kleinere hoeveelheden voor een flesje van
            #   0,5 L. Gist: Saccharomyces cerevisiae vergist suiker tot ethanol + CO2, ook met zuurstof als er veel suiker is.
            'spullen': ['twee lege plastic flesjes van een halve liter', 'twee ballonnen', 'twee zakjes gedroogde gist (bakkersgist, uit de supermarkt)', 'suiker', 'lauw water', 'een theelepel en een trechter (of een opgerold papiertje)', 'een touwtje en een liniaal', 'een stift'],
            'veilig': ['Gebruik lauw water, zo warm als een warm bad. Heet water maakt de gist dood, en je kunt je branden.', 'Allergisch voor latex? Gebruik dan geen ballon en kijk naar het schuim in het flesje.', 'Drink niets uit de flesjes. Spoel ze na afloop leeg in de gootsteen.'],
            'voorspel': 'Flesje A krijgt gist, suiker en lauw water. Flesje B alleen gist en lauw water. Bij welk flesje wordt de ballon het grootst? Waarom denk je dat?',
            'stappen': ['Schrijf met de stift A en B op de flesjes.',
                        'Doe met de trechter in elk flesje een zakje gist.',
                        'Doe in flesje A ook drie theelepels suiker. Flesje B krijgt geen suiker.',
                        'Giet in elk flesje een half glas lauw water. Draai de dop erop, schud even en haal de dop er weer af.',
                        'Trek meteen over elk flesje een ballon. Zet ze naast elkaar op een warme plek, niet in de felle zon.',
                        'Kijk na 10, 20 en 40 minuten. Leg steeds het touwtje om de dikste plek van de ballon en meet het touwtje met de liniaal.',
                        'Schrijf je metingen op in een tabel: tijd, ballon A, ballon B.'],
            'oefeningen': [
                {'id': 'p4a', 'soort': 'puzzel', 'titel': 'Wat zag je?',
                 'opdracht': 'Kies wat je zag. Deed je de proef niet? Kies dan wat je verwacht.',
                 'stappen': [
                     {'vraag': 'Bij welk flesje werd de ballon het grootst?',
                      'velden': [{'label': 'kies', 'opties': ['bij flesje B, zonder suiker', 'ze bleven allebei even klein', 'bij flesje A, met suiker'], 'antwoord': 'bij flesje A, met suiker'}],
                      'uitleg': 'Ballon A wordt na een half uur tot een uur duidelijk dikker. Ballon B blijft bijna leeg.'},
                     {'vraag': 'Welk gas blaast de ballon vooral op?',
                      'velden': [{'label': 'kies', 'opties': ['zuurstof', 'koolstofdioxide', 'waterdamp'], 'antwoord': 'koolstofdioxide'}],
                      'uitleg': 'Bij het afbreken van suiker maakt de gist koolstofdioxide. Dat gas blaast de ballon op.'},
                     {'vraag': 'Waarom bleef ballon B bijna leeg?',
                      'velden': [{'label': 'kies', 'opties': ['de gist had geen zuurstof om te ademen', 'de gist had geen suiker als brandstof', 'het water was voor de gist te koud'], 'antwoord': 'de gist had geen suiker als brandstof'}],
                      'uitleg': 'Allebei de flesjes hadden evenveel lucht en hetzelfde lauwe water. Het enige verschil was de suiker: de brandstof van de gist.'}]},
                {'id': 'p4b', 'soort': 'uitleg', 'titel': 'Leg het uit: waar komt het gas vandaan?',
                 'opdracht': 'Gist is een levende cel. Hij kan suiker verbranden met zuurstof, net als jouw cellen. Maar met veel suiker, en zeker als de zuurstof in het dichte flesje op is, breekt gist suiker vooral af zónder zuurstof. Dat heet gisting. Er ontstaan dan koolstofdioxide en alcohol, en er komt minder energie vrij dan bij verbranding. Leg uit waar het gas in ballon A vandaan kwam, en waarom ballon B bijna leeg bleef. Ging het bij jou anders? Schrijf dan ook op wat de reden kan zijn.',
                 'zinsstarters': ['In flesje A …', 'Het gas …', 'In flesje B …'],
                 'begrippen': [
                     {'naam': 'wat de gist doet', 'varianten': ['zonder zuurstof', 'afbreken', 'afgebroken', 'breekt de suiker af', 'breekt suiker af', 'breken de suiker af', 'verbrand', 'eet de suiker', 'eten de suiker', 'alcohol']},
                     {'naam': 'naam van het gas', 'varianten': ['koolstofdioxide', 'co2', 'koolzuur']},
                     {'naam': 'het verschil tussen A en B', 'varianten': ['geen suiker', 'zonder suiker', 'geen brandstof', 'geen voedsel', 'niets te eten', 'niks te eten', 'geen eten']}],
                 'checklist': ['Ik zeg wat de gist met de suiker doet.', 'Ik noem het gas en zeg hoe het in de ballon komt.', 'Ik leg uit waarom ballon B bijna leeg bleef.'],
                 'model': ['De gistcellen in flesje A breken de suiker af. Suiker is hun brandstof: zo krijgen ze energie.',
                           'In het dichte flesje gebeurt dat vooral zonder zuurstof: gisting. Daarbij ontstaan koolstofdioxide en alcohol. Het koolstofdioxide is een gas. Het borrelt omhoog en blaast de ballon op.',
                           'In flesje B zat geen suiker. De gist had geen brandstof, dus maakte hij bijna geen gas. De ballon bleef bijna leeg.',
                           'Ging het bij jou anders? Misschien was het water te heet (dan gaat de gist dood) of te koud (dan werkt hij heel langzaam), of zat de ballon niet goed vast.']}]},
    }
