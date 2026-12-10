// Basis biologie 3.1 Atomen, moleculen en water — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema (navy) voor badkamer, keukentafel, moleculen, samenvatting; Macro kort voor vensterbank en kampvuur;
// Micro alleen binnen zoomcirkels met cellen. Moleculen altijd in een zoomcirkel of eigen vlak met 'NIET OP SCHAAL'.
// Cast: de leerling = Noor (outfit school; sport in het raadsel), zonder naam. Schaal per scène: zie storyboard.md.

function B31_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
const B31_CM = 26, B31_TAFEL = 760, B31_PLAT = B31_TAFEL - 3 * B31_CM; // keukentafel: 1 cm = 18 px
const B31_GLAS = [640, B31_PLAT], B31_SCHOTEL = [905, B31_PLAT], B31_R = 1.5 * B31_CM, B31_SW = 6.5 * B31_CM;

// keukentafel met weegschaal, glas thee en (optioneel) klontje op een schoteltje; st = { klontje: [x,y,ribbe] | null, lepel: hoek | null }
function B31_keuken(ctx, st = {}) {
  b31_keukenWand(ctx, B31_TAFEL); b31_tafel(ctx, B31_TAFEL);
  b31_keukenWeegschaal(ctx, 760, B31_PLAT, B31_CM, '312 g');
  b31_schoteltje(ctx, B31_SCHOTEL[0], B31_SCHOTEL[1] - 2, B31_SW);
  if (st.klontjeAchter) b31_suikerKlontje(ctx, ...st.klontjeAchter);
  b31_theeglas(ctx, B31_GLAS[0], B31_GLAS[1], B31_CM, { vul: 0.82 });
  if (st.lepel != null) b31_lepeltje(ctx, B31_GLAS[0] + Math.sin(st.lepel) * 1.2 * B31_CM, B31_GLAS[1] - 1.6 * B31_CM, Math.sin(st.lepel) * 0.12, B31_CM);
  if (st.klontje) b31_suikerKlontje(ctx, ...st.klontje);
}
const B31_DISP = [760, B31_PLAT + 1.8 * B31_CM];
function B31_displayZoom(ctx, x, y, r, a, glow = 0, s = '312 g') {
  zoomCircle(ctx, x, y, r, B31_DISP[0], B31_DISP[1], '', a, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); b31_display(ctx, x, y, r * 1.5, s, { glow }); });
}

// water in een zoomcirkel: n watermoleculen die zacht bewegen
function B31_water(ctx, cx, cy, r, t, n = 34, s = 0.95, seed = 0, a = 1) {
  for (let i = 0; i < n; i++) { const an = hash(i * 3 + seed) * 6.283, d = Math.sqrt(hash(i * 5 + 1 + seed)) * r * 0.92, w = wander(i + seed, t, 10, 0.4);
    watermolecuul(ctx, cx + Math.cos(an) * d + w.x, cy + Math.sin(an) * d + w.y, s, hash(i + 11 + seed) * 360 + t * 15 * (hash(i) - 0.5), { a }); }
}

