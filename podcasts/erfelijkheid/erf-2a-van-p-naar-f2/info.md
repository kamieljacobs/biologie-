# Podcast Van P naar F2: het wit komt terug 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-2a-van-p-naar-f2`, 4 hoofdstukken in `audio/` (0-0, 1-1, 2-2, 3-3) |
| Bij film | `films/erfelijkheid/2-monohybride-kruisingen.html` (Monohybride kruisingen, hoofdstuk 1–2 van de film (s04–s15); bron `films/erfelijkheid/2-monohybride-kruisingen/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (de film heeft geen vwo-blokken), dus geen vwo-hoofdstuk |
| Startvraag | Paars maal wit gaf alleen paarse erwten, maar een generatie later kwam wit terug. Waar was het gebleven? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 3965 credits |
| Duur | 4:34 (274 s, inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-2a-van-p-naar-f2/`) |

## Opbouw

0 Opening (paars × wit, wit komt terug) · 1 Van P naar F1 (zelfbestuiving, raszuiver, P-generatie, F1, monohybride) · 2 De F2 (F1 × F1, broer × zus bij muizen, inteelt, 705 : 224 ≈ 3 : 1, misvatting 'wit verdwenen') · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-2a-van-p-naar-f2`, dan `python3 podcasts/erfelijkheid/fix_stem.py podcasts/erfelijkheid/erf-2a-van-p-naar-f2` (film-eigen uitspraakregels, raakt alleen segmenten zonder opname), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
