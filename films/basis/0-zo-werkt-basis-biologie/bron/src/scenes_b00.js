// Zo werkt Basis biologie — handleidingfilm (v1.0, 10 dec 2026). Look: Schema. De leerling = Noor (zonder naam), met laptop.
// Stapkleuren: kijken teal, ophalen oker, aanvullen groen, raadsel paars; goud = de stap van nu. Geen vragen, geen raadsel in deze film.
function b00Blokken(ctx, x0, y0, tw, th, gap, t, q, o = {}) { // 4 × 2 blokken; o.dicht = set van indices die dicht staan
  for (let i = 0; i < 8; i++) { const r = Math.floor(i / 4), c = i % 4; const a = ramp(t, 0.1 + i * 0.1, 0.4);
    b00Tegel(ctx, x0 + c * (tw + gap), y0 + r * (th + gap), tw, th, i + 1, B00_BLOK[i], a, Object.assign({ px: o.px || 0 }, o.per ? o.per(i) : {})); } }

Object.assign(SCENES, {
  title(ctx, t) { // vier stappen als kaartjes rechts, in hun vaste kleuren
    B00_STAP.forEach((S, i) => { const a = ramp(t, 0.6 + i * 0.25, 0.5), x = 1290 + (i % 2) * 260, y = 250 + Math.floor(i / 2) * 270; ctx.save(); ctx.globalAlpha *= a;
      roundRect(ctx, x, y, 230, 240, 20); shape(ctx, rgba(C.fill, 0.95), S.col, 3); circ(ctx, x + 115, y + 90, 46, S.col, null); text(ctx, String(S.nr), x + 115, y + 108, fTitel(58), '#121A26', 'center'); text(ctx, S.naam, x + 115, y + 190, fTekst(30, 700), C.text, 'center'); ctx.restore(); }); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema');
    const verb = q.on('vierde', 1, 0.3), prob = q.on('probleem', 1, 0.5);
    persoon(ctx, 'noor', 700, 870, 760, { pose: 'zit', stoel: true, tafel: 722, kijk: 1, uit: prob > 0.5 ? 'blij' : (verb > 0.5 ? 'verbaasd' : 'neutraal'), t });
    // tafel (dekt de benen af)
    roundRect(ctx, 120, 722, 1480, 26, 8); shape(ctx, '#56627E', '#9AA3B2', 2); ctx.fillStyle = '#2A3448'; ctx.fillRect(150, 748, 1420, 132);
    const bas = q.on('Basis', 1, 0.5);
    b00Laptop(ctx, 1080, 722, 380, 1, (x, y, w, h) => {
      ctx.save(); ctx.globalAlpha *= 1 - bas; metaText(ctx, 'KLAS 4 · BIOLOGIE', x + w / 2, y + h / 2 + 10, C.text, 'center', 22); ctx.restore();
      ctx.save(); ctx.globalAlpha *= bas; metaText(ctx, 'BASIS BIOLOGIE', x + w / 2, y + 34, C.goud, 'center', 20);
      for (let i = 0; i < 8; i++) { const c = i % 4, r = Math.floor(i / 4); roundRect(ctx, x + 10 + c * 76, y + 56 + r * 66, 68, 56, 8); shape(ctx, rgba(C.fill, 0.95), i === 1 ? C.goud : C.line, i === 1 ? 3 : 1.5); text(ctx, String(i + 1), x + 44 + c * 76, y + 95 + r * 66, fTitel(30), i === 1 ? C.goud : C.text, 'center'); }
      ctx.restore(); });
    const wa = 1 - prob;
    wolk(ctx, 430, 250, 210, 92, 'CEL?', q.on('gehad', 1, 0.4) * wa); wolk(ctx, 650, 120, 210, 92, 'DNA?', q.on('zit', 1, 0.4) * wa); wolk(ctx, 880, 240, 210, 92, 'µm?', verb * wa);
    // puzzelkaart
    const k = ramp(t, 0.2, 0.5); b00Kaart(ctx, 1010, 70, 760, 120, prob > 0.5 ? C.groen : C.goud, k, 4);
    ctx.save(); ctx.globalAlpha *= k; metaText(ctx, 'NOG NOOIT BIOLOGIE GEHAD?', 1040, 144, C.text, 'left', 34); vink_(ctx, 1720, 128, 20, prob, C.groen); ctx.restore(); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); const dr = q.on('drie', 1, 0.5), ko = q.on('kost', 1, 0.5), kw = q.on('kwartier', 1, 1.2);
    b00Blokken(ctx, 115, 130, 400, 200, 30, t, q, { px: 30, per: (i) => ({ gl: dr, ring: i === 1 ? ko : 0 }) });
    ctx.save(); ctx.globalAlpha *= dr; text(ctx, '8 × 3 = 24 BOUWSTENEN', 960, 650, fTitel(60), C.goud, 'center'); ctx.restore();
    if (ko > 0.01) { ctx.save(); ctx.globalAlpha *= ko; b00Kaart(ctx, 560, 700, 800, 160, C.goud, 1, 4); metaText(ctx, 'BOUWSTEEN 2.1 · DE DIERLIJKE CEL', 600, 760, C.text, 'left', 28);
      klokje(ctx, 640, 810, 30, 0.05 + 0.2 * kw, 1); regel(ctx, '± 15 MIN', 700, 822, 1, C.text, 36, 'left', 700); ctx.restore(); } },

  // ---------- H2 ----------
  s04(ctx, t, q) { bg(ctx, 'schema'); for (let i = 0; i < 4; i++) b00Stap(ctx, i, 1, ramp(t, 0.1 + i * 0.2, 0.4), {}, { nodim: true });
    const al = q.on('alleen', 1, 0.5); tag(ctx, 'ALLEEN NADENKEN OVER DE BIOLOGIE', 960, 862, C.goud, al, 'center', 30); },
  s05(ctx, t, q) { bg(ctx, 'schema'); const L = ramp(t, 0.15, 0.5);
    for (let i = 0; i < 4; i++) b00Stap(ctx, i, i === 0 ? L : 0, 1, i === 0 ? { klok: q.on('drie', 1, 0.6), vraag: q.on('raadsel', 1, 0.5) } : {}, {});
    tag(ctx, 'NOG NIET OPLOSSEN', 300, 862, C.goud, q.on('hoef', 1, 0.5), 'center', 28); },
  s06(ctx, t, q) { bg(ctx, 'schema'); const L = ramp(t, 0.15, 0.5), r = q.on('vier', 1, 0.9);
    for (let i = 0; i < 4; i++) b00Stap(ctx, i, i === 1 ? L : 0, 1, i === 1 ? { rij: r, vink: ramp(t, q.at('vier') + 0.9, 1.4) * (1 - q.on('fout', 1, 0.2) * 0), kr: q.on('fout', 1, 0.4), uitleg: q.on('lees', 1, 0.5) } : {}, {}); },
  s07(ctx, t, q) { bg(ctx, 'schema'); const L = ramp(t, 0.15, 0.5), h3 = q.on('laatste', 1, 0.4);
    for (let i = 0; i < 4; i++) b00Stap(ctx, i, i === 2 ? L : 0, 1, i === 2 ? { kaart: q.on('drie', 1, 1.2), h1: q.on('eerste', 1, 0.4) * (1 - h3), h3 } : {}, {}); },
  s08(ctx, t, q) { bg(ctx, 'schema'); const L = ramp(t, 0.15, 0.5);
    for (let i = 0; i < 4; i++) b00Stap(ctx, i, i === 3 ? L : 0, 1, i === 3 ? { f1: q.on('schrijft', 1, 1.4), f2: q.on('zinnen', 1, 1.4), model: q.on('vergelijk', 1, 0.9) } : {}, {}); },

  // ---------- H3 ----------
  s09(ctx, t, q) { bg(ctx, 'schema'); const kl = q.at('kleurt'), kaart = ramp(t, 0.1, 0.4), pu = q.on('punten', 1, 0.4), ku = q.on('kunt', 1, 0.4);
    b00Kaart(ctx, 260, 120, 1400, 560, C.line, kaart, 2); ctx.save(); ctx.globalAlpha *= kaart; metaText(ctx, 'BLOK 2 · DE CEL', 310, 190, C.goud, 'left', 28);
    metaText(ctx, 'BASIS', 1130, 240, C.teal, 'center', 28); metaText(ctx, 'EXPERT', 1470, 240, C.groen, 'center', 28); pijl(ctx, 1220, 232, 1380, 232, C.text2, 1, 3, 12);
    const namen = ['2.1 De dierlijke cel', '2.2 Plantencel, dierencel, bacterie', '2.3 Hoe klein?'], aant = [4, 2, 1];
    namen.forEach((n, r) => { const y = 330 + r * 120; text(ctx, n, 310, y + 14, fTekst(36, 600), C.text, 'left');
      for (let i = 0; i < 4; i++) { const x = 1130 + i * 110, f = i < aant[r] ? ramp(t, kl + r * 0.35 + i * 0.3, 0.4) : 0; circ(ctx, x, y, 32, rgba(C.text2, 0.18), rgba(C.text2, 0.8), 3); if (f > 0.01) circ(ctx, x, y, 32 * f, b00Mix(C.teal, C.groen, i / 3), null); } });
    ctx.restore();
    tag(ctx, 'PUNTEN', 640, 790, C.koraal, pu, 'center', 34); kruis(ctx, 640, 770, 70, pu * 0.9, C.koraal);
    tag(ctx, 'WAT JE KUNT', 1260, 790, C.groen, ku, 'center', 34); vink_(ctx, 1480, 776, 22, ku, C.groen); },
  s10(ctx, t, q) { bg(ctx, 'schema'); const dr = q.on('drie', 1, 0.5), kk = q.on('blokkaart', 1, 0.5), bg_ = q.on('Daarop', 1, 0.5), vb = q.on('verbind', 1, 0.8);
    ['De dierlijke cel', 'Plantencel, dierencel, bacterie', 'Hoe klein?'].forEach((n, i) => { const y = 220 + i * 170, a = ramp(t, 0.1 + i * 0.15, 0.4);
      b00Tegel(ctx, 100, y, 440, 130, '2.' + (i + 1), n, a, { px: 28, dots: 0 }); pijl(ctx, 550, y + 65, 680, 150 + 3 * 170 / 2 + i * 20, C.goud, kk * a, 4, 14); });
    b00Kaart(ctx, 700, 110, 1100, 690, C.goud, ramp(t, 0.3, 0.5), 4); ctx.save(); ctx.globalAlpha *= ramp(t, 0.3, 0.5); metaText(ctx, 'BLOKKAART · DE CEL', 740, 180, C.goud, 'left', 28); ctx.restore();
    const N = [['cel', 880, 260, C.teal], ['celmembraan', 1560, 260, C.teal], ['celkern', 880, 410, C.kern], ['DNA', 1560, 410, C.kern], ['mitochondrium', 880, 560, C.mito], ['energie', 1560, 560, C.goud], ['plantencel', 880, 710, C.groen], ['celwand', 1560, 710, C.groen]];
    const R = [[0, 1, 'is omgeven door'], [0, 2, 'wordt geregeld door'], [2, 3, 'bevat'], [4, 5, 'levert'], [6, 7, 'heeft een stevige']];
    N.forEach((n, i) => b00Knoop(ctx, n[1], n[2], 270, 64, n[0], true, n[3], ramp(t, q.at('Daarop') + 0.1 + i * 0.08, 0.4), 30));
    R.forEach(([a, b, w], i) => { const A = N[a], B = N[b], f = ramp(t, q.at('verbind') + i * 0.45, 0.4); if (f <= 0.01) return; const vert = A[1] === B[1];
      if (vert) { pijl(ctx, A[1], A[2] + 38, B[1], B[2] - 38, C.text, f, 4, 14); ctx.save(); ctx.globalAlpha *= f; ctx.font = fTekst(28, 600); ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.strokeStyle = rgba(C.bgSchema, 0.9); ctx.lineWidth = 7; ctx.strokeText(w, A[1] + 18, (A[2] + B[2]) / 2 + 10); ctx.fillStyle = C.goud; ctx.fillText(w, A[1] + 18, (A[2] + B[2]) / 2 + 10); ctx.restore(); }
      else { pijl(ctx, A[1] + 142, A[2], B[1] - 144, B[2], C.text, f, 4, 14); ctx.save(); ctx.globalAlpha *= f; ctx.font = fTekst(28, 600); ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.strokeStyle = rgba(C.bgSchema, 0.9); ctx.lineWidth = 7; const mx = (A[1] + B[1]) / 2; ctx.strokeText(w, mx, A[2] - 16); ctx.fillStyle = C.goud; ctx.fillText(w, mx, A[2] - 16); ctx.restore(); } }); },
  s11(ctx, t, q) { bg(ctx, 'schema'); const vo = q.on('voortgang', 1, 0.5), ei = q.on('eigen', 1, 0.5), pa = q.on('papier', 1, 0.6), pp = q.on('papier', 1, 1.4), wk = q.on('werkblad', 1, 1.6);
    b00Laptop(ctx, 560, 650, 640, 1, (x, y, w, h) => { ['2.1', '2.2', '2.3'].forEach((n, r) => { text(ctx, n, x + 28, y + 90 + r * 80, fTekst(34, 700), C.text, 'left'); for (let i = 0; i < 4; i++) { const f = [4, 2, 1][r] > i ? 1 : 0; circ(ctx, x + 190 + i * 70, y + 78 + r * 80, 22, f ? b00Mix(C.teal, C.groen, i / 3) : rgba(C.text2, 0.18), f ? null : rgba(C.text2, 0.8), 3); } }); });
    b00Slot(ctx, 940, 270, 1.8, C.goud, ei); tag(ctx, 'ALLEEN OP JOUW APPARAAT', 560, 780, C.goud, ei, 'center', 32);
    // printer met werkblad
    const pa4 = 0.4 + 0.6 * pa; ctx.save(); ctx.globalAlpha *= pa4;
    ctx.save(); ctx.beginPath(); ctx.rect(1100, 60, 600, 440 - 60); ctx.clip(); const py = 450 - 360 * pp; roundRect(ctx, 1280, py, 250, 360, 6); shape(ctx, '#F2EEE4', '#9AA3B2', 2);
    text(ctx, 'WERKBLAD', 1405, py + 52, fTekst(26, 700), '#1A2740', 'center'); b00Lijnen(ctx, 1308, py + 90, 194, 9, 1, '#8A93A6', 28, wk); ctx.restore();
    roundRect(ctx, 1190, 440, 430, 200, 24); shape(ctx, '#56627E', '#9AA3B2', 3); roundRect(ctx, 1240, 470, 330, 16, 6); shape(ctx, '#2A3448', null); circ(ctx, 1560, 590, 12, C.groen, null); ctx.restore();
    tag(ctx, 'OOK OP PAPIER', 1405, 780, C.goud, pa, 'center', 32); },

  // ---------- Slot ----------
  s12(ctx, t, q) { bg(ctx, 'schema'); const kies = q.on('Kies', 1, 0.5), kl = q.on('open', 1, 0.5), eb = q.on('eerste', 1, 0.5), su = q.on('Succes', 1, 0.4), kk = clamp((t - q.at('blok')) / 0.5, 0, 1);
    persoon(ctx, 'noor', 280, 860, 560, { kijk: 1, uit: su > 0.5 ? 'lacht' : 'neutraal', pose: kies > 0.5 ? 'wijs' : 'staan', t });
    b00Blokken(ctx, 500, 130, 330, 170, 20, t, q, { px: 28, per: (i) => i === 1 ? { ring: kl, dots: 3, gl: 0 } : i === 0 ? { dots: 3 } : { dicht: true, dots: 0 } });
    b00Muis(ctx, 1090 + (1 - kies) * 200, 185 + (1 - kies) * 200, kies, clamp(1 - Math.abs(kl - 0.5) * 2, 0, 1) * kl);
    b00Kaart(ctx, 560, 490, 800, 150, C.goud, eb, 4); ctx.save(); ctx.globalAlpha *= eb; metaText(ctx, 'BOUWSTEEN 2.1 · DE DIERLIJKE CEL', 600, 550, C.text, 'left', 28);
    for (let i = 0; i < 3; i++) circ(ctx, 620 + i * 60, 600, 16, i === 0 ? C.goud : rgba(C.text2, 0.5), null); ctx.restore();
    tag(ctx, 'BEGIN BIJ EEN BLOK DAT OPEN STAAT', 1190, 760, C.goud, kl, 'center', 34); }
});
