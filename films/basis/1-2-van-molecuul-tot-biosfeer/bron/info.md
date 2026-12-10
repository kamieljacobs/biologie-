# Van molecuul tot biosfeer — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/1-2-van-molecuul-tot-biosfeer.html` (audio in `1-2-van-molecuul-tot-biosfeer/audio/`: 16 mp3's) |
| Reeks | Basis biologie, blok 1 Wat is leven?, bouwsteen 1-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 2026-12-10 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 158 s (16 alinea's, 397 woorden); met titel, hoofdstukkaarten en vragen ± 3.2 min |
| Beeldstijl | Schema als basis, Micro in zoomcirkels, Macro kort (Part C); zie `storyboard.md` |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van 2.1 De dierlijke cel); gemaakt door een helper volgens `basis/WERKPROMPT.md`, frisse beeldreview en herstel; reeksbrief in `reeksbrief.md` |

## B15
Behandelingen in `werk/variant-a/b/c.md` plus een combinatie `variant-w.md` (trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, en waar nipt `werk/blind2/`), regels in `films/logboek/mutaties.jsonl`. `script_v2.md` vat bovenaan de rondes en de overnames samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Op een kaartapp zoom je uit. Van één huis tot de hele aarde. Dat kan o… |
| s03 | Hoofdstuk 1 — Van klein naar jou | Alles in je lichaam is gemaakt van moleculen. Dat zijn piepkleine deel… |
| s04 | Hoofdstuk 1 — Van klein naar jou | Moleculen vormen samen een cel. Een cel is het kleinste stukje dat lee… |
| s05 | Hoofdstuk 1 — Van klein naar jou | Je hart heeft heel veel van deze cellen. Maar is je hart alleen een ho… |
| q06 | vraag | nee, er zitten ook andere cellen in · ja, het zijn heel veel dezelfde cellen · nee, het is één heel grote hartcel |
| s07 | Hoofdstuk 1 — Van klein naar jou | Antwoord a. Cellen die op elkaar lijken, vormen samen een weefsel. Sam… |
| s08 | Hoofdstuk 1 — Van klein naar jou | Verschillende weefsels samen vormen een orgaan. Een orgaan heeft een e… |
| s09 | Hoofdstuk 1 — Van klein naar jou | Hart en bloedvaten doen samen één grote taak. Zo'n groep organen heet … |
| s10 | Hoofdstuk 1 — Van klein naar jou | Al je orgaanstelsels samen: dat ben jij. Eén levend wezen, een organis… |
| s11 | Hoofdstuk 2 — Van jou naar de aarde | Jij woont niet alleen. Alle mensen in jouw stad samen zijn een populat… |
| s12 | Hoofdstuk 2 — Van jou naar de aarde | Horen de honden in je stad daar ook bij? Nee. Een hond is een andere s… |
| s13 | Hoofdstuk 2 — Van jou naar de aarde | In een park leven veel populaties door elkaar. Bomen, eekhoorns, eende… |
| s14 | Hoofdstuk 2 — Van jou naar de aarde | Een bioloog bekijkt het park ook als één geheel. Wat hoort daar allema… |
| q15 | vraag | de dieren die in het park leven · de planten en dieren in het park · planten, dieren, de bodem en het water |
| s16 | Hoofdstuk 2 — Van jou naar de aarde | Antwoord c. Het park als geheel heet een ecosysteem. Het zijn alle pop… |
| s17 | Hoofdstuk 2 — Van jou naar de aarde | Zoom nog verder uit. Steden, bossen, zeeën, woestijnen. Alle plekken o… |
| s18 | Samenvatting | Kort samengevat. Elk niveau is gemaakt van het niveau eronder. Maar he… |
| s19 | Raadsel | Nu een raadsel. In een laboratorium kun je hartspiercellen los in een … |

## Vragen

- q06: Is je hart alleen een hoop cellen? → goed: a. Nee. Je hart bestaat uit verschillende weefsels: vooral hartspierweefsel, en binnen en buiten een dun vlies. Een orgaan is dus geen grote cel en ook niet één soort cellen.
- q15: Wat hoort er bij het park als één geheel (het ecosysteem)? → goed: c. Een ecosysteem is alle populaties in een gebied (planten en dieren), samen met de levenloze omgeving: water, bodem en licht.

## Begrippen

- **organisatieniveau**: Een niveau waarop je naar het leven kijkt, van klein naar groot: molecuul, organel, cel, weefsel, orgaan, orgaanstelsel, organisme, populatie, levensgemeenschap, ecosysteem, biosfeer.
- **weefsel**: Een groep cellen die op elkaar lijken en samen één taak doen.
- **orgaan**: Een deel van een organisme dat uit verschillende weefsels bestaat en een eigen taak heeft (hart, blad).
- **orgaanstelsel**: Organen die samen één grote taak doen (bloedsomloop).
- **populatie**: Alle organismen van één soort in een gebied.
- **ecosysteem**: Alle populaties in een gebied samen met de levenloze omgeving (water, bodem, licht).
- **biosfeer**: Alle plekken op aarde waar leven is.

## Raadsel

Het slot van de film is een open raadsel. Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=1-2`, met zinsstarters en een modeluitleg (`basis/data/1-2.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (cellen, microscoop) van blok 2.
- `src/teken_b12.js`: eigen tekenfuncties van deze film (voorvoegsel `B12_` of `b12_`); `src/scenes_b12.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bronnen.md`: bronnenlogboek; `storyboard.md`: per segment het beeld en de schaal; `qa.md`: kijkrondes en herstel; `uitspraak.md`: wachtlijst risicowoorden.
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/b12/`; `stem/woordtijden/` → `hw/b12/words/`, `../audio/` → `hw/b12/film/1-2-van-molecuul-tot-biosfeer/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `python3 bouw/pak_basis.py b12 1-2 'Wat is leven?' <datum>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py b12 <sid>`.

## Geschiedenis

- 1.0 · 2026-12-10: eerste versie (Basis biologie blok 1), autonoom gebouwd; nog niet door Kamiel bekeken.
