// ===== Basis biologie 4.2 Verbranding in je cellen — eigen tekeningen (10 dec 2026) =====
// Trappenhuis (schaal 110 px/m: de leerling 1,65 m), adem-wolkjes, lichaam met organen (personages/lib_anatomie.js, meegebouwd),
// spiervezel met mitochondriën op schaal (± 80 µm dik, mitochondrium ± 1,5 µm), kampvuur, boom en blad, plantencel met kleine
// mitochondriën, glazen bak met kamerplant en CO2-meter, vetdruppel. Stofsymbolen en de strook komen uit engine/teken_basis.js.

const B42 = { muur: '#22314D', muurL: '#2C3D5E', vloer: '#33415C', trede: '#AFC0D0', leuning: '#8FA0B5', raam: '#3B5A86', lucht: '#7FA8D8',
  vezel: '#4A3236', vezelR: '#B07A80', vet: '#EDCF5A', vetR: '#C9A93A', stam: '#7A5A3E', kruin: '#4F8F5A', kruinL: '#6FAE74', glas: '#BFD8EE', aarde: '#5A4030', pot: '#B8684A' };
var BODY = { cx: 700, yb: 870, h: 800 };
function dot(ctx, x, y, r, c) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = c; ctx.fill(); } // nodig voor lib_anatomie.js
function B42_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); } // Micro zonder korrel (BEELDAFSPRAKEN)
function B42_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// ---------- trappenhuis (zijaanzicht, doorsnede) ----------
// 110 px per meter; verdiepingen 3 m (330 px), elke verdieping twee trappen met een tussenbordes op 1,5 m.
const B42_M = 110;
const B42_TRAP = (() => { const y0 = 860, L = [[560, 1060]], r = [];
  // trap i: van (xa, ya) naar (xb, yb); afwisselend naar rechts en naar links
  for (let i = 0; i < 4; i++) { const ya = y0 - i * 165, yb = ya - 165; const naarR = i % 2 === 0; r.push({ xa: naarR ? 560 : 1060, ya, xb: naarR ? 1060 : 560, yb }); }
  return r; })();
function B42_trappenhuis(ctx, o = {}) { const { raam = 1 } = o;
  ctx.fillStyle = B42.muur; ctx.fillRect(300, 120, 1000, 760);
  ctx.strokeStyle = rgba(C.line, 0.35); ctx.lineWidth = 2; ctx.strokeRect(300, 120, 1000, 760);
  // vloeren: begane grond, eerste en tweede verdieping (links), bordessen (rechts)
  ctx.fillStyle = B42.vloer; ctx.fillRect(300, 860, 1000, 20); ctx.fillRect(300, 530, 260, 16); ctx.fillRect(300, 200, 260, 16);
  ctx.fillRect(1060, 695, 240, 14); ctx.fillRect(1060, 365, 240, 14);
  B42_TRAP.forEach((f, i) => { const n = 10, dx = (f.xb - f.xa) / n, dy = (f.yb - f.ya) / n;
    ctx.beginPath(); ctx.moveTo(f.xa, f.ya); for (let k = 0; k < n; k++) { ctx.lineTo(f.xa + dx * k, f.ya + dy * (k + 1)); ctx.lineTo(f.xa + dx * (k + 1), f.ya + dy * (k + 1)); }
    ctx.strokeStyle = B42.trede; ctx.lineWidth = 3; ctx.stroke();
    // leuning 0,9 m boven de treden
    ctx.strokeStyle = B42.leuning; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(f.xa, f.ya - 99); ctx.lineTo(f.xb, f.yb - 99); ctx.stroke(); });
  // raam op de tweede verdieping (open)
  if (raam > 0) B42_raam(ctx, 330, 250, 150, 190, raam);
  metaText(ctx, '± 6 M', 1340, 540, C.text2, 'left', 24); ctx.strokeStyle = rgba(C.text2, 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1325, 200); ctx.lineTo(1325, 860); ctx.moveTo(1315, 200); ctx.lineTo(1335, 200); ctx.moveTo(1315, 860); ctx.lineTo(1335, 860); ctx.stroke(); }
// positie op de trappen bij voortgang u (0..1) over de trappen van/tot index
function B42_trapPos(u, i0 = 2, i1 = 3) { const n = i1 - i0 + 1, k = Math.min(n - 1, Math.floor(u * n)), f = B42_TRAP[i0 + k], v = clamp(u * n - k, 0, 1);
  return { x: lerp(f.xa, f.xb, v), y: lerp(f.ya, f.yb, v), kijk: f.xb > f.xa ? 1 : -1 }; }
