// Basis biologie 3.3 Diffusie en osmose — eigen tekeningen (voorvoegsel b33_), v1.0, 10 dec 2026.
// Gedeelde reeksobjecten komen uit engine/teken_basis.js: watermolecuul, zoutBlokje, beker, membraanStuk, plantenCel, dierlijkeCel.
// Nieuw in deze film (kandidaat voor teken_basis.js): b33_kleurstof (oranje kleurstofmolecuul), b33_rozijn, b33_komkommerPlak.
const B33 = { oranje: '#E8913A', oranjeL: '#F4B66C', tegel: '#22385C', blad: '#8A7560', bladD: '#5E4E3E', kast: '#4A3E33',
  rind: '#3F7A4C', vlees: '#CFE3B0', vleesD: '#A9C98C', pit: '#EEF2D8', kom: '#D8DEE4', komD: '#AEB8C4', rozijn: '#4A2C3C', rozijnL: '#6E4258',
  druif: '#6B3F5A', tafel: '#7A6550', tafelD: '#54463A', celVul: '#16233A' };

// ---------- Macro: keuken (muur met tegels, aanrecht). blad = y van het werkblad ----------
function b33_keuken(ctx, blad = 560, o = {}) {
  const { raam = true, tegel = 85 } = o;
  ctx.fillStyle = C.bgMacroSky; ctx.fillRect(0, 0, W, H);
  if (raam) { roundRect(ctx, 1380, 110, 380, 270, 10); shape(ctx, '#2C4470', '#3E5684', 3); ctx.strokeStyle = '#3E5684'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1570, 110); ctx.lineTo(1570, 380); ctx.moveTo(1380, 245); ctx.lineTo(1760, 245); ctx.stroke(); }
  const th = Math.min(blad, tegel * 2); ctx.fillStyle = B33.tegel; ctx.fillRect(0, blad - th, W, th);
  ctx.strokeStyle = rgba('#8FA0B5', 0.10); ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += tegel) { ctx.beginPath(); ctx.moveTo(x, blad - th); ctx.lineTo(x, blad); ctx.stroke(); }
  for (let y = blad - th; y < blad; y += tegel) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const bd = Math.max(10, tegel * 0.2); ctx.fillStyle = B33.blad; ctx.fillRect(0, blad, W, bd); ctx.fillStyle = B33.kast; ctx.fillRect(0, blad + bd, W, H - blad - bd);
  if (blad < 700) { const vloer = o.vloer || 840; ctx.strokeStyle = rgba('#000000', 0.18); ctx.lineWidth = 3; for (let x = 120; x < W; x += 360) { roundRect(ctx, x, blad + 30, 330, vloer - blad - 50, 8); ctx.stroke(); }
    ctx.fillStyle = '#3A4256'; ctx.fillRect(0, vloer - 12, W, 12); ctx.fillStyle = '#2E3546'; ctx.fillRect(0, vloer, W, H - vloer); }
}

// ---------- Macro: tafel voor het raadsel ----------
function b33_tafel(ctx, blad = 720) {
  ctx.fillStyle = C.bgMacroSky; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#22355A'; ctx.fillRect(0, blad - 260, W, 260);
  ctx.fillStyle = B33.tafel; ctx.fillRect(0, blad, W, 26); ctx.fillStyle = B33.tafelD; ctx.fillRect(0, blad + 26, W, H - blad - 26);
}

// ---------- ranjafles (zijaanzicht), voetpunt (x,y) onderaan; h = hoogte in px ----------
function b33_fles(ctx, x, y, h, o = {}) {
  const { a = 1, rot = 0 } = o; if (a <= 0.01) return;
  const w = h * 0.36; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2, -h * 0.62); ctx.quadraticCurveTo(-w / 2, -h * 0.78, -w * 0.16, -h * 0.84); ctx.lineTo(-w * 0.16, -h); ctx.lineTo(w * 0.16, -h); ctx.lineTo(w * 0.16, -h * 0.84); ctx.quadraticCurveTo(w / 2, -h * 0.78, w / 2, -h * 0.62); ctx.lineTo(w / 2, 0); ctx.closePath();
  shape(ctx, rgba(B33.oranje, 0.85), lighten(B33.oranje, 0.3), 2);
  roundRect(ctx, -w * 0.2, -h * 1.04, w * 0.4, h * 0.08, 3); shape(ctx, '#C9CED6', null);
  roundRect(ctx, -w * 0.38, -h * 0.5, w * 0.76, h * 0.26, 4); shape(ctx, '#F2EAD8', null);
  ctx.restore();
}

