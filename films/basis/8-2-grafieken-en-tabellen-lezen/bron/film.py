import json
film = {
 "slug": "8-2-grafieken-en-tabellen-lezen", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=8-2",
 "title": "Grafieken en tabellen lezen", "sub": "tabel, x-as, y-as en aflezen",
 "puzzle": "Vijf getallen in een schrift. Wat vertellen ze je, en hoe zie je dat in één keer?",
 "meta": "blok 8 werken als bioloog · 8.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 8 Werken als bioloog",
 "lead": "De gistproef is klaar: bij vijf temperaturen is de ballon gemeten. Je zet de metingen in een tabel met een kop en een eenheid, en maakt er een grafiek van: wat je verandert op de x-as, wat je meet op de y-as. Je leest een waarde af die niet in de tabel staat, beschrijft wat de lijn doet en ziet wanneer je een staafdiagram kiest.",
 "endHaak": "wat deed de hartslag van de hardloopster echt toen de lijn vlak liep?",
 "minis": {"Hoofdstuk 1": "Wat staat er boven elke kolom?",
           "Hoofdstuk 2": "Hoe lees je een waarde af die je niet gemeten hebt?",
           "Hoofdstuk 3": "Stijgt de lijn, daalt hij of blijft hij gelijk?",
           "Samenvatting": "Wanneer gebruik je een tabel, en wanneer een grafiek?",
           "Raadsel": "Wat zegt een vlakke lijn?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, de docent (in practicumkleding) en een klasgenoot als figurant. De gistmetingen zijn voorbeeldmetingen van een klas (gestileerd); de vorm volgt echte schoolproeven. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q07": {"q": "De leerling maakt een grafiek van haar metingen. Op welke as komt de temperatuur?", "correct": 1, "explain": "Op de x-as, de liggende as. De temperatuur heeft ze zelf veranderd. Wat je verandert, komt op de x-as; wat je meet (de hoogte van de ballon), komt op de y-as."},
  "q10": {"q": "Ze heeft bij 35 °C niet gemeten. Hoe groot was de ballon daar ongeveer?", "correct": 2, "explain": "Ongeveer negentien centimeter. Ga vanaf 35 °C recht omhoog naar de lijn en dan opzij naar de y-as. Je kunt ook tussen twee meetpunten aflezen, niet alleen bij de punten zelf."}
 },
 "glossary": [
  {"t": "tabel", "d": "Rijen en kolommen met meetwaarden; elke kolom heeft een kop met de eenheid."},
  {"t": "x-as", "d": "De horizontale (liggende) as; daar zet je wat je verandert."},
  {"t": "y-as", "d": "De verticale (staande) as; daar zet je wat je meet."},
  {"t": "lijngrafiek", "d": "Meetpunten met een lijn ertussen; voor getallen die doorlopen, zoals temperatuur of tijd."},
  {"t": "staafdiagram", "d": "Losse staven; voor groepen die niet doorlopen, zoals soorten gist."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