function B42_raam(ctx, x, y, w, h, open = 1, nacht = 0) { ctx.save();
  ctx.fillStyle = nacht > 0.5 ? '#101A2E' : B42.lucht; ctx.fillRect(x, y, w, h);
  if (nacht <= 0.5) { ctx.fillStyle = rgba('#FFFFFF', 0.5); ctx.beginPath(); ctx.ellipse(x + w * 0.35, y + h * 0.3, w * 0.22, h * 0.06, 0, 0, 6.283); ctx.fill(); }
  ctx.strokeStyle = '#D8E0EA'; ctx.lineWidth = 6; ctx.strokeRect(x, y, w, h);
  // het open raam: de vleugel staat schuin naar binnen open (lichter vlak links)
  if (open > 0) { ctx.globalAlpha *= open; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.42, y + h * 0.08); ctx.lineTo(x + w * 0.42, y + h * 0.92); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fillStyle = rgba('#D8E8F6', 0.35); ctx.fill(); ctx.strokeStyle = '#D8E0EA'; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore(); }

// ---------- adem: wolkjes uit de mond ----------
// rate = wolkjes per seconde, size = straal in px, dir = -1/1 (kant waar het wolkje heen gaat)
function B42_adem(ctx, x, y, t, rate = 1, size = 14, dir = 1, a = 1, kleur = '#F2F2EE') { if (a <= 0.01) return;
  for (let k = 0; k < 3; k++) { const p = (t * rate + k / 3) % 1; if (p > 0.85) continue; const al = a * Math.sin(p / 0.85 * Math.PI) * 0.75; const px = x + dir * (10 + p * size * 4), py = y - p * size * 1.2, r = size * (0.5 + p * 0.9);
    ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = kleur; ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.arc(px + dir * r * 0.8, py - r * 0.3, r * 0.75, 0, 6.283); ctx.arc(px + dir * r * 0.3, py + r * 0.45, r * 0.6, 0, 6.283); ctx.fill(); ctx.restore(); } }

// ---------- lichaam (lib_anatomie) ----------
function B42_body(cx, yb, h) { BODY = { cx, yb, h }; }
function B42_pad(pts) { return anDense(pts, 80); } // punten in px langs een vloeiend pad
const B42_PAD = { // in hoofd-eenheden (AP); s = -1 rechterbeen (links in beeld), 1 linkerbeen
  o2In: s => [[0.0, 0.82], [0.0, 1.1], [0.0, 1.6], [s * 0.1, 1.85], [s * 0.38, 2.05]],
  o2Been: s => [[0.38 * -s, 2.05], [0.09, 2.15], [0.06, 2.4], [0.05, 2.9], [0.04, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.42, 4.35]],
  co2Uit: s => [[s * 0.42, 4.45], [s * 0.3, 4.2], [s * 0.27, 4.0], [s * 0.15, 3.72], [0.0, 3.4], [-0.02, 3.38], [-0.05, 2.9], [-0.04, 2.3], [0.04, 2.15], [s * 0.36, 2.0], [s * 0.1, 1.8], [0.0, 1.5], [0.0, 1.05], [0.0, 0.84]]
};
function B42_langs(ctx, P, n, t, speed, teken, a = 1, off = 0) { if (a <= 0.01) return; for (let i = 0; i < n; i++) { const u = ((t * speed + i / n + off) % 1 + 1) % 1; const [x, y] = anAlong(P, u); ctx.save(); ctx.globalAlpha *= a * Math.min(1, u * 8, (1 - u) * 8); teken(x, y, i); ctx.restore(); } }
// cellen in het lichaam: stipjes binnen de omtrek (niet in de vaten: die worden erover getekend)
const _b42Cel = {};
function B42_celStippen(ctx, a, t) { if (a <= 0.01) return; const k = BODY.cx + ',' + BODY.yb + ',' + BODY.h; let P = _b42Cel[k];
  if (!P) { P = []; ctx.save(); anPath(ctx, APs(anSym(AN_BODY))); for (let i = 0; i < 900 && P.length < 260; i++) { const [x, y] = AP((hash(i * 3 + 1) - 0.5) * 2.8, 0.95 + hash(i * 3 + 2) * 6.3); if (ctx.isPointInPath(x, y)) P.push([x, y, hash(i * 7)]); }
    anPath(ctx, APs(anSym(AN_HEAD))); for (let i = 0; i < 200 && P.length < 290; i++) { const [x, y] = AP((hash(i * 5 + 3) - 0.5) * 0.7, 0.1 + hash(i * 5 + 4) * 0.85); if (ctx.isPointInPath(x, y)) P.push([x, y, hash(i * 9)]); } ctx.restore(); _b42Cel[k] = P; }
  const HH = AHH(); ctx.save(); P.forEach(([x, y, r], i) => { const al = a * clamp(a * 3 - r * 2, 0, 1) * (0.7 + 0.3 * Math.sin(t * 3 + i)); if (al <= 0) return; ctx.globalAlpha = al; dot(ctx, x, y, HH * 0.035, C.goud); }); ctx.restore(); }
