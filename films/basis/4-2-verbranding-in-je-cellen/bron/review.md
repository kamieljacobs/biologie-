# Frisse beeldreview — 4.2 Verbranding in je cellen

**Oordeel.** De film speelt foutloos van begin tot eind, met én zonder vragen. De stofsymbolen, de stroken en de plantencel zijn sterk. Toch is de film nog niet af. In hoofdstuk 1 staat een andere leerling dan in de cold open: een jongen in ondergoed in plaats van Noor. Bij `?vragen=uit` blijft "antwoord c: …" en "antwoord a: …" in beeld staan. Het begrip 'dissimilatie' komt nooit in beeld. Ook zijn vier alinea's op t = 0 (bijna) leeg.

Werkwijze: 72 contactstills (5 per alinea: 10/30/50/70/93 %, plus kaarten en vraagkaarten) in `review_stills/contact/`, 15 stills op t = 0 in `review_stills/t0/`, 14 gerichte extra stills in `review_stills/extra/`. Daarnaast de echte speler (`4-2-verbranding-in-je-cellen.html`, Playwright met pageerror-listener) per item doorgesprongen, standaard en met `?vragen=uit`; die screenshots staan in `review_stills/speler/`.

## Afspelen in de echte speler
- Standaard: 20 items, 218,6 s. Met `?vragen=uit`: 18 items, 181,0 s. De vragen q04 en q12 vallen weg. De cuts werken: "Waar in je lichaam … Wat denk je?" (s03) en "Verbrandt een plant ook glucose? Wat denk je?" (s11) worden geknipt, net als "Antwoord c." en "Antwoord a.".
- **Geen pageerrors** in beide modi. Elk item gaat door naar het volgende. Bij s16 stopt de speler netjes aan het eind (playing = false). Geen scène blijft hangen of leeg.
- De console meldt alleen `Fetch API cannot load file://…/audio/sNN.mp3`. Dat komt doordat de film via file:// is geopend; de audio speelt wel en de alinea's lopen door. Via http heb ik het niet kunnen testen: het starten van een lokale server werd geweigerd. Op de site zelf kort controleren.

## Punten

1. **Hoog — s03 t/m s09 (H1, vanaf 0:00 van s03), plus s15.** Het lichaam is niet de leerling uit de cold open. In s01 staat Noor (lang haar, gele trui, rugzak). In H1 staat een jongen met kort bruin haar in alleen een blauwe onderbroek. In s06 is het een spierfiguur met hetzelfde jongenshoofd. In s09 springt het beeld na ±1,9 s van Noor bij de trap naar die jongen, terwijl de stem "Terug naar de trap" zegt. In s15 is het weer Noor. Script en BEELDAFSPRAKEN vragen allebei om "de leerling" als castpersonage met `lib_anatomie.js`, met kleding zoals in de cast. *Voorstel:* teken in s03–s09 Noor (outfit `basis`) met de organen in de romp, met hetzelfde gezicht, haar en dezelfde trui als in s01. Gebruik voor s06 de spieren op Noor, of een zoomcirkel op haar been.

2. **Hoog — s05 (hele alinea) en s13 (hele alinea), Vragen uit.** Met `?vragen=uit` blijven de tags "antwoord c: in je cellen" en "antwoord a: ja, dag en nacht" linksboven staan. Dat botst met de beeldafspraak van 22 okt (geen verwijzing naar de vraag in beeld). De ondertitel wordt wel goed geknipt. *Voorstel:* laat het voorvoegsel "antwoord x:" wegvallen als vragen = uit (`antwoordtekst.py` / tag-regel), zodat alleen "in je cellen" en "ja, dag en nacht" blijven staan.

3. **Middel–hoog — s06 ±18,5–20,7 s ("In je boek heet verbranding ook wel dissimilatie").** 'OOK: DISSIMILATIE' verschijnt nooit. Op 17,5, 18,6, 19,3 en 20,5 s staat er niets rechtsboven in de strook (`scenes_b42.js` r. 87, `q.on('dissimilatie')`). Waarschijnlijk vindt de woordtrigger het woord niet ("dissimilatie." met punt, laatste woord van de alinea). Script en reeksbrief vragen dat een begrip ≥ 5 s in beeld staat. *Voorstel:* zet de trigger op een woordindex of op 'boek', en laat het label doorlopen in s07 (daar staat nu alleen 'VERBRANDING · IN HET MITOCHONDRIUM').

