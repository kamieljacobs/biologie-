// Basis biologie 6.1 · DNA, gen, chromosoom — eigen tekeningen (10 dec 2026).
// Gedeelde reekstekeningen (dnaDraad, chromosoom, chromosomenPaar, celkernMetChromosomen) uit teken_basis.js, blok 6 (ongewijzigd).
const B61 = { muur: '#22324C', vloer: '#2A2F3E', kast: '#DCE3EA', kastR: '#9AA8B8', boek: '#C8735A', boekD: '#9C5544', blad: '#F2EEE4', bladL: '#B8B0A0',
  bord: '#22362E', bordR: '#6B5A44', foto: '#F2EEE4', fotoIn: '#3C5A7A', litteken: '#C77A6C', spier: '#2E3A50', goudD: '#B8861E' };
function B61_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B61_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
const B61_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
// antwoordregel; bij Vragen uit alleen de inhoud (zonder 'antwoord x:')
function B61_antw(ctx, s, a = 1) { if (B61_UIT()) { s = s.replace(/^antwoord [abc]:\s*/i, ''); s = s[0].toUpperCase() + s.slice(1); } regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
function B61_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// gen-bandje dat ook op zandgeel goed zichtbaar is: donkerder goud met donkere rand, iets breder dan het staafje
function B61_band(ctx, x, y, w, a = 1, hoek = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); const bh = Math.max(6, w * 0.5);
  roundRect(ctx, -w / 2 - 5, -bh / 2, w + 10, bh, Math.min(4, bh / 2)); shape(ctx, C.goud, '#121A26', Math.max(2.5, w * 0.14));
  ctx.restore(); }
// chromosoom met (eventueel) een gen-bandje via B61_band (gen = positie 0..1 vanaf de top, of lijst)
function B61_chrom(ctx, x, y, h, o = {}) { const w = o.w || h * 0.17; const ank = chromosoom(ctx, x, y, h, Object.assign({}, o, { gen: null, w }));
  const gs = o.gen == null ? [] : Array.isArray(o.gen) ? o.gen : [o.gen]; const ga = o.genA == null ? 1 : o.genA;
  gs.forEach(g => { const v = -h * (o.cen || 0.38) + g * h; const [bx, by] = _b6rot(x, y, 0, v, o.hoek || 0); B61_band(ctx, bx, by, w, (o.a == null ? 1 : o.a) * ga, o.hoek || 0); });
  if (gs.length) { const v = -h * (o.cen || 0.38) + gs[0] * h; ank.gen = _b6rot(x, y, 0, v, o.hoek || 0); }
  return ank; }

