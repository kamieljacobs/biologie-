# QA · Basis 2.2 (10 dec 2026)

## Gecontroleerd
- Twee kijkrondes op contactsheets (voorlopige tijden, daarna echte tijden; FIVE=1: 5 stills per alinea) met de C10-checklist: beeld = ondertitel, groottes, labels naast het onderdeel, beeld gevuld op t=0, inhoud binnen het membraan (bibliotheek clipt).
- cuecheck: geen missende cues (substring-valkuilen: 'ui' = 3e treffer na gebruikt/uit; 'celwand' n=2 in s09 en s16; 'één' n=2 in s03).
- Raadsel blijft open: geen label 'geen celwand' bij de eigen cel; de kaart in s16 laat wel zien dat de dierlijke cel geen celwand heeft (bouwsteen uit het script).
- Geen namen in beeld; Noor in practicumkleding; geen grain (eigen micro-achtergrond zonder korrel).

## Hersteld
- Crash: kleine mitochondriën in kleine dierlijke cellen gaven een negatieve straal → `engine/lib.js` mitochondrion: inset = min(6k, 0,22·h).
- Kaarttitel 'HERKENNINGSKAART' viel over etiket 1 → kopregel hoger (hh 124).
- Samenvattingskaart botste met de metaregel linksboven → lager gezet; 'NIET OP SCHAAL' naast de grondlijn.
- Rij bacteriën lag boven de wangcel → over de cel heen.
- Antwoordregel raakte etiket van het grote veld → veld 20 px lager.
- s11: voedseldeeltjes lagen in de vacuole → in het cytoplasma bij de bladgroenkorrels; 'EIGEN VOEDSEL' en 'plantencel' overlapten → aparte cue ('dus').
- s09 plantje kwam pas op het laatste woord → op 'blijft'; s12 'eerst de kern' te laat → op 'Daarom'.
- Kapotte celwand (s17) groter gemaakt.

## Over / twijfels
- Celwand van de plant is groen in `teken_basis.js`; script en reeksbrief noemen 'oker(-groen)'. Bibliotheek gevolgd (zelfde cel in alle films).
- Bacteriën in de rij over de wangcel zijn klein (± 23 px); bedoeld, maar check op telefoon.
- Melkzuurbacteriën alleen als staafjes getekend (vermeld bij Vereenvoudigingen).
- Uitspraak: alleen grove Scribe-check; luistertest door Kamiel (vacuole, penicilline, yoghurt).
- Overgang s03 van Micro-volbeeld naar Schema is een harde snede (geen fade).

## Herstelronde (beeldreview, 10 dec 2026)
- MOET 1: geen mitochondriën in de plantencel in s09–s11 (pas zichtbaar bij het antwoord, s15).
- MOET 2: s04 vergelijkbeeld met etiket 2 + 3 en 'CEL UIT JE MOND + BACTERIËN · VEREENVOUDIGD'; wangcel zonder mitochondriën, rij staafjes ± 2 µm op een cel van ± 60 µm.
- MOET 3: s08 yoghurtbeker ± 1/10 van de leerling, op een tafel; zoomcirkel 'vergroot'.
- MOET 4: s17 bacterie op echte verhouding als klein staafje naast je eigen cel, zoomcirkel 'BACTERIE · VERGROOT' met de scheurende celwand; 'Hoe kan dat?' onderaan.
- MAG: glaasjes kleiner en neutraal, etiketten erboven, yoghurt kleiner (s01); kaarttitel 28 px; kolom 2 krijgt ✗ ✗ bij 'dierlijke' (s16); label celmembraan aan de bovenrand (s03).
- Niet gedaan: celwand oker (MAG 2) — zit in de gedeelde plantenCel in teken_basis.js (groen); keuze voor de hele reeks.
