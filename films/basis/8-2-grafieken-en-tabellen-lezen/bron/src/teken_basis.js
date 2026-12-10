// ===== Basis biologie: gedeelde celtekeningen voor blok 2 (reeksbibliotheek) =====
// Zelfde cel in 2.1, 2.2 en 2.3, en gelijk aan de opdrachttekeningen (basis/bron/tekeningen.py):
// dierlijke cel = rond-ovaal, kern niet in het midden (paars), mitochondriën koraal, celmembraan lichte dubbele lijn;
// plantencel = afgeronde rechthoek met celwand (groen, dikke ring), membraan er strak tegenaan, grote vacuole (teal),
// kern opzij tegen de rand, bladgroenkorrels langs de rand; bacterie = staafje, celwand teal, DNA paars los kluwen.
// Alle inhoud wordt binnen het membraan geclipt (BEELDAFSPRAKEN: niets steekt buiten de cel).
// Geeft ankerpunten terug voor naamBij(): {kern:[x,y], mito:[x,y], membraan:[x,y], cyto:[x,y], ...}

function _bbPadOvaal(ctx, cx, cy, rx, ry, seed = 4, t = 0) { blob(ctx, cx, cy, rx, ry, 0.045, seed, t); }

function dierlijkeCel(ctx, cx, cy, rx, ry, o = {}) {
  const { a = 1, t = 0, focus = null, toonKern = true, toonMito = true, kernDraden = 0, bol = 0, seed = 4 } = o;
  const s = Math.min(rx / 380, ry / 300);
  const A = n => (focus === null || focus === n || (Array.isArray(focus) && focus.includes(n))) ? 1 : 0.35;
  const kern = [cx + rx * 0.2, cy - ry * 0.12, Math.min(rx, ry) * 0.33];
  const mitos = [[cx - rx * 0.55, cy + ry * 0.25, 120 * s, -0.45], [cx - rx * 0.3, cy - ry * 0.55, 105 * s, 0.35], [cx + rx * 0.45, cy + ry * 0.55, 112 * s, 0.18], [cx - rx * 0.08, cy + ry * 0.62, 95 * s, -1.0]];
  const ank = { kern: [kern[0], kern[1]], mito: [mitos[0][0], mitos[0][1]], membraan: [cx + Math.cos(0.6) * rx, cy + Math.sin(0.6) * ry], cyto: [cx - rx * 0.6, cy - ry * 0.15], mitos };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  // bol-effect (0..1): een iets lichtere rand onder en een schaduwrand, alleen vlakken (geen verloop)
  _bbPadOvaal(ctx, cx, cy, rx, ry, seed, t * 0.3); ctx.fillStyle = rgba('#2A3448', 0.85); ctx.fill();
  if (bol > 0) { ctx.save(); _bbPadOvaal(ctx, cx, cy, rx, ry, seed, t * 0.3); ctx.clip(); ctx.globalAlpha *= bol;
    ctx.beginPath(); ctx.ellipse(cx + rx * 0.18, cy + ry * 0.22, rx * 0.95, ry * 0.9, 0, 0, 6.283); ctx.fillStyle = rgba('#121A26', 0.35); ctx.fill(); ctx.restore(); }
  ctx.save(); _bbPadOvaal(ctx, cx, cy, rx - 8, ry - 8, seed, t * 0.3); ctx.clip();
  ctx.save(); ctx.globalAlpha *= A('cyto');
  for (let i = 0; i < Math.round(rx * ry / 900); i++) { const an = hash(i * 17 + seed) * 6.283, d = Math.sqrt(hash(i * 17 + 1 + seed)); const px = cx + Math.cos(an) * d * rx * 0.92, py = cy + Math.sin(an) * d * ry * 0.92;
    if (Math.hypot(px - kern[0], py - kern[1]) < kern[2] + 14) continue; const w = wander(i, t, 4, 0.6); ctx.fillStyle = rgba(C.ribo, 0.28); ctx.beginPath(); ctx.arc(px + w.x, py + w.y, 2.6 * Math.max(0.7, s), 0, 6.283); ctx.fill(); }
  ctx.restore();
  if (toonMito) mitos.forEach((m, i) => { const w = wander(i + 50, t, 6, 0.4); mitochondrion(ctx, m[0] + w.x, m[1] + w.y, m[2], m[3] + Math.sin(t * 0.3 + i) * 0.05, A('mito')); });
  if (toonKern) { nucleus(ctx, kern[0], kern[1], kern[2], A('kern'), t);
    if (kernDraden > 0) { ctx.save(); ctx.globalAlpha *= kernDraden * A('kern'); ctx.beginPath(); ctx.arc(kern[0], kern[1], kern[2] * 0.9, 0, 6.283); ctx.clip(); // DNA als losse, zacht kronkelende draden (chromatine, grijs: palet B, BEELDAFSPRAKEN 15 en 28 okt 2026)
      ctx.strokeStyle = '#AEB8C8'; ctx.lineWidth = Math.max(1.5, kern[2] * 0.022); ctx.lineCap = 'round';
      for (let k = 0; k < 6; k++) { let px = kern[0] + (hash(k * 5 + 1) - 0.5) * kern[2] * 1.1, py = kern[1] + (hash(k * 5 + 2) - 0.5) * kern[2] * 1.1, an = hash(k * 5 + 3) * 6.283; ctx.beginPath(); ctx.moveTo(px, py);
        for (let j = 0; j < 26; j++) { an += Math.sin(j * 0.7 + k * 1.3 + t * 0.2) * 0.55; px += Math.cos(an) * kern[2] * 0.07; py += Math.sin(an) * kern[2] * 0.07; const dx = px - kern[0], dy = py - kern[1], d = Math.hypot(dx, dy); if (d > kern[2] * 0.8) { an += Math.PI * 0.8; px = kern[0] + dx * 0.8 * kern[2] / d; py = kern[1] + dy * 0.8 * kern[2] / d; } ctx.lineTo(px, py); } ctx.stroke(); }
      ctx.restore(); } }
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= A('membraan'); membrane(ctx, cx, cy, rx, ry, C.er, 0.045, seed, t * 0.3); ctx.restore();
  ctx.restore();
  return ank;
}

