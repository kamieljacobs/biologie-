# Podcast Twee pompen, twee rondjes 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-1a-twee-rondjes`, 5 hoofdstukken in `audio/` (0-0 … 4-3) |
| Bij film | `films/transport/1-een-pomp-twee-rondjes.html` (bron: `films/transport/1-een-pomp-twee-rondjes/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; vwo-hoofdstuk 2b (`3-2b.mp3`) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5.526 credits |
| Duur | vwo 6:01 · havo 5:10 (inclusief denkstiltes, zonder muziek) |
| Omvang | 968 gesproken woorden, 5526 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-1a-twee-rondjes/`) |

## Opbouw

0 Opening (sprint naar de bus, linkerkamer drie keer zo dik) · 1 Vier holtes (boezem/kamer, tussenschot, holle aders, longslagader, longaders, aorta, kransslagaders) · 2 Twee rondjes (kleine en grote bloedsomloop als route met vaste ankers, slagader/ader naar richting, slagvolume, druk vijf keer zo hoog) · 2b vwo: bloedsomloop van een ongeboren kind (placenta, foramen ovale, ductus Botalli) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-1a-twee-rondjes` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
