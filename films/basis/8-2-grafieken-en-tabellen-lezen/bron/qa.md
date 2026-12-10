# QA — Basis 8.2 Grafieken en tabellen lezen (10 dec 2026, helper)

## Gecontroleerd
- Bouw: `bouw_b82.sh` (scenes samenvoegen met `engine/teken_basis.js` vóór `teken_b82.js`; kop r. 1–32 uit `films/basis/2-3-hoe-klein/bron/src/scenes.js`, want `engine/scenes.js` ontbreekt in hw) → `film.py` → `build_data.py` → `build.py` zonder fouten. Vertelling 144 s (13 takes, 1016 credits); film ± 3 min 10 s met titel, hoofdstukkaarten en 2 vragen.
- `cuecheck.py`: geen ontbrekende cues. Valkuilen met de hand: 'twee' in s05 (ook 'tweeëntwintig') → 2e voorkomen; 'minuut' in s14 (1e = 'minuut na'); 'as' nergens als cue gebruikt (zit in 'was', 'gas').
- Drie kijkrondes op het contactblad (ronde 1 met voorlopige tijden, rondes 2 en 3 met de echte tijden, 5 stills per alinea) plus gerichte stills op volle grootte van s05, s06, s11, s12, s14, s16; C10-lijst: beeld = ondertitel, groottes, labels naast het onderdeel en niet over tekening/rand, beeld gevuld op t = 0, niets dat een vraag of het raadsel verraadt.
- Vragen: tijdens en vóór vraag 1 nergens getallen, kleuren of titels op de assen (titel en cold open gebruiken een kale grafiek; s06 kleurloze assen, het label 'TEMPERATUUR (°C)' zweeft boven het assenstelsel). Bij vraag 2 alleen de plek 35 op de x-as en een tabel zonder rij 35; geen stippellijn, punt of vraagteken op de plek van het antwoord. Antwoordlabels als 'antwoord b: op de x-as' / 'antwoord c: ongeveer negentien'.
- Raadsel: geen antwoord in beeld (alleen vlak stuk, 2/4 min en 150 gemarkeerd, zoals de stem zegt); blijft staan tot het einde.
- Echte maten: s03/s06 leerling 600 px (1,65 m), docent 620 px, tafel 327 px (90 cm), flessen 51 px (14 cm), schriftje 76 px (21 cm); al het grote staat in een zoomcirkel of is het schrift van dichtbij zonder persoon ernaast. Fles-ballon volgt de meetwaarde (omtrek in cm) via `gistFles`.
- Kleurtaal teal (x, verander) / koraal (y, meet) / goud (aflezen) overal; gedeelde `gistFles`, `grafiek`, `tabel` ongewijzigd gebruikt.
- Geen namen in beeld of stem; cast noor (practicum), visser (practicum), sam (figurant).
- Uitspraak: 6 takes met risicowoorden getranscribeerd, alles goed (zie `uitspraak.md`).

## Hersteld
- s03: temperatuurlabels in de zoomcirkel overlapten → alleen getallen + één regel 'TEMPERATUUR (°C)'.
- s05: '2 cm' verscheen al bij 'tweeëntwintig' (substring) → cue op 2e 'twee'.
- s11: vinger bedekte '± 19 cm' → vinger verdwijnt bij 'negentien'; dubbele '± 19' in de tabel weg.
- s12: 'hoogste punt' en 'daalt' vielen onder de vinger/over de lijn → links van de top en binnen de driehoek.
- s13: lege eenheid gaf '()' in de as-titel → `B82_asTitels` slaat een lege eenheid over.
- s16: wijzende arm van de klasgenoot viel over de grafiek → klasgenoot, wolk en raadselkaart naar rechts.

