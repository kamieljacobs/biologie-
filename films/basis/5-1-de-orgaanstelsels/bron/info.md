# De orgaanstelsels — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/5-1-de-orgaanstelsels.html` (audio in `5-1-de-orgaanstelsels/audio/`: 17 mp3's) |
| Reeks | Basis biologie, blok 5 Je lichaam als systeem, bouwsteen 5-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 158 s (17 alinea's, 404 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Schema (lichaam met organen) + Macro kort (gymzaal, kantine) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Tien seconden sprinten. Daarna hijgt ze en bonkt haar hart. Ze krijgt … |
| s03 | Hoofdstuk 1 — De sprint | Je weet al: cellen vormen weefsels, en weefsels vormen organen.… |
| s04 | Hoofdstuk 1 — De sprint | Haar hart is zo'n orgaan. Een orgaan is een deel van het lichaam met e… |
| s05 | Hoofdstuk 1 — De sprint | Het fluitje gaat. Haar benen moeten bewegen. Het startsein komt van he… |
| s06 | Hoofdstuk 1 — De sprint | Die spieren hebben veel zuurstof nodig. Nu springt het ademhalingsstel… |
| s07 | Hoofdstuk 1 — De sprint | Haar hart bonkt. Dat is de bloedsomloop: hart en bloedvaten. Die vervo… |
| s08 | Hoofdstuk 1 — De sprint | De gymdocent fluit af. 'Bij één sprint werken drie stelsels samen,' ze… |
| s09 | Hoofdstuk 1 — De sprint | 'Nee. Ook je nieren werken gewoon door. Geen stelsel werkt alleen.'… |
| s10 | Hoofdstuk 2 — Na de les | Na de les heeft ze honger. Nu springt het spijsverteringsstelsel bij: … |
| s11 | Hoofdstuk 2 — Na de les | Waar ligt haar maag eigenlijk? Wat denk je?… |
| q12 | vraag | Midden in haar buik, net achter haar navel. · Links boven in haar buik, onder haar ribben. · Rechts onder in haar buik, vlak bij haar heup. |
| s13 | Hoofdstuk 2 — Na de les | Antwoord b. De maag ligt links boven, net onder de ribben. Rond de nav… |
| s14 | Hoofdstuk 2 — Na de les | Daarna moet ze plassen. Dat is het uitscheidingsstelsel: nieren en bla… |
| s15 | Hoofdstuk 2 — Na de les | Waar komt haar urine eigenlijk vandaan? Wat denk je?… |
| q16 | vraag | Haar nieren maken het uit haar bloed. · Haar maag stuurt haar drinken door naar haar blaas. · Haar blaas maakt het zelf uit haar drinkwater. |
| s17 | Hoofdstuk 2 — Na de les | Antwoord a. De nieren liggen achter in de buik, onder de onderste ribb… |
| s18 | Hoofdstuk 2 — Na de les | Eén stelsel ontbreekt nog: het hormoonstelsel. Het regelt ook, maar la… |
| s19 | Samenvatting | Een orgaan heeft een eigen taak. Een groep organen met één taak is een… |
| s20 | Raadsel | Nu een raadsel. Na de gymles eet ze een banaan. Een uur later gebruikt… |

## Vragen

- q12: Waar ligt haar maag? → goed: b. b. De maag ligt links boven in de buik, net onder de ribben (in een vooraanzicht dus rechts in beeld). Rond de navel liggen de darmen. De lever ligt rechts boven.
- q16: Waar komt haar urine vandaan? → goed: a. a. De nieren halen afval uit het bloed en maken daar urine van. De blaas bewaart die urine alleen. Je drinken gaat dus niet rechtstreeks van je maag naar je blaas.

## Begrippen

- **orgaan**: Een deel van je lichaam met een eigen taak, gemaakt van weefsels. Bijvoorbeeld je hart of je maag.
- **orgaanstelsel**: Een groep organen die samen één taak doen.
- **spijsverteringsstelsel**: Mond, maag, darmen en lever: maken je eten klein en nemen het op.
- **ademhalingsstelsel**: Luchtpijp en longen: zuurstof erin, koolstofdioxide eruit.
- **uitscheidingsstelsel**: Nieren en blaas: de nieren halen afval uit het bloed en maken urine, de blaas bewaart die.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=5-1`, met zinsstarters en een modeluitleg (`basis/data/5-1.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b51.js`: eigen tekenfuncties; `src/scenes_b51.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Ronde 2 nipt: Claude koos in autonome modus de combinatie (geraamte kijker-beslist); Kamiel kan nog kiezen
- daan, yasmin en de docent hebben geen sportoutfit in het castboek
- labels staan 100–150 px rechts van de organen (geen wijslijnen mogelijk)

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 5), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
