// Basis biologie 7.1 · Ecosysteem: biotisch en abiotisch — scènes per alinea (v1.0, 11 dec 2026).
// Perspectief: de kijker is een bruine kikker ('jij'). Look Macro voor de poel (s01, s03, s12, s17), Schema voor 'wat heb jij nodig?' (s04–s07),
// populatie/levensgemeenschap (s08–s11), de doorsnede in de winter (s13–s16) en de samenvatting; Micro alleen in één zoomcirkel (algen, s16).
// Cast (geen namen): de leerling (noor) met het schepnet, de docent (visser), een klasgenoot (bilal). Winter: noor en bilal in outfit 'winter'.
// Kleurtaal blok 7: levend groen, niet-levend teal (B7.abio), voedselpijl goud van gegeten naar eter, zuurstof teal stipjes.
// ECHTE MATEN: bruine kikker ± 8 cm · mug ± 6 mm · reiger ± 90 cm · waterkever ± 3,5 cm · riet ± 1,8 m · leerling 1,65 m · poel ± 10 m breed, ± 1–1,5 m diep · alg ± 10 µm.
// Een kikker naast een mens staat altijd in een eigen kader met maatstreepje.

const B71_BORD = { kik: [960, 520], ins: [330, 400], riet: [330, 720], rei: [680, 750], abio: { water: [1250, 380], zuurstof: [1490, 380], temperatuur: [1730, 380], licht: [1370, 680], bodem: [1610, 680] } };

// het bord 'wat heb jij nodig?' (s04–s07): A = zichtbaarheid per onderdeel
function B71_bordTeken(ctx, t, A0) { const B = B71_BORD, [kx, ky] = B.kik; const A = new Proxy(A0, { get: (o, k) => o[k] || 0 });
  // kolomkoppen
  B71_laag(ctx, A.levend, () => metaText(ctx, 'levend', 480, 150, C.groen, 'center', 34));
  B71_laag(ctx, A.nietlevend, () => metaText(ctx, 'niet-levend', 1490, 150, B7.abio, 'center', 34));
  // levend: plaatjes met een organisme (elk op een eigen schaal; maat eronder)
  B71_plaat(ctx, ...B.ins, 100, A.ins, () => { B71_mug(ctx, B.ins[0] + 10, B.ins[1] - 10, 220, { t }); });
  B71_laag(ctx, A.ins, () => text(ctx, '± 6 mm', B.ins[0], B.ins[1] + 140, fTekst(26, 600), C.text2, 'center'));
  B71_plaat(ctx, ...B.riet, 100, A.riet, () => { riet(ctx, B.riet[0] - 30, B.riet[1] + 90, 0.9, { n: 3, t, h: 180 }); ctx.fillStyle = B7.water; ctx.fillRect(B.riet[0] - 100, B.riet[1] + 40, 200, 70); kroos(ctx, B.riet[0] + 30, B.riet[1] + 40, 3.5, { w: 120, dicht: 0.9 }); });
  B71_plaat(ctx, ...B.rei, 100, A.rei, () => { reiger(ctx, B.rei[0] - 10, B.rei[1] + 92, 1.95, { t }); });
  B71_laag(ctx, A.rei, () => text(ctx, '± 90 cm', B.rei[0] + 112, B.rei[1] + 80, fTekst(26, 600), C.text2, 'left'));
  // voedselpijlen (goud, van gegeten naar eter)
  voedselPijl(ctx, B.ins, B.kik, { marge: [108, 140], u: A.pIns, a: A.pIns > 0 ? 1 : 0 });
  voedselPijl(ctx, B.kik, B.rei, { marge: [140, 108], u: A.pRei, a: A.pRei > 0 ? 1 : 0 });
  B71_draad(ctx, B.riet[0], B.riet[1], kx, ky, A.pRiet, C.groen, { marge: 115, kop: false, krom: -20 });
  tag(ctx, 'voedsel', 640, 380, C.goud, A.tIns, 'center', 30);
  tag(ctx, 'schuilplek', 560, 580, C.groen, A.tRiet, 'center', 30);
  tag(ctx, 'vijand', 860, 745, C.goud, A.tRei, 'center', 30);
  // jij: de kikker in het midden (8 cm = 192 px, dus 1 cm = 24 px)
  B71_plaat(ctx, kx, ky, 135, 1, () => kikker(ctx, kx + 4, ky + 52, 24, { t }), C.goud, 4);
  text(ctx, 'jij', kx, ky + 182, fTekst(34, 700), C.goud, 'center');
  // niet-levend: iconen
  const ic = { water: waterdruppelIcoon, zuurstof: B71_zuurstofIcoon, temperatuur: thermometerIcoon, licht: zonIcoon, bodem: bodemIcoon };
  for (const k of Object.keys(ic)) { const [x, y] = B.abio[k]; ic[k](ctx, x, y, 170, { a: A[k], t }); B71_laag(ctx, A[k], () => naamBij(ctx, k, '', x, k === 'licht' || k === 'bodem' ? y + 125 : y - 98, 1, 'center')); }
  // teal draden van wat de kikker nodig heeft (water, zuurstof, temperatuur) naar de kikker
  ['water', 'zuurstof', 'temperatuur'].forEach(k => { const [x, y] = B.abio[k]; B71_draad(ctx, x, y, kx, ky, A['d' + k] || 0, B7.abio, { marge: 0, kop: true, lw: 4 }); });
  // namen biotisch/abiotisch
  B71_laag(ctx, A.bio, () => { text(ctx, 'biotisch', 480, 215, fTitel(50), C.groen, 'center'); });
  B71_laag(ctx, A.abiot, () => { text(ctx, 'abiotisch', 1490, 215, fTitel(50), B7.abio, 'center'); });
}
// de draden starten aan de rand van het icoon (85) en eindigen aan de rand van de kikker (140)
function B71_draadIcoon(ctx, k, u) { const B = B71_BORD, [x, y] = B.abio[k], [kx, ky] = B.kik; const L = Math.hypot(kx - x, ky - y), ux = (kx - x) / L, uy = (ky - y) / L;
  B71_draad(ctx, x + ux * 90, y + uy * 90, kx - ux * 145, ky - uy * 145, u, B7.abio, { lw: 4 }); }

