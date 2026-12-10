# Beeldreview film 3.1 Atomen, moleculen en water

Frisse reviewer, 10 dec 2026. Bekeken: contactsheet (`stills.py … contact`, 3 stills per segment) plus extra stills op s01 1.2 · s03 1.4 · s08 4.2 · s10 2.6 · s14 4.0/8.5/13.9 · s15 4.6 · s16 7.9 · s17 5.5/9.0 · s18 3.5/9.5 · s20 1.0, en een uitsnede van de suikermoleculen. Woordtijden uit `words/`. Er is niets aan de film veranderd.

Algemeen goed: achtergronden vlak, geen korrel (std 0 gemeten op Schema en Macro; alleen een rustige textuur in het cytoplasma). Reekskleuren C/H/O/N kloppen overal. Water is overal een V (ook klein). Noor komt uit het castboek, er staat geen naam in beeld. 'NIET OP SCHAAL' / 'VEEL KLEINER DAN EEN CEL' staat bij bijna alle moleculen. Er staat geen suiker in het cytoplasma en geen pijl van het bloed naar een cel. Het raadsel wordt niet voorgezegd.

## Punten

1. **s07 (0.0–10.6) en s14 (0.0–14.5): antwoordregel blijft staan bij Vragen uit. Ernst: hoog.**
   'antwoord c: dezelfde soorten atomen' en 'antwoord a: nog in de thee, in losse deeltjes' worden met `regel()` getekend. `standalone.html` bevat geen ANTWOORDTEKST_MARK (`grep -c wikkel` = 0), en `pak_basis.py`/`build.py` draaien `scripts/antwoordtekst.py` niet. Dus bij Vragen uit blijft 'antwoord c:' in beeld. Dat botst met BEELDAFSPRAKEN (22 okt).
   *Voorstel:* draai `python3 biologie-/scripts/antwoordtekst.py` op de standalone/sitebestand na elke bouw (of neem het op in `pak_basis.py`). De tekst wordt dan 'Dezelfde soorten atomen' / 'Nog in de thee, in losse deeltjes'.

2. **s01 (1.8–7.0) en s10 (1.6–5.5): de watervulling van het silhouet leest niet als water. Ernst: hoog.**
   De vulling is een doorschijnende teal laag over de kleren. De gele trui wordt grijsgroen, de jeans en schoenen lichtblauw. Het ziet eruit alsof haar kleren van kleur veranderen, niet als 'een glas dat volloopt'. Het niveau is ook moeilijk te zien: er is maar een dunne lijn op borsthoogte, zonder golfje.
   *Voorstel:* teken eerst een egaal donker silhouet (de kleren weg), vul het dan van onder met verzadigd teal met een golvende bovenrand en een paar kleine V'tjes. Zet het label 'WATER' / '± 60 %' direct naast de waterlijn, niet los in de ruimte (s10: het label zweeft ± 100 px rechts van het lichaam).

3. **s10 (4.0–5.6): het label '± 70 % WATER' staat over 'ÉÉN CEL · VERGROOT' heen. Ernst: hoog.**
   De twee teksten overlappen onder de zoomcirkel.
   *Voorstel:* zet '± 70 %' in de cel bij de waterlijn, of zet het onderschrift van de zoomcirkel boven de cirkel.

4. **s10 (4.0–5.6): de cel als half volgelopen bak. Ernst: midden (vakinhoud).**
   Het water staat als een vlakke laag onderin de cel. Kern en mitochondrium steken erboven uit. Dat wekt de misconceptie dat het water in de cel 'onderin ligt'. Cytoplasma is overal waterig.
   *Voorstel:* laat de hele cel teal doorschemeren en toon de 70 % als balkje of taartje naast de cel. Of vul het cytoplasma gelijkmatig met V'tjes plus een meter '70 %'.

