# Verbranding in je cellen — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/4-2-verbranding-in-je-cellen.html` (audio in `4-2-verbranding-in-je-cellen/audio/`: 13 mp3's) |
| Reeks | Basis biologie, blok 4 Energie, bouwsteen 4-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) en de reeksbrief blok 4 (`hw/REEKSBRIEF.md`) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea (13 takes, 1306 credits); flow `baSfYjYzvtxNt5tdtzdK`, takes in `stem/gen.json` en `stem/gen_ids.txt` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 177 s (13 alinea's, 438 woorden); met titel, hoofdstukkaarten en vragen 218,6 s (3:39), met Vragen uit 181,0 s |
| Beeldstijl | Schema (trap, lichaam met röntgenblik, stroken, samenvatting, raadsel) en Micro in zoomcirkels en -vlakken (spiervezel, mitochondrium, plantencel), zonder korrel (Part C) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van 2.1 De dierlijke cel); reekstekeningen en stofsymbolen in `src/teken_basis.js` (gedeeld door 4.1–4.3, niet aangepast); lichaam met organen uit `personages/lib_anatomie.js` (kopie in `src/lib_anatomie.js`) als röntgenblik over Noor |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `trekking.txt`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, `werk/blind2/`). Het script (`script_v2.md`) vat bovenaan de rondes en wat is overgenomen samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Je rent de trap op. Boven sta je te hijgen. Je ademt ineens veel snell… |
| s03 | Hoofdstuk 1 — Waar gebeurt het? | Je lichaam haalt energie uit je eten. Dat heet verbranding. Daarvoor h… |
| q04 | vraag | in je longen · in je maag · in je cellen |
| s05 | Hoofdstuk 1 — Waar gebeurt het? | Antwoord c. De verbranding gebeurt in je cellen. Bijna al je cellen do… |
| s06 | Hoofdstuk 1 — Waar gebeurt het? | Zoom in op een spiercel in je been. Daarin liggen veel mitochondriën. … |
| s07 | Hoofdstuk 1 — Waar gebeurt het? | Kort gezegd: glucose plus zuurstof wordt koolstofdioxide plus water. D… |
| s08 | Hoofdstuk 1 — Waar gebeurt het? | Een kampvuur gebruikt ook zuurstof. Het maakt ook koolstofdioxide en w… |
| s09 | Hoofdstuk 1 — Waar gebeurt het? | Terug naar de trap. Je beenspieren werken dan hard. Ze verbranden veel… |
| s10 | Hoofdstuk 2 — Verbrandt een plant ook? | Het koolstofdioxide zweeft naar buiten, naar een blad. Een plant gebru… |
| s11 | Hoofdstuk 2 — Verbrandt een plant ook? | Een plant maakt zijn eigen glucose. Verbrandt een plant ook glucose? W… |
| q12 | vraag | ja, zowel overdag als 's nachts · nee, een plant doet alleen fotosynthese · ja, maar alleen in de nacht |
| s13 | Hoofdstuk 2 — Verbrandt een plant ook? | Antwoord a. Ook planten verbranden glucose, dag en nacht. Hun cellen h… |
| s14 | Hoofdstuk 2 — Verbrandt een plant ook? | Zet een plant een nacht in een dichte bak, zegt de docent. In het donk… |
| s15 | Samenvatting | Kort samengevat. Verbranding gebeurt in je cellen, in de mitochondriën… |
| s16 | Raadsel | Nu een raadsel. Wie afvalt, raakt vet kwijt. Maar waar blijft dat vet?… |

Per segment wat er in beeld is: `storyboard.md`.

## Vragen

- q04: Waar in je lichaam gebeurt de verbranding? → goed: c. De verbranding gebeurt in je cellen, in de mitochondriën. Bijna al je cellen doen het. In je longen komt de zuurstof alleen binnen; je bloed brengt hem naar je cellen.
- q12: Verbrandt een plant ook glucose? → goed: a. Ja. Plantencellen hebben ook mitochondriën en verbranden glucose, dag en nacht. Overdag doet de plant daarnaast fotosynthese; 's nachts stopt de fotosynthese, maar de verbranding gaat door.

## Begrippen

- **verbranding**: In je cellen wordt glucose met zuurstof afgebroken tot koolstofdioxide en water; daarbij komt energie vrij. In je boek heet dit ook wel dissimilatie.
- **mitochondrium**: Onderdeel van een cel waar de verbranding gebeurt. Meervoud: mitochondriën. Spiercellen hebben er veel.
- **energie**: Wat je cellen nodig hebben om te werken: bewegen, groeien, warm blijven. Bij verbranding komt energie vrij uit glucose.
- **ademhaling**: Lucht in- en uitademen: zuurstof komt via je longen in je bloed, koolstofdioxide gaat eruit.
- **glucose**: Een suiker uit je eten; de brandstof voor de verbranding in je cellen.

