// teken_b73.js — eigen tekeningen voor Basis biologie 7.3 Evolutie: variatie en selectie (11 dec 2026).
// Gedeeld uit teken_basis.js blok 7: poel() (cold open). populatieRij() kent geen vinken: daarom B73_rij() met de middelste
// grondvink uit de dierenbibliotheek (lib_dieren.js, grondvink(), goedgekeurd), snavelhoogte in mm (o.snavel).
// Schaal vink: s = 1 → 1 cm ≈ 21,6 px (grondvink ± 12,5 cm ≈ 270 px). Zaad: klein ± 2 mm, Tribulus ± 8 mm.
// Kleurtaal: de eigenschap in focus (snavelhoogte) goud: gouden snavel (o.goud) en/of een gouden meetstreepje onder de vink.

const B73 = { lucht: '#1E2E4A', zee: '#2A5F96', zeeL: '#3D74A8', rots: '#7A6450', rotsD: '#5E4C3C', rotsL: '#957B62', lava: '#4A4038',
  struik: '#6F8F5A', struikD: '#56714A', dor: '#9A8462', dorD: '#7A6850', zand: '#B39A74', kaart: '#22324F', kaartR: '#8FA0B5',
  cm: 21.6 }; // px per cm bij s = 1

// ---------- vink ----------
// B73_vink(ctx, x, y, s, mm, o): grondvink staand, naar rechts. o.goud: gouden snavel (eigenschap in focus) · o.meter: gouden
// meetstreepje onder de voeten (hoogte ∝ mm) · o.a · o.houding/o.pik/o.kraak (pikken/kraken) · o.kijk · o.kleed
function B73_vink(ctx, x, y, s, mm, o = {}) { const a = o.a ?? 1; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  grondvink(ctx, x, y, s, { snavel: mm, kijk: o.kijk || 1, houding: o.houding, pik: o.pik, kraak: o.kraak, kleed: o.kleed, snavelKleur: o.goud ? C.goud : null });
  if (o.meter) { const hb = (mm - 6) * 9 * s, mx = x + (o.kijk || 1) * 20 * s; ctx.fillStyle = rgba(C.goud, 0.25); ctx.fillRect(mx - 7 * s, y + 14 * s, 14 * s, 5 * 9 * s * 1.1);
    ctx.fillStyle = C.goud; ctx.fillRect(mx - 7 * s, y + 14 * s + 5 * 9 * s * 1.1 - hb * 0.9, 14 * s, hb * 0.9); }
  ctx.restore();
  return { snavel: [x + (o.kijk || 1) * 50 * s, y - 111 * s], tip: [x + (o.kijk || 1) * 68 * s, y - 111 * s], basisOnder: [x + (o.kijk || 1) * 35 * s, y - 96 * s], kop: [x + (o.kijk || 1) * 30 * s, y - 112 * s], box: [x - 130 * s, y - 140 * s, x + 80 * s, y + 10 * s] };
}

// rij/raster van vinken. mms = snavelhoogtes in mm. o.cols (standaard alles op één rij), o.s, o.dx, o.dy, o.weg = indices die
// wegvliegen/sterven (krimpen tot niets, nooit doorzichtig) met o.wegU 0..1, o.goud (true of lijst indices), o.meter, o.a,
// o.licht = indices met een gouden ring onder de voeten
function B73_rij(ctx, cx, cy, mms, o = {}) { const n = mms.length, cols = o.cols || n, rows = Math.ceil(n / cols), s = o.s || 0.8;
  const dx = o.dx || 260 * s, dy = o.dy || 230 * s, pos = [];
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), nInRij = Math.min(cols, n - r * cols);
    const x = cx + (c - (nInRij - 1) / 2) * dx + 40 * s, y = cy + (r - (rows - 1) / 2) * dy + 60 * s; pos.push([x, y]);
    let sk = 1; if (o.weg && o.weg.includes(i)) sk = 1 - ease(o.wegU ?? 0); if (sk <= 0.02) continue;
    if (o.licht && o.licht.includes(i)) { ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * (o.lichtA ?? 1); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x - 20 * s, y + 6 * s, 120 * s, 22 * s, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }
    const goud = o.goud === true || (Array.isArray(o.goud) && o.goud.includes(i));
    B73_vink(ctx, x, y, s * sk, mms[i], { goud, meter: o.meter && sk > 0.98, a: o.a, kijk: o.kijk });
  }
  return { pos };
}

