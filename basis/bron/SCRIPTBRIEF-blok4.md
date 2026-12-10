# Scriptbrief (helpers) — Basis biologie blok 4 Energie

Je schrijft de scripts voor één film (`<d>` = b41, b42 of b43) en doet het feitenonderzoek. Niets in `/home/claude/biologie-` wijzigen, niet pushen. Werkmap `/home/claude/hw/<d>/`.

## Lees eerst (alleen dit)
1. `/home/claude/hw/REEKSBRIEF.md` en `/home/claude/hw/<d>/brief.md` (leidend), `/home/claude/hw/<d>/trekking.txt` (B15-trekking).
2. Voorbeeld van vorm, lengte en toon (goedgekeurd in de pilot): `/home/claude/biologie-/films/basis/2-1-de-dierlijke-cel/bron/script_v2.md` en de varianten in `.../bron/werk/variant-a.md` (b, c). Ook `.../2-3-hoe-klein/bron/script_v2.md`.
3. Uit `/home/claude/biologie-/films/PROMPT_v13.md`: zoek met grep de secties B4 (cast/namen), B9 (Vragen uit), B15 (variatie en selectie), D3 (taal), D4 (vragen) en lees alleen die. Proefregels/vaste regels: `/home/claude/biologie-/films/logboek/regels.json` (P1: een grote mutatie speelt het concept na; P2: elke misconceptie een vraag, de begeleider een eigen beurt).
4. `/home/claude/biologie-/films/BRONNEN.md` (criteria bronnen niveau A/B/C en het logboekformaat) en als voorbeeld `/home/claude/biologie-/films/basis/2-1-de-dierlijke-cel/bron/bronnen.md`.
5. `/home/claude/biologie-/basis/ONTWERP.md` alleen 'Lessen uit de pilot'.

## Stap 1 — drie varianten
Schrijf `werk/variant-a.md` (klassiek), `werk/variant-b.md` (kleine mutaties volgens de trekking), `werk/variant-c.md` (grote mutatie volgens de trekking). Botst een getrokken grote mutatie met het vaste slotraadsel of speelt hij het concept niet na (P1), trek dan één keer opnieuw met `python3 /home/claude/biologie-/scripts/dobbelsteen.py` en noteer reden en nieuwe trekking in `trekking.txt`.
Vorm precies als `script_v2.md` van 2.1: kop met metadata, Misconcepties, Antwoordletters, Raadsel, dan `## Cold open [Schema: …]`, `## Titel`, `## Hoofdstuk 1 — … [Schema: …]`, … `## Samenvatting [...]`, `## Raadsel [...]`. Vraagalinea's eindigen op 'Wat denk je?' gevolgd door een regel `[VRAAG] (a) … · (b) … · (c) …`; de alinea erna begint met 'Antwoord x.'. 330–450 gesproken woorden, cold open ≤ 40 woorden, B1, zinnen meestal ≤ 12 woorden. Het beeldidee per kop in `[Schema: …]` concreet: wat er in beeld is, in welke look, met welke echte maten (reeksbrief 'ECHTE MATEN'); geen labels die het raadsel verklappen. Geen namen van personages in stem of beeld. Jaartallen in de stem als 'in het jaar 1640'.
Draai `python3 /home/claude/biologie-/scripts/scriptcheck.py werk/variant-a.md werk/variant-b.md werk/variant-c.md > werk/scriptcheck.md` en los meldingen op.

## Stap 2 — blind klaarzetten
Maak `werk/blind/` met de drie varianten in willekeurige volgorde als `variant_X.md`, `variant_Y.md`, `variant_Z.md` (haal in die kopieën de regel met de B15-mutatie/vertelvorm-uitleg weg, zodat de beoordelaar niets van het maakproces ziet) en `werk/sleutel.json` (`{"X":"A",...}`).

## Stap 3 — feiten eerst (les 3)
Verzamel alle feitelijke beweringen uit de drie varianten (en uit de brief: getallen van de hook en het raadsel). Zoek bronnen met WebSearch/WebFetch (alleen wat je zelf geopend hebt; niveau A = leerboek (OpenStax), overheid/NIH/RIVM/Voedingscentrum, peer-reviewed; niveau C telt niet). Elke bewering ≥ 2 onafhankelijke bronnen, ≥ 1 niveau A. Schrijf `bronnen.md` in het formaat van het voorbeeld (bronnen-tabel met link, dan beweringen met status ✓ ≈ ! ?, toelichting). Een bewering die niet klopt of te stellig is: noteer hem bij 'Voor het definitieve script' met de betere formulering. Niets verzinnen; 'weet ik niet' mag.

## Eindbericht (≤ 10 regels)
Woorden per variant, trekking (en of je opnieuw trok), de 2–3 belangrijkste feitencorrecties, en open twijfels.
