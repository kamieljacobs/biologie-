# QA 3.1 Atomen, moleculen en water (10 dec 2026, bouwhelper)

## Gebouwd
- Stap 0: `bronnen.md` (25 beweringen: 14 ✓, 11 ≈, 0 !, 0 ?; 10 nieuwe bronnen zelf geopend, o.a. KNMI-verdamping, USDA-asgehalte hout, RSC/Oak massabehoud bij oplossen, UWA/Schaller indampen, NSW-telefoonelementen, OpenStax sucrose). Geen '!': script v2 ongewijzigd ingesproken.
- `segments.json` uit `script_v2.md`: 17 gesproken alinea's, 379 woorden, 2 vragen (q06 correct c, q13 correct a).
- `film.py`, `sections.html` (3 checkvragen: 2 meerkeuze, 1 'leg uit'; docentdeel met raadselregel, getallen-tabel, vereenvoudigingen, lessuggesties), `teken_b31.js` (eigen tekeningen, voorvoegsel b31_), `scenes_b31.js`. Gedeelde functies uit `engine/teken_basis.js` gebruikt (atoom, watermolecuul, zoutBlokje, beker, dierlijkeCel); teken_basis.js niet gewijzigd.
- Inspreken: flow 'Basis 3.1 Atomen, moleculen en water' (TnKXp3KAOokd1Lx8bYaV), 17 takes, elk precies één generatie, 1084,5 credits. Gemasterd naar −16 LUFS / 128 kbps in `film/3-1-atomen-moleculen-en-water/audio/`; s03 en s09 kregen 1,0 s stilte achteraan (de stilte na de zoomtrap / het watermolecuul uit het script). `silalign.py`, `stem/sessions.json`, `stem/gen.json`, `stem/ids.txt`.
- Duur: gesproken 155,9 s; met titel en kaarten ± 2:40 (Vragen uit), met vragen ± 3:15.
- Transcriptie-check: 7 blinde transcripties, 392 credits (zie uitspraak.md).
- `cuecheck.py`: geen meldingen.

## Gecontroleerd (C10, twee volledige kijkrondes op het contactblad met 3 stills per alinea, plus gerichte stills)
- beeld = ondertitel: elk genoemd ding verschijnt of licht op op zijn woord (koolstof … stikstof, lucht/water/telefoon, groepjes, waterstof/zuurstof, zestig/zeventig, gooit/roert, oplossen/oplosmiddel, wegen, verdampt/achter, bloed/cytoplasma, as/zweven, ontstaan, blokjes).
- schaal: moleculen alleen in zoomcirkels of op een eigen vlak met 'NIET OP SCHAAL'; onderling atoom < watermolecuul < suikermolecuul; voorwerpen op echte maten (glas 10 cm, klontje 1,5 cm, bord 26 cm, tafel 75 cm, persoon 165 cm); zie storyboard.md.
- weegschaal toont het getal op het moment dat het ertoe doet; glas én klontje staan vóór het roeren op de weegschaal (zodat vóór = na klopt).
- labels met naamBij direct bij het onderdeel, geen wijslijnen, niets onder y 880; geen tekst die naar de vraag verwijst behalve 'antwoord x: <inhoud>'.
- Micro alleen binnen zoomcirkels met cellen; celinhoud binnen het membraan; celmembraan rond.
- personage: de leerling (Noor, outfit school; sport in het raadsel), nooit een naam; silhouet-vulling is een laag óver het dekkende personage (niet doorzichtig).
- in bloed en cytoplasma geen suiker en geen pijl naar een cel (raadsel niet voorzeggen); het raadsel blijft staan, geen antwoord in beeld.

## Hersteld
- Ronde 1: lagen-helper kreeg geen ctx (alles zwart/fout) → gerepareerd; s09 labels 'waterstof' stonden over het molecuul (links/rechts verwisseld) → naast de H-atomen; keukentafel te klein in beeld → schaal van 18 naar 26 px/cm; s17 as-label over de stenen en as-hoop te groot (80 cm) → kleiner hoopje, label erboven; s20 raadselkaart over de serieregel en bijschrift over de tafel → kaart lager, bijschrift links van de zoomcirkel, pijl eindigt bij de leerling i.p.v. door haar heen.
- Ronde 2 (met echte tijden): s04 'stikstof' verscheen pas na het woord → 0,25 s eerder; s15 'TWEE DAGEN LATER' onleesbaar op lichte lucht → donker kaartje; s17 zoomcirkel met te weinig moleculen → 14 moleculen binnen de cirkel.

