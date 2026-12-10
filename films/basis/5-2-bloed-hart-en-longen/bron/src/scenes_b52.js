// Basis biologie 5.2 · Bloed, hart en longen — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema; Macro alleen op de heuvel (s01, s18) en in de klas (s03); Micro alleen in zoomcirkels (bloed, haarvat, longblaasje, ader onder de huid).
// Cast: de leerling (noor), de docent (visser) bij het bord, figuranten yasmin en bilal in het raadsel; geen namen.
// Kleurtaal blok 5: rood = bloed met veel zuurstof, donkerrood = weinig zuurstof (nooit blauw), teal = zuurstof, grijs = koolstofdioxide, oker = voedingsstoffen, goud = focus.
// Rode draad: één gemarkeerde rode bloedcel (gouden ring). Hij blijft rood tot ná 'Antwoord c' (s09): vraag 1 mag niet in beeld voorgezegd worden.

// Lichaam (s04–s07, s10): leerling 1,65 m = 780 px (1 cm = 4,7 px): hart 12 cm ± 57 px; lichaamOrganen volgt de echte maten.
const B52_LIJF = { cx: 600, yb: 878, h: 780 };
const B52_ST = { spijs: 0.15, adem: 0.35, bloed: 1, uitsch: 0.15, zenuw: 0.15, hormoon: 0.15 };
function B52_lijf(ctx, t, o = {}) { return lichaamOrganen(ctx, B52_LIJF.cx, B52_LIJF.yb, B52_LIJF.h, Object.assign({ t, hoofd: 'dicht', stelsels: B52_ST, outfit: { top: '#5BA4C9', broek: '#2A2F3E' } }, o)); }
// punt in het bovenbeen (rechterbeen = links in beeld), ader in dat been, en het hart
function B52_dij(A) { return [B52_LIJF.cx - 0.42 * A.HH, B52_LIJF.yb - B52_LIJF.h + 4.6 * A.HH]; }
// fietser op de heuvel: leerling 1,65 m = 520 px (1 cm = 3,15 px), fiets ± 1,8 m lang ± 570 px
const B52_FIETS = { x: 860, h: 520, helling: 0.12 };
function B52_heuvelScene(ctx, t, o = {}) { const { hijg = 0, bonk = 0, snel = 1 } = o; const gy = b52Heuvel(ctx, { x: t * 140 * snel, x0: B52_FIETS.x, y0: 800, helling: B52_FIETS.helling });
  const R = b52Fietser(ctx, 'noor', B52_FIETS.x, gy(B52_FIETS.x) + 4, B52_FIETS.h, { t, cad: 0.75 * snel, helling: B52_FIETS.helling, leun: 0.62, uit: hijg > 0.5 ? 'verbaasd' : 'neutraal' });
  const hd = R.hoofd; if (hd && hijg > 0.01) { const per = 0.9 / snel; for (let k = 0; k < 3; k++) { const u = ((t + k * per / 3) % per) / per; B52_laag(ctx, hijg, () => b52Adem(ctx, hd.x + hd.r * 0.9, hd.y + hd.r * 0.45, u, 1.1)); } }
  if (hd && bonk > 0.01) { const kl = Math.pow(Math.max(0, Math.sin(t * 6.283 / (0.5 / snel))), 6); B52_ring(ctx, hd.x + hd.r * 0.15, hd.y + hd.r * 1.55, 14 + 16 * kl, bonk * (0.5 + 0.5 * kl)); }
  return R; }

