# Basis biologie — ontwerp (Kamiel 9 dec 2026)

## Waarom
Kamiels leerlingen krijgen geen biologie in klas 1–3. Ze starten in havo 4 / vwo 4 zonder de basis die de methodes (Biologie voor jou, Nectar) aannemen. De films van de thema's zijn daardoor vaak te moeilijk, en niet elke leerling werkt elke week aan biologie. Basis biologie is een korte, behapbare leerlijn die die basis legt en leerlingen laat kennismaken met het vak. Ook bruikbaar voor de onderbouw en als herhaling in de bovenbouw; werkbladen zijn te downloaden voor collega's (CC BY-NC-SA 4.0).

Verhouding tot de kerndoelfilms (`films/onderbouw/32a…33c`): die zijn breder en langer. Een bouwsteen is korter en smaller, en verwijst waar het past naar een kerndoelfilm als 'wil je meer?'.

## Leerlijn: 8 blokken × 3 bouwstenen = 24 bouwstenen
| Blok | Bouwsteen 1 | Bouwsteen 2 | Bouwsteen 3 |
|---|---|---|---|
| 1 Wat is leven? | Kenmerken van leven | Van molecuul tot biosfeer (organisatieniveaus) | Ordenen: soorten en rijken |
| 2 De cel | De dierlijke cel | Plantencel, dierencel, bacterie | Hoe klein? Microscoop en schaal (mm, µm) |
| 3 Stoffen van het leven | Atomen, moleculen en water | Koolhydraten, vetten, eiwitten | Diffusie en osmose |
| 4 Energie | Fotosynthese | Verbranding in je cellen | Voeding en vertering |
| 5 Je lichaam als systeem | De orgaanstelsels | Bloed, hart en longen | Regelen: zenuwen en hormonen |
| 6 Doorgeven | DNA, gen, chromosoom | Celdeling en voortplanting | Eigenschappen erven (dominant/recessief) |
| 7 Samenleven | Ecosysteem: biotisch en abiotisch | Voedselketens, -webben en kringlopen | Evolutie: variatie en selectie |
| 8 Werken als bioloog | Onderzoeksvraag, hypothese, variabelen | Grafieken en tabellen lezen | Binas en rekenen (procent, eenheden) |

Volgorde: blok 1 en 8 eerst (blok 8 in zijn eigen volgorde, vanaf 8.1: 8.2 en 8.3 bouwen voort op de gistproef uit 8.1); 2 → 3 → 4 → 5; 2 + 3.2 → 6; 4 → 7; 6 → 7.3. Zo staat het ook op `basis/index.html` (regel onder 'De leerlijn', knop 'Of met blok 8' → 8.1), en de terugblikken volgen deze route.

## Vaste ronde per bouwsteen (± 15–20 min)
Steeds precies dezelfde vier stappen, zodat de aandacht naar biologie gaat en niet naar de vorm.
1. **Film (3–4 min)** — informatie eerst; eindigt met het raadsel ('denk er maar even over na'). Prompt v13, stem Roos.
2. **Ophalen (4 vragen)** — meerkeuze, foute opties = bekende misvattingen, uitleg per fout. Doel: direct succes.
3. **Aanvulkaarten in 3 lagen** — één schema of vaardigheid, drie kaarten die op elkaar liggen: laag 1 bijna alles gegeven (één gat), laag 2 de helft open, laag 3 bijna leeg. Geldt zowel voor tekenen/schema's als voor voordoen-dan-zelf (grafiek lezen, µm rekenen). Principe: steeds minder gegeven.
4. **Raadsel oplossen** — 2–3 zinnen uitleg met zinsstarters ('Dit komt doordat …', 'Daardoor …') en de begrippen als checklist, daarna de modeluitleg.

## Per blok
- **Blokkaart**: de aanvulkaarten van de drie bouwstenen groeien samen tot één begrippenkaart (begrippen gegeven, verbinden met pijl + werkwoord). Ook in 3 lagen.
- Het volgende blok start met 3 ophaalvragen uit het vorige.
## Aan het eind van de leerlijn
- **Expertopdrachten**: toepassen in een nieuwe context, brug naar de havo 4/vwo 4-thema's.
- **Mini-proefjes** bij een paar blokken (spullen van thuis of uit de klas).

## Voortgang
Bouwstenenkaart die oplicht van Basis naar Expert op beheersing (ophalen ≥ 3/4 en laag 3 af), niet op punten. Opslag lokaal; docentoverzicht later zonder namen.

