import json
film = {
 "slug": "2-2-plantencel-dierencel-bacterie", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=2-2",
 "title": "Plantencel, dierencel, bacterie", "sub": "drie soorten cellen herkennen",
 "puzzle": "Drie glaasjes onder de microscoop, zonder naam: één uit een slablad, één uit je mond, één uit yoghurt. Welke is welke?",
 "meta": "blok 2 de cel · 2.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 2 De cel",
 "lead": "Drie glaasjes zonder naam liggen onder de microscoop. Met een herkenningskaart van drie vragen (zit er een kern in? is er een celwand? zie je bladgroen?) ontdek je welke cel uit een slablad komt, welke uit je mond en welke uit yoghurt. Je ziet wat een plantencel extra heeft (celwand, grote vacuole, bladgroenkorrels), dat een plantencel ook mitochondriën heeft, en dat een bacterie geen kern heeft: het DNA ligt los in de cel. Aan het eind volgt een raadsel over een medicijn tegen bacteriën.",
 "endHaak": "waarom doet een medicijn tegen bacteriën je eigen cellen geen kwaad?",
 "minis": {"Hoofdstuk 1 — Kern of geen kern": "Heeft elke cel een kern?",
           "Hoofdstuk 2 — Celwand en bladgroen": "Wat heeft een plantencel extra?",
           "Samenvatting": "Welke cel is welke?",
           "Raadsel": "Hoe kan dat?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personage uit het castboek, zonder naam: de leerling (16) in practicumkleding. De cellen en de microscoop zijn schematisch en niet op schaal; de herkenningskaart is een hulpmiddel van de film. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q06": {"q": "De cellen in glaasje drie hebben geen kern. Hebben ze dan ook geen DNA?", "correct": 1, "explain": "Wel DNA: bij een bacterie ligt het los in het cytoplasma, als een kluwen. Een cel zonder kern met los DNA is een bacterie. Mitochondriën hebben wel een klein beetje eigen DNA, maar een bacterie heeft geen mitochondriën."},
  "q14": {"q": "Een plantencel heeft bladgroenkorrels. Heeft hij ook mitochondriën?", "correct": 2, "explain": "Ja. Ook een plantencel gebruikt de hele dag energie, ook in het donker. Bladgroenkorrels vangen licht; mitochondriën leveren de cel energie. Een plantencel heeft dus allebei, ook in de wortels."}
 },
 "glossary": [
  {"t": "celwand", "d": "Stevige laag buiten het celmembraan. Geeft de cel stevigheid en vorm. Bij planten is hij van cellulose; ook bacteriën hebben een celwand, dierlijke cellen niet."},
  {"t": "vacuole", "d": "Grote ruimte met vocht in een plantencel. Houdt de cel stevig."},
  {"t": "bladgroenkorrel", "d": "Groen deeltje in groene plantendelen. Vangt licht; daarmee maakt de plant zijn eigen voedsel."},
  {"t": "bacterie", "d": "Eencellig organisme zonder celkern. Het DNA ligt los in het cytoplasma. Veel kleiner dan een plantencel of dierlijke cel."},
  {"t": "herkenningskaart", "d": "De drie vragen uit de film: zit er een kern in? Is er een celwand? Zie je bladgroen? Kijk altijd eerst naar de kern."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
