import json
film = {
 "slug": "5-3-zenuwen-en-hormonen", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=5-3",
 "title": "Regelen: zenuwen en hormonen", "sub": "snel met zenuwen, langer met hormonen",
 "puzzle": "Je hand schiet weg van een hete pan, nog voordat je au denkt. Hoe kan dat?",
 "meta": "blok 5 je lichaam als systeem · 5.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 5 Je lichaam als systeem",
 "lead": "Je lichaam regelt zichzelf op twee manieren. We rijden mee met een impuls: van de huid van je vingers door een zenuw naar je ruggenmerg en terug naar je armspier. Zo werkt een reflex, zonder nadenken. Daarna volgen we het hormoon insuline: de alvleesklier geeft het na het eten af aan het bloed, en het bloed brengt het naar je cellen. Tot slot zet je de twee ritten naast elkaar.",
 "endHaak": "waarom reageer je in een flits op een auto, maar bonkt je hart daarna nog zo lang?",
 "minis": {"Hoofdstuk 1 — Mee met de impuls": "Wie stuurt je hand terug van de hete pan?",
           "Hoofdstuk 2 — Mee met het bloed": "Hoe komt insuline bij een spier in je been?",
           "Hoofdstuk 3 — Twee ritten": "Wat is sneller, en wat werkt langer?",
           "Samenvatting": "Welke twee manieren van regelen ken je nu?",
           "Raadsel": "Waarom bonkt je hart nog zo lang?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, de biologiedocent en een klasgenoot. De zenuwbaan, het lichaam en de cellen zijn schema's, niet op schaal. Kleurtaal: goud = impuls, paars = hormoon, oker = suiker, rood = bloed. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q07": {"q": "De impuls komt aan in je ruggenmerg. Wat doet de impuls nu?", "correct": 0, "explain": "a. In je ruggenmerg begint meteen een nieuwe impuls naar je armspier. Je hand schiet weg zonder nadenken: een reflex. Pas daarna komt er een signaal in je hersenen en voel je de pijn. Je hersenen beslissen hier dus niet (b), en je huid kan je hand niet zelf bewegen (c): daar is een spier voor nodig, en die krijgt een signaal via een zenuw."},
  "q13": {"q": "Hoe komt insuline bij een spier in je been?", "correct": 2, "explain": "c. De alvleesklier geeft insuline af aan het bloed. Het bloed brengt het hormoon door je hele lichaam, ook naar de spier in je been. Dat gaat langzamer dan een impuls door een zenuw. Hormonen gaan niet via zenuwen (a) of via het ruggenmerg (b)."}
 },
 "glossary": [
  {"t": "zenuw", "d": "Bundel van zenuwcellen die signalen doorgeeft."},
  {"t": "impuls", "d": "Het elektrische signaal in een zenuw."},
  {"t": "reflex", "d": "Snelle reactie zonder nadenken, via het ruggenmerg."},
  {"t": "hormoon", "d": "Stof die een hormoonklier aan het bloed afgeeft, en die een orgaan laat reageren."},
  {"t": "hormoonklier", "d": "Orgaan dat hormonen maakt en afgeeft aan het bloed (bijvoorbeeld de alvleesklier)."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