## Vormen
- Online op `basis/` (films + opdrachten, `js/oefenen.js`-soorten waar mogelijk: schema, puzzel, uitleg).
- Werkblad per bouwsteen als printbare pdf (A4), antwoordblad apart.
- Eén uitlegfilm 'Zo werkt Basis biologie'.

## Kwaliteitscycli
1. Script → blinde beoordelaar (`films/BLIND-BEOORDELAAR.md`) + bronnenlogboek (`films/BRONNEN.md`).
2. Film → stills per scène bekijken; uitspraak via spraak-naar-tekst (ElevenLabs) als grof filter, wachtlijst voor Kamiel.
3. Opdrachten → een aparte controleur maakt ze als zwakke leerling en meldt onduidelijkheden; taal op B1.
4. Werkblad → pdf renderen en bekijken.
5. Pilot = blok 2 De cel; Kamiel keurt, lessen naar dit bestand, daarna de andere blokken.

## Hoe het gebouwd is (pilot blok 2, 10 dec 2026)
- **Films**: `films/basis/<nr>-<slug>.html` met bronmap (FILMDATA-straat van de Wat word jij?-films, `alleen: basis`, sitebalk terug naar `basis/bouwsteen.html?b=<id>`). Reeksbrief in elke bronmap (`bron/reeksbrief.md`). Gedeelde celtekeningen: `bron/src/teken_basis.js` (dierlijke cel, plantencel, bacterie, lichtmicroscoop); de opdrachten tekenen dezelfde cellen als SVG (`basis/bron/tekeningen.py`). Niet in `HOOFDSTUKKEN` en niet in het hoofdmenu tot Kamiel de pilot goedkeurt.
- **Opdrachten**: één pagina `basis/bouwsteen.html?b=<id>` en `basis/blok.html?b=<n>`, gevuld door `basis/basis.js` uit `basis/data/<id>.json`. Ophalen = eigen meerkeuze (uitleg per optie, eerste keuze telt, 'Opnieuw' = nieuwe poging); aanvulkaarten en blokkaart = `js/oefenen.js` (soort `schema` of `puzzel`) via `BKOefenen`, ongewijzigd: 'gegeven' namen staan als tekst in de tekening, open plekken zijn vakjes; raadsel = soort `uitleg` met zinsstarters erboven.
- **Data en werkbladen uit één bron**: `python3 basis/bron/maak.py` (teksten + tekeningen → JSON), `python3 basis/bron/werkbladen.py` (dezelfde JSON → A4-pdf werkblad + antwoordblad, QR naar de bouwsteen), `python3 basis/bron/versies.py` (?v= van oefenen.js, basis.js, basis.css).
- **Voortgang**: localStorage `basis-voortgang`; niveau Gestart → Basis (ophalen ≥ 3/4 in één keer) → Gevorderd (+ kaart 2) → Expert (+ kaart 3 en het raadsel, ≥ 12 woorden). De film telt als gekeken na de klik op 'Bekijk de film'.

## Lessen uit de pilot (10 dec 2026)
1. **Een raadsel als vaste slotbeat botst met de B15-vertelvorm 'raadsel'**: die trekking opnieuw doen (P1). De blinde beoordelaar vond het raadsel 'voorgezegd' als de film én de opdracht er te dicht bij komen: in beeld geen labels die de oorzaak noemen ('DEELT NIET'), en zinsstarters neutraal ('Zonder celkern …' i.p.v. 'Daardoor kan hij …').
2. **Drie behandelingen per film waren hier krap**: twee van de drie films bleven nipt; pas een uitgewerkte combinatie won (2.1 duidelijk, 2.2 nog nipt). Voor korte films van 3–4 min: meteen een combinatie uitschrijven na ronde 1 scheelt een ronde.
3. **Eerst feiten, dan inspreken**: in 2.3 moesten drie alinea's en later nog twee opnieuw (haar ± 70 µm i.p.v. 100; 'de eerste microscopen hadden één lens' klopt niet). Het feitenonderzoek vóór het inspreken laten afronden, ook als dat een half uur wacht kost.
4. **Opdrachten: de controleur als zwakke leerling vond 10 echte problemen**, o.a. kaart 1 met maar één naam (niets te kiezen: nu altijd ≥ 1 afleider), 'Controleer' verklapte de sleutel (nu pas na twee pogingen), het juiste antwoord was vaak de langste optie of steeds B (nu even lange opties, letters gemengd), afleiders uit een latere film (alleen woorden uit deze film), en het raadsel van 2.3 met drie vragen in één (nu genummerd).
5. **oefenen.js stuurt bij 'Leg het uit' buiten Klas live geen `oe-resultaat`**: basis.js meet het raadsel zelf bij de knop. Niet in oefenen.js aangepast (Klas live hangt ervan af).
6. **Groottes in de films**: de frisse beeldreview vond bij alle drie celfilms verhoudingsfouten (bloedcel groter dan huidcel, bacterie te groot naast een mitochondrium, yoghurtbeker en microscoop te groot naast personen). Voor de volgende blokken in de bouwbrief zetten: per object de echte maat (µm of cm) en de schaal per scène vooraf vastleggen.
7. **Werkbladen**: labels als tekst in de tekening werken ook op papier; een begrippenkaart met lange werkwoorden past niet in vakjes, dus op papier genummerde rondjes + regels. Stap 3 op een nieuwe pagina beginnen.
8. **Luisterpagina's overgeslagen** (Kamiel 10 dec 2026: 'ik denk dat AI in de toekomst alles perfect kan verbeteren'): risicowoorden blijven op de wachtlijst in `bron/uitspraak.md`, met de blinde Scribe-transcriptie als grove check.

