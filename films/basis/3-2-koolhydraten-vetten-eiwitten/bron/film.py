import json
film = {
 "slug": "3-2-koolhydraten-vetten-eiwitten", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=3-2",
 "title": "Koolhydraten, vetten, eiwitten", "sub": "grote moleculen uit kleine bouwstenen, elk met een eigen taak",
 "puzzle": "Je smeert boter op je brood en tikt een ei open. Zoom ver genoeg in, en je ziet drie soorten grote moleculen. Welke zijn het, en wat doen ze?",
 "meta": "blok 3 stoffen van het leven · 3.2", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 3 Stoffen van het leven",
 "lead": "Aan het ontbijt zoom je drie keer in: in je brood, in je ei en in de boter. Zo zie je drie soorten grote moleculen: zetmeel is een keten van glucose, een eiwit een keten van aminozuren die zich opvouwt, en een vetmolecuul een kopje met drie staarten. Daarna zie je wat ze doen: brandstof, voorraad en bouwstof. En je ontdekt welke stof per gram de meeste energie bevat.",
 "endHaak": "waarom bewaart een klein, licht zaadje zijn voorraad als vet?",
 "minis": {"Hoofdstuk 1 — Drie keer inzoomen": "Waar zijn zetmeel, eiwit en vet van gemaakt?",
           "Hoofdstuk 2 — Wat doen ze?": "Welke taak heeft elke stof?",
           "Samenvatting": "Wat moet je onthouden?",
           "Raadsel": "Waarom vet in een zaadje?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personage uit het castboek, zonder naam: de leerling (16). Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q05": {"q": "Waar is zetmeel van gemaakt?", "correct": 0, "explain": "Zetmeel is een lange keten van kleine suikers: glucose. Honderden, soms duizenden zitten aan elkaar vast. Suiker en zetmeel horen dus bij elkaar: samen heten ze koolhydraten."},
  "q16": {"q": "Je hebt van drie stoffen elk één gram. Waar zit de meeste energie in?", "correct": 1, "explain": "Een gram vet bevat ruim twee keer zoveel energie als een gram suiker, zetmeel of eiwit. Ook eiwit levert energie: energie komt niet alleen uit suiker."}
 },
 "glossary": [
  {"t": "koolhydraat", "d": "Stof uit de groep suikers en zetmeel; brandstof voor je cellen."},
  {"t": "glucose", "d": "Een kleine suiker; de bouwsteen van zetmeel en de brandstof die je bloed naar je cellen brengt."},
  {"t": "zetmeel", "d": "Een lange keten van glucose; de voorraad van planten (aardappel, graan)."},
  {"t": "vet", "d": "Stof met per gram veel energie; voorraad, en een soort vet zit in elk celmembraan."},
  {"t": "eiwit", "d": "Een lange keten van aminozuren die zich opvouwt; bouwstof en werker in je cellen."},
  {"t": "aminozuur", "d": "Bouwsteen van eiwitten; er zijn twintig soorten."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
