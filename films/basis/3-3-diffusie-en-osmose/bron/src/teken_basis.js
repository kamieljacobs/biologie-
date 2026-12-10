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

// ===== Blok 3 Stoffen van het leven: gedeelde moleculen (reeksbrief blok 3) =====
// Zelfde kleuren als de opdrachttekeningen (basis/bron/tekeningen.py, blok 3):
// O koraal, H licht, C donkergrijs, N lichtblauw; water = O + 2 H in een V (± 105°); glucose = oker zeshoek;
// zetmeel = keten van zeshoeken; eiwit = kralenketen die vouwt; vet = geel kopje met drie staarten; zout = grijze blokjes.
// Moleculen nooit op schaal naast een cel of voorwerp: altijd in een zoomcirkel of op een eigen vlak met 'NIET OP SCHAAL'.
const BB3 = { O: '#E07A5F', H: '#E6ECF4', C: '#6F7A8A', N: '#7FB2E5', glucose: '#C9A35C', vet: '#E8C65A', zout: '#B8C2D0',
  aa: ['#E07A5F', '#5BA4C9', '#7FC48F', '#B49AD9'] };

function atoom(ctx, x, y, r, soort = 'O', o = {}) {
  const { a = 1, letter = r >= 9, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { ctx.beginPath(); ctx.arc(x, y, r * 1.6, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.25 * glow); ctx.fill(); }
  const kl = BB3[soort] || C.text2;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, lighten(kl, 0.35)); g.addColorStop(1, kl);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
  if (letter) text(ctx, soort, x, y + r * 0.04, `700 ${Math.round(r * 1.05)}px "Source Sans 3", sans-serif`, soort === 'H' ? '#1B2433' : '#FFFFFF', 'center', 'middle');
  ctx.restore();
}

// watermolecuul: s=1 → O straal 13 px; hoek in graden (0 = H's naar beneden)
function watermolecuul(ctx, x, y, s = 1, hoek = 0, o = {}) {
  const { a = 1, letters = s >= 1.4, glow = 0, uiteen = 0 } = o; if (a <= 0.01) return;
  const ro = 13 * s, rh = 8.5 * s, d = 17 * s * (1 + uiteen * 2.5);
  ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { ctx.beginPath(); ctx.arc(x, y, ro * 2.2, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.22 * glow); ctx.fill(); }
  for (const da of [-52.5, 52.5]) { const t = (hoek + 90 + da) * Math.PI / 180; atoom(ctx, x + d * Math.cos(t), y + d * Math.sin(t), rh, 'H', { letter: letters }); }
  atoom(ctx, x, y, ro, 'O', { letter: letters });
  ctx.restore();
}

function glucoseRing(ctx, x, y, r = 16, o = {}) {
  const { a = 1, rot = 0, glow = 0, kl = BB3.glucose } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { hexagon(ctx, x, y, r * 1.45, rgba(C.goud, 0.2 * glow), null, 0, rot); }
  hexagon(ctx, x, y, r, '#4B4433', kl, Math.max(1.5, r * 0.14), rot);
  ctx.restore();
}

// zetmeel: keten van n glucoses langs een licht golvende lijn; los (0..1) laat de ringen uit elkaar drijven
function zetmeelKetting(ctx, x, y, n, r = 16, o = {}) {
  const { a = 1, los = 0, t = 0, hoek = 0, golf = 0.35, glowIdx = -1, upto = n } = o; if (a <= 0.01) return [];
  const stap = r * 2.5, pos = [];
  for (let i = 0; i < n; i++) {
    const px = i * stap, py = Math.sin(i * 0.8 + t * 0.6) * r * golf * 2;
    const ex = los * Math.sin(i * 2.1 + 1) * r * 2.2, ey = los * Math.cos(i * 1.7) * r * 2.6;
    const c = Math.cos(hoek), s = Math.sin(hoek);
    pos.push([x + (px + ex) * c - (py + ey) * s, y + (px + ex) * s + (py + ey) * c]);
  }
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = BB3.glucose; ctx.lineWidth = Math.max(2, r * 0.16); ctx.globalAlpha *= (1 - los);
  ctx.beginPath(); for (let i = 0; i < Math.min(upto, n); i++) i ? ctx.lineTo(pos[i][0], pos[i][1]) : ctx.moveTo(pos[i][0], pos[i][1]); ctx.stroke();
  ctx.restore();
  for (let i = 0; i < Math.min(upto, n); i++) glucoseRing(ctx, pos[i][0], pos[i][1], r, { a, rot: i * 0.25, glow: i === glowIdx ? 1 : 0 });
  return pos;
}

