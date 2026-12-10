"""Expertpagina blok 1 Wat is leven? (basis/expert.html?b=1).

Twee nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 1: daar stonden kristal, plant, tafel,
vuur, griepvirus, sprinten, hartspiercellen, kikkers, gist, pantoffeldiertje, paard/ezel/muilezel):
1. een dadelpit van ± 2000 jaar die nog kiemde (leeft iets dat geen kenmerken laat zien?);
2. koraal: plant, dier of steen? (rijken + organisatieniveaus).
"""
from tekeningen import GEG

LIJN = 'fill:none;stroke:var(--oe-lijn);stroke-width:2.2'
GROEN = '#7FC48F'
OKER = '#D1A04A'
KALK = '#CDBB97'


def _t(x, y, s, anchor='middle', size=20):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="{GEG.replace("17px", f"{size}px")}">{s}</text>'


def pit_naar_palm():
    """Links een droge dadelpit (± 2 cm), pijl, rechts een pot met een kiemplantje van een dadelpalm (smal blad)."""
    s = ''
    # dadelpit: langwerpig, met groef
    s += '<ellipse cx="130" cy="150" rx="78" ry="34" style="fill:rgba(160,120,80,.22);stroke:#A07850;stroke-width:2.4"/>'
    s += '<path d="M58,150 Q130,140 202,150" style="fill:none;stroke:#A07850;stroke-width:2;opacity:.8"/>'
    s += _t(130, 220, 'droge dadelpit')
    s += _t(130, 242, '± 2000 jaar oud', size=17)
    # pijl
    s += '<path d="M240,150 H372" style="fill:none;stroke:var(--oe-lijn);stroke-width:3"/>'
    s += '<path d="M372,140 L390,150 L372,160 Z" style="fill:var(--oe-lijn);stroke:none"/>'
    s += _t(315, 132, 'in potgrond,', size=17) + _t(315, 178, 'met water', size=17)
    # pot
    s += '<path d="M440,190 L460,280 H560 L580,190 Z" style="fill:rgba(200,120,90,.20);stroke:#C8785A;stroke-width:2.4"/>'
    s += '<path d="M436,190 H584" style="fill:none;stroke:#C8785A;stroke-width:4"/>'
    s += '<path d="M446,200 H574" style="fill:none;stroke:#8C6A50;stroke-width:6;opacity:.6"/>'
    # kiemplant: één smal blad (een palm kiemt met een grasachtig blad)
    s += f'<path d="M512,198 C510,160 506,120 494,70 C504,110 516,150 518,198 Z" style="fill:rgba(127,196,143,.45);stroke:{GROEN};stroke-width:2.2"/>'
    s += f'<path d="M514,198 C520,170 532,140 548,112" style="fill:none;stroke:{GROEN};stroke-width:2.2"/>'
    s += _t(510, 312, 'na een paar weken')
    return s


