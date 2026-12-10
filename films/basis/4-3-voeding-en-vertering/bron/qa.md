# QA 4.3 Voeding en vertering (10 dec 2026, helper b43)

## Gebouwd
- `segments.json` uit `script_v2.md` (definitief, niet gewijzigd): 15 gesproken alinea's, 440 woorden, 2 vragen (q05 correct a, q14 correct c).
- `film.py`, `sections.html` (3 checkvragen: 2 meerkeuze, 1 'leg uit'; slotraadsel niet gebruikt; docentdeel met raadselregel), `teken_b43.js`, `scenes_b43.js`, `bouw.sh` (cat-regel met `engine/teken_basis.js` vóór `teken_b43.js`; kop uit de pilot `src/scenes.js` r.1–32, want `engine/scenes.js` bestaat niet in hw/engine).
- Lichaam met organen: de vormen en kleuren uit `personages/lib_anatomie.js` (AN_SLOK, AN_MAAG, AN_LEVER, AN_DIK, anDunPts, ANA) gekopieerd in `teken_b43.js` en via `B43_map` afgestemd op de schouders/heupen van het castpersonage (horizontaal ± 1,18× gerekt). Maag links in het lichaam (rechts in beeld) net onder het middenrif; lever links in beeld, zonder naam.
- Duur: 207,7 s (± 3:28) met titel, hoofdstukkaarten en vraagkaarten; 170,9 s met Vragen uit (gesproken 165,8 s).
- Inspreken: 15 takes, elk precies één generatie, 1226 credits; gemasterd naar −16 LUFS / 128 kbps in `film/4-3-voeding-en-vertering/audio/`; `silalign.py`; `stem/sessions.json`, `stem/gen.json`, `stem/gen_ids.txt`. Transcriptiecheck: 10 takes, 0 credits, zie `uitspraak.md`.
- `cuecheck.py`: geen meldingen.

## Gecontroleerd (C10, twee volledige kijkrondes op contactbladen, 3 stills per alinea, plus gerichte stills)
- beeld = ondertitel; elk genoemd orgaan/molecuul verschijnt of licht op op zijn woord; beeld gevuld op t = 0.
- labels met `naamBij` direct bij het onderdeel, geen wijslijnen; niets onder y 880 behalve ondertitels.
- groottes: broodje 12 cm naast Noor van 1,65 m (49 px op 680 px); maag ± vuist; dunne darm uitgevouwen = 2,4 × haar lengte (streepjes 1× en 2×); moleculen alleen als symbolen in zoomcirkels/Micro, nooit naast een orgaan.
- eiwit als kralenketting, enzym als opgevouwen kralenketting met inkeping; geen korrel (eigen `B43_micro`); geen vet het bloedvat in.
- personages: Noor (outfit sport, zoals in 2.1), Visser (practicum), twee naamloze figuranten in het raadsel (zie onder); geen namen; gezicht blijft heel (hap in het lichaam start bij de hals, mond alleen als gouden ring).
- raadsel blijft open, geen label met de oorzaak.

## Hersteld na de eerste ronde
- titel: Micro-schijf viel over de titeltekst → kleiner en lager.
- s01: broodje hing ver weg / verdween achter de hand in pose 'denk' → Noor groter (700 px), pose vasthouden, broodje 49 px met hap.
- s03, s07: labels 'zetmeel', 'enzym', 'IN JE SPEEKSEL' lagen over de cirkel/het enzym → verplaatst.
- s08: label 'glucose' bleef staan terwijl het molecuul zakte → volgt nu het molecuul; glucose groter.
- s09/s10: label 'spijsverteringskanaal' stond ver van het lichaam → naast de buik; hap stond op de mond (over het gezicht) → vanaf de hals.
- s11: uitgevouwen darm liep buiten beeld → Noor krimpt tijdens het uitvouwen tot 340 px, darm past in beeld.
- s12: glucose-label over 'DARMHOLTE'; moleculen te klein → verplaatst en groter.
- s13: 'DIKKE DARM' over de arm, extra tekst 'WAT GAAT HIER DOOR DE WAND?' (niet in het script) → label links, tekst weg.
- s15: klokje 'ONGEVEER EEN DAG' liep buiten beeld → naar links.
- s16: 'brandstof'/'bouwstof' over het onderschrift 'SPIERCEL' → links van de cirkel.
- s17: strook hoger/groter, metatekst 20 px.
- s18: raadselkaart te smal; infuuslabel over de standaard; gestippelde maag/dunne darm slecht zichtbaar → kaart 800 breed, label boven de zak, duidelijkere stippellijnen.