// bovenaanzicht van de poel met dieren (s08–s11): o.ring = {kikker, kever, riet, libel}: [kleur, alpha]; o.jij = alpha van de gouden ring om 'jij'
function B71_popTeken(ctx, t, o = {}) { B71_poelBoven(ctx, { t });
  B71_RIET.forEach(([x, y], i) => { B71_rietBoven(ctx, x, y, 34, B7.riet); });
  B71_POP.kever.forEach(([x, y], i) => waterkever(ctx, x, y, 12, { hoek: hash(i * 3) * 6.28, t: t + i }));
  B71_POP.libel.forEach(([x, y], i) => libel(ctx, x, y, 9, { hoek: 0.4 + i * 2.2, vlieg: 1, t: t + i }));
  B71_POP.kikker.forEach(([x, y], i) => kikker(ctx, x, y + 22, 9, { pose: 'zit', kijk: i % 2 ? -1 : 1, t: t + i }));
  const ring = (lijst, kl, a, r = 50, dy = 0) => B71_laag(ctx, a, () => lijst.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y + dy, r, 0, 6.283); ctx.strokeStyle = kl; ctx.lineWidth = 5; ctx.stroke(); }));
  const R = o.ring || {};
  if (R.kikker) ring(B71_POP.kikker, R.kikker[0], R.kikker[1]);
  if (R.kever) ring(B71_POP.kever, R.kever[0], R.kever[1], 42);
  if (R.libel) ring(B71_POP.libel, R.libel[0], R.libel[1], 52);
  if (R.riet) ring(B71_RIET, R.riet[0], R.riet[1], 46);
  if (o.jij) ring([B71_POP.kikker[2]], C.goud, o.jij, 56);
  metaText(ctx, 'dieren vergroot', 1790, 815, C.text2, 'right', 24);
}

// winterdoorsnede (s13–s16): poel 10 m, kader 1920 px breed (± 1,5 px per cm), bodem boven y 880; de kikker zelf staat in een zoomcirkel (1 cm = 30 px)
function B71_plant(ctx, x, yb, hp, t = 0) { // ondergedoken waterplant, dikker en lichter dan _b7waterplant (leesbaar op de doorsnede)
  ctx.save(); ctx.lineCap = 'round'; const pt = u => [x + Math.sin(u * 3 + t * 0.8) * hp * 0.06 * u, yb - u * hp];
  ctx.strokeStyle = '#5E9E68'; ctx.lineWidth = 5; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const q = pt(k / 12); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke();
  for (let k = 1; k <= 7; k++) { const u = k / 8, q = pt(u), sg = k % 2 ? 1 : -1, l = hp * 0.2 * (1 - u * 0.4); ctx.beginPath(); ctx.ellipse(q[0] + sg * l * 0.45, q[1] - l * 0.2, l * 0.55, Math.max(3, l * 0.16), sg * -0.45, 0, 6.283); ctx.fillStyle = k % 2 ? '#7FC48F' : '#6FB67A'; ctx.fill(); }
  ctx.restore(); }
function B71_doorsnede(ctx, t) { const p = poel(ctx, 0, 80, 1920, 780, { doorsnede: true, seizoen: 'winter', diepte: 1.5, t, riet: true, planten: false });
  const [xa, xb] = p.randen; p.planten = [];
  [0.2, 0.33, 0.5, 0.68, 0.8].forEach((u, i) => { const x = lerp(xa, xb, u), yb = p.oppervlak + p.diepte * Math.pow(Math.sin(Math.PI * u), 0.55) * (1 + 0.06 * Math.sin(u * 7)); const hp = Math.min((70 + 30 * hash(i)) * p.schaal, (yb - p.oppervlak) * 0.75); B71_plant(ctx, x, yb + 2, hp, t + i); p.planten.push([x, yb - hp]); });
  return p; }
