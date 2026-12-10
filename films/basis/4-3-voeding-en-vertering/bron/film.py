import json
film = {
 "slug": "4-3-voeding-en-vertering", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=4-3",
 "title": "Voeding en vertering", "sub": "kauwen, enzymen, de dunne darm en opname in je bloed",
 "puzzle": "Kauw heel lang op een hap brood, zonder te slikken. Na een tijdje smaakt het zoet. Waar komt die zoete smaak vandaan?",
 "meta": "blok 4 energie · 4.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 4 Energie",
 "lead": "Je volgt een hap van een broodje kaas. Kauwen maakt er kruimels van, maar die zijn nog veel te groot voor je bloed. Enzymen knippen grote moleculen, zoals zetmeel, in kleine. Dan reist de hap door het spijsverteringskanaal: mond, slokdarm, maag, dunne darm en dikke darm. In de dunne darm gaan de kleine voedingsstoffen door de wand je bloed in.",
 "endHaak": "waarom kun je wel zonder maag leven, maar bijna niet zonder dunne darm?",
 "minis": {"Hoofdstuk 1 — Hoe klein is klein genoeg?": "Wat doet een enzym met zetmeel?",
           "Hoofdstuk 2 — Snel, en dan langzaam": "Waar gaan de voedingsstoffen je bloed in?",
           "Samenvatting": "Welke vijf delen heeft het spijsverteringskanaal?",
           "Raadsel": "Waarom gaat het wel zonder maag?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (16), de docent en twee figuranten. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q05": {"q": "Wat moet er nog met zo'n kruimel gebeuren?", "correct": 0, "explain": "Een kruimel is nog veel te groot voor je bloed, ook als je hem fijner kauwt of als je maag hem kneedt. Enzymen moeten de grote moleculen (zoals zetmeel) in kleine moleculen knippen. Pas die kunnen je bloed in."},
  "q14": {"q": "Wat neemt je dikke darm nog op?", "correct": 2, "explain": "De voedingsstoffen zijn in de dunne darm al bijna allemaal opgenomen. De dikke darm neemt vooral water op. De rest verlaat je lichaam als ontlasting."}
 },
 "glossary": [
  {"t": "vertering", "d": "Voedsel klein maken, zodat je lichaam het kan opnemen."},
  {"t": "spijsverteringskanaal", "d": "De buis van mond tot anus waar je voedsel doorheen gaat: mond, slokdarm, maag, dunne darm en dikke darm."},
  {"t": "enzym", "d": "Stof in je verteringssappen die grote moleculen in kleine knipt (bijvoorbeeld in speeksel: zetmeel in kleinere suikers)."},
  {"t": "opname", "d": "Kleine voedingsstoffen gaan door de wand van de dunne darm je bloed in."},
  {"t": "dunne darm", "d": "Lange, opgevouwen buis waar de meeste vertering en bijna alle opname van voedingsstoffen gebeurt."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
