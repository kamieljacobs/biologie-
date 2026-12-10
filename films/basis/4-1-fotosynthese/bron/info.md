# Fotosynthese — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/4-1-fotosynthese.html` (audio in `4-1-fotosynthese/audio/`: 16 mp3's) |
| Reeks | Basis biologie, blok 4 Energie, bouwsteen 4-1 |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | 1.0 · december 2026 · 10 december 2026 |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) en D5 |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea (16 takes, 1290 credits); flow 'Basis 4.1 Fotosynthese' (`M0iApMPicUigZQC7sqvc`); takes in `stem/gen.json`, `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py` (stiltes ↔ leestekens), in `stem/woordtijden/` |
| Duur | gesproken 184 s (16 alinea's, 448 woorden); met titel, hoofdstukkaarten en vragen ± 3,3 min (geschat) |
| Beeldstijl | Macro (wilg in het gras, cold open; klein Macro-vak in s15), Schema (proef, klaslokaal, keukenstrook, woordvergelijking, samenvatting, raadsel), Micro alleen in zoomcirkels (blad → plantencellen → bladgroenkorrel) (Part C, D5) |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine uit `films/basis/2-1-de-dierlijke-cel/bron/`); stofsymbolen en vergelijkingsstrook uit `src/teken_basis.js` (gedeeld door 4.1–4.3) |

## B15
Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `trekking.txt`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, `werk/blind2/`). Het script (`script_v2.md`) vat bovenaan de rondes samen en wat is overgenomen. Feitencontrole in `bronnen.md`.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
| s01 | Cold open | Jij eet elke dag. Een boom heeft geen mond en geen maag. Toch groeit h… |
| s03 | Hoofdstuk 1 — Een boom op de weegschaal | Bijna vierhonderd jaar geleden zocht een onderzoeker het uit. Hij zett… |
| s04 | Hoofdstuk 1 — Een boom op de weegschaal | Waar komt al dat gewicht vandaan? Wat denk je?… |
| q05 | vraag | uit de aarde en het water · uit de lucht en het water · uit het licht en het water |
| s06 | Hoofdstuk 1 — Een boom op de weegschaal | Antwoord b. De boom is gemaakt van stoffen uit de lucht en uit water. … |
| s07 | Hoofdstuk 1 — Een boom op de weegschaal | Zelf dacht de onderzoeker: alles komt uit het water. Dat is maar half … |
| s08 | Hoofdstuk 1 — Een boom op de weegschaal | Maar lucht weegt toch niets? Toch wel, zegt de docent. De lucht in een… |
| s09 | Hoofdstuk 2 — Een keukentje in het blad | Een plant maakt zelf zijn voedsel. Maar waar in de plant gebeurt dat h… |
| q10 | vraag | in de bladeren van de plant · in de wortels in de grond · in de hele plant evenveel |
| s11 | Hoofdstuk 2 — Een keukentje in het blad | Antwoord a. Een plant maakt zijn voedsel vooral in de bladeren. In de … |
| s12 | Hoofdstuk 2 — Een keukentje in het blad | Zoom in op een blad. Het bestaat uit cellen vol groene korreltjes: de … |
| s13 | Hoofdstuk 2 — Een keukentje in het blad | De ingrediënten zijn koolstofdioxide uit de lucht en water uit de gron… |
| s14 | Hoofdstuk 2 — Een keukentje in het blad | Het gerecht is een suiker: glucose. Bij het koken blijft er ook iets o… |
| s15 | Hoofdstuk 2 — Een keukentje in het blad | Maakt de plant die zuurstof voor ons? Nee. Zuurstof is het restje uit … |
| s16 | Hoofdstuk 2 — Een keukentje in het blad | Als woordvergelijking: koolstofdioxide plus water, met lichtenergie, w… |
| s17 | Hoofdstuk 2 — Een keukentje in het blad | En de glucose? Die is het voedsel van de plant. Het is bouwstof: daarv… |
| s18 | Samenvatting | Kort samengevat. Jij eet je voedsel. Een plant maakt het zelf. Dat geb… |
| s19 | Raadsel | Nu een raadsel. Een kamerplant staat een maand in een donkere kast. Hi… |

Per hoofdstuk:
- **Cold open** (s01, Macro): de leerling zit met een boterham onder een wilg van ± 12 m naast een huis van ± 9 m; de camera zoomt uit van haar naar de hele boom. Kaart 'Wat eet een boom?'.
- **H1 Een boom op de weegschaal** (s03–s08, Schema): de proef van Van Helmont (onderzoeker als figurant, zonder naam): wilgje ± 2 kg, aarde ± 90 kg, vijf jaar water, 77 kg. Vraag 1 (aarde/lucht/licht + water). Antwoord b; de aarde is nog geen 60 g lichter. Grondstof 1 water, grondstof 2 koolstofdioxide; de leerling ademt het uit. De docent: lucht in een lokaal weegt ± 200 kg.
- **H2 Een keukentje in het blad** (s09–s17): vraag 2 (bladeren/wortels/hele plant), antwoord a; zoom blad → cellen → bladgroenkorrel = keukentje; ingrediënten, energie (lichtenergie), gerecht (glucose), restje (zuurstof); fotosynthese = maken met licht; zuurstof niet voor ons; woordvergelijking; glucose als bouwstof en brandstof.
- **Samenvatting** (s18): leerling met boterham, kamerplant op de vensterbank met een zoom op een bladgroenkorrel, woordvergelijking met bouwstof/brandstof.
- **Raadsel** (s19): kamerplant een maand in een donkere kast; gieter en potgrond vol; slap en geel. Blijft staan.

