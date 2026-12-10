"""Expertpagina blok 8 Werken als bioloog (basis/expert.html?b=8).

Nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 8: daar stonden de gistproef met ballonnen,
tuinkers bij een lamp, appel met citroensap, planten met muziek, hartslag bij hardlopen, melk per 100 mL en de
ademteug):
1. een keuzebak met pissebedden: zelf een onderzoek opzetten en ontwerpen (eerlijke proef, herhalen, kanten wisselen);
2. de echte cijfers van het ziekenhuis in Wenen (1846–1848, handen wassen met chloorwater): een tabel beoordelen
   (aflezen, rekenen, is dit bewijs?).
Geen proefje.
"""
from tekeningen import GEG, TEAL, KORAAL

LIJN = 'fill:none;stroke:var(--oe-lijn);stroke-width:2.2'


def _t(x, y, s, anchor='middle', size=19):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="{GEG.replace("17px", f"{size}px")}">{s}</text>'


def _pissebed(x, y, rot=0, s=1.0):
    """pissebed van boven, ± 1,2 cm (≈ 22 px bij een bak van 30 cm = 540 px)"""
    g = f'<g transform="translate({x},{y}) rotate({rot}) scale({s})">'
    g += '<ellipse cx="0" cy="0" rx="11" ry="6.5" style="fill:rgba(150,150,160,.45);stroke:var(--oe-lijn);stroke-width:1.4"/>'
    for dx in (-6, -2, 2, 6):
        g += f'<path d="M{dx},-6 V6" style="stroke:var(--oe-lijn);stroke-width:.9;opacity:.7"/>'
    g += '<path d="M11,-2 l6,-5 M11,2 l6,5" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2"/>'
    return g + '</g>'


