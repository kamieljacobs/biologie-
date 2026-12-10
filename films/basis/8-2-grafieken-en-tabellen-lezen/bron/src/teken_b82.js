// Basis biologie 8.2 · Grafieken en tabellen lezen — eigen tekenfuncties (v1.0, 10 dec 2026).
// Gebruikt de gedeelde reekstekeningen uit engine/teken_basis.js (gistFles, grafiek, tabel); kleurtaal teal = x / wat je verandert,
// koraal = y / wat je meet, goud = focus en aflezen. Geen wijzigingen aan de gedeelde functies; alles hieronder is eigen.

const B82 = { pagina: '#22324F', paginaR: '#4A5E80', ring: '#AFC0D0', huid: '#D9A982', huidS: '#C08E68', mouw: '#F2F2EE', mouwS: '#D4D8DE', suiker: '#F2F2EE' };
const B82_TEMP = [[10, 4], [20, 12], [30, 22], [40, 16], [50, 2]];          // hoogte ballon boven de hals na 1 uur (cm), voorbeeldmetingen
const B82_TIJD = [[0, 0], [10, 6], [20, 13], [30, 19], [40, 22], [50, 22], [60, 22]]; // ballon bij 30 °C in de tijd
const B82_SOORT = [['bakkersgist', 20], ['wijngist', 14], ['biergist', 9]];  // staafdiagram (voorbeeld)
const B82_HART = [[0, 70], [0.5, 102], [1, 126], [1.5, 143], [2, 150], [3, 150], [4, 150], [4.5, 131], [5, 112], [5.5, 98], [6, 88]];

function B82_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B82_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
function B82_antw(ctx, letter, inhoud, a = 1) { const uit = typeof state !== 'undefined' && state.vragen === 'uit'; regel(ctx, uit ? inhoud : `antwoord ${letter}: ${inhoud}`, 120, 118, a, C.groen, 40, 'left', 700); }
function B82_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// Het schrift van de leerling (van dichtbij): één bladzijde ruitjespapier met ringen links. (x, y) = linksboven.
function B82_schrift(ctx, x, y, w, h, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 14); shape(ctx, B82.pagina, B82.paginaR, 2);
  ctx.save(); roundRect(ctx, x, y, w, h, 14); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,0.035)'; ctx.lineWidth = 1.5;
  for (let gx = x + 70; gx < x + w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  for (let gy = y + 30; gy < y + h; gy += 40) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  ctx.restore();
  // ringband
  for (let ry = y + 40; ry < y + h - 20; ry += 62) { ctx.strokeStyle = B82.ring; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x + 4, ry, 16, 9, 0, Math.PI * 0.5, Math.PI * 1.5, true); ctx.stroke();
    ctx.fillStyle = '#121A26'; ctx.beginPath(); ctx.arc(x + 22, ry, 6, 0, 6.283); ctx.fill(); }
  ctx.restore();
}

// Klein schrift in de hand (± 21 × 15 cm). (x, y) = grijppunt; L = breedte in px.
function B82_schriftje(ctx, x, y, L, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = L * 0.72;
  ctx.translate(x, y); ctx.rotate(-0.12); roundRect(ctx, -L * 0.15, -h * 0.85, L, h, 3); shape(ctx, B82.pagina, B82.paginaR, 1.5);
  ctx.strokeStyle = rgba(C.koraal, 0.9); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-L * 0.05, -h * 0.25); ctx.lineTo(L * 0.2, -h * 0.55); ctx.lineTo(L * 0.4, -h * 0.65); ctx.lineTo(L * 0.6, -h * 0.4); ctx.stroke();
  ctx.restore();
}

