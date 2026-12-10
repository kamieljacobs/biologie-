# QA 6.3 Eigenschappen erven (10 dec 2026)

**Duur**: ± 3 min 35 s (spraak 176,5 s + titel, vier hoofdstukkaarten en twee vraagkaarten). 17 takes, één per alinea, 1161 credits (volgens de generatie-uitslag); geen take herhaald.

## Gecontroleerd
- Script v2: scriptcheck 0 meldingen, 449 woorden, antwoordletters a, b; alle 8 reparaties en 3 overnames uit ronde 2 verwerkt (kop van script_v2.md).
- Drie kijkrondes op contactsheets (stills 3 per segment, daarna 5 per segment), plus losse controles van s01, s13, s16, s20.
- `cuecheck.py`: geen meldingen. Geen pageerrors in de speler (Playwright).
- Vragen uit (`state.vragen='uit'`): q10 en q15 vallen weg, s09 knipt de vraagzin weg (1,8 s), s11 en s16 knippen 'Antwoord a/b'. Er is geen eigen antwoordlabel in beeld; s09 toont alleen een gele erwt (geen vakjes of vraagteken).
- Tijdens vraag 1 staat er geen GG/Gg in beeld; tijdens vraag 2 een lege peul, zonder chips in erwten. In het raadsel staan geen letters bij de erwten.
- Maten: plant ± 1 m naast opa (± 1,70 m) en de leerling (1,65 m) in Macro; erwt en peul altijd 'vergroot' gelabeld.

## Hersteld na kijkrondes
- `ctx.filter` (sepia voor rijpe planten) liet headless screenshots hangen: vervangen door een los canvas met kleurlaag (b63_plant).
- s01: labels 'uit een gele/groene erwt' stonden over plant en arm (nu boven de planten); de leerling en de zoomcirkel overlapten (verplaatst).
- s13: het kaartje met de peul stond over het hoofd van opa; opa verscheen pas bij het laatste woord en was half doorzichtig (nu bij 'kruiste', snel ingefade); label 'draagt de peul' blijft staan.
- s16: G-chips stapelden zich bij de ouder op voordat ze vertrokken; chips startten pas na 4 s (nu bij 'groene' en 'gele').
- s19: chips onder de peul stonden onder y 880 (ondertitelzone): alles hoger gezet.
- s20: opa werd half doorzichtig weggefade (nu blijft hij staan); opa en de leerling overlapten (uit elkaar gezet).

## Frisse beeldreview ronde 1 (`review1.md`, 10 punten): alles hersteld
1. s06: kaart en chip G staan er vanaf t = 0 (geen leeg beeld meer).
2. s01/s20: rijpe planten hebben nu drie hangende, gesloten geelbruine peulen (± 8 cm; `b63_dichtePeul`). In s01 legt opa vanaf 'peulen' het penseel weg en houdt hij een open peul met zeven gele erwten (`b63_handPeul`); de zoomcirkel komt uit die peul. Opmerking: de bloemetjes van `erwtPlant` blijven in de rijpe kleur zichtbaar; die kun je niet uitzetten zonder `teken_basis.js` te wijzigen.
3. s01: de leerling verschijnt in één keer als de planten rijp zijn (geen halfdoorzichtige fade meer).
4. s01: de labels 'uit een gele/groene erwt' staan nu naast de bordjes, links van de linker plant en rechts van het rechter bordje, en niet meer over de arm van opa.
5. Chips van de ouderplanten zonder gekleurde rand: de herkomst blijkt uit het kader. In s16 vliegen g en G de erwt in en verdwijnen; de grijze g wordt pas in s17 zichtbaar.
6. s17: de zoom is minder ver (peul tot 1350 px) en lager in beeld, dus kopregel en tijdlijn blijven vrij.
7. s05: het label is nu 'van de ene plant' en staat niet meer over de rand van de cirkel.
8. s11: de chips staan er vanaf het begin, zonder grijze placeholders.
9. s20: de kaart 'Raadsel' blijft vanaf 'raadsel' doorlopend staan.
10. s08: de docent heeft een spreekballon 'Let op het verschil!'.
Daarna: cuecheck zonder meldingen, volledige contactsheet nagekeken, en Vragen uit opnieuw getest. q10 en q15 vallen weg, s09 wordt 1,8 s, s14 4,0 s, s16 6,8 s, en er zijn geen pageerrors.

## Over / twijfels
- Uitspraak: blinde transcriptie gaf de stem-invoer letterlijk terug; dominant, recessief, penseel en ouderplant staan op de wachtlijst (`uitspraak.md`).
- De pauze van 1,5 s in s17 zit achter de gemasterde take (ffmpeg apad) en in `filmdata.json` (s17 dur + 1,5 s via `bouw_b63.sh`). Bij opnieuw bouwen met `build_data.py` alleen gaat die pauze verloren: gebruik `bouw_b63.sh`.
- Eigen tekenfuncties in `teken_b63.js` (b63_peul rijp, b63_plant afrijpend, b63_chip met herkomstrand); `teken_basis.js` niet gewijzigd. Mogelijke kandidaat voor de gedeelde bibliotheek: een rijpe peul (erwtPeul is altijd groen/vers, terwijl geel/groen alleen bij rijpe erwten te zien is).
- In de Macro-scènes zijn de erwtenplanten wat iel naast de personen (erwtPlant op 1 m); verhouding klopt, maar de plant leest klein.
- Frisse beeldreview nog niet gedaan (hoofdsessie).
