# Podcast Een stamboom lezen 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-6a-stamboom-lezen`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-3.mp3, 4-4.mp3) |
| Bij film | `films/erfelijkheid/6-stambomen-en-kansrekenen.html` (bron: `films/erfelijkheid/6-stambomen-en-kansrekenen/bron/`, versie 2.0); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (zoals de film) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Startvraag | Hoe kan een kind een ziekte hebben die geen van zijn ouders heeft? |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment (11 segmenten, geen herkansingen); flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5507 credits |
| Duur | 6:06 (inclusief denkstiltes) |
| Omvang | 951 woorden, 5507 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-6a-stamboom-lezen/`) |

## Opbouw

0 Opening (vrouw van 34, broer met taaislijmziekte) · 1 De taal van een stamboom (symbolen, drie rijen van de familie, stap 1 recessief herkennen) · 2 Slaat een ziekte een generatie over? (Huntington, A dominant, man zonder ziekte geeft niets door, misvatting elke ziekte kan overslaan) · 3 Waar ligt het gen, en wie heeft wat? (autosoom of X, chromosoom 7, terugwerken vanaf aa, drager, A_) · 4 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-6a-stamboom-lezen`, daarna de stem-invoer van de gewijzigde segmenten nalopen (allelletters als 'grote G' / 'kleine a', X als 'iks', Y als 'ei', genotypen voluit; zie `uitspraak.md`; let op dat de centrale regel `^a([.:])$` van 'kleine a.' geen 'kleine aa.' maakt), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
