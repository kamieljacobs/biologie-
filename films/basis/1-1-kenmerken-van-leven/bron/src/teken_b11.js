// ===== Basis biologie 1.1 Kenmerken van leven — eigen tekeningen (voorvoegsel b11_) =====
// Schaal (storyboard.md): elk voorwerp in een eigen kader met maatstreep; nooit twee voorwerpen naast elkaar op 'dezelfde' schaal
// als ze dat niet zijn. Tuinkerszaadje 2–3 mm × 1–1,5 mm (Flora of North America), roodbruin; zaadlobben drielobbig.

const B11 = {
  namen: ['cellen', 'stofwisseling', 'groei en ontwikkeling', 'voortplanting', 'reageren op prikkels', 'beweging'],
  kort: ['CELLEN', 'STOFWISSELING', 'GROEI EN|ONTWIKKELING', 'VOORTPLANTING', 'REAGEREN OP|PRIKKELS', 'BEWEGING'],
  kleur: [C.teal, C.oker, C.groen, C.koraal, C.paars, C.er],
  zaad: '#8A4A2E', zaadL: '#B0653F', blad: '#6FB46F', bladD: '#4E8F55', stengel: '#A8C98A', wortel: '#EDE6D6',
  veer: '#8E7A62', veerD: '#6A5A48', nek: '#C98A5A', poot: '#4A4A46', hout: '#A87A4E', houtD: '#7E5634'
};
function b11_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// ---------- pictogrammen van de zes kenmerken ----------
function b11_picto(ctx, i, x, y, r, a = 1, o = {}) { if (a <= 0.01) return; const col = B11.kleur[i], aan = o.aan == null ? 1 : o.aan;
  ctx.save(); ctx.globalAlpha *= a; circ(ctx, x, y, r, rgba(col, 0.14 + 0.2 * aan), rgba(col, 0.35 + 0.65 * aan), 3);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(2.5, r * 0.09); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const s = r / 50;
  ctx.globalAlpha *= 0.45 + 0.55 * aan;
  if (i === 0) { // cellen: drie bolle cellen tegen elkaar met een kern
    [[-16, -10], [16, -10], [0, 17]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, 16 * s, 0, 6.283); ctx.stroke(); circ(ctx, x + dx * s + 4 * s, y + dy * s - 3 * s, 4.5 * s, col); }); }
  else if (i === 1) { // stofwisseling: pijl erin, pijl eruit, rondje in het midden
    ctx.beginPath(); ctx.arc(x, y, 12 * s, 0, 6.283); ctx.stroke();
    pijl(ctx, x - 34 * s, y - 14 * s, x - 15 * s, y - 6 * s, col, 1, Math.max(2.5, r * 0.08), 9 * s); pijl(ctx, x + 14 * s, y + 6 * s, x + 34 * s, y + 16 * s, col, 1, Math.max(2.5, r * 0.08), 9 * s);
    circ(ctx, x - 38 * s, y - 16 * s, 3.5 * s, col); circ(ctx, x + 38 * s, y + 18 * s, 3.5 * s, rgba(col, 0.6)); }
  else if (i === 2) { // groei: kiemplantje dat hoger wordt (drie maten)
    [[-22, 12], [0, 22], [22, 32]].forEach(([dx, hgt]) => { ctx.beginPath(); ctx.moveTo(x + dx * s, y + 24 * s); ctx.lineTo(x + dx * s, y + 24 * s - hgt * s); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + dx * s - 5 * s, y + 24 * s - hgt * s, 5 * s, 3 * s, -0.5, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + dx * s + 5 * s, y + 24 * s - hgt * s, 5 * s, 3 * s, 0.5, 0, 6.283); ctx.fill(); }); }
  else if (i === 3) { // voortplanting: ouder en twee jongen met dezelfde vorm
    ctx.beginPath(); ctx.arc(x - 12 * s, y - 6 * s, 17 * s, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 16 * s, y + 14 * s, 9 * s, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 28 * s, y - 8 * s, 8 * s, 0, 6.283); ctx.stroke(); }
  else if (i === 4) { // prikkels: oor/oog met golfjes
    ctx.beginPath(); ctx.ellipse(x - 12 * s, y, 15 * s, 10 * s, 0, 0, 6.283); ctx.stroke(); circ(ctx, x - 12 * s, y, 5 * s, col);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x - 12 * s, y, (26 + k * 9) * s, -0.55, 0.55); ctx.stroke(); } }
  else { // beweging: pijl met bewegingsstreepjes
    pijl(ctx, x - 18 * s, y, x + 28 * s, y, col, 1, Math.max(3, r * 0.1), 14 * s); [[-26, -12], [-32, 12]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.moveTo(x + dx * s, y + dy * s); ctx.lineTo(x + (dx + 22) * s, y + dy * s); ctx.stroke(); }); }
  ctx.restore(); }