5. **Titelkaart (s02, ± 2.5): de titel 'Atomen, moleculen en water' loopt door de zoomcirkel.** 'water' staat over de cirkelrand en de moleculen. **Ernst: midden.**
   *Voorstel:* maak de cirkel kleiner of schuif hem naar rechts (middelpunt x ≥ 1500), of zet de titel op twee regels.

6. **s07 (4.5–6.7): water en lucht staan niet volgens de reeksregels. Ernst: midden.**
   (a) In het glas WATER zweven losse O's en H's, geen V-watermoleculen, terwijl de reeksbrief zegt 'water altijd als V'. (b) In LUCHT staan drie N's tegen elkaar en een losse O. Lucht is N₂ en O₂ (paartjes). (c) Het 'wolkje lucht' is een denkwolk met twee belletjes eronder. Dat leest als 'zij denkt'.
   *Voorstel:* zet 3–4 V'tjes in het glas, N–N- en O–O-paartjes in de lucht, en maak er een gewone wolk of een luchtvlak met windstreepjes van, zonder denkbelletjes.

7. **s07 (1.4–6.7): atomen op ware grootte op het lichaam, het glas en de telefoon, zonder 'NIET OP SCHAAL'. Ernst: midden.**
   De bolletjes (r 16 px) liggen direct op Noor (165 cm ≈ 520 px), dus elk atoom lijkt ± 5 cm groot. Het glas is ± 230 px, dus ± 75 cm naast Noor. De rij voorwerpen staat niet op een gedeelde schaal.
   *Voorstel:* zet meta 'NIET OP SCHAAL' rechtsboven, of laat de atomen in kleine zoomcirkels per voorwerp zien. Maak glas en telefoon kleiner ten opzichte van Noor, of laat Noor weg in deze rij.

8. **s14 (6.8–14.5), s15 zoom, s19 kaart 4: suikermolecuul even groot als een watermolecuul. Ernst: midden.**
   Het dubbelringetje is ± 1 watermolecuul groot. Volgens de reeksbrief (water ± 0,3 nm, suiker ± 1 nm) en de regel 'onderling de goede volgorde van grootte' moet suiker ± 3× zo groot zijn.
   *Voorstel:* teken `b31_sucrose` met s ≈ 2,5–3× de huidige grootte in de zoomcirkels. Er zijn dan minder suikermoleculen nodig (5–6).

9. **s14 (11.6–14.5): de labels 'oplossen / SUIKER IN LOSSE MOLECULEN' en 'oplosmiddel / WATER' staan over moleculen en over de cirkelrand. Ernst: midden.**
   'oplossen' staat bovenin over twee watermoleculen, 'SUIKER IN…' over de rand. 'oplosmiddel' wijst niet naar een bepaald watermolecuul.
   *Voorstel:* zet beide labels buiten de cirkel met een kort wijslijntje naar één gemarkeerd suikermolecuul en één gemarkeerd watermolecuul (gouden ringetje). Of maak een vrije strook in de cirkel waar geen moleculen komen.

10. **s16 (3.0–9.5): de bloedzoom is onduidelijk getekend (C10). Ernst: midden.**
    Het bloedvat is een rechthoek in een cirkel met bordeauxbanden boven en onder. Het leest niet als een bloedvat, en het bloed is alleen water (geen rode bloedcellen, dus het lijkt een bak water). 'zout' en 'opgeloste stoffen' staan over de moleculen zonder te wijzen.
    *Voorstel:* teken een gebogen buis met wand (`vat`-stijl uit eerdere films), en 2–3 rode bloedcellen aan de rand (niet benoemen). Zet 'zout' met een wijslijntje naar één grijs blokje, buiten de stroom.

