# Podcast Een vat dat dichtgaat, een hart dat trilt 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-5-infarct-en-aed`, 4 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-3.mp3) |
| Bij film | `films/transport/5-het-hart-onder-controle.html` (bron: `films/transport/5-het-hart-onder-controle/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, geen vwo-hoofdstuk |
| Startvraag | Hoe kan de stroomstoot van een AED een hart helpen dat trilt in plaats van pompt? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.558 credits |
| Duur | vwo 4:51 · havo 4:51 (inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-5-infarct-en-aed/`) |

## Opbouw

0 Opening · 1 Een vat dat dichtgaat · 2 Een hart dat trilt · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-5-infarct-en-aed` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
