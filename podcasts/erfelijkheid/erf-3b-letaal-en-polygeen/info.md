# Podcast De ontbrekende muizen en je lengte 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `erf-3b-letaal-en-polygeen`, 4 hoofdstukken in `audio/` (0-0, 1-1, 2-2, 3-3) |
| Bij film | `films/erfelijkheid/3-voorbij-dominant-en-recessief.html` (Voorbij dominant en recessief, hoofdstuk 3–4 en recap van de film (s19–s30); bron `films/erfelijkheid/3-voorbij-dominant-en-recessief/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo, één niveau (de film heeft geen vwo-blokken), dus geen vwo-hoofdstuk |
| Startvraag | Twee gele muizen krijgen twee gele jongen op één grijze, niet drie op één. Waar blijven de ontbrekende muizen? |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4283 credits |
| Duur | 4:43 (283 s, inclusief denkstiltes) |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/erf-3b-letaal-en-polygeen/`) |

## Opbouw

0 Opening (2 : 1 bij gele muizen) · 1 Een letale factor (G/g, deletie met buurgen, embryo stopt, GG valt weg, dominant voor kleur / recessief voor overleven) · 2 Polygene overerving (verdieping in de film; blokjesmodel 3-5-7 groepen, normale verdeling, misvatting 'niet erfelijk') · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/erfelijkheid/erf-3b-letaal-en-polygeen`, dan `python3 podcasts/erfelijkheid/fix_stem.py podcasts/erfelijkheid/erf-3b-letaal-en-polygeen` (film-eigen uitspraakregels, raakt alleen segmenten zonder opname), alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
