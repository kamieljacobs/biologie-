# Podcast Twee meter DNA, in paren 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-1a-chromosomen`, 5 hoofdstukken in `audio/` (0-0, 1-1, 2-2, 3-3, 4-4) |
| Bij film | `films/erfelijkheid/1-chromosomen.html` (Chromosomen, hoofdstuk 1–2 van de film (s05–s17); bron `films/erfelijkheid/1-chromosomen/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (de film heeft geen vwo-blokken), dus geen vwo-hoofdstuk |
| Startvraag | Twee meter DNA past in één celkern. Hoe, en waarom zit het in paren? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 5602 credits |
| Duur | 6:15 (375 s, inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-1a-chromosomen/`) |

## Opbouw

0 Opening (twee meter DNA in een kern) · 1 Van huid naar chromosoom (basale laag, DNA 2 m, chromosoom, zusterchromatiden, centromeer) · 2 Zesenveertig, in paren (46/92, karyogram, homologe chromosomen, eicel 23) · 3 Eén set of twee (haploïd n, diploïd 2n, autosomen, geslachtschromosomen, misvatting 'mannen geen X') · 4 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-1a-chromosomen`, dan `python3 podcasts/erfelijkheid/fix_stem.py podcasts/erfelijkheid/erf-1a-chromosomen` (film-eigen uitspraakregels, raakt alleen segmenten zonder opname), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
