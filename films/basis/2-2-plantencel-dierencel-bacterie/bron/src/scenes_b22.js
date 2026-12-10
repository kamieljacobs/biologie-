// Basis biologie 2.2 · Plantencel, dierencel, bacterie — scènes per alinea (v1.0, 10 dec 2026).
// Rode draad (dossier): de herkenningskaart rechts (KERN? · CELWAND? · BLADGROEN? × glaasje 1, 2, 3) vult zich stap voor stap.
// Micro alleen binnen beeldvelden (cirkels) of als de cel het hele beeld vult; de rest Schema. De leerling = Noor (practicum), zonder naam.

const B22_VX = 560, B22_VY = 520, B22_VR = 310; // groot beeldveld links in de hoofdstukken
function B22_kaartStand(ctx, t, q, extra = {}) { // kaart zoals hij na hoofdstuk 1 staat
  const cel = Object.assign({ '0,0': [1, 1], '0,1': [1, 1], '0,2': [-1, 1] }, extra.cel || {});
  B22_kaart(ctx, B22K.x, B22K.y, Object.assign({}, extra, { cel, rijen: extra.rijen || [1, 0, 0] }));
}
function B22_grootVeld(ctx, fn, o = {}) { const { x = B22_VX, y = B22_VY, r = B22_VR, a = 1, nr = null, rand = C.goud } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.clip(); ctx.fillStyle = C.bgMicro; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); fn(); ctx.restore();
  ctx.strokeStyle = rand; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.stroke(); if (nr != null) B22_etiket(ctx, x, y - r - 4, nr, 1, 0.9); ctx.restore(); }
const B22_PW = 500, B22_PH = 380; // plantencel in het grote veld

