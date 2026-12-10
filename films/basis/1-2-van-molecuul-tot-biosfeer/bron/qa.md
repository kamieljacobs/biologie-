# QA 1.2 Van molecuul tot biosfeer (v1.0, 10 dec 2026)

## Gebouwd
- `segments.json` uit `script_v2.md` (16 gesproken alinea's, 2 vragen, 397 woorden); `film.py` → `film.json`; `sections.html` (3 checkvragen in onderbouwstijl, docentdeel met raadselregel); `teken_b12.js` (eigen tekeningen, voorvoegsel `b12_`); `scenes_b12.js`.
- Inspreken: flow 'Basis 1.2 Van molecuul tot biosfeer' (`L2K2lNy0efko9FFtEyPk`), 16 takes, één per alinea, Roos, eleven_v4, generations_count 1, nergens opnieuw. 1120 credits (stem); 8 transcripties 0 credits. Gemasterd naar −16 LUFS / 128 kbps in `film/1-2-van-molecuul-tot-biosfeer/audio/`, woordtijden met `silalign.py`, `stem/sessions.json`, `stem/gen.json`, `stem/gen_ids.txt`.
- Duur: 162 s gesproken (± 2:42); met titel, hoofdstukkaarten en twee vraagkaarten ± 3 min. Dat ligt onder de 3–4 min uit de brief, omdat Roos snel spreekt (± 2,5 woorden per seconde), niet door de tekst (397 woorden, binnen 330–450).
- `cuecheck.py`: geen meldingen.

## Kijkrondes (contactsheet + losse stills, C10-checklist)
Ronde 1 (contact, 55 stills):
- s03: de zoomcirkel was leeg: `wander()` geeft {x, y} en geen array terug → hersteld.
- s04: 'cel' en de toelichting stonden over de cel → naam rechts naast de cirkel.
- s09: bloedvaten op het lichaam te dun → dikker.
- s11: de leerling stond er twee keer (los + in de rij) → één keer; de anderen faden nu snel in (0,3 s), zodat er geen halfdoorzichtige mensen zijn.
- s16: 'ecosysteem' overlapte met de antwoordregel → lager gezet.
- s17: 'biosfeer' overlapte met de bovenkant van de aarde → aarde lager en kleiner.
Ronde 2 (contact, 55 stills):
- s04: de toelichting bij 'cel' werd afgesneden door het ladderpaneel → zoomcirkels in H1 naar links (x 640) en kortere toelichtingen ('kleinste levende stukje', 'lijken op elkaar').
- s03: label 'water' stond op het grote molecuul → hoger.
- s19: 'HART' en 'LOSSE HARTSPIERCELLEN' stonden al zonder tekening in beeld, en het beeld was 4 s leeg → labels faden met hun tekening in, het schaaltje komt bij 'laboratorium'.
Ronde 3 (losse stills s03, s11, s19): in orde.

Gecontroleerd en in orde: beeld past bij de ondertitel; geen labels over tekening of rand; niets onder y 880 behalve de ondertitels; beeld gevuld op t = 0; organellen liggen binnen het membraan van de hartspiercel; hart op zijn echte plek (iets links van het midden van het lichaam, op de borst, niet over het gezicht); bloedvaten lopen tot de hals, niet over het gezicht; geen grijze poppetjes (alleen castpersonages); geen namen in beeld; vragen-uit: geen 'antwoord a' zonder inhoud (antwoordregels 'antwoord a: …' / 'antwoord c: …'); het slot blijft staan en zegt het antwoord niet voor (geen pijlen, geen labels, geen animatie van samentrekken; ook het hartspierweefsel in s07 staat stil).

## Ronde na de frisse beeldreview (10 dec 2026; stem en script ongewijzigd)
- film.py: `minis.Raadsel` → 'Waarom lukt in je hart wat losse hartspiercellen niet lukt?', `endHaak` → 'waarom pompen hartspiercellen in je hart wel bloed rond, en los in een schaaltje niet?' (geen 'samen' meer).
- s04: 'hartspiercel' verdwijnt bij 'Erin'; 'organellen' staat onder de cel in de cirkel; organellen groter, licht met donkere rand.
- s08: hart anatomischer (vooraanzicht: rechterboezem links, punt rechtsonder, aortaboog met drie aftakkingen, longslagader, kranslijn) in plaats van valentijnsvorm; pulseren = licht knijpen (k = 1 − puls), de weefselcirkels kloppen niet mee; bloeddruppels volgen de aortaboog en de holle ader (hoogste punt ± y 200, niet door label of kop); 'orgaan' links naast het hart.
- s08 → s09: geen harde knip meer: in s09 begint het hart groot op dezelfde plek en krimpt in ± 1 s naar zijn plek in de borst; het lichaam fadet er in 0,3 s omheen.
- s09: 'hart' direct naast het hart op de borst, 'bloedvaten' naast het vat in de rechterarm.
- s17 (en de aarde in de kaartapp van s01): de echte wereldbol `aarde()` uit de oude film Van molecuul tot biosfeer (`films/cellen/van-molecuul-tot-biosfeer/bron/src/leen_vmb.js`, letterlijk overgenomen in `b12/aarde_leen.js`; daarvoor `git sparse-checkout add` op die bronmap in de repo, verder niets gewijzigd). Labels op hun gebied met dezelfde projectie: steden op Europa, woestijnen op de Sahara, bossen op het Kongobekken, zeeën op de Atlantische Oceaan; groene rand voor de biosfeer; label 'biosfeer' rechtsboven naast de bol. Eigen `b12_aarde` verwijderd.
- s16: kaartje 'zonder vijver' linksboven (onder de antwoordregel), niet meer over de zon; 'ecosysteem' iets naar rechts.
- s05 en s14: 'WAT DENK JE?' op y 130 (s05 rechts naast de zoomcirkel, zodat hij niet over de cirkel valt).
- s01: de docent wijst de hele scène met de verrekijker naar de eenden. s18: de leerling springt bij 'Jij' van links naar rechts over de plas (boog van ± 0,9 s) en landt aan de overkant.
- Bouw: `aarde_leen.js` staat in de cat-regel vóór `teken_b12.js`. cuecheck zonder meldingen; kijkronde op s01, s04, s05, s08, s09, s14, s16, s17, s18: in orde.

## Wat over is / twijfels
- **Aarde**: opgelost, zie hierboven (`aarde_leen.js`). De hoofdsessie zet `aarde()` bij het samenvoegen eventueel in `teken_basis.js` in plaats van een tweede kopie.
- **Grutto**: niet gebruikt (script B: jij, de stad en het park); `lib_bio.js` stond ook niet in de checkout.
- **s08**: het hart knijpt licht als geheel bij 'pompt' (volgens de review mag dat); de weefselcirkels staan stil.
- **Kaartapp (s01)**: eenvoudige kaart (land, stad, straat, daken), geen echte kaart van Nederland.
- **Docent**: alleen een beeldbeurt (wijst met de verrekijker in s01 en s13), geen eigen tekst.
- **Tijden**: woordtijden uit `silalign.py` (stiltes), niet uit Scribe; cues op woorden kunnen enkele tienden afwijken.
- **teken_basis.js**: niet aangepast. Herbruikbaar voor `teken_basis.js`: `b12_ladder`, `b12_water`, `b12_hartspiercel`, `b12_hart`, `b12_hond`, `b12_eend`, `b12_park`.
