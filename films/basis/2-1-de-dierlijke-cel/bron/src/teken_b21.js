// ===== Basis biologie 2.1 De dierlijke cel — eigen tekeningen (10 dec 2026) =====
// Weefsel als afgeronde veelhoeken (Voronoi op een verschoven rooster, 80–120 %), straat met fiets, mini-weefsels
// voor bot, bloed, spier en hersenen, een delende cel, een draaiende bolle cel en de rode bloedcel (uit bibliotheek/lib_bio.js).

const B21 = { celVul: '#2A3448', celRand: '#AFC0D0', bloed: '#C2453E', stoep: '#2E3B56', stoepL: '#3B4A68', fiets: '#5B7FA8' };

function B21_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); } // Micro zonder korrel (BEELDAFSPRAKEN)

// ---------- weefsel (Voronoi) ----------
function _b21Clip(poly, nx, ny, c) { // houd punten met nx*x+ny*y <= c
  const out = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; const dp = nx * p[0] + ny * p[1] - c, dq = nx * q[0] + ny * q[1] - c;
    if (dp <= 0) out.push(p); if ((dp < 0) !== (dq < 0)) { const u = dp / (dp - dq); out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); } } return out; }
const _b21W = {};
function B21_weefselCellen(key, x0, y0, w, h, d, seed = 1) { // lijst cellen {pts, c:[x,y], k (kernhoek), r}
  if (_b21W[key]) return _b21W[key];
  const sites = []; const nx = Math.ceil(w / d) + 2, ny = Math.ceil(h / (d * 0.87)) + 2;
  for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) { const off = (j % 2) * 0.5; sites.push([x0 + (i + off) * d + (hash(i * 31 + j * 17 + seed) - 0.5) * d * 0.55, y0 + j * d * 0.87 + (hash(i * 13 + j * 29 + seed * 3) - 0.5) * d * 0.5]); }
  const cells = [];
  sites.forEach((s, si) => { let poly = [[s[0] - 3 * d, s[1] - 3 * d], [s[0] + 3 * d, s[1] - 3 * d], [s[0] + 3 * d, s[1] + 3 * d], [s[0] - 3 * d, s[1] + 3 * d]];
    sites.forEach((o, oi) => { if (oi === si) return; const dx = o[0] - s[0], dy = o[1] - s[1]; if (dx * dx + dy * dy > 6.5 * d * d) return; poly = _b21Clip(poly, dx, dy, (dx * (o[0] + s[0]) + dy * (o[1] + s[1])) / 2); });
    if (poly.length < 3) return; const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length, cy = poly.reduce((a, p) => a + p[1], 0) / poly.length;
    cells.push({ pts: poly, c: [cx, cy], k: hash(si * 7 + seed) * 6.283, r: hash(si * 11 + seed), id: si }); });
  _b21W[key] = cells; return cells;
}
function B21_celPad(ctx, pts, c, gap = 4, s = 1, ox = 0, oy = 0) { // afgeronde veelhoek, iets naar binnen
  const P = pts.map(p => { const dx = p[0] - c[0], dy = p[1] - c[1], L = Math.hypot(dx, dy) || 1, k = Math.max(0.2, (L - gap) / L) * s; return [c[0] + dx * k + ox, c[1] + dy * k + oy]; });
  const n = P.length, mid = i => [(P[i][0] + P[(i + 1) % n][0]) / 2, (P[i][1] + P[(i + 1) % n][1]) / 2];
  ctx.beginPath(); const m0 = mid(n - 1); ctx.moveTo(m0[0], m0[1]); for (let i = 0; i < n; i++) { const m = mid(i); ctx.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]); } ctx.closePath();
}
function B21_weefselCel(ctx, cel, o = {}) { // één huidcel: vulling, schaduwrand (bol), kern, rand
  const { a = 1, d = 90, gold = 0, kern = true, leeg = false, vul = null } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const tint = 0.85 + cel.r * 0.15;
  B21_celPad(ctx, cel.pts, cel.c, 4); ctx.fillStyle = vul || rgba('#2E3A52', tint); ctx.fill();
  ctx.save(); B21_celPad(ctx, cel.pts, cel.c, 4); ctx.clip();
  B21_celPad(ctx, cel.pts, cel.c, 4, 0.92, -d * 0.07, -d * 0.07); ctx.fillStyle = rgba('#3A4862', 0.75); ctx.fill(); // lichtere bovenkant: de cel is bol
  if (!leeg) { for (let i = 0; i < 6; i++) { const an = hash(cel.id * 5 + i) * 6.283, rr = hash(cel.id * 9 + i) * d * 0.3; ctx.fillStyle = rgba(C.ribo, 0.22); ctx.beginPath(); ctx.arc(cel.c[0] + Math.cos(an) * rr, cel.c[1] + Math.sin(an) * rr, 2, 0, 6.283); ctx.fill(); }
    if (kern) { const kx = cel.c[0] + Math.cos(cel.k) * d * 0.08, ky = cel.c[1] + Math.sin(cel.k) * d * 0.08; ctx.beginPath(); ctx.ellipse(kx, ky, d * 0.17, d * 0.14, cel.k, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.2); } }
  ctx.restore();
  B21_celPad(ctx, cel.pts, cel.c, 4); ctx.strokeStyle = gold > 0 ? C.goud : rgba(B21.celRand, 0.75); ctx.lineWidth = gold > 0 ? 3 + 2 * gold : 1.5; ctx.stroke();
  ctx.restore();
}
function B21_weefsel(ctx, cells, o = {}) { const { a = 1, d = 90, skip = null, xMax = 1e9, dimBuiten = null } = o; if (a <= 0.01) return;
  cells.forEach(c => { if (skip && skip(c)) return; if (c.c[0] > xMax) return; B21_weefselCel(ctx, c, { a: a * (dimBuiten ? dimBuiten(c) : 1), d }); }); }