4. **Middel — s09 (2–19 s).** Wat de stem zegt past niet bij het beeld. De stem zegt "Terug naar de trap", maar na 2 s staat er geen trap, geen trappenhuis en geen raam meer. De ademwolkjes worden niet groter. Het script vroeg: koolstofdioxide via het bloed naar de longen en de mond uit, bij Noor op de trap, met het open raam achter haar. Daardoor mist ook de overgang naar s10 (wolkje door het raam). *Voorstel:* zet de lichaamsroute als zoomcirkel naast Noor bij de trap, of eindig de alinea weer bij Noor boven aan de trap met grotere wolkjes en het raam.

5. **Middel — t = 0 leeg of half leeg.**
   - s07: alleen 'VERBRANDING · IN HET MITOCHONDRIUM'. De strook verschijnt later, terwijl de ondertitel meteen de hele vergelijking geeft.
   - s08: helemaal leeg. Het kampvuur komt pas na ±1 s.
   - s15: helemaal leeg.
   - s16: alleen de kaart 'Raadsel'.
   - s11: blad plus een zwevend label 'plantencel ± 50 µm' zonder cel; de cel komt pas na ±0,5 s.
   - De titel (s02) is de eerste ±0,7 s volledig zwart-navy.

   *Voorstel:* zet het eindbeeld van de vorige scène of het hoofdobject al op t = 0 neer. Laat in s07 de strook al staan en licht alleen de termen op.

6. **Middel — s05 (5–11 s), labels niet bij het onderdeel.** 'cellen / BIJNA AL JE CELLEN' en 'bloed / DOOR JE HELE LICHAAM' zweven ±250 px rechts van het lichaam, in lege ruimte. Bij 3,5 s staat 'cellen' al grijs in het niets, voordat er stipjes zijn. Ook 'zuurstof' (s03, 6–12 s) blijft bovenin hangen terwijl de symbolen al in de keel zitten. *Voorstel:* zet de labels direct naast een plek met oplichtende cellen (bijvoorbeeld het bovenbeen) en naast een bloedvat in de arm, en laat 'zuurstof' met de symbolen meegaan of weg vallen.

7. **Middel — s09 (2–19 s), labels over de tekening.** 'longen' valt over de bovenarm. 'beenspieren / WERKEN HARD' staat op heuphoogte over de hand, niet bij het been. *Voorstel:* zet 'longen' links naast de arm en 'beenspieren' naast het dijbeen, onder de hand.

8. **Middel — s09, s05 en s03, stofsymbolen in het lichaam.** In s09 (6–19 s) staat de holle ader vol glucose-, zuurstof- en CO₂-symbolen die bijna zo groot zijn als het hart. In s05 (8–11 s) liggen teal bolletjes over de ogen en het gezicht. Dat is druk op laptopformaat. De reeksbrief zegt: symbolen klein, in een zoomcirkel of strook. Ook het gezicht moet heel blijven. *Voorstel:* gebruik minder en kleinere symbolen, alleen in de vaten en niet over het hoofd, met de nadruk op de route (been → longen → mond).

9. **Middel — s13 (4–7 s), beeld spreekt de stem tegen.** De stem zegt "Ook planten verbranden glucose, dag en nacht". Bij de eerste nacht (5,1 s) is de hele cel grijs, ook de mitochondriën. Pas vanaf ±8 s lichten de mitochondriën 's nachts op. *Voorstel:* laat de mitochondriën in elke nachtfase direct oplichten, zoals het script vraagt: "na het antwoord flitsen de mitochondriën dag en nacht".

10. **Middel — s15 (18–20 s), groottes.** De boom naast Noor is even groot als zij (±110 px), maar de boom is ±12 m en Noor 1,65 m. Volgens de reeksbrief moet de verhouding kloppen als ze samen in beeld staan. *Voorstel:* zet de boom apart (eigen vak), of maak hem ±7× zo hoog als Noor.

11. **Middel — s16 en s15, vet niet als druppel.** Vet is een geel rondje of grote gele bol. In s16 lijkt het op de zon uit s13/s15, met glansvlekje. De reeksbrief zegt: vet = geel **druppeltje**. *Voorstel:* gebruik het druppelsymbool, in s15 met '+' of 'of' tussen vet en glucose. Nu staat 'vet' los vóór 'glucose' zonder teken.

