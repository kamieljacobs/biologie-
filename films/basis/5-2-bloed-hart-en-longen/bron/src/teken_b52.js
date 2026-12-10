// Basis biologie 5.2 · Bloed, hart en longen — eigen tekeningen (v1.0, 10 dec 2026).
// Gedeelde reekstekeningen (lichaamOrganen, hartSchema, longenSchema, longblaasje, bloedbaan, rodeBloedcellen) komen uit engine/teken_basis.js.
// Eigen in deze film: fiets + fietser (fiets uit Zenuwstelsel 6 overgenomen, berijder met vrije beenstand van het castboek: been1/been2 via IK),
// heuvel (Macro), bord met pols-icoon, pols in close-up (aders lijken blauw door de huid), haarvat in een beenspier (Micro), adem-wolken,
// vuist ter vergelijking, raadselkaart (Andes-dorp, Nederlands fietspad).
const B52 = { lucht: '#3E6FA8', berg: C.berg, sneeuw: C.bergTop, leem: '#B07A52', leemD: '#8E5F3E', lama: '#E8DCC4', lamaD: '#B9A88A', weg: '#4A4E5A',
  ader: '#7E9DB4', vezel: '#8E3E44', vezelR: '#B05A5E', wand: '#D9A0A0' };
const B52_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
function B52_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B52_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
// antwoordlabel: bij Vragen uit zonder 'antwoord x:' (les uit blok 8)
function B52_antw(ctx, s, a = 1) { if (B52_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
function B52_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }
// spreekballon met staartje naar (tx, ty)
function B52_spreek(ctx, x, y, w, h, s, tx, ty, a = 1, px = 38) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 22); ctx.fill(); const bx = clamp(tx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 22, y + h - 2); ctx.lineTo(tx, ty); ctx.lineTo(bx + 22, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }
// gouden ring om de gevolgde rode bloedcel
function B52_ring(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = Math.max(3, r * 0.22); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.stroke(); ctx.restore(); }
// punt langs een polylijn (u 0..1)
function B52_langs(P, u) { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const s = clamp(u, 0, 1) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; }

// ---------- rode bloedcel (schijf met deuk), los ----------
function B52_cel(ctx, x, y, r, kleur = B5.rood, rot = 0, a = 1, plat = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * plat, 0, 0, 6.283); shape(ctx, kleur, _b5mixHex(kleur, '#FFFFFF', 0.35), Math.max(1.5, r * 0.08));
  ctx.beginPath(); ctx.ellipse(0, 0, r * 0.5, r * 0.5 * plat, 0, 0, 6.283); ctx.fillStyle = _b5mixHex(kleur, '#000000', 0.18); ctx.fill(); ctx.restore(); }

// ---------- fiets (zijaanzicht, rijdt naar rechts); overgenomen uit Zenuwstelsel 6 (teken_zen6.js), maten volgen de berijder ----------
// wiel ± 0,19 × lengte; wielbasis ± 0,7 × lengte (fiets ± 1,1 × de lengte van de berijder); cranks ± 0,075 × lengte, trappers 180° uit elkaar.
function b52FietsMaat(id, h) { const P = CAST[id] || {}; const hl = h * (P.lengte || 1), hh = hl / (P.kop || 6.1), Lb = hl - 3.67 * hh;
  const c = 0.075 * hl, bb = c + 0.05 * hl, S = 0.94 * Lb + 0.05 * hl + 0.21 * hh, R = 0.19 * hl;
  return { hl, hh, c, bb, S, R, achter: -0.34 * hl, voor: 0.38 * hl, zadelX: -0.07 * hl, stuurX: 0.31 * hl, stuurY: S + 0.09 * hl }; }
