// Basis biologie 2.3 · Hoe klein? Microscoop en schaal — eigen tekeningen (10 dec 2026)
// Kleuren: goud = focus en rekenstappen, teal = beeldveld, koraal = let op/fout. Cellen: dierlijkeCel/bacterieCel uit teken_basis.js.
// Schaalreeks op ECHTE onderlinge schaal: B23_PX = beeldpunten per micrometer (haar 70, wangcel 60, rode bloedcel 8, bacterie 2 µm).

const B23_PX = 6;
const B23 = { lijn: '#AFC0D0', vlak: '#2A3A58', liniaal: '#D9CFA8', liniaalD: '#B8AC84', inkt: '#2A2418', haar: '#5A3A24', haarL: '#8A6040', bloed: '#C2453E', veld: '#121A26' };

function B23_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B23_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
function B23_antw(ctx, s, a = 1) { regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
function B23_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// ---------- liniaal (lichte houten/plastic liniaal, mm-streepjes) ----------
// mm-waarde m ligt op x = cx + (m - mc) * ppm. Tekent alleen het zichtbare stuk tussen x0 en x1.
function B23_liniaal(ctx, cx, mc, ppm, y, h, o = {}) { const { a = 1, x0 = 0, x1 = W, cijfers = true } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x0, y - 4, x1 - x0, h + 8); ctx.clip();
  ctx.fillStyle = B23.liniaal; ctx.fillRect(x0, y, x1 - x0, h); ctx.fillStyle = B23.liniaalD; ctx.fillRect(x0, y + h - 6, x1 - x0, 6);
  const mA = Math.floor(mc + (x0 - cx) / ppm) - 1, mB = Math.ceil(mc + (x1 - cx) / ppm) + 1;
  ctx.strokeStyle = B23.inkt; ctx.lineCap = 'butt';
  if (ppm > 3) for (let m = mA; m <= mB; m++) { const x = cx + (m - mc) * ppm; const lang = m % 10 === 0 ? 0.5 : m % 5 === 0 ? 0.34 : 0.22;
    ctx.lineWidth = Math.min(6, Math.max(1.5, ppm * 0.03)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h * lang); ctx.stroke();
    if (cijfers && m % 10 === 0 && ppm < 120) text(ctx, String(m / 10), x, y + h * 0.5 + 34, fTekst(30, 700), B23.inkt, 'center'); }
  ctx.restore(); }

// ---------- haar ----------
function B23_haarDoorsnede(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); shape(ctx, B23.haar, lighten(B23.haar, 0.35), 2);
  ctx.beginPath(); ctx.arc(x, y, r * 0.9, 0, 6.283); ctx.strokeStyle = rgba('#C9A688', 0.55); ctx.lineWidth = Math.max(1.5, r * 0.03); ctx.stroke(); // schubbenlaag
  for (let i = 0; i < 26; i++) { const an = hash(i * 5 + 2) * 6.283, d = Math.sqrt(hash(i * 5 + 3)) * r * 0.78; ctx.fillStyle = rgba('#3A2416', 0.55); ctx.beginPath(); ctx.ellipse(x + Math.cos(an) * d, y + Math.sin(an) * d, r * 0.05, r * 0.025, an, 0, 6.283); ctx.fill(); }
  ctx.beginPath(); ctx.arc(x + r * 0.04, y - r * 0.03, r * 0.16, 0, 6.283); shape(ctx, '#3A2A20', null); // merg
  ctx.restore(); }
// haar als lange, licht golvende draad (zijaanzicht); dikte in px
function B23_haarDraad(ctx, pts, dikte, a = 1, u = 1) { if (a <= 0.01 || u <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const n = Math.max(2, Math.round(pts.length * clamp(u, 0, 1)));
  ctx.beginPath(); for (let i = 0; i < n; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba('#E8DCC0', 0.5); ctx.lineWidth = dikte + 3; ctx.stroke(); ctx.strokeStyle = B23.haar; ctx.lineWidth = dikte; ctx.stroke(); ctx.strokeStyle = rgba('#C9A688', 0.35); ctx.lineWidth = Math.max(1, dikte * 0.25); ctx.stroke(); ctx.restore(); }
function B23_golf(x0, y0, x1, y1, amp, n = 60, fase = 0) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * 7 + fase) * amp]); } return P; }

