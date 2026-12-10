# Diffusie en osmose — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/3-3-diffusie-en-osmose.html` (audio in `3-3-diffusie-en-osmose/audio/`: 17 mp3's) |
| Reeks | Basis biologie, blok 3 Stoffen van het leven, bouwsteen 3-3 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 161 s (17 alinea's, 413 woorden); met titel, hoofdstukkaarten en vragen ± 3.0 min |
| Beeldstijl | Schema voor moleculen, deeltjes en vergelijkingen; Micro alleen in zoomcirkels; Macro kort voor de opening (Part C) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2 cellen, blok 3 moleculen: `atoom`, `watermolecuul`, `glucoseRing`, `zetmeelKetting`, `aminozuurKetting`, `vetMolecuul`, `zoutBlokje`, `beker`, `membraanStuk`), gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`; reeksbrief in `reeksbrief.md` |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind*/oordeel.md`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Feiten vóór het schrijven in `feiten.md`, bronnenlogboek in `bronnen.md` (af vóór het inspreken).

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Je laat een druppel ranja in een glas water vallen. Je roert niet. Toc… |
| s03 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | Kijk heel dichtbij. Water bestaat uit piepkleine deeltjes: watermolecu… |
| s04 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | Bij de druppel zitten veel kleurstofdeeltjes bij elkaar. Daar is de co… |
| s05 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | De deeltjes botsen toevallig alle kanten op. Maar waar veel deeltjes z… |
| s06 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | In heel stil water duurt dat lang. Stroompjes helpen mee. In een piepk… |
| s07 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | Op een gegeven moment is het hele glas even oranje.… |
| s08 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | Wat doen de deeltjes dan? Wat denk je?… |
| q09 | vraag | ze staan stil, want ze zijn klaar · ze gaan door, maar zonder plan · ze gaan door en zoeken een plek |
| s10 | Hoofdstuk 1 — Deeltjes bewegen vanzelf | Antwoord b. De deeltjes staan niet stil, en ze zoeken niets. Alleen ga… |
| s11 | Hoofdstuk 2 — Water door een membraan | Je strooit zout op plakjes komkommer. Na een tijdje ligt er een plasje… |
| s12 | Hoofdstuk 2 — Water door een membraan | Komkommer bestaat uit plantencellen. Om elke cel zit een celmembraan. … |
| s13 | Hoofdstuk 2 — Water door een membraan | Buiten de cel ligt nu veel zout. Ook in de cel zit opgeloste stof, maa… |
| s14 | Hoofdstuk 2 — Water door een membraan | Wat gaat er nu vooral door het membraan? Wat denk je?… |
| q15 | vraag | zout gaat de cel in · water gaat de cel in · water gaat de cel uit |
| s16 | Hoofdstuk 2 — Water door een membraan | Antwoord c. Water gaat naar de kant met de meeste opgeloste stof. Hier… |
| s17 | Hoofdstuk 2 — Water door een membraan | Gaat water dan niet naar de kant met het meeste water? Nee, juist ande… |
| s18 | Hoofdstuk 2 — Water door een membraan | In gewoon water gaat er juist water de cel in. Een dierlijke cel zwelt… |
| s19 | Samenvatting | Kort samengevat. Deeltjes bewegen altijd, zonder doel. Zo verspreiden … |
| s20 | Raadsel | Nu een raadsel. Een rozijn is een gedroogde druif, vol suiker. Je legt… |

## Vragen

- q09: Het hele glas is even oranje. Wat doen de deeltjes dan? → goed: b. De deeltjes bewegen altijd, ook als alles gelijk verdeeld is. Ze hebben geen plan en zoeken niets. Er gaan alleen evenveel deeltjes heen als terug, dus je ziet niets meer veranderen.
- q15: Buiten de cel ligt veel zout. Wat gaat er nu vooral door het membraan? → goed: c. Het membraan laat water makkelijk door en zout bijna niet. Water gaat naar de kant met de meeste opgeloste stof: hier is dat buiten de cel. Dus gaat er water de cel uit. Dat heet osmose.

## Begrippen

- **concentratie**: Hoeveel deeltjes van een stof er in een bepaalde hoeveelheid water (of lucht) zitten.
- **diffusie**: Deeltjes verspreiden zich vanzelf van een hoge naar een lage concentratie.
- **halfdoorlatend**: Een membraan dat water wel doorlaat en veel opgeloste stoffen niet.
- **osmose**: Water gaat door een halfdoorlatend membraan naar de kant met de hoogste concentratie opgeloste stof.
- **opgeloste stof**: Een stof die in water is opgelost, zoals zout of suiker. Je ziet hem niet meer, maar hij zit er wel in.

## Raadsel

Het slot is een open raadsel: 'Nu een raadsel. Een rozijn is een gedroogde druif, vol suiker. Je legt een rozijn een nacht in een glas gewoon water. De volgende ochtend is hij dik en rond. Hoe kan dat? Denk er maar even over na.' Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=3-3`, met zinsstarters en een modeluitleg (`basis/data/3-3.json`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 3).
- `src/teken_b33.js`: eigen tekenfuncties van deze film (voorvoegsel `b33_`); `src/scenes_b33.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`; `src/scenes.js` = samengevoegd.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `storyboard.md` (wat er per segment in beeld is, met de schaal per scène), `qa.md` (kijkrondes en herstel), `reviews/review_beeld.md` (frisse beeldreview), `uitspraak.md` (wachtlijst risicowoorden).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak (`pak_basis.py`).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js` vóór `teken_<d>.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py <d> <reeksbrief>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`. Daarna de scripts uit CLAUDE.md (spelerfix, antwoordtekst, kortantwoord, antwoordletter, antwoordschudden, microteken, flipkaarten, licentie_noot, teller).

## Aandachtspunten

- Woordtijden met silalign: spot-check cues na herinspreken
- Nieuwe risicowoorden op de wachtlijst (uitspraak.md): diffusie, osmose, concentratie (-tie als 'sie'), halfdoorlatend
- Opgeloste stof in de cel = lichtpaarse bolletjes zonder naam (géén suiker: het raadsel gaat over de rozijn); zout = grijze blokjes; kleurstof = oranje klavertje
- De celwand is groen uit de gedeelde plantenCel (script zei oker)
- Kandidaten voor teken_basis.js: b33_slapPlak, b33_eigenStof, b33_kleurstof, b33_glas, b33_rozijn

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 3), autonoom gebouwd met frisse beeldreview en herstel; nog niet door Kamiel bekeken.
