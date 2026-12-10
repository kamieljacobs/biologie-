# QA 5.1 De orgaanstelsels (v1.0, 10 dec 2026)

## Gecontroleerd
- Script = `script_v2.md` (definitief na ronde 2), 407 gesproken woorden, scriptcheck 0 meldingen. Duur gesproken 165 s, met titel, kaarten en twee vragen ± 3 min 15 s.
- 17 takes, elk precies één generatie (1173 credits), gemasterd naar −16 LUFS, `silalign.py` gekoppeld; `cuecheck.py` zonder meldingen.
- Twee kijkrondes (contactsheet 25/60/92 % van elk segment, daarna gerichte stills) met de C10-punten: beeld = ondertitel, labels naast het onderdeel en niet over arm/lichaam, geen overlap met de kaartjeskolom, beeld gevuld op t = 0.
- Vragen uit: s11 en s15 vallen weg (duur 0), s13/s17 tonen het antwoordlabel zonder 'antwoord x:' (`B51_UIT()` kijkt naar `state.vragen`). Tijdens de vragen geen antwoord in beeld: in s10 staan de spijsverteringsorganen níet in het lichaam (alleen woordchips), in s15 geen pijlen, drinkfles of afval.
- Raadsel: in geen enkele scène reizen teal stipjes van de longen naar de benen; s07 toont alleen rode stroom en 'vervoert stoffen'; in s20 staan de zes kaartjes leeg en grijs in willekeurige volgorde.
- Maten: lichaam 1,65 m = 780 px (organen uit `lichaamOrganen`, maag links boven = rechts in beeld); gymzaal 1 m = 315 px; boterham 10 cm, banaan 18 cm (iconisch groter in s20 bij de mond, op schaal in de kantine-inzet bij ± 3,6 px/cm).
- Geen namen in beeld of stem; docent en leerling via het castboek; spreekballonnen met staartje.

## Hersteld na kijkronde 1
- Labels (hart, nieren, blaas, longen) stonden over de arm → vaste kolom x 840.
- Antwoordlabel liep over het hoofd → rechts van het hoofd.
- Woordchips in s10 overlapten de kaartjeskolom → onder de kantine-inzet.
- Sprint in de cold open was niet te zien → sprint loopt tot 'hijgt' met meeschuivende wandrekken.
- Wijzende arm van de docent ging door de leerling (s08) → personen verder uit elkaar.
- s05: los fluitje → kleine gymzaal-inzet met sprintende leerling.
- 'samen' in s19 stond in de kopregel → onder de kolom; mini-lichamen in s11 sneller in (geen spookachtige halve doorzichtigheid), plekken duidelijker.
- s06: 'blijft in de longen' liep in de kolom → korter.

## Over / twijfel
- Figuranten daan en yasmin hebben geen sportoutfit in het castboek: ze staan in gewone kleding in de gymzaal (als toeschouwers).
- De docent heeft geen sportoutfit; het fluitje is een los getekend voorwerp naast haar mond.
- De sprintende leerling in het zijaanzicht leunt sterk voorover (gang 'sprint' uit lib_cast) en de voet glijdt licht (x lineair verschoven, niet `vooruit`).
- Geen eigen variant van een gedeelde tekening gemaakt; wel eigen hulpen in `teken_b51.js` (kaartjeskolom, beengloed, mini-lichaam, kantine, banaan, boterham, fluitje, hartslag).
- Uitspraak: Scribe gaf alles letterlijk terug; zie `uitspraak.md` (wachtlijst voor Kamiel).

## Frisse beeldreview ronde 1 (review1.md, 12 punten) — verwerkt 10 dec 2026
1. s09: docent naar x 1450, ballon links van haar (x 840–1340); label 'nieren · werken door' direct rechts van de arm bij de nieren. ✓
2. s11: mini-lichamen meteen vol dekkend, schuiven alleen 60 px omhoog in (0,35 s). ✓
3. s15: nieren en blaas grijs zoals de andere stelsels (0,3), alle kaartjes gedimd. ✓
4. s18: paarse stipjes r 9, twee stromen door de vaten tot in de benen; 'klieren' bij de schildklier; 'stoffen in het bloed' op 'stoffen'; taakregel kleiner (20 px) en links (x 785), raakt de kolom niet. ✓
5. s20: banaan gepeld in de hand binnen de kantine-inzet (geklipt), onder de inzet 'na de gymles'; 'een uur later' bij de beenspier; banaan-icoon bij de mond. ✓
6. s10: kantine-inzet geklipt, leerling kijkt naar rechts en houdt de boterham via `hold` binnen het kader. ✓
7. s01: na de sprint handen in de zij, vermoeid gezicht ('moe'), duidelijker ademwolkjes en blos vanaf 'warm'. ✓
8. s01/s08: figuranten 40–110 px verder uit elkaar; niemand raakt elkaar. ✓
9. s09: docent op dezelfde schaal als het lichaam (1,70 m = 800 px bij 1 cm ≈ 4,7 px). ✓
10. Labels hart, longen, nieren, blaas, zenuwen, beenspieren, warmte, klieren nu op x 785 (net rechts van de arm) op orgaanhoogte. Dichter kan niet zonder over de arm te vallen. ✓ (deels)
11. Timing: kaartjes op het begin van de zin ('startsein', 'springt', 'Dat', 'ontbreekt'), fade 0,35 s; 'veel zuurstof nodig' vanaf t = 0 in s06; 'zenuwen' vanaf 'signaal'. ✓
12. s19: taakregels vanaf 0,2 s vol in. ✓
Na herstel: herbouw, cuecheck zonder meldingen, volledige contactsheet en gerichte stills op de tijden uit de review nagekeken; Vragen uit opnieuw getest rond beide vragen (s11 en s15 duur 0; s13/s17 label zonder 'antwoord x:'; in s10 en s15 niets dat het antwoord geeft). Niets opnieuw ingesproken.