// gloed op de dijspieren (beide benen)
function B42_dijGloed(ctx, a, t) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; for (const s of [-1, 1]) { const M = p => anMir(p, s); anShape(M([[0.34, 3.75], [0.72, 3.8], [0.7, 4.4], [0.56, 5.05], [0.38, 5.1], [0.3, 4.5]]), rgba(C.koraal, 0.55 + 0.2 * Math.sin(t * 5)), C.koraal, 2.5); } ctx.restore(); }

// ---------- spiervezel op schaal (lengteaanzicht) ----------
// px = pixels per µm; de vezel is ± 80 µm dik; mitochondriën ± 1,5 µm lang tussen de myofibrillen; kernen aan de rand.
function B42_spiervezel(ctx, cx, cy, w, px, t = 0, o = {}) { const { mitoA = 1, hl = 0, hlN = 0 } = o; const h = 80 * px, y0 = cy - h / 2;
  // vezel: licht gebogen randen (een cilinder; de rand is nooit een rechte lijn)
  const rand = (sgn) => { const P = []; for (let i = 0; i <= 30; i++) { const x = cx - w / 2 + w * i / 30; P.push([x, cy + sgn * (h / 2 + Math.sin(i * 0.5 + sgn) * 4 + Math.sin(i * 0.17) * 6)]); } return P; };
  const T = rand(-1), B = rand(1).reverse(); ctx.save(); ctx.beginPath(); T.concat(B).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = B42.vezel; ctx.fill(); ctx.save(); ctx.clip();
  // myofibrillen als banden met dwarsstreping
  const nf = 9, fh = h / nf; for (let j = 0; j < nf; j++) { const yy = y0 + j * fh + fh * 0.12; roundRect(ctx, cx - w / 2 - 20, yy, w + 40, fh * 0.62, fh * 0.3); ctx.fillStyle = '#5E3E44'; ctx.fill();
    ctx.strokeStyle = rgba('#E8C0C0', 0.22); ctx.lineWidth = Math.max(1, px * 0.5); for (let x = cx - w / 2; x < cx + w / 2; x += 2.5 * px) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + fh * 0.62); ctx.stroke(); } }
  // mitochondriën tussen de myofibrillen (± 1,5 µm × 0,5 µm)
  const ml = 1.5 * px, mh = Math.max(3, 0.55 * px), lijst = [];
  for (let j = 1; j < nf; j++) { const yy = y0 + j * fh + fh * 0.02; for (let x = cx - w / 2 + (j % 2) * 1.2 * px; x < cx + w / 2; x += 2.6 * px) { const xx = x + (hash(j * 97 + Math.round(x)) - 0.5) * px; lijst.push([xx, yy]);
      ctx.save(); ctx.globalAlpha *= mitoA; roundRect(ctx, xx - ml / 2, yy - mh / 2, ml, mh, mh / 2); ctx.fillStyle = C.mito; ctx.fill(); ctx.strokeStyle = C.mitoR; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); } }
  // kernen aan de rand (± 10 µm lang)
  for (const kx of [-0.32, 0.12, 0.41]) { ctx.beginPath(); ctx.ellipse(cx + kx * w, y0 + 3.2 * px, 5 * px, 1.6 * px, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.2); }
  ctx.restore();
  ctx.beginPath(); T.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.strokeStyle = C.er; ctx.lineWidth = 2.5; ctx.stroke(); ctx.beginPath(); B.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  ctx.restore();
  // oplichten: gouden ringetjes om een paar mitochondriën
  if (hl > 0.01) { ctx.save(); ctx.globalAlpha *= hl; ctx.strokeStyle = C.mitoR; ctx.lineWidth = 2.5; lijst.forEach((m, i) => { if (hash(i * 13) > (hlN || 0.12)) return; ctx.beginPath(); ctx.arc(m[0], m[1], ml * 0.9, 0, 6.283); ctx.stroke(); }); ctx.restore(); }
  return { h, lijst, y0 }; }