// ---------- straat, fiets ----------
function B21_straat(ctx) { ctx.fillStyle = B21.stoep; ctx.fillRect(0, 760, W, 120); ctx.fillStyle = B21.stoepL; ctx.fillRect(0, 752, W, 10);
  ctx.strokeStyle = rgba('#8FA0B5', 0.25); ctx.lineWidth = 2; for (let x = 60; x < W; x += 240) { ctx.beginPath(); ctx.moveTo(x, 762); ctx.lineTo(x - 30, 880); ctx.stroke(); } }
function B21_fiets(ctx, x, y, s = 1, rot = 0, a = 1, sy = 1) { // zijaanzicht; x,y = midden tussen de wielnaven; wielstraal 70*s
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * sy); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const wx of [-110, 110]) { ctx.beginPath(); ctx.arc(wx, 0, 70, 0, 6.283); ctx.strokeStyle = '#1E2534'; ctx.lineWidth = 10; ctx.stroke(); ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(wx, 0, 63, 0, 6.283); ctx.stroke();
    ctx.lineWidth = 1; ctx.strokeStyle = rgba('#AFC0D0', 0.6); for (let k = 0; k < 8; k++) { const an = k * 0.785; ctx.beginPath(); ctx.moveTo(wx, 0); ctx.lineTo(wx + Math.cos(an) * 62, Math.sin(an) * 62); ctx.stroke(); } }
  ctx.strokeStyle = B21.fiets; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-20, 0); ctx.lineTo(-55, -95); ctx.closePath(); ctx.moveTo(-20, 0); ctx.lineTo(75, -88); ctx.lineTo(-55, -95); ctx.moveTo(75, -88); ctx.lineTo(110, 0); ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = '#AFC0D0'; ctx.beginPath(); ctx.moveTo(75, -88); ctx.lineTo(70, -120); ctx.lineTo(45, -128); ctx.stroke(); // stuur
  ctx.beginPath(); ctx.moveTo(-55, -95); ctx.lineTo(-60, -112); ctx.stroke(); roundRect(ctx, -84, -122, 50, 12, 6); ctx.fillStyle = '#1E2534'; ctx.fill(); // zadel
  ctx.beginPath(); ctx.arc(-20, 0, 14, 0, 6.283); ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function B21_schaaf(ctx, x, y, r, a = 1, heel = 0) { // schaafwond op de knie: koraal, met heel (0..1) dicht tot nieuwe lichte huid
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.75, 0.2, 0, 6.283);
  ctx.fillStyle = heel > 0.5 ? rgba('#E8A890', 0.55 * (1 - heel) + 0.25) : rgba(C.koraal, 0.95); ctx.fill();
  if (heel < 0.5) { ctx.strokeStyle = rgba('#8A2A20', 0.7); ctx.lineWidth = 1.5; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - r * 0.7, y - r * 0.4 + k * r * 0.25); ctx.lineTo(x + r * 0.6, y - r * 0.5 + k * r * 0.28); ctx.stroke(); } }
  ctx.restore(); }

