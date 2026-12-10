"""Zet een gebouwde Basis-film uit de werkmap in de repo: films/basis/<slug>.html, <slug>/audio/, <slug>/bron/.
Gebruik: python3 pak_basis.py <werkmap> <bouwsteen-id> <blok-titel> <datum>   (bv. b11 1-1 'Wat is leven?' 2026-12-10)
Schrijft ook bron/script.md en een eerste bron/info.md (kijk die na)."""
import json, os, shutil, sys, glob
W = os.path.abspath(sys.argv[1]); bid = sys.argv[2]; bloktitel = sys.argv[3]; datum = sys.argv[4]
E = '/home/claude/hw/engine'; REPO = '/home/claude/biologie-'
film = json.load(open(os.path.join(W, 'film.json'), encoding='utf-8')); slug = film['slug']
segs = json.load(open(os.path.join(W, 'segments.json'), encoding='utf-8'))
gen = json.load(open(os.path.join(W, 'stem', 'gen.json'))); ses = json.load(open(os.path.join(W, 'stem', 'sessions.json')))
dst = os.path.join(REPO, 'films', 'basis'); fb = os.path.join(dst, slug); bron = os.path.join(fb, 'bron')
if os.path.isdir(bron): shutil.rmtree(bron)
os.makedirs(os.path.join(fb, 'audio'), exist_ok=True); os.makedirs(bron, exist_ok=True)
shutil.copy(os.path.join(W, 'film', slug + '.html'), os.path.join(dst, slug + '.html'))
for f in glob.glob(os.path.join(W, 'film', slug, 'audio', 's*.mp3')): shutil.copy(f, os.path.join(fb, 'audio', os.path.basename(f)))
# script.md
L = [f"# {film['title']} — gesproken tekst ({film['version']})", '', f"Stem Roos (7qdUFMklKPaaAVMsBTBt), ElevenLabs eleven_v4, één take per alinea, flow {ses.get('flow', ses.get('flow_id', '?'))}. Audio: `../audio/<id>.mp3`; woordtijden: `stem/woordtijden/<id>.json` (silalign). Stem-invoer staat erbij waar die afwijkt van de ondertitel.", '']
hfd = None; spraak = 0; nwoord = 0; tab = []
for s in segs:
    if s['chapter'] != hfd: hfd = s['chapter']; L += [f'## {hfd}', '']
    if s['kind'] == 'speech':
        g = gen.get(s['id'], {}); d = g.get('dur', 0) or 0; spraak += d; nwoord += len(s['display'].split())
        L += [f"**{s['id']}** · audio `{s['id']}.mp3` · {d:.1f} s · generation `{g.get('generation_id', '?')}`", '', s['display'], '']
        if s['voice'] != s['display']: L += [f"_Stem-invoer:_ {s['voice']}", '']
        tab.append(f"| {s['id']} | {s['chapter']} | {s['display'][:70]}… |")
    elif s['kind'] == 'question':
        q = film['questions'][s['id']]; L += [f"**{s['id']}** · vraag: {q['q']}"] + [f"- {'abcd'[i]}) {o}" + ('  ✓' if i == q['correct'] else '') for i, o in enumerate(s['options'])] + ['']
        tab.append(f"| {s['id']} | vraag | {' · '.join(s['options'])} |")
    elif s['kind'] == 'title': L += [f"**{s['id']}** · titelkaart: {s.get('text', film['title'])}", '']
    else: L += [f"**{s['id']}** · eindkaart:"] + [f'- {x}' for x in s.get('lines', [])] + ['']
open(os.path.join(bron, 'script.md'), 'w', encoding='utf-8').write('\n'.join(L))
# bronbestanden
for f in ['film.json', 'film.py', 'sections.html', 'segments.json', 'uitspraak_film.json', 'uitspraak.md', 'brief.md', 'bronnen.md', 'storyboard.md', 'qa.md'] + [os.path.basename(x) for x in glob.glob(os.path.join(W, 'script_v*.md'))]:
    if os.path.exists(os.path.join(W, f)): shutil.copy(os.path.join(W, f), os.path.join(bron, f))
shutil.copy('/home/claude/hw/REEKSBRIEF.md', os.path.join(bron, 'reeksbrief.md'))
if os.path.isdir(os.path.join(W, 'werk')): shutil.copytree(os.path.join(W, 'werk'), os.path.join(bron, 'werk'))
for sub, files in [('src', [os.path.join(E, x) for x in ['lib.js', 'lib_cast.js', 'lib_hormonen.js', 'lib_voeding.js', 'player.js', 'page.html', 'fonts.css', 'brein.js', 'teken.js', 'extra.js', 'scenes.js', 'teken_basis.js']] + glob.glob(os.path.join(W, 'teken_*.js')) + glob.glob(os.path.join(W, 'scenes_*.js'))),
                   ('bouw', [os.path.join(E, x) for x in ['make_segments.py', 'build_data.py', 'build.py', 'silalign.py', 'stills.py', 'fakewords.py', 'cuecheck.py', 'sheet.py', 'uitspraak_subs.json']] + ['/home/claude/hw/pak_basis.py'])]:
    os.makedirs(os.path.join(bron, sub), exist_ok=True)
    for f in files:
        b = os.path.basename(f)
        if os.path.exists(f) and not b.startswith('scenes_test'):
            shutil.copy(f, os.path.join(bron, sub, b))