// ---------- kookboek ----------
// dicht boek (o.open 0) of open (1); o.blz = welke bladzijde (0..4: plek van het leeslint en het plaatje); o.goud = index van een gouden regel (recept)
function B61_boek(ctx, x, y, w, o = {}) { const { a = 1, open = 0, blz = 0, goud = -1, goudA = 1 } = o; if (a <= 0.01) return; const h = w * 0.72; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  if (open < 0.5) { // dicht: kaft met rug en titelvlak
    roundRect(ctx, x - w * 0.36, y - h / 2, w * 0.72, h, 8); shape(ctx, B61.boek, B61.boekD, 3);
    ctx.fillStyle = B61.boekD; ctx.fillRect(x - w * 0.36, y - h / 2, w * 0.09, h);
    roundRect(ctx, x - w * 0.18, y - h * 0.3, w * 0.42, h * 0.22, 4); shape(ctx, B61.blad, null);
    ctx.strokeStyle = B61.bladL; ctx.lineWidth = 2; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(x - w * 0.14, y - h * 0.24 + k * h * 0.09); ctx.lineTo(x + w * 0.2, y - h * 0.24 + k * h * 0.09); ctx.stroke(); }
    // kleine pan als titelplaatje
    ctx.fillStyle = B61.blad; ctx.beginPath(); ctx.ellipse(x + w * 0.03, y + h * 0.18, w * 0.13, w * 0.06, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(x - w * 0.1, y + h * 0.12, w * 0.26, h * 0.06);
  } else { // open: twee bladzijden met regels; plaatje en leeslint wisselen met blz
    ctx.fillStyle = B61.boekD; roundRect(ctx, x - w / 2 - 6, y - h / 2 - 4, w + 12, h + 12, 8); ctx.fill();
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x, y - h / 2 + 6); ctx.quadraticCurveTo(x + s * w * 0.25, y - h / 2 - 6, x + s * w / 2, y - h / 2); ctx.lineTo(x + s * w / 2, y + h / 2); ctx.quadraticCurveTo(x + s * w * 0.25, y + h / 2 - 8, x, y + h / 2); ctx.closePath(); shape(ctx, B61.blad, B61.bladL, 1.5); }
    const regels = (s, n0) => { for (let k = 0; k < 6; k++) { const yy = y - h * 0.32 + k * h * 0.12, gi = n0 + k; const g = gi === goud;
      ctx.strokeStyle = g ? B61.goudD : '#9A9384'; ctx.globalAlpha *= g ? 1 : 1; ctx.lineWidth = g ? Math.max(4, w * 0.03) : 2.2; ctx.beginPath(); ctx.moveTo(x + s * w * 0.07, yy); ctx.lineTo(x + s * w * (0.43 - (k % 3) * 0.05), yy); ctx.stroke();
      if (g) { ctx.save(); ctx.globalAlpha *= goudA; ctx.fillStyle = rgba(C.goud, 0.35); const x0 = s < 0 ? x - w * 0.45 : x + w * 0.05; ctx.fillRect(x0, yy - h * 0.05, w * 0.4, h * 0.1); ctx.restore(); } } };
    // plaatje op de linkerbladzijde (vorm wisselt per bladzijde: zo zie je dat het een andere bladzijde is)
    const px = x - w * 0.25, py = y + h * 0.22, kl = ['#D8604A', '#8CC66A', '#86C3E8', '#E0B64A', '#C9A35C'][blz % 5];
    ctx.fillStyle = kl; ctx.beginPath(); if (blz % 3 === 0) ctx.arc(px, py, h * 0.09, 0, 6.283); else if (blz % 3 === 1) { ctx.rect(px - h * 0.09, py - h * 0.07, h * 0.18, h * 0.14); } else { ctx.moveTo(px, py - h * 0.1); ctx.lineTo(px + h * 0.1, py + h * 0.08); ctx.lineTo(px - h * 0.1, py + h * 0.08); ctx.closePath(); } ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h * 0.55); ctx.clip(); regels(-1, 0); ctx.restore(); regels(1, 6);
    // leeslint
    const lx = x + w * (0.1 + 0.07 * (blz % 5)); ctx.fillStyle = '#C9503C'; ctx.beginPath(); ctx.moveTo(lx, y - h / 2 - 4); ctx.lineTo(lx + 12, y - h / 2 - 4); ctx.lineTo(lx + 12, y - h / 2 + 34); ctx.lineTo(lx + 6, y - h / 2 + 26); ctx.lineTo(lx, y - h / 2 + 34); ctx.closePath(); ctx.fill();
  }
  ctx.restore(); }
// een rij boekdelen (ruggen naast elkaar); o.licht = index van een deel met gouden rand; o.n = aantal ruggen
function B61_delen(ctx, x, y, w, h, o = {}) { const { a = 1, n = 9, licht = -1, uit = 1 } = o; if (a <= 0.01) return []; const bw = w / n, pos = []; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const xx = x - w / 2 + i * bw * lerp(1, 1.18, 0) + bw * 0.08, hh = h * (0.82 + 0.18 * hash(i * 7 + 2)), yy = y + h / 2 - hh, dx = (i - (n - 1) / 2) * 14 * (1 - uit);
    roundRect(ctx, xx - dx, yy, bw * 0.84, hh, 5); shape(ctx, i % 2 ? B61.boek : B61.boekD, i === licht ? C.goud : '#5A3A30', i === licht ? 5 : 2);
    roundRect(ctx, xx - dx + bw * 0.16, yy + hh * 0.14, bw * 0.52, hh * 0.12, 3); shape(ctx, B61.blad, null); pos.push([xx - dx + bw * 0.42, yy + hh / 2]); }
  ctx.restore(); return pos; }