// ---------- mini-weefsels voor de zoomcirkels ----------
function rodeBloedcel(ctx, x, y, r, an = 0, kant = 0, a = 1) { // uit bibliotheek/lib_bio.js (kant 0 = van boven, 1 = van opzij)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an);
  const ry = r * lerp(1, 0.32, kant);
  ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, 6.283); shape(ctx, B21.bloed, lighten(B21.bloed, 0.25), 1);
  if (kant < 0.8) { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, ry * 0.45, 0, 0, 6.283); ctx.fillStyle = rgba('#7A1E1E', 0.35 * (1 - kant)); ctx.fill(); }
  else { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.3, ry * 0.45, 0, 0, 6.283); ctx.fillStyle = rgba('#7A1E1E', 0.4); ctx.fill(); }
  ctx.restore();
}
function B21_bot(ctx, x, y, r, t = 0) { ctx.fillStyle = rgba('#C9B896', 0.22); ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (const [ox, oy, R] of [[-0.35, -0.3, 0.55], [0.5, 0.35, 0.5], [-0.3, 0.65, 0.4]]) { const cx = x + ox * r, cy = y + oy * r, rr = R * r;
    for (let k = 1; k <= 4; k++) { ctx.beginPath(); ctx.arc(cx, cy, rr * k / 4, 0, 6.283); ctx.strokeStyle = rgba('#E8DCC0', 0.35); ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(cx, cy, rr * 0.12, 0, 6.283); shape(ctx, '#3A1A22', rgba('#E8DCC0', 0.6), 1.2);
    for (let k = 1; k <= 3; k++) { const n = 5 + k * 3; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + k; const px = cx + Math.cos(an) * rr * (k + 0.5) / 4, py = cy + Math.sin(an) * rr * (k + 0.5) / 4;
      ctx.beginPath(); ctx.ellipse(px, py, rr * 0.07, rr * 0.035, an + 1.57, 0, 6.283); shape(ctx, '#4A5470', '#AFC0D0', 1); ctx.beginPath(); ctx.arc(px, py, rr * 0.022, 0, 6.283); ctx.fillStyle = C.kernR; ctx.fill(); } } } }
function B21_bloed(ctx, x, y, r, t = 0) { ctx.fillStyle = '#2A1820'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < 16; i++) { const px = x + (hash(i * 3 + 1) - 0.5) * 2 * r + Math.sin(t * 0.5 + i) * 6, py = y + (hash(i * 3 + 2) - 0.5) * 2 * r; rodeBloedcel(ctx, px, py, r * 0.17, hash(i) * 3, (hash(i * 5) > 0.7) ? 0.8 : 0.1, 1); }
  const wx = x + r * 0.25, wy = y + r * 0.2; ctx.beginPath(); ctx.arc(wx, wy, r * 0.22, 0, 6.283); shape(ctx, '#C9CCD8', '#F2F2EE', 1.5); // witte bloedcel
  for (const [dx, dy] of [[-0.08, -0.05], [0.06, -0.07], [0.02, 0.08]]) { ctx.beginPath(); ctx.arc(wx + dx * r, wy + dy * r, r * 0.065, 0, 6.283); shape(ctx, C.kern, C.kernR, 1); } }
