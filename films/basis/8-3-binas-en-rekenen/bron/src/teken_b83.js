// Basis biologie 8.3 · Binas en rekenen — eigen tekeningen (10 dec 2026)
// Kleuren: goud = focus en rekenstap, teal = zuurstof (vaste moleculekleur), koraal = let op/fout, lucht/gas = lichtblauw-grijs (reekskleur).
// Gedeelde reekstekeningen uit teken_basis.js: binasBoek, tabel. Niets daarvan is hier gewijzigd.
// Echte maten: ademteug 0,5 L ≈ bol van ± 10 cm doorsnede; maatbeker 1 L ± 17 cm hoog, ± 11 cm breed; pak melk 1 L ± 20 × 7 × 7 cm; glas 250 mL ± 12 cm hoog, ± 7 cm breed.

const B83 = { gas: '#C8D6E4', gasR: '#DCE6F0', glas: '#AFC0D0', papier: '#E8E4D8', papierD: '#B8B2A4', inkt: '#2A2418', melk: '#F4F1E8', pak: '#3E7CB8' };

function B83_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B83_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
// Antwoordregel. Bij Vragen uit (state.vragen === 'uit') valt 'antwoord x:' weg en blijft alleen de inhoud; met uitWeg verdwijnt de hele regel.
function B83_antw(ctx, s, a = 1, uitWeg = false) {
  const uit = typeof state !== 'undefined' && state && state.vragen === 'uit';
  if (uit) { if (uitWeg) return; s = s.replace(/^\s*antwoord\s+[a-d]\s*:\s*/i, ''); s = s.charAt(0).toUpperCase() + s.slice(1); }
  regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
// Meta-tekst zoals metaText, maar zonder hoofdletters te forceren (eenheden blijven mL, g).
function B83_meta(ctx, s, x, y, color = C.grain, align = 'left', px = 28) { ctx.save(); ctx.font = fMeta(px); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '3px'; ctx.fillText(s, x, y); ctx.restore(); }
// Spraakwolk met een staartje naar de mond (mx, my).
function B83_spraakwolk(ctx, x, y, w, h, s, a, mx, my, px = 32) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const col = rgba('#F2F2EE', 0.95), bx = clamp(mx, x + 50, x + w - 50);
  ctx.beginPath(); ctx.moveTo(bx - 26, y + h - 6); ctx.lineTo(mx, my); ctx.lineTo(bx + 26, y + h - 6); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  roundRect(ctx, x, y, w, h, h / 2); ctx.fillStyle = col; ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 600), '#121A26', 'center'); ctx.restore(); }
function B83_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// Eén ademteug als doorzichtige zak lucht (bol met een knoopje bovenaan) met kleine gasdeeltjes.
// (x, y) = midden, r = straal in px. o.zuurstof 0..1 kleurt ± 1 op 5 deeltjes teal (zuurstof); o.n = aantal deeltjes.
function B83_zak(ctx, x, y, r, o = {}) {
  const { a = 1, t = 0, zuurstof = 0, n = 46, hl = false } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  // zak: iets peervormig, knoopje boven
  ctx.beginPath(); ctx.moveTo(x - r * 0.12, y - r * 0.98);
  ctx.bezierCurveTo(x - r * 0.75, y - r * 0.95, x - r * 1.06, y - r * 0.35, x - r * 1.0, y + r * 0.15);
  ctx.bezierCurveTo(x - r * 0.95, y + r * 0.75, x - r * 0.5, y + r * 1.02, x, y + r * 1.02);
  ctx.bezierCurveTo(x + r * 0.5, y + r * 1.02, x + r * 0.95, y + r * 0.75, x + r * 1.0, y + r * 0.15);
  ctx.bezierCurveTo(x + r * 1.06, y - r * 0.35, x + r * 0.75, y - r * 0.95, x + r * 0.12, y - r * 0.98); ctx.closePath();
  ctx.fillStyle = rgba(B83.gas, 0.13); ctx.fill(); ctx.strokeStyle = hl ? C.goud : rgba(B83.gasR, 0.9); ctx.lineWidth = Math.max(2, r * 0.018); ctx.stroke();
  // knoopje
  ctx.beginPath(); ctx.moveTo(x - r * 0.12, y - r * 0.98); ctx.lineTo(x - r * 0.08, y - r * 1.1); ctx.lineTo(x + r * 0.08, y - r * 1.1); ctx.lineTo(x + r * 0.12, y - r * 0.98); ctx.closePath();
  ctx.fillStyle = rgba(B83.gasR, 0.5); ctx.fill(); ctx.stroke();
  // glans
  ctx.strokeStyle = rgba('#FFFFFF', 0.3); ctx.lineWidth = Math.max(1.5, r * 0.02); ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.05, r * 0.62, 3.5, 4.4); ctx.stroke();
  // gasdeeltjes (rustig zwevend)
  for (let i = 0; i < n; i++) { const an = hash(i * 5 + 1) * 6.283, dd = Math.sqrt(hash(i * 5 + 2)) * r * 0.78; const w = wander(i + 400, t, r * 0.03, 0.25);
    const px = x + Math.cos(an) * dd + w.x, py = y + r * 0.08 + Math.sin(an) * dd * 0.95 + w.y;
    const ox = (i % 5 === 2) ? zuurstof : 0; // ± 1 op 5 = zuurstof
    const col = ox > 0.01 ? C.teal : B83.gasR;
    ctx.fillStyle = rgba(ox > 0.01 ? C.teal : B83.gasR, ox > 0.01 ? 0.55 + 0.4 * ox : 0.55); ctx.strokeStyle = col; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(px, py, Math.max(2.5, r * 0.035), 0, 6.283); ctx.fill(); }
  ctx.restore();
}

