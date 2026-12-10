// Basis biologie 4.3 Voeding en vertering — eigen tekeningen (v1.0, 10 dec 2026).
// Lichaam met organen: castpersonage + spijsverteringskanaal uit personages/lib_anatomie.js (vormen AN_SLOK, AN_MAAG,
// AN_LEVER, AN_DIK, anDunPts, kleuren ANA), afgestemd op de verhoudingen van het castpersonage (zie B43_map).
// Maag links in het lichaam = rechts in beeld, net onder het middenrif; lever rechts in het lichaam = links in beeld.

// ---------- uit personages/lib_anatomie.js (alleen wat deze film nodig heeft) ----------
let BODY = { cx: 960, yb: 900, h: 700 };
const ANA = { huid: '#D9A982', lever: '#8E3B32', leverL: '#A84E43', maag: '#E39C8A', maagS: '#C67D6C',
  darm: '#EDB79F', darmS: '#C98C74', dik: '#D9967A', dikS: '#B67459', slok: '#D98C80' };
const AN_H = 7.3;
function AB() { const HH = BODY.h / AN_H; return { HH, top: BODY.yb - BODY.h, cx: BODY.cx }; }
function AP(x, y) { const b = AB(); return [b.cx + x * b.HH, b.top + y * b.HH]; }
function APs(pts) { return pts.map(p => AP(p[0], p[1])); }
function AHH() { return AB().HH; }
function anPath(ctx, P, closed = true) { const n = P.length; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); const N = closed ? n : n - 1;
  for (let i = 0; i < N; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n]; const a0 = (!closed && i === 0) ? p1 : p0, a3 = (!closed && i === n - 2) ? p2 : p3;
    ctx.bezierCurveTo(p1[0] + (p2[0] - a0[0]) / 6, p1[1] + (p2[1] - a0[1]) / 6, p2[0] - (a3[0] - p1[0]) / 6, p2[1] - (a3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (closed) ctx.closePath(); }
function anSym(R) { const L = R.slice().reverse().filter(p => p[0] !== 0).map(p => [-p[0], p[1]]); return R.concat(L); }
function anDense(pts, n = 60) { const P = APs(pts), out = []; const m = P.length; for (let i = 0; i < m - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m - 1, i + 2)];
  for (let k = 0; k < n / m + 2; k++) { const s = k / (n / m + 2); const s2 = s * s, s3 = s2 * s; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(P[m - 1]); return out; }
const AN_SLOK = [[0.0, 1.2], [0.01, 1.5], [0.02, 1.9], [0.06, 2.2], [0.12, 2.37]];
const AN_MAAG = [[0.1, 2.38], [0.26, 2.29], [0.46, 2.32], [0.58, 2.47], [0.59, 2.71], [0.48, 2.89], [0.27, 2.96], [0.06, 2.91], [-0.07, 2.82], [-0.06, 2.74], [0.08, 2.77], [0.22, 2.74], [0.31, 2.63], [0.27, 2.49], [0.16, 2.45]];
const AN_LEVER = [[-0.67, 2.3], [-0.4, 2.2], [-0.12, 2.23], [0.08, 2.27], [0.2, 2.32], [0.06, 2.42], [-0.1, 2.52], [-0.34, 2.67], [-0.58, 2.7], [-0.69, 2.55]];
const AN_DIK = [[-0.44, 3.72], [-0.5, 3.42], [-0.52, 3.05], [-0.46, 2.84], [-0.22, 2.98], [0.1, 3.04], [0.38, 2.92], [0.54, 2.76], [0.57, 3.05], [0.54, 3.5], [0.42, 3.8], [0.2, 3.74], [0.07, 3.82], [0.0, 3.98]];
function anDunPts() { const P = [[-0.06, 2.76], [-0.18, 2.84], [-0.2, 3.02], [0.02, 3.1]]; const rows = 5; for (let r = 0; r < rows; r++) { const y = 3.16 + r * 0.1, dir = r % 2 ? -1 : 1; for (let k = 0; k <= 6; k++) { const u = k / 6; P.push([dir * (-0.34 + 0.68 * u), y + Math.sin(u * Math.PI * 3) * 0.025]); } } P.push([-0.38, 3.66], [-0.44, 3.7]); return P; }
const AN_TRUNK = [[0, 1.36], [0.55, 1.5], [0.64, 2.1], [0.6, 2.95], [0.65, 3.5], [0.45, 3.9], [0, 3.98]];
const AN_MAAGWEG = [[0.12, 2.37], [0.3, 2.45], [0.45, 2.6], [0.4, 2.8], [0.2, 2.85], [0.0, 2.8], [-0.06, 2.76]]; // pad van de hap door de maag

// ---------- het castpersonage met het kanaal erin ----------
// B43_map: anatomie-eenheden (lib_anatomie) → pixels, afgestemd op de schouders en heupen van het castpersonage.
function B43_map(wie, x, voet, h) { const P = CAST[wie] || {}; const hE = h * (P.lengte || 1), hh = hE / (P.kop || 6.1), top = voet - hE;
  const sch = top + 1.42 * hh, heup = top + 3.45 * hh; const ky = (heup + 0.42 * hh - sch) / (3.98 - 1.36), kx = ky * 1.18;
  return { ky, kx, sx: kx / ky, y0: sch - 1.36 * ky, x, hh, top, mond: [x, top + 0.95 * hh] }; }
function B43_zet(M) { BODY = { cx: M.x, yb: M.y0 + 7.3 * M.ky, h: 7.3 * M.ky }; }
function B43_px(M, p) { return [M.x + (p[0] - M.x) * M.sx, p[1]]; } // horizontale rek
function B43_dicht(M, pts, n) { B43_zet(M); return anDense(pts, n).map(p => B43_px(M, p)); }
// paden van de route (pixels): mond → slokdarm → maag → dunne darm → dikke darm (tot de anus)
function B43_route(M) { B43_zet(M); const slokStart = AP(0, 1.2); const mondPad = [[M.x, M.top + 1.18 * M.hh], B43_px(M, slokStart)]; // hap vanaf de hals: niets over het gezicht
  return { mond: mondPad, slok: B43_dicht(M, AN_SLOK, 40), maag: B43_dicht(M, AN_MAAGWEG, 50), dun: B43_dicht(M, anDunPts(), 200), dik: B43_dicht(M, AN_DIK.slice().reverse().slice(0, -1).concat([[-0.44, 3.72]]).reverse(), 120) }; }
function B43_lang(P) { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
function B43_op(P, u) { u = clamp(u, 0, 1); const L = B43_lang(P); let r = u * L; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (r <= d || i === P.length - 1) { const k = d ? Math.min(1, r / d) : 0; return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } r -= d; } return P[P.length - 1]; }
function B43_lijn(ctx, P, w, col, dash = null) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); }
function B43_vorm(ctx, M, pts, fill, stroke, lw = 2, dash = null) { B43_zet(M); ctx.save(); ctx.translate(M.x, 0); ctx.scale(M.sx, 1); ctx.translate(-M.x, 0); anPath(ctx, APs(pts)); ctx.restore();
  ctx.save(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.stroke(); } ctx.restore(); }
