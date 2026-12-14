#!/usr/bin/env python3
"""Bouwt printbare minitoetsjes (pdf) uit <thema>/<film>.json.

Gebruik: python3 toetsen/minitoetsen/bouw.py [pad/naar/film.json ...]
Zonder argumenten: alle json-bestanden in de submappen.
Elk toetsje = toets (met leestips per vraag) + los antwoordenblad met uitleg.
"""
import json, sys, subprocess, tempfile, pathlib, html

HIER = pathlib.Path(__file__).resolve().parent
CHROME = "google-chrome"

VRAAGWOORDEN = [
    ("Noem", "Alleen opschrijven, zonder uitleg. Let op het aantal dat gevraagd wordt."),
    ("Beschrijf", "Vertel wat er gebeurt of hoe iets eruitziet, in de goede volgorde."),
    ("Leg uit", "Laat zien hoe het ene tot het andere leidt: stap voor stap."),
    ("Verklaar", "Geef de oorzaak en de redenering: waardoor gebeurt dit?"),
    ("Licht toe", "Je antwoord én waarom. Zonder toelichting vaak geen punt."),
]

CSS = """
@page { size: A4; margin: 16mm 17mm 16mm 17mm; }
* { box-sizing: border-box; }
body { font-family: 'Source Sans 3', 'Source Sans Pro', sans-serif; font-size: 11pt; color: #18202e; line-height: 1.38; margin: 0; }
h1 { font-family: 'Noto Serif', 'DejaVu Serif', serif; font-weight: 600; font-size: 21pt; margin: 0 0 1mm; color: #14213d; }
.sub { color: #556; font-size: 10.5pt; margin-bottom: 4mm; }
.kopregel { display: flex; justify-content: space-between; border-bottom: 2px solid #14213d; padding-bottom: 2mm; margin-bottom: 4mm; font-size: 10.5pt; }
.naamveld { color: #556; }
.uitlegblok { border: 1.5px solid #2a9d8f; border-radius: 3mm; padding: 3mm 4mm; margin-bottom: 5mm; background: #f2faf8; font-size: 10pt; }
.uitlegblok b.t { display:block; color:#1d7268; font-size: 10.5pt; margin-bottom: 1.5mm; }
.uitlegblok table { border-collapse: collapse; width: 100%; }
.uitlegblok td { padding: 0.6mm 2mm 0.6mm 0; vertical-align: top; }
.uitlegblok td:first-child { font-weight: 700; white-space: nowrap; width: 22mm; }
.uitlegblok p { margin: 1.5mm 0 0; }
h2 { font-family: 'Noto Serif', 'DejaVu Serif', serif; font-size: 12.5pt; font-weight: 600; color: #14213d; margin: 5mm 0 2mm; border-bottom: 1px solid #ccd; padding-bottom: 0.8mm; }
.vraag { break-inside: avoid; margin-bottom: 3mm; }
.context { background: #f4f5f8; border-left: 3px solid #8a93a8; padding: 2mm 3mm; margin-bottom: 2mm; font-size: 10.5pt; }
.vr { display: flex; gap: 2.5mm; }
.pt { flex: 0 0 9mm; font-size: 9.5pt; color: #556; padding-top: 0.6mm; }
.nr { font-weight: 700; flex: 0 0 auto; }
.tekst { flex: 1; }
ol.opt { list-style: none; padding: 0; margin: 1.5mm 0 0; }
ol.opt li { margin: 0.8mm 0; display: flex; gap: 2mm; }
ol.opt li span.l { font-weight: 700; width: 5mm; }
.tip { margin: 2mm 0 0 11.5mm; border: 1px dashed #c9a227; border-radius: 2mm; background: #fffaea; padding: 1.5mm 3mm; font-size: 9.5pt; color: #3d3520; }
.tip::before { content: 'Leestip  '; font-weight: 700; color: #8a6d00; }
.regels { margin: 2mm 0 0 11.5mm; }
.regels div { border-bottom: 1px solid #b9bfcc; height: 7.6mm; }
.antwvak { margin: 2mm 0 0 11.5mm; font-size: 10pt; color: #556; }
.antwoordblad { break-before: page; }
.antw { break-inside: avoid; margin-bottom: 3.5mm; }
.antw .goed { color: #14213d; } .antw .nr { color:#1d7268; }
.antw ul { margin: 1mm 0 0; padding-left: 5mm; font-size: 10pt; }
.antw .uitl { font-size: 10pt; color: #33394a; margin-top: 1mm; }
.antw .uitl::before { content: 'Wat de vraag wilde: '; font-weight: 700; }
.totaal { margin-top: 4mm; font-size: 10pt; color: #556; }
.voet { margin-top: 6mm; font-size: 8pt; color: #889; }
"""