function B21_spier(ctx, x, y, r, t = 0) { ctx.fillStyle = '#1E1A24'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (let i = 0; i < 4; i++) { const yy = y - r * 0.75 + i * r * 0.5, hh = r * 0.4; roundRect(ctx, x - r * 1.2, yy - hh / 2, r * 2.4, hh, hh / 2); shape(ctx, '#7A4650', '#B07A80', 1.5);
    ctx.save(); roundRect(ctx, x - r * 1.2, yy - hh / 2, r * 2.4, hh, hh / 2); ctx.clip(); ctx.strokeStyle = rgba('#E8C0C0', 0.35); ctx.lineWidth = 1.5; for (let xx = x - r * 1.2; xx < x + r * 1.2; xx += r * 0.07) { ctx.beginPath(); ctx.moveTo(xx, yy - hh / 2); ctx.lineTo(xx, yy + hh / 2); ctx.stroke(); } ctx.restore();
    for (let k = 0; k < 3; k++) { const kx = x - r * 0.8 + k * r * 0.75 + i * 17, ky = yy + (k % 2 ? 1 : -1) * hh * 0.38; ctx.beginPath(); ctx.ellipse(kx, ky, r * 0.1, r * 0.035, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1); } } }
function B21_hersen(ctx, x, y, r, t = 0) { ctx.fillStyle = '#1A2030'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  const tak = (px, py, an, L, d) => { if (d > 3 || L < 6) return; const ex = px + Math.cos(an) * L, ey = py + Math.sin(an) * L; ctx.lineWidth = Math.max(1, 4 - d); ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo((px + ex) / 2 + Math.sin(an) * L * 0.15, (py + ey) / 2, ex, ey); ctx.stroke(); tak(ex, ey, an - 0.45, L * 0.65, d + 1); tak(ex, ey, an + 0.4, L * 0.6, d + 1); };
  for (const [ox, oy, s] of [[-0.3, -0.2, 1], [0.4, 0.35, 0.85]]) { const cx = x + ox * r, cy = y + oy * r; ctx.strokeStyle = '#AFC0D0';
    for (let k = 0; k < 5; k++) tak(cx, cy, k * 1.1 + 0.3, r * 0.28 * s, 0);
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.bezierCurveTo(cx + r * 0.3, cy + r * 0.1, cx + r * 0.5, cy - r * 0.4, cx + r * 1.1, cy - r * 0.5); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.11 * s, r * 0.09 * s, 0.3, 0, 6.283); shape(ctx, '#3A4A66', '#AFC0D0', 1.5); ctx.beginPath(); ctx.arc(cx, cy, r * 0.045 * s, 0, 6.283); shape(ctx, C.kern, C.kernR, 1); } }

