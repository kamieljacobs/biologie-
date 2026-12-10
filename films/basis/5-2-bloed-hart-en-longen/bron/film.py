import json
film = {
 "slug": "5-2-bloed-hart-en-longen", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=5-2",
 "title": "Bloed, hart en longen", "sub": "de reis van een rode bloedcel",
 "puzzle": "Je fietst een heuvel op. Waarom gaan je longen en je hart dan harder werken?",
 "meta": "blok 5 je lichaam als systeem · 5.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 5 Je lichaam als systeem",
 "lead": "Je volgt één rode bloedcel door je lichaam. In een beenspier geeft hij zuurstof af in een haarvat. Via een ader gaat hij terug naar de rechterhelft van je hart, dan naar je longen. In de longblaasjes neemt het bloed nieuwe zuurstof op en geeft het koolstofdioxide af. De linkerhelft pompt het bloed weer naar je lichaam. Zo snap je waarom je hijgt en je hart bonkt als je een heuvel op fietst.",
 "endHaak": "waarom is het handig om meer rode bloedcellen te hebben als er in elke hap lucht minder zuurstof zit?",
 "minis": {"Hoofdstuk 1 — Volg een rode bloedcel": "Welke kleur heeft het bloed in je aders?",
           "Hoofdstuk 2 — Via de longen terug": "Wat zit er in de lucht die je uitademt?",
           "Terug op de heuvel": "Waarom adem je sneller als je hard fietst?",
           "Samenvatting": "Welke drie soorten bloedvaten zijn er?",
           "Raadsel": "Waarom meer rode bloedcellen hoog in de bergen?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (op de fiets en in de klas), de docent bij het bord en twee figuranten in het raadsel. Kleurtaal van blok 5: rood = bloed met veel zuurstof, donkerrood = bloed met weinig zuurstof (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = focus. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q08": {"q": "Bij je pols lijken aders blauw. Welke kleur heeft het bloed in je aders?", "correct": 2, "explain": "c. Donkerrood. Bloed met weinig zuurstof is donkerrood, nooit blauw. Een ader lijkt alleen blauw doordat je er door je huid heen naar kijkt. Het bloed in een ader komt niet net uit het hart: het stroomt juist naar het hart toe."},
  "q15": {"q": "Wat zit er in de lucht die je uitademt?", "correct": 1, "explain": "b. Nog veel zuurstof, en meer koolstofdioxide. Maar een deel van de zuurstof gaat in je longblaasjes je bloed in; de rest adem je weer uit. Koolstofdioxide gaat van je bloed naar de lucht, dus daar zit meer van in."}
 },
 "glossary": [
  {"t": "longblaasje", "d": "Piepklein blaasje in je longen. Hier gaat zuurstof je bloed in en koolstofdioxide eruit."},
  {"t": "rode bloedcel", "d": "Cel in je bloed die zuurstof vervoert."},
  {"t": "bloedplasma", "d": "Het vocht van je bloed. Het vervoert voedingsstoffen en afvalstoffen."},
  {"t": "slagader", "d": "Bloedvat dat bloed van het hart af voert."},
  {"t": "ader", "d": "Bloedvat dat bloed naar het hart toe voert."},
  {"t": "haarvat", "d": "Heel dun bloedvat. Hier wisselt het bloed stoffen uit met de cellen."},
  {"t": "middenrif", "d": "Spier onder je longen. Als hij samentrekt, adem je in."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
