# Voeding en vertering — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/4-3-voeding-en-vertering.html` (audio in `4-3-voeding-en-vertering/audio/`: 15 mp3's) |
| Reeks | Basis biologie, blok 4 Energie, bouwsteen 4-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea (15 takes, 1226 credits); flow 'Basis 4.3 Voeding en vertering' (`cGVVIJkGItgeHzzn1u9P`); takes in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 165,8 s (15 alinea's, 440 woorden); met titel, hoofdstukkaarten en vragen 207,7 s (± 3,5 min), met Vragen uit 170,9 s |
| Beeldstijl | Schema (kantine, lichaam met spijsverteringskanaal, samenvatting, raadsel) en Micro (eigen `B43_micro`, zonder korrel) in zoomcirkels en als de darmwand het beeld vult (Part C) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine uit `films/basis/2-1-de-dierlijke-cel/bron/`); stofsymbolen uit `src/teken_basis.js` (gedeeld door 4.1–4.3); lichaam: vormen en kleuren uit `personages/lib_anatomie.js`, gekopieerd in `src/teken_b43.js` en afgestemd op het castpersonage |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `trekking.txt`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, `werk/blind2/`). Het script (`script_v2.md`) vat bovenaan de rondes en wat is overgenomen samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Je neemt een hap van je broodje kaas. Kauw eens heel lang, zonder te s… |
| s03 | Hoofdstuk 1 — Hoe klein is klein genoeg? | Het brood is vooral zetmeel: een lange ketting van suikers. In de kaas… |
| s04 | Hoofdstuk 1 — Hoe klein is klein genoeg? | Je kauwt de hap in kruimels. Die moeten straks je bloed in. Wat moet e… |
| q05 | vraag | knippen tot kleine moleculen · nog fijner kauwen · malen in je maag |
| s06 | Hoofdstuk 1 — Hoe klein is klein genoeg? | Antwoord a. Een kruimel kan niet zomaar je bloed in. Kauwen en kneden … |
| s07 | Hoofdstuk 1 — Hoe klein is klein genoeg? | Het echte knippen doen enzymen. Een enzym is een stof die grote molecu… |
| s08 | Hoofdstuk 1 — Hoe klein is klein genoeg? | Eten klein maken heet vertering. Waarom moet dat? Alleen heel kleine m… |
| s09 | Hoofdstuk 2 — Snel, en dan langzaam | Nu volgen we je hap. De weg heet het spijsverteringskanaal. Eén buis, … |
| s10 | Hoofdstuk 2 — Snel, en dan langzaam | Mond: kauwen en speeksel. Slokdarm: in een paar seconden naar beneden.… |
| s11 | Hoofdstuk 2 — Snel, en dan langzaam | Dan gaat het rustiger. De brij komt in de dunne darm. Dat is een opgev… |
| s12 | Hoofdstuk 2 — Snel, en dan langzaam | Kijk naar de wand van de dunne darm. Kleine moleculen gaan door de wan… |
| s13 | Hoofdstuk 2 — Snel, en dan langzaam | Wat overblijft, gaat naar de dikke darm. Wat neemt je dikke darm nog o… |
| q14 | vraag | bijna alle voedingsstoffen · het vet en het eiwit · het water |
| s15 | Hoofdstuk 2 — Snel, en dan langzaam | Antwoord c. De dikke darm neemt vooral water op. De voedingsstoffen zi… |
| s16 | Hoofdstuk 2 — Snel, en dan langzaam | Je bloed brengt de voedingsstoffen naar al je cellen. Daar zijn ze bra… |
| s17 | Samenvatting | Vertering maakt je eten klein. Kauwen maakt stukjes. Enzymen knippen g… |
| s18 | Raadsel | Nu een raadsel. Sommige mensen hebben door een ziekte geen maag meer. … |

Wat er per segment in beeld is: `storyboard.md`.

## Vragen

- q05: Wat moet er nog met zo'n kruimel gebeuren? → goed: a (knippen tot kleine moleculen). Een kruimel is nog veel te groot voor je bloed, ook als je hem fijner kauwt of als je maag hem kneedt. Enzymen moeten de grote moleculen (zoals zetmeel) in kleine moleculen knippen.
- q14: Wat neemt je dikke darm nog op? → goed: c (het water). De voedingsstoffen zijn in de dunne darm al bijna allemaal opgenomen; de dikke darm neemt vooral water op.

De stem noemt de letter ('Antwoord aa.' / 'Antwoord cee.'), dus `antwoordschudden.py` slaat deze vragen over; bij Vragen uit knipt de speler die zin.

## Begrippen