Object.assign(SCENES, {
  title(ctx, t) { const cx = 1560, cy = 680, R = 230; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = '#16213A'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
    B31_water(ctx, cx, cy, R - 10, t, 12, 1.0, 3, 0.5); watermolecuul(ctx, cx - 40, cy - 30, 3.6, Math.sin(t * 0.4) * 8, { letters: true });
    b31_sucrose(ctx, cx + 60, cy + 120, 26, { rot: 0.2 + t * 0.05 }); ctx.restore(); },
  s01(ctx, t, q) { bg(ctx, 'schema'); const vloer = 830, h = 560, nx = 760, cm = h / 165;
    b31_badkamer(ctx, vloer);
    b31_personenWeegschaal(ctx, nx, vloer, cm);
    const th = q.at('helft') - 0.2, vul = 0.58 * ramp(t, th + 0.1, 1.4);
    let r;
    if (t < th) r = persoon(ctx, 'noor', nx, vloer - 3.2 * cm, h, { uit: 'neutraal', t });
    else { r = b31_silhouetVul(ctx, 'noor', nx, vloer - 3.2 * cm, h, vul, { t });
      B31_laag(ctx, ramp(t, q.at('water') - 0.2, 0.5), () => naamBij(ctx, 'water', 'ruim de helft', nx - 110, r.yVul + 12, 1, 'right', C.teal)); }
    const kg = Math.round(58 * ramp(t, 0.3, 1.6));
    zoomCircle(ctx, 1250, 610, 120, nx, vloer - 2 * cm, '', ramp(t, 0.1, 0.5), () => { ctx.fillStyle = '#22324E'; ctx.fillRect(1130, 490, 240, 240); b31_display(ctx, 1250, 610, 190, kg + ' kg'); });
    vraagteken(ctx, nx + 190, vloer - h * 0.78, q.on('rest', 1, 0.5), 150);
    b31_puzzelKaart(ctx, 'WAAR BEN JE VAN GEMAAKT?', 'Water, en', 'de rest?', q.on('Waar', 1, 0.5)); },
  s03(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 600;
    const r = persoon(ctx, 'noor', 290, voet, h, { uit: 'neutraal', pose: 'vasthouden', kijk: 1, t });
    const hand = r.handR || r.handL || { x: 360, y: 560 };
    const Z1 = ramp(t, q.at('hand') - 0.5, 0.7), Z2 = q.on('verder', 1, 0.8), cel = [880 + 55, 420 - 30];
    zoomCircle(ctx, 880, 420, 270, hand.x, hand.y, 'HUIDCELLEN · VERGROOT', Z1, () => { bg(ctx, 'micro'); ctx.save(); ctx.translate(880, 420); ctx.scale(lerp(0.7, 1, Z1), lerp(0.7, 1, Z1)); ctx.translate(-880, -420);
      b31_huid(ctx, 560, 120, 660, 620, 115, t); ctx.restore();
      B31_laag(ctx, Z2, () => { ctx.beginPath(); ctx.arc(cel[0], cel[1], 48, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }); });
    zoomCircle(ctx, 1530, 420, 260, cel[0], cel[1], 'NIET OP SCHAAL', Z2, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(1270, 160, 520, 520);
      b31_atoomVeld(ctx, 1530, 400, 225, 205, 'COHCHOHNHCOHHCOHHOCNH', t, { r: 26, seed: 2 }); });
    B31_laag(ctx, Z2, () => metaText(ctx, 'VEEL KLEINER DAN EEN CEL', 1530, 135, C.goud, 'center', 26));
    B31_laag(ctx, q.on('atomen', 1, 0.5), () => naamBij(ctx, 'atomen', '', 1530, 655, 1, 'center')); },
  s04(ctx, t, q) { bg(ctx, 'schema'); const x0 = 170, y0 = 300, gap = 40, hl = { 0: 'H', 5: 'C', 6: 'N', 7: 'O' };
    const V = q.on('vier', 1, 0.6);
    for (let i = 0; i < 90; i++) { const x = x0 + (i % 10) * gap, y = y0 + Math.floor(i / 10) * gap, a = ramp(t, 0.1 + i * 0.012, 0.3);
      if (hl[i]) { B31_laag(ctx, a, () => { circ(ctx, x, y, 14, '#3A4458'); }); atoom(ctx, x, y, 15, hl[i], { a: a * V, letter: false, glow: V }); }
      else B31_laag(ctx, a * (1 - 0.5 * V), () => circ(ctx, x, y, 14, '#4A5468', '#5E6A80', 1)); }
    B31_laag(ctx, q.on('soorten', 1, 0.5), () => metaText(ctx, "ZO'N 90 SOORTEN ATOMEN", x0 - 14, y0 - 60, C.goud, 'left', 28));
    [['koolstof', 'C', 1000], ['waterstof', 'H', 1240], ['zuurstof', 'O', 1480], ['stikstof', 'N', 1720]].forEach(([w, s, x]) => {
      const a = ramp(t, q.at(w) - 0.25, 0.4); atoom(ctx, x, 440 - 10 * (1 - a), s === 'H' ? 52 : 74, s, { a }); naamBij(ctx, w, '', x, 580, a, 'center'); });
    B31_laag(ctx, V, () => metaText(ctx, 'IN JOU VOORAL', 1360, 300, C.text2, 'center', 28)); },
  s05(ctx, t, q) { bg(ctx, 'schema');
    persoon(ctx, 'noor', 330, 840, 580, { uit: 'neutraal', pose: 'denk', kijk: 1, t });
    [780, 1110, 1440].forEach((x, i) => { const a = ramp(t, 0.15 + i * 0.15, 0.4); B31_laag(ctx, a, () => { roundRect(ctx, x, 260, 270, 340, 20); shape(ctx, rgba(C.fill, 0.6), C.line, 1.5); }); vraagteken(ctx, x + 135, 480, a * q.on('atomen', 1, 0.5), 130); });
    B31_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 1110, 180, C.goud, 'center', 30)); },
  s07(ctx, t, q) { bg(ctx, 'schema'); const F2 = q.on('atoom', 1, 0.6), F1 = 1 - F2;
    regel(ctx, 'antwoord c: dezelfde soorten atomen', 80, 128, ramp(t, 0.05, 0.4), C.groen, 40, 'left', 700);
    B31_laag(ctx, F1, () => {
      const kaart = (i, a, naam, teken, inhoud) => B31_laag(ctx, a, () => { const x = 90 + i * 445, y = 200;
        roundRect(ctx, x, y, 405, 560, 18); shape(ctx, rgba(C.fill, 0.5), C.line, 1.5);
        const bron = teken(x + 110, y + 470); zoomCircle(ctx, x + 260, y + 165, 115, bron[0], bron[1], '', 1, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(x + 140, y + 45, 240, 240); inhoud(x + 260, y + 165); });
        naamBij(ctx, naam, '', x + 202, y + 535, 1, 'center'); });
      kaart(0, ramp(t, 0.1, 0.4), 'jij', (x, y) => { const r = persoon(ctx, 'noor', x, y + 60, 330, { uit: 'blij', t }); return [x + 34, y - 140]; },
        (cx, cy) => b31_atoomVeld(ctx, cx, cy, 95, 95, 'COHNHOCHH', t, { r: 22, seed: 4 }));
      kaart(1, q.on('lucht', 1, 0.5), 'lucht', (x, y) => { ctx.strokeStyle = rgba(C.text2, 0.7); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - 70 + k * 12, y - 40 + k * 34); ctx.quadraticCurveTo(x + 20, y - 60 + k * 34, x + 70, y - 40 + k * 34); ctx.stroke(); } return [x + 40, y - 30]; },
        (cx, cy) => { [[-45, -50, 'N', 0.3], [45, -35, 'N', -0.5], [-50, 40, 'O', 0.9], [40, 55, 'N', 0.1], [0, 0, 'O', -0.2]].forEach(([dx, dy, s, rot]) => { const d = 20; atoom(ctx, cx + dx - Math.cos(rot) * d, cy + dy - Math.sin(rot) * d, 20, s); atoom(ctx, cx + dx + Math.cos(rot) * d, cy + dy + Math.sin(rot) * d, 20, s); }); });
      kaart(2, q.on('water', 1, 0.5), 'water', (x, y) => { beker(ctx, x - 40, y - 120, 80, 120, { vulling: 0.8 }); return [x, y - 50]; },
        (cx, cy) => { [[-50, -45, 20], [45, -50, -30], [-10, 10, 60], [-60, 60, 150], [55, 50, 200]].forEach(([dx, dy, h]) => watermolecuul(ctx, cx + dx, cy + dy, 1.6, h + t * 10)); });
      kaart(3, q.on('telefoon', 1, 0.5), 'telefoon', (x, y) => { b31_telefoon(ctx, x, y - 70, 70); return [x, y - 70]; },
        (cx, cy) => b31_atoomVeld(ctx, cx, cy, 95, 95, 'CHOCNHCH', t, { r: 22, seed: 6 }));
      B31_laag(ctx, ramp(t, 0.1, 0.4), () => metaText(ctx, 'NIET OP SCHAAL', 1830, 180, C.grain, 'right', 26));
    });
    B31_laag(ctx, F2, () => {
      atoom(ctx, 620, 430, 90, 'O'); b31_hartslag(ctx, 620, 640, 220, C.text2, q.on('leeft', 1, 0.5), t, true);
      naamBij(ctx, 'atoom', 'leeft niet', 620, 300, 1, 'center');
      const C2 = q.on('Leven', 1, 0.6);
      B31_laag(ctx, C2, () => { dierlijkeCel(ctx, 1280, 430, 190, 150, { t }); b31_hartslag(ctx, 1280, 640, 220, C.groen, 1, t); naamBij(ctx, 'cel', 'leeft', 1280, 255, 1, 'center');
        metaText(ctx, 'LEVEN BEGINT BIJ DE CEL', 960, 790, C.groen, 'center', 30); metaText(ctx, 'NIET OP SCHAAL', 1820, 200, C.grain, 'right', 26); });
    }); },
  s08(ctx, t, q) { bg(ctx, 'schema');
    const A = q.on('atoom', 1, 0.5); atoom(ctx, 440, 430, 70, 'O', { a: A }); naamBij(ctx, 'atoom', 'één bolletje', 440, 590, A, 'center');
    B31_laag(ctx, q.on('Nee', 1, 0.4), () => text(ctx, '≠', 760, 455, fTitel(110), C.koraal, 'center', 'middle'));
    // losse atomen → groepjes
    const G = q.on('groepjes', 1, 1.2), M = q.on('molecuul', 2, 0.5);
    const groepen = [ // [soort, losX, losY, groepX, groepY]
      ['O', 1000, 250, 1150, 300], ['H', 1300, 220, 1112, 330], ['H', 1600, 300, 1188, 330],
      ['C', 1100, 520, 1460, 300], ['O', 1500, 600, 1400, 300], ['O', 1700, 480, 1520, 300],
      ['O', 1250, 380, 1240, 560], ['O', 1650, 650, 1310, 560],
      ['C', 1550, 420, 1560, 570], ['H', 1050, 690, 1510, 520], ['H', 1750, 260, 1610, 520], ['H', 1380, 700, 1510, 620], ['H', 1200, 640, 1610, 620]];
    const molA = q.on('kleine', 1, 0.4);
    B31_laag(ctx, molA, () => groepen.forEach(([s, lx, ly, gx, gy], i) => { const w = wander(i, t, 14 * (1 - G), 0.5); atoom(ctx, lerp(lx, gx, G) + w.x, lerp(ly, gy, G) + w.y, s === 'H' ? 22 : 34, s); }));
    B31_laag(ctx, M, () => { ctx.beginPath(); ctx.arc(1150, 318, 78, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); naamBij(ctx, 'molecuul', 'groepje atomen', 1150, 450, 1, 'center'); }); },
  s09(ctx, t, q) { bg(ctx, 'schema'); const s = 7, x = 960, y = 400, A = ramp(t, 0, 0.6);
    watermolecuul(ctx, x, y, s * lerp(0.6, 1, A), 0, { letters: true, a: A });
    const d = 17 * s; const hx = [-1, 1].map(k => x + d * Math.cos((90 + k * 52.5) * Math.PI / 180));
    const hY = y + d * Math.sin((90 + 52.5) * Math.PI / 180);
    naamBij(ctx, 'watermolecuul', 'H₂O', x, 200, q.on('watermolecuul', 1, 0.5), 'center');
    naamBij(ctx, 'waterstof', '', Math.min(...hx) - 75, hY + 12, q.on('waterstofatomen', 1, 0.5), 'right');
    naamBij(ctx, 'waterstof', '', Math.max(...hx) + 75, hY + 12, q.on('waterstofatomen', 1, 0.5), 'left');
    naamBij(ctx, 'zuurstof', '', x + 110, y - 40, q.on('zuurstofatoom', 1, 0.5), 'left');
    B31_laag(ctx, ramp(t, 0.3, 0.5), () => metaText(ctx, 'NIET OP SCHAAL', 1820, 820, C.grain, 'right', 26)); },

  // ---------- H2 Water lost op ----------
  s10(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 600, nx = 480;
    const vul = 0.6 * q.on('zestig', 1, 1.2);
    const r = b31_silhouetVul(ctx, 'noor', nx, voet, h, vul, { t });
    B31_laag(ctx, q.on('zestig', 1, 0.6), () => naamBij(ctx, '± 60 %', 'water', nx + 110, r.yVul + 12, 1, 'left', C.teal));
    const Z = q.on('cel', 1, 0.7), V = q.on('zeventig', 1, 1.0), bron = [nx - 70, voet - h * 0.5], cx = 1330, cy = 420;
    zoomCircle(ctx, cx, cy, 280, bron[0], bron[1], 'ÉÉN CEL · VERGROOT', Z, () => { bg(ctx, 'micro');
      const ank = dierlijkeCel(ctx, cx, cy, 230, 190, { t });
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 214, 174, 0, 0, 6.283); ctx.clip(); ctx.globalAlpha *= V;
      for (let i = 0; i < 46; i++) { const d = Math.sqrt((i + 0.5) / 46) * 0.93, an = i * 2.39996; const px = cx + Math.cos(an) * d * 214, py = cy + Math.sin(an) * d * 174;
        if (Math.hypot(px - ank.kern[0], py - ank.kern[1]) < 85) continue; const w = wander(i, t, 4, 0.5); watermolecuul(ctx, px + w.x, py + w.y, 0.75, hash(i) * 360 + t * 15); }
      ctx.restore(); });
    // meter 70 %
    B31_laag(ctx, V, () => { const mx = 1700, my0 = 180, mh = 440; roundRect(ctx, mx, my0, 56, mh, 12); shape(ctx, '#22324E', C.line, 1.5);
      const f = 0.7 * V; roundRect(ctx, mx + 4, my0 + mh - mh * f, 48, mh * f - 4, 10); shape(ctx, C.teal, null);
      naamBij(ctx, '± 70 %', 'water', mx + 28, my0 + mh + 50, 1, 'center', C.teal); }); },
  s11(ctx, t, q) { bg(ctx, 'schema');
    const tg = q.at('gooit'), u = clamp((t - tg) / 1.0, 0, 1), tr = q.at('roert'), tn = q.at('niet') + 0.3;
    const R = B31_R, sx = B31_SCHOTEL[0], sy = B31_SCHOTEL[1] - 6 - R / 2, gx = B31_GLAS[0], bodem = B31_GLAS[1] - 0.6 * B31_CM - R / 2;
    const ribbe = R * (1 - clamp((t - tr - 0.4) / Math.max(1, tn - tr - 0.4), 0, 1));
    let kl = null, ka = null;
    if (u <= 0) ka = [sx, sy, R]; else if (u < 1) kl = [lerp(sx, gx, u), u < 0.6 ? lerp(sy, B31_GLAS[1] - 11.5 * B31_CM, Math.sin(u / 0.6 * Math.PI / 2)) : lerp(B31_GLAS[1] - 11.5 * B31_CM, bodem, (u - 0.6) / 0.4), R];
    else ka = [gx, bodem + (R - ribbe) / 2, ribbe];
    B31_keuken(ctx, { klontje: kl, lepel: t > tr ? t * 7 : null });
    if (ka && ribbe > 0.5) { ctx.save(); if (u >= 1) { ctx.beginPath(); ctx.rect(gx - 3.3 * B31_CM, B31_GLAS[1] - 10 * B31_CM, 6.6 * B31_CM, 10 * B31_CM - 2); ctx.clip(); } b31_suikerKlontje(ctx, ...ka); ctx.restore(); }
    if (u >= 1 && ribbe > 0.5 && ribbe < R - 1) B31_laag(ctx, 1, () => { for (let i = 0; i < 6; i++) { circ(ctx, gx - 30 + hash(i) * 60, bodem - hash(i + 3) * 60 - (t % 2) * 10, 2.5, 'rgba(255,255,255,0.5)'); } });
    B31_displayZoom(ctx, 1420, 430, 190, ramp(t, 0.1, 0.5));
    B31_laag(ctx, q.on('suikerklontje', 1, 0.5), () => naamBij(ctx, 'suikerklontje', '± 1,5 cm', sx + 50, sy - 70, 1 - ramp(t, tg, 0.4), 'center'));
    metaText(ctx, 'THEEGLAS ± 10 CM', B31_GLAS[0] - 3.8 * B31_CM, B31_GLAS[1] - 5 * B31_CM, C.text2, 'right', 26); },
  s12(ctx, t, q) { bg(ctx, 'schema'); B31_keuken(ctx, {});
    B31_displayZoom(ctx, 1420, 430, 190, 1);
    vraagteken(ctx, B31_GLAS[0], 420, q.on('Waar', 1, 0.5), 150);
    B31_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 960, 150, C.goud, 'center', 30)); },
  s14(ctx, t, q) { bg(ctx, 'schema'); const tw = q.at('wegen'), B = ramp(t, tw - 0.4, 0.7), A = 1 - B;
    regel(ctx, 'antwoord a: nog in de thee, in losse deeltjes', 80, 128, ramp(t, 0.05, 0.4) * A, C.groen, 40, 'left', 700);
    B31_keuken(ctx, {});
    // zoom in de thee (suikermolecuul ± 3× zo groot als een watermolecuul)
    const Z = ramp(t, 0.6, 0.8) * A, zx = 1330, zy = 470, zr = 280, tu = q.at('uiteengevallen') - 0.3, U = clamp((t - tu) / 2.8, 0, 1);
    const Lo = q.on('oplossen', 1, 0.5), Lm = q.on('oplosmiddel', 1, 0.5);
    const doel = [[-150, -120], [90, -150], [150, 20], [-170, 60], [-20, 140], [40, -30]];
    zoomCircle(ctx, zx, zy, zr, B31_GLAS[0], B31_GLAS[1] - 80, 'IN DE THEE · NIET OP SCHAAL', Z, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(zx - zr, zy - zr, 2 * zr, 2 * zr);
      for (let i = 0; i < 30; i++) { const d = Math.sqrt((i + 0.5) / 30) * 0.95 * zr, an = i * 2.39996 + 0.7; const w = wander(i, t, 9, 0.4); watermolecuul(ctx, zx + Math.cos(an) * d + w.x, zy + Math.sin(an) * d + w.y, 0.95, hash(i + 11) * 360 + t * 12);
        if (i === 17) B31_laag(ctx, Lm, () => { ctx.beginPath(); ctx.arc(zx + Math.cos(an) * d + w.x, zy + Math.sin(an) * d + w.y, 30, 0, 6.283); ctx.strokeStyle = C.teal; ctx.lineWidth = 3; ctx.stroke(); }); }
      doel.forEach(([dx, dy], i) => { const bx = zx - 60 + (i % 3) * 62, by = zy + 150 + Math.floor(i / 3) * 40, w = wander(i + 70, t, 10 * U, 0.4);
        const px = lerp(bx, zx + dx, ease(U)) + w.x, py = lerp(by, zy + dy, ease(U)) + w.y;
        b31_sucrose(ctx, px, py, 24, { rot: lerp(0, hash(i) * 2 - 1, U) });
        if (i === 1) B31_laag(ctx, Lo, () => { ctx.beginPath(); ctx.arc(px, py, 70, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }); }); });
    B31_laag(ctx, Z * Lo, () => naamBij(ctx, 'oplossen', 'suiker in losse moleculen', zx, zy - zr - 20, 1, 'center'));
    B31_laag(ctx, Z * Lm, () => naamBij(ctx, 'oplosmiddel', 'water', zx + zr + 24, zy + 60, 1, 'left', C.teal));
    // weegschaal: vóór en na
    B31_laag(ctx, B, () => {
      roundRect(ctx, 1120, 130, 680, 330, 18); shape(ctx, rgba(C.fill, 0.6), C.line, 1.5); metaText(ctx, 'VÓÓR HET ROEREN', 1150, 180, C.text2, 'left', 26);
      ctx.save(); ctx.translate(1260, 250); ctx.scale(0.36, 0.36); ctx.translate(-760, -(B31_PLAT - 120)); b31_keukenWeegschaal(ctx, 760, B31_PLAT, B31_CM, '312 g');
        b31_schoteltje(ctx, B31_SCHOTEL[0], B31_SCHOTEL[1] - 2, B31_SW); b31_suikerKlontje(ctx, B31_SCHOTEL[0], B31_SCHOTEL[1] - 6 - B31_R / 2, B31_R); b31_theeglas(ctx, B31_GLAS[0], B31_GLAS[1], B31_CM, { vul: 0.82 }); ctx.restore();
      b31_display(ctx, 1600, 320, 270, '312 g');
      b31_display(ctx, 1460, 640, 330, '312 g', { glow: 1 }); metaText(ctx, 'NA HET ROEREN', 1460, 760, C.goud, 'center', 26); });
    B31_laag(ctx, q.on('ervoor', 1, 0.5), () => text(ctx, '=', 1460, 520, fTitel(80), C.groen, 'center', 'middle')); },
  s15(ctx, t, q) { // vensterbank in de zon (Macro, kort): 1 cm = 21 px (schoteltje 14 cm)
    ctx.fillStyle = '#2A2F3E'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6E8CA8'; ctx.fillRect(220, 90, 1480, 560); ctx.fillStyle = '#8FA9C0'; ctx.fillRect(220, 470, 1480, 180);
    zon(ctx, 470, 250, 70, 1, t); ctx.strokeStyle = '#D8DEE6'; ctx.lineWidth = 14; ctx.strokeRect(220, 90, 1480, 560); ctx.beginPath(); ctx.moveTo(960, 90); ctx.lineTo(960, 650); ctx.stroke();
    ctx.fillStyle = '#E3E8EE'; ctx.fillRect(160, 650, 1600, 40); ctx.fillStyle = '#3A4458'; ctx.fillRect(160, 690, 1600, 190);
    const tv = q.at('verdampt'), E = clamp((t - tv + 0.3) / 2.2, 0, 1), L = q.on('achter', 1, 0.5);
    b31_schoteltje(ctx, 760, 648, 300, { vul: 1 - E, kleef: L });
    if (E > 0 && E < 1) { ctx.save(); ctx.strokeStyle = rgba(C.teal, 0.7 * Math.sin(E * Math.PI)); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = 680 + i * 50; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const yy = 620 - k * 9 - ((t * 40) % 30); ctx.lineTo(x + Math.sin(k * 0.6 + t * 3 + i) * 9, yy); } ctx.stroke(); } ctx.restore(); }
    B31_laag(ctx, ramp(t, tv - 0.2, 0.4), () => { roundRect(ctx, 250, 112, 400, 56, 10); shape(ctx, rgba(C.bgMicro, 0.85), null); metaText(ctx, 'TWEE DAGEN LATER', 450, 150, C.goud, 'center', 30); });
    B31_laag(ctx, L, () => { roundRect(ctx, 640, 538, 240, 76, 10); shape(ctx, rgba(C.bgMicro, 0.85), null); naamBij(ctx, 'suiker', 'kleverig laagje', 760, 572, 1, 'center'); });
    const Zs = q.on('suiker', 1, 0.6);
    zoomCircle(ctx, 1380, 360, 200, 790, 640, '', Zs, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(1180, 160, 400, 400);
      [[-70, -70], [40, -85], [-95, 20], [15, 0], [95, 40], [-40, 95], [70, 120]].forEach(([dx, dy], i) => b31_sucrose(ctx, 1380 + dx, 360 + dy, 20, { rot: hash(i) * 0.6 - 0.3 })); });
    B31_laag(ctx, Zs, () => { roundRect(ctx, 1260, 572, 240, 48, 10); shape(ctx, rgba(C.bgMicro, 0.85), null); metaText(ctx, 'NIET OP SCHAAL', 1380, 605, C.grain, 'center', 24); }); },
  s16(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 600;
    const r = persoon(ctx, 'noor', 330, voet, h, { uit: 'neutraal', kijk: 1, t });
    const arm = r.handR || r.handL || { x: 400, y: 560 }, armP = [arm.x - 6, arm.y - 70];
    const Z1 = q.on('bloed', 1, 0.7) * (1 - q.on('cytoplasma', 1, 0.5)), Z2 = ramp(t, q.at('cytoplasma') + 0.1, 0.6), cx = 960, cy = 420, R = 270;
    let zout = [cx, cy];
    zoomCircle(ctx, cx, cy, R, armP[0], armP[1], 'BLOED · NIET OP SCHAAL', Z1, () => { zout = b31_bloedvatZoom(ctx, cx, cy, R, t); });
    B31_laag(ctx, Z1 * q.on('zout', 1, 0.5), () => { ctx.beginPath(); ctx.arc(zout[0], zout[1], 26, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); naamBij(ctx, 'zout', 'opgelost', cx + R + 30, cy - 60, 1, 'left'); });
    B31_laag(ctx, Z1 * q.on('opgeloste', 1, 0.5), () => naamBij(ctx, 'opgeloste stoffen', 'in water', cx + R + 30, cy + 60, 1, 'left'));
    zoomCircle(ctx, cx, cy, R, armP[0], armP[1] + 20, 'CYTOPLASMA · NIET OP SCHAAL', Z2, () => { bg(ctx, 'micro');
      ctx.fillStyle = '#2A3448'; ctx.beginPath(); ctx.arc(cx + 620, cy, 840, 0, 6.283); ctx.fill();
      ctx.strokeStyle = C.er; ctx.lineWidth = 4; for (const dd of [0, 12]) { ctx.beginPath(); ctx.arc(cx + 620, cy, 840 - dd, Math.PI * 0.78, Math.PI * 1.22); ctx.stroke(); }
      mitochondrion(ctx, cx + 120, cy + 150, 120, 0.3, 1, 5, t);
      ctx.save(); ctx.beginPath(); ctx.arc(cx + 620, cy, 826, 0, 6.283); ctx.clip();
      for (let i = 0; i < 28; i++) { const d = Math.sqrt((i + 0.5) / 28) * 0.95 * R, an = i * 2.39996; const px = cx + Math.cos(an) * d, py = cy + Math.sin(an) * d; if (Math.hypot(px - cx - 120, py - cy - 150) < 80) continue; const w = wander(i, t, 6, 0.4); watermolecuul(ctx, px + w.x, py + w.y, 1.0, hash(i) * 360 + t * 15); }
      ctx.restore(); });
    B31_laag(ctx, Z2, () => naamBij(ctx, 'cytoplasma', 'vooral water', cx + R + 30, cy, 1, 'left')); },
  s17(ctx, t, q) { bg(ctx, 'macro'); // kampvuur, avond: 1 cm = 8 px (kring ± 1 m)
    ctx.fillStyle = C.bgMacroHill; ctx.beginPath(); ctx.moveTo(0, 560); ctx.quadraticCurveTo(500, 500, 1000, 560); ctx.quadraticCurveTo(1500, 620, 1920, 530); ctx.lineTo(1920, 1080); ctx.lineTo(0, 1080); ctx.fill();
    ctx.fillStyle = C.bgMacroFront; ctx.fillRect(0, 660, W, 420);
    const B = clamp((t - q.at('hout') + 0.2) / Math.max(1.5, q.at('verdwenen') - q.at('hout')), 0, 1) * 0.95;
    const rook = b31_kampvuur(ctx, 700, 780, 8, B, t, { asGlow: q.on('as', 1, 0.5) });
    B31_laag(ctx, q.on('as', 1, 0.5), () => naamBij(ctx, 'as', 'klein deel van de atomen', 700, 545, 1, 'center'));
    const Z = q.on('zweven', 1, 0.7), zx = 1400, zy = 330, zr = 230;
    zoomCircle(ctx, zx, zy, zr, rook[0], rook[1], 'NIEUWE MOLECULEN IN DE LUCHT', Z, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(zx - zr, zy - zr, 2 * zr, 2 * zr);
      for (let i = 0; i < 10; i++) { const kol = i % 5, rij = Math.floor(i / 5); const xx = zx - 150 + kol * 75, yy = zy + 110 - ((rij * 140 + (kol % 2) * 70 + t * 40) % 280);
        if (i % 2) b31_co2(ctx, xx, yy, 15, 0.3 * Math.sin(t * 0.5 + i)); else watermolecuul(ctx, xx, yy, 1.2, 10 * Math.sin(t + i)); } });
    metaText(ctx, 'KAMPVUUR · KRING ± 1 M', 1820, 850, C.grain, 'right', 26); },
  s18(ctx, t, q) { bg(ctx, 'schema'); const tz = q.at('Zoals'), P2 = ramp(t, tz - 0.3, 0.6), P1 = 1 - P2;
    const U1 = q.on('elkaar', 1, 1.0), U2 = q.on('ontstaan', 1, 1.2);
    // 1 C · 4 H · 4 O: groepjes vóór (links) → los (midden) → nieuwe groepjes (rechts)
    const at = [ // soort, vóór, los, na
      ['C', [520, 430], [900, 470], [1360, 330]], ['H', [465, 375], [800, 330], [1215, 575]], ['H', [575, 375], [1040, 360], [1305, 575]], ['H', [465, 485], [860, 600], [1455, 575]], ['H', [575, 485], [1080, 570], [1545, 575]],
      ['O', [720, 330], [960, 280], [1296, 330]], ['O', [784, 330], [760, 480], [1424, 330]], ['O', [720, 540], [1140, 450], [1260, 530]], ['O', [784, 540], [980, 640], [1500, 530]]];
    B31_laag(ctx, P1, () => {
      at.forEach(([s, v, l, n], i) => { const p1 = [lerp(v[0], l[0], U1), lerp(v[1], l[1], U1)], p = [lerp(p1[0], n[0], U2), lerp(p1[1], n[1], U2)], w = wander(i, t, 8 * U1 * (1 - U2), 0.6); atoom(ctx, p[0] + w.x, p[1] + w.y, s === 'H' ? 22 : 32, s); });
      metaText(ctx, 'VÓÓR', 620, 240, C.text2, 'center', 26); metaText(ctx, '1 C · 4 H · 4 O', 620, 690, C.goud, 'center', 28);
      B31_laag(ctx, U2, () => { metaText(ctx, 'NA', 1380, 240, C.text2, 'center', 26); metaText(ctx, '1 C · 4 H · 4 O', 1380, 690, C.goud, 'center', 28); pijl(ctx, 900, 760, 1060, 760, C.line, 1, 3, 16); });
      metaText(ctx, 'NIET OP SCHAAL', 1820, 140, C.grain, 'right', 26); });
    B31_laag(ctx, P2, () => { const kl = [BB3.O, BB3.C, BB3.N, '#D8DEE6', BB3.O, BB3.N], U = ramp(t, tz + 0.2, 1.5);
      const toren = i => [600, 740 - i * 60], boot = [[1150, 700], [1230, 700], [1310, 700], [1390, 700], [1270, 640], [1270, 580]];
      B31_laag(ctx, 1 - U, () => metaText(ctx, 'TORENTJE', 600, 820, C.text2, 'center', 26));
      for (let i = 0; i < 6; i++) { const a = toren(i), b = boot[i], k = ease(clamp(U * 1.6 - i * 0.1, 0, 1)), boog = Math.sin(k * Math.PI) * 140;
        b31_blok(ctx, lerp(a[0], b[0], k), lerp(a[1], b[1], k) - boog, 76, 56, kl[i], Math.sin(k * Math.PI) * 0.6); }
      const K = ramp(t, tz + 1.8, 0.4);
      B31_laag(ctx, K, () => {
        ctx.beginPath(); ctx.moveTo(1290, 540); ctx.lineTo(1290, 660); ctx.lineTo(1400, 660); ctx.closePath(); shape(ctx, rgba('#E6ECF4', 0.85), '#B8C2D0', 2); // zeiltje
        ctx.beginPath(); ctx.moveTo(1090, 735); ctx.lineTo(1450, 735); ctx.lineTo(1410, 790); ctx.lineTo(1130, 790); ctx.closePath(); shape(ctx, '#5E6A80', '#8FA0B5', 2); // romp
        ctx.fillStyle = rgba(C.teal, 0.3); ctx.fillRect(1000, 790, 540, 24);
        metaText(ctx, 'ZELFDE BLOKJES, NIEUW BOOTJE', 1270, 860, C.goud, 'center', 26); }); }); },
  s19(ctx, t, q) { bg(ctx, 'schema');
    const kaarten = [['atomen', 'atoom', 'één bolletje'], ['molecuul', 'molecuul', 'groepje atomen'], ['Water', 'water', 'twee H, één O'], ['lost', 'oplossen', 'niet weg']];
    kaarten.forEach(([w, naam, sub], i) => { const a = ramp(t, q.at(w) - 0.2, 0.4), x = 120 + i * 430, cx = x + 180;
      B31_laag(ctx, a, () => { roundRect(ctx, x, 150, 360, 400, 18); shape(ctx, rgba(C.fill, 0.6), C.line, 1.5);
        if (i === 0) atoom(ctx, cx, 310, 62, 'C');
        if (i === 1) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => atoom(ctx, cx + dx * 40, 310 + dy * 40, 26, 'H')); atoom(ctx, cx, 310, 42, 'C'); }
        if (i === 2) watermolecuul(ctx, cx, 300, 3.4, 0, { letters: true });
        if (i === 3) { beker(ctx, cx - 140, 270, 70, 110, { vulling: 0.85 }); zoomCircle(ctx, cx + 45, 300, 95, cx - 105, 340, '', 1, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(cx - 50, 205, 190, 190); [[-35, -30, 20], [40, 40, 140], [45, -40, 80], [-45, 45, 250]].forEach(([dx, dy, h]) => watermolecuul(ctx, cx + 45 + dx, 300 + dy, 0.8, h)); b31_sucrose(ctx, cx + 45, 300, 15, { rot: 0.3 }); }); metaText(ctx, 'NIET OP SCHAAL', cx, 182, C.grain, 'center', 20); }
        naamBij(ctx, naam, sub, cx, 480, 1, 'center'); }); });
    const V = ramp(t, q.at('verdwijnen') - 0.5, 0.35);
    B31_laag(ctx, V, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(780, 710, 70, 0.3, 5.8); ctx.stroke(); pijl(ctx, 780 + 70 * Math.cos(5.6), 710 + 70 * Math.sin(5.6), 780 + 70 * Math.cos(5.85), 710 + 70 * Math.sin(5.85), C.goud, 1, 3, 16);
      ['C', 'O', 'H'].forEach((s, i) => { const an = t * 0.8 + i * 2.09; atoom(ctx, 780 + Math.cos(an) * 70, 710 + Math.sin(an) * 70, s === 'H' ? 15 : 20, s); });
      metaText(ctx, 'ATOMEN VERDWIJNEN NIET', 880, 722, C.goud, 'left', 32); }); },
  s20(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 620, cm = h / 165, nx = 1480;
    // tafel 75 cm hoog, bord 26 cm
    const tafelY = voet - 75 * cm; roundRect(ctx, 240, tafelY, 520, 16, 4); shape(ctx, '#7A5A3E', '#9A7650', 1.5); ctx.fillStyle = '#6A4C34'; ctx.fillRect(270, tafelY + 16, 14, voet - tafelY - 16); ctx.fillRect(716, tafelY + 16, 14, voet - tafelY - 16);
    b31_boterham(ctx, 500, tafelY - 3, cm, ramp(t, q.at('boterham') - 0.3, 0.5));
    B31_laag(ctx, q.on('boterham', 1, 0.6), () => metaText(ctx, 'BOTERHAM MET KAAS', 355, 395, C.grain, 'right', 26));
    zoomCircle(ctx, 470, 385, 100, 500, tafelY - 12, '', q.on('boterham', 1, 0.6), () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(370, 285, 200, 200); b31_boterham(ctx, 470, 430, 13); });
    persoon(ctx, 'noor', nx, voet, h, { outfit: 'sport', uit: 'neutraal', kijk: -1, t, a: ramp(t, q.at('weken') - 0.3, 0.3) });
    const bovenarm = [nx - 62, voet - h * 0.66];
    const Zs = q.on('spieren', 1, 0.6);
    zoomCircle(ctx, 1060, 260, 140, bovenarm[0], bovenarm[1], '', Zs, () => b31_spier(ctx, 1060, 260, 140));
    B31_laag(ctx, Zs, () => metaText(ctx, 'SPIERCELLEN · VERGROOT', 1060, 95, C.grain, 'center', 26));
    b31_stippelPijl(ctx, 600, 440, bovenarm[0] - 12, bovenarm[1] + 6, q.on('Hoe', 1, 0.6));
    vraagteken(ctx, 960, 540, q.on('Hoe', 1, 0.6), 110);
    B31_laag(ctx, q.on('weken', 1, 0.5), () => metaText(ctx, 'EEN PAAR WEKEN LATER', 960, 610, C.goud, 'center', 26));
    b31_puzzelKaart(ctx, 'RAADSEL', 'Brood en kaas', 'in jouw spieren?', q.on('raadsel', 1, 0.5), 80, 84); }
});