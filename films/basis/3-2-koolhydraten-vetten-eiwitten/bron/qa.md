# QA 3.2 Koolhydraten, vetten, eiwitten (10 dec 2026, bouwhelper)

## Inhoud
- Bronnenlogboek `bronnen.md` vóór het inspreken: 31 beweringen, 20 ✓ · 10 ≈ · 1 !. De '!' (s19 'vogels en wind nemen hem mee': zonnebloempitten hebben geen vruchtpluis en worden niet door de wind verspreid) is vóór het inspreken aangepast naar 'vogels nemen hem mee' (ook de beeldregel van het raadsel zonder windlijnen); onder Aanpassingen. Verder is script_v2 niet gewijzigd (vorige versie: `werk/script_v2_voor_bronnen.md`).

## Bouwen en kijken
- Testvel van alle nieuwe objecten vóór de scènes (mees, pit, aardappel, graanaar, vetcellen, membraan, iconen, bakjes, spier, haar).
- Kijkronde 1 (voorlopige tijden), ronde 2 (echte tijden, contactsheet 5 punten per alinea), ronde 3 (gewijzigde scènes). `cuecheck.py`: geen missers; substring-valkuil gevonden en hersteld: s06 'Suiker' matchte al 'kleine suiker' → `q.on('Suiker', 2)`.
- Hersteld na ronde 1: eiwitkluwen uit de gedeelde `aminozuurKetting` leest als ring → eigen `b32_eiwit` (compacte kluwen, BEELDAFSPRAKEN 'kluwen'); Noor halfdoorzichtig in s13 (gedimd) en bij de overgang in s01 (crossfade) → s01 nu inzoomen + knip, s13 niet meer gedimd; titelbeeld overlapte de titeltekst; '?' over label in s04; labels in s09/s12 verplaatst (overlap met kijkcirkel en aardappel); bakjes 1,6× groter; voedingsmiddelen in de tabel op twee regels; aardappellabel liep buiten beeld; membraanboog door het midden van de zoomcirkel; losse vink in s13 weg, haak 'vet is nodig' werkt nu.
- Hersteld na ronde 2: spierring op de bovenarm (was schouder/gezicht), 'haar'-label niet meer over de kopregel, HONDERDEN-meta niet meer over het zetmeellabel, vet-label buiten de cirkel, s12 aardappel en graan naar rechts (overlap met 'brandstof'), s13 en s18 beeld gevuld op t = 0, s11/s15 snellere fade-in, '1 GRAM' niet meer over de bakjes, 'MEESTE ENERGIE PER GRAM' binnen de kolom.
- C10-checklist: beeld = ondertitel (cues op de woorden), groottes (zie schaal in storyboard.md; moleculen alleen in kijk-/zoomcirkels met 'NIET OP SCHAAL'), labels met naamBij naast het onderdeel, niets onder y ≈ 880 behalve ondertitels, inhoud van cellen binnen het membraan (dierlijkeCel clipt), Micro alleen in zoomcirkels.

## Uitspraak
- 9 takes blind getranscribeerd (Scribe): alle risicowoorden kwamen goed terug. Klemtoon (glucose, 'bé') niet controleerbaar: luisterbatch. Zie `uitspraak.md`.

## Wat over is (twijfels)
- `aminozuurKetting` (teken_basis.js) vouwt tot een ring, niet tot een kluwen. Voorstel: `b32_eiwit` uit teken_b32.js (zelfde kralen en kleuren, gecentreerd, compacte kluwen) overnemen in teken_basis.js. teken_basis.js is niet aangepast.
- Script-beeldregel s17 noemde 'één weegschaal 1 GRAM VET tegenover 1 GRAM ZETMEEL'; gebouwd als drie meters waarbij het suikerlabel bij 'zetmeel' 'suiker, zetmeel' wordt (vet ruim 2× zo hoog). De vergelijking vet–zetmeel staat zo in beeld, maar niet als aparte weegschaal.
- Samenvatting: het ontbijtbord staat niet onder de tabel (ruimte), alleen de tabel.
- Noor in standaard-outfit: outfit 'basis' uit de reeksbrief bestaat niet in het castboek.
- s19: kopje 'Vet of zetmeel?' op de raadselkaart vóór de vraag is eigen tekst (geen antwoord).
- In s01 bij 'tikt' staat het eierlepeltje in de hand; de tik is een kleine op-en-neer-beweging (geen echte breuklijn op het ei behalve de zigzag op het kapje).
- 'Vogels nemen hem mee' rust op twee B-bronnen (Cornell, Wildflower Center); geen A-bron geopend (FEIS geweigerd).

## Ronde 4: frisse beeldreview (`review_beeld.md`, 22 punten), 10 dec 2026
Audio ongewijzigd. Verwerkt:
- Eiwitkluwen (`b32_eiwit`): geen schijven meer achter de kluwens (s09); grotere, ruimere spiraal met een duidelijke lichte ketenlijn tussen de kralen, zodat hij leest als één opgevouwen keten (s08, s09, s11, s18, titel). Accent alleen als dunne gouden lijn langs de keten.
- s06: glucose krijgt een gouden focusrand en wordt 1,3× zo groot; label 'zetmeel' van de cirkelrand af; bij 'koolhydraten' een gestippeld gouden kader om suiker en keten heen, met de tag 'koolhydraten'. De tag blijft in s07 nog ± 2,5 s staan (samen ± 4 s in beeld).
- s01: ondoorzichtig tafelkleed vóór het onderlijf van de leerling; ring 'haar' op een lok naast het hoofd (niet meer over het gezicht); ring 'spieren' op de bovenarm.
- s09: labels 'water' en 'eiwit' in de cirkel, bij hun deeltjes ('eiwit' niet meer op de dooier).
- s14: 'SPIER · NIET OP SCHAAL' en 'HAAR · NIET OP SCHAAL'; de cel met werkers verschijnt op 'doen' (eerder: 'werk'); één werker sleept zichtbaar een glucose door de cel.
- s13: gele vetdruppel met bliksem in plaats van de munt; groter vetmolecuul op t = 0; één label 'voorraad' tegelijk; de leerling verschijnt direct (niet meer halfdoorzichtig).
- s15/s17: 1 gram suiker als klein hoopje kristallen; eiwit als stukje gekookt eiwit (niet meer als meel).
- s19: zonnebloempit in een eigen zoomcirkel 'VERGROOT' (gestreept), met 'voorraad: vet' eronder.
- Laag en goedkoop: s03 keten op 'lange'; s10 'NIET OP SCHAAL' zodra er moleculen in de cirkel staan, label 'vet' onder de cirkel; s12 cel tegen het bloedvat, glucose stroomt mee in het bloed, zoomcirkel 'VERGROOT' met 'zetmeelkorrels ± 30 µm', aardappel bruiner.
- Gecontroleerd met Vragen uit (state.vragen = 'uit'): s04 valt helemaal weg, in s15 blijven alleen de bakjes staan (de '?'-meters vallen in het weggeknipte deel), in s06/s17 staat alleen nog de antwoordtag 'antwoord x: …'. Die lost de hoofdsessie op met `scripts/antwoordtekst.py`.
- Niet gedaan: punt 14, de aparte afsluitende weegschaal vet tegenover zetmeel. Punten 20 (kleur van het ei achter de cirkel), 21 (raadsel op de titelkaart, zoals blok 2) en 22 (puzzelkaart, schaal van de iconen) zijn laag.
