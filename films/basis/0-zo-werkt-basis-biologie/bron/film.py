import json
film = {
 "slug": "0-zo-werkt-basis-biologie", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "title": "Zo werkt Basis biologie", "sub": "de handleiding bij de leerlijn",
 "puzzle": "Vier stappen, elke bouwsteen hetzelfde.",
 "meta": "handleiding", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "terugHref": "../../basis/index.html",
 "seriesline": "Biologie bij Kamiel · Basis biologie",
 "lead": "Een korte handleiding bij de leerlijn Basis biologie voor leerlingen die nog nooit biologie hadden. Je ziet dat de leerlijn acht blokken heeft met elk drie bouwstenen, hoe elke bouwsteen in vier vaste stappen gaat (kijken, ophalen, aanvullen, raadsel), hoe je voortgang van basis naar expert kleurt, wat de blokkaart is en dat er ook een werkblad op papier is.",
 "endHaak": "",
 "minis": {"Hoofdstuk 1": "Hoe groot is de leerlijn?", "Hoofdstuk 2": "Wat doe je in een bouwsteen?", "Hoofdstuk 3": "Hoe zie je hoe ver je bent?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personage uit het castboek, zonder naam: de leerling. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {},
 "glossary": [
  {"t": "bouwsteen", "d": "Een onderdeel van de leerlijn van ongeveer een kwartier: een film, vier vragen, drie aanvulkaarten en een raadsel."},
  {"t": "blokkaart", "d": "Een begrippenkaart na drie bouwstenen. Daarop verbind je alle begrippen van het blok met pijlen."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
