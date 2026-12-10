# De dierlijke cel — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/2-1-de-dierlijke-cel.html` (audio in `2-1-de-dierlijke-cel/audio/`: 15 mp3's) |
| Reeks | Basis biologie, blok 2 De cel, bouwsteen 2-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 137 s (15 alinea's, 349 woorden); met titel, hoofdstukkaarten en vragen ± 2.8 min |
| Beeldstijl | Schema (stoep, samenvatting, raadsel) en Micro in zoomcirkels en vullende cel (Part C) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van Sport 9, juni-versie van de referentiespeler met Vragen aan/uit); reekstekeningen in `src/teken_basis.js` (gedeeld door 2.1–2.3 en gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, `blind2/`, `blind3/`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en wat is overgenomen samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Je valt met je fiets. Je knie ligt open. Een week later is de wond dic… |
| s03 | Hoofdstuk 1 — Alles is cel | Kijk heel dichtbij naar je huid. Dan zie je dat hij bestaat uit piepkl… |
| s04 | Hoofdstuk 1 — Alles is cel | Is dat alleen bij je huid zo? Nee. Ook je botten, je bloed, je spieren… |
| s05 | Hoofdstuk 1 — Alles is cel | Bij de wond gebeurt iets bijzonders. Een cel wordt langer en knijpt zi… |
| s06 | Hoofdstuk 1 — Alles is cel | We gaan nu één cel van heel dichtbij bekijken. Hoe ziet zo'n cel eruit… |
| q07 | vraag | een plat rondje, als een stip op papier · een zakje, gevuld met alleen water · een bolletje, vol kleine onderdelen |
| s08 | Hoofdstuk 2 — Wat zit er in een cel? | Antwoord c. Een cel is een bolletje vol kleine onderdelen. We kijken n… |
| s09 | Hoofdstuk 2 — Wat zit er in een cel? | Om de cel zit een dun vlies: het celmembraan. Het bepaalt wat de cel i… |
| s10 | Hoofdstuk 2 — Wat zit er in een cel? | Binnenin zit een soort gelei: het cytoplasma. Daarin liggen alle onder… |
| s11 | Hoofdstuk 2 — Wat zit er in een cel? | In het cytoplasma liggen mitochondriën. Daar haalt de cel met zuurstof… |
| s12 | Hoofdstuk 2 — Wat zit er in een cel? | Welke cel heeft de meeste mitochondriën? Wat denk je?… |
| q13 | vraag | een huidcel · een spiercel · ze hebben er allemaal evenveel |
| s14 | Hoofdstuk 2 — Wat zit er in een cel? | Antwoord b. Een spiercel zit vol mitochondriën. Spieren gebruiken veel… |
| s15 | Hoofdstuk 2 — Wat zit er in een cel? | Dan het laatste deel: de celkern. In de kern liggen de instructies voo… |
| s16 | Hoofdstuk 2 — Wat zit er in een cel? | Kijk nog eens van een afstandje. Een cel is geen plat rondje. Het is e… |
| s17 | Samenvatting | Kort samengevat. Het celmembraan bepaalt wat erin en eruit gaat. In he… |
| s18 | Raadsel | Nu een raadsel. Je rode bloedcellen hebben geen celkern. Ze kunnen zic… |

## Vragen

- q07: Hoe ziet een cel eruit? → goed: c. Een cel is een bolletje vol kleine onderdelen. Op papier tekenen we hem als een rondje, maar hij is niet plat. En hij is ook geen leeg zakje met water: er zitten veel onderdelen in.
- q13: Welke cel heeft de meeste mitochondriën? → goed: b. Een spiercel zit vol mitochondriën. Spieren gebruiken veel energie, en die energie halen mitochondriën met zuurstof uit voedingsstoffen.

## Begrippen

- **cel**: Kleinste levende bouwsteen van een organisme.
- **celdeling**: Uit één cel worden er twee. Zo komen er nieuwe cellen bij, bijvoorbeeld als een wond dichtgroeit.
- **celmembraan**: Dun vlies om de cel; bepaalt welke stoffen erin en eruit gaan.
- **cytoplasma**: De gelei-achtige vloeistof in de cel, waarin de onderdelen liggen.
- **celkern**: Bevat de erfelijke informatie (DNA): de instructies voor de cel. Regelt wat de cel doet en is nodig als de cel zich deelt.
- **mitochondrium**: Haalt met zuurstof energie uit voedingsstoffen; die energie gebruikt de cel. Meervoud: mitochondriën.

## Raadsel

Het slot van de film is een open raadsel ('Je valt met je fiets en je knie ligt open. Een week later is de wond dicht. Waar komt die nieuwe huid vandaan?'). Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=2-1`, met zinsstarters en een modeluitleg (`basis/data/2-1.json`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde celtekeningen (`dierlijkeCel`, `plantenCel`, `bacterieCel`, `lichtMicroscoop`).
- `src/teken_b21.js`: eigen tekenfuncties van deze film; `src/scenes_b21.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `hw/pak_basis.py` (of met de hand) terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Woordtijden met silalign: spot-check cues na herinspreken
- Serieregel bovenin: BASIS · blok 2 de cel · 2.1
- Bol-effect van de cel via eigen B21_bolCel

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (pilot Basis biologie blok 2), autonoom gebouwd; nog niet door Kamiel bekeken.
