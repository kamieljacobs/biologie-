"""Expertpagina blok 2 De cel (basis/expert.html?b=2).

Twee nieuwe contexten (niet uit de films of bouwsteenopdrachten van blok 2: daar stonden huidcel, rode bloedcel,
schaafwond, blad, ui, sla, penicilline, wangcel, uienvlies en haar):
1. een plakje rauwe aardappel onder de microscoop: welke cel is dit, en hoe groot?
2. een bacterie zien: met een loep of met de schoolmicroscoop?
"""
import math
from tekeningen import GEG

GROEN = '#7FC48F'
PAARS = '#A392D6'


def _t(x, y, s, anchor='middle', size=16):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="{GEG.replace("17px", f"{size}px")}">{s}</text>'


def aardappelcellen():
    """Beeld door de microscoop (rond beeldveld): veelhoekige cellen met dikke wand en zetmeelkorrels, in één cel een kern.
    Rechts een maatlijn over één cel: 16 mm in het beeld. 640 × 400."""
    cx, cy, R = 250, 200, 180
    s = f'<defs><clipPath id="e21-veld"><circle cx="{cx}" cy="{cy}" r="{R}"/></clipPath></defs>'
    s += f'<circle cx="{cx}" cy="{cy}" r="{R}" style="fill:rgba(240,232,200,.10);stroke:none"/>'
    g = ''
    r = 46  # zeshoek-straal
    w = math.sqrt(3) * r
    import random
    rnd = random.Random(7)
    midden = None
    for rij in range(-4, 5):
        for kol in range(-4, 5):
            x = cx + kol * w + (rij % 2) * w / 2
            y = cy + rij * 1.5 * r
            if math.hypot(x - cx, y - cy) > R + r:
                continue
            pts = []
            for k in range(6):
                a = math.radians(60 * k + 30)
                j = rnd.uniform(-3, 3)
                pts.append((x + (r - 3 + j) * math.cos(a), y + (r - 3 + j) * math.sin(a)))
            d = 'M' + ' L'.join(f'{px:.1f},{py:.1f}' for px, py in pts) + ' Z'
            g += f'<path d="{d}" style="fill:rgba(140,160,190,.06);stroke:#CDBB97;stroke-width:4"/>'
            # zetmeelkorrels (ovaal, met ringetje)
            for _ in range(rnd.randint(3, 5)):
                ax = x + rnd.uniform(-22, 22); ay = y + rnd.uniform(-22, 22)
                rx = rnd.uniform(5, 9)
                g += f'<ellipse cx="{ax:.1f}" cy="{ay:.1f}" rx="{rx:.1f}" ry="{rx * 0.75:.1f}" transform="rotate({rnd.randint(0, 180)} {ax:.1f} {ay:.1f})" style="fill:rgba(255,255,255,.35);stroke:var(--oe-lijn);stroke-width:1.2;opacity:.8"/>'
            if rij == 0 and kol == 0:
                midden = (x, y)
    # kern in de middelste cel
    mx, my = midden
    g += f'<circle cx="{mx + 14:.1f}" cy="{my - 16:.1f}" r="10" style="fill:rgba(110,90,158,.45);stroke:{PAARS};stroke-width:2"/>'
    s += f'<g clip-path="url(#e21-veld)">{g}</g>'
    s += f'<circle cx="{cx}" cy="{cy}" r="{R}" style="fill:none;stroke:var(--oe-lijn);stroke-width:3"/>'
    # maatlijn over de middelste cel (van wand tot wand, horizontaal)
    x1, x2 = mx - w / 2, mx + w / 2
    yb = my + 2
    s += f'<path d="M{x1:.1f},{yb} H{x2:.1f} M{x1:.1f},{yb - 7} V{yb + 7} M{x2:.1f},{yb - 7} V{yb + 7}" style="fill:none;stroke:var(--oe-goud,#E0B64A);stroke-width:3"/>'
    s += f'<path d="M{x2 + 4:.1f},{yb} L456,{yb}" style="fill:none;stroke:var(--oe-goud,#E0B64A);stroke-width:1.2;stroke-dasharray:4 4"/>'
    s += _t(462, yb - 8, 'één cel:', 'start', 19) + _t(462, yb + 16, '16 mm in het beeld', 'start', 19)
    s += _t(462, 40, 'niet op schaal', 'start', 15)
    s += _t(462, 320, 'vergroting:', 'start', 18) + _t(462, 344, 'oculair 10×', 'start', 18) + _t(462, 368, 'objectief 10×', 'start', 18)
    return s


