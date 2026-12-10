# Hoe klein? — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/2-3-hoe-klein.html` (audio in `2-3-hoe-klein/audio/`: 13 mp3's) |
| Reeks | Basis biologie, blok 2 De cel, bouwsteen 2-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 156 s (13 alinea's, 378 woorden); met titel, hoofdstukkaarten en vragen ± 3.1 min |
| Beeldstijl | Schema (liniaal, schaalreeks op echte schaal, microscoop) en Micro in beeldvelden |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van Sport 9, juni-versie van de referentiespeler met Vragen aan/uit); reekstekeningen in `src/teken_basis.js` (gedeeld door 2.1–2.3 en gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, `blind2/`, `blind3/`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en wat is overgenomen samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Een haar zie je nog net. Hij is nog geen tiende millimeter dik. Een ce… |
| s03 | Hoofdstuk 1 — Van millimeter naar micrometer | Zoom in op één millimeter. Voor cellen is een millimeter veel te grof.… |
| q04 | vraag | honderd · duizend · tienduizend |
| s05 | Hoofdstuk 1 — Van millimeter naar micrometer | Antwoord b. In één millimeter passen duizend micrometer. Een micromete… |
| s06 | Hoofdstuk 1 — Van millimeter naar micrometer | Leg nu alles naast elkaar. Een haar is ongeveer zeventig micrometer di… |
| s07 | Hoofdstuk 1 — Van millimeter naar micrometer | Wat kun je zelf nog zien? Met je oog zie je dingen tot ongeveer honder… |
| s08 | Hoofdstuk 2 — De microscoop | Een lichtmicroscoop heeft twee lenzen. Je kijkt in het oculair. Vlak b… |
| s09 | Hoofdstuk 2 — De microscoop | Het oculair vergroot tien keer. Het objectief vergroot bijvoorbeeld ve… |
| s10 | Hoofdstuk 2 — De microscoop | De docent zet de microscoop van honderd keer op vierhonderd keer. Wat … |
| q11 | vraag | minder cellen, maar groter · meer cellen, maar kleiner · dezelfde cellen, alleen scherper |
| s12 | Hoofdstuk 2 — De microscoop | Antwoord a. Je ziet minder cellen, maar ze zijn groter. Je kijkt naar … |
| s13 | Hoofdstuk 2 — De microscoop | Hoe groot is een cel dan echt? Dat reken je terug, zegt de docent. Een… |
| s14 | Hoofdstuk 2 — De microscoop | Ruim driehonderd jaar geleden maakte iemand in Delft een microscoop me… |
| s15 | Samenvatting | Drie regels. Eén millimeter is duizend micrometer. De vergroting is oc… |
| s16 | Raadsel | Nu een raadsel. Op een foto door de microscoop is een wangcel twee cen… |

## Vragen

- q04: Hoeveel micrometer passen er in één millimeter? → goed: b. Duizend. Een micrometer (µm) is een duizendste millimeter. Honderd is een veelgemaakte fout: dan denk je aan centimeters en meters.
- q11: De docent zet de microscoop van 100 keer op 400 keer. Wat zie je dan? → goed: a. Minder cellen, maar groter. Je kijkt naar een kleiner stukje van het preparaat; dat stukje wordt groter in beeld. Sterker vergroten betekent dus niet meer zien.

## Begrippen

- **micrometer (µm)**: Een duizendste millimeter. In één millimeter passen duizend micrometer.
- **lichtmicroscoop**: Microscoop die met licht en lenzen een vergroot beeld maakt.
- **oculair**: De lens waar je in kijkt.
- **objectief**: De lens vlak boven het preparaat.
- **vergroting**: Hoeveel keer groter het beeld is dan het echte voorwerp. Bij een microscoop: vergroting oculair × vergroting objectief.

## Raadsel

Het slot van de film is een open raadsel ('Een haar zie je nog net. Hoe klein is een cel dan eigenlijk?'). Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=2-3`, met zinsstarters en een modeluitleg (`basis/data/2-3.json`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde celtekeningen (`dierlijkeCel`, `plantenCel`, `bacterieCel`, `lichtMicroscoop`).
- `src/teken_b23.js`: eigen tekenfuncties van deze film; `src/scenes_b23.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `hw/pak_basis.py` (of met de hand) terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Schaalreeks op echte schaal 6 px/µm
- Vervallen takes (feitencorrecties haar 70 µm en de microscoop in Delft) staan in stem/gen.json
- µ blijft µ op het canvas (scripts/microteken.py --check)

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (pilot Basis biologie blok 2), autonoom gebouwd; nog niet door Kamiel bekeken.