os.makedirs(os.path.join(bron, 'stem', 'woordtijden'), exist_ok=True)
for f in glob.glob(os.path.join(W, 'stem', '*.json')): shutil.copy(f, os.path.join(bron, 'stem', os.path.basename(f)))
for f in glob.glob(os.path.join(W, 'words', 's*.json')): shutil.copy(f, os.path.join(bron, 'stem', 'woordtijden', os.path.basename(f)))
nmp3 = len(glob.glob(os.path.join(fb, 'audio', '*.mp3')))
d = W.rsplit('/', 1)[1]
vragen = [f"- {k}: {v['q']} → goed: {'abc'[v['correct']]}. {v.get('explain', '')}" for k, v in film['questions'].items()]
begr = [f"- **{g.get('t', g.get('term'))}**: {g.get('d', g.get('def', ''))}" for g in film.get('glossary', [])]
info = f"""# {film['title']} — bronmap

| Veld | Waarde |
|---|---|
| Bestand | `films/basis/{slug}.html` (audio in `{slug}/audio/`: {nmp3} mp3's) |
| Reeks | Basis biologie, blok {bid.split('-')[0]} {bloktitel}, bouwsteen {bid} |
| Doelgroep / niveau | startende havo 4 / vwo 4 zonder onderbouwbiologie; taal B1; één niveau (`alleen: basis`) |
| Versie / datum | {film['version']} · {datum} |
| Prompt | v13 |
| Voldoet aan | prompt v13 (10 dec 2026), plus Part D3 (taal B1) |
| Stem / model | Roos (ElevenLabs, voice_id `7qdUFMklKPaaAVMsBTBt`), model `eleven_v4`, één take per alinea; takes en flow in `stem/gen.json` en `stem/sessions.json` |
| Woordtijden | lokaal met `bouw/silalign.py`, in `stem/woordtijden/` |
| Duur | gesproken {spraak:.0f} s ({len(tab) - len(vragen)} alinea's, {nwoord} woorden); met titel, hoofdstukkaarten en vragen ± {(spraak + 35) / 60:.1f} min |
| Beeldstijl | Schema als basis, Micro in zoomcirkels, Macro kort (Part C); zie `storyboard.md` |
| Audio-opslag | losse mp3 per segment, gemasterd naar −16 LUFS (ffmpeg loudnorm, 128 kbps) |
| Herkomst | FILMDATA-straat (engine van 2.1 De dierlijke cel); gemaakt door een helper volgens `basis/WERKPROMPT.md`, frisse beeldreview en herstel; reeksbrief in `reeksbrief.md` |

## B15
Behandelingen in `werk/variant-a/b/c.md` plus een combinatie `variant-w.md` (trekking in `brief.md`), blinde beoordelaar Claude Sonnet 5.5 (`werk/blind/`, en waar nipt `werk/blind2/`), regels in `films/logboek/mutaties.jsonl`. `script_v2.md` vat bovenaan de rondes en de overnames samen.

## Opbouw

| Segment | Hoofdstuk | Tekst (begin) |
|---|---|---|
""" + '\n'.join(tab) + "\n\n## Vragen\n\n" + '\n'.join(vragen) + "\n\n## Begrippen\n\n" + '\n'.join(begr) + f"""

## Raadsel

Het slot van de film is een open raadsel. Het wordt opgelost in stap 4 van de bouwsteenpagina `basis/bouwsteen.html?b={bid}`, met zinsstarters en een modeluitleg (`basis/data/{bid}.json`, bron `basis/bron/maak.py`).

## Waar wat zit

- `src/teken_basis.js`: gedeelde reekstekeningen (cellen, microscoop) van blok 2.
- `src/teken_{d}.js`: eigen tekenfuncties van deze film (voorvoegsel `{d.upper()}_` of `{d}_`); `src/scenes_{d}.js`: één functie per gesproken alinea (sNN), cues met `q.on('woord')`.
- `film.py` + `sections.html` → `film.json` (titel, vragen, begrippen, checkvragen, docentdeel).
- `bronnen.md`: bronnenlogboek; `storyboard.md`: per segment het beeld en de schaal; `qa.md`: kijkrondes en herstel; `uitspraak.md`: wachtlijst risicowoorden.
- `bouw/`: make_segments, silalign, build_data, build, stills, sheet, cuecheck, pak_basis.

## Aanpassen

Werkmap buiten de repo: kopieer `src/*` en `bouw/*` naar `hw/engine/`, en `script_v2.md`, `film.py`, `sections.html`, `segments.json`, `teken_*.js`, `scenes_*.js` naar `hw/{d}/`; `stem/woordtijden/` → `hw/{d}/words/`, `../audio/` → `hw/{d}/film/{slug}/audio/`. Dan (zie `films/vervolg/BOUWEN.md`): scenes samenvoegen (cat-regel mét `teken_basis.js`), `python3 film.py`, `build_data.py`, `build.py`, en `python3 bouw/pak_basis.py {d} {bid} '{bloktitel}' <datum>` terug naar `films/basis/`. Nieuwe tekst = alleen die alinea opnieuw inspreken (één take) en `silalign.py {d} <sid>`.

## Geschiedenis

- {film['version'].split(' ')[0]} · {datum}: eerste versie (Basis biologie blok 1), autonoom gebouwd; nog niet door Kamiel bekeken.
"""
open(os.path.join(bron, 'info.md'), 'w', encoding='utf-8').write(info)
print(slug, 'klaar;', nmp3, "mp3's; spraak %.0f s" % spraak)