// ---------- glas met water, en de ranja die zich verspreidt ----------
// fase 0..1: 0 = helder; druppel valt (0–0.12), zakt als sliert naar de bodem (0.1–0.35), bodemlaag groeit (0.25–0.7), egaal (0.5–1)
function b33_glas(ctx, x, y, w, h, fase = 0, o = {}) {
  const { a = 1, t = 0, vulling = 0.82 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  beker(ctx, x, y, w, h, { vulling, kleur: C.teal, kleurA: 0.13, rand: '#AFC0D0' });
  const tp = w * 0.08, yv = y + h * (1 - vulling), yb = y + h - 4;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x + tp * (1 - vulling) + 2, yv + 2); ctx.lineTo(x + w - tp * (1 - vulling) - 2, yv + 2); ctx.lineTo(x + w - tp - 2, yb); ctx.lineTo(x + tp + 2, yb); ctx.closePath(); ctx.clip();
  const uni = ease((fase - 0.5) / 0.5), laag = ease((fase - 0.22) / 0.5), sl = clamp((fase - 0.08) / 0.3, 0, 1);
  const L = y + h - 4, cx = x + w / 2;
  // sliert die naar de bodem zakt (ranja is zwaarder dan water)
  if (sl > 0 && fase < 0.75) { ctx.strokeStyle = rgba(B33.oranje, 0.55 * (1 - ease((fase - 0.3) / 0.3))); ctx.lineWidth = Math.max(3, w * 0.018); ctx.lineCap = 'round'; ctx.beginPath();
    const yEnd = lerp(yv + 6, L - 6, ease(sl)); for (let yy = yv + 6; yy <= yEnd; yy += 6) { const xx = cx + Math.sin(yy / (h * 0.09) + t * 0.8) * w * 0.12 * (yy - yv) / h; yy === yv + 6 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, yv + 8, w * 0.04, 0, 6.283); ctx.fillStyle = rgba(B33.oranje, 0.6 * (1 - laag)); ctx.fill(); }
  // bodemlaag die langzaam omhoog uitwaaiert (wolkjes, geen verloop)
  if (laag > 0) { const top = lerp(L - 10, yv + (L - yv) * 0.25, laag);
    for (let k = 0; k < 4; k++) { const yy = lerp(L, top, k / 3); ctx.fillStyle = rgba('#F5A443', 0.36 * laag * (1 - uni) * (1 - k * 0.2));
      ctx.beginPath(); ctx.moveTo(x, L); for (let xx = x; xx <= x + w; xx += 10) ctx.lineTo(xx, yy + Math.sin(xx / 30 + k * 1.7 + t * 0.6) * 10); ctx.lineTo(x + w, L); ctx.closePath(); ctx.fill(); } }
  if (uni > 0) { ctx.fillStyle = rgba('#F5A443', 0.82 * uni); ctx.fillRect(x, yv, w, L - yv + 4); }
  ctx.restore();
  ctx.restore();
}

// vallende druppel boven het glas (u 0..1)
function b33_druppel(ctx, x, y0, y1, u, r = 9, a = 1) { if (a <= 0.01 || u <= 0 || u >= 1) return; const y = lerp(y0, y1, u * u);
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.quadraticCurveTo(x + r, y - r * 0.2, x, y + r); ctx.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.8); ctx.fillStyle = B33.oranje; ctx.fill(); ctx.restore(); }

