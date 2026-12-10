import json
film = {
 "slug": "3-3-diffusie-en-osmose", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=3-3",
 "title": "Diffusie en osmose", "sub": "deeltjes bewegen vanzelf, water gaat door een membraan",
 "puzzle": "Je laat een druppel ranja in een glas water vallen en je roert niet. Toch kleurt langzaam het hele glas oranje. Hoe kan dat?",
 "meta": "blok 3 stoffen van het leven · 3.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 3 Stoffen van het leven",
 "lead": "Een druppel ranja kleurt een glas water zonder dat iemand roert. Heel dichtbij zie je waarom: deeltjes trillen en botsen altijd, en verspreiden zich vanzelf van een hoge naar een lage concentratie (diffusie). Daarna strooi je zout op komkommer. Het celmembraan laat water door, maar zout bijna niet, dus gaat er water de cel uit (osmose) en worden de plakjes slap.",
 "endHaak": "waarom wordt een gedroogde rozijn in gewoon water weer dik?",
 "minis": {"Hoofdstuk 1 — Deeltjes bewegen vanzelf": "Waarom kleurt het glas zonder roeren?",
           "Hoofdstuk 2 — Water door een membraan": "Waarom worden plakjes komkommer met zout slap?",
           "Samenvatting": "Wat is het verschil tussen diffusie en osmose?",
           "Raadsel": "Waarom wordt een rozijn in water dik?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personage uit het castboek, zonder naam: de leerling (16). Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q09": {"q": "Het hele glas is even oranje. Wat doen de deeltjes dan?", "correct": 1, "explain": "De deeltjes bewegen altijd, ook als alles gelijk verdeeld is. Ze hebben geen plan en zoeken niets. Er gaan alleen evenveel deeltjes heen als terug, dus je ziet niets meer veranderen."},
  "q15": {"q": "Buiten de cel ligt veel zout. Wat gaat er nu vooral door het membraan?", "correct": 2, "explain": "Het membraan laat water makkelijk door en zout bijna niet. Water gaat naar de kant met de meeste opgeloste stof: hier is dat buiten de cel. Dus gaat er water de cel uit. Dat heet osmose."}
 },
 "glossary": [
  {"t": "concentratie", "d": "Hoeveel deeltjes van een stof er in een bepaalde hoeveelheid water (of lucht) zitten."},
  {"t": "diffusie", "d": "Deeltjes verspreiden zich vanzelf van een hoge naar een lage concentratie."},
  {"t": "halfdoorlatend", "d": "Een membraan dat water wel doorlaat en veel opgeloste stoffen niet."},
  {"t": "osmose", "d": "Water gaat door een halfdoorlatend membraan naar de kant met de hoogste concentratie opgeloste stof."},
  {"t": "opgeloste stof", "d": "Een stof die in water is opgelost, zoals zout of suiker. Je ziet hem niet meer, maar hij zit er wel in."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