function b52Fiets(ctx, id, x, y, h, o = {}) { const M = b52FietsMaat(id, h); const { a = 1, hoek = 0, rol = 0, kleur = '#3E6E8E' } = o;
  const by = y - M.bb, ry = y - M.R, ax = x + M.achter, vx = x + M.voor, zx = x + M.zadelX, zy = y - M.S, sx = x + M.stuurX, sy = y - M.stuurY;
  const pedal = (an) => [x + Math.sin(an) * M.c, by - Math.cos(an) * M.c, an];
  const res = { zadel: [zx, zy], stuur: [sx, sy], p1: pedal(hoek), p2: pedal(hoek + Math.PI), bb: [x, by], achter: [ax, ry], voor: [vx, ry], M };
  if (a <= 0.01) return res;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const wiel = (cx) => { ctx.strokeStyle = '#1C2230'; ctx.lineWidth = M.R * 0.16; ctx.beginPath(); ctx.arc(cx, ry, M.R * 0.92, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, ry, M.R * 0.8, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = rgba('#AFC0D0', 0.55); ctx.lineWidth = 1.2; for (let k = 0; k < 12; k++) { const an = rol + k * 0.5236; ctx.beginPath(); ctx.moveTo(cx, ry); ctx.lineTo(cx + Math.cos(an) * M.R * 0.8, ry + Math.sin(an) * M.R * 0.8); ctx.stroke(); }
    circ(ctx, cx, ry, M.R * 0.07, '#AFC0D0'); };
  wiel(ax); wiel(vx);
  const ft = Math.max(4, M.hl * 0.018); ctx.strokeStyle = kleur; ctx.lineWidth = ft;
  const zb = [x + M.zadelX * 0.85, y - M.S * 0.86], bh = [x + M.stuurX * 0.86, y - M.stuurY * 0.78], bh2 = [x + M.stuurX * 0.9, y - M.stuurY * 0.9];
  ctx.beginPath(); ctx.moveTo(ax, ry); ctx.lineTo(x, by); ctx.lineTo(zb[0], zb[1]); ctx.lineTo(ax, ry); ctx.moveTo(x, by); ctx.lineTo(bh[0], bh[1]); ctx.lineTo(zb[0], zb[1] + ft); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bh2[0], bh2[1]); ctx.lineTo(bh[0], bh[1]); ctx.quadraticCurveTo(vx - M.R * 0.05, (bh[1] + ry) / 2, vx, ry); ctx.stroke();
  ctx.strokeStyle = '#8FA0B5'; ctx.lineWidth = ft * 0.7; ctx.beginPath(); ctx.moveTo(zb[0], zb[1]); ctx.lineTo(zx, zy + 4); ctx.moveTo(bh2[0], bh2[1]); ctx.lineTo(sx - M.hl * 0.02, sy + 4); ctx.stroke();
  ctx.fillStyle = '#2A2F3E'; ctx.beginPath(); ctx.ellipse(zx - M.hl * 0.005, zy, M.hl * 0.05, M.hl * 0.014, -0.05, 0, 6.283); ctx.fill();
  ctx.strokeStyle = '#2A2F3E'; ctx.lineWidth = ft * 0.9; ctx.beginPath(); ctx.moveTo(sx - M.hl * 0.03, sy + 2); ctx.quadraticCurveTo(sx - M.hl * 0.005, sy - M.hl * 0.012, sx + M.hl * 0.015, sy + M.hl * 0.01); ctx.stroke();
  ctx.strokeStyle = _b5mixHex(kleur, '#000000', 0.15); ctx.lineWidth = ft * 0.6; ctx.beginPath(); ctx.arc(ax, ry, M.R * 1.04, -2.6, -0.5); ctx.stroke();
  ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, by, M.c * 0.55, 0, 6.283); ctx.stroke();
  ctx.strokeStyle = rgba('#AFC0D0', 0.4); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, by - M.c * 0.55); ctx.lineTo(ax, ry - M.R * 0.12); ctx.moveTo(x, by + M.c * 0.55); ctx.lineTo(ax, ry + M.R * 0.12); ctx.stroke();
  for (const p of [res.p2, res.p1]) { ctx.strokeStyle = '#5A6478'; ctx.lineWidth = ft * 0.8; ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(p[0], p[1]); ctx.stroke(); roundRect(ctx, p[0] - M.hl * 0.022, p[1] - 3, M.hl * 0.044, 6, 3); ctx.fillStyle = '#1C2230'; ctx.fill(); }
  ctx.restore(); return res;
}
// berijder + fiets. x = trapas, y = grond, h = lengte berijder (px). o.t, o.cad (omwentelingen/s), o.helling (rad, bergop > 0), o.leun (rad), o.outfit, o.uit
// Benen: twee-botten-IK van de heup (op het zadel) naar de trappers, knie naar voren (zoals _startblok in het castboek); armen via _ik naar het stuur.
function b52Fietser(ctx, id, x, y, h, o = {}) { const { t = 0, cad = 1, a = 1, outfit, uit = 'neutraal', helling = 0, leun = 0.62, kleur = '#3E6E8E' } = o; if (a <= 0.01) return {};
  const P = CAST[id] || {}, H2 = h * (P.lengte || 1), hh = H2 / (P.kop || 6.1), L1 = (H2 - hh * 3.67) / 2, M = b52FietsMaat(id, h);
  const hoek = t * cad * 6.283, rol = hoek * (M.c * 2.4) / M.R;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-helling);
  const F = b52Fiets(ctx, id, 0, 0, h, { hoek, rol, kleur });
  const hip = [F.zadel[0] + hh * 0.02, F.zadel[1] - hh * 0.26];
  const been = (p) => { const ax = p[0] - hh * 0.2, ay = p[1] - hh * 0.12, dx = ax - hip[0], dy = ay - hip[1], dd = Math.min(Math.hypot(dx, dy), L1 * 1.99), phi = Math.atan2(dx, dy), al = Math.acos(dd / (2 * L1)), th = phi + al, kn = 2 * al; return { th, kn, an: -0.15 - (th - kn) }; };
  const hw = hh * (P.heupK || 1.45) * 0.62, d = hh * (P.schouderK ? P.schouderK * 0.68 : 1.25), A1 = hh * 1.32 * (P.armK || 1), A2 = hh * 1.2 * (P.armK || 1);
  const cx = hip[0] + hw * 0.05, shx = cx + d * 0.04 * Math.cos(leun) + hh * 1.75 * Math.sin(leun), shy = hip[1] + d * 0.04 * Math.sin(leun) - hh * 1.75 * Math.cos(leun);
  const ik = (tx, ty) => { const [a1, a2] = _ik(tx - shx, ty - shy, A1, A2); return [a1 - leun, a2 - a1]; };
  const arm = ik(F.stuur[0] - hh * 0.05, F.stuur[1] + hh * 0.02);
  const r = persoon(ctx, id, cx, hip[1] + H2 - hh * 3.45, h, { zij: true, kijk: 1, vrij: true, outfit, uit, t, been1: been(F.p1), been2: been(F.p2), voorover: leun, arm, armVer: ik(F.stuur[0] + hh * 0.08, F.stuur[1] - hh * 0.02) });
  // zadelneus en zadelpen blijven zichtbaar vóór/onder de heup
  ctx.fillStyle = '#2A2F3E'; ctx.beginPath(); ctx.ellipse(F.zadel[0] + M.hl * 0.03, F.zadel[1], M.hl * 0.03, M.hl * 0.012, -0.08, 0, 6.283); ctx.fill();
  ctx.restore();
  const Wp = (pt) => { if (!pt || pt.x == null) return pt; const c = Math.cos(-helling), s = Math.sin(-helling); return Object.assign({}, pt, { x: x + pt.x * c - pt.y * s, y: y + pt.x * s + pt.y * c }); };
  return { hoofd: Wp(r.hoofd), F };
}
// heuvel (Macro): lucht, verre heuvels, helling met fietspad; o.x = afgelegde weg (px) voor het meeschuiven; grond door (x0, y0) met helling (rad)
function b52Heuvel(ctx, o = {}) { const { x = 0, x0 = 960, y0 = 760, helling = 0.12 } = o; const k = Math.tan(helling), gy = (X) => y0 - (X - x0) * k;
  ctx.fillStyle = C.bgMacroSky; ctx.fillRect(0, 0, W, H);
  // verre heuvels (parallax 0,2)
  ctx.fillStyle = '#26384E'; ctx.beginPath(); ctx.moveTo(0, 520); for (let X = 0; X <= W; X += 40) ctx.lineTo(X, 470 - 60 * Math.sin((X + x * 0.2) / 260) - 30 * Math.sin((X + x * 0.2) / 110)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // helling
  ctx.fillStyle = C.bgMacroHill; ctx.beginPath(); ctx.moveTo(0, gy(0) - 10); ctx.lineTo(W, gy(W) - 10); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // fietspad (rood asfalt) en middenstreep die meeschuift
  ctx.fillStyle = '#7A4A3C'; ctx.beginPath(); ctx.moveTo(0, gy(0) - 10); ctx.lineTo(W, gy(W) - 10); ctx.lineTo(W, gy(W) + 34); ctx.lineTo(0, gy(0) + 34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#F2F2EE', 0.5); ctx.lineWidth = 4; for (let i = -1; i < 16; i++) { const X = ((i * 170 - x) % 2720 + 2720) % 2720 - 170; ctx.beginPath(); ctx.moveTo(X, gy(X) + 14); ctx.lineTo(X + 80, gy(X + 80) + 14); ctx.stroke(); }
  // paaltjes en gras op de voorgrond
  ctx.fillStyle = C.bgMacroFront; ctx.beginPath(); ctx.moveTo(0, gy(0) + 34); ctx.lineTo(W, gy(W) + 34); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  for (let i = -1; i < 8; i++) { const X = ((i * 420 - x * 1.0) % 3360 + 3360) % 3360 - 200; const yy = gy(X) - 10; ctx.fillStyle = '#C8D0DA'; ctx.fillRect(X - 5, yy - 70, 10, 70); ctx.fillStyle = C.koraal; ctx.fillRect(X - 5, yy - 70, 10, 14); }
  return gy;
}
// ademwolkje (macro) bij de mond; u = 0..1 levensduur
function b52Adem(ctx, x, y, u, s = 1) { if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha *= 0.55 * (1 - u); ctx.fillStyle = '#E8EEF4';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x + (12 + 40 * u) * s + k * 10 * s, y - k * 6 * s - 10 * u * s, (8 + 14 * u) * s * (1 - k * 0.2), 0, 6.283); ctx.fill(); } ctx.restore(); }
// hartslag-teller: klein hartje + getal; klop 0..1
function b52Teller(ctx, x, y, n, a = 1, klop = 0, sub = 'per minuut') { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const s = 1 + 0.12 * klop; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = B5.rood; ctx.beginPath(); ctx.moveTo(0, 22); ctx.bezierCurveTo(-46, -6, -30, -44, 0, -22); ctx.bezierCurveTo(30, -44, 46, -6, 0, 22); ctx.fill(); ctx.restore();
  text(ctx, String(n), x + 54, y + 20, fTitel(64), C.text, 'left'); ctx.font = fTitel(64); const w = ctx.measureText(String(n)).width; text(ctx, sub, x + 66 + w, y + 18, fTekst(30, 600), C.text2, 'left'); ctx.restore(); }

