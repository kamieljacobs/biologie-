# Atomen, moleculen en water — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/3-1-atomen-moleculen-en-water.html` (audio in `3-1-atomen-moleculen-en-water/audio/`: 17 mp3's) |
| Reeks | Basis biologie, blok 3 Stoffen van het leven, bouwsteen 3-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 148 s (17 alinea's, 379 woorden); met titel, hoofdstukkaarten en vragen ± 2.8 min |
| Beeldstijl | Schema voor moleculen, deeltjes en vergelijkingen; Micro alleen in zoomcirkels; Macro kort voor de opening (Part C) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2 cellen, blok 3 moleculen: `atoom`, `watermolecuul`, `glucoseRing`, `zetmeelKetting`, `aminozuurKetting`, `vetMolecuul`, `zoutBlokje`, `beker`, `membraanStuk`), gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`; reeksbrief in `reeksbrief.md` |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind*/oordeel.md`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Feiten vóór het schrijven in `feiten.md`, bronnenlogboek in `bronnen.md` (af vóór het inspreken).

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Je staat op een weegschaal. Ruim de helft van wat je weegt, is water. … |
| s03 | Hoofdstuk 1 — Alles is atomen | Kijk heel dichtbij naar je hand. Eerst zie je cellen. Kijk nog verder.… |
| s04 | Hoofdstuk 1 — Alles is atomen | Alles is van atomen gemaakt. De natuur kent zo'n negentig soorten. Jij… |
| s05 | Hoofdstuk 1 — Alles is atomen | Wat voor atomen zitten er in jou? Wat denk je?… |
| q06 | vraag | eigen soorten, die alleen levende dingen hebben · levende deeltjes, een soort hele kleine cellen · dezelfde soorten als in lucht en water |
| s07 | Hoofdstuk 1 — Alles is atomen | Antwoord c. Jouw atomen zijn van dezelfde soorten als die in lucht, wa… |
| s08 | Hoofdstuk 1 — Alles is atomen | Is een atoom hetzelfde als een molecuul? Nee. Atomen zitten in kleine … |
| s09 | Hoofdstuk 1 — Alles is atomen | Neem water. Een watermolecuul bestaat uit twee waterstofatomen en één … |
| s10 | Hoofdstuk 2 — Water lost op | Je lichaam is voor ongeveer zestig procent water. Een cel zelfs voor o… |
| s11 | Hoofdstuk 2 — Water lost op | Je gooit een suikerklontje in je thee en roert. Even later zie je het … |
| s12 | Hoofdstuk 2 — Water lost op | Waar is de suiker nu? Wat denk je?… |
| q13 | vraag | nog in de thee, in losse deeltjes · weg, er is niets meer van over · in water veranderd, geen suiker meer |
| s14 | Hoofdstuk 2 — Water lost op | Antwoord a. De suiker zit nog in de thee. Je proeft hem: de thee is zo… |
| s15 | Hoofdstuk 2 — Water lost op | Zet je zoete thee twee dagen in de zon? Het water verdampt. Er blijft … |
| s16 | Hoofdstuk 2 — Water lost op | Zo vervoert water ook stoffen in jou. Je bloed is vooral water, met zo… |
| s17 | Hoofdstuk 2 — Water lost op | En als iets op is? Kijk naar een kampvuur. Het hout lijkt bijna weg. D… |
| s18 | Hoofdstuk 2 — Water lost op | Atomen verdwijnen niet. Moleculen vallen uit elkaar. Met dezelfde atom… |
| s19 | Samenvatting | Kort samengevat. Alles is gemaakt van atomen, ook jij. Een groepje ato… |
| s20 | Raadsel | Nu een raadsel. Je eet een boterham met kaas. Een paar weken later zit… |

## Vragen

- q06: Wat voor atomen zitten er in jou? → goed: c. Jouw atomen zijn van dezelfde soorten als die in lucht, water en je telefoon. Er bestaan geen speciale 'levende' atomen, en een atoom leeft zelf niet: leven begint pas bij de cel.
- q13: Waar is de suiker nu? → goed: a. De suiker zit nog in de thee: het klontje is uiteengevallen in losse suikermoleculen tussen de watermoleculen. Je proeft het (zoet), de weegschaal wijst hetzelfde aan, en als het water verdampt, blijft de suiker achter.

## Begrippen

- **atoom**: Het kleinste deeltje van een stof dat bij een scheikundige verandering niet verandert; er zijn zo'n 90 soorten in de natuur.
- **molecuul**: Een groepje atomen dat stevig aan elkaar vastzit.
- **watermolecuul**: Twee waterstofatomen en één zuurstofatoom (H₂O).
- **oplossen**: Een stof valt uiteen in losse deeltjes die zich tussen de watermoleculen verspreiden; de stof is niet weg.
- **oplosmiddel**: De vloeistof waarin een stof oplost; in levende wezens is dat water.

## Raadsel

Het slot is een open raadsel: 'Nu een raadsel. Je eet een boterham met kaas. Een paar weken later zitten atomen uit die boterham in je eigen spieren. Hoe kunnen atomen uit brood en kaas een deel van jou worden? Denk er maar even over na.' Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=3-1`, met zinsstarters en een modeluitleg (`basis/data/3-1.json`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 3).
- `src/teken_b31.js`: eigen tekenfuncties van deze film (voorvoegsel `b31_`); `src/scenes_b31.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`; `src/scenes.js` = samengevoegd.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `storyboard.md` (wat er per segment in beeld is, met de schaal per scène), `qa.md` (kijkrondes en herstel), `reviews/review_beeld.md` (frisse beeldreview), `uitspraak.md` (wachtlijst risicowoorden).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak (`pak_basis.py`).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js` vóór `teken_<d>.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py <d> <reeksbrief>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`. Daarna de scripts uit CLAUDE.md (spelerfix, antwoordtekst, kortantwoord, antwoordletter, antwoordschudden, microteken, flipkaarten, licentie_noot, teller).

## Aandachtspunten

- Woordtijden met silalign: spot-check cues na herinspreken
- Uitspraak: 'neguntig' (uitspraak.json); geen nieuwe risicowoorden, blinde Scribe-check op 7 takes zonder meldingen
- Indampen 'twee dagen in de zon' geldt voor een dun laagje op een schoteltje (KNMI); in beeld een schoteltje, docentdeel noemt dat een vol glas langer duurt
- Suiker in de thee = sucrose (zeshoek + vijfhoek, b31_sucrose), ± 3× zo groot als water; geen suiker in het cytoplasma (raadsel)
- Kandidaten voor teken_basis.js: b31_sucrose, b31_suikerKlontje, b31_silhouetVul

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 3), autonoom gebouwd met frisse beeldreview en herstel; nog niet door Kamiel bekeken.