## Vragen

- q05: Waar komt al dat gewicht van de boom vandaan? → goed: b. De boom is gemaakt van stoffen uit de lucht (koolstofdioxide) en uit water. De aarde was na vijf jaar nog geen zestig gram lichter, en licht weegt niets.
- q10: Waar in de plant gebeurt de meeste fotosynthese? → goed: a. Een plant maakt zijn voedsel vooral in de bladeren, in de bladgroenkorrels. In de wortels gebeurt het bijna niet: wortels halen water op.

## Begrippen

- **fotosynthese**: Planten maken met lichtenergie glucose uit koolstofdioxide en water; er komt zuurstof vrij.
- **lichtenergie**: De energie in (zon)licht.
- **koolstofdioxide**: Gas in de lucht dat planten opnemen (en dat jij uitademt).
- **glucose**: Een suiker; voedsel voor de plant, bouwstof en brandstof.
- **bladgroenkorrel**: Het deel van een plantencel waar fotosynthese gebeurt; groen.
- **zuurstof**: Gas dat bij fotosynthese vrijkomt.

## Raadsel

Het slot van de film is een open raadsel ('Een kamerplant staat een maand in een donkere kast. Hij krijgt genoeg water. De potgrond is goed. Toch wordt hij slap en geel. Waarom?'). Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b=4-1`, met modeluitleg daar. In beeld staat geen label met de oorzaak. Onder de titel staat de cold-open-vraag (`puzzle` in `film.py`), niet het raadsel.

## Docentdeel

In `sections.html`: 3 checkvragen (grondstoffen, zuurstof als restje, 'leg uit' waar het gewicht van een boom vandaan komt), Plaats, raadselregel, Hoe de film het uitlegt, Getallen en bronnen (tabel, bron 'zie bron/bronnen.md'), Vereenvoudigingen, Lessuggesties (bouwsteenpagina, werkblad, lucht in je eigen lokaal schatten).

## Waar wat zit (in `4-1-fotosynthese.html`, build van 10 dec 2026)

- r. 71–76: kop (`<h1>`) en canvas `#stage`; r. 100–143: checkvragen (r. 100) en docentdeel (r. 108); r. 144: footer.
- r. 145: `window.FILMDATA` (segmenten, woordtijden, vragen).
- r. 1507: `persoon()` (castboek); r. 2235: `const SCENES = {}`.
- r. 2516: `vergelijking()` en daarboven de stofsymbolen (teken_basis.js).
- r. 2541–2685: eigen tekeningen (`teken_b41.js`: `B41_wilg` r. 2550, pot, gieter, huis, lokaal, blad, bladweefsel, kamerplant, kast, kalender, zak, outfit 'b41' van de figurant).
- r. 2686–2957: scènes (`scenes_b41.js`): `title` r. 2722, `s01` r. 2730 … `s19` r. 2930, helpers vanaf r. 2942.
- r. 2958: begrippen; r. 2960 e.v.: speler (`tick` r. 3088).

Bronbestanden: `src/teken_b41.js`, `src/scenes_b41.js`, `src/kop.js` (regels 1–32 van de scenes.js van 2.1), `film.py`, `sections.html`.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_b41.js`, `scenes_b41.js`, `kop.js` naar `hw/b41/`; `stem/woordtijden/` → `hw/b41/words/`, `../audio/` → `hw/b41/film/4-1-fotosynthese/audio/`. Bouwen met `bouw.sh` (cat-regel mét `teken_basis.js` vóór `teken_b41.js`), dan `python3 engine/cuecheck.py b41 b41/scenes_b41.js`, contactsheet met `stills.py … contact` + `sheet.py`, en een afspeeltest in de echte speler (`check/speel.py film/4-1-fotosynthese.html` en met `?vragen=uit`: elke scène tekenen op 0–99 %, per item doorspelen, pageerrors tellen). Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py b41 <sid>`.

## Aandachtspunten

- Een tekenfunctie moet ook bij `a = 0` haar ankerpunten teruggeven (in v1.0 crashte s18 doordat `B41_kamerplant` toen `undefined` gaf; samenvatting leeg, raadsel startte niet). Na elke wijziging de afspeeltest draaien.
- Schalen per scène staan in `storyboard.md`; stofsymbolen zijn symbolen (alleen buiten de bladgroenkorrel of in de strook). De leerling staat in s15 in een eigen klein Macro-vak.
- De onderzoeker is figurant Joost met een outfit 'b41' (lange donkere jas, witte kraag, geen bril) die alleen in deze film aan de garderobe wordt toegevoegd; `lib_cast.js` is niet gewijzigd. Geen hoed mogelijk in het castboek.
- Noor draagt outfit 'sport' zoals in 2.1 ('basis' bestaat niet in het castboek).
- Woordtijden met silalign: s15 en s19 hebben elk één leesteken zonder stilte; spot-check de cues na een nieuwe take.

## Wachtlijst uitspraak

Zie `uitspraak.md`. Grove Scribe-check gaf alles exact terug, ook de respellings; dat maakt de check zwak. Luisteren naar: fotosynthese, synthese, glucose, 'neguntig' (negentig), koolstofdioxide ('koolstofdie-oxide'), antwoordletters 'bé' en 'aa', ingrediënten, klaslokaal.

## Geschiedenis

- 1.0 · 10 dec 2026: eerste versie (blok 4 Energie), autonoom gebouwd; frisse beeldreview (21 punten) verwerkt; nog niet door Kamiel bekeken.
