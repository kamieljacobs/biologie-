// Basis biologie 1.3 Ordenen: soorten en rijken — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema. Micro alleen in het microscoopvak van s15. Cast: de leerling = Noor (outfit school), de docent = mevrouw Visser (outfit practicum), zonder naam.
// Schaal (storyboard.md): s05/s07 Noor ± 163 cm = 582 px → 3,57 px/cm: chihuahua 18 cm = 64 px, Duitse herder 60 cm = 214 px, pup ± 25 cm = 90 px.
// s15: 2 px/µm: pantoffeldiertje 200 µm = 400 px, bacterie 2 µm = 4 px (inzetcirkel 100× verder). s17: paard 160 cm en ezel 120 cm op dezelfde schaal.

const B13_KW = 130, B13_KH = 170;
const B13_KP = { mens: [520, 250], eik: [760, 250], gist: [1000, 250], bacterie: [1240, 250],
  merel: [640, 440], paddenstoel: [880, 440], brood: [1120, 440], pantoffel: [1360, 440] };
const B13_NAAM = { mens: 'mens', eik: 'eik', gist: 'gist', bacterie: 'bacterie', merel: 'merel', paddenstoel: 'paddenstoel', brood: 'broodschimmel', pantoffel: 'pantoffeldiertje' };
const B13_RIJKVAN = { mens: 'dieren', merel: 'dieren', eik: 'planten', paddenstoel: 'schimmels', gist: 'schimmels', brood: 'schimmels', bacterie: 'bacterien', pantoffel: 'protisten' };
const B13_bakPos = r => B13_BAKPOS.find(b => b.r === r);
// teken één tafelkaartje; u = 0 op zijn plek, 1 in de bak (bak = rijk, i = stapelnummer in de bak)
function B13_tk(ctx, k, u = 0, o = {}) { const p = B13_KP[k], b = B13_bakPos(o.bak || B13_RIJKVAN[k]), i = o.i || 0;
  const tx = b.x - 40 + i * 30, ty = b.y - 20 + i * 8, e = ease(u), lift = Math.sin(Math.PI * e) * 60;
  const x = o.x != null ? o.x : lerp(p[0], tx, e), y = o.y != null ? o.y : lerp(p[1], ty, e) - lift, s = o.s != null ? o.s : lerp(1, 0.62, e);
  B13_kaart(ctx, x, y, B13_KW * s, B13_KH * s, B13_PLAATJE[k], B13_NAAM[k].length > 11 && s < 0.8 ? '' : B13_NAAM[k], { a: o.a == null ? 1 : o.a, rot: o.rot || (hash(p[0]) - 0.5) * 0.12 * (1 - e), glow: o.glow || 0 }); }
const B13_zw = (ctx, t, x0, x1) => x0; // reserve