## Wat over is / twijfels
- Duur: vertelling 144 s, film ± 3:10; het script (definitief) is kort, dus niet aangepast.
- Samenvatting: de schema-regel noemde ook 'aflezen: omhoog, dan opzij'; de stem zegt dat niet, dus geen tekst, alleen de aflees-stippellijn in de kleine grafiek.
- 'Flessen als kleine iconen langs de x-as' (brief LOOKS) niet gedaan: botste met de as-titels; de flessen staan naast de tabel (s05) en naast de tijdgrafiek (s14).
- s06: de leiderlijnen van de zoomcirkel lopen over de docent heen (bron = schriftje in de hand van de leerling).
- s14: de eerste ± 4 s (tot 'minuut na minuut') staat de nieuwe grafiek nog leeg met een fles zonder ballon.
- Hand/vinger (`B82_vinger`) is een eigen tekening (labjasmouw, huidskleur van noor), geen castboekdeel.
- Staafdiagramwaarden (20/14/9 cm) zijn verzonnen; zo vermeld in het docentdeel.
- Transcriptie gaf de stem-invoer letterlijk terug; klank en klemtoon nog beluisteren.

## Herstelronde na de frisse beeldreview (10 dec 2026)
- s06: leerling (x 280) en docent (x 770) ± 0,5 m uit elkaar; docent wijst met korte gebogen arm (pose 'handdruk' met grijppunt vóór het schrift); zoomlijnen beginnen bij het schriftje.
- s08/s11: antwoordregel via `B82_antw(letter, inhoud)`; bij Vragen uit (`state.vragen === 'uit'`) alleen 'op de x-as' / 'ongeveer negentien' (gecontroleerd met stills bij vragen = uit).
- Titel: schrift en fles kleiner rechtsonder, titel op leeg navy.
- Losse hand met mouw (`B82_vinger`) overal vervangen door een holle gouden stip (`B82_stip`) die niets bedekt (s05, s09, s11, s12); in s01 weggelaten. s11 eindigt met een gouden label '19' bij de y-as (binnen het plotvlak, de as-titel blijft vrij).
- s16: schrift smaller, klasgenoot verder rechts (hand blijft buiten het schrift); denkwolk → spreekballon met staartje (`B82_ballon`).
- Hoofdstukkaart Raadsel: 'Wat zegt een vlakke lijn?'.
- s14: suikerklontje in een schaaltje wordt kleiner en verdwijnt (`B82_schaal`), daarna 'SUIKER OP'; de minutenteller en de lijn pauzeren 0,8 s op 40 min bij 'veertig'.
- s03: eerst 'VAN DICHTBIJ' weg, dan 'HAAR SCHRIFT' (geen dubbel beeld meer).
- s15: tabel breder (2 × 248 px), grafiek 40 px naar rechts; de drie lijntjes en 'stijgen/dalen/gelijk' verschijnen net vóór hun woord en staan alle drie wit.
- s04: oplichtende kop krijgt een gouden rand.
- cuecheck schoon; stills nagekeken van titel, s01, s03, s04, s05, s06, s09, s11, s12, s14, s15, s16 en vragen = uit (s08, s11).
- Over: de docent in s06 wijst met de hand half vóór haar eigen lichaam (castboek heeft geen korte wijspose); `B82_vinger` staat nog in `teken_b82.js` maar wordt niet meer gebruikt.

## Inhoudelijke correctie: omtrek → hoogte van de ballon (10 dec 2026)
- Meetgrootheid is nu de hoogte van de ballon boven de hals (cm, liniaal); getallen gelijk. `make_segments` opnieuw: alleen s04 en s05 veranderden (in deze werkmap heten de alinea's s04/s05; de hoofdsessie noemde ze s05/s06). Precies één nieuwe take per alinea in dezelfde flow (s04 96, s05 53 credits), gemasterd, silalign; oude takes als `_vervallen` in `stem/gen.json` en `stem/sessions.json`.
- Alle 'OMTREK BALLON' → 'HOOGTE BALLON' (tabelkoppen, y-as-titels), film.py, sections.html (docentdeel), storyboard.md.
- Grotere ballonnen (gistFles nieuw): s03-zoomcirkel flessen s 0,45 (ballonnen raakten elkaar) en de gouden meetring is een liniaalstreep van hals tot top; s05 labels '22 cm'/'2 cm' onder de flessen; s14 minutenteller hoger en '22 cm' verder rechts; titel en s13 gecontroleerd, geen overlap.
- cuecheck schoon; stills titel, s03, s04, s05, s13, s14 nagekeken.
