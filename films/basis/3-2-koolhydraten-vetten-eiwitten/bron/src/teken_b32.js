// ===== Basis biologie 3.2 Koolhydraten, vetten, eiwitten — eigen tekeningen (voorvoegsel b32_) =====
// Moleculen komen uit engine/teken_basis.js (BB3: glucoseRing, zetmeelKetting, aminozuurKetting, vetMolecuul, watermolecuul).
// Hier: keuken en ontbijt, voedingsmiddelen, planten (aardappel, graanaar, zonnebloempit), vogel, vetcel, membraan met
// kopjes en twee staarten, spier en haar, bakjes en energiemeters. Schaal per scène in storyboard.md.

const B32 = { hout: '#5A4636', houtL: '#6E5844', kleed: '#24344F', bord: '#D8DEE4', bordR: '#AEB8C8', korst: '#A8743E', kruim: '#E2C68E',
  boter: '#F0D77A', boterD: '#D9BC55', eiwit: '#EEF0EC', dooier: '#F2B53A', dop: '#E07A5F', aard: '#4A3A2C', aardL: '#5C4836',
  aardappel: '#B8894E', aardappelD: '#7E5A32', graan: '#D9B46A', pit: '#3A3A40', pitStreep: '#C9CED6', mees: '#E8D25A' };

// ---------- keuken (vooraanzicht), 1 cm = s px ----------
function b32_tafelVoor(ctx, x0, x1, yTop, s, o = {}) { // tafelblad 3 cm dik, poten 6 cm; voorkant tot de vloer
  const { a = 1, vloer = 860 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = B32.hout; ctx.fillRect(x0, yTop, x1 - x0, 3 * s);
  ctx.fillStyle = rgba(B32.houtL, 1); ctx.fillRect(x0, yTop, x1 - x0, 0.8 * s);
  ctx.fillStyle = '#4A3A2E'; ctx.fillRect(x0 + 4 * s, yTop + 3 * s, 6 * s, vloer - yTop - 3 * s); ctx.fillRect(x1 - 10 * s, yTop + 3 * s, 6 * s, vloer - yTop - 3 * s);
  ctx.fillStyle = '#4A3A2E'; ctx.fillRect(x0 + 2 * s, yTop + 3 * s, x1 - x0 - 4 * s, 8 * s);
  if (o.kleed) { ctx.fillStyle = '#3F5A78'; ctx.fillRect(x0 - 2 * s, yTop + 0.6 * s, x1 - x0 + 4 * s, 42 * s); ctx.fillStyle = '#4C6A8A'; for (let k = 0; k < (x1 - x0) / (8 * s); k++) ctx.fillRect(x0 + k * 8 * s, yTop + 0.6 * s, 4 * s, 42 * s);
    ctx.fillStyle = '#E8ECEF'; ctx.fillRect(x0 - 2 * s, yTop + 40 * s, x1 - x0 + 4 * s, 2.6 * s); }
  ctx.restore();
}
// bord in vooraanzicht (plat ovaal), boterham, ei in dopje, boterkuipje; x = midden, y = tafelblad
function b32_bordVoor(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y - 0.6 * s, 13 * s, 2.2 * s, 0, 0, 6.283); shape(ctx, B32.bord, B32.bordR, 1.5); ctx.restore(); }
function b32_boterhamVoor(ctx, x, y, s, boter = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // plak op het bord, van opzij gezien: 1,2 cm dik
  roundRect(ctx, x - 5 * s, y - 2.4 * s, 10 * s, 1.4 * s, 0.4 * s); shape(ctx, B32.kruim, B32.korst, Math.max(1.5, 0.35 * s));
  if (boter > 0) { ctx.fillStyle = B32.boter; ctx.fillRect(x - 5 * s + 1, y - 2.75 * s, 10 * s * boter - 2, 0.4 * s); }
  ctx.restore(); }