// Beslisbord: zes vakjes (cols × rows). st[i] = {aan, oordeel: 'vink'|'half'|'kruis'|null, a(oordeel), knip}
function b11_bord(ctx, x, y, w, h, st, o = {}) { const { cols = 3, a = 1, namen = true } = o; if (a <= 0.01) return []; const rows = Math.ceil(6 / cols), gw = w / cols, gh = h / rows, ank = [];
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 6; i++) { const cx = x + (i % cols) * gw + gw / 2, cy = y + Math.floor(i / cols) * gh + gh / 2, s = st[i] || {}, va = s.vak == null ? 1 : s.vak; ank.push([cx, cy]);
    if (va <= 0.01) continue; ctx.save(); ctx.globalAlpha *= va;
    roundRect(ctx, cx - gw / 2 + 10, cy - gh / 2 + 10, gw - 20, gh - 20, 16); const kn = s.knip || 0;
    shape(ctx, rgba(C.fill, 0.55), kn > 0 ? lerpKleur(C.line, C.goud, kn) : rgba(C.line, 0.6), 2 + 2 * kn);
    const r = Math.min(gw, gh) * (namen ? 0.2 : 0.3), py = namen ? cy - gh * 0.16 : cy;
    if ((s.aan || 0) > 0.01) { b11_picto(ctx, i, cx, py, r, s.aan, { aan: s.dim == null ? 1 : 1 - s.dim * 0.7 });
      if (namen) b11_laag(ctx, s.aan, () => { const rg = B11.kort[i].split('|'), px = Math.min(22, gw * 0.085); rg.forEach((s2, k) => text(ctx, s2, cx, cy + gh * (rg.length > 1 ? 0.2 : 0.27) + k * (px + 3), fTekst(px, 700), B11.kleur[i], 'center')); }); }
    else { ctx.save(); ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(cx, py, r, 0, 6.283); ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    const oa = s.oa == null ? 1 : s.oa;
    if (s.oordeel === 'vink') vink_(ctx, cx + gw * 0.3, cy - gh * 0.26, 16, oa, C.groen);
    if (s.oordeel === 'half') { vink_(ctx, cx + gw * 0.3, cy - gh * 0.26, 16, oa * 0.9, C.oker); }
    if (s.oordeel === 'kruis') kruis(ctx, cx + gw * 0.3, cy - gh * 0.26, 13, oa, C.text2);
    if (s.oordeel === 'later') b11_laag(ctx, oa, () => { ctx.save(); ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.arc(cx + gw * 0.3, cy - gh * 0.26, 16, 0, 6.283); ctx.strokeStyle = C.groen; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
    ctx.restore(); }
  ctx.restore(); return ank; }
function lerpKleur(a, b, u) { const p = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, k) => Math.round(lerp(v, B[k], u)).toString(16).padStart(2, '0')).join(''); }

// Drie bakken onderaan: LEEFT · LEEFDE · NOOIT GELEEFD; inhoud = lijst van [soort, alpha]
function b11_bakken(ctx, x, y, w, h, inhoud, a = 1, hl = -1) { if (a <= 0.01) return []; const n = 3, bw = (w - 40) / 3, ank = [];
  const T = ['LEEFT', 'LEEFDE', 'NOOIT GELEEFD'], K = [C.groen, rgba(C.groen, 0.55), C.text2];
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const bx = x + i * (bw + 20); ank.push([bx + bw / 2, y + h * 0.58]);
    roundRect(ctx, bx, y, bw, h, 16); shape(ctx, rgba(i === 2 ? C.text2 : C.groen, i === 1 ? 0.06 : 0.1), hl === i ? C.goud : (i === 2 ? C.text2 : rgba(C.groen, i === 1 ? 0.5 : 0.9)), hl === i ? 4 : 2);
    metaText(ctx, T[i], bx + bw / 2, y + 42, i === 2 ? C.text2 : C.groen, 'center', 24);
    const items = (inhoud[i] || []).filter(it => it[1] > 0.01); items.forEach((it, k) => { const ix = bx + bw / 2 + (k - (items.length - 1) / 2) * Math.min(110, bw / Math.max(1, items.length)), iy = y + h * 0.62;
      b11_laag(ctx, it[1], () => b11_icoon(ctx, it[0], ix, iy, 40)); }); }
  ctx.restore(); return ank; }
function b11_icoon(ctx, soort, x, y, r) { // kleine pictogrammen in de bakken (niet op schaal: het zijn symbolen)
  if (soort === 'plant') b11_plant(ctx, x, y + r * 0.9, r * 1.9, { blad: 4 });
  else if (soort === 'robot') b11_robot(ctx, x, y + r * 0.2, r * 0.95, 0);
  else if (soort === 'kristal') b11_kristal(ctx, x, y, r * 0.75, 1);
  else if (soort === 'zaad') { b11_zaadje(ctx, x, y, r * 0.8, 0.4); }
  else if (soort === 'tafel') b11_tafel(ctx, x, y + r * 0.8, r * 2.1);
  else if (soort === 'steen') b11_steen(ctx, x, y + r * 0.3, r * 0.85);
  else if (soort === 'mens') { persoon(ctx, 'noor', x, y + r, r * 2.3, { uit: 'blij' }); } }