## Wat over is / twijfels
- Noor heeft geen outfit 'basis' in `lib_cast.js` (reeksbrief noemt die): op verzoek van de hoofdsessie outfit 'sport', zoals in 2.1 (t-shirt, korte broek; past bij een lunch in de kantine).
- s01: bij de hap gaat het broodje naar de mond, maar de hand blijft op schouderhoogte (de castarm reikt niet verder): het broodje zweeft daar ± 70 px voor de hand. Geen eetanimatie van de kaken.
- Mondgebied in het lichaam: de slokdarm begint bij de hals; de mond is alleen een gouden ring (geen orgaan over het gezicht).
- s10: de klok 'UREN' draait maar een kwart; tijden zijn indicatief.
- Raadsel: geen vaste castpersonages (geen ziektegeschiedenis voor Henk e.a., LEVENSLOOP): twee naamloze figuranten, `joost` (CAST_EXTRA, figurant 'iemand uit een onderzoek', zonder maag) en `passant` (de naamloze Voorbijganger, zonder groot deel dunne darm). Joost heeft wel een naam in het castboek; die staat nergens in beeld of stem.
- Uitspraak: transcriptie gaf geen afwijkingen; luistercheck nodig voor klemtoon (moleculen, enzym, glucose).
- `teken_basis.js` niet aangepast.

## Frisse beeldreview (16 punten, `review.md`) — verwerkt 10 dec 2026
- 1 (hoog, antwoordtags bij Vragen uit): niet hier; hoofdsessie draait `scripts/antwoordtekst.py` in de repo.
- 2 (hoog, s01 geen hap): Noor brengt het broodje op 'hap' naar de mond (eigen pose `POSES.b43hap`, armhoek via 2π − 3,05 zodat de arm daarna half en niet omlaag zakt); kauwboogjes nu bij de wangen.
- 3 (hoog, s18 leeg begin): kaart en beide figuranten vanaf t = 0; maag/dunne darm worden pas op hun zin gestippeld.
- 4 (s10): zoom vanaf 'Maag', knippen vanaf 'maagsap', keten past in de cirkel, 'eiwit' in de cirkel onder de keten.
- 5 (s11): darm rolt vanuit de buik naar rechts uit (niet over de benen), één label tegelijk, rolt helemaal terug.
- 6 (schaal): bloedvat zonder rode bloedcellen (band met wand en stroming), 'NIET OP SCHAAL' in s04, s06, s08, s12.
- 7 (s16): docent links onder het bloedvat, wijst ernaar (wijsOmhoog); eiwitketen in de spiercel; glucose gaat de cel in bij de flitsjes.
- 8 (labels): s03 cirkels herschikt, 'zetmeel' direct naast de broodcirkel, 'vet'/'eiwit' in de kaascirkel; s07 'enzym · in je speeksel' naast het enzym; s11 'glucose' in de cirkel; s12 labels bewegen mee met een molecuul.
- 9 (s07): enzym legt de ketting in de inkeping en knipt binding voor binding (binding licht goud op, breekt); het enzym blijft heel (`B43_zetmeel` met sep/gloed per binding).
- 10 (s04): kruimel en bloedvat al op 'Die moeten'; 'WAT DENK JE?' weg (ook in s13).
- 11 (s08): 'klein molecuul' i.p.v. 'glucose'.
- 12: 'vertering' de hele s08 in beeld; 'opname' vanaf 'heet' (± 5 s).
- 13 (s15): 'wand' op de wand, 'water' bij de druppels, druppels bewegen naar de wand.
- 14 (leesbaarheid): klokjes dichter bij het lichaam, meta's 26–28 px (klok, lengte, 1× haar lengte, darmholte, kaas/brood); samenvattingsonderschriften 22 px (vakbreedte laat niet meer toe).
- 15 (herhaling ondertitel): 'KNIPT GROTE MOLECULEN IN KLEINE' en 'KLEINE MOLECULEN DOOR DE WAND' weg; de raadselkaart in de cold open bleef (vaste vorm, als in 2.1).
- 16 (s12 iris): de schijf toont meteen de darmwand.

## Afspeeltest na de herbouw (Playwright, pageerror-listener)
- Alle scènes elke 0,2 s gerenderd (1022 frames met vragen, 836 met `?vragen=uit`): 0 pageerrors.
- Speler per item: start + laatste 0,8 s laten doorlopen → elk item gaat door naar het volgende; eind op idx 21/21 (vragen aan) en 19/19 (`?vragen=uit`). Vraagkaarten q05/q14 wachten in fase 'wait' op een antwoord (zo bedoeld); na `answer(0)` door naar het volgende item (s06, s15). 0 pageerrors.