// ---------- landschap ----------
// Daphne Major: kleine kale tufkegel met krater, in de oceaan. o.droog 0..1 (struiken verdorren) · o.a · (x, y) = voet midden, w = breedte
function B73_eiland(ctx, x, y, w, o = {}) { const a = o.a ?? 1; if (a <= 0.01) return; const d = o.droog || 0, h = w * 0.36;
  ctx.save(); ctx.globalAlpha *= a;
  const P = [[-0.5, 0], [-0.42, -0.18], [-0.3, -0.55], [-0.2, -0.86], [-0.12, -0.97], [-0.04, -0.9], [0.06, -0.92], [0.16, -1], [0.26, -0.8], [0.36, -0.45], [0.46, -0.15], [0.52, 0]];
  ctx.beginPath(); P.forEach(([u, v], i) => { const px = x + u * w, py = y + v * h; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); ctx.fillStyle = B73.rots; ctx.fill();
  // schaduwkant en krater
  ctx.beginPath(); [[0.16, -1], [0.26, -0.8], [0.36, -0.45], [0.46, -0.15], [0.52, 0], [0.1, 0], [0.12, -0.5]].forEach(([u, v], i) => { const px = x + u * w, py = y + v * h; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); ctx.fillStyle = B73.rotsD; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 0.02 * w, y - 0.9 * h, 0.12 * w, 0.035 * h, 0, 0, 6.283); ctx.fillStyle = B73.lava; ctx.fill();
  // lichte lagen tuf
  ctx.strokeStyle = rgba(B73.rotsL, 0.5); ctx.lineWidth = 2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - (0.5 - k * 0.07) * w, y - k * 0.2 * h); ctx.quadraticCurveTo(x, y - k * 0.2 * h - 8, x + (0.46 - k * 0.06) * w, y - k * 0.2 * h + 4); ctx.stroke(); }
  // struiken / cactussen: groen → dor
  for (let i = 0; i < 16; i++) { const u = -0.4 + hash(i * 3.3) * 0.8, v = -0.08 - hash(i * 7.1) * 0.65; const bound = 1 - Math.abs(u) * 1.6; if (-v > bound * 0.95) continue;
    const px = x + u * w, py = y + v * h, r = w * (0.008 + 0.008 * hash(i * 2.2)); ctx.fillStyle = _b7mix(B73.struik, B73.dor, d); ctx.beginPath(); ctx.ellipse(px, py, r * 1.4, r, 0, 0, 6.283); ctx.fill(); }
  // branding
  ctx.strokeStyle = rgba('#E6EEF4', 0.55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 0.52 * w, y + 2); ctx.quadraticCurveTo(x, y + 10, x + 0.54 * w, y + 2); ctx.stroke();
  ctx.restore();
}
function B73_zeeLucht(ctx, horizon, o = {}) { ctx.fillStyle = B73.lucht; ctx.fillRect(0, 0, W, horizon); ctx.fillStyle = B73.zee; ctx.fillRect(0, horizon, W, H - horizon);
  ctx.strokeStyle = rgba(B73.zeeL, 0.6); ctx.lineWidth = 2; for (let k = 0; k < 7; k++) { const yy = horizon + 30 + k * 45, off = ((o.t || 0) * 12 + k * 90) % 200; ctx.beginPath(); for (let xx = -200 + off; xx < W; xx += 200) { ctx.moveTo(xx, yy); ctx.lineTo(xx + 70, yy); } ctx.stroke(); } }

