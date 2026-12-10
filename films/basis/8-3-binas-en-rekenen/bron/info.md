# Binas en rekenen — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/8-3-binas-en-rekenen.html` (audio in `8-3-binas-en-rekenen/audio/`: 12 mp3's) |
| Reeks | Basis biologie, blok 8 Werken als bioloog, bouwsteen 8-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 130 s (12 alinea's, 320 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Schema (Binas, register, gestileerde tabel, maatbeker, honderd blokjes, rekenstappen in goud); kort ingezoomde ademteug |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 8: `gistFles`, `waterbak`, `grafiek`, `tabel`, `binasBoek`, `gistCellen`; kleurtaal teal = verander je / x-as, koraal = meet je / y-as, grijs = gelijk houden) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Adem eens rustig in. Dat is ongeveer een halve liter lucht. Maar hoeve… |
| s03 | Hoofdstuk 1 — Opzoeken in Binas | Gegevens zoek je op in Binas, zegt de docent. Dat is een dik tabellenb… |
| s04 | Hoofdstuk 1 — Opzoeken in Binas | Zoek niet vanaf het begin. Achterin staat het register: een lijst met … |
| s05 | Hoofdstuk 1 — Opzoeken in Binas | In een tabel kijk je eerst naar de kop. Daar staat de eenheid. Hier is… |
| s06 | Hoofdstuk 2 — Rekenen | Eerst de eenheid goed. Een halve liter, hoeveel milliliter is dat? Wat… |
| q07 | vraag | vijfhonderd milliliter · vijftig milliliter · vijfduizend milliliter |
| s08 | Hoofdstuk 2 — Rekenen | Antwoord a. In één liter passen duizend milliliter. Een halve liter is… |
| s09 | Hoofdstuk 2 — Rekenen | Nu de som. Procent betekent: per honderd. Eenentwintig procent is eene… |
| q10 | vraag | eenentwintig milliliter · honderdvijf milliliter · vierhonderdnegenenzeventig milliliter |
| s11 | Hoofdstuk 2 — Rekenen | Antwoord b. Deel eerst door honderd: vijfhonderd gedeeld door honderd … |
| s12 | Hoofdstuk 2 — Rekenen | Eenentwintig procent is dus geen eenentwintig milliliter. Procent zegt… |
| s13 | Hoofdstuk 2 — Rekenen | Op een etiket staat vaak: per honderd gram. Ook dat is per honderd.… |
| s14 | Samenvatting | Zoek op via het register. Kijk naar de eenheid in de kop. En procent i… |
| s15 | Raadsel | Nu een raadsel. Op een pak melk staat: per honderd milliliter vier kom… |

## Vragen

- q07: Een halve liter: hoeveel milliliter is dat? → goed: a. Vijfhonderd milliliter. In één liter passen duizend milliliter; van liter naar milliliter doe je keer duizend. Vijftig of vijfduizend krijg je als je de verkeerde kant op rekent of een nul te veel of te weinig neemt.
- q10: Lucht is voor 21 procent zuurstof. Hoeveel milliliter zuurstof zit er in een ademteug van 500 mL? → goed: b. Honderdvijf milliliter. Procent betekent per honderd: 500 ÷ 100 = 5, en 5 × 21 = 105 mL. Eenentwintig milliliter is fout: procent is geen hoeveelheid, maar een deel van het geheel.

## Begrippen

- **Binas**: Tabellenboek met gegevens en formules voor de bètavakken.
- **register**: Alfabetische lijst achterin Binas; verwijst naar het tabelnummer.
- **eenheid**: Waarin je iets meet, zoals mL, g of °C.
- **procent (%)**: Per honderd.
- **milliliter (mL)**: Een duizendste liter.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=8-3`, met zinsstarters en een modeluitleg (`basis/data/8-3.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b83.js`: eigen tekenfuncties; `src/scenes_b83.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Register en tabel in beeld zijn gestileerd en gemarkeerd als VOORBEELD; tabelnummer 12 is verzonnen (docentdeel zegt het)
- Eenheden in beeld nooit in hoofdletters (eigen B83_meta i.p.v. metaText)
- Vragen uit: B83_antw laat bij state.vragen === uit het antwoordlabel weg
- Wachtlijst uitspraak: Bienas, bé, z in van a tot z, vierhonderdnegenenzeventig, milligram

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 8), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
