"""info.md voor een film van Basis biologie (blok 3), uit de bronmap in de repo.
python3 maak_info_basis.py <slug> <d> '<aandachtspunt|...>'"""
import json, os, sys, glob
slug, d, aand = sys.argv[1], sys.argv[2], sys.argv[3]
B = f'/home/claude/biologie-/films/basis/{slug}/bron'
film = json.load(open(f'{B}/film.json')); segs = json.load(open(f'{B}/segments.json'))
gen = json.load(open(f'{B}/stem/gen.json'))
words = {os.path.basename(f)[:-5]: json.load(open(f)) for f in glob.glob(f'{B}/stem/woordtijden/*.json')}
dur = sum(w.get('words', [{}])[-1].get('end', 0) for w in words.values())
nw = sum(len(s['display'].split()) for s in segs if s['kind'] == 'speech')
nsp = sum(1 for s in segs if s['kind'] == 'speech')
bs = slug[:3]
L = [f"# {film['title']} — bronmap", '', '| Veld | Waarde |', '|---|---|',
     f"| Bestand | `films/basis/{slug}.html` (audio in `{slug}/audio/`: {len(glob.glob(f'{B}/../audio/*.mp3'))} mp3's) |",
     f"| Reeks | Basis biologie, blok 3 Stoffen van het leven, bouwsteen {bs} |",
     '| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |',
     f"| Versie / datum | {film['version']} · 10 december 2026 |", '| Prompt | v13 |',
     '| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |',
     '| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |',
     '| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |',
     f"| Duur | gesproken {dur:.0f} s ({nsp} alinea's, {nw} woorden); met titel, hoofdstukkaarten en vragen ± {dur/60+0.35:.1f} min |",
     '| Beeldstijl | Schema voor moleculen, deeltjes en vergelijkingen; Micro alleen in zoomcirkels; Macro kort voor de opening (Part C) |',
     '| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |',
     '| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2 cellen, blok 3 moleculen: `atoom`, `watermolecuul`, `glucoseRing`, `zetmeelKetting`, `aminozuurKetting`, `vetMolecuul`, `zoutBlokje`, `beker`, `membraanStuk`), gelijk aan de opdrachttekeningen in `basis/bron/tekeningen.py`; reeksbrief in `reeksbrief.md` |',
     '', '## B15', 'Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind*/oordeel.md`), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Feiten vóór het schrijven in `feiten.md`, bronnenlogboek in `bronnen.md` (af vóór het inspreken).',
     '', '## Opbouw', '', '| Segment | Hoofdstuk | Tekst (begin) |', '|---|---|---|']
for s in segs:
    if s['kind'] == 'speech': L.append(f"| {s['id']} | {s['chapter']} | {s['display'][:70]}… |")
    elif s['kind'] == 'question': L.append(f"| {s['id']} | vraag | {' · '.join(s['options'])} |")
L += ['', '## Vragen', '']
for k, q in film['questions'].items():
    L.append(f"- {k}: {q['q']} → goed: {'abc'[q['correct']]}. {q['explain']}")
L += ['', '## Begrippen', ''] + [f"- **{g['t']}**: {g['d']}" for g in film['glossary']]
rad = [s for s in segs if s['kind'] == 'speech' and s['chapter'].startswith('Raadsel')]
L += ['', '## Raadsel', '', f"Het slot is een open raadsel: '{rad[-1]['display'] if rad else ''}' Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b={bs}`, met zinsstarters en een modeluitleg (`basis/data/{bs}.json`).",
      '', '## Waar wat zit', '', '- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 3).',
      f'- `src/teken_{d}.js`: eigen tekenfuncties van deze film (voorvoegsel `{d}_`); `src/scenes_{d}.js`: één functie per gesproken alinea (sNN), cues met `q.on(\'woord\')`; `src/scenes.js` = samengevoegd.',
      '- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).',
      '- `storyboard.md` (wat er per segment in beeld is, met de schaal per scène), `qa.md` (kijkrondes en herstel), `reviews/review_beeld.md` (frisse beeldreview), `uitspraak.md` (wachtlijst risicowoorden).',
      '- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak (`pak_basis.py`).',
      '', '## Aanpassen', '',
      'Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js` vóór `teken_<d>.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py <d> <reeksbrief>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`. Daarna de scripts uit CLAUDE.md (spelerfix, antwoordtekst, kortantwoord, antwoordletter, antwoordschudden, microteken, flipkaarten, licentie_noot, teller).',
      '', '## Aandachtspunten', ''] + [f'- {a}' for a in aand.split('|') if a] + ['', '## Geschiedenis', '', '- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok 3), autonoom gebouwd met frisse beeldreview en herstel; nog niet door Kamiel bekeken.']
open(f'{B}/info.md', 'w').write('\n'.join(L) + '\n'); print('info.md', slug)