## Lessen uit blok 8 (10 dec 2026)
1. **Na ronde 1 meteen combineren werkt**: bij alle drie films waren de drie behandelingen nipt; de uitgeschreven combinatie (geraamte A, vondsten uit B en C) won in ronde 2 telkens duidelijk (56–50, 57–52, 52–48). Voortaan standaard.
2. **Vragen uit lekte in alle drie films** via een eigen antwoordlabel ('antwoord c: …') dat met `regel()` werd getekend: `scripts/antwoordtekst.py` vangt dat niet. In de bouwbrief: een antwoordlabel kijkt zelf naar `state.vragen` en toont bij 'uit' alleen de inhoud. De frisse beeldreviewer test `?vragen=uit` rond elke vraag.
3. **Ook de opdrachten kunnen het raadsel voorzeggen**: in 8.2 vroegen een ophaalvraag en een kaart al naar 'de vlakke lijn'. Per bouwsteen nagaan: welke opdracht beantwoordt het raadsel al half? En de begrippen bij het raadsel staan op het werkblad ('Gebruik deze begrippen'): geef ze neutrale namen (bv. 'vlakke lijn', 'aflezen', niet '150 slagen per minuut', 'hartslag 0').
4. **Begrippencheck van het raadsel testen met echte zinnen** (een goede en een foute per raadsel): varianten matchen als stukje tekst, dus 'gelijk' vinkte ook 'tegelijk' aan, en '4,7 gram' gaf het vinkje 'gram' bij een fout antwoord. Laat een uitkomstbegrip alleen afgaan op de uitkomst (11,75 / 12).
5. **Keuzelijsten in puzzels**: het goede antwoord stond vaak bovenaan of was de enige met 'want'. `rouleer()` in maak.py zet het nu op een wisselende plek; geef ook een afleider een 'want'.
6. **Vakinhoud van een aanvulkaart**: tuinkers in weinig licht schiet door (wordt juist langer), dus 'lengte' was een foute maat; nu de massa. Ook kleine contexten in de opdrachten langs het bronnenlogboek halen.
7. **Beeld**: in alle drie raadsels was de uitspraak van de klasgenoot een denkwolk terwijl de stem 'zegt' zegt: spreekballon met staartje. Personen niet door elkaar laten lopen (8.2: arm door de leerling), geen halfdoorzichtige handen, een iconisch voorwerp (Binas-icoon) in een kaartje zodat het niet als voorwerp op schaal gelezen wordt, eenheden niet in hoofdletters (`metaText` maakt 'mL' tot 'ML').
8. **De Scribe-transcriptie zegt weinig over uitspraak**: ze gaf de stem-invoer letterlijk terug ('Bienas', 'iks-as'). Klemtoon en klank blijven op de wachtlijst voor Kamiel.
9. **Werkmap**: kopieer bij het opzetten ook `src/scenes.js` (de kop r. 1–32); zonder dat bestand pakten de helpers hem uit de bronmap van 2.3.
10. **Werkbladen**: tekeningen bij puzzels groter (72 mm), blokkaart groot (118 mm); kaarten breken niet, dus 4–5 bladen per bouwsteen.