def data():
    return {
        'id': 'expert-2', 'blok': 2, 'titel': 'Expert · De cel',
        'intro': 'Je gebruikt wat je weet over cellen en de microscoop in twee nieuwe situaties: een plakje aardappel, en bacteriën die je wilt zien.',
        'opdrachten': [
            {'id': 'e2-1', 'titel': 'Een plakje aardappel', 'sub': 'Wat voor cel is dit, en hoe groot is hij?',
             # bron: Gancarz et al., Int. Agrophysics 28 (2014) 'Relationship between mechanical properties and cell structure
             #   in potato tissue': gemiddelde oppervlakte van een cel in doorsnede 13,7–27,3 × 10³ µm² → doorsnede ± 130–190 µm,
             #   dus 160 µm klopt als gewone aardappelcel. Zetmeelkorrels in aardappel: 5–100 µm (zie ook pb.2011.e5).
             #   Aardappel wordt groen in het licht (bladgroen vormt zich in de schil): algemeen bekend, niet in de opdracht gebruikt.
             'context': ['Een leerling snijdt een heel dun plakje van een rauwe aardappel en legt het onder de microscoop. Ze ziet veel cellen naast elkaar, elk met een dikke, stevige rand. In de cellen liggen glanzende korrels: zetmeelkorrels, een voorraad voedsel. Groene korrels ziet ze nergens.',
                         'Na een druppel kleurstof ziet ze in sommige cellen ook een celkern.'],
             'svg': aardappelcellen(), 'breed': 640, 'hoog': 400, 'alt': 'Rond beeld door de microscoop: veelhoekige cellen met een dikke rand en glanzende korrels, in één cel een kern; een maatlijn over één cel: 16 mm in het beeld; vergroting oculair 10× en objectief 10×.',
             'oefeningen': [
                 {'id': 'e2-1a', 'soort': 'puzzel', 'titel': 'Wat voor cel?',
                  'opdracht': 'Speur zoals een bioloog: gebruik wat de leerling ziet. Kies steeds het beste antwoord.',
                  'stappen': [
                      {'vraag': 'Om elke cel ligt een dikke, stevige rand. Wat is dat?',
                       'velden': [{'label': 'kies', 'opties': ['een celwand', 'alleen het celmembraan', 'de vacuole'], 'antwoord': 'een celwand'}],
                       'uitleg': 'Een dikke, stevige rand om de cel is een celwand. Het celmembraan is een dun vlies, dat zie je hier niet los.'},
                      {'vraag': 'In de cellen zit een celkern. Kan het een bacterie zijn?',
                       'velden': [{'label': 'kies', 'opties': ['nee: een bacterie heeft geen celkern', 'ja: een bacterie heeft ook een celwand', 'ja: in de grond leven veel bacteriën'], 'antwoord': 'nee: een bacterie heeft geen celkern'}],
                       'uitleg': 'Een bacterie heeft wel een celwand, maar geen celkern: zijn DNA ligt los. Deze cellen hebben een kern, dus het zijn geen bacteriën.'},
                      {'vraag': 'Celwand en celkern, maar geen bladgroenkorrels. Wat voor cel is het?',
                       'velden': [{'label': 'kies', 'opties': ['een plantencel uit een deel zonder licht', 'een dierlijke cel, want hij is niet groen', 'een bacterie, want hij is niet groen'], 'antwoord': 'een plantencel uit een deel zonder licht'}],
                       'uitleg': 'Celwand én celkern: een plantencel. Een dierlijke cel heeft geen celwand. Bladgroenkorrels zitten alleen in delen van de plant die licht krijgen.'}]},
                 {'id': 'e2-1b', 'soort': 'puzzel', 'titel': 'Hoe groot is een aardappelcel?',
                  'opdracht': 'Kijk naar de maatlijn in het beeld: één cel is 16 millimeter breed. Het oculair vergroot 10 keer, het objectief 10 keer.',
                  'stappen': [
                      {'vraag': 'Hoeveel keer vergroot de microscoop?', 'tip': 'Oculair keer objectief.',
                       'velden': [{'label': 'keer', 'antwoord': 100}],
                       'uitleg': '10 × 10 = 100 keer.'},
                      {'vraag': 'Hoe breed is de cel in het beeld, in micrometer?', 'tip': '1 mm = 1000 µm.',
                       'velden': [{'label': 'µm', 'antwoord': 16000}],
                       'uitleg': '16 mm × 1000 = 16 000 µm.'},
                      {'vraag': 'Hoe breed is de cel echt, in micrometer?', 'tip': 'Deel door de vergroting.',
                       'velden': [{'label': 'µm', 'antwoord': 160}],
                       'uitleg': '16 000 ÷ 100 = 160 µm. Dat is een gewone maat voor een aardappelcel.'},
                      {'vraag': 'Hoeveel van zulke cellen liggen ongeveer naast elkaar op één millimeter?', 'tip': 'Hoe vaak past 160 µm in 1000 µm?',
                       'velden': [{'label': 'cellen', 'antwoord': 6, 'marge': 0.5}],
                       'uitleg': '1000 ÷ 160 ≈ 6. Op één millimeter liggen ongeveer 6 aardappelcellen naast elkaar.'}]},
                 {'id': 'e2-1c', 'soort': 'uitleg', 'titel': 'Leg het uit: geen groen, toch een plant?',
                  'opdracht': "Een klasgenoot zegt: 'Er zitten geen groene korrels in, dus het is geen plantencel.' Leg uit wat voor cel het is en hoe je dat ziet. Leg ook uit waarom er geen bladgroenkorrels in zitten.",
                  'zinsstarters': ['De cellen hebben …', 'Een dierlijke cel …', 'Een aardappel …'],
                  'begrippen': [
                      {'naam': 'celwand', 'varianten': ['celwand', 'celwanden', 'wand']},
                      {'naam': 'celkern', 'varianten': ['celkern', 'kern']},
                      {'naam': 'waar de aardappel groeit', 'varianten': ['licht', 'donker', 'grond', 'aarde']}],
                  'checklist': ['Ik zeg wat voor cel het is.', 'Ik noem twee delen waaraan je dat ziet.', 'Ik leg uit waarom de cel niet groen is.'],
                  'model': ['Het is een plantencel. Hij heeft een celwand en een celkern. Een dierlijke cel heeft geen celwand, en een bacterie heeft geen celkern.',
                            'Bladgroenkorrels vangen licht. Een aardappel groeit onder de grond, in het donker. Daar heeft de plant niets aan bladgroenkorrels, dus deze cellen hebben ze niet.',
                            'Niet groen zijn betekent dus niet dat het geen plantencel is.']}],
             'brug': {'titel': 'Celorganellen', 'href': 'films/cellen/celorganellen/index.html',
                      'tekst': 'Wat elk deel van een cel precies doet, en hoe een cel stoffen maakt en naar buiten brengt.'}},
            {'id': 'e2-2', 'titel': 'Een bacterie zien', 'sub': 'Lukt het met een loep, of heb je een microscoop nodig?',
             # bron: BioNumbers (Harvard) BNID 102065: lengte E. coli ± 2 µm; Britannica 'Bacteria: diversity of structure'
             #   (de meeste bacteriën 1–2 µm lang). Grens van het oog ± 100 µm = zoals in bouwsteen 2.3.
             'context': ['In je darmen leven heel veel bacteriën. Eén zo\'n bacterie is een staafje van ongeveer 2 micrometer lang.',
                         'Een leerling wil zo\'n bacterie zien. Ze heeft een loep die 10 keer vergroot. Op school staat een microscoop die 400 keer vergroot. Weet je nog? Met je oog zie je iets pas los als het minstens ongeveer 100 micrometer is: een tiende millimeter.'],
             'oefeningen': [
                 {'id': 'e2-2a', 'soort': 'puzzel', 'titel': 'Met de loep',
                  'opdracht': 'De bacterie is 2 µm lang. De loep vergroot 10 keer.',
                  'stappen': [
                      {'vraag': 'Hoe lang lijkt de bacterie door de loep, in micrometer?', 'tip': 'Vergroten = keer de vergroting.',
                       'velden': [{'label': 'µm', 'antwoord': 20}],
                       'uitleg': '2 × 10 = 20 µm.'},
                      {'vraag': 'Ziet de leerling de bacterie met de loep?',
                       'velden': [{'label': 'kies', 'opties': ['nee: 20 µm is nog kleiner dan 100 µm', 'ja: met een loep wordt alles groot genoeg', 'ja: 20 is groter dan 2, dus dat lukt'], 'antwoord': 'nee: 20 µm is nog kleiner dan 100 µm'}],
                       'uitleg': 'Groter dan eerst is niet groot genoeg. Pas vanaf ongeveer 100 µm zie je iets los. 20 µm is vijf keer te klein.'}]},
                 {'id': 'e2-2b', 'soort': 'puzzel', 'titel': 'Met de microscoop',
                  'opdracht': 'Dezelfde bacterie van 2 µm, nu onder de microscoop.',
                  'stappen': [
                      {'vraag': 'Hoe lang lijkt de bacterie bij 400 keer, in micrometer?',
                       'velden': [{'label': 'µm', 'antwoord': 800}],
                       'uitleg': '2 × 400 = 800 µm.'},
                      {'vraag': 'Hoeveel millimeter is dat?', 'tip': 'Deel door 1000.',
                       'velden': [{'label': 'mm', 'antwoord': 0.8, 'marge': 0.01}],
                       'uitleg': '800 ÷ 1000 = 0,8 mm: een heel klein staafje, maar je ziet het.'},
                      {'vraag': 'Hoeveel keer moet je minstens vergroten, zodat 2 µm net 100 µm wordt?', 'tip': 'Hoe vaak past 2 in 100?',
                       'velden': [{'label': 'keer', 'antwoord': 50}],
                       'uitleg': '100 ÷ 2 = 50. Bij minstens 50 keer wordt de bacterie net een stipje.'},
                      {'vraag': 'Welke stand van de microscoop is dan al genoeg voor een stipje?',
                       'velden': [{'label': 'kies', 'opties': ['oculair 10× met objectief 10×', 'alleen het oculair van 10×', 'alleen het objectief van 4×'], 'antwoord': 'oculair 10× met objectief 10×'}],
                       'uitleg': '10 × 10 = 100 keer: meer dan 50. Alleen het oculair (10×) of 4× is te weinig. Wil je de vorm zien, dan kies je 400 keer.'}]},
                 {'id': 'e2-2c', 'soort': 'uitleg', 'titel': 'Leg het uit: loep of microscoop?',
                  'opdracht': 'Leg uit waarom de leerling de bacterie met de loep niet ziet, en met de schoolmicroscoop wel. Gebruik je berekeningen.',
                  'zinsstarters': ['De bacterie …', 'Met de loep …', 'Met de microscoop …'],
                  'begrippen': [
                      {'naam': 'vergroting', 'varianten': ['vergroting', 'vergroot', 'keer', '400', '10x', 'wordt hij']},
                      {'naam': 'micrometer', 'varianten': ['micrometer', 'µm', 'um']},
                      {'naam': 'grens van je oog', 'varianten': ['100', 'honderd', 'tiende millimeter']}],
                  'checklist': ['Ik reken uit hoe groot de bacterie lijkt met de loep.', 'Ik vergelijk dat met wat mijn oog nog ziet.', 'Ik reken uit hoe groot hij lijkt met de microscoop.'],
                  'model': ['De bacterie is ongeveer 2 µm lang.',
                            'De loep vergroot 10 keer: de bacterie lijkt dan 2 × 10 = 20 µm. Je oog ziet iets pas los vanaf ongeveer 100 µm. 20 µm is kleiner, dus met de loep zie je niets.',
                            'De microscoop vergroot 400 keer: de bacterie lijkt dan 2 × 400 = 800 µm, dat is 0,8 mm. Dat is groter dan 100 µm, dus met de microscoop zie je een klein staafje.']}],
             'brug': {'titel': 'Wat groeit er op je boterham?', 'href': 'films/cellen/microben.html',
                      'tekst': 'Bacteriën en schimmels: waar ze vandaan komen, hoe snel ze groeien en welke je helpen.'}}],
        'proefje': None,
    }
