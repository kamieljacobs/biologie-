"""Zet een gebouwde Basis-film uit hw/<d> in de repo: films/basis/<slug>.html, <slug>/audio, <slug>/bron/ (zoals de pilot blok 2).
Gebruik: python3 pak_basis.py <d>"""
import json, os, shutil, sys, glob
H = '/home/claude/hw'; W = os.path.join(H, sys.argv[1]); E = os.path.join(H, 'engine'); REPO = '/home/claude/biologie-'
film = json.load(open(os.path.join(W, 'film.json'), encoding='utf-8')); slug = film['slug']
segs = json.load(open(os.path.join(W, 'segments.json'), encoding='utf-8'))
gen = json.load(open(os.path.join(W, 'stem', 'gen.json'))); ses = json.load(open(os.path.join(W, 'stem', 'sessions.json')))
dst = os.path.join(REPO, 'films', 'basis'); fb = os.path.join(dst, slug); bron = os.path.join(fb, 'bron')
if os.path.exists(os.path.join(fb, 'audio')): shutil.rmtree(os.path.join(fb, 'audio'))
os.makedirs(os.path.join(fb, 'audio'), exist_ok=True); os.makedirs(bron, exist_ok=True)
shutil.copy(os.path.join(W, 'film', slug + '.html'), os.path.join(dst, slug + '.html'))
for f in glob.glob(os.path.join(W, 'film', slug, 'audio', 's*.mp3')): shutil.copy(f, os.path.join(fb, 'audio', os.path.basename(f)))
L = [f"# {film['title']} — gesproken tekst ({film['version']})", '', f"Stem Roos (7qdUFMklKPaaAVMsBTBt), ElevenLabs eleven_v4, één take per alinea, flow {ses.get('flow')}. Audio: `../audio/<id>.mp3`; woordtijden: `stem/woordtijden/<id>.json` (silalign). Stem-invoer staat erbij waar die afwijkt van de ondertitel.", '']
hfd = None
for s in segs:
    if s['chapter'] != hfd: hfd = s['chapter']; L += [f'## {hfd}', '']
    if s['kind'] == 'speech':
        g = gen.get(s['id'], {}); L += [f"**{s['id']}** · audio `{s['id']}.mp3` · {g.get('dur', 0):.1f} s · generation `{g.get('generation_id', '?')}`", '', s['display'], '']
        if s['voice'] != s['display']: L += [f"_Stem-invoer:_ {s['voice']}", '']
    elif s['kind'] == 'question':
        q = film['questions'][s['id']]; L += [f"**{s['id']}** · vraag: {q['q']}"] + [f"- {'abcd'[i]}) {o}" + ('  ✓' if i == q['correct'] else '') for i, o in enumerate(s['options'])] + ['']
    elif s['kind'] == 'title': L += [f"**{s['id']}** · titelkaart: {s['text']}", '']
    else: L += [f"**{s['id']}** · eindkaart:"] + [f'- {x}' for x in s.get('lines', [])] + ['']
open(os.path.join(bron, 'script.md'), 'w', encoding='utf-8').write('\n'.join(L))
for f in ['film.json', 'film.py', 'sections.html', 'segments.json', 'info.md', 'uitspraak.md', 'brief.md', 'bronnen.md', 'storyboard.md', 'qa.md', 'review.md', 'script_v2.md', 'trekking.txt']:
    if os.path.exists(os.path.join(W, f)): shutil.copy(os.path.join(W, f), os.path.join(bron, f))
shutil.copy(os.path.join(H, 'REEKSBRIEF.md'), os.path.join(bron, 'reeksbrief.md'))
if os.path.isdir(os.path.join(W, 'werk')):
    if os.path.exists(os.path.join(bron, 'werk')): shutil.rmtree(os.path.join(bron, 'werk'))
    shutil.copytree(os.path.join(W, 'werk'), os.path.join(bron, 'werk'))
for sub, files in [('src', [os.path.join(E, x) for x in ['lib.js', 'lib_cast.js', 'lib_hormonen.js', 'lib_voeding.js', 'player.js', 'page.html', 'fonts.css', 'brein.js', 'teken.js', 'extra.js', 'teken_basis.js']] + glob.glob(os.path.join(W, 'teken_*.js')) + glob.glob(os.path.join(W, 'scenes_*.js')) + glob.glob(os.path.join(W, 'lib_*.js')) + [os.path.join(W, 'scenes.js'), os.path.join(W, 'kop.js')]),
                   ('bouw', [os.path.join(E, x) for x in ['make_segments.py', 'build_data.py', 'build.py', 'silalign.py', 'stills.py', 'fakewords.py', 'pak.py', 'cuecheck.py', 'sheet.py', 'uitspraak_subs.json']] + [os.path.join(W, 'bouw.sh'), os.path.join(H, 'pak_basis.py')])]:
    os.makedirs(os.path.join(bron, sub), exist_ok=True)
    for f in files:
        if os.path.exists(f) and 'scenes_test' not in f: shutil.copy(f, os.path.join(bron, sub, os.path.basename(f)))
os.makedirs(os.path.join(bron, 'stem', 'woordtijden'), exist_ok=True)
for f in ['gen.json', 'sessions.json']: shutil.copy(os.path.join(W, 'stem', f), os.path.join(bron, 'stem', f))
for f in glob.glob(os.path.join(W, 'words', 's*.json')): shutil.copy(f, os.path.join(bron, 'stem', 'woordtijden', os.path.basename(f)))
print(slug, 'in de repo gezet')
