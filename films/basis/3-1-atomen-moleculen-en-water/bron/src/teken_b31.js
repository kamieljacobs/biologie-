// Basis biologie 3.1 Atomen, moleculen en water — eigen tekeningen (voorvoegsel b31_), 10 dec 2026.
// Gedeelde reekstekeningen (atoom, watermolecuul, glucoseRing, zoutBlokje, beker, dierlijkeCel) komen uit engine/teken_basis.js.
// Kandidaten voor teken_basis.js (hoofdsessie): b31_sucrose (tafelsuiker: zeshoek + vijfhoek), b31_suikerKlontje, b31_silhouetVul.

const B31_THEE = '#9C6A3C';

// tafelsuiker (sucrose) = glucose-zesring + fructose-vijfring, verbonden via één O-brugje; oker (BB3.glucose). r = straal zeshoek.
function b31_sucrose(ctx, x, y, r = 14, o = {}) {
  const { a = 1, rot = 0, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const kl = BB3.glucose, lw = Math.max(1.5, r * 0.16);
  const hx = -r * 1.15, px = r * 1.2, pr = r * 0.88;
  if (glow > 0) { ctx.beginPath(); ctx.ellipse(0, 0, r * 2.9, r * 1.7, 0, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.22 * glow); ctx.fill(); }
  const poly = (cx, cy, rr, n, r0) => { ctx.beginPath(); for (let i = 0; i < n; i++) { const an = r0 + i * 6.283 / n; const X = cx + Math.cos(an) * rr, Y = cy + Math.sin(an) * rr; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.closePath(); };
  ctx.strokeStyle = kl; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(hx + r, 0); ctx.lineTo(px - pr, 0); ctx.stroke();
  poly(hx, 0, r, 6, 0); ctx.fillStyle = '#4B4433'; ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = lw; ctx.stroke();
  poly(px, 0, pr, 5, Math.PI); ctx.fillStyle = '#4B4433'; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// suikerklontje in zijaanzicht (kubus met lichte bovenkant); s = ribbe in px; los 0..1 = korrelrand
function b31_suikerKlontje(ctx, x, y, s, o = {}) {
  const { a = 1 } = o; if (a <= 0.01 || s < 1) return;
  ctx.save(); ctx.globalAlpha *= a; const d = s * 0.28;
  ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x - s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2, y - s / 2); ctx.closePath(); shape(ctx, '#FFFFFF', '#B8C2D0', 1);
  ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y + s / 2 - d); ctx.lineTo(x + s / 2, y + s / 2); ctx.closePath(); shape(ctx, '#CDD5DF', '#B8C2D0', 1);
  ctx.beginPath(); ctx.rect(x - s / 2, y - s / 2, s, s); shape(ctx, '#EEF1F5', '#B8C2D0', 1);
  ctx.fillStyle = 'rgba(160,170,185,0.5)'; for (let i = 0; i < 6; i++) ctx.fillRect(x - s / 2 + hash(i + 3) * s * 0.85, y - s / 2 + hash(i + 9) * s * 0.85, Math.max(1, s * 0.06), Math.max(1, s * 0.06));
  ctx.restore();
}

// silhouet van een castpersonage als 'glas dat volloopt': egaal donker silhouet (geen kleren), van onder gevuld met water
// (verzadigd teal, golvende bovenrand, glans, een paar V'tjes). Geeft yVul (waterlijn) en de ankers van persoon terug.
let _b31off = null;
function b31_silhouetVul(ctx, id, x, voet, h, vul, o = {}) {
  const { outfit, pose = 'staan', t = 0, kijk = 1, a = 1, vs = 0.55 } = o;
  if (!_b31off) { _b31off = document.createElement('canvas'); _b31off.width = W; _b31off.height = H; }
  const c = _b31off.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
  const r = persoon(c, id, x, voet, h, { outfit, uit: 'neutraal', pose, t, kijk });
  c.globalCompositeOperation = 'source-in'; c.fillStyle = '#34425E'; c.fillRect(0, 0, W, H);
  const top = voet - h * 0.99, yv = voet - (voet - top) * vul;
  c.globalCompositeOperation = 'source-atop';
  if (vul > 0.001) {
    c.beginPath(); c.moveTo(0, H); for (let px = 0; px <= W; px += 12) c.lineTo(px, yv + Math.sin(px * 0.045 + t * 3) * 5); c.lineTo(W, H); c.closePath(); c.fillStyle = '#3D8FBF'; c.fill();
    c.strokeStyle = '#9FD3EE'; c.lineWidth = 4; c.beginPath(); for (let px = 0; px <= W; px += 12) { const yy = yv + Math.sin(px * 0.045 + t * 3) * 5; px ? c.lineTo(px, yy) : c.moveTo(px, yy); } c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - h * 0.07, yv + 18, h * 0.018, Math.max(0, voet - yv - 40));
    for (let i = 0; i < 12; i++) { const yy = yv + 30 + hash(i + 3) * (voet - yv - 50), xx = x + (hash(i + 8) - 0.5) * h * (yy < voet - h * 0.47 ? 0.24 : 0.14); if (yy < voet - 10 && yy > yv + 20) watermolecuul(c, xx, yy + Math.sin(t + i) * 3, vs, hash(i) * 360 + t * 20); }
  }
  c.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalAlpha *= a; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(_b31off, 0, 0); ctx.restore();
  return Object.assign({ yVul: yv, top }, r);
}