## Wat over is / twijfels
- Script-beeldidee 'schaalstreepje 10 µm' bij de huidcellen is weggelaten (geen bron gezocht voor huidcelgrootte); meta 'HUIDCELLEN · VERGROOT'.
- De H-atomen in het gedeelde `watermolecuul` overlappen het O-atoom flink (kalottemodel); prima, maar bij grote weergave (s09) lijkt het compact. Eventueel in teken_basis.js een iets grotere afstand overwegen (hoofdsessie).
- Kandidaten voor teken_basis.js: `b31_sucrose` (tafelsuiker zeshoek + vijfhoek), `b31_suikerKlontje`, `b31_silhouetVul`.
- s14: geen aparte stilte na de zoom in de thee (zou knippen in de take vragen); de zoom start na 'Antwoord a'.
- Frisse beeldreview door een andere helper nog te doen (C10).

## Ronde 3: frisse beeldreview (`review_beeld.md`, 23 punten) verwerkt, 10 dec 2026
Geen nieuwe audio. Overgeslagen: punt 1 ('antwoord x' bij Vragen uit; de hoofdsessie regelt dit met `scripts/antwoordtekst.py`).
- 2: silhouet = egaal donker (geen kleren), van onder gevuld met verzadigd teal met golfrandje, glans en V'tjes; label 'water · ruim de helft' / '± 60 % water' direct bij de waterlijn (s01, s10).
- 3/4: s10 cel niet meer als bak: het hele cytoplasma vult zich gelijkmatig met V'tjes, plus een meter '± 70 % water' naast de zoomcirkel; geen overlap met het bijschrift.
- 5: titelcirkel kleiner en rechtsonder (niet meer door de titel).
- 6/7: s07 vier kaartjes met elk een eigen zoomcirkel en 'NIET OP SCHAAL': jij (C/H/O/N), lucht (windstreepjes, N₂- en O₂-paartjes, geen denkwolk), water (V'tjes), telefoon; geen atomen meer op ware grootte op de leerling.
- 8: suikermolecuul ± 3× een watermolecuul (s14, s15, s19).
- 9: s14 labels buiten de cirkel ('oplossen' erboven, 'oplosmiddel' rechts), met een gouden/teal ringetje om één suiker- en één watermolecuul.
- 10/11: s16 bloedzoom = gebogen vat met wand, plasma, zoutblokjes, kleine deeltjes en 3 rode bloedcellen aan de rand; 'zout' met ringetje, labels buiten de cirkel; de cytoplasmazoom vervangt de bloedzoom op dezelfde plek (geen kruisende kegels), moleculen op volle dekking.
- 12/13/14: kampvuur opnieuw getekend (stenen in een ellips, gelaagde vlammen, gloed, rook, as binnen de kring); label 'as · klein deel van de atomen'; zoom vanuit de rook; letters van C+2O blijven rechtop, moleculen op een rooster zonder overlap.
- 15/16: s18 VÓÓR en NA naast elkaar met telregel onder beide en een pijl; bootje met romp, mast en zeiltje, label eronder, sneller opgebouwd.
- 17: atomen in zoomcirkels in een zonnebloempatroon (geen overlap).
- 18 (deels): keukenwand met tegels en kastje; label 'THEEGLAS ± 10 CM' tegen het glas. Geen leerling aan tafel (op deze schaal past ze niet in beeld).
- 19: mini-weegschaal in 'VÓÓR HET ROEREN' toont '312 g'.
- 20: s15 'NIET OP SCHAAL' en 'suiker · kleverig laagje' op een donker plaatje, label direct boven het schoteltje.
- 21: s19 kringetje volle dekking bij 'verdwijnen'; kaart 2 één groepje (C met 4 H); kaart 4 met zoomrondje en 'niet op schaal'.
- 22: s20 pijl eindigt op de bovenarm waar de spierzoom begint (leerling rechts, spierzoom boven het midden).
- 23: s03 zoom start al bij 'hand'.
Nieuwe contactsheet bekeken (alle 58 stills) plus close-ups van s01, s10, s14, s15, s16, s17, s18, s20.