function plantenCel(ctx, cx, cy, w, h, o = {}) {
  const { a = 1, t = 0, focus = null, toonWand = true, toonVacuole = true, toonBladgroen = true, toonMito = true, bladgroen = true } = o;
  const A = n => (focus === null || focus === n || (Array.isArray(focus) && focus.includes(n))) ? 1 : 0.35;
  const x0 = cx - w / 2, y0 = cy - h / 2, R = Math.min(w, h) * 0.11, wd = Math.max(10, Math.min(w, h) * 0.04);
  const kern = [x0 + w * 0.16, y0 + h * 0.24, Math.min(w, h) * 0.12];
  const chl = [[0.37, 0.1, 0.05], [0.6, 0.1, -0.05], [0.83, 0.15, 0.35], [0.92, 0.47, 1.57], [0.9, 0.77, 2.0], [0.67, 0.9, 0.05], [0.43, 0.9, -0.1], [0.09, 0.66, 1.5]].map(p => [x0 + w * p[0], y0 + h * p[1], p[2]]);
  const ank = { wand: [x0 + wd * 0.5, cy + h * 0.2], membraan: [x0 + w - wd - 4, cy], kern: [kern[0], kern[1]], vacuole: [cx + w * 0.06, cy + h * 0.04], bladgroen: [chl[1][0], chl[1][1]], cyto: [x0 + w * 0.27, y0 + h - wd - 14], mito: [x0 + w * 0.2, y0 + h * 0.8] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  // celwand
  if (toonWand) { ctx.save(); ctx.globalAlpha *= A('wand'); roundRect(ctx, x0, y0, w, h, R); shape(ctx, rgba(C.groen, 0.22), lighten(C.groen, 0.25), 2); ctx.restore(); }
  // cytoplasma binnen het membraan
  const xi = x0 + wd, yi = y0 + wd, wi = w - 2 * wd, hi = h - 2 * wd;
  roundRect(ctx, xi, yi, wi, hi, Math.max(4, R - wd)); ctx.fillStyle = rgba('#2A3448', 0.95); ctx.fill();
  ctx.save(); roundRect(ctx, xi, yi, wi, hi, Math.max(4, R - wd)); ctx.clip();
  for (let i = 0; i < Math.round(wi * hi / 1400); i++) { const px = xi + hash(i * 7 + 3) * wi, py = yi + hash(i * 7 + 5) * hi; ctx.fillStyle = rgba(C.ribo, 0.25 * A('cyto')); ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 6.283); ctx.fill(); }
  if (toonVacuole) { ctx.save(); ctx.globalAlpha *= A('vacuole'); vacuole(ctx, cx + w * 0.06, cy + h * 0.04, w * 0.33, h * 0.33, 1, o.vacFill || 0.95); ctx.restore(); }
  if (toonBladgroen && bladgroen) chl.forEach((c, i) => chloroplast(ctx, c[0], c[1], Math.min(w, h) * 0.13, A('bladgroen'), c[2] + Math.sin(t * 0.3 + i) * 0.04));
  if (toonMito) { mitochondrion(ctx, x0 + w * 0.2, y0 + h * 0.8, Math.min(w, h) * 0.1, 0.5, A('mito')); mitochondrion(ctx, x0 + w * 0.78, y0 + h * 0.8, Math.min(w, h) * 0.09, -0.6, A('mito')); }
  nucleus(ctx, kern[0], kern[1], kern[2], A('kern'), t);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= A('membraan'); roundRect(ctx, xi, yi, wi, hi, Math.max(4, R - wd)); ctx.strokeStyle = C.er; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.restore();
  return ank;
}

