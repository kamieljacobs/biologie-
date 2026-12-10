# QA 3.3 Diffusie en osmose (v1.0, 10 dec 2026, bouwhelper)

## Gecontroleerd
- Bronnenlogboek `bronnen.md` vóór het inspreken: 24 beweringen, 14 ✓ · 10 ≈ · 0 ! · 0 ?. Geen alinea aangepast; script_v2 ongewijzigd.
- Inspreken: flow 'Basis 3.3 Diffusie en osmose' (`IWYdTPUztyk30SeuZa5d`), 17 takes, elk precies één `creative_generate_speech` (eleven_v4, Roos, generations_count 1), geen herhaling, geen geweigerde of hangende takes. 1184 credits. Gemasterd naar −16 LUFS, 128 kbps; `silalign.py` (alle leestekens gekoppeld op 4 na); `stem/sessions.json`, `stem/gen.json`, `stem/gen_ids.txt`.
- Duur: gesproken 160,7 s; met titel, hoofdstukkaarten en twee vraagkaarten ± 3 min.
- `cuecheck.py`: alle cues gevonden (substring-valkuilen nagelopen: 'water' in s12 = eerste 'Water', 'stevig' n=2 in s18, 'knappen' i.p.v. 'knap').
- Contactsheets: drie rondes (voorlopige tijden; echte tijden; eindcontrole) plus losse stills. C10-checklist per still: beeld = ondertitel, groottes, labels naast het onderdeel en niet over tekening/rand, beeld gevuld op t = 0, inhoud binnen het membraan.
- Uitspraak: 9 takes blind getranscribeerd (Scribe), alle risicowoorden kwamen goed terug (zie `uitspraak.md`).
- Vragen uit: geen tekst die naar de vraag verwijst behalve de tags 'antwoord b: zonder plan' en 'antwoord c: water gaat de cel uit' (vorm volgens BEELDAFSPRAKEN).
- Raadsel blijft staan tot het eind, geen antwoord in beeld; geen rozijn/druif/suiker eerder in de film.

## Hersteld
- Ronde 1: meta-teksten (NIET OP SCHAAL, IN ZOUT …) lagen over de serieregel linksboven → verplaatst. Tweede zoomcirkel en label 'halfdoorlatend' in s12 lagen over de cellencirkel → cirkels verplaatst en verkleind. Samenvatting was leeg op t = 0 → eerste kaart meteen, cellen bij 'celmembraan'. Ranja in het glas werd modderbruin en de sliert was een stijve staaf → lichter oranje, dunne kronkelende sliert. Tag 'stevig' te dicht op de ondertitels → hoger.
- Ronde 2: tag 'antwoord c' en het vraagteken in s14/s16 tegen de serieregel → lager gezet. Kader HEEN/TERUG over de rand van de zoomcirkel → naar boven het glas. Icoon dierlijke cel overlapte de cellen en verdween al bij 'plantencel' → naar rechts naast de rij, zichtbaar tot 'celwand'.

- Ronde 3 (frisse beeldreview `review_beeld.md`, 20 punten): alle hoge en middelste punten en bijna alle lage verwerkt. Vloer onder de leerling, kastjes tot de vloer (werkblad 90 cm) [1]; fles en zoutvaatje in de hand boven glas/kom, druppel en korrels vallen erin [2]; ranja licht oranje [3]; close-up glas naar het midden met puzzelkaart rechts [4]; meta 'NET NA DE DRUPPEL' [5]; kleurstof = eigen vorm (oranje klavertje, geen zeshoek) [6]; 'diffusie · HOOG → LAAG' bij de pijl in de cirkel, vol zichtbaar op het woord [7]; cel in s06 op een schemavlak, zelfde kleurstofvorm, waaiert in ± 1 s uit [8]; plakje hangt echt slap over de rand, 'vocht' op het vochtvlak [9]; membraanzoom uit de buitenkant van een cel die aan het zoute vocht grenst, zout in de cirkel op 'zout' [10]; eigen opgeloste stof van de cel = lichtpaarse bolletjes, zout blijft grijze blokjes (s12, s13, s16–s19) [11]; membraan bolt naar buiten [12]; tags en osmosepijl lager, vrij van het membraan [13]; inzetje s17 kleiner, naast de cellen [14]; geen korrel buiten de cellen en geen band onderin s18 [15]; icoon dierlijke cel van de rand (label ± 45 px van de rand) [16]; vacuole maximaal 0,93 zodat ze niet over de mitochondriën valt [17]; waterpijlen s18 vol vanaf het begin [18]; rozijnlabel links in het glas [19].
- Vragen uit [20]: afgespeeld via de speler (state.vragen='uit', van 5 s vóór tot 5 s na beide geknipte vragen, stills per seconde). s08 en s14 vallen helemaal weg (duur 0), dus ook het bevroren beeld en de vraagtekens. Na `scripts/antwoordtekst.py` (getest op een kopie in /home/claude/scratch/b33uit) staan alleen 'Zonder plan' en 'Water gaat de cel uit' in beeld, zonder 'antwoord b/c'. Zonder dat script blijft 'antwoord b: …' staan: de hoofdsessie moet antwoordtekst.py dus na het pakken draaien (zoals voor alle films).

## Wat over is (twijfels voor de hoofdsessie)
- Celwand is groen (gedeelde `plantenCel` uit blok 2), terwijl het script 'celwand oker' noemt; gekozen voor de gedeelde tekening. De vacuole van `plantenCel` vult bij 'stevig' ± twee derde van de cel (begrensd op 0,93 om de mitochondriën vrij te houden).
- Niet gedaan uit de review: fouten.jsonl-regels (repo, hoofdsessie); het slappe plakje blijft een eenvoudige band in zijaanzicht.
- Close-up glas en kom gebruiken een andere schaal dan het brede keukenbeeld (geen persoon in dezelfde shot); de rozijn in s20 is op schaal klein (42 px).
- Membraanscène s13–s16: watermoleculen en zoutblokjes zijn vrij klein; ERUIT/ERIN-tellers lopen op tijd (2,2 en 1 per s), niet op werkelijke tellingen van zichtbare moleculen.
- Pijltjes en zoutblokjes rond de cellen in s17–s18 zijn symbolen (meta NIET OP SCHAAL).
- Transcriptie hoort geen klemtoon: 'concentratie' (-tie als 'sie') en 'osmose' (klemtoon 'mo') graag bij de batchtest beluisteren.
- Nieuwe tekenfuncties voor `teken_basis.js` (kandidaten, alleen in `teken_b33.js`): `b33_kleurstof`, `b33_glas` (beker + verspreidende kleurstof), `b33_rozijn`, `b33_komkommerPlak`/`b33_kom`, `b33_miniMembraan`, `b33_concBalk`, `b33_slapPlak`, `b33_eigenStof` (opgeloste stof van de cel).
