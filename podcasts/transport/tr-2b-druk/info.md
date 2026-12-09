# Podcast Flauw op het schoolplein 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-2b-druk`, 5 hoofdstukken in `audio/` (0-0 … 4-3) |
| Bij film | `films/transport/2-buizen-onder-druk.html` (bron: `films/transport/2-buizen-onder-druk/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; vwo-hoofdstuk 1b (`2-1b.mp3`) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5.210 credits |
| Duur | vwo 5:36 · havo 4:57 (inclusief denkstiltes, zonder muziek) |
| Omvang | 962 gesproken woorden, 5210 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-2b-druk/`) |

## Opbouw

0 Opening (flauwvallen op het schoolplein) · 1 Druk in de buizen (boven- en onderdruk, bloeddrukmeter, polsslag als drukgolf, drukverloop langs de route) · 1b vwo: de windketel · 2 Terug naar het hart (spierpomp, kleppen, flauwvallen na lang staan in de warmte, tip) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-2b-druk` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