## Lessen uit blok 1 (10 dec 2026)
1. **Meteen een combinatie (les 2) werkt**: bij 1.1 won de combinatie W in ronde 1 duidelijk. Bij 1.2 en 1.3 bleef ronde 1 nipt; een korte tweede ronde (alleen v2 tegen de winnaar van ronde 1, `werk/blind2/`) gaf beide keren een duidelijke keuze voor v2. Leg vier varianten (A, B, C, W) blind naast elkaar, dan hoef je W niet apart te laten keuren.
2. **Vraagopties blijven het zwakke punt**: in alle drie films vond de beoordelaar te raden opties (het goede antwoord de afwijkende of langste). Bij de ophaalvragen vond de controleur hetzelfde. Regel: minstens twee opties met dezelfde strekking (twee keer 'ja', twee keer 'één soort'), elk met een andere reden.
3. **Dieren en handelingen tekenen blijft de grootste beeldfout** (frisse review): gele kippenkuikens bij 'jongen lijken op de ouders', honden met paalpoten, een stijve arm die niets vastpakt, een lollypop-boom. Zet in de bouwbrief: dieren volgens het C10-dierenrecept, en wat de stem zegt dat iemand doet (pakt, loopt, vliegt, eet) moet de tekening ook echt doen.
4. **Opdrachten**: werkwoorden op de blokkaart moeten op precies één pijl passen (eerste versie had drie wisselbare paren); afleiders mogen geen voorbeeld van een goed antwoord zijn ('hartspiercel' bij de ladder, 'geslacht' bij Homo sapiens); de checklist en begrippen bij het raadsel neutraal ('Ik geef antwoord op de vraag, met een reden'), want die staan op het werkblad meteen zichtbaar. Pijlpunten (SVG-markers) hebben per laag een eigen id nodig, anders verdwijnen ze in laag 2 en 3 (ook in blok 2 hersteld).
5. **Terugblik**: bouwsteen 2.1 opent nu met 'Even terug naar blok 1' (3 vragen, telt niet mee; veld `terugblik` in de data, ONTWERP 'Per blok'). Doe dat bij elk volgend blok.
6. **Nog te doen**: de nieuwe tekeningen van blok 1 (kenmerkpictogrammen, beslisbord, ladder, wereldbol, honden, paard/ezel) staan nog in de eigen `teken_b1x.js` van elke film, niet in `teken_basis.js`.
## Lessen uit blok 3 (10 dec 2026)
1. **B15 bleef krap**: in 3.1 en 3.3 won de klassieke variant ronde 1 nipt; een combinatie direct na ronde 1 won in 3.3 duidelijk, in 3.1 pas na een derde ronde. De grote mutaties (casus, achteruit-verteld, tijdlijn) verloren alle drie; de tijdlijn van 3.3 zei het raadsel voor (Pfeffers potje = de rozijn in het klein). Bij het kiezen van de grote mutatie vooraf toetsen: 'kan deze vorm het concept naspelen zónder het raadsel op te lossen?'
2. **Feiten eerst werkte**: de bouwhelper van 3.2 haalde vóór het inspreken 'vogels en wind' uit het raadsel (zonnebloempitten hebben geen vruchtpluis); geen enkele take hoefde opnieuw. Laat de bouwhelper het bronnenlogboek af maken vóór het inspreken, met mandaat om een '!' met ≥ 2 bronnen zelf te verbeteren.
3. **Frisse beeldreview vond per film 20–23 punten** (verhoudingen in Macro, labels die overlappen, consistentie van vormen tussen films). Leg in de reeksbrief per deeltje niet alleen de vorm vast maar ook waarvan hij moet verschillen (de kleurstof in 3.3 werd eerst een oker zeshoek = glucose uit 3.2; opgeloste stof in de vacuole leek op zout).
4. **Titelkaart**: veld `puzzle` in film.py is de cold-openvraag, niet het slotraadsel (3.2 toonde eerst het raadsel op de titelkaart).
5. **Opdrachten, controleur als zwakke leerling (30 punten)**: werkwoorden op de blokkaart moeten elk bij één soort verband horen ('bestaat uit' en 'is een keten van' waren uitwisselbaar); puzzelvelden met twee keuzes zijn te raden (nu drie); zinsstarters mogen niet het antwoord beginnen; een raadseluitleg telt pas met ≥ 1 kernbegrip; telefoon: tekeningen in een schuifbare doos (basis.css).
6. **Repo-scripts in een volledige clone** (licentie_noot, teller, spelerfix) raakten ± 380 bestanden buiten Basis: daarna alles buiten `basis/` en `films/basis/` terugzetten. `antwoordtekst.py` hoort ná het inpakken (anders blijft 'antwoord x' bij Vragen uit in beeld).
7. **Hulpmiddelen** (sinds blok 3): `bron/bouw/pak_basis.py <d> <reeksbrief>` zet een film uit de werkmap in `films/basis/`, `basis/bron/maak_info_basis.py <slug> <d> '<aandachtspunten|…>'` schrijft info.md; `werkbladen.py 3-1 3-2 …` maakt alleen de genoemde pdf's.
8. **Terugblik**: de eerste bouwsteen van een blok krijgt veld `terugblik` (3 ophaalvragen uit het vorige blok, telt niet mee); staat nog niet op het werkblad.

