# QA 4.1 Fotosynthese (10 dec 2026, helper)

## Gebouwd
- `segments.json` uit `script_v2.md` (niet gewijzigd): 16 gesproken alinea's, 448 woorden, 2 vragen (q05 correct b, q10 correct a).
- `film.py`, `sections.html` (3 checkvragen: 2 meerkeuze, 1 'leg uit'; raadsel niet als checkvraag; docentdeel met raadselregel), `teken_b41.js`, `scenes_b41.js`, `kop.js` (= regels 1–32 van de scenes.js van de pilot; `engine/scenes.js` bestaat niet in hw/engine), `bouw.sh` (cat-regel met `engine/teken_basis.js` vóór `teken_b41.js`).
- Inspreken: 16 takes, elk precies één generatie, 1290 credits; gemasterd naar −16 LUFS / 128 kbps in `film/4-1-fotosynthese/audio/`; `silalign.py` (alle leestekens gekoppeld behalve 1 in s15 en 1 in s19); `stem/sessions.json`, `stem/gen.json`, `stem/gen_ids.txt`, `stem/woordtijden/`.
- `cuecheck.py`: geen meldingen.
- Duur: gesproken ± 181 s; film met vragen ± 3:20.

## Gecontroleerd (C10, twee volledige kijkrondes op contactbladen, 3 stills per alinea, plus gerichte stills)
- beeld = ondertitel op het genoemde woord; beeld gevuld op t = 0 van elke alinea.
- groottes: schaal per scène vastgelegd in storyboard.md (wilg 12 m naast Noor 1,65 m en huis 9 m; proef 215 px/m; lokaal 120 px/m; bladgroenkorrel ≈ 1/10 cel); stofsymbolen alleen klein buiten de bladgroenkorrel of in de strook.
- labels met `naamBij` direct bij het onderdeel, geen wijslijnen, niet onder y 880.
- Micro alleen in zoomcirkels, zonder korrel (`B41_micro`); inhoud van plantencellen geclipt (plantenCel).
- personages uit het castboek zonder naam: Noor (school), docent visser (practicum), onderzoeker = figurant joost met een eigen outfit 'b41' (alleen in teken_b41.js aan de garderobe toegevoegd; lib_cast.js ongewijzigd).
- raadsel: alleen de situatie (kast, kalender, gieter, potgrond), geen label met de oorzaak; blijft staan.

## Hersteld na ronde 1
- s01: hoogtelabels vielen buiten de rechterrand → rechts uitgelijnd boven de lijnen.
- s03: '± 77 KG' en '+ 74 kg' lagen over de hangende twijgen → naar rechts.
- s07: 'half waar' over de kroon → links boven de onderzoeker; Noor op ware grootte (1,65 m).
- s08: wilg rechts overlapte de lokaaldoos → verder naar rechts.
- s12: 'bladgroenkorrels' viel over het onderschrift van de zoomcirkel → bovenin de cirkel; pannetje en 'keukentje' binnen de tweede cirkel.
- s15: kruis over het zuurstofsymbool (dubbelzinnig) → regel 'nee: niet voor ons'.
- s16: strook groter (schaal 1,3).
- s17: 'NIEUWE TAKKEN EN BLADEREN' alleen vanaf 'takken'.
- lege/overbodige aanroepen opgeschoond.

## Wat over is / twijfels
- s01: de boterham (10 cm) is klein; uitgezoomd niet meer te zien.
- s08: Noor en de docent zijn klein (± 200 px) omdat het lokaal op schaal is.
- s12: de bladcellen zijn plantenCel-rechthoeken met een grote vacuole; echte palissadecellen hebben meer bladgroenkorrels en een kleinere vacuole.
- s13/s14: de keukenmetafoor zit in de koppen (INGREDIËNTEN, ENERGIE, GERECHT, RESTJE) en het pannetje in s12; er is geen keuken getekend.
- Script: de beeldregel bij de samenvatting noemt 'onder de wilg met op de vensterbank een kamerplant'; in beeld staat Noor nu binnen bij een raam met de kamerplant op de vensterbank (geen wilg).
- Uitspraak: Scribe-check gaf alles exact terug, ook de respellings; dat is verdacht (zie uitspraak.md). Luistercheck nodig (fotosynthese, synthese, glucose, neguntig, bé).
- Getallen en bronnen verwijzen naar `bron/bronnen.md` (hoofdsessie).

