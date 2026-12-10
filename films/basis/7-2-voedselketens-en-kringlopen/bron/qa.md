# QA 7.2 Voedselketens, -webben en kringlopen (v1.0, 11 dec 2026)

Duur: 3:35 met vragen (214,7 s), 15 takes (Roos, eleven_v4, één take per alinea, 1218 credits), flow https://elevenlabs.io/app/flows/j6K2mykSRhRllYfDJUbT.

## Gecontroleerd
- Script: `script_v2.md` ongewijzigd ingesproken; segments uit make_segments, woordtijden met silalign (alle leestekens gekoppeld). cuecheck: geen meldingen.
- s06: 1,6 s stilte ingevoegd in de audio na 'Dus waar gaat hij heen?' (de stille beat uit het script; origineel in `stem/s06_origineel.mp3`); de eerste pijl tekent zich pas op 'Van'. Tijdens de stilte staan alleen de vier rondjes en grijze stippellijnen zonder punt.
- Twee kijkrondes met contactbladen (`qa/`, plus losse stills in `qa2`–`qa4`); geen pageerrors in de speler (stills en een speler-run met `?vragen=uit` en `?vragen=aan`).
- Vragen uit: q09 en q12 vallen weg; in s08 wordt 'Wat gebeurt er met de algen? Wat denk je?' geknipt, in s10 en s13 'Antwoord …'; de antwoordlabels tonen dan alleen 'meer algen' en 'levende afbrekers' (`b72_antw` kijkt naar `state.vragen`).
- Tijdens vraag 1 (s08/q09): alleen het web met een kruis door het kikkervisje; het algenrondje groeit pas na 'Antwoord'. Tijdens vraag 2 (s11/q12): de bak met bladresten, geen diertjes, zoom of labels.
- Raadsel: alleen de lege dichte bol, zon en 'alleen licht erin'; geen kaartjes of groepsnamen (blind oordeel ronde 1).
- Maten: personen 1,65 m = 520 px op de oever; dieren in eigen beeld met de maat erbij (kikkervisje 3 cm, waterkever 3,5 cm, reiger 90 cm, waterpissebed 1 cm, blad 10 cm); webrondjes 'schematisch · niet op schaal'.
- Kleuren volgens reeksbrief/BEELDAFSPRAKEN: rol-randen groen/koraal/oker, voedselpijl goud van gegeten naar eter, mineralen ruitjes, CO₂ grijze stipjes, licht teal, warmte koraal; geen paars; geen korrel (Micro-zooms met eigen vlakke achtergrond).
- Personages: noor (outfit winter), visser, geen namen; spreekballon met staartje; geen overlap van personen (na herstel s01 en s11).

## Hersteld
- Titel: keten lag over de titeltekst → lager rechts.
- s01: docent en leerling overlapten; de zoom toonde de lenteresten al vóór 'nog maar een beetje' → nu pas op 'beetje'.
- s03: klasgenoot viel buiten beeld → leerling links, docent rechts op de oever.
- s04: kikkervisje-beeld was een streep met stippen → blad van een waterplant met een groen algenlaagje dat wordt weggegeten; reiger: zoom op de kever in de snavel (op 6 px/cm is de kever anders 20 px).
- s11/q12: docent wees naar het water en de zoom lag over het gezicht van de leerling → docent houdt de bak vast, zoom rechts vrij.
- s13: leeg scherm vóór 'diertjes' → kader met blad meteen in beeld.
- s14: labels bleven staan na de opname van de deeltjes → vervagen mee; 'blad' en 'modder' groter met naam.
- s16: warmtegolfjes groter, label 'warmte' bij de golfjes.

## Over / twijfels
- Vragen uit: in s11 blijft de zin van de docent 'Waar is de rest?' hoorbaar (citaat; de speler knipt alleen 'Wat denk je?'). De vertelling erna ('Blad rot niet vanzelf weg …') loopt gewoon door, en de vraag is het raadsel van de cold open in de mond van de docent. Hoofdsessie: zo laten of de citaatvraag ook laten knippen.
- s04 is een montage van vier beelden (de getrokken tempomutatie); de overgangen zijn korte crossfades, geen camerabeweging.
- Het kikkervisje is een eigen tekening (`b72_kikkervisje`, teken_b72.js), net als stekelbaars, waterpissebed, netje, bak, glazen bol en webknoop `b72_knoop` (zelfde stijl als voedselWeb, die soorten niet kent). Kandidaten voor `teken_basis.js`.
- Uitspraak: zie `uitspraak.md` (wachtlijst, niets fout gevonden; Scribe zegt weinig over klemtoon).
- Bewering 'een reiger prikt de kever uit het water' rust op één niveau-A-bron (bronnen.md #7, ≈).

## Ronde na de frisse beeldreview (11 dec 2026)
- s04: cues stonden op het verkeerde woord ('water' vond 'waterplant', 'kever' vond 'waterkever') → q.at('water', 3) en q.at('kever', 2); de reiger prikt nu echt, de zoom op de kever pas bij 'kever'.
- s13: 'reducenten' boven de zoomcirkel (1380, 140), 'bacteriën en schimmels' eronder als kleine tekst; zoombijschrift boven y 880.
- Maten met text() in plaats van metaText (geen 'CM'/'ΜM' meer): b72_maat; zoomcirkels met een eenheid kregen een leeg bijschrift + b72_maat. 'schematisch · niet op schaal' nu op y 860 (b72_schaal).
- s16: warmtegolfjes van producent en reducent schuiner omhoog, niet meer over de labels.
- Web s07–s10: pijl algen → muggenlarve erbij (bronnen.md #21), zodat de ketens echt door elkaar lopen.
- s06 'voedselketen' en s07 'voedselweb' op termgrootte in goud (b72_term); 'de pijl volgt het voedsel' kleiner in text2.
- s11 Vragen uit: in segments.json (veld display en voice-tekst, niet de audio) staat nu "'Tien bladeren gingen erin.' Waar is de rest? Wat denk je?", silalign opnieuw voor s11. De speler knipt nu vanaf 7,47 s (stilte vóór 'Waar') tot het eind; de ballon toont bij Vragen uit alleen 'Tien bladeren gingen erin.', met Vragen aan komt 'Waar is de rest?' erbij op 'Waar'. Gecontroleerd met ?vragen=uit (beeld en knip).
- s15: pijl en dier komen nu vrijwel tegelijk (fase op 'naar' en 'reducent', 0,45 s). s14: zon groter, verschijnt op 'voedsel' en licht op bij 'licht', met label. s01: de docent houdt het touw van het netje, de leerling staat ernaast.
- Volledig contactvel opnieuw (`qa/`), geen pageerrors.
