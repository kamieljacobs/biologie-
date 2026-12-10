# QA 5.2 Bloed, hart en longen (v1.0, 10 dec 2026)

## Gecontroleerd
- **Script**: `script_v2.md` definitief na ronde 2 (reparaties verwerkt), 446 woorden, scriptcheck 0 meldingen, antwoordletters c, b. Bronnen: `bronnen.md` (13 ✓, 5 ≈); er kwamen geen beweringen bij of weg ('achter je borstbeen' staat nu alleen in beeld).
- **Stem**: 17 takes, één per alinea, Roos eleven_v4, flow `PKS5WT1nG8pLso83i0fq`, 1265 credits (spraak) + 380 credits (6 blinde transcripties). Gemasterd naar −16 LUFS (128 kbps). Woordtijden met `silalign.py` (alle leestekens gekoppeld). Spraak 177 s.
- **Cues**: `cuecheck.py` zonder meldingen (let op: 'aders' matcht ook 'slagaders'; daarom 'aders',2 in s04 en 'erheen' in s19).
- **Kijkronde 1** (voorlopige tijden, contactsheet 59 stills): gerepareerd: pols op het bord stak buiten het bord (nu geclipt, kleiner); gas-tags in s06 over het hoofd van het lichaam (nu naast de zoomcirkel); label 'haarvat' en 'ader' liepen over de rand van de zoomcirkel (meta korter, verder naar rechts); 'MIDDEN' over het gezicht (eerst verplaatst, daarna weggehaald, de stippellijn blijft); vuist stond op hoofdhoogte (nu naast het hart); s16: labels en de meta-regel overlapten, wolken kleiner, stikstofstipjes rustiger; s19: labels raakten het hart (verder weg), label 'rode bloedcel' nu als chip naast de ring; s20: 'Andes' botste met de serieregel (nu in de kaart).
- **Kijkronde 2** (echte tijden, contactsheet + losse stills s05, s06, s10, s19): zoomcirkels s05/s06 iets naar links zodat labels binnen beeld blijven; in s05 zat de gouden ring om een lege plek (nu staat er een cel in de ring).
- **Vragen uit** (`state.vragen='uit'`, stills s07, s09, s14, s16): het antwoordlabel toont alleen de inhoud ('donkerrood', 'nog veel zuurstof, meer koolstofdioxide'), geen 'antwoord c/b'; de ondertitel slaat 'Antwoord C.' over; s07 en s14 tonen niets dat het antwoord geeft (s07: alleen de pols, geen rood of donkerrood; s14: longblaasje zonder stipjes of pijlen). De gevolgde cel blijft rood tot na 'Antwoord c' (reparatie ronde 2).
- **Raadsel**: één kaart, geen rode bloedcellen, geen pijlen, geen vergelijkingsbeeld met de film; blijft staan tot het eind.
- **Maten**: leerling 1,65 m; hart ± 12 cm met vuist op dezelfde schaal (s10); fiets ± 1,1 × de lengte van de berijder; longblaasje ± 0,25 mm, rode bloedcel ± 7,5 µm, haarvat ± 8 µm als metatekst bij de zoomcirkels; schaal per scène als commentaar in `scenes_b52.js`.
- **Uitspraak**: blinde Scribe-transcriptie van s06, s09, s12, s13, s16, s20: alles terug zoals bedoeld (zie `uitspraak.md`); klemtoon (middenrif, Andes) en de letter B blijven op de wachtlijst.

## Eigen tekeningen (niet in teken_basis.js gewijzigd)
In `teken_b52.js`: fiets + fietser (fiets overgenomen uit Zenuwstelsel 6; de berijder met de vrije beenstand van het castboek, been1/been2 via IK naar de trappers, armen via `_ik` naar het stuur), heuvel, bord, pols in close-up, ader onder de huid, haarvat in een beenspier, ademwolk per 100 deeltjes, vuist, Andes-dorp met lama's, polderkaartje. Kandidaten voor de reeksbibliotheek: de fietser en het haarvat in de spier.

## Wat over is
- De berijder heeft geen eigen 'fiets'-pose in het castboek; de benen komen bij de trappers, maar een frisse beeldreview mag de knie- en voetstand op een paar frames nakijken.
- LEVENSLOOP.md (personages) niet bijgewerkt: dat is in de repo, doet de hoofdsessie (Noor fietst, Yasmin en Bilal als figuranten in een Andes-dorp).
- Frisse beeldreview en `spelerfix.py`/`antwoordtekst.py`/`kortantwoord.py --check` in de repo: hoofdsessie.

## Frisse beeldreview ronde 1 (`review1.md`, 11 punten) — herstel 10 dec 2026
Niets opnieuw ingesproken. Herbouwd, cuecheck zonder meldingen, volledige contactsheet en losse stills nagekeken, Vragen uit opnieuw getest (s07, s09, s14, s16: geen 'antwoord'-tekst, niets dat het antwoord geeft).
1. s10 label 'hart' staat nu direct rechts naast het hart (in beeld), niet meer naast de arm. ✓
2. s04: los hart-icoon en label weg; de pijlen 'slagader · van het hart af' (omlaag) en 'ader · naar het hart toe' (omhoog) staan langs het lichaam van borst naar been, naast de oplichtende vaten. Het lichaam staat iets meer naar rechts (cx 600, ook in s05–s07). ✓
3. s03: de docent voelt met twee vingers haar eigen pols (zijaanzicht, armen via IK; nieuwe `b52PolsVoelen` in teken_b52.js), de leerling doet het vanaf 'Elke' na; gouden tikjes bij beide polsen; de getekende pols op het bord is weg; het bord toont 'Hartslag · twee vingers op je pols' vanaf t=0 en 'in rust · ongeveer 70 per minuut' pas op 'zeventig'. ✓
4. Fietser (s01, s18): zelfde kleding als in de klas (schooltrui), meer voorover (romp 36° t.o.v. verticaal, ± 29° na de helling), heup hoger zodat zadelneus zichtbaar is. Gedeeltelijk: het 'paneel' op de rug was de rug van het shirt in zijaanzicht met voorover; met de trui leest het minder als cape, maar het blijft de vorm van de castboek-zijaanzicht. Graag bij de volgende review nog eens bekijken.
5. s20: kaart, personen en lama's direct dekkend. ✓
6. Eenheden met text() (B52_maat): '± 12 cm' (s10), '± 0,25 mm' (s12), schaalregels s05/s06. ✓
7. s10: wijslijn bij 'punt' weg; gouden stip op de hartpunt met het label er direct naast. ✓
8. s12: lichaam met oplichtende longen + zoomcirkel; chips 'zuurstof erin' / 'koolstofdioxide eruit' naast de cirkel; 'haarvat · vergroot' buiten de rand; de gevolgde cel (gouden ring) loopt door het haarvat en kleurt daar van donkerrood naar rood. ✓
9. s17: label linkerhelft 60 px verder naar rechts, vrij van het hart. ✓
10. s16: de overige luchtdeeltjes zijn nu alleen omlijnde lichtblauwgrijze rondjes (geen grijze vulling meer). ✓
11. Schaalregel s05/s06 komt nu met de zoomcirkel; klein vooraanzicht-icoon bij 'rechterhelft' (s10, hart als stip links in beeld); s12 en s14 tonen de longen in het lichaam, s13 heeft een klein lichaam met de longen ernaast; kleding één dag gelijk (punt 4). ✓