def poliep():
    """Doorsnede van één koraalpoliep op zijn kalkskelet, tentakels uit, met plankton in het water. 640 × 400."""
    s = ''
    # kalkskelet: beker met tussenschotten, en rotsachtige ondergrond
    s += f'<path d="M150,380 L190,250 H450 L490,380 Z" style="fill:rgba(205,187,151,.30);stroke:{KALK};stroke-width:2.4"/>'
    for x in (230, 280, 320, 360, 410):
        s += f'<path d="M{x},256 L{x + (x - 320) * 0.25:.0f},376" style="fill:none;stroke:{KALK};stroke-width:1.6;opacity:.8"/>'
    # zacht lichaam van de poliep
    s += '<path d="M200,252 C196,200 206,160 228,140 H412 C434,160 444,200 440,252 Z" style="fill:rgba(232,140,120,.18);stroke:#E88C78;stroke-width:2.4"/>'
    # mond
    s += '<ellipse cx="320" cy="140" rx="24" ry="8" style="fill:rgba(0,0,0,.15);stroke:#E88C78;stroke-width:2"/>'
    # tentakels
    import math
    for i, a in enumerate(range(-80, 81, 20)):
        r = math.radians(a)
        x0 = 320 + math.sin(r) * 88
        dx, dy = math.sin(r), -math.cos(r)
        l = 80 + (i % 2) * 12
        x1, y1 = x0 + dx * l, 140 + dy * l
        s += f'<path d="M{x0:.0f},140 Q{x0 + dx * l * 0.5 + 10:.0f},{140 + dy * l * 0.5:.0f} {x1:.0f},{y1:.0f}" style="fill:none;stroke:#E88C78;stroke-width:7;stroke-linecap:round;opacity:.75"/>'
    # algen: kleine bruingouden bolletjes in het weefsel
    import random
    rnd = random.Random(4)
    for _ in range(46):
        x = rnd.uniform(214, 426); y = rnd.uniform(160, 244)
        if abs(x - 320) < 30 and y < 170:
            continue
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="3.2" style="fill:{OKER};stroke:none;opacity:.85"/>'
    # plankton: een paar roeipootkreeftjes
    for (x, y) in ((92, 70), (560, 54), (540, 160)):
        s += f'<ellipse cx="{x}" cy="{y}" rx="9" ry="5" style="fill:rgba(140,160,190,.25);stroke:var(--oe-lijn);stroke-width:1.6"/>'
        s += f'<path d="M{x - 6},{y} l-12,-10 M{x - 6},{y} l-12,10 M{x + 9},{y} l8,4" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2"/>'
    # labels met wijslijntjes
    def lab(tx, ty, px, py, tekst, anchor):
        return f'<path d="M{tx + (-6 if anchor == "start" else 6)},{ty - 5} L{px},{py}" style="fill:none;stroke:var(--oe-lijn);stroke-width:1.2;opacity:.6"/>' + _t(tx, ty, tekst, anchor, 18)
    s += _t(92, 100, 'plankton', size=18)
    s += lab(560, 250, 404, 72, 'tentakels', 'start')
    s += lab(560, 280, 344, 140, 'mond', 'start')
    s += lab(180, 200, 236, 210, 'algen (in de cellen)', 'end')
    s += lab(500, 360, 470, 345, 'skelet van kalk', 'start')
    s += lab(180, 250, 204, 236, 'zacht lichaam', 'end')
    return s


