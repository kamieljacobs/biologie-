import json
film = {
 "slug": "8-3-binas-en-rekenen", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=8-3",
 "title": "Binas en rekenen", "sub": "opzoeken, eenheden en procent",
 "puzzle": "Hoeveel zuurstof zit er in één ademteug?",
 "meta": "blok 8 werken als bioloog · 8.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 8 Werken als bioloog",
 "lead": "Je ademt een halve liter lucht in. Hoeveel zuurstof zit daarin? Je zoekt het getal op in Binas: via het register achterin vind je het nummer van de tabel, en in de kop van de tabel lees je de eenheid. Daarna reken je: eerst liter naar milliliter (keer duizend), dan het procent (per honderd). Zo vind je 105 milliliter zuurstof in één ademteug.",
 "endHaak": "hoeveel gram koolhydraten zit er echt in een glas melk van 250 mL?",
 "minis": {"Hoofdstuk 1 — Opzoeken in Binas": "Waar zoek je in Binas: vooraan of achterin?",
           "Hoofdstuk 2 — Rekenen": "Hoeveel milliliter is een halve liter, en wat betekent procent?",
           "Samenvatting": "Welke drie regels heb je nodig?",
           "Raadsel": "Zit er 4,7 gram in het glas?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling en de docent (in practicumkleding) en een klasgenoot als figurant. Het register, de tabel 'samenstelling van lucht' en het etiket zijn gestileerde voorbeelden, geen kopie van een Binas-pagina. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q07": {"q": "Een halve liter: hoeveel milliliter is dat?", "correct": 0, "explain": "Vijfhonderd milliliter. In één liter passen duizend milliliter; van liter naar milliliter doe je keer duizend. Vijftig of vijfduizend krijg je als je de verkeerde kant op rekent of een nul te veel of te weinig neemt."},
  "q10": {"q": "Lucht is voor 21 procent zuurstof. Hoeveel milliliter zuurstof zit er in een ademteug van 500 mL?", "correct": 1, "explain": "Honderdvijf milliliter. Procent betekent per honderd: 500 ÷ 100 = 5, en 5 × 21 = 105 mL. Eenentwintig milliliter is fout: procent is geen hoeveelheid, maar een deel van het geheel."}
 },
 "glossary": [
  {"t": "Binas", "d": "Tabellenboek met gegevens en formules voor de bètavakken."},
  {"t": "register", "d": "Alfabetische lijst achterin Binas; verwijst naar het tabelnummer."},
  {"t": "eenheid", "d": "Waarin je iets meet, zoals mL, g of °C."},
  {"t": "procent (%)", "d": "Per honderd."},
  {"t": "milliliter (mL)", "d": "Een duizendste liter."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
