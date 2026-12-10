# Zo werkt Basis biologie — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/0-zo-werkt-basis-biologie.html` (audio in `0-zo-werkt-basis-biologie/audio/`: 11 mp3's) |
| Reeks | Basis biologie, blok 2 De cel (handleidingfilm) |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 80 s (11 alinea's, 225 woorden); met titel, hoofdstukkaarten en vragen ± 1.8 min |
| Beeldstijl | Schema |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van Sport 9, juni-versie van de referentiespeler met Vragen aan/uit); reekstekeningen in `src/teken_basis.js` (gedeeld door 2.1–2.3 en gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`) |

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Nog nooit biologie gehad, en nu zit je in de vierde? Geen probleem. Me… |
| s03 | Hoofdstuk 1 — De leerlijn | De leerlijn heeft acht blokken. Elk blok heeft drie bouwstenen. Een bo… |
| s04 | Hoofdstuk 2 — Elke bouwsteen: vier stappen | Elke bouwsteen gaat altijd op dezelfde manier. Zo hoef je niet na te d… |
| s05 | Hoofdstuk 2 — Elke bouwsteen: vier stappen | Stap één: je kijkt een film van drie à vier minuten. Aan het eind krij… |
| s06 | Hoofdstuk 2 — Elke bouwsteen: vier stappen | Stap twee: je haalt op wat je zag, met vier korte vragen. Zit je fout,… |
| s07 | Hoofdstuk 2 — Elke bouwsteen: vier stappen | Stap drie: je vult drie kaarten aan. Op de eerste kaart is bijna alles… |
| s08 | Hoofdstuk 2 — Elke bouwsteen: vier stappen | Stap vier: je lost het raadsel op. Je schrijft een paar zinnen, met zi… |
| s09 | Hoofdstuk 3 — Van basis naar expert | Bij elke bouwsteen zie je hoe ver je bent. Hij kleurt van basis naar e… |
| s10 | Hoofdstuk 3 — Van basis naar expert | Na drie bouwstenen maak je de blokkaart. Daarop verbind je alle begrip… |
| s11 | Hoofdstuk 3 — Van basis naar expert | Je voortgang blijft op je eigen apparaat. Werk je liever op papier? El… |
| s12 | Hoofdstuk 3 — Van basis naar expert | Kies een blok dat open staat, en begin bij de eerste bouwsteen. Succes… |

## Vragen


## Begrippen

- **bouwsteen**: Een onderdeel van de leerlijn van ongeveer een kwartier: een film, vier vragen, drie aanvulkaarten en een raadsel.
- **blokkaart**: Een begrippenkaart na drie bouwstenen. Daarop verbind je alle begrippen van het blok met pijlen.

## Raadsel



## Waar wat zit

- `src/teken_basis.js`: gedeelde celtekeningen (`dierlijkeCel`, `plantenCel`, `bacterieCel`, `lichtMicroscoop`).
- `src/teken_b00.js`: eigen tekenfuncties van deze film; `src/scenes_b00.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `hw/pak_basis.py` (of met de hand) terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Geen B15 (handleiding), uitzondering in films/logboek/b15_uitzonderingen.jsonl
- Toont alleen blok 2 als open: bijwerken als er meer blokken open gaan

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (pilot Basis biologie blok 2), autonoom gebouwd; nog niet door Kamiel bekeken.
