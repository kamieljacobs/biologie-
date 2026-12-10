// Basis biologie 7.1 · Ecosysteem: biotisch en abiotisch — eigen tekeningen (v1.0, 11 dec 2026).
// Gebruikt de gedeelde blok-7-tekeningen uit teken_basis.js (poel, kikker, reiger, riet, kroos, waterkever, libel, alg, iconen); niets daarvan is gewijzigd.
// Eigen: hulpjes (laag, antwoordlabel, kaart, spreekballon), oever (Macro met mensen), schepnet, mug, zuurstof-icoon, plaatje (organisme in een rond kader),
// draad (teal of groen, met pijlpunt), maatstreepje, bos voor het raadsel (boom, stronk, bloem, struik; zonder zon of lichtvlekken).

function B71_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
const B71_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
function B71_antw(ctx, s, a = 1, x = 120) { if (B71_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, x, 150, a, C.groen, 40, 'left', 700); }
function B71_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }
function B71_fase(t, t0, t1, d = 0.4) { return clamp((t - t0) / d, 0, 1) * (1 - clamp((t - t1) / d, 0, 1)); }
// spreekballon met staart naar (tx, ty)
function B71_spreek(ctx, x, y, w, h, s, tx, ty, a = 1, px = 38) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 22); ctx.fill(); const bx = clamp(tx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 20, y + h - 2); ctx.lineTo(tx, ty); ctx.lineTo(bx + 20, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }
// maatstreepje: lijn van len px met de maat eronder (text(), zodat 'cm' klein blijft)
function B71_maat(ctx, x, y, len, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#C9D3DE'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - 9); ctx.lineTo(x, y + 9); ctx.moveTo(x + len, y - 9); ctx.lineTo(x + len, y + 9); ctx.stroke();
  text(ctx, s, x + len / 2, y + 40, fTekst(30, 600), '#C9D3DE', 'center'); ctx.restore(); }
// eigen kader (voor een dier op een andere schaal dan de rest van het beeld)
function B71_kader(ctx, x, y, w, h, a = 1, fn, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 18); ctx.fillStyle = '#1E3048'; ctx.fill();
  ctx.save(); roundRect(ctx, x, y, w, h, 18); ctx.clip(); fn && fn(); ctx.restore(); roundRect(ctx, x, y, w, h, 18); ctx.strokeStyle = rand; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
// rond plaatje met een organisme erin (Schema); rand groen = levend
function B71_plaat(ctx, x, y, r, a = 1, fn, rand = C.groen, lw = 3) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#22344E'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, 6.283); ctx.clip(); fn && fn(); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = rand; ctx.lineWidth = lw; ctx.stroke(); ctx.restore(); }
// zuurstof-icoon in de stijl van de abiotische iconen: teal stipjes (zuurstof, zoals blok 4/5) in een rond plaatje
function B71_zuurstofIcoon(ctx, x, y, s, o = {}) { return _b7icoonPlaat(ctx, x, y, s, o, (kl, r) => {
  const P = [[-0.32, -0.2, 0.17], [0.05, -0.38, 0.13], [0.34, -0.08, 0.16], [-0.1, 0.18, 0.15], [0.26, 0.34, 0.12], [-0.38, 0.38, 0.11]];
  P.forEach(([u, v, rr]) => { ctx.beginPath(); ctx.arc(x + u * r, y + v * r, rr * r, 0, 6.283); ctx.fillStyle = _b7mix(kl, B7.plaat, 0.35); ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = Math.max(2, r * 0.045); ctx.stroke(); }); }); }