// buis met wand: donkere rand + lichte vulling; dash = gestippelde omtrek (orgaan ontbreekt)
function B43_buis(ctx, P, w, col, colS, o = {}) { const { dash = null, t = 0, golf = 0 } = o;
  if (dash) { B43_lijn(ctx, P, w + 3, rgba(colS, 0.9), dash); B43_lijn(ctx, P, w - 3, C.bgSchema); return; }
  B43_lijn(ctx, P, w + 3, colS);
  if (golf > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; for (let i = 1; i < P.length; i++) { ctx.lineWidth = w * (1 + golf * Math.sin(i * 0.35 - t * 4)); ctx.beginPath(); ctx.moveTo(P[i - 1][0], P[i - 1][1]); ctx.lineTo(P[i][0], P[i][1]); ctx.stroke(); } ctx.restore(); }
  else B43_lijn(ctx, P, w, col); }
function B43_gloed(ctx, P, w, g) { if (g <= 0.01) return; ctx.save(); ctx.globalAlpha *= g; ctx.shadowColor = C.goud; ctx.shadowBlur = 18; B43_lijn(ctx, P, w + 10, rgba(C.goud, 0.55)); ctx.restore(); }

// lichaam: castpersonage, romp half doorzichtig, organen op hun plek. o.hl = {mond, slok, maag, dun, dik} 0..1 (goud)
// o.weg = {maag: true} of {dun: true}: orgaan gestippeld (ontbreekt). o.lever: 0..1 (zonder naam, voor de plek).
function B43_lijf(ctx, wie, x, voet, h, o = {}) { const { t = 0, hl = {}, weg = {}, kanaal = 1, outfit, uit = 'neutraal', pose = 'staan', kijk = 1, lever = 0.6, romp = 0.62 } = o;
  const r = persoon(ctx, wie, x, voet, h, { t, outfit, uit, pose, kijk });
  const M = B43_map(wie, x, voet, h); const R = B43_route(M); if (kanaal <= 0.01) return { M, R, r };
  ctx.save(); ctx.globalAlpha *= kanaal;
  B43_vorm(ctx, M, anSym(AN_TRUNK), rgba(C.bgSchema, romp), rgba(C.line, 0.35), 1.5); // kijkje in de buik
  const w = M.ky, k = (v) => v * w;
  if (lever > 0) { ctx.save(); ctx.globalAlpha *= lever * 0.55; B43_vorm(ctx, M, AN_LEVER, rgba(ANA.lever, 0.8), ANA.leverL, 1.5); ctx.restore(); }
  B43_gloed(ctx, R.slok, k(0.05), hl.slok || 0); B43_buis(ctx, R.slok, k(0.05), ANA.slok, '#A8625A');
  B43_gloed(ctx, R.dik, k(0.12), hl.dik || 0); B43_buis(ctx, R.dik, k(0.12), ANA.dik, ANA.dikS, { dash: weg.dik ? [10, 9] : null, t, golf: 0.04 });
  if (weg.dun) { const n = R.dun.length, keep = Math.floor(n * 0.16); B43_lijn(ctx, R.dun.slice(keep), 2.5, rgba(ANA.darm, 0.8), [7, 7]); B43_buis(ctx, R.dun.slice(0, keep + 1), k(0.065), ANA.darm, ANA.darmS); }
  else { B43_gloed(ctx, R.dun, k(0.065), hl.dun || 0); B43_buis(ctx, R.dun, k(0.065), ANA.darm, ANA.darmS, { t, golf: 0.06 }); }
  if (weg.maag) { B43_vorm(ctx, M, AN_MAAG, rgba(C.bgSchema, 0.9), ANA.maag, 4, [9, 7]); }
  else { if ((hl.maag || 0) > 0.01) { ctx.save(); ctx.globalAlpha *= hl.maag; ctx.shadowColor = C.goud; ctx.shadowBlur = 24; B43_vorm(ctx, M, AN_MAAG, null, C.goud, 8); ctx.restore(); }
    const kn = o.kneed || 0; B43_zet(M); const c = B43_px(M, AP(0.3, 2.62)); ctx.save(); ctx.translate(c[0], c[1]); const sq = 1 + kn * 0.05 * Math.sin(t * 5); ctx.scale(sq, 2 - sq); ctx.translate(-c[0], -c[1]);
    B43_vorm(ctx, M, AN_MAAG, ANA.maag, ANA.maagS, 2); ctx.restore(); }
  ctx.restore();
  if ((hl.mond || 0) > 0.01) { ctx.save(); ctx.globalAlpha *= hl.mond; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(M.mond[0], M.mond[1] + 2, M.hh * 0.24, 0, 6.283); ctx.stroke(); ctx.restore(); }
  return { M, R, r }; }
