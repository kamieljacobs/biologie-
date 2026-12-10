# Plantencel, dierencel, bacterie — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/2-2-plantencel-dierencel-bacterie.html` (audio in `2-2-plantencel-dierencel-bacterie/audio/`: 14 mp3's) |
| Reeks | Basis biologie, blok 2 De cel, bouwsteen 2-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 158 s (14 alinea's, 387 woorden); met titel, hoofdstukkaarten en vragen ± 3.1 min |
| Beeldstijl | Schema (lab met herkenningskaart) en Micro in ronde beeldvelden |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van Sport 9, juni-versie van de referentiespeler met Vragen aan/uit); reekstekeningen in `src/teken_basis.js` (gedeeld door 2.1–2.3 en gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, `blind2/`, `blind3/`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en wat is overgenomen samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Drie glaasjes onder de microscoop, zonder naam. Eén komt uit een slabl… |
| s03 | Hoofdstuk 1 — Kern of geen kern | Een cel uit je mond heeft een celmembraan, cytoplasma, een celkern en … |
| s04 | Hoofdstuk 1 — Kern of geen kern | De cellen in glaasje drie zijn heel klein. Tientallen passen er naast … |
| s05 | Hoofdstuk 1 — Kern of geen kern | Hebben ze dan ook geen DNA? Wat denk je?… |
| q06 | vraag | nee, zonder kern is er geen DNA · ja, het DNA ligt los in de cel · ja, maar het zit in de mitochondriën |
| s07 | Hoofdstuk 1 — Kern of geen kern | Antwoord b. Het DNA ligt los in het cytoplasma, als een kluwen. Een he… |
| s08 | Hoofdstuk 1 — Kern of geen kern | Glaasje drie komt dus uit de yoghurt. Daar maken bacteriën yoghurt van… |
| s09 | Hoofdstuk 2 — Celwand en bladgroen | Vraag twee: is er een celwand? Glaasje één heeft een stevige laag om h… |
| s10 | Hoofdstuk 2 — Celwand en bladgroen | Glaasje één heeft nog meer. In het midden zit een grote ruimte met voc… |
| s11 | Hoofdstuk 2 — Celwand en bladgroen | Vraag drie: zie je bladgroen? Glaasje één heeft groene korrels: bladgr… |
| s12 | Hoofdstuk 2 — Celwand en bladgroen | Let op: ook de bacterie in glaasje drie heeft een celwand. Die houdt d… |
| s13 | Hoofdstuk 2 — Celwand en bladgroen | Heeft een plantencel ook mitochondriën? Wat denk je?… |
| q14 | vraag | nee, de bladgroenkorrels doen dat werk · alleen in de wortels, waar geen licht komt · ja, ook een plantencel gebruikt energie |
| s15 | Hoofdstuk 2 — Celwand en bladgroen | Antwoord c. Ook een plantencel heeft mitochondriën. De plant gebruikt … |
| s16 | Samenvatting | De kaart is af. Een bacterie: geen kern, wel een celwand. Een dierlijk… |
| s17 | Raadsel | Nu een raadsel. Penicilline is een medicijn tegen bacteriën. Een bacte… |

## Vragen

- q06: De cellen in glaasje drie hebben geen kern. Hebben ze dan ook geen DNA? → goed: b. Wel DNA: bij een bacterie ligt het los in het cytoplasma, als een kluwen. Een cel zonder kern met los DNA is een bacterie. Mitochondriën hebben wel een klein beetje eigen DNA, maar een bacterie heeft geen mitochondriën.
- q14: Een plantencel heeft bladgroenkorrels. Heeft hij ook mitochondriën? → goed: c. Ja. Ook een plantencel gebruikt de hele dag energie, ook in het donker. Bladgroenkorrels vangen licht; mitochondriën leveren de cel energie. Een plantencel heeft dus allebei, ook in de wortels.

## Begrippen

- **celwand**: Stevige laag buiten het celmembraan. Geeft de cel stevigheid en vorm. Bij planten is hij van cellulose; ook bacteriën hebben een celwand, dierlijke cellen niet.
- **vacuole**: Grote ruimte met vocht in een plantencel. Houdt de cel stevig.
- **bladgroenkorrel**: Groen deeltje in groene plantendelen. Vangt licht; daarmee maakt de plant zijn eigen voedsel.
- **bacterie**: Eencellig organisme zonder celkern. Het DNA ligt los in het cytoplasma. Veel kleiner dan een plantencel of dierlijke cel.
- **herkenningskaart**: De drie vragen uit de film: zit er een kern in? Is er een celwand? Zie je bladgroen? Kijk altijd eerst naar de kern.

## Raadsel

Het slot van de film is een open raadsel ('Drie glaasjes onder de microscoop, zonder naam: één uit een slablad, één uit je mond, één uit yoghurt. Welke is welke?'). Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=2-2`, met zinsstarters en een modeluitleg (`basis/data/2-2.json`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde celtekeningen (`dierlijkeCel`, `plantenCel`, `bacterieCel`, `lichtMicroscoop`).
- `src/teken_b22.js`: eigen tekenfuncties van deze film; `src/scenes_b22.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `hw/pak_basis.py` (of met de hand) terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- B15 nipt: Kamiel kiest (zie kijklijst)
- Bacteriën op echte schaal naast de wangcel (s04) zijn heel klein: op de telefoon nakijken
- Celwand groen zoals de reeksbibliotheek (cellWall in lib.js)

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (pilot Basis biologie blok 2), autonoom gebouwd; nog niet door Kamiel bekeken.
