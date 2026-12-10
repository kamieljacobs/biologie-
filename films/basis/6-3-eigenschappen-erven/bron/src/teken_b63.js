// Basis biologie 6.3 · Eigenschappen erven — eigen tekenfuncties (v1.0, 10 dec 2026).
// Gebruikt de gedeelde blok-6-tekeningen uit teken_basis.js (erwt, erwtPlant, allelChip, chromosomenPaar, B6-kleuren).
// Eigen varianten (gemeld in het eindbericht): b63_peul = rijpe, droge peul (geelbruin; erwtPeul is altijd groen/vers),
// b63_plant = erwtPlant die afrijpt (rijp 0..1: dezelfde plant, geelbruin gekleurd), b63_chip = allelChip met een rand in de ouderkleur.

function b63_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function b63_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// allelChip met een gekleurde rand voor de herkomst ('vader' donkerblauw, 'moeder' zandgeel); grijs = verstopt (recessief, niet zichtbaar)
function b63_chip(ctx, x, y, letter, o = {}) {
  const { a = 1, r = 30, rand = null, grijs = false, licht = false } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (rand) { ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 6.283); ctx.fillStyle = rand === 'vader' ? B6.vader : B6.moeder; ctx.fill(); }
  allelChip(ctx, x, y, letter, { r, kleur: grijs ? '#7D8796' : undefined, licht });
  ctx.restore();
}

// rijpe, droge peul (gezien van boven, kleppen open); kleuren: 'geel'|'groen'|lijst per erwt|null (leeg: alleen lege plekjes)
function b63_peul(ctx, x, y, len, o = {}) {
  const { a = 1, hoek = 0, n = 7 } = o, open = o.open == null ? 1 : clamp(o.open, 0, 1), hb = len * 0.16, er = len * 0.06;
  const pos = []; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, dx = (u - 0.5) * len * 0.8; pos.push([x + Math.cos(hoek) * dx - Math.sin(hoek) * Math.sin(u * Math.PI) * hb * 0.08, y + Math.sin(hoek) * dx + Math.cos(hoek) * Math.sin(u * Math.PI) * hb * 0.08]); }
  if (a <= 0.01) return { erwten: pos, r: er };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.lineJoin = 'round';
  const wO = hb * lerp(0.5, 1.15, open);
  const klep = (s, w) => { ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.bezierCurveTo(-len * 0.3, s * w * 1.25, len * 0.3, s * w * 1.25, len / 2, -w * 0.1); ctx.bezierCurveTo(len * 0.25, s * w * 0.35, -len * 0.25, s * w * 0.35, -len / 2, 0); ctx.closePath(); };
  ctx.beginPath(); ctx.ellipse(0, 0, len * 0.47, hb * 0.55 * open + 1, 0, 0, 6.283); ctx.fillStyle = '#EDE3C8'; ctx.fill();
  klep(-1, wO); shape(ctx, '#CDB077', '#8E7748', Math.max(1, len * 0.012));
  klep(1, wO); shape(ctx, '#BC9E63', '#806A3E', Math.max(1, len * 0.012));
  ctx.strokeStyle = '#8E7748'; ctx.lineWidth = Math.max(1.5, len * 0.025); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(-len * 0.56, -hb * 0.1, -len * 0.6, -hb * 0.5); ctx.stroke();
  ctx.restore();
  if (open > 0.2) { ctx.save(); ctx.globalAlpha *= a * clamp((open - 0.2) / 0.3, 0, 1);
    pos.forEach((p, i) => { const k = o.kleur == null ? null : Array.isArray(o.kleur) ? o.kleur[i % o.kleur.length] : o.kleur;
      if (k) erwt(ctx, p[0], p[1], er, k); else { ctx.beginPath(); ctx.arc(p[0], p[1], er * 0.9, 0, 6.283); ctx.fillStyle = '#D9CCAA'; ctx.fill(); ctx.strokeStyle = '#B5A57E'; ctx.lineWidth = 1.5; ctx.stroke(); } });
    ctx.restore(); }
  return { erwten: pos, r: er };
}

// erwtenplant die afrijpt: rijp 0 = groen (juni, bloeiend), 1 = geelbruin en droog (juli); zelfde vorm
function b63_plant(ctx, x, yb, h, o = {}) {
  const { a = 1, rijp = 0, t = 0 } = o; let ank = null;
  if (rijp < 0.99) { ctx.save(); ctx.globalAlpha *= a * (1 - rijp); ank = erwtPlant(ctx, x, yb, h, { t, kleur: 'geel', peulSchaal: 0.6 }); ctx.restore(); }
  if (rijp > 0.01) { // afgerijpt: dezelfde plant op een los canvas, daarna geelbruin gekleurd (geen ctx.filter: dat laat headless screenshots hangen)
    const w = Math.ceil(h * 1.4), hh = Math.ceil(h * 1.15), ox = x - w / 2, oy = yb - h * 1.08;
    if (!b63_plant.cv) b63_plant.cv = document.createElement('canvas');
    const cv = b63_plant.cv; cv.width = w; cv.height = hh; const c2 = cv.getContext('2d');
    c2.save(); c2.translate(-ox, -oy); ank = erwtPlant(c2, x, yb, h, { t, kleur: 'geel', peulSchaal: 0.6, grond: false }); c2.restore();
    c2.globalCompositeOperation = 'source-atop'; c2.fillStyle = 'rgba(176,140,78,0.62)'; c2.fillRect(0, 0, w, hh); c2.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalAlpha *= a * rijp; ctx.drawImage(cv, ox, oy);
    // rijpe, gesloten peulen (± 8 cm = 0,08 h) hangen aan de stengel
    [[0.32, 1], [0.5, -1], [0.66, 1]].forEach(([u, k], i) => { const px = x + k * h * 0.09, py = yb - h * u; b63_dichtePeul(ctx, px, py, h * 0.09, k > 0 ? 1.25 : 1.9); if (i === 1) ank = Object.assign({}, ank, { rijpePeul: [px, py + h * 0.03] }); });
    ctx.restore(); }
  return ank || erwtPlant(ctx, x, yb, h, { a: 0 });
}

