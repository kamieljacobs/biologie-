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
// ballon opgeblazen tot ± 22 cm omtrek (± 7 cm doorsnede), waterbak ± 30 × 20 cm. Bij s = 1 is 1 cm = 20 px.

// Erlenmeyer (250 mL) met gist + suikerwater en een ballon over de hals. (x, yb) = midden onderkant.
// o.ballon = omtrek in cm (0 = slap); o.lek = ballon met scheurtje; o.hl = 'ballon' | 'vloeistof' | 'fles'.
// Geeft ankers {ballon, vloeistof, hals, fles}.
function gistFles(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, ballon = 0, t = 0, hl = null, bubbels = true, lek = false, label = null } = o;
  const u = 20 * s, Hf = 14 * u, Bb = 8.5 * u / 2, Nb = 1.4 * u, nh = 3.2 * u; // hoogte, halve bodem, halve hals, halslengte
  const yTop = yb - Hf, ySch = yb - Hf + nh; // bovenkant hals, schouder
  const d = Math.max(0, ballon) / Math.PI * u; // doorsnede ballon in px (omtrek in cm)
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

// ---- blok 5 Je lichaam als systeem
// ===== Basis biologie, blok 5 'Je lichaam als systeem': gedeelde reekstekeningen (10 dec 2026) =====
// Voor 5.1 De orgaanstelsels, 5.2 Bloed, hart en longen, 5.3 Regelen: zenuwen en hormonen, en de opdrachten.
// Alle functies tekenen GEEN tekst: labels zet de filmhelper zelf met naamBij() op de ankers die terugkomen.
// Alle functies: o.a (0..1, doorzichtigheid), o.t (seconden, voor rustige beweging). Geen gloed, geen verloop (Part C).
//
// KLEUREN (const B5; reeksbrief SERIES COLOURS):
//   bloed met zuurstof B5.rood '#D9544A' · bloed met weinig zuurstof B5.donker '#8A2E48' (donker-/paarsrood, NOOIT blauw)
//   zuurstof = teal-stipjes (C.teal) · koolstofdioxide = grijze stipjes (B5.co2 '#9AA3B2') · voedingsstoffen/suiker = oker (C.oker)
//   zenuwimpuls = goud lichtflits (C.goud) · hormoon = paarse stipjes (C.paars) · focus/oplichten = goud (C.goud)
//   Stelselkleuren in lichaamOrganen (rustig, elk stelsel één familie):
//     spijs   oker      maag '#D9AE6A', dunne darm '#E0C48C', dikke darm '#B08A4E', lever roodbruin '#9C5A3C', slokdarm '#C99E68'
//     adem    teal      longen '#3F6F8C' met rand '#8CC3DE', luchtpijp '#A9CFE3'
//     bloed   rood      hart en slagaders B5.rood, aders B5.donker
//     uitsch  groen     nieren '#6FAF84', urineleiders en blaas '#8CC79B'
//     zenuw   ivoor     hersenen '#D8C7CC' (roze-grijs), ruggenmerg en zenuwen '#E9E3D6'
//     hormoon paars     klieren C.paars (hypofyse, schildklier, bijnieren, eilandjes in de alvleesklier)
//
// API
// lichaamOrganen(ctx, cx, yb, h, o) → ankers
//   Vooraanzicht van een tiener (rustig anatomisch silhouet, echte verhoudingen: hoofd = 1/7,3 van de lengte; maten in
//   'hoofdhoogtes' HH = h/7,3, bij 1,65 m is 1 HH ± 22,6 cm). cx = midden, yb = onder de voeten, h = lengte in px.
//   Huid en haar van een castpersonage (o.wie, standaard 'noor'), eenvoudig gezicht, sporttopje en korte broek.
//   'Links' = links in het lichaam = RECHTS in beeld: hart iets naar rechts in beeld, maag rechts boven in de buik, lever links boven.
//   o.stelsels = {spijs, adem, bloed, uitsch, zenuw, hormoon} 0..1 (ontbrekend = 1; o.uit:'leeg' = alles 0: alleen het silhouet)
//   o.licht    = orgaan of stelsel dat goud oplicht (en vooraan getekend wordt): 'hersenen','ruggenmerg','zenuwen','luchtpijp','longen',
//                'hart','slagaders','aders','slokdarm','maag','lever','alvleesklier','dunneDarm','dikkeDarm','darmen','nieren','blaas',
//                'schildklier','hypofyse','bijnieren', of een stelselnaam; ook een lijst
//   o.dimRest  = doorzichtigheid van de rest als er iets oplicht (standaard 1 = niet dimmen; 0.35 = dimmen volgens Part C)
//   o.hoofd    = 'kijkje' (hersenen in een venstertje boven de wenkbrauwen, gezicht blijft heel) | 'dicht' (geen hersenen in het hoofd:
//                teken ze dan in een zoomCircle naast het hoofd met b5Hersenen)
//   o.t        = tijd: ademen (4 s per ademhaling) en hartslag (0,85 s); o.beweeg:false = stil; o.adem / o.klop = sterkte 0..1 (standaard 1)
//   o.outfit   = {top, broek} kleuren (standaard rustig leigrijs topje, donkere broek)
//   Ankers [x,y]: hoofd, hersenen, hypofyse, ruggenmerg, schildklier, luchtpijp, longR (in beeld links), longL (in beeld rechts), longen,
//   hart, maag, lever, alvleesklier, dunneDarm, dikkeDarm, nierR, nierL, nieren, bijnieren, blaas, romp, hand (in beeld rechts); HH (px).
// b5Hersenen(ctx, cx, cy, w, o)   hersenen in vooraanzicht (twee hersenhelften, rustige windingen) voor in een zoomcirkel; o.licht (bool), o.a
// hartSchema(ctx, x, y, s, o) → ankers
//   Hart in doorsnede, schematisch, midden (x,y); s = 1 → ± 360 × 420 px (met vaten ± 620 × 560). Rechterhelft = IN BEELD LINKS,
//   donkerrood bloed; linkerhelft = in beeld rechts, rood bloed; tussenschot ertussen; linkerwand dikker dan rechterwand.
//   Aan elke kant een ader die van opzij binnenkomt en een slagader die naar boven weggaat (geen kleppen of boezems/kamers bij naam).
//   o.pomp 0..1 = samenknijpen (of o.klop:true → klopt vanzelf op o.t, 0,85 s) · o.pijlen 0..1 = stroompijlen (lopen mee op o.t)
//   o.licht = 'rechts'|'links'|'tussenschot'|'aders'|'slagaders' · o.a
//   Ankers: rechts, links, tussenschot, aderR, slagaderR, aderL, slagaderL, top, onder.
// longenSchema(ctx, cx, cy, s, o) → ankers
//   Luchtpijp, vertakkende luchtwegen, twee longen en het middenrif; s = 1 → ± 620 × 600 px.
//   o.inadem 0..1 (middenrif zakt en wordt platter, longen worden groter) · o.lucht 0..1 = teal stipjes die mee in en uit stromen (o.t)
//   o.licht = 'luchtpijp'|'longen'|'middenrif'|'luchtwegen' · o.a.  Ankers: luchtpijp, luchtwegen, longR, longL, middenrif, blaasjes (voor een zoomcirkel).
// longblaasje(ctx, cx, cy, r, o) → ankers      (Micro, bedoeld voor binnen een zoomCircle met straal r)
//   o.zoom = 'trosje' (standaard: trosje longblaasjes ± 0,2 mm aan een luchtwegtakje, met een haarvat eromheen; het haarvat is ± 2× te dik
//            getekend zodat de rode bloedcellen zichtbaar zijn: zet er 'vergroot' bij) | 'wand' (één blaaswand met haarvat erlangs, rode
//            bloedcellen op echte verhouding tot het haarvat, één voor één)
//   Rode bloedcellen kleuren van donkerrood naar rood terwijl ze langs het blaasje gaan; teal stipjes (zuurstof) gaan het bloed in,
//   grijze stipjes (koolstofdioxide) eruit. o.t · o.gassen 0..1 · o.achtergrond (standaard true: vult de cirkel met Micro-blauwzwart) · o.a
//   Ankers: blaasje, haarvat, inkomend (donkerrood), uitgaand (rood), luchtweg.
// bloedbaan(ctx, x, y, w, h, o) → ankers
//   Schema dubbele bloedsomloop in het vak (x,y,w,h) (ontwerpmaat 1000 × 1000, uniform geschaald en gecentreerd): longen boven, hart midden
//   (twee helften), lichaam (weefsel met haarvaten) onder. Links in beeld alles donkerrood (rechterhelft), rechts alles rood (linkerhelft).
//   Slagaders met dikke wand, aders met dunne wand, haarvaten dun; rode bloedcellen stromen rond op o.t (o.stroom 0..1, o.snel).
//   o.licht = 'long'|'lichaam'|'hart'|'rechts'|'links'|'slagader'|'ader'|'haarvat'|'longslagader'|'longader'|'aorta'|'holleAder'
//   o.dimRest (standaard 1) · o.pijlen 0..1 (richtingspijltjes langs de buizen) · o.a
//   Ankers: long, lichaam, hart, rechts, links, longslagader, longader, aorta, holleAder, haarvatLong, haarvatLichaam.
// rodeBloedcellen(ctx, cx, cy, r, o) → ankers
//   Groepje rode bloedcellen (schijf met deuk; sommige van opzij als halter) in plasma, binnen een rond veld met straal r.
//   o.n (standaard 9) · o.zuurstof 0..1 (donkerrood → rood, standaard 1) · o.voeding 0..1 (oker stipjes in het plasma)
//   o.afval 0..1 (grijze stipjes) · o.plasma (standaard true: lichtgeel plasmaveld) · o.t (rustig drijven) · o.a.  Ankers: cel, plasma.
// zenuwbaan(ctx, o) → ankers
//   Schema reflexboog: hand op een hete plaat (zintuig in de huid van de vingertop) → gevoelszenuw langs de arm → ruggenmerg (band met
//   wervels, loopt omhoog naar de hersenen) → bewegingszenuw terug → armspier (biceps). Ontwerpmaat 1600 × 780 px vanaf (o.x, o.y),
//   schaal o.s (standaard x 160, y 90, s 1).
//   o.impuls 0..1 = goud flitsje: 0–0,5 vingertop → ruggenmerg, 0,5–1 ruggenmerg → spier (spier trekt samen bij aankomst)
//   o.hersen 0..1 = flitsje van het ruggenmerg omhoog naar de hersenen (pas daarna: je voelt het later); hersenen lichten op bij 1
//   o.trek 0..1 = onderarm trekt omhoog weg van de plaat · o.prikkel 'heet' (standaard) | 'geen' · o.licht 'zintuig'|'zenuwIn'|'ruggenmerg'|
//   'zenuwUit'|'spier'|'hersenen' · o.t · o.a.  Ankers: zintuig, zenuwIn, ruggenmerg, zenuwUit, spier, hersenen, hand, plaat.
// zenuwcel(ctx, x, y, s, o) → ankers
//   Eén zenuwcel, rustig: cellichaam met kern (x,y), 5 vertakte uitlopers naar links, één lange uitloper naar rechts met eindknopjes.
//   s = 1 → lange uitloper o.L px (standaard 760). o.impuls 0..1 = goud bandje langs de lange uitloper · o.licht 'cellichaam'|'uitloper'
//   o.rot (rad) · o.t · o.a.  Ankers: cellichaam, kern, uitloper, eind, korteUitlopers.
// hormoonRoute(ctx, o) → ankers
//   Schema: hormoonklier links → bloedvat (rood, horizontaal) met paarse stipjes die meestromen → doelcellen rechts boven en onder het vat.
//   Ontwerpmaat 1600 × 560 px vanaf (o.x, o.y), schaal o.s (standaard 160, 220, 1).
//   o.klier 'alvleesklier' (standaard; eilandjes paars) | 'schildklier' | 'bijnier' | 'klier' (eenvoudige vorm)
//   o.fase 0..1: 0–0,25 klier maakt hormoon · 0,25–0,6 hormoon stroomt mee · 0,6–0,75 hormoon zet zich vast op de doelcellen ·
//   0,75–1 de doelcellen reageren: oker suikerstipjes (zeshoekjes) gaan uit het bloed de cellen in
//   o.t (stroming) · o.licht 'klier'|'bloedvat'|'doelcel' · o.a.  Ankers: klier, bloedvat, hormoon, doelcel, doelcel2.
//
// Echte maten (reeksbrief): hart ± 12 cm, longen ± 25 cm hoog, nieren ± 11 cm, hersenen ± 15 cm lang, ruggenmerg ± 45 cm,
// longblaasje ± 0,2 mm, rode bloedcel 7–8 µm, haarvat 5–10 µm. lichaamOrganen volgt die maten bij 1,65 m.