12. **Laag — s06 en s13, markeerringen van de mitochondriën.** De mitochondriën zelf zijn koraal (goed), maar ze krijgen oker/gouden ringetjes. Oker is de glucosekleur. In s05 zijn de 'cellen'-stipjes ook geel/oker, dus net als glucose en vet. *Voorstel:* markeer met een koraal gloed of ring, en laat de cel-stipjes wit of koraal oplichten.

13. **Laag — s06 (14–20 s), losse CO₂-symbooltjes.** Boven de pijl in de strook zweven twee kleine grijze CO₂-symbooltjes zonder label, half doorzichtig. Ze lezen als ruis. *Voorstel:* weg, of laat ze zichtbaar uit het mitochondrium in de zoomcirkel komen.

14. **Laag — s01 (0–1,5 s), trappenhuis.** De leuningen zijn getekend als '<'-driehoeken die door de trappen en door Noor heen lopen. Het trappenhuis is daardoor lastig te lezen. Noor zweeft op 0,85 s boven de treden (voeten niet op een trede). Wel goed: de maat ±6 m klopt met Noor van 1,65 m. *Voorstel:* teken de leuningen evenwijdig aan elke trap en zet de voeten op de treden (gang 'ren', voet vast op de trede).

15. **Laag — tekst die de ondertitel herhaalt.** Voorbeelden: 'ZUURSTOF KOMT BINNEN', 'BIJNA AL JE CELLEN', 'DOOR JE HELE LICHAAM' (s05), 'sneller ademen' (s09), 'meer koolstofdioxide' en 'DE VOLGENDE OCHTEND' (s14), 'VERBRANDING GAAT DOOR' (s13). Dat is veel tekst voor B1-leerlingen. *Voorstel:* houd de begrippen (longen, cellen, bloed) en laat de onderregels weg die letterlijk de ondertitel zijn.

16. **Laag — leesbaarheid op een laptop.** De namen onder de stofsymbolen in de strook van s06 (glucose, zuurstof … energie, ±20 px op 1920 breed) en in s10 en s15 worden op een laptop van 1366 px ±14 px. Dat is net leesbaar. In s07 staat 'energie' in goud, de andere namen in wit. *Voorstel:* ±24 px en alle namen in dezelfde kleur.

17. **Laag — s03 (1–5 s).** Koraal flitsjes zweven buiten het lichaam langs de arm, nog vóór de vraag. Dat kan lezen als "energie gaat het lichaam uit". *Voorstel:* zet ze binnen de romp of weg.

## Wat klopt
- Reekskleuren en symbolen kloppen overal:
  - glucose: oker zeshoekje;
  - zuurstof: twee teal bolletjes;
  - CO₂: drie grijze bolletjes met donker midden;
  - water: lichtblauwe druppel;
  - energie: koraal flits;
  - licht: gouden stralen;
  - mitochondrium: koraal;
  - bladgroenkorrel: groen;
  - kern: paars.
- De strook van fotosynthese staat in s10 boven die van verbranding, met dezelfde stoffen omgekeerd: dat is mooi en precies wat de brief vraagt.
- Schalen: spiercel ±80 µm met schaalbalk 10 µm; mitochondriën als kleine koraal streepjes tussen de myofibrillen; plantencel ±50 µm met bladgroenkorrels van ±5 µm (≈1/10 cel) en mitochondriën van ±1 µm. Alles ligt binnen het membraan, ook de kernen van de spiervezel. Longen en hart zitten op hun echte plek in de borstkas.
- Het kampvuur naast de spiercel met de doorgestreepte vlam (s08, 7–8 s) en de 'kleine stapjes' (9 s) passen precies bij de stem.
- s14 klopt met de stem: docent (labjas, bril, geen naam), dichte bak, nacht/ochtend in het raam, CO₂-meter die oploopt en 'meer koolstofdioxide' op het moment dat het gezegd wordt.
- Vraagkaarten q04 en q12:
  - drie opties van gelijke lengte met de misconcepties M1 en M4;
  - antwoordletters c en a;
  - de onthulling geeft een goede uitlegtekst;
  - tijdens de vragen geen uitgelichte plek;
  - in s11 worden de organellen grijs.
- Het raadsel verraadt het antwoord niet: een krimpende vetdruppel, 'IEMAND RAAKT 10 KG VET KWIJT', geen pijlen en geen symbolen eruit.
- Geen namen in beeld. Geen grijze poppetjes. Geen korrel op de achtergrond.