// plekken voor namen en zoomcirkels (pixels)
function B43_plek(M, naam) { B43_zet(M); const p = { slok: [0.02, 1.75], maag: [0.36, 2.62], dun: [0.0, 3.36], dik: [-0.5, 3.2], dikR: [0.56, 3.3], lever: [-0.35, 2.45], anus: [0, 3.98] }[naam]; return B43_px(M, AP(p[0], p[1])); }

// hap (bolus) op de route; fase: 0..1 mond, 1..2 slokdarm, 2..3 maag, 3..4 dunne darm, 4..5 dikke darm
function B43_hapPos(R, f) { const d = ['mond', 'slok', 'maag', 'dun', 'dik']; const i = clamp(Math.floor(f), 0, 4); return B43_op(R[d[i]], f >= 5 ? 1 : f - i); }
function B43_hap(ctx, x, y, s = 1, a = 1, kleur = null) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, 13 * s, 10 * s, 0.3, 0, 6.283); shape(ctx, kleur || C.oker, rgba('#0D1420', 0.6), 2);
  ctx.beginPath(); ctx.arc(x + 4 * s, y - 2 * s, 4 * s, 0, 6.283); ctx.fillStyle = '#F2D46A'; ctx.fill(); ctx.restore(); }

// ---------- voedsel en moleculen ----------
// broodje kaas (zijaanzicht), w = breedte in px; hap = 0..1 hap eruit (rechterkant)
function B43_broodje(ctx, x, y, w, o = {}) { const { a = 1, hap = 0 } = o; if (a <= 0.01) return; const s = w / 250; ctx.save(); ctx.globalAlpha *= a;
  if (hap > 0) { ctx.beginPath(); ctx.rect(x - 200 * s, y - 120 * s, 400 * s, 240 * s); for (let i = 0; i < 3; i++) ctx.arc(x + (125 - 10) * s, y + (-40 + i * 34) * s, 34 * s * hap, 0, 6.283, true); ctx.clip('evenodd'); }
  broodje(ctx, x, y, s, 1); ctx.restore(); }
