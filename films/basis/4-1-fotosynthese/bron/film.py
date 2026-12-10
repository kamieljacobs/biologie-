import json
film = {
 "slug": "4-1-fotosynthese", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=4-1",
 "title": "Fotosynthese", "sub": "hoe een plant zelf zijn voedsel maakt",
 "puzzle": "Een boom heeft geen mond en geen maag. Toch groeit hij uit tot hoger dan een huis. Wat eet een boom eigenlijk?",
 "meta": "blok 4 energie · 4.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 4 Energie",
 "lead": "Een wilg groeit uit tot hoger dan een huis, maar hij eet geen aarde. Een oude proef met een wilgje in een pot laat zien waar al dat gewicht vandaan komt: uit de lucht en uit water. In de bladgroenkorrels van het blad maakt de plant met lichtenergie glucose uit koolstofdioxide en water. Daarbij komt zuurstof vrij.",
 "endHaak": "waarom gaat een kamerplant in een donkere kast dood, ook al krijgt hij genoeg water?",
 "minis": {"Hoofdstuk 1 — Een boom op de weegschaal": "Waar komt het gewicht van een boom vandaan?",
           "Hoofdstuk 2 — Een keukentje in het blad": "Wat maakt een plant, en waarvan?",
           "Samenvatting": "Wat heb je nodig voor fotosynthese?",
           "Raadsel": "Waarom wordt de kamerplant geel?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (16), de docent en een onderzoeker als figurant. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q05": {"q": "Waar komt al dat gewicht van de boom vandaan?", "correct": 1, "explain": "De boom is gemaakt van stoffen uit de lucht (koolstofdioxide) en uit water. De aarde was na vijf jaar nog geen zestig gram lichter, en licht weegt niets."},
  "q10": {"q": "Waar in de plant gebeurt de meeste fotosynthese?", "correct": 0, "explain": "Een plant maakt zijn voedsel vooral in de bladeren, in de bladgroenkorrels. In de wortels gebeurt het bijna niet: wortels halen water op."}
 },
 "glossary": [
  {"t": "fotosynthese", "d": "Planten maken met lichtenergie glucose uit koolstofdioxide en water; er komt zuurstof vrij."},
  {"t": "lichtenergie", "d": "De energie in (zon)licht."},
  {"t": "koolstofdioxide", "d": "Gas in de lucht dat planten opnemen (en dat jij uitademt)."},
  {"t": "glucose", "d": "Een suiker; voedsel voor de plant, bouwstof en brandstof."},
  {"t": "bladgroenkorrel", "d": "Het deel van een plantencel waar fotosynthese gebeurt; groen."},
  {"t": "zuurstof", "d": "Gas dat bij fotosynthese vrijkomt."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
