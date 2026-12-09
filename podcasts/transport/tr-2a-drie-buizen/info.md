# Podcast Drie soorten buizen 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-2a-drie-buizen`, 5 hoofdstukken in `audio/` (0-0 … 4-3) |
| Bij film | `films/transport/2-buizen-onder-druk.html` (bron: `films/transport/2-buizen-onder-druk/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; vwo-hoofdstuk 2b (`3-2b.mp3`) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.846 credits |
| Duur | vwo 5:21 · havo 4:45 (inclusief denkstiltes, zonder muziek) |
| Omvang | 850 gesproken woorden, 4846 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-2a-drie-buizen/`) |

## Opbouw

0 Opening (tuinslang: smaller is sneller?) · 1 Drie soorten buizen (slagader, haarvat, ader, kleppen, longader, misvatting blauw bloed, poortader) · 2 Snel en langzaam (totale doorsnede duizend keer, rivier en meer, tijd voor uitwisseling) · 2b vwo: rekenen aan de stroom (volume per seconde = doorsnede × snelheid) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-2a-drie-buizen` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