// personenweegschaal (± 30 cm breed); cm = px per cm; getal = tekst op het schermpje
function b31_personenWeegschaal(ctx, x, y, cm, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; const w = 30 * cm, hgt = 3.2 * cm;
  ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - hgt, w, hgt, hgt * 0.45); shape(ctx, '#D8DEE6', '#9AA3B2', 2);
  roundRect(ctx, x - w * 0.16, y - hgt * 0.78, w * 0.32, hgt * 0.5, 3); shape(ctx, '#1B2433', null); ctx.restore();
  return { x, y: y - hgt * 0.53 };
}
function b31_display(ctx, x, y, w, s, o = {}) { // groot leesbaar schermpje (LCD)
  const { a = 1, glow = 0 } = o; if (a <= 0.01) return; const h = w * 0.42;
  ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - h / 2, w, h, 12); shape(ctx, '#1B2433', glow > 0 ? C.goud : '#5A6478', glow > 0 ? 3 : 2);
  text(ctx, s, x, y + h * 0.02, `700 ${Math.round(h * 0.62)}px "IBM Plex Mono", monospace`, '#9FE3B0', 'center', 'middle'); ctx.restore();
}

// keukenweegschaal in zijaanzicht; cm = px per cm; bovenkant plateau op y; geeft plateau-hoogte terug
function b31_keukenWeegschaal(ctx, x, y, cm, getal, o = {}) {
  const { a = 1, glow = 0 } = o; if (a <= 0.01) return y; const w = 22 * cm;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y + 0.4 * cm, w, 2.6 * cm, 0.8 * cm); shape(ctx, '#C9CFD8', '#9AA3B2', 2); // voet
  roundRect(ctx, x - w / 2 - 0.5 * cm, y, w + cm, 0.5 * cm, 3); shape(ctx, '#E6EAF0', '#9AA3B2', 2); // plateau
  const dw = 7 * cm; roundRect(ctx, x - dw / 2, y + 1.0 * cm, dw, 1.6 * cm, 4); shape(ctx, '#1B2433', glow > 0 ? C.goud : null, 3);
  text(ctx, getal, x, y + 1.82 * cm, `700 ${Math.round(1.25 * cm)}px "IBM Plex Mono", monospace`, '#9FE3B0', 'center', 'middle');
  ctx.restore(); return y;
}

// theeglas (zijaanzicht) met thee; vul 0..1; cm schaal; glas 7 cm breed, 10 cm hoog; onderkant op y
function b31_theeglas(ctx, x, y, cm, o = {}) {
  const { a = 1, vul = 0.85, kleur = B31_THEE } = o; if (a <= 0.01) return;
  beker(ctx, x - 3.5 * cm, y - 10 * cm, 7 * cm, 10 * cm, { a, vulling: vul, kleur, kleurA: 0.55, rand: '#AFC0D0' });
}
function b31_schoteltje(ctx, x, y, w, o = {}) {
  const { a = 1, vul = 0, kleur = B31_THEE, kleef = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - w * 0.09); ctx.quadraticCurveTo(x - w * 0.36, y, x - w * 0.22, y + w * 0.02); ctx.lineTo(x + w * 0.22, y + w * 0.02); ctx.quadraticCurveTo(x + w * 0.36, y, x + w / 2, y - w * 0.09); ctx.closePath(); shape(ctx, '#E3E8EE', '#9AA3B2', 2);
  if (vul > 0.01) { ctx.beginPath(); ctx.ellipse(x, y - w * 0.035, w * 0.36, w * 0.045 * Math.max(0.35, vul), 0, 0, 6.283); ctx.fillStyle = rgba(kleur, 0.75); ctx.fill(); }
  if (kleef > 0.01) { ctx.save(); ctx.globalAlpha *= kleef; ctx.beginPath(); ctx.ellipse(x, y - w * 0.03, w * 0.3, w * 0.022, 0, 0, 6.283); ctx.fillStyle = '#D9B56E'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function b31_lepeltje(ctx, x, y, hoek, cm, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek);
  ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 0.35 * cm; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -12 * cm); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0.6 * cm, 0.8 * cm, 1.2 * cm, 0, 0, 6.283); ctx.fillStyle = '#C9CED6'; ctx.fill(); ctx.restore();
}

