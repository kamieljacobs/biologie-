# Podcast Vocht rond je cellen 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-4-weefselvloeistof`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-2b.mp3, 4-3.mp3) |
| Bij film | `films/transport/4-weefselvloeistof-en-lymfe.html` (bron: `films/transport/4-weefselvloeistof-en-lymfe/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; hoofdstuk 2b (osmotische waarde, eiwittekort) alleen vwo |
| Startvraag | Je bloed stroomt door gesloten buizen en geen cel raakt het direct. Hoe krijgt een cel in je duim dan toch zijn zuurstof? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5.081 credits |
| Duur | vwo 5:29 · havo 4:21 (inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-4-weefselvloeistof/`) |

## Opbouw

0 Opening · 1 Vocht dat naar buiten gaat · 2 Vocht dat terugkomt · 2b Voor vwo: de trek van de eiwitten · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-4-weefselvloeistof` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
