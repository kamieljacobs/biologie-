# Podcast Een lek dichten 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-3c-stolling`, 5 hoofdstukken in `audio/` (0-0 … 4-3) |
| Bij film | `films/transport/3-wat-er-in-je-bloed-zit.html` (bron: `films/transport/3-wat-er-in-je-bloed-zit/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; vwo-hoofdstuk 2b (`3-2b.mp3`) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.276 credits |
| Duur | vwo 4:58 · havo 3:46 (inclusief denkstiltes, zonder muziek) |
| Omvang | 721 gesproken woorden, 4276 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-3c-stolling/`) |

## Opbouw

0 Opening (snee in je vinger) · 1 Een prop en een net (vat trekt samen, bloedplaatjes, stollingsfactoren, protrombine → trombine, fibrinogeen → fibrine, misvatting indrogen) · 2 Als stolling misgaat (trombose, hemofilie) · 2b vwo: de cascade (vitamine K, serum, citraat en calciumionen) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-3c-stolling` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
