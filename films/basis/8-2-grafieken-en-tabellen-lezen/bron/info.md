# Grafieken en tabellen lezen — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/8-2-grafieken-en-tabellen-lezen.html` (audio in `8-2-grafieken-en-tabellen-lezen/audio/`: 13 mp3's) |
| Reeks | Basis biologie, blok 8 Werken als bioloog, bouwsteen 8-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 138 s (13 alinea's, 369 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Schema (schrift van de leerling met tabel, assenstelsel, staafdiagram; kleurtaal teal/koraal, goud = aflezen) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 8: `gistFles`, `waterbak`, `grafiek`, `tabel`, `binasBoek`, `gistCellen`; kleurtaal teal = verander je / x-as, koraal = meet je / y-as, grijs = gelijk houden) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Vijf getallen in een schrift. Zie je meteen wat er gebeurt? En nu? Een… |
| s03 | Hoofdstuk 1 — De tabel | De gistproef is klaar. De leerling heeft de ballonnen gemeten. Ze zet … |
| s04 | Hoofdstuk 1 — De tabel | Elke kolom heeft een kop. Links staat wat ze veranderde: de temperatuu… |
| s05 | Hoofdstuk 1 — De tabel | Lees de tabel. Bij dertig graden is de ballon tweeëntwintig centimeter… |
| s06 | Hoofdstuk 2 — Aflezen | Maak er een grafiek van, zegt de docent. Op welke as komt de temperatu… |
| q07 | vraag | Op de y-as, de staande as · Op de x-as, de liggende as · Dat mag je zelf kiezen |
| s08 | Hoofdstuk 2 — Aflezen | Antwoord b. Wat je verandert, komt op de x-as. Wat je meet, op de y-as… |
| s09 | Hoofdstuk 2 — Aflezen | De temperatuur loopt door, dus ze verbindt de punten met een lijn. Ze … |
| q10 | vraag | Ongeveer tweeëntwintig centimeter · Ongeveer zestien centimeter · Ongeveer negentien centimeter |
| s11 | Hoofdstuk 2 — Aflezen | Antwoord c. In de tabel staat geen rij voor vijfendertig. In de grafie… |
| s12 | Hoofdstuk 3 — Wat doet de lijn? | Beschrijf ook wat de lijn doet. Eerst stijgt hij. Bij dertig graden li… |
| s13 | Hoofdstuk 3 — Wat doet de lijn? | Vergelijk je drie soorten gist? Dat zijn losse groepen, er zit niets t… |
| s14 | Hoofdstuk 3 — Wat doet de lijn? | Op de volgende bladzijde staat nog een grafiek. Het is de ballon bij d… |
| s15 | Samenvatting | De tabel voor precieze getallen, de grafiek voor het patroon. Wat je v… |
| s16 | Raadsel | Nu een raadsel. Deze grafiek laat de hartslag zien van een leerling ti… |

## Vragen

- q07: De leerling maakt een grafiek van haar metingen. Op welke as komt de temperatuur? → goed: b. Op de x-as, de liggende as. De temperatuur heeft ze zelf veranderd. Wat je verandert, komt op de x-as; wat je meet (de hoogte van de ballon), komt op de y-as.
- q10: Ze heeft bij 35 °C niet gemeten. Hoe groot was de ballon daar ongeveer? → goed: c. Ongeveer negentien centimeter. Ga vanaf 35 °C recht omhoog naar de lijn en dan opzij naar de y-as. Je kunt ook tussen twee meetpunten aflezen, niet alleen bij de punten zelf.

## Begrippen

- **tabel**: Rijen en kolommen met meetwaarden; elke kolom heeft een kop met de eenheid.
- **x-as**: De horizontale (liggende) as; daar zet je wat je verandert.
- **y-as**: De verticale (staande) as; daar zet je wat je meet.
- **lijngrafiek**: Meetpunten met een lijn ertussen; voor getallen die doorlopen, zoals temperatuur of tijd.
- **staafdiagram**: Losse staven; voor groepen die niet doorlopen, zoals soorten gist.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=8-2`, met zinsstarters en een modeluitleg (`basis/data/8-2.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b82.js`: eigen tekenfuncties; `src/scenes_b82.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Meetgrootheid = hoogte van de ballon boven de hals (was eerst omtrek; s04/s05 opnieuw ingesproken, oude takes als _vervallen in stem/gen.json)
- Gistmetingen en de drie gistsoorten in het staafdiagram zijn voorbeeldwaarden (docentdeel zegt het)
- Vragen uit: het antwoordlabel toont bij state.vragen === uit alleen de inhoud
- Raadsel: de vlakke lijn heeft geen label; ophaalvragen en kaarten vragen bewust niet naar de vlakke lijn
- Wachtlijst uitspraak: iks-as, ei-as, staafdiagram, Celsius

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 8), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