// ---------- bord met pols-icoon (klas) ----------
function b52Bord(ctx, x, y, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 10); shape(ctx, '#23413A', '#8C7A5A', 10); ctx.restore(); }
// onderarm + hand van bovenaf, handpalm boven, vingers naar rechts; twee vingers (van de andere hand) op de pols aan de duimkant. s = schaal (1 → arm ± 700 px)
function b52Pols(ctx, x, y, s = 1, o = {}) { const { a = 1, vingers = 0, aders = 1, huid = '#D9A982', klop = 0 } = o; if (a <= 0.01) return { pols: [x + 330 * s, y - 40 * s], ader: [x + 250 * s, y + 18 * s] };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); const huidS = _b5mixHex(huid, '#3A2418', 0.16), huidL = _b5mixHex(huid, '#FFFFFF', 0.12);
  // onderarm (van links in beeld) en hand
  ctx.fillStyle = huid; ctx.beginPath(); ctx.moveTo(-120, -95); ctx.bezierCurveTo(120, -92, 300, -80, 400, -74); ctx.bezierCurveTo(470, -88, 560, -96, 640, -84); ctx.bezierCurveTo(720, -76, 760, -40, 760, 0);
  ctx.bezierCurveTo(760, 44, 720, 78, 640, 84); ctx.bezierCurveTo(560, 94, 470, 88, 400, 76); ctx.bezierCurveTo(300, 84, 120, 96, -120, 100); ctx.closePath(); ctx.fill();
  // vingers
  [[-62, 150], [-20, 175], [22, 168], [60, 140]].forEach(([dy, L]) => { roundRect(ctx, 720, dy - 18, L, 36, 18); ctx.fillStyle = huid; ctx.fill(); });
  ctx.fillStyle = huidS; ctx.globalAlpha *= 0.5; ctx.beginPath(); ctx.ellipse(600, 0, 120, 60, 0, 0, 6.283); ctx.fill(); ctx.globalAlpha /= 0.5; // handpalm
  ctx.strokeStyle = huidS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(420, -60); ctx.quadraticCurveTo(430, 0, 420, 60); ctx.stroke(); // polsplooi
  // aders: lijken blauwgroen door de huid heen (geen bloedkleur!)
  B52_laag(ctx, aders, () => { ctx.strokeStyle = rgba(B52.ader, 0.75); ctx.lineCap = 'round';
    [[[-120, 20], [100, 14], [250, 18], [400, 30], [520, 20]], [[-120, -30], [80, -36], [200, -20], [330, 8]], [[160, 60], [260, 40], [360, 46]]].forEach((L, i) => { ctx.lineWidth = i === 0 ? 11 : 8; ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]); for (let k = 1; k < L.length; k++) { const m = [(L[k - 1][0] + L[k][0]) / 2, (L[k - 1][1] + L[k][1]) / 2]; ctx.quadraticCurveTo(L[k - 1][0], L[k - 1][1], m[0], m[1]); } ctx.lineTo(L[L.length - 1][0], L[L.length - 1][1]); ctx.stroke(); });
    ctx.strokeStyle = rgba(huidL.startsWith('#') ? huidL : '#E8C8A8', 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(100, 8); ctx.lineTo(250, 12); ctx.stroke(); });
  // twee vingers van de andere hand op de pols (duimkant = boven in beeld)
  B52_laag(ctx, vingers, () => { const py = -50 + 3 * klop; ctx.fillStyle = huidS; ctx.beginPath(); ctx.moveTo(150, -210); ctx.quadraticCurveTo(250, -200, 320, -110); ctx.lineTo(300, -60); ctx.quadraticCurveTo(220, -140, 120, -160); ctx.closePath(); ctx.fill();
    roundRect(ctx, 290, py - 60, 34, 84, 17); ctx.fillStyle = huid; ctx.fill(); ctx.strokeStyle = huidS; ctx.lineWidth = 2; ctx.stroke(); roundRect(ctx, 328, py - 64, 34, 88, 17); ctx.fillStyle = huid; ctx.fill(); ctx.stroke(); });
  ctx.restore(); return { pols: [x + 330 * s, y - 40 * s], ader: [x + 250 * s, y + 18 * s] }; }
