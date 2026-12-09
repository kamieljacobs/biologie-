# Podcast Jongen of meisje, en de X 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-5a-x-chromosoom`, 4 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-3.mp3) |
| Bij film | `films/erfelijkheid/5-overerving-via-x-chromosomen-en-mitochondrien.html` (bron: `films/erfelijkheid/5-overerving-via-x-chromosomen-en-mitochondrien/bron/`, versie 2.0); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, geen vwo-hoofdstuk |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Startvraag | Waarom is één op de twaalf mannen kleurenblind, en maar één op de tweehonderd vrouwen? |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment (9 segmenten, geen herkansingen); flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4154 credits |
| Duur | 4:35 (inclusief denkstiltes) |
| Omvang | 746 woorden, 4154 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-5a-x-chromosoom/`) |

## Opbouw

0 Opening (opa en de aardbeien, 1 op 12 tegenover 1 op 200) · 1 Jongen of meisje? (geslachtschromosomen, eicel altijd X, zaadcel bepaalt, misvatting moeder bepaalt, zoon krijgt X van moeder) · 2 De X en kleur zien (± 1000 genen, kegeltjes, rood- en groen-gen op de X, man één allel) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-5a-x-chromosoom`, daarna de stem-invoer van de gewijzigde segmenten nalopen (allelletters als 'grote G' / 'kleine a', X als 'iks', Y als 'ei', genotypen voluit; zie `uitspraak.md`; let op dat de centrale regel `^a([.:])$` van 'kleine a.' geen 'kleine aa.' maakt), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