// Maatbeker van 1 liter (lijntekening), streepjes per 100 mL. (x, yb) = midden onderkant; h = hoogte van de 1000-streep tot de bodem in px.
// o.vul = mL water (0..1000), o.labels = [[mL, tekst], ...] die naast de streep staan; o.hl = mL-streep die goud oplicht.
function B83_maatbeker(ctx, x, yb, h, o = {}) {
  const { a = 1, vul = 0, labels = [[1000, '1000 mL'], [500, '500 mL']], hl = null, labelA = 1 } = o;
  const w = h * 0.68, Ht = h * 1.1, Y = ml => yb - ml / 1000 * h; // bovenrand iets boven de 1000-streep
  const ank = { Y, links: x - w / 2, rechts: x + w / 2, top: yb - Ht };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const x0 = x - w / 2, x1 = x + w / 2;
  if (vul > 0) { ctx.fillStyle = rgba(C.water, 0.38); ctx.fillRect(x0 + 3, Y(vul), w - 6, yb - Y(vul) - 3);
    ctx.strokeStyle = rgba('#DCE6F0', 0.8); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0 + 4, Y(vul)); ctx.lineTo(x1 - 4, Y(vul)); ctx.stroke(); }
  ctx.strokeStyle = B83.glas; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(x0, yb - Ht); ctx.lineTo(x0, yb - 8); ctx.quadraticCurveTo(x0, yb, x0 + 8, yb); ctx.lineTo(x1 - 8, yb); ctx.quadraticCurveTo(x1, yb, x1, yb - 8); ctx.lineTo(x1, yb - Ht);
  ctx.lineTo(x1 + 18, yb - Ht - 10); ctx.stroke(); // tuitje rechts
  ctx.beginPath(); ctx.moveTo(x0 - 6, yb - Ht); ctx.lineTo(x0, yb - Ht); ctx.stroke();
  for (let ml = 100; ml <= 1000; ml += 100) { const yy = Y(ml), lang = ml % 500 === 0 ? 0.42 : ml % 250 === 0 ? 0.3 : 0.18;
    ctx.strokeStyle = hl === ml ? C.goud : rgba(B83.glas, 0.85); ctx.lineWidth = hl === ml ? 4 : 2.5; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + w * lang, yy); ctx.stroke(); }
  if (hl === 250) { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, Y(250)); ctx.lineTo(x0 + w * 0.3, Y(250)); ctx.stroke(); }
  ctx.save(); ctx.globalAlpha *= labelA;
  labels.forEach(([ml, s]) => { B83_meta(ctx, s, x0 - 24, Y(ml) + 10, hl === ml ? C.goud : C.text2, 'right', 28); });
  ctx.restore();
  ctx.restore();
  return ank;
}

