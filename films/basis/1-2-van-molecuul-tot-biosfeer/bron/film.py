import json
film = {
 "slug": "1-2-van-molecuul-tot-biosfeer", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=1-2",
 "title": "Van molecuul tot biosfeer", "sub": "de organisatieniveaus van het leven",
 "puzzle": "Op een kaartapp zoom je uit van één huis tot de hele aarde. Kun je dat ook met het leven doen?",
 "meta": "blok 1 wat is leven? · 1.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 1 Wat is leven?",
 "lead": "Je begint bij een watermolecuul en zoomt steeds verder uit: een cel uit je hart, hartspierweefsel, je hart, je bloedsomloop en jij. Dan verder: alle mensen in je stad, een park met bomen, eekhoorns en een vijver, en ten slotte de hele aarde. Op elk niveau kunnen de delen samen iets wat één deel alleen niet kan.",
 "endHaak": "waarom pompen hartspiercellen in je hart wel bloed rond, en los in een schaaltje niet?",
 "minis": {"Hoofdstuk 1 — Van klein naar jou": "Waar is je hart van gemaakt?",
           "Hoofdstuk 2 — Van jou naar de aarde": "Wat hoort er bij een ecosysteem?",
           "Samenvatting": "Waarom is een niveau meer dan optellen?",
           "Raadsel": "Waarom lukt in je hart wat losse hartspiercellen niet lukt?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (16), de docent, en andere castpersonages als mensen in de stad. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q06": {"q": "Is je hart alleen een hoop cellen?", "correct": 0, "explain": "Nee. Je hart bestaat uit verschillende weefsels: vooral hartspierweefsel, en binnen en buiten een dun vlies. Een orgaan is dus geen grote cel en ook niet één soort cellen."},
  "q15": {"q": "Wat hoort er bij het park als één geheel (het ecosysteem)?", "correct": 2, "explain": "Een ecosysteem is alle populaties in een gebied (planten en dieren), samen met de levenloze omgeving: water, bodem en licht."}
 },
 "glossary": [
  {"t": "organisatieniveau", "d": "Een niveau waarop je naar het leven kijkt, van klein naar groot: molecuul, organel, cel, weefsel, orgaan, orgaanstelsel, organisme, populatie, levensgemeenschap, ecosysteem, biosfeer."},
  {"t": "weefsel", "d": "Een groep cellen die op elkaar lijken en samen één taak doen."},
  {"t": "orgaan", "d": "Een deel van een organisme dat uit verschillende weefsels bestaat en een eigen taak heeft (hart, blad)."},
  {"t": "orgaanstelsel", "d": "Organen die samen één grote taak doen (bloedsomloop)."},
  {"t": "populatie", "d": "Alle organismen van één soort in een gebied."},
  {"t": "ecosysteem", "d": "Alle populaties in een gebied samen met de levenloze omgeving (water, bodem, licht)."},
  {"t": "biosfeer", "d": "Alle plekken op aarde waar leven is."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
