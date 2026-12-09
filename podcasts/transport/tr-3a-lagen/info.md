# Podcast Lagen in een zakje bloed 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-3a-lagen`, 4 hoofdstukken in `audio/` (0-0 … 3-3) |
| Bij film | `films/transport/3-wat-er-in-je-bloed-zit.html` (bron: `films/transport/3-wat-er-in-je-bloed-zit/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; geen vwo-hoofdstuk |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 3.801 credits |
| Duur | vwo 4:13 · havo 4:13 (inclusief denkstiltes, zonder muziek) |
| Omvang | 637 gesproken woorden, 3801 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-3a-lagen/`) |

## Opbouw

0 Opening (centrifuge) · 1 Het gele deel (lagen, bloedplasma, opgeloste stoffen, plasma-eiwitten) · 2 De cellen (rode bloedcel, hemoglobine, kleur, witte bloedcellen, bloedplaatjes, gebruik door de bloedbank) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-3a-lagen` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