function b32_eiDopVoor(ctx, x, y, s, open = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // dopje 4 cm, ei 5,7 cm hoog, 4,4 cm breed
  ctx.beginPath(); ctx.moveTo(x - 2 * s, y); ctx.lineTo(x + 2 * s, y); ctx.lineTo(x + 1.2 * s, y - 1.2 * s); ctx.lineTo(x + 1.2 * s, y - 2 * s); ctx.quadraticCurveTo(x + 2.4 * s, y - 2.4 * s, x + 2.5 * s, y - 3.6 * s);
  ctx.lineTo(x - 2.5 * s, y - 3.6 * s); ctx.quadraticCurveTo(x - 2.4 * s, y - 2.4 * s, x - 1.2 * s, y - 2 * s); ctx.lineTo(x - 1.2 * s, y - 1.2 * s); ctx.closePath(); shape(ctx, B32.dop, lighten(B32.dop, 0.3), 1.5);
  const ey = y - 3.6 * s; // onderkant van het zichtbare ei
  ctx.save(); ctx.beginPath(); ctx.rect(x - 4 * s, ey - 7 * s, 8 * s, 7 * s); ctx.clip();
  const kap = 4.6 * s; // tot hier is het ei, daarboven het kapje dat eraf gaat
  ctx.beginPath(); ctx.ellipse(x, ey - 1.2 * s, 2.2 * s, 2.9 * s, 0, Math.PI, 0); ctx.lineTo(x + 2.2 * s, ey); ctx.lineTo(x - 2.2 * s, ey); ctx.closePath();
  if (open < 1) { ctx.save(); ctx.beginPath(); ctx.rect(x - 4 * s, ey - kap * 0.55, 8 * s, 7 * s); ctx.clip(); ctx.beginPath(); ctx.ellipse(x, ey - 1.2 * s, 2.2 * s, 2.9 * s, 0, 0, 6.283); shape(ctx, '#F2E6D0', '#C9B896', 1.2); ctx.restore(); }
  else { ctx.save(); ctx.beginPath(); ctx.rect(x - 4 * s, ey - kap * 0.55, 8 * s, 7 * s); ctx.clip(); ctx.beginPath(); ctx.ellipse(x, ey - 1.2 * s, 2.2 * s, 2.9 * s, 0, 0, 6.283); shape(ctx, '#F2E6D0', '#C9B896', 1.2); ctx.restore();
    ctx.beginPath(); ctx.ellipse(x, ey - kap * 0.55, 2.0 * s, 0.45 * s, 0, 0, 6.283); ctx.fillStyle = B32.eiwit; ctx.fill(); ctx.beginPath(); ctx.ellipse(x, ey - kap * 0.55, 0.9 * s, 0.22 * s, 0, 0, 6.283); ctx.fillStyle = B32.dooier; ctx.fill(); }
  ctx.restore();
  // kapje: zit erop (open 0), barst (0..0.5), wipt eraf (0.5..1)
  const u = clamp((open - 0.5) / 0.5, 0, 1);
  if (u < 1) { ctx.save(); ctx.globalAlpha *= 1 - u; ctx.translate(x + u * 3 * s, ey - kap * 0.55 - u * 2 * s); ctx.rotate(u * 0.9);
    ctx.beginPath(); ctx.ellipse(0, kap * 0.55 - 1.2 * s, 2.2 * s, 2.9 * s, 0, Math.PI, 0); ctx.closePath(); ctx.save(); ctx.clip(); ctx.beginPath(); ctx.rect(-4 * s, -7 * s, 8 * s, 7 * s); ctx.fillStyle = '#F2E6D0'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, kap * 0.55 - 1.2 * s, 2.2 * s, 2.9 * s, 0, Math.PI * 1.08, -0.08 * Math.PI); ctx.strokeStyle = '#C9B896'; ctx.lineWidth = 1.2; ctx.stroke();
    if (open > 0.15) { ctx.strokeStyle = '#8C7A60'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const px = -2.1 * s + k * 0.52 * s, py = (k % 2 ? -0.25 : 0.2) * s; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    ctx.restore(); }
  ctx.restore(); }
function b32_kuipjeVoor(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // boterkuipje 10 × 4 cm
  roundRect(ctx, x - 5 * s, y - 4 * s, 10 * s, 4 * s, 0.8 * s); shape(ctx, '#E8ECEF', '#AEB8C8', 1.5);
  ctx.fillStyle = B32.boter; ctx.fillRect(x - 4.4 * s, y - 4 * s - 0.6 * s, 8.8 * s, 0.8 * s); ctx.restore(); }
function b32_mes(ctx, x, y, s, hoek = 0, a = 1, boter = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); // tafelmes 21 cm; (x,y) = greep in de hand
  roundRect(ctx, -2 * s, -0.6 * s, 9 * s, 1.2 * s, 0.6 * s); shape(ctx, '#3A4458', '#6A7488', 1);
  ctx.beginPath(); ctx.moveTo(7 * s, -0.5 * s); ctx.lineTo(18 * s, -0.7 * s); ctx.quadraticCurveTo(19.5 * s, -0.2 * s, 18.5 * s, 0.6 * s); ctx.lineTo(7 * s, 0.5 * s); ctx.closePath(); shape(ctx, '#C9D2DC', '#8F9AA8', 1);
  if (boter > 0) { ctx.globalAlpha *= boter; roundRect(ctx, 14 * s, -0.9 * s, 4 * s, 0.8 * s, 0.3 * s); ctx.fillStyle = B32.boter; ctx.fill(); }
  ctx.restore(); }
function b32_lepel(ctx, x, y, s, hoek = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); // eierlepeltje 11 cm
  ctx.strokeStyle = '#C9D2DC'; ctx.lineWidth = Math.max(2, 0.5 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-1 * s, 0); ctx.lineTo(7.5 * s, 0); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(9 * s, 0, 1.8 * s, 1.1 * s, 0, 0, 6.283); shape(ctx, '#C9D2DC', '#8F9AA8', 1); ctx.restore(); }