const B5 = { rood: '#D9544A', roodL: '#F08E80', donker: '#8A2E48', donkerL: '#C0607E', co2: '#9AA3B2', plasma: '#E8D49A',
  maag: '#D9AE6A', dun: '#E0C48C', dik: '#B08A4E', lever: '#9C5A3C', slok: '#C99E68', long: '#3F6F8C', longR: '#8CC3DE', lucht: '#A9CFE3',
  nier: '#6FAF84', nierR: '#A6D9B4', blaas: '#8CC79B', brein: '#D8C7CC', breinS: '#A8949A', zenuw: '#E9E3D6', klier: '#8C7BBF', klierR: '#B5A8DD',
  wand: '#C78578', wandR: '#E2AFA2', spier: '#B9524C', spierR: '#D9847A', bot: '#E6DFCF', botS: '#B8AF9A', holte: '#2A2232', top: '#4A5A78', broek: '#2A2F3E' };

// ---------- hulpjes (alleen voor dit blok) ----------
function _b5hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function _b5mix(a, b, u) { const A = _b5hex(a), B = _b5hex(b); u = clamp(u, 0, 1); return `rgb(${Math.round(A[0] + (B[0] - A[0]) * u)},${Math.round(A[1] + (B[1] - A[1]) * u)},${Math.round(A[2] + (B[2] - A[2]) * u)})`; }
function _b5mixHex(a, b, u) { const A = _b5hex(a), B = _b5hex(b); u = clamp(u, 0, 1); return '#' + [0, 1, 2].map(i => Math.round(A[i] + (B[i] - A[i]) * u).toString(16).padStart(2, '0')).join(''); }
// vloeiend pad (Catmull-Rom) door punten in px
function _b5pad(ctx, P, closed = true) { const n = P.length; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); const N = closed ? n : n - 1;
  for (let i = 0; i < N; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n]; const a0 = (!closed && i === 0) ? p1 : p0, a3 = (!closed && i === n - 2) ? p2 : p3;
    ctx.bezierCurveTo(p1[0] + (p2[0] - a0[0]) / 6, p1[1] + (p2[1] - a0[1]) / 6, p2[0] - (a3[0] - p1[0]) / 6, p2[1] - (a3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (closed) ctx.closePath(); }
// dichte, vloeiende polylijn door punten (voor buizen en bewegende deeltjes)
function _b5dicht(P, per = 12) { const out = []; const m = P.length; if (m < 2) return P.slice();
  for (let i = 0; i < m - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m - 1, i + 2)];
    for (let k = 0; k < per; k++) { const s = k / per, s2 = s * s, s3 = s2 * s; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(P[m - 1]); return out; }
function _b5len(D) { const L = [0]; for (let i = 1; i < D.length; i++) L.push(L[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1])); return L; }
// punt + richting op fractie u van een dichte polylijn (L = _b5len(D))
function _b5op(D, L, u) { const tot = L[L.length - 1], d = clamp(u, 0, 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(D[i - 1][0], D[i][0], k), lerp(D[i - 1][1], D[i][1], k), Math.atan2(D[i][1] - D[i - 1][1], D[i][0] - D[i - 1][0])]; }
function _b5lijn(ctx, D, col, w, cap = 'round') { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.beginPath(); D.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
function _b5stip(ctx, x, y, r, col, rand) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = col; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = 1; ctx.stroke(); } }
// open pijlpunt (Part C: open kop)
function _b5kop(ctx, x, y, an, k, col, lw) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  ctx.moveTo(x - k * Math.cos(an - 0.5), y - k * Math.sin(an - 0.5)); ctx.lineTo(x, y); ctx.lineTo(x - k * Math.cos(an + 0.5), y - k * Math.sin(an + 0.5)); ctx.stroke(); }
// pijl langs een gebogen pad (dichte punten), van u0 tot u1
function _b5pijlPad(ctx, D, L, u0, u1, col, lw = 4, kop = 16) { const n = 24; const pts = []; for (let i = 0; i <= n; i++) pts.push(_b5op(D, L, lerp(u0, u1, i / n)));
  _b5lijn(ctx, pts, col, lw); const e = pts[n]; _b5kop(ctx, e[0], e[1], e[2], kop, col, lw); }
// rode bloedcel: schijf met deuk; kant 0 = van boven, 1 = van opzij (halter)
function _b5rbc(ctx, x, y, r, an, kant, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(an);
  if (kant < 0.6) { const ry = r * lerp(1, 0.55, kant / 0.6); ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, 6.283); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = _b5mix(col.startsWith('#') ? col : B5.rood, '#FFFFFF', 0.3); ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, ry * 0.45, 0, 0, 6.283); ctx.fillStyle = rgba('#3A0E18', 0.3); ctx.fill(); }
  else { const w = r, hh = r * 0.3; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w, -hh * 1.25, -w * 0.4, -hh * 1.2, 0, -hh * 0.55); ctx.bezierCurveTo(w * 0.4, -hh * 1.2, w, -hh * 1.25, w, 0);
    ctx.bezierCurveTo(w, hh * 1.25, w * 0.4, hh * 1.2, 0, hh * 0.55); ctx.bezierCurveTo(-w * 0.4, hh * 1.2, -w, hh * 1.25, -w, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = _b5mix(col.startsWith('#') ? col : B5.rood, '#FFFFFF', 0.3); ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke(); }
  ctx.restore(); }
function _b5zeshoek(ctx, x, y, r, col, rand) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + 0.52; const px = x + Math.cos(an) * r, py = y + Math.sin(an) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = 1.2; ctx.stroke(); } }
function _b5isLicht(licht, ...namen) { if (!licht) return false; const L = Array.isArray(licht) ? licht : [licht]; return namen.some(n => L.includes(n)); }
// vorm vullen; licht = goud rand en een goud-getinte vulling (geen gloed)
function _b5vorm(ctx, P, fill, rand, lw, licht, closed = true) { _b5pad(ctx, P, closed); ctx.fillStyle = licht ? _b5mix(fill, C.goud, 0.35) : fill; ctx.fill(); ctx.strokeStyle = licht ? C.goud : rand; ctx.lineWidth = licht ? Math.max(4, lw * 2.2) : lw; ctx.stroke(); }

// ---------- hersenen in vooraanzicht (ook los te gebruiken in een zoomcirkel) ----------
function b5Hersenen(ctx, cx, cy, w, o = {}) {
  const { a = 1, licht = false } = o; if (a <= 0.01) return; const k = w / 0.66;
  const R = [[0, -0.17], [0.17, -0.17], [0.29, -0.09], [0.33, 0.05], [0.31, 0.17], [0.22, 0.21], [0.1, 0.18], [0.02, 0.16]];
  ctx.save(); ctx.globalAlpha *= a;
  for (const s of [-1, 1]) { const P = R.map(p => [cx + s * (p[0] + 0.006) * k, cy + p[1] * k]).concat([[cx + s * 0.006 * k, cy + 0.16 * k]]);
    _b5vorm(ctx, P, B5.brein, B5.breinS, Math.max(1.2, k * 0.007), licht);
    ctx.save(); _b5pad(ctx, P); ctx.clip(); ctx.globalAlpha *= 0.7; // enkele rustige windingen
    for (let i = 0; i < 5; i++) { const y0 = -0.11 + i * 0.065; const pts = []; for (let q = 0; q <= 8; q++) { const u = q / 8; pts.push([cx + s * (0.04 + u * 0.27) * k, cy + (y0 + Math.sin(u * 9 + i * 1.7) * 0.018 + u * 0.03) * k]); } _b5lijn(ctx, pts, B5.breinS, Math.max(1, k * 0.006)); }
    ctx.restore(); }
  ctx.restore(); }