## Lessen uit blok 4 Energie (10 dec 2026)
1. **Speel elke film in de echte speler helemaal af** (Playwright met pageerror-listener, ook met `?vragen=uit`). Contactbladen zagen het niet: in 4.1 gaf een scène een fout zolang een tekening nog niet in beeld was, waardoor de samenvatting leeg bleef en het raadsel nooit startte. Pas de frisse beeldreview vond het. Staat in `bron/BRIEF-BOUW-blok4.md`.
2. **Ronde 2 van de blinde beoordelaar** (de combinatie naast de drie originelen, labels W/X/Y/Z) gaf nog 5–7 concrete verbeteringen per film (vraagopties gelijk, zinnen schrappen tot ≤ 450 woorden); in 4.1 en 4.3 won de combinatie pas daar, nipt. Alle drie scripts zaten tegen de 450 woorden.
3. **Dezelfde leerling herkenbaar houden**: in 4.2 stond in het lichaam met organen een anatomiefiguur in ondergoed in plaats van Noor uit de cold open. Oplossing: Noor zelf met de organen half doorzichtig over haar lichaam ('röntgenblik'). Gebruik voor iemand met een ziekte (raadsel 4.3) naamloze figuranten, geen vaste castpersonages (LEVENSLOOP).
4. **Zinsstarters verklapten opnieuw het raadsel** ('Zonder glucose …', 'Het koolstofdioxide …'): starters noemen geen begrip uit de modeluitleg ('Daardoor …', 'Via je bloed …'); een raadsel met twee vragen nummeren (1) (2).
5. **Pijlpunten op de blokkaart verdwenen in laag 2 en 3** (alle blokken) omdat elke laag dezelfde marker-id had; `blokkaart_svg` geeft nu elke kaart een eigen id. Op de telefoon staat boven elk vakje de zin ('zonlicht → … → fotosynthese'): nieuw optioneel veld `zin` per vakje in `js/oefenen.js`.
6. **Stofsymbolen gedeeld**: glucose, zuurstof, koolstofdioxide, water, licht en energie staan als functies in `teken_basis.js` (films) en `tekeningen.py` (opdrachten), met dezelfde kleuren; zo herkennen leerlingen in de opdrachten de symbolen uit de film. Vervolgblokken met stoffen (3, 5, 7) gebruiken ze ook.
7. **Werkblad**: kaart 3 van blok 4+ is op papier groot (anders passen 'koolstofdioxide' en 'lichtenergie' niet), terugblikvragen staan compact op het werkblad, en `werkbladen.py <id> …` maakt alleen de genoemde bladen opnieuw.
8. **Parallel bouwen**: blok 1, 4 en 8 zijn dezelfde avond tegelijk gebouwd en raakten dezelfde gedeelde bestanden (maak.py, tekeningen.py, werkbladen.py, basis.js, index.html, ONTWERP). Samenvoegen ging, maar kostte een ronde. Beter: één blok tegelijk, of vlak voor de push `git fetch` + rebase en de gedeelde bestanden met de hand samenvoegen.

