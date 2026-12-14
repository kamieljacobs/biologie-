#!/usr/bin/env python3
"""Minitoetsen bij films (Kamiel 14 dec 2026): idempotent.

- leest toetsen/minitoetsen/<thema>/<slug>.json
- schrijft toetsen/minitoetsen/lijst.json (volgorde = volgorde van de films in index.html)
- zet `const MINITOETS = {...};` (film-href → toets-id) in index.html, direct na de regel `const OEFENEN`;
  in de filmlijst krijgt die film dan een knop 'Minitoets'.
Draai na het toevoegen of wijzigen van een minitoets (en bouw de pdf's met toetsen/minitoetsen/bouw.py).
"""
import json, re, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
MAP = ROOT / "toetsen" / "minitoetsen"
idx = (ROOT / "index.html").read_text()
volgorde = {h: i for i, h in enumerate(dict.fromkeys(re.findall(r'"href":\s*"(films/[^"]+)"', idx)))}

lijst = []
for p in sorted(MAP.glob("*/*.json")):
    d = json.loads(p.read_text())
    tid = f"{p.parent.name}/{p.stem}"
    for deel in ("toets", "antwoorden"):
        if not (p.parent / f"{p.stem}-{deel}.pdf").exists():
            sys.exit(f"pdf ontbreekt: {tid}-{deel}.pdf (draai toetsen/minitoetsen/bouw.py)")
    if d["href"] not in volgorde:
        print(f"let op: {tid} verwijst naar onbekende film {d['href']}")
    lijst.append({"id": tid, "thema": d["thema"], "film": d["film"], "href": d["href"], "niveau": d["niveau"],
                  "minuten": d["minuten"], "vragen": len(d["vragen"]), "punten": sum(q["punten"] for q in d["vragen"])})
THEMA = ["Cellen", "Voortplanting", "Erfelijkheid", "Evolutie", "Ecologie", "Mens en milieu", "Regeling", "Gedrag", "Planten", "Stofwisseling", "DNA"]
lijst.sort(key=lambda t: (THEMA.index(t["thema"]) if t["thema"] in THEMA else 99, volgorde.get(t["href"], 10**6)))
(MAP / "lijst.json").write_text(json.dumps(lijst, ensure_ascii=False, indent=1) + "\n")

regel = "const MINITOETS = " + json.dumps({t["href"]: t["id"] for t in lijst}, ensure_ascii=False) + ";"
if re.search(r"^const MINITOETS = .*;$", idx, re.M):
    idx = re.sub(r"^const MINITOETS = .*;$", lambda m: regel, idx, flags=re.M)
else:
    idx = re.sub(r"^(const OEFENEN = .*;)$", lambda m: m.group(1) + "\n" + regel, idx, count=1, flags=re.M)
(ROOT / "index.html").write_text(idx)
print(f"{len(lijst)} minitoetsen in lijst.json en index.html")