// Kale grafiek: assen zonder kleur, zonder getallen en zonder titels (cold open en de vraag op welke as de temperatuur komt).
// vals = [[vx, vy], ...]; o.p 0..1 = hoeveel van de lijn; o.pt 0..1 = punten; o.piek 0..1 = gouden ring om het hoogste punt.
function B82_kaal(ctx, x, y, w, h, o = {}) {
  const { a = 1, vals = [], xmin = 0, xmax = 60, ymin = 0, ymax = 25, p = 0, pt = 0, piek = 0, kleur = C.line } = o;
  const X = v => x + (v - xmin) / (xmax - xmin) * w, Y = v => y + h - (v - ymin) / (ymax - ymin) * h;
  if (a <= 0.01) return { X, Y }; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = kleur; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x, y + h); ctx.lineTo(x + w + 18, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 7, y - 6); ctx.lineTo(x, y - 18); ctx.lineTo(x + 7, y - 6); ctx.moveTo(x + w + 6, y + h - 7); ctx.lineTo(x + w + 18, y + h); ctx.lineTo(x + w + 6, y + h + 7); ctx.stroke();
  const n = vals.length;
  if (p > 0 && n > 1) { const tot = p * (n - 1); ctx.strokeStyle = C.koraal; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(X(vals[0][0]), Y(vals[0][1]));
    for (let i = 1; i < n; i++) { const f = clamp(tot - (i - 1), 0, 1); if (f <= 0) break; ctx.lineTo(X(lerp(vals[i - 1][0], vals[i][0], f)), Y(lerp(vals[i - 1][1], vals[i][1], f))); } ctx.stroke(); }
  vals.forEach(([vx, vy], i) => { const f = clamp(pt * n - i, 0, 1); if (f <= 0) return; ctx.fillStyle = C.bgSchema; ctx.strokeStyle = C.koraal; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(X(vx), Y(vy), 9 * ease(Math.min(1, f * 2)), 0, 6.283); ctx.fill(); ctx.stroke(); });
  if (piek > 0.01 && n) { let b = vals[0]; for (const v of vals) if (v[1] > b[1]) b = v; ctx.globalAlpha *= piek; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X(b[0]), Y(b[1]), 30, 0, 6.283); ctx.stroke(); }
  ctx.restore(); return { X, Y };
}

// As-titels met de eenheid apart (de eenheid kan goud oplichten). xt/yt = [naam, eenheid].
function B82_asTitels(ctx, x, y, w, h, xt, yt, o = {}) {
  const { a = 1, ax = 1, ay = 1, hlE = 0, px = 30, kx = C.teal, ky = C.koraal } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.textBaseline = 'alphabetic';
  const deel = (naam, een, kl) => { ctx.font = `700 ${px}px ${F.tekst}`; const w1 = ctx.measureText(naam + ' ').width; const w2 = een ? ctx.measureText(`(${een})`).width : 0; return [een ? w1 : ctx.measureText(naam).width, w2]; };
  if (xt && ax > 0.01) { const [w1, w2] = deel(xt[0], xt[1]); const x0 = x + w / 2 - (w1 + w2) / 2, yy = y + h + px + 56;
    ctx.save(); ctx.globalAlpha *= ax; ctx.font = `700 ${px}px ${F.tekst}`; ctx.textAlign = 'left'; ctx.fillStyle = kx; ctx.fillText(xt[0], x0, yy);
    if (xt[1]) { ctx.fillStyle = hlE > 0.5 ? C.goud : kx; ctx.fillText(`(${xt[1]})`, x0 + w1, yy); }
    if (hlE > 0.01) { ctx.globalAlpha *= hlE; ctx.strokeStyle = C.goud; ctx.lineWidth = 3; roundRect(ctx, x0 + w1 - 10, yy - px - 4, w2 + 20, px + 18, 10); ctx.stroke(); } ctx.restore(); }
  if (yt && ay > 0.01) { const [w1, w2] = deel(yt[0], yt[1]); ctx.save(); ctx.globalAlpha *= ay; ctx.translate(x - 16 - px * 2.4, y + h / 2); ctx.rotate(-Math.PI / 2);
    const x0 = -(w1 + w2) / 2; ctx.font = `700 ${px}px ${F.tekst}`; ctx.textAlign = 'left'; ctx.fillStyle = ky; ctx.fillText(yt[0], x0, 0);
    if (yt[1]) { ctx.fillStyle = hlE > 0.5 ? C.goud : ky; ctx.fillText(`(${yt[1]})`, x0 + w1, 0); }
    if (hlE > 0.01) { ctx.globalAlpha *= hlE; ctx.strokeStyle = C.goud; ctx.lineWidth = 3; roundRect(ctx, x0 + w1 - 10, -px - 4, w2 + 20, px + 18, 10); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}

// Haar hand met wijsvinger (labjasmouw), vingertop op (x, y). ang = richting van de vingertop naar de pols (rad; 0 = naar rechts).
function B82_vinger(ctx, x, y, a = 1, ang = 0.9, s = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round';
  // mouw
  ctx.fillStyle = B82.mouw; ctx.beginPath(); ctx.moveTo(150, -40); ctx.lineTo(330, -52); ctx.lineTo(330, 62); ctx.lineTo(150, 46); ctx.closePath(); ctx.fill();
  ctx.fillStyle = B82.mouwS; ctx.fillRect(146, -40, 16, 86);
  // vuist (handrug) met gekrulde vingers
  ctx.fillStyle = B82.huid; roundRect(ctx, 66, -34, 92, 76, 30); ctx.fill();
  ctx.fillStyle = B82.huidS; for (let k = 0; k < 3; k++) { roundRect(ctx, 70 + k * 2, 2 + k * 13, 44, 12, 6); ctx.fill(); }
  // duim
  ctx.fillStyle = B82.huid; ctx.save(); ctx.translate(96, -30); ctx.rotate(-0.35); roundRect(ctx, -34, -12, 56, 24, 12); ctx.fill(); ctx.restore();
  // wijsvinger
  ctx.fillStyle = B82.huid; roundRect(ctx, 0, -12, 92, 24, 12); ctx.fill();
  ctx.fillStyle = '#EAC9AE'; roundRect(ctx, 4, -8, 16, 12, 5); ctx.fill(); // nagel
  ctx.restore();
}

// Suikerklontje (± 1,5 cm). leeg = 1 → gestippelde omtrek (de suiker is op).
function B82_suiker(ctx, x, y, s = 40, a = 1, leeg = 0) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const d = s * 0.35; const vlak = (f) => { ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x + s / 2, y - s / 2); ctx.lineTo(x + s / 2, y + s / 2); ctx.lineTo(x - s / 2, y + s / 2); ctx.closePath(); f(); ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x - s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2, y - s / 2); ctx.moveTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y + s / 2 - d); ctx.lineTo(x + s / 2, y + s / 2); f(); };
  ctx.save(); ctx.globalAlpha *= 1 - leeg; vlak(() => { ctx.fillStyle = rgba(B82.suiker, 0.85); ctx.fill(); ctx.strokeStyle = '#C9D2DC'; ctx.lineWidth = 2; ctx.stroke(); }); ctx.restore();
  ctx.save(); ctx.globalAlpha *= leeg; ctx.setLineDash([7, 6]); vlak(() => { ctx.strokeStyle = C.text2; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
  ctx.restore();
}

// Labtafel (90 cm hoog) in Schema-stijl. (x0..x1) breedte, voetY = vloer, top = y van het blad.
function B82_tafel(ctx, x0, x1, top, voetY) { ctx.save(); ctx.fillStyle = '#3A4A66'; ctx.fillRect(x0, top, x1 - x0, 16); ctx.fillStyle = '#2E3C56'; ctx.fillRect(x0 + 20, top + 16, 14, voetY - top - 16); ctx.fillRect(x1 - 34, top + 16, 14, voetY - top - 16); ctx.restore(); }

// Punt op een gebroken lijn: positie bij fractie u (0..1) van de lijnlengte in schermcoördinaten.
function B82_langs(pts, u) { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u, 0, 1) * tot; for (let i = 1; i < pts.length; i++) { if (r <= L[i - 1]) { const f = L[i - 1] ? r / L[i - 1] : 0; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } r -= L[i - 1]; }
  return pts[pts.length - 1]; }