// zetmeel = ketting van okerkleurige zeshoekjes (molGlucose); cuts = indexen waarna geknipt is, sep = 0..1 uit elkaar
function B43_zetmeelPos(x, y, n, r = 18, o = {}) { const { cuts = [], sep = 0, golf = 0.25, ph = 0, rot = 0 } = o; const sp = (c) => typeof sep === 'function' ? sep(c) : sep;
  const step = r * 2.05, pos = []; let off = 0, grp = 0; for (let i = 0; i < n; i++) { if (cuts.includes(i - 1)) { off += sp(i - 1) * r * 2.2; grp++; } const yy = Math.sin(i * 0.8 + ph) * r * golf + (typeof sep !== 'function' && sep > 0 ? Math.sin(grp * 2.1) * sep * r * 1.2 : 0);
    pos.push([x + (i * step + off) * Math.cos(rot) - yy * Math.sin(rot), y + (i * step + off) * Math.sin(rot) + yy * Math.cos(rot)]); } return pos; }
// o.sep mag een functie zijn (per knip 0..1); o.gloed(i) = 0..1 gouden binding tussen i en i+1 vlak voor het knippen
function B43_zetmeel(ctx, x, y, n, r = 18, o = {}) { const { a = 1, cuts = [], sep = 0, gloed = null } = o; if (a <= 0.01) return []; const sp = (c) => typeof sep === 'function' ? sep(c) : sep; ctx.save(); ctx.globalAlpha *= a;
  const pos = B43_zetmeelPos(x, y, n, r, o);
  for (let i = 1; i < n; i++) { if (cuts.includes(i - 1) && sp(i - 1) > 0.03) continue; const g = gloed ? gloed(i - 1) : 0; ctx.strokeStyle = g > 0.05 ? C.goud : lighten(C.oker, 0.25); ctx.lineWidth = Math.max(2, r * 0.18) * (1 + g); ctx.beginPath(); ctx.moveTo(pos[i - 1][0], pos[i - 1][1]); ctx.lineTo(pos[i][0], pos[i][1]); ctx.stroke(); }
  pos.forEach(p => molGlucose(ctx, p[0], p[1], r)); ctx.restore(); return pos; }
