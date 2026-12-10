import json
film = {
 "slug": "4-2-verbranding-in-je-cellen", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=4-2",
 "title": "Verbranding in je cellen", "sub": "hoe je cellen energie halen uit glucose",
 "puzzle": "Je rent de trap op en boven sta je te hijgen. Waarom heeft je lichaam nu ineens zoveel lucht nodig?",
 "meta": "blok 4 energie · 4.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 4 Energie",
 "lead": "Je rent de trap op en gaat hijgen. De film volgt de zuurstof die je inademt: via je longen en je bloed naar een spiercel in je been. Daar, in de mitochondriën, wordt glucose met zuurstof afgebroken tot koolstofdioxide en water, en komt energie vrij. Dat heet verbranding. Daarna zie je dat ook planten verbranden, dag en nacht.",
 "endHaak": "wie afvalt, raakt vet kwijt: hoe kan het meeste vet je lichaam verlaten als je uitademt?",
 "minis": {"Hoofdstuk 1 — Waar gebeurt het?": "Waar gebeurt de verbranding?",
           "Hoofdstuk 2 — Verbrandt een plant ook?": "Wanneer verbrandt een plant glucose?",
           "Samenvatting": "Welke stoffen gaan erin en welke komen eruit?",
           "Raadsel": "Waar blijft het vet als je afvalt?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (16) en de docent. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q04": {"q": "Waar in je lichaam gebeurt de verbranding?", "correct": 2, "explain": "De verbranding gebeurt in je cellen, in de mitochondriën. Bijna al je cellen doen het. In je longen komt de zuurstof alleen binnen; je bloed brengt hem naar je cellen."},
  "q12": {"q": "Verbrandt een plant ook glucose?", "correct": 0, "explain": "Ja. Plantencellen hebben ook mitochondriën en verbranden glucose, dag en nacht. Overdag doet de plant daarnaast fotosynthese; 's nachts stopt de fotosynthese, maar de verbranding gaat door."}
 },
 "glossary": [
  {"t": "verbranding", "d": "In je cellen wordt glucose met zuurstof afgebroken tot koolstofdioxide en water; daarbij komt energie vrij. In je boek heet dit ook wel dissimilatie."},
  {"t": "mitochondrium", "d": "Onderdeel van een cel waar de verbranding gebeurt. Meervoud: mitochondriën. Spiercellen hebben er veel."},
  {"t": "energie", "d": "Wat je cellen nodig hebben om te werken: bewegen, groeien, warm blijven. Bij verbranding komt energie vrij uit glucose."},
  {"t": "ademhaling", "d": "Lucht in- en uitademen: zuurstof komt via je longen in je bloed, koolstofdioxide gaat eruit."},
  {"t": "glucose", "d": "Een suiker uit je eten; de brandstof voor de verbranding in je cellen."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