const B71_ZK = { x: 1340, y: 380, r: 300 };
// zoomcirkel: lucht en ijs bovenin, water, modder onderin; o.half 0..1 = de kikker zakt half in de modder (onderkant achter de modderlaag)
function B71_kikkerZoom(ctx, t, p, o = {}) { const { zak = 1, huid = 0, a = 1, half = 1 } = o; const Z = B71_ZK;
  const yIjs = Z.y - 190, yb = Z.y + 150;
  zoomCircle(ctx, Z.x, Z.y, Z.r, p.winterplek[0], p.winterplek[1], '', a, () => {
    ctx.fillStyle = '#31435E'; ctx.fillRect(Z.x - Z.r, Z.y - Z.r, 2 * Z.r, yIjs - (Z.y - Z.r)); // lucht
    ctx.fillStyle = B7.water; ctx.fillRect(Z.x - Z.r, yIjs, 2 * Z.r, yb - yIjs);
    ctx.fillStyle = B7.ijs; ctx.fillRect(Z.x - Z.r, yIjs - 14, 2 * Z.r, 30); ctx.fillStyle = B7.ijsR; ctx.fillRect(Z.x - Z.r, yIjs - 16, 2 * Z.r, 5);
    const modder = () => { ctx.fillStyle = B7.modder; ctx.fillRect(Z.x - Z.r, yb, 2 * Z.r, Z.r); ctx.fillStyle = B7.modderL; ctx.fillRect(Z.x - Z.r, yb, 2 * Z.r, 10); };
    modder();
    B71_plant(ctx, Z.x - 190, yb + 4, 300, t);
    const ky = lerp(Z.y - 60, lerp(yb + 4, yb + 44, half), ease(zak)); // de kikker zakt naar de bodem (8 cm = 240 px)
    ctx.save(); ctx.filter = 'brightness(1.35)'; kikker(ctx, Z.x + 40, ky, 30, { pose: zak > 0.95 ? 'winterrust' : 'zwem', t: t * 0.2 }); ctx.restore();
    if (half > 0.01 && zak > 0.95) { ctx.save(); ctx.globalAlpha *= half; ctx.beginPath(); ctx.rect(Z.x - 160, yb, 420, 70); ctx.clip(); modder(); ctx.restore(); } // modder over de onderkant
    if (huid > 0.01) for (let i = 0; i < 9; i++) { const ph = (t * 0.25 + hash(i * 7)) % 1, sx = Z.x - 160 + hash(i * 3) * 380, sy = yIjs + 40 + hash(i * 5) * 80;
      B71_o2(ctx, lerp(sx, Z.x + 30 + (i - 4) * 18, ph), lerp(sy, yb - 50, ph), 9, huid * (1 - ramp(ph, 0.85, 0.15))); }
  });
  B71_maat(ctx, Z.x - 80, Z.y + Z.r - 70, 240, '8 cm', a * zak);
  return { yIjs, yb };
}

