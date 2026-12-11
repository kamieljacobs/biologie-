#!/usr/bin/env python3
"""Maakt alle spraak-audio van de gepubliceerde site kleiner (alleen in de Pages-bouwstap, nooit in de repo).

- losse .mp3-bestanden
- mp3's die als base64 in een HTML-bestand staan (bv. window.__AUDIO = {"audio/ch_0.mp3": "SUQz..."})

Alles gaat naar mono, 24 kHz, 32 kbps: voor spraak goed verstaanbaar, ±25 % van 128 kbps.
Gebruik: python3 scripts/site_audio_klein.py <map>   (Kamiel 11 dec 2026: site paste niet meer onder 1 GB)
"""
import base64, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

ARGS = ["-ac", "1", "-ar", "24000", "-codec:a", "libmp3lame", "-b:a", "32k", "-f", "mp3"]
# base64 van een mp3: begint met ID3 ("SUQz") of met een MPEG-frame ("//u", "//s", "//N", "//M")
B64 = re.compile(rb'(?<![A-Za-z0-9+/])(SUQz|//[usNMOP])[A-Za-z0-9+/]{20000,}={0,2}')


def klein(data: bytes) -> bytes:
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", *ARGS, "pipe:1"],
                       input=data, capture_output=True)
    if r.returncode or len(r.stdout) < 1000 or len(r.stdout) >= len(data):
        return data  # bij twijfel het origineel houden
    return r.stdout


def mp3_bestand(pad):
    with open(pad, "rb") as f:
        oud = f.read()
    nieuw = klein(oud)
    if nieuw is not oud:
        with open(pad, "wb") as f:
            f.write(nieuw)
    return len(oud) - len(nieuw)


def html_bestand(pad):
    with open(pad, "rb") as f:
        s = f.read()
    if b"SUQz" not in s and b"//" not in s:
        return 0

    def vervang(m):
        b = m.group(0)
        try:
            data = base64.b64decode(b, validate=True)
        except Exception:
            return b
        nieuw = klein(data)
        return b if nieuw is data else base64.b64encode(nieuw)

    t = B64.sub(vervang, s)
    if t != s:
        with open(pad, "wb") as f:
            f.write(t)
    return len(s) - len(t)


FOTOMAP = os.path.join("tools", "virtuele-microscoop", "fotos")  # catalogus met originelen van 2560 px


def foto(pad):
    """Microscoopfoto's voor de site max. 1920 px (de tool zelf gebruikt fotos/klein/*.webp)."""
    try:
        from PIL import Image
    except ImportError:
        return 0
    oud = os.path.getsize(pad)
    with Image.open(pad) as im:
        if max(im.size) <= 1920:
            return 0
        im = im.convert("RGB")
        im.thumbnail((1920, 1920))
        im.save(pad + ".tmp.jpg", "JPEG", quality=82, progressive=True)
    if os.path.getsize(pad + ".tmp.jpg") < oud:
        os.replace(pad + ".tmp.jpg", pad)
    else:
        os.remove(pad + ".tmp.jpg")
    return oud - os.path.getsize(pad)


def main(map_):
    mp3s, htmls = [], []
    for root, ds, fs in os.walk(map_):
        ds[:] = [d for d in ds if d != ".git"]
        for f in fs:
            p = os.path.join(root, f)
            if f.lower().endswith(".mp3"):
                mp3s.append(p)
            elif f.lower().endswith(".html") and os.path.getsize(p) > 200_000:
                htmls.append(p)
    with ThreadPoolExecutor(max_workers=os.cpu_count() or 2) as ex:
        a = sum(ex.map(mp3_bestand, mp3s))
        b = sum(ex.map(html_bestand, htmls))
    print(f"{len(mp3s)} mp3's: {a / 2**20:.0f} MB kleiner; {len(htmls)} grote HTML's: {b / 2**20:.0f} MB kleiner")
    fm = os.path.join(map_, FOTOMAP)
    try:
        import PIL  # noqa: F401
    except ImportError:
        print("Pillow ontbreekt: microscoopfoto's niet verkleind")
        fm = ""
    if fm and os.path.isdir(fm):
        jpgs = [os.path.join(r, f) for r, _, fs in os.walk(fm) for f in fs if f.lower().endswith((".jpg", ".jpeg"))]
        with ThreadPoolExecutor(max_workers=os.cpu_count() or 2) as ex:
            c = sum(ex.map(foto, jpgs))
        print(f"{len(jpgs)} microscoopfoto's: {c / 2**20:.0f} MB kleiner")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
