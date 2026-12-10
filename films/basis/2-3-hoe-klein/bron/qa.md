# QA — Basis 2.3 Hoe klein? Microscoop en schaal (10 dec 2026, helper)

## Gecontroleerd
- Bouw: `film.py` → `build_data.py` → `build.py` zonder fouten; vertelling 159 s (13 takes), film ± 3 min 15 s met titel, 4 hoofdstukkaarten en 2 vragen (± 2 min 50 s met Vragen uit).
- `cuecheck.py`: geen ontbrekende cues. Valkuilen met de hand nagelopen: 'Reken' (ook in 'reken je terug') → 2e voorkomen; 'Tien' (ook 'tien keer' eerder) → 2e voorkomen; 'duizend' (ook 'duizendste'), 'honderd'/'vierhonderd', 'bloedcel' (2e = 'De bloedcel is dus').
- Twee volledige kijkrondes op het contactblad (5 stills per alinea) + gerichte stills na elke reparatie, met de C10-lijst: beeld = ondertitel, groottes, labels naast het onderdeel en niet over tekening/rand, beeld gevuld op t = 0, inhoud binnen het membraan.
- Schaalreeks (s06/s07) op echte onderlinge schaal: 6 px per µm → haar 420 px (70 µm), wangcel 360 px (60), rode bloedcel 48 px (8), bacterie 12 × 3,6 px (2 × 0,6 µm); 100 µm-lijn op 600 px boven de grondlijn. Ook s03 (cel van 60 µm = 84 px op een millimeter van 1400 px), s01 (haar 0,07 mm = 28 px op 1 mm = 400 px; 2,8 px op 40 px/mm), s13 (bloedcel 7,5 µm op dezelfde 6 px/µm) en s12 (400×-veld = 1/4 van de breedte van het 100×-veld) kloppen onderling.
- µ blijft µ: tekst met `text()` gebruikt 'µm' direct; `metaText`/`naamBij` zetten de hoofdletter-µ terug naar 'µm' (gecontroleerd op de stills).
- Geen namen in beeld; cast: leerling = noor (practicum), docent = visser (practicum), klasgenoot = bilal (figurant). Raadsel blijft staan tot het einde, geen antwoord in beeld. Micro alleen in beeldvelden, op het scherm en op de foto; rest Schema.
- Uitspraak: alle takes blind getranscribeerd (Scribe), alles kwam goed terug (zie `uitspraak.md`).

## Hersteld
- s01: liniaalband in zoomcirkel 1 groter, haar kreeg een lichte rand (was onzichtbaar op navy); tekst 'EEN CEL: NOG VEEL KLEINER' bij 'Een cel is nog veel kleiner' (beeld = ondertitel); puzzelkaart lager; leerling in practicumkleding (script).
- s05: zoomcirkel '1 µm' groter en hoger (lag over de maatlijn).
- s06/s07: 'OP ECHTE SCHAAL' en schaalbalk weg bij het bacterielabel; 100 µm-pijl en microscoop uit elkaar; label van de ooggrens onder de lijn.
- s08: docent verder naar rechts (hand viel over de microscoop).
- s09: objectiefchips dichter bij de revolver; '= 400' en de ring om '×' nu op gemeten tekstbreedte.
- s10/s12: beeldvelden lager (antwoordregel viel over het veld); label 'dit stukje' direct boven de gouden cirkel.
- s13: rekenregel verscheen al bij 'reken je terug' (substring) → cue op het 2e 'reken'.
- s14: Delftse microscoop opnieuw getekend (plaatje, lensje, stelschroef, pen naar het lensje); label 'één lensje' links naast het lensje.
- s16: klasgenoot en tekstwolk verder naar rechts (arm viel over de foto).

## Wat over is / twijfels
- Nog niet beluisterd door een mens: klemtoon van 'oculair' en 'objectief', lettername 'bé' (s05).
- s01: de liniaal is bij de leerling op ware grootte (30 cm); de vergroting zit in de zoomcirkels. De 'vasthouden'-pose houdt de arm vrij ver naar voren.
- s10/s12: de wangcellen in de beeldvelden zijn de reekscel (dierlijkeCel) zonder mitochondriën, licht ovaal, niet zo plat-hoekig als echte wangslijmvliescellen.
- s13: het scherm met rode bloedcellen is een voorbeeld; '3 mm op het scherm' is in beeld een maatstreep, geen echte schermmaat.
- s14: de bacteriën in het Delftse beeldveld hebben geen vergrotingslabel (bewust: geen jaartal/getal in de stem).
- De docenttabel verwijst naar `bron/bronnen.md`; die bestaat in deze werkmap niet (bronnen staan in `hw/feiten.md` §5e, 7, 9, 10). Bij `pak.py` een `bronnen.md` meegeven.
- `personages/LEVENSLOOP.md`: regel toevoegen (noor practicum met liniaal; visser wijst microscoop/scherm; bilal als klasgenoot in het raadsel) — niet gedaan, dat is de repo.

## Herstelronde na de frisse beeldreview (10 dec 2026)
- Nieuwe takes s01 ('Een cel is meestal nog kleiner') en s14 (Delft-zin zonder 'de eerste microscopen'); oude takes vervallen met reden in `stem/gen.json`. Label s01 nu 'EEN CEL: MEESTAL NOG KLEINER'; s14 heeft geen tekst over 'de eerste microscopen'.
- MOET s08: echte verhoudingen (docent 1,70 m = 640 px, labtafel 90 cm, microscoop ± 35 cm); de docent wijst naar de kleine microscoop op tafel, een zoomcirkel 'VAN DICHTBIJ' toont hem groot met de namen. Ook de MAG over de wijzende arm is daarmee opgelost.
- MAG: oculairbuis vast aan de arm (houder in `engine/teken_basis.js`, geldt voor alle films); s05 label en streepjes vanaf t = 0; s06 haar vanaf t = 0; meta-regel van `naamBij` 28 px (`engine/lib.js`, was al zo bij het nakijken).
- s13: het scherm is nu een digibord aan de muur, zonder voet (past bij de grootte naast de docent).
- Gecontroleerd met cuecheck en stills van s01, s05, s06, s07, s08, s13, s14 en s16.