// ---------- kleurstofmolecuul (oranje): twee ringen aan de uiteinden van een zigzagketen; s=1 → ± 92 px lang ----------
function b33_kleurstof(ctx, x, y, s = 1, rot = 0, o = {}) { // kleurstofdeeltje: klein oranje klavertje (drie rondjes), s=1 → ± 40 px; eigen vorm, geen glucosering
  const { a = 1, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  if (glow > 0) { ctx.beginPath(); ctx.arc(0, 0, 26 * s, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }
  for (let k = 0; k < 3; k++) { const an = k * 2.094 - 1.571; ctx.beginPath(); ctx.arc(Math.cos(an) * 8 * s, Math.sin(an) * 8 * s, 10 * s, 0, 6.283); ctx.fillStyle = '#E8873A'; ctx.fill(); }
  for (let k = 0; k < 3; k++) { const an = k * 2.094 - 1.571; ctx.beginPath(); ctx.arc(Math.cos(an) * 8 * s, Math.sin(an) * 8 * s, 10 * s, 0, 6.283); ctx.strokeStyle = rgba('#F7C07A', 0.9); ctx.lineWidth = Math.max(1, 1.4 * s); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, 9 * s, 0, 6.283); ctx.fillStyle = '#E8873A'; ctx.fill();
  ctx.restore();
}

// ---------- deeltjesveld in een zoomcirkel: watermoleculen + kleurstof ----------
// spread 0..1: kleurstof van een dichte wolk links naar gelijk verdeeld; tt = tijd waarmee bewogen wordt (bevriezen = vaste tt)
function b33_veldPos(i, n, cx, cy, R, seed) { // plek in de cirkel (gelijk verdeeld, deterministisch)
  const an = hash(i * 13 + seed) * 6.283, d = Math.sqrt(0.08 + 0.92 * hash(i * 13 + 5 + seed)) * R * 0.86; return [cx + Math.cos(an) * d, cy + Math.sin(an) * d]; }
function b33_kleurstofPos(i, cx, cy, R, spread, tt) {
  const g1 = hash(i * 7 + 2) + hash(i * 7 + 3) - 1, g2 = hash(i * 7 + 4) + hash(i * 7 + 5) - 1;
  const sx = cx - R * 0.55 + g1 * R * 0.32, sy = cy + g2 * R * 0.5; const e = b33_veldPos(i, 0, cx, cy, R, 300);
  const u = ease(spread); const w = wander(i + 200, tt, 16, 1.3);
  return [lerp(sx, e[0], u) + w.x, lerp(sy, e[1], u) + w.y];
}
function b33_deeltjesVeld(ctx, cx, cy, R, tt, o = {}) {
  const { spread = 0, nW = 34, nK = 16, sporen = 0, kleur = 1, water = 1, glowK = -1 } = o;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = B33.celVul; ctx.fill();
  // watermoleculen: trillen en botsen; korte zigzagsporen
  for (let i = 0; i < nW; i++) { const p = b33_veldPos(i, nW, cx, cy, R, 11);
    const pos = (tk) => { const w = wander(i, tk, 24, 1.6); return [p[0] + w.x, p[1] + w.y]; };
    if (sporen > 0) { ctx.strokeStyle = rgba(C.line, 0.35 * sporen * water); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const q = pos(tt - 0.8 + k * 0.1); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
    const q = pos(tt); watermolecuul(ctx, q[0], q[1], 0.78, (hash(i * 3) * 360 + tt * 40 * (hash(i) - 0.5)) % 360, { a: water }); }
  // kleurstof
  for (let i = 0; i < nK; i++) { const q = b33_kleurstofPos(i, cx, cy, R, spread, tt);
    if (sporen > 0) { ctx.strokeStyle = rgba(B33.oranje, 0.3 * sporen * kleur); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const z = b33_kleurstofPos(i, cx, cy, R, spread, tt - 0.8 + k * 0.1); k ? ctx.lineTo(z[0], z[1]) : ctx.moveTo(z[0], z[1]); } ctx.stroke(); }
    b33_kleurstof(ctx, q[0], q[1], 0.95, hash(i * 9) * 6.283 + tt * 0.3 * (hash(i * 4) - 0.5), { a: kleur, glow: i === glowK ? 1 : 0 }); }
  ctx.restore();
}

// concentratiebalk: 6 vakjes; dichtheid volgt het kleurstofprofiel (links hoog), spread 0..1 → gelijk
function b33_concBalk(ctx, x, y, w, spread, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const n = 6, bw = w / n; for (let k = 0; k < n; k++) { const prof = Math.exp(-Math.pow((k + 0.5) / n / 0.22, 2)); const d = lerp(prof, 0.42, ease(spread));
    roundRect(ctx, x + k * bw + 2, y, bw - 4, 34, 6); shape(ctx, rgba(B33.oranje, 0.12 + 0.75 * d), C.line, 1); }
  metaText(ctx, 'CONCENTRATIE', x + w / 2, y - 14, C.grain, 'center', 28);
  metaText(ctx, 'HOOG', x - 16, y + 28, B33.oranjeL, 'right', 28); metaText(ctx, 'LAAG', x + w + 16, y + 28, C.text2, 'left', 28);
  ctx.restore(); }

// ---------- kom met komkommerplakjes (schuin bovenaanzicht); s = px per cm ----------
// zout 0..1 (korrels op de plakjes), plas 0..1 (vocht op de bodem), slap 0..1 (plakje over de rand hangt slap)
function b33_komkommerPlak(ctx, x, y, r, o = {}) { // r = straal in px (± 2 cm), plat ellips
  const { a = 1, rot = 0, zout = 0, slap = 0, seed = 1 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const ry = r * 0.42 * (1 - slap * 0.25);
  ctx.beginPath(); ctx.ellipse(0, slap * r * 0.12, r, ry, 0, 0, 6.283); shape(ctx, B33.rind, null);
  ctx.beginPath(); ctx.ellipse(0, slap * r * 0.12 - 2, r * 0.9, ry * 0.86, 0, 0, 6.283); shape(ctx, slap > 0.5 ? B33.vleesD : B33.vlees, null);
  for (let k = 0; k < 3; k++) { const an = k * 2.094 + seed; ctx.beginPath(); ctx.ellipse(Math.cos(an) * r * 0.32, Math.sin(an) * ry * 0.32, r * 0.11, ry * 0.11, an, 0, 6.283); ctx.fillStyle = B33.pit; ctx.fill(); }
  if (zout > 0) for (let k = 0; k < 14; k++) { if (hash(k * 5 + seed) > zout) continue; const px = (hash(k * 3 + seed) - 0.5) * r * 1.5, py = (hash(k * 3 + 1 + seed) - 0.5) * ry * 1.4; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(px - 2.5, py - 2.5, 5, 5); }
  ctx.restore();
}
function b33_kom(ctx, x, y, w, o = {}) { // (x,y) = midden van de rand; w = breedte rand
  const { a = 1, zout = 0, plas = 0, slap = 0 } = o; if (a <= 0.01) return;
  const h = w * 0.42, ry = w * 0.16; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, ry, 0, Math.PI, 0, true); ctx.quadraticCurveTo(x + w * 0.46, y + h, x, y + h); ctx.quadraticCurveTo(x - w * 0.46, y + h, x - w / 2, y); shape(ctx, B33.kom, B33.komD, 2);
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, ry, 0, 0, 6.283); shape(ctx, '#3A4A62', B33.komD, 2);
  if (plas > 0) { ctx.beginPath(); ctx.ellipse(x, y + ry * 0.25, w * 0.4 * (0.4 + 0.6 * plas), ry * 0.7 * (0.4 + 0.6 * plas), 0, 0, 6.283); ctx.fillStyle = rgba('#9FD0EA', 0.45 * plas); ctx.fill(); ctx.strokeStyle = rgba('#CDEAF6', 0.7 * plas); ctx.lineWidth = 2; ctx.stroke(); }
  const r = w * 0.125; // plak ± 4 cm in een kom van ± 16 cm
  [[-0.2, -0.05, 0.2], [0.15, 0.1, -0.3], [-0.02, 0.22, 0.1], [0.22, -0.2, 0.5]].forEach((p, i) => b33_komkommerPlak(ctx, x + p[0] * w, y + p[1] * ry * 2.2, r, { rot: p[2], zout, slap: slap * 0.6, seed: i + 1 }));
  // één plakje ligt op de rand en hangt naar buiten: stijf recht, slap = buigt door met de punt omlaag
  b33_slapPlak(ctx, x + w * 0.36, y - ry * 0.05, r, slap);
  ctx.restore();
}

// ---------- zoutvaatje ----------
function b33_zoutvaatje(ctx, x, y, h, o = {}) { const { a = 1, rot = 0 } = o; if (a <= 0.01) return; const w = h * 0.5;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); roundRect(ctx, -w / 2, -h, w, h, w * 0.2); shape(ctx, '#E6ECF4', '#9AA3B2', 2);
  roundRect(ctx, -w / 2 - 2, -h - h * 0.18, w + 4, h * 0.22, 5); shape(ctx, '#AFC0D0', null); ctx.restore(); }