- **vertering**: Voedsel klein maken, zodat je lichaam het kan opnemen.
- **spijsverteringskanaal**: De buis van mond tot anus waar je voedsel doorheen gaat: mond, slokdarm, maag, dunne darm en dikke darm.
- **enzym**: Stof in je verteringssappen die grote moleculen in kleine knipt (bijvoorbeeld in speeksel: zetmeel in kleinere suikers).
- **opname**: Kleine voedingsstoffen gaan door de wand van de dunne darm je bloed in.
- **dunne darm**: Lange, opgevouwen buis waar de meeste vertering en bijna alle opname van voedingsstoffen gebeurt.

## Raadsel

Het slot is een open raadsel: 'Waarom gaat het wel zonder maag, en bijna niet zonder dunne darm?' (iemand zonder maag eet vaker kleine porties; zonder het grootste deel van de dunne darm is vaak voeding via een infuus nodig). Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=4-3`, met modeluitleg daar. In beeld twee naamloze figuranten (castboek `joost` en `passant`), geen oorzaak-label, geen operatie of bloed. De puzzel van de cold open (zoete smaak) wordt in s07 opgelost.

## Waar wat zit

- `src/teken_basis.js`: gedeelde stofsymbolen (`molGlucose`, `molWater`, `energieFlits`, …) en `dierlijkeCel` (s17).
- `src/teken_b43.js` (168 regels): r. 1–31 overgenomen uit lib_anatomie.js (BODY, ANA, AP, anPath, anDense, AN_SLOK, AN_MAAG, AN_LEVER, AN_DIK, anDunPts, AN_TRUNK); r. 33–83 lichaam: `B43_map` (anatomie → castpersonage), `B43_route` (paden mond → anus), `B43_lijf` (personage + romp half doorzichtig + organen, opties `hl`, `weg`, `kneed`), `B43_plek`, `B43_hapPos`, `B43_hap`; r. 85–125 voedsel en moleculen: `B43_broodje`, `B43_zetmeelPos`/`B43_zetmeel` (sep en gloed per binding), `B43_vet`, `B43_kraal`/`B43_eiwit`, `B43_enzym` (kralenketting met inkeping), `B43_kruimel`; r. 127–145 `B43_vat` (bloedvat zonder rode bloedcellen, schaal), `B43_micro`, `B43_wand` (plooiige darmwand); r. 146–168 kantine, tanden, infuus, bordjes, spiercel, kaart.
- `src/scenes_b43.js` (247 regels): r. 1–11 constanten en hulpjes; title r. 13, s01 r. 19, s03 r. 37, s04 r. 51, s06 r. 65, s07 r. 76, s08 r. 89, s09 r. 106, s10 r. 115, s11 r. 132, s12 r. 155 (+ `B43_s12binnen` r. 233), s13 r. 161, s15 r. 167, s16 r. 181, s17 r. 201, s18 r. 220. Cues met `q.on('woord', n)`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck; `bouw.sh` = de cat-regel (kop r. 1–32 uit de pilot `scenes.js`, dan brein, teken, extra, teken_basis, teken_b43, scenes_b43).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_b43.js`, `scenes_b43.js`, `bouw.sh` naar `hw/b43/`; `stem/woordtijden/` → `hw/b43/words/`, `../4-3-voeding-en-vertering/audio/` → `hw/b43/film/4-3-voeding-en-vertering/audio/`. Dan `bash hw/b43/bouw.sh` (samenvoegen, film.py, build_data, build, cuecheck) en terug naar `films/basis/` (`hw/pak_basis.py` of met de hand). Daarna in de repo de vaste scripts (`antwoordtekst.py`, `spelerfix.py`, `microteken.py`, …). Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py b43 <sid>`. Lichaam verschuiven: `B43_N` in scenes_b43.js; organen afstemmen: `B43_map` in teken_b43.js.

## Uitspraak (wachtlijst)

Zie `uitspraak.md`. Blinde Scribe-transcriptie van 10 takes kwam woord voor woord terug; luistercheck nodig voor de klemtoon van moleculen, enzym, glucose en voor 'aa'/'cee'. Niets opnieuw ingesproken.

## Aandachtspunten

- Bij Vragen uit: `scripts/antwoordtekst.py` over de film draaien ('antwoord a: …' en 'antwoord c: …' staan als `regel()`-tag in s06 en s15).
- Woordtijden met silalign: spot-check cues na herinspreken (`cuecheck.py`).
- Noor in outfit 'sport' (zelfde als 2.1); de hap in s01 is een korte beweging van het broodje naar de mond (arm via eigen pose `POSES.b43hap`).
- Moleculen en kruimels zijn symbolen; daarom staat in de Micro-scènes 'NIET OP SCHAAL' en tekent het bloedvat geen rode bloedcellen.
- Raadselfiguranten `joost` en `passant` (geen vaste personages met levensloop); LEVENSLOOP.md niet bijgewerkt (geen vast personage met nieuwe gebeurtenis; Noor alleen lunchend).

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 4), autonoom gebouwd; frisse beeldreview (16 punten) verwerkt; nog niet door Kamiel bekeken.