// ---------- ontbijtbord van bovenaf, 1 cm = s px (standaard s = 20) ----------
// geeft ankers terug: brood, ei, boter (middelpunt van elk voedingsmiddel)
function b32_bordBoven(ctx, cx, cy, s = 20, o = {}) {
  const { a = 1, t = 0, hl = null, dimRest = 0 } = o;
  const ank = { brood: [cx - 3.6 * s, cy + 1.2 * s], ei: [cx + 5.6 * s, cy - 4.2 * s], boter: [cx + 19.5 * s, cy + 5.5 * s], bord: [cx, cy] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  const A = (n) => (hl && hl !== n ? 1 - 0.65 * dimRest : 1);
  // tafelblad
  roundRect(ctx, cx - 30 * s, cy - 18 * s, 60 * s, 40 * s, 2 * s); shape(ctx, '#3E3430', null);
  ctx.strokeStyle = rgba('#5A4A40', 0.6); ctx.lineWidth = 2; for (let k = 1; k < 8; k++) { ctx.beginPath(); ctx.moveTo(cx - 30 * s, cy - 18 * s + k * 5.2 * s); ctx.lineTo(cx + 30 * s, cy - 18 * s + k * 5.2 * s + Math.sin(k) * 4); ctx.stroke(); }
  // bord 26 cm
  ctx.beginPath(); ctx.arc(cx, cy, 13 * s, 0, 6.283); shape(ctx, B32.bord, B32.bordR, 2);
  ctx.beginPath(); ctx.arc(cx, cy, 9.6 * s, 0, 6.283); ctx.strokeStyle = rgba('#AEB8C8', 0.8); ctx.lineWidth = 2; ctx.stroke();
  // boterham 10 × 9,5 cm met korst en boter
  { const [bx, by] = ank.brood; ctx.save(); ctx.globalAlpha *= A('brood'); ctx.translate(bx, by); ctx.rotate(-0.12);
    ctx.beginPath(); ctx.moveTo(-5 * s, 4.7 * s); ctx.lineTo(-5 * s, -2.8 * s); ctx.bezierCurveTo(-5.4 * s, -5.6 * s, -1.5 * s, -5.4 * s, 0, -4.8 * s); ctx.bezierCurveTo(1.5 * s, -5.4 * s, 5.4 * s, -5.6 * s, 5 * s, -2.8 * s); ctx.lineTo(5 * s, 4.7 * s); ctx.closePath();
    shape(ctx, B32.korst, lighten(B32.korst, 0.2), 1.5);
    ctx.beginPath(); ctx.moveTo(-4.4 * s, 4.1 * s); ctx.lineTo(-4.4 * s, -2.6 * s); ctx.bezierCurveTo(-4.7 * s, -4.9 * s, -1.4 * s, -4.7 * s, 0, -4.2 * s); ctx.bezierCurveTo(1.4 * s, -4.7 * s, 4.7 * s, -4.9 * s, 4.4 * s, -2.6 * s); ctx.lineTo(4.4 * s, 4.1 * s); ctx.closePath();
    ctx.fillStyle = B32.kruim; ctx.fill();
    for (let k = 0; k < 26; k++) { const px = (hash(k * 3 + 1) - 0.5) * 8 * s, py = (hash(k * 3 + 2) - 0.5) * 7.4 * s; ctx.beginPath(); ctx.ellipse(px, py, (0.12 + hash(k) * 0.2) * s, 0.1 * s, hash(k * 7) * 3, 0, 6.283); ctx.fillStyle = rgba('#B8955E', 0.55); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-4 * s, 3.4 * s); ctx.bezierCurveTo(-3.8 * s, -1 * s, -3.2 * s, -3.6 * s, 0.5 * s, -3.4 * s); ctx.bezierCurveTo(3.6 * s, -3.6 * s, 3.9 * s, 0, 3.6 * s, 3.2 * s); ctx.closePath(); ctx.fillStyle = rgba(B32.boter, 0.55); ctx.fill();
    ctx.restore(); }
  // ei in dopje, open: rand dopje, eiwit (wit) en dooier
  { const [ex, ey] = ank.ei; ctx.save(); ctx.globalAlpha *= A('ei');
    ctx.beginPath(); ctx.arc(ex, ey, 2.6 * s, 0, 6.283); shape(ctx, B32.dop, lighten(B32.dop, 0.3), 2);
    ctx.beginPath(); ctx.arc(ex, ey, 2.05 * s, 0, 6.283); shape(ctx, '#F2E6D0', '#C9B896', 1.5);
    ctx.beginPath(); ctx.arc(ex, ey, 1.75 * s, 0, 6.283); ctx.fillStyle = B32.eiwit; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + 0.1 * s, ey + 0.05 * s, 0.85 * s, 0, 6.283); ctx.fillStyle = B32.dooier; ctx.fill();
    ctx.restore();
    b32_lepel(ctx, ex + 2.4 * s, ey + 3.4 * s, s, -0.5, A('ei')); }
  // boterkuipje naast het bord (10 × 7 cm) met een blok boter
  { const [kx, ky] = ank.boter; ctx.save(); ctx.globalAlpha *= A('boter');
    roundRect(ctx, kx - 5 * s, ky - 3.6 * s, 10 * s, 7.2 * s, 1.2 * s); shape(ctx, '#E8ECEF', '#AEB8C8', 2);
    roundRect(ctx, kx - 4.2 * s, ky - 2.8 * s, 8.4 * s, 5.6 * s, 0.8 * s); shape(ctx, B32.boter, B32.boterD, 1.5);
    ctx.beginPath(); ctx.moveTo(kx - 3.4 * s, ky - 1.5 * s); ctx.quadraticCurveTo(kx - 1 * s, ky - 2.2 * s, kx + 1 * s, ky - 1.2 * s); ctx.strokeStyle = rgba(B32.boterD, 0.9); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore(); }
  b32_mes(ctx, cx + 9.5 * s, cy + 14.5 * s, s * 0.9, -0.25, A('boter'));
  ctx.restore(); return ank;
}

// ---------- ingezoomde vlakken (wat je ziet als je in het voedingsmiddel duikt) ----------
function b32_kruimVlak(ctx, x, y, R, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // broodkruim met luchtgaatjes en zetmeelkorrels
  ctx.fillStyle = B32.kruim; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  for (let k = 0; k < 40; k++) { const px = x + (hash(k * 5 + 1) - 0.5) * 2 * R, py = y + (hash(k * 5 + 2) - 0.5) * 2 * R, r = R * (0.03 + hash(k * 5 + 3) * 0.07);
    ctx.beginPath(); ctx.ellipse(px, py, r * 1.3, r, hash(k) * 3, 0, 6.283); ctx.fillStyle = rgba('#9C7A48', 0.55); ctx.fill(); }
  ctx.restore(); }
