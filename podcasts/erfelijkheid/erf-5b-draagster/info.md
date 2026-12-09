# Podcast Draagster: van opa naar kleinzoon 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-5b-draagster`, 5 hoofdstukken in `audio/` (0-0.mp3, 1-1.mp3, 2-2.mp3, 3-2b.mp3, 4-3.mp3) |
| Bij film | `films/erfelijkheid/5-overerving-via-x-chromosomen-en-mitochondrien.html` (bron: `films/erfelijkheid/5-overerving-via-x-chromosomen-en-mitochondrien/bron/`, versie 2.0); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; hoofdstuk 2b (mitochondriaal DNA) alleen vwo, zoals filmhoofdstuk 5 |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Startvraag | Opa is kleurenblind, zijn dochter ziet gewoon. Hoe kan haar zoon het dan toch hebben? |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment (11 segmenten, geen herkansingen); flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5921 credits |
| Duur | vwo 6:24 · havo 5:12 (inclusief denkstiltes) |
| Omvang | 1028 woorden, 5921 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-5b-draagster/`) |

## Opbouw

0 Opening (opa kleurenblind, dochter niet, kleinzoon wel) · 1 De draagster (Xᴬ/Xᵃ, draagster, draagster × normale man: zoon ½, dochters normaal, helft draagster, zoon ½ tegenover kind ¼, misvatting vader ziet normaal) · 2 Waarom vooral mannen? (vader → elke dochter, opa-vraag, hemofilie en Victoria, X-dominant) · 2b vwo: mitochondriaal DNA (37 genen, ± 100 000 tegenover ± 100, alleen via moeder, ernst verschilt, moederlijn) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-5b-draagster`, daarna de stem-invoer van de gewijzigde segmenten nalopen (allelletters als 'grote G' / 'kleine a', X als 'iks', Y als 'ei', genotypen voluit; zie `uitspraak.md`; let op dat de centrale regel `^a([.:])$` van 'kleine a.' geen 'kleine aa.' maakt), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