// ---------- rode bloedcel (uit bibliotheek/lib_bio.js, met eigen kleur) ----------
function rodeBloedcel(ctx, x, y, r, an = 0, kant = 0, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an);
  const ry = r * lerp(1, 0.32, kant);
  ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, 6.283); shape(ctx, B23.bloed, lighten(B23.bloed, 0.25), 1);
  if (kant < 0.8) { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, ry * 0.45, 0, 0, 6.283); ctx.fillStyle = rgba('#7A1E1E', 0.35 * (1 - kant)); ctx.fill(); }
  else { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.3, ry * 0.45, 0, 0, 6.283); ctx.fillStyle = rgba('#7A1E1E', 0.4); ctx.fill(); }
  ctx.restore();
}

// ---------- wangcel = de reekscel (dierlijkeCel), zonder mitochondriën (lichtmicroscoop) ----------
function B23_wangcel(ctx, x, y, d, a = 1, seed = 4, t = 0) { return dierlijkeCel(ctx, x, y, d / 2, d / 2 * 0.86, { a, t, toonMito: false, seed }); }

// ---------- beeldveld van de microscoop (rond, Micro binnenin) ----------
function B23_veld(ctx, x, y, r, a = 1, inhoud = null, rand = C.teal) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = B23.veld; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, 6.283); ctx.clip(); if (inhoud) inhoud(); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = rand; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }

// wangcellen in een preparaat (vaste plekken in preparaat-µm rond (0,0)); s = px per µm in het beeld
const B23_PREP = (() => { const L = []; let i = 0; for (let gy = -5; gy <= 5; gy++) for (let gx = -5; gx <= 5; gx++) { i++; const jx = (hash(i * 3) - 0.5) * 40, jy = (hash(i * 3 + 1) - 0.5) * 40; if (hash(i * 3 + 2) < 0.18) continue; L.push([gx * 74 + jx + (gy % 2) * 30, gy * 70 + jy, 52 + hash(i * 7) * 18, i]); } return L; })();
function B23_preparaat(ctx, cx, cy, s, t = 0, a = 1, mx = 0, my = 0) { // mx,my = preparaatpunt dat in het midden staat
  for (const [px, py, d, i] of B23_PREP) { const x = cx + (px - mx) * s, y = cy + (py - my) * s; if (Math.abs(x - cx) > 900 || Math.abs(y - cy) > 900) continue; B23_wangcel(ctx, x, y, d * s, a, (i % 7) + 1, t); } }

