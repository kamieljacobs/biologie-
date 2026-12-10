# QA 7.1 Ecosysteem: biotisch en abiotisch (11 dec 2026)

## Gecontroleerd
- Script = `script_v2.md` (scriptcheck 0 meldingen, 418 woorden); 16 takes, één per alinea, geen herhaling; silalign gekoppeld; cuecheck zonder meldingen.
- Drie kijkrondes op de contactsheet (`sheet_b71.png`, `sh0–3.png`), de laatste met de echte tijden; Vragen uit getest rond beide vragen (`uit_b71.png`): antwoordlabel zonder 'antwoord a/c', ondertitel zonder 'Antwoord …'; geen pageerrors.
- Tijdens vraag 1 (s08 vanaf 'Welke') geen ring of label; tijdens vraag 2 (s14) geen zuurstofstipjes of labels bij de planten.
- Raadsel: geen zon, zonnestralen of lichtvlekken in het bos; licht in de film alleen als icoon in het rijtje abiotische factoren (s06, s11), nooit als oorzaak; geen draad van licht naar de kikker.
- Maten: kikker steeds in een eigen kader of zoom met maatstreepje 8 cm, nooit los naast een mens; mens 1,65 m op 2,5 px/cm met riet 1,8 m; reiger ± 90 cm en mug ± 6 mm met maat in hun plaatje; bovenaanzicht van de poel met 'dieren vergroot'; algen ± 0,01 mm in een Micro-zoomcirkel.
- Kleuren: levend groen, niet-levend teal, voedselpijl goud van gegeten naar eter (mug → kikker, kikker → reiger), zuurstof teal stipjes.
- Spreekballonnen met staartje (docent s03, s17); geen namen in beeld; personages uit het castboek (noor, visser, bilal; winteroutfit voor noor en bilal).

## Hersteld tijdens het kijken
- Bord s04–s07: alle onderdelen stonden al vanaf s04 in beeld (ontbrekende alpha's); namen van de iconen boven de iconen zodat de draden er niet door lopen; 'vijand' en reigermaat verplaatst.
- Cold open: libel van boven (stond rechtop in een zijaanzicht) vervangen door een kleine mug.
- s19: eerst zeven bomen en kale bosgrond, daarna stronken; bloemen pas in 'een jaar later'; raadselkaart pas met tekst vanaf 'Hoe kan dat?'.
- s16: waterplanten in de winterdoorsnede zelf getekend (groen, 70–100 cm) en de zuurstof stijgt nu uit die planten op; eenheid '± 0,01 mm' in kleine letters.
- s17: kaart rechtsboven pas zichtbaar als de kikker genoemd wordt (eerst leeg); 'ecosysteem' in s11 niet meer over 'dieren vergroot'.

## Over / twijfels
- De docent heeft geen winteroutfit in het castboek: in s17 staat ze in haar gewone kleding naast twee leerlingen in winterjas.
- In het bovenaanzicht (s08–s11) zijn de dieren vergroot (Schema, gemeld in beeld); een frisse beeldreviewer kan dat anders zien.
- De kikker in de zoomcirkel (s13–s14) is donker en vrij klein (8 cm = 176 px); de pose 'winterrust' uit teken_basis.js.
- De wijzende arm van de docent in s03/s17 wijst in het riet (geen echt object); s16 antwoordlabel staat over riet linksboven (leesbaar, maar druk).
- Geen eigen variant van een gedeelde tekening; eigen tekeningen in `teken_b71.js`: oever, schepnet, mug, lelieblad, zuurstof-icoon (in de stijl van de abiotische iconen), bos/boom/stronk/bloem/struik, bovenaanzicht van de poel.

## Frisse beeldreview (11 dec 2026), alle punten verwerkt (alleen beeld, geen nieuwe takes)
1. s19: paneel 1 vanaf t = 0 (zeven hoge bomen, kale bosgrond), bij 'gekapt' stronken, paneel 2 met stronken, twee bomen en bloemen; geen zon of lichtvlekken.
2. s17: docent in winterjas met muts en leerlingen met muts via een extra garderobe-item `b71winter` in de film (`B71_winterCast`, lib_cast.js ongewijzigd); docent vooraan bij de rand, wijst over het ijs.
3. s03: volgorde docent – klasgenoot – leerling met ruimte ertussen; docent houdt een klembord (± 23 × 32 cm) vast, geen arm meer over een schouder.
4. s05: losse chips weg (één tag per pijl), 'concurrent' alleen in de stem; tag 'vijand' naast de pijl, niet over de reigercirkel.
5. s13–s14: kikker in de zoomcirkel 30 px/cm (8 cm = 240 px), lichter (brightness), bij 'modder' zakt de onderkant achter de modderlaag; label 'modder' binnen de cirkel; lucht en ijs ook in de cirkel getekend.
6. s16: antwoordlabel boven open water (x 780); 'zuurstof' als tag op donker kaartje; algencirkel boven het water met korte kegel.
7. s13–s16: eigen waterplant `B71_plant` (steel 5 px, lichter groen), geen oplichten tijdens de vraag.
8. s08–s11: 'dieren vergroot' binnen het kader, populatie- en levensgemeenschaplabels boven de poelrand en het kader; 'jij' rechts naast de kikker, niet op het kroos.
9. s12: label 'temperatuur water'. 10. s13–s16: doorsnede eindigt boven y 880. 11. s17 labels 'maakt'/'heeft nodig' onder de draden; s18 kikkercirkel groen.
Gecontroleerd: herbouw, cuecheck, contactsheet, `?vragen=uit` rond beide vragen (s08, s10, s14, s16): geen antwoord in beeld, geen pageerrors.
