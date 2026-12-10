// Basis biologie 4.3 Voeding en vertering — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema voor de kantine, het lichaam en de samenvatting; Micro (B43_micro, zonder korrel) binnen zoomcirkels en
// als de darmwand het hele beeld vult. Cast: de leerling = Noor (outfit school), de docent = Visser (outfit practicum),
// raadsel: figuranten Henk en Erik; nooit een naam in beeld.
// Schaal: Noor 1,65 m = 560 px in de kantine (broodje 12 cm = 41 px); in het lichaam 1,65 m = 700 px (maag ± vuist).
const B43_N = { x: 520, voet: 860, h: 720 }; // vaste plek van Noor in H2 (lichaam)
let B43_hand = null;
const B43_a = (ctx, a, fn) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); };
function B43_vraag(ctx, q, w = 'denk') { B43_a(ctx, q.on(w, 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 960, 150, C.goud, 'center', 30)); }
function B43_klok(ctx, x, y, frac, tekst, a = 1) { if (a <= 0.01) return; klokje(ctx, x, y, 46, frac, a); B43_a(ctx, a, () => metaText(ctx, tekst, x, y + 90, C.goud, 'center', 28)); }

Object.assign(SCENES, {
  title(ctx, t) { ctx.save(); ctx.beginPath(); ctx.arc(1480, 680, 250, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.clip();
    const u = clamp((t % 6) / 6, 0, 1), k = ease(clamp((u - 0.35) / 0.2, 0, 1));
    B43_zetmeel(ctx, 1310, 740, 8, 22, { cuts: [1, 3, 5], sep: k, ph: t * 0.4 });
    B43_enzym(ctx, lerp(1300, 1520, ease(u / 0.4)), 610, 60, { knip: k > 0 && k < 1 ? 1 : 0, rot: 0.6 }); ctx.restore(); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema'); B43_kantine(ctx);
    const nx = 760, voet = 875, h = 700, hap = q.on('hap', 1, 0.4), kauw = t > q.at('Kauw') && t < q.at('zoet') + 0.5;
    // hap: de hand brengt het broodje naar de mond (vrije armhoek), daarna zakt de arm half
    const th = q.at('hap'), k = ramp(t, th - 0.7, 0.45) * (1 - 0.55 * ramp(t, th + 0.45, 0.5)), A = [0.15, 2 * Math.PI - 3.05];
    POSES.b43hap = { R: [lerp(0.55, A[0], k), lerp(1.55, A[1], k)], L: [0.14, 0.06] };
    const r = persoon(ctx, 'noor', nx, voet, h, { t, outfit: 'sport', uit: t > q.at('zoet') - 0.2 ? 'verbaasd' : 'neutraal', pose: 'b43hap', kijk: 1,
      hold: (c, x, y) => { B43_hand = [x, y]; } });
    if (B43_hand) { const hE = h * 0.97, mx = nx + 30, my = voet - hE + 0.98 * hE / 6.1 + 10, kk = ramp(t, th - 0.5, 0.35) * (1 - ramp(t, th + 0.45, 0.5)); // broodje tegen de mond bij de hap
      B43_broodje(ctx, lerp(B43_hand[0] + 20 * (1 - k), mx, kk), lerp(B43_hand[1] - 4, my, kk), 49, { hap }); B43_hand = null; }
    const hd = r.hoofd || { x: nx, y: voet - h * 0.9, r: 40 };
    if (kauw) { const k = 0.5 + 0.5 * Math.sin(t * 9); ctx.save(); ctx.strokeStyle = rgba('#8A5A3C', 0.7); ctx.lineWidth = 2.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(hd.x + s * hd.r * 0.62, hd.y + hd.r * 0.42, 5 + 3 * k, s > 0 ? -0.9 : Math.PI - 0.9, s > 0 ? 0.9 : Math.PI + 0.9); ctx.stroke(); } ctx.restore(); }
    const Kl = q.on('Kauw', 1, 0.4), fr = clamp((t - q.at('Kauw')) / (q.at('zoet') - q.at('Kauw')), 0, 1);
    B43_klok(ctx, 1080, 230, fr, fr >= 1 ? '1 MIN' : Math.round(fr * 60) + ' S', Kl);
    B43_a(ctx, Kl, () => metaText(ctx, 'NIET SLIKKEN', 1080, 120, C.text2, 'center', 22));
    const Z = q.on('zoet', 1, 0.4); wolk(ctx, hd.x + 70, hd.y - 230, 220, 110, 'ZOET?', Z, '#F2F2EE', 36);
    const P = q.on('Waar', 1, 0.5); B43_kaart(ctx, 1240, 170, 600, 'RAADSEL VAN DE HAP', ['Waar komt die', 'zoete smaak vandaan?'], P); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); B43_broodje(ctx, 300, 520, 250, { hap: 1 }); metaText(ctx, 'BROODJE KAAS · ± 12 CM', 300, 640, C.grain, 'center', 24);
    const Zb = q.on('brood', 1, 0.5), Zk = q.on('kaas', 1, 0.5);
    // cirkels zo dat de zoomlijnen van de kaas onder de broodcirkel langs lopen
    zoomCircle(ctx, 760, 250, 180, 300, 470, '', Zb, () => { B43_micro(ctx); B43_zetmeel(ctx, 625, 200, 9, 17, { ph: t * 0.5, golf: 0.5 });
      B43_zetmeel(ctx, 610, 270, 9, 17, { ph: 1 + t * 0.4 }); B43_zetmeel(ctx, 640, 335, 7, 17, { ph: 2 + t * 0.4 }); });
    B43_a(ctx, q.on('zetmeel', 1, 0.5), () => naamBij(ctx, 'zetmeel', q.on('ketting', 1, 0.5) > 0.5 ? 'ketting van suikers' : '', 958, 240, 1, 'left'));
    B43_a(ctx, Zb, () => metaText(ctx, 'BROOD', 565, 160, C.grain, 'right', 26));
    zoomCircle(ctx, 1480, 590, 230, 330, 530, '', Zk, () => { B43_micro(ctx);
      const V = q.on('vet', 1, 0.5); [[1370, 480], [1440, 530], [1340, 550], [1410, 460]].forEach((p, i) => B43_vet(ctx, p[0] + Math.sin(t + i) * 4, p[1], 22, V));
      B43_a(ctx, V, () => naamBij(ctx, 'vet', '', 1500, 500, 1, 'left'));
      const Ew = q.on('eiwit', 1, 0.5); B43_eiwit(ctx, 1340, 660, 10, 14, { a: Ew, ph: t * 0.6 }); B43_a(ctx, Ew, () => naamBij(ctx, 'eiwit', '', 1480, 750, 1, 'center')); });
    B43_a(ctx, Zk, () => metaText(ctx, 'KAAS', 1480, 860, C.grain, 'center', 26));
    B43_a(ctx, q.on('grote', 1, 0.5), () => metaText(ctx, 'GROTE MOLECULEN · NIET OP SCHAAL', 560, 820, C.grain, 'center', 26)); },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const kr = q.on('kruimels', 1, 0.6), kauw = t < q.at('kruimels') + 0.6 ? 0.5 + 0.5 * Math.sin(t * 7) : 0.4;
    const B = q.on('Die', 1, 0.6);
    // tanden kauwen de hap in kruimels; dan schuift alles naar links en verschijnt het bloedvat met één kruimel erboven
    ctx.save(); ctx.translate(-420 * B, 0);
    B43_tanden(ctx, 960, 360, 520, kauw, 1 - B * 0.6);
    if (kr < 1) B43_hap(ctx, 960, 360, 4.2, 1 - kr, '#B98F4E');
    for (let i = 0; i < 7; i++) B43_kruimel(ctx, 960 + (hash(i) - 0.5) * 360 * kr, 360 + (hash(i + 9) - 0.2) * 300 * kr, 26 + hash(i + 3) * 12, { a: kr, seed: i, binnen: 0 });
    ctx.restore();
    zoomCircle(ctx, 1260, 440, 330, 1260, 440, '', B, () => { B43_micro(ctx); B43_vat(ctx, 900, 1620, 600, 160, t);
      const g = ramp(t, q.at('Die') + 0.3, 0.5); B43_kruimel(ctx, 1200, lerp(160, 330, g), 64, { a: g, seed: 3 }); vraagteken(ctx, 1360, 380, q.on('gebeuren', 1, 0.4), 140); });
    B43_a(ctx, B, () => { naamBij(ctx, 'bloed', '', 1260, 830, 1, 'center'); metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.grain, 'right', 24); });
    B43_a(ctx, ramp(t, q.at('Die') + 0.5, 0.4), () => naamBij(ctx, 'kruimel', '', 1100, 250, 1, 'center')); },

  s06(ctx, t, q) { B43_micro(ctx); B43_vat(ctx, -20, 1940, 700, 220, t);
    regel(ctx, 'antwoord a: knippen tot kleine moleculen', 80, 128, ramp(t, 0.1, 0.4), C.groen, 36, 'left', 700);
    naamBij(ctx, 'wand van het bloedvat', '', 960, 860, ramp(t, 0.3, 0.5), 'center');
    metaText(ctx, 'NIET OP SCHAAL', 1860, 880, C.grain, 'right', 24);
    // kruimel botst tegen de wand en past niet; op 'Kauwen' wordt hij half zo groot: nog steeds niet
    const half = q.on('Kauwen', 1, 0.6), r = lerp(90, 48, half);
    const ph = ((t * 0.9) % 1), y = 560 - r - 6 - Math.abs(Math.sin(ph * Math.PI)) * 150;
    B43_kruimel(ctx, 700, y, r, { seed: 3 }); if (half > 0) B43_kruimel(ctx, 1220, 560 - 48 - 6 - Math.abs(Math.sin(((t * 0.9 + 0.5) % 1) * Math.PI)) * 150, 48, { seed: 5, a: half });
    const bots = Math.abs(Math.sin(ph * Math.PI)) < 0.12; if (bots) { kruis(ctx, 700, 560 - 4, 20, 0.9); if (half > 0) kruis(ctx, 1220, 556, 20, 0.9); }
    B43_a(ctx, q.on('stukjes', 1, 0.5), () => metaText(ctx, 'NOG STEEDS TE GROOT', 960, 230, C.koraal, 'center', 30)); },

  s07(ctx, t, q) { B43_micro(ctx);
    // het enzym legt de ketting in zijn inkeping en knipt één binding tegelijk; het enzym blijft heel
    const E = q.on('enzymen', 1, 0.5), t0 = q.at('knipt', 2) - 0.2, cuts = [1, 3, 5, 7, 9], dt = 0.55, R = 100, y = 600;
    const sep = (c) => ramp(t, t0 + cuts.indexOf(c) * dt + 0.3, 0.3), gl = (c) => cuts.includes(c) ? clamp((t - (t0 + cuts.indexOf(c) * dt)) / 0.3, 0, 1) * (1 - sep(c)) : 0;
    const pos = B43_zetmeelPos(590, y, 12, 30, { cuts, sep, ph: 0.4 }); const bond = (c) => [(pos[c][0] + pos[c + 1][0]) / 2, (pos[c][1] + pos[c + 1][1]) / 2];
    let ex, eyy; if (t < t0) { const b = bond(1); ex = lerp(b[0] - 260, b[0], ramp(t, 1.2, 1.4)); eyy = b[1] - R * 0.72; }
    else { const j = Math.min(cuts.length - 1, Math.floor((t - t0) / dt)), u = clamp((t - t0 - j * dt) / 0.25, 0, 1), a = bond(cuts[Math.max(0, j - 1)]), b = bond(cuts[j]); ex = lerp(j ? a[0] : b[0], b[0], ease(u)); eyy = b[1] - R * 0.72; if (t > t0 + cuts.length * dt + 0.2) { ex += (t - t0 - cuts.length * dt - 0.2) * 120; eyy -= (t - t0 - cuts.length * dt - 0.2) * 60; } }
    B43_enzym(ctx, ex, eyy, R, { a: E, rot: Math.PI / 2, knip: 0, gloed: 0 });
    B43_zetmeel(ctx, 590, y, 12, 30, { cuts, sep, ph: 0.4, gloed: gl });
    B43_a(ctx, E, () => naamBij(ctx, 'enzym', q.on('speeksel', 1, 0.4) > 0.5 ? 'in je speeksel' : '', ex + R * 1.1, eyy - 20, 1, 'left'));
    B43_a(ctx, q.on('suikers', 1, 0.5), () => naamBij(ctx, 'kleinere suikers', '', 960, y + 110, 1, 'center'));
    wolk(ctx, 1460, 170, 220, 100, 'ZOET!', q.on('zoet', 1, 0.4), '#F2F2EE', 36); },

  s08(ctx, t, q) { bg(ctx, 'schema');
    const W8 = q.on('Waarom', 1, 0.6), P = 1 - W8;
    // twee panelen: kauwen = stukjes, enzym = kleine moleculen
    B43_a(ctx, P, () => { paneel(ctx, 200, 220, 700, 560, '', 1); paneel(ctx, 1020, 220, 700, 560, '', 1);
      B43_tanden(ctx, 550, 440, 360, 0.5 + 0.5 * Math.sin(t * 7), 1); for (let i = 0; i < 4; i++) B43_kruimel(ctx, 400 + i * 100, 640, 28, { seed: i, binnen: 0 });
      regel(ctx, 'KAUWEN: STUKJES', 550, 740, 1, C.text, 30, 'center', 700);
      B43_enzym(ctx, 1200, 400, 70, { rot: Math.PI / 2 }); ctx.save(); ctx.beginPath(); roundRect(ctx, 1020, 220, 700, 560, 16); ctx.clip(); B43_zetmeel(ctx, 1110, 560, 8, 24, { cuts: [1, 3, 5], sep: 1, ph: 0.4 }); ctx.restore();
      regel(ctx, 'ENZYM: KLEINE MOLECULEN', 1370, 740, 1, C.text, 30, 'center', 700); });
    // de wand: alleen het kleine molecuul gaat erdoor
    B43_a(ctx, W8, () => { B43_micro(ctx); B43_vat(ctx, -20, 1940, 720, 220, t);
      const k = q.on('kleine', 1, 0.5), d = ramp(t, q.at('kunnen') - 0.2, 1.6);
      const by = 600 - 70 - Math.abs(Math.sin(((t * 0.9) % 1) * Math.PI)) * 130; B43_kruimel(ctx, 640, by, 70, { seed: 3 });
      const gy = lerp(470, 760, d); molGlucose(ctx, 1280, gy, 34, { a: k });
      if (d > 0.95) vink_(ctx, 1380, 760, 26, ramp(t, q.at('kunnen') + 1.4, 0.4));
      naamBij(ctx, 'klein molecuul', '', 1340, gy - 30, k, 'left'); metaText(ctx, 'NIET OP SCHAAL', 1860, 880, C.grain, 'right', 24); });
    naamBij(ctx, 'vertering', 'eten klein maken', 960, 150, ramp(t, 0.1, 0.4), 'center'); },

  s09(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const S = q.on('spijsverteringskanaal', 1, 0.6), M = q.on('mond', 1, 0.4), A = q.on('anus', 1, 0.4);
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { mond: M, slok: S * 0.8, maag: S * 0.6, dun: S * 0.8, dik: S * 0.8 } });
    const h0 = B43_op(L.R.mond, 0); B43_hap(ctx, h0[0], h0[1], 0.9, ramp(t, 0.3, 0.4));
    B43_a(ctx, S, () => naamBij(ctx, 'spijsverteringskanaal', 'één buis', 700, 470, 1, 'left'));
    B43_a(ctx, M, () => naamBij(ctx, 'mond', '', L.M.mond[0] + 70, L.M.mond[1] + 10, 1, 'left'));
    const an = B43_plek(L.M, 'anus'); B43_a(ctx, A, () => { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(an[0], an[1], 18, 0, 6.283); ctx.stroke(); ctx.restore(); naamBij(ctx, 'anus', '', an[0] + 160, an[1] + 12, 1, 'left'); });
    metaText(ctx, 'LENGTE ± 1,65 M', N.x, 905, C.grain, 'center', 26); },

  s10(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const tS = q.at('Slokdarm'), tM = q.at('Maag'), tE = q.at('eiwit');
    const f = t < tS ? 0.6 * ramp(t, 0.4, 1.2) : t < tM ? 1 + ramp(t, tS + 0.6, 1.4) : 2 + 0.5 * ramp(t, tM, 1.2) + 0.08 * Math.sin(t * 4);
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', kneed: t > tM ? 1 : 0, hl: { mond: t < tS ? 1 : 0, slok: q.on('Slokdarm', 1, 0.3) * (t < tM ? 1 : 0), maag: q.on('Maag', 1, 0.3) } });
    const p = B43_hapPos(L.R, f); B43_hap(ctx, p[0], p[1], 0.9);
    B43_a(ctx, 1 - ramp(t, 1.2, 0.5), () => naamBij(ctx, 'spijsverteringskanaal', '', 700, 470, 1, 'left'));
    const mo = L.M.mond; B43_a(ctx, 1 - q.on('Slokdarm', 1, 0.3), () => naamBij(ctx, 'MOND', 'kauwen en speeksel', mo[0] + 70, mo[1] + 10, 1, 'left', C.goud));
    const sl = B43_plek(L.M, 'slok'); B43_a(ctx, q.on('Slokdarm', 1, 0.3) * (1 - q.on('Maag', 1, 0.3) * 0.6), () => naamBij(ctx, 'SLOKDARM', '', sl[0] + 120, sl[1], 1, 'left', C.goud));
    const ma = B43_plek(L.M, 'maag'); B43_a(ctx, q.on('Maag', 1, 0.3), () => naamBij(ctx, 'MAAG', 'kneden en mengen', ma[0] + 150, ma[1] - 10, 1, 'left', C.goud));
    const kl = t < tM ? 'SECONDEN' : 'UREN', fr = t < tM ? clamp((t - tS) / 3, 0, 1) * 0.1 : 0.1 + 0.25 * ramp(t, tM, 3);
    B43_klok(ctx, 960, 170, fr, kl, q.on('Slokdarm', 1, 0.4));
    // maagsap begint met het eiwit: zoomcirkel naast de maag (vanaf 'Maag', knippen vanaf 'maagsap')
    zoomCircle(ctx, 1340, 560, 200, ma[0] + 40, ma[1], 'IN DE MAAG', q.on('Maag', 1, 0.5), () => { B43_micro(ctx); const k = ramp(t, q.at('maagsap') + 0.2, 2.4);
      B43_enzym(ctx, lerp(1240, 1400, k), 580 - 34, 46, { rot: Math.PI / 2 }); B43_eiwit(ctx, 1200, 580, 9, 14, { knip: [2, 5], sep: k, ph: 0.5, golf: 0.5 });
      B43_a(ctx, q.on('eiwit', 1, 0.4), () => naamBij(ctx, 'eiwit', '', 1330, 670, 1, 'center')); });
  },

  s11(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const tD = q.at('brij'), tO = q.at('opgevouwen'), tH = q.at('Hier');
    const kS = ramp(t, tO - 0.3, 0.6) * (1 - ramp(t, tH + 0.9, 0.6)); // leerling klein
    const kL = ramp(t, tO + 0.3, 1.0) * (1 - ramp(t, tH + 0.1, 0.7)); // darm uitgerold
    const L = B43_lijf(ctx, 'noor', lerp(N.x, 210, kS), N.voet, lerp(N.h, 340, kS), { t, outfit: 'sport', hl: { dun: q.on('dunne', 1, 0.4) * (1 - kS) } });
    const p = B43_hapPos(L.R, Math.min(2.6 + 0.4 * ramp(t, tD - 0.4, 1.2), 3) + 0.5 * ramp(t, tH, 8)); B43_hap(ctx, p[0], p[1], lerp(0.9, 0.5, kS));
    const du = B43_plek(L.M, 'dun');
    B43_a(ctx, q.on('dunne', 1, 0.4) * (1 - ramp(t, tO - 0.6, 0.3)) + ramp(t, tH + 1.4, 0.4) * (1 - q.on('verteringssappen', 1, 0.4)), () => naamBij(ctx, 'DUNNE DARM', 'opgevouwen buis', du[0] + 200, du[1] + 10, 1, 'left', C.goud));
    B43_a(ctx, ramp(t, 0.2, 0.4) * (1 - q.on('dunne', 1, 0.4)), () => metaText(ctx, 'RUSTIGER', 1100, 300, C.goud, 'center', 28));
    // uitrollen: vanuit de buik naar rechts, ruim twee keer haar lengte; daarna weer helemaal terug de buik in
    if (kL > 0) { const hP = 340 * 0.97, x0 = du[0] + 50, y = du[1], len = 2.4 * hP * ease(kL);
      const P = [[du[0], y]]; for (let x = x0; x <= x0 + Math.max(4, len); x += 6) P.push([x, y + Math.sin((x - x0) / 60) * 10]); B43_buis(ctx, P, 30, ANA.darm, ANA.darmS);
      for (let k = 1; k <= 2; k++) { const xx = x0 + hP * k; if (xx <= x0 + len) { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xx, y - 40); ctx.lineTo(xx, y + 40); ctx.stroke(); ctx.restore(); metaText(ctx, k === 1 ? '1× HAAR LENGTE' : '2×', xx, y + 80, C.goud, 'center', 26); } }
      naamBij(ctx, 'dunne darm', 'meters lang', x0 + 120, y - 70, ramp(t, tO + 0.8, 0.4) * (1 - ramp(t, tH, 0.3)), 'left'); }
    // verteringssappen en enzymen: zoomcirkel naast de dunne darm
    const Z = q.on('verteringssappen', 1, 0.5); zoomCircle(ctx, 1380, 470, 260, du[0] + 60, du[1], 'IN DE DUNNE DARM', Z, () => { B43_micro(ctx);
      const kz = ramp(t, q.at('knippen') - 0.1, 1.6), kv = ramp(t, q.at('Ook') + 0.4, 1.2);
      B43_enzym(ctx, lerp(1210, 1500, kz), 330 - 30, 40, { rot: Math.PI / 2, a: q.on('Enzymen', 1, 0.4) });
      B43_zetmeel(ctx, 1220, 330, 8, 16, { cuts: [0, 1, 2, 3, 4, 5, 6], sep: (c) => ramp(t, q.at('knippen') + c * 0.2, 0.3), ph: 0.3 });
      B43_a(ctx, q.on('glucose', 1, 0.4), () => naamBij(ctx, 'glucose', '', 1380, 400, 1, 'center'));
      const vs = 1 - kv * 0.55; [[1250, 490], [1330, 530]].forEach((pp, i) => { B43_vet(ctx, pp[0], pp[1], 24 * vs, 1); if (kv > 0) for (let j = 0; j < 3; j++) B43_vet(ctx, pp[0] + Math.cos(j * 2.1 + i) * 40 * kv, pp[1] + Math.sin(j * 2.1 + i) * 34 * kv, 10, kv); });
      B43_eiwit(ctx, 1230, 620, 8, 14, { knip: [0, 1, 2, 3, 4, 5, 6], sep: kv * 0.8, ph: 0.2 }); }); },

  s12(ctx, t, q) { const N = B43_N; const Z = ease(clamp(t / 1.6, 0, 1));
    if (Z < 1) { bg(ctx, 'schema'); const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { dun: 1 } }); const du = B43_plek(L.M, 'dun');
      const cx = lerp(du[0], 960, Z), cy = lerp(du[1], 470, Z); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, lerp(110, 1200, Z), 0, 6.283); ctx.clip();
      ctx.translate(cx - 960, cy - 470); B43_s12binnen(ctx, t, q); ctx.restore(); ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, lerp(110, 1200, Z), 0, 6.283); ctx.stroke(); ctx.restore(); return; }
    B43_s12binnen(ctx, t, q); },

  s13(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { dik: q.on('dikke', 1, 0.4) } });
    const p = B43_hapPos(L.R, 3.6 + 0.4 * ramp(t, 0.2, 1.6) + 0.35 * ramp(t, q.at('dikke') - 0.2, 1.6)); B43_hap(ctx, p[0], p[1], 0.9, 1, '#9C7A3C');
    const dk = B43_plek(L.M, 'dik'); B43_a(ctx, q.on('dikke', 1, 0.4), () => naamBij(ctx, 'DIKKE DARM', '', dk[0] - 120, dk[1] + 10, 1, 'right', C.goud));
    vraagteken(ctx, 900, 640, q.on('neemt', 1, 0.4), 200); },

  s15(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { dik: 1 - q.on('rest', 1, 0.5) * 0.5 } });
    regel(ctx, 'antwoord c: het water', 80, 128, ramp(t, 0.1, 0.4), C.groen, 36, 'left', 700);
    const p = B43_hapPos(L.R, 4.35 + 0.65 * ramp(t, q.at('rest'), 2.2)); B43_hap(ctx, p[0], p[1], 0.75, 1 - ramp(t, q.at('ontlasting') + 0.6, 0.6), '#8C6A3A');
    const dk = B43_plek(L.M, 'dikR');
    zoomCircle(ctx, 1320, 470, 260, dk[0] + 20, dk[1], 'DIKKE DARM', ramp(t, 0.6, 0.6), () => { B43_micro(ctx);
      B43_vat(ctx, 1060, 1580, 650, 120, t); ctx.fillStyle = '#E8B4A0'; ctx.fillRect(1060, 540, 520, 36);
      naamBij(ctx, 'wand', '', 1560, 530, 1, 'right');
      const W = q.on('water', 1, 0.4); for (let i = 0; i < 6; i++) { const u = ((t * 0.3 + i / 6) % 1); const x = 1130 + i * 60; molWater(ctx, x, lerp(400, 660, u), 16, { a: W * clamp((1 - u) * 6, 0, 1) * clamp(u * 8, 0, 1) }); }
      B43_a(ctx, W, () => naamBij(ctx, 'water', 'gaat door de wand', 1110, 380, 1, 'left'));
      B43_kruimel(ctx, 1420, 480, 36, { seed: 4, a: 0.8, binnen: 0 }); });
    B43_klok(ctx, 960, 170, 0.95, 'ONGEVEER EEN DAG', q.on('vooral', 1, 0.5));
    const an = B43_plek(L.M, 'anus'); B43_a(ctx, q.on('ontlasting', 1, 0.4), () => naamBij(ctx, 'ontlasting', '', an[0] + 160, an[1] + 12, 1, 'left')); },

  s16(ctx, t, q) { bg(ctx, 'schema');
    // stukje dunne darmwand (links), bloedvat loopt naar een spiercel (rechts)
    const D = ramp(t, q.at('Daarom') - 0.4, 0.3);
    zoomCircle(ctx, 360, 380, 220, 360, 380, 'DUNNE DARM', 1, () => { B43_micro(ctx); B43_wand(ctx, 100, 620, 300, 40, 30, { per: 220 }); B43_vat(ctx, 100, 620, 480, 120, t);
      for (let i = 0; i < 4; i++) { const u = (t * 0.4 + i / 4) % 1; molGlucose(ctx, 220 + i * 90, lerp(250, 480, u), 15); } });
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#B5574A'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(560, 480); ctx.bezierCurveTo(900, 600, 1100, 380, 1400, 420); ctx.stroke(); ctx.strokeStyle = '#7A2A2E'; ctx.lineWidth = 24; ctx.stroke(); ctx.restore();
    const bez = (u) => { const a = [560, 480], b = [900, 600], c = [1100, 380], d = [1400, 420], m = 1 - u; return [m * m * m * a[0] + 3 * m * m * u * b[0] + 3 * m * u * u * c[0] + u * u * u * d[0], m * m * m * a[1] + 3 * m * m * u * b[1] + 3 * m * u * u * c[1] + u * u * u * d[1]]; };
    for (let i = 0; i < 6; i++) { const u = (t * 0.22 + i / 6) % 1, p = bez(u); if (i % 2) molGlucose(ctx, p[0], p[1], 11); else B43_kraal(ctx, p[0], p[1], 9, i); }
    naamBij(ctx, 'bloed', '', 1000, 440, ramp(t, 0.2, 0.4), 'center');
    const Cg = q.on('cellen', 1, 0.5); zoomCircle(ctx, 1560, 400, 230, 1420, 420, 'SPIERCEL', Cg, () => { B43_micro(ctx); const Bf = q.on('brandstof', 1, 0.5);
      B43_spiercel(ctx, 1360, 320, 400, 160, { gloed: Bf * (0.6 + 0.4 * Math.sin(t * 5)) });
      const u = (t * 0.5) % 1; molGlucose(ctx, lerp(1340, 1470, u), 400, 12, { a: Bf * (u < 0.85 ? 1 : 0) }); // glucose de cel in
      for (let i = 0; i < 2; i++) energieFlits(ctx, 1560 + i * 90, 370 - 8 * Math.sin(t * 3 + i), 18, { a: Bf });
      const Bo = q.on('bouwstof', 1, 0.5); B43_eiwit(ctx, 1440, 440, 9, 9, { a: Bo, ph: t * 0.4, golf: 0.5 }); });
    B43_a(ctx, q.on('brandstof', 1, 0.4), () => naamBij(ctx, 'brandstof', '', 1300, 320, 1, 'right'));
    B43_a(ctx, q.on('bouwstof', 1, 0.4), () => naamBij(ctx, 'bouwstof', 'om te groeien', 1300, 560, 1, 'right'));
    // de docent staat onder het bloedvat en wijst ernaar
    B43_a(ctx, D, () => persoon(ctx, 'visser', 640, 880, 300, { outfit: 'practicum', pose: 'wijsOmhoog', kijk: 1, uit: 'blij', t }));
    B43_a(ctx, q.on('Alleen', 1, 0.5), () => { molGlucose(ctx, 1080, 720, 22); B43_kraal(ctx, 1140, 720, 16, 1); vink_(ctx, 1200, 720, 22); B43_kruimel(ctx, 1320, 720, 36, { seed: 2, binnen: 0 }); kruis(ctx, 1390, 720, 18); }); },

  s17(ctx, t, q) { bg(ctx, 'schema');
    const vak = [['MOND', 'KAUWEN EN SPEEKSEL', 'mond'], ['SLOKDARM', 'NAAR BENEDEN', 'slokdarm'], ['MAAG', 'KNEDEN EN MENGEN', 'maag'], ['DUNNE DARM', 'KNIPPEN EN OPNEMEN', 'dunne'], ['DIKKE DARM', 'WATER OPNEMEN', 'dikke']];
    B43_broodje(ctx, 120, 360, 120, { hap: 1 }); pijl(ctx, 196, 350, 236, 350, C.text2, 1, 4, 14);
    const x0 = 250, w = 300, g = 20, y = 250, h = 200;
    vak.forEach((v, i) => { const n = v[2] === 'dunne' ? q.at('dunne', 1) : v[2] === 'dikke' ? q.at('dikke', 1) : q.at(v[2], 1); const a = 0.35 + 0.65 * ramp(t, n - 0.1, 0.3);
      const hl = v[2] === 'dunne' ? q.on('dunne', 2, 0.4) * (1 - q.on('dikke', 2, 0.3)) : v[2] === 'dikke' ? q.on('dikke', 2, 0.4) : v[2] === 'mond' ? q.on('Kauwen', 1, 0.3) * (1 - q.on('Enzymen', 1, 0.3)) : 0;
      const x = x0 + i * (w + g); ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.fill, 0.7), hl > 0.3 ? C.goud : C.line, hl > 0.3 ? 4 : 1.5);
      text(ctx, v[0], x + w / 2, y + 70, fTekst(36, 700), C.text, 'center'); metaText(ctx, v[1], x + w / 2, y + 140, C.grain, 'center', 22); ctx.restore();
      if (i < 4) pijl(ctx, x + w + 2, y + h / 2, x + w + g - 2, y + h / 2, C.text2, a, 3, 10); });
    // vertering maakt klein: kruimels en geknipte keten onder de strook
    B43_a(ctx, q.on('Kauwen', 1, 0.4), () => { for (let i = 0; i < 4; i++) B43_kruimel(ctx, 330 + i * 70, 560, 24, { seed: i, binnen: 0 }); metaText(ctx, 'STUKJES', 430, 630, C.grain, 'center', 20); });
    B43_a(ctx, q.on('Enzymen', 1, 0.4), () => { B43_zetmeel(ctx, 700, 560, 6, 18, { cuts: [1, 3], sep: ramp(t, q.at('knippen'), 1) }); B43_enzym(ctx, 1000, 550, 40, { rot: 1.2 }); metaText(ctx, 'KLEINE MOLECULEN', 820, 630, C.grain, 'center', 20); });
    // bloedvat van de dunne darm naar een cel
    const B = q.on('bloed', 1, 0.5); B43_a(ctx, B, () => { const bx = x0 + 3 * (w + g) + w / 2; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#B5574A'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(bx, y + h + 10); ctx.bezierCurveTo(bx, 700, 1500, 740, 1660, 740); ctx.stroke(); ctx.strokeStyle = '#7A2A2E'; ctx.lineWidth = 20; ctx.stroke(); ctx.restore();
      for (let i = 0; i < 4; i++) { const u = (t * 0.25 + i / 4) % 1, m = 1 - u; const px = m * m * m * bx + 3 * m * m * u * bx + 3 * m * u * u * 1500 + u * u * u * 1660, py = m * m * m * (y + h + 10) + 3 * m * m * u * 700 + 3 * m * u * u * 740 + u * u * u * 740; molGlucose(ctx, px, py, 10); }
      dierlijkeCel(ctx, 1760, 740, 90, 70, { t }); naamBij(ctx, 'cel', '', 1760, 860, 1, 'center'); naamBij(ctx, 'bloed', '', 1320, 690, 1, 'center'); });
    B43_a(ctx, q.on('water', 1, 0.4), () => { const x = x0 + 4 * (w + g) + w / 2; for (let i = 0; i < 3; i++) molWater(ctx, x - 50 + i * 50, y + h + 50 + 10 * Math.sin(t * 3 + i), 14); }); },

  // ---------- Raadsel ----------
  s18(ctx, t, q) { bg(ctx, 'schema');
    // twee naamloze figuranten (castboek: 'joost' en 'passant'), van t = 0 in beeld; pas op hun zin wordt het ontbrekende deel gestippeld
    const A = q.on('maag', 1, 0.5), Bb = q.on('darm', 1, 0.5);
    B43_lijf(ctx, 'joost', 420, 860, 560, { t, weg: { maag: A > 0.5 }, lever: 0.4 }); B43_bordjes(ctx, 640, 600, q.on('porties', 1, 0.5)); B43_a(ctx, q.on('porties', 1, 0.5), () => metaText(ctx, 'VAKER KLEINE PORTIES', 750, 750, C.text, 'center', 26));
    B43_a(ctx, A, () => metaText(ctx, 'ZONDER MAAG', 420, 905, C.grain, 'center', 24));
    B43_lijf(ctx, 'passant', 1340, 860, 580, { t, weg: { dun: Bb > 0.5 }, lever: 0.4 }); B43_infuus(ctx, 1600, 860, 520, q.on('infuus', 1, 0.5)); B43_a(ctx, q.on('infuus', 1, 0.5), () => metaText(ctx, 'VOEDING VIA EEN INFUUS', 1660, 310, C.text, 'center', 26));
    B43_a(ctx, Bb, () => metaText(ctx, 'ZONDER GROOT DEEL DUNNE DARM', 1340, 905, C.grain, 'center', 24));
    vraagteken(ctx, 1010, 470, q.on('Waarom', 1, 0.5), 180);
    B43_kaart(ctx, 560, 70, 800, 'RAADSEL', ['Wel zonder maag,', 'bijna niet zonder dunne darm?'], 1); },

});

