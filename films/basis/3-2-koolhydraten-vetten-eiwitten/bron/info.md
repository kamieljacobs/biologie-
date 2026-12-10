# Koolhydraten, vetten, eiwitten — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/3-2-koolhydraten-vetten-eiwitten.html` (audio in `3-2-koolhydraten-vetten-eiwitten/audio/`: 16 mp3's) |
| Reeks | Basis biologie, blok 3 Stoffen van het leven, bouwsteen 3-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 167 s (16 alinea's, 425 woorden); met titel, hoofdstukkaarten en vragen ± 3.1 min |
| Beeldstijl | Schema voor moleculen, deeltjes en vergelijkingen; Micro alleen in zoomcirkels; Macro kort voor de opening (Part C) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2 cellen, blok 3 moleculen: `atoom`, `watermolecuul`, `glucoseRing`, `zetmeelKetting`, `aminozuurKetting`, `vetMolecuul`, `zoutBlokje`, `beker`, `membraanStuk`), gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`; reeksbrief in `reeksbrief.md` |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind*/oordeel.md`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Feiten vóór het schrijven in `feiten.md`, bronnenlogboek in `bronnen.md` (af vóór het inspreken).

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Je smeert boter op je brood en tikt een ei open. Gewoon ontbijt. Je sp… |
| s03 | Hoofdstuk 1 — Drie keer inzoomen | Eerst het brood. Je zoomt in. Je ziet een lange keten. Die heet zetmee… |
| s04 | Hoofdstuk 1 — Drie keer inzoomen | Waar is zetmeel van gemaakt? Wat denk je?… |
| q05 | vraag | veel kleine suikers, aan elkaar vast · één heel grote suiker, uit één stuk · een eigen stof, los van suiker |
| s06 | Hoofdstuk 1 — Drie keer inzoomen | Antwoord a. De keten bestaat uit kleine ringetjes. Elk ringetje is een… |
| s07 | Hoofdstuk 1 — Drie keer inzoomen | Terug naar je bord. Nu het ei. Je zoomt in. Weer een keten, maar nu va… |
| s08 | Hoofdstuk 1 — Drie keer inzoomen | Is die keten een bolletje? Nee. Een eiwit is een keten van vaak honder… |
| s09 | Hoofdstuk 1 — Drie keer inzoomen | Eiwit is dus niet alleen het wit van een ei. Dat wit is vooral water, … |
| s10 | Hoofdstuk 1 — Drie keer inzoomen | Terug naar je bord. Als laatste de boter. Je zoomt in. Je ziet kopjes … |
| s11 | Hoofdstuk 2 — Wat doen ze? | Elke stof heeft een eigen taak.… |
| s12 | Hoofdstuk 2 — Wat doen ze? | Glucose is brandstof voor je cellen. Je bloed brengt hem overal heen. … |
| s13 | Hoofdstuk 2 — Wat doen ze? | Vet heeft twee taken. Het is een voorraad energie. Ook jouw lichaam be… |
| s14 | Hoofdstuk 2 — Wat doen ze? | Eiwitten zijn bouwstof. Je spieren en je haar zijn gebouwd met eiwitte… |
| s15 | Hoofdstuk 2 — Wat doen ze? | Stel: je hebt van drie stoffen elk één gram. Waar zit de meeste energi… |
| q16 | vraag | in een gram suiker · in een gram vet · in een gram eiwit |
| s17 | Hoofdstuk 2 — Wat doen ze? | Antwoord b. Een gram vet bevat ruim twee keer zoveel energie als een g… |
| s18 | Samenvatting | Kort samengevat. Koolhydraten zijn ketens van glucose: brandstof. Vett… |
| s19 | Raadsel | Nu een raadsel. Een zonnebloempit zit vol vet. Een aardappel zit vol z… |

## Vragen

- q05: Waar is zetmeel van gemaakt? → goed: a. Zetmeel is een lange keten van kleine suikers: glucose. Honderden, soms duizenden zitten aan elkaar vast. Suiker en zetmeel horen dus bij elkaar: samen heten ze koolhydraten.
- q16: Je hebt van drie stoffen elk één gram. Waar zit de meeste energie in? → goed: b. Een gram vet bevat ruim twee keer zoveel energie als een gram suiker, zetmeel of eiwit. Ook eiwit levert energie: energie komt niet alleen uit suiker.

## Begrippen

- **koolhydraat**: Stof uit de groep suikers en zetmeel; brandstof voor je cellen.
- **glucose**: Een kleine suiker; de bouwsteen van zetmeel en de brandstof die je bloed naar je cellen brengt.
- **zetmeel**: Een lange keten van glucose; de voorraad van planten (aardappel, graan).
- **vet**: Stof met per gram veel energie; voorraad, en een soort vet zit in elk celmembraan.
- **eiwit**: Een lange keten van aminozuren die zich opvouwt; bouwstof en werker in je cellen.
- **aminozuur**: Bouwsteen van eiwitten; er zijn twintig soorten.

## Raadsel

Het slot is een open raadsel: 'Nu een raadsel. Een zonnebloempit zit vol vet. Een aardappel zit vol zetmeel. Allebei zijn ze een voorraad voor een nieuwe plant. Een zonnebloempit is klein en licht; vogels nemen hem mee. Een aardappel ligt in de grond. Waarom is vet zo handig voor een klein, licht zaadje? Denk er maar even over na.' Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=3-2`, met zinsstarters en een modeluitleg (`basis/data/3-2.json`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 3).
- `src/teken_b32.js`: eigen tekenfuncties van deze film (voorvoegsel `b32_`); `src/scenes_b32.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`; `src/scenes.js` = samengevoegd.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `storyboard.md` (wat er per segment in beeld is, met de schaal per scène), `qa.md` (kijkrondes en herstel), `reviews/review_beeld.md` (frisse beeldreview), `uitspraak.md` (wachtlijst risicowoorden).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak (`pak_basis.py`).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js` vóór `teken_<d>.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py <d> <reeksbrief>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`. Daarna de scripts uit CLAUDE.md (spelerfix, antwoordtekst, kortantwoord, antwoordletter, antwoordschudden, microteken, flipkaarten, licentie_noot, teller).

## Aandachtspunten

- Woordtijden met silalign: spot-check cues na herinspreken
- Wachtlijst uitspraak (uitspraak.md): glucose (klemtoon op 'ko'), aminozuren, koolhydraten, zetmeel, zonnebloempit, 'Antwoord B'
- Raadsel zonder 'wind' (bronnen.md rij 29: zonnebloempitten hebben geen vruchtpluis); 'vogels nemen hem mee' rust op twee B-bronnen
- Eiwit getekend met b32_eiwit (compacte kluwen), kandidaat om aminozuurKetting in teken_basis.js te vervangen
- Celmembraan 'gemaakt van een soort vet' (fosfolipiden): vereenvoudiging, zie docentdeel
- Titelkaart: puzzle = de cold-openvraag (niet het raadsel)

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 3), autonoom gebouwd met frisse beeldreview en herstel; nog niet door Kamiel bekeken.