// tafelblad (Schema-vlak)
function b31_tafel(ctx, y) { ctx.fillStyle = '#3A3226'; ctx.fillRect(0, y, W, H - y); ctx.fillStyle = '#4A4030'; ctx.fillRect(0, y, W, 10); }
// badkamer: lichte tegelwand + vloer (vlak, Schema-kleuren)
function b31_badkamer(ctx, vloerY) {
  ctx.fillStyle = '#22324E'; ctx.fillRect(0, 0, W, vloerY);
  ctx.strokeStyle = 'rgba(143,160,181,0.10)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, vloerY); ctx.stroke(); } for (let y = 0; y < vloerY; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = '#2E3C55'; ctx.fillRect(0, vloerY, W, H - vloerY);
}

// telefoon (vooraanzicht), w = breedte px
function b31_telefoon(ctx, x, y, w, a = 1) {
  if (a <= 0.01) return; const h = w * 2.05; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, w * 0.16); shape(ctx, '#2A2F3E', '#8FA0B5', 3);
  roundRect(ctx, x - w * 0.42, y - h * 0.44, w * 0.84, h * 0.86, w * 0.08); shape(ctx, '#1B2433', null); ctx.restore();
}

// hartslaglijntje; door = doorgestreept
function b31_hartslag(ctx, x, y, w, col, a = 1, t = 0, door = false) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
  const pts = door ? [[0, 0], [1, 0]] : [[0, 0], [0.3, 0], [0.38, -0.5], [0.46, 0.45], [0.54, -0.15], [0.6, 0], [1, 0]];
  pts.forEach(([u, v], i) => { const X = x - w / 2 + u * w, Y = y + v * w * 0.5; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  if (door) kruis(ctx, x, y, w * 0.28, 1, C.koraal);
  ctx.restore();
}

// losse atomen in een veld (zonnebloempatroon: gelijkmatig, geen overlap); soorten = string zoals 'CHONOCH'
function b31_atoomVeld(ctx, cx, cy, rx, ry, soorten, t, o = {}) {
  const { a = 1, r = 22, seed = 1 } = o; if (a <= 0.01) return; const n = soorten.length;
  for (let i = 0; i < n; i++) { const d = Math.sqrt((i + 0.5) / n) * 0.88, an = i * 2.39996 + seed; const w = wander(i + seed * 10, t, Math.min(6, r * 0.25), 0.5);
    const s = soorten[i]; atoom(ctx, cx + Math.cos(an) * d * rx + w.x, cy + Math.sin(an) * d * ry + w.y, s === 'H' ? r * 0.65 : r, s, { a }); }
}

// huidweefsel (Micro): bolle, tegen elkaar gedrukte cellen met kern, onregelmatig (geen raster)
function b31_huid(ctx, x0, y0, w, h, d, t = 0, o = {}) {
  const { gold = -1 } = o; const cells = [];
  for (let j = -1; j * d * 0.86 < h + d; j++) for (let i = -1; i * d < w + d; i++) {
    const k = (j + 7) * 50 + i + 7; cells.push([x0 + i * d + (j % 2 ? d / 2 : 0) + (hash(k) - 0.5) * d * 0.3, y0 + j * d * 0.86 + (hash(k + 99) - 0.5) * d * 0.25, k]); }
  cells.forEach(([x, y, k], n) => { blob(ctx, x, y, d * 0.5, d * 0.44, 0.12, k, t * 0.2); shape(ctx, '#3A3346', '#C8A6B8', 1.5);
    circ(ctx, x + (hash(k + 5) - 0.5) * d * 0.2, y + (hash(k + 6) - 0.5) * d * 0.15, d * 0.14, rgba(C.paars, 0.8), '#B4A7DA', 1); });
  return cells;
}

// kampvuur (Macro, licht van boven): stenen in een kring (ellips), hout, as binnen de kring, gelaagde vlammen, gloed en rook
// brand 0..1 (0 = vol hout, 1 = klein hoopje as); cm = px per cm; geeft het rookpunt boven het vuur terug
function b31_kampvuur(ctx, x, y, cm, brand, t, o = {}) {
  const { asGlow = 0, a = 1 } = o; if (a <= 0.01) return [x, y - 60 * cm]; ctx.save(); ctx.globalAlpha *= a;
  const RX = 52 * cm, RY = 13 * cm, f = Math.max(0, 1 - brand * 1.05), k = 1 - brand * 0.9;
  ctx.beginPath(); ctx.ellipse(x, y, RX * 1.6, RY * 2.2, 0, 0, 6.283); ctx.fillStyle = rgba('#F2B14E', 0.10 + 0.10 * f); ctx.fill(); // gloed op de grond
  ctx.beginPath(); ctx.ellipse(x, y, RX * 0.85, RY * 0.8, 0, 0, 6.283); ctx.fillStyle = '#2C3A2E'; ctx.fill();
  const steen = (u) => { const an = u * 6.283; const sx = x + Math.cos(an) * RX, sy = y + Math.sin(an) * RY; blob(ctx, sx, sy - 3 * cm, 9 * cm, 6 * cm, 0.15, Math.round(u * 40), 0); shape(ctx, '#6E7888', '#98A2B2', 1.5); };
  const N = 12; for (let i = 0; i < N; i++) { const u = i / N; if (Math.sin(u * 6.283) < 0) steen(u); } // achterste stenen
  // as binnen de kring
  const asW = (12 + brand * 10) * cm, asH = (2 + brand * 4) * cm;
  ctx.beginPath(); ctx.ellipse(x, y - 1 * cm, asW, asH, 0, Math.PI, 0); ctx.closePath(); shape(ctx, '#8E8E8A', '#B4B4AE', 1.5);
  if (asGlow > 0) { ctx.save(); ctx.globalAlpha *= asGlow; ctx.beginPath(); ctx.ellipse(x, y - 2 * cm, asW + 10, asH + 14, 0, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  // hout (tipi), krimpt met brand
  if (k > 0.15) [[-1, 0.5], [1, -0.5], [0, 0]].forEach(([d, rot]) => { ctx.save(); ctx.translate(x + d * 14 * cm * k, y - 12 * cm * k); ctx.rotate(rot); roundRect(ctx, -30 * cm * k, -4 * cm * k, 60 * cm * k, 8 * cm * k, 3 * cm * k); shape(ctx, '#7A5236', '#A0714C', 2); ctx.fillStyle = rgba('#2A1E16', 0.6 * brand); ctx.fill(); ctx.restore(); });
  // vlammen: drie lagen golvende tongen
  if (f > 0.03) [[1, '#E07A5F'], [0.72, '#F2994A'], [0.45, '#F2CF5A']].forEach(([sz, col], L) => {
    ctx.beginPath(); const bw = 34 * cm * sz * f, bh = 75 * cm * sz * f, by = y - 6 * cm; ctx.moveTo(x - bw, by);
    for (let i = 0; i <= 4; i++) { const u = i / 4, tx = x - bw + u * 2 * bw, th = bh * (0.55 + 0.45 * Math.sin(u * Math.PI)) * (0.88 + 0.12 * Math.sin(t * 6 + i * 1.7 + L)); const mx = tx - bw * 0.25; ctx.quadraticCurveTo(mx, by - th * 0.55, tx + Math.sin(t * 4 + i + L) * 3 * cm, by - th); ctx.quadraticCurveTo(tx + bw * 0.2, by - th * 0.4, tx + bw * 0.25, by); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); });
  for (let i = 0; i < N; i++) { const u = i / N; if (Math.sin(u * 6.283) >= 0) steen(u); } // voorste stenen
  // rook
  for (let i = 0; i < 7; i++) { const u = ((t * 0.18 + i / 7) % 1), ry = y - 60 * cm - u * 70 * cm; ctx.beginPath(); ctx.ellipse(x + Math.sin(u * 4 + i) * 12 * cm, ry, (10 + u * 18) * cm, (7 + u * 10) * cm, 0, 0, 6.283); ctx.fillStyle = rgba('#C9CED6', 0.16 * (1 - u)); ctx.fill(); }
  ctx.restore(); return [x, y - 85 * cm];
}

// CO2-achtig groepje (C met twee O op een lijn) en H2O; alleen als 'nieuwe moleculen', geen namen
function b31_co2(ctx, x, y, r, rot = 0, a = 1) { if (a <= 0.01) return; const d = r * 1.75, c = Math.cos(rot), sn = Math.sin(rot); atoom(ctx, x - d * c, y - d * sn, r, 'O', { a }); atoom(ctx, x + d * c, y + d * sn, r, 'O', { a }); atoom(ctx, x, y, r, 'C', { a }); }

// bouwblokje (3D-achtig) in een atoomkleur
function b31_blok(ctx, x, y, w, h, kl, rot = 0, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  roundRect(ctx, -w / 2, -h / 2, w, h, 6); shape(ctx, kl, lighten(kl, 0.3), 2);
  const n = Math.max(1, Math.round(w / 38)); for (let i = 0; i < n; i++) { const nx = -w / 2 + (i + 0.5) * w / n; roundRect(ctx, nx - 9, -h / 2 - 8, 18, 9, 3); shape(ctx, kl, lighten(kl, 0.3), 1.5); }
  ctx.restore();
}

// bloedvat in doorsnede (Schema): horizontale buis met stroom; molecuulniveau binnen een zoomcirkel
function b31_bloedStroom(ctx, cx, cy, r, t) {
  ctx.fillStyle = rgba(C.teal, 0.20); ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  for (let i = 0; i < 34; i++) { const sp = 40 + 30 * hash(i + 2); const x = cx - r + ((hash(i) * 2 * r + t * sp) % (2 * r)), y = cy - r * 0.85 + hash(i + 50) * r * 1.7 + Math.sin(t + i) * 4;
    watermolecuul(ctx, x, y, 0.75, hash(i + 7) * 360 + t * 20); }
  for (let i = 0; i < 7; i++) { const x = cx - r + ((hash(i + 200) * 2 * r + t * 45) % (2 * r)), y = cy - r * 0.7 + hash(i + 300) * r * 1.4; zoutBlokje(ctx, x, y, 16, t * 0.5 + i); }
  for (let i = 0; i < 5; i++) { const x = cx - r + ((hash(i + 400) * 2 * r + t * 38) % (2 * r)), y = cy - r * 0.6 + hash(i + 500) * r * 1.2; circ(ctx, x, y, 7, 'rgba(230,236,244,0.55)', 'rgba(230,236,244,0.8)', 1); }
}

// spierweefsel (Micro): lange vezels met dwarsstrepen en kernen aan de rand
function b31_spier(ctx, cx, cy, r) {
  ctx.fillStyle = C.bgMicro; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  for (let k = -3; k <= 3; k++) { const y = cy + k * r * 0.3; roundRect(ctx, cx - r * 1.2, y - r * 0.12, r * 2.4, r * 0.24, r * 0.1); shape(ctx, '#7A3A40', '#B0626A', 1.5);
    ctx.strokeStyle = 'rgba(240,200,200,0.25)'; ctx.lineWidth = 2; for (let x = cx - r * 1.2; x < cx + r * 1.2; x += 12) { ctx.beginPath(); ctx.moveTo(x, y - r * 0.11); ctx.lineTo(x, y + r * 0.11); ctx.stroke(); }
    for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.ellipse(cx - r + (j * 0.7 + hash(k + 9) * 0.5) * r, y - r * 0.08, 10, 4, 0, 0, 6.283); ctx.fillStyle = rgba(C.paars, 0.9); ctx.fill(); } }
}

// boterham met kaas op een bordje (cm = px per cm; bord 26 cm)
function b31_boterham(ctx, x, y, cm, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y, 13 * cm, 2.6 * cm, 0, 0, 6.283); shape(ctx, '#E3E8EE', '#9AA3B2', 2);
  roundRect(ctx, x - 5.5 * cm, y - 2.8 * cm, 11 * cm, 1.6 * cm, 0.6 * cm); shape(ctx, '#C98E4E', '#A6703A', 1.5);
  roundRect(ctx, x - 5.2 * cm, y - 3.4 * cm, 10.4 * cm, 0.7 * cm, 0.2 * cm); shape(ctx, '#F2CF5A', '#D9B23C', 1.5);
  roundRect(ctx, x - 5.5 * cm, y - 4.6 * cm, 11 * cm, 1.3 * cm, 0.6 * cm); shape(ctx, '#C98E4E', '#A6703A', 1.5);
  ctx.restore();
}

// gestippelde gouden pijl
function b31_stippelPijl(ctx, x1, y1, x2, y2, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([14, 12]); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
  pijl(ctx, x2 - (x2 - x1) * 0.02, y2 - (y2 - y1) * 0.02, x2, y2, C.goud, 1, 4, 22); ctx.restore();
}

// puzzelkaart rechtsboven
function b31_puzzelKaart(ctx, kop, r1, r2, a = 1, x = 1240, y = 110) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, 600, r2 ? 190 : 140, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2);
  metaText(ctx, kop, x + 40, y + 50, C.goud, 'left', 26); text(ctx, r1, x + 40, y + 108, fTitel(44), C.text, 'left'); if (r2) text(ctx, r2, x + 40, y + 160, fTitel(44), C.text, 'left'); ctx.restore();
}

