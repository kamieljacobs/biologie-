# QA 1.1 Kenmerken van leven (helper, 10 dec 2026)

**Stand**: gebouwd met echte takes. Film `film/1-1-kenmerken-van-leven.html` (+ `standalone.html`, audio in `film/1-1-kenmerken-van-leven/audio/`). Duur ± 3:42 (222 s, waarvan 184 s gesproken), 16 takes, 1225 credits (ElevenLabs, eleven_v4). Transcripties (4×) 0 credits.

## Gecontroleerd
- scriptcheck op script_v2: 426 woorden, cold open 26, antwoorden b en c, 0 meldingen.
- make_segments → 16 spraaksegmenten, 2 vragen; voice-vervangingen 'Antwoord bé.' en 'Antwoord cee.'.
- silalign: alle 16 takes uitgelijnd (leestekens gekoppeld); build_data zonder fouten (geen voorlopige tijden meer).
- cuecheck: geen ontbrekende cuewoorden.
- Drie kijkrondes op de contactsheet (55 stills) plus gerichte stills, met de C10-checklist (beeld = ondertitel, groottes, labels naast het onderdeel, niets over de rand, beeld gevuld op t=0).
- Vragen uit: de alinea's na de vragen (s11, s15) leunen niet op de vraag; 'antwoord b: …' en 'antwoord c: …' gaan via `regel`, dus antwoordtekst.py haalt ze weg; 'WAT DENK JE?' en de knipperende vakjes staan alleen in het deel dat de speler bij Vragen uit wegknipt (vraagzin tot het einde van s09 en s13). **Nog te draaien door de hoofdsessie**: spelerfix.py --check, antwoordtekst.py --check, kortantwoord.py --check na het inpakken.
- Raadsel (s19): letterlijk, geen antwoord in beeld, geen beslisbord of labels; vuur komt nergens anders voor.
- Uitspraak: blinde Scribe-transcriptie van s03, s05, s11, s15: alles goed terug (zie uitspraak.md).

## Hersteld tijdens de kijkrondes
- Titelbeeld: plant en pictogrammen overlapten de titel → naar rechts en kleiner.
- Grutto keek het kader uit (snavel buiten de rand) → kijkt nu naar links, het midden in; zoomcirkel naar de cellen start bij het lijf.
- Maatstrepen botsten met de sokkel en kaderlabels → maatstreep rechtsboven in elk kader; 'HOUTEN TAFEL' → 'TAFEL'.
- Schoenen van de leerling staken onder het aanrecht uit → voeten hoger.
- Kristal in de zoomcirkel te klein → groter; worteltje van het zaadje te dik en buiten het kader → dunner en korter.
- Zon in het plantkader over de maatstreep → lager; '!' van de grutto over de snavel → verplaatst.
- 'WAT DENK JE?' over de kadertitel → onder het kader; zoomcirkels in s04 lager zodat 'cellen' niet over de rand valt; label 'organisme' in s17 niet meer over het hoofd.
- Raadselkaart: de vraagregel staat nu vanaf 'Vuur' in beeld (eerst was de kaart 13 s leeg).

## Wat over is (twijfels voor de hoofdsessie / Kamiel)
- Outfit `basis` voor Noor bestaat niet in lib_cast.js; ik heb haar standaardoutfit ('school', gele trui) gebruikt.
- De dierlijke cellen in de grutto-zoomcirkel (s04) zijn `dierlijkeCel` zonder mitochondriën, klein getekend; ok als symbool, maar niet erg gedetailleerd.
- Grutto, hond, kuiken, ei, robotstofzuiger, glas, tafel, steen, kampvuur, keukenkast, zakje en het tuinkersplantje zijn nieuwe tekeningen in `teken_b11.js` (voorvoegsel b11_); kandidaten voor teken_basis.js: `b11_plant`, `b11_zaadje`, `b11_picto` (de zes vaste kenmerkpictogrammen, ook voor opdrachten/blokkaart), `b11_bord`.
- Het ei → kuiken → vogel-rijtje in s06 staat bewust niet op schaal (symbolisch, zonder maatstreep).
- Pictogrammen in de bakken zijn symbolen, niet op schaal.
- Beslismomenten ('Beslis zelf') hebben geen echte stilte in de take; de vakjes knipperen tijdens die woorden.
- teken_basis.js en de engine zijn niet aangepast.
- LEVENSLOOP.md (personages): regel toevoegen door de hoofdsessie (Noor en Visser in Basis 1.1).

## Ronde na de frisse beeldreview (10 dec 2026; stem en script ongewijzigd)
Hersteld: s07 grutto loopt een paar stappen, vliegt kort op binnen het kader (geclipt) en landt, draait dan de kop; chips met vinkje op 'vliegt', 'loopt', 'kop' · s05 pikt de worm op bij 'eet', borst zet uit met luchtpijltje bij 'ademt', poepje valt bij 'poept'; cirkelschema kleiner, 'AFVALSTOFFEN ERUIT' los van de kaderrand · s06 echte gruttokuikens (bruingrijs gevlekt dons, lange poten, rechte snavel, ± 9 cm op kaderschaal) · s16 eigen kader BOOM (maatstreep 5 m) met echte boom, label 'boom', stam → plank → tafel; geen lollypop meer · s03 leeg beslisbord vanaf het begin, pictogrammen pas in s04 (kort overzicht bij 'zes'), label 'organisme / een levend wezen' op een dekkend vlak · s18 ring gecentreerd en groter met titel erboven · s08 zon verschijnt op 'draait', blaadjes buigen zichtbaar, groter peultje met twee zaadjes + label 'peultje met zaadjes' · klein: s04 zoomcirkels los van elkaar, 'VERGROOT' één keer, maatstreep 50 µm in de bladcirkel; tegels 'GROEI EN / ONTWIKKELING' en 'REAGEREN OP / PRIKKELS' op twee regels (ook in H2); s01 'DRIE DAGEN LATER' lager, los van de zoomcirkel.
Gecontroleerd: node --check, build, cuecheck schoon, gerichte stills (2 rondes) + volledige contactsheet.
Nog over: de luchtpijl bij 'ademt' is klein; het peultje blijft klein op plantschaal (± 5 mm), vandaar het label.
