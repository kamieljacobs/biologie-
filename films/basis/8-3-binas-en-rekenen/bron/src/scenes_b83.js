// Basis biologie 8.3 · Binas en rekenen — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema overal (geen Macro/Micro nodig). Cast: de leerling (noor, practicum), de docent (visser, practicum), een klasgenoot (sam) als figurant; geen namen.
// De tabel 'samenstelling van lucht' en het register zijn gestileerde voorbeelden (label VOORBEELD), geen kopie van een Binas-pagina.

const B83_REG = [['ademhaling', 84], ['bloed', 83], ['eiwitten', 82], ['lucht', 12], ['spieren', 86], ['vitamines', 89], ['zuurstof', 12]];
const B83_LUCHT_KOL = [{ kop: 'GAS', w: 380 }, { kop: 'INGEADEMD', eenheid: '%', w: 340 }];
const B83_LUCHT_RIJ = [['stikstof', '78'], ['zuurstof', '21'], ['argon', '0,9'], ['koolstofdioxide', '0,04']];

Object.assign(SCENES, {
  // titelkaart: Binas en een ademteug (schaal: Binas 30 cm = 300 px, ademteug ± 10 cm = 100 px → zelfde schaal)
  title(ctx, t) { B83_binasBoek(ctx, 1380, 720, 1.0, {}); B83_zak(ctx, 1660, 640, 50, { t, n: 22 }); },

  // ---------- Cold open ----------
  // Schaal links: leerling 1,65 m = 600 px (1 cm = 3,6 px) → ademteug ± 10 cm ≈ 36 px bij de mond; de zoomcirkel toont hem 10× groter.
  s01(ctx, t, q) { bg(ctx, 'schema');
    const r = persoon(ctx, 'noor', 330, 840, 600, { outfit: 'practicum', pose: 'staan', kijk: 1, uit: t > q.at('hoeveel') ? 'denkt' : 'neutraal', t });
    const mx = r && r.hoofd ? r.hoofd.x : 330, my = r && r.hoofd ? r.hoofd.y + r.hoofd.r * 0.55 : 300; // mond
    // inademen: luchtwolkjes stromen van voren naar de mond en verdwijnen erin
    const In = ramp(t, 0.1, 0.4) * (1 - q.on('halve', 1, 0.5));
    B83_laag(ctx, In, () => { for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1, d = (1 - ph) * 170, an = -0.45 + i * 0.3;
      const px = mx + Math.cos(an) * d + 6, py = my + Math.sin(an) * d * 0.5, rr = 4 + 9 * (1 - ph);
      ctx.fillStyle = rgba(B83.gasR, 0.9 * Math.sin(ph * Math.PI)); ctx.beginPath(); ctx.arc(px, py, rr, 0, 6.283); ctx.fill(); } });
    // de ademteug van dichtbij
    const Z = q.on('halve', 1, 0.6), zx = 1010, zy = 430, zr = 300;
    B83_laag(ctx, Z, () => B83_zak(ctx, mx + 22, my, 16, { t, n: 10 }));
    zoomCircle(ctx, zx, zy, zr, mx + 22, my, 'ÉÉN ADEMTEUG · VERGROOT', Z, () => { bg(ctx, 'schema'); B83_zak(ctx, zx, zy + 10, 200, { t, zuurstof: q.on('zuurstof', 1, 0.6) }); });
    chip(ctx, '0,5 L', zx, zy + zr - 50, C.goud, q.on('liter', 1, 0.4), 40);
    // vraag + twee dingen
    const V = q.on('Maar', 1, 0.5);
    B83_laag(ctx, V, () => { B83_kaart(ctx, 1380, 150, 440, 180, 1, C.goud); text(ctx, 'Hoeveel', 1420, 228, fTitel(56), C.text, 'left'); text(ctx, 'zuurstof?', 1420, 296, fTitel(56), C.teal, 'left'); });
    const T1 = q.on('tabel', 1, 0.5), T2 = q.on('som', 1, 0.5);
    // Binas als icoon in een kaartje (zelfde maat als het SOM-kaartje; geen echte schaal naast de leerling)
    B83_laag(ctx, T1, () => { roundRect(ctx, 1426, 586, 148, 148, 18); shape(ctx, rgba(C.fill, 0.9), C.line, 2.5); B83_binasBoek(ctx, 1494, 718, 0.4, {}); metaText(ctx, 'TABEL', 1500, 820, C.text2, 'center', 28); });
    B83_somIcoon(ctx, 1720, 660, 74, T2); B83_laag(ctx, T2, () => metaText(ctx, 'SOM', 1720, 820, C.text2, 'center', 28));
  },

  // ---------- H1 Opzoeken in Binas ----------
  // Schaal: docent 1,70 m = 640 px (1 cm = 3,8 px), labtafel 90 cm = 340 px, Binas 30 cm = 113 px (s = 0,38). Zoomcirkel: hetzelfde boek 4× (s = 1,5).
  s03(ctx, t, q) { bg(ctx, 'schema');
    const vy = 840, ty = vy - 340, bx = 1180;
    B83_tafel(ctx, 1000, 1420, vy, ty);
    const zet = ramp(t, 0, 0.8); // boek zakt op tafel
    B83_binasBoek(ctx, bx, ty - 30 * (1 - zet), 0.38, {});
    persoon(ctx, 'visser', 1650, vy, 640, { outfit: 'practicum', pose: 'wijs', kijk: -1, uit: t < q.at('Dat') ? 'praat' : 'neutraal', t });
    const zx = 520, zy = 420, zr = 330;
    zoomCircle(ctx, zx, zy, zr, bx, ty - 57, 'VAN DICHTBIJ', q.on('Binas', 1, 0.5), () => { bg(ctx, 'schema'); B83_binasBoek(ctx, zx - 30, zy + 230, 1.5, {}); });
    // vier vakken als labels rond het boek (biologie eerst, ons vak)
    const V = [['biologie', 'bio', C.groen, zx - 300, 180], ['natuurkunde', 'natuurkunde', C.teal, zx + 220, 300], ['scheikunde', 'scheikunde', C.oker, zx + 220, 420], ['wiskunde', 'wiskunde', C.koraal, zx + 220, 540]];
    // de vier vakken boven de tafel, buiten de zoomcirkel en de lijnen ervan
    V.forEach(([s, w, col], i) => chip(ctx, s, 1180, 140 + i * 70, col, q.on(w, 1, 0.4), 30));
  },

  s04(ctx, t, q) { bg(ctx, 'schema');
    // links het boek (s = 1,4 → 42 cm hoog in beeld: VERGROOT); achterin licht op
    const Ach = q.on('Achterin', 1, 0.4), Rg = q.on('register', 1, 0.6);
    const bA = 1 - 0.65 * Rg;
    B83_binasBoek(ctx, 330, 760, 1.35, { hl: Ach > 0.5 ? 'register' : null, a: bA });
    // niet vanaf het begin: de eerste bladzijden (voorkant van de snede) lichten koraal op en worden doorgestreept
    { const s = 1.35, b = 210 * s, hB = 300 * s, d = 26 * s, x0 = 330 - b / 2, y0 = 760 - hB, yb = 760, f = 0.3;
      B83_laag(ctx, ramp(t, 0, 0.3) * (1 - Ach) * bA, () => { ctx.fillStyle = rgba(C.koraal, 0.7); ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d * f, y0 + d * 0.6 * f); ctx.lineTo(x0 + b + d * f, yb + d * 0.6 * f - 4); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill(); });
      kruis(ctx, x0 + b + 6, (y0 + yb) / 2, 34, q.on('niet', 1, 0.3) * (1 - Ach), C.koraal); }
    B83_laag(ctx, Ach * (1 - Rg), () => metaText(ctx, 'ACHTERIN', 330 + 150, 330, C.goud, 'left', 30));
    // registerpagina
    const P = Rg, Nr = q.on('nummer', 1, 0.5), Lu = q.on('dat', 1, 0.5);
    B83_laag(ctx, P, () => metaText(ctx, 'VOORBEELD', 1300, 128, C.text2, 'right', 26));
    B83_register(ctx, 640, 150, 660, 640, B83_REG, { a: P, p: ramp(t, q.at('register'), 1.4), nrA: 1, nrHl: Nr, hl: 3, hlp: Lu });
    // a tot z
    B83_laag(ctx, q.on('tot', 1, 0.4) * (1 - Nr), () => { text(ctx, 'a', 600, 300, fTekst(48, 700), C.goud, 'center'); pijl(ctx, 600, 330, 600, 720, C.goud, 1, 3); text(ctx, 'z', 600, 770, fTekst(48, 700), C.goud, 'center'); });
    // geen bladzijde, maar een tabelnummer
    const Bz = q.on('bladzijde', 1, 0.4);
    B83_laag(ctx, Bz, () => { text(ctx, 'blz. 12', 1500, 330, fTekst(52, 700), C.koraal, 'left'); });
    B83_laag(ctx, q.on('bladzijde', 1, 0.3), () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1490, 314); ctx.lineTo(1500 + 180 * ramp(t, q.at('bladzijde') + 0.2, 0.4), 314); ctx.stroke(); });
    B83_laag(ctx, Nr, () => { text(ctx, 'tabel 12', 1500, 470, fTekst(52, 700), C.goud, 'left'); vink_(ctx, 1760, 450, 22, 1, C.groen); });
    // bladeren naar de tabel: miniatuur van de tabelpagina
    const Bl = q.on('blader', 1, 0.6);
    B83_laag(ctx, Bl, () => { roundRect(ctx, 1460, 540, 320, 250, 8); shape(ctx, B83.papier, B83.papierD, 2);
      text(ctx, '12', 1490, 590, `700 34px ${F.meta}`, '#A8780C', 'left'); ctx.fillStyle = rgba(B83.inkt, 0.3); for (let i = 0; i < 5; i++) { ctx.fillRect(1490, 620 + i * 32, 260 - (i % 2) * 70, 10); } });
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    // opengeslagen tabel (gestileerd voorbeeld)
    const kx = 560, ky = 250;
    metaText(ctx, 'TABEL 12 · SAMENSTELLING VAN LUCHT', kx, ky - 40, C.text2, 'left', 28);
    metaText(ctx, 'VOORBEELD', kx + 720, ky - 80, C.text2, 'right', 24);
    const kop = q.on('kop', 1, 0.4), een = q.on('eenheid', 1, 0.4), pr = q.on('procent', 1, 0.4), z = q.on('eenentwintig', 1, 0.4);
    const an = tabel(ctx, kx, ky, B83_LUCHT_KOL, B83_LUCHT_RIJ, { a: 1, hlKop: een > 0.5 ? 1 : null, hl: z > 0.5 ? 1 : null, px: 38, rijH: 70, kopH: 104 });
    // eerst de kop: gouden rand om de kopregel
    B83_laag(ctx, kop * (1 - een), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, kx - 6, ky - 6, an.breed + 12, 116, 14); ctx.stroke(); });
    const kp = an.kop(1);
    B83_laag(ctx, een, () => naamBij(ctx, 'eenheid', '', kp[0] + 190, kp[1] + 40, 1, 'left', C.goud));
    B83_laag(ctx, pr, () => text(ctx, '% = procent', kp[0] + 190, kp[1] + 120, fTekst(44, 700), C.text, 'left'));
    // de ingeademde lucht, links: ademteug met zuurstof
    B83_zak(ctx, 270, 520, 150, { t, zuurstof: z, a: 1 });
    B83_laag(ctx, z, () => { text(ctx, '21 %', 270, 770, fTekst(64, 800), C.goud, 'center'); metaText(ctx, 'ZUURSTOF', 270, 816, C.teal, 'center', 28); });
  },

  // ---------- H2 Rekenen ----------
  // Tijdens de vraag alleen de ademteug met '0,5 L' (geen maatbeker, geen uitkomst).
  s06(ctx, t, q) { bg(ctx, 'schema');
    B83_zak(ctx, 960, 470, 230, { t });
    chip(ctx, '0,5 L', 960, 790, C.goud, 1, 44);
    B83_laag(ctx, q.on('milliliter', 1, 0.4), () => metaText(ctx, 'LITER  →  MILLILITER', 960, 160, C.text2, 'center', 32));
  },

  // Schaal: maatbeker 1 L (1000-streep op 17 cm) = 520 px, alleen schema.
  s08(ctx, t, q) { bg(ctx, 'schema'); B83_antw(ctx, 'antwoord a: 500 mL');
    const bx = 470, by = 840, bh = 520;
    const L1 = q.on('duizend', 1, 0.6), Half = q.on('halve', 1, 0.8), Kw = q.on('Tweehonderdvijftig', 1, 0.8);
    const vul = Kw > 0 ? lerp(500, 250, Kw) : Half > 0 ? lerp(1000, 500, Half) : 1000 * L1;
    const hl = Kw > 0.5 ? 250 : Half > 0.5 ? 500 : L1 > 0.5 ? 1000 : null;
    const lab = Kw > 0.5 ? [[1000, '1000 mL'], [500, '500 mL'], [250, '250 mL']] : [[1000, '1000 mL'], [500, '500 mL']];
    B83_maatbeker(ctx, bx, by, bh, { vul, hl, labels: lab, labelA: ramp(t, 0, 0.3) });
    B83_laag(ctx, q.on('liter', 1, 0.4), () => metaText(ctx, '1 LITER', bx, by - bh * 1.1 - 26, C.text2, 'center', 28));
    B83_laag(ctx, Half * (1 - 0.65 * Kw), () => naamBij(ctx, 'een halve liter', '', bx + 205, by - bh * 0.5 + 12, 1, 'left', Kw > 0.5 ? C.text : C.goud));
    B83_laag(ctx, Kw, () => naamBij(ctx, 'een kwart liter', '', bx + 205, by - bh * 0.25 + 12, 1, 'left', C.goud));
    // regels rechts
    const R = (y, s1, s2, a, col) => B83_laag(ctx, a, () => { text(ctx, s1, 1000, y, fTekst(56, 700), C.text, 'left'); text(ctx, s2, 1440, y, fTekst(56, 700), col, 'left'); });
    const G = q.on('groot', 1, 0.4), Gm = q.on('milligram', 1, 0.4), Tr = q.on('deel', 1, 0.4);
    R(300, 'L  →  mL', '× 1000', G, C.goud);
    R(420, 'g  →  mg', '× 1000', Gm, C.goud);
    R(560, 'mL  →  L', '÷ 1000', Tr, C.goud);
    B83_laag(ctx, G, () => metaText(ctx, 'GROOT → KLEIN', 1000, 240, C.text2, 'left', 26));
    B83_laag(ctx, Tr, () => metaText(ctx, 'KLEIN → GROOT', 1000, 500, C.text2, 'left', 26));
    B83_laag(ctx, Kw, () => { text(ctx, '250 mL = 0,25 L', 1000, 720, fTekst(56, 700), C.goud, 'left'); });
  },

  // Eerst honderd blokjes (21 goud) bij 'per honderd'; bij de vraag alleen de ademteug met '500 mL' en '21 %' (geen vraagteken, geen uitkomst).
  s09(ctx, t, q) { bg(ctx, 'schema');
    const Ph = q.on('honderd', 1, 0.6), E = q.on('eenentwintig', 2, 0.4), Vr = q.on('Hoeveel', 1, 0.5);
    B83_laag(ctx, ramp(t, 0, 0.3) * (1 - Ph) , () => text(ctx, '%', 960, 520, fTitel(260), C.goud, 'center'));
    B83_laag(ctx, Ph * (1 - Vr), () => { B83_blokjes(ctx, 560, 160, 54, 8, { goud: 21, p: ramp(t, q.at('honderd'), 1.2), pg: E });
      text(ctx, '100', 1240, 330, fTekst(72, 800), C.text, 'left'); metaText(ctx, 'BLOKJES', 1240, 380, C.text2, 'left', 28);
      B83_laag(ctx, E, () => { text(ctx, '21', 1240, 540, fTekst(72, 800), C.goud, 'left'); metaText(ctx, 'VAN ELKE 100', 1240, 590, C.goud, 'left', 28); }); });
    B83_laag(ctx, Vr, () => { B83_zak(ctx, 760, 470, 230, { t });
      chip(ctx, '500 mL', 760, 790, C.goud, 1, 44);
      text(ctx, '21 %', 1300, 500, fTekst(120, 800), C.teal, 'center'); metaText(ctx, 'ZUURSTOF', 1300, 570, C.teal, 'center', 30); });
  },

  // Antwoord: de ademteug als 100 blokjes van 5 mL; 21 blokjes goud; rekenstappen rechts.
  s11(ctx, t, q) { bg(ctx, 'schema'); B83_antw(ctx, 'antwoord b: 105 mL', 1, true);
    const D = q.on('Deel', 1, 0.5), Hm = q.on('milliliter', 1, 0.5), V5 = q.on('vijf.', 1, 0.4), K = q.on('keer', 1, 0.5), Hv = q.on('honderdvijf', 1, 0.5);
    B83_meta(ctx, 'ADEMTEUG 500 mL IN 100 BLOKJES', 120, 236, C.text2, 'left', 28);
    B83_blokjes(ctx, 120, 270, 50, 6, { goud: 21, p: 1, pg: K });
    // één blokje (rechtsonder) uitvergroot met '5 mL'
    B83_laag(ctx, V5, () => { const bx = 120 + 9 * 56, by = 270 + 9 * 56; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, bx - 3, by - 3, 56, 56, 8); ctx.stroke();
      roundRect(ctx, bx + 50 - 150, by + 50 - 150, 150, 150, 16); shape(ctx, rgba(C.fill, 0.97), C.goud, 4); text(ctx, '5 mL', bx + 50 - 75, by + 50 - 60, fTekst(48, 800), C.goud, 'center'); });
    const X = 820;
    B83_laag(ctx, D, () => text(ctx, '500 ÷ 100', X, 360, fTekst(64, 700), C.text, 'left'));
    B83_laag(ctx, V5, () => { text(ctx, '= 5 mL', X + 330, 360, fTekst(64, 700), C.goud, 'left'); metaText(ctx, 'PER BLOKJE', X + 340, 410, C.text2, 'left', 26); });
    B83_laag(ctx, K, () => text(ctx, '5 × 21', X, 520, fTekst(64, 700), C.text, 'left'));
    B83_laag(ctx, Hv, () => text(ctx, '= 105 mL', X + 330, 520, fTekst(64, 700), C.goud, 'left'));
    B83_laag(ctx, Hm, () => { B83_kaart(ctx, X - 20, 600, 760, 170, 1, C.goud); text(ctx, '105 mL', X + 20, 712, fTitel(96), C.goud, 'left'); metaText(ctx, 'ZUURSTOF', X + 420, 700, C.teal, 'left', 34); });
  },

  s12(ctx, t, q) { bg(ctx, 'schema');
    const Gn = q.on('geen', 1, 0.4), Dl = q.on('deel', 1, 0.5);
    text(ctx, '21 %', 320, 330, fTekst(96, 800), C.teal, 'center');
    B83_laag(ctx, Gn, () => { text(ctx, '≠', 560, 330, fTekst(96, 800), C.koraal, 'center'); text(ctx, '21 mL', 800, 330, fTekst(96, 800), C.koraal, 'center'); });
    kruis(ctx, 800, 300, 70, Gn, C.koraal);
    // welk deel: 21 van de 100 blokjes, los van het geheel
    B83_blokjes(ctx, 1160, 160, 46, 6, { goud: 21, p: ramp(t, 0, 0.6), pg: 1 });
    B83_laag(ctx, Dl, () => haak(ctx, 1160, 1674, 700, 'een deel van het geheel', C.groen, 1));
    B83_laag(ctx, Dl, () => { text(ctx, 'van 500 mL:', 160, 560, fTekst(48, 600), C.text2, 'left'); text(ctx, '105 mL', 480, 560, fTekst(48, 800), C.goud, 'left'); });
  },

  s13(ctx, t, q) { bg(ctx, 'schema');
    const Et = ramp(t, 0, 0.4), Hk = q.on('gram', 1, 0.4), Ok = q.on('Ook', 1, 0.5);
    metaText(ctx, 'ETIKET · VOORBEELD', 200, 190, C.text2, 'left', 26);
    B83_etiket(ctx, 200, 220, 640, 400, { a: Et, hlKop: Hk });
    B83_laag(ctx, Hk, () => text(ctx, 'per 100 g', 1000, 420, fTekst(72, 700), C.goud, 'left'));
    B83_laag(ctx, Ok, () => { pijl(ctx, 1330, 398, 1440, 398, C.text2, 1, 5, 20); text(ctx, 'ook per honderd', 1470, 420, fTekst(56, 700), C.text, 'left'); });
  },

  // ---------- Samenvatting ----------
  s14(ctx, t, q) { bg(ctx, 'schema');
    const A = [ramp(t, 0, 0.4), q.on('Kijk', 1, 0.4), q.on('En', 2, 0.4)], ys = [250, 480, 710];
    ys.forEach((y, i) => text(ctx, String(i + 1), 150, y + 20, fTitel(64), A[i] > 0.5 ? C.goud : rgba(C.text2, 0.5), 'center'));
    B83_binasBoek(ctx, 330, ys[0] + 90, 0.55, { hl: 'register', a: 0.35 + 0.65 * A[0] });
    B83_laag(ctx, 0.35 + 0.65 * A[1], () => tabel(ctx, 230, ys[1] - 70, [{ kop: 'ZUURSTOF', eenheid: '%', w: 200 }], [], { px: 30, kopH: 100 }));
    B83_laag(ctx, 0.35 + 0.65 * A[2], () => B83_blokjes(ctx, 260, ys[2] - 70, 12, 3, { goud: 21 }));
    B83_laag(ctx, A[0], () => text(ctx, 'register  →  tabelnummer', 560, ys[0] + 20, fTekst(60, 700), C.text, 'left'));
    B83_laag(ctx, A[1], () => text(ctx, 'kijk naar de eenheid in de kop', 560, ys[1] + 20, fTekst(60, 700), C.text, 'left'));
    B83_laag(ctx, A[2], () => text(ctx, 'procent: ÷ 100, × het procent', 560, ys[2] + 20, fTekst(60, 700), C.goud, 'left'));
  },

  // ---------- Raadsel ----------
  // Schaal links: klasgenoot 1,70 m = 560 px (1 cm = 3,3 px); tafel 90 cm; pak 20 cm = 66 px; glas 12 cm = 40 px. Zoomcirkel: zelfde pak en glas 4× (1 cm = 13 px).
  s15(ctx, t, q) { bg(ctx, 'schema');
    const vy = 840, u = 3.3, ty = vy - 90 * u;
    const Pk = q.on('melk', 1, 0.4), Gl = q.on('glas', 1, 0.4), K = q.on('klasgenoot', 1, 0.3);
    B83_tafel(ctx, 300, 700, vy, ty, 1);
    B83_melkpak(ctx, 430, ty, u, {});
    B83_glas(ctx, 560, ty, u, { a: Gl });
    const ps = persoon(ctx, 'sam', 190, vy, 560, { pose: 'wijs', kijk: 1, uit: t > q.at('zegt') ? 'praat' : 'blij', t, a: K });
    // van dichtbij
    const zx = 1010, zy = 470, zr = 240, U = 13;
    zoomCircle(ctx, zx, zy, zr, 470, ty - 40, 'VAN DICHTBIJ', Pk, () => { bg(ctx, 'schema');
      B83_melkpak(ctx, zx - 70, zy + 190, U, { etiket: true, hl: q.on('honderd', 1, 0.4) * (1 - Gl) });
      B83_laag(ctx, Gl, () => { B83_glas(ctx, zx + 128, zy + 190, U); }); });
    B83_laag(ctx, Gl, () => chip(ctx, '250 mL', zx + 128, zy + 10, C.teal, 1, 32));
    // het etiket leesbaar (op het pak zelf is het op echte maat te klein)
    B83_laag(ctx, q.on('honderd', 1, 0.4), () => { B83_kaart(ctx, 800, 66, 420, 150, 1, C.goud); B83_meta(ctx, 'PER 100 mL', 830, 116, C.goud, 'left', 28);
      text(ctx, 'koolhydraten', 830, 184, fTekst(40, 600), C.text, 'left'); text(ctx, '4,7 g', 1190, 184, fTekst(44, 800), C.oker, 'right'); });
    const mond = ps && ps.hoofd ? [ps.hoofd.x + 10, ps.hoofd.y + ps.hoofd.r * 0.55] : [200, 330];
    B83_spraakwolk(ctx, 60, 70, 560, 96, 'Dan zit er 4,7 gram in mijn glas!', q.on('zegt', 1, 0.4), mond[0] + 30, mond[1] - 30, 32);
    // raadselkaart (blijft staan tot het einde)
    const R = q.on('mis', 1, 0.5);
    B83_laag(ctx, R, () => { B83_kaart(ctx, 1380, 250, 470, 440, 1, C.goud); metaText(ctx, 'RAADSEL', 1420, 310, C.goud, 'left', 30); });
    const RG = [['Wat is er mis?', null, 'mis', 390], ['Hoeveel gram zit', 'er echt in het glas?', 'echt', 490]];
    RG.forEach(([a1, a2, w, y]) => B83_laag(ctx, q.on(w, 1, 0.4), () => { text(ctx, a1, 1420, y, fTekst(40, 700), C.text, 'left'); if (a2) text(ctx, a2, 1420, y + 50, fTekst(40, 700), C.text, 'left'); }));
  },
});
