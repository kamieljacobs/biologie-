// Basis biologie 5.1 · De orgaanstelsels — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema (lichaamOrganen, vooraanzicht); Macro kort: gymzaal (s01, s08), kantine (s10, s20). Geen Micro.
// Cast: de leerling (noor, outfit 'sport'), de docent als gymdocent (visser), figuranten daan en yasmin; geen namen.
// Schaal schema-scènes: leerling 1,65 m = 780 px (1 cm ≈ 4,7 px; hart ± 12 cm ≈ 57 px, nieren ± 11 cm ≈ 52 px). B51_B in teken_b51.js.
// Vooraanzicht: links in het lichaam = rechts in beeld (maag rechts in beeld, lever links in beeld).
// Raadselregel: nergens stipjes die van de longen naar de benen reizen (de film zegt niet dat het bloed de zuurstof naar de spieren brengt).

// paden in lichaamscoördinaten (HH) → px
const B51_pad = pts => pts.map(p => B51_P(p[0], p[1]));
const B51_IMPULS = [[0, 0.3], [0, 0.9], [0, 2.0], [0, 2.95], [0.18, 3.5], [0.33, 4.0], [0.37, 4.6]]; // hersenen → ruggenmerg → beenzenuw (links in het lichaam)
const B51_LUCHT = [[0, 0.82], [0, 1.2], [0, 1.82], [0.2, 1.98], [0.38, 2.15]];
const B51_LUCHT2 = [[0, 0.82], [0, 1.2], [0, 1.82], [-0.2, 1.98], [-0.38, 2.15]];

