import json
film = {
 "slug": "6-3-eigenschappen-erven", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=6-3",
 "title": "Eigenschappen erven", "sub": "dominant en recessief",
 "puzzle": "Opa kruiste een plant uit een gele erwt met een plant uit een groene erwt. Alle erwten in de peul zijn geel. Waar is groen gebleven?",
 "meta": "blok 6 doorgeven · 6.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 6 Doorgeven",
 "lead": "Van elk gen heb je er twee: één van je moeder en één van je vader. Een versie van een gen heet een allel. Bij erwten is het allel voor geel (G) dominant en het allel voor groen (g) recessief. De film begint bij de gele erwten in een peul en speurt terug naar de ouderplanten: zo zie je waarom groen verstopt kan zitten, en wat het verschil is tussen genotype en fenotype.",
 "endHaak": "twee gele ouderplanten, en toch een paar groene erwten: hoe kan dat?",
 "minis": {"Hoofdstuk 1 — Wat zie je, wat zit erin?": "Zie je aan een gele erwt welke allelen hij heeft?",
           "Hoofdstuk 2 — Terug naar juni": "Wat krijgt een erwt van elke ouderplant?",
           "Samenvatting": "Wat is dominant, wat is recessief?",
           "Raadsel": "Hoe komt groen terug?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, opa en de docent. Kleurtaal: van vader donkerblauw, van moeder zandgeel; allel in focus goud. Bij erwten is de 'vader' de plant die het stuifmeel levert, de 'moeder' de plant die de peul draagt. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q10": {"q": "Je ziet een gele erwt. Welk genotype heeft die erwt?", "correct": 0, "explain": "a. Een gele erwt kan twee allelen voor geel hebben (GG) of één voor geel en één voor groen (Gg): allebei geel. Aan het fenotype zie je het genotype dus niet. Dominant betekent niet sterker of vaker: één allel is genoeg om het te zien."},
  "q15": {"q": "Elke erwt krijgt van elke ouderplant één van zijn allelen. Wat zit er in elke gele erwt?", "correct": 1, "explain": "b. De plant uit de groene erwt heeft alleen kleine g's en geeft dus een g. De andere plant geeft een G. Elke erwt is dus Gg: geel, met een verstopte g. Groen is niet opgeruimd en niet gemengd."}
 },
 "glossary": [
  {"t": "allel", "d": "Een versie van een gen, bijvoorbeeld het allel voor geel (G) of voor groen (g)."},
  {"t": "dominant", "d": "Dit allel zie je al als je er één van hebt."},
  {"t": "recessief", "d": "Dit allel zie je alleen als je er twee van hebt."},
  {"t": "genotype", "d": "Welke allelen je hebt, bijvoorbeeld Gg."},
  {"t": "fenotype", "d": "Wat je ziet, bijvoorbeeld een gele erwt."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