function B42_schaal(ctx, x, y, px, um = 10, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const L = um * px; ctx.strokeStyle = C.text; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8); ctx.moveTo(x + L, y - 8); ctx.lineTo(x + L, y + 8); ctx.stroke();
  text(ctx, um + ' µm', x + L / 2, y - 14, fTekst(24, 700), C.text, 'center'); ctx.restore(); }

// ---------- glucose die in stukjes breekt ----------
function B42_glucoseBreekt(ctx, x, y, r, u, a = 1) { if (a <= 0.01) return; if (u <= 0.01) { molGlucose(ctx, x, y, r, { a }); return; }
  ctx.save(); ctx.globalAlpha *= a * (1 - clamp((u - 0.7) / 0.3, 0, 1)); for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3 + Math.PI / 6, an2 = an + Math.PI / 3, d = u * r * 1.4, mx = Math.cos(an + Math.PI / 6) * d, my = Math.sin(an + Math.PI / 6) * d;
    ctx.beginPath(); ctx.moveTo(x + mx + Math.cos(an) * r, y + my + Math.sin(an) * r); ctx.lineTo(x + mx + Math.cos(an2) * r, y + my + Math.sin(an2) * r); ctx.strokeStyle = C.oker; ctx.lineWidth = r * 0.3; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }

// ---------- kampvuur (Schema) ----------
function B42_kampvuur(ctx, x, y, s, t, a = 1, vlam = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  // stenen en houtblokken
  for (let i = 0; i < 7; i++) { const an = Math.PI * (0.05 + i * 0.15); ctx.beginPath(); ctx.ellipse(x + Math.cos(an) * 120 * s * (i % 2 ? 1 : 1.02) - 0 * s, y + 8 * s, 24 * s, 16 * s, 0, 0, 6.283); }
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(x + i * 38 * s, y + 6 * s, 22 * s, 15 * s, 0, 0, 6.283); shape(ctx, '#5A6478', '#7A8498', 1.5); }
  ctx.lineCap = 'round'; ctx.strokeStyle = '#7A5236'; ctx.lineWidth = 26 * s; ctx.beginPath(); ctx.moveTo(x - 100 * s, y - 4 * s); ctx.lineTo(x + 70 * s, y - 40 * s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 100 * s, y - 4 * s); ctx.lineTo(x - 70 * s, y - 40 * s); ctx.stroke();
  ctx.strokeStyle = '#E07A3F'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 22 * s); ctx.lineTo(x + 20 * s, y - 28 * s); ctx.stroke(); // gloeiend hout
  if (vlam > 0.01) { ctx.globalAlpha *= vlam; B42_vlam(ctx, x, y - 30 * s, 150 * s, t); }
  ctx.restore(); }
function B42_vlam(ctx, x, y, h, t, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const lagen = [['#E0573F', 1], ['#F0A03A', 0.7], ['#F7D774', 0.42]];
  lagen.forEach(([col, k], j) => { const hh = h * k * (1 + 0.07 * Math.sin(t * 9 + j)), w = h * 0.42 * k; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * 1.1, y - hh * 0.45, x - w * 0.2 + Math.sin(t * 7 + j) * w * 0.25, y - hh * 0.7, x + Math.sin(t * 6 + j) * w * 0.2, y - hh);
    ctx.bezierCurveTo(x + w * 0.3, y - hh * 0.6, x + w * 1.1, y - hh * 0.45, x + w, y); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }); ctx.restore(); }
// warmte: golvende lijntjes omhoog
function B42_warmte(ctx, x, y, w, h, t, a = 1, kleur = C.koraal) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = kleur; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const xx = x - w / 2 + w * (k + 0.5) / 3, p = (t * 0.6 + k * 0.33) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(p * Math.PI); ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, py = y - p * 30 - u * h; const px = xx + Math.sin(u * 9 - t * 4 + k) * 9; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
  ctx.restore(); }