// doorsnede van een ader onder de huid (voor in een zoomcirkel): huidlaag boven, ader met donkerrood bloed en rode bloedcellen
function b52AderDoorHuid(ctx, cx, cy, r, o = {}) { const { t = 0, a = 1, kleur = B5.donker } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#5A3A34'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); // weefsel
  ctx.fillStyle = '#D9A982'; ctx.fillRect(cx - r, cy - r, 2 * r, r * 0.42); ctx.fillStyle = '#C08A68'; ctx.fillRect(cx - r, cy - r + r * 0.42, 2 * r, r * 0.12); // huid
  const vy = cy + r * 0.12, vh = r * 0.62; ctx.fillStyle = B52.wand; ctx.fillRect(cx - r, vy - vh / 2 - 10, 2 * r, vh + 20); ctx.fillStyle = kleur; ctx.fillRect(cx - r, vy - vh / 2, 2 * r, vh);
  for (let i = 0; i < 9; i++) { const ph = ((t * 0.12 + i / 9) % 1), xx = cx - r + ph * 2 * r * 1.1, yy = vy + (hash(i * 3) - 0.5) * vh * 0.55; B52_cel(ctx, xx, yy, r * 0.12, _b5mixHex(kleur, '#000000', 0.08), 0.3 + i, 1, 0.55 + 0.4 * hash(i)); }
  ctx.restore(); return { ader: [cx, vy], huid: [cx, cy - r * 0.78] }; }

