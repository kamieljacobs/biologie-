// Basis biologie 3.2 Koolhydraten, vetten, eiwitten — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema (navy) voor keuken, bord, moleculen en vergelijkingen; Micro alleen binnen zoomcirkels (cel, vetcellen, membraan, spier, haar).
// Cast: de leerling = Noor (standaard-outfit; 'basis' bestaat niet in het castboek), zonder naam.
// Moleculen (zetmeelKetting, aminozuurKetting, vetMolecuul, glucoseRing, watermolecuul) uit engine/teken_basis.js (BB3).
// Schaal: keuken 1 cm = 5 px; bord van bovenaf 1 cm = 20 px; moleculen alleen in de kijkcirkel met 'NIET OP SCHAAL'.

const B32_B = { x: 960, y: 430, s: 20 };                 // ontbijtbord van bovenaf
const B32_K = { x: 960, y: 430, r: 320 };                // kijkcirkel voor moleculen
const B32_bordAnk = () => b32_bordBoven({ save() {}, restore() {} }, B32_B.x, B32_B.y, B32_B.s, { a: 0 });
function B32_bakjeG(ctx, x, y, soort, a) { ctx.save(); ctx.translate(x, y); ctx.scale(1.6, 1.6); b32_bakje(ctx, 0, 0, soort, a); ctx.restore(); }
function B32_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// camera: duik naar punt f; Z 0..1 → schaal 1..kmax, het punt schuift naar het midden
function B32_duik(ctx, f, Z, kmax, draw) { const k = Math.exp(Math.log(kmax) * Z); ctx.save(); ctx.translate(lerp(f[0], B32_K.x, Z), lerp(f[1], B32_K.y, Z)); ctx.scale(k, k); ctx.translate(-f[0], -f[1]); draw(); ctx.restore(); return k; }
// kijkcirkel met moleculen (eigen vlak, goud omrand), achtergrond gedimd
function B32_cirkel(ctx, A, fn) { if (A <= 0.01) return; const { x, y, r } = B32_K, rr = r * (0.15 + 0.85 * ease(A));
  ctx.save(); ctx.fillStyle = rgba(C.bgSchema, 0.6 * A); ctx.fillRect(0, 0, W, H); ctx.globalAlpha *= clamp(A * 2, 0, 1);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.fillStyle = '#16213A'; ctx.fill(); ctx.clip(); fn(); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
// schaalbalk links onder (Part C8): echte lengte van 160 px bij zoom k; boven 0,5 → 'NIET OP SCHAAL'
function B32_schaal(ctx, k, cA, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  if (cA > 0.05) { metaText(ctx, 'NIET OP SCHAAL · MOLECULEN', 60, 860, C.goud, 'left', 28); ctx.restore(); return; }
  const cm = 160 / (B32_B.s * k), lab = cm >= 1 ? `${Math.round(cm)} CM` : `${Math.max(1, Math.round(cm * 10))} MM`;
  ctx.strokeStyle = C.text2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 820); ctx.lineTo(220, 820); ctx.moveTo(60, 810); ctx.lineTo(60, 830); ctx.moveTo(220, 810); ctx.lineTo(220, 830); ctx.stroke();
  metaText(ctx, lab, 240, 832, C.text2, 'left', 28); ctx.restore(); }
// kaartjes boven brood, ei en boter: '?' of de naam
const B32_KAART = { brood: [820, 250, 'zetmeel', BB3.glucose], ei: [1110, 205, 'eiwit', '#B49AD9'], boter: [1350, 385, 'vet', BB3.vet] };
function B32_kaartjes(ctx, a, ing = {}) { if (a <= 0.01) return;
  for (const k of ['brood', 'ei', 'boter']) { const [x, y, naam, kl] = B32_KAART[k], f = ing[k] || 0; b32_kaart(ctx, x, y, 190, 86, a, f > 0.5 ? kl : C.goud);
    B32_laag(ctx, a * (1 - f), () => text(ctx, '?', x, y + 22, fTitel(64), C.goud, 'center'));
    B32_laag(ctx, a * f, () => text(ctx, naam, x, y + 13, fTekst(40, 700), C.text, 'center')); } }
// het bord, met dimmen van de andere voedingsmiddelen
function B32_bord(ctx, t, hl = null, dim = 0) { return b32_bordBoven(ctx, B32_B.x, B32_B.y, B32_B.s, { t, hl, dimRest: dim }); }

// ---- moleculen in de kijkcirkel ----
function B32_zetmeel(ctx, t, o = {}) { const { a = 1, glowIdx = -1, scroll = 0, golfA = 0, n = 26 } = o; const r = 22, stap = r * 2.5;
  const x0 = B32_K.x - 6 * stap - scroll; const pos = zetmeelKetting(ctx, x0, B32_K.y + 20, n, r, { a, t, glowIdx, golf: 0.5 });
  if (golfA > 0) pos.forEach((p, i) => { const g = Math.max(0, Math.sin(golfA * 9 - i * 0.6)); if (g > 0.05 && i !== glowIdx) glucoseRing(ctx, p[0], p[1], r, { a: a * g, rot: i * 0.25, glow: g }); });
  return pos; }