Object.assign(SCENES, {
  title(ctx, t) { // kaartjes waaieren rechts
    ['merel', 'eik', 'paddenstoel', 'pantoffel', 'mens'].forEach((k, i) => { const an = (i - 2) * 0.22 + Math.sin(t * 0.6 + i) * 0.02;
      B13_kaart(ctx, 1560 + Math.sin(an) * 520, 1260 - Math.cos(an) * 520, 160, 210, B13_PLAATJE[k], B13_NAAM[k], { rot: an }); }); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx); B13_bakken(ctx, { naam: 0 }); B13_mensen(ctx, t, { noor: { uit: 'verbaasd' }, visser: { uit: 'blij' } });
    const W0 = q.on('ordenen', 1, 1.1), keys = Object.keys(B13_KP);
    keys.forEach((k, i) => { const p = B13_KP[k], d = ease(clamp(W0 * 1.4 - i * 0.05, 0, 1)), sx = 960 + (i - 3.5) * 6, sy = 360 - i * 4;
      B13_kaart(ctx, lerp(sx, p[0], d), lerp(sy, p[1], d), B13_KW, B13_KH, B13_PLAATJE[k], B13_NAAM[k], { rot: lerp((i - 3.5) * 0.06, (hash(p[0]) - 0.5) * 0.12, d) }); });
    const M = ramp(t, 0.1, 0.6); B13_a(ctx, M * (1 - W0), () => { roundRect(ctx, 760, 40, 400, 70, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'miljoenen soorten', 960, 88, fTekst(36, 800), C.text, 'center'); });
    const B = q.on('bioloog', 1, 0.5); B13_a(ctx, B, () => { roundRect(ctx, 800, 30, 320, 70, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'JIJ SORTEERT', 960, 78, fTekst(34, 800), C.goud, 'center'); }); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema');
    const N = q.on('jongen', 1, 0.6), L = q.on('later', 1, 0.8), V = q.on('vruchtbare', 1, 0.6), G = q.on('genoeg', 1, 0.5), L2 = ramp(t, q.at('later') + 0.6, 0.6);
    // sorteerregel centraal bovenin
    B13_a(ctx, ramp(t, 0.1, 0.5), () => { roundRect(ctx, 610, 40, 700, 200, 20); shape(ctx, rgba('#22314E', 0.98), C.goud, 3); metaText(ctx, 'SORTEERREGEL', 960, 86, C.goud, 'center', 26);
      B13_a(ctx, N, () => text(ctx, '1  samen jongen krijgen', 960, 146, fTekst(40, 800), C.text, 'center'));
      B13_a(ctx, L2, () => text(ctx, '2  die jongen ook jongen', 960, 206, fTekst(40, 800), C.text, 'center'));
      B13_a(ctx, G * (1 - L2), () => vraagteken(ctx, 960, 214, 1, 60)); });
    // het merelpaar groot links
    const tak = (x0, x1, y) => { ctx.strokeStyle = '#6A4A30'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y - 26, x1, y + 6); ctx.stroke(); };
    tak(130, 800, 500); B13_merel(ctx, 340, 455, 290, { kijk: 1, man: true, t }); B13_merel(ctx, 610, 458, 270, { kijk: -1, man: false, t });
    B13_nest(ctx, 470, 740, 320, 3, { a: N, t });
    pijl(ctx, 700, 700, 1150, 620, C.goud, L, 6, 24);
    B13_a(ctx, L, () => { tak(1120, 1790, 500); B13_merel(ctx, 1330, 455, 290, { kijk: 1, man: true, t }); B13_merel(ctx, 1600, 458, 270, { kijk: -1, man: false, t });
      B13_nest(ctx, 1460, 740, 320, 3, { a: L2, t }); metaText(ctx, 'DE JONGEN, LATER', 1460, 330, C.text2, 'center', 26); });
    B13_a(ctx, V, () => { roundRect(ctx, 640, 790, 640, 76, 18); shape(ctx, rgba(C.bgSchema, 0.96), C.goud, 2.5); text(ctx, 'vruchtbare nakomelingen', 960, 842, fTekst(40, 800), C.goud, 'center'); }); },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const M = q.on('jongen', 2, 0.8), E = q.on('soort', 1, 0.7);
    const xa = lerp(760, 940, E), xb = lerp(1160, 980, E);
    B13_kaart(ctx, xa, 430, 260, 340, B13_PLAATJE.merel, 'merel ♂', { rot: lerp(-0.08, -0.04, E) });
    B13_kaart(ctx, xb, 440 - 14 * E, 260, 340, B13_PLAATJE.merelV, 'merel ♀', { rot: lerp(0.08, 0.04, E) });
    B13_nest(ctx, 960, 780, 160, 3, { a: ramp(t, 0.2, 0.5) * (1 - E), t });
    B13_a(ctx, M * (1 - E), () => metaText(ctx, 'JONGEN → JONGEN', 960, 680, C.groen, 'center', 28));
    B13_a(ctx, E, () => { tag(ctx, 'één soort', 960, 700, C.goud, 1, 'center', 40); vink_(ctx, 1170, 300, 30, 1); }); },

  s05(ctx, t, q) { bg(ctx, 'schema'); const voet = 860, nx = 600;
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(300, voet); ctx.lineTo(1650, voet); ctx.stroke();
    persoon(ctx, 'noor', nx, voet, 600, { kijk: 1, t, uit: 'neutraal', pose: t > q.at('denk') ? 'denk' : 'staan' });
    const pxcm = 582 / 163, Ci = q.on('chihuahua', 1, 0.5), He = q.on('herder', 1, 0.5);
    B13_hond(ctx, 880, voet, 18 * pxcm, 'chi', { a: Ci, t });
    B13_hond(ctx, 1240, voet, 60 * pxcm, 'herder', { a: He, t });
    naamBij(ctx, 'chihuahua', '± 18 cm hoog', 900, voet - 18 * pxcm * 1.8 - 30, Ci, 'center');
    naamBij(ctx, 'Duitse herder', '± 60 cm hoog', 1300, voet - 60 * pxcm * 1.45 - 40, He, 'center');
    // hoogtelijnen naar het been van de leerling
    const K = q.on('kuit', 1, 0.5), Kn = q.on('knie', 1, 0.5);
    [[18, K, 'kuit'], [60, Kn, 'knie']].forEach(([cm, a, lab]) => B13_a(ctx, a, () => { const y = voet - cm * pxcm; ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(C.goud, 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(nx + 30, y); ctx.lineTo(cm < 30 ? 850 : 1180, y); ctx.stroke(); ctx.setLineDash([]); }));
    const V = q.on('soorten', 1, 0.5); B13_a(ctx, V, () => { roundRect(ctx, 1250, 100, 520, 110, 18); shape(ctx, rgba(C.bgSchema, 0.96), C.goud, 2); text(ctx, 'één soort of twee?', 1510, 172, fTekst(42, 800), C.text, 'center'); });
    vraagteken(ctx, 1060, 560, q.on('denk', 1, 0.4), 150); },

  s07(ctx, t, q) { bg(ctx, 'schema'); const voet = 860, pxcm = 582 / 163;
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(140, voet); ctx.lineTo(1000, voet); ctx.stroke();
    regel(ctx, 'antwoord b: één soort', 120, 140, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    B13_hond(ctx, 300, voet, 18 * pxcm, 'chi', { t }); B13_hond(ctx, 600, voet, 60 * pxcm, 'herder', { t });
    const P = q.on('pups', 1, 0.6), P2 = q.on('pups', 3, 0.6);
    B13_hond(ctx, 840, voet, 25 * pxcm, 'pup', { a: P, t });
    B13_a(ctx, P, () => metaText(ctx, 'PUP', 870, voet - 25 * pxcm - 70, C.text2, 'center', 24));
    B13_a(ctx, P2, () => { pijl(ctx, 870, voet - 140, 870, voet - 210, C.groen, 1, 4, 14); B13_hond(ctx, 930, voet - 225, 16 * pxcm, 'pup', { t, kijk: -1 }); metaText(ctx, 'LATER OOK PUPS', 900, voet - 330, C.groen, 'center', 22); });
    // stapel: de twee hondenkaartjes op één stapel
    const St = q.on('stapel', 1, 0.8); B13_a(ctx, ramp(t, q.at('herder') - 0.2, 0.4), () => {
      B13_kaart(ctx, lerp(1240, 1420, St), 300, 170, 220, B13_PLAATJE.chi, 'chihuahua', { rot: lerp(-0.1, -0.03, St) });
      B13_kaart(ctx, lerp(1600, 1440, St), 310 - 12 * St, 170, 220, B13_PLAATJE.herder, 'Duitse herder', { rot: lerp(0.1, 0.04, St) }); });
    // sorteerregel (pas ná de vraag in beeld)
    const R = q.on('Ze', 1, 0.6); B13_a(ctx, R, () => { roundRect(ctx, 1080, 500, 740, 220, 20); shape(ctx, rgba('#22314E', 0.98), C.goud, 3);
      metaText(ctx, 'SORTEERREGEL', 1450, 548, C.goud, 'center', 26); text(ctx, 'soort = samen jongen,', 1450, 612, fTekst(40, 800), C.text, 'center'); text(ctx, 'die zelf ook jongen krijgen', 1450, 668, fTekst(40, 800), C.text, 'center'); });
    B13_a(ctx, q.on('telt', 1, 0.5), () => tag(ctx, 'uiterlijk telt niet mee', 1450, 800, C.koraal, 1, 'center', 30)); },

  s08(ctx, t, q) { bg(ctx, 'schema');
    const D = [['merel', 'nl', 'merel'], ['blackbird', 'gb', 'blackbird'], ['Amsel', 'de', 'Amsel']];
    const Ne = q.on('Nee', 1, 1.0), Ws = q.on('wetenschappelijke', 1, 0.6), Ov = q.on('overal', 1, 0.5), Me = q.on('mens', 1, 0.8);
    B13_a(ctx, 1 - Me, () => {
      D.forEach(([w, land, lab], i) => { const a = q.on(w, 1, 0.4), x0 = 560 + i * 400, x = lerp(x0, 960 + (i - 1) * 14, Ne), y = 400 - 160 * Ws * 0 + (i - 1) * 6 * Ne;
        B13_a(ctx, a * (i === 1 || Ne < 0.98 ? 1 : 1), () => { B13_kaart(ctx, x, y, 260, 330, B13_PLAATJE.merel, Ws > 0.5 && i === 2 ? '' : lab, { rot: (i - 1) * 0.05 * (1 - Ne) });
          B13_vlag(ctx, x - 112, y - 154, land, 44); }); });
      B13_a(ctx, Ne * (1 - Ws), () => tag(ctx, 'één soort, drie talen', 960, 680, C.goud, 1, 'center', 34));
      B13_a(ctx, Ws, () => { roundRect(ctx, 960 - 130, 400 + 165 - 60, 260, 56, 10); ctx.fillStyle = B13_PAPIER; ctx.fill(); text(ctx, 'Turdus merula', 960, 400 + 165 - 22, 'italic ' + fTekst(30, 800), B13_INKT, 'center');
        tag(ctx, 'wetenschappelijke naam', 960, 680, C.goud, 1, 'center', 32); });
      B13_a(ctx, Ov, () => { metaText(ctx, 'OVERAL TER WERELD HETZELFDE', 960, 770, C.text, 'center', 26); }); });
    // Homo sapiens
    const Tw = q.on('twee', 1, 0.5), So = q.on('soortnaam', 1, 0.5), Ge = q.on('geslachtsnaam', 1, 0.5), Gr = q.on('geslachtsnaam', 1, 0.8);
    B13_a(ctx, Me, () => { const x = lerp(960, 560, Gr); B13_kaart(ctx, x, 360, 260, 340, B13_PLAATJE.mens, '', {});
      const y = 640; ctx.font = 'italic ' + fTekst(64, 800); const wH = ctx.measureText('Homo ').width, wS = ctx.measureText('sapiens').width, x0 = x - (wH + wS) / 2;
      text(ctx, 'Homo', x0, y, 'italic ' + fTekst(64, 800), Tw > 0.5 ? C.oker : C.text, 'left'); text(ctx, 'sapiens', x0 + wH, y, 'italic ' + fTekst(64, 800), Tw > 0.5 ? C.teal : C.text, 'left');
      B13_a(ctx, So, () => text(ctx, 'SOORTNAAM', x0 + wH + wS / 2, y + 60, fTekst(30, 800), lighten(C.teal, 0.35), 'center'));
      B13_a(ctx, Ge, () => text(ctx, 'GESLACHTSNAAM', x0 + (wH - 16) / 2, y + 108, fTekst(30, 800), lighten(C.oker, 0.35), 'center')); });
    // een geslacht: groepje soorten die erg op elkaar lijken (lijsters, geslacht Turdus)
    B13_a(ctx, Gr, () => { circ(ctx, 1340, 430, 330, rgba(C.oker, 0.10), C.oker, 3);
      [['merel', 1200, 330, 'merel'], ['zanglijster', 1470, 330, 'zanglijster'], ['koperwiek', 1340, 560, 'koperwiek']].forEach(([k, x, y, n], i) => B13_a(ctx, ramp(t, q.at('geslachtsnaam') + 0.3 + i * 0.3, 0.4), () => B13_kaart(ctx, x, y, 170, 220, B13_PLAATJE[k], n, { rot: (i - 1) * 0.05 })));
      naamBij(ctx, 'geslacht', 'Turdus', 1340, 820, 1, 'center'); }); },

  // ---------- H2 ----------
  s09(ctx, t, q) { bg(ctx, 'schema');
    const Z = ramp(t, q.at('grotere') - 0.3, Math.max(1.5, q.at('delen') - q.at('grotere'))), s = lerp(1, 0.36, Z);
    ctx.save(); ctx.translate(960, 450); ctx.scale(s, s); ctx.translate(-960, -450);
    circ(ctx, 960, 450, 300, rgba(C.oker, 0.10), C.oker, 3 / s);
    [['merel', 830, 360, 'merel'], ['zanglijster', 1090, 360, 'zanglijster'], ['koperwiek', 960, 570, 'koperwiek']].forEach(([k, x, y, n], i) => B13_kaart(ctx, x, y, 170, 220, B13_PLAATJE[k], n, { rot: (i - 1) * 0.05 }));
    text(ctx, 'geslacht', 960, 210, fTekst(36, 800), C.oker, 'center');
    const ring = (r, kl, lab, a, extra) => B13_a(ctx, a, () => { circ(ctx, 960, 450, r, null, kl, 4 / s); if (extra) extra(); text(ctx, lab, 960, 450 - r + 60 / s * 0.9, fTekst(34 / s * 0.8, 800), kl, 'center'); });
    ring(560, C.text2, 'veren en snavel', q.on('grotere', 1, 0.5), () => { B13_kaart(ctx, 960 + 440, 450 + 120, 170, 220, B13_PLAATJE.koolmees, 'koolmees', { rot: 0.08 }); });
    ring(860, C.text2, 'ruggengraat', q.on('kenmerken', 1, 0.5), () => { B13_kaart(ctx, 960 - 700, 450 + 180, 190, 250, B13_PLAATJE.herder, 'hond', { rot: -0.06 }); B13_kaart(ctx, 960 + 690, 450 + 230, 190, 250, B13_PLAATJE.mens, 'mens', { rot: 0.06 }); });
    B13_a(ctx, q.on('delen', 1, 0.5), () => { circ(ctx, 960, 450, 1180, null, C.koraal, 4 / s); text(ctx, 'DIEREN', 960, 450 + 1180 - 70, fTekst(110, 800), C.koraal, 'center'); });
    ctx.restore();
    B13_a(ctx, q.on('kenmerken', 1, 0.5), () => tag(ctx, 'gedeelde kenmerken', 1620, 140, C.goud, 1, 'center', 30)); },

  s10(ctx, t, q) { bg(ctx, 'schema'); const T = ramp(t, 0, 0.6); B13_tafel(ctx, T);
    const nm = {}; B13_VOLG.forEach((r, i) => { const w = ['dieren', 'planten', 'schimmels', 'bacteriën', 'protisten'][i]; nm[r] = ramp(t, q.at(w) - 0.05, 0.35); });
    B13_bakken(ctx, { a: T, naam: nm, lit: nm });
    Object.keys(B13_KP).forEach(k => B13_tk(ctx, k, 0, { a: T }));
    B13_mensen(ctx, t, { noor: { uit: 'blij' } });
    B13_a(ctx, q.on('rijken', 1, 0.5), () => { roundRect(ctx, 1380, 22, 360, 70, 16); shape(ctx, rgba(C.bgSchema, 0.96), C.goud, 2); text(ctx, 'vijf rijken', 1560, 71, fTekst(40, 800), C.goud, 'center'); }); },

  s11(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx);
    const Di = q.on('dieren', 1, 0.9), Et = q.on('eten', 1, 0.5), Pl = q.on('planten', 1, 0.9), Li = q.on('licht', 1, 0.5);
    B13_bakken(ctx, { lit: { dieren: Di * (1 - Pl), planten: Pl }, regel: { dieren: Et, planten: Li } });
    ['gist', 'bacterie', 'paddenstoel', 'brood', 'pantoffel'].forEach(k => B13_tk(ctx, k, 0));
    const Wm = q.on('mens', 1, 0.4); B13_tk(ctx, 'mens', Di, { i: 0, glow: Wm * (1 - Di) }); B13_tk(ctx, 'merel', Di, { i: 1, glow: Wm * (1 - Di) });
    B13_tk(ctx, 'eik', Pl, { i: 0, glow: q.on('eik', 1, 0.4) * (1 - Pl) });
    const reikD = Di > 0.02 && Di < 0.98, reikP = Pl > 0.02 && Pl < 0.98;
    persoon(ctx, 'visser', 1755, 870, 600, { outfit: 'practicum', kijk: -1, t, uit: 'neutraal' });
    if (reikD || reikP) { const b = B13_bakPos(reikD ? 'dieren' : 'planten'); B13_reik(ctx, 'noor', 165, 870, 590, { x: b.x, y: b.y - 40 }, { kijk: 1, t, uit: 'blij' }); }
    else persoon(ctx, 'noor', 165, 870, 590, { kijk: 1, t, uit: 'blij' });
    // kleine bewegings- en zonnetekens bij het kenmerk
    B13_a(ctx, q.on('verplaatsen', 1, 0.5) * (1 - Pl), () => metaText(ctx, 'de meeste bewegen', B13_bakPos('dieren').x, 850, C.text2, 'center', 22));
    B13_a(ctx, Li, () => zon(ctx, B13_bakPos('planten').x + 90, 120 + 0, 26, 1, t)); },

  s12(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx); B13_bakken(ctx, {});
    B13_tk(ctx, 'mens', 1, { i: 0 }); B13_tk(ctx, 'merel', 1, { i: 1 }); B13_tk(ctx, 'eik', 1, { i: 0 });
    ['gist', 'bacterie', 'brood', 'pantoffel'].forEach(k => B13_tk(ctx, k, 0));
    // de paddenstoel zweeft aarzelend boven de bakken (geen bak licht op)
    const L = ramp(t, 0.1, 0.8), x = lerp(B13_KP.paddenstoel[0], 960 + Math.sin(t * 1.3) * 230, L), y = lerp(B13_KP.paddenstoel[1], 470 + Math.sin(t * 2.1) * 12, L);
    B13_tk(ctx, 'paddenstoel', 0, { x, y, s: lerp(1, 1.25, L), rot: Math.sin(t * 1.7) * 0.06, glow: 0.6 * L });
    B13_mensen(ctx, t, { noor: { pose: 'denk', uit: 'neutraal' } });
    vraagteken(ctx, 960, 200, q.on('denk', 1, 0.4), 130); },

  s14(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx);
    const Ha = q.on('haalt', 1, 0.6), Sc = q.on('schimmels', 1, 0.6), Bg = q.on('bladgroen', 1, 0.4), Af = q.on('afbreekt', 1, 0.5), Do = q.on('dood', 1, 0.6), Gi = q.on('Gist', 1, 0.9);
    B13_bakken(ctx, { lit: { planten: (1 - Ha) * 0.6, schimmels: Sc }, regel: { dieren: 1, planten: 1, schimmels: Af } });
    B13_tk(ctx, 'mens', 1, { i: 0 }); B13_tk(ctx, 'merel', 1, { i: 1 }); B13_tk(ctx, 'eik', 1, { i: 0 });
    ['bacterie', 'pantoffel'].forEach(k => B13_tk(ctx, k, 0));
    B13_tk(ctx, 'gist', Gi, { i: 1 }); B13_tk(ctx, 'brood', Gi, { i: 2 });
    regel(ctx, 'antwoord a: bij de schimmels', 360, 165, ramp(t, 0.1, 0.4) * (1 - ramp(t, q.at('afbreekt') - 0.4, 0.4)), C.groen, 36, 'left', 700);
    // de paddenstoel ligt (door de leerling) in de plantenbak; de docent loopt erheen, pakt hem en draagt hem naar de schimmelbak
    const pb = B13_bakPos('planten'), sb = B13_bakPos('schimmels'), kaartIn = { x: pb.x + 20, y: pb.y - 10 }, kaartUit = { x: sb.x - 40, y: sb.y - 20 };
    const tH = q.at('haalt'), tP = q.at('plantenbak'), tS = q.at('schimmels'), tB = q.at('bladgroen');
    const grijp = ramp(t, tH - 0.1, 0.5), draag = ramp(t, tP - 0.3, Math.max(0.8, tS - tP + 0.3)), los = ramp(t, tS + 0.4, 0.4), terug = ramp(t, tB + 0.6, 1.6);
    const kaart = { x: lerp(kaartIn.x, kaartUit.x, draag), y: lerp(kaartIn.y, kaartUit.y, draag) - Math.sin(Math.PI * draag) * 90 };
    const OFF = 155, xGrijp = kaartIn.x + OFF, loopIn = ramp(t, 0, Math.max(0.8, tH - 0.2));
    let dx = lerp(1755, xGrijp, loopIn); dx = lerp(dx, kaartUit.x + OFF, draag); dx = lerp(dx, 1755, terug);
    // leerling: wijst met gebogen arm naar de plantenbak tot de docent hem pakt
    if (t < tH + 0.3) B13_reik(ctx, 'noor', 165, 870, 590, { x: pb.x, y: pb.y - 30 }, { kijk: 1, t, uit: 'blij' });
    else persoon(ctx, 'noor', 165, 870, 590, { kijk: 1, t, uit: 'verbaasd' });
    B13_tk(ctx, 'paddenstoel', 0, { x: kaart.x, y: kaart.y, s: 0.62, rot: 0.03, glow: grijp * (1 - los) * 0.8 });
    const vOpt = { outfit: 'practicum', kijk: -1, t, uit: 'blij' };
    let rD;
    const lopend = (loopIn > 0.02 && loopIn < 0.98 && grijp <= 0) || (terug > 0.02 && terug < 0.98);
    if (lopend) rD = persoon(ctx, 'visser', dx, 870, 600, Object.assign({}, vOpt, { zij: true, gang: 'loop' }));
    else if (grijp > 0 && los < 1) { // arm reikt naar het kaartje, pakt het, draagt het, laat het los
      const rust = { x: dx - 120, y: 640 }, doel = { x: kaart.x, y: kaart.y - 42 }, u = Math.min(grijp, 1 - los);
      rD = B13_reik(ctx, 'visser', dx, 870, 600, { x: lerp(rust.x, doel.x, u), y: lerp(rust.y, doel.y, u) }, vOpt); }
    else rD = persoon(ctx, 'visser', dx, 870, 600, vOpt);
    const kop = (rD && rD.hoofd) || { x: dx, y: 320 };
    bubbel(ctx, Math.min(1720, kop.x + 40), kop.y - 90, 'geen bladgroen!', '#F2F2EE', Bg * (1 - terug), 34);
    // schimmeldraden in een dood blad (zoomcirkel boven de schimmelbak)
    const Zc = ramp(t, q.at('afbreekt') - 0.2, 0.5) * (1 - ramp(t, q.at('Stilstaan'), 0.5));
    zoomCircle(ctx, 640, 340, 190, sb.x - 40, sb.y - 40, '', Zc, () => B13_schimmeldraden(ctx, 640, 340, 190, t, ramp(t, q.at('afbreekt'), 3)));
    naamBij(ctx, 'dood blad', 'met schimmeldraden', 640, 340 - 190 - 22, Zc * Do, 'center'); },

  s15(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx);
    const Ba = q.on('cel', 1, 0.9), Pa = q.on('pantoffeldiertje', 1, 0.5), Zw = q.on('zwemt', 1, 0.5), Di = q.on('Dierenbak', 1, 0.7), Pr = q.on('protisten', 1, 0.9), Wb = q.on('beweegt', 1, 0.5);
    const M = ramp(t, 0, 0.5) * (1 - Di);
    B13_bakken(ctx, { lit: { bacterien: Ba * (1 - Pa), dieren: Di * (1 - Pr) * 0.6, protisten: Pr }, regel: { dieren: 1, planten: 1, schimmels: 1, bacterien: ramp(t, q.at('cel'), 0.5), protisten: Pr } });
    B13_tk(ctx, 'mens', 1, { i: 0 }); B13_tk(ctx, 'merel', 1, { i: 1 }); B13_tk(ctx, 'eik', 1, { i: 0 });
    B13_tk(ctx, 'paddenstoel', 1, { i: 0 }); B13_tk(ctx, 'gist', 1, { i: 1 }); B13_tk(ctx, 'brood', 1, { i: 2 });
    B13_tk(ctx, 'bacterie', Ba, { i: 0 });
    // pantoffeldiertje: eerst boven de dierenbak (kruis), dan naar de protisten
    const db = B13_bakPos('dieren'); let px = B13_KP.pantoffel[0], py = B13_KP.pantoffel[1], ps = 1;
    if (Di > 0) { px = lerp(px, db.x, Di); py = lerp(py, db.y - 170, Di); }
    if (Pr > 0) { const pb = B13_bakPos('protisten'); px = lerp(px, pb.x - 40, Pr); py = lerp(py, pb.y - 20, Pr); ps = lerp(1, 0.62, Pr); }
    B13_tk(ctx, 'pantoffel', 0, { x: px, y: py, s: ps, glow: Di * (1 - Pr) });
    kruis(ctx, db.x, db.y - 30, 50, ramp(t, q.at('Nee'), 0.3) * (1 - Pr));
    B13_mensen(ctx, t, { noor: { pose: Di > 0.5 && Pr < 0.5 ? 'wijs' : 'staan', uit: Pr > 0.5 ? 'blij' : 'neutraal' } });
    // microscoopvak (Micro): 2 px per µm
    B13_a(ctx, M, () => { const x = 960, y = 350, w = 1100, h = 400; roundRect(ctx, x - w / 2, y - h / 2, w, h, 26); ctx.fillStyle = C.bgMicro; ctx.fill();
      ctx.save(); roundRect(ctx, x - w / 2, y - h / 2, w, h, 26); ctx.clip();
      for (let i = 0; i < 40; i++) { const bx = x - w / 2 + 40 + hash(i * 3) * (w - 80), by = y - h / 2 + 40 + hash(i * 7) * (h - 80); ctx.save(); ctx.translate(bx, by); ctx.rotate(hash(i) * 3); ctx.fillStyle = rgba(C.teal, 0.9); roundRect(ctx, -2.5, -1, 5, 2.2, 1); ctx.fill(); ctx.restore(); }
      const swim = ramp(t, q.at('zwemt') - 0.5, 3.5); B13_pantoffel(ctx, lerp(x + 120, x - 60, swim) + Math.sin(t * 1.5) * 8, y - 10 + Math.sin(t * 2) * 10, 400, { a: Pa, t, rot: -0.12 });
      ctx.restore(); roundRect(ctx, x - w / 2, y - h / 2, w, h, 26); ctx.strokeStyle = rgba(C.line, 0.6); ctx.lineWidth = 2; ctx.stroke();
      // schaalbalk 100 µm = 200 px
      ctx.fillStyle = C.text; ctx.fillRect(x + w / 2 - 260, y + h / 2 - 40, 200, 6); metaText(ctx, '100 µm', x + w / 2 - 160, y + h / 2 - 54, C.text, 'center', 22);
      // inzetcirkel: bacterie 100× verder vergroot
      const ia = Ba; zoomCircle(ctx, x - w / 2 + 190, y - h / 2 + 170, 130, x - w / 2 + 40 + hash(0) * (w - 80), y - h / 2 + 40 + hash(0) * (h - 80), '', ia, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(x - w / 2 + 50, y - h / 2 + 30, 280, 280); bacterieCel(ctx, x - w / 2 + 190, y - h / 2 + 170, 170, 60, { rot: -0.3, t }); });
      naamBij(ctx, 'bacterie', '± 2 µm', x - w / 2 + 190, y - h / 2 + 335, ia, 'center');
      naamBij(ctx, 'pantoffeldiertje', '± 0,2 mm, één cel', x + 60, y - 150, Pa, 'center'); });
    B13_a(ctx, Wb, () => tag(ctx, 'bewegen zegt niet in welk rijk', 960, 70, C.goud, 1, 'center', 30)); },

  // ---------- Samenvatting ----------
  s16(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx);
    const S = [q.on('Organismen', 1, 0.5), q.on('naam', 1, 0.5), q.on('groepen', 1, 0.5), q.on('vijf', 1, 0.5)];
    const rg = {}; B13_VOLG.forEach((r, i) => rg[r] = ramp(t, q.at('vijf') + i * 0.35, 0.4));
    B13_bakken(ctx, { regel: rg, lit: rg });
    Object.keys(B13_KP).forEach(k => { const lijst = Object.keys(B13_KP).filter(j => B13_RIJKVAN[j] === B13_RIJKVAN[k]); B13_tk(ctx, k, 1, { i: lijst.indexOf(k) }); });
    B13_mensen(ctx, t, { noor: { uit: 'blij' }, visser: { uit: 'blij' } });
    const items = ['soort: samen vruchtbare jongen', 'naam uit twee delen', 'steeds grotere groepen', 'vijf rijken'];
    items.forEach((s, i) => B13_a(ctx, S[i], () => tag(ctx, s, 960, 190 + i * 82, i === 3 ? C.goud : C.groen, 1, 'center', 32))); },

  // ---------- Raadsel ----------
  s17(ctx, t, q) { bg(ctx, 'schema'); B13_tafel(ctx);
    roundRect(ctx, 780, 124, 360, 80, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'Raadsel', 960, 180, fTitel(48), C.text, 'center');
    const Pa = q.on('paard', 1, 0.5), Ez = q.on('ezel', 1, 0.5);
    // beide in hetzelfde kaartformaat en op dezelfde schaal: 1 cm = 1,4 px (paard 160 cm, ezel 120 cm)
    const k = 1.4, kaart = (x, rot, a, ezel, naam) => B13_a(ctx, a, () => { ctx.save(); ctx.translate(x, 505); ctx.rotate(rot);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; roundRect(ctx, -250, -280, 500, 560, 18); ctx.fillStyle = B13_PAPIER; ctx.fill(); ctx.restore();
      roundRect(ctx, -234, -264, 468, 440, 12); ctx.fillStyle = '#E3DCCB'; ctx.fill();
      ctx.strokeStyle = '#B8AE98'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-220, 150); ctx.lineTo(220, 150); ctx.stroke();
      B13_paardEzel(ctx, -40, 150, (ezel ? 120 : 160) * k, ezel);
      text(ctx, naam, 0, 240, fTekst(40, 800), B13_INKT, 'center'); ctx.restore(); });
    kaart(680, -0.04, Pa, false, 'paard'); kaart(1240, 0.04, Ez, true, 'ezel');
    B13_mensen(ctx, t, { noor: { pose: 'denk', uit: 'neutraal' }, visser: { uit: 'neutraal' } }); },
});