// ---------- haarvat in een beenspier (Micro, in een zoomcirkel met straal r) ----------
// Spiervezels boven en onder (lange cellen met dwarsstreepjes), een haarvat ertussen; rode bloedcellen één voor één (cel ± 7,5 µm in een haarvat
// van ± 8 µm). o.uit 0..1 = teal stipjes gaan de spiercellen in; o.in 0..1 = grijze stipjes gaan het bloed in; o.volg = positie (0..1) van de
// gemarkeerde cel langs het haarvat (null = geen); o.kleurVolg = kleur van de gemarkeerde cel. Geeft {haarvat, spier, volg} terug.
function b52Haarvat(ctx, cx, cy, r, o = {}) { const { t = 0, a = 1, uit = 0, inn = 0, volg = null, kleurVolg = B5.rood, kleur = B5.rood, snel = 1 } = o;
  const vh = r * 0.2, cr = vh * 0.46, ank = { haarvat: [cx, cy], spier: [cx - r * 0.3, cy - r * 0.55], spier2: [cx, cy + r * 0.5], volg: null };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = C.bgMicro; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  // spiervezels
  const vezel = (y0, hgt) => { roundRect(ctx, cx - r * 1.1, y0, r * 2.2, hgt, hgt * 0.45); shape(ctx, B52.vezel, B52.vezelR, 2); ctx.strokeStyle = rgba(B52.vezelR, 0.35); ctx.lineWidth = 2; for (let X = cx - r; X < cx + r; X += 18) { ctx.beginPath(); ctx.moveTo(X, y0 + 6); ctx.lineTo(X, y0 + hgt - 6); ctx.stroke(); } };
  vezel(cy - r * 0.92, r * 0.34); vezel(cy - r * 0.52, r * 0.34); vezel(cy + r * 0.18, r * 0.34); vezel(cy + r * 0.58, r * 0.34);
  // haarvat
  ctx.fillStyle = B52.wand; ctx.fillRect(cx - r * 1.1, cy - vh / 2 - 7, r * 2.2, vh + 14); ctx.fillStyle = rgba(B5.plasma, 0.55); ctx.fillRect(cx - r * 1.1, cy - vh / 2, r * 2.2, vh);
  // rode bloedcellen één voor één (van links naar rechts)
  const n = 7, gap = (2 * r * 1.2) / n;
  for (let i = 0; i < n; i++) { const xx = cx - r * 1.1 + ((t * 70 * snel + i * gap) % (2 * r * 1.2)); B52_cel(ctx, xx, cy, cr, kleur, 0, 1, 1); }
  // stipjes: teal uit het bloed de spiercellen in, grijs uit de spiercellen het bloed in
  for (let k = 0; k < 16; k++) { const ph = ((t * 0.35 + hash(k * 7)) % 1), sx = cx - r * 0.85 + hash(k * 3) * r * 1.7, up = k % 2 ? -1 : 1;
    if (uit > 0.01) circ(ctx, sx + ph * 20, cy + up * ph * r * 0.5, 7, rgba(C.teal, uit * (1 - ph * 0.6)));
    if (inn > 0.01) circ(ctx, sx - 30 + ph * 14, cy + up * (r * 0.5 - ph * r * 0.5), 6, rgba(B5.co2, inn * (0.4 + 0.6 * ph))); }
  // gemarkeerde cel
  if (volg != null) { const xx = cx - r * 1.1 + volg * r * 2.2; B52_cel(ctx, xx, cy, cr, kleurVolg, 0, 1, 1); B52_ring(ctx, xx, cy, cr * 1.35); ank.volg = [xx, cy]; }
  ctx.restore(); return ank; }

