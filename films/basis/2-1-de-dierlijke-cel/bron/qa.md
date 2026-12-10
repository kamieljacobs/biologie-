# QA 2.1 De dierlijke cel (10 dec 2026, helper)

## Gebouwd
- `segments.json` opnieuw gemaakt uit `script_v2.md` (het script was na de eerste segments.json nog aangepast; oude versie niet meer gebruikt). 15 gesproken alinea's, 349 woorden, 2 vragen (q07 correct c, q13 correct b).
- `film.py`, `sections.html` (3 checkvragen: 2 meerkeuze, 1 'leg uit'; docentdeel met raadselregel), `teken_b21.js`, `scenes_b21.js`. Build met `engine/teken_basis.js` in de cat-regel.
- Duur: 178 s met vragen (2:58), 140,5 s met Vragen uit; gesproken 136,6 s.
- Inspreken: 15 takes, elk precies één generatie, 1984 credits. Gemasterd naar −16 LUFS / 128 kbps in `film/2-1-de-dierlijke-cel/audio/`, `silalign.py`, `stem/sessions.json`, `stem/gen.json` (+ `stem/gen_ids.txt`).
- `cuecheck.py`: geen meldingen.

## Gecontroleerd (C10, twee volledige kijkrondes op contactbladen, 3 resp. 5 stills per alinea, plus gerichte stills)
- beeld = ondertitel; elk genoemd deel licht op of verschijnt op zijn woord; beeld gevuld op t = 0 van elke alinea.
- labels met `naamBij` direct bij het onderdeel, geen wijslijnen; geen labels over de kop (serieregel) of onder y 880.
- inhoud van de cel binnen het membraan (dierlijkeCel clipt); celmembraan rond; weefsel als afgeronde veelhoeken (80–120 %), cel in weefsel bol (lichtere bovenkant).
- Micro alleen in zoomcirkels/vlakken of als de cel het hele beeld vult; Micro zonder korrel (eigen `B21_micro`, niet `bg('micro')`).
- personage: Noor (sport-outfit voor een zichtbare knie), nooit een naam; geen halfdoorzichtige personen.
- het raadsel blijft open; geen antwoord in beeld.

## Hersteld na de eerste ronde
- antwoordregels, 'WAT DENK JE?', de kaart '± 30 000 miljard' en de raadselkaart vielen over de serieregel bovenin: omlaag gezet.
- s01: de twee Noors faden over elkaar (spookbeeld) → harde knip op 'week'; de fiets ligt nu plat op de stoep in plaats van te zweven.
- s04: leeg beeld bij 'Is dat alleen bij je huid zo?' → klein cirkeltje 'HUID' tot 'botten'.
- s05: de wond groeide pas dicht na het laatste woord → start op 'groeit'; losse kolom van ronde cellen vervangen door weefselcellen die de wond in schuiven.
- s10/s11/s17: labels 'cytoplasma', 'mitochondriën' en 'celkern' lagen over of ver van hun onderdeel → verplaatst.
- s14: rennende Noor liep door de labels → vlakken en labels hoger.
- s15: kleine delende cel kwam te laat en te klein → groter, start op 'wanneer'.
- s16: bij 'levend bolletje' stond de kern aan de achterkant → draaiing zo gezet dat de kern dan voor ligt.
- kerndraden (teken_basis.js): paarse parallelle golflijnen → grijze, losse, zacht kronkelende draden (palet B, BEELDAFSPRAKEN).

## Wat over is / twijfels
- Witte serieregel bovenin toont 'HAVO · VWO · BASIS BIOLOGIE …' (komt uit de engine/filmdata, niet uit deze film); controleren of dat voor Basis biologie zo moet.
- Het bol-effect van de grote cel (dierlijkeCel, `bol: 1`) is zwak; de 'draaiende bol' zit vooral in s16 en de titel (eigen `B21_bolCel`, zelfde kleuren als dierlijkeCel maar een eigen tekening).
- s05: rond de delende cel blijft een donkere rand (gat in het weefsel); de nieuwe cellen in de wond faden in (geen echte migratie).
- s01: Noor staat (de zittende castposes tonen de knie niet goed); 'je valt' zit in de liggende fiets en haar gezicht.
- s14: Noor rent klein (130 px) onderin; 'fietst' niet in beeld.
- Getallen en bronnen verwijzen naar `bron/bronnen.md`, dat nog niet bestaat in de werkmap (hoofdsessie).
- Uitspraak: zie `uitspraak.md`; luistercheck nodig (mitochondriën, instructies, bé).

## Herstelronde na beeldreview (10 dec 2026)
- s18: rode bloedcel nu op dezelfde schaal als de huidcel (± 1/3: r 55 tegen R 190), label 'OP DEZELFDE SCHAAL'; 'WOND GROEIT DICHT' verschijnt bij 'huidcellen' (niet meer gedimd tijdens de zin).
- s05: label 'celdeling' in het lege wondvlak rechts van de wondrand.
- s15: kader met de delende cel groter (520 × 420, cel R 88), deling is af vóór het eind van de zin.
- engine/lib.js `naamBij`: meta-regel 26 → 28 px (regelafstand 28 → 30), geldt voor alle films.
- Niet gedaan (MAG): zittende leerling s01, rafelige wondrand, labels s09, rennend figuurtje s14, gladder membraan, vlakkere kernen s03.