// ---------- rozijn: rimpel 0..1 (1 = gedroogd en gerimpeld, 0 = dik en rond); r in px ----------
function b33_rozijn(ctx, x, y, r, rimpel = 1, o = {}) { const { a = 1, t = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; const rr = r * lerp(1.45, 1, rimpel);
  ctx.beginPath(); for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283; const d = rr * (1 + rimpel * 0.12 * Math.sin(an * 7 + 1) + rimpel * 0.06 * Math.sin(an * 3)); const px = x + Math.cos(an) * d * 1.1, py = y + Math.sin(an) * d * lerp(0.95, 0.75, rimpel); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); shape(ctx, lerp(0, 1, rimpel) > 0.5 ? B33.rozijn : B33.druif, B33.rozijnL, 1.5);
  if (rimpel > 0.05) { ctx.strokeStyle = rgba('#1E1218', 0.6 * rimpel); ctx.lineWidth = Math.max(1.5, r * 0.06); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - rr * 0.7, y - rr * 0.4 + k * rr * 0.28); ctx.quadraticCurveTo(x, y - rr * 0.2 + k * rr * 0.25 + (k % 2 ? 6 : -6), x + rr * 0.7, y - rr * 0.35 + k * rr * 0.26); ctx.stroke(); } }
  else { ctx.beginPath(); ctx.ellipse(x - rr * 0.35, y - rr * 0.35, rr * 0.22, rr * 0.12, -0.5, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.25); ctx.fill(); }
  ctx.restore(); }