def keuzebak():
    """Bovenaanzicht van een keuzebak (± 30 × 20 cm): links vochtig keukenpapier, rechts droog; pissebedden in het midden. 640 × 360."""
    x0, y0, w, h = 12, 52, 616, 236
    s = f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="14" style="fill:var(--oe-kaart2,#22314D);stroke:var(--oe-lijn);stroke-width:2.4"/>'
    # vochtig papier links: met teal druppeltjes
    s += f'<rect x="{x0+14}" y="{y0+14}" width="{w/2-20}" height="{h-28}" rx="6" style="fill:rgba(91,164,201,.22);stroke:{TEAL};stroke-width:1.6"/>'
    for i in range(18):
        cx = x0 + 44 + (i % 6) * 44 + (i // 6) * 10
        cy = y0 + 50 + (i // 6) * 62
        s += f'<path d="M{cx},{cy-7} Q{cx+6},{cy+1} {cx},{cy+5} Q{cx-6},{cy+1} {cx},{cy-7} Z" style="fill:rgba(91,164,201,.5);stroke:{TEAL};stroke-width:1"/>'
    # droog papier rechts
    s += f'<rect x="{x0+w/2+6}" y="{y0+14}" width="{w/2-20}" height="{h-28}" rx="6" style="fill:rgba(220,210,190,.18);stroke:#B8A98A;stroke-width:1.6"/>'
    # middenlijn
    s += f'<path d="M{x0+w/2},{y0+6} V{y0+h-6}" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.6;stroke-dasharray:6 6"/>'
    # pissebedden in het midden
    for (dx, dy, r) in ((-18, -40, 20), (14, -18, -60), (-8, 6, 110), (20, 30, 160), (-22, 44, -20), (4, -60, 80)):
        s += _pissebed(x0 + w / 2 + dx, y0 + h / 2 + dy, r)
    s += _t(x0 + w / 4, y0 - 14, 'vochtig papier', size=29)
    s += _t(x0 + 3 * w / 4, y0 - 14, 'droog papier', size=29)
    s += _t(x0 + w / 2, y0 + h + 36, 'van boven · bak ± 30 cm · pissebed ± 1,2 cm', size=23)
    return s


def tabel_wenen():
    # bron: Semmelweis, jaarcijfers Wenen. 1846: afdeling 1 4010 bevallingen, 459 doden = 11,4 %; afdeling 2 3754, 105 = 2,8 %
    # (en.wikipedia 'Ignaz Semmelweis'); 1848: afdeling 1 12,7 per 1000 = 1,3 %, afdeling 2 13,3 per 1000 = 1,3 %
    # (PMC3807776); handen wassen met chloorkalkoplossing vanaf half mei 1847 (beide bronnen)
    # eigen compacte tabel (viewBox 460 breed), zodat de letters op een telefoon (± 390 px) leesbaar blijven
    kw = (150, 155, 155); x, y, kh, rh = 0, 4, 66, 46
    W_ = sum(kw)
    s = f'<rect x="{x}" y="{y}" width="{W_}" height="{kh + 2 * rh}" rx="8" style="fill:var(--oe-kaart2,#22314D);stroke:none"/>'
    koppen = [('jaar', 'vóór of na', TEAL), ('afdeling 1', '% overleden', KORAAL), ('afdeling 2', '% overleden', KORAAL)]
    rijen = [['1846 · vóór', '11,4', '2,8'], ['1848 · na', '1,3', '1,3']]
    cx = x
    for (naam, eenh, kl), w_ in zip(koppen, kw):
        s += (f'<text x="{cx + w_ / 2}" y="{y + 29}" text-anchor="middle" style="font:700 24px \'Source Sans 3\',system-ui,sans-serif;fill:{kl};stroke:none">{naam}</text>'
              f'<text x="{cx + w_ / 2}" y="{y + 54}" text-anchor="middle" style="font:500 19px \'Source Sans 3\',system-ui,sans-serif;fill:{kl};stroke:none">({eenh})</text>')
        if cx > x:
            s += f'<path d="M{cx},{y + 8} V{y + kh + 2 * rh - 8}" style="fill:none;stroke:var(--oe-lijn,#3A4658);stroke-width:1;opacity:.35"/>'
        cx += w_
    s += f'<path d="M{x + 8},{y + kh} H{x + W_ - 8}" style="fill:none;stroke:var(--oe-lijn,#3A4658);stroke-width:1.2;opacity:.6"/>'
    for i, r in enumerate(rijen):
        cx = x
        for v, w_ in zip(r, kw):
            s += _t(cx + w_ / 2, y + kh + rh * i + 31, v, size=24)
            cx += w_
    s += _t(W_ / 2, y + kh + 2 * rh + 34, 'afdeling 1: artsen en studenten', size=20)
    s += _t(W_ / 2, y + kh + 2 * rh + 60, 'afdeling 2: vroedvrouwen', size=20)
    return s


def _stap(vraag, opties, antwoord, uitleg, tip=None):
    d = {'vraag': vraag, 'velden': [{'label': 'kies', 'opties': list(opties), 'antwoord': antwoord}], 'uitleg': uitleg}
    if tip:
        d['tip'] = tip
    return d


def data():
    return {
        'id': 'expert-8', 'blok': 8, 'titel': 'Expert · Werken als bioloog',
        'intro': 'Je zet zelf een onderzoek op met echte diertjes, en je beoordeelt de cijfers van een beroemd onderzoek uit 1847: is het bewijs?',
        'opdrachten': [
            {'id': 'e8-1', 'titel': 'Pissebedden in een keuzebak', 'sub': 'Zoeken pissebedden een vochtige plek op? Zet de proef eerlijk op.',
             # bron: keuzebak (choice chamber) met pissebedden is een klassiek schoolpracticum; pissebedden drogen snel uit en
             # zoeken vochtige, donkere plekken (zoekresultaten practicalbiology.org en Nuffield 'Woodlouse practical guidance')
             'context': ['Pissebedden leven onder stenen en tussen dode bladeren. Een leerling vraagt zich af of ze vochtige plekken opzoeken.',
                         'Ze maakt een keuzebak: in de ene helft ligt vochtig keukenpapier, in de andere helft droog. Ze zet de pissebedden in het midden. Na 10 minuten telt ze hoeveel er aan elke kant zitten.'],
             'svg': keuzebak(), 'breed': 640, 'hoog': 340,
             'alt': 'Bovenaanzicht van een bak: links vochtig keukenpapier met druppels, rechts droog keukenpapier, in het midden zes pissebedden.',
             'oefeningen': [
                 {'id': 'e8-1a', 'soort': 'puzzel', 'titel': 'Zet de proef op',
                  'opdracht': 'Kies steeds het beste antwoord.',
                  'stappen': [
                      _stap('Welke zin is een goede onderzoeksvraag?', ('Pissebedden leven vaak onder stenen in de tuin.', 'Zoeken pissebedden liever vochtig papier op dan droog?', 'Ik leg vochtig en droog keukenpapier naast elkaar in een bak.'), 'Zoeken pissebedden liever vochtig papier op dan droog?',
                            'Een onderzoeksvraag is een vraag die je met de proef beantwoordt. De andere twee zijn een feit en een plan.'),
                      _stap('Welke zin is een goede hypothese?', ('De meeste gaan naar vochtig, want ze drogen snel uit.', 'Gaan de meeste pissebedden naar de vochtige kant?', 'Pissebedden leven onder stenen, want daar is het donker.'), 'De meeste gaan naar vochtig, want ze drogen snel uit.',
                            'Een verwachting over déze proef, met een reden. De tweede is een vraag; de derde gaat niet over vocht.'),
                      _stap('Wat is de onafhankelijke variabele?', ('het aantal pissebedden aan elke kant', 'vochtig of droog papier', 'de grootte van de bak'), 'vochtig of droog papier',
                            'Dat bepaalt de leerling zelf.'),
                      _stap('Wat is de afhankelijke variabele?', ('vochtig of droog papier', 'hoe lang ze wacht voordat ze gaat tellen', 'het aantal pissebedden aan elke kant'), 'het aantal pissebedden aan elke kant',
                            'Dat meet (telt) ze na 10 minuten.')]},
                 {'id': 'e8-1b', 'soort': 'puzzel', 'titel': 'Eerlijk en betrouwbaar',
                  'opdracht': 'De leerling wil dat haar uitkomst echt iets zegt.',
                  'stappen': [
                      _stap('De bak staat bij het raam. De zon schijnt alleen op de droge kant. Wat is het probleem?', ('niets, want pissebedden houden toch niet van licht', 'er is niets aan de hand, want licht doet er voor pissebedden niet toe', 'er zijn nu twee dingen anders, want ook het licht verschilt'), 'er zijn nu twee dingen anders, want ook het licht verschilt',
                            'Gaan ze naar vochtig, dan weet je niet of het door het vocht komt of door de schaduw. Alleen het vocht mag verschillen.'),
                      _stap('Hoe maakt ze de uitkomst betrouwbaarder?', ('met meer pissebedden, en de proef een paar keer doen', 'met één pissebed, maar heel lang kijken', 'met dezelfde pissebedden langer laten zitten, want dan zie je meer'), 'met meer pissebedden, en de proef een paar keer doen',
                            'Eén dier kan toevallig de ene kant op lopen. Met veel dieren en herhalen zie je of het steeds terugkomt.'),
                      _stap('Bij de tweede keer legt ze het vochtige papier aan de andere kant van de bak. Waarom is dat slim?', ('dan ziet ze of de pissebedden het vochtige papier ruiken', 'dan weet je dat ze niet gewoon naar één kant van de bak lopen', 'dan hebben de pissebedden een nieuwe kant om te ontdekken'), 'dan weet je dat ze niet gewoon naar één kant van de bak lopen',
                            'Misschien trekt iets anders aan één kant, zoals een tochtje of een lamp. Wisselen sluit dat uit.'),
                      {'vraag': 'Ze doet de proef drie keer met 20 pissebedden. Gemiddeld zitten er 16 aan de vochtige kant. Hoeveel procent is dat?', 'velden': [{'label': '%', 'antwoord': 80}],
                       'uitleg': '20 pissebedden is 100 %. Eén pissebed is dan 100 ÷ 20 = 5 %. 16 × 5 = 80 %.', 'tip': 'Hoeveel procent is één pissebed van de 20?'}]},
                 {'id': 'e8-1c', 'soort': 'uitleg', 'titel': 'Ontwerp zelf een proef',
                  'opdracht': 'Je wilt weten of pissebedden ook liever in het donker zitten dan in het licht. Beschrijf je proef met de keuzebak: wat verander je, wat meet je, wat houd je hetzelfde, en hoe zorg je dat het geen toeval is?',
                  'regels': 8,
                  'zinsstarters': ['Ik verander …', 'Ik meet …', 'Om zeker te zijn …'],
                  'begrippen': [{'naam': 'wat je verandert', 'varianten': ['donker', 'licht', 'afdekken', 'afgedekt', 'doek', 'karton', 'folie', 'schaduw']},
                                {'naam': 'wat je meet', 'varianten': ['tellen', 'tel', 'telt', 'aantal', 'hoeveel']},
                                {'naam': 'wat gelijk blijft', 'varianten': ['even vochtig', 'allebei vochtig', 'beide kanten vochtig', 'hetzelfde vocht', 'zelfde vocht', 'allebei nat', 'even nat', 'evenveel vocht']},
                                {'naam': 'geen toeval', 'varianten': ['herhalen', 'herhaal', 'herhaling', 'vaker', 'paar keer', 'drie keer', 'meer pissebedden', 'veel pissebedden', 'twintig', 'wissel', 'wisselen', 'andere kant', 'omdraaien', 'omgedraaid']}],
                  'checklist': ['Ik zeg wat ik verander en wat ik meet.', 'Ik zeg wat ik aan beide kanten hetzelfde houd, ook het vocht.', 'Ik zeg hoe ik zorg dat de uitkomst geen toeval is.'],
                  'model': ['Ik verander het licht: de ene helft van de bak dek ik af met karton, de andere helft niet. Ik meet het aantal pissebedden aan elke kant na 10 minuten.',
                            'Al het andere houd ik hetzelfde: aan beide kanten even vochtig papier, dezelfde temperatuur, dezelfde bak. Anders weet ik niet of het door het licht komt.',
                            'Ik gebruik veel pissebedden, bijvoorbeeld 20, en doe de proef drie keer. Elke keer leg ik het donkere deel aan de andere kant. Daarna zet ik de pissebedden terug waar ik ze vond.']}],
             'brug': {'titel': 'Onderzoek doen in de biologie', 'href': 'films/cellen/onderzoek-doen/index.html',
                      'tekst': 'Een kiemproef van begin tot eind: ook controlegroep, meetfouten en wat een onderzoek betrouwbaar maakt.'}},

            {'id': 'e8-2', 'titel': 'Handen wassen in 1847', 'sub': 'Echte cijfers uit een ziekenhuis in Wenen: wat bewijzen ze?',
             'context': ['Wenen, 1846. In een groot ziekenhuis bevallen vrouwen op twee afdelingen. Op afdeling 1 helpen artsen en studenten. Zij onderzoeken ook lijken. Op afdeling 2 helpen vroedvrouwen.',
                         'Veel vrouwen sterven na de bevalling aan kraamvrouwenkoorts, een infectie. In mei 1847 laat een arts op afdeling 1 iedereen de handen wassen met chloorwater. De tabel geeft de echte cijfers.'],
             'svg': tabel_wenen(), 'breed': 460, 'hoog': 230,
             'alt': 'Tabel. 1846, vóór het handen wassen: afdeling 1 (artsen) 11,4 procent overleden, afdeling 2 (vroedvrouwen) 2,8 procent. 1848, na: afdeling 1 1,3 procent, afdeling 2 1,3 procent.',
             'oefeningen': [
                 {'id': 'e8-2a', 'soort': 'puzzel', 'titel': 'Lees de tabel',
                  'opdracht': 'Lees af en reken.',
                  'stappen': [
                      {'vraag': 'Welk deel van de vrouwen op afdeling 1 overleed in 1846?', 'velden': [{'label': '%', 'antwoord': 11.4, 'marge': 0.1}],
                       'uitleg': '11,4 %: meer dan 1 op de 10 vrouwen.', 'tip': 'Kijk in de rij 1846, kolom afdeling 1.'},
                      {'vraag': 'Hoeveel keer zo groot was de sterfte op afdeling 1 als op afdeling 2, in 1846?', 'velden': [{'label': 'keer', 'antwoord': 4, 'marge': 0.3}],
                       'uitleg': '11,4 ÷ 2,8 ≈ 4. Op afdeling 1 overleden ongeveer vier keer zoveel vrouwen.', 'tip': 'Deel het grote getal door het kleine.'},
                      {'vraag': 'Op afdeling 1 bevielen in 1846 ongeveer 4000 vrouwen. Hoeveel overleden er ongeveer?', 'velden': [{'label': 'vrouwen', 'antwoord': 456, 'marge': 10}],
                       'uitleg': '4000 ÷ 100 = 40; 40 × 11,4 = 456. (Echt waren het er 459.)', 'tip': 'Deel door 100, keer het procent.'}]},
                 {'id': 'e8-2b', 'soort': 'puzzel', 'titel': 'Is het bewijs?',
                  'opdracht': 'Bekijk de tabel als onderzoeker.',
                  'stappen': [
                      _stap('Wat is hier de onafhankelijke variabele?', ('het aantal vrouwen per afdeling', 'wel of niet handen wassen', 'het deel van de vrouwen dat overleed'), 'wel of niet handen wassen',
                            'Dat werd veranderd: vanaf mei 1847 wasten ze op afdeling 1 hun handen.'),
                      _stap('Waarom telt het dat het om duizenden vrouwen per jaar ging?', ('dan is het een eerlijke proef, want alles is hetzelfde', 'dan hoef je niets te herhalen', 'dan is zo\'n groot verschil geen toeval'), 'dan is zo\'n groot verschil geen toeval',
                            'Bij een paar vrouwen kan het verschil toeval zijn. Bij duizenden vrouwen bijna niet.'),
                      _stap('Ook op afdeling 2 daalde de sterfte, van 2,8 naar 1,3 %. Wat zegt dat?', ('dat handen wassen dus helemaal niet werkt', 'dat de cijfers van afdeling 2 niet kloppen, want daar veranderde niets', 'dat er tussen 1846 en 1848 misschien meer veranderde'), 'dat er tussen 1846 en 1848 misschien meer veranderde',
                            'Er is dus niet maar één ding anders tussen de twee jaren. Toch daalde afdeling 1 veel sterker: van 11,4 naar 1,3 %.')]},
                 {'id': 'e8-2c', 'soort': 'uitleg', 'titel': 'Leg het uit',
                  'opdracht': 'Overtuigt deze tabel je dat handen wassen de sterfte verlaagde? Noem een sterk punt en een zwak punt van dit bewijs.',
                  'zinsstarters': ['Sterk is …', 'Zwak is …', 'Eerlijker zou zijn …'],
                  'begrippen': [{'naam': 'het verschil', 'varianten': ['daalde', 'dalen', 'daling', 'gedaald', 'minder doden', 'veel minder', 'groot verschil', 'minder dood', 'minder vrouwen', 'negen keer', '9 keer', 'acht keer', '11,4', '11.4']},
                                {'naam': 'de groep', 'varianten': ['duizend', 'duizenden', '4000', 'veel vrouwen', 'grote groep', 'toeval']},
                                {'naam': 'de vergelijking', 'varianten': ['afdeling 2', 'tweede afdeling', 'andere afdeling', 'vroedvrouw', 'vroedvrouwen']},
                                {'naam': 'wat er nog meer kan verschillen', 'varianten': ['niet eerlijk', 'geen eerlijke', 'oneerlijk', 'iets anders', 'meer veranderd', 'nog meer', 'ander jaar', 'andere jaren', 'twee dingen', 'controlegroep']}],
                  'checklist': ['Ik noem een sterk punt, met een getal uit de tabel.', 'Ik noem een zwak punt.', 'Ik zeg hoe het eerlijker had gekund.'],
                  'model': ['Sterk: op afdeling 1 daalde de sterfte van 11,4 % naar 1,3 %, bijna negen keer zo laag. Het ging om duizenden vrouwen per jaar, dus toeval is heel onwaarschijnlijk. En afdeling 1 kwam op hetzelfde niveau als afdeling 2, waar niemand lijken onderzocht.',
                            'Zwak: het is geen eerlijke proef. Tussen 1846 en 1848 kan nog iets anders veranderd zijn. Ook op afdeling 2 daalde de sterfte.',
                            'Eerlijker zou zijn: in dezelfde tijd twee vergelijkbare groepen, de ene wel handen wassen en de andere niet. (Nu mag dat niet meer: we weten al dat handen wassen levens redt.)']}],
             'brug': {'titel': 'Geschiedenis van de biologie', 'href': 'films/extra/geschiedenis-van-de-biologie.html',
                      'tekst': 'Het verhaal achter deze tabel, en waarom veel artsen het toen niet geloofden. Met andere grote ontdekkingen in de biologie.'}},
        ],
        'proefje': None,
    }