// vet = geel druppeltje
function B43_vet(ctx, x, y, r = 16, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.86, 0, 0, 6.283); ctx.fillStyle = '#F2D46A'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = rgba('#0D1420', 0.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.3, r * 0.25, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.45); ctx.fill(); ctx.restore(); }
// eiwit = kralenketting (kralen in vier tinten); pts = punten; los = 0..1 kralen uit elkaar (geknipt)
const B43_KRAAL = ['#C9A35C', '#D98C80', '#9FBF7F', '#8CB4D9'];
function B43_kraal(ctx, x, y, r, i, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = B43_KRAAL[i % 4]; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = rgba('#0D1420', 0.55); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.28, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.25); ctx.fill(); ctx.restore(); }
function B43_eiwit(ctx, x, y, n, r = 11, o = {}) { const { a = 1, knip = [], sep = 0, ph = 0, golf = 1, rot = 0 } = o; if (a <= 0.01) return []; const pos = []; let off = 0, grp = 0;
  for (let i = 0; i < n; i++) { if (knip.includes(i - 1)) { off += sep * r * 2.4; grp++; } const u = i * r * 1.9 + off, v = Math.sin(i * 0.9 + ph) * r * 1.6 * golf + (sep > 0 ? Math.cos(grp * 1.7) * sep * r * 1.2 : 0); pos.push([x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)]); }
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(C.text, 0.55); ctx.lineWidth = 2.5; for (let i = 1; i < n; i++) { if (knip.includes(i - 1) && sep > 0.03) continue; ctx.beginPath(); ctx.moveTo(pos[i - 1][0], pos[i - 1][1]); ctx.lineTo(pos[i][0], pos[i][1]); ctx.stroke(); }
  pos.forEach((p, i) => B43_kraal(ctx, p[0], p[1], r, i * 3 + 1)); ctx.restore(); return pos; }
// enzym = opgevouwen kralenketting tot een bolletje met een inkeping (bek opent en sluit: knip 0..1)
function B43_enzym(ctx, x, y, R = 60, o = {}) { const { a = 1, rot = 0, knip = 0, gloed = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const bek = 0.55 - 0.35 * knip; // halve openingshoek van de inkeping (rad), naar rechts
  ctx.beginPath(); ctx.moveTo(R * 0.18, 0); ctx.arc(0, 0, R, bek, 6.283 - bek); ctx.closePath(); ctx.fillStyle = rgba('#7A8BA8', 0.55); ctx.fill();
  if (gloed > 0) { ctx.save(); ctx.globalAlpha *= gloed; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(R * Math.cos(bek), R * Math.sin(bek)); ctx.lineTo(R * 0.18, 0); ctx.lineTo(R * Math.cos(bek), -R * Math.sin(bek)); ctx.stroke(); ctx.restore(); }
  // de keten: kralen langs de rand en een kronkel erbinnen
  const k = []; const nR = 16; for (let i = 0; i <= nR; i++) { const an = bek + 0.12 + (6.283 - 2 * bek - 0.24) * i / nR; k.push([Math.cos(an) * R * 0.82, Math.sin(an) * R * 0.82]); }
  [[-0.35, -0.5], [-0.5, 0], [-0.3, 0.45], [0.05, 0.3], [-0.1, -0.05], [0.0, -0.4]].forEach(p => k.push([p[0] * R, p[1] * R]));
  ctx.strokeStyle = rgba('#C9D2E2', 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); k.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  k.forEach((p, i) => { ctx.beginPath(); ctx.arc(p[0], p[1], R * 0.11, 0, 6.283); ctx.fillStyle = ['#8FA0C0', '#A8B4CC', '#7A8BA8'][i % 3]; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = rgba('#0D1420', 0.5); ctx.stroke(); });
  ctx.restore(); }
// kruimel: onregelmatig brokje brood met een stukje zetmeelketting erin (hij bestaat nog uit grote moleculen)
function B43_kruimel(ctx, x, y, r = 50, o = {}) { const { a = 1, seed = 2, binnen = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); for (let i = 0; i <= 9; i++) { const an = i / 9 * 6.283, rr = r * (0.82 + 0.3 * hash(seed * 13 + i % 9)); i ? ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr) : ctx.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath();
  ctx.fillStyle = '#B98F4E'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = lighten('#B98F4E', 0.35); ctx.stroke();
  if (binnen > 0) { ctx.save(); ctx.clip(); ctx.globalAlpha *= 0.85 * binnen; const rr = r * 0.17; for (let j = -1; j <= 1; j++) B43_zetmeel(ctx, x - r * 0.95, y + j * rr * 2.6, 7, rr, { ph: j + seed }); ctx.restore(); }
  ctx.restore(); }

// ---------- bloedvat (Micro, recht stuk) en darmwand ----------
function B43_rbc(ctx, x, y, r, an = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, 6.283); ctx.fillStyle = '#C2453E'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = lighten('#C2453E', 0.25); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, r * 0.18, 0, 0, 6.283); ctx.fillStyle = rgba('#7A1E1E', 0.35); ctx.fill(); ctx.restore(); }
// horizontaal bloedvat van x0 tot x1 rond y, binnenhoogte hh; wand bovenaan met openingen (alleen kleine moleculen passen)
function B43_vat(ctx, x0, x1, y, hh, t = 0, o = {}) { const { a = 1, n = 0, speed = 60, wandBoven = true } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#5A1E26'; ctx.fillRect(x0, y - hh / 2, x1 - x0, hh); ctx.fillStyle = rgba('#C2453E', 0.18); for (let k = 0; k < 3; k++) { const xx = x0 + (((t * speed * 0.6 + k * 0.33 * (x1 - x0)) % (x1 - x0)) + (x1 - x0)) % (x1 - x0); ctx.fillRect(xx, y - hh * 0.3, 60, hh * 0.6); } // stroming
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y - hh / 2, x1 - x0, hh); ctx.clip(); for (let i = 0; i < n; i++) { const xx = x0 + (((hash(i * 3) * (x1 - x0) + t * speed * (0.8 + 0.4 * hash(i))) % (x1 - x0)) + (x1 - x0)) % (x1 - x0); B43_rbc(ctx, xx, y + (hash(i * 5) - 0.5) * hh * 0.5, hh * 0.24, 0.2 * Math.sin(i + t)); } ctx.restore();
  ctx.fillStyle = '#B5574A'; for (const yy of [y - hh / 2, y + hh / 2]) { if (yy < y && !wandBoven) continue; for (let xx = x0; xx < x1; xx += 46) ctx.fillRect(xx, yy - 6, 36, 12); } // wand met kleine openingen
  ctx.restore(); }