def letter(i):
    return "ABCDEFG"[i]

def bouw_html(d, deel="toets"):
    v = d["vragen"]
    totaal = sum(q["punten"] for q in v)
    o = [f"<!doctype html><html lang='nl'><head><meta charset='utf-8'><style>{CSS}</style></head><body>"]
    o.append(f"<h1>Minitoets · {html.escape(d['film'])}</h1>")
    o.append(f"<div class='sub'>{html.escape(d['thema'])} · {d['niveau']} · bij de film <i>{html.escape(d['film'])}</i> · {len(v)} vragen · {totaal} punten · ± {d['minuten']} minuten</div>")
    o.append("<div class='kopregel'><span class='naamveld'>Naam: ____________________________</span><span class='naamveld'>Score: ______ / " + str(totaal) + "</span></div>")
    o.append("<div class='uitlegblok'><b class='t'>Zo lees je een toetsvraag</b><table>")
    for w, u in VRAAGWOORDEN:
        o.append(f"<tr><td>{w}</td><td>{u}</td></tr>")
    o.append("</table><p>Kijk ook naar het <b>aantal punten</b>: bij 2 punten verwacht de nakijker meestal twee dingen of twee stappen. "
             "Omcirkel woorden als <i>twee</i>, <i>niet</i>, <i>minst</i> en <i>gebruik het begrip</i> voordat je antwoordt. "
             "Onder elke vraag staat een <b>leestip</b>: lees die eerst.</p></div>")
    kop = None
    for i, q in enumerate(v, 1):
        if q.get("kop") != kop:
            kop = q.get("kop")
            o.append("<div class='vraag'>" + f"<h2>{html.escape(kop)}</h2>")
        else:
            o.append("<div class='vraag'>")
        if q.get("context"):
            o.append(f"<div class='context'>{q['context']}</div>")
        o.append(f"<div class='vr'><span class='pt'>{q['punten']}p</span><span class='nr'>{i}</span><div class='tekst'>{q['tekst']}")
        if q["soort"] == "mc":
            o.append("<ol class='opt'>" + "".join(f"<li><span class='l'>{letter(j)}</span><span>{t}</span></li>" for j, t in enumerate(q["opties"])) + "</ol>")
        o.append("</div></div>")
        o.append(f"<div class='tip'>{q['tip']}</div>")
        if q["soort"] == "mc":
            o.append("<div class='antwvak'>Antwoord: ______</div>")
        else:
            o.append("<div class='regels'>" + "<div></div>" * q.get("regels", 3) + "</div>")
        o.append("</div>")
    if deel == "toets":
        o.append("<div class='voet'>De antwoorden staan in een apart bestand en op de site.</div></body></html>")
        return "\n".join(o)
    o = [o[0]]
    o.append("<div>")
    o.append(f"<h1>Antwoorden · {html.escape(d['film'])}</h1>")
    o.append("<div class='sub'>Kijk je eigen toets na. Lees bij elke vraag ook <b>wat de vraag wilde</b>: daar leer je het meest van.</div>")
    for i, q in enumerate(v, 1):
        o.append(f"<div class='antw'><span class='nr'>{i}</span> &nbsp;<span class='goed'>{q['antwoord']}</span>")
        if q.get("score"):
            o.append("<ul>" + "".join(f"<li>{s}</li>" for s in q["score"]) + "</ul>")
        o.append(f"<div class='uitl'>{q['uitleg']}</div></div>")
    o.append(f"<div class='totaal'>Totaal: {totaal} punten.</div>")
    o.append("<div class='voet'>Biologie bij Kamiel · kamieljacobs.github.io/biologie- · CC BY-NC-SA 4.0 © Kamiel Jacobs</div>")
    o.append("</div></body></html>")
    return "\n".join(o)

def bouw(pad):
    pad = pathlib.Path(pad).resolve()
    d = json.loads(pad.read_text())
    oud = pad.with_suffix(".pdf")
    if oud.exists(): oud.unlink()
    for deel in ("toets", "antwoorden"):
        uit = pad.with_name(f"{pad.stem}-{deel}.pdf")
        with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
            f.write(bouw_html(d, deel)); tmp = f.name
        subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={uit}", f"file://{tmp}"], check=True, capture_output=True)
        print(uit.relative_to(HIER))

if __name__ == "__main__":
    paden = sys.argv[1:] or sorted(str(p) for p in HIER.glob("*/*.json"))
    for p in paden:
        bouw(p)