// grond onder de vinken (lavagruis met wat planten; o.droog: kale bodem en verdorde plantjes) binnen een kader (x, y, w, h)
function B73_grond(ctx, x, y, w, h, o = {}) { const d = o.droog || 0; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#26354F'; ctx.fillRect(x, y, w, h); // lucht in het kader
  const gy = y + h * (o.grondY ?? 0.78); ctx.fillStyle = _b7mix('#5E5244', '#6E5E4A', d); ctx.fillRect(x, gy, w, h);
  for (let i = 0; i < 70; i++) { const px = x + hash(i * 1.7) * w, py = gy + 6 + hash(i * 2.9) * (y + h - gy - 6), r = 2 + hash(i * 4.1) * 5; ctx.fillStyle = hash(i) > 0.5 ? B73.rotsD : B73.rotsL; ctx.beginPath(); ctx.ellipse(px, py, r * 1.3, r * 0.8, 0, 0, 6.283); ctx.fill(); }
  // lage plantjes (Tribulus-matten) aan de horizon van het kader
  for (let i = 0; i < 9; i++) { const px = x + (0.06 + i * 0.11 + 0.03 * hash(i)) * w; ctx.fillStyle = _b7mix(B73.struik, B73.dor, d); for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(px + (k - 2) * 9, gy - 2 - (k % 2) * 4, 9, 5 * (1 - 0.5 * d), (k - 2) * 0.3, 0, 6.283); ctx.fill(); } }
  ctx.restore(); return { grondY: gy };
}

// ---------- zaden ----------
// klein zacht zaadje (± 2 mm): s = px per cm
function B73_zaadKlein(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, 0.11 * s, 0.07 * s, 0.4, 0, 6.283); ctx.fillStyle = '#D8C49A'; ctx.fill(); ctx.restore(); }
// Tribulus-vruchtdeel (± 8 mm, hard, met twee grote en kleine stekels): s = px per cm; o.open 0..1 = opengekraakt (zaadjes zichtbaar)
function B73_tribulus(ctx, x, y, s, o = {}) { const a = o.a ?? 1; if (a <= 0.01) return; const r = 0.4 * s, op = o.open || 0; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.hoek || 0);
  const kl = '#A88E62', kd = '#7E6846';
  // stekels
  ctx.strokeStyle = kd; ctx.lineWidth = Math.max(1.5, 0.05 * s); ctx.lineCap = 'round';
  [[-0.5, -1.0, -0.9, -1.7], [0.45, -1.0, 0.95, -1.6], [-0.9, 0.2, -1.35, 0.35], [0.9, 0.25, 1.3, 0.45], [0, 0.95, 0, 1.3]].forEach(([x1, y1, x2, y2]) => { ctx.beginPath(); ctx.moveTo(x1 * r, y1 * r * 0.7); ctx.lineTo(x2 * r, y2 * r * 0.7); ctx.stroke(); });
  // romp (twee helften die openklappen)
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * op * r * 0.5, 0); ctx.rotate(k * op * 0.35); ctx.beginPath(); ctx.ellipse(k * r * 0.25, 0, r * 0.62, r * 0.82, 0, 0, 6.283); ctx.fillStyle = k < 0 ? kl : _b7mix(kl, kd, 0.3); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 6; i++) { ctx.fillStyle = kd; ctx.beginPath(); ctx.arc((hash(i) - 0.5) * r, (hash(i + 3) - 0.5) * r * 1.2, Math.max(1, 0.04 * s), 0, 6.283); ctx.fill(); }
  if (op > 0.2) { ctx.fillStyle = '#E8D7A8'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, (i - 1) * r * 0.45, r * 0.16 * op, r * 0.12, 0, 0, 6.283); ctx.fill(); } }
  ctx.restore(); }

// ---------- kaders, kaartjes ----------
function B73_kader(ctx, x, y, w, h, o = {}) { const a = o.a ?? 1; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); ctx.strokeStyle = o.kleur || C.line; ctx.lineWidth = o.lw || 2; ctx.stroke();
  if (o.maat) { ctx.font = fTekst(26, 600); ctx.fillStyle = C.text2; ctx.textAlign = 'right'; ctx.fillText(o.maat, x + w - 18, y + h - 16); }
  ctx.restore(); }
// verklaring die afvalt: kaartje met de misvatting, u = 0..1 streep, dan het label 'VALT AF'
function B73_kaartAf(ctx, x, y, w, tekst, a, u) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = 96;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 14); ctx.fillStyle = B73.kaart; ctx.fill(); ctx.strokeStyle = B73.kaartR; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, tekst, x, y + 12, fTekst(34, 600), C.text, 'center');
  if (u > 0) { ctx.font = fTekst(34, 600); const tw = ctx.measureText(tekst).width; ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - tw / 2 - 10, y + 2); ctx.lineTo(x - tw / 2 - 10 + (tw + 20) * ease(u), y + 2); ctx.stroke();
    if (u > 0.9) { ctx.globalAlpha *= ease((u - 0.9) / 0.1); metaText(ctx, 'valt af', x + w / 2 - 16, y - h / 2 - 14, C.koraal, 'right', 26); } }
  ctx.restore(); }