11. **s16 (7.2–9.5): de cytoplasmazoom loopt door de bloedzoom heen. Ernst: midden.**
    De kegellijnen van de arm naar de cytoplasmacirkel kruisen de bloedcirkel. Daardoor lijkt het alsof het cytoplasma in het bloed zit, of het bloed in de cel. Het label 'cytoplasma / VOORAL WATER' staat op de moleculen, en de moleculen zijn in die cirkel flets (lage dekking).
    *Voorstel:* laat de bloedcirkel wegfaden of naar links schuiven vóór 'cytoplasma'. Laat de tweede zoom vanuit een cel in de huid/spier van de arm komen met een eigen kegel. Zet het label buiten de cirkel en de moleculen op volle dekking.

12. **s17 (0–4.5): kampvuur is grof getekend (C10). Ernst: midden.**
    De vlammen zijn vijf platte, overlappende 'haaientanden' over de blokken hout. Er is geen gloed of rook. De stenen staan in één rechte rij (vooraanzicht, geen kring). Daarna staat het vuur ± 6 s klein linksonder met een groot leeg hemelvlak.
    *Voorstel:* teken vlammen als 2–3 lagen met golvende tongen (geel binnen, oranje/koraal buiten), een zachte gloed op de grond en een rookpluim. Zet de stenen in een ellips (perspectief). Kader dichter op het vuur, of laat de rookpluim de bovenkant vullen, waar straks de zoom komt.

13. **s17 (7.1–9.2): 'as · EEN PAAR ATOMEN' is vakinhoudelijk scheef, en de as ligt over de stenen. Ernst: midden.**
    In de as zitten miljarden atomen. 'Een paar' (de stem zegt 'een paar blijven achter') wordt als label letterlijk een aantal. De grijze ashoop is over de middelste stenen getekend in plaats van erachter of ertussen.
    *Voorstel:* label 'as · KLEIN DEEL VAN DE ATOMEN'. Teken de as binnen de stenen kring, achter de voorste stenen.

14. **s17 (9.2–12.0): rookzoom: letters draaien mee, en moleculen overlappen of steken aan de rand uit. Ernst: laag.**
    De C in CO₂ staat ondersteboven of gedraaid (leest als 'U' of 'ↄ'). Linksboven wordt een CO₂ door de cirkelrand afgesneden, en rechtsonder overlappen CO₂ en H₂O.
    *Voorstel:* teken de letters altijd rechtop (draai alleen de posities, niet de tekst). Houd een marge van ≥ 1 molecuul tot de rand en zorg voor een minimumafstand tussen de moleculen.

15. **s18 (6.9–9.5): het 'bootje' is niet herkenbaar. Ernst: midden.**
    De blokjes eindigen als een T-/L-vorm rechts van het midden, met 'ZELFDE BLOKJES' ver erboven en links een leeg vlak. Het is geen bootje.
    *Voorstel:* bouw een duidelijke vorm (romp van 4 blokjes, mast van 2, plus een driehoekig zeiltje in neutrale kleur), gecentreerd. Zet torentje en bootje links→rechts naast elkaar met een pijl, en het label direct onder de vorm.

16. **s18 (0–6.0): de reactie is methaan, niet hout; leeg rechterdeel. Ernst: laag.**
    1 C · 4 H · 4 O (CH₄ + 2 O₂ → CO₂ + 2 H₂O) klopt als telling, maar het staat direct na 'hout'. Dat is geen probleem voor B1, maar de compositie staat links van het midden met veel leegte rechts.
    *Voorstel:* centreer VÓÓR en NA naast elkaar met een pijl ertussen. Laat de telregel onder beide kanten staan, zodat het 'gelijk gebleven' meteen te zien is.

17. **s03 (5.0–7.7): atomen in de tweede zoomcirkel overlappen. Ernst: laag.**
    Een C ligt half achter een O, de 'C' is onleesbaar. Linksonder ligt een kluitje C/H/O op elkaar.
    *Voorstel:* gebruik een minimumafstand van 2r in `b31_atoomVeld` (of vaste posities).

