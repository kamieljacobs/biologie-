import json
film = {
 "slug": "6-2-celdeling-en-voortplanting", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=6-2",
 "title": "Celdeling en voortplanting", "sub": "gewone celdeling, reductiedeling en bevruchting",
 "puzzle": "Je broertje is in een jaar zes centimeter gegroeid. Waar komt dat nieuwe stuk broertje vandaan?",
 "meta": "blok 6 doorgeven · 6.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 6 Doorgeven",
 "lead": "Je groeit vooral doordat er cellen bijkomen. Bij gewone celdeling kopieert een cel eerst al zijn 46 chromosomen en verdeelt ze dan: twee gelijke cellen, voor groeien en herstellen. Zaadcellen en eicellen ontstaan door reductiedeling en hebben de helft: 23. Bij de bevruchting wordt het 23 + 23 = 46. Omdat elke zaadcel en eicel een andere mix heeft, lijken broers en zussen op elkaar, maar zijn ze niet hetzelfde.",
 "endHaak": "hoe komt een muilezel aan precies 63 chromosomen, als een paard er 64 heeft en een ezel 62?",
 "minis": {"Hoofdstuk 1 — Gewone celdeling": "Krijgt elke nieuwe cel de helft van de chromosomen?",
           "Hoofdstuk 2 — Geslachtscellen en bevruchting": "Waarom heeft een eicel maar 23 chromosomen?",
           "Samenvatting": "Welke twee soorten celdeling zijn er?",
           "Raadsel": "Hoe komt een muilezel aan 63?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, haar broertje, vader en moeder (op de familiefoto) en de docent. Kleurtaal: chromosomen van vader donkerblauw, van moeder zandgeel; celkern paars. De celdeling- en reductiedelingschema's laten 4 chromosomen (2 paren) zien als voorbeeld voor alle 46. Paard, ezel en muilezel uit de dierenbibliotheek van de site. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q05": {"q": "Je broertje is gegroeid. Wat gebeurde er in zijn lichaam?", "correct": 1, "explain": "b. Je groeit vooral doordat er cellen bijkomen. Bij gewone celdeling kopieert een cel eerst al zijn chromosomen; daarna krijgt elke nieuwe cel alle 46, precies dezelfde. Cellen worden niet steeds groter (a), en een nieuwe cel krijgt niet de helft (c): dan zou je na een paar delingen niets meer overhouden."},
  "q13": {"q": "Hoeveel chromosomen zitten er in een eicel?", "correct": 2, "explain": "c. Een eicel heeft 23 chromosomen, van elk paar één; een zaadcel ook. Welke van de twee meegaat is toeval, dus elke eicel krijgt een andere mix. Met 46 (a) zou het kind er 92 krijgen."}
 },
 "glossary": [
  {"t": "gewone celdeling", "d": "Een cel kopieert zijn chromosomen en deelt zich in twee gelijke cellen."},
  {"t": "geslachtscel", "d": "Zaadcel of eicel; heeft de helft van de chromosomen."},
  {"t": "reductiedeling", "d": "Celdeling waarbij geslachtscellen ontstaan met de helft van de chromosomen."},
  {"t": "bevruchting", "d": "Een zaadcel en een eicel smelten samen."},
  {"t": "bevruchte eicel", "d": "De eerste cel van een nieuw mens; weer 46 chromosomen."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