function B32_eiwitKeten(ctx, t, o = {}) { const { a = 1, vouw = 0, n = 22, r = 13, glowIdx = -1, seed = 3 } = o; return b32_eiwit(ctx, B32_K.x, B32_K.y + 10, n, r, { a, vouw, t, glowIdx, seed }); }
function B32_vetVeld(ctx, t, o = {}) { const { a = 1, glowIdx = -1 } = o; let i = 0;
  for (let rij = 0; rij < 5; rij++) for (let kol = 0; kol < 2; kol++) { const flip = kol === 1, x = B32_K.x + (flip ? 175 : -175), y = B32_K.y - 220 + rij * 105 + (kol ? 30 : 0) + Math.sin(t * 0.8 + i) * 2;
    vetMolecuul(ctx, x, y, 0.95, { a, hoek: flip ? Math.PI : 0, glow: i === glowIdx ? 1 : 0 }); i++; } }
function B32_eiwitWater(ctx, t, o = {}) { const { a = 1, hlW = 0, hlE = 0 } = o; // wit van een ei: vooral water, een paar eiwitkluwens
  for (let i = 0; i < 70; i++) { const px = B32_K.x + (hash(i * 7 + 1) - 0.5) * 640, py = B32_K.y + (hash(i * 7 + 2) - 0.5) * 640, w = wander(i, t, 5, 0.5);
    if ([[840, 310], [1090, 440], [860, 590]].some(([kx, ky]) => Math.hypot(px - kx, py - ky) < 110) || (Math.abs(px - 1000) < 130 && Math.abs(py - 648) < 45)) continue;
    watermolecuul(ctx, px + w.x, py + w.y, 0.75, hash(i) * 360, { a, glow: hlW }); }
  [[840, 310, 2], [1090, 440, 5], [860, 590, 8]].forEach(([kx, ky, sd], j) => b32_eiwit(ctx, kx, ky, 14, 10, { a, vouw: 1, t, seed: sd, hl: hlE })); }

