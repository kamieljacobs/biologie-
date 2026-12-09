# Podcast Kansen in een kruisingsschema 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-2b-het-kruisingsschema`, 5 hoofdstukken in `audio/` (0-0, 1-1, 2-2, 3-3, 4-4) |
| Bij film | `films/erfelijkheid/2-monohybride-kruisingen.html` (Monohybride kruisingen, hoofdstuk 3–6 en recap van de film (s16–s34); bron `films/erfelijkheid/2-monohybride-kruisingen/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (de film heeft geen vwo-blokken), dus geen vwo-hoofdstuk |
| Startvraag | Twee ouders zonder albinisme kregen al een kind met albinisme. Hoe groot is de kans dat het volgende kind het ook heeft? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4916 credits |
| Duur | 5:31 (331 s, inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-2b-het-kruisingsschema/`) |

## Opbouw

0 Opening (kans op een tweede kind met albinisme) · 1 Waarom drie op één? (meiose, gameet, kans ½, schema als redenering, productregel, 1 : 2 : 1 en 3 : 1) · 2 Kansen, geen aantallen (vier zaden, misvatting 'vier vakjes = vier kinderen', stappenplan) · 3 De terugkruising (paarse plant × wit, 1 : 1) · 4 Afsluiting (kans ¼ bij elk kind).

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-2b-het-kruisingsschema`, dan `python3 podcasts/erfelijkheid/fix_stem.py podcasts/erfelijkheid/erf-2b-het-kruisingsschema` (film-eigen uitspraakregels, raakt alleen segmenten zonder opname), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
