# Films in drie niveaus: basis · vwo · expert

Werkprompt om bestaande films een basisstand te geven zonder het werk van nu weg te gooien (Kamiel 10 dec 2026: "eigenlijk heb ik vwo+ filmpjes gemaakt; we moeten ook de basis hebben met minder informatiedichtheid en minder moeilijkheid"). Geldt naast de filmprompt (`PROMPT_v13.md`); bij een nieuwe promptversie gaat dit erin als vast deel.

## De drie niveaus

| Stand | Voor wie | Wat erin zit |
|---|---|---|
| **Basis** (`?niveau=havo`, knop Basis) | iedereen, havo-examenniveau | de kern, rustig: weinig nieuwe begrippen, korte zinnen, de stof direct uitgelegd, zonder casus-opening |
| **Vwo** | vwo, en havo-leerlingen die meer willen | basis + vwo-blokken + de casus en details die de film rijker maken |
| **Expert** | wie verder wil | alles, ook verdieping buiten het examen (gouden label 'expert') |

De bestaande films zijn het bovenste niveau. Er gaat niets weg: alinea's staan in de lagere standen alleen uit.

**Casus** (Kamiel 10 dec 2026): in de basis wordt de stof als stof behandeld; casussen horen bij leerlingen die verder zijn. Een cold open met een persoon of situatie (Noor met een schaafwond, opa Henk …) is in de basis `nietBasis`; de basis begint met de titel en de eerste uitlegalinea. Verwijst de samenvatting naar de casus, dan krijgt de basis een eigen samenvatting.

## Basisdoelen (meetbaar)

| Meting | Doel voor de basisstand |
|---|---|
| nieuwe begrippen per filmminuut | ≤ 1,0 |
| begrippen die niet op het CE voorkomen (Examenatlas havo + vwo) | ≤ 30% |
| woorden per filmminuut | ≤ 120 |
| woorden per zin | ≤ 9 |
| duur | 4–6 min |

Meten: `bash scripts/niveaumeting/meet.sh` (alle themafilms, zonder Wat word jij?, onderbouw en examens) → `/tmp/niveaumeting/overzicht.json`. Het overzicht met advies per film staat in de Claude Sheet 'Films per niveau: overzicht en advies' (https://claude.ai/artifact/Vpx4XyLAPp79aiDfDnSLUN). Het advies is een eerste schatting uit tekst en begrippen: beeld is niet gemeten, en 'niet op CE' zegt niet dat het niet in de methode staat.

## Ingrepen, van goedkoop naar duur

1. **Labels** — elke alinea in `segments.json` krijgt een `level`:
   - `basis`: iedereen
   - `vwo`: vwo + expert (paars label, zoals nu)
   - `expert`: alleen expert (gouden label)
   - `nietBasis`: vwo + expert zonder label (casus, detail dat niet 'vwo-stof' is)
   - `alleenBasis`: een eenvoudigere vervanger die alleen in de basis speelt
2. **Uitzetten** — detail-alinea's op `nietBasis`/`vwo`/`expert`. Controleer per weggezette alinea of de volgende nog loopt (verwijst hij terug, of noemt hij een begrip dat nu niet meer is uitgelegd?).
3. **Vervangen** — loopt het niet, of zit de dichtheid in de zin zelf: een `alleenBasis`-alinea schrijven en inspreken (één take, Roos, het model van de film, uitspraaklijst). De oude alinea blijft voor vwo/expert. Eigen scène met dezelfde tekenfuncties als de film; geen stills.
4. **Nieuwe basisfilm** — film ≥ 12 min en op 3+ doelen te vol: een korte basisfilm (4–5 min) bouwen; de bestaande wordt vwo/expert.

Schrijfregels voor een basisalinea: één nieuw begrip per alinea, eerst het verschijnsel dan het woord, zinnen ≤ 9 woorden gemiddeld, geen bijzinnen-in-bijzinnen, geen verwijzing naar casus of vwo-stof.

## Speler

Pilot en voorbeeld: DNA 2 *DNA kopiëren* (`films/dna/2-dna-kopieren/bron/src/player.js`, zoek `NIVEAUS3`):
- `zichtbaar(seg)` beslist per stand, `NIVLABEL()` zet 'basis/vwo/expert' in beeld, `zetNiveauKlas()` zet `body.havo` / `niv-vwo` / `niv-expert`.
- Knoppen Basis · Vwo · Expert (`page.html`); keuze onthouden in localStorage `bk-niveau` (geldt dan voor alle films met drie standen); `?niveau=havo|vwo|expert` blijft werken.
- Begrippen: `expert: True` en `nietBasis: True` naast `vwo: True` in `film.py`; CSS verbergt ze per stand (flipkaarten volgen vanzelf).
- Overnemen in een andere film: de drie blokken uit die player.js en de CSS-regel uit page.html meenemen, dan opnieuw bouwen en de gewone scripts draaien (spelerfix, antwoordschudden, enz.).

## Werkwijze per film

1. Lees `bron/script.md` en de rij van de film in het overzicht.
2. Zet de labels (stap 1–2). Noteer per weggezette alinea waarom.
3. Lees de basisstand als tekst achter elkaar: loopt hij? Zo nee: vervangen (stap 3).
4. Bouw, en test met Playwright alle drie de standen (`window.__items()`: volgorde en duur) en de nieuwe scènes (`window.__still(id, t)`, contactvel).
5. `bron/info.md` krijgt een blok 'Niveaus', `bron/script.md` de nieuwe takes met stem-invoer, `stem/gen.json` de generation-id.
6. Nieuwe takes gaan naar de luisterpagina (goed/twijfel/fout) voordat de film als klaar telt.

## Volgorde

Pilot DNA 2 (10 dec 2026). Daarna per reeks, in de volgorde waarin Kamiel de thema's in de klas doet, de zwaarste eerst (Regeling/zenuwstelsel staat bovenaan het overzicht). Per thema daarna de routekaart: `routekaart.html?thema=<id>` (proef: DNA; data in `ROUTES` in die pagina, zie CLAUDE.md).
