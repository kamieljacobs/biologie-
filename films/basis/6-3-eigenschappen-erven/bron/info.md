# Eigenschappen erven — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/6-3-eigenschappen-erven.html` (audio in `6-3-eigenschappen-erven/audio/`: 17 mp3's) |
| Reeks | Basis biologie, blok 6 Doorgeven, bouwsteen 6-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 167 s (17 alinea's, 449 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Macro (moestuin van opa) + Schema (chromosomenpaar, allelchips, peul) + zoomcirkels met rijpe peulen |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | In juni kruiste opa twee erwtenplanten. Eén groeide uit een gele erwt.… |
| s03 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Eerst: wat zie je? Gele erwten. Wat je aan de buitenkant ziet, heet he… |
| s04 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Je weet al: chromosomen zitten in paren. Eén van elk paar komt van je … |
| s05 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Bij een erwt ook. Eén gen bepaalt de kleur. Elke erwt heeft het twee k… |
| s06 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Elke versie van een gen heet een allel. Grote G is het allel voor geel… |
| s07 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Geel is dominant. Dat zie je al als je er één van hebt. Groen is reces… |
| s08 | Hoofdstuk 1 — Wat zie je, wat zit erin? | De docent biologie zegt: welke allelen je hebt, heet je genotype. Wat … |
| s09 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Je ziet een gele erwt. Welk genotype heeft die erwt? Wat denk je?… |
| q10 | vraag | GG of Gg, want dat zie je niet. · GG, want anders was hij groen. · Gg, want geel is het sterkst. |
| s11 | Hoofdstuk 1 — Wat zie je, wat zit erin? | Antwoord a. Een gele erwt kan één of twee allelen voor geel hebben. Do… |
| s12 | Hoofdstuk 2 — Terug naar juni | De plant uit de groene erwt. Groen zie je alleen bij twee keer kleine … |
| s13 | Hoofdstuk 2 — Terug naar juni | De andere plant had twee keer grote G. Opa's gele planten gaven altijd… |
| s14 | Hoofdstuk 2 — Terug naar juni | Elke erwt krijgt van elke ouderplant één van zijn allelen. Wat zit er … |
| q15 | vraag | G en G: de kleine g is opgeruimd. · G en g: de kleine g zit er nog in. · G of g: geel en groen gemengd. |
| s16 | Hoofdstuk 2 — Terug naar juni | Antwoord b. Van de groene plant kon elke erwt alleen een kleine g krij… |
| s17 | Hoofdstuk 2 — Terug naar juni | Kijk nog eens naar één gele erwt.… |
| s18 | Hoofdstuk 2 — Terug naar juni | Daarin zit een grote G en een kleine g. Groen is niet weg en niet geme… |
| s19 | Samenvatting | Nu vooruit. Twee keer grote G, gekruist met twee keer kleine g. Elke e… |
| s20 | Raadsel | Nu een raadsel. Opa zaait een paar van die gele erwten. De planten heb… |

## Vragen

- q10: Je ziet een gele erwt. Welk genotype heeft die erwt? → goed: a. a. Een gele erwt kan twee allelen voor geel hebben (GG) of één voor geel en één voor groen (Gg): allebei geel. Aan het fenotype zie je het genotype dus niet. Dominant betekent niet sterker of vaker: één allel is genoeg om het te zien.
- q15: Elke erwt krijgt van elke ouderplant één van zijn allelen. Wat zit er in elke gele erwt? → goed: b. b. De plant uit de groene erwt heeft alleen kleine g's en geeft dus een g. De andere plant geeft een G. Elke erwt is dus Gg: geel, met een verstopte g. Groen is niet opgeruimd en niet gemengd.

## Begrippen

- **allel**: Een versie van een gen, bijvoorbeeld het allel voor geel (G) of voor groen (g).
- **dominant**: Dit allel zie je al als je er één van hebt.
- **recessief**: Dit allel zie je alleen als je er twee van hebt.
- **genotype**: Welke allelen je hebt, bijvoorbeeld Gg.
- **fenotype**: Wat je ziet, bijvoorbeeld een gele erwt.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=6-3`, met zinsstarters en een modeluitleg (`basis/data/6-3.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b63.js`: eigen tekenfuncties; `src/scenes_b63.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- B15: ronde 2 nipt (51–48); combinatie met geraamte achteruit-verteld; Claude besliste in autonome modus, Kamiel kan nog kiezen
- bouwen met bouw_b63.sh (anders valt de pauze van 1,5 s in s17 weg)
- erwtPlant toont bij rijpe kleur nog bloemetjes (gedeelde tekening)

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 6), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
