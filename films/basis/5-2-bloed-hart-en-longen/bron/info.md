# Bloed, hart en longen — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/5-2-bloed-hart-en-longen.html` (audio in `5-2-bloed-hart-en-longen/audio/`: 17 mp3's) |
| Reeks | Basis biologie, blok 5 Je lichaam als systeem, bouwsteen 5-2 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken 169 s (17 alinea's, 446 woorden); met titel, hoofdstukkaarten en vragen ± 3 min |
| Beeldstijl | Schema (lichaam, hart, bloedbaan) + Micro in zoomcirkels + Macro kort (fiets, klas) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Een heuvel op, op de fiets. Je benen trappen hard. Maar je gaat ook hi… |
| s03 | Hoofdstuk 1 — Volg een rode bloedcel | Leg twee vingers op je pols, zegt de docent bij het bord. Elke tik is … |
| s04 | Hoofdstuk 1 — Volg een rode bloedcel | Bloed van het hart af stroomt door slagaders. Bloed naar het hart toe … |
| s05 | Hoofdstuk 1 — Volg een rode bloedcel | Volg één rode bloedcel. Rode bloedcellen vervoeren zuurstof. Ze drijve… |
| s06 | Hoofdstuk 1 — Volg een rode bloedcel | In je beenspier zijn de bloedvaten heel dun: haarvaten. De rode bloedc… |
| s07 | Hoofdstuk 1 — Volg een rode bloedcel | Dan gaat de cel door een ader terug naar je hart. Bij je pols lijken a… |
| q08 | vraag | Blauw, want er zit weinig zuurstof in. · Felrood, want het komt net uit het hart. · Donkerrood, want er zit weinig zuurstof in. |
| s09 | Hoofdstuk 1 — Volg een rode bloedcel | Antwoord c. Bloed met weinig zuurstof is donkerrood. Bloed is nooit bl… |
| s10 | Hoofdstuk 2 — Via de longen terug | Je rode bloedcel komt in de rechterhelft van je hart. Je hart is een s… |
| s11 | Hoofdstuk 2 — Via de longen terug | De rechterhelft pompt het bloed naar je longen. Door een slagader, wan… |
| s12 | Hoofdstuk 2 — Via de longen terug | In je longen zitten piepkleine blaasjes: longblaasjes. Om elk blaasje … |
| s13 | Hoofdstuk 2 — Via de longen terug | Inademen doen je longen niet zelf. Een spier eronder trekt samen: je m… |
| s14 | Hoofdstuk 2 — Via de longen terug | Wat zit er in de lucht die je uitademt? Wat denk je?… |
| q15 | vraag | Geen zuurstof meer, en alleen koolstofdioxide. · Nog veel zuurstof, en meer koolstofdioxide. · Weinig zuurstof, en minder koolstofdioxide. |
| s16 | Hoofdstuk 2 — Via de longen terug | Antwoord b. Uitgeademde lucht bevat nog veel zuurstof. Alleen een deel… |
| s17 | Hoofdstuk 2 — Via de longen terug | Je rode bloedcel gaat naar de linkerhelft van je hart. Die pompt het b… |
| s18 | Terug op de heuvel | Op de heuvel hebben je beenspieren veel meer zuurstof nodig. Daarom ad… |
| s19 | Samenvatting | Rode bloedcellen vervoeren zuurstof. In je longblaasjes gaat zuurstof … |
| s20 | Raadsel | Nu een raadsel. Sommige mensen wonen hun hele leven in de Andes. Dat i… |

## Vragen

- q08: Bij je pols lijken aders blauw. Welke kleur heeft het bloed in je aders? → goed: c. c. Donkerrood. Bloed met weinig zuurstof is donkerrood, nooit blauw. Een ader lijkt alleen blauw doordat je er door je huid heen naar kijkt. Het bloed in een ader komt niet net uit het hart: het stroomt juist naar het hart toe.
- q15: Wat zit er in de lucht die je uitademt? → goed: b. b. Nog veel zuurstof, en meer koolstofdioxide. Maar een deel van de zuurstof gaat in je longblaasjes je bloed in; de rest adem je weer uit. Koolstofdioxide gaat van je bloed naar de lucht, dus daar zit meer van in.

## Begrippen

- **longblaasje**: Piepklein blaasje in je longen. Hier gaat zuurstof je bloed in en koolstofdioxide eruit.
- **rode bloedcel**: Cel in je bloed die zuurstof vervoert.
- **bloedplasma**: Het vocht van je bloed. Het vervoert voedingsstoffen en afvalstoffen.
- **slagader**: Bloedvat dat bloed van het hart af voert.
- **ader**: Bloedvat dat bloed naar het hart toe voert.
- **haarvat**: Heel dun bloedvat. Hier wisselt het bloed stoffen uit met de cellen.
- **middenrif**: Spier onder je longen. Als hij samentrekt, adem je in.

## Raadsel

Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b=5-2`, met zinsstarters en een modeluitleg (`basis/data/5-2.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).
- `src/teken_b52.js`: eigen tekenfuncties; `src/scenes_b52.js`: één functie per alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.
- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.

## Aandachtspunten

- Ronde 2 nipt: Claude koos in autonome modus de combinatie (geraamte: één rode bloedcel volgen); Kamiel kan nog kiezen
- fietser: het rugdeel van het castboek-zijaanzicht kan bij vooroverbuigen als cape lezen
- Andes-raadsel: meer rode bloedcellen is een vereenvoudiging (gemeten wordt vooral hemoglobine); zie bronnen.md

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 5), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.
