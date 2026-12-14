# Minitoetsjes bij films — werkbrief

Doel (Kamiel 14 dec 2026): voor een leerling die toetsen maken lastig vindt, vooral door **toetstaal en vragen lezen**, per film één printbaar minitoetsje (pdf). Openbaar op de site. Goedgekeurd voorbeeld: `cellen/diffusie-osmose.json` (lees dat eerst: het formaat en de toon zijn leidend).

## Per film
- Bron: `films/<thema>/<film>/bron/script.md` (de gesproken tekst; vwo-delen gemarkeerd met [vwo]) en zo nodig `bron/info.md` (begrippen). Lees géén film-HTML.
- Schrijf `toetsen/minitoetsen/<thema>/<slug>.json` (slug = mapnaam of bestandsnaam zonder .html), en bouw met `python3 toetsen/minitoetsen/bouw.py <json>` (maakt `<slug>-toets.pdf` en `<slug>-antwoorden.pdf`; de JSON is ook de bron voor de online versie op de site). Controleer daarna met `pdftoppm -r 40` dat er geen kop los onderaan een pagina staat.
- `niveau`: "vwo", `minuten`: ± 20.

## Vragen
- **8 vragen, 13–16 punten.** Mix: 2–3 meerkeuze (1p, 4 opties, juiste letter wisselen: niet steeds B), de rest open (meestal 2p). Kopjes (`kop`) noemen het onderwerp, nooit het soort vraag; vragen over hetzelfde onderwerp onder één kop; opbouw logisch, makkelijk → moeilijker.
- Gebruik verschillende vraagwoorden over de toets heen: noem, beschrijf, leg uit, verklaar, licht toe, en waar het past een a/b-vraag, een vraag met 'gebruik het begrip …', een 'niet/minst/onjuist'-signaalwoord, een vraag met een getal of tabel.
- Minstens 3 vragen met een korte **context** (een nieuwe situatie waarop je de stof toepast, zoals in een CE-examen). Hergebruik géén vragen of contexten uit de film zelf (de vraagkaarten in script.md) en geen bekende contexten die al in de film zitten.
- Alleen methodestof uit de film: geen jaartallen, geen weetjes over geschiedenis of techniek die niet getoetst hoeven te worden, geen getallen uit het hoofd.
- **Leestip** (`tip`) per vraag: gaat over het *lezen* van deze vraag (vraagwoord, signaalwoord, aantal punten = aantal stappen, a/b apart), niet over de stof, en verklapt het antwoord niet. Kort: 1–2 zinnen.
- Antwoordblad: `antwoord` (modelantwoord, punten tussen haakjes), `score` (lijst puntregels, bij open vragen), `uitleg` ('Wat de vraag wilde': de valkuil of waarom een bijna-goed antwoord geen punt krijgt).
- Vakinhoud moet kloppen met de film én met de biologie; twijfel je, kies dan een andere vraag.
- HTML in de velden mag (`<b>`, `<i>`, `<u>`, `<sub>`, `<sup>`, `<br>`). Nederlands, schooltaal, korte zinnen.

## Niet doen
Niet committen of pushen, niets aan de site of index.html veranderen. Meld aan het eind per film: bestandsnaam, aantal vragen/punten, aantal pagina's, en twijfelpunten.
