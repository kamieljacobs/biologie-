# Podcast Boem-tak 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-1b-hartslag`, 6 hoofdstukken in `audio/` (0-0 … 5-4) |
| Bij film | `films/transport/1-een-pomp-twee-rondjes.html` (bron: `films/transport/1-een-pomp-twee-rondjes/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; vwo-hoofdstuk 3b (`4-3b.mp3`) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5.718 credits |
| Duur | vwo 6:24 · havo 5:20 (inclusief denkstiltes, zonder muziek) |
| Omvang | 996 gesproken woorden, 5718 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-1b-hartslag/`) |

## Opbouw

0 Opening (boem-tak) · 1 Eén hartslag, vertraagd (diastole, systole van boezems en kamers, hartkleppen, halvemaanvormige kleppen, misvatting eigen spiertjes) · 2 Boem en tak (drukverschil, peesdraden, welke klep bij welke toon) · 3 Het startsein (sinusknoop, ECG met P-top en QRS-complex, hartminuutvolume) · 3b vwo: de weg van de prikkel (AV-knoop, bundel van His, T-top, adrenaline) · 4 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-1b-hartslag` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
