# QA — Basis 8.3 Binas en rekenen (10 dec 2026, helper)

## Gecontroleerd
- Bouw: `make_segments.py` (met `uitspraak_film.json`: Binas → Bienas) → `film.py` → `build_data.py` → `build.py` zonder fouten. Vertelling 135 s (12 takes, 320 woorden); film 2 min 53 s met titel, 4 hoofdstukkaarten en 2 vragen (2 min 25 s met Vragen uit). Korter dan de 3–4 min uit de reeksbrief: het script is 320 woorden (reeksbrief 330–450); script niet gewijzigd.
- Woordtijden: `silalign.py` (zoals de brief vraagt); vergeleken met de woordtijden die ElevenLabs bij de takes meegeeft (`stem/woordtijden_el/`): gemiddeld 0,06–0,15 s verschil, max 0,78 s (s08).
- `cuecheck.py`: geen ontbrekende cues. Eigen controle `tools/cuewho.py` (welk woord elke cue raakt) tegen substring-valkuilen: 'liter' (ook in 'milliliter') → 1e = 'één liter'; 'duizend' → 'passen duizend'; 'honderd' (ook in vijfhonderd/honderdvijf/tweehonderdvijftig) → s09 1e = 'per honderd', s15 1e = 'per honderd milliliter'; 'eenentwintig' s09 → 2e; 'Deel' s11 (ook 'gedeeld') → 1e = 'Deel'.
- Twee volledige kijkrondes op het contactblad (5 stills per alinea, `test/sheet_b83_r2.png` en `test/sheet_b83_r4.png`) plus gerichte stills (`test/sheet_b83_r3.png`), met de C10-lijst: beeld = ondertitel, groottes, labels naast het onderdeel en niet over tekening/rand, beeld gevuld op t = 0, niets dat een vraag of het raadsel verraadt.
- Echte maten per scène als commentaar in `scenes_b83.js`: leerling 1,65 m = 600 px; docent 1,70 m = 640 px met tafel 90 cm en Binas 30 cm = 113 px; klasgenoot 1,70 m = 560 px met pak 20 cm (66 px) en glas 12 cm (40 px); zoomcirkels 4× resp. 10× vergroot; titel: Binas 30 cm en ademteug 10 cm op één schaal.
- Vragen: tijdens s06 alleen de ademteug '0,5 L' (geen maatbeker), tijdens s09-vraag alleen '500 mL' en '21 %' (geen vraagteken, geen uitkomst). Antwoordregels als 'antwoord a: 500 mL' / 'antwoord b: 105 mL' (Vragen uit: alleen de inhoud blijft).
- Raadsel blijft staan tot het einde, geen antwoord in beeld. Geen namen in beeld of stem. Geen tabelnummer in de stem; register, tabel en etiket in beeld gemarkeerd als VOORBEELD.

## Hersteld
- s03: vakken-chips vielen over de rand van de zoomcirkel → boven de tafel gezet; docent iets naar rechts (hand viel over het boek).
- s08: label 'een halve liter' viel over de beker → naar rechts; beker zakt nu bij 'halve' (was pas bij 'vijfhonderd', te laat).
- s11: kaart '105 mL' verscheen pas bij het laatste woord → bij 'milliliter'.
- s04: 'blz. 12' met een kruis erover was onleesbaar → doorhalen met één streep.
- s15: beeld was leeg op t = 0 en de tekstwolk viel over de zoomcirkel en de lijnen kruisten het hoofd van de klasgenoot → klasgenoot links van de tafel, pak staat er vanaf t = 0, zoomcirkel lager; etiket op het pak is op echte maat te klein om te lezen (< 28 px) → aparte leesbare etiketkaart 'PER 100 ML · koolhydraten 4,7 g' boven de zoomcirkel (ook weg van de meta-regel bovenaan).
- Eigen variant `B83_binasBoek` in `teken_b83.js`: in de gedeelde `binasBoek` (teken_basis.js) loopt de witte lijn dwars door 'TABELLENBOEK' (lijn op 0,38 h, tekst op 0,3 h + 26 s). In de variant staat de lijn eronder; verder identiek. `teken_basis.js` niet gewijzigd.