## Lessen uit blok 5 Je lichaam als systeem (10 dec 2026)
1. **Ook na de combinatie bleef het nipt** (ronde 2: 54–52, 56–54, 54–55; bij 5.3 won de variant 'opening + camerabeweging' van de combinatie). Geen derde ronde: in autonome modus de winnaar van ronde 2 met de reparaties uit het oordeel genomen en in de kop gemarkeerd ('Kamiel kan nog kiezen'). Bij een lichaamsblok met veel begrippen lijken de varianten meer op elkaar; de reparatielijst van de beoordelaar was nuttiger dan de keuze zelf.
2. **Gedeelde lichaamstekening vooraf laten maken** (een aparte tekenaar, vóór de filmhelpers): `lichaamOrganen`, `hartSchema`, `bloedbaan`, `zenuwbaan`, `hormoonRoute` in `teken_basis.js` (blok 5). Daardoor lagen organen in alle drie films op dezelfde, echte plek. Het hersenvenster in het hoofd kan eng ogen: `hoofd:'dicht'` + hersenen in een zoomcirkel.
3. **Labels bij organen**: zonder wijslijnen belanden labels snel in een vaste kolom naast het lichaam, 150–250 px van het orgaan. Dat voedt misconcepties over de plek (hart 'links'). Label direct naast of op het orgaan; het lichaam groot genoeg in beeld.
4. **Raadsel op het werkblad**: de begrippen bij 'Gebruik deze begrippen' en de checklist staan op het leerlingblad en gaven het antwoord weg. Geef de begrippen neutrale namen (bv. 'verteren', 'weg van de adrenaline', 'werkduur'): de naam telt ook als variant in de check, dus kies een naam die je niet toevallig overschrijft.
5. **Keuzes met twee opties** (zenuwen/hormonen): `rouleer()` zet het goede dan altijd op plek 2. Leg de volgorde per stap zelf vast en wissel de antwoorden af (niet strikt om en om).
6. **Kaart 3 alleen met organen en situaties uit de film zelf** (de alvleesklier kwam pas in 5.3, een 'bal vangen' stond in geen enkele film).
7. **Gedeelde bestanden** (`maak.py`, `index.html`) worden door andere chats tegelijk aangepast: blok 5 staat daarom in een eigen `basis/bron/blok5.py` (+ `tekeningen5.py`), `maak.py` roept alleen `blok5.alles()` aan, en `basis/bron/index_blok.py <n>` zet een af blok idempotent open op `index.html` (na een conflict: versie van main nemen en het script opnieuw draaien). Repo-scripts (spelerfix, licentie_noot, teller …) raken ook andere films: alles buiten `basis/` en `films/basis/<blok>-*` terugzetten vóór de commit, maar **niet** de logboeken in `films/logboek/` (daar staan de eigen regels).

## Lessen uit blok 6 Doorgeven (10–11 dec 2026)
1. **Kleuren eerst naast BEELDAFSPRAKEN leggen**: de reeksbrief noemde vader teal / moeder oker (zoals de erfelijkheidslessen), maar BEELDAFSPRAKEN (bindend, palet B) zegt vader donkerblauw `#34609A`, moeder zandgeel `#F2CF7A`. Pas gemerkt door de tekenaar. Zandgeel op wit papier en goud op zandgeel hebben weinig contrast: donkerder rand en letters in de tekstkleur met een gekleurd streepje eronder.
2. **Ronde 2 werkte nu wel**: twee van de drie combinaties wonnen duidelijk (54–50, 63–58). Het verschil met blok 5: de combinatie nam de reparaties van ronde 1 al op én hield zich aan de bindende kleuren, terwijl de runner-up dat niet deed.
3. **Zinsstarters op het werkblad** zijn net zo gevaarlijk als begripnamen: 'Een eicel van het paard …' + 'Van de ezel …' + 'Samen …' is de oplossing. Starters geven alleen het onderwerp ('Het paard …', 'De ezel …').
4. **Hoofdletters in de begrippencheck**: de check is hoofdletterongevoelig, dus 'gg' vinkt ook 'GG' aan. Genotypen niet als variant gebruiken; zoek op woorden ('kleine g', 'twee keer g').
5. **Tekening en vraag op één kaart moeten bij elkaar passen**: een tekening van de reductiedeling bij een stap over gewone celdeling leert het omgekeerde. Zet de stappen in de volgorde van de tekening.
6. **Een onthulling in beeld niet al eerder tonen** (6.3: de kleine g stond al in de erwten vóór de trage zoom die hem moest onthullen).
7. **Terugblik**: 5.1 (op blok 4) en 6.1 (op blok 5) hebben nu het veld `terugblik`.