Object.assign(SCENES, {
  title(ctx, t) { hartSchema(ctx, 1460, 500, 0.9, { t, klop: true, pijlen: ramp(t, 0.5, 1) }); },

  // ---------- Cold open (Macro: heuvel; schaal zie B52_FIETS) ----------
  s01(ctx, t, q) {
    B52_heuvelScene(ctx, t, { hijg: q.on('hijgen', 1, 0.4), bonk: q.on('bonkt', 1, 0.4) });
    const Wz = q.on('Waarom', 1, 0.5);
    B52_laag(ctx, Wz, () => { B52_kaart(ctx, 1080, 90, 740, 190, 1, C.goud); text(ctx, 'Waarom werken je longen', 1450, 170, fTitel(50), C.text, 'center'); text(ctx, 'en je hart mee?', 1450, 236, fTitel(50), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // klas: docent 1,70 m = 620 px (1 cm = 3,65 px); bord 3 m niet volledig in beeld; pols-icoon op het bord is een tekening (niet op schaal)
  // klas: docent 1,70 m = 620 px (1 cm = 3,65 px), leerling 1,65 m = 560 px; de docent voelt haar eigen pols, de leerling doet het vanaf 'Elke' na
  s03(ctx, t, q) { bg(ctx, 'schema');
    b52Bord(ctx, 90, 110, 880, 520);
    const kl = Math.pow(Math.max(0, Math.sin(t * 6.283 / 0.85)), 6), Tk = q.on('tik', 1, 0.4), Ze = q.on('zeventig', 1, 0.4);
    text(ctx, 'Hartslag', 530, 230, fTitel(64), C.text, 'center'); metaText(ctx, 'TWEE VINGERS OP JE POLS', 530, 290, C.text2, 'center', 24);
    B52_laag(ctx, Ze, () => { metaText(ctx, 'IN RUST · ONGEVEER', 530, 400, C.text2, 'center', 26); b52Teller(ctx, 330, 500, 70, 1, kl); });
    const Pv = b52PolsVoelen(ctx, 'visser', 1220, 870, 620, { kijk: 1, u: ramp(t, 0.2, 0.8), t, uit: t < q.at('Elke') ? 'praat' : 'blij' });
    const Pn = b52PolsVoelen(ctx, 'noor', 1640, 870, 560, { kijk: -1, u: ramp(t, q.at('Elke'), 0.8), t, uit: Ze > 0.5 ? 'blij' : 'neutraal' });
    for (const [Pp, A] of [[Pv, Tk], [Pn, Tk * ramp(t, q.at('Elke') + 0.8, 0.3)]]) B52_laag(ctx, A, () => { const u = (t % 0.85) / 0.85; ctx.save(); ctx.globalAlpha *= (1 - u) * (0.4 + 0.6 * kl + 0.3); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(Pp.x, Pp.y, 14 + 30 * u, 0, 6.283); ctx.stroke(); ctx.restore(); });
    B52_spreek(ctx, 930, 70, 660, 100, 'Leg twee vingers op je pols.', 1180, 250, 1 - ramp(t, q.at('Elke') + 0.4, 0.4), 38);
  },


  // lichaam (B52_LIJF); rechts een eenvoudig hart-icoon met twee pijlen (het hart zelf wordt pas in H2 uitgelegd)
  // lichaam (B52_LIJF); pijlen met labels langs de bloedvaten naar en uit het been (het hart zelf wordt pas in H2 uitgelegd)
  s04(ctx, t, q) { bg(ctx, 'schema');
    const Sl = B52_fase(t, q.at('slagaders') - 0.2, q.at('Bloed', 2)), Ad = q.on('aders', 2, 0.4);
    const A = B52_lijf(ctx, t, { licht: Ad > 0.5 ? 'aders' : Sl > 0.5 ? 'slagaders' : null, dimRest: Sl + Ad > 0.3 ? 0.4 : 1 }); const HH = A.HH, top = B52_LIJF.yb - B52_LIJF.h;
    const S1 = q.on('slagaders', 1, 0.5), A1 = q.on('aders', 2, 0.5);
    // slagader: van het hart omlaag langs het been (in beeld rechts van het lichaam), ader: omhoog naar het hart (in beeld links)
    pijl(ctx, B52_LIJF.cx + 1.75 * HH, top + 2.6 * HH, B52_LIJF.cx + 1.75 * HH, top + 5.6 * HH, B5.rood, S1, 10, 30);
    naamBij(ctx, 'slagader', 'van het hart af', B52_LIJF.cx + 2.0 * HH, top + 4.1 * HH, S1, 'left', B5.roodL);
    pijl(ctx, B52_LIJF.cx - 1.75 * HH, top + 5.6 * HH, B52_LIJF.cx - 1.75 * HH, top + 2.6 * HH, B5.donker, A1, 10, 30);
    naamBij(ctx, 'ader', 'naar het hart toe', B52_LIJF.cx - 2.0 * HH, top + 4.1 * HH, A1, 'right', B5.donkerL);
  },


  // zoomcirkel in het bloed uit het bovenbeen: rode bloedcel ± 7,5 µm (vergroot), plasma met voedingsstoffen (oker) en afval (grijs)
  s05(ctx, t, q) { bg(ctx, 'schema');
    const A = B52_lijf(ctx, t, { licht: 'slagaders', dimRest: 0.4 }); const [sx, sy] = B52_dij(A);
    const cx = 1240, cy = 430, r = 330, Z = ramp(t, 0.1, 0.5), Pl = q.on('plasma', 1, 0.5), Vo = q.on('voedingsstoffen', 1, 0.5), Af = q.on('afval', 1, 0.5);
    let ank = null;
    zoomCircle(ctx, cx, cy, r, sx, sy, 'BLOED · VERGROOT', Z, () => { ank = rodeBloedcellen(ctx, cx, cy, r, { n: 9, zuurstof: 1, voeding: Vo, afval: Af, plasma: true, t }); });
    if (ank) { const Vg = q.on('Volg', 1, 0.4) * Z; B52_laag(ctx, Vg, () => B52_cel(ctx, ank.cel[0], ank.cel[1], r * 0.12, B5.rood, 0.4, 1, 0.92)); B52_ring(ctx, ank.cel[0], ank.cel[1], r * 0.16, Vg); }
    naamBij(ctx, 'rode bloedcel', 'vervoert zuurstof', cx + r + 20, cy - 150, q.on('Rode', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'bloedplasma', '', cx + r + 20, cy + 40, Pl * Z, 'left', B5.plasma);
    tag(ctx, 'voedingsstoffen', cx + r + 150, cy + 130, C.oker, Vo * Z, 'center', 26); tag(ctx, 'afval', cx + r + 90, cy + 200, B5.co2, Af * Z, 'center', 26);
    B52_maat(ctx, 'rode bloedcel ± 7,5 µm', cx, cy + r + 80, Z, 'center', 24);
  },

  // zoomcirkel in de beenspier: haarvat ± 8 µm, rode bloedcellen één voor één; de gemarkeerde cel blijft rood (geen kleurwissel vóór vraag 1)
  s06(ctx, t, q) { bg(ctx, 'schema');
    const A = B52_lijf(ctx, t, { licht: 'slagaders', dimRest: 0.4 }); const [sx, sy] = B52_dij(A);
    const cx = 1240, cy = 430, r = 330, Z = ramp(t, 0.1, 0.5), Zu = q.on('Zuurstof', 1, 0.5), Ko = q.on('Koolstof', 1, 0.5);
    let ank = null;
    zoomCircle(ctx, cx, cy, r, sx, sy, 'BEENSPIER · VERGROOT', Z, () => { ank = b52Haarvat(ctx, cx, cy, r, { t, uit: Zu, inn: Ko, volg: ((t * 0.07) + 0.15) % 1 }); });
    naamBij(ctx, 'haarvat', 'dun bloedvat', cx + r + 40, cy + 10, q.on('haarvaten', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'spiercellen', '', cx + r + 20, cy - 220, q.on('spiercellen', 1, 0.4) * Z, 'left', B52.vezelR);
    tag(ctx, 'één voor één', cx, cy - r - 30, C.goud, q.on('één', 1, 0.4) * Z * (1 - ramp(t, q.at('Zuurstof'), 0.4)), 'center', 28);
    tag(ctx, 'zuurstof', cx + r + 20, cy + 150, C.teal, Zu * Z, 'left', 26); tag(ctx, 'koolstofdioxide', cx + r + 20, cy + 215, B5.co2, Ko * Z, 'left', 26);
    B52_maat(ctx, 'haarvat ± 8 µm · rode bloedcel ± 7,5 µm', cx, cy + r + 80, Z, 'center', 24);
  },

  // de cel (alleen de gouden ring, geen bloedkleur) gaat door een ader terug omhoog; vanaf 'pols' alleen de pols in close-up: niets roods in beeld
  s07(ctx, t, q) { bg(ctx, 'schema');
    const Po = q.on('pols', 1, 0.6);
    B52_laag(ctx, 1 - Po, () => { const A = B52_lijf(ctx, t, { licht: 'aders', dimRest: 0.4 }); const d = B52_dij(A), HH = A.HH;
      const pad = [d, [B52_LIJF.cx - 0.3 * HH, B52_LIJF.yb - B52_LIJF.h + 3.7 * HH], [B52_LIJF.cx - 0.12 * HH, B52_LIJF.yb - B52_LIJF.h + 2.9 * HH], A.hart];
      const p = B52_langs(pad, ramp(t, q.at('ader'), Math.max(0.5, q.at('hart') - q.at('ader') + 0.4))); B52_ring(ctx, p[0], p[1], 16, 1);
      naamBij(ctx, 'ader', 'naar het hart toe', B52_LIJF.cx + 2.4 * HH, B52_LIJF.yb - B52_LIJF.h + 4.2 * HH, q.on('ader', 1, 0.4), 'left', B5.donkerL); });
    B52_laag(ctx, Po, () => { b52Pols(ctx, 420, 460, 1.25, { aders: 1 }); });
  },

  // antwoord c: zoomcirkel door de huid; het bloed in de ader is donkerrood; nu wordt ook de gevolgde cel donkerrood
  s09(ctx, t, q) { bg(ctx, 'schema'); B52_antw(ctx, 'antwoord c: donkerrood');
    const P = b52Pols(ctx, 60, 560, 0.85, { aders: 1 });
    const cx = 1360, cy = 470, r = 300, Z = ramp(t, 0.3, 0.6);
    let ank = null;
    zoomCircle(ctx, cx, cy, r, P.ader[0], P.ader[1], 'ONDER DE HUID · VERGROOT', Z, () => { ank = b52AderDoorHuid(ctx, cx, cy, r, { t }); });
    if (ank) { const xx = cx + r * 0.25, yy = ank.ader[1]; B52_cel(ctx, xx, yy, r * 0.12, B5.donker, 0.3, Z, 0.9); B52_ring(ctx, xx, yy, r * 0.16, Z * q.on('donkerrood', 1, 0.4)); }
    naamBij(ctx, 'huid', '', cx + r + 30, cy - r * 0.62, Z, 'left');
    naamBij(ctx, 'ader', 'donkerrood', cx + r + 40, cy + r * 0.12, q.on('donkerrood', 1, 0.4) * Z, 'left', B5.donkerL);
    tag(ctx, 'nooit blauw', cx, cy - r - 40, C.goud, q.on('nooit', 1, 0.4) * Z, 'center', 32);
    tag(ctx, 'lijkt blauw door de huid', 420, 330, B52.ader, q.on('huid', 1, 0.4), 'center', 28);
  },

  // ---------- H2 ----------
  // links het lichaam met het hart (12 cm = 57 px bij 1 cm = 4,7 px) en een vuist op dezelfde schaal; rechts het hart in doorsnede (schema, vergroot)
  s10(ctx, t, q) { bg(ctx, 'schema');
    const Sp = q.on('spier', 1, 0.4), Mi = q.on('midden', 1, 0.4), Pu = q.on('punt', 1, 0.4);
    const A = lichaamOrganen(ctx, 420, B52_LIJF.yb, B52_LIJF.h, { t, hoofd: 'dicht', stelsels: B52_ST, licht: 'hart', dimRest: lerp(1, 0.35, Sp), outfit: { top: '#5BA4C9', broek: '#2A2F3E' } });
    // middellijn (borstbeen)
    B52_laag(ctx, Mi, () => { ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = rgba(C.goud, 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(420, A.hart[1] - 1.2 * A.HH); ctx.lineTo(420, A.hart[1] + 1.1 * A.HH); ctx.stroke(); ctx.restore();});
    naamBij(ctx, 'hart', '', A.hart[0] + 0.5 * A.HH, A.hart[1] - 0.25 * A.HH, Sp, 'left');
    B52_laag(ctx, Pu, () => circ(ctx, A.hart[0] + 0.28 * A.HH, A.hart[1] + 0.3 * A.HH, 8, C.goud)); naamBij(ctx, 'punt', 'iets naar links', A.hart[0] + 0.5 * A.HH, A.hart[1] + 0.55 * A.HH, Pu, 'left', C.goud);
    // vuist op dezelfde schaal (± 10 cm breed)
    const Vu = q.on('vuist', 1, 0.4); b52Vuist(ctx, 420 + 2.3 * A.HH, A.hart[1] - 1.1 * A.HH, 0.55, { a: Vu }); naamBij(ctx, 'vuist', '', 420 + 2.3 * A.HH + 50, A.hart[1] - 1.15 * A.HH, Vu, 'left'); B52_maat(ctx, '± 12 cm', 420 + 2.3 * A.HH + 50, A.hart[1] - 1.15 * A.HH + 34, Vu, 'left', 26);
    // hart in doorsnede; de gevolgde (donkerrode) cel komt via de ader de rechterhelft in
    const hx = 1360, hy = 430, s = 0.9, Re = q.on('rechterhelft', 1, 0.4);
    const H2 = hartSchema(ctx, hx, hy, s, { t, klop: true, pijlen: 0.6, licht: Re > 0.5 && t < q.at('spier') ? 'rechts' : null });
    const u = ramp(t, 0.3, Math.max(0.6, q.at('hart') - 0.3)), p = B52_langs([[H2.aderR[0] - 60, H2.aderR[1]], H2.aderR, H2.rechts], u);
    B52_cel(ctx, p[0], p[1], 16, B5.donker, 0.2, 1, 0.9); B52_ring(ctx, p[0], p[1], 22, 1);
    naamBij(ctx, 'rechterhelft', 'rechts in het lichaam', H2.rechts[0] - 40, hy + 320 * s, Re, 'center');
    // klein vooraanzicht-icoon: de rechterhelft van de persoon staat links in beeld
    B52_laag(ctx, Re, () => { const ic = lichaamOrganen(ctx, H2.rechts[0] - 300, hy + 400 * s, 170, { uit: 'leeg', beweeg: false }); circ(ctx, ic.hart[0] - 4, ic.hart[1], 6, B5.donker); });
  },

  // bloedbaan: van de rechterhelft door de longslagader (donkerrood) naar de longen
  s11(ctx, t, q) { bg(ctx, 'schema');
    const Sl = q.on('slagader', 1, 0.4);
    const B = bloedbaan(ctx, 560, 30, 820, 840, { t, licht: Sl > 0.5 ? 'longslagader' : 'rechts', dimRest: 0.45, pijlen: 1 });
    const u = ramp(t, 0.3, Math.max(1, q.at('Deze') - 0.5)), p = B52_langs([B.rechts, B.longslagader, B.haarvatLong], u);
    B52_cel(ctx, p[0], p[1], 14, B5.donker, 0.2, 1, 0.9); B52_ring(ctx, p[0], p[1], 20, 1);
    naamBij(ctx, 'rechterhelft', '', B.rechts[0] - 210, B.rechts[1] + 10, 1 - Sl, 'center');
    naamBij(ctx, 'longen', '', B.long[0], B.long[1] - 230, q.on('longen', 1, 0.4), 'center');
    naamBij(ctx, 'slagader', 'van het hart af', B.longslagader[0] - 330, B.longslagader[1] + 10, Sl, 'left', B5.donkerL);
    tag(ctx, 'weinig zuurstof', B.longslagader[0] - 200, B.longslagader[1] + 110, B5.donker, q.on('weinig', 1, 0.4), 'center', 28);
  },

  // longen in de borst (schema) + zoomcirkel longblaasje ± 0,25 mm (haarvat vergroot getekend)
  // lichaam met de longen oplichtend + zoomcirkel longblaasje ± 0,25 mm (haarvat vergroot getekend); de gevolgde cel wordt hier rood
  s12(ctx, t, q) { bg(ctx, 'schema');
    const A = B52_lijf(ctx, t, { licht: 'longen', dimRest: 0.4, stelsels: Object.assign({}, B52_ST, { adem: 1 }) });
    const cx = 1240, cy = 430, r = 330, Z = q.on('blaasjes', 1, 0.5), G = q.on('Zuurstof', 1, 0.5);
    let L = null;
    zoomCircle(ctx, cx, cy, r, A.longR[0], A.longR[1], 'LONGBLAASJES · VERGROOT', Z, () => { L = longblaasje(ctx, cx, cy, r, { t, gassen: G, zoom: 'trosje' }); });
    if (L) { const u = ramp(t, q.at('Zuurstof') - 0.5, 4), p = B52_langs([[-0.78, 0.6], [-0.7, 0.51], [-0.5, 0.05], [-0.31, -0.18], [-0.1, -0.1], [0.04, 0.135], [0.25, 0.02], [0.44, -0.005], [0.6, 0.2], [0.665, 0.435], [0.8, 0.55]].map(([a, b]) => [cx + a * r, cy + b * r]), u); B52_cel(ctx, p[0], p[1], 16, _b5mixHex(B5.donker, B5.rood, u), 0.2, Z, 0.9); B52_ring(ctx, p[0], p[1], 23, Z); }
    naamBij(ctx, 'longblaasje', '', cx + r + 20, cy - 130, q.on('longblaasjes', 1, 0.4) * Z, 'left'); B52_maat(ctx, '± 0,25 mm', cx + r + 20, cy - 96, q.on('longblaasjes', 1, 0.4) * Z, 'left', 26);
    naamBij(ctx, 'haarvat', 'vergroot', cx + r + 20, cy - 10, q.on('haarvaten', 1, 0.4) * Z, 'left');
    tag(ctx, 'zuurstof erin', cx + r + 20, cy + 110, C.teal, G, 'left', 26); tag(ctx, 'koolstofdioxide eruit', cx + r + 20, cy + 175, B5.co2, q.on('Koolstof', 1, 0.4), 'left', 24);
  },


  // inademen: het middenrif trekt samen en wordt platter; label ≥ 5 s (blijft ook in s14 staan)
  s13(ctx, t, q) { bg(ctx, 'schema');
    const Sp = q.on('spier', 1, 0.4), cyc = 0.5 - 0.5 * Math.cos(t * 6.283 / 3.2);
    const L = longenSchema(ctx, 960, 420, 1.1, { t, inadem: cyc, lucht: 1, licht: Sp > 0.5 ? 'middenrif' : null });
    naamBij(ctx, 'middenrif', 'spier onder je longen', L.middenrif[0] + 420, L.middenrif[1] + 20, Sp, 'left', C.goud);
    B52_laag(ctx, Sp, () => { pijl(ctx, L.middenrif[0] - 220, L.middenrif[1] - 40, L.middenrif[0] - 220, L.middenrif[1] + 40 * cyc + 20, C.goud, 1, 5, 16); pijl(ctx, L.middenrif[0] + 220, L.middenrif[1] - 40, L.middenrif[0] + 220, L.middenrif[1] + 40 * cyc + 20, C.goud, 1, 5, 16); });
    lichaamOrganen(ctx, 260, 860, 420, { t, hoofd: 'dicht', licht: 'longen', dimRest: 0.35, stelsels: Object.assign({}, B52_ST, { adem: 1 }) });
    tag(ctx, 'niet zelf', 960, 90, C.koraal, B52_fase(t, q.at('niet'), q.at('Een') + 0.3), 'center', 30);
  },

  // vraag 2: alleen het longblaasje in rust (geen stipjes, geen pijlen); links de longen klein met het label middenrif
  // vraag 2: lichaam met de longen, zoomcirkel longblaasje in rust (geen stipjes, geen pijlen, geen gemarkeerde cel)
  s14(ctx, t, q) { bg(ctx, 'schema');
    const A = B52_lijf(ctx, t, { licht: 'longen', dimRest: 0.4, stelsels: Object.assign({}, B52_ST, { adem: 1 }) });
    const cx = 1240, cy = 430, r = 330;
    zoomCircle(ctx, cx, cy, r, A.longR[0], A.longR[1], 'LONGBLAASJES · VERGROOT', 1, () => { longblaasje(ctx, cx, cy, r, { t, gassen: 0, zoom: 'trosje' }); });
  },


  // antwoord b: inademlucht en uitademlucht, per 100 deeltjes (ongeveer): 21 zuurstof / 0 koolstofdioxide tegen 16 / 4
  s16(ctx, t, q) { bg(ctx, 'schema'); B52_antw(ctx, 'antwoord b: nog veel zuurstof, meer koolstofdioxide');
    const In = ramp(t, 0.2, 0.5), Ui = q.on('Uitgeademde', 1, 0.5);
    b52Wolk(ctx, 560, 500, 320, 220, 21, 0, { a: In, t, rest: 79 }); b52Wolk(ctx, 1360, 500, 320, 220, 16, 4, { a: Ui, t, rest: 80 });
    naamBij(ctx, 'inademen', '', 560, 790, In, 'center'); naamBij(ctx, 'uitademen', '', 1360, 790, Ui, 'center');
    tag(ctx, 'nog veel zuurstof', 1360, 215, C.teal, q.on('veel', 1, 0.4), 'center', 28);
    tag(ctx, 'meer koolstofdioxide', 1360, 275, B5.co2, q.on('meer', 1, 0.4), 'center', 28);
    pijl(ctx, 930, 500, 1000, 500, C.line, Ui, 4, 16);
    metaText(ctx, 'per 100 deeltjes lucht · ongeveer', 960, 850, C.text2, 'center', 22);
    // legenda
    B52_laag(ctx, In, () => { circ(ctx, 1560, 160, 10, C.teal); text(ctx, 'zuurstof', 1580, 170, fTekst(26, 600), C.text, 'left'); circ(ctx, 1560, 205, 10, B5.co2); text(ctx, 'koolstofdioxide', 1580, 215, fTekst(26, 600), C.text, 'left'); });
  },

  // bloedbaan: van de longen via de longader naar de linkerhelft en via de slagader naar het lichaam (de cel is nu rood)
  s17(ctx, t, q) { bg(ctx, 'schema');
    const Li = q.on('linkerhelft', 1, 0.4), Lc = q.on('lichaam', 1, 0.4);
    const B = bloedbaan(ctx, 560, 30, 820, 840, { t, licht: Lc > 0.5 ? 'aorta' : 'links', dimRest: 0.45, pijlen: 1 });
    const u = ramp(t, 0.2, Math.max(1.5, q.at('lichaam') + 0.8)), p = B52_langs([B.haarvatLong, B.longader, B.links, B.aorta, B.haarvatLichaam], u);
    B52_cel(ctx, p[0], p[1], 14, B5.rood, 0.2, 1, 0.9); B52_ring(ctx, p[0], p[1], 20, 1);
    naamBij(ctx, 'linkerhelft', 'links in het lichaam', B.links[0] + 260, B.links[1] + 10, Li, 'center');
    naamBij(ctx, 'naar je lichaam', '', B.lichaam[0], B.lichaam[1] + 150, Lc, 'center');
  },

  // ---------- Terug op de heuvel (Macro + inzet Schema: hartslag 70 → 150, bloed sneller rond) ----------
  s18(ctx, t, q) {
    const Hs = q.on('hart', 1, 0.5); const snel = 1 + 0.6 * ramp(t, q.at('sneller'), 1.5);
    B52_heuvelScene(ctx, t, { hijg: q.on('adem', 1, 0.4), bonk: Hs, snel });
    paneel(ctx, 1130, 50, 730, 440, '', 1);
    bloedbaan(ctx, 1150, 70, 330, 400, { t, snel: 1 + 1.5 * Hs, pijlen: 0.6 });
    const n = Math.round(lerp(70, 150, ramp(t, q.at('hart'), Math.max(0.8, q.at('honderdvijftig') - q.at('hart') + 0.2))));
    b52Teller(ctx, 1500, 240, n, 1, Math.pow(Math.max(0, Math.sin(t * 6.283 / (60 / n))), 6), '');
    metaText(ctx, 'PER MINUUT', 1555, 300, C.text2, 'left', 22);
    tag(ctx, 'meer zuurstof nodig', 1660, 410, C.teal, q.on('zuurstof', 1, 0.4), 'center', 26);
  },

  // ---------- Samenvatting: de hele lus met vijf labels ----------
  s19(ctx, t, q) { bg(ctx, 'schema');
    const B = bloedbaan(ctx, 520, 30, 880, 840, { t, pijlen: 1 });
    const Rb = q.on('Rode', 1, 0.4), Lb = q.on('longblaasjes', 1, 0.4), Re = q.on('rechts', 1, 0.4), Lk = q.on('links', 1, 0.4), Sl = q.on('Slagaders', 1, 0.4), Ad = q.on('erheen', 1, 0.4), Hv = q.on('haarvaten', 1, 0.4);
    const u = (t * 0.06) % 1, p = B52_langs([B.haarvatLichaam, B.holleAder, B.rechts, B.longslagader, B.haarvatLong, B.longader, B.links, B.aorta, B.haarvatLichaam], u);
    B52_ring(ctx, p[0], p[1], 20, Rb); tag(ctx, 'rode bloedcel', p[0] + 40, p[1] - 30, C.goud, Rb * (1 - ramp(t, q.at('longblaasjes') + 2, 0.5)), 'left', 26);
    naamBij(ctx, 'longblaasjes', 'zuurstof erin', B.long[0] + 250, B.long[1] - 120, Lb, 'left', C.teal);
    naamBij(ctx, 'rechts', 'naar de longen', B.rechts[0] - 330, B.rechts[1] - 30, Re, 'center', B5.donkerL);
    naamBij(ctx, 'links', 'naar het lichaam', B.links[0] + 330, B.links[1] - 30, Lk, 'center', B5.roodL);
    naamBij(ctx, 'slagader', 'van het hart af', B.aorta[0] + 150, B.aorta[1] + 40, Sl, 'left');
    naamBij(ctx, 'ader', 'naar het hart toe', B.holleAder[0] - 380, B.holleAder[1] + 40, Ad, 'left');
    naamBij(ctx, 'haarvat', 'stoffen uitwisselen', B.haarvatLichaam[0] - 100, B.haarvatLichaam[1] + 130, Hv, 'center');
  },

  // ---------- Raadsel (één kaart, geen vergelijkingsbeeld, geen rode bloedcellen, geen getallen buiten wat de stem zegt) ----------
  s20(ctx, t, q) { bg(ctx, 'schema');
    const An = q.on('Andes', 1, 0.5), Nl = q.on('Nederland', 1, 0.5);
    b52Andes(ctx, 120, 90, 1060, 600, { a: 1, t });
    B52_laag(ctx, 1, () => { persoon(ctx, 'yasmin', 330, 660, 300, { pose: 'staan', kijk: 1, uit: 'neutraal', t }); persoon(ctx, 'bilal', 460, 660, 320, { pose: 'staan', kijk: 1, uit: 'blij', t }); });
    naamBij(ctx, 'Andes', 'Zuid-Amerika', 150, 150, An, 'left');
    b52Polder(ctx, 1260, 200, 520, 320, { a: Nl }); naamBij(ctx, 'Nederland', '', 1520, 170, Nl, 'center');
    B52_kaart(ctx, 120, 720, 1660, 150, 1, C.goud); metaText(ctx, 'RAADSEL', 160, 770, C.goud, 'left', 30);
    text(ctx, 'Waarom is het handig om daar meer rode bloedcellen te hebben?', 160, 838, fTekst(40, 600), C.text, 'left');
  },
});