// teal stipje (zuurstof)
function B71_o2(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = C.teal; ctx.fill(); ctx.strokeStyle = _b7l(C.teal, 0.4); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
// draad tussen twee punten (Schema), u = hoe ver getekend (0..1), pijlpunt bij het eind; kleur teal (niet-levend) of groen
function B71_draad(ctx, x1, y1, x2, y2, u, col = B7.abio, o = {}) { if (u <= 0.01) return; const { lw = 5, kop = true, marge = 0, a = 1, krom = 0 } = o;
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const sx = x1 + ux * marge, sy = y1 + uy * marge, ex = x2 - ux * marge, ey = y2 - uy * marge, mx = (sx + ex) / 2 - uy * krom, my = (sy + ey) / 2 + ux * krom;
  const P = []; for (let i = 0; i <= 30; i++) { const s = i / 30 * clamp(u, 0, 1); P.push([(1 - s) * (1 - s) * sx + 2 * (1 - s) * s * mx + s * s * ex, (1 - s) * (1 - s) * sy + 2 * (1 - s) * s * my + s * s * ey]); }
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  if (kop && u > 0.95) { const [px, py] = P[P.length - 1], [qx, qy] = P[P.length - 3]; const an = Math.atan2(py - qy, px - qx), k = lw * 3.6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - k * Math.cos(an - 0.45), py - k * Math.sin(an - 0.45)); ctx.lineTo(px - k * Math.cos(an + 0.45), py - k * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
// mug (insect, ± 6 mm lang) van opzij; s = px per cm
function B71_mug(ctx, x, y, s, o = {}) { const { a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const u = s * 0.1; // u = px per mm
  ctx.strokeStyle = '#5A4A3A'; ctx.lineWidth = Math.max(1.2, u * 0.12); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-u * 0.2 + i * u * 0.45, u * 0.3); ctx.lineTo(-u * 1.2 + i * u * 0.9, u * 2.8); ctx.lineTo(-u * 1.5 + i * u * 1.1, u * 3.4); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(-u * 1.9, u * 0.2, u * 2.1, u * 0.45, -0.12, 0, 6.283); ctx.fillStyle = '#7A6A52'; ctx.fill(); // achterlijf
  ctx.beginPath(); ctx.ellipse(0, 0, u * 0.75, u * 0.6, 0, 0, 6.283); ctx.fillStyle = '#6A5A44'; ctx.fill(); // borststuk
  ctx.beginPath(); ctx.arc(u * 0.9, -u * 0.1, u * 0.42, 0, 6.283); ctx.fillStyle = '#4A3E30'; ctx.fill(); // kop
  ctx.beginPath(); ctx.moveTo(u * 1.2, 0); ctx.lineTo(u * 2.4, u * 0.6); ctx.stroke(); // steeksnuit
  const fl = 0.25 * Math.sin(t * 40); ctx.beginPath(); ctx.ellipse(-u * 1.2, -u * 0.9, u * 1.7, u * 0.4, -0.35 + fl, 0, 6.283); ctx.fillStyle = 'rgba(210,225,235,0.55)'; ctx.fill(); ctx.strokeStyle = 'rgba(210,225,235,0.9)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore(); }
// lelieblad (drijfblad) van opzij-schuin
function B71_lelieblad(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * 0.11, 0, 0.12, 6.16); ctx.lineTo(x, y); ctx.closePath(); ctx.fillStyle = B7.plant; ctx.fill();
  ctx.strokeStyle = B7.plantD; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
// schepnet (± 1,5 m steel, ring ± 30 cm): van de hand (hx, hy) naar het punt (nx, ny) in het water
function B71_schepnet(ctx, hx, hy, nx, ny, k) { ctx.save(); ctx.strokeStyle = '#B08A5A'; ctx.lineWidth = Math.max(4, 3 * k); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(nx, ny); ctx.stroke();
  const an = Math.atan2(ny - hy, nx - hx), rr = 15 * k; const cx = nx + Math.cos(an) * rr, cy = ny + Math.sin(an) * rr;
  ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.35, an, 0, 6.283); ctx.strokeStyle = '#8A8F96'; ctx.lineWidth = Math.max(3, 1.5 * k); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr); ctx.quadraticCurveTo(cx + Math.cos(an) * rr * 0.4 - Math.sin(an) * rr * 1.2, cy + Math.sin(an) * rr * 0.4 + Math.cos(an) * rr * 1.2, cx - Math.cos(an) * rr, cy - Math.sin(an) * rr);
  ctx.fillStyle = 'rgba(220,226,232,0.35)'; ctx.fill(); ctx.restore(); }

// Macro: oever links, water rechts (zijaanzicht van de rand van de poel). k = px per cm. Geeft {grond (y), water (y), rand (x)}.
// zomer: riet en kroos; winter: ijs op het water, strokleurig riet, wit laagje op de oever.
function B71_oever(ctx, o = {}) { const { k = 2.5, winter = false, t = 0, rand = 860, grond = 790 } = o; const yW = grond + 18;
  ctx.save(); ctx.fillStyle = winter ? '#31435E' : '#2C4466'; ctx.fillRect(0, 0, W, grond); // lucht (vlak)
  // achterste oever (ver weg, klein)
  ctx.fillStyle = winter ? '#5A6052' : B7.grasD; ctx.fillRect(rand, grond - 70, W - rand, 70);
  for (let i = 0; i < 9; i++) riet(ctx, rand + 80 + i * 120 + hash(i) * 40, grond - 66, 0.9, { n: 3, t: t + i, seizoen: winter ? 'winter' : 'zomer', h: 175 });
  // water
  ctx.fillStyle = B7.water; ctx.fillRect(rand - 30, yW - 6, W - rand + 30, 880 - yW + 6);
  if (winter) { ctx.fillStyle = B7.ijs; ctx.fillRect(rand - 30, yW - 10, W - rand + 30, 22); ctx.fillStyle = B7.ijsR; ctx.fillRect(rand - 30, yW - 12, W - rand + 30, 4); }
  else { ctx.strokeStyle = B7.waterL; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const xx = rand + 60 + i * 170 + 20 * Math.sin(t * 0.6 + i); ctx.beginPath(); ctx.moveTo(xx, yW + 22 + i % 3 * 14); ctx.lineTo(xx + 70, yW + 22 + i % 3 * 14); ctx.stroke(); }
    kroos(ctx, rand + 520, yW - 4, k * 2.2, { w: 360, dicht: 0.85, seed: 4 }); kroos(ctx, rand + 860, yW - 4, k * 2.2, { w: 220, dicht: 0.8, seed: 7 }); }
  // voorste oever (grond met gras)
  ctx.beginPath(); ctx.moveTo(0, grond); ctx.lineTo(rand - 40, grond); ctx.quadraticCurveTo(rand, grond + 6, rand + 10, yW + 40); ctx.lineTo(rand + 10, 880); ctx.lineTo(0, 880); ctx.closePath(); ctx.fillStyle = B7.grond; ctx.fill();
  ctx.fillStyle = winter ? '#5A6052' : B7.gras; ctx.fillRect(0, grond - 4, rand - 40, 10); if (winter) { ctx.fillStyle = '#DCE4EA'; ctx.fillRect(0, grond - 7, rand - 40, 4); }
  // riet aan de rand van het water (echte maat: 1,8 m)
  riet(ctx, rand + 20, yW, k, { n: 5, breed: 60 * k * 0.5, t, seizoen: winter ? 'winter' : 'zomer', h: 180 });
  ctx.restore(); return { grond, water: yW, rand }; }

// Raadsel: een stuk bos. o.kap 0..1: 0 = hoge bomen, kale bosgrond; 1 = veel stronken, bloemen en struikjes. Geen zon, geen lichtvlekken.
function B71_bos(ctx, x, y, w, h, o = {}) { const { kap = 0, bloei = kap, a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 14); ctx.clip(); ctx.fillStyle = '#2C4466'; ctx.fillRect(x, y, w, h); const yg = y + h * 0.82;
  ctx.fillStyle = '#4A3A28'; ctx.fillRect(x, yg, w, h - (yg - y)); // bosgrond
  const N = 7; for (let i = 0; i < N; i++) { const bx = x + w * (0.08 + i * 0.84 / (N - 1)), weg = i % 3 !== 1; // twee van de drie bomen worden gekapt
    if (weg && kap > 0.5) B71_stronk(ctx, bx, yg, 26); else B71_boom(ctx, bx, yg, h * 0.78, i); }
  // bosgrond: kaal (bruin blad) of vol bloemen en struikjes
  for (let i = 0; i < 26; i++) { const bx = x + 20 + hash(i * 3 + 1) * (w - 40), by = yg + 6 + hash(i * 3 + 2) * (h - (yg - y) - 14);
    if (bloei > 0.5) { if (i % 3 === 0) B71_struik(ctx, bx, by + 4, 26 + hash(i) * 14); else B71_bloem(ctx, bx, by + 4, 14 + hash(i * 5) * 8, i, t); }
    else { ctx.fillStyle = '#6A5236'; ctx.beginPath(); ctx.ellipse(bx, by, 7, 3, hash(i) * 3, 0, 6.283); ctx.fill(); } }
  ctx.restore(); roundRect(ctx, x, y, w, h, 14); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
function B71_boom(ctx, x, yb, hb, seed = 0) { ctx.save(); const sw = hb * 0.045; ctx.fillStyle = '#5E4632'; ctx.beginPath(); ctx.moveTo(x - sw, yb); ctx.lineTo(x - sw * 0.6, yb - hb * 0.62); ctx.lineTo(x + sw * 0.6, yb - hb * 0.62); ctx.lineTo(x + sw, yb); ctx.closePath(); ctx.fill();
  const kl = ['#3F6E4C', '#467A52', '#3A6446'][seed % 3]; const cy = yb - hb * 0.72; // brede kroon van een loofboom
  [[0, 0, 0.26, 0.2], [-0.16, 0.06, 0.18, 0.15], [0.16, 0.05, 0.19, 0.15], [-0.05, -0.12, 0.2, 0.15], [0.08, 0.13, 0.17, 0.12]].forEach(([u, v, rx, ry]) => { ctx.beginPath(); ctx.ellipse(x + u * hb, cy + v * hb, rx * hb, ry * hb, 0, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); });
  ctx.restore(); }
function B71_stronk(ctx, x, yb, r) { ctx.save(); ctx.fillStyle = '#5E4632'; ctx.fillRect(x - r, yb - r * 0.9, 2 * r, r * 0.9); ctx.beginPath(); ctx.ellipse(x, yb - r * 0.9, r, r * 0.32, 0, 0, 6.283); ctx.fillStyle = '#C9A877'; ctx.fill();
  ctx.strokeStyle = '#9A7A52'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, yb - r * 0.9, r * 0.55, r * 0.17, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }
function B71_bloem(ctx, x, yb, h, seed = 0, t = 0) { ctx.save(); ctx.strokeStyle = '#4E7A52'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x + Math.sin(t + seed) * 2, yb - h); ctx.stroke();
  const kl = ['#E8C24A', '#F2F2EE', '#D97A9A', '#8FB0E0'][seed % 4]; for (let i = 0; i < 5; i++) { const an = i / 5 * 6.283; ctx.beginPath(); ctx.arc(x + Math.cos(an) * h * 0.18, yb - h + Math.sin(an) * h * 0.18, h * 0.14, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); }
  ctx.beginPath(); ctx.arc(x, yb - h, h * 0.1, 0, 6.283); ctx.fillStyle = '#C9A35C'; ctx.fill(); ctx.restore(); }
function B71_struik(ctx, x, yb, r) { ctx.save(); [[-0.5, 0.75], [0.5, 0.75], [0, 1]].forEach(([u, s]) => { ctx.beginPath(); ctx.arc(x + u * r, yb - r * 0.55 * s, r * 0.62 * s, 0, 6.283); ctx.fillStyle = '#4E8A5A'; ctx.fill(); }); ctx.restore(); }

// bovenaanzicht van de poel voor populatie/levensgemeenschap (Schema). Dieren vergroot (niet op schaal), elk op een vaste plek.
const B71_POP = { kikker: [[560, 420], [760, 560], [980, 470], [1180, 600], [1400, 470], [1300, 380], [700, 650], [1520, 600]],
  kever: [[640, 520], [1080, 380], [1250, 520], [880, 640], [1440, 680]],
  libel: [[860, 330], [1560, 360]] };
function B71_poelBoven(ctx, o = {}) { const { t = 0 } = o; ctx.save();
  ctx.beginPath(); ctx.ellipse(1040, 510, 640, 270, 0, 0, 6.283); ctx.fillStyle = B7.grasD; ctx.fill();
  ctx.beginPath(); ctx.ellipse(1040, 510, 590, 230, 0, 0, 6.283); ctx.fillStyle = B7.water; ctx.fill(); ctx.strokeStyle = B7.modderL; ctx.lineWidth = 6; ctx.stroke();
  kroos(ctx, 900, 400, 14, { w: 180, aanzicht: 'boven', dicht: 0.8, seed: 3 }); kroos(ctx, 1260, 640, 14, { w: 160, aanzicht: 'boven', dicht: 0.8, seed: 5 });
  ctx.restore(); }
// riet rond de poel (bovenaanzicht: pollen als groene sterretjes)
function B71_rietBoven(ctx, x, y, r, kl = B7.riet) { ctx.save(); ctx.strokeStyle = kl; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const an = i / 9 * 6.283 + hash(i + x) * 0.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); ctx.stroke(); } ctx.restore(); }
const B71_RIET = [[470, 330], [520, 650], [1560, 300], [1640, 520], [1090, 260], [1180, 770]];

