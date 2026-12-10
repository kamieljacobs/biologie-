import json
film = {
 "slug": "1-3-soorten-en-rijken", "hoofdstuk": "basis", "hoofdstukNaam": "Basis biologie",
 "terugHref": "../../basis/bouwsteen.html?b=1-3",
 "title": "Ordenen: soorten en rijken", "sub": "soort, wetenschappelijke naam, steeds grotere groepen en de vijf rijken",
 "puzzle": "Er leven miljoenen soorten. Hoe breng je daar orde in? Jij bent nu de bioloog.",
 "meta": "blok 1 wat is leven? · 1.3", "alleen": "basis", "version": "1.0 · december 2026", "titleLook": "schema",
 "seriesline": "Biologie bij Kamiel · Basis biologie · Blok 1 Wat is leven?",
 "lead": "Je sorteert zelf kaartjes met organismen. Eerst paren: horen ze bij één soort? Daarvoor moeten ze samen jongen kunnen krijgen, en die jongen moeten zelf ook weer jongen kunnen krijgen. Elke soort krijgt een wetenschappelijke naam uit twee delen, zoals Homo sapiens. Daarna gaan soorten in steeds grotere groepen, tot de vijf rijken: dieren, planten, schimmels, bacteriën en protisten.",
 "endHaak": "horen het paard en de ezel bij dezelfde soort?",
 "minis": {"Hoofdstuk 1 — Eén soort of twee?": "Wanneer horen twee organismen bij één soort?",
           "Hoofdstuk 2 — Sorteren in rijken": "In welk rijk hoort een paddenstoel?",
           "Samenvatting": "Wat zijn de vijf rijken?",
           "Raadsel": "Paard en ezel: één soort?"},
 "footer": "Stem: Roos (ElevenLabs, model eleven_v4). Script, animatie en speler: Kamiel met Claude. Personages uit het castboek, zonder naam: de leerling (16) en de docent biologie. Stijl: Stijlkaart biologiefilms (Part C). Versie 1.0 · december 2026.",
 "questions": {
  "q06": {"q": "Een chihuahua en een Duitse herder: één soort of twee?", "correct": 1, "explain": "Het is één soort. Ze kunnen samen pups krijgen, en die pups kunnen later zelf ook pups krijgen. Hoe een dier eruitziet, beslist niet welke soort het is. 'Het zijn allebei honden' is ook geen goede reden: soorten die op elkaar lijken, kunnen best verschillende soorten zijn."},
  "q13": {"q": "In welke bak hoort de paddenstoel?", "correct": 0, "explain": "Een paddenstoel hoort bij de schimmels. Hij heeft geen bladgroen en maakt dus geen voedsel met licht. Hij haalt zijn voedsel uit wat hij afbreekt, zoals dood blad. Dat hij stilstaat in de grond, maakt hem nog geen plant."}
 },
 "glossary": [
  {"t": "soort", "d": "Een groep organismen die samen vruchtbare nakomelingen kunnen krijgen."},
  {"t": "vruchtbaar", "d": "Kan zelf ook nakomelingen krijgen."},
  {"t": "wetenschappelijke naam", "d": "Naam uit twee delen (geslachtsnaam + soortnaam), overal ter wereld hetzelfde. Bijvoorbeeld Homo sapiens."},
  {"t": "geslacht", "d": "Een groepje soorten die erg op elkaar lijken. Het eerste deel van de wetenschappelijke naam is de naam van het geslacht."},
  {"t": "rijk", "d": "Een van de grote hoofdgroepen waarin biologen organismen indelen: dieren, planten, schimmels, bacteriën en protisten."},
  {"t": "schimmel", "d": "Organisme zonder bladgroen dat voedsel opneemt uit wat het afbreekt. Bijvoorbeeld paddenstoel, gist en schimmel op brood."}
 ],
 "sections": open('sections.html', encoding='utf-8').read()
}
json.dump(film, open('film.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok')