def data():
    return {
        'id': 'expert-1', 'blok': 1, 'titel': 'Expert · Wat is leven?',
        'intro': 'Je gebruikt de kenmerken van leven, de rijken en de niveaus in twee nieuwe gevallen: een pit van 2000 jaar oud en een koraalrif.',
        'opdrachten': [
            {'id': 'e1-1', 'titel': 'Een pit van 2000 jaar', 'sub': 'Leeft iets dat niet groeit en niets lijkt te doen?',
             # bron: National Geographic 22-11-2005 '2,000-Year-Old Seed Sprouts, Sapling Is Thriving' (pitten opgegraven in Masada,
             #   koolstofdatering ± 2000 jaar, geplant op 25 jan 2005, half maart een dadelscheut) en NatGeo 24-03-2015
             #   'Ancient Methuselah date palm'; oorspronkelijk: Sallon et al., Science 320 (2008) 1464.
             'context': ['Archeologen vonden in Israël, in een oude burcht, pitten van dadels. Met een test lieten ze zien: de pitten zijn ongeveer 2000 jaar oud.',
                         'Al die tijd lagen ze droog. Ze groeiden niet en leken niets te doen. In 2005 legde een onderzoeker een paar pitten in potgrond en gaf ze water. Na een paar weken kwam uit één pit een groen blaadje: een dadelpalm.'],
             'svg': pit_naar_palm(), 'breed': 640, 'hoog': 330, 'alt': 'Links een droge dadelpit van 2000 jaar oud, een pijl met in potgrond, met water, rechts een pot met een kiemplantje.',
             'oefeningen': [
                 {'id': 'e1-1a', 'soort': 'puzzel', 'titel': 'Welke kenmerken zie je?',
                  'opdracht': 'Vergelijk de droge pit met de pit in de pot. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'De droge pit, 2000 jaar oud. Groeit hij?',
                       'velden': [{'label': 'kies', 'opties': ['nee, hij blijft even groot', 'ja, elk jaar een heel klein beetje', 'ja, maar alleen als het warm is'], 'antwoord': 'nee, hij blijft even groot'}],
                       'uitleg': 'De droge pit groeit niet. Hij blijft 2000 jaar even groot.'},
                      {'vraag': 'Heeft de droge pit stofwisseling?',
                       'velden': [{'label': 'kies', 'opties': ['heel weinig: bijna niets gaat erin of eruit', 'veel: hij ademt net zo snel als een plant', 'nee, nooit: anders zou hij opraken'], 'antwoord': 'heel weinig: bijna niets gaat erin of eruit'}],
                       'uitleg': 'Een droog zaad neemt bijna geen stoffen op en geeft bijna niets af. Zijn stofwisseling staat bijna stil.'},
                      {'vraag': 'In de pot komt er een blaadje uit de pit. Welke kenmerken van leven zie je nu duidelijk?',
                       'velden': [{'label': 'kies', 'opties': ['groei en stofwisseling', 'alleen voortplanting', 'nog steeds geen enkel kenmerk'], 'antwoord': 'groei en stofwisseling'}],
                       'uitleg': 'Het plantje groeit en neemt water en stoffen op: groei en stofwisseling. Voortplanting komt pas als de palm volwassen is.'}]},
                 {'id': 'e1-1b', 'soort': 'puzzel', 'titel': 'Leeft, leefde of nooit geleefd?',
                  'opdracht': 'In dezelfde burcht lagen nog meer dingen. Kies bij elk ding: leeft het, leefde het, of heeft het nooit geleefd?',
                  'stappen': [
                      {'vraag': 'Een houten balk uit het dak.',
                       'velden': [{'label': 'kies', 'opties': ['leeft', 'leefde', 'heeft nooit geleefd'], 'antwoord': 'leefde'}],
                       'uitleg': 'Het hout kwam van een boom. Die leefde. De cellen in de balk leven niet meer: geen stofwisseling, geen groei.'},
                      {'vraag': 'Een kruik van gebakken klei.',
                       'velden': [{'label': 'kies', 'opties': ['leeft', 'leefde', 'heeft nooit geleefd'], 'antwoord': 'heeft nooit geleefd'}],
                       'uitleg': 'Klei bestaat niet uit cellen. Het heeft nooit een kenmerk van leven gehad.'},
                      {'vraag': 'De dadelpit die in 2005 nog ging groeien.',
                       'velden': [{'label': 'kies', 'opties': ['leeft', 'leefde', 'heeft nooit geleefd'], 'antwoord': 'leeft'}],
                       'uitleg': 'De pit kon nog groeien. Dan moet hij al die tijd geleefd hebben: iets wat dood is, gaat nooit meer groeien.'}]},
                 {'id': 'e1-1c', 'soort': 'uitleg', 'titel': 'Leg het uit: dood of in rust?',
                  'opdracht': "Een klasgenoot zegt: 'De pit liet 2000 jaar lang geen kenmerken van leven zien. Dus hij was dood. In de pot werd hij weer levend.' Leg uit wat er niet klopt.",
                  'zinsstarters': ['De klasgenoot …', 'In de droge pit …', 'In de pot …'],
                  'begrippen': [
                      {'naam': 'stofwisseling', 'varianten': ['stofwisseling', 'stoffen op', 'stoffen opnemen', 'neemt stoffen', 'heel langzaam', 'bijna niets', 'bijna niks']},
                      {'naam': 'cellen', 'varianten': ['cel', 'cellen']},
                      {'naam': 'rust', 'varianten': ['in rust', 'rust', 'niet dood', 'leefde nog', 'leefden nog', 'nog levend', 'sliep', 'slaap']}],
                  'checklist': ['Ik zeg wat er niet klopt aan wat de klasgenoot zegt.', 'Ik zeg wat er in de droge pit gebeurde.', 'Ik geef een reden waarom de pit in de pot kon groeien.'],
                  'model': ['Het klopt niet dat de pit dood was. Iets wat dood is, kan nooit meer gaan groeien.',
                            'In de droge pit zaten levende cellen. Hun stofwisseling ging heel langzaam: bijna niets ging erin of eruit. De pit was in rust.',
                            'In de pot kreeg de pit water. Toen ging de stofwisseling sneller en kon hij groeien. Een kenmerk dat je even niet ziet, betekent dus niet dat iets dood is.']}],
             'brug': {'titel': 'Hoe een plant groeit', 'href': 'films/transport/7-hoe-een-plant-groeit.html',
                      'tekst': 'Hoe een kiemplant groeit: cellen delen, strekken en worden elk iets anders.'}},
            {'id': 'e1-2', 'titel': 'Koraal: plant, dier of steen?', 'sub': 'Bij welk rijk hoort koraal, en op welk niveau kijk je?',
             # bron: NOAA Ocean Service, Corals tutorial 'Zooxanthellae... what?' (koraalpoliepen zijn dieren; algen geven
             #   suikers aan het koraal, tot 90 % van wat ze maken); Science News Explores 'Explainer: What are corals?'
             #   (kolonies van duizenden poliepen, tentakels met netelcellen, de meeste koralen jagen 's nachts op plankton,
             #   familie van kwallen; algen maken suikers met licht). Zooxanthellen = eencellige dinoflagellaten (protisten).
             'context': ['Koraal ziet eruit als een steen of een plant. Het staat stil en voelt hard. Toch bestaat het uit duizenden kleine poliepen. Een poliep is zacht, met een mond en een krans van tentakels. Daarmee vangt hij vooral \'s nachts plankton: heel kleine diertjes in het water. Onder zich maakt hij een skelet van kalk.',
                         'In de cellen van de poliep wonen ook algen. Zo\'n alg is één cel, veel groter dan een bacterie, en maakt voedsel met zonlicht. Een groot deel geeft hij aan de poliep.'],
             'svg': poliep(), 'breed': 640, 'hoog': 400, 'alt': 'Doorsnede van één koraalpoliep: tentakels rond de mond, een zacht lichaam met algen in de cellen, eronder een skelet van kalk; plankton in het water.',
             'oefeningen': [
                 {'id': 'e1-2a', 'soort': 'puzzel', 'titel': 'Welk rijk?',
                  'opdracht': 'Gebruik de kenmerken uit de tekst. Kies steeds het rijk of het beste antwoord.',
                  'stappen': [
                      {'vraag': 'De poliep heeft geen bladgroen en vangt plankton om te eten. Bij welk rijk hoort hij?',
                       'velden': [{'label': 'kies', 'opties': ['dieren', 'planten', 'schimmels'], 'antwoord': 'dieren'}],
                       'uitleg': 'Hij eet andere organismen: dat doen dieren. Stilstaan maakt hem geen plant. Een schimmel vangt geen prooi, maar haalt voedsel uit wat hij afbreekt.'},
                      {'vraag': 'De alg in de poliep is één cel, veel groter dan een bacterie. Bij welk rijk hoort de alg?',
                       'velden': [{'label': 'kies', 'opties': ['protisten', 'planten', 'bacteriën'], 'antwoord': 'protisten'}],
                       'uitleg': 'Eén cel, veel groter dan een bacterie: een protist. Hij maakt wel voedsel met licht, net als planten. Maar een plant bestaat uit heel veel cellen.'},
                      {'vraag': 'Het skelet van kalk onder de poliep wordt elk jaar groter. Leeft het skelet?',
                       'velden': [{'label': 'kies', 'opties': ['nee, de poliep maakt het, het heeft geen cellen', 'ja, want het groeit elk jaar een stukje', 'ja, want het hoort bij een levend dier'], 'antwoord': 'nee, de poliep maakt het, het heeft geen cellen'}],
                       'uitleg': 'Het skelet bestaat uit kalk, niet uit cellen. Het wordt groter omdat de poliep er kalk bij maakt, net zoals een kristal groter wordt zonder te leven.'}]},
                 {'id': 'e1-2b', 'soort': 'puzzel', 'titel': 'Op welk niveau kijk je?',
                  'opdracht': 'Een bioloog onderzoekt het rif op verschillende niveaus. Kies bij elke beschrijving het niveau.',
                  'stappen': [
                      {'vraag': 'Eén poliep, met zijn mond, tentakels en zacht lichaam.',
                       'velden': [{'label': 'kies', 'opties': ['organisme', 'cel', 'populatie'], 'antwoord': 'organisme'}],
                       'uitleg': 'Eén poliep is één dier: een organisme. Hij bestaat uit heel veel cellen. (Bij koraal hangen de poliepen aan elkaar vast; biologen noemen soms de hele kolonie het organisme.)'},
                      {'vraag': 'Alle poliepen van één soort koraal op dit rif.',
                       'velden': [{'label': 'kies', 'opties': ['populatie', 'levensgemeenschap', 'ecosysteem'], 'antwoord': 'populatie'}],
                       'uitleg': 'Alle organismen van één soort in één gebied: een populatie.'},
                      {'vraag': 'Alle soorten op het rif samen: koralen, algen, vissen en zeesterren.',
                       'velden': [{'label': 'kies', 'opties': ['levensgemeenschap', 'populatie', 'biosfeer'], 'antwoord': 'levensgemeenschap'}],
                       'uitleg': 'Alle populaties van verschillende soorten in één gebied samen: een levensgemeenschap.'},
                      {'vraag': 'Het rif met al die soorten, én het zeewater, het zand en het zonlicht.',
                       'velden': [{'label': 'kies', 'opties': ['ecosysteem', 'levensgemeenschap', 'orgaanstelsel'], 'antwoord': 'ecosysteem'}],
                       'uitleg': 'De levensgemeenschap samen met de levenloze omgeving (water, zand, licht): een ecosysteem.'}]},
                 {'id': 'e1-2c', 'soort': 'uitleg', 'titel': 'Leg het uit: is koraal een plant?',
                  'opdracht': "Een duiker zegt: 'Koraal is een plant. Het staat stil, en het groeit alleen goed als er genoeg zonlicht is.' Leg uit of de duiker gelijk heeft.",
                  'zinsstarters': ['De duiker …', 'Een poliep …', 'Het zonlicht …'],
                  'begrippen': [
                      {'naam': 'rijk', 'varianten': ['dier', 'dieren', 'dierenrijk']},
                      {'naam': 'voedsel', 'varianten': ['eet', 'eten', 'vangt', 'vangen', 'plankton', 'prooi']},
                      {'naam': 'wie gebruikt het licht', 'varianten': ['alg', 'algen']}],
                  'checklist': ['Ik zeg of de duiker gelijk heeft.', 'Ik geef een kenmerk dat laat zien bij welk rijk de poliep hoort.', 'Ik leg uit waarom koraal toch zonlicht nodig heeft.'],
                  'model': ['De duiker heeft geen gelijk. Stilstaan zegt niet of iets een plant is.',
                            'Een poliep heeft geen bladgroen en vangt plankton met zijn tentakels: hij eet andere organismen. Daarom is koraal een dier.',
                            'Het zonlicht is voor de algen die in de cellen van de poliep wonen. Zij maken voedsel met licht en geven veel daarvan aan de poliep. Daardoor groeit het koraal beter als er genoeg licht is.']}],
             'brug': {'titel': 'Van molecuul tot biosfeer', 'href': 'films/cellen/van-molecuul-tot-biosfeer.html',
                      'tekst': 'Alle niveaus van molecuul tot biosfeer op een rij, en grensgevallen zoals een virus.'}}],
        'proefje': None,
    }