Object.assign(SCENES, {
  title(ctx, t) { B22_veld(ctx, 1150, 700, 130, 'plant', { t, nr: 1 }); B22_veld(ctx, 1460, 700, 130, 'wang', { t, nr: 2 }); B22_veld(ctx, 1770, 700, 130, 'bact', { t, nr: 3 }); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema'); const tafel = 620;
    B22_tafel(ctx, 300, 1860, tafel);
    const zie = q.on('ziet', 1, 0.4), Wk = q.on('Welke', 1, 0.4);
    lichtMicroscoop(ctx, 330, tafel - 301, 0.85, { hl: zie > 0.5 ? 'oculair' : null });
    persoon(ctx, 'noor', 250, 856, 560, { outfit: 'practicum', kijk: 1, pose: Wk > 0.5 ? 'denk' : 'staan', uit: Wk > 0.5 ? 'verbaasd' : 'neutraal', t });
    // drie glaasjes zonder naam
    [820, 980, 1140].forEach((gx, i) => { const hl = q.on('glaasjes', 1, 0.4) * (1 - q.on('slablad', 1, 0.4)); B22_glaasje(ctx, gx, tafel - 8, 0.32, i + 1, 1, hl); B22_etiket(ctx, gx, tafel - 60, i + 1, 1, 0.8, hl); });
    // de drie bronnen, elk met een vraagteken
    const Sl = q.on('slablad', 1, 0.4), Mo = q.on('mond', 1, 0.4), Yo = q.on('yoghurt', 1, 0.4);
    B22_sla(ctx, 1490, tafel - 120, 0.85, Sl); vraagteken(ctx, 1490, tafel - 220, Sl, 80);
    B22_watten(ctx, 1650, tafel - 40, 0.55, Mo); vraagteken(ctx, 1655, tafel - 150, Mo, 80);
    B22_yoghurt(ctx, 1785, tafel, 0.5, Yo); vraagteken(ctx, 1785, tafel - 120, Yo, 80);
    B22_laag(ctx, Wk, () => { roundRect(ctx, 760, 150, 760, 150, 16); shape(ctx, rgba(C.bgSchema, 0.94), C.goud, 2); text(ctx, 'Welke cel hoort waar?', 1140, 240, fTitel(56), C.text, 'center'); metaText(ctx, 'PUZZEL', 1140, 285, C.goud, 'center', 24); }); },

  // ---------- H1 Kern of geen kern ----------
  s03(ctx, t, q) { const tNu = q.at('Nu');
    if (t < tNu) { B22_micro(ctx); // herhaling: de cel uit je mond vult het beeld
      const ank = dierlijkeCel(ctx, 960, 470, 600, 340, { t, seed: 4 });
      naamBij(ctx, 'celmembraan', '', 1010, 178, q.on('membraan', 1, 0.4), 'center');
      naamBij(ctx, 'cytoplasma', '', ank.cyto[0], ank.cyto[1] - 10, q.on('cytoplasma', 1, 0.4), 'center');
      naamBij(ctx, 'celkern', '', ank.kern[0], ank.kern[1] + 12, q.on('celkern', 1, 0.4), 'center');
      const m = ank.mitos[0]; naamBij(ctx, 'mitochondrium', '', m[0], m[1] + 70, q.on('mitochondri', 1, 0.4), 'center');
      return; }
    bg(ctx, 'schema');
    const v1 = q.on('één', 2, 0.4), v2 = q.on('twee', 1, 0.4), v3 = q.on('drie', 2, 0.4);
    B22_veld(ctx, 230, 450, 175, 'plant', { t, nr: 1, hlKern: v1 });
    B22_veld(ctx, 650, 450, 175, 'wang', { t, nr: 2, hlKern: v2 });
    B22_veld(ctx, 1070, 450, 175, 'bact', { t, nr: 3, hlRod: v3 });
    const vr = q.on('Vraag', 1, 0.4);
    B22_kaart(ctx, B22K.x, B22K.y, { a: q.on('kaart', 1, 0.5), rijen: [vr, 0, 0], hlRij: [vr * (1 - v3 * 0.6), 0, 0], cel: { '0,0': [1, v1], '0,1': [1, v2], '0,2': [-1, v3] } });
    B22_laag(ctx, v3, () => { kruis(ctx, 1070, 450, 22, 1, C.koraal); metaText(ctx, 'GEEN KERN', 1070, 700, C.koraal, 'center', 26); }); },

  s04(ctx, t, q) { bg(ctx, 'schema'); B22_kaartStand(ctx, t, q, { hlRij: [q.on('kern', 1, 0.4), 0, 0] });
    const Ti = q.on('Tientallen', 1, 0.6);
    B22_grootVeld(ctx, () => {
      B22_laag(ctx, 1 - Ti, () => { for (let i = 0; i < 70; i++) { const an = hash(i * 13 + 2) * 6.283, d = Math.sqrt(hash(i * 13 + 5)) * B22_VR; const w = wander(i, t, 3, 0.3); bacterieCel(ctx, B22_VX + Math.cos(an) * d + w.x, B22_VY + Math.sin(an) * d + w.y, 44, 16, { rot: hash(i * 7 + 1) * 3.14 }); } });
      B22_laag(ctx, Ti, () => { const rx = 280, ry = 200; dierlijkeCel(ctx, B22_VX, B22_VY, rx, ry, { t, seed: 3, toonMito: false });
        const n = 24, L = 2 * rx * 0.95 / n; for (let i = 0; i < n; i++) { const u = ramp(t, q.at('Tientallen') + 0.3 + i * 0.06, 0.25); if (u <= 0.01) continue; bacterieCel(ctx, B22_VX - rx * 0.95 + L * (i + 0.5), B22_VY + 60, L * 0.9, L * 0.4, { a: u, rot: 0 }); } });
    }, { nr: Ti < 0.5 ? 3 : null });
    B22_laag(ctx, Ti, () => { B22_etiket(ctx, B22_VX - 40, B22_VY - B22_VR - 4, 2, 1, 0.9); B22_etiket(ctx, B22_VX + 40, B22_VY - B22_VR - 4, 3, 1, 0.9); metaText(ctx, 'CEL UIT JE MOND + BACTERIËN · VEREENVOUDIGD', B22_VX, B22_VY + B22_VR + 44, C.grain, 'center', 26); });
    B22_laag(ctx, q.on('klein', 1, 0.4) * (1 - Ti), () => metaText(ctx, 'HEEL KLEIN', B22_VX, B22_VY + B22_VR + 44, C.grain, 'center', 26)); },

  s05(ctx, t, q) { bg(ctx, 'schema'); B22_kaartStand(ctx, t, q);
    B22_grootVeld(ctx, () => { bacterieCel(ctx, B22_VX, B22_VY, 460, 176, { t, toonDNA: false }); vraagteken(ctx, B22_VX, B22_VY + 40, q.on('DNA', 1, 0.4), 120); }, { nr: 3 });
    B22_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', B22_VX, B22_VY + B22_VR + 44, C.goud, 'center', 28)); },

  s07(ctx, t, q) { bg(ctx, 'schema'); regel(ctx, 'Antwoord b: het DNA ligt los', 120, 150, 1, C.groen, 40, 'left', 700);
    const Ba = q.on('bacterie', 1, 0.4), Ei = q.on('eigen', 1, 0.4), D = q.on('DNA', 1, 0.6);
    B22_kaartStand(ctx, t, q, { hlKol: [0, 0, Ba] });
    B22_grootVeld(ctx, () => { bacterieCel(ctx, B22_VX, B22_VY, 460, 176, { t, toonDNA: false }); B22_laag(ctx, D, () => bacterieCel(ctx, B22_VX, B22_VY, 460, 176, { t })); }, { nr: 3, y: 520 });
    naamBij(ctx, 'DNA', 'los, als een kluwen', B22_VX, 520 + 88 + 44, D, 'center');
    naamBij(ctx, 'cytoplasma', '', B22_VX - 140, 520 - 100, q.on('cytoplasma', 1, 0.4), 'center');
    naamBij(ctx, 'bacterie', '', B22_VX, 300, Ba, 'center', C.goud);
    B22_laag(ctx, Ei, () => { tag(ctx, 'eigen soort cel', 1605, 640, C.groen, 1, 'center', 34); }); },

  s08(ctx, t, q) { bg(ctx, 'schema'); B22_kaartStand(ctx, t, q, { hlKol: [0, 0, 1] });
    B22_tafel(ctx, 150, 700, 660); B22_yoghurt(ctx, 330, 660, 0.34, 1);
    const Me = q.on('melk', 1, 0.5), Zi = q.on('ziek', 1, 0.4);
    zoomCircle(ctx, 560, 330, 200, 330, 606, null, 1, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(360, 130, 400, 400);
      for (let i = 0; i < 34; i++) { const an = hash(i * 13 + 2) * 6.283, d = Math.sqrt(hash(i * 13 + 5)) * 195; const w = wander(i, t, 4, 0.3); bacterieCel(ctx, 560 + Math.cos(an) * d + w.x, 330 + Math.sin(an) * d + w.y, 52, 19, { rot: hash(i * 7 + 1) * 3.14 }); } });
    B22_etiket(ctx, 560, 126, 3, 1, 0.9);
    naamBij(ctx, 'melkzuurbacteriën', 'in yoghurt · vergroot', 560, 580, Me, 'center');
    persoon(ctx, 'noor', 860, 856, 500, { outfit: 'practicum', kijk: -1, pose: Zi > 0.5 ? 'wijs' : 'staan', uit: Zi > 0.5 ? 'blij' : 'neutraal', t }); },

  // ---------- H2 Celwand en bladgroen ----------
  s09(ctx, t, q) { bg(ctx, 'schema'); const Vr = q.on('Vraag', 1, 0.4), St = q.on('stevige', 1, 0.4), Cw = q.on('celwand', 2, 0.4), Sh = q.on('stevigheid', 1, 0.4), Ov = q.on('blijft', 1, 0.5);
    B22_kaartStand(ctx, t, q, { rijen: [1, Vr, 0], hlRij: [0, Vr, 0], cel: { '1,0': [1, Cw] } });
    let ank; B22_grootVeld(ctx, () => { ank = plantenCel(ctx, B22_VX, B22_VY, B22_PW, B22_PH, { t, toonMito: false, focus: St > 0.5 ? 'wand' : null });
      if (Sh > 0.01) B22_laag(ctx, Sh * (0.6 + 0.4 * Math.sin(t * 4)), () => { roundRect(ctx, B22_VX - B22_PW / 2 - 3, B22_VY - B22_PH / 2 - 3, B22_PW + 6, B22_PH + 6, B22_PH * 0.11); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); }); }, { nr: 1 });
    naamBij(ctx, 'celwand', Sh > 0.5 ? 'stevig' : '', B22_VX, B22_VY + B22_PH / 2 + 48, Cw, 'center');
    B22_plantje(ctx, 1080, 850, 0.95, Ov, t); },

  s10(ctx, t, q) { bg(ctx, 'schema'); const Ru = q.on('ruimte', 1, 0.4), Va = q.on('vacuole', 1, 0.4), St = q.on('stevig', 1, 0.4);
    B22_kaartStand(ctx, t, q, { rijen: [1, 1, 0], cel: { '1,0': [1, 1] } });
    let ank; B22_grootVeld(ctx, () => { ank = plantenCel(ctx, B22_VX, B22_VY, B22_PW, B22_PH, { t, toonMito: false, focus: Ru > 0.5 ? 'vacuole' : null, vacFill: 0.95 + 0.04 * St * Math.sin(t * 3) }); }, { nr: 1 });
    naamBij(ctx, 'vacuole', St > 0.5 ? 'houdt de cel stevig' : 'vocht', B22_VX + 30, B22_VY + 10, Va, 'center'); },

  s11(ctx, t, q) { bg(ctx, 'schema'); const Vr = q.on('Vraag', 1, 0.4), Ko = q.on('korrels', 1, 0.4), Bk = q.on('bladgroenkorrels', 1, 0.4), Li = q.on('licht', 1, 0.5), Vo = q.on('voedsel', 1, 0.5), Pd = q.on('dus', 1, 0.3), Pc = q.on('plantencel', 1, 0.4);
    B22_kaartStand(ctx, t, q, { rijen: [1, 1, Vr], hlRij: [0, 0, Vr * (1 - Pd)], hlKol: [Pd, 0, 0], cel: { '1,0': [1, 1], '2,0': [1, Bk] } });
    B22_grootVeld(ctx, () => { plantenCel(ctx, B22_VX, B22_VY, B22_PW, B22_PH, { t, toonMito: false, focus: Ko > 0.5 && Pd < 0.5 ? 'bladgroen' : null });
      B22_licht(ctx, B22_VX - 20, B22_VY - B22_PH / 2 + 30, Li * (1 - Pd), t);
      B22_laag(ctx, Vo * (1 - Pd), () => { [[470, 397], [548, 393], [655, 399]].forEach(([px0, py0], i) => { const u = ramp(t, q.at('voedsel') + i * 0.2, 0.4); ctx.save(); ctx.globalAlpha *= u; ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = k * 1.047; const px = px0 + Math.cos(an) * 10, py = py0 + Math.sin(an) * 10; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); shape(ctx, rgba(C.oker, 0.85), lighten(C.oker, 0.3), 1.5); ctx.restore(); }); });
    }, { nr: 1 });
    naamBij(ctx, 'bladgroenkorrels', '', B22_VX + 40, B22_VY - B22_PH / 2 - 22, Bk * (1 - Pd), 'center');
    B22_laag(ctx, Vo * (1 - Pd), () => metaText(ctx, 'EIGEN VOEDSEL', B22_VX + 30, B22_VY + B22_PH / 2 + 48, C.oker, 'center', 26));
    naamBij(ctx, 'plantencel', '', B22_VX, B22_VY + B22_PH / 2 + 52, Pc, 'center', C.goud); },

  s12(ctx, t, q) { bg(ctx, 'schema'); const Lo = q.on('Let', 1, 0.4), Cw = q.on('celwand', 1, 0.4), He = q.on('heel', 1, 0.4), Ke = q.on('Daarom', 1, 0.4);
    B22_kaartStand(ctx, t, q, { rijen: [1, 1, 1], cel: { '1,0': [1, 1], '2,0': [1, 1], '1,2': [1, Cw] }, wandLetOp: Cw * (1 - Ke), hlRij: [Ke, 0, 0] });
    B22_grootVeld(ctx, () => { bacterieCel(ctx, B22_VX, B22_VY, 460, 176, { t });
      B22_laag(ctx, Cw * (0.7 + 0.3 * Math.sin(t * 4)), () => { roundRect(ctx, B22_VX - 230 - 4, B22_VY - 88 - 4, 468, 184, 92); ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.stroke(); }); }, { nr: 3 });
    B22_laag(ctx, Lo, () => tag(ctx, 'LET OP', B22_VX, 150, C.koraal, 1, 'center', 34));
    naamBij(ctx, 'celwand', He > 0.5 ? 'houdt de bacterie heel' : '', B22_VX, B22_VY + 88 + 50, Cw, 'center');
    B22_laag(ctx, Ke, () => { roundRect(ctx, B22K.x - 6, B22K.y + 124 - 4, B22K.w + 12, 104, 14); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); text(ctx, 'eerst de kern', B22K.x + B22K.w / 2, B22K.y + 470, fTekst(36, 700), C.goud, 'center'); }); },

  s13(ctx, t, q) { bg(ctx, 'schema'); B22_kaartStand(ctx, t, q, { rijen: [1, 1, 1], cel: { '1,0': [1, 1], '2,0': [1, 1], '1,2': [1, 1] } });
    let ank; B22_grootVeld(ctx, () => { ank = plantenCel(ctx, B22_VX, B22_VY, B22_PW, B22_PH, { t, toonMito: false }); }, { nr: 1 });
    const x0 = B22_VX - B22_PW / 2, y0 = B22_VY - B22_PH / 2, Mi = q.on('mitochondri', 1, 0.4);
    vraagteken(ctx, x0 + B22_PW * 0.2, y0 + B22_PH * 0.8 + 30, Mi, 80); vraagteken(ctx, x0 + B22_PW * 0.78, y0 + B22_PH * 0.8 + 30, Mi, 80);
    B22_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', B22_VX, B22_VY + B22_VR + 44, C.goud, 'center', 28)); },

  s15(ctx, t, q) { bg(ctx, 'schema'); regel(ctx, 'Antwoord c: ook een plantencel heeft mitochondriën', 120, 150, 1, C.groen, 40, 'left', 700);
    const Mi = q.on('mitochondri', 1, 0.4), En = q.on('energie', 1, 0.4), Do = q.on('donker', 1, 0.6), Bg = q.on('Bladgroen', 1, 0.5), Ui = q.on('ui', 3, 0.5), Gb = q.on('geen', 1, 0.4), Pc = q.on('plantencel', 2, 0.4);
    // 'ui' als substring: gebruikt, uit, ui -> n=3
    B22_kaartStand(ctx, t, q, { a: 1 - Bg, rijen: [1, 1, 1], cel: { '1,0': [1, 1], '2,0': [1, 1], '1,2': [1, 1] } });
    const vx = B22_VX, nacht = Do * (1 - Bg);
    B22_grootVeld(ctx, () => { plantenCel(ctx, vx, B22_VY, B22_PW, B22_PH, { t, focus: Mi > 0.5 && Bg < 0.5 ? (nacht > 0.5 ? 'mito' : ['mito', 'kern', 'wand', 'membraan', 'vacuole', 'cyto', 'bladgroen']) : null });
      const x0 = vx - B22_PW / 2, y0 = B22_VY - B22_PH / 2;
      B22_laag(ctx, En * (1 - Bg) * (0.5 + 0.5 * Math.sin(t * 5)), () => { [[0.2, 0.8], [0.78, 0.8]].forEach(([u, v]) => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0 + B22_PW * u, y0 + B22_PH * v, 34, 0, 6.283); ctx.stroke(); }); });
    }, { nr: 1, x: vx });
    B22_maan(ctx, vx + 230, B22_VY - 250, 34, nacht);
    naamBij(ctx, 'mitochondriën', En > 0.5 ? 'energie, dag en nacht' : '', vx, B22_VY + B22_PH / 2 + 48, Mi * (1 - Bg), 'center');
    // uienrok: plantencel zonder bladgroen
    B22_ui(ctx, 1220, 640, 1.1, Ui);
    B22_laag(ctx, Ui, () => zoomCircle(ctx, 1600, 400, 210, 1260, 560, null, 1, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(1390, 190, 420, 420); B22_veld(ctx, 1600, 400, 210, 'plant', { t, groen: false, rand: C.goud }); }));
    B22_laag(ctx, Ui, () => metaText(ctx, 'GEEN BLADGROEN', 1600, 664, Gb > 0.5 ? C.koraal : C.grain, 'center', 26));
    naamBij(ctx, 'plantencel', '', 1600, 720, Pc, 'center', C.groen); },

  // ---------- Samenvatting ----------
  s16(ctx, t, q) { bg(ctx, 'schema'); const KX = 360, KW = 1200, LW = 260, cw = (KW - LW) / 3, cx = c => KX + LW + cw * (c + 0.5);
    const Ba = q.on('bacterie', 1, 0.4), Di = q.on('dierlijke', 1, 0.4), Pl = q.on('plantencel', 1, 0.4), Va = q.on('vacuole', 1, 0.4), G2 = q.on('twee', 1, 0.4);
    const k1 = Di * (1 - Pl), k0 = Pl * (1 - G2), k2 = Ba * (1 - Di);
    B22_kaart(ctx, KX, 76, { w: KW, lw: LW, rijen: [1, 1, 1], hlKol: [k0, Math.max(k1, G2), k2],
      cel: { '0,0': [1, 1], '0,1': [1, 1], '0,2': [-1, 1], '1,0': [1, 1], '2,0': [1, 1], '1,2': [1, 1], '2,2': [-1, Ba], '1,1': [-1, q.on('dierlijke', 1, 0.4)], '2,1': [-1, ramp(t, q.at('dierlijke') + 0.4, 0.4)] } });
    const base = 800; ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(560, base); ctx.lineTo(1580, base); ctx.stroke();
    const pa = plantenCel(ctx, cx(0), base - 110, 260, 200, { t, focus: Va > 0.5 && G2 < 0.5 ? 'vacuole' : null });
    dierlijkeCel(ctx, cx(1), base - 112, 140, 104, { t, seed: 4 });
    bacterieCel(ctx, cx(2), base - 22, 90, 34, { t });
    [[0, 'plantencel', k0 > 0.5], [1, 'dierlijke cel', G2 > 0.5 || k1 > 0.5], [2, 'bacterie', k2 > 0.5]].forEach(([c, n, hl]) => naamBij(ctx, n, '', cx(c), base + 52, 1, 'center', hl ? C.goud : C.text));
    metaText(ctx, 'NIET OP SCHAAL', 1600, base + 46, C.text2, 'left', 24); },

  // ---------- Raadsel ----------
  s17(ctx, t, q) { bg(ctx, 'schema'); const Rd = q.on('raadsel', 1, 0.4), Pe = q.on('Penicilline', 1, 0.4), Ba = q.on('bacteriën', 1, 0.5), Ka = q.on('kapot', 1, 0.6), Bl = q.on('bloed', 1, 0.6), Ei = q.on('eigen', 1, 0.4), Kw = q.on('kwaad', 1, 0.4), Ho = q.on('Hoe', 1, 0.5);
    B22_laag(ctx, Rd, () => tag(ctx, 'RAADSEL', 960, 120, C.goud, 1, 'center', 32));
    B22_pillen(ctx, 960, 250, 1, Pe);
    dierlijkeCel(ctx, 1450, 560, 230, 175, { t, seed: 6 });
    bacterieCel(ctx, 1212, 430, 22, 9, { t: 0, rot: 0.3 }); // echte verhouding: ± 2 µm naast een cel van ± 60 µm
    zoomCircle(ctx, 470, 540, 200, 1212, 430, 'BACTERIE · VERGROOT', 1, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(270, 340, 400, 400); B22_bacterieKapot(ctx, 470, 540, 300, 115, Ka, { t }); });
    B22_laag(ctx, Ka, () => metaText(ctx, 'GAAT KAPOT', 470, 820, C.koraal, 'center', 26));
    naamBij(ctx, 'je eigen cel', Ei > 0.5 ? 'via je bloed' : '', 1450, 790, Ei, 'center');
    pijl(ctx, 780, 300, 600, 380, C.teal, Ba, 4); pijl(ctx, 1140, 300, 1320, 400, C.teal, Bl, 4);
    vink_(ctx, 1700, 400, 26, Kw, C.groen);
    B22_laag(ctx, Ho, () => { roundRect(ctx, 760, 720, 400, 130, 16); shape(ctx, rgba(C.bgSchema, 0.94), C.goud, 2); text(ctx, 'Hoe kan dat?', 960, 802, fTitel(54), C.text, 'center'); }); }
});