// ---------- adem-wolk met stipjes (zuurstof teal, koolstofdioxide grijs), per 100 deeltjes lucht ----------
// nT = aantal teal stipjes, nG = aantal grijze; de rest (stikstof) als lichte stipjes
function b52Wolk(ctx, cx, cy, rx, ry, nT, nG, o = {}) { const { a = 1, t = 0, rest = 30 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); for (let k = 0; k < 8; k++) { const an = k * 0.785; ctx.moveTo(cx + Math.cos(an) * rx * 0.55 + rx * 0.45, cy + Math.sin(an) * ry * 0.55); ctx.arc(cx + Math.cos(an) * rx * 0.55, cy + Math.sin(an) * ry * 0.55, rx * 0.45, 0, 6.283); }
  ctx.fillStyle = rgba('#DCE6F0', 0.12); ctx.fill();
  const N = nT + nG + rest; for (let i = 0; i < N; i++) { const an = hash(i * 5 + 1) * 6.283, dd = Math.sqrt(hash(i * 5 + 2)) * 0.82, w = wander(i + 50, t, 6, 0.4); const x = cx + Math.cos(an) * dd * rx + w.x, y = cy + Math.sin(an) * dd * ry + w.y;
    if (i < nT + nG) circ(ctx, x, y, 11, i < nT ? C.teal : B5.co2); else circ(ctx, x, y, 6, null, rgba('#BFD3E6', 0.35), 1.5); }
  ctx.restore(); }