function B43_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); } // Micro zonder korrel (beeldafspraak)
// plooiige darmwand: golvende band van cellen; y = midden, amp = hoogte van de plooien
function B43_wand(ctx, x0, x1, y, dik = 46, amp = 40, o = {}) { const { a = 1, gloed = 0, per = 260 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const f = (x) => y + Math.sin((x - x0) / per * 6.283) * amp; const pad = (off) => { ctx.beginPath(); for (let x = x0; x <= x1; x += 6) { const yy = f(x) + off; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } };
  pad(-dik / 2); for (let x = x1; x >= x0; x -= 6) ctx.lineTo(x, f(x) + dik / 2); ctx.closePath(); ctx.fillStyle = '#E8B4A0'; ctx.fill();
  ctx.strokeStyle = '#C98C74'; ctx.lineWidth = 2; pad(-dik / 2); ctx.stroke(); pad(dik / 2); ctx.stroke();
  for (let x = x0 + 16; x < x1; x += 30) { ctx.beginPath(); ctx.moveTo(x, f(x) - dik / 2); ctx.lineTo(x, f(x) + dik / 2); ctx.strokeStyle = rgba('#C98C74', 0.7); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.arc(x + 15, f(x + 15) + 4, 4, 0, 6.283); ctx.fillStyle = rgba(C.kern, 0.75); ctx.fill(); }
  if (gloed > 0) { ctx.globalAlpha *= gloed; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; pad(-dik / 2); ctx.stroke(); }
  ctx.restore(); return f; }

// ---------- kantine, tanden, docent-attributen, infuus ----------
function B43_kantine(ctx) { ctx.save(); ctx.fillStyle = rgba('#2A3A58', 0.55); ctx.fillRect(0, 760, W, 120); ctx.strokeStyle = rgba(C.line, 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 760); ctx.lineTo(W, 760); ctx.stroke();
  roundRect(ctx, 1240, 640, 560, 26, 6); shape(ctx, '#3E4F6E', rgba(C.line, 0.5), 1.5); ctx.fillStyle = '#34445F'; ctx.fillRect(1280, 666, 18, 160); ctx.fillRect(1742, 666, 18, 160); // tafel
  ctx.beginPath(); ctx.ellipse(1600, 634, 70, 12, 0, 0, 6.283); shape(ctx, '#D8DEE4', '#9AA3B2', 1.5); // bordje
  roundRect(ctx, 1380, 586, 40, 52, 6); shape(ctx, rgba('#AFC0D0', 0.35), '#AFC0D0', 1.5); // beker
  for (let i = 0; i < 3; i++) { roundRect(ctx, 140 + i * 300, 120, 220, 300, 10); ctx.strokeStyle = rgba(C.line, 0.25); ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(250 + i * 300, 120); ctx.lineTo(250 + i * 300, 420); ctx.stroke(); } // ramen
  ctx.restore(); }
// tanden (boven + onder) die kauwen: dicht = 0..1
function B43_tanden(ctx, x, y, w, dicht = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const n = 6, tw = w / n, gap = lerp(120, 0, dicht);
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(0, y + s * (gap / 2 + 40)); roundRect(ctx, x - w / 2 - 20, s < 0 ? -70 : 30, w + 40, 40, 16); ctx.fillStyle = '#C97A7A'; ctx.fill();
    for (let i = 0; i < n; i++) { const tx = x - w / 2 + i * tw + 4; roundRect(ctx, tx, s < 0 ? -36 : -8, tw - 8, 44, 12); shape(ctx, '#F2EFE6', '#BDB49E', 1.5); } ctx.restore(); }
  ctx.restore(); }