// ---------- lichaamOrganen ----------
function lichaamOrganen(ctx, cx, yb, h, o = {}) {
  const { a = 1, t = 0, licht = null, wie = 'noor', hoofd = 'kijkje', beweeg = true, dimRest = 1 } = o;
  const st = Object.assign({ spijs: 1, adem: 1, bloed: 1, uitsch: 1, zenuw: 1, hormoon: 1 }, o.stelsels || {});
  if (o.uit === 'leeg') for (const k in st) st[k] = 0;
  const HH = h / 7.3, top = yb - h;
  const P = (x, y) => [cx + x * HH, top + y * HH], Ps = pts => pts.map(p => P(p[0], p[1]));
  const sym = R => R.concat(R.slice().reverse().filter(p => p[0] !== 0).map(p => [-p[0], p[1]]));
  const ank = { HH, hoofd: P(0, 0.5), hersenen: P(0, 0.25), hypofyse: P(0, 0.43), ruggenmerg: P(0, 1.05), schildklier: P(0, 1.2), luchtpijp: P(0, 1.1),
    longR: P(-0.42, 1.95), longL: P(0.46, 1.9), longen: P(0, 1.95), hart: P(0.08, 2.1), maag: P(0.36, 2.58), lever: P(-0.4, 2.42), alvleesklier: P(0.2, 2.8),
    dunneDarm: P(0, 3.33), dikkeDarm: P(-0.47, 3.25), nierR: P(-0.36, 2.92), nierL: P(0.36, 2.86), nieren: P(0, 2.9), bijnieren: P(-0.34, 2.66), blaas: P(0, 3.86),
    romp: P(0, 2.6), hand: P(1.28, 4.45) };
  if (a <= 0.01) return ank;
  const cast = (typeof CAST !== 'undefined' && CAST[wie]) || { huid: '#D9A982', haar: '#3A2418', wenkbrauw: '#2A1A12' };
  const huid = cast.huid, huidS = _b5mixHex(huid, '#3A2418', 0.14), haar = cast.haar, ink = _b5mixHex(huid, '#1A100A', 0.7);
  const kl = Object.assign({ top: B5.top, broek: B5.broek }, o.outfit || {});
  const br = beweeg ? Math.sin(t * 6.283 / 4) * (o.adem ?? 1) : 0; // ademen: 4 s
  const klop = beweeg ? Math.pow(Math.max(0, Math.sin(t * 6.283 / 0.85)), 4) * (o.klop ?? 1) : 0;
  const maxSt = Math.max(st.spijs, st.adem, st.bloed, st.uitsch, st.zenuw, st.hormoon);
  const isL = (...n) => _b5isLicht(licht, ...n);
  const A = (stelsel, ...namen) => { const v = Array.isArray(stelsel) ? Math.max(...stelsel.map(s => st[s])) : st[stelsel]; if (!licht) return v; return v * (isL(...namen, ...(Array.isArray(stelsel) ? stelsel : [stelsel])) ? 1 : dimRest); };
  const lw = Math.max(1.2, HH * 0.012);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  // --- lichaam (silhouet uit lib_anatomie: echte verhoudingen) ---
  const BODY = [[0.15, 0.9], [0.17, 1.16], [0.3, 1.3], [0.6, 1.37], [0.86, 1.45], [0.99, 1.6], [1.06, 1.9], [1.1, 2.35], [1.14, 2.8], [1.2, 3.2], [1.25, 3.65], [1.27, 3.98], [1.33, 4.2], [1.34, 4.46], [1.27, 4.66], [1.17, 4.63], [1.12, 4.38], [1.09, 4.05], [1.03, 3.62], [0.97, 3.18], [0.93, 2.82], [0.89, 2.35], [0.85, 2.02], [0.79, 1.88], [0.73, 2.05], [0.7, 2.55], [0.63, 2.98], [0.68, 3.35], [0.76, 3.72], [0.75, 4.25], [0.66, 4.85], [0.56, 5.28], [0.57, 5.55], [0.6, 5.92], [0.52, 6.45], [0.42, 6.92], [0.48, 7.1], [0.47, 7.3], [0.2, 7.3], [0.17, 7.08], [0.22, 6.9], [0.16, 6.35], [0.13, 5.85], [0.13, 5.3], [0.1, 4.8], [0.07, 4.3], [0, 4.04]];
  const HEAD = [[0, -0.01], [0.22, 0.03], [0.36, 0.18], [0.39, 0.42], [0.36, 0.66], [0.28, 0.86], [0.14, 0.98], [0, 1.01]];
  const body = Ps(sym(BODY)), head = Ps(sym(HEAD));
  // lang haar achter het hoofd (golf), alleen zichtbaar naast hoofd en hals
  _b5pad(ctx, Ps(sym([[0, -0.08], [0.27, -0.05], [0.44, 0.14], [0.47, 0.45], [0.47, 0.8], [0.5, 1.12], [0.42, 1.26], [0.26, 1.2], [0, 1.1]]))); ctx.fillStyle = haar; ctx.fill();
  const vulLijf = (col, dx) => { ctx.save(); ctx.translate(dx, 0); _b5pad(ctx, body); ctx.fillStyle = col; ctx.fill(); _b5pad(ctx, head); ctx.fill(); ctx.restore(); };
  vulLijf(huidS, 0); ctx.save(); _b5pad(ctx, body); ctx.clip(); vulLijf(huid, -0.07 * HH); ctx.restore(); ctx.save(); _b5pad(ctx, head); ctx.clip(); vulLijf(huid, -0.06 * HH); ctx.restore();
  for (const s of [-1, 1]) { const [ex, ey] = P(s * 0.385, 0.55); ctx.beginPath(); ctx.ellipse(ex, ey, 0.06 * HH, 0.12 * HH, 0, 0, 6.283); ctx.fillStyle = s < 0 ? huid : huidS; ctx.fill(); }
  // sporttopje en korte broek (rustige vlakken, binnen het silhouet)
  ctx.save(); _b5pad(ctx, body); ctx.clip();
  _b5pad(ctx, Ps(sym([[0, 1.52], [0.22, 1.4], [0.42, 1.38], [0.6, 1.5], [0.76, 1.9], [0.74, 2.5], [0.66, 3.0], [0.7, 3.4], [0, 3.46]]))); ctx.fillStyle = kl.top; ctx.fill();
  _b5pad(ctx, Ps(sym([[0, 3.42], [0.68, 3.38], [0.77, 3.72], [0.78, 4.0], [0.76, 4.3], [0.14, 4.34], [0.09, 4.1], [0, 4.06]]))); ctx.fillStyle = kl.broek; ctx.fill();
  ctx.restore();
  // romp-venster: de organen worden zichtbaar op een donkere holte (vlak, geen verloop)
  const VENSTER = sym([[0, 1.3], [0.3, 1.34], [0.55, 1.44], [0.67, 1.74], [0.69, 2.2], [0.65, 2.7], [0.6, 3.0], [0.64, 3.45], [0.56, 3.86], [0.3, 4.03], [0, 4.07]]);
  if (maxSt > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, maxSt * 1.6); _b5pad(ctx, Ps(VENSTER)); ctx.fillStyle = B5.holte; ctx.fill(); ctx.strokeStyle = rgba('#8FA0B5', 0.35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }

  // --- organen, van achter naar voor; wat oplicht komt daarna vooraan ---
  const items = [];
  const item = (namen, alpha, f) => items.push({ namen, alpha, f });
  // zenuwen (ruggenmerg ligt achter de organen; zenuwen in armen en benen over de huid)
  item(['ruggenmerg', 'zenuwen'], A('zenuw', 'ruggenmerg', 'zenuwen'), L => {
    const zc = L ? C.goud : B5.zenuw, ander = Math.max(st.spijs, st.adem, st.bloed, st.uitsch, st.hormoon);
    ctx.save(); if (!L) ctx.globalAlpha *= 1 - 0.45 * ander; _b5lijn(ctx, Ps([[0, 0.44], [0, 1.0], [0, 2.0], [0, 2.95]]), zc, (0.045 - 0.015 * ander) * HH); ctx.restore();
    ctx.save(); ctx.globalAlpha *= 0.75;
    for (let i = 0; i < 6; i++) { const y = 1.5 + i * 0.25; for (const s of [-1, 1]) _b5lijn(ctx, _b5dicht(Ps([[0, y], [s * 0.25, y + 0.04], [s * 0.5, y + 0.14]]), 6), zc, 0.012 * HH); }
    for (const s of [-1, 1]) {
      _b5lijn(ctx, _b5dicht(Ps([[s * 0.02, 1.32], [s * 0.4, 1.5], [s * 0.86, 1.62], [s * 0.97, 2.3], [s * 1.06, 2.95], [s * 1.14, 3.5], [s * 1.21, 4.05], [s * 1.25, 4.42]]), 8), zc, 0.018 * HH);
      _b5lijn(ctx, _b5dicht(Ps([[s * 0.02, 2.95], [s * 0.18, 3.5], [s * 0.33, 4.0], [s * 0.38, 4.7], [s * 0.36, 5.2], [s * 0.32, 6.0], [s * 0.29, 6.9], [s * 0.33, 7.2]]), 8), zc, 0.018 * HH); }
    ctx.restore(); });
  // nieren met urineleiders (achter in de buik, ter hoogte van de onderste ribben; ± 11 cm; rechter nier iets lager)
  const nierPts = s => { const ncx = s * 0.36, ncy = s < 0 ? 2.93 : 2.87; return [[0, -0.245], [0.1, -0.2], [0.135, -0.05], [0.12, 0.12], [0.05, 0.235], [-0.04, 0.22], [-0.08, 0.1], [-0.05, 0.0], [-0.08, -0.1], [-0.05, -0.2]].map(p => [ncx + p[0] * s, ncy + p[1]]); };
  item(['nieren'], A('uitsch', 'nieren'), L => { for (const s of [-1, 1]) { _b5vorm(ctx, Ps(nierPts(s)), B5.nier, B5.nierR, lw, L);
    _b5lijn(ctx, _b5dicht(Ps([[s * 0.29, 2.92], [s * 0.24, 3.25], [s * 0.2, 3.6], [s * 0.1, 3.8]]), 8), L ? C.goud : B5.nierR, 0.016 * HH); } });
  item(['bijnieren'], A('hormoon', 'bijnieren'), L => { for (const s of [-1, 1]) { const ncx = s * 0.33, ncy = (s < 0 ? 2.93 : 2.87) - 0.27; _b5vorm(ctx, Ps([[ncx - 0.07, ncy + 0.04], [ncx + 0.01 * s, ncy - 0.05], [ncx + 0.08, ncy + 0.04]]), C.paars, B5.klierR, lw, L); } });
  // grote bloedvaten: slagaders rood, aders donkerrood (nooit blauw)
  const ARM = s => [[s * 0.12, 1.8], [s * 0.42, 1.58], [s * 0.82, 1.68], [s * 0.92, 2.2], [s * 1.0, 2.85], [s * 1.08, 3.42], [s * 1.16, 4.02], [s * 1.26, 4.48]];
  const BEEN = s => [[s * 0.04, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.37, 4.62], [s * 0.34, 5.22], [s * 0.31, 5.82], [s * 0.3, 6.52], [s * 0.32, 7.02], [s * 0.4, 7.22]];
  item(['aders'], A('bloed', 'aders'), L => { const c = L ? C.goud : B5.donker, w = 0.034 * HH;
    _b5lijn(ctx, _b5dicht(Ps([[-0.09, 2.0], [-0.1, 1.6], [-0.13, 1.25], [-0.15, 1.02]]), 8), c, w); _b5lijn(ctx, _b5dicht(Ps([[-0.06, 2.3], [-0.06, 2.9], [-0.03, 3.38]]), 8), c, w);
    for (const s of [-1, 1]) { _b5lijn(ctx, _b5dicht(Ps(ARM(s).map(p => [p[0] + s * 0.05, p[1] + 0.05])), 8), c, w * 0.6); _b5lijn(ctx, _b5dicht(Ps(BEEN(s).map(p => [p[0] - s * 0.06, p[1] + 0.02])), 8), c, w * 0.6); } });
  item(['slagaders'], A('bloed', 'slagaders'), L => { const c = L ? C.goud : B5.rood, w = 0.03 * HH;
    _b5lijn(ctx, _b5dicht(Ps([[0.06, 1.92], [0.04, 1.74], [0.12, 1.66], [0.18, 1.76], [0.08, 1.98], [0.05, 2.4], [0.04, 2.9], [0.03, 3.38]]), 8), c, w);
    for (const s of [-1, 1]) { _b5lijn(ctx, _b5dicht(Ps([[s * 0.06, 1.72], [s * 0.08, 1.35], [s * 0.1, 1.02]]), 8), c, w * 0.7); _b5lijn(ctx, _b5dicht(Ps(ARM(s)), 8), c, w * 0.6); _b5lijn(ctx, _b5dicht(Ps(BEEN(s)), 8), c, w * 0.6); } });
  // slokdarm en luchtpijp
  item(['slokdarm'], A('spijs', 'slokdarm'), L => _b5lijn(ctx, _b5dicht(Ps([[0.03, 0.95], [0.03, 1.3], [0.04, 1.9], [0.08, 2.22], [0.16, 2.4]]), 8), L ? C.goud : B5.slok, 0.04 * HH));
  item(['luchtpijp'], A('adem', 'luchtpijp'), L => { const c = L ? C.goud : B5.lucht;
    _b5lijn(ctx, Ps([[0, 0.98], [0, 1.82]]), c, 0.075 * HH, 'butt'); ctx.strokeStyle = rgba(B5.holte, 0.45); ctx.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) { const [x1, y1] = P(-0.035, 1.03 + i * 0.09), [x2] = P(0.035, 0); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y1); ctx.stroke(); }
    for (const s of [-1, 1]) _b5lijn(ctx, _b5dicht(Ps([[0, 1.8], [s * 0.1, 1.9], [s * 0.2, 1.98]]), 6), c, 0.05 * HH); });
  // longen: van sleutelbeen tot middenrif (± 25 cm), ademen mee
  const LONG = s => [[0.24, 1.48], [0.42, 1.6], [0.57, 1.9], [0.64, 2.24], [0.65, 2.5], [0.52, 2.5], [0.34, 2.42], [s > 0 ? 0.28 : 0.15, 2.32], [s > 0 ? 0.2 : 0.11, 2.12], [s > 0 ? 0.13 : 0.11, 1.85], [0.16, 1.58]].map(p => [s * p[0], p[1]]);
  item(['longen'], A('adem', 'longen'), L => { for (const s of [-1, 1]) { const k = 1 + 0.035 * br; const pts = LONG(s).map(p => [s * 0.38 + (p[0] - s * 0.38) * k, 1.6 + (p[1] - 1.6) * (1 + 0.04 * br)]);
    _b5vorm(ctx, Ps(pts), B5.long, B5.longR, lw * 1.2, L);
    ctx.save(); _b5pad(ctx, Ps(pts)); ctx.clip(); ctx.globalAlpha *= 0.55; // luchtwegen vertakken zich in de long
    const tak = (p, an, len, d) => { if (d > 2) return; const q = [p[0] + Math.cos(an) * len * s, p[1] + Math.sin(an) * len]; _b5lijn(ctx, Ps([p, q]), B5.lucht, (0.03 - d * 0.008) * HH); tak(q, an - 0.5, len * 0.62, d + 1); tak(q, an + 0.55, len * 0.62, d + 1); };
    tak([s * 0.2, 1.98], 0.55, 0.22, 0); ctx.restore(); } });
  // lever (rechts in het lichaam = links in beeld, onder het middenrif)
  item(['lever'], A('spijs', 'lever'), L => { _b5vorm(ctx, Ps([[-0.64, 2.32], [-0.4, 2.24], [-0.12, 2.27], [0.08, 2.31], [0.2, 2.36], [0.06, 2.46], [-0.1, 2.56], [-0.34, 2.7], [-0.56, 2.73], [-0.66, 2.56]]), B5.lever, _b5mixHex(B5.lever, '#FFFFFF', 0.3), lw, L); });
  // alvleesklier achter de maag: oker (spijsvertering), met paarse eilandjes als het hormoonstelsel aan staat
  item(['alvleesklier'], Math.max(A('spijs', 'alvleesklier'), A('hormoon', 'alvleesklier')), L => {
    const pts = [[-0.14, 2.8], [-0.04, 2.76], [0.18, 2.73], [0.38, 2.67], [0.5, 2.65], [0.52, 2.71], [0.38, 2.76], [0.16, 2.83], [-0.04, 2.88], [-0.12, 2.92]];
    const kleur = st.spijs > 0.01 ? '#E3C27E' : _b5mixHex(C.paars, '#FFFFFF', 0.2); _b5vorm(ctx, Ps(pts), kleur, '#B89A5A', lw, L);
    if (st.hormoon > 0.01) { ctx.save(); ctx.globalAlpha *= st.hormoon; for (let k = 0; k < 6; k++) { const [x, y] = P(-0.04 + k * 0.09, 2.81 - k * 0.022); _b5stip(ctx, x, y, 0.017 * HH, C.paars, B5.klierR); } ctx.restore(); } });
  // maag: links boven in de buik (rechts in beeld), net onder de ribben, NIET bij de navel (navel ± 3,12)
  item(['maag'], A('spijs', 'maag'), L => { _b5vorm(ctx, Ps([[0.12, 2.4], [0.27, 2.33], [0.46, 2.36], [0.57, 2.49], [0.58, 2.69], [0.48, 2.84], [0.28, 2.9], [0.08, 2.86], [-0.05, 2.79], [-0.04, 2.72], [0.09, 2.74], [0.22, 2.71], [0.3, 2.62], [0.27, 2.5], [0.17, 2.47]]), B5.maag, _b5mixHex(B5.maag, '#FFFFFF', 0.35), lw, L);
    ctx.save(); ctx.globalAlpha *= 0.45; _b5lijn(ctx, _b5dicht(Ps([[0.22, 2.42], [0.38, 2.48], [0.46, 2.64]]), 6), '#A8823E', 1.4); ctx.restore(); });
  // dikke darm als lijst rond de dunne darm; dunne darm als rustige kronkelbuis rond de navel
  item(['dikkeDarm', 'darmen'], A('spijs', 'dikkeDarm', 'darmen'), L => { const D = _b5dicht(Ps([[-0.42, 3.72], [-0.48, 3.42], [-0.5, 3.08], [-0.45, 2.92], [-0.22, 3.0], [0.1, 3.05], [0.38, 2.96], [0.52, 2.86], [0.55, 3.1], [0.52, 3.5], [0.4, 3.78], [0.2, 3.74], [0.07, 3.84], [0.0, 3.98]]), 10);
    _b5lijn(ctx, D, L ? C.goud : _b5mixHex(B5.dik, '#FFFFFF', 0.25), 0.115 * HH + 3); _b5lijn(ctx, D, L ? _b5mix(B5.dik, C.goud, 0.35) : B5.dik, 0.115 * HH);
    ctx.save(); ctx.globalAlpha *= 0.45; ctx.strokeStyle = _b5mixHex(B5.dik, '#1A1008', 0.3); ctx.lineWidth = 1.3; for (let i = 6; i < D.length - 6; i += 9) { const p = D[i], q = D[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * 0.05 * HH, ny = dx / l * 0.05 * HH; ctx.beginPath(); ctx.moveTo(p[0] - nx, p[1] - ny); ctx.lineTo(p[0] + nx, p[1] + ny); ctx.stroke(); } ctx.restore(); });
  item(['dunneDarm', 'darmen'], A('spijs', 'dunneDarm', 'darmen'), L => { const pts = [[-0.04, 2.9], [-0.2, 2.98], [-0.16, 3.12]]; for (let r = 0; r < 4; r++) { const y = 3.16 + r * 0.13, dir = r % 2 ? -1 : 1; for (let k = 0; k <= 4; k++) pts.push([dir * (-0.3 + 0.6 * k / 4), y + Math.sin(k * 1.6) * 0.03]); } pts.push([-0.36, 3.66], [-0.42, 3.7]);
    const D = _b5dicht(Ps(pts), 8); _b5lijn(ctx, D, L ? C.goud : _b5mixHex(B5.dun, '#7A5A2A', 0.35), 0.07 * HH + 3); _b5lijn(ctx, D, L ? _b5mix(B5.dun, C.goud, 0.35) : B5.dun, 0.07 * HH); });
  // blaas onderin het bekken
  item(['blaas'], A('uitsch', 'blaas'), L => _b5vorm(ctx, Ps([[0, 3.74], [0.13, 3.77], [0.16, 3.88], [0.08, 3.97], [0, 3.98], [-0.08, 3.97], [-0.16, 3.88], [-0.13, 3.77]]), B5.blaas, B5.nierR, lw, L));
  // hart (± 12 cm, midden in de borst, iets naar links = rechts in beeld), klopt rustig
  item(['hart'], A('bloed', 'hart'), L => { const [ox, oy] = P(0.08, 2.1), k = 1 - 0.05 * klop; ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k); ctx.translate(-ox, -oy);
    _b5lijn(ctx, _b5dicht(Ps([[0.05, 1.92], [0.04, 1.76], [0.12, 1.68], [0.19, 1.78]]), 6), L ? C.goud : B5.rood, 0.06 * HH); _b5lijn(ctx, Ps([[-0.09, 1.72], [-0.09, 1.98]]), L ? C.goud : B5.donker, 0.065 * HH);
    const H = [[-0.13, 1.89], [0.04, 1.85], [0.2, 1.92], [0.33, 2.1], [0.33, 2.26], [0.28, 2.38], [0.12, 2.36], [-0.04, 2.28], [-0.15, 2.12], [-0.16, 1.98]];
    _b5vorm(ctx, Ps(H), B5.rood, B5.roodL, lw, L); ctx.save(); _b5pad(ctx, Ps(H)); ctx.clip(); ctx.globalAlpha *= 0.35; _b5lijn(ctx, _b5dicht(Ps([[0.03, 1.88], [0.08, 2.1], [0.2, 2.36]]), 6), '#5A1420', 1.6 * Math.max(1, HH / 80)); ctx.restore(); ctx.restore(); });
  // schildklier (hals, voor de luchtpijp)
  item(['schildklier'], A('hormoon', 'schildklier'), L => _b5vorm(ctx, Ps([[0, 1.2], [0.05, 1.13], [0.1, 1.15], [0.1, 1.29], [0.05, 1.32], [0, 1.26], [-0.05, 1.32], [-0.1, 1.29], [-0.1, 1.15], [-0.05, 1.13]]), C.paars, B5.klierR, lw, L));
  items.forEach(it => { if (it.alpha > 0.01 && !_b5isLicht(licht, ...it.namen)) { ctx.save(); ctx.globalAlpha *= it.alpha; it.f(false); ctx.restore(); } });
  items.forEach(it => { if (it.alpha > 0.01 && _b5isLicht(licht, ...it.namen)) { ctx.save(); ctx.globalAlpha *= it.alpha; it.f(true); ctx.restore(); } });

  // --- hoofd: haar, venstertje met hersenen (boven de wenkbrauwen), gezicht blijft heel ---
  _b5pad(ctx, Ps(sym([[0, -0.07], [0.24, -0.04], [0.4, 0.12], [0.43, 0.34], [0.39, 0.47], [0.36, 0.3], [0.3, 0.2], [0.16, 0.15], [0, 0.17]]))); ctx.fillStyle = haar; ctx.fill();
  const hz = A('zenuw', 'hersenen'), hh2 = A('hormoon', 'hypofyse');
  if (hoofd === 'kijkje' && Math.max(hz, hh2) > 0.01) {
    ctx.save(); ctx.globalAlpha *= Math.max(hz, hh2); const [wx, wy] = P(0, 0.245); ctx.beginPath(); ctx.ellipse(wx, wy, 0.35 * HH, 0.2 * HH, 0, 0, 6.283); ctx.fillStyle = B5.holte; ctx.fill(); ctx.strokeStyle = rgba('#8FA0B5', 0.35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    if (hz > 0.01 || hh2 > 0.01) { ctx.save(); ctx.globalAlpha *= Math.max(hz, 0.35 * hh2); const [bx, by] = P(0, 0.235); b5Hersenen(ctx, bx, by, 0.6 * HH, { licht: isL('hersenen', 'zenuw') }); ctx.restore(); }
    if (hh2 > 0.01) { ctx.save(); ctx.globalAlpha *= hh2; const [x, y] = P(0, 0.41); _b5stip(ctx, x, y, 0.028 * HH, isL('hypofyse', 'hormoon') ? C.goud : C.paars, B5.klierR); ctx.restore(); }
  }
  // gezicht (castboekstijl: eenvoudig, geen oogwit)
  for (const s of [-1, 1]) { const [bx, by] = P(s * 0.15, 0.455); ctx.strokeStyle = cast.wenkbrauw || haar; ctx.lineWidth = 0.028 * HH; ctx.beginPath(); ctx.moveTo(bx - s * 0.065 * HH, by + 0.01 * HH); ctx.quadraticCurveTo(bx, by - 0.022 * HH, bx + s * 0.065 * HH, by + 0.006 * HH); ctx.stroke();
    const [ex, ey] = P(s * 0.15, 0.53); _b5stip(ctx, ex, ey, 0.032 * HH, ink); }
  ctx.strokeStyle = huidS; ctx.lineWidth = 0.02 * HH; { const [n1x, n1y] = P(0.02, 0.6), [n2x, n2y] = P(0.04, 0.7); ctx.beginPath(); ctx.moveTo(n1x, n1y); ctx.quadraticCurveTo(n2x + 0.02 * HH, n2y - 0.03 * HH, n2x, n2y); ctx.lineTo(n2x - 0.06 * HH, n2y + 0.005 * HH); ctx.stroke(); }
  { const [mx, my] = P(0, 0.81); ctx.strokeStyle = _b5mixHex(huid, '#7A2E30', 0.55); ctx.lineWidth = 0.026 * HH; ctx.beginPath(); ctx.moveTo(mx - 0.09 * HH, my - 0.01 * HH); ctx.quadraticCurveTo(mx, my + 0.045 * HH, mx + 0.09 * HH, my - 0.01 * HH); ctx.stroke(); }
  ctx.restore();
  return ank;
}

