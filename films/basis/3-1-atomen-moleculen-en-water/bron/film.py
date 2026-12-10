import json
film = {
 "slug": "3-1-atomen-moleculen-en-water", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=3-1",
 "title": "Atomen, moleculen en water", "sub": "waar je van gemaakt bent, en wat water doet",
 "puzzle": "Ruim de helft van wat je weegt, is water. Waar ben je van gemaakt?",
 "meta": "blok 3 stoffen van het leven · 3.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 3 Stoffen van het leven",
 "lead": "Je staat op een weegschaal: ruim de helft van je gewicht is water. Daarna zoom je in op je hand, van cellen tot atomen. Je ziet dat alles uit zo'n negentig soorten atomen bestaat, dat atomen in groepjes vastzitten als moleculen, en hoe een watermolecuul eruitziet. Met een suikerklontje in thee zie je wat oplossen is, en bij een kampvuur dat atomen niet verdwijnen.",
 "endHaak": "hoe kunnen atomen uit brood en kaas een deel van jouw spieren worden?",
 "minis": {"Hoofdstuk 1 — Alles is atomen": "Is een atoom hetzelfde als een molecuul?",
           "Hoofdstuk 2 — Water lost op": "Waar blijft de suiker in je thee?",
           "Samenvatting": "Wat verdwijnt er niet?",
           "Raadsel": "Hoe wordt een boterham een deel van jou?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personage uit het castboek, zonder naam: de leerling (16). Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q06": {"q": "Wat voor atomen zitten er in jou?", "correct": 2, "explain": "Jouw atomen zijn van dezelfde soorten als die in lucht, water en je telefoon. Er bestaan geen speciale 'levende' atomen, en een atoom leeft zelf niet: leven begint pas bij de cel."},
  "q13": {"q": "Waar is de suiker nu?", "correct": 0, "explain": "De suiker zit nog in de thee: het klontje is uiteengevallen in losse suikermoleculen tussen de watermoleculen. Je proeft het (zoet), de weegschaal wijst hetzelfde aan, en als het water verdampt, blijft de suiker achter."}
 },
 "glossary": [
  {"t": "atoom", "d": "Het kleinste deeltje van een stof dat bij een scheikundige verandering niet verandert; er zijn zo'n 90 soorten in de natuur."},
  {"t": "molecuul", "d": "Een groepje atomen dat stevig aan elkaar vastzit."},
  {"t": "watermolecuul", "d": "Twee waterstofatomen en één zuurstofatoom (H₂O)."},
  {"t": "oplossen", "d": "Een stof valt uiteen in losse deeltjes die zich tussen de watermoleculen verspreiden; de stof is niet weg."},
  {"t": "oplosmiddel", "d": "De vloeistof waarin een stof oplost; in levende wezens is dat water."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