// ---------- vuist (± 12 cm, ter vergelijking met het hart), vooraanzicht ----------
function b52Vuist(ctx, x, y, s, o = {}) { const { a = 1, huid = '#D9A982' } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); const hs = _b5mixHex(huid, '#3A2418', 0.18);
  roundRect(ctx, -50, -40, 100, 90, 30); ctx.fillStyle = huid; ctx.fill(); for (let i = 0; i < 4; i++) { roundRect(ctx, -50 + i * 25, -56, 24, 40, 12); ctx.fillStyle = huid; ctx.fill(); ctx.strokeStyle = hs; ctx.lineWidth = 2; ctx.stroke(); }
  roundRect(ctx, -58, -8, 52, 26, 13); ctx.fillStyle = _b5mixHex(huid, '#FFFFFF', 0.06); ctx.fill(); ctx.strokeStyle = hs; ctx.stroke(); roundRect(ctx, -34, 46, 68, 60, 14); ctx.fillStyle = huid; ctx.fill(); ctx.restore(); }

// ---------- raadselkaart: Andes-dorp (lemen huizen, lama's, bergen) ----------
function b52Lama(ctx, x, y, s, kijk = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * kijk, s); ctx.fillStyle = B52.lama; ctx.strokeStyle = B52.lamaD; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, -60, 55, 30, 0, 0, 6.283); ctx.fill(); // lijf
  [-38, -20, 22, 40].forEach(dx => { ctx.fillRect(dx - 6, -40, 12, 40); });
  ctx.beginPath(); ctx.moveTo(34, -78); ctx.lineTo(50, -150); ctx.lineTo(66, -150); ctx.lineTo(54, -70); ctx.closePath(); ctx.fill(); // nek
  ctx.beginPath(); ctx.ellipse(66, -152, 22, 12, 0.2, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.moveTo(52, -160); ctx.lineTo(50, -182); ctx.lineTo(58, -162); ctx.moveTo(60, -162); ctx.lineTo(62, -184); ctx.lineTo(66, -160); ctx.fill();
  circ(ctx, 72, -156, 3, '#2A2F3E'); ctx.beginPath(); ctx.ellipse(-56, -66, 8, 14, -0.4, 0, 6.283); ctx.fill(); ctx.restore(); }