function b32_zetmeelKorrel(ctx, x, y, r, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); // korrel met groeiringen
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.78, 0, 0, 6.283); shape(ctx, rgba(B32.kruim, 0.9), lighten(B32.glucose || '#C9A35C', 0.2), 1.5);
  ctx.strokeStyle = rgba('#A8843E', 0.6); ctx.lineWidth = 1.2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-r * 0.25 * (k / 4), -r * 0.1, r * (1 - k * 0.22), r * 0.78 * (1 - k * 0.22), 0, 0, 6.283); ctx.stroke(); }
  ctx.restore(); }
function b32_moleculeVlak(ctx, x, y, R) { ctx.save(); ctx.fillStyle = C.bgSchema; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); ctx.restore(); }

// ---------- membraan met fosfolipiden: gele kopjes met twee staarten, gebogen ----------
// cx,cy = middelpunt van de cel (cirkel), R = straal van de membraanmidden-lijn, a0..a1 = hoekbereik
function b32_membraanVet(ctx, cx, cy, R, a0, a1, kop = 9, o = {}) {
  const { a = 1, hl = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const L = kop * 2.1, n = Math.floor((a1 - a0) * R / (kop * 2.15));
  for (const laag of [-1, 1]) for (let i = 0; i <= n; i++) {
    const an = a0 + (a1 - a0) * i / n, ux = Math.cos(an), uy = Math.sin(an), rk = R + laag * (L + kop * 0.9);
    const hx = cx + ux * rk, hy = cy + uy * rk;
    ctx.strokeStyle = BB3.vet; ctx.lineWidth = Math.max(1.5, kop * 0.28); ctx.lineCap = 'round';
    for (const d of [-0.32, 0.32]) { const px = -uy * d * kop, py = ux * d * kop; ctx.beginPath(); ctx.moveTo(hx + px, hy + py);
      for (let j = 1; j <= 4; j++) { const rr = rk - laag * (kop * 0.6 + L * j / 4); ctx.lineTo(cx + ux * rr + px + (j % 2 ? 1 : -1) * -uy * kop * 0.15, cy + uy * rr + py + (j % 2 ? 1 : -1) * ux * kop * 0.15); } ctx.stroke(); }
    ctx.beginPath(); ctx.arc(hx, hy, kop * 0.62, 0, 6.283); shape(ctx, hl > 0 ? lighten(BB3.vet, 0.15 * hl) : BB3.vet, lighten(BB3.vet, 0.35), 1);
  }
  ctx.restore(); }

// ---------- vetcellen (vetweefsel): ronde cellen met één grote gele druppel, kern opzij ----------
function b32_vetcellen(ctx, x, y, R, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const cel = 0.42 * R; const pts = [];
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const px = x + i * cel * 1.02 + (j % 2 ? cel * 0.5 : 0) + (hash(i * 7 + j * 3) - 0.5) * cel * 0.15, py = y + j * cel * 0.88 + (hash(i * 5 + j * 11) - 0.5) * cel * 0.15; pts.push([px, py, cel * (0.5 + hash(i * 3 + j) * 0.06)]); }
  for (const [px, py, r] of pts) { blob(ctx, px, py, r, r * 0.95, 0.05, px + py, t * 0.2); shape(ctx, rgba('#2A3448', 0.95), C.er, 1.5);
    ctx.save(); blob(ctx, px, py, r - 5, r * 0.95 - 5, 0.05, px + py, t * 0.2); ctx.clip();
    ctx.beginPath(); ctx.arc(px - r * 0.06, py + r * 0.04, r * 0.8, 0, 6.283); shape(ctx, rgba(BB3.vet, 0.75), BB3.vet, 1.5);
    ctx.beginPath(); ctx.ellipse(px + r * 0.72, py - r * 0.42, r * 0.12, r * 0.2, 0.6, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.restore(); }
  ctx.restore(); }

// ---------- planten en zaden (Macro-voorwerpen), 1 cm = s px ----------
function b32_aardappel(ctx, x, y, s, a = 1, o = {}) { if (a <= 0.01) return; const { door = 0 } = o; ctx.save(); ctx.globalAlpha *= a; // knol 8 × 5,5 cm
  ctx.beginPath(); for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283, r = 1 + 0.05 * Math.sin(an * 3 + 1) + 0.03 * Math.sin(an * 5); const px = x + Math.cos(an) * 4 * s * r, py = y + Math.sin(an) * 2.75 * s * r; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath();
  shape(ctx, B32.aardappel, B32.aardappelD, 2);
  [[-2, -0.8], [1.2, -1.2], [2.4, 0.9], [-0.6, 1.1]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, 0.22 * s, 0.13 * s, 0.4, 0, 6.283); ctx.fillStyle = B32.aardappelD; ctx.fill(); });
  if (door > 0) { ctx.save(); ctx.globalAlpha *= door; ctx.beginPath(); ctx.ellipse(x, y, 3.6 * s, 2.4 * s, 0, 0, 6.283); ctx.fillStyle = '#EFE0B0'; ctx.fill(); ctx.restore(); }
  ctx.restore(); }
