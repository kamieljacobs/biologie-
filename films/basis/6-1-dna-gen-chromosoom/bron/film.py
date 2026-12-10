import json
film = {
 "slug": "6-1-dna-gen-chromosoom", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=6-1",
 "title": "DNA, gen, chromosoom", "sub": "waar je erfelijke instructies zitten",
 "puzzle": "Ze heeft de krullen van haar moeder. Waar zitten de instructies daarvoor?",
 "meta": "blok 6 doorgeven · 6.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 6 Doorgeven",
 "lead": "In bijna elke cel van je lichaam zit een celkern met DNA: een heel lange, dunne draad met instructies, uitgerold ongeveer twee meter. Het DNA is opgerold in 46 chromosomen, in 23 paren: van elk paar één van je moeder en één van je vader. Op een chromosoom liggen veel genen. Een gen is de instructie voor één eiwit. De film vergelijkt het DNA met een kookboek.",
 "endHaak": "een eeneiige tweeling heeft hetzelfde DNA, en toch zijn ze niet gelijk. Hoe kan dat?",
 "minis": {"Hoofdstuk 1 — Het kookboek in de kern": "Zit in elke cel ander DNA?",
           "Hoofdstuk 2 — Delen en recepten": "Is een gen hetzelfde als een chromosoom?",
           "Samenvatting": "Van groot naar klein: cel, kern, chromosoom, gen.",
           "Raadsel": "Hetzelfde DNA, toch verschillend?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, haar moeder, vader en broertje, de docent, en een tweeling als figuranten in het raadsel. Kleurtaal: chromosoom van vader donkerblauw, van moeder zandgeel, gen goud, celkern paars. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q07": {"q": "Waar zit het DNA voor haar krullen?", "correct": 2, "explain": "c. In bijna al haar cellen. Bijna elke cel heeft een kern met al het DNA, ook een huidcel of een spiercel. Het DNA zit dus niet alleen in de haarwortels of alleen in bloed en geslachtscellen. Rode bloedcellen hebben bijvoorbeeld geen kern."},
  "q15": {"q": "Het meisje heeft de krullen van haar moeder. Hoe zit dat in haar DNA?", "correct": 0, "explain": "a. Krullen hangen af van meer genen, die op verschillende chromosomen liggen. Een gen is geen heel chromosoom: op één chromosoom liggen heel veel genen. En de genen komen van moeder én van vader, ook als je meer op één van hen lijkt."}
 },
 "glossary": [
  {"t": "DNA", "d": "Lange draad in de celkern met alle instructies voor je lichaam."},
  {"t": "chromosoom", "d": "Een opgerold stuk DNA. Een mens heeft er 46."},
  {"t": "chromosomenpaar", "d": "Twee chromosomen die bij elkaar horen: één van je moeder, één van je vader. Een mens heeft 23 paren."},
  {"t": "gen", "d": "Stukje DNA met de instructie voor één eiwit."},
  {"t": "erfelijke eigenschap", "d": "Eigenschap die je via je DNA van je ouders krijgt."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
