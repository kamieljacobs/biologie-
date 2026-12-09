# Podcast De tweede afvoer 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-4-lymfe`, 4 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-3.mp3) |
| Bij film | `films/transport/4-weefselvloeistof-en-lymfe.html` (bron: `films/transport/4-weefselvloeistof-en-lymfe/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, geen vwo-hoofdstuk |
| Startvraag | Na tien uur vliegen passen je schoenen niet meer. Waar komt dat vocht in je enkels vandaan? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.668 credits |
| Duur | vwo 5:00 · havo 5:00 (inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-4-lymfe/`) |

## Opbouw

0 Opening · 1 De tweede afvoer · 2 Als de balans zoek is · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-4-lymfe` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