// ---------- vroege microscoop uit Delft (zijaanzicht: plaatje met één lensje en een pen) ----------
function B23_delftMicroscoop(ctx, x, y, s = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const kop = '#C9A35C', kopL = '#E0C27A', kopD = '#8A6A30'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // lange stelschroef achter het plaatje (rechts) met een blokje en de pen met het monster vóór het lensje
  ctx.strokeStyle = kopD; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(78, 190); ctx.lineTo(78, -40); ctx.stroke();
  ctx.strokeStyle = kopL; ctx.lineWidth = 2; for (let yy = 180; yy > -36; yy -= 10) { ctx.beginPath(); ctx.moveTo(72, yy); ctx.lineTo(84, yy - 5); ctx.stroke(); }
  // plaatje met het lensje (vooraanzicht)
  ctx.beginPath(); ctx.moveTo(-55, -150); ctx.lineTo(55, -150); ctx.quadraticCurveTo(62, -150, 62, -140); ctx.lineTo(62, 140); ctx.quadraticCurveTo(62, 160, 40, 160); ctx.lineTo(-40, 160); ctx.quadraticCurveTo(-62, 160, -62, 140); ctx.lineTo(-62, -140); ctx.quadraticCurveTo(-62, -150, -55, -150); ctx.closePath(); shape(ctx, rgba(kop, 0.9), kopL, 3);
  ctx.fillStyle = kopD; for (const [dx, dy] of [[-38, -128], [38, -128], [-38, 128], [38, 128]]) { ctx.beginPath(); ctx.arc(dx, dy, 6, 0, 6.283); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, -70, 16, 0, 6.283); shape(ctx, '#1A2740', kopL, 3); ctx.beginPath(); ctx.arc(0, -70, 8, 0, 6.283); shape(ctx, '#BFD8E8', '#F2F2EE', 1.5); // het lensje
  // blokje bovenop de schroef en de pen naar het lensje
  roundRect(ctx, 56, -58, 50, 28, 6); shape(ctx, kop, kopL, 2.5);
  ctx.strokeStyle = '#D8DEE4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(70, -44); ctx.lineTo(20, -66); ctx.stroke(); ctx.beginPath(); ctx.arc(18, -67, 5, 0, 6.283); ctx.fillStyle = '#D8DEE4'; ctx.fill();
  // handgreepschroef onderaan
  ctx.strokeStyle = kopD; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(78, 190); ctx.lineTo(78, 232); ctx.stroke(); roundRect(ctx, 50, 232, 56, 22, 8); shape(ctx, kop, kopL, 2.5);
  ctx.restore(); }

// ---------- digibord (beeld van de microscoopcamera) ----------
function B23_scherm(ctx, x, y, w, h, a = 1, inhoud = null) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 18); shape(ctx, '#10161F', B23.lijn, 3);
  ctx.save(); roundRect(ctx, x + 16, y + 16, w - 32, h - 32, 8); ctx.clip(); ctx.fillStyle = B23.veld; ctx.fillRect(x, y, w, h); if (inhoud) inhoud(); ctx.restore();
  // digibord aan de muur (geen voet): ± 2 m breed naast de docent van 1,70 m
  ctx.restore(); }

// maatlat (gouden meetstreep met eindjes) van x1 naar x2 op hoogte y
function B23_maat(ctx, x1, x2, y, s, a = 1, col = C.goud, px = 28, onder = false) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.moveTo(x1, y - 12); ctx.lineTo(x1, y + 12); ctx.moveTo(x2, y - 12); ctx.lineTo(x2, y + 12); ctx.stroke();
  if (s) metaText(ctx, s, (x1 + x2) / 2, onder ? y + 44 : y - 20, col, 'center', px); ctx.restore(); }

// schaalbalk (meta) linksonder: balk van w px met tekst
function B23_schaalbalk(ctx, w, s, a = 1, x = 120, y = 830) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.text2; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 10); ctx.moveTo(x + w, y - 10); ctx.lineTo(x + w, y + 10); ctx.stroke();
  metaText(ctx, s, x + w + 20, y + 10, C.text2, 'left', 28); ctx.restore(); }

// de millimeter als brede balk, met onderverdeling in 10 / 100 / 1000 (f10, f100, f1000 = 0..1)
function B23_mmBalk(ctx, x, y, w, h, f10 = 0, f100 = 0, f1000 = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 6); shape(ctx, B23.liniaal, B23.liniaalD, 2);
  ctx.strokeStyle = B23.inkt; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y + h); ctx.moveTo(x + w, y - 30); ctx.lineTo(x + w, y + h); ctx.stroke();
  const streep = (n, f, lang, lw) => { if (f <= 0.01) return; ctx.save(); ctx.globalAlpha *= f; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 1; i < n; i++) { const xx = x + w * i / n; ctx.moveTo(xx, y + h); ctx.lineTo(xx, y + h - h * lang); } ctx.stroke(); ctx.restore(); };
  streep(1000, f1000, 0.16, 0.8); streep(100, f100, 0.34, 1.6); streep(10, f10, 0.62, 3.5);
  ctx.restore(); }