// ---------- membraanscène (Schema): buiten links, cel rechts ----------
// opties: zoutL/zoutR (aantal blokjes), stroom (-1 = water de cel uit), tel (0..1 tellers), tt = tijd
function b33_membraanScene(ctx, tt, o = {}) {
  const { x = 960, y0 = 185, y1 = 790, zoutL = 22, zoutR = 4, stroom = 0, tel = 0, telT = 0, a = 1, zoutGlow = 0, bevries = false, binnenLabel = 'IN DE CEL', buitenLabel = 'BUITEN DE CEL', toonZout = 1 } = o;
  if (a <= 0.01) return null; ctx.save(); ctx.globalAlpha *= a;
  const X = membraanStuk(ctx, x, y0, y1, { buig: -60, kanalen: 6 });
  metaText(ctx, buitenLabel, x - 470, y0 - 30, C.text2, 'center', 28); metaText(ctx, binnenLabel, x + 470, y0 - 30, C.text2, 'center', 28);
  // zoutblokjes: ketsen af op het membraan zelf en blijven aan hun kant
  const blok = (i, kant, n) => { const bx0 = kant < 0 ? x - 820 : x + 160, bw = 640; const px = bx0 + hash(i * 11 + kant * 50) * bw, py = y0 + 30 + hash(i * 11 + 3 + kant * 50) * (y1 - y0 - 60);
    const w = wander(i + 400 + kant * 40, tt, 14, 1.1); let qx = px + w.x; const lim = X(py) + (kant < 0 ? -26 : 26); if (kant < 0 && qx > lim) qx = 2 * lim - qx; if (kant > 0 && qx < lim) qx = 2 * lim - qx; return [qx, py + w.y]; };
  if (toonZout > 0) { for (let i = 0; i < zoutL; i++) { const p = blok(i, -1); if (zoutGlow > 0) { ctx.beginPath(); ctx.arc(p[0], p[1], 15, 0, 6.283); ctx.strokeStyle = rgba(C.goud, zoutGlow); ctx.lineWidth = 2; ctx.stroke(); } zoutBlokje(ctx, p[0], p[1], 13, hash(i) * 1.5 + tt * 0.2, { a: toonZout }); }
    for (let i = 0; i < zoutR; i++) { const p = blok(i, 1); b33_eigenStof(ctx, p[0], p[1], 8, toonZout); } }
  // watermoleculen aan beide kanten (gelijk aantal, gewone beweging)
  for (let i = 0; i < 24; i++) { const kant = i % 2 ? 1 : -1; const bx0 = kant < 0 ? x - 820 : x + 160; const px = bx0 + hash(i * 17 + 1) * 640, py = y0 + 30 + hash(i * 17 + 2) * (y1 - y0 - 60); const w = wander(i + 600, tt, 20, 1.4);
    watermolecuul(ctx, px + w.x, py + w.y, 0.8, hash(i * 5) * 360 + tt * 30); }
  // water door de kanaaltjes: stroom < 0 = meer van rechts (cel) naar links (buiten)
  const kan = []; for (let k = 0; k < 6; k++) kan.push(y0 + (y1 - y0) * (k + 0.5) / 6);
  if (stroom !== 0) kan.forEach((ky, k) => { const naarBuiten = k % 3 !== 2; const dir = naarBuiten ? -1 : 1; const sp = naarBuiten ? 0.55 : 0.3;
    const u = ((tt * sp + hash(k * 7)) % 1); const xx = X(ky) - dir * lerp(-140, 140, u) * -1;
    watermolecuul(ctx, xx, ky + Math.sin(u * 6) * 4, 0.8, dir > 0 ? 90 : 270, { a: Math.abs(stroom) * Math.min(1, Math.sin(u * Math.PI) * 3), glow: 0.6 }); });
  if (tel > 0) { const uit = Math.floor(telT * 2.2), in_ = Math.floor(telT * 1.0);
    ctx.save(); ctx.globalAlpha *= tel; roundRect(ctx, x - 470 - 130, y1 + 10, 260, 60, 12); shape(ctx, rgba(C.teal, 0.15), C.teal, 1.5); text(ctx, 'ERUIT  ' + uit, x - 470, y1 + 52, fTekst(36, 700), C.text, 'center');
    roundRect(ctx, x + 470 - 130, y1 + 10, 260, 60, 12); shape(ctx, rgba(C.teal, 0.08), C.line, 1.5); text(ctx, 'ERIN  ' + in_, x + 470, y1 + 52, fTekst(36, 700), C.text, 'center'); ctx.restore(); }
  ctx.restore(); return X;
}