// ---------- vet: geel druppeltje ----------
function B42_vet(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); // geel druppeltje (reeksbrief: vet = geel druppeltje)
  ctx.moveTo(x, y - r * 1.5); ctx.bezierCurveTo(x + r * 0.35, y - r * 0.9, x + r, y - r * 0.2, x + r, y + r * 0.25); ctx.arc(x, y + r * 0.25, r, 0, Math.PI); ctx.bezierCurveTo(x - r, y - r * 0.2, x - r * 0.35, y - r * 0.9, x, y - r * 1.5); ctx.closePath();
  ctx.fillStyle = B42.vet; ctx.fill(); ctx.lineWidth = Math.max(1.5, r * 0.08); ctx.strokeStyle = B42.vetR; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x - r * 0.35, y + r * 0.05, r * 0.18, r * 0.32, 0.3, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.4); ctx.fill(); ctx.restore(); }

// ---------- boom, blad, gebouw (Schema, 55 px/m) ----------
function B42_boom(ctx, x, yb, h, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // geen zichtbare wortels (BEELDAFSPRAKEN)
  ctx.fillStyle = B42.stam; ctx.beginPath(); ctx.moveTo(x - h * 0.04, yb); ctx.lineTo(x - h * 0.025, yb - h * 0.45); ctx.lineTo(x + h * 0.025, yb - h * 0.45); ctx.lineTo(x + h * 0.04, yb); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = B42.stam; ctx.lineWidth = h * 0.02; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, yb - h * 0.42); ctx.lineTo(x - h * 0.13, yb - h * 0.62); ctx.moveTo(x, yb - h * 0.45); ctx.lineTo(x + h * 0.12, yb - h * 0.66); ctx.stroke();
  const bol = [[0, 0.66, 0.3], [-0.17, 0.58, 0.2], [0.18, 0.6, 0.2], [-0.1, 0.8, 0.19], [0.12, 0.82, 0.18], [0, 0.88, 0.14]];
  bol.forEach(([dx, dy, r], i) => { ctx.beginPath(); ctx.arc(x + dx * h, yb - dy * h + Math.sin(t * 0.8 + i) * 2, r * h * 0.85, 0, 6.283); ctx.fillStyle = i % 2 ? B42.kruinL : B42.kruin; ctx.fill(); });
  ctx.restore(); }
function B42_blad(ctx, x, y, L, rot = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L * 0.25, -L * 0.3, L * 0.25, -L * 0.28, L / 2, 0); ctx.bezierCurveTo(L * 0.25, L * 0.28, -L * 0.25, L * 0.3, -L / 2, 0); ctx.closePath(); shape(ctx, '#5FA86E', '#8FCB98', 2);
  ctx.strokeStyle = '#A8DBB0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-L / 2 - L * 0.12, 0); ctx.lineTo(L * 0.46, 0); ctx.stroke(); ctx.lineWidth = 1.6;
  for (let i = 1; i < 6; i++) { const px = -L / 2 + L * i / 6.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, 0); ctx.quadraticCurveTo(px + L * 0.06, s * L * 0.08, px + L * 0.12, s * L * 0.16 * Math.sin(Math.PI * (i / 6.5 + 0.05))); ctx.stroke(); } }
  ctx.restore(); }
function B42_gebouw(ctx, x, yb, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = B42.muur; ctx.fillRect(x, yb - h, w, h); ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 2; ctx.strokeRect(x, yb - h, w, h);
  for (let f = 0; f < 3; f++) for (let k = 0; k < 3; k++) { const wx = x + 40 + k * (w - 80) / 3 + 10, wy = yb - h + 30 + f * (h / 3); ctx.fillStyle = '#3B4F72'; ctx.fillRect(wx, wy, (w - 80) / 3 - 30, h / 3 - 70); }
  ctx.restore(); }

