# QA 4.2 Verbranding in je cellen (10 dec 2026, helper b42)

## Gebouwd
- `segments.json` uit `script_v2.md` (13 gesproken alinea's, 438 woorden, 2 vragen: q04 correct c, q12 correct a). Script niet gewijzigd.
- `film.py`, `sections.html` (3 checkvragen: 2 meerkeuze, 1 'leg uit'; het raadsel niet als checkvraag; docentdeel met raadselregel, Getallen en bronnen → 'zie bron/bronnen.md'), `teken_b42.js`, `scenes_b42.js`; bouwen met `b42/bouw.sh`.
- **Let op bouwen**: `hw/engine/scenes.js` ontbreekt; `bouw.sh` neemt regels 1–32 uit de pilot (`films/basis/2-1-de-dierlijke-cel/bron/src/scenes.js`, alleen gelezen). Het lichaam met organen komt uit `personages/lib_anatomie.js` (kopie in `b42/lib_anatomie.js`, in de cat-regel vóór `teken_basis.js`); `dot()` dat lib_anatomie nodig heeft staat in `teken_b42.js`. Bij het inpakken `lib_anatomie.js` meenemen in de bronmap.
- Duur: 218,6 s met vragen (3:39), 181,0 s met Vragen uit; gesproken 177,4 s.
- Inspreken: flow 'Basis 4.2 Verbranding in je cellen' (`baSfYjYzvtxNt5tdtzdK`), 13 takes, elk precies één generatie, 1306 credits. Gedownload naar `raw/`, gemasterd naar −16 LUFS / 128 kbps in `film/4-2-verbranding-in-je-cellen/audio/`, `silalign.py`, `stem/gen.json`, `stem/sessions.json`, `stem/gen_ids.txt`.
- Uitspraak: 6 takes blind getranscribeerd (Scribe, 550 credits); alles goed terug (zie `uitspraak.md`).
- `cuecheck.py`: geen meldingen. Geen paginafouten bij de stills.

## Gecontroleerd (C10; kijkronde 1 met 3 stills per alinea, ronde 2 met 5 stills per alinea, plus gerichte stills)
- beeld = ondertitel; elk genoemd ding verschijnt op zijn woord; beeld gevuld op t = 0.
- labels met `naamBij` direct bij het onderdeel, geen wijslijnen; niets onder y 880; niets over de serieregel.
- schaal per scène vastgelegd (zie storyboard): trap 110 px/m, lichaam 1,65 m, spiervezel 80 µm met mitochondriën van 1,5 µm (schaalbalk 10 µm), plantencel 50 µm met bladgroenkorrels ± 4,5 µm en mitochondriën ± 1,3 µm, boom 12 m naast een gebouw van 10 m, blad 8 cm, docent 1,70 m met plant 40 cm. Stofsymbolen alleen in stroken of los, nooit even groot naast een organel.
- Micro zonder korrel (`B42_micro`), alleen in zoomcirkels/vlakken; celmembraan gebogen; inhoud binnen de cel (plantenCel clipt; mitochondriën in het cytoplasma, niet in de vacuole).
- personages: Noor (leerling) en Visser (docent, practicum), geen namen; geen halfdoorzichtige mensen (harde knippen).
- raadsel blijft open, geen label met de oorzaak; het beeld toont alleen het krimpende vetdruppeltje en '10 kg vet kwijt'.

## Hersteld
- Ronde 1: titel overlapte de Micro-schijf (ondertitel ingekort, schijf naar rechts); 'longen'-label over het lichaam (s05) → links ernaast; dubbele label 'dag en nacht' over de strook (s15) weg; mitochondriën in de plantencel lagen op de vacuole → in het cytoplasma langs de rand; close-up trap: losse schuine lijn → leuning van het trapgat met spijlen; trapje met glucose (s08) groter en duidelijker; 'sneller ademen' stond tegen de serieregel (s09); de wissel van de stroken (s10) begon te laat (pas op 'omgekeerde') → start op 'Verbranding', af vóór het eind; lichtstralen niet meer over 'licht'.
- Ronde 2: s07 was leeg op t = 0 → Micro-rondje met het mitochondrium en kop vanaf de start; s13 labels 'bladgroenkorrel' en 'mitochondrium' over elkaar en over de cirkelrand, zon/maan botste ermee → labels rechts naast de cirkel, zon/maan rechtsonder; titel-schijf nogmaals kleiner (raakte de titel).

## Hersteld na de frisse beeldreview (`review.md`, 10 dec 2026)
- 1 (hoog): H1 is nu dezelfde leerling als de cold open: Noor (castpersonage, outfit sport, ook in s01 en s15) met een röntgenblik (`B42_noorXray` in teken_b42.js): longen, hart, luchtpijp en vaten uit lib_anatomie half doorzichtig over haar lichaam; romp op schouder/heup van het castpersonage gezet, benen apart geschaald. Geen anatomiefiguur meer, geen sprong in s09: s09 speelt bij de trap (raam, leuning), de röntgenblik komt op 'beenspieren' op.
- 3: 'OOK: DISSIMILATIE' vanaf 'boek' (± 3 s in s06) en het hele s07 (± 7 s) in beeld.
- 5: s07, s08, s15, s16 gevuld op t = 0; label 'plantencel' komt mét de cel.
- 6/7: 'cellen' naast het bovenbeen, 'bloed' naast het onderbeen, 'longen' links naast de arm, 'beenspieren' naast het dijbeen onder de hand; 'zuurstof' (s03) verdwijnt als de symbolen ingeademd worden.
- 8: minder en kleinere symbolen in het lichaam, paden beginnen in de hals (niet over het gezicht).
- 9: mitochondriën in s13 altijd in kleur en actief, ook in elke nachtfase.
- 10: boom in s15 vervangen door een tak door een raam.
- 11: vet overal als geel druppeltje; in s15 met 'of' vóór de glucose.
- 12: markeerringen om mitochondriën koraal; cel-stipjes wit.
- 13: losse CO₂-symbooltjes boven de strook (s06) weg.
- 14: trappenhuis zonder driehoekvullingen (treden als lijn, leuningen evenwijdig).
- 15: onderregels die de ondertitel herhalen weg (s05, s09, s13, s14).
- 16: namen in de stroken ≥ 24 px en allemaal wit.
- 17: flitsjes bij 'energie' (s03) binnen de romp.
- 2 (antwoordtags bij Vragen uit): niet gedaan, op verzoek; de hoofdsessie draait `scripts/antwoordtekst.py`.
- Afgespeeld in de echte speler (Playwright, pageerror-listener): standaard 20 items / 218,6 s en `?vragen=uit` 18 items / 181,0 s, elk item in stappen van 0,25 s gerenderd (881 en 733 beelden) plus 6 s echt afspelen: geen pageerrors.

## Wat over is / twijfels
- De röntgenblik legt de anatomie (7,3 koppen) over het castpersonage (6,1 koppen): romp en benen apart geschaald; de armvaten zijn weggelaten (de armen van het personage liggen anders).
- s01: het rennen op de trap duurt maar ± 1,5 s (de take is snel bij 'Boven'); de trappen zijn schematisch (zaagtand).
- s14: de nacht ('In het donker') duurt kort, omdat de zin 'De volgende ochtend' direct volgt.
- s08: 'kleine stapjes' als trapje met flitsjes is een beeldmetafoor; 'warmte' van de cel als golfjes boven het Micro-vlak.
- De mitochondriën in de spiervezel (± 8 px) zijn op schaal en dus klein; de gouden ringetjes op 'mitochondriën' helpen.
- `engine/teken_basis.js` niet aangepast.
- Uitspraak: luistercheck klemtoon 'mitochondriën' en 'dissimilatie'.