// begrip ≥ 5 s in beeld
function B73_begrip(ctx, s, x, y, a, col = C.goud) { if (a <= 0.01) return; tag(ctx, s, x, y, col, a, 'center', 40); }

// ---------- personen ----------
// docent met een foto van de rij vinken in de hand, de leerling ernaast (kleine Macro-kaart). kx, ky = linksboven, w × h.
// Schaal in het kader: personen 1,65 m (leerling) = 0,82 h. o.wijs: docent wijst met de foto. o.ballon: tekst in spreekballon.
function B73_docentKader(ctx, kx, ky, w, h, o = {}) { const a = o.a ?? 1; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, kx, ky, w, h, 16); ctx.fillStyle = '#24344F'; ctx.fill(); ctx.save(); ctx.clip();
  ctx.fillStyle = '#2E4636'; ctx.fillRect(kx, ky + h * 0.86, w, h * 0.14); // gras bij de poel
  const vy = ky + h * 0.93, ph = h * 0.82;
  persoon(ctx, 'noor', kx + w * 0.8, vy, ph * 0.97, { outfit: 'buiten', kijk: -1, uit: o.uitNoor || 'neutraal', t: o.t || 0, pose: o.poseNoor || 'staan' });
  const fw = w * 0.2, fh = fw * 0.66;
  const foto = (c, hx, hy) => { c.save(); c.translate(hx + fw * 0.5 - 8, hy - fh * 0.2); c.rotate(o.wijs ? -0.3 : -0.08); roundRect(c, -fw / 2, -fh / 2, fw, fh, 4); c.fillStyle = '#F2F2EE'; c.fill();
    c.fillStyle = '#C8B89A'; c.fillRect(-fw / 2 + 4, fh * 0.12, fw - 8, fh * 0.3);
    for (let i = 0; i < 4; i++) grondvink(c, -fw * 0.3 + i * fw * 0.2, fh * 0.16, fw / 1000, { snavel: 8.5 + i * 0.7 });
    c.restore(); };
  persoon(ctx, 'visser', kx + w * 0.3, vy, ph, { outfit: 'school', kijk: 1, pose: 'vasthouden', uit: 'blij', t: o.t || 0, hold: foto });
  ctx.restore();
  roundRect(ctx, kx, ky, w, h, 16); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  return { mond: [kx + w * 0.3, ky + h * 0.2] };
}
// spreekballon met staartje (wat een personage zegt; geen denkwolk). (x, y) = punt van het staartje
function B73_ballon(ctx, s, x, y, a = 1, o = {}) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTekst(o.px || 32, 600);
  const tw = ctx.measureText(s).width, bw = tw + 44, bh = (o.px || 32) + 30, bx = x - bw * (o.links ? 0.15 : 0.5), by = y - bh - 22;
  roundRect(ctx, bx, by, bw, bh, 18); ctx.fillStyle = '#F2F2EE'; ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 12, by + bh - 1); ctx.lineTo(x, y); ctx.lineTo(x + 12, by + bh - 1); ctx.fill();
  text(ctx, s, bx + bw / 2, by + bh / 2 + (o.px || 32) * 0.36, fTekst(o.px || 32, 600), '#121A26', 'center'); ctx.restore(); }