## Wat over is / twijfels
- Uitspraak: de Scribe-transcripties zijn letterlijk de stem-invoer (ook 'Bienas', 'aa', 'bé'), dus de check is niet echt blind. Luisteren nodig voor 'Bienas', 'bé' en 'z.' in 'van a tot z'.
- De gedeelde `binasBoek` heeft de lijn-door-tekst-fout ook in 8.1/8.2 als die hem gebruiken: beter één keer in `teken_basis.js` herstellen (hoofdsessie).
- Het tabelnummer '12' (register, tabel, 'tabel 12') is verzonnen; in beeld staat VOORBEELD, in het docentdeel staat het vermeld. De zuurstofdeeltjes in de ademteug zijn ± 1 op 5, niet precies 21 op 100.
- s01: de inademing is alleen luchtgolfjes bij de mond (geen borstbeweging; de cast heeft geen ademanimatie).
- s13: het etiket heeft bewust geen getallen (grijze balkjes), zodat er geen onbronde voedingswaarden in beeld staan en het raadsel niet wordt voorgezegd.
- `scenes.js` gebouwd met de kop (regels 1–32) uit `films/basis/2-3-hoe-klein/bron/src/scenes.js`, omdat `engine/scenes.js` in hw ontbreekt.
- `personages/LEVENSLOOP.md`: regel nog toevoegen (noor practicum ademt in; visser zet Binas op tafel; sam als klasgenoot in het raadsel) — repo, niet gedaan.

## Herstelronde na de frisse beeldreview (10 dec 2026)
Script en audio ongewijzigd; niets opnieuw ingesproken.
1. Vragen uit: `B83_antw` leest `state.vragen`; bij 'uit' valt 'antwoord x:' weg (s08 toont alleen '500 mL'), s11 heeft dan geen antwoordregel. Gecontroleerd met `standalone.html?vragen=uit` (stills s08 5 s, s11 6 s).
2. s15: denkwolk vervangen door een spraakwolk (`B83_spraakwolk`) met staartje naar de mond van de klasgenoot.
3. s01: Binas als klein icoon in een kaartje van dezelfde maat als 'SOM' (was ± 54 cm naast de leerling).
4. s01: ademwolkjes komen van voren en verdwijnen in de mond; de kleine ademteug en het startpunt van de zoomcirkel liggen bij de mond.
5. s14: rij 1 vanaf t = 0 ('Zoek op via het register'), rij 2 bij 'Kijk', rij 3 bij 'En' (2e treffer, want 'eenheid' bevat 'en'); ± 1–1,5 s eerder.
6. s04: register klapt open bij 'register' (2,8 s) i.p.v. 'lijst'.
7. s11: geen '5' meer in alle blokjes; één blokje rechtsonder uitvergroot met '5 mL'. Eenheden niet meer in hoofdletters: eigen `B83_meta` (metaText zonder hoofdletters) voor maatbeker ('1000 mL'), 'ADEMTEUG 500 mL IN 100 BLOKJES', 'PER 100 mL' (s15), en 'per 100 g' / 'per 100 mL' op etiket en pak.
8. s08: bij 'Tweehonderdvijftig' wordt 'een halve liter' gedimd; 'een kwart liter' staat bij de 250-streep (losse meta 'EEN KWART LITER' weg).
9. s13: 'per 100 g → ook per honderd' (geen gelijkteken met %).
10. s15: glas en chip '250 mL' in de zoomcirkel 22 px naar links.
11. s04 begin: 'NIET VOORAAN' vervangen door de voorste bladzijden (snede) die koraal oplichten en een kruis krijgen.
Gecontroleerd: cuecheck en `tools/cuewho.py`, stills van alle gewijzigde momenten (`test/sheet_b83_r5.png`, `test/b83_uit.png`).