function b32_graanaar(ctx, x, y, s, a = 1, hoek = -0.15) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); // aar 8 cm + stengel; (x,y) = onderkant stengel
  ctx.strokeStyle = '#B8963E'; ctx.lineWidth = Math.max(2, 0.18 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -6 * s); ctx.stroke();
  for (let k = 0; k < 9; k++) for (const sd of [-1, 1]) { const py = -6.4 * s - k * 0.85 * s; ctx.save(); ctx.translate(sd * 0.42 * s, py); ctx.rotate(sd * 0.38);
    ctx.beginPath(); ctx.ellipse(0, 0, 0.42 * s, 0.68 * s, 0, 0, 6.283); shape(ctx, B32.graan, '#A8843E', 1.2);
    ctx.strokeStyle = rgba('#E8D29A', 0.8); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -0.6 * s); ctx.lineTo(sd * 0.6 * s, -2.2 * s); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function b32_zonnebloempit(ctx, x, y, s, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); // pit 1,6 × 0,8 cm, druppelvorm, gestreept
  const L = 1.6 * s, B = 0.8 * s;
  const pad = () => { ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L / 2, -B * 0.55, L * 0.2, -B * 0.7, L / 2, -B * 0.12); ctx.quadraticCurveTo(L * 0.56, 0, L / 2, B * 0.12); ctx.bezierCurveTo(L * 0.2, B * 0.7, -L / 2, B * 0.55, -L / 2, 0); ctx.closePath(); };
  pad(); shape(ctx, B32.pit, '#5A5A64', 1.2);
  ctx.save(); pad(); ctx.clip(); ctx.strokeStyle = B32.pitStreep; ctx.lineWidth = Math.max(1, 0.07 * s);
  for (const dy of [-0.26, -0.09, 0.09, 0.26]) { ctx.beginPath(); ctx.moveTo(-L * 0.45, dy * B * 0.6); ctx.quadraticCurveTo(0, dy * B * 1.6, L * 0.5, dy * B * 0.2); ctx.stroke(); } ctx.restore();
  ctx.restore(); }
// koolmees, zijaanzicht (± 14 cm snavel–staart), 1 cm = s px; (x,y) = voeten op de grond; kijk = 1 naar rechts; pik 0..1 = kop omlaag
function b32_mees(ctx, x, y, s, o = {}) { const { a = 1, kijk = 1, pik = 0, t = 0, pitInSnavel = false } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  // poten (± 2 cm), loopbeen + tenen
  ctx.strokeStyle = '#6E7A8C'; ctx.lineWidth = Math.max(1.5, 0.18 * s); ctx.lineCap = 'round';
  for (const dx of [-0.4, 0.5]) { ctx.beginPath(); ctx.moveTo(dx * s, -2.2 * s); ctx.lineTo(dx * s + 0.1 * s, 0); ctx.moveTo(dx * s - 0.5 * s, 0); ctx.lineTo(dx * s + 0.8 * s, 0); ctx.stroke(); }
  // staart
  ctx.beginPath(); ctx.moveTo(-3 * s, -4.2 * s); ctx.lineTo(-7.2 * s, -2.6 * s); ctx.lineTo(-7 * s, -1.8 * s); ctx.lineTo(-2.6 * s, -3.2 * s); ctx.closePath(); shape(ctx, '#4E5E70', null);
  // lijf: groene rug, gele buik met zwarte bef
  ctx.beginPath(); ctx.ellipse(0, -4 * s, 3.6 * s, 2.3 * s, -0.2, 0, 6.283); ctx.fillStyle = '#6E8A5A'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -4 * s, 3.6 * s, 2.3 * s, -0.2, 0, 6.283); ctx.clip(); ctx.beginPath(); ctx.ellipse(0.8 * s, -2.6 * s, 3.4 * s, 1.9 * s, -0.25, 0, 6.283); ctx.fillStyle = B32.mees; ctx.fill();
  ctx.fillStyle = '#1E2228'; ctx.beginPath(); ctx.moveTo(2.4 * s, -5.8 * s); ctx.quadraticCurveTo(1.6 * s, -3.4 * s, 1.2 * s, -1.8 * s); ctx.lineTo(1.9 * s, -1.8 * s); ctx.quadraticCurveTo(2.6 * s, -3.6 * s, 3.4 * s, -5.4 * s); ctx.closePath(); ctx.fill(); ctx.restore();
  // vleugel (blauwgrijs met witte streep)
  ctx.beginPath(); ctx.moveTo(1.6 * s, -5.2 * s); ctx.quadraticCurveTo(-1.6 * s, -6.2 * s, -4.2 * s, -3.6 * s); ctx.quadraticCurveTo(-1.2 * s, -2.8 * s, 1.4 * s, -3.6 * s); ctx.closePath(); shape(ctx, '#5C7088', null);
  ctx.strokeStyle = '#E6ECF4'; ctx.lineWidth = Math.max(1, 0.16 * s); ctx.beginPath(); ctx.moveTo(0.6 * s, -4.5 * s); ctx.lineTo(-2 * s, -4.1 * s); ctx.stroke();
  // kop (draait omlaag bij pikken)
  ctx.save(); ctx.translate(2.6 * s, -5.6 * s); ctx.rotate(pik * 0.9);
  ctx.beginPath(); ctx.arc(0.6 * s, -0.4 * s, 1.55 * s, 0, 6.283); ctx.fillStyle = '#1E2228'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.75 * s, 0, 0.95 * s, 0.62 * s, 0, 0, 6.283); ctx.fillStyle = '#F2F2EE'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(1.9 * s, -0.5 * s); ctx.lineTo(3 * s, -0.25 * s); ctx.lineTo(1.9 * s, 0.05 * s); ctx.closePath(); ctx.fillStyle = '#2A2E36'; ctx.fill();
  ctx.beginPath(); ctx.arc(1.15 * s, -0.75 * s, 0.22 * s, 0, 6.283); ctx.fillStyle = '#0A0C10'; ctx.fill(); ctx.beginPath(); ctx.arc(1.2 * s, -0.82 * s, 0.07 * s, 0, 6.283); ctx.fillStyle = '#F2F2EE'; ctx.fill();
  if (pitInSnavel) b32_zonnebloempit(ctx, 3.1 * s, -0.2 * s, s, 1, 0.2);
  ctx.restore();
  ctx.restore(); }