// ---------- raadsel ----------
function B73_tafel(ctx, x, y, w) { ctx.fillStyle = '#6E5A44'; ctx.fillRect(x - w / 2, y, w, 16); ctx.fillStyle = '#5A4836'; ctx.fillRect(x - w / 2 + 20, y + 16, 14, 250); ctx.fillRect(x + w / 2 - 34, y + 16, 14, 250); }
function B73_doosje(ctx, x, y, s) { roundRect(ctx, x - 40 * s, y - 56 * s, 80 * s, 56 * s, 4 * s); ctx.fillStyle = '#E8ECF0'; ctx.fill(); ctx.fillStyle = C.teal; ctx.fillRect(x - 40 * s, y - 40 * s, 80 * s, 12 * s); }
function B73_kalender(ctx, x, y, w, vinkjes, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = w * 0.8; roundRect(ctx, x, y, w, h, 8); ctx.fillStyle = '#F2F2EE'; ctx.fill(); ctx.fillStyle = C.koraal; ctx.fillRect(x, y, w, h * 0.16);
  const cw = w / 7, ch = (h * 0.8) / 2; for (let i = 0; i < 14; i++) { const cx = x + (i % 7) * cw, cy = y + h * 0.18 + Math.floor(i / 7) * ch; ctx.strokeStyle = '#B8BEC8'; ctx.lineWidth = 1; ctx.strokeRect(cx + 2, cy + 2, cw - 4, ch - 4);
    if (i < vinkjes) { ctx.strokeStyle = C.groen; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + cw * 0.25, cy + ch * 0.5); ctx.lineTo(cx + cw * 0.45, cy + ch * 0.7); ctx.lineTo(cx + cw * 0.78, cy + ch * 0.3); ctx.stroke(); } }
  ctx.restore(); }
function B73_bank(ctx, x, y, w) { roundRect(ctx, x - w / 2, y - 150, w, 150, 18); ctx.fillStyle = '#5E6E8A'; ctx.fill(); roundRect(ctx, x - w / 2 - 20, y - 110, 50, 110, 14); ctx.fill(); roundRect(ctx, x + w / 2 - 30, y - 110, 50, 110, 14); ctx.fill();
  roundRect(ctx, x - w / 2 + 20, y - 80, w - 40, 50, 10); ctx.fillStyle = '#6E7E9A'; ctx.fill(); }

function B73_stoel(ctx, x, yv) { ctx.fillStyle = '#6E5A44'; ctx.fillRect(x - 70, yv - 270, 150, 16); ctx.fillRect(x - 70, yv - 254, 12, 254); ctx.fillRect(x + 68, yv - 254, 12, 254); ctx.fillRect(x - 78, yv - 560, 14, 300); }

// liniaal (mm): (x, y) = linksonder, pxPerMm, n = aantal mm; streepjes per mm, lang per 5 mm; label met text() (geen hoofdletters)
function B73_liniaal(ctx, x, y, pxPerMm, n, eenheid = 'mm', o = {}) { const a = o.a ?? 1; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const L = n * pxPerMm, vert = !!o.vert;
  ctx.fillStyle = 'rgba(226,232,240,0.9)'; ctx.strokeStyle = '#1A2740'; ctx.lineWidth = 1.5;
  if (!vert) { ctx.fillRect(x, y - 16, L, 16); for (let i = 0; i <= n; i++) { const xx = x + i * pxPerMm, hh = i % 5 ? 6 : 12; ctx.beginPath(); ctx.moveTo(xx, y - 16); ctx.lineTo(xx, y - 16 + hh); ctx.stroke(); } text(ctx, n + ' ' + eenheid, x + L / 2, y + 30, fTekst(26, 600), C.text2, 'center'); }
  else { ctx.fillRect(x - 16, y - L, 16, L); for (let i = 0; i <= n; i++) { const yy = y - i * pxPerMm, ww = i % 5 ? 6 : 12; ctx.beginPath(); ctx.moveTo(x - 16, yy); ctx.lineTo(x - 16 + ww, yy); ctx.stroke(); } text(ctx, n + ' ' + eenheid, x - 8, y - L - 14, fTekst(24, 600), C.text2, 'center'); }
  ctx.restore(); }
// naam met maat eronder in gewone letters (geen metaText: die maakt 'mm' tot 'MM')
function B73_maatLabel(ctx, naam, maat, x, y, a = 1) { if (a <= 0.01) return; naamBij(ctx, naam, '', x, y, a, 'center'); ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.font = fTekst(28, 600); ctx.textAlign = 'center'; ctx.strokeStyle = rgba(C.bgMicro, 0.85); ctx.lineWidth = 6; ctx.strokeText(maat, x, y + 36); ctx.fillStyle = C.grain; ctx.fillText(maat, x, y + 36); ctx.restore(); }