function bacterieCel(ctx, cx, cy, L, H, o = {}) {
  const { a = 1, t = 0, rot = 0, focus = null, toonDNA = true } = o;
  const A = n => (focus === null || focus === n || (Array.isArray(focus) && focus.includes(n))) ? 1 : 0.35;
  const ank = { wand: [cx - L * 0.42, cy - H * 0.42], dna: [cx, cy], cyto: [cx - L * 0.3, cy + H * 0.1] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.rotate(rot);
  const lw = Math.max(1.5, H * 0.06);
  ctx.save(); ctx.globalAlpha *= A('wand'); roundRect(ctx, -L / 2, -H / 2, L, H, H / 2); shape(ctx, rgba(C.teal, 0.18), C.teal, lw); ctx.restore();
  const g = H * 0.07; roundRect(ctx, -L / 2 + g, -H / 2 + g, L - 2 * g, H - 2 * g, H / 2 - g); ctx.fillStyle = rgba('#2A3448', 0.9); ctx.fill(); ctx.strokeStyle = rgba(C.er, 0.9); ctx.lineWidth = Math.max(1, lw * 0.6); ctx.stroke();
  if (H > 40) { ctx.save(); roundRect(ctx, -L / 2 + g, -H / 2 + g, L - 2 * g, H - 2 * g, H / 2 - g); ctx.clip();
    for (let i = 0; i < Math.round(L * H / 500); i++) { const px = (hash(i * 3 + 1) - 0.5) * L * 0.9, py = (hash(i * 3 + 2) - 0.5) * H * 0.8; if (Math.hypot(px / 1.6, py) < H * 0.28) continue; ctx.fillStyle = rgba(C.ribo, 0.3); ctx.beginPath(); ctx.arc(px, py, Math.max(1.2, H * 0.015), 0, 6.283); ctx.fill(); }
    if (toonDNA) { ctx.save(); ctx.globalAlpha *= A('dna'); ctx.strokeStyle = C.kernR; ctx.lineWidth = Math.max(1.2, H * 0.016); ctx.beginPath();
      for (let i = 0; i <= 120; i++) { const u = i / 120 * 6.283 * 5; const rr = H * (0.12 + 0.16 * Math.abs(Math.sin(u * 0.37 + 1))); const px = Math.cos(u) * rr * 1.7 + Math.sin(t * 0.3 + u) * 2, py = Math.sin(u * 1.13) * rr * 0.85; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke(); ctx.restore(); }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// lichtmicroscoop in zijaanzicht (Part C4 labbibliotheek), lijntekening #AFC0D0; s = schaal (1 = ± 360 px hoog). Geeft ankers terug.
function lichtMicroscoop(ctx, x, y, s = 1, o = {}) {
  const { a = 1, hl = null, revolverHoek = 0 } = o; // hl: 'oculair' | 'objectief' | 'preparaat'
  const L = '#AFC0D0';
  const ank = { oculair: [x + 106 * s, y + 18 * s], objectief: [x + 129 * s, y + 188 * s], preparaat: [x + 129 * s, y + 211 * s], tafel: [x + 129 * s, y + 220 * s] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 3 / Math.max(0.6, s) * 0.9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const st = (n) => (hl === n ? C.goud : L);
  ctx.strokeStyle = L; ctx.fillStyle = rgba('#2A3A58', 0.9);
  ctx.beginPath(); ctx.moveTo(188, 330); ctx.bezierCurveTo(198, 290, 206, 250, 200, 214); ctx.bezierCurveTo(194, 170, 176, 130, 150, 104); ctx.lineTo(166, 90); ctx.bezierCurveTo(196, 120, 218, 165, 222, 214); ctx.bezierCurveTo(226, 256, 220, 296, 214, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(128, 150); ctx.rotate(-0.244); ctx.translate(-128, -150);
  roundRect(ctx, 113, 40, 30, 110, 4); ctx.fill(); ctx.stroke();
  roundRect(ctx, 141, 92, 30, 30, 5); ctx.fill(); ctx.stroke(); // houder: verbindt de buis met de arm (beeldreview b23)
  roundRect(ctx, 109, 0, 38, 44, 5); ctx.fill(); ctx.strokeStyle = st('oculair'); ctx.stroke(); ctx.strokeStyle = L;
  ctx.restore();
  ctx.save(); ctx.translate(130, 157); ctx.rotate(revolverHoek); ctx.translate(-130, -157);
  roundRect(ctx, 104, 148, 52, 18, 5); ctx.fill(); ctx.stroke();
  roundRect(ctx, 120, 166, 18, 38, 4); ctx.fill(); ctx.strokeStyle = st('objectief'); ctx.stroke(); ctx.strokeStyle = L;
  roundRect(ctx, 141, 166, 12, 24, 3); ctx.save(); ctx.globalAlpha *= 0.5; ctx.stroke(); ctx.restore();
  ctx.restore();
  roundRect(ctx, 46, 214, 166, 11, 3); ctx.fill(); ctx.stroke();
  roundRect(ctx, 88, 208, 82, 6, 1); ctx.fillStyle = rgba(C.teal, 0.4); ctx.fill(); ctx.strokeStyle = st('preparaat'); ctx.stroke(); ctx.strokeStyle = L; ctx.fillStyle = rgba('#2A3A58', 0.9);
  roundRect(ctx, 112, 225, 34, 12, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(129, 300, 15, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(210, 262, 14, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(210, 262, 5, 0, 6.283); ctx.stroke();
  roundRect(ctx, 30, 330, 230, 24, 8); ctx.fill(); ctx.stroke();
  ctx.restore();
  return ank;
}

// ===== Blok 8 Werken als bioloog: gedeelde proef- en grafiektekeningen (10 dec 2026) =====
// Kleurtaal (alle drie films en de opdrachten): teal = wat je VERANDERT (x-as), koraal = wat je MEET (y-as),
// text2/grijs = wat je GELIJK HOUDT, goud = focus en rekenstap. Echte maten: fles 250 mL ± 14 cm hoog,
// ballon opgeblazen tot ± 22 cm hoog boven de hals (± 12 cm doorsnede); gemeten wordt de hoogte van de ballon, waterbak ± 30 × 20 cm. Bij s = 1 is 1 cm = 20 px.

// Erlenmeyer (250 mL) met gist + suikerwater en een ballon over de hals. (x, yb) = midden onderkant.
// o.ballon = hoogte van de ballon boven de hals in cm (< 3 = slap hangend vel); o.lek = ballon met scheurtje; o.hl = 'ballon' | 'vloeistof' | 'fles'.
// Geeft ankers {ballon, vloeistof, hals, fles}.
function gistFles(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, ballon = 0, t = 0, hl = null, bubbels = true, lek = false, label = null } = o;
  const u = 20 * s, Hf = 14 * u, Bb = 8.5 * u / 2, Nb = 1.4 * u, nh = 3.2 * u; // hoogte, halve bodem, halve hals, halslengte
  const yTop = yb - Hf, ySch = yb - Hf + nh; // bovenkant hals, schouder
  const d = ballon < 3 ? 0 : 0.55 * ballon * u; // o.ballon = HOOGTE van de ballon boven de hals in cm (gemeten met een liniaal); doorsnede ≈ 0,55 × hoogte
  const ank = { fles: [x, yb - Hf * 0.45], vloeistof: [x, yb - 1.6 * u], hals: [x, yTop], ballon: [x, yTop - Math.max(1.2 * u, d * 0.55)] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const pad = () => { ctx.beginPath(); ctx.moveTo(x - Nb, yTop); ctx.lineTo(x - Nb, ySch); ctx.lineTo(x - Bb, yb - 0.5 * u); ctx.quadraticCurveTo(x - Bb, yb, x - Bb + 0.6 * u, yb);
    ctx.lineTo(x + Bb - 0.6 * u, yb); ctx.quadraticCurveTo(x + Bb, yb, x + Bb, yb - 0.5 * u); ctx.lineTo(x + Nb, ySch); ctx.lineTo(x + Nb, yTop); };
  // glas
  pad(); ctx.fillStyle = rgba('#AFC0D0', 0.08); ctx.fill();
  // vloeistof (troebel oker) tot ± 3,5 cm hoog
  ctx.save(); pad(); ctx.clip(); const yv = yb - 3.6 * u;
  ctx.fillStyle = rgba(C.oker, 0.42); ctx.fillRect(x - Bb - 5, yv, 2 * Bb + 10, yb - yv + 5);
  ctx.strokeStyle = rgba(C.oker, 0.9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - Bb, yv); ctx.lineTo(x + Bb, yv); ctx.stroke();
  for (let i = 0; i < 26; i++) { ctx.fillStyle = rgba('#E8D9B5', 0.35); ctx.beginPath(); ctx.arc(x + (hash(i * 3 + 1) - 0.5) * 2 * Bb * 0.85, yv + 6 + hash(i * 3 + 2) * (yb - yv - 12), 1.6 * Math.max(0.7, s), 0, 6.283); ctx.fill(); }
  if (bubbels && ballon > 0) for (let i = 0; i < 7; i++) { const ph = (t * 0.6 + hash(i * 11)) % 1; const by = yb - 0.6 * u - ph * (yb - yv - 0.4 * u);
    ctx.strokeStyle = rgba('#DCE6F0', 0.7 * (1 - ph)); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + (hash(i * 5 + 2) - 0.5) * Bb * 1.2, by, 2.5 * Math.max(0.8, s), 0, 6.283); ctx.stroke(); }
  ctx.restore();
  pad(); ctx.strokeStyle = hl === 'fles' ? C.goud : '#AFC0D0'; ctx.lineWidth = Math.max(2, 3 * s); ctx.stroke();
  // maatstreepjes
  ctx.strokeStyle = rgba('#AFC0D0', 0.5); ctx.lineWidth = 1.5; for (let k = 1; k <= 3; k++) { const yy = yb - k * 2.2 * u; const hw = lerp(Bb, Nb, (yb - yy - 0.5 * u) / (Hf - nh - 0.5 * u)) - 0.5 * u; ctx.beginPath(); ctx.moveTo(x - hw, yy); ctx.lineTo(x - hw + 0.7 * u, yy); ctx.stroke(); }
  // ballon
  const rub = '#D8E2EC';
  ctx.fillStyle = rgba(rub, 0.28); ctx.strokeStyle = hl === 'ballon' ? C.goud : rgba(rub, 0.95); ctx.lineWidth = Math.max(2, 3 * s);
  roundRect(ctx, x - Nb - 3, yTop - 0.9 * u, 2 * Nb + 6, 1.2 * u, 3); ctx.fill(); ctx.stroke(); // rand over de hals
  if (d < 1.0 * u) { // slap: hangend vel
    ctx.beginPath(); ctx.moveTo(x - Nb, yTop - 0.9 * u); ctx.quadraticCurveTo(x - Nb * 0.6, yTop - 2.2 * u, x + 0.2 * u, yTop - 2.6 * u - d * 0.4);
    ctx.quadraticCurveTo(x + 1.4 * u, yTop - 2.0 * u, x + Nb, yTop - 0.9 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    const r = d / 2, cy = yTop - 0.9 * u - r * 0.92 - 0.4 * u;
    ctx.beginPath(); ctx.moveTo(x - Nb * 0.8, yTop - 0.9 * u); ctx.bezierCurveTo(x - Nb, cy + r * 0.8, x - r * 1.02, cy + r * 0.4, x - r, cy);
    ctx.arc(x, cy, r, Math.PI, 0); ctx.bezierCurveTo(x + r * 1.02, cy + r * 0.4, x + Nb, cy + r * 0.8, x + Nb * 0.8, yTop - 0.9 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = rgba('#FFFFFF', 0.35); ctx.lineWidth = Math.max(1.5, 2 * s); ctx.beginPath(); ctx.arc(x - r * 0.3, cy - r * 0.3, r * 0.45, 3.6, 4.6); ctx.stroke();
    if (lek) { ctx.strokeStyle = C.koraal; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + r * 0.55, cy - r * 0.15); ctx.lineTo(x + r * 0.7, cy - r * 0.02); ctx.lineTo(x + r * 0.6, cy + r * 0.12); ctx.stroke(); }
    ank.ballon = [x, cy];
  }
  if (label) metaText(ctx, label, x, yb + 0.9 * u + 14, C.text2, 'center', Math.round(22 * Math.max(0.8, s)));
  ctx.restore();
  return ank;
}

// Bak water met thermometer. (x, yb) = linksonder, w × h in px. o.temp = getal (°C) als label bij de thermometer.
// o.warm 0..1 kleurt het water iets warmer (alleen sfeer). Geeft ankers {water, thermometer}.
function waterbak(ctx, x, yb, w, h, o = {}) {
  const { a = 1, temp = null, warm = 0, hl = null, tekstKleur = C.teal, toonThermo = true } = o;
  const ank = { water: [x + w * 0.5, yb - h * 0.35], thermometer: [x + w - 28, yb - h - 30] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  const yw = yb - h * 0.62;
  ctx.fillStyle = warm > 0 ? `rgba(${Math.round(lerp(46, 170, warm))},${Math.round(lerp(111, 95, warm))},${Math.round(lerp(191, 120, warm))},0.30)` : rgba(C.water, 0.30);
  ctx.fillRect(x + 3, yw, w - 6, yb - yw - 3);
  ctx.strokeStyle = rgba('#DCE6F0', 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 4, yw); ctx.lineTo(x + w - 4, yw); ctx.stroke();
  ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, yb - h); ctx.lineTo(x, yb); ctx.lineTo(x + w, yb); ctx.lineTo(x + w, yb - h); ctx.stroke();
  if (toonThermo) { // thermometer: staaf schuin in de bak, bol onder water
    const tx = x + w - 34, ty0 = yb - h - 46, ty1 = yb - 18;
    ctx.save(); ctx.strokeStyle = hl === 'thermometer' ? C.goud : '#DCE6F0'; ctx.lineWidth = 2.5; ctx.fillStyle = rgba('#DCE6F0', 0.15);
    roundRect(ctx, tx - 7, ty0, 14, ty1 - ty0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.koraal; ctx.beginPath(); ctx.arc(tx, ty1 - 4, 9, 0, 6.283); ctx.fill();
    const f = temp == null ? 0.4 : clamp(temp / 70, 0.05, 1); ctx.fillRect(tx - 2.5, lerp(ty1 - 10, ty0 + 8, f), 5, (ty1 - 10) - lerp(ty1 - 10, ty0 + 8, f));
    ctx.restore();
    if (temp != null) { const lx = tx, ly = ty0 - 14; ctx.save(); ctx.font = `700 34px ${F.tekst}`; ctx.fillStyle = tekstKleur; ctx.textAlign = 'center'; ctx.fillText(`${temp} °C`, lx, ly); ctx.restore(); ank.thermometer = [lx, ly - 12]; }
  }
  ctx.restore();
  return ank;
}

// Assenstelsel met (optioneel) punten, lijn of staven. (x, y) = linksboven van het plotvlak, w × h in px.
// o = {xmin,xmax,ymin,ymax, xstap, ystap, xtitel, ytitel, punten:[[vx,vy],...], p (0..1 hoeveel van de lijn),
//      staven:[[label, waarde],...], toonPunten, toonLijn, kx (kleur x), ky (kleur y), hl:[vx] (aflezen met stippellijnen), hlp 0..1,
//      verbergXTitel, verbergYTitel, labelPx}. Geeft {X(v), Y(v), opLijn(vx)} terug.
function grafiek(ctx, x, y, w, h, o = {}) {
  const { a = 1, xmin = 0, xmax = 10, ymin = 0, ymax = 10, xstap = 1, ystap = 1, xtitel = '', ytitel = '', punten = [], p = 1,
    staven = null, toonPunten = true, toonLijn = true, kx = C.teal, ky = C.koraal, hl = null, hlp = 1, verbergXTitel = false, verbergYTitel = false, labelPx = 26, lijnKleur = C.koraal, assenA = 1 } = o;
  const X = v => x + (v - xmin) / (xmax - xmin) * w, Y = v => y + h - (v - ymin) / (ymax - ymin) * h;
  const opLijn = vx => { for (let i = 0; i < punten.length - 1; i++) { const [x0, y0] = punten[i], [x1, y1] = punten[i + 1]; if (vx >= x0 && vx <= x1) return lerp(y0, y1, (vx - x0) / (x1 - x0)); } return null; };
  const r = { X, Y, opLijn };
  if (a <= 0.01) return r;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // raster
  ctx.save(); ctx.globalAlpha *= assenA;
  ctx.strokeStyle = rgba(C.line, 0.16); ctx.lineWidth = 1.5;
  for (let v = ymin + ystap; v <= ymax + 1e-9; v += ystap) { ctx.beginPath(); ctx.moveTo(x, Y(v)); ctx.lineTo(x + w, Y(v)); ctx.stroke(); }
  // assen
  ctx.lineWidth = 3; ctx.strokeStyle = kx; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w + 18, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w + 18, y + h); ctx.lineTo(x + w + 6, y + h - 7); ctx.moveTo(x + w + 18, y + h); ctx.lineTo(x + w + 6, y + h + 7); ctx.stroke();
  ctx.strokeStyle = ky; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y - 18); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x - 7, y - 6); ctx.moveTo(x, y - 18); ctx.lineTo(x + 7, y - 6); ctx.stroke();
  ctx.font = `600 ${labelPx}px ${F.tekst}`; ctx.fillStyle = C.text2; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  if (!staven) for (let v = xmin; v <= xmax + 1e-9; v += xstap) { ctx.strokeStyle = kx; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(v), y + h); ctx.lineTo(X(v), y + h + 9); ctx.stroke(); ctx.fillText(String(v).replace('.', ','), X(v), y + h + 14); }
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let v = ymin; v <= ymax + 1e-9; v += ystap) { ctx.strokeStyle = ky; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 9, Y(v)); ctx.lineTo(x, Y(v)); ctx.stroke(); ctx.fillText(String(v).replace('.', ','), x - 16, Y(v)); }
  if (!verbergXTitel && xtitel) { ctx.font = `700 ${labelPx + 2}px ${F.tekst}`; ctx.fillStyle = kx; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(xtitel, x + w / 2, y + h + labelPx + 26); }
  if (!verbergYTitel && ytitel) { ctx.save(); ctx.translate(x - 16 - labelPx * 2.4, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.font = `700 ${labelPx + 2}px ${F.tekst}`; ctx.fillStyle = ky; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(ytitel, 0, 0); ctx.restore(); }
  ctx.restore();
  if (staven) { // staafdiagram: losse groepen gelijk verdeeld
    const n = staven.length, bw = w / n * 0.5;
    staven.forEach(([lab, v], i) => { const cx = x + w * (i + 0.5) / n, f = clamp(p * n - i, 0, 1); const yy = Y(ymin + (v - ymin) * ease(f));
      ctx.fillStyle = rgba(lijnKleur, 0.55); ctx.strokeStyle = lijnKleur; ctx.lineWidth = 2.5; ctx.fillRect(cx - bw / 2, yy, bw, y + h - yy); ctx.strokeRect(cx - bw / 2, yy, bw, y + h - yy);
      ctx.font = `600 ${labelPx}px ${F.tekst}`; ctx.fillStyle = C.text2; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(lab, cx, y + h + 14); });
  } else if (punten.length) {
    const n = punten.length;
    if (toonLijn && p > 0) { // lijn tekent mee met p
      const tot = p * (n - 1); ctx.strokeStyle = lijnKleur; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(X(punten[0][0]), Y(punten[0][1]));
      for (let i = 1; i < n; i++) { const f = clamp(tot - (i - 1), 0, 1); if (f <= 0) break; const [x0, y0] = punten[i - 1], [x1, y1] = punten[i]; ctx.lineTo(X(lerp(x0, x1, f)), Y(lerp(y0, y1, f))); }
      ctx.stroke();
    }
    if (toonPunten) punten.forEach(([vx, vy], i) => { const f = toonLijn ? clamp(p * (n - 1) - i + 1, 0, 1) : clamp(p * n - i, 0, 1); if (f <= 0) return;
      ctx.fillStyle = C.bgSchema; ctx.strokeStyle = lijnKleur; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(X(vx), Y(vy), 8 * ease(Math.min(1, f * 2)), 0, 6.283); ctx.fill(); ctx.stroke(); });
  }
  if (hl != null && hlp > 0) { // aflezen: omhoog vanaf de x-as, dan opzij naar de y-as
    hl.forEach(vx => { const vy = opLijn(vx); if (vy == null) return; ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.setLineDash([10, 9]);
      const f1 = clamp(hlp * 2, 0, 1), f2 = clamp(hlp * 2 - 1, 0, 1);
      ctx.beginPath(); ctx.moveTo(X(vx), y + h); ctx.lineTo(X(vx), lerp(y + h, Y(vy), f1)); ctx.stroke();
      if (f2 > 0) { ctx.beginPath(); ctx.moveTo(X(vx), Y(vy)); ctx.lineTo(lerp(X(vx), x, f2), Y(vy)); ctx.stroke(); }
      ctx.setLineDash([]); ctx.fillStyle = C.goud; ctx.beginPath(); ctx.arc(X(vx), Y(vy), 7 * f1, 0, 6.283); ctx.fill(); ctx.restore(); });
  }
  ctx.restore();
  return r;
}

// Tabel met kop en eenheid. (x, y) = linksboven. kol = [{kop, eenheid, w, kleur}], rijen = [[...], ...].
// o.p 0..1 = hoeveel rijen al zichtbaar; o.hl = index van een rij die goud oplicht; o.hlKop = kolomindex waarvan de kop oplicht.
function tabel(ctx, x, y, kol, rijen, o = {}) {
  const { a = 1, p = 1, rijH = 64, kopH = 92, hl = null, hlKop = null, px = 34, leeg = [] } = o;
  const Wt = kol.reduce((s, k) => s + k.w, 0), Ht = kopH + rijen.length * rijH;
  const ank = { rij: i => [x + Wt / 2, y + kopH + (i + 0.5) * rijH], kop: j => [x + kol.slice(0, j).reduce((s, k) => s + k.w, 0) + kol[j].w / 2, y + kopH / 2], breed: Wt, hoog: Ht };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(C.fill, 0.75); roundRect(ctx, x, y, Wt, Ht, 12); ctx.fill();
  let cx = x;
  kol.forEach((k, j) => { const kl = k.kleur || C.text;
    if (hlKop === j) { ctx.fillStyle = rgba(C.goud, 0.22); ctx.fillRect(cx + 2, y + 2, k.w - 4, kopH - 4); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `700 ${px - 2}px ${F.tekst}`; ctx.fillStyle = kl; ctx.fillText(k.kop, cx + k.w / 2, y + kopH * 0.46);
    if (k.eenheid) { ctx.font = `600 ${px - 6}px ${F.meta}`; ctx.fillStyle = hlKop === j ? C.goud : kl; ctx.fillText(`(${k.eenheid})`, cx + k.w / 2, y + kopH * 0.82); }
    if (j > 0) { ctx.strokeStyle = rgba(C.line, 0.45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, y + 10); ctx.lineTo(cx, y + Ht - 10); ctx.stroke(); }
    cx += k.w; });
  ctx.strokeStyle = rgba(C.line, 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + 8, y + kopH); ctx.lineTo(x + Wt - 8, y + kopH); ctx.stroke();
  rijen.forEach((r, i) => { const f = clamp(p * rijen.length - i, 0, 1); if (f <= 0) return; const ry = y + kopH + i * rijH;
    ctx.save(); ctx.globalAlpha *= ease(f);
    if (hl === i) { ctx.fillStyle = rgba(C.goud, 0.2); ctx.fillRect(x + 4, ry + 3, Wt - 8, rijH - 6); }
    let cx2 = x; r.forEach((v, j) => { ctx.font = `600 ${px}px ${F.tekst}`; ctx.fillStyle = hl === i ? C.goud : C.text; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (!leeg.some(([li, lj]) => li === i && lj === j)) ctx.fillText(String(v), cx2 + kol[j].w / 2, ry + rijH / 2); cx2 += kol[j].w; });
    if (i < rijen.length - 1) { ctx.strokeStyle = rgba(C.line, 0.2); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 10, ry + rijH); ctx.lineTo(x + Wt - 10, ry + rijH); ctx.stroke(); }
    ctx.restore(); });
  ctx.strokeStyle = rgba(C.line, 0.6); ctx.lineWidth = 2; roundRect(ctx, x, y, Wt, Ht, 12); ctx.stroke();
  ctx.restore();
  return ank;
}

// Binas als dik tabellenboek (A4, ± 2,5 cm dik), schuin van voren. (x, yb) = midden onderkant; s = 1 → 30 cm hoog = 300 px (1 cm = 10 px).
// o.hl = 'register' laat de achterste bladzijden goud oplichten.
function binasBoek(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, hl = null } = o;
  const h = 300 * s, b = 210 * s, d = 26 * s;
  const ank = { boek: [x, yb - h / 2], register: [x + b / 2 + d * 0.5, yb - h * 0.4], rug: [x - b / 2, yb - h / 2] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const x0 = x - b / 2, y0 = yb - h;
  ctx.fillStyle = '#E8E4D8'; ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d, y0 + d * 0.6); ctx.lineTo(x0 + b + d, yb + d * 0.6 - 4); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#8A8676', 0.6); ctx.lineWidth = 1; for (let i = 1; i < 9; i++) { const xx = x0 + b + d * i / 9; ctx.beginPath(); ctx.moveTo(xx, y0 + d * 0.6 * i / 9 + 2); ctx.lineTo(xx, yb + d * 0.6 * i / 9 - 3); ctx.stroke(); }
  if (hl === 'register') { ctx.fillStyle = rgba(C.goud, 0.55); ctx.beginPath(); ctx.moveTo(x0 + b + d * 0.72, y0 + d * 0.43); ctx.lineTo(x0 + b + d, y0 + d * 0.6); ctx.lineTo(x0 + b + d, yb + d * 0.6 - 4); ctx.lineTo(x0 + b + d * 0.72, yb + d * 0.43); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#1F4E8C'; roundRect(ctx, x0, y0, b, h, 6 * s); ctx.fill(); ctx.strokeStyle = '#5B86C4'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2F2EE'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `800 ${Math.round(46 * s)}px ${F.tekst}`; ctx.fillText('BINAS', x, y0 + h * 0.3);
  ctx.font = `600 ${Math.round(15 * s)}px ${F.meta}`; ctx.fillStyle = rgba('#F2F2EE', 0.8); ctx.fillText('TABELLENBOEK', x, y0 + h * 0.3 + 26 * s);
  ctx.strokeStyle = rgba('#F2F2EE', 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 24 * s, y0 + h * 0.3 + 42 * s); ctx.lineTo(x0 + b - 24 * s, y0 + h * 0.3 + 42 * s); ctx.stroke();
  ctx.restore();
  return ank;
}

// Gistcellen voor in een zoomcirkel (Micro): ovale cellen ± 5–10 µm met knopjes. (cx, cy) = midden, r = straal van het veld.
function gistCellen(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, n = 9 } = o;
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const an = hash(i * 7 + 3) * 6.283, dd = Math.sqrt(hash(i * 7 + 4)) * r * 0.72; const w = wander(i + 200, t, 5, 0.3);
    const px = cx + Math.cos(an) * dd + w.x, py = cy + Math.sin(an) * dd + w.y, rr = r * (0.12 + 0.05 * hash(i * 7 + 5)), rot = hash(i * 7 + 6) * 3;
    ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
    ctx.fillStyle = rgba(C.oker, 0.35); ctx.strokeStyle = rgba('#E8D9B5', 0.9); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * 0.78, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgba(C.kern, 0.55); ctx.beginPath(); ctx.arc(-rr * 0.2, 0, rr * 0.28, 0, 6.283); ctx.fill();
    if (i % 3 === 0) { ctx.fillStyle = rgba(C.oker, 0.35); ctx.beginPath(); ctx.ellipse(rr * 1.18, -rr * 0.1, rr * 0.38, rr * 0.32, 0, 0, 6.283); ctx.fill(); ctx.stroke(); } // knopje (knopvorming)
    ctx.restore(); }
  ctx.restore();
}
