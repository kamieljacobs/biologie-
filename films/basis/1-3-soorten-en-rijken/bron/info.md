# Ordenen: soorten en rijken — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/1-3-soorten-en-rijken.html` (audio in `1-3-soorten-en-rijken/audio/`: 14 mp3's) |
| Reeks | Basis biologie, blok 1 Wat is leven?, bouwsteen 1-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 2026-12-10 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 170 s (14 alinea's, 415 woorden); met titel, hoofdstukkaarten en vragen ± 3.4 min |
| Beeldstijl | Schema als basis, Micro in zoomcirkels, Macro kort (Part C); zie `storyboard.md` |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van 2.1 De dierlijke cel); gemaakt door een helper volgens `basis/WERKPROMPT.md`, frisse beeldreview en herstel; reeksbrief in `reeksbrief.md` |

## B15
Behandelingen in `werk/variant-a/b/c.md` plus een combinatie `variant-w.md` (trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, en waar nipt `werk/blind2/`), regels in `films/logboek/mutaties.jsonl`. `script_v2.md` vat bovenaan de rondes en de overnames samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Miljoenen soorten, en jij moet ze ordenen. Jij bent nu de bioloog.… |
| s03 | Hoofdstuk 1 — Eén soort of twee? | Je eerste sorteerregel. Organismen horen bij dezelfde soort als ze sam… |
| s04 | Hoofdstuk 1 — Eén soort of twee? | Twee merels krijgen jongen, en die jongen ook weer. Eén soort dus.… |
| s05 | Hoofdstuk 1 — Eén soort of twee? | Nu twee honden. Een chihuahua komt nog niet tot je kuit. Een Duitse he… |
| q06 | vraag | twee soorten, want ze zien er anders uit · één soort, want hun pups krijgen later pups · één soort, want het zijn allebei honden |
| s07 | Hoofdstuk 1 — Eén soort of twee? | Antwoord b. De chihuahua en de Duitse herder gaan op één stapel. Ze ku… |
| s08 | Hoofdstuk 1 — Eén soort of twee? | Dan drie kaartjes: merel, blackbird en Amsel. Drie soorten? Nee, één s… |
| s09 | Hoofdstuk 2 — Sorteren in rijken | Geslachten leg je weer samen in grotere groepen. Steeds kijk je naar k… |
| s10 | Hoofdstuk 2 — Sorteren in rijken | De grote hoofdgroepen heten rijken. Jij krijgt vijf bakken: dieren, pl… |
| s11 | Hoofdstuk 2 — Sorteren in rijken | Waar leg je de mens en de merel? Bij de dieren. Dieren eten andere org… |
| s12 | Hoofdstuk 2 — Sorteren in rijken | Dan de paddenstoel. In welke bak hoort de paddenstoel? Wat denk je?… |
| q13 | vraag | bij de schimmels, want hij is niet groen · bij de planten, want hij staat in de grond · bij de dieren, want hij is geen plant |
| s14 | Hoofdstuk 2 — Sorteren in rijken | Antwoord a. De docent haalt de paddenstoel uit de plantenbak. Een padd… |
| s15 | Hoofdstuk 2 — Sorteren in rijken | Bacteriën zijn heel klein en hebben maar één cel. Dit pantoffeldiertje… |
| s16 | Samenvatting | Organismen van één soort krijgen samen vruchtbare jongen. Elke soort h… |
| s17 | Raadsel | Nu een raadsel. Een paard en een ezel kunnen samen een jong krijgen: e… |

## Vragen

- q06: Een chihuahua en een Duitse herder: één soort of twee? → goed: b. Het is één soort. Ze kunnen samen pups krijgen, en die pups kunnen later zelf ook pups krijgen. Hoe een dier eruitziet, beslist niet welke soort het is. 'Het zijn allebei honden' is ook geen goede reden: soorten die op elkaar lijken, kunnen best verschillende soorten zijn.
- q13: In welke bak hoort de paddenstoel? → goed: a. Een paddenstoel hoort bij de schimmels. Hij heeft geen bladgroen en maakt dus geen voedsel met licht. Hij haalt zijn voedsel uit wat hij afbreekt, zoals dood blad. Dat hij stilstaat in de grond, maakt hem nog geen plant.

## Begrippen

- **soort**: Een groep organismen die samen vruchtbare nakomelingen kunnen krijgen.
- **vruchtbaar**: Kan zelf ook nakomelingen krijgen.
- **wetenschappelijke naam**: Naam uit twee delen (geslachtsnaam + soortnaam), overal ter wereld hetzelfde. Bijvoorbeeld Homo sapiens.
- **geslacht**: Een groepje soorten die erg op elkaar lijken. Het eerste deel van de wetenschappelijke naam is de naam van het geslacht.
- **rijk**: Een van de grote hoofdgroepen waarin biologen organismen indelen: dieren, planten, schimmels, bacteriën en protisten.
- **schimmel**: Organisme zonder bladgroen dat voedsel opneemt uit wat het afbreekt. Bijvoorbeeld paddenstoel, gist en schimmel op brood.

## Raadsel

Het slot van de film is een open raadsel. Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=1-3`, met zinsstarters en een modeluitleg (`basis/data/1-3.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (cellen, microscoop) van blok 2.
- `src/teken_b13.js`: eigen tekenfuncties van deze film (voorvoegsel `B13_` of `b13_`); `src/scenes_b13.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bronnen.md`: bronnenlogboek; `storyboard.md`: per segment het beeld en de schaal; `qa.md`: kijkrondes en herstel; `uitspraak.md`: wachtlijst risicowoorden.
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/b13/`; `stem/woordtijden/` → `hw/b13/words/`, `../audio/` → `hw/b13/film/1-3-soorten-en-rijken/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `python3 bouw/pak_basis.py b13 1-3 'Wat is leven?' <datum>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py b13 <sid>`.

## Geschiedenis

- 1.0 · 2026-12-10: eerste versie (Basis biologie blok 1), autonoom gebouwd; nog niet door Kamiel bekeken.