// eiwit: kralenketen; vouw 0 = recht langs x, 1 = opgevouwen kluwen; geeft de kraalposities terug
function aminozuurKetting(ctx, x, y, n = 16, r = 11, o = {}) {
  const { a = 1, vouw = 0, t = 0, glowIdx = -1, upto = n, los = 0, seed = 3 } = o; if (a <= 0.01) return [];
  const pos = [], stap = r * 2.15;
  for (let i = 0; i < n; i++) {
    const rx = x + i * stap, ry = y;
    const R = n * stap / (2 * Math.PI) * 0.92, u = i / n, ang = Math.PI + u * Math.PI * 2, rr = R * (1 + 0.22 * Math.sin(3 * ang + seed));
    const kx = x + R + Math.cos(ang) * rr, ky = y + Math.sin(ang) * rr * 0.85;
    const ex = los * Math.sin(i * 2.3 + seed) * r * 3, ey = los * Math.cos(i * 1.9 + seed) * r * 3;
    pos.push([rx + (kx - rx) * vouw + ex + Math.sin(t * 1.3 + i) * 0.6, ry + (ky - ry) * vouw + ey + Math.cos(t * 1.1 + i) * 0.6]);
  }
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba(C.line, 0.85 * (1 - los)); ctx.lineWidth = Math.max(1.5, r * 0.2);
  ctx.beginPath(); for (let i = 0; i < Math.min(upto, n); i++) i ? ctx.lineTo(pos[i][0], pos[i][1]) : ctx.moveTo(pos[i][0], pos[i][1]); ctx.stroke();
  for (let i = 0; i < Math.min(upto, n); i++) {
    const [px, py] = pos[i], kl = BB3.aa[(i * 7 + seed) % 4];
    if (i === glowIdx) { ctx.beginPath(); ctx.arc(px, py, r * 1.7, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.28); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore(); return pos;
}

// vetmolecuul: geel kopje met drie zigzagstaarten naar rechts; s=1 → ± 170 × 80 px; los 0..1 = staarten komen los
function vetMolecuul(ctx, x, y, s = 1, o = {}) {
  const { a = 1, los = 0, hoek = 0, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek);
  if (glow > 0) { ctx.beginPath(); ctx.ellipse(70 * s, 0, 110 * s, 60 * s, 0, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.18 * glow); ctx.fill(); }
  roundRect(ctx, -10 * s, -36 * s, 20 * s, 72 * s, 9 * s); shape(ctx, rgba(BB3.vet, 0.55), BB3.vet, 2 * s);
  [-24, 0, 24].forEach((dy, i) => {
    const sx = los * 34 * s * (1 + i * 0.4), sy = los * (i - 1) * 24 * s;
    ctx.strokeStyle = BB3.vet; ctx.lineWidth = 3.2 * s; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
    for (let j = 0; j <= 11; j++) { const px = 12 * s + sx + j * 13 * s, py = dy * s + sy + (j % 2 ? 6 : -6) * s; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
  });
  ctx.restore();
}

function zoutBlokje(ctx, x, y, s = 11, rot = 0, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  roundRect(ctx, -s / 2, -s / 2, s, s, s * 0.15); shape(ctx, BB3.zout, '#8C97A8', 1.2); ctx.restore();
}

// glas of bekerglas in zijaanzicht; vulling 0..1, kleur van de vloeistof
function beker(ctx, x, y, w, h, o = {}) {
  const { a = 1, vulling = 0.7, kleur = C.teal, kleurA = 0.22, rand = C.line } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const t = w * 0.08, yb = y + h, yv = y + h * (1 - vulling);
  ctx.beginPath(); ctx.moveTo(x + t * (1 - vulling) , yv); ctx.lineTo(x + w - t * (1 - vulling), yv); ctx.lineTo(x + w - t, yb - 10); ctx.quadraticCurveTo(x + w - t, yb, x + w - t - 10, yb); ctx.lineTo(x + t + 10, yb); ctx.quadraticCurveTo(x + t, yb, x + t, yb - 10); ctx.closePath();
  ctx.fillStyle = rgba(kleur, kleurA); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + t * (1 - vulling), yv); ctx.lineTo(x + w - t * (1 - vulling), yv); ctx.strokeStyle = kleur; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + t, yb - 10); ctx.quadraticCurveTo(x + t, yb, x + t + 10, yb); ctx.lineTo(x + w - t - 10, yb); ctx.quadraticCurveTo(x + w - t, yb, x + w - t, yb - 10); ctx.lineTo(x + w, y);
  ctx.strokeStyle = rand; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

// stuk halfdoorlatend membraan (verticaal, licht gebogen): dubbele lichte lijn met smalle kanaaltjes; geeft x(y) terug
function membraanStuk(ctx, x, y0, y1, o = {}) {
  const { a = 1, buig = 0, kanalen = 7, kl = C.line } = o; if (a <= 0.01) return () => x;
  const X = yy => x + buig * Math.sin((yy - y0) / (y1 - y0) * Math.PI);
  ctx.save(); ctx.globalAlpha *= a;
  const gh = 16, gaten = []; for (let k = 0; k < kanalen; k++) gaten.push(y0 + (y1 - y0) * (k + 0.5) / kanalen);
  ctx.fillStyle = rgba(kl, 0.10); ctx.beginPath(); for (let yy = y0; yy <= y1; yy += 4) ctx.lineTo(X(yy) - 7, yy); for (let yy = y1; yy >= y0; yy -= 4) ctx.lineTo(X(yy) + 7, yy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = kl; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const grenzen = [y0]; gaten.forEach(g => grenzen.push(g - gh / 2, g + gh / 2)); grenzen.push(y1);
  for (const side of [-7, 7]) for (let k = 0; k < grenzen.length; k += 2) {
    ctx.beginPath(); for (let yy = grenzen[k]; yy <= grenzen[k + 1]; yy += 3) { const px = X(yy) + side; yy === grenzen[k] ? ctx.moveTo(px, yy) : ctx.lineTo(px, yy); } ctx.stroke();
  }
  ctx.restore(); return X;
}