## Herstelronde na de frisse beeldreview (`review.md`, 10 dec 2026)
- 1 (HOOG) crash in s18: `B41_kamerplant` gaf bij a = 0 `undefined` terug → geeft nu altijd ankers terug (plus vangnet in s18). Afspeeltest in de echte speler (`check/speel.py`, Playwright met pageerror-listener): alle 23 items (21 met `?vragen=uit`) op 0, 10, 30, 50, 70, 90 en 99 % getekend en per item doorgespeeld tot het eind: 0 pageerrors, geen item blijft hangen, de film eindigt op het laatste item, met en zonder vragen.
- 2 (HOOG) s18: kamerplant ± 0,45 m op een vensterbank naast een raam, vloerlijn onder Noor.
- 3 s13: geen stengel meer in de µm-cirkel; los plantje-pictogram linksonder.
- 4/18 s15: de leerling in een eigen klein Macro-vak; zuurstof drijft naar rechts het beeld uit, niet meer over de glucose (die is weg in s15).
- 5 s16: koppen en 'woordvergelijking' staan er op t = 0.
- 6 s09: label 'voedsel · GLUCOSE' en zeshoekje weg.
- 7/8 s17: flitsen en 'energie' (koraal) naast de boom op het navy, pijl van 'brandstof' erheen; 'NIEUWE TAKKEN EN BLADEREN' boven de kroon; 'brandstof' lager.
- 9 s11: 'water · NAAR BOVEN' naast de stam, buiten de ring.
- 10/11 s12: 'bladgroenkorrels' boven de cirkel, één korrel met een gouden ring; pannetje onder de korrel, 'keukentje' onder de cirkel.
- 12/13 s04/s09: labels komen met hun object; 'WAT DENK JE?' pas op 'denk'.
- 14 s01: Noor zit in het gras en brengt de boterham met beide handen naar haar mond (zitpose met `tafel` op kinhoogte); op 'boom' gaan de handen naar de schoot.
- 15 onderzoeker: lange donkere jas tot de knie met witte kraag, geen bril (outfit 'b41').
- 16 s06: weegschaal op de vloer, gestippelde pijl van de pot naar de aarde op de schaal.
- 17 s08: wilg 80 px naar links.
- 19 s19: plant kleiner en geclipt binnen het kastvak; gieter zichtbaar vol water; 'potgrond' op de zak.
- 21 titel: onder de titel de cold-open-vraag in plaats van het raadsel (`puzzle` in film.py).
- Noor overal outfit 'sport' (zoals in 2.1; 'basis' bestaat niet).
- Bewust niet: 20 (metaregels): `naamBij` tekent de metaregel al op 28 px op de 1920-stage, de ondergrens van Part C; kleiner lijkt het alleen op een smal scherm, en groter maken kan alleen in `engine/lib.js` (geldt voor alle films; besluit voor de hoofdsessie). Bij 15 geen hoed: het castboek heeft geen hoofddeksel voor dit personage.
- Na de herstelronde opnieuw een volledige contactsheet bekeken (`sheet_b41.png`) en gerichte stills (`sheet4_b41.png`).

## Kleine fix s01 (na de review, 10 dec 2026)
- Op t ≈ 0–1 s (ook de poster) leek Noor te staan met de handen en de boterham voor haar gezicht. Nu zit ze vanaf t = 0 in de zitpose met de boterham onder haar kin en is haar gezicht zichtbaar (handen op borsthoogte). De camera begint minder ver ingezoomd: ×2,6 in plaats van ×3,4.
- Gecontroleerd met stills op 0, 0,5, 1 en 4 s, en s01 → s02 afgespeeld in de echte speler: geen pageerrors, de titel start na s01.
