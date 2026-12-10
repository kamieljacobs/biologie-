# Werkprompt: een blok van Basis biologie bouwen

Leidend voor elk volgend blok (Kamiel 10 dec 2026: na de pilot blok 2 'ga de basis maar verder afmaken'). Ontwerp en leerlijn: `basis/ONTWERP.md` (lees ook 'Hoe het gebouwd is' en 'Lessen uit de pilot'). Voorbeeld van alles: blok 2 De cel.

## Wat een blok oplevert
Per bouwsteen (3 per blok):
1. **Film** 3–4 min, B1, één niveau, slot = raadsel zonder antwoord. FILMDATA-straat, prompt `films/PROMPT_v13.md` met B15 (3 behandelingen, blinde beoordelaar `films/BLIND-BEOORDELAAR.md`, na ronde 1 meteen een combinatie uitschrijven), stem Roos (`7qdUFMklKPaaAVMsBTBt`, eleven_v4, één take per alinea, nooit opnieuw genereren), uitspraak uit `films/uitspraak.json`, bronmap + `bron/bronnen.md`. Plek: `films/basis/<blok>-<nr>-<slug>.html`.
2. **Opdrachten** in `basis/bron/maak.py` (zelfde vorm als 2-1/2-2/2-3): 4 ophaalvragen (even lange opties, letters gemengd, uitleg per optie), 3 aanvulkaarten in lagen (≥ 1 afleider, alleen woorden uit deze film), raadsel met neutrale zinsstarters en modeluitleg.
3. **Werkblad + antwoordblad** (A4-pdf) via `basis/bron/werkbladen.py`.

Per blok: **blokkaart** in 3 lagen (unieke werkwoorden op de pijlen) + werkblad. Op `basis/index.html` de bouwstenen van 'komt nog' naar beschikbaar (zoals blok 2).

## Werkwijze
1. **Haal binnen** volgens CLAUDE.md 'Snelste start', plus `git sparse-checkout add '/basis/**' '/js/**' '/scripts/**' '/films/basis/**' '/films/vervolg/sport-9-topsport-en-school/bron/**'`.
2. **Engine**: werkmap `hw/` buiten de repo. Kopieer `films/basis/8-3-binas-en-rekenen/bron/bouw/*` en `bron/src/*` naar `hw/engine/` (laat `src/scenes.js` staan: de kop r. 1–32 is nodig; `bouw/pak_basis.py` zet een film terug in `films/basis/`, `bouw/maakinfo_basis.py` schrijft info.md) (build.py leest al `terugHref` uit film.py). Straat: `films/vervolg/BOUWEN.md`; volledig voorbeeld per film: `films/basis/2-1-de-dierlijke-cel/bron/` (film.py, sections.html, src/scenes_b21.js, teken_b21.js, reeksbrief.md, brief.md). Gedeelde reekstekeningen in `teken_basis.js`: breid dat bestand uit met de tekeningen van het nieuwe blok en kopieer het daarna naar elke bronmap. Sinds blok 3 bevat `teken_basis.js` ook de moleculen (atoom, watermolecuul, glucose, zetmeel, eiwitketen, vet, zout, beker, membraan; nieuwste versie in `films/basis/3-3-diffusie-en-osmose/bron/src/`).
3. **Reeksbrief** per blok (naar `films/basis/2-1-de-dierlijke-cel/bron/reeksbrief.md`): grenzen per film (wat níet, want dat komt in een ander blok), kleuren, cast (Noor als leerling, mevrouw Visser als docent, nooit een naam in beeld of stem), per object de echte maat en de schaal per scène (les 6).
4. **Feiten eerst** (les 3): bronnenlogboek af vóór het inspreken.
5. **Helpers**: één per film, met een bouwbrief zoals `basis/bron/BRIEF-BOUW8.md` (nieuwste; pas blok en paden aan). Zet daarin ook de lessen uit ONTWERP.md 'Lessen uit blok 8' (antwoordlabel bij Vragen uit, spreekballon, geen overlap van personen). Daarna een frisse beeldreviewer per film (C10-checklist, groottes, labels), herstel, herbouw.
6. **Opdrachten** in maak.py, dan een aparte controleur die alles doet als zwakke leerling (Playwright 1100 en 390 px, werkbladen als pdf bekijken); punten oplossen; tweede ronde.
7. **Controles en scripts** (CLAUDE.md): spelerfix, antwoordtekst, kortantwoord, antwoordletter, antwoordschudden, microteken, flipkaarten, licentie_noot, teller, `scripts/controle.py`. Draai repo-scripts in een slanke clone alleen op `films/basis/` en zet wijzigingen buiten `basis/` en `films/basis/` terug vóór de commit. Logregels in `films/logboek/mutaties.jsonl`, zwaktes in `fouten.jsonl`, een regel in `personages/LEVENSLOOP.md`.
8. **Afronden**: lessen onder 'Lessen uit de pilot' in ONTWERP.md, Stand bijwerken, commit + push. Kamiel krijgt een korte kijklijst. Géén luisterpagina's (Kamiel 10 dec 2026).

