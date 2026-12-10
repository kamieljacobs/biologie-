# QA 6.2 Celdeling en voortplanting (10 dec 2026)

## Gecontroleerd
- Script: `script_v2.md` definitief na ronde 2 (K 63 – L 58, duidelijk), reparaties uit `werk/blind2/oordeel.md` verwerkt; scriptcheck 0 meldingen, 399 woorden.
- Audio: 17 takes, elk precies één generatie (geen herhaling), gemasterd naar −16 LUFS / 128 kbps; woordtijden met `silalign.py`; `stem/sessions.json`, `stem/gen.json` (1155 credits).
- `cuecheck.py`: geen meldingen. Bouwen: `maak.sh` (let op: concat bevat ook `bibliotheek/dieren/lib_dieren.js` voor paard, ezel en muilezel, vóór `teken_b62.js`).
- Kijkronde 1 (contactsheet, 58 stills): fouten gevonden en hersteld, zie hieronder.
- Kijkronde 2 (contactsheet + gerichte stills s01, s03, s10, s11, s15, s17, s18): alles in orde op de restpunten na.
- Vragen uit: Playwright met `state.vragen='uit'` bij s06 en s14: antwoordregel zonder 'antwoord b/c'; geen pageerrors.
- Tijdens de vragen (s04, s12): geen getal, pijl of uitkomst in beeld.
- Raadsel (s20): alleen 64/62/63 bij de dieren, geen sommen of halveringen; kaart blijft staan.
- Uitspraak: Scribe op s06, s07, s16, s17, s20: alles herkend (zie `uitspraak.md`).

## Hersteld na kijkronde 1
- s01: camera kaderde vooral de leerling; nu gericht op de deurpost, leerling verder naar links en wijzend tijdens het nieuwe streepje (de hand-op-de-post-pose werkte niet). Label 'schaafwond' stond over de benen van de leerling: nu rechts van de knie, in de deuropening.
- s03: label 'cellen ± 15 µm' overlapte het onderschrift van de zoomcirkel: nu links van de cirkel.
- s10: 'herstellen' stond over de kop 'gewone celdeling': nu onder de cirkel.
- s11: 'geslachtscellen' en het eicel-label raakten elkaar: uit elkaar gezet.
- s15: '= 92' stond los van '46 + 46'; rood kruis staat nu over de sommen.
- s17: teller '23 + 23' liep in elkaar: ruimer gezet.
- s14/s18 (inhoud): de mix-blokjes zeiden eerst 'blauw = van opa, geel = van oma' in een eicel; dat is verwarrend en voor het kind onjuist. Nu: per kind een blauwe rij (van vader) en een gele rij (van moeder) met licht/donker per blokje = welke van het paar; in de eicellen alleen zandgeel licht/donker.

## Wat over is (twijfels)
- s01: het script zegt 'camera zakt langs de oude streepjes naar het nieuwe'; omdat oude streepjes lager zitten, schuift de camera omhoog naar het nieuwe streepje. Het boek op het hoofd uit script A is niet getekend (stem noemt het niet).
- De script-pauzes (± 2 s na 'dan trekt de cel …', ± 1 s vóór '23 plus 23') zitten niet als stilte in de takes; het beeld laat de deling tussen s07 en s08 doorlopen, en in s17 zit ± 0,8 s tussen 'samen' en 'Drieëntwintig'.
- s18: de mix-rijen (23 blokjes) zijn klein; op een telefoon nauwelijks leesbaar.
- s11: de zaadcel is op echte verhouding met de eicel (± 150 px lang, kop 15 px) en dus klein.
- Het 23e paar is in de celkern een gewoon paar (geen X/Y), volgens de reeksbrief.
- `lib_dieren.js` (± 1,2 MB) maakt de film-HTML ± 1,9 MB.

## Frisse beeldreview ronde 1 (`review1.md`, 10 punten) — alle hersteld, niets opnieuw ingesproken
1. s16: de 4 geslachtscellen uit het schema hadden 2 × dezelfde mix onder 'elk anders'. Nu bij 'Daarom': een rij met de vier mogelijke geslachtscellen bij 2 paren (lang en kort chromosoom, elk van vader of moeder), tekst 'vier mogelijke geslachtscellen bij 2 paren'.
2. s17: bevruchting met 2 chromosomen per kern (gelijk aan de geslachtscellen in s16), label 'voorbeeld: 2 chromosomen per kern' bovenaan.
3. s20: paard, ezel en muilezel vanaf t = 0 dekkend; alleen getalkaartje en naam komen op het woord.
4. s10: broertje en zoomcirkel vanaf t = 0 dekkend; alleen de labels 'groeien'/'herstellen' op het woord.
5. s11: '± 0,1 mm' met text() (kleine letters), los onder 'eicel · van moeder'.
6. s06: begint meteen groot (4 cellen links, één grote cel rechts); 'één cel' verdwijnt bij 'deelt', 'twee cellen' komt pas na de deling op dezelfde plek.
7. s18: de mix-rijen staan boven het eigen personage, met de legenda 'blauw = van vader · geel = van moeder · licht of donker = welke van het paar'.
8. s01: wijder begin (zoom 1,5 in plaats van 2,1), geen zwevende arm meer; een potlood tekent het nieuwe streepje.
9. s09 (en s17 'heel vaak'): 4 cellen als 2 × 2, 8 als 4 × 2; de uitzoom is zichtbaar (1,6 → 0,62); cellen en tellers verschijnen 0,2 s vóór het woord.
10. s16: 'Welke van de twee? Toeval.' als gouden tekst (44 px), staat tot 0,6 s na 'Daarom'; s17: 'bevruchte eicel' 22 px lager, los van de rand.

Na het herstel: herbouwd, cuecheck schoon, contactsheet (58 stills) en gerichte stills nagekeken; Vragen uit opnieuw getest (s06, s14): geen 'antwoord b/c', geen pageerrors.

## Opnieuw bouwen
Alles staat in de werkmap: `bash maak.sh` (concat: engine-header, brein/teken/extra, `engine/teken_basis.js`, `lib_dieren.js` (kopie van `bibliotheek/dieren/lib_dieren.js`), `teken_b62.js`, `scenes_b62.js`), daarna film.py → build_data.py → build.py. Audio in `audio/` en `film/…/audio/`, woordtijden in `words/`, `segments.json`, `uitspraak_film.json`.