// ---------- eiwit: een gevouwen keten van kralen ----------
function B61_eiwit(ctx, x, y, s = 1, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const P = []; for (let i = 0; i < 16; i++) { const u = i / 15; P.push([x + Math.cos(u * 9.4 + 0.4) * 46 * s * (0.5 + 0.5 * u) + (u - 0.5) * 60 * s, y + Math.sin(u * 9.4 + 0.4) * 34 * s * (0.6 + 0.4 * u)]); }
  ctx.strokeStyle = '#7A8BA8'; ctx.lineWidth = 4 * s; ctx.lineCap = 'round'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  P.forEach((p, i) => circ(ctx, p[0], p[1], 9 * s, ['#E07A5F', '#7FC48F', '#5BA4C9', '#C9A35C'][i % 4], '#121A26', 1.5)); ctx.restore(); }

// ---------- cellen (schaal s = px per µm) ----------
// huidcel ± 15 µm met kern ± 6 µm; o.draden = grijze DNA-draden in de kern; o.licht = gouden rand om de kern
function B61_huidcel(ctx, x, y, s, o = {}) { const { a = 1, t = 0, licht = false, draden = 1 } = o; if (a <= 0.01) return { kern: [x, y], r: 3 * s };
  const rx = 7.5 * s, ry = 6.6 * s; ctx.save(); ctx.globalAlpha *= a;
  blob(ctx, x, y, rx, ry, 0.05, 6, t * 0.3); ctx.fillStyle = rgba('#2A3448', 0.95); ctx.fill();
  const kx = x + rx * 0.08, ky = y - ry * 0.05, kr = 3 * s; _b6kern(ctx, kx, ky, kr, 1, { licht });
  if (draden > 0.01) B61_draden(ctx, kx, ky, kr, draden, t);
  membrane(ctx, x, y, rx, ry, C.er, 0.05, 6, t * 0.3); ctx.restore(); return { kern: [kx, ky], r: kr, rx, ry }; }
// grijze, kronkelende DNA-draden in een kern
function B61_draden(ctx, kx, ky, kr, a = 1, t = 0, n = 7) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(kx, ky, kr * 0.88, kr * 0.83, 0, 0, 6.283); ctx.clip();
  ctx.strokeStyle = B6.chrom; ctx.lineWidth = Math.max(1.2, kr * 0.025); ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) { let px = kx + (hash(k * 5 + 1) - 0.5) * kr, py = ky + (hash(k * 5 + 2) - 0.5) * kr, an = hash(k * 5 + 3) * 6.283; ctx.beginPath(); ctx.moveTo(px, py);
    for (let j = 0; j < 30; j++) { an += Math.sin(j * 0.7 + k * 1.3 + t * 0.15) * 0.55; px += Math.cos(an) * kr * 0.08; py += Math.sin(an) * kr * 0.08; const dx = px - kx, dy = py - ky; if (Math.hypot(dx, dy) > kr * 0.78) an += Math.PI * 0.8; ctx.lineTo(px, py); }
    ctx.stroke(); }
  ctx.restore(); }
// gladde spiercel: spoelvormig, ± 100 µm × 6 µm, kern langgerekt in het midden
function B61_spiercel(ctx, x, y, s, o = {}) { const { a = 1, t = 0, L = 100 } = o; if (a <= 0.01) return { kern: [x, y] }; const hl = L / 2 * s, hb = 3 * s; ctx.save(); ctx.globalAlpha *= a;
  const pad = () => { ctx.beginPath(); ctx.moveTo(x - hl, y); ctx.bezierCurveTo(x - hl * 0.45, y - hb * 1.15, x + hl * 0.45, y - hb * 1.15, x + hl, y); ctx.bezierCurveTo(x + hl * 0.45, y + hb * 1.15, x - hl * 0.45, y + hb * 1.15, x - hl, y); ctx.closePath(); };
  pad(); ctx.fillStyle = rgba(B61.spier, 0.95); ctx.fill(); ctx.strokeStyle = C.er; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, 7 * s, 1.7 * s, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.5);
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 6.5 * s, 1.4 * s, 0, 0, 6.283); ctx.clip(); ctx.strokeStyle = B6.chrom; ctx.lineWidth = 1.5; for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, xx = x - 6 * s + u * 12 * s, yy = y + Math.sin(u * 14 + k * 2 + t * 0.2) * 0.8 * s; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore();
  ctx.restore(); return { kern: [x, y] }; }

