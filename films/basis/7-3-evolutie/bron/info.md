# Evolutie: variatie en selectie — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/7-3-evolutie.html` (audio in `7-3-evolutie/audio/`: 18 mp3's) |
| Reeks | Basis biologie, blok 7 Samenleven, bouwsteen 7-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 174 s (18 alinea's, 433 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Macro voor de poel en het eiland (vinken in eigen kader met maat), Schema voor de rijen vinken en de generaties (populatieRij-stijl met eigen vinkenrij B73_rij); één doorlopende camerareis. |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | We gaan van de poel naar een kaal eiland. Het ligt in de oceaan. Hier … |
| s03 | Hoofdstuk 1 — Variatie en een droog jaar | Hier leven middelste grondvinken. Twee onderzoekers meten hier jarenla… |
| s04 | Hoofdstuk 1 — Variatie en een droog jaar | Zijn twee vinken gelijk, vraagt de docent. Kijk maar goed.… |
| s05 | Hoofdstuk 1 — Variatie en een droog jaar | Geen twee vinken zijn gelijk. Sommige hebben een lage snavel, andere e… |
| s06 | Hoofdstuk 1 — Variatie en een droog jaar | Je weet al: een deel van die verschillen zit in het DNA. Jongen lijken… |
| s07 | Hoofdstuk 1 — Variatie en een droog jaar | Dan komt het jaar 1977. Het regent bijna niet. De kleine, zachte zaadj… |
| s08 | Hoofdstuk 1 — Variatie en een droog jaar | Welke vinken overleven die droogte vaker? Wat denk je?… |
| q09 | vraag | De sterkste vinken, want die vechten het hardst. · Vinken die hun snavel sterker maken door te oefenen, want dat helpt. · Vinken met een hoge snavel, want die past bij harde zaden. |
| s10 | Hoofdstuk 1 — Variatie en een droog jaar | Antwoord c. Een hoge snavel kraakt een hard zaad sneller open. Een lag… |
| s11 | Hoofdstuk 1 — Variatie en een droog jaar | Twee verklaringen vallen dus af. De sterkste wint hier niet. En oefene… |
| s12 | Hoofdstuk 1 — Variatie en een droog jaar | Dit heet natuurlijke selectie. Wie beter past bij zijn omgeving, overl… |
| s13 | Hoofdstuk 2 — De volgende generatie | De overlevers krijgen jongen. Hun snavels zijn gemiddeld iets hoger. D… |
| s14 | Hoofdstuk 2 — De volgende generatie | Waar komen die hoge snavels vandaan, vraagt de docent. Wat denk je?… |
| q15 | vraag | Er ontstonden mutaties, omdat de vinken ze nodig hadden. · Ze waren er al, door verschillen in het DNA. · Door hard kraken groeide de snavel, en dat erfden de jongen. |
| s16 | Hoofdstuk 2 — De volgende generatie | Antwoord b. De hoge snavels waren er vóór de droogte al. De droogte li… |
| s17 | Hoofdstuk 2 — De volgende generatie | Nieuwe varianten ontstaan door een mutatie. Dat is een kleine verander… |
| s18 | Hoofdstuk 2 — De volgende generatie | Gaat dit generatie na generatie door, dan verandert de soort. Dat heet… |
| s19 | Hoofdstuk 2 — De volgende generatie | In een droog jaar helpt een hoge snavel om te overleven. Zo'n eigensch… |
| s20 | Samenvatting | Vinken verschillen: variatie. Een deel zit in het DNA en ontstaat toev… |
| s21 | Raadsel | Nu een raadsel. Iemand slikt een antibioticum tegen een infectie met b… |

## Vragen

- q09: Welke vinken overleven die droogte vaker? → goed: c. c. Een hoge snavel kraakt een groot, hard zaad sneller open; met een lage snavel lukt het bijna niet, ook als de vink hard vecht. Sterk zijn helpt dus niet (a), en een vink kan zijn snavel niet hoger maken door te oefenen (b).
- q15: Waar komen die hoge snavels vandaan? → goed: b. b. Er waren al vinken met een hoge snavel, door verschillen in het DNA. De droogte liet er alleen meer van overleven. Mutaties ontstaan toevallig, niet omdat ze nodig zijn (a), en wat een vink in zijn leven doet (hard kraken) erven zijn jongen niet (c).

## Begrippen

- **variatie**: Verschillen tussen individuen van één soort, zoals lage en hoge snavels.
- **natuurlijke selectie**: Individuen die beter passen bij hun omgeving overleven vaker en krijgen meer jongen.
- **populatie**: Alle individuen van één soort op één plek, bijvoorbeeld alle middelste grondvinken op één eiland.
- **mutatie**: Een kleine verandering in het DNA. Zo ontstaan nieuwe varianten, toevallig.
- **evolutie**: Het veranderen van een soort over veel generaties.
- **aanpassing**: Een eigenschap die helpt om in een omgeving te overleven en jongen te krijgen.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=7-3`, met zinsstarters en een modeluitleg (`basis/data/7-3.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b73.js`: eigen tekenfuncties; `src/scenes_b73.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Vinkensnavel getekend ± 1,5 × te hoog zodat het verschil zichtbaar is (liniaal meet de tekening, zie qa.md)
- Vragen uit vraag 2: filmeigen vervanging van vraagCuts voor s14 na het spelerscript; valt stil weg als vraagCuts hernoemd wordt
- Geen getallen in mm voor de snavelverschuiving: botst niet met de sitefilm Natuurlijke selectie
- Uitspraak: wachtlijst in uitspraak.md

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 7), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