// grond in doorsnede met graspolletjes bovenop
function b32_grond(ctx, x0, x1, yTop, yBot, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = B32.aard; ctx.fillRect(x0, yTop, x1 - x0, yBot - yTop); ctx.fillStyle = B32.aardL; ctx.fillRect(x0, yTop, x1 - x0, 10);
  for (let k = 0; k < 30; k++) { const px = x0 + hash(k * 3) * (x1 - x0), py = yTop + 30 + hash(k * 3 + 1) * (yBot - yTop - 40); ctx.beginPath(); ctx.arc(px, py, 2 + hash(k) * 4, 0, 6.283); ctx.fillStyle = rgba('#6A5440', 0.7); ctx.fill(); }
  ctx.strokeStyle = '#5FA86E'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const px = x0 + 20 + k * (x1 - x0 - 40) / 13; for (const d of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(px + d * 0.5, yTop); ctx.lineTo(px + d, yTop - 12 - hash(k + d) * 10); ctx.stroke(); } }
  ctx.restore(); }

// ---------- voedingsmiddelen als iconen (Schema: eenvoudige vorm met lichte rand) ----------
function b32_icoon(ctx, soort, x, y, r = 44, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  roundRect(ctx, -r * 1.2, -r * 1.2, r * 2.4, r * 2.4, r * 0.35); shape(ctx, rgba(C.fill, 0.9), C.line, 1.5);
  const st = (f, s2) => shape(ctx, f, s2 || lighten(f.startsWith('#') ? f : '#888888', 0.3), 1.5);
  if (soort === 'vlees') { ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.2); ctx.bezierCurveTo(-r * 0.7, -r * 0.8, r * 0.6, -r * 0.8, r * 0.85, -r * 0.1); ctx.bezierCurveTo(r * 0.9, r * 0.6, -r * 0.2, r * 0.75, -r * 0.8, -r * 0.2); ctx.closePath(); st('#B5524A');
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.3); ctx.bezierCurveTo(-r * 0.4, -r * 0.65, r * 0.5, -r * 0.6, r * 0.7, -r * 0.1); ctx.strokeStyle = '#EAD7C0'; ctx.lineWidth = r * 0.1; ctx.stroke(); }
  if (soort === 'vis') { ctx.beginPath(); ctx.ellipse(-r * 0.1, 0, r * 0.7, r * 0.34, 0, 0, 6.283); st('#8FA6BE'); ctx.beginPath(); ctx.moveTo(r * 0.55, 0); ctx.lineTo(r * 0.95, -r * 0.35); ctx.lineTo(r * 0.95, r * 0.35); ctx.closePath(); st('#8FA6BE');
    ctx.beginPath(); ctx.arc(-r * 0.5, -r * 0.06, r * 0.07, 0, 6.283); ctx.fillStyle = '#1A2740'; ctx.fill(); }
  if (soort === 'bonen') { [[-0.35, 0.15, 0.5], [0.3, 0.2, -0.4], [0, -0.3, 0.2], [-0.2, 0.55, 1.2]].forEach(([dx, dy, rt]) => { ctx.save(); ctx.translate(dx * r, dy * r); ctx.rotate(rt); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.32, r * 0.2, 0, 0, 6.283); st('#9A4A3A'); ctx.restore(); }); }
  if (soort === 'olie') { roundRect(ctx, -r * 0.32, -r * 0.4, r * 0.64, r * 1.25, r * 0.12); st('#E8C65A'); roundRect(ctx, -r * 0.13, -r * 0.85, r * 0.26, r * 0.5, r * 0.06); st('#C9D2DC'); }
  if (soort === 'noten') { [[-0.3, 0.1], [0.3, 0.15], [0, -0.35]].forEach(([dx, dy], i) => { ctx.beginPath(); ctx.ellipse(dx * r, dy * r, r * 0.36, r * 0.28, i, 0, 6.283); st('#B08A5C'); ctx.strokeStyle = '#8C6A40'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(dx * r - r * 0.2, dy * r); ctx.lineTo(dx * r + r * 0.2, dy * r); ctx.stroke(); }); }
  if (soort === 'pasta') { ctx.strokeStyle = '#E8CC7A'; ctx.lineWidth = r * 0.14; ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 0.5 + k * r * 0.33); ctx.bezierCurveTo(-r * 0.2, -r * 0.8 + k * r * 0.33, r * 0.2, -r * 0.2 + k * r * 0.33, r * 0.75, -r * 0.5 + k * r * 0.33); ctx.stroke(); } }
  if (soort === 'brood') { ctx.beginPath(); ctx.moveTo(-r * 0.65, r * 0.6); ctx.lineTo(-r * 0.65, -r * 0.2); ctx.bezierCurveTo(-r * 0.75, -r * 0.8, r * 0.75, -r * 0.8, r * 0.65, -r * 0.2); ctx.lineTo(r * 0.65, r * 0.6); ctx.closePath(); st(B32.korst); ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.48); ctx.lineTo(-r * 0.5, -r * 0.15); ctx.bezierCurveTo(-r * 0.6, -r * 0.62, r * 0.6, -r * 0.62, r * 0.5, -r * 0.15); ctx.lineTo(r * 0.5, r * 0.48); ctx.closePath(); ctx.fillStyle = B32.kruim; ctx.fill(); }
  if (soort === 'aardappel') { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.48, -0.2, 0, 6.283); st(B32.aardappel, B32.aardappelD); }
  if (soort === 'boter') { roundRect(ctx, -r * 0.7, -r * 0.35, r * 1.4, r * 0.75, r * 0.1); st(B32.boter, B32.boterD); }
  if (soort === 'ei') { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, r * 0.6, 0, 0, 6.283); st('#F2E6D0', '#C9B896'); }
  ctx.restore(); }

