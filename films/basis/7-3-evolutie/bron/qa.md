# QA 7.3 Evolutie: variatie en selectie (11 dec 2026)

Bouwen: `bash maak.sh` (concat: engine-header, brein/teken/extra, `engine/teken_basis.js`, `lib_dieren.js` (kopie van `bibliotheek/dieren/lib_dieren.js`, voor `grondvink`), `aarde_leen.js` (kopie uit `films/basis/1-2-van-molecuul-tot-biosfeer/bron/src/`, echte wereldbol), `teken_b73.js`, `scenes_b73.js`), daarna film.py → build_data.py → build.py. Film ± 2,0 MB door lib_dieren.js.

## Gecontroleerd
- `cuecheck.py`: geen meldingen. Geen pageerrors bij het doorlopen van alle segmenten (8 tijdstippen per segment), ook met `?vragen=uit`.
- Vragen uit: antwoordlabels via `B73_antw` (zonder 'antwoord x:' bij uit); rond q09 en q15 bekeken; de 'valt af'-kaartjes noemen de misvatting zelf, geen letter.
- Twee kijkrondes op het contactvel (61 stills) plus losse stills; C10-checklist: beeld = ondertitel, groottes met maat in elk kader, labels direct bij het onderdeel, beeld gevuld op t = 0.
- Tijdens vraag 1 en 2 niets uitgelicht; raadselbeeld zonder bacteriën, zonder kaartjes of rijen.

## Hersteld
- Ronde 1: zoomkaders bij het kraken te groot (kop buiten beeld) → s 2,6 met de zaden zichtbaar vóór de snavel; hoge en lage snavel extremer (11,2 en 7,8 mm) zodat het verschil zichtbaar is.
- Poel had een donkerder rechthoek (grasvlak van poel()) → `grond: false` en eigen gras.
- Raadsel: zittende figurant zweefde → stoel toegevoegd.
- Begrippen te kort in beeld: populatie (nu ook heel s14 en begin s16), variatie (tot 5 s in s06), evolutie (vanaf 'verandert' en de eerste 4 s van s19).
- Ronde 2: overgang poel → wereldbol was een crossfade (personen halfdoorzichtig) → cirkelwip, niets doorzichtig.

## Wat over is
- Eigen variant van een gedeelde tekening: `populatieRij` kent geen vinken; daarom `B73_rij` en `B73_meterRij` met `grondvink` uit de dierenbibliotheek (goedgekeurd), niet in teken_basis.js gezet.
- De poel is maar ± 2 s in beeld voordat de camera opstijgt (de zin is kort).
- Meetstreepjes en gemiddeldelijn zijn schematisch: getekende snavelhoogtes 7,8–11,2 mm (echte spreiding ± 8–11 mm), geen getal in beeld (botst niet met de sitefilm).
- De jongen in s06/s12 zijn met dezelfde vinkentekening getekend (iets kleiner); jonge grondvinken lijken op volwassen vrouwtjes, dat klopt grofweg.
- Uitspraak: klemtoon en klank (DNA, 'bé') niet getoetst; wachtlijst in uitspraak.md.

## Ronde na de frisse beeldreview (11 dec 2026, alleen beeld en cues, geen nieuwe takes)
- Vinkentekening (alleen de kopie `lib_dieren.js` in de werkmap): hogere kegelsnavel (`hS = mm × 3,1`, basis ± halve kophoogte; de snavel is daardoor ± 1,5 × vergroot t.o.v. echt, de liniaal in s10 meet de getekende snavel) en kortere staart (L 84 → 60).
- s01: poel ± 1 s langer met minder lucht; cirkelwip naar de wereldbol, inzoomen op de Galápagos-stip, dan cirkelwip naar het eiland (niets halfdoorzichtig); puzzelkaart 'Hoe kan dat?' groot en dekkend vanaf 'droog'.
- s04/s14: de docent houdt de foto vast (foto aan haar hand), leerling iets opzij.
- s06: jong sneller ingefaded. s07: maten met text() ('± 2 mm', '± 8 mm'), liniaal 20 mm i.p.v. '1 cm = 60 px'.
- s10: zoom op de kop van opzij, gouden hoogtestreepje op de snavelbasis + verticale mm-liniaal per kader; hoge snavel kraakt het zaad open, bij de lage glijdt het zaad heel weg.
- s13: 'snavelhoogte' één keer bij de eerste rij, 'gemiddeld' rechts naast de lijnen (niet over ring/staaf), oude gemiddeldelijn grijs in de rij jongen met pijltje omhoog, meer spreiding bij de jongen.
- s16: labels 'al hoog' bij de ringen, daarna één label 'de overlevers van de droogte'; 'populatie' weg.
- s17: zoomcirkel van een cel uit de snavel (met celkern) naar het DNA. s19: grote vink in een kader met '± 12 cm'. s20: zaad op een grondstreepje.
- Vragen uit, vraag 2: s14 ('Waar komen die hoge snavels vandaan, vraagt de docent. Wat denk je?') is als geheel de vraag; `scenes_b73.js` vervangt na het spelerscript `vraagCuts` voor s14 zodat de hele alinea geknipt wordt (vanaf de stilte vóór 'Waar'), net als s08 bij vraag 1; de ballon toont bij Vragen uit niets. Getest: met `?vragen=uit` duren s08 en s14 0 s, s13 → s16 ('De hoge snavels waren er vóór de droogte al.') loopt goed door; met `?vragen=aan` alles hoorbaar. Let op bij spelerfix.py: de vervanging hangt aan de globale naam `vraagCuts`.
- Geen pageerrors (alle segmenten, vragen aan en uit); cuecheck schoon; contactvel `qa4/`.
