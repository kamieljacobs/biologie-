# QA 8.1 Onderzoek opzetten (b81, 10 dec 2026)

Duur ± 3:07 (186,9 s in de speler; 145 s gesproken, 14 takes). Woordtijden met `silalign.py`; vergeleken met de ElevenLabs-woordtijden van dezelfde takes: gemiddelde afwijking 0,05–0,28 s per alinea (max 0,81 s in s14), dus bruikbaar.

## Gecontroleerd
- `cuecheck.py`: alle cues gevonden. Substring-valkuilen nagelopen en hersteld: 'ballon' (n=1 = 'ballonnen' in s15 → n=2), 'Plant' (n=1 = 'planten' in s17 → n=2/3), 'gelijk' (ook in 'tegelijk', n=1 is de goede), 'warm' (in s01 zou het 'verwarming' raken → 'warmte').
- Twee kijkrondes met contactsheets (5 stills per alinea) met de C10-checklist: beeld = ondertitel, groottes, labels naast het onderdeel, beeld gevuld op t = 0, niets dat een vraag of het raadsel verraadt.
- Echte maten per scène (commentaar in `scenes_b81.js`): keuken 1 cm = 8 px (kom 24 cm, raam en radiator 80 cm); kom in s03 1 cm = 14 px; lokaal leerling 1,65 m = 600 px, tafel 90 cm, fles 14 cm = 51 px (± 8,5 % van haar lengte); opstelling 1 cm = 18 px (bak 30 × 20 cm, fles 14 cm, ballon 22 cm omtrek = 7 cm doorsnede); raadsel 1 cm = 6 px (plant 20→45 cm, pot 12 cm, luidspreker 22 cm), figuranten 1,65 m = 470 px (andere schaal, in een eigen deel van het beeld, niet in de panelen).
- Tijdens de vragen: s06 toont alleen de drie optiekaarten zonder markering; s12 alleen de drie bakken met elk één fles (geen vraagteken, geen lege plek). Antwoordregels 'antwoord c: …' / 'antwoord a: …' pas na 'Antwoord'.
- Raadsel: plant B even groen als A (licht niet verraden), kastdeur dicht met venstertje, raadselkaart blijft tot het eind; geen namen in beeld.
- Ondertitelzone: niets onder y ≈ 880.

## Hersteld na kijkronde 1 (voorlopige tijden)
- s05: de chips 'wat je verandert' en 'wat je meet' vielen over elkaar → rechts naast de eigen regel; docent iets naar rechts zodat haar hand niet over de chip valt.
- s04: wijzende arm van de leerling liep door de tafel → houding 'staan'.
- s03: label 'gistcel' lag over de cellen → naast de cirkel bij de meest rechtse cel; gasbelletjes groter; deeg rijst duidelijker.
- s17: labels 'plant A/B' raakten de metaregel bovenaan → panelen 30 px omlaag.

## Hersteld na kijkronde 2 (echte tijden)
- s15: hypothesekaart en vink/kruis verschenen niet (cue 'ballon' n=1 = 'ballonnen') → n=2; chip 'een uur later' bleef te kort → tot 'dertig'; label 'lekte' over de thermometerlabel → boven de ballon.
- s05: de vraag werd te traag geschreven (nog niet af aan het eind) → klaar bij 'ballon'.
- s14: 'kan toevallig afwijken' te dicht bij '30 °C' → hoger.

## Wat over is / twijfels
- Eigen varianten (niet in `teken_basis.js`): `B81_glas` (lege erlenmeyer, zelfde maten als `gistFles`) en `B81_fles({zonder:true})` (gistFles met de ballon weggeknipt), nodig voor 'doe erin' en 'zet een ballon op' in s04 en voor de flessen zonder ballon. Mogelijk als opties `leeg`/`zonderBallon` in `gistFles` opnemen.
- De kleine ballon van 10 °C (4 cm omtrek) is net rond; 50 °C (2 cm) tekent `gistFles` als slap vel. Klopt met 'bijna niets', maar het verschil 2 vs 4 cm is klein in beeld.
- Suiker en gas in de zoomcirkel van s03 zijn niet op schaal (caption zegt alleen 'vergroot').
- s17: de figuranten staan op een andere schaal dan de planten in de panelen (panelen zijn 'plaatjes'); bewust, maar een frisse reviewer mag ernaar kijken.
- Uitspraak: klemtoon 'hypothese' en klank 'B' niet getoetst met Scribe; staan op de wachtlijst.
- Niet gedaan (hoofdsessie): frisse beeldreview, LEVENSLOOP-regel, pak.py, publiceren.

