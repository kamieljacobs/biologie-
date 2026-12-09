# Podcast Twee genen tegelijk 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-4a-twee-genen`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-2b.mp3, 4-3.mp3) |
| Bij film | `films/erfelijkheid/4-dihybride-kruising-en-gekoppelde-overerving.html` (bron: `films/erfelijkheid/4-dihybride-kruising-en-gekoppelde-overerving/bron/`, versie 2.0); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; hoofdstuk 2b (9 : 3 : 3 : 1, productregel, terugkruising 1 : 1 : 1 : 1) alleen vwo, zoals filmhoofdstuk 2 |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Startvraag | Hoe kan een erwtenplant gele, gerimpelde erwten krijgen, als de grootouders alleen geel-ronde en groen-gerimpelde erwten hadden? |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment (12 segmenten, geen herkansingen); flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5907 credits |
| Duur | vwo 6:42 · havo 5:05 (inclusief denkstiltes) |
| Omvang | 1008 woorden, 5907 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-4a-twee-genen/`) |

## Opbouw

0 Opening (erwtenpeul, nieuwe combinaties) · 1 Twee genen, twee chromosoomparen (G/g, R/r, raszuivere ouders, heterozygoot voor beide) · 2 Vier soorten gameten (ligging in meiose I is toeval, onafhankelijke overerving, misvatting allelen van één ouder blijven samen) · 2b vwo: 9 : 3 : 3 : 1 via de productregel, Mendels telling, terugkruising 1 : 1 : 1 : 1 · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-4a-twee-genen`, daarna de stem-invoer van de gewijzigde segmenten nalopen (allelletters als 'grote G' / 'kleine a', X als 'iks', Y als 'ei', genotypen voluit; zie `uitspraak.md`; let op dat de centrale regel `^a([.:])$` van 'kleine a.' geen 'kleine aa.' maakt), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
