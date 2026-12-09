# Podcast Nieuw bloed uit je botten 1.0

| Veld | Waarde |
|---|---|
| Aflevering | `tr-3b-beenmerg`, 4 hoofdstukken in `audio/` (0-0 … 3-3) |
| Bij film | `films/transport/3-wat-er-in-je-bloed-zit.html` (bron: `films/transport/3-wat-er-in-je-bloed-zit/bron/`); zelfde leerdoelen en feiten |
| Niveau | havo + vwo; geen vwo-hoofdstuk |
| Datum | 9 dec 2026 |
| Concept | `podcasts/PODCASTS.md`, werkbrief `podcasts/BRIEF-kort.md` (korte afleveringen, geen muziek) |
| Stem / model | Remko `vjeU1L5RIGPyrwuboFwz`, eleven_v4, één take per segment; flow https://elevenlabs.io/app/flows/cOEno8gxse8pGyFvDe22; generation-ids in `segmenten.json`; ± 4.242 credits |
| Duur | vwo 4:31 · havo 4:31 (inclusief denkstiltes, zonder muziek) |
| Omvang | 728 gesproken woorden, 4242 tekens stem-invoer |
| Audio | gebouwd met `podcasts/bouw.py`; ruwe takes buiten de repo (`/home/claude/podcast-ruw/tr-3b-beenmerg/`) |

## Opbouw

0 Opening (honderdtwintig dagen) · 1 Gemaakt in je botten (rood beenmerg, misvatting lever, stamcel, rijpen, kern uitstoten) · 2 Afbraak en aanvulling (milt en lever, ijzer, galkleurstof, twee miljoen per seconde, bloedarmoede, EPO, bergen, bloeddonatie) · 3 Afsluiting.

## Aanpassen

Tekst in `script.md` wijzigen, `python3 podcasts/maak_segmenten.py podcasts/transport/tr-3b-beenmerg` en daarna de handmatige vervangingen uit `uitspraak.md` opnieuw doen, alleen gewijzigde segmenten opnieuw inspreken, `python3 podcasts/bouw.py …`, duur in `afleveringen.json` bijwerken.