// bordje bij een plant met een getekende erwt (geel of groen); geen tekst
function b63_bordje(ctx, x, yb, kleur, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#8A6A4E'; ctx.fillRect(x - 4, yb - 110, 8, 110);
  roundRect(ctx, x - 50, yb - 170, 100, 70, 8); shape(ctx, '#F2EEE4', '#B8B0A0', 2);
  erwt(ctx, x, yb - 135, 22, kleur); ctx.restore(); }

// tijdlijn bovenin: JUNI → JULI, wijzer pos 0 (juni) .. 1 (juli)
function b63_tijdlijn(ctx, pos, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const x0 = 1500, x1 = 1800, y = 74;
  ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  text(ctx, 'JUNI', x0, y + 44, fTekst(28, 700), pos < 0.5 ? C.text : C.text2, 'center');
  text(ctx, 'JULI', x1, y + 44, fTekst(28, 700), pos >= 0.5 ? C.text : C.text2, 'center');
  circ(ctx, x0, y, 7, C.line); circ(ctx, x1, y, 7, C.line);
  const px = lerp(x0, x1, clamp(pos, 0, 1)); ctx.beginPath(); ctx.moveTo(px, y - 8); ctx.lineTo(px - 14, y - 30); ctx.lineTo(px + 14, y - 30); ctx.closePath(); ctx.fillStyle = C.goud; ctx.fill();
  ctx.restore(); }

// grond voor Macro (moestuin)
function b63_tuin(ctx, voet) { bg(ctx, 'macro');
  ctx.fillStyle = C.bgMacroHill; ctx.beginPath(); ctx.moveTo(0, voet - 120); ctx.quadraticCurveTo(700, voet - 200, 1920, voet - 110); ctx.lineTo(1920, voet); ctx.lineTo(0, voet); ctx.fill();
  ctx.fillStyle = C.bgMacroFront; ctx.fillRect(0, voet, 1920, 1080 - voet);
  ctx.fillStyle = '#5C4636'; ctx.fillRect(0, voet - 6, 1920, 16); }

// penseel in de hand (hold-functie voor persoon)
function b63_penseel(ctx, x, y, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate((ang || 0) - 1.2); ctx.lineCap = 'round';
  ctx.strokeStyle = '#B5875A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -40); ctx.stroke();
  ctx.fillStyle = '#C9C9C9'; ctx.fillRect(-4, -50, 8, 12); ctx.fillStyle = '#E8D9A8'; ctx.beginPath(); ctx.moveTo(-5, -50); ctx.quadraticCurveTo(0, -72, 5, -50); ctx.fill(); ctx.restore(); }

// stuifmeelkorreltjes
function b63_stuifmeel(ctx, x, y, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 9; i++) { const w = wander(i + 40, t, 6, 0.5); circ(ctx, x + (hash(i * 3) - 0.5) * 40 + w.x, y + (hash(i * 3 + 1) - 0.5) * 30 + w.y, 3.2, '#F2D27A'); } ctx.restore(); }

// spreek/puzzelkaart bovenaan
function b63_puzzel(ctx, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTitel(58); const w = ctx.measureText(s).width + 90;
  b63_kaart(ctx, 960 - w / 2, 110, w, 110, 1, C.goud); text(ctx, s, 960, 186, fTitel(58), C.text, 'center'); ctx.restore(); }

// celkern met één chromosomenpaar in een zoomcirkel-inhoud
function b63_kern(ctx, cx, cy, R, t) { bg(ctx, 'micro');
  ctx.fillStyle = rgba('#2A3448', 0.9); ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4);
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.86, 0, 6.283); shape(ctx, rgba(C.kern, 0.55), C.kernR, 2.5); }

// gesloten rijpe peul aan de plant (hangt; (x, y) = steeltje)
function b63_dichtePeul(ctx, x, y, len, hoek = 1.4) { ctx.save(); ctx.translate(x, y); ctx.rotate(hoek); ctx.lineJoin = 'round';
  ctx.strokeStyle = '#8E7748'; ctx.lineWidth = Math.max(1.5, len * 0.06); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.15, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(len * 0.12, 0); ctx.bezierCurveTo(len * 0.35, -len * 0.24, len * 0.9, -len * 0.2, len * 1.12, len * 0.02); ctx.bezierCurveTo(len * 0.9, len * 0.2, len * 0.35, len * 0.22, len * 0.12, 0); ctx.closePath();
  shape(ctx, '#C9AC70', '#806A3E', Math.max(1, len * 0.04));
  ctx.fillStyle = 'rgba(128,106,62,0.35)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(len * (0.3 + i * 0.16), 0, len * 0.06, 0, 6.283); ctx.fill(); }
  ctx.restore(); }
// open peul in de hand (hold-functie); bewaart de plek in b63_handPeul.pos
function b63_handPeul(ctx, x, y) { b63_handPeul.pos = [x + 10, y - 8]; b63_peul(ctx, x + 10, y - 8, 54, { kleur: 'geel', n: 7, hoek: -0.3 }); }
