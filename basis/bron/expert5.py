"""Expertpagina blok 5 Je lichaam als systeem (basis/expert.html?b=5).

Nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 5: daar stonden de sprint, de banaan na de gymles,
de Andes, de hete pan, de brandnetel, de punaise, de fietser die schrikt (adrenaline), insuline na het eten):
1. koolmonoxide van een gaskachel in een kamer zonder ventilatie (ademhalingsstelsel + bloedsomloop + cellen;
   brug naar 'Gas op reis', waar hemoglobine en koolmonoxide terugkomen);
2. een wandelaar op een hete dag plast weinig en donker; daarna drinkt hij veel (hersenen meten, hormoonklier, bloed,
   nieren: hormoonstelsel + uitscheidingsstelsel samen; brug naar 'Water in balans', ADH).
Mini-proefje: hartslag (pols) en ademhaling in rust, na 1 minuut springen of traplopen, en hoe lang het herstel duurt.
"""

UITLEG_OPDR = 'Schrijf twee of drie zinnen.'


def data():
    return {
        'id': 'expert-5', 'blok': 5, 'titel': 'Expert · Je lichaam als systeem',
        'intro': 'Je laat stelsels samenwerken in nieuwe situaties: een giftig gas in huis en een wandeling op een hete dag. En je meet zelf wat sporten met je hart en je adem doet.',
        'opdrachten': [
            {'id': 'e5-1', 'titel': 'Een gaskachel zonder frisse lucht', 'sub': 'Genoeg zuurstof in de lucht, en toch te weinig in je cellen.',
             # bron: RIVM 'Koolmonoxide (CO)' (rivm.nl/binnenmilieu/verbrandingsproducten/koolmonoxide-co): 'een reukloos gas dat
             #   ontstaat door onvolledige verbranding'; bronnen o.a. gaskachels en geisers zonder afvoer; vermindert het vermogen van
             #   het bloed om zuurstof uit de longen op te nemen; hoofdpijn, vermoeidheid, duizeligheid.
             # bron: RIVM GGD-richtlijn MMK koolmonoxide, 'Werkingsmechanismen en symptomen': 'Koolmonoxide bindt ruim tweehonderd
             #   maal sterker aan hemoglobine dan zuurstof'; 'Hoofdpijn en duizeligheid zijn de meest gemelde symptomen.'
             'context': ['In een oud huis brandt een gaskachel in een kleine kamer. De ramen zijn dicht. Als de kachel slecht brandt, komt er koolmonoxide vrij: een giftig gas dat je niet ruikt.',
                         'De bewoners krijgen hoofdpijn en worden duizelig. Ze ademen gewoon, en er zit nog genoeg zuurstof in de lucht. Toch krijgen hun cellen te weinig zuurstof. Koolmonoxide hecht zich ruim 200 keer sterker aan rode bloedcellen dan zuurstof.'],
             'oefeningen': [
                 {'id': 'e5-1a', 'soort': 'puzzel', 'titel': 'De weg van het gas',
                  'opdracht': 'Volg het koolmonoxide door het lichaam. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Waar gaat het koolmonoxide het bloed in?',
                       'velden': [{'label': 'kies', 'opties': ['in de longblaasjes', 'in de maag en darmen', 'via de huid van je gezicht'], 'antwoord': 'in de longblaasjes'}],
                       'uitleg': 'Je ademt het gas in, net als zuurstof. In de longblaasjes gaat het het bloed in.'},
                      {'vraag': 'Waar hecht het koolmonoxide zich in het bloed aan vast?',
                       'velden': [{'label': 'kies', 'opties': ['aan de rode bloedcellen', 'aan de witte bloedcellen', 'aan de wand van de aders'], 'antwoord': 'aan de rode bloedcellen'}],
                       'uitleg': 'Het gas hecht zich aan dezelfde plek in een rode bloedcel waar anders zuurstof zit, en veel sterker.'},
                      {'vraag': 'Wat kan een rode bloedcel met koolmonoxide eraan minder goed?',
                       'velden': [{'label': 'kies', 'opties': ['zuurstof vervoeren', 'koolstofdioxide maken', 'suiker uit eten opnemen'], 'antwoord': 'zuurstof vervoeren'}],
                       'uitleg': 'Waar koolmonoxide vastzit, past geen zuurstof meer. De rode bloedcel brengt dus minder zuurstof rond.'},
                      {'vraag': 'Welk stelsel brengt hier te weinig zuurstof rond?',
                       'velden': [{'label': 'kies', 'opties': ['de bloedsomloop', 'het ademhalingsstelsel', 'het spijsverteringsstelsel'], 'antwoord': 'de bloedsomloop'}],
                       'uitleg': 'Het ademhalingsstelsel doet gewoon zijn werk: er komt genoeg zuurstof in de longblaasjes. Maar de rode bloedcellen van de bloedsomloop zitten vol koolmonoxide, en brengen te weinig zuurstof naar de cellen.'},
                      {'vraag': 'De koolmonoxidemelder piept. Wat doe je als eerste?',
                       'velden': [{'label': 'kies', 'opties': ['ramen open en naar buiten, de frisse lucht in', 'diep in- en uitademen, binnen in de kamer', 'eerst een groot glas water drinken'], 'antwoord': 'ramen open en naar buiten, de frisse lucht in'}],
                       'uitleg': 'Buiten adem je geen nieuw koolmonoxide in. Zet de kachel uit als dat kan, en bel 112 als iemand klachten heeft.'}]},
                 {'id': 'e5-1b', 'soort': 'uitleg', 'titel': 'Leg het uit: te weinig zuurstof',
                  'opdracht': 'De bewoners ademen gewoon, en de lucht bevat genoeg zuurstof. Waarom krijgen hun cellen toch te weinig zuurstof? Noem de stelsels die erbij horen. ' + UITLEG_OPDR,
                  'zinsstarters': ['Het gas …', 'In het bloed …', 'Daardoor …'],
                  'begrippen': [
                      {'naam': 'ingang', 'varianten': ['longen', 'longblaasje', 'ademhalingsstelsel', 'inademen', 'ademen het in', 'ademen het gas', 'ademen ze in', 'adem je in', 'gas in je long', 'gas inademen']},
                      {'naam': 'vervoerders', 'varianten': ['rode bloedcel', 'hemoglobine', 'bloedsomloop']},
                      {'naam': 'plek', 'varianten': ['bezet', 'vast aan', 'hecht', 'zit vast', 'zitten vast', 'in plaats van', 'geen plek', 'geen plaats', 'geen ruimte', 'sterker', 'blokkeer', 'verdring', 'past geen']}],
                  'checklist': ['Ik zeg waar het gas het lichaam binnenkomt.', 'Ik zeg wat het gas in het bloed doet.', 'Ik leg uit waarom er dan te weinig zuurstof bij de cellen komt.'],
                  'model': ['Het gas komt binnen via de longen: de bewoners ademen het in, samen met de zuurstof. In de longblaasjes gaan allebei het bloed in: het ademhalingsstelsel doet gewoon zijn werk.',
                            'In het bloed hecht het koolmonoxide zich aan de rode bloedcellen, veel sterker dan zuurstof. Die plekken zijn dan bezet.',
                            'Daardoor kunnen de rode bloedcellen minder zuurstof vervoeren. De bloedsomloop brengt dus te weinig zuurstof naar de cellen, ook al zit er genoeg in de lucht.']}],
             'brug': {'titel': 'Gas op reis', 'href': 'films/gaswisseling/2-gas-op-reis.html',
                      'tekst': 'Hoe hemoglobine in een rode bloedcel zuurstof vasthoudt en loslaat, en wat koolmonoxide en hoogtetraining daarmee doen.'}},
            {'id': 'e5-2', 'titel': 'Een hete dag in de duinen', 'sub': 'Hoe je lichaam water vasthoudt, en weer kwijtraakt.',
             # bron: algemeen fysiologie (ook de themafilm Water in balans): bij te weinig water in het bloed meten de hersenen
             #   (hypothalamus) dat; de hypofyse ('een kliertje onder de hersenen') geeft dan ADH af aan het bloed; ADH laat de nieren
             #   meer water terughalen: weinig, geconcentreerde (donkere) urine. Bij veel drinken minder ADH: veel, lichte urine.
             #   Bewust zonder de namen hypothalamus/hypofyse/ADH (komt in de brugfilm).
             'context': ['Een wandelaar loopt op een hete zomerdag vier uur door de duinen. Hij zweet veel en heeft maar één flesje water bij zich.',
                         'Zijn hersenen merken dat zijn bloed te weinig water bevat. Een kliertje onder de hersenen geeft dan een hormoon af. Dat hormoon laat de nieren water terughalen uit de urine die ze maken. Aan het eind van de dag plast de wandelaar weinig, en zijn urine is donkergeel.'],
             'oefeningen': [
                 {'id': 'e5-2a', 'soort': 'puzzel', 'titel': 'Van hoofd naar nieren',
                  'opdracht': 'Denk aan hormonen, het bloed en de nieren. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Het kliertje zit in je hoofd, de nieren zitten in je buik. Welk stelsel brengt het hormoon naar de nieren?',
                       'velden': [{'label': 'kies', 'opties': ['de bloedsomloop', 'het zenuwstelsel', 'het ademhalingsstelsel'], 'antwoord': 'de bloedsomloop'}],
                       'uitleg': 'Een hormoonklier geeft het hormoon af aan het bloed. Het bloed brengt het overal heen, ook naar de nieren.'},
                      {'vraag': 'Wat doen de nieren altijd, ook zonder dit hormoon?',
                       'velden': [{'label': 'kies', 'opties': ['afval uit het bloed halen', 'het bloed rondpompen', 'het eten verder verteren'], 'antwoord': 'afval uit het bloed halen'}],
                       'uitleg': 'De nieren halen afval uit het bloed en maken er urine van. Het hormoon regelt hoeveel water er in die urine gaat.'},
                      {'vraag': 'Waarom is weinig en donkere urine handig op deze hete dag?',
                       'velden': [{'label': 'kies', 'opties': ['zo blijft er water in zijn bloed', 'zo raakt hij sneller afval kwijt', 'zo hoeft hij minder te zweten'], 'antwoord': 'zo blijft er water in zijn bloed'}],
                       'uitleg': 'Het afval gaat er nog steeds uit, maar met minder water. Het water dat de nieren terughalen, blijft in zijn bloed. Zweten gaat gewoon door: dat koelt hem af.'},
                      {'vraag': 'Wordt dit vooral geregeld door zenuwen of door hormonen?',
                       'velden': [{'label': 'kies', 'opties': ['door zenuwen', 'door hormonen', 'door allebei evenveel'], 'antwoord': 'door hormonen'}],
                       'uitleg': 'Een klier geeft een hormoon af aan het bloed. Dat gaat langzamer dan een impuls, maar het werkt urenlang door.'}]},
                 {'id': 'e5-2b', 'soort': 'uitleg', 'titel': 'Leg het uit: na het drinken',
                  'opdracht': 'Thuis drinkt de wandelaar in een half uur anderhalve liter water. Een paar uur later plast hij veel, en zijn urine is heel licht. Leg uit hoe zijn lichaam dat regelt: (1) wat merken zijn hersenen, (2) wat doet het kliertje, (3) wat doen de nieren? ' + UITLEG_OPDR,
                  'zinsstarters': ['Na het drinken …', 'Het kliertje …', 'De nieren …'],
                  'begrippen': [
                      {'naam': 'wat de hersenen merken', 'varianten': ['genoeg water', 'veel water in', 'te veel water', 'meer water in', 'weer water in']},
                      {'naam': 'wat de klier doet', 'varianten': ['minder hormoon', 'weinig hormoon', 'geen hormoon', 'minder van het hormoon', 'stopt', 'geeft minder', 'geeft weinig', 'geeft geen', 'niet meer af', 'minder af']},
                      {'naam': 'werk van de nieren', 'varianten': ['meer water in de urine', 'meer water weg', 'water niet terug', 'minder water terug', 'niet terughalen', 'minder terug', 'laten meer', 'laten water', 'veel urine', 'meer urine', 'meer plassen', 'veel plassen', 'plast meer', 'plast hij meer', 'plast veel', 'plast hij veel', 'verdund']}],
                  'checklist': ['Ik zeg wat de hersenen merken.', 'Ik zeg wat het kliertje dan doet.', 'Ik zeg wat de nieren dan doen, en wat je daarvan ziet.'],
                  'model': ['Na het drinken zit er veel water in zijn bloed. Dat merken zijn hersenen.',
                            'Het kliertje onder de hersenen geeft dan weinig of geen hormoon meer af aan het bloed.',
                            'Zonder dat hormoon halen de nieren minder water terug uit de urine. Er gaat meer water mee naar buiten: hij plast veel, en de urine is licht. Zo blijft er precies genoeg water in zijn bloed.']}],
             'brug': {'titel': 'Water in balans', 'href': 'films/hormonen/5-water-in-balans.html',
                      'tekst': 'Hoe een nier urine maakt, en hoe het hormoon ADH regelt hoeveel water je kwijtraakt.'}},
        ],
        # bron proefje: pols tellen 15 s x 4 is de gangbare methode (ook in de schoolpracticum-handleidingen); hartslag en
        #   ademhaling stijgen bij inspanning en dalen daarna binnen enkele minuten (algemene inspanningsfysiologie). Geen
        #   normaalwaarden in de opdracht: alleen eigen metingen en rekenen (18 x 4 = 72, 33 x 4 = 132).
        'proefje': {
            'id': 'p5', 'titel': 'Hart en adem na een minuut springen',
            'doel': 'Je ontdekt hoe je hartslag en je ademhaling samen veranderen als je spieren hard werken, en hoe lang het duurt voor ze weer rustig zijn.',
            'spullen': ['een klok of telefoon met stopwatch', 'pen en papier', 'een stevige vloer om op te springen, of een trap', 'eventueel iemand die de tijd bijhoudt'],
            'veilig': ['Doe niet mee als je een hartaandoening hebt, of als je astma hebt en nu benauwd bent. Twijfel je? Vraag het eerst aan je docent.',
                       'Word je duizelig, misselijk of erg benauwd? Stop meteen en ga zitten.',
                       'Spring op een vloer die niet glad is. Op de trap: houd de leuning vast en loop rustig naar beneden.'],
            'voorspel': 'Hoeveel sneller gaan je hart en je ademhaling, denk je, na een minuut springen? En hoeveel minuten duurt het voor ze weer rustig zijn?',
            'stappen': ['Ga 3 minuten rustig zitten.',
                        'Zoek je pols: leg twee vingers aan de duimkant van je pols, of zacht opzij in je hals.',
                        'Tel 15 seconden je hartslag. Doe dat getal keer 4: dat is je hartslag per minuut. Schrijf hem op.',
                        'Tel 30 seconden hoe vaak je inademt. Doe keer 2 en schrijf het op.',
                        'Spring 1 minuut op en neer, of loop 1 minuut de trap op en af.',
                        'Ga meteen zitten. Tel direct je hartslag (15 seconden) en daarna je ademhaling (30 seconden).',
                        'Blijf zitten. Meet elke minuut opnieuw je hartslag, tot hij bijna weer zo laag is als in rust. Stop na 10 minuten.',
                        'Zet alles in een tabel: minuten na het springen, hartslag, ademhaling.'],
            'oefeningen': [
                {'id': 'p5a', 'soort': 'puzzel', 'titel': 'Je metingen',
                 'opdracht': 'Eerst twee rekenvoorbeelden, daarna je eigen waarneming.',
                 'stappen': [
                     {'vraag': 'Voorbeeld: in rust tel je 18 tikken in 15 seconden. Wat is de hartslag per minuut?',
                      'velden': [{'label': 'slagen per minuut', 'antwoord': 72}],
                      'uitleg': 'Een minuut is 4 keer 15 seconden: 18 × 4 = 72 slagen per minuut.', 'tip': 'Hoe vaak past 15 seconden in een minuut?'},
                     {'vraag': 'Voorbeeld: direct na het springen tel je 33 tikken in 15 seconden. Wat is de hartslag per minuut?',
                      'velden': [{'label': 'slagen per minuut', 'antwoord': 132}],
                      'uitleg': '33 × 4 = 132 slagen per minuut: bijna twee keer zo snel als in rust.'},
                     {'vraag': 'Wat deed je ademhaling direct na het springen?',
                      'velden': [{'label': 'kies', 'opties': ['sneller en dieper ademen', 'even snel als in rust', 'langzamer, maar wel dieper'], 'antwoord': 'sneller en dieper ademen'}],
                      'uitleg': 'Bij bijna iedereen gaat de ademhaling omhoog: vaker en dieper. Zag jij iets anders? Misschien telde je te laat of te kort.'},
                     {'vraag': 'Was je hartslag direct na het stoppen weer zoals in rust?',
                      'velden': [{'label': 'kies', 'opties': ['nee, dat duurde een paar minuten', 'ja, binnen een paar seconden', 'nee, hij bleef de hele tijd even hoog'], 'antwoord': 'nee, dat duurde een paar minuten'}],
                      'uitleg': 'In de eerste minuut zakt hij vaak al flink, maar helemaal terug duurt meestal een paar minuten. Hoe snel dat gaat, verschilt per persoon.'}]},
                {'id': 'p5b', 'soort': 'uitleg', 'titel': 'Leg het uit: hart en adem samen',
                 'opdracht': '(1) Waarom gaan je hart en je ademhaling allebei sneller als je springt? (2) Waarom zijn ze daarna niet meteen weer rustig? Gebruik je eigen metingen. Ging het bij jou anders? Schrijf dat er dan bij. ' + UITLEG_OPDR,
                 'zinsstarters': ['Bij het springen …', 'Je ademhaling …', 'Je hart …', 'Na het stoppen …'],
                 'begrippen': [
                     {'naam': 'wat spieren nodig hebben', 'varianten': ['energie', 'verbranding', 'verbranden', 'verbrandt', 'meer zuurstof', 'zuurstof nodig', 'extra zuurstof', 'brandstof']},
                     {'naam': 'opname van zuurstof', 'varianten': ['longen', 'longblaasje', 'ademhalingsstelsel', 'meer lucht', 'zuurstof in je bloed', 'zuurstof in het bloed', 'zuurstof het bloed in']},
                     {'naam': 'pompen', 'varianten': ['pompt', 'pompen', 'bloedsomloop', 'bloed sneller', 'meer bloed', 'bloed rond', 'sneller rond', 'vaker rond']},
                     {'naam': 'herstel', 'varianten': ['koolstofdioxide', 'afvoeren', 'bijkomen', 'herstel', 'tekort', 'inhalen', 'nog even', 'nog een tijd', 'nog een paar', 'na afloop']}],
                 'checklist': ['Ik zeg wat je spieren extra nodig hebben als ze hard werken.', 'Ik leg uit wat je longen en je hart daarvoor doen.', 'Ik leg uit waarom het herstel even duurt.'],
                 'model': ['(1) Bij het springen werken je spieren hard. Ze hebben meer energie nodig, en voor die verbranding meer zuurstof.',
                           'Je longen nemen meer zuurstof op, omdat je sneller en dieper ademt. Je hart pompt sneller, zodat het bloed de zuurstof sneller naar je spieren brengt en koolstofdioxide afvoert. Ademhalingsstelsel en bloedsomloop werken samen.',
                           '(2) Na het stoppen moeten je spieren nog bijkomen: er moet nog een tijd extra zuurstof heen en koolstofdioxide weg. Daarom zakken je hartslag en je ademhaling pas na een paar minuten terug. Bij iemand die veel traint gaat dat meestal sneller.'],
                 'regels': 7}]},
    }
