import json
film = {
 "slug": "2-1-de-dierlijke-cel", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=2-1",
 "title": "De dierlijke cel", "sub": "celmembraan, cytoplasma, mitochondrium en celkern",
 "puzzle": "Je valt met je fiets en je knie ligt open. Een week later is de wond dicht. Waar komt die nieuwe huid vandaan?",
 "meta": "blok 2 de cel · 2.1", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 2 De cel",
 "lead": "Je kijkt heel dichtbij naar de huid van een geschaafde knie en ziet dat hij uit cellen bestaat, net als je botten, bloed, spieren en hersenen. Bij de wond deelt een cel zich in tweeën. Dan zoom je in op één cel: een bolletje vol onderdelen, met een celmembraan, cytoplasma, mitochondriën en een celkern.",
 "endHaak": "waarom kan een rode bloedcel zich niet delen, en een huidcel wel?",
 "minis": {"Hoofdstuk 1 — Alles is cel": "Waar bestaat je huid uit?",
           "Hoofdstuk 2 — Wat zit er in een cel?": "Welke vier delen heeft een cel?",
           "Samenvatting": "Wat doet elk deel?",
           "Raadsel": "Waarom deelt een rode bloedcel niet?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personage uit het castboek, zonder naam: de leerling (16). Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q07": {"q": "Hoe ziet een cel eruit?", "correct": 2, "explain": "Een cel is een bolletje vol kleine onderdelen. Op papier tekenen we hem als een rondje, maar hij is niet plat. En hij is ook geen leeg zakje met water: er zitten veel onderdelen in."},
  "q13": {"q": "Welke cel heeft de meeste mitochondriën?", "correct": 1, "explain": "Een spiercel zit vol mitochondriën. Spieren gebruiken veel energie, en die energie halen mitochondriën met zuurstof uit voedingsstoffen."}
 },
 "glossary": [
  {"t": "cel", "d": "Kleinste levende bouwsteen van een organisme."},
  {"t": "celdeling", "d": "Uit één cel worden er twee. Zo komen er nieuwe cellen bij, bijvoorbeeld als een wond dichtgroeit."},
  {"t": "celmembraan", "d": "Dun vlies om de cel; bepaalt welke stoffen erin en eruit gaan."},
  {"t": "cytoplasma", "d": "De gelei-achtige vloeistof in de cel, waarin de onderdelen liggen."},
  {"t": "celkern", "d": "Bevat de erfelijke informatie (DNA): de instructies voor de cel. Regelt wat de cel doet en is nodig als de cel zich deelt."},
  {"t": "mitochondrium", "d": "Haalt met zuurstof energie uit voedingsstoffen; die energie gebruikt de cel. Meervoud: mitochondriën."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