// ---------- hartSchema ----------
function hartSchema(ctx, x, y, s = 1, o = {}) {
  const { a = 1, t = 0, licht = null, pijlen = 0 } = o;
  const pomp = o.pomp != null ? o.pomp : (o.klop ? Math.pow(Math.max(0, Math.sin(t * 6.283 / 0.85)), 3) : 0);
  const Q = (u, v) => [x + u * s, y + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const ank = { rechts: Q(-80, 50), links: Q(92, 50), tussenschot: Q(12, 70), aderR: Q(-250, -70), slagaderR: Q(-90, -260), aderL: Q(255, -70), slagaderL: Q(100, -260), top: Q(0, -300), onder: Q(30, 260) };
  if (a <= 0.01) return ank;
  const isL = (...n) => _b5isLicht(licht, ...n);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const kO = 1 - 0.06 * pomp; const knijp = (pts, c, k) => pts.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]);
  const OUT = knijp([[-165, -105], [-90, -148], [0, -138], [90, -148], [168, -108], [182, -10], [152, 90], [92, 180], [32, 248], [-28, 200], [-110, 122], [-172, 22]], [0, 40], kO);
  const CR = knijp([[-140, -92], [-28, -112], [-16, 0], [-10, 110], [-12, 170], [-48, 158], [-104, 98], [-146, 12]], [-75, 40], 1 - 0.22 * pomp);
  const CL = knijp([[30, -112], [138, -92], [146, 0], [124, 86], [82, 150], [44, 182], [30, 100], [22, 0]], [85, 40], 1 - 0.22 * pomp);
  const buis = (pts, bloed, lichtB, dik) => { const D = _b5dicht(Qs(pts), 10); _b5lijn(ctx, D, lichtB ? C.goud : B5.wandR, (dik + 14) * s); _b5lijn(ctx, D, B5.wand, (dik + 8) * s); _b5lijn(ctx, D, bloed, dik * s); return D; };
  // vaten: aders komen van opzij binnen, slagaders gaan naar boven weg
  const aR = [[-320, -70], [-230, -70], [-150, -70]], sR = [[-55, -100], [-58, -210], [-100, -285]], aL = [[325, -70], [235, -70], [155, -70]], sL = [[58, -100], [62, -215], [110, -285]];
  buis(aR, B5.donker, isL('aders'), 46); buis(sR, B5.donker, isL('slagaders'), 46); buis(aL, B5.rood, isL('aders'), 46); buis(sL, B5.rood, isL('slagaders'), 52);
  // hartwand (spier) en de twee holtes; tussenschot = de wand ertussen
  _b5vorm(ctx, Qs(OUT), B5.wand, B5.wandR, 2, false);
  if (isL('tussenschot')) { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 6; _b5lijn(ctx, _b5dicht(Qs([[6, -120], [8, 0], [18, 120], [24, 220]]), 8), C.goud, 26 * s); ctx.restore(); }
  _b5vorm(ctx, Qs(CR), B5.donker, isL('rechts') ? C.goud : B5.donkerL, isL('rechts') ? 4 : 1.5, false);
  _b5vorm(ctx, Qs(CL), B5.rood, isL('links') ? C.goud : B5.roodL, isL('links') ? 4 : 1.5, false);
  // openingen: het bloed loopt van het vat door de wand de holte in (zelfde kleur, ronde kop valt weg in de holte)
  _b5lijn(ctx, Qs([[-170, -70], [-120, -60], [-95, -30]]), B5.donker, 40 * s); _b5lijn(ctx, Qs([[-55, -175], [-60, -60], [-70, -20]]), B5.donker, 40 * s);
  _b5lijn(ctx, Qs([[172, -70], [125, -60], [100, -30]]), B5.rood, 40 * s); _b5lijn(ctx, Qs([[58, -175], [64, -60], [74, -20]]), B5.rood, 44 * s);
  // stroompijlen (lichtere tint van het eigen bloed), lopen rustig mee
  if (pijlen > 0.01) { ctx.save(); ctx.globalAlpha *= pijlen; const ph = (t * 0.35) % 1;
    for (const [pts, col] of [[[[-300, -70], [-150, -66], [-95, 20], [-70, 70], [-52, -20], [-57, -170], [-90, -275]], B5.donkerL], [[[300, -70], [150, -66], [95, 20], [80, 80], [60, -20], [60, -170], [100, -275]], B5.roodL]]) {
      const D = _b5dicht(Qs(pts), 12), L = _b5len(D); for (let k = 0; k < 3; k++) { const u0 = (ph + k / 3) % 1; if (u0 > 0.86) continue; _b5pijlPad(ctx, D, L, u0, u0 + 0.12, col, 4.5 * Math.max(0.6, s), 15 * Math.max(0.6, s)); } }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- longenSchema ----------
function longenSchema(ctx, cx, cy, s = 1, o = {}) {
  const { a = 1, t = 0, inadem = 0, lucht = 0, licht = null } = o;
  const Q = (u, v) => [cx + u * s, cy + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const zak = 45 * inadem, k = 1 + 0.07 * inadem;
  const ank = { luchtpijp: Q(0, -230), luchtwegen: Q(-60, -70), longR: Q(-175, 20), longL: Q(180, 20), middenrif: Q(0, 190 + zak * 1.2), blaasjes: Q(-230, 120) };
  if (a <= 0.01) return ank;
  const isL = (...n) => _b5isLicht(licht, ...n);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // middenrif: koepelvormige spierplaat direct onder de longen; zakt en wordt platter bij inademen (de longen gaan mee naar beneden)
  const dome = u => 250 + zak * 0.3 - (95 - zak * 1.4) * (1 - (u / 300) * (u / 300)); // y van de bovenkant van het middenrif op x = u
  const mr = []; for (let i = 0; i <= 24; i++) { const u = (i / 24 * 2 - 1) * 300; mr.push(Q(u, dome(u) + 10)); }
  _b5lijn(ctx, mr, isL('middenrif') ? C.goud : B5.spierR, 26 * s); _b5lijn(ctx, mr, B5.spier, 18 * s);
  // longen: de onderkant volgt de koepel van het middenrif
  for (const sg of [-1, 1]) { const R = [[40, -190], [110, -160], [170, -80], [200, 40]].map(p => [120 + (p[0] - 120) * k, -20 + (p[1] + 20) * (1 + 0.06 * inadem) + zak * 0.25]);
    R.push([120 + 88 * k, dome(208) - 40]); for (const bx of [200, 165, 130, 98]) R.push([bx, dome(bx) - 8]); R.push([72, dome(72) - 40]);
    R.push([sg > 0 ? 60 : 40, 90], [sg > 0 ? 70 : 45, 0], [45, -100].map((v, i) => i ? -20 + (v + 20) * (1 + 0.06 * inadem) + zak * 0.25 : v));
    const pts = R.map(p => [sg * p[0], p[1]]);
    _b5vorm(ctx, Qs(pts), B5.long, B5.longR, 2, isL('longen'));
    ctx.save(); _b5pad(ctx, Qs(pts)); ctx.clip(); ctx.globalAlpha *= 0.6; // luchtwegen vertakken zich
    const tak = (p, an, len, d) => { if (d > 3) return; const q = [p[0] + Math.cos(an) * len * sg, p[1] + Math.sin(an) * len]; _b5lijn(ctx, Qs([p, q]), isL('luchtwegen') ? C.goud : B5.lucht, (10 - d * 2.2) * s); tak(q, an - 0.55, len * 0.66, d + 1); tak(q, an + 0.5, len * 0.66, d + 1); };
    tak([sg * 45, -60], 0.45, 80, 0); ctx.restore(); }
  // luchtpijp met kraakbeenringen en twee hoofdtakken
  const c = isL('luchtpijp') ? C.goud : B5.lucht; _b5lijn(ctx, Qs([[0, -300], [0, -90]]), c, 34 * s, 'butt');
  ctx.strokeStyle = rgba(C.bgSchema, 0.5); ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { const [x1, y1] = Q(-17, -285 + i * 22), [x2] = Q(17, 0); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y1); ctx.stroke(); }
  for (const sg of [-1, 1]) _b5lijn(ctx, _b5dicht(Qs([[0, -95], [sg * 30, -75], [sg * 50, -55]]), 6), isL('luchtwegen', 'luchtpijp') ? C.goud : B5.lucht, 22 * s);
  // lucht (teal stipjes) stroomt mee in bij inademen, uit bij uitademen
  if (lucht > 0.01) { ctx.save(); ctx.globalAlpha *= lucht; const D = _b5dicht(Qs([[0, -330], [0, -90], [-40, -60], [-110, 0], [-170, 70]]), 10), D2 = _b5dicht(Qs([[0, -330], [0, -90], [40, -60], [110, 0], [170, 70]]), 10), L1 = _b5len(D), L2 = _b5len(D2);
    for (let i = 0; i < 8; i++) { const ph = ((t * 0.25 + i / 8) % 1); const u = inadem >= 0.5 ? ph : 1 - ph; const [px, py] = _b5op(i % 2 ? D : D2, i % 2 ? L1 : L2, u); _b5stip(ctx, px, py, 6 * Math.max(0.6, s), C.teal, lighten(C.teal, 0.4)); } ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- longblaasje (Micro) ----------
function longblaasje(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, zoom = 'trosje', gassen = 1, achtergrond = true } = o;
  const Q = (u, v) => [cx + u * r, cy + v * r];
  const ank = { blaasje: Q(0, 0.05), haarvat: Q(0.15, 0.5), inkomend: Q(-0.75, 0.62), uitgaand: Q(0.75, 0.62), luchtweg: Q(0, -0.7) };
  if (zoom === 'wand') Object.assign(ank, { blaasje: Q(0, -0.35), haarvat: Q(0, 0.32), inkomend: Q(-0.8, 0.3), uitgaand: Q(0.8, 0.3), luchtweg: Q(0, -0.75) });
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.clip();
  if (achtergrond) { ctx.fillStyle = C.bgMicro; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  const lucht = rgba(C.teal, 0.16), wandK = '#9CCBE3';
  if (zoom === 'wand') {
    // één longblaasje van dichtbij: boven de lucht in het blaasje, een dunne gebogen wand, eronder één haarvat (± 8 µm) waar
    // de rode bloedcellen (7–8 µm) één voor één doorheen gaan en vervormen
    const R0 = r * 2.2, oc = [cx, cy - R0 + r * 0.1]; // grote cirkel: stukje blaaswand
    ctx.beginPath(); ctx.arc(oc[0], oc[1], R0, 0, 6.283); ctx.fillStyle = lucht; ctx.fill(); ctx.strokeStyle = wandK; ctx.lineWidth = Math.max(2, r * 0.012); ctx.stroke();
    const pad = []; for (let i = 0; i <= 40; i++) { const an = Math.PI / 2 + (i / 40 - 0.5) * 1.1; pad.push([oc[0] + Math.cos(an) * (R0 + r * 0.14), oc[1] + Math.sin(an) * (R0 + r * 0.14)]); }
    const D = pad.slice().reverse(), L = _b5len(D), bw = r * 0.2;
    _b5lijn(ctx, D, '#D9A6A0', bw + 6); _b5lijn(ctx, D, '#3A1A24', bw);
    for (let i = 0; i < 6; i++) { const u = ((t * 0.07 + i / 6) % 1); const [px, py, an] = _b5op(D, L, u); const kleur = _b5mix(B5.donker, B5.rood, clamp((u - 0.25) / 0.5, 0, 1));
      ctx.save(); ctx.translate(px, py); ctx.rotate(an); ctx.beginPath(); const w = bw * 0.46; ctx.moveTo(-w * 0.9, -w * 0.85); ctx.quadraticCurveTo(w * 1.3, 0, -w * 0.9, w * 0.85); ctx.quadraticCurveTo(-w * 0.2, 0, -w * 0.9, -w * 0.85); ctx.fillStyle = kleur; ctx.fill(); ctx.strokeStyle = _b5mix(B5.rood, '#FFFFFF', 0.3); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
    if (gassen > 0.01) { ctx.save(); ctx.globalAlpha *= gassen;
      for (let i = 0; i < 9; i++) { const ph = (t * 0.22 + hash(i * 5 + 1)) % 1, u = 0.25 + 0.5 * hash(i * 5 + 2); const [qx, qy] = _b5op(D, L, u); const bx = qx + (hash(i * 5 + 3) - 0.5) * r * 0.2, by = qy - r * (0.35 + 0.3 * hash(i * 5 + 4));
        const zx = lerp(bx, qx, ease(ph)), zy = lerp(by, qy, ease(ph)); ctx.globalAlpha = a * gassen * (ph < 0.85 ? 1 : (1 - ph) / 0.15); _b5stip(ctx, zx, zy, r * 0.022, C.teal, lighten(C.teal, 0.4));
        const ph2 = (t * 0.2 + hash(i * 7 + 9)) % 1; const zx2 = lerp(qx + r * 0.05, bx - r * 0.06, ease(ph2)), zy2 = lerp(qy, by, ease(ph2)); ctx.globalAlpha = a * gassen * (ph2 < 0.85 ? 1 : (1 - ph2) / 0.15); _b5stip(ctx, zx2, zy2, r * 0.02, B5.co2, lighten(B5.co2, 0.4)); }
      ctx.restore(); }
    ctx.restore(); return ank;
  }
  // trosje: luchtwegtakje van boven, 7 blaasjes als druiventros, een haarvat kronkelt eroverheen
  const AL = [[0, -0.05, 0.22], [-0.33, -0.08, 0.2], [0.33, -0.1, 0.2], [-0.2, 0.28, 0.21], [0.2, 0.26, 0.22], [-0.5, 0.22, 0.17], [0.5, 0.18, 0.17]];
  _b5lijn(ctx, _b5dicht([Q(0, -1.1), Q(0.02, -0.6), Q(0, -0.3)], 8), '#5D8FAA', r * 0.13); _b5lijn(ctx, _b5dicht([Q(0, -1.1), Q(0.02, -0.6), Q(0, -0.3)], 8), lucht, r * 0.09);
  for (const [u, v, rr] of AL) { const [px, py] = Q(u, v); const ad = 1 + 0.03 * Math.sin(t * 6.283 / 4); ctx.beginPath(); ctx.arc(px, py, rr * r * ad, 0, 6.283); ctx.fillStyle = '#1F3546'; ctx.fill(); ctx.fillStyle = lucht; ctx.fill(); ctx.strokeStyle = wandK; ctx.lineWidth = Math.max(1.5, r * 0.008); ctx.stroke(); }
  const HV = _b5dicht([Q(-1.05, 0.62), Q(-0.68, 0.5), Q(-0.52, 0.06), Q(-0.18, -0.24), Q(0.12, 0.12), Q(0.42, -0.02), Q(0.62, 0.42), Q(1.05, 0.62)], 14), HL = _b5len(HV), bw = r * 0.06;
  _b5lijn(ctx, HV, '#D9A6A0', bw + 5); _b5lijn(ctx, HV, '#3A1A24', bw);
  for (let i = 0; i < 12; i++) { const u = ((t * 0.05 + i / 12) % 1); const [px, py, an] = _b5op(HV, HL, u); const kleur = _b5mix(B5.donker, B5.rood, clamp((u - 0.3) / 0.4, 0, 1));
    _b5rbc(ctx, px, py, bw * 0.55, an + Math.PI / 2, 0.35, kleur); }
  if (gassen > 0.01) { ctx.save();
    for (let i = 0; i < 12; i++) { const al = AL[i % 5]; const [bx0, by0] = Q(al[0], al[1]); const uc = clamp(0.3 + 0.4 * hash(i * 3 + 7), 0, 1); const [qx, qy] = _b5op(HV, HL, uc);
      const bx = bx0 + (hash(i * 3 + 1) - 0.5) * al[2] * r * 0.8, by = by0 + (hash(i * 3 + 2) - 0.5) * al[2] * r * 0.8;
      const ph = (t * 0.2 + hash(i * 3 + 5)) % 1; ctx.globalAlpha = a * gassen * (ph < 0.8 ? 1 : (1 - ph) / 0.2); _b5stip(ctx, lerp(bx, qx, ease(ph)), lerp(by, qy, ease(ph)), r * 0.018, C.teal, lighten(C.teal, 0.4));
      const ph2 = (t * 0.18 + hash(i * 3 + 11)) % 1; ctx.globalAlpha = a * gassen * (ph2 < 0.8 ? 1 : (1 - ph2) / 0.2); _b5stip(ctx, lerp(qx, bx + r * 0.04, ease(ph2)), lerp(qy, by + r * 0.03, ease(ph2)), r * 0.016, B5.co2, lighten(B5.co2, 0.4)); }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- rodeBloedcellen ----------
function rodeBloedcellen(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, n = 9, zuurstof = 1, voeding = 0, afval = 0, plasma = true } = o;
  const ank = { cel: [cx - r * 0.05, cy - r * 0.05], plasma: [cx + r * 0.62, cy + r * 0.55] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  if (plasma) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.fillStyle = rgba(B5.plasma, 0.16); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.clip();
  const kleur = _b5mix(B5.donker, B5.rood, zuurstof), rc = r * 0.17;
  for (let i = 0; i < n; i++) { const an = i * 2.39996 + 0.4, d = Math.sqrt((i + 0.5) / n) * r * 0.74; const w = wander(i + 300, t, rc * 0.25, 0.25);
    const kant = hash(i * 13 + 2) > 0.8 ? 0.85 : hash(i * 13 + 3) * 0.45;
    _b5rbc(ctx, cx + Math.cos(an) * d + w.x, cy + Math.sin(an) * d + w.y, rc, hash(i * 13 + 1) * 3 + Math.sin(t * 0.3 + i) * 0.1, kant, kleur); }
  const stipjes = (m, col, rr, seed, vorm) => { for (let i = 0; i < m; i++) { const an = hash(i * 7 + seed) * 6.283, d = Math.sqrt(hash(i * 7 + seed + 1)) * r * 0.9; const w = wander(i + seed, t, r * 0.05, 0.4);
    const px = cx + Math.cos(an) * d + w.x, py = cy + Math.sin(an) * d + w.y; if (vorm) _b5zeshoek(ctx, px, py, rr, col, lighten(col, 0.35)); else _b5stip(ctx, px, py, rr, col, lighten(col, 0.4)); } };
  if (voeding > 0.01) { ctx.save(); ctx.globalAlpha *= voeding; stipjes(10, C.oker, r * 0.03, 500, false); ctx.restore(); }
  if (afval > 0.01) { ctx.save(); ctx.globalAlpha *= afval; stipjes(8, B5.co2, r * 0.026, 700, false); ctx.restore(); }
  ctx.restore();
  ctx.restore();
  return ank;
}

// ---------- bloedbaan (dubbele bloedsomloop) ----------
function bloedbaan(ctx, x, y, w, h, o = {}) {
  const { a = 1, t = 0, licht = null, dimRest = 1, pijlen = 1, stroom = 1, snel = 1 } = o;
  const s = Math.min(w / 1000, h / 1000), ox = x + (w - 1000 * s) / 2, oy = y + (h - 1000 * s) / 2;
  const Q = (u, v) => [ox + u * s, oy + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const isL = (...n) => _b5isLicht(licht, ...n);
  const ank = { long: Q(380, 170), lichaam: Q(500, 870), hart: Q(500, 520), rechts: Q(462, 520), links: Q(540, 520), longslagader: Q(258, 380), longader: Q(742, 380),
    aorta: Q(758, 700), holleAder: Q(242, 700), haarvatLong: Q(500, 270), haarvatLichaam: Q(500, 850) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const dimA = (...n) => (!licht || isL(...n)) ? 1 : dimRest;
  // routes (ontwerpmaat 1000 × 1000): rechterhelft (in beeld links) → longen → linkerhelft → lichaam → terug
  const R = {
    longslagader: [[462, 450], [420, 400], [300, 395], [262, 330], [300, 268]],
    haarvatLong: [[300, 268], [360, 300], [420, 240], [500, 290], [580, 240], [640, 300], [700, 268]],
    longader: [[700, 268], [738, 330], [700, 395], [580, 400], [538, 450]],
    aorta: [[538, 590], [580, 640], [720, 645], [760, 730], [710, 830]],
    haarvatLichaam: [[710, 830], [640, 880], [570, 820], [500, 885], [430, 820], [360, 880], [290, 830]],
    holleAder: [[290, 830], [240, 730], [280, 645], [420, 640], [462, 590]] };
  const D = {}, L = {}; for (const k in R) { D[k] = _b5dicht(Qs(R[k]), 12); L[k] = _b5len(D[k]); }
  const kl = { longslagader: B5.donker, longader: B5.rood, aorta: B5.rood, holleAder: B5.donker };
  const slag = { longslagader: 1, aorta: 1 };
  // longen (boven) en lichaam (onder): achtergrondvlakken
  ctx.save(); ctx.globalAlpha *= dimA('long', 'haarvat', 'haarvatLong');
  for (const sg of [-1, 1]) { const P = [[40, -120], [120, -95], [190, -20], [215, 80], [200, 155], [120, 165], [60, 140], [38, 60]].map(p => Q(500 + sg * p[0], 200 + p[1] * 0.95));
    _b5vorm(ctx, P, B5.long, B5.longR, 2, isL('long')); }
  _b5lijn(ctx, Qs([[500, 40], [500, 128]]), B5.lucht, 24 * s, 'butt'); for (const sg of [-1, 1]) _b5lijn(ctx, _b5dicht(Qs([[500, 125], [500 + sg * 22, 143], [500 + sg * 45, 161]]), 6), B5.lucht, 16 * s);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= dimA('lichaam', 'haarvat', 'haarvatLichaam');
  roundRect(ctx, ...Q(230, 770), 540 * s, 175 * s, 40 * s); ctx.fillStyle = isL('lichaam') ? _b5mix('#3A3048', C.goud, 0.25) : '#3A3048'; ctx.fill(); ctx.strokeStyle = isL('lichaam') ? C.goud : '#6E6080'; ctx.lineWidth = isL('lichaam') ? 4 : 2; ctx.stroke();
  ctx.save(); roundRect(ctx, ...Q(230, 770), 540 * s, 175 * s, 40 * s); ctx.clip(); // weefselcellen (rond, tegen elkaar, wisselende maat)
  for (let i = 0; i < 26; i++) { const px = 255 + (i % 13) * 40 + (Math.floor(i / 13) % 2) * 20 + (hash(i * 3) - 0.5) * 10, py = 795 + Math.floor(i / 13) * 120 + (hash(i * 3 + 1) - 0.5) * 12; const rr = 15 + 5 * hash(i * 3 + 2);
    ctx.beginPath(); ctx.ellipse(...Q(px, py), rr * s, rr * 0.85 * s, hash(i) * 3, 0, 6.283); ctx.fillStyle = '#4A3E5A'; ctx.fill(); ctx.strokeStyle = '#6E6080'; ctx.lineWidth = 1; ctx.stroke(); _b5stip(ctx, ...Q(px + 3, py), 4.5 * s, '#5E4E70'); }
  ctx.restore(); ctx.restore();
  // buizen: slagader dikke wand, ader dunne wand, haarvat dun; haarvat kleurt van donkerrood naar rood (long) of omgekeerd (lichaam)
  const tw = 30 * s;
  for (const k of ['longslagader', 'longader', 'aorta', 'holleAder']) { const L1 = isL(k, slag[k] ? 'slagader' : 'ader'); ctx.save(); ctx.globalAlpha *= dimA(k, slag[k] ? 'slagader' : 'ader');
    _b5lijn(ctx, D[k], L1 ? C.goud : B5.wandR, tw + (slag[k] ? 18 : 8) * s); _b5lijn(ctx, D[k], B5.wand, tw + (slag[k] ? 13 : 4) * s); _b5lijn(ctx, D[k], kl[k], tw); ctx.restore(); }
  for (const [k, van, naar] of [['haarvatLong', B5.donker, B5.rood], ['haarvatLichaam', B5.rood, B5.donker]]) { const L1 = isL(k, 'haarvat'); ctx.save(); ctx.globalAlpha *= dimA(k, 'haarvat', k === 'haarvatLong' ? 'long' : 'lichaam');
    _b5lijn(ctx, D[k], L1 ? C.goud : B5.wandR, 14 * s + (L1 ? 5 : 2)); const n = D[k].length; for (let i = 1; i < n; i++) _b5lijn(ctx, [D[k][i - 1], D[k][i]], _b5mix(van, naar, clamp((i / n - 0.2) / 0.6, 0, 1)), 14 * s, 'butt'); ctx.restore(); }
  // het hart in het midden: twee helften met tussenschot
  ctx.save(); ctx.globalAlpha *= dimA('hart', 'rechts', 'links');
  const HO = Qs([[420, 445], [470, 430], [500, 440], [530, 430], [580, 445], [600, 510], [570, 580], [530, 615], [500, 625], [470, 615], [430, 580], [400, 510]]);
  _b5vorm(ctx, HO, B5.wand, B5.wandR, 2, isL('hart'));
  _b5vorm(ctx, Qs([[428, 455], [490, 448], [492, 520], [488, 605], [445, 575], [415, 510]]), B5.donker, isL('rechts') ? C.goud : B5.donkerL, isL('rechts') ? 4 : 1.2, false);
  _b5vorm(ctx, Qs([[510, 448], [572, 455], [588, 512], [560, 572], [514, 605], [508, 520]]), B5.rood, isL('links') ? C.goud : B5.roodL, isL('links') ? 4 : 1.2, false);
  ctx.restore();
  // stromende rode bloedcellen; ze krijgen de kleur van waar ze zijn
  if (stroom > 0.01) { ctx.save(); ctx.globalAlpha *= stroom; const volg = ['longslagader', 'haarvatLong', 'longader', 'aorta', 'haarvatLichaam', 'holleAder'];
    const lens = volg.map(k => L[k][L[k].length - 1]), tot = lens.reduce((p, q) => p + q, 0);
    for (let i = 0; i < 30; i++) { let d = ((t * 90 * s * snel + i / 30 * tot) % tot + tot) % tot; let j = 0; while (d > lens[j]) { d -= lens[j]; j++; } const k = volg[j], u = d / lens[j];
      const [px, py, an] = _b5op(D[k], L[k], u); let col = kl[k]; if (k === 'haarvatLong') col = _b5mix(B5.donker, B5.rood, clamp((u - 0.2) / 0.6, 0, 1)); if (k === 'haarvatLichaam') col = _b5mix(B5.rood, B5.donker, clamp((u - 0.2) / 0.6, 0, 1));
      const haar = k.startsWith('haarvat'); const ga = (!licht || isL(k, slag[k] ? 'slagader' : (haar ? 'haarvat' : 'ader'))) ? 1 : dimRest; ctx.save(); ctx.globalAlpha *= ga;
      _b5rbc(ctx, px, py, (haar ? 6.5 : 9.5) * s, an + Math.PI / 2, haar ? 0.85 : 0.3 + 0.3 * Math.sin(t + i), col); ctx.restore(); }
    ctx.restore(); }
  // richtingspijltjes naast de buizen
  if (pijlen > 0.01) { ctx.save(); ctx.globalAlpha *= pijlen * 0.9;
    for (const k of ['longslagader', 'longader', 'aorta', 'holleAder']) { const [px, py, an] = _b5op(D[k], L[k], 0.55); const nx = -Math.sin(an), ny = Math.cos(an), off = (k === 'longslagader' || k === 'holleAder' ? 1 : -1) * 38 * s;
      const pa = [px + nx * off - Math.cos(an) * 16 * s, py + ny * off - Math.sin(an) * 16 * s], pb = [px + nx * off + Math.cos(an) * 16 * s, py + ny * off + Math.sin(an) * 16 * s];
      _b5lijn(ctx, [pa, pb], C.line, 3); _b5kop(ctx, pb[0], pb[1], an, 12 * Math.max(0.7, s), C.line, 3); }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- zenuwbaan (reflexboog) ----------
function zenuwbaan(ctx, o = {}) {
  const { a = 1, t = 0, x = 160, y = 90, s = 1, impuls = -1, hersen = 0, trek = 0, prikkel = 'heet', licht = null, wie = 'noor' } = o;
  const Q = (u, v) => [x + u * s, y + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const isL = (...n) => _b5isLicht(licht, ...n);
  const huid = ((typeof CAST !== 'undefined' && CAST[wie]) || { huid: '#D9A982' }).huid, huidS = _b5mixHex(huid, '#3A2418', 0.18);
  // arm van opzij: bovenarm vast (schouder rechts), onderarm + hand draaien om de elleboog omhoog bij o.trek
  const sch = [800, 330], ell = [450, 360], th = 0.62 * ease(trek);
  const rot = p => { const dx = p[0] - ell[0], dy = p[1] - ell[1]; return [ell[0] + dx * Math.cos(th) - dy * Math.sin(th), ell[1] + dx * Math.sin(th) + dy * Math.cos(th)]; };
  const pols = rot([250, 486]), top = rot([82, 520]);
  const RM = 1120, KR = 430; // ruggenmerg: x, en hoogte waar de zenuwen binnenkomen
  const ank = { zintuig: Q(...rot([100, 512])), hand: Q(...rot([170, 505])), zenuwIn: Q(640, 300), ruggenmerg: Q(RM, 600), zenuwUit: Q(980, 470), spier: Q(610, 318),
    hersenen: Q(RM, 95), plaat: Q(150, 560) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // hete plaat met rustige warmtegolfjes (verdwijnen niet: de plaat blijft heet)
  if (prikkel === 'heet') { roundRect(ctx, ...Q(20, 536), 280 * s, 34 * s, 8 * s); ctx.fillStyle = '#3A4256'; ctx.fill(); roundRect(ctx, ...Q(40, 528), 240 * s, 12 * s, 5 * s); ctx.fillStyle = C.koraal; ctx.fill();
    ctx.save(); ctx.globalAlpha *= 0.55 * ease(trek); for (let k = 0; k < 3; k++) { const bx = 120 + k * 45, ph = t * 1.5 + k; const pts = []; for (let q = 0; q <= 8; q++) pts.push([bx + Math.sin(q * 0.9 + ph) * 6, 518 - q * 9]); _b5lijn(ctx, Qs(pts), C.koraal, 3 * s); } ctx.restore(); }
  // ruggenmerg als band met wervels erachter, loopt omhoog naar de hersenen
  for (let i = 0; i < 6; i++) { const wy = 230 + i * 95; roundRect(ctx, ...Q(RM - 62, wy), 124 * s, 80 * s, 18 * s); ctx.fillStyle = rgba(B5.bot, 0.16); ctx.fill(); ctx.strokeStyle = rgba(B5.bot, 0.38); ctx.lineWidth = 1.5; ctx.stroke(); }
  const rmL = isL('ruggenmerg'); _b5lijn(ctx, Qs([[RM, 160], [RM, 790]]), rmL ? C.goud : B5.zenuw, 46 * s); _b5lijn(ctx, Qs([[RM, 165], [RM, 790]]), rmL ? _b5mix(B5.zenuw, C.goud, 0.4) : '#CFC7B6', 18 * s);
  // hersenen (zijaanzicht, rustig) met kleine hersenen en hersenstam
  { const hL = isL('hersenen') || hersen >= 0.99;
    ctx.beginPath(); ctx.ellipse(...Q(RM + 75, 150), 62 * s, 34 * s, -0.15, 0, 6.283); ctx.fillStyle = hL ? _b5mix(B5.brein, C.goud, 0.35) : B5.brein; ctx.fill(); ctx.strokeStyle = hL ? C.goud : B5.breinS; ctx.lineWidth = 2; ctx.stroke();
    const B = Qs([[RM - 170, 90], [RM - 120, 25], [RM - 20, 0], [RM + 100, 12], [RM + 165, 70], [RM + 150, 125], [RM + 60, 140], [RM - 10, 150], [RM - 90, 150], [RM - 160, 135]]);
    _b5vorm(ctx, B, B5.brein, B5.breinS, 2, hL); ctx.save(); _b5pad(ctx, B); ctx.clip(); ctx.globalAlpha *= 0.55; for (let i = 0; i < 5; i++) { const pts = []; for (let q = 0; q <= 8; q++) { const u = q / 8; pts.push([RM - 160 + u * 310, 30 + i * 24 + Math.sin(u * 10 + i * 2) * 7]); } _b5lijn(ctx, _b5dicht(Qs(pts), 4), B5.breinS, 2); } ctx.restore(); }
  // arm: bovenarm, onderarm en een hand die plat op de plaat ligt (vingers naar links)
  const huidLijn = (pts, w) => { const D = _b5dicht(Qs(pts), 8); _b5lijn(ctx, D, huidS, (w + 5) * s); _b5lijn(ctx, D, huid, w * s); };
  huidLijn([sch, [620, 345], ell], 100);
  huidLijn([ell, rot([350, 420]), pols], 76);
  { // hand: handpalm + vier vingers + duim, plat (van opzij)
    const D1 = _b5dicht(Qs([pols, rot([190, 508]), rot([130, 516]), top]), 6); _b5lijn(ctx, D1, huidS, 41 * s); _b5lijn(ctx, D1, huid, 36 * s);
    const du = _b5dicht(Qs([rot([225, 480]), rot([180, 478]), rot([152, 488])]), 6); _b5lijn(ctx, du, huidS, 19 * s); _b5lijn(ctx, du, huid, 15 * s);
    ctx.save(); ctx.globalAlpha *= 0.5; for (const f of [[176, 503], [146, 508], [116, 512]]) { const [p1, p2] = [rot(f), rot([f[0] - 4, f[1] + 12])]; _b5lijn(ctx, Qs([p1, p2]), huidS, 1.6); } ctx.restore(); }
  // biceps (spier aan de voorkant van de bovenarm), wordt dikker en korter als hij samentrekt
  const bulk = Math.max(impuls >= 0.98 ? 1 : 0, ease(trek)); const sp = isL('spier');
  { const rx = 135 - 18 * bulk, ry = 26 + 12 * bulk; ctx.save(); ctx.translate(...Q(615 + 8 * bulk, 320 - 4 * bulk)); ctx.rotate(-0.05); ctx.beginPath(); ctx.ellipse(0, 0, rx * s, ry * s, 0, 0, 6.283);
    ctx.fillStyle = sp ? _b5mix(B5.spier, C.goud, 0.35) : B5.spier; ctx.fill(); ctx.strokeStyle = sp ? C.goud : B5.spierR; ctx.lineWidth = sp ? 4 : 2; ctx.stroke();
    ctx.restore(); _b5lijn(ctx, Qs([[615 + 8 * bulk - rx + 6, 322 - 4 * bulk], [ell[0] - 18, ell[1] + 4]]), sp ? C.goud : B5.spierR, 5 * s); } // pees naar de onderarm
  // zenuwen (ivoor met donkere rand): gevoelszenuw vingertop → ruggenmerg, bewegingszenuw ruggenmerg → biceps
  const zIn = _b5dicht(Qs([rot([96, 514]), rot([160, 502]), pols, rot([350, 410]), [ell[0] + 10, ell[1] + 22], [640, 360], [800, 352], [950, 380], [RM - 24, KR]]), 8);
  const zUit = _b5dicht(Qs([[RM - 24, KR + 26], [950, 420], [800, 395], [720, 360], [660, 335]]), 8);
  const zH = _b5dicht(Qs([[RM, KR], [RM, 300], [RM, 150]]), 8);
  const Lin = _b5len(zIn), Luit = _b5len(zUit), LH = _b5len(zH);
  for (const [D, n] of [[zIn, 'zenuwIn'], [zUit, 'zenuwUit']]) { _b5lijn(ctx, D, rgba(B5.holte, 0.6), 9 * s); _b5lijn(ctx, D, isL(n) ? C.goud : B5.zenuw, 5 * s); }
  // zintuig: vertakte zenuwuiteinden in de huid van de vingertop
  { const zk = isL('zintuig') ? C.goud : B5.zenuw; const [zx, zy] = Q(...rot([96, 514])); for (let k = -1; k <= 1; k++) { const an = Math.PI + 0.35 * k + th; _b5lijn(ctx, [[zx, zy], [zx + Math.cos(an) * 16 * s, zy + Math.sin(an) * 16 * s]], rgba(B5.holte, 0.6), 6 * s); _b5lijn(ctx, [[zx, zy], [zx + Math.cos(an) * 16 * s, zy + Math.sin(an) * 16 * s]], zk, 3 * s); _b5stip(ctx, zx + Math.cos(an) * 17 * s, zy + Math.sin(an) * 17 * s, 3.5 * s, zk); } }
  // impuls: goud flitsje (vlak, geen gloed) met een kort staartje
  const flits = (D, L, u) => { const u0 = clamp(u - 0.07, 0, 1); const pts = []; for (let q = 0; q <= 10; q++) pts.push(_b5op(D, L, lerp(u0, u, q / 10))); ctx.save(); ctx.globalAlpha *= 0.5; _b5lijn(ctx, pts, C.goud, 12 * s); ctx.restore(); const [px, py] = _b5op(D, L, u); _b5stip(ctx, px, py, 12 * s, C.goud, '#F6E3A8'); };
  if (impuls >= 0 && impuls < 0.5) flits(zIn, Lin, impuls / 0.5);
  if (impuls >= 0.5 && impuls <= 1) flits(zUit, Luit, (impuls - 0.5) / 0.5);
  if (hersen > 0 && hersen < 0.99) flits(zH, LH, hersen);
  ctx.restore();
  return ank;
}

// ---------- zenuwcel ----------
function zenuwcel(ctx, x, y, s = 1, o = {}) {
  const { a = 1, t = 0, impuls = -1, licht = null, rot = 0, seed = 3 } = o; const Lx = (o.L || 760) * s;
  const col = '#C9D2E0', colR = '#E6ECF4';
  const R = p => [x + p[0] * Math.cos(rot) - p[1] * Math.sin(rot), y + p[0] * Math.sin(rot) + p[1] * Math.cos(rot)];
  const ax = []; for (let i = 0; i <= 30; i++) { const u = i / 30; ax.push(R([40 * s + u * (Lx - 40 * s), Math.sin(u * Math.PI * 1.4 + seed) * 10 * s * Math.sin(u * Math.PI)])); }
  const AD = _b5dicht(ax, 4), AL = _b5len(AD), eind = AD[AD.length - 1];
  const ank = { cellichaam: R([0, 0]), kern: R([-4 * s, 0]), uitloper: _b5op(AD, AL, 0.55).slice(0, 2), eind, korteUitlopers: R([-110 * s, -60 * s]) };
  if (a <= 0.01) return ank;
  const isL = (...n) => _b5isLicht(licht, ...n);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const ck = isL('cellichaam') ? C.goud : col, uk = isL('uitloper') ? C.goud : col;
  // korte, vertakte uitlopers (worden dunner bij elke vertakking)
  const tak = (p, an, len, w, d, sd) => { if (d > 2) return; const b = (hash(sd * 13 + d) - 0.5) * 0.5; const q = [p[0] + Math.cos(an + b) * len, p[1] + Math.sin(an + b) * len]; const m = [p[0] + Math.cos(an + b * 2) * len * 0.5, p[1] + Math.sin(an + b * 2) * len * 0.5];
    ctx.strokeStyle = ck; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); ctx.stroke();
    tak(q, an - 0.4 - 0.2 * hash(sd + d), len * 0.66, w * 0.6, d + 1, sd * 2 + 1); tak(q, an + 0.4 + 0.2 * hash(sd + d + 3), len * 0.66, w * 0.6, d + 1, sd * 2 + 2); };
  for (let k = 0; k < 5; k++) { const an = rot + Math.PI + (k - 2) * 0.62 + (hash(seed * 7 + k) - 0.5) * 0.3; const p = [x + Math.cos(an) * 26 * s, y + Math.sin(an) * 26 * s]; tak(p, an, (55 + 25 * hash(seed + k)) * s, 7 * s, 0, seed * 11 + k); }
  // lange uitloper: overal even dik, eindigt in knopjes
  _b5lijn(ctx, AD, uk, 6 * s); const ea = Math.atan2(eind[1] - AD[AD.length - 3][1], eind[0] - AD[AD.length - 3][0]);
  for (let k = -1; k <= 1; k++) { const an = ea + k * 0.55, bx = eind[0] + Math.cos(an) * 32 * s, by = eind[1] + Math.sin(an) * 32 * s; ctx.strokeStyle = uk; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(eind[0], eind[1]); ctx.quadraticCurveTo(eind[0] + Math.cos(ea) * 14 * s, eind[1] + Math.sin(ea) * 14 * s, bx, by); ctx.stroke(); _b5stip(ctx, bx, by, 7 * s, _b5mixHex(col, '#FFFFFF', 0.2), colR); }
  // impuls: goud bandje dat langs de uitloper loopt (geen gloed)
  if (impuls >= 0 && impuls <= 1) { const u = impuls, du = 30 * s / AL[AL.length - 1]; const pts = []; for (let q = 0; q <= 8; q++) pts.push(_b5op(AD, AL, clamp(u - du + du * 2 * q / 8, 0, 1))); _b5lijn(ctx, pts, C.goud, 13 * s, 'butt');
    ctx.save(); ctx.globalAlpha *= 0.4; const st = []; for (let q = 0; q <= 8; q++) st.push(_b5op(AD, AL, clamp(u - du * 5 + du * 4 * q / 8, 0, 1))); _b5lijn(ctx, st, C.goud, 8 * s); ctx.restore(); }
  // cellichaam met kern en kernlichaampje
  ctx.beginPath(); for (let i = 0; i <= 36; i++) { const an = i / 36 * 6.283; const rr = (32 + 5 * Math.cos(3 * (an - rot))) * s; i ? ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr) : ctx.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath();
  ctx.fillStyle = isL('cellichaam') ? _b5mix(col, C.goud, 0.35) : _b5mixHex(col, '#2A3A58', 0.15); ctx.fill(); ctx.strokeStyle = isL('cellichaam') ? C.goud : colR; ctx.lineWidth = isL('cellichaam') ? 4 : 2; ctx.stroke();
  const [kx, ky] = ank.kern; ctx.beginPath(); ctx.arc(kx, ky, 13 * s, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.strokeStyle = C.kernR; ctx.lineWidth = 1.5; ctx.stroke(); _b5stip(ctx, kx + 2 * s, ky - 3 * s, 4 * s, C.kernR);
  ctx.restore();
  return ank;
}

// ---------- hormoonRoute ----------
function hormoonRoute(ctx, o = {}) {
  const { a = 1, t = 0, x = 160, y = 220, s = 1, fase = 1, klier = 'alvleesklier', licht = null } = o;
  const Q = (u, v) => [x + u * s, y + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const isL = (...n) => _b5isLicht(licht, ...n);
  const VY = 300; // midden van het bloedvat
  const cellen = [[1150, 150, 0], [1400, 155, 1], [1275, 450, 2]]; // doelcellen boven en onder het vat
  const ank = { klier: Q(150, 290), bloedvat: Q(760, VY), hormoon: Q(620, VY - 10), doelcel: Q(1150, 150), doelcel2: Q(1275, 450) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // bloedvat: van de klier naar de doelcellen (rood, met wand)
  const vat = _b5dicht(Qs([[230, VY], [600, VY - 10], [1000, VY + 6], [1560, VY]]), 12), VL = _b5len(vat), vb = 92 * s;
  _b5lijn(ctx, vat, isL('bloedvat') ? C.goud : B5.wandR, vb + 14); _b5lijn(ctx, vat, '#55303C', vb);
  for (let i = 0; i < 14; i++) { const u = ((t * 0.04 + i / 14) % 1); const [px, py, an] = _b5op(vat, VL, u); _b5rbc(ctx, px, py + (hash(i * 3) - 0.5) * vb * 0.5, 15 * s, an + Math.PI / 2 + Math.sin(t + i) * 0.3, 0.2 + 0.6 * hash(i * 5), B5.rood); }
  // klier
  const kL = isL('klier');
  if (klier === 'schildklier') { _b5vorm(ctx, Qs([[150, 230], [210, 170], [260, 200], [255, 360], [205, 390], [150, 330], [95, 390], [45, 360], [40, 200], [90, 170]]), C.paars, B5.klierR, 2, kL); }
  else if (klier === 'bijnier') { _b5vorm(ctx, Qs([[40, 380], [150, 190], [260, 380], [150, 350]]), C.paars, B5.klierR, 2, kL); }
  else if (klier === 'klier') { ctx.beginPath(); ctx.ellipse(...Q(150, 290), 110 * s, 90 * s, 0, 0, 6.283); ctx.fillStyle = kL ? _b5mix(C.paars, C.goud, 0.35) : C.paars; ctx.fill(); ctx.strokeStyle = kL ? C.goud : B5.klierR; ctx.lineWidth = kL ? 4 : 2; ctx.stroke(); }
  else { _b5vorm(ctx, Qs([[20, 330], [60, 250], [160, 230], [260, 240], [300, 280], [270, 320], [170, 335], [90, 370], [30, 380]]), '#E3C27E', '#B89A5A', 2, kL);
    for (let k = 0; k < 5; k++) { const [ex, ey] = Q(70 + k * 45, 300 - (k % 2) * 26); ctx.beginPath(); ctx.arc(ex, ey, 14 * s, 0, 6.283); ctx.fillStyle = _b5mixHex(C.paars, '#FFFFFF', 0.1); ctx.fill(); ctx.strokeStyle = B5.klierR; ctx.lineWidth = 1.5; ctx.stroke(); } } // eilandjes
  // doelcellen: ronde cellen met kern en receptoren (paarse inkepingen) aan de kant van het vat
  const dL = isL('doelcel'); const rc = 92 * s;
  for (const [ux, uy, i] of cellen) { const [px, py] = Q(ux, uy); ctx.beginPath(); ctx.arc(px, py, rc, 0, 6.283); ctx.fillStyle = dL ? _b5mix('#2A3448', C.goud, 0.18) : '#2A3448'; ctx.fill(); ctx.strokeStyle = dL ? C.goud : C.er; ctx.lineWidth = dL ? 4 : 2; ctx.stroke();
    nucleus(ctx, px - rc * 0.3 * (i === 2 ? -1 : 1), py + (uy < VY ? -1 : 1) * rc * 0.25, rc * 0.3, 0.55, t); // kern gedimd: paars is hier hormoon
    const naarVat = uy < VY ? Math.PI / 2 : -Math.PI / 2; for (let k = -1; k <= 1; k++) { const an = naarVat + k * 0.45, rx = px + Math.cos(an) * rc, ry = py + Math.sin(an) * rc; ctx.save(); ctx.translate(rx, ry); ctx.rotate(an); ctx.strokeStyle = C.paars; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(0, -9 * s); ctx.lineTo(10 * s, -9 * s); ctx.moveTo(0, 9 * s); ctx.lineTo(10 * s, 9 * s); ctx.stroke(); ctx.restore(); } }
  // suiker (oker zeshoekjes) in het bloed; vanaf fase 0,75 gaan ze de cellen in
  const fs = clamp((fase - 0.75) / 0.25, 0, 1);
  for (let i = 0; i < 16; i++) { const u = 0.45 + 0.52 * hash(i * 11 + 4); const [bx, by] = _b5op(vat, VL, u); const sy = by + (hash(i * 11 + 5) - 0.5) * vb * 0.6, sx = bx + Math.sin(t * 0.6 + i) * 6 * s;
    const doel = cellen[i % 3], kz = doel[2] === 2 ? -1 : 1, [dx, dy] = Q(doel[0] + kz * (28 + hash(i * 11 + 6) * 40), doel[1] + (doel[1] < VY ? 1 : -1) * (10 + hash(i * 11 + 7) * 45)); const k = ease(clamp(fs * 1.4 - hash(i * 11 + 8) * 0.4, 0, 1));
    _b5zeshoek(ctx, lerp(sx, dx, k), lerp(sy, dy, k), 8 * s, C.oker, lighten(C.oker, 0.35)); }
  // hormoon (paarse stipjes): uit de klier het vat in, stroomt mee, zet zich op de receptoren
  const fm = clamp(fase / 0.25, 0, 1), fs2 = clamp((fase - 0.25) / 0.35, 0, 1), fb = clamp((fase - 0.6) / 0.15, 0, 1);
  for (let i = 0; i < 9; i++) { const [kx, ky] = Q(110 + hash(i * 5 + 1) * 120, 300 + (hash(i * 5 + 2) - 0.5) * 50); if (fm * 9 < i) continue;
    const doel = cellen[i % 3], naarVat = doel[1] < VY ? Math.PI / 2 : -Math.PI / 2, kk = Math.floor(i / 3) - 1, an = naarVat + kk * 0.45; const [rx0, ry0] = Q(doel[0], doel[1]); const rx = rx0 + Math.cos(an) * (rc + 14 * s), ry = ry0 + Math.sin(an) * (rc + 14 * s);
    const uu = 0.05 + (0.62 + 0.26 * hash(i * 5 + 3)) * ease(fs2); let [px, py] = _b5op(vat, VL, uu); py += (hash(i * 5 + 4) - 0.5) * vb * 0.5 + Math.sin(t * 1.3 + i) * 4 * s;
    if (fs2 <= 0) { px = lerp(kx, px, ease(fm * 9 - i)); py = lerp(ky, py, ease(fm * 9 - i)); }
    _b5stip(ctx, lerp(px, rx, ease(fb)), lerp(py, ry, ease(fb)), 9 * s, C.paars, B5.klierR); }
  ctx.restore();
  return ank;
}
