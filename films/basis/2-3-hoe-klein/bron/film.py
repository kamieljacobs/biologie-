import json
film = {
 "slug": "2-3-hoe-klein", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=2-3",
 "title": "Hoe klein?", "sub": "microscoop en schaal",
 "puzzle": "Een haar zie je nog net. Hoe klein is een cel dan eigenlijk?",
 "meta": "blok 2 de cel · 2.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 2 De cel",
 "lead": "Je zoomt in op één millimeter van een liniaal en deelt hem in duizend micrometers. Daarna zet je een haar, een wangcel, een rode bloedcel en een bacterie naast elkaar, op echte schaal, en zie je waar de grens van je oog ligt. Bij de lichtmicroscoop leer je de vergroting uitrekenen (oculair keer objectief) en reken je terug van het beeld naar de echte grootte.",
 "endHaak": "hoe groot is de wangcel op de foto echt, en kun je hem zonder microscoop zien?",
 "minis": {"Hoofdstuk 1 — Van millimeter naar micrometer": "Hoeveel micrometer gaan er in een millimeter?",
           "Hoofdstuk 2 — De microscoop": "Tel je de vergrotingen op of vermenigvuldig je ze?",
           "Samenvatting": "Welke drie regels heb je nodig?",
           "Raadsel": "Is die cel echt twee centimeter?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, de docent (in practicumkleding) en een klasgenoot als figurant. De schaalreeks (haar, wangcel, rode bloedcel, bacterie) staat op echte onderlinge schaal; maten zijn gemiddelden. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q04": {"q": "Hoeveel micrometer passen er in één millimeter?", "correct": 1, "explain": "Duizend. Een micrometer (µm) is een duizendste millimeter. Honderd is een veelgemaakte fout: dan denk je aan centimeters en meters."},
  "q11": {"q": "De docent zet de microscoop van 100 keer op 400 keer. Wat zie je dan?", "correct": 0, "explain": "Minder cellen, maar groter. Je kijkt naar een kleiner stukje van het preparaat; dat stukje wordt groter in beeld. Sterker vergroten betekent dus niet meer zien."}
 },
 "glossary": [
  {"t": "micrometer (µm)", "d": "Een duizendste millimeter. In één millimeter passen duizend micrometer."},
  {"t": "lichtmicroscoop", "d": "Microscoop die met licht en lenzen een vergroot beeld maakt."},
  {"t": "oculair", "d": "De lens waar je in kijkt."},
  {"t": "objectief", "d": "De lens vlak boven het preparaat."},
  {"t": "vergroting", "d": "Hoeveel keer groter het beeld is dan het echte voorwerp. Bij een microscoop: vergroting oculair × vergroting objectief."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