// ---------- losse dierlijke cel die deelt (insnoering) ----------
function B21_delendeCel(ctx, x, y, R, u, an = 0, a = 1, gold = 0) { // u 0..1: 0 rond, 0.4 langer, 0.75 ingesnoerd, 1 twee cellen
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an);
  const L = ease(clamp(u / 0.4, 0, 1)), P = ease(clamp((u - 0.35) / 0.4, 0, 1)), S = ease(clamp((u - 0.75) / 0.25, 0, 1));
  const half = R * (0.15 + 0.55 * L + 0.25 * S), rr = R * (1 - 0.18 * L);
  const pad = () => { ctx.beginPath(); if (S > 0.98) { ctx.ellipse(-half - R * 0.06, 0, rr * 0.92, rr, 0, 0, 6.283); ctx.moveTo(half + R * 0.06 + rr * 0.92, 0); ctx.ellipse(half + R * 0.06, 0, rr * 0.92, rr, 0, 0, 6.283); return; }
    const neck = rr * (1 - 0.92 * P - 0.08 * S); const N = 64; for (let i = 0; i <= N; i++) { const th = i / N * 6.283, cx = Math.cos(th), sy = Math.sin(th); const xx = cx * (half + rr), w = Math.abs(cx); const yy = sy * lerp(neck, rr, Math.min(1, Math.pow(w, 0.6) * 1.0 + (1 - P) * 0.6)); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.closePath(); };
  pad(); ctx.fillStyle = rgba('#2E3A52', 1); ctx.fill();
  ctx.save(); pad(); ctx.clip(); for (let i = 0; i < 14; i++) { ctx.fillStyle = rgba(C.ribo, 0.25); ctx.beginPath(); ctx.arc((hash(i) - 0.5) * (half + rr) * 1.8, (hash(i + 9) - 0.5) * rr * 1.6, 2, 0, 6.283); ctx.fill(); }
  const kd = P > 0.3 ? half * 0.95 : 0; for (const s of (P > 0.3 ? [-1, 1] : [0])) { ctx.beginPath(); ctx.ellipse(s * kd, 0, R * 0.26, R * 0.22, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.2); }
  ctx.restore(); pad(); ctx.strokeStyle = gold > 0 ? C.goud : rgba(B21.celRand, 0.9); ctx.lineWidth = gold > 0 ? 4 : 2; ctx.stroke(); ctx.restore(); }

// ---------- draaiende bolle cel (s16): organellen op een bol, achterkant gedimd ----------
function B21_bolCel(ctx, cx, cy, R, th, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const org = [['k', 0.4, -0.15, 0.36], ['m', 2.2, 0.35, 0.3], ['m', -2.0, -0.5, 0.28], ['m', 3.3, -0.2, 0.26], ['m', -0.9, 0.55, 0.3], ['m', 1.2, -0.6, 0.27], ['m', 4.4, 0.45, 0.28], ['m', 5.3, -0.1, 0.27], ['m', 0.2, 0.7, 0.25], ['m', 2.8, -0.75, 0.24], ['m', -2.8, 0.2, 0.27]];
  const proj = (lon, lat) => { const L = lon + th; return { x: cx + R * 0.8 * Math.sin(L) * Math.cos(lat), y: cy + R * 0.8 * Math.sin(lat), z: Math.cos(L) * Math.cos(lat) }; };
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = B21.celVul; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 8, 0, 6.283); ctx.clip();
  const items = org.map((o, i) => Object.assign(proj(o[1], o[2]), { o, i })).sort((p, q) => p.z - q.z);
  for (let i = 0; i < 70; i++) { const p = proj(hash(i * 3) * 6.283, (hash(i * 3 + 1) - 0.5) * 2.6); ctx.fillStyle = rgba(C.ribo, p.z > 0 ? 0.28 : 0.12); ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, 6.283); ctx.fill(); }
  items.forEach(p => { const k = p.z > 0 ? 1 : 0.35, sc = 0.75 + 0.25 * p.z; if (p.o[0] === 'k') nucleus(ctx, p.x, p.y, Math.round(R * p.o[3] * sc), k, t); else mitochondrion(ctx, p.x, p.y, R * p.o[3] * sc, p.i * 0.7, k); });
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.arc(cx - R * 0.12, cy - R * 0.12, R * 0.98, 0, 6.283, true); ctx.fillStyle = rgba('#0D1420', 0.45); ctx.fill('evenodd'); ctx.restore(); // schaduwsikkel rechtsonder: bol
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.strokeStyle = C.er; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, R - 7, 0, 6.283); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore(); }