// ---------- plantencellen in een weefselrij (Micro), met vacuolegrootte vac (0.45 slap .. 1.0 stevig) ----------
function b33_plantRij(ctx, x0, y, n, w, h, o = {}) { const { t = 0, vac = 0.95, focus = null, wandGlow = 0 } = o; const ank = [];
  for (let i = 0; i < n; i++) { const cx = x0 + i * (w - 6) + w / 2; const A = plantenCel(ctx, cx, y, w, h, { t, focus, toonBladgroen: false, vacFill: vac });
    if (wandGlow > 0) { roundRect(ctx, cx - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.11); ctx.strokeStyle = rgba(C.goud, wandGlow); ctx.lineWidth = 5; ctx.stroke(); }
    ank.push(Object.assign({ cx, cy: y }, A)); }
  return ank; }

// opgeloste stof in de vacuole: een paar lichtgrijze deeltjes (klein)
function b33_eigenStof(ctx, x, y, r = 6, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#B9A6E0'; ctx.fill(); ctx.strokeStyle = '#DCD0F4'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
function b33_vacDeeltjes(ctx, cx, cy, rx, ry, n, tt, a = 1) { if (a <= 0.01) return; // eigen opgeloste stof van de cel (geen zout, geen naam in beeld)
  for (let i = 0; i < n; i++) { const an = hash(i * 5 + 1) * 6.283, d = Math.sqrt(hash(i * 5 + 2)) * 0.7; const w = wander(i + 900, tt, 5, 0.8); b33_eigenStof(ctx, cx + Math.cos(an) * rx * d + w.x, cy + Math.sin(an) * ry * d + w.y, 6, a); } }

// telpijltjes heen en terug (even groot)
function b33_heenTerug(ctx, x, y, a = 1, n = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  pijl(ctx, x - 110, y - 22, x + 110, y - 22, C.line, 1, 4, 16); pijl(ctx, x + 110, y + 22, x - 110, y + 22, C.line, 1, 4, 16);
  metaText(ctx, 'HEEN ' + n, x - 130, y - 14, C.text2, 'right', 28); metaText(ctx, 'TERUG ' + n, x + 130, y + 30, C.text2, 'left', 28); ctx.restore(); }

// puzzelkaart (zoals 2.1)
function b33_puzzel(ctx, x, y, w, kop, r1, r2, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = r2 ? 175 : 128;
  roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, kop, x + 36, y + 48, C.goud, 'left', 28);
  text(ctx, r1, x + 36, y + 104, fTitel(44), C.text, 'left'); if (r2) text(ctx, r2, x + 36, y + 152, fTitel(44), C.text, 'left'); ctx.restore(); }