Object.assign(SCENES, {
  title(ctx, t) { // kikker op schaal 1 cm = 34 px (8 cm = 272 px) met de abiotische iconen eromheen
    const a = ramp(t, 0.2, 0.8);
    B71_plaat(ctx, 1500, 560, 190, a, () => kikker(ctx, 1505, 636, 32, { t }), C.groen, 4);
    zonIcoon(ctx, 1790, 300, 120, { a, t }); waterdruppelIcoon(ctx, 1810, 560, 120, { a }); thermometerIcoon(ctx, 1760, 810, 120, { a });
  },

  // ---------- Cold open (Macro op kikkerhoogte; 1 cm = 30 px: kikker 8 cm = 240 px, lelieblad 25 cm = 750 px; riet ver weg, kleiner) ----------
  s01(ctx, t, q) { bg(ctx, 'macro'); const yW = 600;
    ctx.fillStyle = '#2C4466'; ctx.fillRect(0, 0, W, yW);
    ctx.fillStyle = B7.grasD; ctx.fillRect(0, yW - 110, W, 110); // overkant (ver weg)
    for (let i = 0; i < 11; i++) riet(ctx, 60 + i * 180 + hash(i) * 60, yW - 104, 2.2, { n: 3, t: t + i, h: 175 });
    ctx.fillStyle = B7.water; ctx.fillRect(0, yW - 4, W, 880 - yW + 4);
    ctx.strokeStyle = B7.waterL; ctx.lineWidth = 2; for (let i = 0; i < 8; i++) { const xx = 80 + i * 240 + 30 * Math.sin(t * 0.5 + i); ctx.beginPath(); ctx.moveTo(xx, yW + 40 + (i % 3) * 60); ctx.lineTo(xx + 110, yW + 40 + (i % 3) * 60); ctx.stroke(); }
    kroos(ctx, 300, yW, 30, { w: 420, dicht: 0.85, seed: 2 }); kroos(ctx, 1580, yW, 30, { w: 520, dicht: 0.85, seed: 6 });
    // schaduw van een reiger glijdt over het water (bij 'groeit'); de kikker springt het water in
    const tS = q.at('groeit'), S = clamp((t - tS) / 2.4, 0, 1), sp = clamp((t - tS - 1.2) / 0.7, 0, 1);
    if (S > 0 && S < 1) { ctx.save(); ctx.globalAlpha = 0.35 * Math.sin(S * Math.PI); ctx.fillStyle = '#0E1A2A'; ctx.beginPath(); ctx.ellipse(lerp(-300, 2200, S), yW + 140, 420, 46, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
    B71_lelieblad(ctx, 960, yW + 30, 750);
    if (sp < 0.5) kikker(ctx, 940, yW + 26 - Math.sin(sp * Math.PI) * 120, 30, { pose: 'zit', t });
    else kikker(ctx, lerp(1060, 1300, sp), yW + 150 + 60 * sp, 30, { pose: 'zwem', t }); // onder water
    if (sp >= 0.5) { ctx.save(); ctx.fillStyle = B7.water; ctx.globalAlpha = 0.0; ctx.restore(); }
    // een mug (± 6 mm = 18 px) zoemt rond de kikker
    if (sp < 0.3) B71_mug(ctx, 1080 + 90 * Math.sin(t * 1.3), yW - 150 + 40 * Math.sin(t * 2.1), 30, { t });
    B71_maat(ctx, 820, yW + 120, 240, '8 cm', q.on('Acht', 1, 0.4) * (1 - sp));
    const Pz = q.on('nodig', 1, 0.5);
    B71_laag(ctx, Pz, () => { B71_kaart(ctx, 1180, 120, 620, 150, 1, C.goud); text(ctx, 'Wat heb jij nodig?', 1490, 215, fTitel(56), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // Macro: oever; 1 cm = 2,5 px (leerling 1,65 m = 412 px, riet 1,8 m = 450 px). De kikker staat in een eigen kader (1 cm = 20 px).
  s03(ctx, t, q) { bg(ctx, 'macro'); const k = 2.5, ov = B71_oever(ctx, { k, t });
    const Kl = q.on('klas', 1, 0.3);
    // docent links met een klembord (± 23 × 32 cm), dan een klasgenoot, dan de leerling met het schepnet: geen armen over elkaar
    persoon(ctx, 'bilal', 470, ov.grond, 1.65 * 100 * k * 1.02, { t, kijk: 1, a: Kl });
    persoon(ctx, 'visser', 130, ov.grond, 1.70 * 100 * k, { t, kijk: 1, pose: 'vasthouden', a: Kl, hold: (c, hx, hy) => B71_klembord(c, hx, hy, k) });
    persoon(ctx, 'noor', 700, ov.grond, 1.65 * 100 * k, { t, kijk: 1, pose: 'vasthouden', a: Kl, hold: (c, hx, hy) => B71_schepnet(c, hx, hy, ov.rand + 150, ov.water + 40, k) });
    const S1 = B71_fase(t, q.at('Schrijf'), q.at('ook'), 0.3), S2 = q.on('ook', 1, 0.3);
    B71_spreek(ctx, 30, 200, 560, 100, 'Schrijf op wat hier leeft.', 140, 350, S1, 36);
    B71_spreek(ctx, 30, 200, 560, 100, 'En ook wat niet leeft!', 140, 350, S2, 36);
    // jij: de kikker in een eigen kader (1 cm = 20 px: 8 cm = 160 px)
    B71_kader(ctx, 1460, 110, 400, 300, 1, () => { ctx.fillStyle = B7.water; ctx.fillRect(1460, 300, 400, 120); B71_lelieblad(ctx, 1660, 306, 360); kikker(ctx, 1650, 302, 20, { t }); });
    text(ctx, 'jij', 1490, 160, fTekst(34, 700), C.goud, 'left'); B71_maat(ctx, 1570, 350, 160, '8 cm');
  },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const Ins = q.on('Insecten', 1, 0.4), Ri = q.on('Riet', 1, 0.4), Re = q.on('reiger', 1, 0.4);
    B71_bordTeken(ctx, t, { levend: q.on('leeft', 1, 0.4), ins: Ins, pIns: clamp((t - q.at('eet')) / 0.7, 0, 1), tIns: q.on('eet', 1, 0.4),
      riet: Ri, pRiet: clamp((t - q.at('verstopt')) / 0.7, 0, 1), tRiet: q.on('verstopt', 1, 0.4), rei: Re, pRei: clamp((t - q.at('eten')) / 0.7, 0, 1), tRei: q.on('eten', 1, 0.4) });
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    B71_bordTeken(ctx, t, { levend: 1, ins: 1, pIns: 1, tIns: 1, riet: 1, pRiet: 1, tRiet: 1, rei: 1, pRei: 1, tRei: 1, bio: q.on('biotische', 1, 0.4) });
    // voedsel · vijand · concurrent: lichten op onder 'biotisch'
    // geen losse chips meer: de tags 'voedsel' en 'vijand' staan al bij hun pijl (één chip per pijl); 'concurrent' alleen in de stem
  },

  s06(ctx, t, q) { bg(ctx, 'schema');
    const Wa = q.on('water', 1, 0.4), Zu = q.on('zuurstof', 1, 0.4), Te = q.on('temperatuur', 1, 0.4), Li = q.on('licht', 1, 0.4), Bo = q.on('bodem', 1, 0.4);
    B71_bordTeken(ctx, t, { levend: 1, ins: 1, pIns: 1, tIns: 0, riet: 1, pRiet: 1, tRiet: 0, rei: 1, pRei: 1, tRei: 0, bio: 1, nietlevend: Wa, water: Wa, zuurstof: Zu, temperatuur: Te, licht: Li, bodem: Bo,
      abiot: q.on('abiotische', 1, 0.4) });
    B71_draadIcoon(ctx, 'water', clamp((t - q.at('droog')) / 0.7, 0, 1)); B71_draadIcoon(ctx, 'zuurstof', clamp((t - q.at('nodig')) / 0.7, 0, 1)); B71_draadIcoon(ctx, 'temperatuur', clamp((t - q.at('temperatuur') - 0.3) / 0.7, 0, 1));
  },

  s07(ctx, t, q) { bg(ctx, 'schema');
    B71_bordTeken(ctx, t, { levend: 1, ins: 1, pIns: 1, riet: 1, pRiet: 1, rei: 1, pRei: 1, bio: 1, nietlevend: 1, water: 1, zuurstof: 1, temperatuur: 1, licht: 1, bodem: 1, abiot: 1 });
    ['water', 'zuurstof', 'temperatuur'].forEach(k => B71_draadIcoon(ctx, k, 1));
    const Or = q.on('organismen', 1, 0.4), Om = q.on('omgeving', 1, 0.4), E = q.on('ecosysteem', 1, 0.5);
    B71_laag(ctx, Or * (1 - E), () => { roundRect(ctx, 150, 100, 960, 780, 24); ctx.strokeStyle = C.groen; ctx.lineWidth = 4; ctx.stroke(); });
    B71_laag(ctx, Om * (1 - E), () => { roundRect(ctx, 1110, 100, 760, 780, 24); ctx.strokeStyle = B7.abio; ctx.lineWidth = 4; ctx.stroke(); });
    B71_laag(ctx, E, () => { roundRect(ctx, 130, 80, 1760, 800, 28); ctx.strokeStyle = C.goud; ctx.lineWidth = 6; ctx.stroke(); });
    B71_laag(ctx, E, () => { roundRect(ctx, 760, 40, 400, 76, 38); ctx.fillStyle = '#16202E'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); text(ctx, 'ecosysteem', 960, 92, fTitel(48), C.goud, 'center'); });
  },

  // ---------- H2 (bovenaanzicht van de poel, Schema; dieren vergroot) ----------
  s08(ctx, t, q) { bg(ctx, 'schema');
    const J = B71_fase(t, 0.2, q.at('Welke'), 0.4); // tijdens de vraag: niets opgelicht, geen label
    B71_popTeken(ctx, t, { jij: J });
    B71_laag(ctx, J, () => naamBij(ctx, 'jij', '', B71_POP.kikker[2][0] + 70, B71_POP.kikker[2][1] + 14, 1, 'left', C.goud));
  },

  s10(ctx, t, q) { bg(ctx, 'schema'); B71_antw(ctx, 'antwoord a: alle bruine kikkers in deze poel');
    const P = ramp(t, 0.2, 0.5), Di = B71_fase(t, q.at('dieren'), q.at('poelen'), 0.4), Po = q.on('poelen', 1, 0.4);
    B71_popTeken(ctx, t, { ring: { kikker: [C.groen, P] } });
    naamBij(ctx, 'populatie', 'één soort · één plek', 1340, 120, q.on('soort', 1, 0.4), 'center', C.groen);
    // niet alle dieren: kevers en libellen krijgen een koraal kruis
    B71_laag(ctx, Di, () => { [...B71_POP.kever, ...B71_POP.libel].forEach(([x, y]) => kruis(ctx, x, y, 22, 1, C.koraal)); });
    tag(ctx, 'niet alle dieren', 1040, 840, C.koraal, Di, 'center', 30);
    // niet alle poelen: een tweede poel in de hoek met een kruis
    B71_laag(ctx, Po, () => { ctx.beginPath(); ctx.ellipse(250, 760, 150, 64, 0, 0, 6.283); ctx.fillStyle = B7.water; ctx.fill(); kikker(ctx, 220, 780, 5, {}); kikker(ctx, 290, 770, 5, { kijk: -1 }); kruis(ctx, 250, 760, 40, 1, C.koraal); });
    tag(ctx, 'niet alle poelen', 250, 680, C.koraal, Po, 'center', 28);
  },

  s11(ctx, t, q) { bg(ctx, 'schema');
    const Kv = q.on('waterkevers', 1, 0.4), Ri = q.on('riet', 1, 0.4), Kr = q.on('kroos', 1, 0.4), L = q.on('levensgemeenschap', 1, 0.5), E = q.on('ecosysteem', 1, 0.5);
    const Wa = q.on('water', 2, 0.4), Li = q.on('licht', 1, 0.4), Bo = q.on('bodem', 1, 0.4);
    B71_popTeken(ctx, t, { ring: { kikker: [C.groen, 1], kever: [B7.plantL, Kv], riet: ['#A8D68F', Ri], libel: ['#6FD0A0', L] } });
    // kroos: rand om de kroosvelden
    B71_laag(ctx, Kr, () => { [[900, 400, 110], [1260, 640, 100]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, 0, 6.283); ctx.strokeStyle = '#C6E6A0'; ctx.lineWidth = 5; ctx.stroke(); }); });
    naamBij(ctx, 'levensgemeenschap', 'alle populaties samen', 1040, 110, L, 'center', C.groen);
    // niet-levend erbij: iconen rond de poel
    waterdruppelIcoon(ctx, 230, 300, 130, { a: Wa }); zonIcoon(ctx, 230, 500, 130, { a: Li, t }); bodemIcoon(ctx, 230, 700, 130, { a: Bo });
    B71_laag(ctx, E, () => { roundRect(ctx, 120, 175, 1700, 670, 28); ctx.strokeStyle = C.goud; ctx.lineWidth = 6; ctx.stroke(); });
    naamBij(ctx, 'ecosysteem', '', 1790, 230, E, 'right', C.goud);
  },

  // ---------- H3 (winter) ----------
  // Macro schuin vooraanzicht van de bevroren poel (± 10 m); de kikker in een eigen kader (1 cm = 16 px) met een thermometer, gelijk aan die in het water
  s12(ctx, t, q) { bg(ctx, 'macro');
    const Wi = q.on('winter', 1, 1.2);
    poel(ctx, 60, 120, 1200, 700, { seizoen: Wi > 0.5 ? 'winter' : 'zomer', t, kroos: 0.3 });
    const Af = clamp((t - q.at('koelt')) / 2.2, 0, 1), v = lerp(0.7, 0.18, Af);
    thermometerIcoon(ctx, 1100, 760, 120, { waarde: v, a: q.on('water', 1, 0.4) });
    naamBij(ctx, 'temperatuur water', '', 1100, 860, q.on('water', 1, 0.4), 'center');
    B71_kader(ctx, 1320, 150, 520, 520, 1, () => { ctx.fillStyle = B7.water; ctx.fillRect(1320, 150, 520, 520); kikker(ctx, 1560, 470, 16, { pose: 'zwem', t: t * lerp(1, 0.2, Af) }); });
    text(ctx, 'jij', 1350, 200, fTekst(34, 700), C.goud, 'left'); B71_maat(ctx, 1500, 560, 128, '8 cm');
    thermometerIcoon(ctx, 1760, 300, 120, { waarde: v, a: q.on('jij', 2, 0.4) });
    const Gl = q.on('koud', 1, 0.4); tag(ctx, 'even koud', 1580, 780, B7.abio, Gl, 'center', 32);
  },

  // doorsnede winter (poel 10 m breed); zoomcirkel 1 cm = 22 px
  s13(ctx, t, q) { bg(ctx, 'macro'); const p = B71_doorsnede(ctx, t);
    const Z = clamp((t - q.at('zakt')) / 2.0, 0, 1), H = q.on('huid', 1, 0.6);
    const Mo = q.on('modder', 1, 0.8);
    B71_kikkerZoom(ctx, t, p, { zak: Z, huid: H, half: Mo });
    naamBij(ctx, 'modder', '', B71_ZK.x - 100, B71_ZK.y + 205, Mo, 'center');
    naamBij(ctx, 'zuurstof', 'door je huid', B71_ZK.x + B71_ZK.r + 20, B71_ZK.y - 120, H, 'left', B7.abio);
  },

  s14(ctx, t, q) { bg(ctx, 'macro'); const p = B71_doorsnede(ctx, t);
    const Ij = q.on('ijs', 1, 0.4), Lu = B71_fase(t, q.at('lucht'), q.at('Waar'), 0.4);
    B71_laag(ctx, Ij, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.strokeRect(p.randen[0] - 10, p.oppervlak - 16, p.randen[1] - p.randen[0] + 20, 40); });
    B71_kikkerZoom(ctx, t, p, { zak: 1 });
    naamBij(ctx, 'ijs', '', p.randen[0] + 40, p.oppervlak - 34, Ij, 'left');
    // lucht kan er niet bij: pijl van boven, koraal kruis op het ijs
    B71_laag(ctx, Lu, () => { naamBij(ctx, 'lucht', '', 560, 140, 1, 'center', C.text2); pijl(ctx, 560, 170, 560, p.oppervlak - 30, C.text2, 1, 4, 18); kruis(ctx, 560, p.oppervlak - 4, 26, 1, C.koraal); });
  },

  s16(ctx, t, q) { bg(ctx, 'macro'); const p = B71_doorsnede(ctx, t); B71_antw(ctx, 'antwoord c: waterplanten en algen', 1, 780);
    B71_kikkerZoom(ctx, t, p, { zak: 1, a: 1 - ramp(t, 0.3, 0.5) });
    // zuurstof (teal stipjes) komt uit de waterplanten op de bodem en verspreidt zich door het water
    const Zs = q.on('zuurstof', 1, 0.5); const xa = p.randen[0], xb = p.randen[1];
    if (Zs > 0) for (let i = 0; i < 25; i++) { const ph = (t * 0.18 + hash(i * 11)) % 1, [x0, y0] = p.planten[i % 5]; B71_o2(ctx, x0 + (hash(i * 3) - 0.5) * 60 + Math.sin(ph * 6 + i) * 16, lerp(y0 + 20, p.oppervlak + 30, ph), 7, Zs * Math.sin(ph * Math.PI)); }
    naamBij(ctx, 'waterplanten', '', p.planten[1][0], p.planten[1][1] - 16, q.on('Waterplanten', 1, 0.4), 'center', C.groen);
    tag(ctx, 'zuurstof', 960, p.oppervlak + 100, B7.abio, Zs, 'center', 32);
    // algen in een zoomcirkel (Micro, ± 10 µm), boven het water met een korte kegel naar het water eronder
    const Al = q.on('algen', 1, 0.5), zx = 1600, zy = 240, zr = 130;
    zoomCircle(ctx, zx, zy, zr, 1520, p.oppervlak + 70, '', Al, () => { bg(ctx, 'micro'); alg(ctx, zx - 30, zy - 5, 52, { t }); alg(ctx, zx + 70, zy + 55, 26, { soort: 'bol' }); alg(ctx, zx + 50, zy - 75, 24, { soort: 'bol' });
      for (let i = 0; i < 6; i++) { const ph = (t * 0.3 + i / 6) % 1; B71_o2(ctx, zx - 10 + i * 10, zy - 20 - ph * 100, 7, Al * Zs * (1 - ph)); } });
    naamBij(ctx, 'algen', '', zx - zr - 16, zy - 10, Al, 'right', C.groen); B71_laag(ctx, Al, () => text(ctx, '± 0,01 mm', zx - zr - 16, zy + 26, fTekst(26, 600), C.text2, 'right'));
  },

  // Macro: oever in de winter (1 cm = 2,5 px); rechts boven een schema: waterplant → zuurstof → kikker
  s17(ctx, t, q) { bg(ctx, 'macro'); const k = 2.5, ov = B71_oever(ctx, { k, t, winter: true });
    B71_winterCast(); // winterjas en mutsen alleen in deze film (castboek ongewijzigd)
    persoon(ctx, 'bilal', 150, ov.grond, 1.65 * 100 * k * 1.02, { t, kijk: 1, outfit: 'b71winter' });
    persoon(ctx, 'noor', 380, ov.grond, 1.65 * 100 * k, { t, kijk: 1, outfit: 'b71winter' });
    const Kij = q.on('Kijk', 1, 0.3);
    // de docent staat vooraan bij de rand en wijst over het ijs
    persoon(ctx, 'visser', 700, ov.grond, 1.70 * 100 * k, { t, kijk: 1, outfit: 'b71winter', pose: Kij > 0.5 ? 'wijs' : 'staan' });
    B71_spreek(ctx, 520, 190, 300, 96, 'Kijk!', 700, 360, B71_fase(t, q.at('Kijk'), q.at('kikker'), 0.3), 44);
    // schema rechtsboven: kaart met waterplant, zuurstof en kikker
    const kx = 900, ky = 110, kw = 960, kh = 400; const Kk = q.on('kikker', 1, 0.4), Pn = q.on('planten', 1, 0.4), Ov = q.on('Organismen', 1, 0.4); B71_kaart(ctx, kx, ky, kw, kh, Kk);
    const Pl = [1060, 300], Ox = [1380, 300], Ki = [1700, 300];
    B71_plaat(ctx, ...Ki, 100, Kk, () => kikker(ctx, Ki[0] + 4, Ki[1] + 36, 18, { pose: 'winterrust', t }));
    B71_zuurstofIcoon(ctx, ...Ox, 170, { a: Kk });
    B71_plaat(ctx, ...Pl, 100, Pn, () => _b7waterplant(ctx, Pl[0], Pl[1] + 95, 190, { t, kl: B7.plant }));
    B71_draad(ctx, Ox[0] + 90, Ox[1], Ki[0] - 105, Ki[1], clamp((t - q.at('nodig')) / 0.7, 0, 1), B7.abio, { lw: 5 });
    B71_draad(ctx, Pl[0] + 105, Pl[1], Ox[0] - 90, Ox[1], clamp((t - q.at('maken')) / 0.7, 0, 1), C.groen, { lw: 5 });
    naamBij(ctx, 'heeft nodig', '', 1525, 390, q.on('nodig', 1, 0.4), 'center', B7.abio);
    naamBij(ctx, 'maakt', '', 1220, 390, q.on('maken', 1, 0.4), 'center', C.groen);
    B71_laag(ctx, Ov, () => text(ctx, 'levend verandert niet-levend', 1380, 470, fTekst(38, 700), C.goud, 'center'));
  },

  // ---------- Samenvatting ----------
  s18(ctx, t, q) { bg(ctx, 'schema');
    const R = [['ecosysteem', 'ecosysteem: levend + niet-levend', C.goud], ['biotisch', 'biotisch = levend', C.groen], ['abiotisch', 'abiotisch = niet-levend', B7.abio],
      ['populatie', 'populatie = één soort, één plek', C.text], ['levensgemeenschap', 'levensgemeenschap = alle populaties', C.text]];
    const A = [q.on('ecosysteem', 1, 0.4), q.on('biotisch', 1, 0.4), q.on('biotisch', 2, 0.4), q.on('populatie', 1, 0.4), q.on('levensgemeenschap', 1, 0.4)];
    R.forEach(([, s, col], i) => B71_laag(ctx, A[i], () => { const y = 230 + i * 100; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(130, y - 14, 10, 0, 6.283); ctx.fill(); text(ctx, s, 165, y, fTekst(42, 700), col, 'left'); }));
    // rechts: plant ⇄ zuurstof ⇄ kikker; de draden lichten op in twee richtingen bij 'hangt af' en 'veranderen'
    const Pl = [1180, 560], Ox = [1460, 360], Ki = [1720, 560];
    B71_plaat(ctx, ...Ki, 110, 1, () => kikker(ctx, Ki[0] + 4, Ki[1] + 40, 20, { t }), C.groen, 4);
    B71_plaat(ctx, ...Pl, 110, 1, () => _b7waterplant(ctx, Pl[0], Pl[1] + 105, 210, { t, kl: B7.plant }));
    B71_zuurstofIcoon(ctx, ...Ox, 180, {});
    metaText(ctx, 'levend', 1180, 720, C.groen, 'center', 26); metaText(ctx, 'niet-levend', 1460, 230, B7.abio, 'center', 26); metaText(ctx, 'levend', 1720, 720, C.groen, 'center', 26);
    const Ha = q.on('hangt', 1, 0.6), Ve = q.on('veranderen', 1, 0.6);
    const puls = (u) => 0.45 + 0.55 * u;
    B71_draad(ctx, Ox[0] + 70, Ox[1] + 60, Ki[0] - 80, Ki[1] - 80, 1, B7.abio, { lw: 4 + 3 * Ha, a: puls(Ha) });   // zuurstof → kikker (je hangt af van je omgeving)
    B71_draad(ctx, Pl[0] + 80, Pl[1] - 80, Ox[0] - 70, Ox[1] + 60, 1, C.groen, { lw: 4 + 3 * Ve, a: puls(Ve) }); // plant → zuurstof (organismen veranderen de omgeving)
    B71_laag(ctx, Ha, () => naamBij(ctx, 'hangt af van', '', 1700, 420, 1, 'left', B7.abio));
    B71_laag(ctx, Ve, () => naamBij(ctx, 'verandert', '', 1200, 420, 1, 'right', C.groen));
  },

  // ---------- Raadsel (bos; geen zon, geen lichtvlekken, dezelfde lucht in beide panelen) ----------
  s19(ctx, t, q) { bg(ctx, 'schema');
    const Bo = q.on('bos', 1, 0.4), Ka = q.on('gekapt', 1, 0.6), J = q.on('jaar', 1, 0.5);
    B71_bos(ctx, 120, 110, 800, 520, { kap: Ka > 0.5 ? 1 : 0, bloei: 0, a: 1, t });
    tag(ctx, Ka > 0.5 ? 'gekapt' : 'nu', 520, 680, C.text2, 1 - J, 'center', 30);
    B71_laag(ctx, J, () => B71_bos(ctx, 1000, 110, 800, 520, { kap: 1, bloei: 1, t }));
    tag(ctx, 'een jaar later', 1400, 680, C.goud, J, 'center', 30);
    B71_kaart(ctx, 120, 715, 1680, 150, 1, C.goud); metaText(ctx, 'raadsel', 160, 760, C.goud, 'left', 30);
    const Hk = q.on('Hoe', 1, 0.4), No = q.on('Noem', 1, 0.4);
    B71_laag(ctx, Hk * (1 - No), () => text(ctx, 'Hoe kan dat?', 160, 830, fTekst(42, 700), C.text, 'left'));
    B71_laag(ctx, No, () => text(ctx, 'Noem een biotische en een abiotische factor die veranderd is.', 160, 830, fTekst(40, 700), C.text, 'left'));
  },
});
