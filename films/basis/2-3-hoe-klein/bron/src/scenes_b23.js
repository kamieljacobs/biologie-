// Basis biologie 2.3 · Hoe klein? Microscoop en schaal — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema; Micro alleen binnen de ronde beeldvelden en de foto. Cast: de leerling (noor), de docent (visser, practicum), een klasgenoot (bilal) als figurant; geen namen.
// Schaalreeks s06/s07 op echte onderlinge schaal: B23_PX = 6 px per µm (haar 70, wangcel 60, rode bloedcel 8, bacterie 2 µm).

const B23_BASE = 740; // grondlijn schaalreeks
const B23_REEKS = { haar: [330, 70], wang: [840, 60], rbc: [1210, 8], bac: [1440, 2] }; // x, µm

function B23_reeks(ctx, t, q, A, o = {}) { // A = {haar, wang, rbc, bac} 0..1 (0 = alleen omtrek)
  const p = B23_PX; ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(100, B23_BASE); ctx.lineTo(1820, B23_BASE); ctx.stroke(); ctx.restore();
  const omtrek = (x, y, rx, ry) => { ctx.save(); ctx.globalAlpha *= 0.35; ctx.setLineDash([8, 8]); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.283); ctx.stroke(); ctx.restore(); };
  const [hx, hd] = B23_REEKS.haar, hr = hd * p / 2; if (A.haar < 1) omtrek(hx, B23_BASE - hr, hr, hr); B23_haarDoorsnede(ctx, hx, B23_BASE - hr, hr, A.haar);
  const [wx, wd] = B23_REEKS.wang, wr = wd * p / 2, wry = wr * 0.86; if (A.wang < 1) omtrek(wx, B23_BASE - wry, wr, wry); B23_wangcel(ctx, wx, B23_BASE - wry - 1, wd * p, A.wang, 4, t);
  const [rx, rd] = B23_REEKS.rbc, rr = rd * p / 2; if (A.rbc < 1) omtrek(rx, B23_BASE - rr, rr, rr); rodeBloedcel(ctx, rx, B23_BASE - rr - 1, rr, 0, 0, A.rbc);
  const [bx, bd] = B23_REEKS.bac, bl = bd * p; if (A.bac < 1) omtrek(bx, B23_BASE - 2, bl / 2 + 2, 3); bacterieCel(ctx, bx, B23_BASE - 2.2, bl, 0.6 * p, { a: A.bac });
  // gouden ring om de kleine cellen zodat je ze vindt
  B23_laag(ctx, A.rbc * (o.ringen == null ? 1 : o.ringen), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(rx, B23_BASE - rr, rr + 22, 0, 6.283); ctx.stroke(); });
  B23_laag(ctx, A.bac * (o.ringen == null ? 1 : o.ringen), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, B23_BASE - 3, 24, 0, 6.283); ctx.stroke(); });
  // namen onder de grondlijn
  naamBij(ctx, 'haar', 'doorsnede · ± 70 µm', hx, B23_BASE + 50, A.haar, 'center');
  naamBij(ctx, 'wangcel', '± 60 µm', wx, B23_BASE + 50, A.wang, 'center');
  naamBij(ctx, 'rode bloedcel', '± 8 µm', rx, B23_BASE + 50, A.rbc, 'center');
  naamBij(ctx, 'bacterie', '± 2 µm', bx + 60, B23_BASE + 50, A.bac, 'center');
  // schaal
  metaText(ctx, 'OP ECHTE SCHAAL', 1820, 92, C.text2, 'right', 26);
  ctx.save(); ctx.strokeStyle = C.text2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1760, 112); ctx.lineTo(1820, 112); ctx.moveTo(1760, 104); ctx.lineTo(1760, 120); ctx.moveTo(1820, 104); ctx.lineTo(1820, 120); ctx.stroke(); ctx.restore();
  metaText(ctx, '10 µm', 1740, 122, C.text2, 'right', 26);
}

