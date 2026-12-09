# Podcast Rekenen met kansen 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-6b-kansrekenen`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-3.mp3, 4-4.mp3) |
| Bij film | `films/erfelijkheid/6-stambomen-en-kansrekenen.html` (bron: `films/erfelijkheid/6-stambomen-en-kansrekenen/bron/`, versie 2.0); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (zoals de film) |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Startvraag | Een gezonde vrouw heeft een broer met taaislijmziekte. Hoe groot is de kans dat zij drager is? |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment (12 segmenten, geen herkansingen); flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4444 credits |
| Duur | 5:18 (inclusief denkstiltes) |
| Omvang | 787 woorden, 4444 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-6b-kansrekenen/`) |

## Opbouw

0 Opening (kans dat de gezonde zus drager is) · 1 Twee derde, niet een half (vier kinderen, zieke kind weg, misvatting een half, oudste broer) · 2 Twee rekenregels (productregel, somregel, toeval heeft geen geheugen) · 3 Terug naar de spreekkamer (⅔ × ½ × ½ = ⅙, klinisch geneticus, dragerschapstest) · 4 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-6b-kansrekenen`, daarna de stem-invoer van de gewijzigde segmenten nalopen (allelletters als 'grote G' / 'kleine a', X als 'iks', Y als 'ei', genotypen voluit; zie `uitspraak.md`; let op dat de centrale regel `^a([.:])$` van 'kleine a.' geen 'kleine aa.' maakt), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