// Kader met maatstreep (meta), voor elk voorwerp met zijn eigen schaal
function b11_kader(ctx, x, y, w, h, maat, px, a = 1, titel = '') { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 18); shape(ctx, rgba(C.fill, 0.35), rgba(C.line, 0.55), 1.5);
  if (maat) { const bx = x + w - 30 - px, by = y + 44; ctx.strokeStyle = C.grain; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + px, by); ctx.moveTo(bx, by - 8); ctx.lineTo(bx, by + 8); ctx.moveTo(bx + px, by - 8); ctx.lineTo(bx + px, by + 8); ctx.stroke();
    metaText(ctx, maat, bx - 14, by + 7, C.grain, 'right', 20); }
  if (titel) metaText(ctx, titel, x + 24, y + 40, C.grain, 'left', 22);
  ctx.restore(); }

// ---------- planten ----------
// tuinkerszaadje: ovaal-langwerpig, roodbruin; u = kieming 0..1 (worteltje, dan zaadlobben); zwel = 0..1 (water opgenomen)
function b11_zaadje(ctx, x, y, L, u = 0, rot = -0.3, zwel = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const l = L * (1 + 0.12 * zwel), b = l * 0.48;
  if (u > 0.05) { ctx.strokeStyle = B11.wortel; ctx.lineWidth = Math.max(2, L * 0.06); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(l * 0.4, 0); ctx.quadraticCurveTo(l * 0.4 + L * 0.8 * u, L * 0.3 * u, l * 0.45 + L * 1.1 * u, L * 1.2 * u); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, l / 2, b / 2, 0, 0, 6.283); shape(ctx, lerpKleur(B11.zaad, B11.zaadL, zwel), _rand(B11.zaad), Math.max(1, L * 0.04));
  ctx.beginPath(); ctx.ellipse(-l * 0.1, -b * 0.15, l * 0.22, b * 0.12, 0, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.18); ctx.fill();
  ctx.restore(); }
function _rand(c) { return lerpKleur(c, '#000000', 0.35); }
// drielobbige zaadlob
function b11_zaadlob(ctx, x, y, s, an, col = B11.blad) { ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.bezierCurveTo(s * 0.3, -s * 0.25, s * 0.55, -s * 0.45, s * 0.7, -s * 0.3); ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 1.05, -s * 0.25, s * 0.95, 0);
  ctx.bezierCurveTo(s * 1.05, s * 0.25, s * 0.85, s * 0.42, s * 0.7, s * 0.28); ctx.bezierCurveTo(s * 0.55, s * 0.42, s * 0.3, s * 0.25, 0, 0); ctx.closePath(); shape(ctx, col, lerpKleur(col, '#000000', 0.3), 1.5); ctx.restore(); }
// tuinkersplant: voet (x, y), hoogte h; o.buig (-1..1 naar het licht), o.blad (aantal echte blaadjes), o.bloem (0..1), o.zaden (0..1), o.wortel
function b11_plant(ctx, x, y, h, o = {}) { const { buig = 0, blad = 2, bloem = 0, zaden = 0, wortel = 0, a = 1, t = 0, glow = 0 } = o; if (a <= 0.01) return {};
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const top = [x + buig * h * 0.35, y - h], ctrl = [x, y - h * 0.55];
  if (wortel > 0) { ctx.strokeStyle = B11.wortel; ctx.lineWidth = Math.max(2, h * 0.02); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - h * 0.03, y + h * 0.2 * wortel, x + h * 0.02, y + h * 0.4 * wortel); ctx.stroke();
    for (let k = 0; k < 4; k++) { const yy = y + h * (0.08 + k * 0.08) * wortel; ctx.lineWidth = Math.max(1, h * 0.008); ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + (k % 2 ? 1 : -1) * h * 0.07 * wortel, yy + h * 0.04); ctx.stroke(); } }
  ctx.strokeStyle = B11.stengel; ctx.lineWidth = Math.max(3, h * 0.03); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(ctrl[0], ctrl[1], top[0], top[1]); ctx.stroke();
  const P = u => [(1 - u) * (1 - u) * x + 2 * (1 - u) * u * ctrl[0] + u * u * top[0], (1 - u) * (1 - u) * y + 2 * (1 - u) * u * ctrl[1] + u * u * top[1]];
  // zaadlobben onderaan de stengel (op 45 %), echte blaadjes hoger (getand)
  const z = P(0.45), zs = h * 0.17; b11_zaadlob(ctx, z[0], z[1], zs, Math.PI + 0.35 - buig * 0.3); b11_zaadlob(ctx, z[0], z[1], zs, -0.35 - buig * 0.3);
  for (let k = 0; k < blad; k++) { const u = 0.6 + k * (0.32 / Math.max(1, blad)), p = P(u), kant = k % 2 ? 1 : -1, ls = h * 0.2 * (1 - k * 0.08);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(kant > 0 ? -0.6 + buig * 0.5 : Math.PI + 0.6 + buig * 0.5); ctx.beginPath(); ctx.moveTo(0, 0);
    for (let j = 0; j <= 6; j++) { const v = j / 6; ctx.lineTo(ls * v, -ls * 0.22 * Math.sin(v * Math.PI) - (j % 2) * ls * 0.04); }
    for (let j = 6; j >= 0; j--) { const v = j / 6; ctx.lineTo(ls * v, ls * 0.18 * Math.sin(v * Math.PI) + (j % 2) * ls * 0.04); } ctx.closePath(); shape(ctx, B11.bladD, lerpKleur(B11.bladD, '#000000', 0.3), 1.2); ctx.restore(); }
  if (bloem > 0) { b11_laag(ctx, bloem, () => { for (let k = 0; k < 4; k++) { const an = k * 1.571 + 0.4; circ(ctx, top[0] + Math.cos(an) * h * 0.03, top[1] + Math.sin(an) * h * 0.03, h * 0.025, '#F2F2EE'); } circ(ctx, top[0], top[1], h * 0.015, C.goud); }); }
  if (zaden > 0) b11_laag(ctx, zaden, () => { for (let k = 0; k < 3; k++) { const p = P(0.82 + k * 0.06), kant = k % 2 ? 1 : -1; ctx.save(); ctx.translate(p[0] + kant * h * 0.05, p[1]); ctx.rotate(kant * 0.6); ctx.beginPath(); ctx.ellipse(0, 0, h * 0.045, h * 0.035, 0, 0, 6.283); shape(ctx, '#B9C98A', '#7F8F5A', 1.5); b11_zaadje(ctx, -h * 0.015, 0, h * 0.025, 0, 0.3); b11_zaadje(ctx, h * 0.015, 0, h * 0.025, 0, -0.3); ctx.restore(); } });
  if (glow > 0) { ctx.save(); ctx.globalAlpha *= glow; ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + buig * h * 0.15, y - h * 0.5, h * 0.42, h * 0.62, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }
  ctx.restore(); return { top, zaadlob: z, blad: P(0.7) }; }

// plantencellen in een blad (voor zoomcirkels): raster van plantenCel uit teken_basis.js
function b11_bladCellen(ctx, cx, cy, w, t = 0, puls = 0) { const cw = w / 3.2, ch = cw * 0.62;
  for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) { const x = cx + c * cw + (r % 2 ? cw / 2 : 0), y = cy + r * ch; const s = 1 + puls * 0.03 * Math.sin(t * 2.4 + r + c);
    plantenCel(ctx, x, y, cw * 0.98 * s, ch * 0.98 * s, { t, toonMito: false }); } }

// ---------- dieren ----------
// grutto (zijaanzicht, kijkt naar links bij kijk=-1): lengte met snavel ± 40 cm. pose: 'staan'|'pik'|'schrik'|'vlieg'; kop: draaihoek 0..1
function b11_grutto(ctx, x, y, s, o = {}) { const { kijk = 1, pose = 'staan', t = 0, a = 1, stap = 0, kop = 0, vleugel = 0, borst = 0 } = o; if (a <= 0.01) return {};
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk * s / 100, s / 100); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const vlieg = pose === 'vlieg' ? 1 : 0, pik = pose === 'pik' ? 1 : 0, schrik = pose === 'schrik' ? 1 : 0;
  // poten (lang, donker); bij stappen wisselend
  if (!vlieg) { ctx.strokeStyle = B11.poot; ctx.lineWidth = 4; const sw = Math.sin(stap * 6.283) * 14;
    [[-6, sw], [8, -sw]].forEach(([hx, d]) => { ctx.beginPath(); ctx.moveTo(hx, -92); ctx.lineTo(hx + d * 0.5, -46); ctx.lineTo(hx + d, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(hx + d - 10, 0); ctx.lineTo(hx + d + 12, 0); ctx.stroke(); }); }
  else { ctx.strokeStyle = B11.poot; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(14, -96); ctx.lineTo(62, -90); ctx.stroke(); }
  // lijf
  const by = -112 - schrik * 6; ctx.beginPath(); ctx.ellipse(6, by, 46 * (1 + 0.05 * borst), 26 * (1 + 0.16 * borst), -0.12 + pik * 0.25, 0, 6.283); shape(ctx, B11.veer, B11.veerD, 2);
  ctx.beginPath(); ctx.ellipse(-6, by + 8, 30, 14, -0.1, 0, 6.283); ctx.fillStyle = '#B8A68C'; ctx.fill(); // lichte buik
  // staart
  ctx.beginPath(); ctx.moveTo(46, by - 6); ctx.lineTo(70, by - 2); ctx.lineTo(48, by + 10); ctx.closePath(); shape(ctx, '#2A2A2A', null);
  // vleugel(s)
  if (vlieg) { const f = Math.sin(t * 9) * 0.5 + 0.5; ctx.beginPath(); ctx.moveTo(-6, by - 10); ctx.quadraticCurveTo(10, by - 90 * f - 20, 40, by - 110 * f - 10); ctx.quadraticCurveTo(40, by - 40 * f, 24, by - 6); ctx.closePath(); shape(ctx, B11.veerD, '#3A3026', 2);
    ctx.strokeStyle = '#F2F2EE'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(4, by - 30 * f - 12); ctx.lineTo(30, by - 80 * f - 10); ctx.stroke(); }
  else { ctx.beginPath(); ctx.ellipse(16, by - 4 - schrik * 10, 36, 15 + schrik * 8, -0.15 - schrik * 0.5, 0, 6.283); shape(ctx, B11.veerD, '#3A3026', 1.5); }
  // nek en kop
  const nx = -34, ny = by - 14, kx = -50 - pik * 6, ky = by - 62 + pik * 70 - schrik * 10;
  ctx.strokeStyle = B11.nek; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.quadraticCurveTo(nx - 14, ny - 26 + pik * 30, kx, ky); ctx.stroke();
  circ(ctx, kx, ky, 13, B11.nek); const ka = -0.15 + pik * 1.25 - kop * 0.9; // snavel lang en recht, roze aan de basis
  ctx.save(); ctx.translate(kx, ky); ctx.rotate(Math.PI + ka); ctx.strokeStyle = '#E3A08A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(30, 0); ctx.stroke(); ctx.strokeStyle = '#2A2A2A'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(82, 2); ctx.stroke(); ctx.restore();
  circ(ctx, kx - 2 + kop * 4, ky - 4, 4.2, '#F2F2EE'); circ(ctx, kx - 3 + kop * 4, ky - 4, 2.8, '#121A26');
  ctx.restore(); const sx = s / 100; return { kop: [x + kijk * kx * sx, y + ky * sx], snavel: [x + kijk * (kx - 82 * Math.cos(-0.15 + pik * 1.25)) * sx, y + (ky + 70 * pik) * sx], staart: [x + kijk * 60 * sx, y + (by + 6) * sx] }; }
function b11_ei(ctx, x, y, s, a = 1, barst = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, s * 0.36, s * 0.5, 0, 0, 6.283); shape(ctx, '#8E9A6E', '#5E6A48', 2);
  for (let k = 0; k < 7; k++) circ(ctx, x + (hash(k) - 0.5) * s * 0.4, y + (hash(k + 9) - 0.5) * s * 0.6, s * 0.04, '#4A3A2A');
  if (barst > 0) { ctx.strokeStyle = '#2A2A2A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - s * 0.3, y - s * 0.05); for (let k = 1; k <= 6; k++) ctx.lineTo(x - s * 0.3 + k * s * 0.1, y - s * 0.05 + (k % 2 ? -1 : 1) * s * 0.06 * barst); ctx.stroke(); }
  ctx.restore(); }
function b11_kuiken(ctx, x, y, s, o = {}) { const { a = 1, kijk = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk * s / 100, s / 100); ctx.lineCap = 'round';
  // gruttokuiken (± 8–10 cm): bruingrijs gevlekt dons, lange grijze poten, vrij lange rechte snavel; lijkt op de ouder
  ctx.strokeStyle = '#6E7480'; ctx.lineWidth = 5; [[-4, 4], [10, -4]].forEach(([hx, d]) => { ctx.beginPath(); ctx.moveTo(hx, -50); ctx.lineTo(hx + d, -24); ctx.lineTo(hx + d * 0.6, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(hx + d * 0.6 - 9, 0); ctx.lineTo(hx + d * 0.6 + 9, 0); ctx.stroke(); });
  ctx.beginPath(); ctx.ellipse(6, -66, 30, 21, -0.1, 0, 6.283); shape(ctx, '#A08A6A', '#6A5A44', 2);
  circ(ctx, -18, -94, 14, '#A89272', '#6A5A44', 2); ctx.strokeStyle = '#A89272'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-8, -78); ctx.lineTo(-14, -88); ctx.stroke();
  for (let k = 0; k < 14; k++) circ(ctx, 6 + (hash(k * 3) - 0.5) * 48, -66 + (hash(k * 3 + 1) - 0.5) * 30, 2.6, '#4A3A2A');
  for (let k = 0; k < 4; k++) circ(ctx, -18 + (hash(k + 40) - 0.5) * 16, -98 + (hash(k + 50) - 0.5) * 8, 2, '#4A3A2A');
  ctx.strokeStyle = '#2A2A2A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, -92); ctx.lineTo(-62, -88); ctx.stroke();
  circ(ctx, -21, -98, 2.6, '#121A26'); ctx.restore(); }
function b11_hond(ctx, x, y, s, o = {}) { const { a = 1, kijk = 1, blaf = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk * s / 100, s / 100); ctx.lineCap = 'round';
  const bruin = '#B07A4A', d = '#7E5634'; ctx.strokeStyle = bruin; ctx.lineWidth = 14; [-40, -24, 30, 44].forEach(hx => { ctx.beginPath(); ctx.moveTo(hx, -50); ctx.lineTo(hx, 0); ctx.stroke(); });
  roundRect(ctx, -56, -90, 116, 48, 24); shape(ctx, bruin, d, 2); ctx.strokeStyle = bruin; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-56, -80); ctx.quadraticCurveTo(-80, -100, -76, -120); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(66, -104, 30, 24, 0.2, 0, 6.283); shape(ctx, bruin, d, 2); ctx.beginPath(); ctx.ellipse(94, -94 + blaf * 4, 18, 11 + blaf * 3, 0.15, 0, 6.283); shape(ctx, '#C9925E', d, 2); circ(ctx, 108, -98, 5, '#2A1A12');
  ctx.beginPath(); ctx.ellipse(54, -118, 10, 20, -0.4, 0, 6.283); shape(ctx, d, null); circ(ctx, 74, -112, 4.5, '#121A26');
  if (blaf > 0) { ctx.strokeStyle = '#2A1A12'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(86, -86); ctx.lineTo(110, -84 + blaf * 8); ctx.stroke(); }
  ctx.restore(); }
function b11_geluid(ctx, x, y, r, t, a = 1, kijk = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.paars; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const u = (t * 1.4 + k / 3) % 1; ctx.globalAlpha = a * (1 - u); ctx.beginPath(); ctx.arc(x, y, r * (0.3 + u), kijk > 0 ? -0.6 : Math.PI - 0.6, kijk > 0 ? 0.6 : Math.PI + 0.6); ctx.stroke(); } ctx.restore(); }
function b11_worm(ctx, x, y, s, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#C97A7A'; ctx.lineWidth = s * 0.12; ctx.lineCap = 'round'; ctx.beginPath();
  for (let k = 0; k <= 10; k++) { const u = k / 10; ctx.lineTo(x + u * s, y + Math.sin(u * 9 + t * 4) * s * 0.06); } ctx.stroke(); ctx.restore(); }
function b11_paddenstoel(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - s * 0.12, y - s * 0.55, s * 0.24, s * 0.55, s * 0.08); shape(ctx, '#EDE6D6', '#B8AE98', 2);
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.5); ctx.quadraticCurveTo(x, y - s * 1.15, x + s * 0.5, y - s * 0.5); ctx.closePath(); shape(ctx, C.oker, lerpKleur(C.oker, '#000000', 0.3), 2); ctx.restore(); }

// ---------- dingen ----------
function b11_robot(ctx, x, y, r, rot = 0, a = 1, bots = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.beginPath(); ctx.ellipse(0, r * 0.18, r, r * 0.34, 0, 0, 6.283); ctx.fillStyle = rgba('#000000', 0.25); ctx.fill(); // schaduw
  roundRect(ctx, -r, -r * 0.22, r * 2, r * 0.36, r * 0.16); shape(ctx, '#3A4050', '#20242E', 2);
  ctx.beginPath(); ctx.ellipse(0, -r * 0.22, r, r * 0.3, 0, 0, 6.283); shape(ctx, '#C9CED6', '#8A909C', 2);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -r * 0.22, r, r * 0.3, 0, 0, 6.283); ctx.clip(); ctx.beginPath(); ctx.ellipse(Math.cos(rot) * r * 0.55, -r * 0.22 + Math.sin(rot) * r * 0.1, r * 0.5, r * 0.16, 0, 0, 6.283); ctx.fillStyle = '#5A6070'; ctx.fill(); ctx.restore();
  circ(ctx, Math.cos(rot) * r * 0.8, -r * 0.22 + Math.sin(rot) * r * 0.2, r * 0.07, bots > 0 ? C.koraal : C.teal);
  ctx.restore(); }
function b11_kristal(ctx, x, y, s, u = 1, a = 1) { if (a <= 0.01 || u <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const S = s * u;
  [[0, 0, 1], [-0.45, 0.3, 0.6], [0.45, 0.35, 0.55], [0.1, -0.5, 0.5]].forEach(([dx, dy, k]) => { const w = S * 0.5 * k, cx = x + dx * S, cy = y + dy * S;
    ctx.beginPath(); ctx.moveTo(cx, cy - w); ctx.lineTo(cx + w, cy - w * 0.5); ctx.lineTo(cx + w, cy + w * 0.5); ctx.lineTo(cx, cy + w); ctx.lineTo(cx - w, cy + w * 0.5); ctx.lineTo(cx - w, cy - w * 0.5); ctx.closePath(); shape(ctx, rgba('#E8F0F6', 0.85), '#9FB4C6', 2);
    ctx.beginPath(); ctx.moveTo(cx, cy - w); ctx.lineTo(cx, cy + w); ctx.moveTo(cx - w, cy - w * 0.5); ctx.lineTo(cx + w, cy + w * 0.5); ctx.strokeStyle = rgba('#9FB4C6', 0.6); ctx.lineWidth = 1.2; ctx.stroke(); });
  ctx.restore(); }
// glas zout water met een potlood en draadje; kristal groeit aan het draadje (u)
function b11_glas(ctx, x, y, h, u = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const w = h * 0.62;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w * 0.42, y); ctx.lineTo(x + w * 0.42, y); ctx.lineTo(x + w / 2, y - h); ctx.fillStyle = rgba(C.teal, 0.08); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - w * 0.48, y - h * 0.8); ctx.lineTo(x - w * 0.42, y); ctx.lineTo(x + w * 0.42, y); ctx.lineTo(x + w * 0.48, y - h * 0.8); ctx.closePath(); ctx.fillStyle = rgba(C.teal, 0.28); ctx.fill();
  ctx.strokeStyle = rgba('#DDE6EE', 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w * 0.42, y); ctx.lineTo(x + w * 0.42, y); ctx.lineTo(x + w / 2, y - h); ctx.stroke();
  ctx.strokeStyle = '#E0B64A'; ctx.lineWidth = h * 0.05; ctx.beginPath(); ctx.moveTo(x - w * 0.7, y - h - h * 0.03); ctx.lineTo(x + w * 0.7, y - h - h * 0.03); ctx.stroke(); // potlood
  ctx.strokeStyle = '#EDE6D6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x, y - h * 0.35); ctx.stroke();
  b11_kristal(ctx, x, y - h * 0.33, h * 0.2, u); ctx.restore(); }
