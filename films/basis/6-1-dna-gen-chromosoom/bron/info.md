# DNA, gen, chromosoom — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/6-1-dna-gen-chromosoom.html` (audio in `6-1-dna-gen-chromosoom/audio/`: 16 mp3's) |
| Reeks | Basis biologie, blok 6 Doorgeven, bouwsteen 6-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 167 s (16 alinea's, 443 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Micro (zoom huid → cel → kern → DNA → chromosoom) + Schema (bord met 23 paren) + Macro kort (keuken, familiefoto) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Een familiefoto. Dit meisje heeft de krullen van haar moeder. Haar bro… |
| s03 | Hoofdstuk 1 — Het kookboek in de kern | Je weet al: in de celkern liggen de instructies. Zoom maar in, door ha… |
| s04 | Hoofdstuk 1 — Het kookboek in de kern | In de kern ligt een heel lange, dunne draad. Dat is DNA. In het DNA st… |
| s05 | Hoofdstuk 1 — Het kookboek in de kern | Uitgerold is de draad uit één kern ongeveer twee meter. Langer dan dit… |
| s06 | Hoofdstuk 1 — Het kookboek in de kern | Je lichaam heeft heel veel soorten cellen. Huidcellen, spiercellen, ze… |
| q07 | vraag | Alleen in haar haarwortels. · Alleen in haar bloed en geslachtscellen. · In bijna al haar cellen. |
| s08 | Hoofdstuk 1 — Het kookboek in de kern | Antwoord c. Ook deze huidcel heeft het DNA voor krullen.… |
| s09 | Hoofdstuk 1 — Het kookboek in de kern | Bijna elke cel heeft hetzelfde kookboek. Een huidcel net zo goed als e… |
| s10 | Hoofdstuk 2 — Delen en recepten | Twee meter draad in één kern. Daarom is het DNA opgerold, in stukken. … |
| s11 | Hoofdstuk 2 — Delen en recepten | De docent legt ze op het bord. Een mens heeft zesenveertig chromosomen… |
| s12 | Hoofdstuk 2 — Delen en recepten | De docent wijst. Van elk paar kreeg je er één van je moeder. En één va… |
| s13 | Hoofdstuk 2 — Delen en recepten | In elk deel staan heel veel recepten. Eén recept is een gen. Een gen i… |
| s14 | Hoofdstuk 2 — Delen en recepten | Het meisje heeft de krullen van haar moeder. Hoe zit dat in haar DNA? … |
| q15 | vraag | Meer genen, op meer chromosomen. · Meer genen, op één chromosoom van moeder. · Eén gen, op het chromosoom van moeder. |
| s16 | Hoofdstuk 2 — Delen en recepten | Antwoord a. Krullen hangen af van meer genen, op verschillende chromos… |
| s17 | Hoofdstuk 2 — Delen en recepten | Een gen is één recept, geen heel deel van het boek. Veel eigenschappen… |
| s18 | Samenvatting | De camera gaat terug. In bijna elke cel zit een kern met je DNA. Het D… |
| s19 | Raadsel | Nu een raadsel. Een eeneiige tweeling heeft hetzelfde DNA. Toch zijn z… |

## Vragen

- q07: Waar zit het DNA voor haar krullen? → goed: c. c. In bijna al haar cellen. Bijna elke cel heeft een kern met al het DNA, ook een huidcel of een spiercel. Het DNA zit dus niet alleen in de haarwortels of alleen in bloed en geslachtscellen. Rode bloedcellen hebben bijvoorbeeld geen kern.
- q15: Het meisje heeft de krullen van haar moeder. Hoe zit dat in haar DNA? → goed: a. a. Krullen hangen af van meer genen, die op verschillende chromosomen liggen. Een gen is geen heel chromosoom: op één chromosoom liggen heel veel genen. En de genen komen van moeder én van vader, ook als je meer op één van hen lijkt.

## Begrippen

- **DNA**: Lange draad in de celkern met alle instructies voor je lichaam.
- **chromosoom**: Een opgerold stuk DNA. Een mens heeft er 46.
- **chromosomenpaar**: Twee chromosomen die bij elkaar horen: één van je moeder, één van je vader. Een mens heeft 23 paren.
- **gen**: Stukje DNA met de instructie voor één eiwit.
- **erfelijke eigenschap**: Eigenschap die je via je DNA van je ouders krijgt.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=6-1`, met zinsstarters en een modeluitleg (`basis/data/6-1.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b61.js`: eigen tekenfuncties; `src/scenes_b61.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- B15: de combinatie won ronde 2 duidelijk (54–50)
- chromosoomkleuren volgens BEELDAFSPRAKEN palet B (vader donkerblauw, moeder zandgeel); eigen gen-bandje B61_band met donkere rand voor contrast op zandgeel
- tweeling: verschilt gemiddeld ± 5 mutaties (Jonsson 2021), zie bronnen.md

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 6), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
