# Minitoetsen bij films

Kamiel 14 dec 2026: voor een leerling die toetsen maken lastig vindt, vooral door **toetstaal en vragen lezen**, per film één korte toets (± 8 vragen, ± 14 punten, ± 20 min, vwo) met een **leestip** bij elke vraag en een **los antwoordenblad** ('Wat de vraag wilde'). Openbaar op de site: online te maken én te downloaden.

- Bron per toets: `<thema>/<slug>.json` (formaat en eisen: `BRIEF.md`; goedgekeurd voorbeeld: `cellen/diffusie-osmose.json`).
- pdf's: `python3 toetsen/minitoetsen/bouw.py [json …]` → `<slug>-toets.pdf` en `<slug>-antwoorden.pdf` (Chrome headless).
- Site: `index.html` hier = overzicht en online maken (`?toets=<thema>/<slug>`; meerkeuze nakijken door de pagina, open vragen zelf nakijken met modelantwoord en puntregels; voortgang in localStorage `minitoets-<id>`). Lijst en knoppen: `python3 scripts/minitoetsen.py` → `lijst.json` en `MINITOETS` in index.html (knop 'Minitoets' in de filmlijst); link ook in het Oefenen-paneel van de hoofdpagina.
- Openbaar materiaal: contexten zijn op 14 dec 2026 naast de echte toetsen (versie A/B, havo en vwo, Cellen en Voortplanting) in `kamieljacobs/toetsen-biologie` gelegd; overlappende contexten zijn vervangen (platworm, heideveld, zeeschildpad, buitenbaarmoederlijke zwangerschap, wortelcel met mineralen). Doe dat bij een nieuwe minitoets of een nieuwe echte toets opnieuw.
- Af: Cellen (5 films, niet Microben: havo § 4.2) en Voortplanting (7 films).
