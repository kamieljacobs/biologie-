# Podcast Rood, wit, roze en je bloedgroep 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-3a-mengen-allelen`, 4 hoofdstukken in `audio/` (0-0, 1-1, 2-2, 3-3) |
| Bij film | `films/erfelijkheid/3-voorbij-dominant-en-recessief.html` (Voorbij dominant en recessief, hoofdstuk 1–2 van de film (s05–s18); bron `films/erfelijkheid/3-voorbij-dominant-en-recessief/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (de film heeft geen vwo-blokken), dus geen vwo-hoofdstuk |
| Startvraag | Rood maal wit geeft een roze leeuwenbek. Zijn de allelen dan gemengd, zoals verf? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4956 credits |
| Duur | 5:41 (341 s, inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-3a-mengen-allelen/`) |

## Opbouw

0 Opening (rood × wit = roze?) · 1 Intermediair (R/W, kleurstof op halve kracht, roze × roze = 1 : 2 : 1, misvatting 'allelen mengen') · 2 Bloedgroepen (antigeen, multipele allelen, codominant, A × B → O kans ¼, misvatting 'O is een stof') · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-3a-mengen-allelen`, dan `python3 podcasts/erfelijkheid/fix_stem.py podcasts/erfelijkheid/erf-3a-mengen-allelen` (film-eigen uitspraakregels, raakt alleen segmenten zonder opname), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
