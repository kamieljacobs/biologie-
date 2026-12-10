import json
film = {
 "slug": "7-2-voedselketens-en-kringlopen", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=7-2",
 "title": "Voedselketens, -webben en kringlopen", "sub": "wie eet wie, en waar blijft het blad?",
 "puzzle": "De klas hangt in de herfst een netje met tien bladeren in de poel. In de lente zit er nog maar een beetje in. Waar is het blad gebleven?",
 "meta": "blok 7 samenleven · 7.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 7 Samenleven",
 "lead": "Planten en algen maken hun eigen voedsel met licht: dat zijn producenten. Dieren eten andere organismen: consumenten. In een voedselketen wijst de pijl van wie gegeten wordt naar wie eet. De meeste dieren eten meer dan één soort, dus de ketens lopen door elkaar tot een voedselweb. Bacteriën en schimmels breken dode resten af tot mineralen en koolstofdioxide: reducenten. Zo gaan stoffen rond in een kringloop, maar licht moet er steeds bij.",
 "endHaak": "een dichte glazen bol met leven erin: wat moet er minstens in?",
 "minis": {"Hoofdstuk 1 — Wie eet wie?": "Waar wijst de pijl in een voedselketen?",
           "Hoofdstuk 2 — Wat zit er nog in het netje?": "Wie breekt dood blad af?",
           "Samenvatting": "Wat gaat rond, en wat niet?",
           "Raadsel": "Wat moet er minstens in een dichte bol?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling, een klasgenoot en de docent. Kleurtaal: producent groen, consument koraal, reducent oker, voedselpijl goud (van gegeten naar eter), licht teal, warmte koraal. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q09": {"q": "Stel: alle kikkervisjes verdwijnen uit de poel. Wat gebeurt er met de algen?",
          "options": ["Minder algen, want ze missen dan hun voedsel.", "Meer algen, want ze worden minder vaak gegeten.", "Niets, want alleen de kikkervisjes zijn dan weg."],
          "correct": 1, "explain": "b. De pijl gaat van de alg naar het kikkervisje: het kikkervisje eet de alg, niet andersom. Zonder kikkervisjes worden de algen minder gegeten. En de waterkever eet dan vaker muggenlarven: één soort minder verandert meer dan die ene soort."},
  "q12": {"q": "Tien bladeren gingen het netje in. Waar is de rest gebleven?",
          "options": ["Kleine diertjes, bacteriën en schimmels aten het op.", "Het is vanzelf weggerot, daar is niets voor nodig.", "De waterplanten hebben het opgezogen als voedsel."],
          "correct": 0, "explain": "a. Blad rot niet vanzelf weg. Kleine diertjes knippen het in stukjes, bacteriën en schimmels (reducenten) breken de resten verder af tot mineralen en koolstofdioxide. Planten eten geen blad: hun voedsel maken ze zelf, met licht."}
 },
 "glossary": [
  {"t": "producent", "d": "Organisme dat zijn eigen voedsel maakt met licht (planten, algen)."},
  {"t": "consument", "d": "Organisme dat andere organismen eet."},
  {"t": "reducent", "d": "Organisme dat dode resten afbreekt tot mineralen (bacteriën, schimmels)."},
  {"t": "voedselketen", "d": "Rij organismen waarbij elke soort de vorige eet."},
  {"t": "voedselweb", "d": "Alle voedselketens op een plek, die door elkaar lopen."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
