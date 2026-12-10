import json
film = {
 "slug": "5-1-de-orgaanstelsels", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=5-1",
 "title": "De orgaanstelsels", "sub": "organen die samenwerken",
 "puzzle": "Na één sprintje hijg je, je hart bonkt en je krijgt het warm. Waarom doet je hele lichaam mee?",
 "meta": "blok 5 je lichaam als systeem · 5.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 5 Je lichaam als systeem",
 "lead": "Een orgaan is een deel van je lichaam met een eigen taak. Organen werken in groepjes: orgaanstelsels. Tijdens één gymles zie je zes stelsels aan het werk: het zenuwstelsel geeft het startsein, het ademhalingsstelsel haalt zuurstof binnen, de bloedsomloop vervoert stoffen, het spijsverteringsstelsel maakt eten klein, het uitscheidingsstelsel haalt afval uit het bloed en het hormoonstelsel regelt met stoffen in het bloed. Je ziet ook waar de organen echt liggen.",
 "endHaak": "langs welke stelsels reist de suiker uit een banaan naar een spier in je been?",
 "minis": {"Hoofdstuk 1 — De sprint": "Welke stelsels springen bij als je sprint?",
           "Hoofdstuk 2 — Na de les": "Waar ligt je maag, en waar komt urine vandaan?",
           "Samenvatting": "Wat is een orgaanstelsel?",
           "Raadsel": "Hoe komt suiker uit een banaan in je beenspier?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (in sportkleding), de docent als gymdocent en twee klasgenoten als figuranten. Het lichaam met organen is een schema op echte verhoudingen (leerling 1,65 m): maag links boven onder de ribben, lever rechts boven, nieren achter in de buik. Kleuren per stelsel: zenuwen ivoor, ademhaling teal, bloed rood (nooit blauw), spijsvertering oker, uitscheiding groen, hormonen paars. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q12": {"q": "Waar ligt haar maag?", "correct": 1, "explain": "b. De maag ligt links boven in de buik, net onder de ribben (in een vooraanzicht dus rechts in beeld). Rond de navel liggen de darmen. De lever ligt rechts boven."},
  "q16": {"q": "Waar komt haar urine vandaan?", "correct": 0, "explain": "a. De nieren halen afval uit het bloed en maken daar urine van. De blaas bewaart die urine alleen. Je drinken gaat dus niet rechtstreeks van je maag naar je blaas."}
 },
 "glossary": [
  {"t": "orgaan", "d": "Een deel van je lichaam met een eigen taak, gemaakt van weefsels. Bijvoorbeeld je hart of je maag."},
  {"t": "orgaanstelsel", "d": "Een groep organen die samen één taak doen."},
  {"t": "spijsverteringsstelsel", "d": "Mond, maag, darmen en lever: maken je eten klein en nemen het op."},
  {"t": "ademhalingsstelsel", "d": "Luchtpijp en longen: zuurstof erin, koolstofdioxide eruit."},
  {"t": "uitscheidingsstelsel", "d": "Nieren en blaas: de nieren halen afval uit het bloed en maken urine, de blaas bewaart die."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
