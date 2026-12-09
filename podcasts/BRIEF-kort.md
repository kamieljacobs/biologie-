# Werkbrief: korte podcastafleveringen (9 dec 2026, Erfelijkheid en Transport)

Kamiel 9 dec 2026: 'meerdere korte podcasts', 'haal dat piepje tussendoor en dat deuntje weg, begin maar gewoon meteen'. Leidend: `podcasts/PODCASTS.md` (concept, spreekstijl, begripsblok; lengte en geluid zijn daar op 9 dec bijgewerkt). Voorbeeld van vorm en toon: `podcasts/cellen/stamcellen/script.md` (maar korter!).

## Wat anders is dan bij Cellen

- **Kort: 4–6 minuten per aflevering** (± 550–800 gesproken woorden incl. stiltes ± 4–5 min). Liever twee korte dan één lange. Per film meestal **2 afleveringen**, een korte film mag er 1 hebben, een lange vwo-film 3.
- Opbouw per aflevering: `0` opening (≤ 20 s: startvraag + wegwijzer 'twee dingen'), 2 (hooguit 3) hoofdstukken van 1–2,5 min, eventueel een vwo-hoofdstuk (`· vwo`, nr met b, bv. `2b`), afsluiting (± 30 s: terug naar de startvraag, twee of drie dingen om te onthouden, 'leg het hardop uit', verwijzing naar de film).
- **Geen muziek, geen deuntjes, geen piepje**: `bouw.py` doet dat al goed (stem begint meteen). Schrijf dus ook geen 'Welkom bij …'-intro: de eerste zin is meteen de startvraag of het verrassende feit.
- Tweede aflevering van een film: na de opening één of twee zinnen terugblik (niet meer).

## Per aflevering

1. **Bron**: van de film `films/<thema>/<film>/bron/`: `info.md` (welke scriptversie actueel is, welke stukken vwo zijn), het actuele script, `bronnen.md` als die er is, `uitspraak.md`. Alleen feiten uit de film; een nieuwe vergelijking op schaal narekenen en de berekening bovenin het script zetten. Notatie en voorbeelden zoals in de film (Erfelijkheid: zie de notatie in CLAUDE.md onder Erfelijkheid les 1–3; de films zijn de remakes 2.0).
2. **Audio-eisen bij kruisingen en genotypen**: niets wat je moet zien. Genotypen uitspreken als woorden ('grote G, kleine g'), hooguit één genotype per zin, geen kruisingsschema voorlezen: vertel de redenering ('de helft van de geslachtscellen draagt …'). Verhoudingen als 'drie op één'. Kansrekenen in kleine stappen met één getal per zin.
3. **Script** in `podcasts/<thema>/<id>/script.md`, met kop en korte inleiding (bron, niveau, wat nieuw is t.o.v. de film), dan `---`, de hoofdstukken (`## <nr> · <titel> (± <min>)`, vwo-hoofdstuk eindigt op `· vwo`), dan `---` en daarna notities (begrippen-tabel, aantallen woorden/tekens). `[STILTE 3]` na een korte begripsvraag, `[STILTE 4]` na de grote denkvraag en na de 'leg het hardop uit'-opdracht, op een eigen regel met lege regels eromheen.
4. `podcasts/<thema>/<id>/meta.json`: `{"id", "titel", "thema", "themaId", "vraag", "beeld", "film", "filmtitel"}`; `id` = mapnaam, uniek over alle podcasts (begin met `erf-` of `tr-`); `beeld` = `img/kunst/films/<filmslug>.webp`; `film` = het pad uit `HOOFDSTUKKEN` in index.html (bv. `films/erfelijkheid/2-monohybride-kruisingen.html`); `themaId` `erfelijkheid` of `transport`; `thema` `Erfelijkheid` of `Transport`; `vraag` = de startvraag.
5. `python3 podcasts/maak_segmenten.py podcasts/<thema>/<id>` → `segmenten.json`. Lees de stem-invoer na. Zoek bij nieuwe risicowoorden de uitspraak (IPA) op en pas de `stem` in segmenten.json aan; zet ze op de wachtlijst `podcasts/<thema>/<id>/uitspraak.md`. Gebruik de goedgekeurde keuzes uit `films/UITSPRAAK.md` (o.a. allel/allelen zoals geschreven, gameet → 'ga-MEET', gameten → 'ga-MEE-ten', bloedgroepgenotypen 'I-A I-B', 'I-A i', 'i i'; DNA → 'deeënaa'; X-chromosoom; jaartallen 'in het jaar 1865').
6. **Inspreken**: per segment ElevenLabs `creative_generate_speech` met `voice_id` `vjeU1L5RIGPyrwuboFwz` (Remko), `model_id` `eleven_v4`, `generations_count` 1, `flow_id` `cOEno8gxse8pGyFvDe22`, `prompt` = veld `stem`. **Hooguit één opname tegelijk lopend per helper** (er werken vier helpers). Een geweigerde of wachtende opname: wachten en dan dezelfde aanvraag opnieuw (geweigerd = niets gemaakt). **Nooit een gelukte take opnieuw genereren** om te herproberen. Zet elk `generation_id` meteen in `segmenten.json`.
7. **Ophalen**: `creative_get_generations` (max 4 ids per keer) → `curl -sS -o /home/claude/podcast-ruw/<id>/<segment-id>.mp3 '<full_res_url>'`. Controleer de duur met ffprobe (veel korter dan de tekst doet vermoeden = melden, niet opnieuw maken).
8. **Bouwen**: `python3 podcasts/bouw.py podcasts/<thema>/<id> /home/claude/podcast-ruw/<id>`.
9. `info.md` naar het voorbeeld `podcasts/cellen/stamcellen/info.md`.
10. **Niet** committen of pushen, **niet** `afleveringen.json` aanpassen en `registreer.py` niet draaien: dat doet de hoofdsessie.

Meld aan het eind per aflevering: id, titel, startvraag, duur, aantal tekens, en eventuele twijfelpunten (uitspraak, vakinhoud, takes die afweken).