// ---------- personen ----------
// hoofd van een castpersonage op een vaste plek: (cx, cy) = midden van het hoofd, hh = kopmaat in px
function B61_hoofd(ctx, id, cx, cy, hh, o = {}) { const L = (CAST[id] && CAST[id].lengte) || 1, h = hh * 6.1 / L, voet = cy + h * L * (1 - 0.55 / 6.1);
  persoon(ctx, id, cx, voet, h, Object.assign({ t: 0, uit: 'blij' }, o)); }
// keuken (Macro): muur, vloer, aanrecht, koelkast met een foto erop (zonder de foto als o.zonder)
// schaal 1 m = 364 px (leerling 1,65 m = 600 px); koelkast 1,80 × 0,60 m
function B61_keuken(ctx, o = {}) { const vy = 860; bg(ctx, 'schema'); ctx.save();
  ctx.fillStyle = B61.muur; ctx.fillRect(0, 0, W, vy); ctx.fillStyle = B61.vloer; ctx.fillRect(0, vy, W, H - vy);
  // aanrecht 0,90 m hoog
  const ah = 0.9 * 364; ctx.fillStyle = '#3A4A66'; ctx.fillRect(1180, vy - ah, 740, ah); ctx.fillStyle = '#8FA0B5'; ctx.fillRect(1170, vy - ah - 14, 760, 16);
  ctx.strokeStyle = '#2A3850'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.strokeRect(1195 + i * 180, vy - ah + 30, 165, ah - 50); }
  // raam
  roundRect(ctx, 1300, 150, 460, 300, 8); shape(ctx, '#2E4A6E', '#8FA0B5', 6); ctx.strokeStyle = '#8FA0B5'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1530, 150); ctx.lineTo(1530, 450); ctx.stroke();
  // koelkast
  const kx = 640, kw = 0.6 * 364, kh = 1.8 * 364; roundRect(ctx, kx, vy - kh, kw, kh, 14); shape(ctx, B61.kast, B61.kastR, 3);
  ctx.strokeStyle = B61.kastR; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(kx, vy - kh * 0.62); ctx.lineTo(kx + kw, vy - kh * 0.62); ctx.stroke();
  roundRect(ctx, kx + 14, vy - kh * 0.58, 10, 90, 5); shape(ctx, B61.kastR, null); roundRect(ctx, kx + 14, vy - kh * 0.95, 10, 70, 5); shape(ctx, B61.kastR, null);
  ctx.restore(); return { foto: [kx + kw * 0.55, vy - kh * 0.78], vy }; }
// kleine foto (15 × 10 cm = 55 × 36 px bij 1 m = 364 px)
function B61_fotoKlein(ctx, x, y, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); roundRect(ctx, -28, -18, 56, 36, 3); shape(ctx, B61.foto, '#9AA3B2', 1.5); ctx.fillStyle = B61.fotoIn; ctx.fillRect(-24, -14, 48, 28);
  [[-14, '#6A4A30'], [-4, '#1E1612'], [6, '#3A2418'], [15, '#3A2418']].forEach(([dx, kl], i) => { circ(ctx, dx, -4 + (i === 3 ? 4 : 0), 3.6, kl); ctx.fillStyle = ['#5E8FA8', '#3E6E5A', '#E0A43A', '#5BA4C9'][i]; ctx.fillRect(dx - 3.5, 1 + (i === 3 ? 4 : 0), 7, 9 - (i === 3 ? 4 : 0)); }); ctx.restore(); }
