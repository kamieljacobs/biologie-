import json
film = {
 "slug": "7-3-evolutie", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=7-3",
 "title": "Evolutie: variatie en selectie", "sub": "vinken, een droog jaar en hun snavels",
 "puzzle": "Na één droog jaar had een groep vinken andere snavels. Hoe kan dat?",
 "meta": "blok 7 samenleven · 7.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 7 Samenleven",
 "lead": "Op een klein eiland in de Galápagos meten onderzoekers al jaren bijna elke middelste grondvink. Geen twee vinken zijn gelijk: sommige hebben een lage snavel, andere een hoge. In het droge jaar 1977 bleven alleen grote, harde zaden over. Je ziet wie die droogte vaker overleeft, hoe de jongen eruitzien, en waarom niet één vink veranderde, maar de groep.",
 "endHaak": "waarom werkt een antibioticum later niet meer goed als je te vroeg stopt met de kuur?",
 "minis": {"Hoofdstuk 1 — Variatie en een droog jaar": "Zijn twee vinken gelijk?",
           "Hoofdstuk 2 — De volgende generatie": "Waar komen de hoge snavels vandaan?",
           "Samenvatting": "Welke drie stappen zie je?",
           "Raadsel": "Waarom werkt het antibioticum niet meer?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling en de docent, en een figurant in het raadsel. Vinken: middelste grondvink uit de dierenbibliotheek, ± 12 cm. Het voorbeeld is het veldonderzoek op Daphne Major (droogte 1977). Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q09": {"q": "Welke vinken overleven die droogte vaker?", "correct": 2, "explain": "c. Een hoge snavel kraakt een groot, hard zaad sneller open; met een lage snavel lukt het bijna niet, ook als de vink hard vecht. Sterk zijn helpt dus niet (a), en een vink kan zijn snavel niet hoger maken door te oefenen (b)."},
  "q15": {"q": "Waar komen die hoge snavels vandaan?", "correct": 1, "explain": "b. Er waren al vinken met een hoge snavel, door verschillen in het DNA. De droogte liet er alleen meer van overleven. Mutaties ontstaan toevallig, niet omdat ze nodig zijn (a), en wat een vink in zijn leven doet (hard kraken) erven zijn jongen niet (c)."}
 },
 "glossary": [
  {"t": "variatie", "d": "Verschillen tussen individuen van één soort, zoals lage en hoge snavels."},
  {"t": "natuurlijke selectie", "d": "Individuen die beter passen bij hun omgeving overleven vaker en krijgen meer jongen."},
  {"t": "populatie", "d": "Alle individuen van één soort op één plek, bijvoorbeeld alle middelste grondvinken op één eiland."},
  {"t": "mutatie", "d": "Een kleine verandering in het DNA. Zo ontstaan nieuwe varianten, toevallig."},
  {"t": "evolutie", "d": "Het veranderen van een soort over veel generaties."},
  {"t": "aanpassing", "d": "Een eigenschap die helpt om in een omgeving te overleven en jongen te krijgen."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