Object.assign(SCENES, {
  title(ctx, t) { // schema-lichaam rechts, rustig; alle stelsels zacht
    lichaamOrganen(ctx, 1450, 900, 760, { t, hoofd: 'dicht', a: 0.9 });
  },

  // ---------- Cold open (Macro gymzaal, 1 m = 315 px: leerling 1,65 m = 520 px, docent ± 1,70 m) ----------
  s01(ctx, t, q) {
    const Ts = Math.max(1.8, q.at('hijgt') - 0.15); // sprint tot 'hijgt' (10 s sprint ingekort: de camera volgt, de wandrekken schuiven)
    const id = 'noor', h = 520, x0 = 260, xEind = 1180; const u = clamp(t / Ts, 0, 1), xs = lerp(x0, xEind, u);
    B51_gymzaal(ctx, { schuif: Math.min(t, Ts) * 900 });
    // docent met fluitje links
    const rv = persoon(ctx, 'visser', 140, 840, 540, { kijk: 1, pose: 'staan', uit: 'neutraal', t });
    B51_fluit(ctx, (rv.hoofd ? rv.hoofd.x : 140) + 40, (rv.hoofd ? rv.hoofd.y : 400) + 40, 1 - ramp(t, 0.9, 0.3), t);
    // figuranten op de bank achterin (klein, ± 1,6 m op afstand = 380 px)
    persoon(ctx, 'daan', 1530, 840, 505, { kijk: -1, outfit: 'sport', uit: 'neutraal', t });
    persoon(ctx, 'yasmin', 1760, 840, 520, { kijk: -1, outfit: 'sport', uit: 'neutraal', t });
    if (t < Ts) persoon(ctx, id, xs, 840, h, { zij: true, kijk: 1, gang: 'sprint', t, outfit: 'sport', uit: 'neutraal' });
    else { const H = q.on('hijgt', 1, 0.3); const r = persoon(ctx, id, xEind + 60, 840 + 0, h, { kijk: -1, outfit: 'sport', pose: 'handenHeup', uit: 'moe', t });
      if (r.hoofd) { B51_adem(ctx, r.hoofd.x - 30, r.hoofd.y + 22, t, H, -1); B51_blos(ctx, r, q.on('warm', 1, 0.6)); } }
    B51_hartslag(ctx, 1480, 120, 360, 150, t, 175, q.on('bonkt', 1, 0.4));
    const Pz = q.on('Waarom', 1, 0.5);
    B51_laag(ctx, Pz, () => { B51_kaart(ctx, 400, 100, 1000, 170, 1, C.goud); text(ctx, 'Waarom doet haar', 900, 172, fTitel(56), C.text, 'center'); text(ctx, 'hele lichaam mee?', 900, 240, fTitel(56), C.text, 'center'); });
  },

  // ---------- H1 De sprint (schema) ----------
  s03(ctx, t, q) { bg(ctx, 'schema');
    const O = q.on('organen', 1, 0.8);
    B51_lichaam(ctx, t, { stelsels: { spijs: O, adem: O, bloed: O, uitsch: O, zenuw: O, hormoon: O } });
    // voorkennis: alleen het woord, geen iconen (reparatie ronde 2)
    B51_laag(ctx, q.on('weefsels', 1, 0.4), () => { metaText(ctx, 'cel → weefsel → orgaan', 1500, 470, C.text2, 'center', 34); });
  },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const Org = q.on('orgaan', 1, 0.4), Vat = q.on('bloedvaten', 1, 0.6), St = q.on('orgaanstelsel', 1, 0.4);
    const licht = Vat > 0.5 ? ['hart', 'slagaders', 'aders'] : 'hart';
    const A = B51_lichaam(ctx, t, { licht, dimRest: 0.3 });
    const [hx, hy] = A.hart;
    naamBij(ctx, 'hart', '', 785, hy + 10, Org * (1 - Vat), 'left');
    B51_laag(ctx, Org * (1 - Vat), () => metaText(ctx, 'ORGAAN', 785, hy + 56, C.goud, 'left', 28));
    naamBij(ctx, 'hart en bloedvaten', '', 840, hy + 10, Vat, 'left');
    B51_laag(ctx, Vat, () => metaText(ctx, 'ORGAANSTELSEL', 840, hy + 56, C.goud, 'left', 28));
    B51_laag(ctx, q.on('taak', 1, 0.4) * (1 - Vat), () => metaText(ctx, 'EIGEN TAAK: POMPEN', 785, hy + 96, C.text2, 'left', 24));
    B51_laag(ctx, St, () => metaText(ctx, 'ÉÉN TAAK: VERVOER', 840, hy + 96, C.text2, 'left', 24));
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    const Fl = q.on('fluitje', 1, 0.3), Z = q.on('startsein', 1, 0.35), He = q.on('hersenen', 1, 0.4), Tr = q.on('trekken', 1, 0.4);
    const A = B51_lichaam(ctx, t, { stelsels: { spijs: 0, adem: 0, bloed: 0, uitsch: 0, hormoon: 0, zenuw: 0.25 + 0.75 * Z }, licht: Z > 0.5 ? 'zenuw' : null, dimRest: 1 });
    // hersenen in een zoomcirkel naast het hoofd (hoofd 'dicht')
    const [hx, hy] = A.hersenen; zoomCircle(ctx, 300, 230, 120, hx - 30, hy, '', He, () => { bg(ctx, 'schema'); b5Hersenen(ctx, 300, 236, 190, { licht: He > 0.5 }); });
    naamBij(ctx, 'hersenen', '', 300, 400, He, 'center');
    // signaal: hersenen → ruggenmerg → zenuw → beenspier
    const u = clamp((t - q.at('signaal') + 0.2) / 2.2, 0, 1.06); B51_flits(ctx, B51_pad(B51_IMPULS), u, He);
    B51_beenGloed(ctx, Tr, t, C.goud);
    naamBij(ctx, 'beenspieren', '', 785, B51_P(0.4, 4.7)[1], Tr, 'left');
    naamBij(ctx, 'zenuwen', '', 785, B51_P(0.3, 3.9)[1], q.on('signaal', 1, 0.3) * (1 - Tr), 'left');
    // fluitje: kleine Macro-inzet (sprintstart) linksonder
    B51_laag(ctx, Fl, () => { ctx.save(); roundRect(ctx, 60, 470, 420, 330, 16); ctx.clip(); ctx.translate(60, 470); ctx.scale(420 / 1920, 330 / 1080 * 1.0); B51_gymzaal(ctx, { schuif: t * 900 }); ctx.restore();
      ctx.save(); roundRect(ctx, 60, 470, 420, 330, 16); ctx.clip(); persoon(ctx, 'noor', 270, 470 + 840 * 330 / 1080, 170, { zij: true, kijk: 1, gang: 'sprint', t, outfit: 'sport' }); ctx.restore();
      roundRect(ctx, 60, 470, 420, 330, 16); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); B51_fluit(ctx, 430, 520, 1 - Z, t); });
    B51_kolom(ctx, { zenuw: Z }, { L: { zenuw: Z } });
  },

  s06(ctx, t, q) { bg(ctx, 'schema');
    const Zu = ramp(t, 0, 0.3), Ad = q.on('springt', 1, 0.35), Sn = q.on('sneller', 1, 0.4), Bu = q.on('buik', 1, 0.4), Lu = q.on('lucht', 1, 0.4);
    const A = B51_lichaam(ctx, t * (1 + 0.8 * Sn), { stelsels: { spijs: 0, adem: 0.25 + 0.75 * Ad, bloed: 0, uitsch: 0, hormoon: 0, zenuw: 0.25 }, licht: Ad > 0.5 ? ['luchtpijp', 'longen'] : null, dimRest: 0.4, adem: 1 + 1.5 * Sn });
    B51_beenGloed(ctx, (1 - Ad) * 0.8, t, C.goud); naamBij(ctx, 'beenspieren', 'veel zuurstof nodig', 785, B51_P(0.4, 4.7)[1], Zu * (1 - Ad), 'left');
    // teal stipjes erin, grijze eruit (via de luchtpijp); ze blijven in de longen (M4)
    const S = q.on('erin', 1, 0.4);
    B51_stroom(ctx, B51_pad(B51_LUCHT), 7, t, 0.5 * (1 + Sn), C.teal, 7, S);
    B51_stroom(ctx, B51_pad(B51_LUCHT2), 7, t + 0.3, 0.5 * (1 + Sn), C.teal, 7, S);
    B51_stroom(ctx, B51_pad(B51_LUCHT.slice().reverse()), 5, t + 0.15, 0.5 * (1 + Sn), B5.co2, 6, q.on('koolstofdioxide', 1, 0.4) * S);
    naamBij(ctx, 'zuurstof', '', 840, 150, S, 'left', C.teal); naamBij(ctx, 'koolstofdioxide', '', 840, 200, q.on('koolstofdioxide', 1, 0.4), 'left', B5.co2);
    naamBij(ctx, 'longen', '', 785, A.longL[1] + 10, Ad, 'left');
    // buik bolt wel mee, maar de lucht blijft in de longen
    const [bx, by] = B51_P(0, 3.15), HH = B51_B.h / 7.3;
    B51_laag(ctx, Bu, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.setLineDash([8, 8]); const b = 0.06 * HH * (0.5 + 0.5 * Math.sin(t * 6.283 / 2.2));
      ctx.beginPath(); ctx.ellipse(bx, by, 0.72 * HH + b, 0.55 * HH, 0, -1.2, 1.2); ctx.stroke(); ctx.setLineDash([]); });
    naamBij(ctx, 'buik bolt', '', 840, by + 10, Bu, 'left');
    B51_laag(ctx, Lu, () => metaText(ctx, 'BLIJFT IN DE LONGEN', 785, A.longL[1] + 56, C.teal, 'left', 22));
    B51_kolom(ctx, { zenuw: 1, adem: Ad }, { L: { adem: Ad } });
  },

  s07(ctx, t, q) { bg(ctx, 'schema');
    const Bo = q.on('bonkt', 1, 0.3), Bs = q.on('Dat', 1, 0.35), Wa = q.on('warmte', 1, 0.6), Ve = q.on('vervoert', 1, 0.4);
    const A = B51_lichaam(ctx, t * (1 + 0.9 * Bo), { stelsels: { spijs: 0, adem: 0.3, bloed: 0.3 + 0.7 * Math.max(Bo, Bs), uitsch: 0, hormoon: 0, zenuw: 0.25 }, licht: Bs > 0.5 ? ['hart', 'slagaders', 'aders'] : (Bo > 0.5 ? 'hart' : null), dimRest: 0.45, klop: 1 + Bo });
    naamBij(ctx, 'hart', '', 785, A.hart[1] + 10, Bo * (1 - Bs), 'left');
    naamBij(ctx, 'hart en bloedvaten', '', 840, A.hart[1] + 10, Bs, 'left');
    // rode stroom door de grote vaten (geen teal stipjes: dat zegt het raadsel voor)
    B51_stroom(ctx, B51_pad([[0.05, 2.4], [0.04, 2.9], [0.03, 3.38], [0.2, 3.66], [0.34, 3.96], [0.37, 4.62], [0.34, 5.22]]), 8, t, 0.6, B5.rood, 6, Ve);
    B51_stroom(ctx, B51_pad([[0.05, 2.4], [0.04, 2.9], [0.03, 3.38], [-0.2, 3.66], [-0.34, 3.96], [-0.37, 4.62], [-0.34, 5.22]]), 8, t + 0.5, 0.6, B5.rood, 6, Ve);
    B51_laag(ctx, Ve, () => metaText(ctx, 'VERVOERT STOFFEN', 840, A.hart[1] + 56, C.text2, 'left', 24));
    B51_beenGloed(ctx, Wa, t, C.koraal); naamBij(ctx, 'warmte', '', 785, B51_P(0.4, 4.7)[1], Wa, 'left', C.koraal);
    B51_kolom(ctx, { zenuw: 1, adem: 1, bloed: Bs }, { L: { bloed: Bs } });
  },

  // gymzaal: docent 1,70 m = 540 px, leerling en figuranten 520 px; spreekballon met staartje
  s08(ctx, t, q) {
    B51_gymzaal(ctx, { schuif: 380 });
    const rv = persoon(ctx, 'visser', 480, 840, 540, { kijk: 1, pose: 'wijs', uit: 'praat', t });
    B51_fluit(ctx, (rv.hoofd ? rv.hoofd.x : 520) + 42, (rv.hoofd ? rv.hoofd.y : 400) + 40, 1 - q.on('Bij', 1, 0.3), t);
    persoon(ctx, 'noor', 1000, 840, 520, { kijk: -1, outfit: 'sport', uit: 'neutraal', t });
    persoon(ctx, 'daan', 1240, 840, 505, { kijk: -1, outfit: 'sport', uit: 'neutraal', t });
    persoon(ctx, 'yasmin', 1480, 840, 520, { kijk: -1, outfit: 'sport', uit: 'neutraal', t });
    const Bi = q.on('Bij', 1, 0.4), Ru = q.on('Rusten', 1, 0.4);
    B51_spreek(ctx, 110, 60, 760, 130, Ru > 0.5 ? ['Rusten de andere', 'stelsels dan even?'] : ['Bij één sprint werken', 'drie stelsels samen.'], (rv.hoofd ? rv.hoofd.x : 520) + 10, (rv.hoofd ? rv.hoofd.y : 300) - 50, Bi, 38);
    // de drie stelsels van de sprint als kaartjes rechtsboven (klein)
    ctx.save(); ctx.translate(1330, 40); ctx.scale(0.75, 0.75); ['zenuw', 'adem', 'bloed'].forEach((id, i) => B51_kaartje(ctx, id, 0, i * 112, { v: Bi })); ctx.restore();
  },

  s09(ctx, t, q) { bg(ctx, 'schema');
    const Ni = q.on('nieren', 1, 0.5), Ge = q.on('Geen', 1, 0.5);
    const A = B51_lichaam(ctx, t, { stelsels: { spijs: Ni, adem: 1, bloed: 1, uitsch: Ni, zenuw: 1, hormoon: Ni }, licht: Ni > 0.5 && Ge < 0.5 ? 'nieren' : null, dimRest: 0.5 });
    naamBij(ctx, 'nieren', 'werken door', 790, A.nierL[1] + 10, Ni * (1 - Ge), 'left');
    const rv = persoon(ctx, 'visser', 1450, 872, 800, { kijk: -1, pose: 'staan', uit: 'praat', t }); // zelfde schaal als het lichaam (1 cm ≈ 4,7 px)
    B51_spreek(ctx, 840, 70, 500, 140, Ge > 0.5 ? ['Geen stelsel', 'werkt alleen.'] : ['Nee. Ook je nieren', 'werken gewoon door.'], (rv.hoofd ? rv.hoofd.x : 1050) + 30, (rv.hoofd ? rv.hoofd.y : 400) - 30, ramp(t, 0.1, 0.3), 38);
  },

  // ---------- H2 Na de les ----------
  // kantine-inzet (1 cm = 3 px: leerling 1,65 m = 495 px, boterham 10 cm = 30 px); het lichaam zonder spijsverteringsorganen (de maagvraag komt nog)
  s10(ctx, t, q) { bg(ctx, 'schema');
    const Sp = q.on('springt', 1, 0.35);
    B51_lichaam(ctx, t, { stelsels: { spijs: 0, adem: 0.3, bloed: 0.3, uitsch: 0, zenuw: 0.3, hormoon: 0 } });
        B51_kantine(ctx, 790, 120, 370, 520);
    ctx.save(); roundRect(ctx, 790, 120, 370, 520, 16); ctx.clip();
    persoon(ctx, 'noor', 930, 600, 400, { kijk: 1, outfit: 'sport', pose: 'vasthouden', uit: 'blij', t, hold: (c, x, y) => B51_boterham(c, x, y - 10, 3.2) });
    ctx.restore(); ctx.fillStyle = '#6A5A48'; ctx.fillRect(800, 600, 350, 16); // tafelblad
    naamBij(ctx, 'honger', '', 960, 690, q.on('honger', 1, 0.4), 'center');
    // de organen als woorden (geen plek in het lichaam: die vraag komt nog)
    const W4 = [['mond', 'mond'], ['maag', 'maag'], ['darmen', 'darmen'], ['lever', 'lever']];
    W4.forEach(([w, s], i) => chip(ctx, s, 820 + (i % 2) * 200 + 70, 760 + Math.floor(i / 2) * 64, C.oker, q.on(w, 1, 0.4), 30));
    B51_laag(ctx, q.on('klein', 1, 0.4), () => metaText(ctx, 'ETEN KLEIN MAKEN EN OPNEMEN', 1500, 830, C.oker, 'center', 22));
    B51_kolom(ctx, { zenuw: 1, adem: 1, bloed: 1, spijs: Sp }, { L: { spijs: Sp }, dimRest: 0.5 });
  },

  // vraagzin: drie mini-lichamen met elk één plek (valt bij Vragen uit helemaal weg)
  s11(ctx, t, q) { bg(ctx, 'schema');
    const M = [[0, 3.12], [0.36, 2.58], [-0.45, 3.7]];
    ['a', 'b', 'c'].forEach((l, i) => { const u = ease(clamp(t / 0.35, 0, 1)); B51_mini(ctx, 480 + i * 480, 860 + (1 - u) * 60, 600, M[i], l, 1); });
  },

  s13(ctx, t, q) { bg(ctx, 'schema');
    B51_antw(ctx, 'antwoord b: maag links boven, onder de ribben', ramp(t, 0, 0.3));
    const Ma = q.on('maag', 1, 0.5), Da = q.on('darmen', 1, 0.4), Le = q.on('lever', 1, 0.4);
    const licht = Le > 0.5 ? 'lever' : Da > 0.5 ? 'darmen' : 'maag';
    const A = B51_lichaam(ctx, t, { stelsels: { spijs: Ma, adem: 0.3, bloed: 0.3, uitsch: 0, zenuw: 0.3, hormoon: 0 }, licht, dimRest: 0.45 });
    naamBij(ctx, 'maag', 'links boven, onder de ribben', A.maag[0] + 140, A.maag[1] - 30, Ma, 'left');
    naamBij(ctx, 'darmen', 'rond de navel', A.dunneDarm[0] + 220, A.dunneDarm[1] + 20, Da, 'left');
    naamBij(ctx, 'lever', 'rechts boven', A.lever[0] - 120, A.lever[1] - 20, Le, 'right');
    B51_laag(ctx, Ma, () => metaText(ctx, 'HAAR LINKS = RECHTS IN BEELD', 1250, 840, C.text2, 'left', 22));
  },

  s14(ctx, t, q) { bg(ctx, 'schema');
    const Ui = q.on('Dat', 1, 0.35), Ni = q.on('nieren', 1, 0.4), Bl = q.on('blaas', 1, 0.4);
    const A = B51_lichaam(ctx, t, { stelsels: { spijs: 0.3, adem: 0.3, bloed: 0.3, uitsch: Ui, zenuw: 0.3, hormoon: 0 }, licht: Bl > 0.5 ? 'blaas' : Ni > 0.5 ? 'nieren' : null, dimRest: 0.45 });
    naamBij(ctx, 'nieren', '', 785, A.nierL[1] + 10, Ni, 'left');
    naamBij(ctx, 'blaas', '', 785, A.blaas[1] + 10, Bl, 'left');
    B51_kolom(ctx, { zenuw: 1, adem: 1, bloed: 1, spijs: 1, uitsch: Ui }, { L: { uitsch: Ui }, dimRest: 0.5 });
  },

  // vraagzin 2: nieren en blaas grijs, geen pijlen, geen drinkfles, geen afvalstipjes
  s15(ctx, t, q) { bg(ctx, 'schema');
    B51_lichaam(ctx, t, { stelsels: { spijs: 0.3, adem: 0.3, bloed: 0.3, uitsch: 0.3, zenuw: 0.3, hormoon: 0 } });
    B51_kolom(ctx, { zenuw: 1, adem: 1, bloed: 1, spijs: 1, uitsch: 1 }, { L: {}, dimRest: 0.5 });
  },

  s17(ctx, t, q) { bg(ctx, 'schema');
    B51_antw(ctx, 'antwoord a: de nieren maken urine uit bloed', ramp(t, 0, 0.3));
    const Ni = q.on('nieren', 1, 0.4), Af = q.on('afval', 1, 0.4), Ur = q.on('urine', 1, 0.4), Bw = q.on('bewaart', 1, 0.4), Dr = q.on('drinken', 1, 0.4);
    const A = B51_lichaam(ctx, t, { stelsels: { spijs: 0.3, adem: 0.3, bloed: 0.5, uitsch: 1, zenuw: 0.3, hormoon: 0 }, licht: Bw > 0.5 ? 'blaas' : 'nieren', dimRest: 0.45 });
    naamBij(ctx, 'nieren', 'achter in de buik', 785, A.nierL[1] - 20, Ni * (1 - Bw), 'left');
    // bloed door de nieren: rood erin, grijze afvalstipjes eruit naar de urineleider, druppel urine naar de blaas
    for (const s of [-1, 1]) { const nx = s * 0.36, ny = s < 0 ? 2.93 : 2.87;
      B51_stroom(ctx, B51_pad([[s * 0.05, ny - 0.02], [nx - s * 0.08, ny], [nx, ny + 0.02]]), 4, t, 0.7, B5.rood, 5, Af);
      B51_stroom(ctx, B51_pad([[nx, ny], [s * 0.29, 2.95], [s * 0.24, 3.25], [s * 0.2, 3.6], [s * 0.1, 3.8]]), 4, t + s * 0.2, 0.45, B5.co2, 5, Af * (1 - Bw * 0.5)); }
    B51_laag(ctx, Ur, () => { const [bx, by] = A.blaas; const ph = (t * 0.7) % 1; _b5stip(ctx, bx + 0.12 * (B51_B.h / 7.3), by - 40 + ph * 30, 6, '#E8D46A'); });
    naamBij(ctx, 'afval uit het bloed', '', 785, A.nierL[1] + 70, Af * (1 - Bw), 'left', B5.co2);
    naamBij(ctx, 'blaas', 'bewaart de urine', 785, A.blaas[1] + 70, Bw, 'left');
    // drinken gaat niet rechtstreeks naar de blaas: fles-icoon in een kaartje, pijl naar de blaas, koraal kruis
    B51_laag(ctx, Dr, () => { B51_kaart(ctx, 1200, 330, 220, 230, 1); B51_fles(ctx, 1310, 450, 1.4); metaText(ctx, 'DRINKEN', 1310, 545, C.text2, 'center', 22); });
    const [bx, by] = A.blaas; pijl(ctx, 1200, 480, bx + 80, by - 10, C.koraal, Dr * 0.9, 4, 18); kruis(ctx, (1200 + bx + 80) / 2, (480 + by - 10) / 2, 30, q.on('rechtstreeks', 1, 0.4), C.koraal);
  },

  s18(ctx, t, q) { bg(ctx, 'schema');
    const Ho = q.on('ontbreekt', 1, 0.35), Lz = q.on('langzamer', 1, 0.4), Bl = q.on('bloed', 1, 0.4);
    const St = q.on('stoffen', 1, 0.35);
    const A = B51_lichaam(ctx, t, { stelsels: { spijs: 0.3, adem: 0.3, bloed: 0.3 + 0.4 * St, uitsch: 0.3, zenuw: 0.3, hormoon: Ho }, licht: Ho > 0.5 && St < 0.5 ? 'hormoon' : null, dimRest: 0.5 });
    // paarse stipjes stromen mee in het bloed (langzaam), vanaf de schildklier door de grote vaten
    for (const s of [-1, 1]) B51_stroom(ctx, B51_pad([[0, 1.2], [0.06, 1.7], [0.05, 2.4], [0.04, 2.9], [0.03, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.37, 4.62], [s * 0.34, 5.22]]), 9, t + (s > 0 ? 0 : 0.5), 0.16, C.paars, 9, St, '#D6CCF2');
    naamBij(ctx, 'klieren', '', 785, A.schildklier[1] + 10, Ho * (1 - St), 'left');
    naamBij(ctx, 'stoffen in het bloed', '', 785, B51_P(0, 3.5)[1], St, 'left', C.paars);
    B51_laag(ctx, Lz, () => metaText(ctx, 'LANGZAMER DAN ZENUWEN', 785, B51_P(0, 3.5)[1] + 44, C.text2, 'left', 20));
    B51_kolom(ctx, { zenuw: 1, adem: 1, bloed: 1, spijs: 1, uitsch: 1, hormoon: Ho }, { L: { hormoon: Ho }, dimRest: 0.5 });
  },

  // ---------- Samenvatting ----------
  s19(ctx, t, q) { bg(ctx, 'schema');
    const Or = q.on('orgaan', 1, 0.4), Gr = q.on('groep', 1, 0.4), Ze = ramp(t, 0.2, 0.4), Al = q.on('alleen', 1, 0.5);
    B51_lichaam(ctx, t, { licht: Or > 0.5 && Gr < 0.5 ? 'hart' : null, dimRest: 0.4 });
    B51_kolom(ctx, { zenuw: 1, adem: 1, bloed: 1, spijs: 1, uitsch: 1, hormoon: 1 }, { taak: Ze });
    B51_laag(ctx, Al, () => { text(ctx, 'samen', 1500, 860, fTitel(52), C.goud, 'center'); });
  },

  // ---------- Raadsel (blijft staan): kantine-inzet links, lichaam grijs met alleen de beenspier, lege grijze kaartjes in willekeurige volgorde ----------
  s20(ctx, t, q) { bg(ctx, 'schema');
    const Ba = q.on('banaan', 1, 0.4), Uu = q.on('uur', 1, 0.5);
    // kantine-inzet (1 cm = 2,6 px: leerling 1,65 m = 430 px, banaan 18 cm = 47 px)
    B51_kantine(ctx, 60, 100, 420, 520); ctx.save(); roundRect(ctx, 60, 100, 420, 520, 16); ctx.clip();
    persoon(ctx, 'noor', 230, 600, 430, { kijk: 1, outfit: 'sport', pose: 'vasthouden', uit: 'blij', t, hold: (c, x, y) => B51_banaan(c, x + 8, y - 16, 3.6, Ba, -0.5, 1) });
    ctx.restore(); ctx.fillStyle = '#6A5A48'; ctx.fillRect(80, 600, 380, 14);
    metaText(ctx, 'NA DE GYMLES', 270, 680, C.text2, 'center', 24);
    // lichaam: alleen het silhouet, de beenspier goud; banaan-icoon bij de mond
    lichaamOrganen(ctx, 820, 872, 780, { t, hoofd: 'dicht', uit: 'leeg', a: ramp(t, 0.2, 0.5) });
    const HH = 780 / 7.3, top = 872 - 780;
    B51_laag(ctx, Uu, () => { for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(820 + s * 0.34 * HH, top + 4.75 * HH, 0.27 * HH, 0.75 * HH, 0, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.35); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); } });
    naamBij(ctx, 'beenspier', '', 820 + 0.75 * HH, top + 4.75 * HH, Uu, 'left', C.goud);
    tag(ctx, 'een uur later', 820 + 0.75 * HH + 90, top + 4.75 * HH + 70, C.goud, Uu, 'center', 28);
    B51_banaan(ctx, 820 + 0.42 * HH, top + 0.86 * HH, 2.6, Ba, -0.2, 0);
    // zes lege, grijze kaartjes in willekeurige volgorde (geen route, geen pijlen)
    const RV = ['uitsch', 'adem', 'hormoon', 'spijs', 'zenuw', 'bloed'];
    RV.forEach((id, i) => { const K = B51_KOL; ctx.save(); ctx.translate(1240, 110 + i * 84); ctx.scale(0.86, 0.72); B51_kaartje(ctx, id, 0, 0, { grijs: true, v: ramp(t, 0.3 + i * 0.08, 0.4) }); ctx.restore(); });
    // raadselkaart onderaan rechts
    B51_kaart(ctx, 1180, 640, 680, 200, 1, C.goud); metaText(ctx, 'RAADSEL', 1210, 688, C.goud, 'left', 28);
    const Ls = q.on('Langs', 1, 0.4), Zu = q.on('zuurstof', 1, 0.4);
    B51_laag(ctx, 1 - Ls, () => text(ctx, 'Van banaan naar beenspier', 1210, 760, fTekst(40, 700), C.text, 'left'));
    B51_laag(ctx, Ls, () => text(ctx, 'Langs welke stelsels?', 1210, 752, fTekst(40, 700), C.text, 'left'));
    B51_laag(ctx, Zu, () => text(ctx, 'En wie brengt zuurstof?', 1210, 808, fTekst(40, 700), C.text, 'left'));
  },
});
