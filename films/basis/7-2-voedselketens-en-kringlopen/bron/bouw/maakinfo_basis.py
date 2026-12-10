"""info.md voor een Basis biologie-film uit de werkmap. Gebruik: python3 maakinfo_basis.py <werkmap> '<beeldstijl>' '<aandachtspunt|…>'"""
import json, os, sys, glob, re
BLOKNAAM = {'1': 'Wat is leven?', '2': 'De cel', '3': 'Stoffen van het leven', '4': 'Energie', '5': 'Je lichaam als systeem', '6': 'Doorgeven', '7': 'Samenleven', '8': 'Werken als bioloog'}
W = os.path.abspath(sys.argv[1]); stijl = sys.argv[2]; aand = [x for x in sys.argv[3].split('|') if x]
f = json.load(open(os.path.join(W, 'film.json'))); segs = json.load(open(os.path.join(W, 'segments.json')))
gen = json.load(open(os.path.join(W, 'stem', 'gen.json'))); d = os.path.basename(W); slug = f['slug']; code = slug[:3]
sp = [s for s in segs if s['kind'] == 'speech']
dur = sum(json.load(open(x))['words'][-1]['end'] for x in glob.glob(os.path.join(W, 'words', 's*.json')))
nw = sum(len(s['display'].split()) for s in sp)
L = [f"# {f['title']} — bronmap", '', '| Veld | Waarde |', '|---|---|',
     f"| Bestand | `films/basis/{slug}.html` (audio in `{slug}/audio/`: {len(sp)} mp3's) |",
     f"| Reeks | Basis biologie, blok {code[0]} {BLOKNAAM.get(code[0], '')}, bouwsteen {code} |",
     '| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |',
     f"| Versie / datum | {f['version']} · 10 december 2026 |", '| Prompt | v13 |', '| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |',
     "| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` |",
     '| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |',
     f"| Duur | gesproken {dur:.0f} s ({len(sp)} alinea's, {nw} woorden); met titel, hoofdstukkaarten en vragen ± 3 min |",
     f'| Beeldstijl | {stijl} |', '| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |',
     '| Herkomst | FILMDATA-straat (engine van blok 2); reekstekeningen in `src/teken_basis.js` (blok 2, 8 en 5; blok 5: `lichaamOrganen`, `b5Hersenen`, `hartSchema`, `longenSchema`, `longblaasje`, `bloedbaan`, `rodeBloedcellen`, `zenuwbaan`, `zenuwcel`, `hormoonRoute`; kleurtaal: rood = veel zuurstof, donkerrood = weinig (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = impuls, paars = hormoon) |', '',
     '## B15', "Drie behandelingen (`werk/variant-a/b/c.md`, trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`: alle drie nipt → combinatie; `werk/blind2/`: combinatie wint duidelijk), regels in `films/logboek/mutaties.jsonl`. Het script (`script_v2.md`) vat bovenaan de rondes en de overnames samen. Reeksbrief: `reeksbrief.md`; feiten: `bronnen.md`.", '',
     '## Opbouw', '', '| Segment | Hoofdstuk | Tekst (begin) |', '|---|---|---|']
for s in segs:
    if s['kind'] == 'speech': L.append(f"| {s['id']} | {s['chapter']} | {s['display'][:70]}… |")
    elif s['kind'] == 'question': L.append(f"| {s['id']} | vraag | {' · '.join(s['options'])} |")
L += ['', '## Vragen', '']
for k, q in f['questions'].items(): L.append(f"- {k}: {q['q']} → goed: {'abc'[q['correct']]}. {q['explain']}")
L += ['', '## Begrippen', ''] + [f"- **{g['t']}**: {g['d']}" for g in f['glossary']]
L += ['', '## Raadsel', '', f"Het slot is een open raadsel. Het wordt opgelost in stap 4 van `basis/bouwsteen.html?b={code.replace('-', '-')}`, met zinsstarters en een modeluitleg (`basis/data/{code}.json`, bron `basis/bron/maak.py`).", '',
      '## Waar wat zit', '', f"- `src/teken_basis.js`: gedeelde reekstekeningen (blok 2 en 8).", f"- `src/teken_{d}.js`: eigen tekenfuncties; `src/scenes_{d}.js`: één functie per alinea (sNN), cues met `q.on('woord')`.",
      '- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).', '- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.', '- `storyboard.md` (per alinea wat in beeld is), `qa.md` (controles en herstel, ook na de frisse beeldreview), `uitspraak.md` (wachtlijst).', '',
      '## Aanpassen', '', "Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/<d>/`; `stem/woordtijden/` → `hw/<d>/words/`, `../audio/` → `hw/<d>/film/<slug>/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`; kop r. 1–32 van `scenes.js` uit `src/scenes.js`), `python3 film.py`, `build_data.py`, `build.py`, en `bouw/pak_basis.py` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py <d> <sid>`.", '',
      '## Aandachtspunten', ''] + [f'- {a}' for a in aand] + ['', '## Geschiedenis', '', f'- 1.0 · 10 dec 2026: eerste versie (Basis biologie blok {code[0]}), autonoom gebouwd met frisse beeldreview en herstelronde; nog niet door Kamiel bekeken.']
open(os.path.join(W, 'info.md'), 'w').write('\n'.join(L) + '\n'); print('info.md', slug)