18. **s11 (0–5.3) en s12: keuken zonder Noor, en het label staat los. Ernst: laag.**
    Het script vraagt 'de leerling aan tafel'. Nu is het een donkerblauwe muur boven een bruin tafelblad. Dat leest nauwelijks als keuken, en een persoon voor de maat ontbreekt. 'THEEGLAS ± 10 CM' staat ± 50 px links van het glas.
    *Voorstel:* zet Noor (zittend, deels buiten beeld) of haar hand en arm aan tafel op schaal (glas 10 cm ≈ 1/16 van haar lengte), plus een simpele achterwand (tegeltjes of kastje). Zet het label tegen het glas aan.

19. **s14 (14.7–18.5): de inzet 'VÓÓR HET ROEREN' heeft een leeg (zwart) schermpje. Ernst: laag.**
    De 312 g staat in een los vak ernaast, niet op de weegschaal van de inzet.
    *Voorstel:* zet '312 g' klein in het schermpje van de mini-weegschaal. Het grote losse vak mag blijven.

20. **s15 (2.7–5.3): 'NIET OP SCHAAL' is slecht leesbaar, en het label 'suiker' staat ver van het schoteltje. Ernst: laag.**
    Gouden meta op het lichtblauwe raam heeft te weinig contrast. 'suiker / KLEVERIG LAAGJE' staat ± 60 px onder de vensterbank op de muur. Tijdens de overgang (4.6) is de zoomcirkel half doorzichtig grijs.
    *Voorstel:* zet de meta onder de cirkel op een donker plaatje of in de cirkel. Zet het suikerlabel direct naast het schoteltje met een wijslijntje.

21. **s19 (10.6–13): het rondje 'ATOMEN VERDWIJNEN NIET' is te flets. Ernst: laag.**
    De bolletjes en de tekst staan op lage dekking en zijn nauwelijks leesbaar, ook aan het eind van de zin. Kaart 4 'oplossen' toont moleculen in een glas zonder 'NIET OP SCHAAL'. Kaart 2 (O O / H H) leest als twee losse paartjes in plaats van één groepje.
    *Voorstel:* zet de dekking op 1 bij 'verdwijnen', en zet een klein 'niet op schaal' in kaart 4 (of V'tjes plus ringetjes in een zoomrondje). Laat kaart 2 een duidelijk aan elkaar vastzittend groepje tonen (bijv. CO₂ of CH₄).

22. **s20 (4.0–15): de pijl van de boterham wijst naar de andere schouder dan de spierzoom. Ernst: laag.**
    De gestippelde pijl eindigt op Noors rechterschouder/haar, maar de zoom 'SPIERCELLEN' komt uit de linkerbovenarm. Verder is het raadselbeeld goed: de tafel (± 77 cm) en de boterham (± 13 cm) kloppen naast Noor, er is geen spijsvertering of route in beeld, en het raadsel wordt niet voorgezegd.
    *Voorstel:* laat de pijl eindigen op de bovenarm waar de zoomkegel begint.

23. **s03 (0–3.0): wijzende hand zonder doel. Ernst: laag.**
    Bij 'Kijk heel dichtbij naar je hand' (0–1.9) wijst Noor ± 2 s in het lege vlak. De zoom komt pas bij 'cellen' (3.0).
    *Voorstel:* start de zoomcirkel op de hand bij 'hand.' (1.6). Laat haar de hand omhoog houden en ernaar kijken in plaats van wijzen.

## Niet gevonden / in orde
- Korrel: geen korrel, de achtergronden zijn vlak.
- Personen zweven niet; voeten staan op vloer of weegschaal. De weegschaal (± 30 cm ≈ 60 px naast 165 cm ≈ 330 px) klopt.
- Er is geen tekst buiten beeld en geen leeg scherm langer dan ± 1 s, behalve het bedoelde stille moment na het watermolecuul.
- Er steekt niets buiten een celmembraan (s07 cel, s10 cel).
- s04 (90 bolletjes, 4 in kleur), s08 (atoom ≠ molecuul, H₂O/CO₂/O₂/CH₄) en s09 (watermolecuul met labels direct bij de atomen) zijn goed.
