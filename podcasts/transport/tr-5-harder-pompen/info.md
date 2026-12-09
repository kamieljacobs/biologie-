# Podcast Harder pompen 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-5-harder-pompen`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-2b.mp3, 4-3.mp3) |
| Bij film | `films/transport/5-het-hart-onder-controle.html` (bron: `films/transport/5-het-hart-onder-controle/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; hoofdstuk 2b (nervus vagus, harttransplantatie, AV-knoop) alleen vwo |
| Startvraag | Bij een sprint pompt je hart vier tot vijf keer zoveel bloed rond als in rust. Hoe doet je hart dat? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.800 credits |
| Duur | vwo 5:21 · havo 4:18 (inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-5-harder-pompen/`) |

## Opbouw

0 Opening · 1 Meer bloed per minuut · 2 Wie zet het tempo? · 2b Voor vwo: de rem op je hart · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-5-harder-pompen` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