// klein stuk membraan in een zoomcirkel (Schema): water gaat door de kanaaltjes heen en weer, zoutblokjes ketsen af
function b33_miniMembraan(ctx, cx, cy, R, tt, o = {}) { const { zout = 1 } = o;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = C.bgSchema; ctx.fill();
  const X = membraanStuk(ctx, cx, cy - R, cy + R, { buig: -R * 0.18, kanalen: 3 });
  for (let k = 0; k < 3; k++) { const ky = cy - R + 2 * R * (k + 0.5) / 3, dir = k % 2 ? 1 : -1, u = (tt * 0.5 + k * 0.33) % 1;
    watermolecuul(ctx, X(ky) + dir * lerp(-R * 0.55, R * 0.55, u), ky, 0.75, dir > 0 ? 90 : 270, { a: Math.min(1, Math.sin(u * Math.PI) * 3) }); }
  for (let i = 0; i < 4; i++) { const ky = cy - R * 0.6 + i * R * 0.4, u = (tt * 0.7 + i * 0.27) % 1, d = Math.abs(u - 0.5) * 2; // heen naar het membraan, terug
    zoutBlokje(ctx, X(ky) - 26 - d * R * 0.5, ky + 8, 13, i + tt * 0.4, { a: zout }); }
  b33_eigenStof(ctx, cx + R * 0.55, cy - R * 0.3, 7); b33_eigenStof(ctx, cx + R * 0.45, cy + R * 0.45, 7);
  ctx.restore(); }

function b33_slapPlak(ctx, x0, y0, r, slap) { // plakje in zijaanzicht-ish: band langs een kromme; ligt deels in de kom (x0) en steekt over de rand
  const L = r * 2.1, hw = r * 0.2, N = 18, P = []; let ang = -0.05, px = x0, py = y0;
  for (let k = 0; k <= N; k++) { const u = k / N; P.push([px, py, ang]); const d = L / N; ang = -0.05 + (u > 0.35 ? slap * 3.4 * (u - 0.35) : 0); px += Math.cos(ang) * d; py += Math.sin(ang) * d; }
  ctx.save(); ctx.beginPath(); P.forEach((p, k) => { const nx = -Math.sin(p[2]), ny = Math.cos(p[2]); k ? ctx.lineTo(p[0] + nx * hw, p[1] + ny * hw) : ctx.moveTo(p[0] + nx * hw, p[1] + ny * hw); });
  for (let k = N; k >= 0; k--) { const p = P[k], nx = -Math.sin(p[2]), ny = Math.cos(p[2]); ctx.lineTo(p[0] - nx * hw, p[1] - ny * hw); } ctx.closePath();
  shape(ctx, slap > 0.5 ? B33.vleesD : B33.vlees, B33.rind, 5); [0.3, 0.5, 0.7].forEach(u => { const p = P[Math.round(u * N)]; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 0.07, r * 0.05, p[2], 0, 6.283); ctx.fillStyle = B33.pit; ctx.fill(); }); ctx.restore(); }