// Raster van honderd blokjes (10 × 10). (x, y) = linksboven, s = blokje in px, g = tussenruimte.
// o.goud = hoeveel blokjes goud (vanaf linksboven, rij voor rij), o.p 0..1 = opbouw van het raster, o.pg 0..1 = hoe ver het goud al ingekleurd is.
function B83_blokjes(ctx, x, y, s, g, o = {}) {
  const { a = 1, goud = 0, p = 1, pg = 1, tekst = null } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 100; i++) { const f = clamp(p * 100 - i * 0.6, 0, 1); if (f <= 0) continue; const r = Math.floor(i / 10), c = i % 10;
    const bx = x + c * (s + g), by = y + r * (s + g); const isG = i < goud && clamp(pg * goud - i, 0, 1) > 0.5;
    ctx.save(); ctx.globalAlpha *= ease(f); roundRect(ctx, bx, by, s, s, Math.max(2, s * 0.14));
    shape(ctx, isG ? rgba(C.goud, 0.75) : rgba(C.fill, 0.9), isG ? C.goud : rgba(C.line, 0.55), 1.5);
    if (tekst && s >= 40) text(ctx, tekst, bx + s / 2, by + s * 0.64, fTekst(Math.round(s * 0.36), 700), isG ? '#1A2740' : C.text2, 'center');
    ctx.restore(); }
  ctx.restore();
}

// Opengeslagen registerpagina (papier). (x, y) = linksboven, w × h. rij = [[woord, nummer], ...]; o.hl = index die goud oplicht; o.nrA = zichtbaarheid van de nummerkolom; o.nrHl = nummerkolom goud.
function B83_register(ctx, x, y, w, h, rij, o = {}) {
  const { a = 1, hl = null, hlp = 1, nrA = 1, nrHl = 0, p = 1 } = o;
  if (a <= 0.01) return null; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 8); shape(ctx, B83.papier, B83.papierD, 2);
  text(ctx, 'REGISTER', x + 36, y + 62, `700 34px ${F.meta}`, '#1F4E8C', 'left');
  ctx.strokeStyle = rgba('#1F4E8C', 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 36, y + 82); ctx.lineTo(x + w - 36, y + 82); ctx.stroke();
  const rh = (h - 120) / rij.length; let ank = null;
  rij.forEach(([wd, nr], i) => { const f = clamp(p * rij.length - i, 0, 1); if (f <= 0) return; const yy = y + 120 + i * rh + rh * 0.55;
    ctx.save(); ctx.globalAlpha *= ease(f);
    if (hl === i && hlp > 0) { ctx.fillStyle = rgba(C.goud, 0.45 * hlp); ctx.fillRect(x + 20, yy - rh * 0.55, w - 40, rh * 0.8); ank = [x + 20, yy - rh * 0.15]; }
    text(ctx, wd, x + 44, yy, fTekst(34, hl === i ? 700 : 500), B83.inkt, 'left');
    // stippellijn naar het nummer
    ctx.font = fTekst(34, 500); const ww = ctx.measureText(wd).width; ctx.fillStyle = rgba(B83.inkt, 0.45);
    for (let dx = x + 54 + ww; dx < x + w - 110; dx += 14) ctx.fillRect(dx, yy - 3, 4, 4);
    ctx.save(); ctx.globalAlpha *= nrA; text(ctx, String(nr), x + w - 44, yy, fTekst(34, 700), nrHl > 0.5 ? '#A8780C' : B83.inkt, 'right'); ctx.restore();
    ctx.restore(); });
  ctx.restore();
  return ank;
}

// Voedingsetiket (gestileerd): kop 'VOEDINGSWAARDE' en 'PER 100 G'; de regels zijn grijze balkjes (geen echte getallen).
function B83_etiket(ctx, x, y, w, h, o = {}) {
  const { a = 1, hlKop = 0, kop = 'per 100 g' } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 10); shape(ctx, '#F4F1E8', B83.papierD, 2);
  text(ctx, 'VOEDINGSWAARDE', x + 30, y + 58, `700 30px ${F.meta}`, B83.inkt, 'left');
  if (hlKop > 0) { ctx.fillStyle = rgba(C.goud, 0.5 * hlKop); roundRect(ctx, x + w - 250, y + 22, 228, 50, 8); ctx.fill(); }
  text(ctx, kop, x + w - 36, y + 58, `700 30px ${F.meta}`, B83.inkt, 'right');
  ctx.strokeStyle = B83.inkt; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 24, y + 84); ctx.lineTo(x + w - 24, y + 84); ctx.stroke();
  const L = [['energie', 0.42], ['vet', 0.3], ['koolhydraten', 0.36], ['eiwitten', 0.28], ['zout', 0.2]];
  L.forEach(([s, f], i) => { const yy = y + 134 + i * 54; text(ctx, s, x + 30, yy, fTekst(30, 500), B83.inkt, 'left');
    ctx.fillStyle = rgba(B83.inkt, 0.28); roundRect(ctx, x + w - 36 - w * f * 0.6, yy - 20, w * f * 0.6, 20, 6); ctx.fill();
    if (i < L.length - 1) { ctx.strokeStyle = rgba(B83.inkt, 0.25); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 24, yy + 18); ctx.lineTo(x + w - 24, yy + 18); ctx.stroke(); } });
  ctx.restore();
}