## Lessen uit blok 7 Samenleven (11 dec 2026)
1. **Ronde 1 kan al duidelijk zijn**: bij 7.1 (56–51–50) en 7.2 (54–50–50) won de winnaar met de overnames meteen, zonder combinatieronde; bij 7.3 bleef ronde 1 nipt en won de uitgeschreven combinatie (53–49, door de beoordelaar 'nipt' genoemd). `hw/logboek.py` kent nu ook films zonder ronde 2.
2. **Vragen uit: een vraag uit de mond van een personage lekt**: de speler knipt alleen zinnen die op '?' eindigen. Een citaat ('… Waar is de rest?'') of een zin als '…, vraagt de docent.' bleef hoorbaar. In het script de vraag van een personage als laatste zin vóór 'Wat denk je?' zetten, zonder aanhalingsteken erachter, en een ballon die bij Vragen uit de vraag weglaat (7.2); of in de film de hele alinea knippen (7.3, filmeigen vervanging van `vraagCuts`).
3. **`q.at('woord')` zoekt op een stukje van een woord**: 'water' vond 'waterplant', 'kever' vond 'waterkever'. Bij samenstellingen altijd `q.at(woord, n)`.
4. **Eenheden niet via `metaText`** (hoofdletters: '± 8 MM', '± 3 CM'): gebruik `text()`. Stond al in de lessen van blok 8, kwam toch terug: in de bouwbrief als harde regel.
5. **Een tekening moet het onderscheid tonen waar de film om draait**: de vinkensnavel uit de bibliotheek was spits; de film gaat over snavelhoogte. Bij een kernkenmerk de tekening op dat kenmerk keuren (testvel) vóór het bouwen.
6. **Raadselbeeld moet de verandering zelf laten zien** (7.1: het bos werd nooit gekapt in beeld, het paneel begon met stronken).
7. **Opdrachten: de controleur vond weer dubbel goede werkwoorden op de blokkaart** ('bevat een' en 'begint bij een' allebei waar) en een zin in het enkelvoud die niet liep ('bestaat uit meerdere populatie'). Lees elke pijl als zin en probeer elk werkwoord op elke open pijl.
8. **Begrippencheck: een variant mag niet de misvatting zelf zijn** ('resistent' vinkte 'de bacteriën zijn resistent geworden' aan; 'dood' vinkte 'de pit was dood' aan). En de begripnaam telt zelf ook als variant.
9. **Samenhang**: terugblikken volgen de leerroute, niet het vorige bloknummer (7.1 kijkt terug naar 1.2 en blok 4; de blok-6-vragen staan nu bij 7.3).

## Expertpagina's en mini-proefjes (11 dec 2026)
- **Eén expertpagina per blok**: `basis/expert.html?b=<n>`, data `basis/data/expert-<n>.json` uit `basis/bron/expert<n>.py` (functie `data()`, door `maak.py` vanzelf meegenomen via `_experts()`), renderer `expert()` in `basis.js`, werkblad + antwoordblad via `werkbladen.py expert-<n>`. Op de leerlijnpagina een ★-regel onder elke blokkaart.
- **Vorm**: twee opdrachten in een nieuwe context (verhaal ≤ 90 woorden, eventueel een tekening), elk 1–2 puzzels/schema's en een 'Leg het uit' met zinsstarters, en een brug naar een bestaande havo 4/vwo 4-film. Mini-proefje (blok 3 aardappelstaafjes en zout, 4 gist + suiker + ballon, 5 hartslag en ademhaling na een minuut springen, 7 brood in dichte zakjes: koelkast tegen kastje) met spullen, veiligheid, voorspel eerst, stappen, dan een puzzel met de waarneming en een uitleg met ruimte voor 'als het bij jou anders ging'.
- **Werkbrief**: `hw/BRIEF-EXPERT.md` (buiten de repo); de inhoud staat in de .py-bestanden met `# bron:` bij elk feit.
- **Lessen**: een controleur vond weer begrippenchecks die de misvatting zelf aanvinkten ('dood' bij 'de pit was dood') en een begripnaam die zichzelf aanvinkt (de naam telt als variant); tekst in een eigen SVG-grafiek zonder `fill` is zwart op navy in de donkere stand; een tabel als SVG is op de telefoon onleesbaar klein (groot lettertype, smalle viewBox).

## Stand
- 9 dec 2026: ontwerp + pagina `basis/index.html` (leerlijn, alles 'komt nog').
- 10 dec 2026: pilot blok 2 De cel af (3 films + handleidingfilm, opdrachten, blokkaart, werkbladen); Basis staat sinds 10 dec 2026 in het hoofdmenu (Kamiel: 'het mag er al gewoon op'). Volgende blokken volgens `basis/WERKPROMPT.md`.
- 10 dec 2026 (avond): blok 8 Werken als bioloog af (8.1 Onderzoek opzetten, 8.2 Grafieken en tabellen lezen, 8.3 Binas en rekenen, blokkaart, werkbladen); één doorlopende gistproef als rode draad; nog niet door Kamiel bekeken.
- 10 dec 2026 (avond): blok 1 Wat is leven? af (1.1 Kenmerken van leven, 1.2 Van molecuul tot biosfeer, 1.3 Ordenen: soorten en rijken; opdrachten, blokkaart, werkbladen), autonoom gebouwd volgens `WERKPROMPT.md`; nog niet door Kamiel bekeken. Volgende: blok 8 Werken als bioloog.
- 10 dec 2026 (avond): blok 4 Energie af (4.1 Fotosynthese, 4.2 Verbranding in je cellen, 4.3 Voeding en vertering; opdrachten, blokkaart, werkbladen; terugblik naar blok 2), autonoom gebouwd volgens `WERKPROMPT.md`; nog niet door Kamiel bekeken.
- 10–11 dec 2026: blok 3 Stoffen van het leven af (3.1 Atomen, moleculen en water · 3.2 Koolhydraten, vetten, eiwitten · 3.3 Diffusie en osmose; opdrachten met terugblik op blok 2, blokkaart, werkbladen); autonoom gebouwd, nog niet door Kamiel bekeken. Reeksbrief in elke bronmap (`bron/reeksbrief.md`).
- 10 dec 2026 (nacht): blok 5 Je lichaam als systeem af (5.1 De orgaanstelsels, 5.2 Bloed, hart en longen, 5.3 Regelen: zenuwen en hormonen; opdrachten, blokkaart, werkbladen); rode draad: één leerling, één dag (sprint, fiets, hete pan, kantine). Autonoom gebouwd; alle drie B15-rondes nipt (Kamiel kan nog kiezen). Nog niet door Kamiel bekeken.
- 11 dec 2026 (nacht): blok 6 Doorgeven af (6.1 DNA, gen, chromosoom · 6.2 Celdeling en voortplanting · 6.3 Eigenschappen erven; opdrachten met terugblik op blok 5, blokkaart, werkbladen); rode draad: de familie van de leerling en de erwten van opa. Autonoom gebouwd; 6.1 en 6.2 B15 duidelijk, 6.3 nipt. Nog niet door Kamiel bekeken.
- 11 dec 2026: blok 7 Samenleven af (7.1 Ecosysteem: biotisch en abiotisch, 7.2 Voedselketens, -webben en kringlopen, 7.3 Evolutie: variatie en selectie; opdrachten, blokkaart, werkbladen; terugblik 7.1 op 1.2 en blok 4, 7.3 op blok 6), autonoom gebouwd; nog niet door Kamiel bekeken. Daarmee staan alle acht blokken.
- 11 dec 2026: expertpagina's voor alle acht blokken (2 opdrachten per blok, brug naar havo 4/vwo 4) en mini-proefjes bij blok 3, 4, 5 en 7, online en als werkblad met antwoordblad; samenhang van de leerlijn nagelopen (volgorde op de leerlijnpagina, terugblikken volgens de route, begrippen als assimilatie, enzym = eiwit, homozygoot/heterozygoot, mineralen); nog niet door Kamiel bekeken.
- 11 dec 2026 (Kamiel: icoontje per bouwsteen en een handigere indeling): elke bouwsteen heeft een gloedmedaillon (`img/kunst/basis/<id>.webp`, vellen `img/kunst/varianten/basis/vel-a/-b.webp`, gpt-image-2 met filmvel 14 als stijlreferentie, ElevenLabs-flow https://elevenlabs.io/app/flows/EkHijfmCYssxkz5qlGsR; vel-b vak 7–18 zijn reserves), op de leerlijnpagina voor elke bouwsteen en groot in de kop van de bouwsteen. De bouwsteenpagina toont één stap tegelijk met een stappenbalk (Opwarmen · 1 Kijken · 2 Ophalen · 3 Aanvullen · 4 Raadsel; `#opwarmen`, `#kijken` … als deeplink), opent op de eerste stap die nog niet af is en heeft onder elke stap een knop naar de volgende. De terugblik heet nu 'Opwarmen: terug naar blok N'.
