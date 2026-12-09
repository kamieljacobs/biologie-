# Podcast Gen, allel en een verborgen albinisme 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-1b-genen-en-allelen`, 5 hoofdstukken in `audio/` (0-0, 1-1, 2-2, 3-3, 4-4) |
| Bij film | `films/erfelijkheid/1-chromosomen.html` (Chromosomen, hoofdstuk 3–6 en recap van de film (s18–s41); bron `films/erfelijkheid/1-chromosomen/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (de film heeft geen vwo-blokken), dus geen vwo-hoofdstuk |
| Startvraag | Twee ouders zonder albinisme krijgen een kind met albinisme. Hoe kan dat? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5643 credits |
| Duur | 6:20 (380 s, inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-1b-genen-en-allelen/`) |

## Opbouw

0 Opening (ouders zonder albinisme, kind met) · 1 Gen, locus en allel (recept, adres, tikfout) · 2 Eén werkend allel is genoeg (tyrosinase, genotype, fenotype, dominant/recessief, misvatting 'dominant = sterker', homo-/heterozygoot) · 3 Genen en milieu, en terug naar de familie (UV, milieu, twee dragers) · 4 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-1b-genen-en-allelen`, dan `python3 podcasts/erfelijkheid/fix_stem.py podcasts/erfelijkheid/erf-1b-genen-en-allelen` (film-eigen uitspraakregels, raakt alleen segmenten zonder opname), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