// ---------- plantencel (2.2-tekening) met kleine mitochondriën en eigen kleur van de organellen ----------
// px = pixels per µm; de cel is ± 50 µm breed; bladgroenkorrel ± 5 µm (uit plantenCel); mitochondrium ± 1,2 µm.
const B42_PMITO = [[0.26, 0.1, 0.2], [0.49, 0.13, -0.3], [0.73, 0.09, 0.1], [0.95, 0.3, 1.4], [0.95, 0.62, 1.6], [0.79, 0.92, 0.3], [0.55, 0.93, -0.2], [0.3, 0.92, 0.4], [0.1, 0.82, 1.2], [0.06, 0.48, 1.5]];
function B42_plantCel(ctx, cx, cy, w, h, t, o = {}) { const { grijs = 0, chlLicht = 0, mitoFlits = 0, mitoHl = 0, chlHl = 0 } = o; const mGrijs = o.mitoGrijs == null ? grijs : o.mitoGrijs;
  const ank = plantenCel(ctx, cx, cy, w, h, { t, toonBladgroen: false, toonMito: false });
  const x0 = cx - w / 2, y0 = cy - h / 2, chl = [[0.37, 0.1, 0.05], [0.6, 0.1, -0.05], [0.83, 0.15, 0.35], [0.92, 0.47, 1.57], [0.9, 0.77, 2.0], [0.67, 0.9, 0.05], [0.43, 0.9, -0.1], [0.09, 0.66, 1.5]].map(p => [x0 + w * p[0], y0 + h * p[1], p[2]]);
  const L = Math.min(w, h) * 0.13; ctx.save(); if (grijs > 0) ctx.filter = `grayscale(${grijs}) brightness(${1 - 0.3 * grijs})`;
  chl.forEach((c, i) => { chloroplast(ctx, c[0], c[1], L, 1, c[2] + Math.sin(t * 0.3 + i) * 0.04); });
  ctx.filter = 'none'; ctx.restore();
  if (chlLicht > 0.01) chl.forEach((c, i) => { ctx.save(); ctx.globalAlpha *= chlLicht * (0.5 + 0.5 * Math.sin(t * 4 + i)); ctx.beginPath(); ctx.ellipse(c[0], c[1], L * 0.62, L * 0.4, c[2], 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
  if (chlHl > 0.01) chl.forEach((c) => { ctx.save(); ctx.globalAlpha *= chlHl; ctx.beginPath(); ctx.ellipse(c[0], c[1], L * 0.7, L * 0.48, c[2], 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
  const ml = Math.max(14, w * 0.026), ms = B42_PMITO.map(p => [x0 + w * p[0], y0 + h * p[1], p[2]]);
  ms.forEach((m, i) => { ctx.save(); if (mGrijs > 0) ctx.filter = `grayscale(${mGrijs}) brightness(${1 - 0.3 * mGrijs})`; ctx.translate(m[0], m[1]); ctx.rotate(m[2]); roundRect(ctx, -ml / 2, -ml * 0.2, ml, ml * 0.4, ml * 0.2); ctx.fillStyle = C.mito; ctx.fill(); ctx.strokeStyle = C.mitoR; ctx.lineWidth = 1.2; ctx.stroke(); ctx.filter = 'none'; ctx.restore();
    if (mitoHl > 0.01) { ctx.save(); ctx.globalAlpha *= mitoHl; ctx.beginPath(); ctx.arc(m[0], m[1], ml * 0.95, 0, 6.283); ctx.strokeStyle = C.mitoR; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
    if (mitoFlits > 0.01) { const p = (t * 0.9 + i * 0.37) % 1; energieFlits(ctx, m[0] + ml * 0.6 + p * 22, m[1] - 8 - p * 26, 9, { a: mitoFlits * Math.sin(p * Math.PI) }); } });
  return Object.assign(ank, { chl, ms, L }); }

// ---------- glazen bak met kamerplant, CO2-meter ----------
function B42_kamerplant(ctx, x, yb, h, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // h = hoogte inclusief pot
  const ph = h * 0.3, pw = h * 0.36; ctx.beginPath(); ctx.moveTo(x - pw / 2, yb - ph); ctx.lineTo(x + pw / 2, yb - ph); ctx.lineTo(x + pw * 0.38, yb); ctx.lineTo(x - pw * 0.38, yb); ctx.closePath(); shape(ctx, B42.pot, '#8A4A34', 1.5);
  ctx.fillStyle = B42.aarde; ctx.fillRect(x - pw * 0.46, yb - ph, pw * 0.92, 5);
  ctx.strokeStyle = '#4F8F5A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  [[-0.5, 0.95], [-0.2, 1], [0.15, 0.98], [0.45, 0.9], [0, 0.8]].forEach(([dx, k], i) => { const ex = x + dx * h * 0.5, ey = yb - ph - (h - ph) * k; ctx.beginPath(); ctx.moveTo(x + dx * 8, yb - ph); ctx.quadraticCurveTo(x + dx * h * 0.15, ey + (h - ph) * 0.4, ex, ey); ctx.stroke(); B42_blad(ctx, ex, ey, h * 0.32, -Math.PI / 2 + dx * 1.4 + Math.sin(t + i) * 0.03, 1); });
  ctx.restore(); }
function B42_bak(ctx, x, yb, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(B42.glas, 0.12); ctx.fillRect(x - w / 2, yb - h, w, h); ctx.strokeStyle = rgba(B42.glas, 0.85); ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, yb - h, w, h);
  ctx.fillStyle = rgba(B42.glas, 0.6); ctx.fillRect(x - w / 2 - 8, yb - h - 10, w + 16, 10); // deksel: de bak is dicht
  ctx.strokeStyle = rgba('#FFFFFF', 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2 + 14, yb - h + 20); ctx.lineTo(x - w / 2 + 14, yb - h * 0.45); ctx.stroke(); ctx.restore(); }
function B42_meter(ctx, x, y, w, h, frac, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 10); shape(ctx, '#1E2534', C.line, 2);
  const ih = (h - 16) * clamp(frac, 0, 1); roundRect(ctx, x + 8, y + h - 8 - ih, w - 16, Math.max(4, ih), 6); ctx.fillStyle = '#B9C1CE'; ctx.fill();
  for (let k = 1; k < 5; k++) { ctx.strokeStyle = rgba(C.line, 0.6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + w - 14, y + 8 + (h - 16) * k / 5); ctx.lineTo(x + w - 4, y + 8 + (h - 16) * k / 5); ctx.stroke(); }
  text(ctx, 'CO₂', x + w / 2, y - 16, fTekst(28, 700), C.text, 'center'); ctx.restore(); }
function B42_tafel(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#6A5440'; ctx.fillRect(x - w / 2, y, w, 16); ctx.fillRect(x - w / 2 + 20, y + 16, 14, 860 - y - 16); ctx.fillRect(x + w / 2 - 34, y + 16, 14, 860 - y - 16); ctx.restore(); }
function B42_zon(ctx, x, y, r, a = 1, t = 0) { zon(ctx, x, y, r, a, t); }
function B42_maan(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#E8E4D0'; ctx.fill(); ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.25, r * 0.9, 0, 6.283); ctx.fillStyle = C.bgSchema; ctx.fill(); ctx.restore(); }

// ---------- strook met vaste posities (voor het spiegelen van fotosynthese en verbranding) ----------
// geeft de x-middens van de delen; pijlX = midden van de pijl; zelfde maten als vergelijking() in teken_basis.js
function B42_strookPos(cx, links, rechts, schaal = 1) { const vak = 210 * schaal, plus = 52 * schaal, pijlB = 240 * schaal;
  const delen = [...links.flatMap((n, i) => i ? ['+', n] : [n]), '→', ...rechts.flatMap((n, i) => i ? ['+', n] : [n])];
  const bw = delen.reduce((s, d) => s + (d === '+' ? plus : d === '→' ? pijlB : vak), 0); let x = cx - bw / 2; const uit = [];
  delen.forEach((d, i) => { const b = d === '+' ? plus : d === '→' ? pijlB : vak; uit.push({ d, x: x + b / 2, kant: i < links.length * 2 - 1 ? 'L' : (d === '→' ? 'P' : 'R') }); x += b; }); return uit; }

// ---------- röntgenblik: Noor zelf (castboek) met organen en vaten uit lib_anatomie óver haar lichaam ----------
// Romp: anatomie-schaal zo gezet dat schouder (1,45 kop) en heup (3,45 kop) samenvallen met die van het castpersonage;
// benen: apart geschaald van heup tot voet (het castpersonage heeft kortere benen dan de anatomiefiguur van 7,3 koppen).
let B42X = null;
function B42_xrayZet(x, voet, h, id = 'noor') { const P = CAST[id]; const H = h * (P.lengte || 1), hh = H / (P.kop || 6.1), top = voet - H;
  const sch = top + hh * 1.42, heup = top + hh * 3.45, HH = (heup - sch) / 2; B42X = { cx: x, voet, sch, heup, HH, hh, top };
  BODY = { cx: x, yb: sch - 1.45 * HH + 7.3 * HH, h: 7.3 * HH }; }
function XP(ax, ay) { const X = B42X; return [X.cx + ax * X.HH, ay <= 3.45 ? X.sch + (ay - 1.45) * X.HH : X.heup + (ay - 3.45) * (X.voet - X.heup) / 3.85]; }
function B42_xpad(pts) { const out = [], m = pts.length; for (let i = 0; i < m - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(m - 1, i + 2)];
    for (let k = 0; k < 8; k++) { const s = k / 8, s2 = s * s, s3 = s2 * s; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3); out.push(XP(f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]))); } }
  out.push(XP(pts[m - 1][0], pts[m - 1][1])); return out; }
function B42_xlijn(ctx, pts, col, w) { const P = B42_xpad(pts); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function B42_xpoly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => { const [x, y] = XP(p[0], p[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); }
const B42_DIJ = s => [[0.34, 3.75], [0.66, 3.82], [0.64, 4.4], [0.52, 5.05], [0.36, 5.1], [0.3, 4.5]].map(p => [p[0] * s, p[1]]);
function B42_noorXray(ctx, x, voet, h, t, o = {}) {
  const { outfit = 'sport', pose = 'handenHeup', uit = 'neutraal', xa = 0.85, breath = t * 2.4, beat = t * 7, longG = 0, dij = 0, vaten = 1 } = o;
  const r = persoon(ctx, 'noor', x, voet, h, { outfit, pose, uit, kijk: 1, t }); B42_xrayZet(x, voet, h); const HH = B42X.HH;
  ctx.save(); ctx.globalAlpha *= xa;
  // röntgenblik: de romp iets donkerder, zodat de organen erop te zien zijn
  ctx.save(); ctx.globalAlpha *= 0.45; B42_xpoly(ctx, [[-0.62, 1.5], [0.62, 1.5], [0.66, 2.6], [0.6, 3.4], [-0.6, 3.4], [-0.66, 2.6]]); ctx.fillStyle = '#0E1522'; ctx.fill(); ctx.restore();
  if (dij > 0.01) for (const s of [-1, 1]) { ctx.save(); ctx.globalAlpha *= dij; B42_xpoly(ctx, B42_DIJ(s)); ctx.fillStyle = rgba(C.koraal, 0.6 + 0.2 * Math.sin(t * 5)); ctx.fill(); ctx.strokeStyle = C.koraal; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
  if (vaten > 0.01) { ctx.save(); ctx.globalAlpha *= vaten; const A = [AN_SLAG.aorta, AN_SLAG.hals(-1), AN_SLAG.hals(1), AN_SLAG.been(-1), AN_SLAG.been(1)], V = [AN_ADER.hol, AN_ADER.holO, AN_ADER.hals2, AN_ADER.been(-1), AN_ADER.been(1)];
    V.forEach(p => B42_xlijn(ctx, p, ANA.ader, Math.max(2, 0.04 * HH))); A.forEach(p => B42_xlijn(ctx, p, ANA.slag, Math.max(2, 0.034 * HH))); ctx.restore(); }
  anTrachea(1); anLungs(1, breath, longG); anHeart(1, beat);
  ctx.restore(); return r; }
// paden in het lichaam (anatomie-coördinaten; begint in de hals, niet over het gezicht)
const B42_XPAD = {
  o2In: s => [[0.0, 1.05], [0.0, 1.6], [s * 0.1, 1.85], [s * 0.38, 2.05]],
  o2Been: s => [[0.09, 2.15], [0.06, 2.4], [0.05, 2.9], [0.04, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.4, 4.35]],
  co2Uit: s => [[s * 0.4, 4.45], [s * 0.3, 4.2], [s * 0.27, 4.0], [s * 0.15, 3.72], [0.0, 3.4], [-0.05, 2.9], [-0.04, 2.3], [0.04, 2.15], [s * 0.36, 2.0], [s * 0.1, 1.8], [0.0, 1.5], [0.0, 1.05]] };
// cellen in het lichaam (röntgen): stipjes in romp en benen, niet in de vaten (die liggen erover)
function _b42inPoly(x, y, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
let _b42xc = null;
function B42_xcellen(ctx, a, t) { if (a <= 0.01) return; if (!_b42xc) { _b42xc = []; const P = anSym(AN_BODY); for (let i = 0; i < 2000 && _b42xc.length < 130; i++) { const ax = (hash(i * 3 + 1) - 0.5) * 1.6, ay = 1.55 + hash(i * 3 + 2) * 5.5; if (Math.abs(ax) > 0.62 && ay < 3.6) continue; if (_b42inPoly(ax, ay, P)) _b42xc.push([ax, ay, hash(i * 7)]); } }
  ctx.save(); _b42xc.forEach(([ax, ay, r], i) => { const al = a * clamp(a * 3 - r * 2, 0, 1) * (0.7 + 0.3 * Math.sin(t * 3 + i)); if (al <= 0) return; const [x, y] = XP(ax, ay); ctx.globalAlpha = al; dot(ctx, x, y, Math.max(2.5, B42X.HH * 0.028), rgba('#F2F2EE', 0.75)); }); ctx.restore(); }