// keukenwand achter de tafel: tegeltjes en een kastje (Schema-vlak)
function b31_keukenWand(ctx, tafelY) {
  ctx.fillStyle = '#22324E'; ctx.fillRect(0, 0, W, tafelY);
  ctx.strokeStyle = 'rgba(143,160,181,0.13)'; ctx.lineWidth = 2; for (let y = tafelY - 300; y < tafelY; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let x = 0; x < W; x += 50) { ctx.beginPath(); ctx.moveTo(x, tafelY - 300); ctx.lineTo(x, tafelY); ctx.stroke(); }
  roundRect(ctx, 80, 90, 560, 230, 8); shape(ctx, '#2E3C55', '#4A5A76', 2); ctx.fillStyle = '#4A5A76'; ctx.fillRect(357, 100, 4, 210); circ(ctx, 340, 210, 6, '#8FA0B5'); circ(ctx, 378, 210, 6, '#8FA0B5');
}
// rode bloedcel in zijaanzicht/schuin (schijf met lichtere deuk), r = straal in px
function b31_rbc(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 6.283); shape(ctx, '#B5474A', '#D97A78', 1.5); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.5, r * 0.25, 0, 0, 6.283); ctx.fillStyle = '#C9605F'; ctx.fill(); ctx.restore(); }
// bloedvat in een zoomcirkel: gebogen buis met wand, plasma (water) met zoutblokjes, kleine deeltjes, rode bloedcellen aan de rand; geeft één zoutblokje terug
function b31_bloedvatZoom(ctx, cx, cy, r, t) {
  ctx.fillStyle = '#3A2530'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const bocht = xx => cy + Math.sin((xx - cx) / r * 0.9) * r * 0.12, hw = r * 0.6;
  ctx.beginPath(); for (let xx = cx - r; xx <= cx + r; xx += 8) ctx.lineTo(xx, bocht(xx) - hw); for (let xx = cx + r; xx >= cx - r; xx -= 8) ctx.lineTo(xx, bocht(xx) + hw); ctx.closePath(); ctx.fillStyle = '#1E3348'; ctx.fill();
  ctx.strokeStyle = '#B0626A'; ctx.lineWidth = 10; for (const sg of [-1, 1]) { ctx.beginPath(); for (let xx = cx - r; xx <= cx + r; xx += 8) ctx.lineTo(xx, bocht(xx) + sg * (hw + 5)); ctx.stroke(); }
  const pos = (i, sp, off) => { const xx = cx - r + ((hash(i + off) * 2 * r + t * sp) % (2 * r)); return [xx, bocht(xx) + (hash(i + off + 50) - 0.5) * hw * 1.5]; };
  for (let i = 0; i < 26; i++) { const [xx, yy] = pos(i, 40 + 25 * hash(i + 2), 0); watermolecuul(ctx, xx, yy, 0.8, hash(i + 7) * 360 + t * 20); }
  for (let i = 0; i < 5; i++) { const [xx, yy] = pos(i, 45, 200); circ(ctx, xx, yy, 6, 'rgba(230,236,244,0.75)', '#E6ECF4', 1); }
  for (let i = 0; i < 6; i++) { const [xx, yy] = pos(i, 42, 300); zoutBlokje(ctx, xx, yy, 18, t * 0.5 + i); }
  for (let i = 0; i < 3; i++) { const xx = cx - r + ((hash(i + 900) * 2 * r + t * 30) % (2 * r)); b31_rbc(ctx, xx, bocht(xx) + (i % 2 ? 1 : -1) * hw * 0.78, r * 0.17, 0.2 * i); }
  const zx = cx + r * 0.15, zy = bocht(zx) - hw * 0.25; zoutBlokje(ctx, zx, zy, 22, 0.3); return [zx, zy];
}
