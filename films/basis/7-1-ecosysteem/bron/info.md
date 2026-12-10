# Ecosysteem: biotisch en abiotisch — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/7-1-ecosysteem.html` (audio in `7-1-ecosysteem/audio/`: 16 mp3's) |
| Reeks | Basis biologie, blok 7 Samenleven, bouwsteen 7-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 161 s (16 alinea's, 418 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Macro voor de poel (doorsnede en bovenaanzicht, echte maten), Schema voor biotisch/abiotisch en de niveaus populatie → levensgemeenschap → ecosysteem. |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Stel, je bent een bruine kikker. Acht centimeter groot. Je woont in ee… |
| s03 | Hoofdstuk 1 — Wat heb jij nodig? | Er komt een klas aan, met een schepnet. Schrijf op wat hier leeft, zeg… |
| s04 | Hoofdstuk 1 — Wat heb jij nodig? | Wat leeft er om jou heen? Insecten, die jij eet. Riet en kroos, waar j… |
| s05 | Hoofdstuk 1 — Wat heb jij nodig? | Iets levends dat invloed op je heeft, heet een biotische factor. Voeds… |
| s06 | Hoofdstuk 1 — Wat heb jij nodig? | Maar zonder water droog je uit. Je hebt zuurstof nodig en de juiste te… |
| s07 | Hoofdstuk 1 — Wat heb jij nodig? | Alle organismen op een plek, samen met hun niet-levende omgeving: dat … |
| s08 | Hoofdstuk 2 — Jij bent niet alleen | Jij bent hier niet alleen. Biologen praten dan over een populatie. Wel… |
| q09 | vraag | Alle bruine kikkers in deze poel, want dat is één soort. · Alle dieren in deze poel, want die wonen hier samen. · Alle kikkers in alle poelen van het park, want dat zijn kikkers. |
| s10 | Hoofdstuk 2 — Jij bent niet alleen | Antwoord a. Een populatie is één soort, op één plek. Niet alle dieren.… |
| s11 | Hoofdstuk 2 — Jij bent niet alleen | De waterkevers zijn ook een populatie. Het riet en het kroos ook. Alle… |
| s12 | Hoofdstuk 3 — Jouw winter | Dan wordt het winter. Het water koelt af, en jij ook. Jij maakt zelf g… |
| s13 | Hoofdstuk 3 — Jouw winter | Je zakt naar de bodem en ligt stil, half in de modder. Je bent heel tr… |
| s14 | Hoofdstuk 3 — Jouw winter | Boven je ligt ijs. Dat sluit het water af van de lucht. Toch blijft er… |
| q15 | vraag | Uit de modder, want daar zit lucht in. · Uit het ijs, want ijs laat lucht door. · Van waterplanten, want die maken het zelf. |
| s16 | Hoofdstuk 3 — Jouw winter | Antwoord c. Waterplanten en algen maken zuurstof, ook in de winter.… |
| s17 | Hoofdstuk 3 — Jouw winter | De klas staat weer op de kant. Kijk, zegt de docent. De kikker heeft z… |
| s18 | Samenvatting | Jij, de kikker, leeft in een ecosysteem. Levende factoren om je heen h… |
| s19 | Raadsel | Nu een raadsel. In een bos worden veel hoge bomen gekapt. Een jaar lat… |

## Vragen

- q09: Welke groep is jouw populatie? → goed: a. a. Een populatie is één soort op één plek: alle bruine kikkers in deze poel. Alle dieren in de poel samen (b) zijn veel verschillende soorten. Kikkers in alle poelen van het park (c) wonen niet op één plek.
- q15: Onder het ijs blijft er wat zuurstof in het water. Waar komt die vandaan? → goed: c. c. Waterplanten en algen maken zuurstof, ook in de winter. De modder (a) verbruikt eerder zuurstof dan dat hij het maakt, en ijs (b) sluit het water juist af van de lucht.

## Begrippen

- **ecosysteem**: Alle organismen op een plek, samen met hun niet-levende omgeving.
- **biotische factor**: Iets levends dat invloed heeft, bijvoorbeeld voedsel, een vijand of een concurrent.
- **abiotische factor**: Iets niet-levends dat invloed heeft, bijvoorbeeld licht, temperatuur, water, zuurstof of de bodem.
- **populatie**: Alle individuen van één soort op één plek, bijvoorbeeld alle bruine kikkers in één poel.
- **levensgemeenschap**: Alle populaties op een plek samen.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=7-1`, met zinsstarters en een modeluitleg (`basis/data/7-1.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b71.js`: eigen tekenfuncties; `src/scenes_b71.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Dieren in het bovenaanzicht vergroot (staat in beeld)
- Docent in winterjas is een filmeigen kledingset (B71_winterCast), niet in het castboek
- Uitspraak: wachtlijst in uitspraak.md

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 7), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
