# Brief scripthelper Basis biologie blok 3 (B15, ronde 1)

Je schrijft de scripts voor één film (werkmap `hw/<d>/`, d = b31, b32 of b33) en doet het feitenonderzoek. Niets in `/home/claude/biologie-` wijzigen, niet pushen. Werk zelfstandig; vraag niets aan de gebruiker.

## Lees (alleen dit)
1. `hw/REEKSBRIEF.md` en `hw/<d>/brief.md` (leerdoelen, begrippen, misconcepties, raadsel, trekking A/B/C).
2. Voorbeeld van vorm, toon en lengte (pilot, goedgekeurd door de blinde beoordelaar): `/home/claude/biologie-/films/basis/2-1-de-dierlijke-cel/bron/script_v2.md` en `.../2-2-plantencel-dierencel-bacterie/bron/script_v2.md`; de varianten uit de pilot in `.../2-1-de-dierlijke-cel/bron/werk/variant-*.md` en het oordeel `.../werk/blind3/oordeel.md` (waar de beoordelaar op let).
3. `/home/claude/biologie-/films/PROMPT_v13.md`: Part A1, Part B voor zover het over scripts gaat (B4 cast, B9 Vragen uit, B15 vertelvormen) en Part D3–D4. `films/logboek/regels.json` (P1, P2 zijn vast: elke misconceptie uit de brief krijgt een vraag of een vraag-en-antwoord in de stem, de grote mutatie speelt het concept na). `films/BEELDAFSPRAKEN.md`, `films/basis/../../basis/ONTWERP.md` 'Lessen uit de pilot'.
4. `films/uitspraak.json` / `films/UITSPRAAK.md` (woorden die al geregeld zijn).

## Stap 1 · Feiten eerst (`hw/<d>/feiten.md`)
Zoek elk feit op dat een leerling als feit kan onthouden (getallen, mechanismen, 'altijd/nooit', historische feiten) met WebSearch/WebFetch, volgens `films/BRONNEN.md`: ≥ 2 onafhankelijke bronnen, ≥ 1 niveau A (OpenStax, NCBI Bookshelf/Alberts, BioNumbers met oorspronkelijke bron, universiteiten, RIVM/Voedingscentrum voor voedingsfeiten, Kennislink als B). Noem nooit een bron die je niet zelf hebt geopend. Noteer per feit: bewering, bereik in de bronnen, gekozen formulering voor de film, bronnen (titel + link + niveau). Schrijf de scripts pas daarna, met die formuleringen. Twijfel = voorzichtig formuleren of weglaten.

## Stap 2 · Drie varianten (`hw/<d>/werk/variant-a.md`, `variant-b.md`, `variant-c.md`)
Volgens de trekking in brief.md. Exact hetzelfde formaat als de pilot-`script_v2.md` (kop, korte kopregels met misconcepties/antwoordletters/raadsel, `---`, dan `## Cold open [Schema: …]`, `## Titel`, `## Hoofdstuk 1 — … [Schema/Micro: …]`, alinea's, `[VRAAG] (a) … · (b) … · (c) …`, alinea die begint met 'Antwoord x.', `## Samenvatting [...]`, `## Raadsel [...]`). Het beeldidee tussen [ ] na elke kop is concreet (wat staat er in beeld, welke kleuren, welke schaal; moleculen nooit op schaal naast een cel). Elke variant: 330–450 gesproken woorden, cold open ≤ 15 s (≤ 40 woorden), B1, twee voorspelvragen met drie even lange opties en één misconceptie per vraag, juiste letters verschillend binnen de film. Het raadsel letterlijk als laatste alinea, onbeantwoord, eindigend met 'Denk er maar even over na.'; de film voorzegt het niet (geen voorbeeld dat het raadsel al oplost, zie brief) maar geeft wel elke bouwsteen. Geen namen van personages, geen verwijzing naar andere films, tools of de site. Elke variant is een volwaardig, verdedigbaar script; C neemt de grote mutatie echt (P1).

## Stap 3 · Controle
`python3 /home/claude/biologie-/scripts/scriptcheck.py hw/<d>/werk/variant-*.md > hw/<d>/werk/scriptcheck.md`; los elke terechte melding op en draai opnieuw. Schrijf `hw/<d>/werk/sleutel.json` = {"a": "<korte omschrijving>", "b": …, "c": …}.

Eindbericht (≤ 10 regels): woorden per variant, antwoordletters, de drie twijfelachtigste feiten met hoe je ze formuleerde, en wat je in het beeld nieuw nodig hebt voor teken_basis.js.
