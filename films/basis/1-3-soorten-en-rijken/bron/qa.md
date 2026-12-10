# QA 1.3 Ordenen: soorten en rijken (v1.0, 10 dec 2026, helper b13)

## Gedaan
- Script v2, ronde 2 verwerkt: 415 woorden, scriptcheck 0 meldingen, antwoorden b en a. De beeldnotities die midden in een hoofdstuk stonden, zijn naar de kopregel verplaatst. Gesproken tekst ongewijzigd; anders kwamen ze in de stem.
- Inspreken: flow 'Basis 1.3 Ordenen: soorten en rijken' (`JbeLfhkPYTyXdSofmgCq`), 14 takes, elk precies één keer gegenereerd. Samen 1221 credits (zie `stem/gen.json`). Gemasterd naar −16 LUFS, 128 kbps; woordtijden met `silalign.py`. Gesproken tijd 174 s; film met titel, vraag- en hoofdstukkaarten ± 3:20, dus binnen 4:00.
- Uitspraak: blinde Scribe-transcriptie van s05, s08, s15 en s17 (367 credits): alle risicowoorden komen goed terug. Transcripties die direct aan de tts-node hingen, gaven de invoertekst terug en zijn niet blind (zie `uitspraak.md`).
- cuecheck zonder meldingen. Drie kijkrondes met contactsheets (voorlopige tijden, echte tijden, na herstel) en losse stills.

## Hersteld na de kijkrondes
- De titelwaaier lag over titel en ondertitel: verplaatst naar rechtsonder.
- Duitse herder leek op een kangoeroe (hals recht omhoog, kop te hoog): nieuwe verhoudingen met hangende staart en een kop op ± 1,4× schofthoogte. De kop van de chihuahua is lager gezet. Namen staan nu boven de kop.
- Labels SOORTNAAM en GESLACHTSNAAM vielen over elkaar: nu op twee hoogtes.
- De geslachtscirkel (lijsters) stond maar ± 2 s in beeld: komt nu bij 'geslachtsnaam'.
- Antwoordregel van s14 overlapte de kopregel: verplaatst naar de tafel.
- De paddenstoel ging bij 'haalt' over de gist- en broodkaartjes heen: nu een korte boog via de plantenbak.
- Microscoopvak viel over de bakken: lager gemaakt (400 px). Het naamlabel van het pantoffeldiertje viel over de schaalbalk: verplaatst naar boven.
- Kenmerkregels onder de bakken overlapten elkaar: kleiner lettertype.
- De ring DIEREN viel in s09 buiten beeld: verder uitgezoomd, label onder in de ring.

## Na de frisse beeldreview (10 dec 2026)
Stem en script zijn ongewijzigd. Na herbouw cuecheck zonder meldingen; kijkronde op de gewijzigde scènes (s03, s05, s07, s08, s09, s10, s11, s14, s15, s17).
- **s14 (ernstig)**: de paddenstoel zweeft niet meer los. De docent loopt in zijaanzicht naar de tafel en reikt met een gebogen arm (IK, `B13_reik`, pose handdruk met `hand` als doel) naar het kaartje in de plantenbak. De hand pakt het kaartje; het kaartje volgt de hand naar de schimmelbak en wordt daar losgelaten. Daarna loopt ze terug. De leerling wijst met een gebogen arm in plaats van een stijve balk (ook in s11).
- **s09**: de 'andere vogel' is nu een koolmees (gele buik, zwarte kop, witte wang), met de naam op het kaartje.
- **s14**: de ballon 'geen bladgroen!' staat boven het hoofd van de docent op het woord 'bladgroen'. Nieuwe zoomcirkel 'dood blad met schimmeldraden' (bruin blad met nerven, groeiende witte draden), van 'afbreekt' tot 'Stilstaan'. De antwoordregel maakt dan plaats voor het label.
- **s10**: elke bak krijgt naam en kleur op zijn eigen woord (`q.at`).
- **s03**: groter merelpaar en nest. De sorteerregel staat centraal in een bordje, met regel 1 en 2 elk op hun woord.
- **s05/s07**: honden opnieuw getekend als gladde silhouetten. De herder heeft borst, schouder, hak, zadel, rechtopstaande oren, hangende staart en een snuit. De chihuahua heeft een appelkop, grote oren en dijen. Schaal ongewijzigd.
- **s17**: paard en ezel opnieuw getekend (borst, gebogen hals vast aan het hoofd, twee oren, poten met knie en hak, hoeven, manen, staart; de ezel met lange oren, lichte snoet en een staart met kwast). Verhouding 160 : 120 cm blijft.
- **Klein**:
  - Kaartnamen worden kleiner gezet tot ze binnen het kaartje passen (broodschimmel, pantoffeldiertje).
  - Het bordje 'vijf rijken' staat nu rechtsboven, het bordje 'Raadsel' lager op de tafel.
  - De vlaggetjes staan in de hoek van het kaartje.
  - GESLACHTSNAAM en SOORTNAAM staan op 30 px, vet en lichter van kleur.

## Over / twijfels
- **Rustmomenten**: de stem heeft geen stiltes bij schimmels en protisten (één take per alinea, niet opnieuw ingesproken). Komen die er toch, dan alleen in de speler of de montage.
- **Zanglijster (Turdus philomelos) en koperwiek (Turdus iliacus)** als voorbeeld van een geslacht (s08/s09, en in het docentdeel): niet in `bronnen.md`. Twee bronnen toevoegen, of alleen 'lijsters' tonen.
- **Koolmees (Parus major)** in s09 staat nog niet in `bronnen.md`; het is alleen beeld.
- **Docent in s14** staat tijdens het pakken en dragen vóór de tafel en dekt dan even de schimmelbak en de bacteriënbak af (± 2–8 s).
- **Kaartjes zijn pictogrammen**, niet op schaal ten opzichte van elkaar. Waar organismen naast elkaar staan (honden met de leerling, microscoopvak, paard met ezel), is de schaal wel klopt.
- Checkvraag 2 (wetenschappelijke naam) is vrij makkelijk.
- **Spelerscripts** (spelerfix, antwoordtekst, kortantwoord `--check`) en de controle van Vragen uit in de speler zijn niet gedraaid. Dat doet de hoofdsessie. De antwoordregels in beeld zijn geschreven als 'antwoord x: inhoud'.
- `teken_basis.js` is niet aangepast. Mogelijk herbruikbaar voor `teken_basis.js`: `B13_kaart`, `B13_bak`/`B13_tafel` (rijkenkaart), `B13_merel`, `B13_hond`, `B13_paardEzel`, `B13_pantoffel`, `B13_paddenstoel`, `B13_gist`, `B13_brood`, `B13_schimmeldraden`.