// de familiefoto groot (kaartje 'niet op schaal' niet nodig: het is een foto); geeft hoofdposities terug
function B61_familiefoto(ctx, x, y, w, h, a = 1, t = 0) { const R = {}; if (a <= 0.01) return R; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - 12, y - 12, w + 24, h + 24, 10); shape(ctx, B61.foto, '#9AA3B2', 2); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = B61.fotoIn; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#4E7A5A'; ctx.fillRect(x, y + h * 0.78, w, h * 0.22);
  const vy = y + h + 0.02 * h, m = h / 2.2; // 1 m = h/2,2 px
  const P = [['rachid', x + w * 0.2, 1.80], ['linda', x + w * 0.42, 1.68], ['noor', x + w * 0.63, 1.65], ['kind', x + w * 0.83, 1.15]];
  P.forEach(([id, px, l]) => { const L = CAST[id].lengte || 1, hpx = l * m / L; persoon(ctx, id, px, vy, hpx, { t, uit: 'blij', kijk: px < x + w / 2 ? 1 : -1 });
    const hh = hpx * L / 6.1; R[id] = [px, vy - hpx * L + hh * 0.55, hh]; });
  ctx.restore(); ctx.restore(); return R; }
// litteken op de knie (twee korte lijntjes)
function B61_litteken(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = B61.litteken; ctx.lineWidth = Math.max(2, s * 0.06); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * 0.3, y - s * 0.08); ctx.lineTo(x + s * 0.3, y + s * 0.06); ctx.stroke(); ctx.lineWidth = Math.max(1, s * 0.03);
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * s * 0.12 - s * 0.03, y + k * s * 0.025 - s * 0.08); ctx.lineTo(x + k * s * 0.12 + s * 0.03, y + k * s * 0.025 + s * 0.08); ctx.stroke(); } ctx.restore(); }
// schoolbord (1 m = 365 px)
function B61_bord(ctx, x, y, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = B61.bordR; roundRect(ctx, x - 14, y - 14, w + 28, h + 28, 8); ctx.fill(); ctx.fillStyle = B61.bord; ctx.fillRect(x, y, w, h); ctx.restore(); }
// 23 paren op het bord: posities (12 + 11), lengte volgens B6.lengte (gesorteerd), max hmax
function B61_bordParen(hmax = 220) { const lens = B6.lengte.slice(0, 23).sort((p, q) => q - p).map(v => v / 248), out = [];
  for (let k = 0; k < 23; k++) { const rij = k < 12 ? 0 : 1, j = rij ? k - 12 : k, n = rij ? 11 : 12, x = 200 + (j - (n - 1) / 2) * 100 + 520, yTop = rij ? 470 : 175, h = lens[k] * hmax; out.push({ k, x, y: yTop + h * 0.38, h }); }
  return out; }
// rij van chromosomen voor 'meer genen, op meer chromosomen'
const B61_RIJ = [['vader', 0.95, 0.3], ['moeder', 0.95, null], ['vader', 0.72, null], ['moeder', 0.72, 0.62], ['vader', 0.6, 0.45], ['moeder', 0.6, null], ['vader', 0.48, null], ['moeder', 0.48, 0.25], ['vader', 0.4, null], ['moeder', 0.4, 0.55]];
function B61_rij(ctx, x0, y, hmax, o = {}) { const { a = 1, genA = 0, gap = 110 } = o; const R = [];
  B61_RIJ.forEach(([kl, l, g], i) => { const x = x0 + i * gap + (i % 2 ? -18 : 0) + Math.floor(i / 2) * 8, h = l * hmax; const an = B61_chrom(ctx, x, y - (1 - l) * hmax * 0.12, h, { kleur: kl, w: 24, gen: g, genA, a }); R.push(an); });
  return R; }
// spreekballon met staartje (wat iemand hardop zegt)
function B61_spreek(ctx, x, y, w, h, s, tx, ty, a = 1, px = 36) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 18); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w * 0.7, y + h - 2); ctx.lineTo(tx, ty); ctx.lineTo(x + w * 0.85, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.36, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }
