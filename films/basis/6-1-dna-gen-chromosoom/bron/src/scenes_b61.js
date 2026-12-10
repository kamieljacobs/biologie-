// Basis biologie 6.1 · DNA, gen, chromosoom — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema; Macro kort in de keuken (s01, s18), Micro alleen in zoomcirkels. Vergelijking: DNA = kookboek, chromosoom = een deel, gen = één recept.
// Cast (geen namen): de leerling (noor), moeder (linda), vader (rachid), broertje (kind), de docent (visser); raadsel: een tweeling (lotte twee keer, figurant, outfit sport).
// Kleurtaal blok 6: chromosoom van vader donkerblauw B6.vader, van moeder zandgeel B6.moeder, gen goud (B61_band: goud met donkere rand, ook op zandgeel zichtbaar), celkern paars, DNA grijs.
// ECHTE MATEN: leerling 1,65 m · broertje 1,15 m · huidcel ± 15 µm · celkern ± 6 µm · chromosoom ± 5 µm · rode bloedcel ± 8 µm · gladde spiercel ± 100 × 6 µm · DNA uit één kern ± 2 m.

const B61_MATCH = { x: 1000, y: 470, h: 380 }; // eindbeeld s10 = beginbeeld s11 (graphic match)
const B61_ZC = { x: 1000, y: 450, r: 330 };

