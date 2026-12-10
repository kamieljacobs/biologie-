# Regelen: zenuwen en hormonen — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/5-3-zenuwen-en-hormonen.html` (audio in `5-3-zenuwen-en-hormonen/audio/`: 15 mp3's) |
| Reeks | Basis biologie, blok 5 Je lichaam als systeem, bouwsteen 5-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 146 s (15 alinea's, 401 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Schema (zenuwbaan, hormoonroute, lichaam) + Macro kort (keuken, kantine, straat) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Half acht. Je hand is al weg van de pan. Pas nu denk je: au. Je hand w… |
| s03 | Hoofdstuk 1 — Mee met de impuls | We rijden mee. Je vingers voelen de hitte. Je huid is hier het zintuig… |
| s04 | Hoofdstuk 1 — Mee met de impuls | Er vertrekt een signaal. Het gaat door een zenuw. Een zenuw is een bun… |
| s05 | Hoofdstuk 1 — Mee met de impuls | De impuls schiet door je arm. Hij komt aan in je ruggenmerg. Je ruggen… |
| s06 | Hoofdstuk 1 — Mee met de impuls | Wat doet de impuls nu? Wat denk je?… |
| q07 | vraag | Je ruggenmerg stuurt hem terug, nog voor je pijn voelt. · Je hersenen sturen hem terug, nog voor je pijn voelt. · Je huid trekt je hand zelf terug, zonder signaal. |
| s08 | Hoofdstuk 1 — Mee met de impuls | Antwoord a. In je ruggenmerg begint meteen een nieuwe impuls. Die gaat… |
| s09 | Hoofdstuk 2 — Mee met het bloed | In de pauze eet je een boterham. Na het eten komt er suiker in je bloe… |
| s10 | Hoofdstuk 2 — Mee met het bloed | Stijgt de suiker in je bloed? Dan geeft de alvleesklier een stof af: i… |
| s11 | Hoofdstuk 2 — Mee met het bloed | 'Hormonen, dat is toch iets van de puberteit?' vraagt een klasgenoot. … |
| s12 | Hoofdstuk 2 — Mee met het bloed | We volgen de insuline. Hoe komt die bij een spier in je been? Wat denk… |
| q13 | vraag | Via een zenuw, die loopt naar elke spier. · Via je ruggenmerg, dat stuurt alles aan. · Via het bloed, dat komt bij elke spier. |
| s14 | Hoofdstuk 2 — Mee met het bloed | Antwoord c. De alvleesklier geeft insuline af aan het bloed. Het bloed… |
| s15 | Hoofdstuk 3 — Twee ritten | Twee ritten, twee manieren van regelen. De impuls is snel en kort. Hij… |
| s16 | Hoofdstuk 3 — Twee ritten | Het hormoon gaat met het bloed. Dat duurt langer. Maar het blijft ook … |
| s17 | Samenvatting | Een zenuw stuurt een impuls: een elektrisch signaal, snel en kort. Een… |
| s18 | Raadsel | Nu een raadsel. Een andere dag fiets je naar school. Ineens komt er ee… |

## Vragen

- q07: De impuls komt aan in je ruggenmerg. Wat doet de impuls nu? → goed: a. a. In je ruggenmerg begint meteen een nieuwe impuls naar je armspier. Je hand schiet weg zonder nadenken: een reflex. Pas daarna komt er een signaal in je hersenen en voel je de pijn. Je hersenen beslissen hier dus niet (b), en je huid kan je hand niet zelf bewegen (c): daar is een spier voor nodig, en die krijgt een signaal via een zenuw.
- q13: Hoe komt insuline bij een spier in je been? → goed: c. c. De alvleesklier geeft insuline af aan het bloed. Het bloed brengt het hormoon door je hele lichaam, ook naar de spier in je been. Dat gaat langzamer dan een impuls door een zenuw. Hormonen gaan niet via zenuwen (a) of via het ruggenmerg (b).

## Begrippen

- **zenuw**: Bundel van zenuwcellen die signalen doorgeeft.
- **impuls**: Het elektrische signaal in een zenuw.
- **reflex**: Snelle reactie zonder nadenken, via het ruggenmerg.
- **hormoon**: Stof die een hormoonklier aan het bloed afgeeft, en die een orgaan laat reageren.
- **hormoonklier**: Orgaan dat hormonen maakt en afgeeft aan het bloed (bijvoorbeeld de alvleesklier).

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=5-3`, met zinsstarters en een modeluitleg (`basis/data/5-3.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b53.js`: eigen tekenfuncties; `src/scenes_b53.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Ronde 2 nipt: variant B (opening + camerabeweging) won van de combinatie; Claude besliste in autonome modus; Kamiel kan nog kiezen
- de gedeelde zenuwbaan toont een hete plaat, de cold open een pan
- de leerling op de fiets heeft geen trapbeweging

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 5), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