// Een stuk van de lijn opnieuw tekenen (goud, dikker) tussen vx0 en vx1.
function B82_stuk(ctx, g, vals, vx0, vx1, a = 1, kleur = C.goud, lw = 9) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a * 0.75; ctx.strokeStyle = kleur; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  let first = true; const pts = [[vx0, g.opLijn(vx0)]].concat(vals.filter(v => v[0] > vx0 && v[0] < vx1)).concat([[vx1, g.opLijn(vx1)]]);
  pts.forEach(([vx, vy]) => { if (vy == null) return; if (first) { ctx.moveTo(g.X(vx), g.Y(vy)); first = false; } else ctx.lineTo(g.X(vx), g.Y(vy)); }); ctx.stroke(); ctx.restore();
}

// Wijzende stip (vervangt de losse hand, 10 dec 2026 na beeldreview): holle gouden ring met een kleine stip in het midden.
function B82_stip(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x, y, 17, 0, 6.283); ctx.stroke();
  ctx.fillStyle = C.goud; ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill(); ctx.restore(); }

// Spreekballon met staartje naar (sx, sy). (x, y) = linksboven.
function B82_ballon(ctx, x, y, w, h, s, sx, sy, a = 1, px = 34) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#F2F2EE'; roundRect(ctx, x, y, w, h, 28); ctx.fill();
  const bx = clamp(sx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 22, y + h - 2); ctx.lineTo(sx, sy); ctx.lineTo(bx + 18, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }

// Schaaltje met een suikerklontje dat kleiner wordt en verdwijnt (op = 0..1).
function B82_schaal(ctx, x, y, a = 1, op = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const k = 1 - ease(op); if (k > 0.02) B82_suiker(ctx, x, y - 22 - 6 * (1 - k), 36 * k, 1, 0);
  ctx.fillStyle = '#3A4A66'; ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 56, y - 14); ctx.quadraticCurveTo(x, y + 26, x + 56, y - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore(); }
