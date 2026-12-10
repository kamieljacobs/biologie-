import json
film = {
 "slug": "7-1-ecosysteem", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=7-1",
 "title": "Ecosysteem: biotisch en abiotisch", "sub": "wat leeft er, en wat niet?",
 "puzzle": "Stel, je bent een bruine kikker in een poel. Wat heb jij nodig om hier te leven?",
 "meta": "blok 7 samenleven · 7.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 7 Samenleven",
 "lead": "Je kijkt door de ogen van een bruine kikker in een poel in het park. Wat heeft de kikker nodig? Levende dingen (voedsel, een vijand, een schuilplek) en niet-levende dingen (water, zuurstof, temperatuur, licht en bodem). Je leert wat een populatie, een levensgemeenschap en een ecosysteem zijn. In de winter ligt de kikker onder het ijs: waar komt daar de zuurstof vandaan?",
 "endHaak": "welke levende en welke niet-levende factor veranderde er in het bos waar bomen werden gekapt?",
 "minis": {"Hoofdstuk 1 — Wat heb jij nodig?": "Horen water en licht bij een ecosysteem?",
           "Hoofdstuk 2 — Jij bent niet alleen": "Wat is een populatie?",
           "Hoofdstuk 3 — Jouw winter": "Waar komt de zuurstof onder het ijs vandaan?",
           "Samenvatting": "Hoe hangen levend en niet-levend samen?",
           "Raadsel": "Waarom groeien er ineens meer bloemen?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling met het schepnet, de docent en een klasgenoot. Kleurtaal: levend = groen, niet-levend = teal, 'wordt gegeten door' = gouden pijl (van gegeten naar eter). Dieren in een eigen kader met hun echte maat; in het bovenaanzicht van de poel zijn de dieren vergroot. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q09": {"q": "Welke groep is jouw populatie?", "correct": 0, "explain": "a. Een populatie is één soort op één plek: alle bruine kikkers in deze poel. Alle dieren in de poel samen (b) zijn veel verschillende soorten. Kikkers in alle poelen van het park (c) wonen niet op één plek."},
  "q15": {"q": "Onder het ijs blijft er wat zuurstof in het water. Waar komt die vandaan?", "correct": 2, "explain": "c. Waterplanten en algen maken zuurstof, ook in de winter. De modder (a) verbruikt eerder zuurstof dan dat hij het maakt, en ijs (b) sluit het water juist af van de lucht."}
 },
 "glossary": [
  {"t": "ecosysteem", "d": "Alle organismen op een plek, samen met hun niet-levende omgeving."},
  {"t": "biotische factor", "d": "Iets levends dat invloed heeft, bijvoorbeeld voedsel, een vijand of een concurrent."},
  {"t": "abiotische factor", "d": "Iets niet-levends dat invloed heeft, bijvoorbeeld licht, temperatuur, water, zuurstof of de bodem."},
  {"t": "populatie", "d": "Alle individuen van één soort op één plek, bijvoorbeeld alle bruine kikkers in één poel."},
  {"t": "levensgemeenschap", "d": "Alle populaties op een plek samen."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