// Pak melk van 1 liter (± 20 cm hoog, 7 × 7 cm), schuin van voren. (x, yb) = midden onderkant; u = px per cm. o.etiket = toon het etiketvlak met tekst.
function B83_melkpak(ctx, x, yb, u, o = {}) {
  const { a = 1, etiket = false, hl = 0 } = o;
  const b = 7 * u, h = 19.5 * u, d = 3.2 * u, g = 2.2 * u; // breedte, hoogte romp, diepte-schuin, gevel
  const ank = { etiket: [x, yb - h * 0.42], top: [x, yb - h - g] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const x0 = x - b / 2, y0 = yb - h;
  // zijkant
  ctx.fillStyle = '#C9D6E2'; ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d, y0 - d * 0.5); ctx.lineTo(x0 + b + d, yb - d * 0.5); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill();
  // gevel (dakje)
  ctx.fillStyle = '#DCE5EE'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + b / 2 + d * 0.5, y0 - g - d * 0.25); ctx.lineTo(x0 + b + d, y0 - d * 0.5); ctx.lineTo(x0 + b, y0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B8C6D4'; ctx.fillRect(x0 + b / 2 + d * 0.5 - 0.15 * u, y0 - g - d * 0.25 - 0.8 * u, 0.3 * u + b * 0.04, 0.9 * u); // vouwnaad
  // voorkant
  ctx.fillStyle = '#F2F4F6'; ctx.fillRect(x0, y0, b, h);
  ctx.fillStyle = B83.pak; ctx.fillRect(x0, y0 + h * 0.08, b, h * 0.18);
  ctx.fillStyle = '#F2F4F6'; ctx.font = `800 ${Math.round(1.6 * u)}px ${F.tekst}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MELK', x, y0 + h * 0.17);
  ctx.strokeStyle = rgba('#8FA0B5', 0.8); ctx.lineWidth = Math.max(1.5, u * 0.08); ctx.strokeRect(x0, y0, b, h);
  if (etiket) { // etiketvlak op de voorkant
    const ex = x0 + b * 0.08, ey = y0 + h * 0.36, ew = b * 0.84, eh = h * 0.5;
    ctx.fillStyle = hl > 0 ? rgba(C.goud, 0.25 + 0.2 * hl) : '#FFFFFF'; ctx.fillRect(ex, ey, ew, eh); ctx.strokeStyle = B83.inkt; ctx.lineWidth = Math.max(1, u * 0.05); ctx.strokeRect(ex, ey, ew, eh);
    const px = Math.round(0.78 * u);
    ctx.fillStyle = B83.inkt; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = `700 ${px}px ${F.meta}`; ctx.fillText('per 100 mL', ex + ew * 0.07, ey + eh * 0.2);
    ctx.font = `500 ${px}px ${F.tekst}`; ctx.fillText('koolhydraten', ex + ew * 0.07, ey + eh * 0.46);
    ctx.font = `800 ${Math.round(px * 1.5)}px ${F.tekst}`; ctx.fillText('4,7 g', ex + ew * 0.07, ey + eh * 0.74);
    ank.etiketBox = [ex, ey, ew, eh];
  }
  ctx.restore(); return ank;
}

// Glas van 250 mL (± 12 cm hoog, boven ± 7 cm breed), half doorzichtig, met melk tot ± 1 cm onder de rand. (x, yb) = midden onderkant; u = px per cm.
function B83_glas(ctx, x, yb, u, o = {}) {
  const { a = 1, vul = 1 } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const hb = 12 * u, wt = 7.4 * u / 2, wb = 5.6 * u / 2, ym = yb - 0.6 * u - (hb - 1.6 * u) * vul;
  const pad = () => { ctx.beginPath(); ctx.moveTo(x - wt, yb - hb); ctx.lineTo(x - wb, yb); ctx.lineTo(x + wb, yb); ctx.lineTo(x + wt, yb - hb); };
  // melk
  if (vul > 0) { ctx.save(); pad(); ctx.closePath(); ctx.clip(); ctx.fillStyle = B83.melk; ctx.fillRect(x - wt, ym, 2 * wt, yb - ym - 0.5 * u); ctx.restore(); }
  pad(); ctx.fillStyle = rgba(B83.glas, 0.1); ctx.fill(); ctx.strokeStyle = B83.glas; ctx.lineWidth = Math.max(2, u * 0.12); ctx.stroke();
  ctx.fillStyle = rgba(B83.glas, 0.5); ctx.fillRect(x - wb, yb - 0.5 * u, 2 * wb, 0.5 * u); // dikke bodem
  ctx.restore();
}

// Klein icoon 'som' (÷ en × in een rond kaartje) voor de cold open.
function B83_somIcoon(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - r, y - r, 2 * r, 2 * r, 18); shape(ctx, rgba(C.fill, 0.9), C.goud, 2.5);
  text(ctx, '÷', x - r * 0.38, y - r * 0.05, fTekst(Math.round(r * 0.9), 700), C.goud, 'center', 'middle');
  text(ctx, '×', x + r * 0.38, y - r * 0.05, fTekst(Math.round(r * 0.9), 700), C.goud, 'center', 'middle');
  text(ctx, '= …', x, y + r * 0.62, fTekst(Math.round(r * 0.42), 700), C.text2, 'center', 'middle');
  ctx.restore(); }

// Labtafel (zijaanzicht, 90 cm hoog). (x0..x1) breedte, vy = vloer, ty = tafelblad.
function B83_tafel(ctx, x0, x1, vy, ty, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#3A4A66'; ctx.fillRect(x0, ty, x1 - x0, 18); ctx.fillStyle = '#2E3C56'; ctx.fillRect(x0 + 20, ty + 18, 14, vy - ty - 18); ctx.fillRect(x1 - 34, ty + 18, 14, vy - ty - 18); ctx.restore(); }

// Eigen variant van binasBoek (teken_basis.js): de witte lijn onder 'TABELLENBOEK' liep in het origineel door de tekst (lijn op 0,38 h, tekst op 0,3 h + 26 s);
// hier staat de lijn 18 s onder de tekst. Verder identiek. Gemeld aan de hoofdsessie.
function B83_binasBoek(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, hl = null } = o;
  const h = 300 * s, b = 210 * s, d = 26 * s;
  const ank = { boek: [x, yb - h / 2], register: [x + b / 2 + d * 0.5, yb - h * 0.4], rug: [x - b / 2, yb - h / 2] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const x0 = x - b / 2, y0 = yb - h;
  ctx.fillStyle = '#E8E4D8'; ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d, y0 + d * 0.6); ctx.lineTo(x0 + b + d, yb + d * 0.6 - 4); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#8A8676', 0.6); ctx.lineWidth = 1; for (let i = 1; i < 9; i++) { const xx = x0 + b + d * i / 9; ctx.beginPath(); ctx.moveTo(xx, y0 + d * 0.6 * i / 9 + 2); ctx.lineTo(xx, yb + d * 0.6 * i / 9 - 3); ctx.stroke(); }
  if (hl === 'register') { ctx.fillStyle = rgba(C.goud, 0.55); ctx.beginPath(); ctx.moveTo(x0 + b + d * 0.72, y0 + d * 0.43); ctx.lineTo(x0 + b + d, y0 + d * 0.6); ctx.lineTo(x0 + b + d, yb + d * 0.6 - 4); ctx.lineTo(x0 + b + d * 0.72, yb + d * 0.43); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#1F4E8C'; roundRect(ctx, x0, y0, b, h, 6 * s); ctx.fill(); ctx.strokeStyle = '#5B86C4'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2F2EE'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `800 ${Math.round(46 * s)}px ${F.tekst}`; ctx.fillText('BINAS', x, y0 + h * 0.3);
  ctx.font = `600 ${Math.round(15 * s)}px ${F.meta}`; ctx.fillStyle = rgba('#F2F2EE', 0.8); ctx.fillText('TABELLENBOEK', x, y0 + h * 0.3 + 26 * s);
  ctx.strokeStyle = rgba('#F2F2EE', 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 24 * s, y0 + h * 0.3 + 44 * s); ctx.lineTo(x0 + b - 24 * s, y0 + h * 0.3 + 44 * s); ctx.stroke();
  ctx.restore();
  return ank;
}