function b11_tafel(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = w * 0.55;
  roundRect(ctx, x - w / 2, y - h, w, w * 0.07, w * 0.02); shape(ctx, B11.hout, B11.houtD, 2);
  ctx.strokeStyle = rgba(B11.houtD, 0.7); ctx.lineWidth = 1.5; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - w * 0.45, y - h + w * (0.018 + k * 0.016)); ctx.bezierCurveTo(x - w * 0.1, y - h + w * (0.01 + k * 0.016), x + w * 0.1, y - h + w * (0.03 + k * 0.016), x + w * 0.45, y - h + w * (0.02 + k * 0.016)); ctx.stroke(); }
  [-0.42, 0.42].forEach(dx => { roundRect(ctx, x + dx * w - w * 0.03, y - h + w * 0.07, w * 0.06, h - w * 0.07, 3); shape(ctx, B11.hout, B11.houtD, 2); });
  ctx.restore(); }
function b11_steen(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.bezierCurveTo(x - s * 1.05, y - s * 0.7, x - s * 0.3, y - s * 0.95, x + s * 0.3, y - s * 0.8);
  ctx.bezierCurveTo(x + s * 0.95, y - s * 0.6, x + s * 1.05, y - s * 0.1, x + s, y); ctx.closePath(); shape(ctx, '#7E8590', '#565C66', 2);
  ctx.beginPath(); ctx.ellipse(x - s * 0.2, y - s * 0.55, s * 0.3, s * 0.1, -0.3, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.12); ctx.fill(); ctx.restore(); }
function b11_zakje(ctx, x, y, s, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.7); ctx.lineTo(s * 0.5, -s * 0.72); ctx.lineTo(s * 0.48, s * 0.7); ctx.lineTo(-s * 0.52, s * 0.68); ctx.closePath(); shape(ctx, '#E8DFC8', '#A89C80', 2);
  ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.7); for (let k = 0; k <= 10; k++) ctx.lineTo(-s * 0.5 + k * s * 0.1, -s * 0.7 - (k % 2) * s * 0.05); ctx.strokeStyle = '#A89C80'; ctx.lineWidth = 2; ctx.stroke();
  b11_plant(ctx, 0, s * 0.35, s * 0.75, { blad: 2 }); metaText(ctx, 'TUINKERS', 0, s * 0.58, '#5A4A30', 'center', Math.max(12, s * 0.13)); ctx.restore(); }
// schoteltje met nat watje en een paar zaadjes (zaadjes zijn op deze schaal stipjes: 2–3 mm)
function b11_schotel(ctx, x, y, w, kiem = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * 0.13, 0, 0, 6.283); shape(ctx, '#D8DEE4', '#9AA3B2', 2);
  ctx.beginPath(); ctx.ellipse(x, y - w * 0.02, w * 0.34, w * 0.07, 0, 0, 6.283); shape(ctx, '#F4F4F0', '#C9CED6', 1.5);
  for (let k = 0; k < 9; k++) { const sx = x + (hash(k * 3) - 0.5) * w * 0.5, sy = y - w * 0.02 + (hash(k * 3 + 1) - 0.5) * w * 0.08;
    if (kiem > 0.05) { ctx.strokeStyle = B11.stengel; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (hash(k) - 0.5) * 6, sy - w * 0.09 * kiem); ctx.stroke();
      ctx.fillStyle = B11.blad; ctx.beginPath(); ctx.ellipse(sx - 5 * kiem, sy - w * 0.09 * kiem, 6 * kiem, 3 * kiem, -0.4, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.ellipse(sx + 5 * kiem, sy - w * 0.09 * kiem, 6 * kiem, 3 * kiem, 0.4, 0, 6.283); ctx.fill(); }
    circ(ctx, sx, sy, 2.6, B11.zaad); }
  ctx.restore(); }
// keukenkast (Schema): kastdeur open, plank met spullen
function b11_kast(ctx, x, y, w, h, open = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 8); shape(ctx, '#2C3A52', '#4A5A74', 2); roundRect(ctx, x + 14, y + 14, w - 28, h - 28, 6); shape(ctx, '#141E30', null);
  ctx.fillStyle = '#4A5A74'; ctx.fillRect(x + 14, y + h * 0.5, w - 28, 8);
  // spullen: pot, pak
  roundRect(ctx, x + w * 0.12, y + h * 0.5 - h * 0.22, w * 0.16, h * 0.22, 6); shape(ctx, '#5B7FA8', '#41678A', 2);
  roundRect(ctx, x + w * 0.62, y + h * 0.5 - h * 0.17, w * 0.2, h * 0.17, 10); shape(ctx, '#8A6A4A', '#6A4E34', 2);
  roundRect(ctx, x + w * 0.2, y + h - 14 - h * 0.18, w * 0.25, h * 0.18, 6); shape(ctx, '#7A5A8A', '#5A4068', 2);
  // deur (zijkant, open)
  ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + w * 0.28 * open, y + h * 0.05); ctx.lineTo(x + w + w * 0.28 * open, y + h * 0.95); ctx.lineTo(x + w, y + h); ctx.closePath(); shape(ctx, '#3A4A66', '#4A5A74', 2);
  ctx.restore(); }