## Volgorde van de blokken
Aanbevolen: blok 1 (Wat is leven?) en blok 8 (Werken als bioloog), daarna 3 t/m 7. Na blok 8 de expertopdrachten. Eén blok per chat: dat houdt de chat goedkoop (CLAUDE.md 'Zuinig met tokens').

## Plakprompts per blok
Eén chat per blok. Gedeelde bestanden (`basis/bron/maak.py`, `werkbladen.py`, `basis/index.html`, `teken_basis.js`) worden door elk blok aangepast: werk daarom één blok tegelijk, of hooguit twee tegelijk met `git fetch` + rebase vlak voor de push.

Vaste tekst (vul `<N>` en `<naam>` in):

> Ga verder met Basis biologie op mijn site (repo kamieljacobs/biologie-). Haal de repo binnen volgens "Snelste start" in CLAUDE.md en volg basis/WERKPROMPT.md. Bouw blok <N> "<naam>" helemaal af (3 films, opdrachten online en als werkblad met antwoordblad, blokkaart), op dezelfde manier als de pilot blok 2. Werk zelfstandig met meerdere feedbackrondes en sluit af met commit + push en een korte lijst wat ik moet bekijken.

Volgorde en namen: 1 Wat is leven? · 8 Werken als bioloog · 3 Stoffen van het leven (af, 10 dec 2026) · 4 Energie · 5 Je lichaam als systeem · 6 Doorgeven · 7 Samenleven.

Als laatste, na alle acht blokken:

> Ga verder met Basis biologie op mijn site (repo kamieljacobs/biologie-). Haal de repo binnen volgens "Snelste start" in CLAUDE.md en lees basis/ONTWERP.md en basis/WERKPROMPT.md. Alle acht blokken zijn af. Maak nu de expertopdrachten (toepassen in een nieuwe context, brug naar de havo 4/vwo 4-thema's) en de mini-proefjes bij een paar blokken, online en als werkblad met antwoordblad. Loop daarna de hele leerlijn na op samenhang (overlap, gaten, verwijzingen tussen blokken). Werk zelfstandig met meerdere feedbackrondes en sluit af met commit + push en een korte lijst wat ik moet bekijken.

## Aanvulling na blok 4 (10 dec 2026)
- Na de frisse beeldreview: speel elke film in de echte speler helemaal af (pageerror-listener, ook `?vragen=uit`); zie `bron/BRIEF-BOUW-blok4.md` en ONTWERP 'Lessen uit blok 4'.
- Doe na de combinatie standaard een tweede blinde ronde (combinatie naast de drie originelen).
- Films uit `hw/` in de repo zetten: `films/basis/4-1-fotosynthese/bron/bouw/pak_basis.py <d>` (kopieer naar `hw/`).
- Stofsymbolen (glucose, zuurstof, koolstofdioxide, water, licht, energie) staan al in `teken_basis.js` en `tekeningen.py`: hergebruik ze.
