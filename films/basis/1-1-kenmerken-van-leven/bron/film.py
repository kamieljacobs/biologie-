import json
film = {
 "slug": "1-1-kenmerken-van-leven", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=1-1",
 "title": "Kenmerken van leven", "sub": "zes kenmerken waaraan je ziet of iets leeft",
 "puzzle": "Een zakje tuinkerszaad lag een jaar in de kast. Op een nat watje kiemt het na drie dagen. Leefde dat zaadje al?",
 "meta": "blok 1 wat is leven? · 1.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 1 Wat is leven?",
 "lead": "Hoe weet je of iets leeft? Je leert zes kenmerken van leven, bij een plant en bij een vogel. Daarna beslis je zelf: een plantje, een robotstofzuiger, een kristal, een droog zaadje, een houten tafel en een steen. Leeft het, leefde het of heeft het nooit geleefd?",
 "endHaak": "waarom noemen biologen vuur niet levend?",
 "minis": {"Hoofdstuk 1 — Zes kenmerken": "Welke zes kenmerken van leven zijn er?",
           "Hoofdstuk 2 — Jij beslist": "Leeft het, leefde het of nooit?",
           "Samenvatting": "Waarom zijn alle zes nodig?",
           "Raadsel": "Waarom leeft vuur niet?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (16) en de docent biologie. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q10": {"q": "Hoeveel kenmerken van leven heeft de robotstofzuiger?", "correct": 1, "explain": "Twee. Hij beweegt en hij reageert op de muur. Maar hij bestaat niet uit cellen, heeft geen stofwisseling, groeit niet en maakt geen nakomelingen. Bewegen alleen is niet genoeg: een robotstofzuiger leeft niet."},
  "q14": {"q": "Wat is het droge zaadje in de kast?", "correct": 2, "explain": "Levend. In een droog zaadje werken de cellen heel langzaam. Met water komen ze weer op gang en dan kiemt het zaadje. Een organisme laat niet altijd alle kenmerken tegelijk zien, maar wel ergens in zijn leven."}
 },
 "glossary": [
  {"t": "organisme", "d": "Een levend wezen: een plant, dier, schimmel of bacterie."},
  {"t": "kenmerken van leven", "d": "Eigenschappen die alle organismen hebben: bestaan uit cellen, stofwisseling, groei en ontwikkeling, voortplanting, reageren op prikkels en beweging."},
  {"t": "cel", "d": "Heel klein bouwsteentje waaruit alle organismen bestaan. Je ziet cellen (bijna altijd) alleen met een microscoop."},
  {"t": "stofwisseling", "d": "Een organisme neemt stoffen op, zet ze om en geeft afvalstoffen af. Bijvoorbeeld eten, ademen en uitscheiden."},
  {"t": "prikkel", "d": "Iets uit de omgeving waarop een organisme reageert, zoals licht of geluid."},
  {"t": "voortplanting", "d": "Nakomelingen maken. De nakomelingen lijken op hun ouders."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