## Raadsel

Het slot van de film is een open raadsel ('Wie afvalt, raakt vet kwijt. Het meeste vet verlaat je lichaam als je uitademt. Hoe kan dat?'). Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=4-2`, met een modeluitleg. Bron: Meerman & Brown (BMJ 2014), zie `bronnen.md` (nr 22, 23).

## Waar wat zit

Regelnummers in `4-2-verbranding-in-je-cellen.html` (gebouwde film, versie 1.0):

| Scène | Regel |
|---|---|
| `title` | 3044 |
| `s01` | 3050 |
| `s03` | 3059 |
| `s05` | 3073 |
| `s06` | 3083 |
| `s07` | 3104 |
| `s08` | 3112 |
| `s09` | 3136 |
| `s10` | 3156 |
| `s11` | 3177 |
| `s13` | 3185 |
| `s14` | 3199 |
| `s15` | 3215 |
| `s16` | 3239 |
| `B42_noorXray` (röntgenblik) | 2993 |
| `B42_spiervezel` | 2872 |
| `B42_plantCel` | 2940 |
| `vergelijking` / stofsymbolen (teken_basis) | 2785 / 2759 |

- `src/teken_b42.js`: eigen tekeningen (trappenhuis, ademwolkjes, röntgenblik `B42_noorXray` met `XP()` = anatomie-coördinaten → beeld, spiervezel op schaal, kampvuur, vetdruppel, boom/blad/gebouw, plantencel met kleine mitochondriën, bak/kamerplant/CO₂-meter, `B42_strookPos`).
- `src/scenes_b42.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`; `B42_strook` tekent een strook uit vaste posities (voor het spiegelen in s10).
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck; `bouw.sh` = de cat-regel van deze film.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_b42.js`, `scenes_b42.js`, `lib_anatomie.js`, `bouw.sh` naar `hw/b42/`; `stem/woordtijden/` → `hw/b42/words/`, `../4-2-verbranding-in-je-cellen/audio/` → `hw/b42/film/4-2-verbranding-in-je-cellen/audio/`. Dan `b42/bouw.sh` (scenes samenvoegen: kop regels 1–32 van `scenes.js`, brein, teken, extra, `lib_anatomie.js`, `teken_basis.js`, `teken_b42.js`, `scenes_b42.js`; `film.py`; `build_data.py`; `build.py`), `cuecheck.py b42 b42/scenes_b42.js`, stills met `stills.py b42 <map> contact` + `sheet.py`. Daarna de spelerscripts uit CLAUDE.md (antwoordtekst, kortantwoord, antwoordletter, spelerfix, antwoordschudden, microteken). Nieuwe tekst = alleen die alinea opnieuw inspreken (één take, stem-invoer = veld `voice` in `segments.json`) en `silalign.py b42 <sid>`. Let op: hw/engine had geen `scenes.js`; `bouw.sh` las de kop uit de pilot 2.1.

## Uitspraak (wachtlijst)

Stem-invoer met de vervangregels uit `films/uitspraak.json` (koolstofdioxide → 'koolstofdie-oxide', antwoordletters 'cee', 'aa'). Blinde Scribe-transcriptie van s05, s06, s08, s10, s13, s15: alles goed terug (koolstofdioxide, mitochondriën, glucose, dissimilatie, fotosynthese, 's Nachts, antwoord C/A). Luistercheck nog nodig voor de klemtoon van **mitochondriën** en **dissimilatie** (nieuw risicowoord, s06). Details: `uitspraak.md`.

## Aandachtspunten

- Röntgenblik: de anatomie (7,3 koppen) ligt over het castpersonage (6,1 koppen); romp en benen apart geschaald, armvaten weggelaten.
- Woordtijden met silalign: spot-check cues na herinspreken.
- Serieregel bovenin: BASIS · blok 4 energie · 4.2.
- Antwoordtags 'antwoord c: …' / 'antwoord a: …' bij Vragen uit: `scripts/antwoordtekst.py`.
- Getallen en bronnen: `bronnen.md` (bewering 1–23, 30–32).

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 4), autonoom gebouwd door een helper; frisse beeldreview verwerkt (röntgenblik op Noor, dissimilatie in beeld, gevulde beelden op t = 0); nog niet door Kamiel bekeken.
