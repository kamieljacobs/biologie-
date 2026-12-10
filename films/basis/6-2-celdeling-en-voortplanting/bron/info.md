# Celdeling en voortplanting — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/6-2-celdeling-en-voortplanting.html` (audio in `6-2-celdeling-en-voortplanting/audio/`: 17 mp3's) |
| Reeks | Basis biologie, blok 6 Doorgeven, bouwsteen 6-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 168 s (17 alinea's, 399 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Schema (celdeling, reductiedeling, bevruchting) + Macro kort (deurpost, familie, paard/ezel/muilezel) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Een nieuw streepje op de deurpost. Je broertje is in een jaar zes cent… |
| s03 | Hoofdstuk 1 — Gewone celdeling | Je weet al: je lichaam bestaat uit cellen. In elke celkern liggen 46 c… |
| s04 | Hoofdstuk 1 — Gewone celdeling | Je broertje is gegroeid. Wat gebeurde er in zijn lichaam? Wat denk je?… |
| q05 | vraag | Zijn cellen werden groter; er kwamen er geen bij. · Er kwamen cellen bij; elke cel kreeg alle chromosomen. · Er kwamen cellen bij; elke cel kreeg de helft ervan. |
| s06 | Hoofdstuk 1 — Gewone celdeling | Antwoord b. Je groeit vooral doordat er cellen bijkomen. Een cel deelt… |
| s07 | Hoofdstuk 1 — Gewone celdeling | Kijk maar naar deze ene cel. Eerst kopieert de cel al zijn chromosomen… |
| s08 | Hoofdstuk 1 — Gewone celdeling | Zo heeft elke nieuwe cel er weer 46. Precies dezelfde als de oude cel.… |
| s09 | Hoofdstuk 1 — Gewone celdeling | En dan nog eens. Eén. Twee. Vier. Acht.… |
| s10 | Hoofdstuk 1 — Gewone celdeling | Gewone celdeling is er voor groeien en herstellen. Zo groeit je broert… |
| s11 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Maar hoe begon je broertje zelf? Met één cel. Die ontstond uit twee ce… |
| s12 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Hoeveel chromosomen zitten er in een eicel? Wat denk je?… |
| q13 | vraag | 46, want elke cel heeft er evenveel. · 23, en elke eicel krijgt dezelfde. · 23, en elke eicel krijgt een andere. |
| s14 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Antwoord c. Een eicel heeft 23 chromosomen. Een zaadcel ook. En ze zij… |
| s15 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Waarom maar 23? Stel dat ze er elk 46 hadden, zegt de docent. Dan kree… |
| s16 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Geslachtscellen ontstaan door een speciale deling: de reductiedeling. … |
| s17 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Dan de bevruchting. Zaadcel en eicel smelten samen. Drieëntwintig plus… |
| s18 | Hoofdstuk 2 — Geslachtscellen en bevruchting | Je broertje kreeg dus een andere mix dan jij. Jullie lijken op elkaar,… |
| s19 | Samenvatting | Terug naar de deurpost. Die zes centimeter komen vooral door nieuwe ce… |
| s20 | Raadsel | Nu een raadsel. Een paard heeft 64 chromosomen. Een ezel heeft er 62. … |

## Vragen

- q05: Je broertje is gegroeid. Wat gebeurde er in zijn lichaam? → goed: b. b. Je groeit vooral doordat er cellen bijkomen. Bij gewone celdeling kopieert een cel eerst al zijn chromosomen; daarna krijgt elke nieuwe cel alle 46, precies dezelfde. Cellen worden niet steeds groter (a), en een nieuwe cel krijgt niet de helft (c): dan zou je na een paar delingen niets meer overhouden.
- q13: Hoeveel chromosomen zitten er in een eicel? → goed: c. c. Een eicel heeft 23 chromosomen, van elk paar één; een zaadcel ook. Welke van de twee meegaat is toeval, dus elke eicel krijgt een andere mix. Met 46 (a) zou het kind er 92 krijgen.

## Begrippen

- **gewone celdeling**: Een cel kopieert zijn chromosomen en deelt zich in twee gelijke cellen.
- **geslachtscel**: Zaadcel of eicel; heeft de helft van de chromosomen.
- **reductiedeling**: Celdeling waarbij geslachtscellen ontstaan met de helft van de chromosomen.
- **bevruchting**: Een zaadcel en een eicel smelten samen.
- **bevruchte eicel**: De eerste cel van een nieuw mens; weer 46 chromosomen.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=6-2`, met zinsstarters en een modeluitleg (`basis/data/6-2.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b62.js`: eigen tekenfuncties; `src/scenes_b62.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- B15: de combinatie won ronde 2 duidelijk (63–58)
- bouwen met maak.sh (neemt bibliotheek/dieren/lib_dieren.js mee voor paard, ezel en muilezel; film ± 1,9 MB)
- de pauzes uit het script zitten niet als stilte in de takes

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 6), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