// ---------- moleculen ----------
function B21_glucose(ctx, x, y, s = 14, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + 0.52; i ? ctx.lineTo(Math.cos(an) * s, Math.sin(an) * s) : ctx.moveTo(Math.cos(an) * s, Math.sin(an) * s); } ctx.closePath(); shape(ctx, rgba(C.oker, 0.85), lighten(C.oker, 0.35), 1.5); ctx.restore(); }
function B21_zuurstof(ctx, x, y, s = 9, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * s * 0.8, 0, s, 0, 6.283); shape(ctx, C.teal, lighten(C.teal, 0.35), 1.5); } ctx.restore(); }
function B21_energie(ctx, x, y, s = 14, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-s * 0.2, -s); ctx.lineTo(s * 0.5, -s * 0.1); ctx.lineTo(0, -s * 0.05); ctx.lineTo(s * 0.25, s); ctx.lineTo(-s * 0.5, s * 0.1); ctx.lineTo(0, s * 0.05); ctx.closePath(); shape(ctx, C.koraal, lighten(C.koraal, 0.4), 1.5); ctx.restore(); }

// ---------- huidcel en spiercel naast elkaar (vraag 2) ----------
function B21_huidcel(ctx, x, y, R, nMito, a = 1, t = 0, mitoA = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const pts = []; for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + 0.3 + (hash(i + 3) - 0.5) * 0.3; const rr = R * (0.92 + hash(i * 7) * 0.12); pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr * 0.88]); }
  B21_celPad(ctx, pts, [x, y], 0); ctx.fillStyle = B21.celVul; ctx.fill(); ctx.save(); B21_celPad(ctx, pts, [x, y], 0); ctx.clip();
  for (let i = 0; i < 30; i++) { ctx.fillStyle = rgba(C.ribo, 0.25); ctx.beginPath(); ctx.arc(x + (hash(i * 3) - 0.5) * R * 1.6, y + (hash(i * 3 + 1) - 0.5) * R * 1.4, 2.2, 0, 6.283); ctx.fill(); }
  nucleus(ctx, x + R * 0.12, y - R * 0.08, Math.round(R * 0.3), 1, t);
  const mp = [[-0.45, 0.35, 0.4], [0.45, 0.45, -0.3], [-0.4, -0.4, 1.0], [0.5, -0.1, 1.4]]; for (let i = 0; i < nMito; i++) mitochondrion(ctx, x + mp[i][0] * R, y + mp[i][1] * R, R * 0.32, mp[i][2], mitoA);
  ctx.restore(); B21_celPad(ctx, pts, [x, y], 0); ctx.strokeStyle = C.er; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); return pts; }
function B21_spiercel(ctx, x, y, w, h, nMito, a = 1, t = 0, mitoA = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = '#4A3236'; ctx.fill(); ctx.save(); roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.clip();
  ctx.strokeStyle = rgba('#E8C0C0', 0.18); ctx.lineWidth = 2; for (let xx = x - w / 2; xx < x + w / 2; xx += 16) { ctx.beginPath(); ctx.moveTo(xx, y - h / 2); ctx.lineTo(xx, y + h / 2); ctx.stroke(); } // dwarsstreping
  for (const kx of [-0.32, 0.05, 0.38]) { ctx.beginPath(); ctx.ellipse(x + kx * w, y - h * 0.36, h * 0.18, h * 0.08, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.2); } // kernen aan de rand
  for (let i = 0; i < nMito; i++) { const col = i % 9, row = Math.floor(i / 9); const mx = x - w * 0.42 + col * w * 0.105 + (row % 2) * w * 0.05, my = y - h * 0.08 + row * h * 0.26; mitochondrion(ctx, mx, my, h * 0.26, (hash(i) - 0.5) * 0.6, mitoA); }
  ctx.restore(); roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.strokeStyle = C.er; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
