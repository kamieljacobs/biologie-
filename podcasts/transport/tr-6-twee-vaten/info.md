# Podcast Twee soorten vaten 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-6-twee-vaten`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-2b.mp3, 4-3.mp3) |
| Bij film | `films/transport/6-transport-in-planten.html` (bron: `films/transport/6-transport-in-planten/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; hoofdstuk 2b (drukstroomtheorie, bron en put, bladluis) alleen vwo |
| Startvraag | Iemand snijdt rondom een boom een ring bast weg, maar laat het hout heel. Waarom gaat de boom toch dood? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.367 credits |
| Duur | vwo 4:55 · havo 3:38 (inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-6-twee-vaten/`) |

## Opbouw

0 Opening · 1 Twee soorten vaten · 2 Een ring bast · 2b Voor vwo: van bron naar put · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-6-twee-vaten` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