function B43_infuus(ctx, x, voet, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, voet); ctx.lineTo(x, voet - h); ctx.lineTo(x + 50, voet - h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 50, voet); ctx.lineTo(x + 50, voet); ctx.stroke(); roundRect(ctx, x + 22, voet - h + 10, 60, 96, 14); shape(ctx, rgba('#E6E1D3', 0.85), '#AFC0D0', 2);
  ctx.fillStyle = rgba(C.oker, 0.55); roundRect(ctx, x + 28, voet - h + 50, 48, 50, 10); ctx.fill(); ctx.strokeStyle = rgba('#E6E1D3', 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + 52, voet - h + 106); ctx.bezierCurveTo(x + 52, voet - h + 260, x - 60, voet - h + 200, x - 150, voet - h + 250); ctx.stroke(); ctx.restore(); }
function B43_bordjes(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < 6; i++) { const px = x + (i % 3) * 110, py = y + Math.floor(i / 3) * 70; ctx.beginPath(); ctx.ellipse(px, py, 46, 13, 0, 0, 6.283); shape(ctx, '#D8DEE4', '#9AA3B2', 1.5); ctx.beginPath(); ctx.ellipse(px, py - 5, 18, 7, 0, 0, 6.283); ctx.fillStyle = C.oker; ctx.fill(); } ctx.restore(); }
// spiercel (vezel) met strepen, koraal gloed als er energie vrijkomt
function B43_spiercel(ctx, x, y, w, h, o = {}) { const { a = 1, gloed = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, h / 2); ctx.fillStyle = rgba('#B9524C', 0.55); ctx.fill();
  if (gloed > 0) { ctx.save(); ctx.shadowColor = C.koraal; ctx.shadowBlur = 30 * gloed; ctx.strokeStyle = rgba(C.koraal, gloed); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); } ctx.strokeStyle = '#D47A70'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); roundRect(ctx, x, y, w, h, h / 2); ctx.clip(); ctx.strokeStyle = rgba('#F0B8A6', 0.35); ctx.lineWidth = 3; for (let xx = x + 10; xx < x + w; xx += 16) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); } ctx.restore();
  [0.25, 0.6, 0.85].forEach(u => { ctx.beginPath(); ctx.ellipse(x + w * u, y + h * 0.78, 16, 7, 0, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); });
  ctx.restore(); }
function B43_kaart(ctx, x, y, w, kop, regels, a = 1, kleur = C.goud) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = 70 + regels.length * 52; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.bgSchema, 0.95), kleur, 2);
  metaText(ctx, kop, x + 36, y + 48, kleur, 'left', 24); regels.forEach((r, i) => text(ctx, r, x + 36, y + 104 + i * 52, fTitel(42), C.text, 'left')); ctx.restore(); }