Object.assign(SCENES, {
  title(ctx, t) { // een paar op het bord-schema, geen schaal (titel)
    const a = ramp(t, 0.3, 0.8);
    B61_chrom(ctx, 1380, 520, 300, { kleur: 'vader', w: 46, gen: 0.3, a });
    B61_chrom(ctx, 1500, 520, 300, { kleur: 'moeder', w: 46, gen: 0.3, a });
    dnaDraad(ctx, 1150, 820, 1750, 820, { w: 30, t, a: a * 0.9 });
  },

  // ---------- Cold open (Macro: keuken; 1 m = 364 px) ----------
  s01(ctx, t, q) {
    const k = B61_keuken(ctx);
    const F = 1, Pak = ramp(t, 0.2, 1.0);
    // de leerling pakt de foto van de koelkast en houdt hem vast
    const hold = (c, x, y) => B61_fotoKlein(c, x, y, 1, -0.1);
    if (Pak < 0.5) B61_fotoKlein(ctx, k.foto[0], k.foto[1], 1);
    persoon(ctx, 'noor', 470, 860, 600, { t, pose: Pak < 0.5 ? 'wijs' : 'vasthouden', kijk: 1, uit: 'blij', hold: Pak >= 0.5 ? hold : null });
    // de foto groot (rechts): de familie (in de foto 1 m = 200 px)
    const fx = 1010, fy = 110, fw = 800, fh = 440;
    const R = B61_familiefoto(ctx, fx, fy, fw, fh, F, t);
    // zoomcirkels: krullen (moeder en dochter), neus (vader en broertje)
    const Kr = q.on('krullen', 1, 0.5), Ne = q.on('neus', 1, 0.5);
    const zc = (cx, cy, ids, src, Z) => zoomCircle(ctx, cx, cy, 140, src[0], src[1], '', Z * F, () => { ctx.fillStyle = B61.fotoIn; ctx.fillRect(cx - 140, cy - 140, 280, 280);
      ids.forEach((id, i) => B61_hoofd(ctx, id, cx + (i ? 62 : -62), cy + 6, 56)); });
    if (R.linda) zc(1180, 735, ['linda', 'noor'], [(R.linda[0] + R.noor[0]) / 2, R.linda[1]], Kr);
    if (R.rachid) zc(1640, 735, ['rachid', 'kind'], [(R.rachid[0] + R.kind[0]) / 2, R.kind[1]], Ne);
    const Pz = q.on('instructies', 1, 0.5);
    B61_laag(ctx, Pz, () => { B61_kaart(ctx, 60, 50, 600, 100, 1, C.goud); text(ctx, 'Waar zitten de instructies?', 360, 118, fTitel(44), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // links de leerling (1 m = 364 px); zoomcirkel: huidcel ± 15 µm, 1 µm = 26 px (huidcel 390 px, kern 156 px)
  s03(ctx, t, q) { bg(ctx, 'schema');
    persoon(ctx, 'noor', 300, 860, 600, { t, kijk: 1 });
    const wang = [330, 340];
    const Z = q.on('Zoom', 1, 0.6), C1 = q.on('één', 1, 0.6);
    const kernA = q.on('celkern', 1, 0.5);
    zoomCircle(ctx, B61_ZC.x, B61_ZC.y, B61_ZC.r, wang[0], wang[1], 'HUIDCEL · ± 15 µm', Z, () => { bg(ctx, 'micro');
      // eerst huid (veel cellen naast elkaar), dan één cel groot
      const s = lerp(9, 26, ease(C1));
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (C1 > 0.6 && (i || j)) continue; B61_huidcel(ctx, B61_ZC.x + i * 15.5 * s, B61_ZC.y + j * 13.6 * s + (i % 2) * 6 * s, s, { t, draden: 0 }); }
    });
    B61_laag(ctx, kernA * (1 - Z), () => metaText(ctx, 'IN DE CELKERN: DE INSTRUCTIES', 960, 200, C.grain, 'center', 30));
    naamBij(ctx, 'celkern', '', B61_ZC.x + 110, B61_ZC.y - 90, C1, 'left');
  },

  // zoomcirkel: celkern ± 6 µm (1 µm = 80 px: kern 480 px breed)
  s04(ctx, t, q) { bg(ctx, 'schema');
    const Dr = q.on('draad', 1, 0.8), Kb = q.on('kookboek', 1, 0.5), V = q.on('code', 1, 0.5);
    // links klein de huidcel waar we vandaan komen (1 µm = 14 px)
    const hc = B61_huidcel(ctx, 260, 460, 14, { t, licht: true, draden: 0 });
    metaText(ctx, 'HUIDCEL', 260, 600, C.grain, 'center', 24);
    zoomCircle(ctx, B61_ZC.x, B61_ZC.y, B61_ZC.r, hc.kern[0], hc.kern[1], 'CELKERN · ± 6 µm', 1, () => { bg(ctx, 'micro');
      _b6kern(ctx, B61_ZC.x, B61_ZC.y, 240, 1, { stip: true });
      B61_draden(ctx, B61_ZC.x, B61_ZC.y, 240, Dr, t, 12);
    });
    naamBij(ctx, 'DNA', 'lange, dunne draad', B61_ZC.x - B61_ZC.r - 30, B61_ZC.y - 200, q.on('DNA', 1, 0.5), 'right', C.text);
    // kaartje: als een kookboek
    B61_laag(ctx, Kb, () => { B61_kaart(ctx, 1440, 140, 400, 330, 1); B61_boek(ctx, 1640, 290, 230, {}); text(ctx, 'als een kookboek', 1640, 440, fTekst(32, 600), C.text, 'center'); });
    // de code: vier letters
    B61_laag(ctx, V, () => { B61_kaart(ctx, 1440, 520, 400, 200, 1); text(ctx, 'code van vier letters', 1640, 575, fTekst(28, 600), C.text2, 'center');
      ['A', 'T', 'C', 'G'].forEach((l, i) => { const x = 1520 + i * 80; circ(ctx, x, 645, 32, B6.base[l], '#121A26', 2); text(ctx, l, x, 658, fTekst(36, 800), l === 'G' ? C.text : '#121A26', 'center'); }); });
  },

  // niet op schaal in dikte: leerling 1,65 m en de draad 2 m (1 m = 300 px); zoomcirkel kern ± 6 µm
  s05(ctx, t, q) { bg(ctx, 'schema');
    const vy = 860, m = 300, U = q.on('Uitgerold', 1, 1.8), La = q.on('Langer', 1, 0.5);
    persoon(ctx, 'noor', 360, vy, 1.65 * m, { t, kijk: 1, uit: La > 0.5 ? 'verbaasd' : 'neutraal' });
    // de draad loopt van de vloer omhoog tot 2 m
    const top = vy - 2 * m * ease(U);
    if (U > 0.01) dnaDraad(ctx, 640, vy, 640, top, { w: 18, t });
    // meetlat
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(720, vy); ctx.lineTo(720, vy - 2 * m); ctx.stroke();
    [0, 1, 2].forEach(k => { ctx.beginPath(); ctx.moveTo(712, vy - k * m); ctx.lineTo(730, vy - k * m); ctx.stroke(); text(ctx, k + ' m', 744, vy - k * m + 10, fTekst(28, 600), C.text2, 'left'); }); ctx.restore();
    naamBij(ctx, 'ongeveer 2 m', 'DNA uit één celkern', 810, vy - 2 * m + 70, q.on('twee', 1, 0.5), 'left', C.goud);
    // ... en dat past in een kern die je niet kunt zien
    const P = q.on('past', 1, 0.6);
    zoomCircle(ctx, 1530, 430, 260, 1530, 430, 'CELKERN · ± 6 µm', P, () => { bg(ctx, 'micro'); _b6kern(ctx, 1530, 430, 190, 1, {}); B61_draden(ctx, 1530, 430, 190, 1, t, 12); });
    B61_kaart(ctx, 800, 730, 400, 70, 1); text(ctx, 'dikte van de draad niet op schaal', 1000, 774, fTekst(24, 600), C.text2, 'center');
  },

  // vraag 1: alleen de huidcel met kern en het (dichte) kookboek; geen andere cellen, geen haar, geen bloed
  s06(ctx, t, q) { bg(ctx, 'schema');
    persoon(ctx, 'noor', 300, 860, 600, { t, kijk: 1, uit: 'denk', pose: 'denk' });
    zoomCircle(ctx, B61_ZC.x, B61_ZC.y, B61_ZC.r, 330, 340, 'HUIDCEL', 1, () => { bg(ctx, 'micro'); B61_huidcel(ctx, B61_ZC.x, B61_ZC.y, 26, { t, draden: 1 }); });
    B61_kaart(ctx, 1490, 300, 330, 300, 1); B61_boek(ctx, 1655, 430, 200, {}); text(ctx, 'als een kookboek', 1655, 570, fTekst(28, 600), C.text2, 'center');
  },

  s08(ctx, t, q) { bg(ctx, 'schema'); B61_antw(ctx, 'antwoord c: in bijna al haar cellen');
    persoon(ctx, 'noor', 300, 860, 600, { t, kijk: 1, uit: 'blij' });
    zoomCircle(ctx, B61_ZC.x, B61_ZC.y, B61_ZC.r, 330, 340, 'HUIDCEL', 1, () => { bg(ctx, 'micro'); B61_huidcel(ctx, B61_ZC.x, B61_ZC.y, 26, { t, draden: 1, licht: q.on('DNA', 1, 0.4) > 0.5 }); });
    naamBij(ctx, 'DNA', 'ook voor krullen', B61_ZC.x + 30, B61_ZC.y + 150, q.on('DNA', 1, 0.5), 'center');
    B61_kaart(ctx, 1490, 300, 330, 300, 1); B61_boek(ctx, 1655, 430, 200, {}); text(ctx, 'als een kookboek', 1655, 570, fTekst(28, 600), C.text2, 'center');
  },

  // drie celsoorten en een rode bloedcel op dezelfde schaal: 1 µm = 9 px (huidcel 135 px, rode bloedcel 72 px, spiercel 900 × 54 px); boeken = iconen in kaartjes
  s09(ctx, t, q) { bg(ctx, 'schema');
    const s = 12, Hu = ramp(t, 0, 0.4), Sp = q.on('spiercel', 1, 0.5), Bl = q.on('bladzijden', 1, 0.6), Ro = q.on('Rode', 1, 0.5);
    const cel = [[300, 450], [960, 450], [900, 720]];
    B61_huidcel(ctx, cel[0][0], cel[0][1], s, { t, a: Hu });
    naamBij(ctx, 'huidcel', '', cel[0][0], cel[0][1] + 130, Hu, 'center');
    zenuwcel(ctx, 820, 450, 0.6, { t, a: Sp, L: 900 });
    naamBij(ctx, 'zenuwcel', '', 820, 580, Sp, 'center');
    B61_spiercel(ctx, cel[2][0], cel[2][1], s, { t, a: Sp });
    naamBij(ctx, 'spiercel', '', cel[2][0], cel[2][1] + 90, Sp, 'center');
    // boekjes boven de cellen: hetzelfde boek, telkens een andere bladzijde open
    const boek = (x, y, b, a) => { B61_laag(ctx, a, () => { B61_kaart(ctx, x - 110, y - 80, 220, 160, 1); B61_boek(ctx, x, y, 180, { open: Bl > 0.5 ? 1 : 0, blz: b }); }); };
    boek(300, 230, 0, Hu); boek(820, 230, 1, Sp); boek(170, 720, 3, Sp);
    // rode bloedcel: geen kern, geen boek
    B61_laag(ctx, Ro, () => { _b5rbc(ctx, 1600, 450, 48, 0.3, 0.35, B5.rood); });
    naamBij(ctx, 'rode bloedcel', 'geen kern', 1600, 560, Ro, 'center');
    metaText(ctx, 'schaal: 10 µm', 1700, 120, C.text2, 'right', 22); ctx.save(); ctx.strokeStyle = C.text2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1760, 112); ctx.lineTo(1880, 112); ctx.stroke(); ctx.restore();
  },

  // ---------- H2 ----------
  // zoomcirkel: kern ± 6 µm (1 µm = 80 px); de draden rollen op tot staafjes; dan één chromosoom ± 5 µm (380 px: 1 µm = 76 px)
  s10(ctx, t, q) { bg(ctx, 'schema');
    const Op = q.on('opgerold', 1, 2.0), Ch = q.on('chromosoom', 1, 0.8), De = q.on('deel', 1, 0.5);
    zoomCircle(ctx, B61_ZC.x, B61_ZC.y, B61_ZC.r, 260, 460, Ch > 0.5 ? 'CHROMOSOOM · ± 5 µm' : 'CELKERN · ± 6 µm', 1, () => { bg(ctx, 'micro');
      celkernMetChromosomen(ctx, B61_ZC.x, B61_ZC.y, 240, { kleur: false, uitgerold: 1 - Op, t, a: 1 - Ch });
      B61_chrom(ctx, B61_MATCH.x, B61_MATCH.y, B61_MATCH.h * Ch + 60 * (1 - Ch), { w: 64, a: Ch });
    });
    B61_huidcel(ctx, 260, 460, 14, { t, licht: true, draden: 0 });
    naamBij(ctx, 'chromosoom', 'opgerold stuk DNA', B61_MATCH.x + 80, B61_MATCH.y - 40, Ch, 'left');
    // kookboek → losse delen
    B61_laag(ctx, De, () => { B61_kaart(ctx, 1420, 520, 440, 280, 1); B61_delen(ctx, 1640, 640, 360, 170, { n: 9, licht: 4, uit: De }); text(ctx, 'een deel van het boek', 1640, 770, fTekst(28, 600), C.text2, 'center'); });
  },

  // bord (1 m = 365 px): de docent legt 46 staafjes in 23 paren; graphic match vanuit s10
  s11(ctx, t, q) { bg(ctx, 'schema');
    B61_bord(ctx, 110, 120, 1260, 690, 1);
    persoon(ctx, 'visser', 1640, 860, 620, { t, pose: 'wijs', kijk: -1, uit: 'praat' });
    metaText(ctx, 'tekening op het bord · een chromosoom is echt ± 2–10 µm', 740, 860, C.text2, 'center', 22);
    const P = B61_bordParen(230), Z = q.on('zesenveertig', 1, 1.6), D = q.on('drieëntwintig', 1, 1.0), Tw = q.on('tweetal', 1, 0.5);
    // het staafje uit s10 vliegt naar zijn plek (paar 1, vader)
    const mv = ramp(t, 0.15, 1.2), p0 = P[0];
    const x = lerp(B61_MATCH.x, p0.x - 22, ease(mv)), y = lerp(B61_MATCH.y, p0.y, ease(mv)), h = lerp(B61_MATCH.h, p0.h, ease(mv));
    // de andere staafjes: eerst los (46), dan in paren schuiven
    P.forEach((p, i) => [0, 1].forEach(m => { if (i === 0 && m === 0) return; const k = i * 2 + m, a = ramp(t, q.at('zesenveertig') - 0.6 + k * 0.03, 0.3);
      const los = (hash(k * 3 + 1) - 0.5) * 50, d = lerp(34 + los, 22, ease(D)); B61_chrom(ctx, p.x + (m ? d : -d), p.y, p.h, { kleur: m ? 'moeder' : 'vader', w: 18, a }); }));
    chromosoom(ctx, x, y, h, { kleurHex: _b6mix(B6.chrom, B6.vader, mv), w: lerp(64, 18, ease(mv)) });
    B61_laag(ctx, Z, () => metaText(ctx, '46 chromosomen', 740, 172, C.text2, 'center', 26));
    B61_laag(ctx, D, () => metaText(ctx, '23 paren', 740, 790, C.goud, 'center', 28));
    // één paar met gouden rand + naam
    const pp = P[2]; B61_laag(ctx, Tw, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, pp.x - 52, pp.y - pp.h * 0.38 - 16, 104, pp.h + 32, 12); ctx.stroke(); });
    naamBij(ctx, 'chromosomenpaar', '', pp.x, pp.y + pp.h * 0.62 + 52, Tw, 'center');
  },

  s12(ctx, t, q) { bg(ctx, 'schema');
    B61_bord(ctx, 110, 120, 1260, 690, 1);
    const Wi = q.on('wijst', 1, 0.4), Mo = ramp(t, q.at('moeder') - 0.25, 0.3), Va = ramp(t, q.at('vader') - 0.25, 0.3), He = q.on('helft', 1, 0.5), Li = q.on('Ook', 1, 0.5);
    // de docent wijst schuin omhoog naar het laatste paar van de bovenste rij (hand bij het paar)
    persoon(ctx, 'visser', 1570, 860, 620, { t, pose: Wi > 0.5 ? 'wijsOmhoog' : 'staan', kijk: -1, uit: 'praat' });
    metaText(ctx, 'tekening op het bord · een chromosoom is echt ± 2–10 µm', 740, 860, C.text2, 'center', 22);
    const P = B61_bordParen(230), sel = 11, ps = P[sel];
    P.forEach((p, i) => [0, 1].forEach(m => { const li = i === sel && ((m === 1 && Mo > 0.5) || (m === 0 && Va > 0.5)); B61_chrom(ctx, p.x + (m ? 22 : -22), p.y, p.h, { kleur: m ? 'moeder' : 'vader', w: 18, licht: li }); }));
    const ly = ps.y - ps.h * 0.38 + ps.h + 48; // tussen de twee rijen, onder het eigen staafje
    naamBij(ctx, 'van vader', '', ps.x - 12, ly, Va, 'right', '#86A9D6');
    naamBij(ctx, 'van moeder', '', ps.x + 12, ly, Mo, 'left', B6.moeder);
    // spreekballon van de docent (zij zegt het hardop)
    B61_spreek(ctx, 1440, 40, 440, 96, 'Eén van moeder, één van vader!', 1600, 250, B61_fase(t, q.at('wijst') + 0.3, q.at('helft')), 30);
    B61_laag(ctx, He, () => { tag(ctx, '23 van moeder', 520, 770, B6.moeder, 1, 'center', 32); tag(ctx, '23 van vader', 960, 770, B6.vader, 1, 'center', 32); });
    // ook als je meer op je moeder lijkt: moeder en dochter in een kaartje
    B61_laag(ctx, Li, () => { B61_kaart(ctx, 1400, 30, 420, 190, 1); ctx.save(); roundRect(ctx, 1410, 40, 400, 170, 12); ctx.clip(); ctx.fillStyle = B61.fotoIn; ctx.fillRect(1410, 40, 400, 170); B61_hoofd(ctx, 'linda', 1540, 115, 50); B61_hoofd(ctx, 'noor', 1680, 120, 48); ctx.restore(); });
  },

  // één chromosoom groot (± 5 µm, 1 µm = 104 px), een boekdeel met recepten, een stukje DNA → eiwit
  s13(ctx, t, q) { bg(ctx, 'schema');
    const Re = q.on('recepten', 1, 0.5), Ge = q.on('gen', 1, 0.5), St = q.on('stukje', 1, 0.6), Ei = q.on('eiwit', 1, 0.5), Bo = q.on('bouwstoffen', 1, 0.5), Eg = q.on('eigenschap', 1, 0.5);
    zoomCircle(ctx, 330, 470, 300, 330, 470, 'CHROMOSOOM · ± 5 µm', 1, () => { bg(ctx, 'micro'); B61_chrom(ctx, 330, 470, 520, { kleur: 'vader', w: 84, gen: 0.22, genA: Ge }); });
    naamBij(ctx, 'gen', '', 400, 470 - 520 * 0.38 + 0.22 * 520 + 12, Ge, 'left', C.goud);
    // boekdeel open: één recept goud
    B61_laag(ctx, Re, () => { B61_kaart(ctx, 720, 140, 440, 330, 1); B61_boek(ctx, 940, 290, 340, { open: 1, blz: 2, goud: Ge > 0.5 ? 8 : -1 }); text(ctx, 'één recept = één gen', 940, 450, fTekst(28, 600), Ge > 0.5 ? C.goud : C.text2, 'center'); });
    // stukje DNA met het gen → eiwit
    B61_laag(ctx, St, () => { dnaDraad(ctx, 760, 640, 1240, 640, { w: 34, gen: [0.3, 0.7], t }); naamBij(ctx, 'gen', 'stukje DNA', 1000, 715, 1, 'center', C.goud); });
    pijl(ctx, 1280, 640, 1400, 640, C.line, Ei, 4, 18);
    B61_eiwit(ctx, 1560, 630, 1.4, Ei, t); naamBij(ctx, 'eiwit', '', 1560, 760, Ei, 'center');
    B61_laag(ctx, Bo, () => tag(ctx, 'bouwstof', 1560, 520, C.teal, 1, 'center', 28));
    B61_laag(ctx, Eg, () => tag(ctx, 'deel van een eigenschap', 1560, 220, C.goud, 1, 'center', 30));
  },

  // vraag 2: alleen een donkerblauw en een zandgeel chromosoom, zonder gouden bandjes, zonder krullen
  s14(ctx, t, q) { bg(ctx, 'schema');
    zoomCircle(ctx, 960, 450, 330, 960, 450, 'CHROMOSOMEN', 1, () => { bg(ctx, 'micro'); B61_chrom(ctx, 880, 470, 440, { kleur: 'vader', w: 72 }); B61_chrom(ctx, 1040, 470, 440, { kleur: 'moeder', w: 72 }); });
  },

  s16(ctx, t, q) { bg(ctx, 'schema'); B61_antw(ctx, 'antwoord a: meer genen, op meer chromosomen');
    const G = q.on('meer', 1, 1.0);
    const R = B61_rij(ctx, 420, 560, 420, { genA: G, gap: 120 });
    naamBij(ctx, 'genen voor krullen', 'op verschillende chromosomen', 960, 860 - 40, q.on('verschillende', 1, 0.5), 'center', C.goud);
    metaText(ctx, 'enkele van de 23 paren · sterk vergroot', 960, 260, C.text2, 'center', 24);
  },

  s17(ctx, t, q) { bg(ctx, 'schema');
    const Re = ramp(t, 0, 0.4), Me = q.on('meer', 1, 0.6), Ou = q.on('ouders', 1, 0.6), Er = q.on('erfelijke', 1, 0.5);
    // één recept in een deel: gen ≠ chromosoom
    B61_laag(ctx, Re * (1 - Me), () => { B61_kaart(ctx, 560, 200, 800, 420, 1); B61_delen(ctx, 760, 420, 300, 260, { n: 5, licht: 2 }); B61_boek(ctx, 1160, 400, 300, { open: 1, blz: 2, goud: 8 });
      naamBij(ctx, 'deel = chromosoom', '', 760, 590, 1, 'center'); naamBij(ctx, 'één recept = gen', '', 1160, 590, 1, 'center', C.goud); });
    // meer genen samen
    B61_laag(ctx, Me * (1 - Ou), () => { B61_rij(ctx, 420, 560, 380, { genA: 1, gap: 120 }); });
    // van je ouders: moeder en vader → de leerling
    B61_laag(ctx, Ou, () => { const y = 520; B61_kaart(ctx, 260, 250, 1400, 470, 1);
      ctx.save(); roundRect(ctx, 270, 260, 1380, 450, 14); ctx.clip(); ctx.fillStyle = B61.fotoIn; ctx.fillRect(270, 260, 1380, 450);
      B61_hoofd(ctx, 'linda', 520, y - 40, 90); B61_hoofd(ctx, 'rachid', 860, y - 40, 92); B61_hoofd(ctx, 'noor', 1400, y - 40, 88); ctx.restore();
      naamBij(ctx, 'moeder', '', 520, 690, 1, 'center', B6.moeder); naamBij(ctx, 'vader', '', 860, 690, 1, 'center', '#86A9D6');
      pijl(ctx, 1000, y - 60, 1230, y - 60, C.line, 1, 5, 20); metaText(ctx, 'via het DNA', 1115, y - 90, C.text2, 'center', 22); });
    B61_laag(ctx, Er, () => tag(ctx, 'erfelijke eigenschap', 960, 200, C.goud, 1, 'center', 36));
  },

  // ---------- Samenvatting: terug in de keuken; per zin één beeld erbij ----------
  s18(ctx, t, q) {
    const k = B61_keuken(ctx);
    persoon(ctx, 'noor', 300, 860, 600, { t, pose: 'vasthouden', kijk: 1, uit: 'blij', hold: (c, x, y) => B61_fotoKlein(c, x, y, 1, -0.1) });
    // dimmen van de keuken achter de kaartjes niet nodig: de kaartjes staan op het aanrecht-deel
    B61_kaart(ctx, 600, 90, 1280, 760, 0.0);
    const zc = (i, cue, n, cap, fn) => { const a = q.on(cue, n, 0.5); const P = [[1020, 250], [1340, 250], [1660, 250], [1180, 590], [1500, 590]][i];
      zoomCircle(ctx, P[0], P[1], 130, P[0], P[1], '', a, () => { bg(ctx, 'micro'); fn(P[0], P[1]); }); naamBij(ctx, cap, '', P[0], P[1] + 172, a, 'center'); };
    zc(0, 'kern', 1, 'DNA in de kern', (x, y) => { _b6kern(ctx, x, y, 110, 1, {}); B61_draden(ctx, x, y, 110, 1, t, 8); });
    zc(1, 'opgerold', 1, 'chromosoom', (x, y) => B61_chrom(ctx, x, y + 10, 200, { kleur: '#AEB8C8', w: 34 }));
    zc(2, 'drieëntwintig', 1, '23 paren', (x, y) => celkernMetChromosomen(ctx, x, y, 128, { t }));
    zc(3, 'moeder', 1, 'vader + moeder', (x, y) => { B61_chrom(ctx, x - 26, y + 10, 200, { kleur: 'vader', w: 34 }); B61_chrom(ctx, x + 26, y + 10, 200, { kleur: 'moeder', w: 34 }); });
    zc(4, 'stukje', 1, 'gen', (x, y) => { B61_chrom(ctx, x - 40, y + 10, 200, { kleur: 'vader', w: 34, gen: 0.25 }); B61_eiwit(ctx, x + 60, y + 10, 0.7, q.on('instructie', 1, 0.5), t); });
  },

  // ---------- Raadsel (blijft staan) ----------
  // tweeling (figuranten, lotte twee keer, outfit sport; 1 m = 364 px): links 1,62 m met litteken op de knie, rechts 1,74 m; geen labels, geen sport, geen eten
  s19(ctx, t, q) { bg(ctx, 'schema');
    const Tw = q.on('tweeling', 1, 0.3), Li = q.on('litteken', 1, 0.5);
    const vy = 860, L = CAST.lotte.lengte || 1;
    const fig = (x, hm) => { const h = hm * 364 / L; persoon(ctx, 'lotte', x, vy, h, { t, outfit: 'sport', kijk: x < 960 ? 1 : -1, a: Tw }); return h * L; };
    const h1 = fig(780, 1.62);
    // langere tweeling: zelfde hoofd en romp, alleen de benen langer (1,74 m)
    { const h = 1.62 * 364 / L, dl = (1.74 - 1.62) * 364, hh2 = h * L / 6.1, heupN = vy - h * L + hh2 * 3.45, heupS = heupN - dl, k = (vy - heupS) / (vy - heupN);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, heupS + 1); ctx.clip(); persoon(ctx, 'lotte', 1140, vy - dl, h, { t, outfit: 'sport', kijk: -1, a: Tw }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, heupS, W, H); ctx.clip(); ctx.translate(0, vy); ctx.scale(1, k); ctx.translate(0, -vy); persoon(ctx, 'lotte', 1140, vy, h, { t, outfit: 'sport', kijk: -1, a: Tw }); ctx.restore(); }
    // knie links-van-de-kijker van de linker tweeling
    const hh = h1 / 6.1, heup = vy - h1 + hh * 3.45, knie = heup + (vy - heup) * 0.47;
    B61_litteken(ctx, 780 - hh * 0.36, knie, hh * 0.9, Li * Tw);
    B61_laag(ctx, q.on('raadsel', 1, 0.5), () => { B61_kaart(ctx, 760, 70, 400, 100, 1, C.goud); text(ctx, 'Raadsel', 960, 140, fTitel(54), C.text, 'center'); });
  },
});
