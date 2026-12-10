# Onderzoek opzetten — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/8-1-onderzoek-opzetten.html` (audio in `8-1-onderzoek-opzetten/audio/`: 14 mp3's) |
| Reeks | Basis biologie, blok 8 Werken als bioloog, bouwsteen 8-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 142 s (14 alinea's, 375 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Macro kort (keuken met deeg), verder Schema (drie waterbakken met gistflessen, kleurtaal teal/koraal/grijs); Micro alleen in één zoomcirkel (gistcellen) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 8: `gistFles`, `waterbak`, `grafiek`, `tabel`, `binasBoek`, `gistCellen`; kleurtaal teal = verander je / x-as, koraal = meet je / y-as, grijs = gelijk houden) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Twee kommen deeg. Eén bij de verwarming, één op de koude vensterbank. … |
| s03 | Hoofdstuk 1 — Van vraag naar hypothese | In deeg zit gist. Gist is een levende schimmel van één cel. Gist eet s… |
| s04 | Hoofdstuk 1 — Van vraag naar hypothese | In het lokaal meet je dat met een fles. Doe er gist, suiker en water i… |
| s05 | Hoofdstuk 1 — Van vraag naar hypothese | Eerst een onderzoeksvraag, zegt de docent. Die zegt wat je verandert e… |
| s06 | Hoofdstuk 1 — Van vraag naar hypothese | Daarna de hypothese. Welke zin is een goede hypothese? Wat denk je?… |
| q07 | vraag | Gist maakt gas, want hij eet de suiker op. · Maakt gist meer gas als het water warm is? · Warm water geeft meer gas, want warmte versnelt gist. |
| s08 | Hoofdstuk 1 — Van vraag naar hypothese | Antwoord c. Een hypothese is geen vraag. Het is een verwachting over j… |
| s09 | Hoofdstuk 2 — Variabelen | Nu de proef. Wat jij expres verandert, heet de onafhankelijke variabel… |
| s10 | Hoofdstuk 2 — Variabelen | Wat je meet, heet de afhankelijke variabele. Dat is de grootte van de … |
| s11 | Hoofdstuk 2 — Variabelen | De rest houd je gelijk. Evenveel gist, suiker en water, dezelfde fless… |
| s12 | Hoofdstuk 2 — Variabelen | Eén fles per temperatuur, is dat genoeg? Wat denk je?… |
| q13 | vraag | Nee, neem drie flessen per temperatuur. · Ja, als je de ballon heel precies meet. · Nee, gebruik een grotere ballon. |
| s14 | Hoofdstuk 2 — Variabelen | Antwoord a. Eén fles kan toevallig afwijken. Daarom herhaal je de proe… |
| s15 | Hoofdstuk 2 — Variabelen | Een uur later. Bij tien graden: kleine ballonnen. Bij dertig graden: g… |
| s16 | Samenvatting | Zo zet je een onderzoek op. Een onderzoeksvraag. Een hypothese met een… |
| s17 | Raadsel | Nu een raadsel. Twee leerlingen willen weten of planten beter groeien … |

## Vragen

- q07: Welke zin is een goede hypothese? → goed: c. c. Een hypothese is een verwachting over je proef, met een reden erbij: warm water geeft meer gas, want warmte versnelt gist. Zin b is een vraag, geen verwachting. Zin a heeft wel een reden, maar zegt niets over wat je verwacht in je proef.
- q13: Eén fles per temperatuur: is dat genoeg? → goed: a. a. Nee. Eén fles kan toevallig afwijken, bijvoorbeeld omdat de ballon lekt. Daarom herhaal je de proef: drie flessen per temperatuur. Heel precies meten of een grotere ballon helpt daar niet tegen.

## Begrippen

- **onderzoeksvraag**: De vraag die je met je proef wilt beantwoorden. Erin staat wat je verandert en wat je meet.
- **hypothese**: Wat je verwacht dat de uitkomst is, met een reden erbij. Geen vraag.
- **variabele**: Iets in je proef dat kan veranderen.
- **onafhankelijke variabele**: Wat jij expres verandert (hier: de temperatuur van het water).
- **afhankelijke variabele**: Wat je meet; het hangt af van wat jij verandert (hier: de grootte van de ballon).

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=8-1`, met zinsstarters en een modeluitleg (`basis/data/8-1.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b81.js`: eigen tekenfuncties; `src/scenes_b81.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Meetgrootheid in het blok = hoogte van de ballon boven de hals (de stem zegt grootte; geen nieuwe opname nodig)
- De ballonnen tonen voorbeeldmetingen (10 °C 4 cm, 30 °C 22 cm, 50 °C 2 cm), gelijk aan 8.2
- Vragen uit: B81_antw toont bij state.vragen === uit alleen de inhoud; in s08 vallen de kaarten a/b weg
- Wachtlijst uitspraak: hypothese (klemtoon), B in plant B, onafhankelijke/afhankelijke variabele

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 8), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