// darmwand van binnen (Micro): plooien, moleculen door de wand in het bloedvat, kruimel blijft buiten
function B43_s12binnen(ctx, t, q) { B43_micro(ctx);
  const Pl = q.on('plooien', 1, 0.8), amp = lerp(26, 70, Pl);
  const f = B43_wand(ctx, -40, 1960, 470, 60, amp, { gloed: q.on('plooien', 1, 0.4) * (1 - q.on('plek', 1, 0.6) * 0.5), per: 300 });
  B43_vat(ctx, -20, 1940, 730, 170, t);
  metaText(ctx, 'DARMHOLTE', 140, 140, C.grain, 'left', 26); naamBij(ctx, 'wand van de dunne darm', '', 960, 600 + 0, ramp(t, 1.0, 0.5) * (1 - q.on('heet', 1, 0.4)), 'center');
  naamBij(ctx, 'bloed', '', 1780, 870, ramp(t, q.at('bloed') - 0.2, 0.4), 'right');
  const G = q.at('gaan') - 0.3;
  for (let i = 0; i < 12; i++) { const x = 120 + i * 150 + 20 * Math.sin(i), start = G + (i % 4) * 0.7 + Math.floor(i / 4) * 2.6; const u = clamp((t - start) / 2.0, 0, 1);
    const y0 = 250 + 60 * hash(i), y = u < 0.5 ? lerp(y0, f(x), u * 2) : lerp(f(x), 720 + (hash(i + 3) - 0.5) * 60, (u - 0.5) * 2); const xx = x + (u >= 1 ? ((t - start - 2) * 60) : 0);
    if (i % 3 === 2) B43_kraal(ctx, xx, y, 17, i); else molGlucose(ctx, xx, y, 22);
    const La = q.on('Kleine', 1, 0.4) * (1 - q.on('heet', 1, 0.4)); if (i === 0) naamBij(ctx, 'glucose', '', xx + 30, y - 28, La, 'left'); if (i === 2) naamBij(ctx, 'bouwsteen van eiwit', '', xx + 26, y - 28, La, 'left'); }
  const by = 300 - Math.abs(Math.sin(((t * 0.8) % 1) * Math.PI)) * 90; B43_kruimel(ctx, 900, Math.min(by, f(900) - 90), 60, { seed: 6 });
  B43_a(ctx, q.on('heet', 1, 0.4), () => naamBij(ctx, 'opname', '', 960, 610, 1, 'center'));
  metaText(ctx, 'NIET OP SCHAAL', 60, 880, C.grain, 'left', 24);
  B43_a(ctx, q.on('plooien', 1, 0.4), () => metaText(ctx, 'PLOOIEN: VEEL PLEK VOOR OPNAME', 960, 120, C.goud, 'center', 26)); }
