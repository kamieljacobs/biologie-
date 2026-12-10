# Voedselketens, -webben en kringlopen — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/7-2-voedselketens-en-kringlopen.html` (audio in `7-2-voedselketens-en-kringlopen/audio/`: 15 mp3's) |
| Reeks | Basis biologie, blok 7 Samenleven, bouwsteen 7-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 170 s (15 alinea's, 428 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Macro voor de poel en het netje, Schema voor voedselketen, voedselweb en kringloop (pijl van gegeten naar eter). |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Herfst. De klas hangt een netje met tien bladeren in de poel. In de le… |
| s03 | Hoofdstuk 1 — Wie eet wie? | Bij de poel kijk je: wie eet hier wie?… |
| s04 | Hoofdstuk 1 — Wie eet wie? | Algen op een waterplant. Een kikkervisje knabbelt ze weg. Een waterkev… |
| s05 | Hoofdstuk 1 — Wie eet wie? | Algen maken zelf glucose, met licht. Net als planten. Wie zijn eigen v… |
| s06 | Hoofdstuk 1 — Wie eet wie? | Zet ze op een rij. Tussen elk tweetal komt een pijl. De regel: de pijl… |
| s07 | Hoofdstuk 1 — Wie eet wie? | Maar de waterkever eet ook muggenlarven. De reiger eet ook vissen en k… |
| s08 | Hoofdstuk 1 — Wie eet wie? | Stel: alle kikkervisjes verdwijnen uit de poel. Wat gebeurt er met de … |
| q09 | vraag | Minder algen, want ze missen dan hun voedsel. · Meer algen, want ze worden minder vaak gegeten. · Niets, want alleen de kikkervisjes zijn dan weg. |
| s10 | Hoofdstuk 1 — Wie eet wie? | Antwoord b. De pijl gaat van de alg naar het kikkervisje. Het kikkervi… |
| s11 | Hoofdstuk 2 — Wat zit er nog in het netje? | De docent biologie leegt het netje in een witte bak. Ze wijst naar de … |
| q12 | vraag | Kleine diertjes, bacteriën en schimmels aten het op. · Het is vanzelf weggerot, daar is niets voor nodig. · De waterplanten hebben het opgezogen als voedsel. |
| s13 | Hoofdstuk 2 — Wat zit er nog in het netje? | Antwoord a. Blad rot niet vanzelf weg. Kleine diertjes knippen het in … |
| s14 | Hoofdstuk 2 — Wat zit er nog in het netje? | Er blijven mineralen en koolstofdioxide over. Algen en waterplanten ne… |
| s15 | Hoofdstuk 2 — Wat zit er nog in het netje? | Volg de stoffen maar. Van plant naar dier. Naar reducent. En weer teru… |
| s16 | Hoofdstuk 2 — Wat zit er nog in het netje? | Energie gaat niet rond. Bij elke stap gaat veel energie verloren als w… |
| s17 | Samenvatting | Producenten maken voedsel met licht. Consumenten eten andere organisme… |
| s18 | Raadsel | Nu een raadsel. Je maakt een glazen bol met water en leven erin. Je sl… |

## Vragen

- q09: Stel: alle kikkervisjes verdwijnen uit de poel. Wat gebeurt er met de algen? → goed: b. b. De pijl gaat van de alg naar het kikkervisje: het kikkervisje eet de alg, niet andersom. Zonder kikkervisjes worden de algen minder gegeten. En de waterkever eet dan vaker muggenlarven: één soort minder verandert meer dan die ene soort.
- q12: Tien bladeren gingen het netje in. Waar is de rest gebleven? → goed: a. a. Blad rot niet vanzelf weg. Kleine diertjes knippen het in stukjes, bacteriën en schimmels (reducenten) breken de resten verder af tot mineralen en koolstofdioxide. Planten eten geen blad: hun voedsel maken ze zelf, met licht.

## Begrippen

- **producent**: Organisme dat zijn eigen voedsel maakt met licht (planten, algen).
- **consument**: Organisme dat andere organismen eet.
- **reducent**: Organisme dat dode resten afbreekt tot mineralen (bacteriën, schimmels).
- **voedselketen**: Rij organismen waarbij elke soort de vorige eet.
- **voedselweb**: Alle voedselketens op een plek, die door elkaar lopen.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=7-2`, met zinsstarters en een modeluitleg (`basis/data/7-2.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b72.js`: eigen tekenfuncties; `src/scenes_b72.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Vragen uit s11: vraag-alinea eindigt zonder aanhalingsteken zodat de knip bij Waar begint
- Reiger prikt kever: één bron niveau A (bronnen.md #7)
- Uitspraak: wachtlijst in uitspraak.md

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 7), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