function b52Andes(ctx, x, y, w, h, o = {}) { const { a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); ctx.save(); ctx.clip();
  ctx.fillStyle = B52.lucht; ctx.fillRect(x, y, w, h);
  // bergen met sneeuw
  [[0.18, 0.62, 0.3], [0.5, 0.48, 0.38], [0.84, 0.58, 0.3]].forEach(([fx, fy, fw]) => { const bx = x + fx * w, by = y + fy * h, bw = fw * w; ctx.fillStyle = B52.berg; ctx.beginPath(); ctx.moveTo(bx - bw, y + h * 0.78); ctx.lineTo(bx, y + h * (fy - 0.36)); ctx.lineTo(bx + bw, y + h * 0.78); ctx.closePath(); ctx.fill();
    ctx.fillStyle = B52.sneeuw; ctx.beginPath(); ctx.moveTo(bx, y + h * (fy - 0.36)); ctx.lineTo(bx - bw * 0.22, y + h * (fy - 0.25)); ctx.lineTo(bx - bw * 0.08, y + h * (fy - 0.27)); ctx.lineTo(bx + bw * 0.04, y + h * (fy - 0.23)); ctx.lineTo(bx + bw * 0.22, y + h * (fy - 0.25)); ctx.closePath(); ctx.fill(); });
  // hoogvlakte
  ctx.fillStyle = '#7A7A4E'; ctx.fillRect(x, y + h * 0.72, w, h * 0.28); ctx.fillStyle = '#6A6A42'; ctx.fillRect(x, y + h * 0.86, w, h * 0.14);
  // lemen huisjes
  [[0.08, 0.16], [0.26, 0.2], [0.62, 0.15]].forEach(([fx, fw], i) => { const hx = x + fx * w, hw = fw * w, hy = y + h * 0.8, hh2 = h * 0.13; ctx.fillStyle = B52.leem; ctx.fillRect(hx, hy - hh2, hw, hh2); ctx.fillStyle = B52.leemD; ctx.fillRect(hx - 6, hy - hh2 - 10, hw + 12, 12); ctx.fillStyle = '#3A2A22'; ctx.fillRect(hx + hw * 0.4, hy - hh2 * 0.6, hw * 0.18, hh2 * 0.6); });
  b52Lama(ctx, x + w * 0.5, y + h * 0.9, h / 700, 1, t); b52Lama(ctx, x + w * 0.88, y + h * 0.92, h / 820, -1, t);
  ctx.restore(); roundRect(ctx, x, y, w, h, 16); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
// klein kaartje: Nederlands fietspad in de polder (vlak)
function b52Polder(ctx, x, y, w, h, o = {}) { const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 14); ctx.save(); ctx.clip();
  ctx.fillStyle = '#4F7FB0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#4E7A44'; ctx.fillRect(x, y + h * 0.58, w, h * 0.42); ctx.fillStyle = '#7A4A3C'; ctx.beginPath(); ctx.moveTo(x + w * 0.42, y + h * 0.58); ctx.lineTo(x + w * 0.5, y + h * 0.58); ctx.lineTo(x + w * 0.75, y + h); ctx.lineTo(x + w * 0.2, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8EEF4'; ctx.fillRect(x + w * 0.78, y + h * 0.3, 6, h * 0.3); ctx.save(); ctx.translate(x + w * 0.78 + 3, y + h * 0.3); for (let k = 0; k < 3; k++) { ctx.rotate(2.094); ctx.fillRect(-2, 0, 4, h * 0.2); } ctx.restore(); // windmolen
  ctx.restore(); roundRect(ctx, x, y, w, h, 14); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }

// persoon van opzij die met twee vingers de pols van de andere arm voelt (review 1, punt 3). u 0..1 = van armen omlaag naar pols voelen.
// Verre arm: onderarm voor het lichaam omhoog; nabije arm: hand via _ik naar die pols. Geeft de pols {x,y} terug.
function b52PolsVoelen(ctx, id, x, y, h, o = {}) { const { kijk = 1, u = 1, t = 0, uit = 'neutraal', a = 1, outfit } = o;
  const P = CAST[id] || {}, H2 = h * (P.lengte || 1), hh = H2 / (P.kop || 6.1), d = hh * (P.schouderK ? P.schouderK * 0.68 : 1.25), A1 = hh * 1.32 * (P.armK || 1), A2 = hh * 1.2 * (P.armK || 1);
  const sx = d * 0.04, sy = -H2 + hh * 1.70; // schouder t.o.v. (x, y)
  const e = ease(u), fa1 = lerp(0.05, 0.12, e), fa2 = lerp(0.05, 1.5, e); // verre arm: bovenarm iets naar voren, onderarm omhoog naar voren
  const ex = sx + Math.sin(fa1) * A1, ey = sy + Math.cos(fa1) * A1, wx = ex + Math.sin(fa1 + fa2) * A2 * 0.82, wy = ey + Math.cos(fa1 + fa2) * A2 * 0.82;
  const [n1, n2] = _ik(wx + hh * 0.05 - sx, wy - hh * 0.06 - sy, A1, A2), near = [lerp(0.05, n1, e), lerp(0.05, n2 - n1, e)];
  persoon(ctx, id, x, y, h, { zij: true, kijk, t, uit, a, outfit, arm: near, armVer: [fa1, fa2] });
  return { x: x + kijk * wx, y: y + wy };
}
// eenheden niet in hoofdletters (les blok 8): maatregel met text()
function B52_maat(ctx, s, x, y, a = 1, align = 'left', px = 26) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; text(ctx, s, x, y, fTekst(px, 600), C.grain, align); ctx.restore(); }