// klembord (± 23 × 32 cm) in de hand; k = px per cm
function B71_klembord(ctx, hx, hy, k) { ctx.save(); const w = 23 * k, h = 32 * k, x = hx - w * 0.2, y = hy - h * 0.7;
  roundRect(ctx, x, y, w, h, 4); ctx.fillStyle = '#B08A5A'; ctx.fill(); ctx.fillStyle = '#F2F2EE'; ctx.fillRect(x + 5, y + 10, w - 10, h - 15);
  ctx.fillStyle = '#8A8F96'; ctx.fillRect(x + w * 0.3, y - 3, w * 0.4, 9); ctx.strokeStyle = '#9AA3B2'; ctx.lineWidth = 1.5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 10, y + 22 + i * 12); ctx.lineTo(x + w - 12, y + 22 + i * 12); ctx.stroke(); } ctx.restore(); }
// winteroutfits voor s17, alleen in deze film: docent in winterjas, iedereen een muts (CAST wordt niet aangepast, er komt alleen een extra garderobe-item bij)
function B71_winterCast() { if (typeof CAST === 'undefined') return; const zet = (id, basis, extra) => { const P = CAST[id]; if (!P) return; P.garderobe = P.garderobe || {}; if (P.garderobe.b71winter) return;
    P.garderobe.b71winter = Object.assign({}, basis, extra, { accessoire: (P.accessoire || []).filter(a => a !== 'muts').concat(['muts']) }); };
  zet('noor', (CAST.noor.garderobe || {}).winter || {}, { mutsKleur: '#C9503C' });
  zet('bilal', (CAST.bilal.garderobe || {}).winter || {}, { mutsKleur: '#2B3F66' });
  zet('visser', {}, { top: 'jas', topKleur: '#6B4E3A', topAccent: '#584030', sjaal: '#4F8F6A', mutsKleur: '#4F8F6A' }); }
