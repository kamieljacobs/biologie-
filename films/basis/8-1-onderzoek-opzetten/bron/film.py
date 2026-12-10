import json
film = {
 "slug": "8-1-onderzoek-opzetten", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=8-1",
 "title": "Onderzoek opzetten", "sub": "vraag, hypothese en variabelen",
 "puzzle": "Warm deeg rijst sneller. Komt dat echt door de warmte? Hoe zoek je dat uit?",
 "meta": "blok 8 werken als bioloog · 8.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 8 Werken als bioloog",
 "lead": "Gist is een levende schimmel van één cel: hij eet suiker en maakt gas. Met een fles, gist, suiker, water en een ballon zet je een eerlijke proef op. Je leert het verschil tussen een onderzoeksvraag en een hypothese, en wat je verandert, wat je meet en wat je gelijk houdt. Drie flessen in water van 10, 30 en 50 graden laten zien hoe het afloopt.",
 "endHaak": "wat is er mis met de proef met de twee planten, en hoe zet jij hem eerlijk op?",
 "minis": {"Hoofdstuk 1 — Van vraag naar hypothese": "Is een hypothese een vraag?",
           "Hoofdstuk 2 — Variabelen": "Hoeveel dingen mag je tegelijk veranderen?",
           "Samenvatting": "Welke stappen zet je?",
           "Raadsel": "Helpt muziek een plant echt?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling en de docent (in practicumkleding) en twee klasgenoten als figuranten in het raadsel. De ballongroottes zijn voorbeeldmetingen van een klas. Kleurtaal: teal = wat je verandert, koraal = wat je meet, grijs = wat je gelijk houdt. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q07": {"q": "Welke zin is een goede hypothese?", "correct": 2, "explain": "c. Een hypothese is een verwachting over je proef, met een reden erbij: warm water geeft meer gas, want warmte versnelt gist. Zin b is een vraag, geen verwachting. Zin a heeft wel een reden, maar zegt niets over wat je verwacht in je proef."},
  "q13": {"q": "Eén fles per temperatuur: is dat genoeg?", "correct": 0, "explain": "a. Nee. Eén fles kan toevallig afwijken, bijvoorbeeld omdat de ballon lekt. Daarom herhaal je de proef: drie flessen per temperatuur. Heel precies meten of een grotere ballon helpt daar niet tegen."}
 },
 "glossary": [
  {"t": "onderzoeksvraag", "d": "De vraag die je met je proef wilt beantwoorden. Erin staat wat je verandert en wat je meet."},
  {"t": "hypothese", "d": "Wat je verwacht dat de uitkomst is, met een reden erbij. Geen vraag."},
  {"t": "variabele", "d": "Iets in je proef dat kan veranderen."},
  {"t": "onafhankelijke variabele", "d": "Wat jij expres verandert (hier: de temperatuur van het water)."},
  {"t": "afhankelijke variabele", "d": "Wat je meet; het hangt af van wat jij verandert (hier: de grootte van de ballon)."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