// gestileerd kampvuurtje (Schema, geen foto): blokken hout, vlammen, rookkrul, as
function b11_vuur(ctx, x, y, s, t, o = {}) { const { a = 1, groot = 1, rook = 0, as = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  if (as > 0) b11_laag(ctx, as, () => { ctx.beginPath(); ctx.ellipse(x, y + s * 0.04, s * 0.62, s * 0.1, 0, 0, 6.283); ctx.fillStyle = '#5A5E66'; ctx.fill(); for (let k = 0; k < 14; k++) circ(ctx, x + (hash(k) - 0.5) * s * 1.1, y + s * 0.03 + (hash(k + 3) - 0.5) * s * 0.1, s * 0.015, '#8A8E96'); });
  [[-0.35, 0.3], [0.35, -0.3]].forEach(([dx, r]) => { ctx.save(); ctx.translate(x + dx * s * 0.4, y - s * 0.05); ctx.rotate(r); roundRect(ctx, -s * 0.42, -s * 0.06, s * 0.84, s * 0.12, s * 0.06); shape(ctx, '#7E5634', '#5A3A22', 2); ctx.restore(); });
  const G = groot; const lagen = [[C.koraal, 1], [C.goud, 0.68], ['#F6E3A2', 0.36]];
  lagen.forEach(([col, k], li) => { const hgt = s * 0.95 * k * G, wd = s * 0.42 * k * (0.8 + 0.2 * G); ctx.beginPath(); ctx.moveTo(x - wd, y - s * 0.08);
    for (let j = 0; j <= 8; j++) { const u = j / 8, xx = x - wd + 2 * wd * u, tip = Math.sin(u * Math.PI) * (0.55 + 0.45 * Math.abs(Math.sin(j * 1.7 + t * (5 + li)))); ctx.lineTo(xx, y - s * 0.08 - hgt * tip); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); });
  if (rook > 0) b11_laag(ctx, rook, () => { ctx.strokeStyle = rgba(C.text2, 0.6); ctx.lineWidth = s * 0.05; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) { ctx.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, yy = y - s * 0.9 * G - u * s * 1.0, xx = x + k * s * 0.15 + Math.sin(u * 7 + t * 1.5 + k) * s * 0.12 * u; if (j) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.globalAlpha = rook * 0.7; ctx.stroke(); } });
  ctx.restore(); }

function b11_boom(ctx, x, y, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const st = h * 0.45; ctx.fillStyle = '#7E5634'; ctx.beginPath(); ctx.moveTo(x - h * 0.05, y); ctx.lineTo(x - h * 0.03, y - st); ctx.lineTo(x + h * 0.03, y - st); ctx.lineTo(x + h * 0.06, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7E5634'; [[-1, 0.42, 0.75], [1, 0.38, 0.7], [-1, 0.6, 0.9], [1, 0.58, 0.88], [0, 0.45, 0.98]].forEach(([d, b, e]) => { ctx.lineWidth = h * 0.02; ctx.beginPath(); ctx.moveTo(x, y - h * b); ctx.quadraticCurveTo(x + d * h * 0.1, y - h * (b + 0.1), x + d * h * 0.2, y - h * e); ctx.stroke(); });
  [[0, 0.78, 0.28], [-0.18, 0.66, 0.2], [0.18, 0.64, 0.2], [-0.1, 0.9, 0.18], [0.12, 0.88, 0.18]].forEach(([dx, dy, r], k) => { ctx.beginPath(); ctx.arc(x + dx * h, y - dy * h, r * h * 0.62, 0, 6.283); ctx.fillStyle = k % 2 ? '#4E8F55' : '#5FA86E'; ctx.fill(); });
  ctx.strokeStyle = rgba('#2F5E3A', 0.6); ctx.lineWidth = 1.5; for (let k = 0; k < 12; k++) { const an = hash(k) * 6.283, r = h * 0.12 * hash(k + 7); ctx.beginPath(); ctx.arc(x + Math.cos(an) * r, y - h * 0.78 + Math.sin(an) * r, h * 0.03, 0, 3); ctx.stroke(); }
  ctx.restore(); }
function b11_plank(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - w * 0.12, w, w * 0.12, 3); shape(ctx, B11.hout, B11.houtD, 2);
  ctx.strokeStyle = rgba(B11.houtD, 0.7); ctx.lineWidth = 1.2; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(x - w * 0.45, y - w * (0.04 + k * 0.04)); ctx.lineTo(x + w * 0.45, y - w * (0.03 + k * 0.04)); ctx.stroke(); } ctx.restore(); }
function b11_stam(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - w * 0.3, w, w * 0.3, w * 0.15); shape(ctx, '#7E5634', '#5A3A22', 2);
  ctx.beginPath(); ctx.ellipse(x + w / 2, y - w * 0.15, w * 0.08, w * 0.15, 0, 0, 6.283); shape(ctx, '#C9A06A', '#7E5634', 1.5); ctx.restore(); }