## Herstel na de frisse beeldreview (hoofdsessie, 10 dec 2026)
Script en audio ongewijzigd, niets opnieuw ingesproken.
1. Vragen uit: `B81_antw` toont bij `state.vragen==='uit'` alleen de inhoud ('verwachting + reden', 'drie flessen per temperatuur'); s08 toont dan geen kaarten a/b en geen vink, alleen de goede zin met de onderstrepingen verwachting/reden. Gecontroleerd met `?vragen=uit` (s06, s08, s12, s14).
2. s15: elke bak groeit pas op zijn eigen woord (tien/dertig/vijftig); 10 °C = klein rond ballonnetje (± 1,5 × halsbreedte), 50 °C = plat over de hals hangende ballon (`B81_platteBallon`), lekke ballon klein en rond met scheurtje. Geen getallenpillen: de meetwaarde (omtrek ± 4 cm) past niet bij een ballon over een hals van 2,8 cm; zie twijfel hieronder.
3. s11: koraal kruis bij het foute voorbeeld verschijnt bij 'Dan weet je niet meer'.
4. s10: koraal pil 'meet je' naast elke ballon; s11: grijze pil 'gelijk' bij het gistmengsel in elke bak; koppen blijven.
5. s01: koud deeg vrijwel plat, warm deeg twee keer zo hoog; klok met wijzers vanaf het begin (`B81_klok`).
6. s06: vanaf t = 0 staan de onderzoeksvraag (klein, in de kleurtaal) en een kleine fles in beeld.
7. s17: spreekballon 'Muziek helpt!' met staart naar de wijzende klasgenoot; klasgenoten links, de voorste wijst naar plant A (panelen A en B rechts); raadselkaart vanaf het begin met 'Helpt muziek een plant?', bij 'mis' de twee raadselvragen.
8. Randen: opstelling nu s = 0,85 (1 cm = 17 px), bakken x 105–1815 met 90 px ertussen; flessen op 4,4 / 13,1 / 21,8 cm (raken elkaar niet, derde fles vóór de thermometer); bovenband in kolommen 110/650/1190 (meta 'gist · suiker · water · fles' binnen beeld); s16-icoon binnen x 892–1843 met een iets bredere bak (33 cm) zodat de derde fles niet achter de thermometer valt.

## Meetgrootheid = hoogte van de ballon (besluit hoofdsessie, 10 dec 2026)
`gistFles` (teken_basis.js) tekent `ballon` nu als hoogte boven de hals in cm (doorsnede ≈ 0,55 × hoogte; < 3 = slap vel). Gevolgen in 8.1:
- s15: 30 °C-ballonnen 22 cm hoog = ± 12 cm doorsnede (206 px). Twee daarvan naast elkaar (8,7 cm uit elkaar) overlapten, dus de goede ballonnen staan nu op de buitenste flessen (4,4 en 21,8 cm) en de lekke (6 cm hoog, klein rond) in het midden; groene ringen en label 'lekte' daarop aangepast ('lekte' boven de grote ballonnen, niet ertussen). 10 °C (4 cm) is vanzelf een klein rond ballonnetje; 50 °C blijft `B81_platteBallon` (plat over de hals).
- Thermometers: de grote ballon viel over de thermometer en het getal. De opstelling tekent nu een eigen, kortere thermometer laag in de bak (`B81_thermo`, staaf ± 3/4 van de bakhoogte) met het getal **onder** de bak; bakken staan 30 px hoger (onderkant y = 790). Geldt in s09–s16 (ook het icoon in s16).
- s04: zoomcirkel op 1 cm = 16 px (was 22), zodat de ballon van 22 cm hoog binnen de cirkel blijft. Titel: ballon past (bak met eigen `waterbak`-thermometer, geen overlap).
- 'omtrek' vervangen door 'hoogte' in scenes_b81.js, teken_b81.js (commentaar) en sections.html (tabel Getallen en bronnen, Vereenvoudigingen, lessuggestie: meten met een liniaal). film.py had geen 'omtrek'. Script en audio ongewijzigd.