// ---------- bakje met 1 gram stof (zijaanzicht) en energiemeter ----------
function b32_bakje(ctx, x, y, soort, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // weegschaaltje met schaaltje; (x,y) = onderkant
  roundRect(ctx, x - 110, y - 46, 220, 46, 10); shape(ctx, '#3A4A66', C.line, 1.5);
  roundRect(ctx, x - 50, y - 36, 100, 26, 5); shape(ctx, '#121A26', '#5A6A86', 1); text(ctx, '1,0 g', x, y - 15, fMeta(22), C.groen, 'center');
  ctx.beginPath(); ctx.moveTo(x - 90, y - 60); ctx.quadraticCurveTo(x, y - 40, x + 90, y - 60); ctx.lineTo(x + 80, y - 50); ctx.quadraticCurveTo(x, y - 36, x - 80, y - 50); ctx.closePath(); shape(ctx, '#E8ECEF', '#AEB8C8', 1.5);
  if (soort === 'suiker') { ctx.beginPath(); ctx.moveTo(x - 20, y - 54); ctx.quadraticCurveTo(x - 4, y - 76, x + 2, y - 74); ctx.quadraticCurveTo(x + 10, y - 72, x + 20, y - 54); ctx.closePath(); shape(ctx, '#F4F6F8', '#C9D2DC', 1);
    for (let k = 0; k < 9; k++) { const px = x - 12 + hash(k * 3) * 24, py = y - 58 - hash(k * 3 + 1) * 12; ctx.fillStyle = '#AEB8C8'; ctx.fillRect(px, py, 2.5, 2.5); } }
  if (soort === 'vet') { roundRect(ctx, x - 24, y - 84, 48, 32, 5); shape(ctx, B32.boter, B32.boterD, 1.5); }
  if (soort === 'eiwit') { ctx.beginPath(); ctx.moveTo(x - 22, y - 54); ctx.bezierCurveTo(x - 26, y - 70, x - 8, y - 80, x + 6, y - 76); ctx.bezierCurveTo(x + 22, y - 74, x + 26, y - 62, x + 20, y - 54); ctx.closePath(); shape(ctx, '#FAFAF6', '#B8C2D0', 1.5);
    ctx.beginPath(); ctx.ellipse(x - 4, y - 70, 7, 3, -0.3, 0, 6.283); ctx.fillStyle = '#FFFFFF'; ctx.fill(); }
  ctx.restore(); }
function b32_meter(ctx, x, yBot, w, hMax, frac, a = 1, glow = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // staande energiemeter (koraal)
  roundRect(ctx, x - w / 2, yBot - hMax, w, hMax, 10); shape(ctx, '#202C44', C.line, 1.5);
  const h = hMax * clamp(frac, 0, 1); if (h > 2) { roundRect(ctx, x - w / 2 + 4, yBot - h + 4 - 4, w - 8, h - 4, 7); shape(ctx, rgba(C.koraal, 0.85), C.koraal, 1.5); }
  if (glow > 0) { roundRect(ctx, x - w / 2 - 6, yBot - hMax - 6, w + 12, hMax + 12, 14); ctx.strokeStyle = rgba(C.goud, glow); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore(); }
function b32_bliksem(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); // energie-icoon
  ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(-10, 3); ctx.lineTo(-1, 3); ctx.lineTo(-5, 20); ctx.lineTo(10, -4); ctx.lineTo(1, -4); ctx.closePath(); ctx.fillStyle = C.koraal; ctx.fill(); ctx.restore(); }

// ---------- spiervezel en haar (in zoomcirkels) ----------
function b32_spierVezels(ctx, x, y, R, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // lange vezels met dwarsstrepen (sarcomeren)
  for (let k = -3; k <= 3; k++) { const yy = y + k * R * 0.27; roundRect(ctx, x - R * 1.1, yy - R * 0.11, R * 2.2, R * 0.22, R * 0.1); shape(ctx, rgba('#B5524A', 0.85), '#D0786E', 1.2);
    ctx.strokeStyle = rgba('#F0B8A6', 0.55); ctx.lineWidth = 2; for (let j = -12; j <= 12; j++) { const xx = x + j * R * 0.09 + (k % 2) * 4; ctx.beginPath(); ctx.moveTo(xx, yy - R * 0.09); ctx.lineTo(xx, yy + R * 0.09); ctx.stroke(); } }
  ctx.restore(); }
function b32_haren(ctx, x, y, R, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // een paar haren met schubjes
  for (let k = -1; k <= 1; k++) { const yy = y + k * R * 0.5; ctx.save(); ctx.translate(x, yy); ctx.rotate(-0.25 + k * 0.08);
    roundRect(ctx, -R * 1.2, -R * 0.12, R * 2.4, R * 0.24, R * 0.12); shape(ctx, '#4A3020', '#6A4A34', 1.5);
    ctx.strokeStyle = rgba('#8C6A50', 0.8); ctx.lineWidth = 1.5; for (let j = -10; j <= 10; j++) { ctx.beginPath(); ctx.moveTo(j * R * 0.11, -R * 0.12); ctx.quadraticCurveTo(j * R * 0.11 + R * 0.05, 0, j * R * 0.11, R * 0.12); ctx.stroke(); } ctx.restore(); }
  ctx.restore(); }
