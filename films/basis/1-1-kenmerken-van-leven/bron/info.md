# Kenmerken van leven — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/1-1-kenmerken-van-leven.html` (audio in `1-1-kenmerken-van-leven/audio/`: 16 mp3's) |
| Reeks | Basis biologie, blok 1 Wat is leven?, bouwsteen 1-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 2026-12-10 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 180 s (16 alinea's, 426 woorden); met titel, hoofdstukkaarten en vragen ± 3.6 min |
| Beeldstijl | Schema als basis, Micro in zoomcirkels, Macro kort (Part C); zie `storyboard.md` |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van 2.1 De dierlijke cel); gemaakt door een helper volgens `basis/WERKPROMPT.md`, frisse beeldreview en herstel; reeksbrief in `reeksbrief.md` |

## B15
Behandelingen in `werk/variant-a/b/c.md` plus een combinatie `variant-w.md` (trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, en waar nipt `werk/blind2/`), regels in `films/logboek/mutaties.jsonl`. `script_v2.md` vat bovenaan de rondes en de overnames samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Dit zaad lag een jaar in de kast. Op een nat watje kiemt het na drie d… |
| s03 | Hoofdstuk 1 — Zes kenmerken | Hoe weet je of iets leeft? Biologen kijken naar kenmerken van leven. D… |
| s04 | Hoofdstuk 1 — Zes kenmerken | Er zijn zes kenmerken. Eén: een organisme bestaat uit cellen. Dat zijn… |
| s05 | Hoofdstuk 1 — Zes kenmerken | Twee: stofwisseling. Een organisme neemt stoffen op en zet ze om. Het … |
| s06 | Hoofdstuk 1 — Zes kenmerken | Drie: groei en ontwikkeling. Een kuiken wordt groter en leert vliegen.… |
| s07 | Hoofdstuk 1 — Zes kenmerken | Vijf: reageren op prikkels uit de omgeving, zoals licht of geluid. De … |
| s08 | Hoofdstuk 2 — Jij beslist | Eerst het plantje. Beslis zelf. Het bestaat uit cellen. Het maakt zelf… |
| s09 | Hoofdstuk 2 — Jij beslist | Nu een robotstofzuiger. Hij rijdt door de kamer. Bij een muur draait h… |
| q10 | vraag | zes, want hij beweegt zelf · twee van de zes kenmerken · vier van de zes kenmerken |
| s11 | Hoofdstuk 2 — Jij beslist | Antwoord b. De robot beweegt en reageert op de muur. Maar hij bestaat … |
| s12 | Hoofdstuk 2 — Jij beslist | Je docent biologie zet een glas zout water neer. Er groeit een kristal… |
| s13 | Hoofdstuk 2 — Jij beslist | Dan het droge zaadje uit de kast. Wat is dat zaadje? Wat denk je?… |
| q14 | vraag | nog niet levend: het moet nog kiemen · dood: het lag te lang in de kast · levend: het werkt alleen heel traag |
| s15 | Hoofdstuk 2 — Jij beslist | Antwoord c. Een droog zaadje leeft. Zijn cellen werken heel langzaam. … |
| s16 | Hoofdstuk 2 — Jij beslist | Nog twee. Een houten tafel is gemaakt van een boom. Die boom leefde oo… |
| s17 | Hoofdstuk 2 — Jij beslist | En jij? Ook jij hebt alle zes. Jij bent ook een organisme.… |
| s18 | Samenvatting | Kort samengevat. Organismen bestaan uit cellen. Ze hebben stofwisselin… |
| s19 | Raadsel | Nu een raadsel. Vuur groeit. Het gebruikt zuurstof en geeft afvalstoff… |

## Vragen

- q10: Hoeveel kenmerken van leven heeft de robotstofzuiger? → goed: b. Twee. Hij beweegt en hij reageert op de muur. Maar hij bestaat niet uit cellen, heeft geen stofwisseling, groeit niet en maakt geen nakomelingen. Bewegen alleen is niet genoeg: een robotstofzuiger leeft niet.
- q14: Wat is het droge zaadje in de kast? → goed: c. Levend. In een droog zaadje werken de cellen heel langzaam. Met water komen ze weer op gang en dan kiemt het zaadje. Een organisme laat niet altijd alle kenmerken tegelijk zien, maar wel ergens in zijn leven.

## Begrippen

- **organisme**: Een levend wezen: een plant, dier, schimmel of bacterie.
- **kenmerken van leven**: Eigenschappen die alle organismen hebben: bestaan uit cellen, stofwisseling, groei en ontwikkeling, voortplanting, reageren op prikkels en beweging.
- **cel**: Heel klein bouwsteentje waaruit alle organismen bestaan. Je ziet cellen (bijna altijd) alleen met een microscoop.
- **stofwisseling**: Een organisme neemt stoffen op, zet ze om en geeft afvalstoffen af. Bijvoorbeeld eten, ademen en uitscheiden.
- **prikkel**: Iets uit de omgeving waarop een organisme reageert, zoals licht of geluid.
- **voortplanting**: Nakomelingen maken. De nakomelingen lijken op hun ouders.

## Raadsel

Het slot van de film is een open raadsel. Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=1-1`, met zinsstarters en een modeluitleg (`basis/data/1-1.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (cellen, microscoop) van blok 2.
- `src/teken_b11.js`: eigen tekenfuncties van deze film (voorvoegsel `B11_` of `b11_`); `src/scenes_b11.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bronnen.md`: bronnenlogboek; `storyboard.md`: per segment het beeld en de schaal; `qa.md`: kijkrondes en herstel; `uitspraak.md`: wachtlijst risicowoorden.
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/b11/`; `stem/woordtijden/` → `hw/b11/words/`, `../audio/` → `hw/b11/film/1-1-kenmerken-van-leven/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `python3 bouw/pak_basis.py b11 1-1 'Wat is leven?' <datum>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py b11 <sid>`.

## Geschiedenis

- 1.0 · 2026-12-10: eerste versie (Basis biologie blok 1), autonoom gebouwd; nog niet door Kamiel bekeken.
