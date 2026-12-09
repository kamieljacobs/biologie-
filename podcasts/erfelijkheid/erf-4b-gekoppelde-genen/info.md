# Podcast Gekoppelde genen 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-4b-gekoppelde-genen`, 6 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-2b.mp3, 4-2c.mp3, 5-3.mp3) |
| Bij film | `films/erfelijkheid/4-dihybride-kruising-en-gekoppelde-overerving.html` (bron: `films/erfelijkheid/4-dihybride-kruising-en-gekoppelde-overerving/bron/`, versie 2.0); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; hoofdstukken 2b (kruisen met gekoppelde genen) en 2c (crossing-over, recombinanten) alleen vwo, zoals filmhoofdstuk 4 en 5; geen recombinatiepercentage |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Startvraag | Waarom komen er bij fruitvliegjes veel minder nieuwe combinaties dan bij erwten? |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment (13 segmenten, geen herkansingen); flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 6072 credits |
| Duur | vwo 6:48 · havo 4:03 (inclusief denkstiltes) |
| Omvang | 990 woorden, 6072 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-4b-gekoppelde-genen/`) |

## Opbouw

0 Opening (fruitvlieg, weinig nieuwe combinaties) · 1 Twee genen op één chromosoom (treintje met wagons, twee soorten gameten, gekoppelde genen) · 2 Welke allelen liggen samen? (aflezen aan de ouders, zelfde genotype andere ligging, misvatting gekoppeld = besturen) · 2b vwo: terugkruising 1 : 1, F2 3 : 1, productregel werkt niet, grijs-naast-stomp-vraag · 2c vwo: crossing-over tussen chromatiden van homologe chromosomen, recombinanten, waarom in de minderheid · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-4b-gekoppelde-genen`, daarna de stem-invoer van de gewijzigde segmenten nalopen (allelletters als 'grote G' / 'kleine a', X als 'iks', Y als 'ei', genotypen voluit; zie `uitspraak.md`; let op dat de centrale regel `^a([.:])$` van 'kleine a.' geen 'kleine aa.' maakt), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