// vezeleiwit (zoals keratine): drie gevouwen kralenketens naast elkaar, gedraaid tot een draad
function b32_eiwitDraad(ctx, x, y, L, r = 9, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  for (let s = 0; s < 3; s++) { const n = Math.floor(L / (r * 1.9)); for (let i = 0; i < n; i++) { const u = i / n, px = x - L / 2 + u * L, py = y + Math.sin(u * 14 + s * 2.1 + t * 0.4) * r * 1.6;
      ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.fillStyle = BB3.aa[(i * 7 + s * 3) % 4]; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1; ctx.stroke(); } }
  ctx.restore(); }

// ---------- gewone kaartjes ----------
function b32_kaart(ctx, x, y, w, h, a = 1, rand = C.goud) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - h / 2, w, h, 16); shape(ctx, rgba(C.bgSchema, 0.95), rand, 2); ctx.restore(); }
function b32_antw(ctx, s, a = 1) { regel(ctx, s, 80, 110, a, C.groen, 36, 'left', 700); }

// ---------- eiwit dat zich echt tot een kluwen vouwt (verbetervoorstel voor aminozuurKetting in teken_basis.js) ----------
// Zelfde kralen en kleuren als aminozuurKetting (BB3.aa), maar gecentreerd op (cx, cy) en de gevouwen vorm is een compacte
// kluwen (onregelmatige spiraal met lussen) in plaats van een ring. vouw 0 = rechte keten langs x, 1 = kluwen. Geeft de kraalposities.
function b32_eiwit(ctx, cx, cy, n = 16, r = 11, o = {}) {
  const { a = 1, vouw = 0, t = 0, glowIdx = -1, seed = 3, upto = n, rot = 0, hl = 0 } = o; if (a <= 0.01) return [];
  const stap = r * 2.6, g = stap * 1.25, doel = []; let th = Math.PI * 0.9;
  for (let i = 0; i < n; i++) { const rr = Math.max(stap * 0.55, g * th / (2 * Math.PI)) * (1 + 0.16 * Math.sin(2 * th + seed) + 0.08 * Math.sin(5 * th + seed * 2));
    const an = th + rot + seed; doel.push([cx + Math.cos(an) * rr + (hash(i * 13 + seed) - 0.5) * stap * 0.15, cy + Math.sin(an) * rr * 0.92 + (hash(i * 17 + seed) - 0.5) * stap * 0.15]);
    th += stap / Math.max(rr, stap * 0.8) * 1.02; }
  // het zwaartepunt van de kluwen op (cx, cy)
  const mx = doel.reduce((s, p) => s + p[0], 0) / n, my = doel.reduce((s, p) => s + p[1], 0) / n; doel.forEach(p => { p[0] += cx - mx; p[1] += cy - my; });
  const v = ease(vouw), pos = [];
  for (let i = 0; i < n; i++) { const sx = cx + (i - (n - 1) / 2) * stap, sy = cy; const bocht = Math.sin(Math.PI * v) * Math.sin(i * 0.9 + seed) * stap * 0.6;
    pos.push([sx + (doel[i][0] - sx) * v + Math.sin(t * 1.3 + i) * 0.6, sy + (doel[i][1] - sy) * v + bocht + Math.cos(t * 1.1 + i) * 0.6]); }
  ctx.save(); ctx.globalAlpha *= a;
  const pad = () => { ctx.beginPath(); for (let i = 0; i < Math.min(upto, n); i++) i ? ctx.lineTo(pos[i][0], pos[i][1]) : ctx.moveTo(pos[i][0], pos[i][1]); };
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (hl > 0) { pad(); ctx.strokeStyle = rgba(C.goud, 0.45 * hl); ctx.lineWidth = r * 1.5; ctx.stroke(); }
  pad(); ctx.strokeStyle = '#DCE3EC'; ctx.lineWidth = Math.max(2, r * 0.38); ctx.stroke();
  for (let i = 0; i < Math.min(upto, n); i++) { const [px, py] = pos[i], kl = BB3.aa[(i * 7 + seed) % 4];
    if (i === glowIdx) { ctx.beginPath(); ctx.arc(px, py, r * 1.7, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.28); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.restore(); return pos;
}

function b32_vetdruppel(ctx, x, y, R, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // gele vetdruppel (voorraad) met klein bliksempje
  ctx.beginPath(); ctx.moveTo(x, y - R * 1.45); ctx.bezierCurveTo(x + R * 0.5, y - R * 0.7, x + R, y - R * 0.2, x + R, y + R * 0.3); ctx.arc(x, y + R * 0.3, R, 0, Math.PI); ctx.bezierCurveTo(x - R, y - R * 0.2, x - R * 0.5, y - R * 0.7, x, y - R * 1.45); ctx.closePath();
  shape(ctx, rgba(BB3.vet, 0.8), BB3.vet, 3); ctx.beginPath(); ctx.ellipse(x - R * 0.4, y - R * 0.1, R * 0.12, R * 0.28, 0.4, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.5); ctx.fill();
  b32_bliksem(ctx, x + R * 0.1, y + R * 0.4, R / 45); ctx.restore(); }