Object.assign(SCENES, {
  title(ctx, t) { // drie moleculen, niet op schaal
    zetmeelKetting(ctx, 1320, 500, 8, 20, { t, golf: 0.5 });
    b32_eiwit(ctx, 1700, 680, 14, 14, { vouw: 0.5 + 0.5 * Math.sin(t * 0.5), t });
    vetMolecuul(ctx, 1300, 700, 1.1, {}); metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.text2, 'right', 28); },

  // ---------- Cold open: ontbijt (keuken, 1 cm = 5 px; Noor 165 cm = 825 px) ----------
  s01(ctx, t, q) { bg(ctx, 'schema');
    const s = 5, vloer = 860, yT = vloer - 75 * s, nx = 820, bx = 960, ex = 1150;
    const tSm = q.at('smeert'), tTik = q.at('tikt'), tSp = q.at('spieren'), tZo = q.at('Zoom');
    const Z1 = ramp(t, tZo, 0.7), Zc = t >= tZo + 0.7 ? 1 : 0, Z = ramp(t, tZo + 0.7, 0.5); // inzoomen op het bord, dan een knip naar het bord van bovenaf (geen halfdoorzichtige persoon)
    const opEi = clamp((t - tTik + 0.2) / 0.6, 0, 1), boter = clamp((t - tSm) / 1.8, 0, 1);
    let hand; if (opEi < 1) { const sx = bx + Math.sin((t - tSm) * 7) * 16 * (boter > 0 && boter < 1 ? 1 : 0); hand = { x: lerp(sx, ex - 14, ease(opEi)), y: yT - 18 - 10 * Math.sin(Math.PI * opEi) }; }
    else { const tap = Math.max(0, Math.sin((t - tTik - 0.4) * 12)) * (t < tTik + 1.6 ? 1 : 0); hand = { x: ex - 14, y: yT - 34 - 10 * tap }; }
    const open = clamp((t - tTik - 0.5) / 1.4, 0, 1);
    if (!Zc) B32_laag(ctx, 1, () => { ctx.save(); const k = 1.25 + Z1 * 1.6; ctx.translate(bx, yT - 40); ctx.scale(k, k); ctx.translate(-bx, -yT);
      const r = persoon(ctx, 'noor', nx, vloer, 165 * s, { pose: 'zit', tafel: yT, handOpHand: hand, t, uit: t > tSp ? 'blij' : 'neutraal', stoel: true });
      b32_tafelVoor(ctx, 520, 1400, yT, s, { kleed: true });
      b32_bordVoor(ctx, bx, yT, s); b32_boterhamVoor(ctx, bx, yT, s, boter); b32_eiDopVoor(ctx, ex, yT, s, open); b32_kuipjeVoor(ctx, 700, yT, s);
      if (r.handR) { if (opEi < 0.5) b32_mes(ctx, r.handR.x, r.handR.y, s, 0.2, 1, 1 - boter); else b32_lepel(ctx, r.handR.x, r.handR.y, s, -0.5); }
      else b32_mes(ctx, bx + 60, yT - 4, s, 0, 1);
      // spieren en haar lichten op (goud), alleen in het vooraanzicht
      const Sp = q.on('spieren', 1, 0.4) * (1 - q.on('Zoom', 1, 0.3)), Ha = q.on('haar', 1, 0.4) * (1 - q.on('Zoom', 1, 0.3));
      if (r.hoofd) { const hd = r.hoofd;
        B32_laag(ctx, Sp, () => { const sh = [nx + 90, yT - 45], hd2 = r.handR || { x: ex - 14, y: yT - 34 }, mx = sh[0] + 0.38 * (hd2.x - sh[0]), my = sh[1] + 0.38 * (hd2.y - sh[1]), an = Math.atan2(hd2.y - sh[1], hd2.x - sh[0]);
          ctx.beginPath(); ctx.ellipse(mx, my, 80, 38, an, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); naamBij(ctx, 'spieren', '', mx + 20, my - 60, 1, 'left'); });
        B32_laag(ctx, Ha, () => { ctx.beginPath(); ctx.ellipse(hd.x - hd.r * 1.05, hd.y + hd.r * 1.7, hd.r * 0.45, hd.r * 0.8, 0, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); naamBij(ctx, 'haar', '', hd.x - hd.r * 1.6, hd.y + hd.r * 1.8, 1, 'right'); }); }
      ctx.restore(); });
    // de camera schuift naar het bord: bord van bovenaf
    B32_laag(ctx, Zc, () => { ctx.save(); const k = lerp(0.82, 1, Z); ctx.translate(B32_B.x, B32_B.y); ctx.scale(k, k); ctx.translate(-B32_B.x, -B32_B.y); B32_bord(ctx, t); ctx.restore(); });
    B32_kaartjes(ctx, q.on('drie', 1, 0.5));
    const P = q.on('Welke', 1, 0.4); B32_laag(ctx, P, () => { b32_kaart(ctx, 1740, 190, 330, 170, 1); metaText(ctx, 'DRIE SOORTEN', 1740, 150, C.goud, 'center', 28); text(ctx, 'Waar bestaat', 1740, 205, fTitel(40), C.text, 'center'); text(ctx, 'dit uit?', 1740, 252, fTitel(40), C.text, 'center'); }); },

  // ---------- H1 zoom 1: brood ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), f = A.brood;
    const Hl = q.on('brood', 1, 0.5), Z = q.on('zoomt', 1, 1.2), Ck = q.on('lange', 1, 0.5), Ze = q.on('zetmeel', 1, 0.5);
    const k = B32_duik(ctx, f, Z, 9, () => B32_bord(ctx, t, 'brood', Hl));
    B32_kaartjes(ctx, 1 - ramp(Z, 0, 0.3));
    B32_cirkel(ctx, Ck, () => B32_zetmeel(ctx, t));
    B32_laag(ctx, Ze, () => naamBij(ctx, 'zetmeel', 'een lange keten', 960, 300, 1, 'center'));
    B32_schaal(ctx, k, Ck, Z); },
  s04(ctx, t, q) { bg(ctx, 'schema'); const f = B32_bordAnk().brood;
    B32_duik(ctx, f, 1, 9, () => B32_bord(ctx, t, 'brood', 1));
    B32_cirkel(ctx, 1, () => { B32_zetmeel(ctx, t, { a: 0.4 }); vraagteken(ctx, 960, 650, ramp(t, 0.3, 0.5), 150); });
    naamBij(ctx, 'zetmeel', 'een lange keten', 960, 300, 0.5, 'center'); B32_schaal(ctx, 9, 1); },
  s06(ctx, t, q) { bg(ctx, 'schema'); const f = B32_bordAnk().brood;
    B32_duik(ctx, f, 1, 9, () => B32_bord(ctx, t, 'brood', 1));
    const Ri = q.on('ringetjes', 1, 0.4), Gl = q.on('Elk', 1, 0.5), Ho = q.on('Honderden', 1, 0.5), Su = q.on('Suiker', 2, 0.6), Ko = q.on('koolhydraten', 1, 0.6);
    const scroll = Ho > 0 ? (t - q.at('Honderden')) * 70 * (1 - Su) + (Su > 0 ? (q.at('Suiker', 2) - q.at('Honderden')) * 70 : 0) : 0;
    const gi = Gl > 0 && Ho < 0.5 ? 6 : -1;
    B32_cirkel(ctx, 1, () => { const pos = B32_zetmeel(ctx, t, { glowIdx: gi, scroll: Math.max(0, scroll), golfA: Ri > 0 && Gl < 1 ? (t - q.at('ringetjes')) : 0, n: 40 });
      if (gi >= 0 && pos[gi]) { const g = Gl * (1 - Ho); hexagon(ctx, pos[gi][0], pos[gi][1], 22 * (1 + 0.3 * g), '#4B4433', C.goud, 3, gi * 0.25); }
      B32_laag(ctx, Ko, () => { roundRect(ctx, 660, 200, 600, 400, 24); ctx.setLineDash([12, 8]); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); });
      // losse glucose (suiker) naast de keten
      B32_laag(ctx, Su, () => { glucoseRing(ctx, 1080, 250, 30, { glow: 1 - Ko }); naamBij(ctx, 'suiker', 'glucose', 1080, 330, 1, 'center'); }); });
    B32_laag(ctx, Gl * (1 - Ho), () => naamBij(ctx, 'glucose', 'een kleine suiker', 960, 520, 1, 'center'));
    B32_laag(ctx, Ho * (1 - Su), () => metaText(ctx, 'HONDERDEN TOT DUIZENDEN', 960, 660, C.goud, 'center', 28));
    B32_laag(ctx, Su, () => naamBij(ctx, 'zetmeel', 'keten van glucose', 870, 540, 1, 'center'));
    B32_laag(ctx, Ko, () => { tag(ctx, 'koolhydraten', 960, 815, C.goud, 1, 'center', 44); });
    b32_antw(ctx, 'antwoord a: veel kleine suikers, aan elkaar vast', ramp(t, 0.1, 0.4) * (1 - Ko * 0.0)); B32_schaal(ctx, 9, 1); },

  // ---------- zoom 2: ei ----------
  s07(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fB = A.brood, fE = [A.ei[0] - 26, A.ei[1] - 4];
    const Te = ramp(t, 0.15, 1.3), Ei = q.on('ei', 1, 0.5), Z = q.on('zoomt', 1, 1.6), Ck = q.on('keten', 1, 0.6), Kr = q.on('kraal', 1, 0.5), Tw = q.on('twintig', 1, 0.6);
    let k;
    if (Z <= 0) { k = B32_duik(ctx, fB, 1 - Te, 9, () => B32_bord(ctx, t, Ei > 0 ? 'ei' : 'brood', Ei > 0 ? Ei : 1 - Te));
      B32_cirkel(ctx, 1 - Te * 1.4, () => B32_zetmeel(ctx, t, { n: 40 })); B32_kaartjes(ctx, ramp(Te, 0.6, 0.4), { brood: 1 });
      B32_laag(ctx, 1 - ramp(t, 2.2, 0.4), () => tag(ctx, 'koolhydraten', 960, 815, C.goud, 1, 'center', 44)); }
    else { k = B32_duik(ctx, fE, Z, 14, () => B32_bord(ctx, t, 'ei', 1)); B32_kaartjes(ctx, 1 - ramp(Z, 0, 0.3), { brood: 1 }); }
    B32_cirkel(ctx, Ck, () => { B32_eiwitKeten(ctx, t, { glowIdx: Kr > 0 ? 10 : -1 });
      B32_laag(ctx, Tw, () => { BB3.aa.forEach((kl, i) => { ctx.beginPath(); ctx.arc(870 + i * 60, 270, 16, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.2; ctx.stroke(); }); }); });
    B32_laag(ctx, Kr, () => naamBij(ctx, 'aminozuur', 'een kraal', 960, 530, 1, 'center'));
    B32_laag(ctx, Tw, () => metaText(ctx, '20 SOORTEN', 960, 225, C.goud, 'center', 28));
    B32_schaal(ctx, k, Z > 0 ? Ck : 1 - Te, Z > 0 ? Z : 1 - Te); },
  s08(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fE = [A.ei[0] - 26, A.ei[1] - 4];
    B32_duik(ctx, fE, 1, 14, () => B32_bord(ctx, t, 'ei', 1));
    const Bo = q.on('bolletje', 1, 0.4), Ne = q.on('Nee', 1, 0.3), Hd = q.on('honderden', 1, 0.6), Vo = q.on('vouwt', 1, 2.4), Vm = q.on('vorm', 1, 0.6);
    const n = Math.round(lerp(22, 30, Hd)), r = lerp(13, 12, Hd);
    B32_cirkel(ctx, 1, () => {
      B32_laag(ctx, 1 - Vm * 0.65, () => B32_eiwitKeten(ctx, t, { vouw: Vo, n, r, a: 1 - Bo * (1 - Ne) * 0.6 }));
      B32_laag(ctx, Bo * (1 - Hd), () => { ctx.beginPath(); ctx.arc(960, 300, 60, 0, 6.283); shape(ctx, '#7A8BA8', '#AFC0D0', 2); kruis(ctx, 960, 300, 44, Ne); });
      B32_laag(ctx, Vm, () => { [[770, 290, 7], [1150, 580, 11]].forEach(([kx, ky, sd]) => { const nn = 14, rr = 10, st = rr * 2.15, R = nn * st / (2 * Math.PI) * 0.92; b32_eiwit(ctx, kx, ky, nn, rr, { vouw: 1, t, seed: sd }); }); }); });
    B32_laag(ctx, Hd * (1 - Vo), () => metaText(ctx, 'VAAK HONDERDEN AMINOZUREN', 960, 560, C.goud, 'center', 28));
    B32_laag(ctx, q.on('kluwen', 1, 0.5), () => naamBij(ctx, 'eiwit', 'een gevouwen keten', 960, 650, 1, 'center'));
    B32_schaal(ctx, 14, 1); },
  s09(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fE = [A.ei[0] - 26, A.ei[1] - 4];
    const Wa = q.on('water', 1, 0.5), Er = q.on('erin', 1, 0.5), Do = q.on('dooier', 1, 1.3);
    const k = B32_duik(ctx, fE, 1 - Do, 14, () => B32_bord(ctx, t, 'ei', 1 - Do * 0.0));
    B32_cirkel(ctx, 1 - Do * 1.3, () => { B32_eiwitWater(ctx, t, { hlW: Wa * (1 - Er), hlE: Er }); });
    B32_laag(ctx, ramp(t, 0.1, 0.5) * (1 - Do), () => metaText(ctx, 'IN HET WIT VAN EEN EI', 960, 800, C.goud, 'center', 28));
    B32_laag(ctx, Wa * (1 - Do), () => naamBij(ctx, 'water', 'het meeste', 1000, 655, 1, 'center', C.teal));
    B32_laag(ctx, Er * (1 - Do), () => naamBij(ctx, 'eiwit', 'een beetje', 840, 420, 1, 'center'));
    // terug naar het bord: dooier licht op, vlees, vis en bonen ernaast
    B32_laag(ctx, Do, () => { const [ex, ey] = A.ei; ctx.beginPath(); ctx.arc(ex + 2, ey + 1, 22, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); naamBij(ctx, 'dooier', '', ex + 70, ey - 40, 1, 'left'); });
    [['vlees', 'vlees', 250], ['vis', 'vis', 450], ['bonen', 'bonen', 650]].forEach(([w, s, y]) => { const a = q.on(w, 1, 0.4); b32_icoon(ctx, s, 1745, y, 52, a); B32_laag(ctx, a, () => naamBij(ctx, w, '', 1650, y + 12, 1, 'right')); });
    B32_kaartjes(ctx, ramp(Do, 0.6, 0.4), { brood: 1, ei: 1 });
    B32_schaal(ctx, k, 1 - Do, 1); },

  // ---------- zoom 3: boter ----------
  s10(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fV = A.boter;
    const Bo = q.on('boter', 1, 0.5), Z = q.on('zoomt', 1, 1.5), Ko = q.on('kopjes', 1, 0.6), St = q.on('staarten', 1, 0.5), Vm = q.on('vetmoleculen', 1, 0.5), Ol = q.on('olie', 1, 1.0);
    const Zz = Z * (1 - Ol);
    const k = B32_duik(ctx, fV, Zz, 8, () => B32_bord(ctx, t, Bo > 0 ? 'boter' : null, Bo * (1 - Ol)));
    const icoA = 1 - ramp(t, 0, 0.5); ['vlees', 'vis', 'bonen'].forEach((s, i) => b32_icoon(ctx, s, 1745, 250 + i * 200, 52, icoA));
    B32_kaartjes(ctx, Z > 0 ? (Ol > 0 ? ramp(Ol, 0.6, 0.4) : 1 - ramp(Z, 0, 0.3)) : 1, { brood: 1, ei: 1, boter: Ol });
    B32_cirkel(ctx, Ko * (1 - Ol * 1.3), () => B32_vetVeld(ctx, t, { glowIdx: St > 0 && Vm < 1 ? 4 : -1 }));
    B32_laag(ctx, Vm * (1 - Ol), () => naamBij(ctx, 'vet', 'kopje met drie staarten', 960, 800, 1, 'center'));
    [['olie', 'olie', 300], ['noten', 'noten', 520]].forEach(([w, s, y]) => { const a = q.on(w, 1, 0.4) * ramp(Ol, 0.5, 0.5); b32_icoon(ctx, s, 1745, y, 52, a); B32_laag(ctx, a, () => naamBij(ctx, w, '', 1650, y + 12, 1, 'right')); });
    B32_schaal(ctx, k, Ko * (1 - Ol), Z > 0 ? 1 : 0); },

  // ---------- H2 Wat doen ze? ----------
  s11(ctx, t, q) { bg(ctx, 'schema');
    const X = [440, 960, 1480], a = (i) => ramp(t, i * 0.25, 0.3);
    B32_laag(ctx, a(0), () => { zetmeelKetting(ctx, 300, 380, 6, 22, { t }); naamBij(ctx, 'koolhydraten', '', X[0], 520, 1, 'center'); });
    B32_laag(ctx, a(1), () => { const n = 16, r = 12, st = r * 2.15, R = n * st / (2 * Math.PI) * 0.92; b32_eiwit(ctx, X[2], 370, 14, 15, { vouw: 1, t }); naamBij(ctx, 'eiwitten', '', X[2], 520, 1, 'center'); });
    B32_laag(ctx, a(0.5), () => { vetMolecuul(ctx, X[1] - 80, 380, 1, {}); naamBij(ctx, 'vetten', '', X[1], 520, 1, 'center'); });
    [0, 1, 2].forEach(i => vraagteken(ctx, X[i], 680, q.on('taak', 1, 0.5), 90));
    metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.text2, 'right', 28); },

  s12(ctx, t, q) { bg(ctx, 'schema'); // links: bloedvat en cel (1 µm = 15 px); rechts: aardappel en graanaar (1 cm = 30 px)
    const Br = q.on('brandstof', 1, 0.6), Bl = q.on('bloed', 1, 0.6), Pl = q.on('Planten', 1, 0.6), Aa = q.on('aardappel', 1, 0.5), Gr = q.on('graankorrels', 1, 0.5);
    const L = 1 - Pl * 0.65;
    B32_laag(ctx, L, () => {
      // haarvat (± 8 µm wijd) met rode bloedcellen
      ctx.fillStyle = rgba(C.koraal, 0.14); ctx.fillRect(40, 150, 900, 120); ctx.strokeStyle = rgba(C.koraal, 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, 150); ctx.lineTo(940, 150); ctx.moveTo(40, 270); ctx.lineTo(940, 270); ctx.stroke();
      for (let i = 0; i < 4; i++) { const px = 40 + ((i * 240 + t * 60 * Bl) % 960); ctx.beginPath(); ctx.ellipse(px, 210, 52, 44, 0, 0, 6.283); shape(ctx, '#C4524A', '#E07A5F', 2); ctx.beginPath(); ctx.ellipse(px, 210, 24, 20, 0, 0, 6.283); ctx.fillStyle = rgba('#8E3A36', 0.6); ctx.fill(); }
      metaText(ctx, 'BLOED', 60, 130, C.koraal, 'left', 28);
      dierlijkeCel(ctx, 420, 470, 230, 190, { t, bol: 1 });
      for (let i = 0; i < 6; i++) glucoseRing(ctx, 40 + ((i * 160 + 30 + t * 60 * Bl) % 900), 180 + (i % 2) * 60, 9, {});
      zoomCircle(ctx, 800, 560, 150, 560, 300, 'NIET OP SCHAAL', Br, () => { ctx.fillStyle = '#121A26'; ctx.fillRect(600, 380, 400, 400);
        ctx.fillStyle = rgba(C.koraal, 0.14); ctx.fillRect(600, 380, 400, 110); // bloedkant boven
        ctx.strokeStyle = C.er; ctx.lineWidth = 3; for (const dy of [0, 16]) { ctx.beginPath(); for (let xx = 640; xx <= 960; xx += 10) { const yy = 500 + dy + ((xx - 800) / 160) ** 2 * 22; xx === 640 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); }
        for (let i = 0; i < 5; i++) { const u = ((t * 0.35 + i * 0.21) % 1), px = 700 + i * 48, py = 410 + u * 270; glucoseRing(ctx, px, py, 16, { a: Math.min(1, u * 5, (1 - u) * 5) }); } });
      B32_laag(ctx, Br, () => naamBij(ctx, 'brandstof', 'voor je cellen', 970, 560, 1, 'left')); });
    B32_laag(ctx, Pl, () => { const s = 30;
      b32_aardappel(ctx, 1440, 580, s, Aa > 0 ? 1 : 0.6); b32_graanaar(ctx, 1760, 800, s, Gr > 0 ? 1 : 0.6, -0.1);
      zoomCircle(ctx, 1440, 250, 130, 1440, 540, 'VERGROOT', Aa, () => { ctx.fillStyle = '#121A26'; ctx.fillRect(1280, 100, 320, 320);
        for (let i = 0; i < 9; i++) b32_zetmeelKorrel(ctx, 1350 + (i % 3) * 90 + (Math.floor(i / 3) % 2) * 25, 170 + Math.floor(i / 3) * 80, 30 + hash(i) * 8, 1, hash(i) * 3); });
      B32_laag(ctx, Aa, () => naamBij(ctx, 'zetmeelkorrels', '± 30 µm', 1600, 250, 1, 'left'));
      B32_laag(ctx, Pl, () => naamBij(ctx, 'voorraad van planten', '', 1500, 760, 1, 'center')); }); },

  s13(ctx, t, q) { bg(ctx, 'schema');
    const Vo = q.on('voorraad', 1, 0.5), Li = q.on('lichaam', 1, 0.5), Me = q.on('celmembraan', 1, 0.6), Sl = q.on('slecht', 1, 0.5), No = q.on('nodig', 1, 0.5);
    metaText(ctx, 'TAAK 1', 480, 90, C.goud, 'center', 28); B32_laag(ctx, Me, () => metaText(ctx, 'TAAK 2', 1440, 90, C.goud, 'center', 28));
    B32_laag(ctx, 1 - Vo, () => { vetMolecuul(ctx, 760, 420, 2.4, {}); metaText(ctx, 'TWEE TAKEN', 960, 640, C.goud, 'center', 28); metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.text2, 'right', 28); });
    // taak 1: voorraad energie, ook in je lichaam (persoon 165 cm = 560 px; vetcellen ± 0,1 mm in zoomcirkel)
    B32_laag(ctx, 1, () => {
      const l1 = clamp(1 - 2 * Li, 0, 1), l2 = clamp(2 * Li - 1, 0, 1);
      B32_laag(ctx, Vo * l1, () => { b32_vetdruppel(ctx, 640, 440, 120); naamBij(ctx, 'voorraad', 'energie', 640, 680, 1, 'center'); });
      if (Li > 0.01) { persoon(ctx, 'noor', 260, 840, 560, { t, uit: 'blij' });
        zoomCircle(ctx, 640, 420, 210, 300, 840 - 560 * 0.44, 'VETCELLEN · VERGROOT', Li, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(420, 200, 440, 440); b32_vetcellen(ctx, 640, 420, 300, 1, t); });
        B32_laag(ctx, l2, () => naamBij(ctx, 'voorraad', 'energie', 640, 160, 1, 'center')); } });
    // taak 2: elk celmembraan (cel ± 20 µm; membraan in zoomcirkel, niet op schaal)
    B32_laag(ctx, Me, () => { dierlijkeCel(ctx, 1150, 560, 150, 130, { t, bol: 1, focus: 'membraan' });
      zoomCircle(ctx, 1560, 420, 230, 1270, 460, 'NIET OP SCHAAL', Me, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(1320, 180, 480, 480); b32_membraanVet(ctx, 1162, 755, 520, -1.35, -0.05, 13, { hl: 1 }); });
      naamBij(ctx, 'celmembraan', 'een soort vet', 1560, 735, 1, 'center'); });
    haak(ctx, 520, 1760, 780, 'vet is nodig', C.groen, No); },

  s14(ctx, t, q) { bg(ctx, 'schema');
    const Bs = ramp(t, 0.1, 0.5), Sp = q.on('spieren', 1, 0.5), Ha = q.on('haar', 1, 0.5), We = q.on('doen', 1, 0.4);
    const nx = 300, voet = 840, h = 600; const r = persoon(ctx, 'noor', nx, voet, h, { t, uit: 'blij' });
    B32_laag(ctx, 1 - We * 0.55, () => {
      zoomCircle(ctx, 700, 300, 170, nx + 58, voet - h * 0.66, 'SPIER · NIET OP SCHAAL', Sp, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(520, 120, 360, 360); b32_spierVezels(ctx, 700, 300, 200, 1, t); b32_eiwitDraad(ctx, 700, 300, 340, 7, 0.9, t); });
      zoomCircle(ctx, 700, 680, 150, (r.hoofd ? r.hoofd.x - r.hoofd.r * 0.9 : nx - 30), (r.hoofd ? r.hoofd.y + r.hoofd.r * 0.6 : 300), 'HAAR · NIET OP SCHAAL', Ha, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(540, 520, 320, 320); b32_haren(ctx, 700, 680, 150); b32_eiwitDraad(ctx, 700, 680, 300, 6, 0.9, t); });
      B32_laag(ctx, Bs, () => tag(ctx, 'bouwstof', 300, 110, C.groen, 1, 'center', 40)); });
    // werkers in de cel (cel ± 20 µm; eiwitten in zoomcirkel, niet op schaal)
    B32_laag(ctx, We, () => { dierlijkeCel(ctx, 1180, 640, 150, 125, { t, bol: 1 });
      zoomCircle(ctx, 1520, 360, 230, 1240, 560, 'NIET OP SCHAAL', We, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(1290, 130, 460, 460);
        [[1430, 250, 2], [1640, 260, 5], [1600, 490, 11]].forEach(([kx, ky, sd], j) => { const w = wander(j, t, 14, 0.6); b32_eiwit(ctx, kx + w.x, ky + w.y, 12, 9, { vouw: 1, t, seed: sd }); });
        // één werker sleept een glucose de cel door (vervoer)
        const u = ((t - q.at('doen')) * 0.35) % 1, px = lerp(1330, 1700, ease(Math.max(0, u))), py = 420 + Math.sin(u * 6.283) * 20;
        b32_eiwit(ctx, px, py, 12, 9, { vouw: 1, t, seed: 8, hl: 0.6 }); glucoseRing(ctx, px + 44, py - 10, 16, {}); });
      tag(ctx, 'werkers', 1520, 110, C.groen, 1, 'center', 40); }); },

  s15(ctx, t, q) { bg(ctx, 'schema'); const X = [520, 960, 1400], nm = ['suiker', 'vet', 'eiwit'];
    const Gr = q.on('gram', 1, 0.5), En = q.on('energie', 1, 0.5);
    X.forEach((x, i) => { const a = ramp(t, i * 0.15, 0.3); B32_bakjeG(ctx, x, 800, nm[i], a); B32_laag(ctx, a, () => naamBij(ctx, nm[i], Gr > 0.5 ? '1 gram' : '', x, 595, 1, 'center'));
      b32_meter(ctx, x, 560, 90, 330, 0, En); vraagteken(ctx, x, 440, En, 90); }); },
  s17(ctx, t, q) { bg(ctx, 'schema'); const X = [520, 960, 1400], nm = ['suiker', 'vet', 'eiwit'];
    const Be = q.on('bevat', 1, 1.4), Ze = q.on('zetmeel', 1, 0.5), Ei = q.on('Ook', 1, 0.5), Al = q.on('alleen', 1, 0.6);
    const fr = [0.43 * Be, 0.95 * Be, 0.43 * Be];
    X.forEach((x, i) => { B32_bakjeG(ctx, x, 800, nm[i], 1); const naam = i === 0 && Ze > 0.5 ? 'suiker, zetmeel' : nm[i]; naamBij(ctx, naam, '1 gram', x, 595, 1, 'center');
      b32_meter(ctx, x, 560, 90, 330, fr[i], 1, i === 1 ? q.on('ruim', 1, 0.5) * (1 - Ei) : (i === 2 ? Ei * (1 - Al) : 0)); });
    B32_laag(ctx, q.on('ruim', 1, 0.5), () => { metaText(ctx, 'RUIM 2 ×', 1030, 300, C.koraal, 'left', 28); b32_bliksem(ctx, 960, 190, 1.6); });
    b32_antw(ctx, 'antwoord b: in een gram vet', ramp(t, 0.1, 0.4));
    B32_laag(ctx, Al, () => { b32_bliksem(ctx, 520, 190, 1.2); b32_bliksem(ctx, 1400, 190, 1.2); }); },

  // ---------- Samenvatting: tabel van drie ----------
  s18(ctx, t, q) { bg(ctx, 'schema'); const X = [400, 960, 1520], w = 500;
    const Ko = q.on('Koolhydraten', 1, 0.5), Ve = q.on('Vetten', 1, 0.5), Ei = q.on('Eiwitten', 1, 0.5), En = q.on('meeste', 1, 0.5);
    const kol = [[Ko, 'koolhydraten', BB3.glucose, ['BROOD · PASTA', 'AARDAPPEL'], 'brandstof'], [Ve, 'vetten', BB3.vet, ['BOTER · OLIE', 'NOTEN'], 'voorraad · celmembraan'], [Ei, 'eiwitten', '#B49AD9', ['VLEES · VIS', 'BONEN · EI'], 'bouwstof · werkers']];
    kol.forEach(([a0, naam, kl, eten, taak], i) => { const x = X[i], a = Math.max(a0, 0.35 * ramp(t, 0, 0.3)); B32_laag(ctx, a, () => {
      roundRect(ctx, x - w / 2 + 10, 70, w - 20, 740, 18); shape(ctx, rgba(C.fill, 0.5), kl, 2);
      text(ctx, naam, x, 140, fTekst(44, 700), C.text, 'center');
      if (i === 0) zetmeelKetting(ctx, x - 165, 280, 7, 20, { t });
      if (i === 1) vetMolecuul(ctx, x - 80, 280, 1, {});
      if (i === 2) { const n = 16, r = 11, st = r * 2.15, R = n * st / (2 * Math.PI) * 0.92; b32_eiwit(ctx, x, 290, 14, 14, { vouw: 1, t }); }
      metaText(ctx, eten[0], x, 440, C.grain, 'center', 28); metaText(ctx, eten[1], x, 480, C.grain, 'center', 28);
      text(ctx, taak, x, 580, fTekst(40, 700), C.groen, 'center'); }); });
    B32_laag(ctx, En, () => { b32_bliksem(ctx, 960, 680, 1.6); metaText(ctx, 'MEESTE ENERGIE', 960, 730, C.koraal, 'center', 28); metaText(ctx, 'PER GRAM', 960, 765, C.koraal, 'center', 28); }); },

  // ---------- Raadsel (1 cm = 25 px): zonnebloempit 1,6 cm, mees 14 cm, aardappel 8 cm ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const s = 25, grondY = 700;
    const Pi = q.on('zonnebloempit', 1, 0.5), Aa = q.on('aardappel', 1, 0.5), Vo = q.on('vogels', 1, 0.5), Wa = q.on('Waarom', 1, 0.6);
    // links: grond met pitten en een mees
    ctx.fillStyle = '#2F4A3A'; ctx.fillRect(60, grondY, 820, 14);
    B32_laag(ctx, Pi, () => { b32_zonnebloempit(ctx, 300, grondY - 9, s, 1, 0.1); b32_zonnebloempit(ctx, 560, grondY - 9, s, 1, -0.2); });
    zoomCircle(ctx, 190, 370, 105, 300, grondY - 9, 'VERGROOT', Pi, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(80, 260, 230, 230); b32_zonnebloempit(ctx, 190, 370, 110, 1, 0.1); });
    B32_laag(ctx, Pi, () => naamBij(ctx, 'voorraad: vet', '', 190, 565, 1, 'center', BB3.vet));
    const tV = q.at('vogels'), pik = Vo > 0 ? clamp(Math.sin(clamp((t - tV) / 1.0, 0, 1) * Math.PI), 0, 1) : 0, heeft = Vo > 0 && t > tV + 0.5;
    B32_laag(ctx, ramp(t, 0.2, 0.5), () => b32_mees(ctx, 450 + (Vo > 0 ? 0 : 0), grondY, s, { kijk: 1, pik, t, pitInSnavel: heeft }));
    if (heeft) { /* de pit is weg van de grond */ } else B32_laag(ctx, Pi, () => {});
    if (heeft) { ctx.save(); ctx.fillStyle = C.bgSchema; ctx.fillRect(530, grondY - 30, 60, 28); ctx.restore(); }
    // rechts: grond in doorsnede met een aardappel
    b32_grond(ctx, 1000, 1860, 560, 860, 1);
    ctx.strokeStyle = '#5FA86E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1430, 560); ctx.lineTo(1420, 420); ctx.stroke();
    [[-1, 470], [1, 450], [-1, 430]].forEach(([d, y]) => { ctx.beginPath(); ctx.ellipse(1422 + d * 40, y, 42, 18, d * 0.4, 0, 6.283); ctx.fillStyle = '#5FA86E'; ctx.fill(); });
    ctx.strokeStyle = '#B8A080'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1430, 580); ctx.quadraticCurveTo(1420, 650, 1380, 690); ctx.stroke();
    B32_laag(ctx, Math.max(Aa, 0.0), () => { b32_aardappel(ctx, 1340, 730, s, 1); naamBij(ctx, 'voorraad: zetmeel', '', 1340, 840, 1, 'center', BB3.glucose); });
    if (Aa <= 0.01) b32_aardappel(ctx, 1340, 730, s, 0.0);
    // raadselkaart, blijft staan
    b32_kaart(ctx, 960, 210, 980, 210, 1);
    metaText(ctx, 'RAADSEL', 960, 150, C.goud, 'center', 28);
    B32_laag(ctx, 1 - Wa, () => text(ctx, 'Vet of zetmeel?', 960, 240, fTitel(56), C.text, 'center'));
    B32_laag(ctx, Wa, () => { text(ctx, 'Waarom is vet zo handig', 960, 222, fTitel(50), C.text, 'center'); text(ctx, 'voor een klein, licht zaadje?', 960, 282, fTitel(50), C.text, 'center'); }); },
});