Object.assign(SCENES, {
  title(ctx, t) { lichtMicroscoop(ctx, 1080, 250, 1.5, {});
    B23_veld(ctx, 1690, 380, 170, 1, () => B23_preparaat(ctx, 1690, 380, 1.3, t));
    metaText(ctx, '100×', 1690, 600, C.teal, 'center', 28); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema');
    // de leerling houdt een liniaal (30 cm, op ware grootte naast haar) met een haar erop
    let hand = null;
    persoon(ctx, 'noor', 300, 840, 600, { outfit: 'practicum', pose: 'vasthouden', kijk: 1, uit: t > q.at('kleiner') ? 'denkt' : 'neutraal', t,
      hold: (c, x, y) => { hand = [x, y]; const L = 112; c.save(); c.fillStyle = B23.liniaal; c.fillRect(x - 14, y - 8, L, 12); c.strokeStyle = B23.inkt; c.lineWidth = 1; for (let i = 0; i <= 30; i += 5) { c.beginPath(); c.moveTo(x - 14 + i * L / 30, y - 8); c.lineTo(x - 14 + i * L / 30, y - 3); c.stroke(); }
        c.strokeStyle = B23.haar; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + 4, y - 14); c.quadraticCurveTo(x + 50, y - 4, x + 92, y + 16); c.stroke(); c.restore(); } });
    const hx = hand ? hand[0] + 40 : 420, hy = hand ? hand[1] - 2 : 560;
    // zoom 1: de liniaal van dichtbij (40 px per mm), de haar ligt erover
    const Z1 = ramp(t, 0.1, 0.5), cx1 = 1000, cy1 = 420, r1 = 300; const hairPts = B23_golf(cx1 - 320, cy1 - 120, cx1 + 320, cy1 + 140, 14, 80, 0.6);
    const kruisX = cx1 + 20, kruisY = (() => { let best = hairPts[0]; for (const p of hairPts) if (Math.abs(p[0] - kruisX) < Math.abs(best[0] - kruisX)) best = p; return best[1]; })();
    zoomCircle(ctx, cx1, cy1, r1, hx, hy, '', Z1, () => { bg(ctx, 'schema'); B23_liniaal(ctx, cx1, 120, 40, cy1 - 90, 260, { x0: cx1 - r1, x1: cx1 + r1 });
      B23_haarDraad(ctx, hairPts, 0.07 * 40 + 0.6, 1, ramp(t, 0.4, 1.0)); });
    // zoom 2: één millimeter (400 px per mm); de haar is nog geen tiende ervan
    const Z2 = q.on('tiende', 1, 0.5), cx2 = 1590, cy2 = 320, r2 = 220;
    zoomCircle(ctx, cx2, cy2, r2, kruisX, kruisY, 'ÉÉN MILLIMETER', Z2, () => { bg(ctx, 'schema'); const y0 = cy2 - 60;
      ctx.fillStyle = B23.liniaal; ctx.fillRect(cx2 - r2, y0, 2 * r2, 260); ctx.strokeStyle = B23.inkt; ctx.lineWidth = 6;
      for (const x of [cx2 - 200, cx2 + 200]) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 90); ctx.stroke(); }
      // haar 0,07 mm = 28 px breed, schuin over het streepje
      ctx.save(); ctx.translate(cx2 - 10, cy2 + 30); ctx.rotate(0.38); ctx.fillStyle = B23.haar; ctx.fillRect(-400, -14, 800, 28); ctx.fillStyle = rgba('#C9A688', 0.35); ctx.fillRect(-400, -4, 800, 6); ctx.restore();
      B23_maat(ctx, cx2 - 200, cx2 + 200, cy2 - 100, '1 MM', 1, C.goud, 28); });
    B23_laag(ctx, q.on('kleiner', 1, 0.4), () => metaText(ctx, 'EEN CEL: MEESTAL NOG KLEINER', cx2, cy2 + r2 + 80, C.goud, 'center', 28));
    // puzzelkaart
    const Pz = q.on('Maar', 1, 0.5);
    B23_laag(ctx, Pz, () => { B23_kaart(ctx, 1330, 670, 520, 190, 1, C.goud); text(ctx, 'Hoe klein', 1370, 750, fTitel(56), C.text, 'left'); text(ctx, 'is een cel?', 1370, 820, fTitel(56), C.text, 'left'); });
  },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema');
    const z = ease(clamp((t - 0.3) / 2.4, 0, 1)), ppm = 40 * Math.pow(1400 / 40, z); const Y = 420, Hh = 140;
    const naZoom = ramp(t, 2.8, 0.5);
    B23_laag(ctx, 1 - naZoom, () => B23_liniaal(ctx, 960, 23.5, ppm, Y, Hh, { x0: 100, x1: 1820 }));
    B23_mmBalk(ctx, 260, Y, 1400, Hh, 0, 0, 0, naZoom);
    // schaalbalk linksonder loopt mee
    if (10 * ppm <= 600) B23_schaalbalk(ctx, 10 * ppm, '1 CM', 1); else if (ppm <= 600) B23_schaalbalk(ctx, ppm, '1 MM', 1);
    B23_maat(ctx, 260, 1660, Y - 60, '1 MM', ramp(t, 2.6, 0.5), C.goud, 32);
    // een cel op dezelfde schaal (60 µm = 84 px) op de millimeter
    const Ce = q.on('cellen', 1, 0.4); B23_wangcel(ctx, 700, Y + Hh / 2, 60 * 1.4, Ce, 3, t);
    naamBij(ctx, 'een cel', '± 60 µm', 700, Y + Hh + 70, Ce, 'center');
    B23_laag(ctx, q.on('grof', 1, 0.4), () => metaText(ctx, 'TE GROF VOOR CELLEN', 1660, Y + Hh + 70, C.koraal, 'right', 28));
    const V = q.on('Hoeveel', 1, 0.4); vraagteken(ctx, 1180, Y + 120, V, 150);
    B23_laag(ctx, V, () => metaText(ctx, '1 mm = ? µm', 960, 260, C.goud, 'center', 40));
  },

  s05(ctx, t, q) { bg(ctx, 'schema'); B23_antw(ctx, 'antwoord b: duizend');
    const Y = 470, Hh = 140;
    const f10 = ramp(t, 0.1, 0.4), f100 = ramp(t, 0.7, 0.4), f1000 = ramp(t, 1.3, 0.5);
    B23_mmBalk(ctx, 260, Y, 1400, Hh, f10, f100, f1000, 1);
    B23_maat(ctx, 260, 1660, Y - 60, '', 1, C.goud);
    B23_laag(ctx, f10 * (1 - f100), () => metaText(ctx, '10 STUKJES', 960, Y + Hh + 60, C.text2, 'center', 28));
    B23_laag(ctx, f100 * (1 - f1000), () => metaText(ctx, '100 STUKJES', 960, Y + Hh + 60, C.text2, 'center', 28));
    B23_laag(ctx, f1000, () => metaText(ctx, '1000 STUKJES', 960, Y + Hh + 60, C.text2, 'center', 28));
    B23_laag(ctx, ramp(t, 0, 0.3), () => text(ctx, '1 mm = 1000 µm', 260, 380, fTekst(56, 700), C.goud, 'left'));
    // zoom op één micrometer
    const Z = q.on('duizendste', 1, 0.5), cx = 1480, cy = 215, r = 150, sx = 1560, sy = Y + Hh - 10;
    zoomCircle(ctx, cx, cy, r, sx, sy, '', Z, () => { bg(ctx, 'schema'); ctx.fillStyle = B23.liniaal; ctx.fillRect(cx - r, cy - 30, 2 * r, 200);
      const d = 26; ctx.fillStyle = rgba(C.goud, 0.85); ctx.fillRect(cx - d / 2 + 1, cy + 60, d - 2, 110);
      ctx.strokeStyle = B23.inkt; ctx.lineWidth = 3; for (let i = -6; i <= 6; i++) { const x = cx - d / 2 + i * d; ctx.beginPath(); ctx.moveTo(x, cy + 170); ctx.lineTo(x, cy + 170 - (i % 10 === 0 ? 120 : 60)); ctx.stroke(); }
      metaText(ctx, '1 µm', cx, cy + 30, B23.inkt, 'center', 30); });
  },

  s06(ctx, t, q) { bg(ctx, 'schema');
    B23_reeks(ctx, t, q, { haar: ramp(t, 0, 0.3), wang: q.on('mond', 1, 0.5), rbc: q.on('bloedcel', 1, 0.5), bac: q.on('bacterie', 1, 0.5) }); },

  s07(ctx, t, q) { bg(ctx, 'schema');
    const Lk = q.on('kleiner', 1, 0.4);
    B23_reeks(ctx, t, q, { haar: 1, wang: 1, rbc: 1, bac: 1 }, { ringen: 1 });
    // grens van het oog: 100 µm boven de grondlijn
    const yG = B23_BASE - 100 * B23_PX, G = q.on('oog', 1, 0.8);
    B23_laag(ctx, G, () => { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(100, yG); ctx.lineTo(100 + 1720 * G, yG); ctx.stroke(); ctx.restore(); });
    B23_laag(ctx, q.on('honderd', 1, 0.5), () => { metaText(ctx, 'KLEINSTE WAT JE OOG LOS ZIET', 120, yG + 40, C.goud, 'left', 28);
      ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; const x = 1560; ctx.beginPath(); ctx.moveTo(x, yG + 4); ctx.lineTo(x, B23_BASE - 4); ctx.stroke();
      for (const [y, s] of [[yG + 4, 1], [B23_BASE - 4, -1]]) { ctx.beginPath(); ctx.moveTo(x - 10, y + 14 * s); ctx.lineTo(x, y); ctx.lineTo(x + 10, y + 14 * s); ctx.stroke(); } ctx.restore();
      metaText(ctx, '100 µm', 1545, (yG + B23_BASE) / 2, C.goud, 'right', 28); });
    // de haar: dunner dan de grens, maar heel lang
    const Ln = q.on('lang', 1, 1.0), hP = B23_golf(120, 238, 1500, 250, 8, 90, 0.3);
    B23_haarDraad(ctx, hP, 5, 1, Ln);
    B23_laag(ctx, Ln, () => metaText(ctx, 'EEN HAAR VAN OPZIJ: CENTIMETERS LANG · NIET OP SCHAAL', 120, 296, C.text2, 'left', 24));
    vink_(ctx, 560, 470, 26, q.on('toch', 1, 0.4), C.groen);
    // alles wat kleiner is (en niet zo lang): niet los te zien
    B23_laag(ctx, Lk * (1 - q.on('microscoop', 1, 0.4)), () => haak(ctx, 650, 1480, 370, 'zie je niet los', C.koraal, 1));
    const M = q.on('microscoop', 1, 0.5); lichtMicroscoop(ctx, 1600, 380, 0.9, { a: M });
  },

  // ---------- H2 ----------
  s08(ctx, t, q) { bg(ctx, 'schema');
    const hl = t >= q.at('objectief') ? 'objectief' : t >= q.at('preparaat') ? 'preparaat' : t >= q.at('oculair') ? 'oculair' : null;
    // echte verhoudingen: docent 1,70 m = 640 px, labtafel 90 cm, microscoop ± 35 cm (s = 0,37)
    const vy = 840, tafelY = vy - 340, ms = 0.37, mx = 1150, my = tafelY - 354 * ms;
    ctx.save(); ctx.fillStyle = '#3A4A66'; ctx.fillRect(1020, tafelY, 380, 18); ctx.fillStyle = '#2E3C56'; ctx.fillRect(1040, tafelY + 18, 14, vy - tafelY - 18); ctx.fillRect(1366, tafelY + 18, 14, vy - tafelY - 18); ctx.restore();
    const klein = lichtMicroscoop(ctx, mx, my, ms, { hl });
    const doel = hl ? klein[hl] : klein.oculair;
    persoon(ctx, 'visser', 1600, vy, 640, { outfit: 'practicum', pose: 'wijs', kijk: -1, uit: 'praat', t });
    // zoomcirkel: dezelfde microscoop van dichtbij, met de namen
    const zx = 560, zy = 430, zr = 340, zs = 1.55, ox = zx - 130 * zs, oy = zy - 182 * zs;
    let ank = null;
    zoomCircle(ctx, zx, zy, zr, mx + 130 * ms, my + 170 * ms, '', ramp(t, 0, 0.4), () => { bg(ctx, 'schema'); ank = lichtMicroscoop(ctx, ox, oy, zs, { hl }); });
    if (!ank) ank = lichtMicroscoop(ctx, ox, oy, zs, { a: 0 });
    const Tw = B23_fase(t, q.at('twee'), q.at('oculair') + 0.3, 0.3);
    B23_laag(ctx, Tw, () => { for (const k of ['oculair', 'objectief']) { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ank[k][0], ank[k][1], 38, 0, 6.283); ctx.stroke(); } });
    naamBij(ctx, 'oculair', 'hier kijk je in', ank.oculair[0] - 60, ank.oculair[1] + 10, q.on('oculair', 1, 0.4), 'right');
    naamBij(ctx, 'preparaat', 'op het glaasje', ank.preparaat[0] - 140, ank.preparaat[1] + 46, q.on('preparaat', 1, 0.4), 'right');
    naamBij(ctx, 'objectief', 'vlak boven het preparaat', ank.objectief[0] - 60, ank.objectief[1] - 24, q.on('objectief', 1, 0.4), 'right');
    metaText(ctx, 'VAN DICHTBIJ', zx, zy + zr + 40, C.grain, 'center', 28);
  },

  s09(ctx, t, q) { bg(ctx, 'schema');
    const rot = q.on('objectief', 1, 1.2), ank = lichtMicroscoop(ctx, 330, 170, 1.6, { hl: t < q.at('objectief') ? (t > q.at('oculair') ? 'oculair' : null) : 'objectief', revolverHoek: Math.sin(rot * Math.PI) * 0.25 });
    chip(ctx, '10×', ank.oculair[0] - 120, ank.oculair[1] + 14, C.goud, q.on('tien', 1, 0.4), 34);
    const O = q.on('objectief', 1, 0.4), V = q.on('veertig', 1, 0.4);
    [['4×', 0], ['10×', 1], ['40×', 2]].forEach(([s, i]) => chip(ctx, s, 320, 400 + i * 66, i === 2 && V > 0.5 ? C.goud : C.line, O, 34));
    const S1 = q.on('Tien', 2, 0.4), S2 = q.on('vierhonderd', 1, 0.4);
    ctx.font = fTitel(110); const w10 = ctx.measureText('10 ').width, wX = ctx.measureText('×').width, wS = ctx.measureText('10 × 40 ').width;
    B23_laag(ctx, S1, () => text(ctx, '10 × 40', 960, 380, fTitel(110), C.text, 'left'));
    B23_laag(ctx, S2, () => text(ctx, '= 400', 960 + wS, 380, fTitel(110), C.goud, 'left'));
    B23_laag(ctx, q.on('microscoop', 1, 0.4), () => metaText(ctx, 'VERGROTING 400×', 960, 450, C.goud, 'left', 32));
    B23_laag(ctx, q.on('vermenigvuldigt', 1, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(960 + w10 + wX / 2, 348, 46, 0, 6.283); ctx.stroke(); });
    const Tl = q.on('telt', 1, 0.4);
    B23_laag(ctx, Tl, () => { text(ctx, '10 + 40 = 50', 960, 640, fTitel(80), C.koraal, 'left'); ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(950, 615); ctx.lineTo(960 + 460 * ease(clamp((t - q.at('telt')) / 0.5, 0, 1)), 615); ctx.stroke(); });
    kruis(ctx, 1500, 610, 30, Tl, C.koraal);
  },

  s10(ctx, t, q) { bg(ctx, 'schema');
    B23_veld(ctx, 560, 470, 290, 1, () => B23_preparaat(ctx, 560, 470, 1.3, t));
    metaText(ctx, '100×', 560, 820, C.teal, 'center', 34);
    const R = q.on('vierhonderd', 1, 0.4);
    B23_veld(ctx, 1360, 470, 290, R, () => vraagteken(ctx, 1360, 530, 1, 180));
    B23_laag(ctx, R, () => metaText(ctx, '400×', 1360, 820, C.teal, 'center', 34));
    B23_laag(ctx, ramp(t, 0.2, 0.4) * (1 - ramp(t, q.at('vierhonderd') - 0.4, 0.3)), () => metaText(ctx, 'ZELFDE PREPARAAT, STERKER', 1360, 480, C.text2, 'center', 28));
  },

  s12(ctx, t, q) { bg(ctx, 'schema'); B23_antw(ctx, 'antwoord a: minder cellen, maar groter');
    const mx = 37, my = 0, sL = 1.3, sR = 5.2; // rechts = 4× sterker: veld 1/4 zo breed
    B23_veld(ctx, 560, 470, 290, 1, () => B23_preparaat(ctx, 560, 470, sL, t));
    metaText(ctx, '100×', 560, 820, C.teal, 'center', 34);
    const M = q.on('minder', 1, 0.5);
    B23_veld(ctx, 1360, 470, 290, 1, () => { B23_laag(ctx, M, () => B23_preparaat(ctx, 1360, 470, sR, t, 1, mx, my)); vraagteken(ctx, 1360, 530, 1 - M, 180); });
    metaText(ctx, '400×', 1360, 820, C.teal, 'center', 34);
    const K = q.on('kleiner', 1, 0.5);
    B23_laag(ctx, K, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(560 + mx * sL, 470 + my * sL, 290 / 4, 0, 6.283); ctx.stroke();
      ctx.beginPath(); ctx.arc(1360, 470, 296, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'dit stukje', '', 560 + 37 * 1.3, 470 - 290 / 4 - 14, K, 'center', C.goud);
  },

  s13(ctx, t, q) { bg(ctx, 'schema');
    const Vi = 1 - q.on('rode', 1, 0.3);
    persoon(ctx, 'visser', 1500, 840, 620, { outfit: 'practicum', pose: 'wijs', kijk: -1, uit: 'praat', t, a: Vi });
    // scherm van de microscoopcamera met rode bloedcellen bij 400×
    const sx = 140, sy = 170, sw = 860, sh = 520, Sc = q.on('scherm', 1, 0.4);
    B23_scherm(ctx, sx, sy, sw, sh, 1, () => { const cells = [[300, 330, 0.3], [470, 520, 1.2], [700, 300, 2.0], [820, 560, 0.8], [600, 420, 2.6], [250, 560, 1.7], [880, 380, 0.2]];
      cells.forEach(([x, y, an], i) => rodeBloedcel(ctx, x + Math.sin(t * 0.4 + i) * 3, y, i === 4 ? 66 : 60, an, 0, 1)); });
    B23_laag(ctx, Sc, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(600, 420, 78, 0, 6.283); ctx.stroke(); B23_maat(ctx, 534, 666, 530, '3 MM', 1, C.goud, 30, true); });
    chip(ctx, '400×', sx + sw - 90, sy + 70, C.teal, q.on('vergroting', 1, 0.4), 32);
    // rekenstappen
    const R1 = q.on('Reken', 2, 0.4), R1b = q.on('drieduizend', 1, 0.4), R2 = q.on('gedeeld', 1, 0.4), R2b = q.on('zevenenhalf', 1, 0.4);
    B23_laag(ctx, R1, () => { metaText(ctx, 'OP HET SCHERM', 1080, 250, C.text2, 'left', 26); text(ctx, '3 mm', 1080, 320, fTekst(52, 700), C.text, 'left'); });
    B23_laag(ctx, R1b, () => text(ctx, '= 3000 µm', 1225, 320, fTekst(52, 700), C.goud, 'left'));
    B23_laag(ctx, R2, () => text(ctx, '3000 µm ÷ 400', 1080, 440, fTekst(52, 700), C.text, 'left'));
    B23_laag(ctx, R2b, () => text(ctx, '= 7,5 µm', 1430, 440, fTekst(52, 700), C.goud, 'left'));
    const E = q.on('bloedcel', 2, 0.5);
    B23_laag(ctx, E, () => { rodeBloedcel(ctx, 1110, 540, 7.5 * B23_PX / 2, 0, 0, 1); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(1110, 540, 44, 0, 6.283); ctx.stroke();
      metaText(ctx, 'ECHT: 7,5 µm', 1180, 550, C.goud, 'left', 30); });
    haak(ctx, 1080, 1800, 640, 'Het beeld is groot, de cel niet.', C.groen, q.on('beeld', 1, 0.5));
  },

  s14(ctx, t, q) { bg(ctx, 'schema');
    B23_delftMicroscoop(ctx, 520, 420, 1.25, 1);
    naamBij(ctx, 'één lensje', '', 520 - 100, 420 - 70 * 1.25 + 12, q.on('lensje', 1, 0.4), 'right');
    B23_laag(ctx, q.on('Delft', 1, 0.4), () => metaText(ctx, 'DELFT · RUIM 300 JAAR GELEDEN', 520, 790, C.text2, 'center', 28));
    const B = q.on('bacteri', 1, 0.5);
    B23_veld(ctx, 1340, 420, 290, B, () => { for (let i = 0; i < 22; i++) { const x = 1340 + (hash(i * 4 + 1) - 0.5) * 520, y = 420 + (hash(i * 4 + 2) - 0.5) * 520; const w = wander(i, t, 6, 0.5);
      bacterieCel(ctx, x + w.x, y + w.y, 64, 24, { rot: hash(i * 4 + 3) * 3.14 + Math.sin(t * 0.3 + i) * 0.1 }); } });
    naamBij(ctx, 'bacteriën', '', 1340, 790, B, 'center');
  },

  // ---------- Samenvatting ----------
  s15(ctx, t, q) { bg(ctx, 'schema');
    const A = [q.on('millimeter', 1, 0.4), q.on('vergroting', 1, 0.4), q.on('echte', 1, 0.4)], ys = [250, 480, 700];
    ys.forEach((y, i) => { text(ctx, String(i + 1), 150, y + 20, fTitel(64), A[i] > 0.5 ? C.goud : rgba(C.text2, 0.5), 'center'); });
    // 1 liniaal
    B23_laag(ctx, 0.35 + 0.65 * A[0], () => B23_liniaal(ctx, 360, 5, 22, ys[0] - 40, 70, { x0: 230, x1: 490, cijfers: false }));
    // 2 microscoop
    lichtMicroscoop(ctx, 300, ys[1] - 120, 0.62, { a: 0.35 + 0.65 * A[1] });
    // 3 beeldveld met een cel
    B23_veld(ctx, 360, ys[2], 90, 0.35 + 0.65 * A[2], () => B23_wangcel(ctx, 360, ys[2], 120, 1, 2, t));
    B23_laag(ctx, A[0], () => text(ctx, '1 mm = 1000 µm', 560, ys[0] + 20, fTekst(60, 700), C.text, 'left'));
    B23_laag(ctx, A[1], () => text(ctx, 'vergroting = oculair × objectief', 560, ys[1] + 20, fTekst(60, 700), C.text, 'left'));
    B23_laag(ctx, A[2], () => text(ctx, 'echt = beeld ÷ vergroting', 560, ys[2] + 20, fTekst(60, 700), C.goud, 'left'));
  },

  // ---------- Raadsel ----------
  s16(ctx, t, q) { bg(ctx, 'schema');
    const fx = 120, fy = 150, fw = 760, fh = 560;
    // de foto door de microscoop: één wangcel
    ctx.save(); roundRect(ctx, fx - 14, fy - 14, fw + 28, fh + 28, 10); shape(ctx, '#E8E4DA', '#B8B2A4', 2); roundRect(ctx, fx, fy, fw, fh, 4); ctx.fillStyle = B23.veld; ctx.fill();
    roundRect(ctx, fx, fy, fw, fh, 4); ctx.clip(); B23_wangcel(ctx, fx + fw / 2, fy + fh / 2 - 10, 440, 1, 5, t); ctx.restore();
    metaText(ctx, 'FOTO', fx, fy - 30, C.text2, 'left', 26);
    const Br = q.on('twee', 1, 0.5); B23_maat(ctx, fx + fw / 2 - 220, fx + fw / 2 + 220, fy + fh + 60, 'OP DE FOTO: 2 CM', Br, C.goud, 30, true);
    chip(ctx, '400×', fx + fw - 80, fy + 60, C.teal, q.on('vierhonderd', 1, 0.4), 34);
    // klasgenoot met tekstwolk
    const K = q.on('klasgenoot', 1, 0.3);
    persoon(ctx, 'bilal', 1180, 840, 560, { pose: 'wijs', kijk: -1, uit: t > q.at('zegt') ? 'praat' : 'blij', t, a: K });
    wolk(ctx, 1040, 120, 380, 130, 'Die cel is 2 cm!', q.on('zegt', 1, 0.4), '#F2F2EE', 36);
    // raadselkaart (blijft staan)
    const R = q.on('mis', 1, 0.5);
    B23_laag(ctx, R, () => { B23_kaart(ctx, 1400, 330, 460, 420, 1, C.goud); metaText(ctx, 'RAADSEL', 1440, 390, C.goud, 'left', 30); });
    const RG = [['Wat is er mis?', null, 'mis', 450], ['Hoe groot is', 'de cel echt?', 'echt', 540], ['Zie je hem zonder', 'microscoop?', 'zonder', 650]];
    RG.forEach(([a1, a2, w, y]) => B23_laag(ctx, q.on(w, 1, 0.4), () => { text(ctx, a1, 1440, y, fTekst(40, 700), C.text, 'left'); if (a2) text(ctx, a2, 1440, y + 48, fTekst(40, 700), C.text, 'left'); }));
  },
});
