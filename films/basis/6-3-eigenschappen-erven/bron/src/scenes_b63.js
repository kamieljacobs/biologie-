// Basis biologie 6.3 · Eigenschappen erven — scènes per alinea (v1.0, 10 dec 2026).
// Look: Macro kort (moestuin van opa: cold open s01 en raadsel s20), verder Schema; Micro alleen in de zoomcirkel van s04–s05 (celkern).
// Cast: de leerling (noor), opa (henk), de docent (visser); geen namen in beeld.
// Kleurtaal: van vader donkerblauw B6.vader (plant uit de gele erwt, levert het stuifmeel), van moeder zandgeel B6.moeder
// (plant uit de groene erwt, draagt de peul); allel in focus goud; erwt geel B6.geel / groen B6.groen. Letters G/g alleen via allelChip of text().
// Tijdlijn JUNI → JULI (b63_tijdlijn) staat van s01 tot en met s19; in het raadsel is hij weg.
// Echte maten: erwt ± 7 mm, peul ± 8 cm (6–8 erwten), erwtenplant ± 1 m, leerling 1,65 m, opa ± 1,70 m.

const B63 = { voet: 840 };
// Macro-schaal: 1 m = 330 px (plant 1 m = 330 px; leerling 1,65 m = 545 px; opa h 600 × 0,96 = 576 px ≈ 1,75 m)
function B63_gelePeas(n) { return Array(n).fill('geel'); }

Object.assign(SCENES, {
  // titel: een rijpe peul met gele erwten (peul vergroot)
  title(ctx, t) { bg(ctx, 'schema'); b63_peul(ctx, 1360, 520, 640, { kleur: 'geel', n: 7, open: ease(clamp((t - 0.6) / 1.2, 0, 1)) }); },

  // ---------- Cold open (Macro: moestuin; 1 m = 330 px) ----------
  s01(ctx, t, q) {
    const V = B63.voet; b63_tuin(ctx, V);
    const R = q.on('rijp', 1, 1.2);                  // juni → juli: planten rijpen
    const pos = R;                                    // wijzer van de tijdlijn
    const pL = b63_plant(ctx, 360, V, 330, { rijp: R, t }), pR = b63_plant(ctx, 900, V, 330, { rijp: R, t });
    b63_bordje(ctx, 470, V, 'geel', q.on('gele', 1, 0.4));
    b63_bordje(ctx, 1010, V, 'groen', q.on('groene', 1, 0.4));
    // juni: opa met penseel bij de bloemen; juli: opa en de leerling bij de rechter plant
    const juni = 1 - R;
    // juli (na 'rijp'): penseel weg, opa houdt een open rijpe peul van de rechter plant
    const juli = t >= q.at('peulen');
    persoon(ctx, 'henk', 660, V, 600, { pose: 'vasthouden', kijk: 1, uit: 'blij', t, hold: juli ? b63_handPeul : b63_penseel });
    b63_stuifmeel(ctx, 790, V - 300, q.on('kruiste', 1, 0.5) * juni, t);
    if (R > 0.95) persoon(ctx, 'noor', 1140, V, 545, { pose: 'staan', kijk: -1, uit: q.on('allemaal', 1, 0.4) > 0.5 ? 'verbaasd' : 'neutraal', t });
    // de peul in opa's hand, vergroot
    const K = q.on('kinderen', 1, 0.6), src = (juli && b63_handPeul.pos) || pR.rijpePeul || pR.peul || [960, 560];
    zoomCircle(ctx, 1600, 450, 250, src[0], src[1], 'peul · vergroot', K, () => { bg(ctx, 'schema');
      b63_peul(ctx, 1600, 450, 410, { kleur: 'geel', n: 7, open: ease(clamp((t - q.at('kinderen')) / 1.0, 0, 1)) }); });
    naamBij(ctx, 'uit een gele erwt', '', 250, V - 130, q.on('gele', 1, 0.4) * (1 - R), 'right');
    naamBij(ctx, 'uit een groene erwt', '', 1070, V - 130, q.on('groene', 1, 0.4) * (1 - R), 'left');
    b63_tijdlijn(ctx, pos, 1);
    b63_puzzel(ctx, 'Waar is groen?', q.on('gebleven', 1, 0.5));
  },

  // ---------- H1 (Schema) ----------
  // erwt vergroot: 7 mm = 300 px
  s03(ctx, t, q) { bg(ctx, 'schema');
    const A = ramp(t, 0.1, 0.5);
    b63_laag(ctx, A, () => erwt(ctx, 960, 470, 150, 'geel'));
    naamBij(ctx, 'fenotype', 'wat je ziet', 1140, 470, q.on('fenotype', 1, 0.5), 'left');
    metaText(ctx, 'erwt · vergroot', 960, 690, C.text2, 'center', 24);
    b63_tijdlijn(ctx, 1, 1);
  },

  // zoomcirkel: celkern (± 6 µm) met één chromosomenpaar (niet op schaal)
  s04(ctx, t, q) { bg(ctx, 'schema');
    erwt(ctx, 330, 470, 110, 'geel');
    const Z = ramp(t, 0.2, 0.7), cx = 1120, cy = 450, r = 340;
    const M = q.on('moeder', 1, 0.5), Va = q.on('vader', 1, 0.5), Gn = q.on('genen', 1, 0.5), Tw = q.on('twee', 1, 0.5);
    let P = null;
    zoomCircle(ctx, cx, cy, r, 380, 450, 'celkern · vergroot', Z, () => { b63_kern(ctx, cx, cy, r, t);
      P = chromosomenPaar(ctx, cx, cy + 10, 380, { gen: Gn > 0.01 ? 0.3 : null, licht: Tw > 0.5 ? true : false, a: ramp(t, 0.6, 0.6) }); });
    if (P) { naamBij(ctx, 'van moeder', '', P.moeder[0] + 50, P.moeder[1] + 170, M * Z, 'left', B6.moeder);
      naamBij(ctx, 'van vader', '', P.vader[0] - 50, P.vader[1] + 170, Va * Z, 'right', '#8FB4E6');
      if (P.genM) naamBij(ctx, 'gen', '', P.genM[0] + 50, P.genM[1] + 10, Gn * Z, 'left', C.goud); }
    b63_tijdlijn(ctx, 1, 1);
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    erwt(ctx, 330, 470, 110, 'geel');
    const cx = 1120, cy = 450, r = 340, K = q.on('kleur', 1, 0.5), O = q.on('ouderplant', 1, 0.5);
    let P = null;
    zoomCircle(ctx, cx, cy, r, 380, 450, 'celkern · vergroot', 1, () => { b63_kern(ctx, cx, cy, r, t);
      P = chromosomenPaar(ctx, cx, cy + 10, 380, { gen: 0.3, licht: K > 0.5 ? true : false }); });
    if (P && P.genM) naamBij(ctx, 'gen voor de kleur', '', P.genM[0] + 50, P.genM[1] + 10, K, 'left', C.goud);
    naamBij(ctx, 'van de ene plant', '', P.vader[0] - 50, P.vader[1] + 170, O, 'right', '#8FB4E6');
    naamBij(ctx, 'van de andere', '', P.moeder[0] + 50, P.moeder[1] + 170, O, 'left', B6.moeder);
    b63_tijdlijn(ctx, 1, 1);
  },

  // losse allelen: G bij een gele erwt, g bij een groene erwt (geen combinaties GG/Gg in beeld vóór vraag 1)
  s06(ctx, t, q) { bg(ctx, 'schema');
    const A = ramp(t, 0, 0.3), G = ramp(t, 0.15, 0.3), k = q.on('kleine', 1, 0.5);
    b63_laag(ctx, A, () => { b63_kaart(ctx, 560, 230, 800, 440, 1); text(ctx, 'allel', 960, 300, fTekst(48, 700), C.goud, 'center'); metaText(ctx, 'een versie van een gen', 960, 345, C.text2, 'center', 24); });
    b63_chip(ctx, 760, 470, 'G', { r: 56, a: G }); b63_laag(ctx, G, () => { erwt(ctx, 760, 600, 40, 'geel'); });
    b63_chip(ctx, 1160, 470, 'g', { r: 56, a: k }); b63_laag(ctx, k, () => { erwt(ctx, 1160, 600, 40, 'groen'); });
    naamBij(ctx, 'voor geel', '', 830, 610, G, 'left'); naamBij(ctx, 'voor groen', '', 1230, 610, k, 'left');
    b63_tijdlijn(ctx, 1, 1);
  },

  s07(ctx, t, q) { bg(ctx, 'schema');
    const D = q.on('dominant', 1, 0.5), R = q.on('recessief', 1, 0.5), Tw = q.on('twee', 1, 0.5);
    // links: dominant — één chip G is genoeg; geen tweede chip in beeld
    erwt(ctx, 560, 440, 110, 'geel');
    b63_chip(ctx, 560, 640, 'G', { r: 46, licht: q.on('één', 1, 0.4) > 0.5 });
    naamBij(ctx, 'dominant', 'je ziet het al bij één', 560, 790, D, 'center', C.goud);
    // rechts: recessief — een groene erwt met twee chips g
    b63_laag(ctx, R, () => erwt(ctx, 1360, 440, 110, 'groen'));
    b63_chip(ctx, 1305, 640, 'g', { r: 46, a: R }); b63_chip(ctx, 1415, 640, 'g', { r: 46, a: Tw });
    naamBij(ctx, 'recessief', 'alleen bij twee', 1360, 790, R, 'center', C.goud);
    b63_tijdlijn(ctx, 1, 1);
  },

  // docent bij het bord (lokaal, Schema-achtergrond); docent 1,70 m = 620 px; bord ± 3 m (deels in beeld)
  s08(ctx, t, q) { bg(ctx, 'schema');
    ctx.save(); roundRect(ctx, 110, 150, 1130, 520, 14); shape(ctx, '#20352C', '#6E5A44', 10); ctx.restore();
    erwt(ctx, 300, 410, 70, 'geel');
    const Gt = q.on('genotype', 1, 0.5), Ft = q.on('fenotype', 1, 0.5), N = q.on('hetzelfde', 1, 0.5);
    regel(ctx, 'genotype', 450, 320, Gt, C.text, 52, 'left', 700); regel(ctx, '= welke allelen', 450, 380, Gt, C.text2, 40, 'left', 500);
    regel(ctx, 'fenotype', 450, 500, Ft, C.text, 52, 'left', 700); regel(ctx, '= wat je ziet', 450, 560, Ft, C.text2, 40, 'left', 500);
    regel(ctx, '≠', 1000, 450, N, C.goud, 120, 'center', 700);
    persoon(ctx, 'visser', 1520, 860, 620, { pose: 'wijs', kijk: -1, uit: 'blij', t });
    bubbel(ctx, 1540, 200, 'Let op het verschil!', '#F2F2EE', ramp(t, 0.3, 0.3), 32);
    b63_tijdlijn(ctx, 1, 1);
  },

  // voor vraag 1: één gele erwt, zonder chips, zonder vakjes of vraagteken
  s09(ctx, t, q) { bg(ctx, 'schema');
    erwt(ctx, 960, 470, 150, 'geel');
    metaText(ctx, 'erwt · vergroot', 960, 690, C.text2, 'center', 24);
    b63_tijdlijn(ctx, 1, 1);
  },

  // na het antwoord: twee gele erwten, GG en Gg; daarna wijzer naar JUNI
  s11(ctx, t, q) { bg(ctx, 'schema');
    const A = 1, Gn = q.on('genoeg', 1, 0.5), O = q.on('ouders', 1, 1.0);
    erwt(ctx, 640, 430, 120, 'geel'); erwt(ctx, 1280, 430, 120, 'geel');
    b63_chip(ctx, 580, 620, 'G', { r: 42, a: A }); b63_chip(ctx, 700, 620, 'G', { r: 42, a: A });
    b63_chip(ctx, 1220, 620, 'G', { r: 42, a: A, licht: Gn > 0.5 }); b63_chip(ctx, 1340, 620, 'g', { r: 42, a: A, grijs: true });
    regel(ctx, '=', 960, 470, q.on('fenotype', 1, 0.5), C.text2, 110, 'center', 700);
    naamBij(ctx, 'zelfde fenotype', '', 960, 330, q.on('fenotype', 1, 0.5), 'center');
    naamBij(ctx, 'ander genotype', '', 960, 650, q.on('genotype', 1, 0.5), 'center');
    b63_tijdlijn(ctx, 1 - O, 1);
  },

  // ---------- H2 (Schema, juni; 1 m = 320 px: plant 320 px, opa ± 560 px) ----------
  s12(ctx, t, q) { bg(ctx, 'schema'); const V = 820;
    ctx.fillStyle = '#5C4636'; ctx.fillRect(140, V - 4, 1640, 12);
    const Gr = q.on('groene', 1, 0.5), kg = q.on('kleine', 1, 0.5), Dg = q.on('doorgeven', 1, 0.5);
    b63_plant(ctx, 420, V, 320, { rijp: 0, t, a: 0.95 }); b63_bordje(ctx, 530, V, 'geel');
    b63_plant(ctx, 1460, V, 320, { rijp: 0, t }); b63_bordje(ctx, 1570, V, 'groen');
    b63_laag(ctx, Gr, () => { roundRect(ctx, 1290, 380, 360, 470, 18); ctx.strokeStyle = B6.moeder; ctx.lineWidth = 4; ctx.stroke(); });
    b63_chip(ctx, 1400, 330, 'g', { r: 40, a: kg }); b63_chip(ctx, 1510, 330, 'g', { r: 40, a: kg, licht: Dg > 0.5 && Math.sin(t * 5) > 0 });
    naamBij(ctx, 'draagt de peul', '', 1470, 260, Gr, 'center', B6.moeder);
    b63_tijdlijn(ctx, 0, 1);
  },

  s13(ctx, t, q) { bg(ctx, 'schema'); const V = 820;
    ctx.fillStyle = '#5C4636'; ctx.fillRect(140, V - 4, 1640, 12);
    const Gg = q.on('grote', 1, 0.5), Ge = q.on('erwten', 1, 0.5), Pe = q.on('kruiste', 1, 0.3);
    b63_plant(ctx, 420, V, 320, { rijp: 0, t }); b63_bordje(ctx, 530, V, 'geel');
    b63_plant(ctx, 1460, V, 320, { rijp: 0, t }); b63_bordje(ctx, 1570, V, 'groen');
    ctx.save(); roundRect(ctx, 1290, 380, 360, 470, 18); ctx.strokeStyle = B6.moeder; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    b63_chip(ctx, 1400, 330, 'g', { r: 40, }); b63_chip(ctx, 1510, 330, 'g', { r: 40, });
    b63_laag(ctx, Gg, () => { roundRect(ctx, 250, 380, 360, 470, 18); ctx.strokeStyle = B6.vader; ctx.lineWidth = 4; ctx.stroke(); });
    b63_chip(ctx, 360, 330, 'G', { r: 40, a: Gg }); b63_chip(ctx, 470, 330, 'G', { r: 40, a: Gg });
    // kaartje: wat deze plant altijd gaf (peul vol gele erwten; peul vergroot)
    b63_laag(ctx, Ge, () => { b63_kaart(ctx, 650, 420, 300, 150, 1); b63_peul(ctx, 800, 495, 240, { kleur: 'geel', n: 6 }); });
    naamBij(ctx, 'levert het stuifmeel', '', 430, 260, Pe, 'center', '#8FB4E6');
    naamBij(ctx, 'draagt de peul', '', 1470, 260, 1, 'center', B6.moeder);
    // opa kruist: penseel van de linker bloem naar de rechter
    persoon(ctx, 'henk', 1110, V, 560, { pose: 'vasthouden', kijk: 1, uit: 'blij', t, hold: b63_penseel, a: Pe });
    b63_stuifmeel(ctx, 1330 - 20 * Math.sin(t), 560, Pe, t);
    b63_tijdlijn(ctx, 0, 1);
  },

  // pijltjes 'één van zijn allelen' naar de lege peul (peul vergroot)
  s14(ctx, t, q) { bg(ctx, 'schema'); const V = 820;
    ctx.fillStyle = '#5C4636'; ctx.fillRect(140, V - 4, 1640, 12);
    b63_plant(ctx, 420, V, 320, { rijp: 0, t }); b63_plant(ctx, 1460, V, 320, { rijp: 0, t });
    ctx.save(); roundRect(ctx, 250, 380, 360, 470, 18); ctx.strokeStyle = B6.vader; ctx.lineWidth = 4; ctx.stroke(); roundRect(ctx, 1290, 380, 360, 470, 18); ctx.strokeStyle = B6.moeder; ctx.stroke(); ctx.restore();
    b63_chip(ctx, 360, 330, 'G', { r: 40, }); b63_chip(ctx, 470, 330, 'G', { r: 40, });
    b63_chip(ctx, 1400, 330, 'g', { r: 40, }); b63_chip(ctx, 1510, 330, 'g', { r: 40, });
    const E = q.on('ouderplant', 1, 0.6);
    b63_peul(ctx, 960, 560, 460, { kleur: null, n: 7 });
    metaText(ctx, 'peul · vergroot', 960, 680, C.text2, 'center', 22);
    pijl(ctx, 560, 330, 780, 520, B6.vader, E, 5, 20); pijl(ctx, 1350, 330, 1140, 520, B6.moeder, E, 5, 20);
    naamBij(ctx, 'één van zijn allelen', '', 960, 330, E, 'center');
    b63_tijdlijn(ctx, 0, 1);
  },

  // na het antwoord: uit elke ouder vliegt één chip naar elke erwt; de erwten worden geel
  s16(ctx, t, q) { bg(ctx, 'schema'); const V = 820;
    ctx.fillStyle = '#5C4636'; ctx.fillRect(140, V - 4, 1640, 12);
    b63_plant(ctx, 420, V, 320, { rijp: 0, t }); b63_plant(ctx, 1460, V, 320, { rijp: 0, t });
    b63_chip(ctx, 360, 330, 'G', { r: 40, }); b63_chip(ctx, 470, 330, 'G', { r: 40, });
    b63_chip(ctx, 1400, 330, 'g', { r: 40, }); b63_chip(ctx, 1510, 330, 'g', { r: 40, });
    const Mg = ease(clamp((t - q.at('groene')) / 2.2, 0, 1)), VG = ease(clamp((t - q.at('gele')) / 1.8, 0, 1));
    const peul = b63_peul(ctx, 960, 560, 460, { kleur: VG > 0.6 ? 'geel' : null, n: 7 });
    peul.erwten.forEach((p, i) => {
      const d = i * 0.05;
      const m = clamp((Mg - d) / (1 - d), 0, 1), v = clamp((VG - d) / (1 - d), 0, 1);
      // de allelen vliegen de erwt in en zijn dan niet meer te zien (pas in s17 zichtbaar)
      if (m > 0.12 && m < 0.97) b63_chip(ctx, lerp(1455, p[0], m), lerp(330, p[1], m), 'g', { r: lerp(40, 4, m) });
      if (v > 0.12 && v < 0.97) b63_chip(ctx, lerp(415, p[0], v), lerp(330, p[1], v), 'G', { r: lerp(40, 4, v) });
    });
    metaText(ctx, 'peul · vergroot', 960, 680, C.text2, 'center', 22);
    b63_tijdlijn(ctx, 0, 1);
  },

  // trage beat: langzame zoom op één gele erwt tot de kleine g (grijs) zichtbaar is; wijzer terug naar JULI
  s17(ctx, t, q) { bg(ctx, 'schema');
    const Z = ease(clamp(t / 3.2, 0, 1));
    const len = lerp(460, 1350, Z), cx = lerp(960, 960 + (len * 0.8) * (0.5 - 3.5 / 7) , Z);
    const x0 = 960, y0 = 560, tx = 960, ty = 520;
    const px = lerp(x0, tx, Z), py = lerp(y0, ty, Z);
    const peul = b63_peul(ctx, px, py, len, { kleur: 'geel', n: 7 });
    const p = peul.erwten[3], rr = peul.r;
    b63_chip(ctx, p[0] - rr * 0.5, p[1] + rr * 1.5, 'G', { r: Math.max(9, rr * 0.42), a: 1 });
    b63_chip(ctx, p[0] + rr * 0.5, p[1] + rr * 1.5, 'g', { r: Math.max(9, rr * 0.42), grijs: true, a: 1 });
    b63_tijdlijn(ctx, ease(clamp(t / 2.5, 0, 1)), 1);
  },

  s18(ctx, t, q) { bg(ctx, 'schema');
    erwt(ctx, 960, 400, 170, 'geel');
    b63_chip(ctx, 870, 670, 'G', { r: 62 }); b63_chip(ctx, 1050, 670, 'g', { r: 62, grijs: true, licht: q.on('verstopt', 1, 0.4) > 0.5 });
    naamBij(ctx, 'verstopt', '', 1135, 690, q.on('verstopt', 1, 0.5), 'left', C.goud);
    naamBij(ctx, 'niet weg, niet gemengd', '', 960, 180, q.on('gemengd', 1, 0.5), 'center');
    regel(ctx, 'genotype Gg', 360, 680, q.on('grote', 1, 0.5), C.text, 44, 'center', 700);
    regel(ctx, 'fenotype geel', 360, 420, q.on('grote', 1, 0.5), C.text, 44, 'center', 700);
    b63_tijdlijn(ctx, 1, 1);
  },

  // samenvatting: één keer vooruit; GG-plant × gg-plant → peul met Gg-erwten; begrippen rechts
  s19(ctx, t, q) { bg(ctx, 'schema'); const V = 600;
    b63_plant(ctx, 260, V, 260, { rijp: 0, t }); b63_plant(ctx, 700, V, 260, { rijp: 0, t });
    b63_chip(ctx, 215, 290, 'G', { r: 30, }); b63_chip(ctx, 300, 290, 'G', { r: 30, });
    b63_chip(ctx, 655, 290, 'g', { r: 30, }); b63_chip(ctx, 740, 290, 'g', { r: 30, });
    regel(ctx, '×', 480, 470, q.on('gekruist', 1, 0.5), C.text, 80, 'center', 700);
    const E = q.on('ouder', 1, 0.6);
    pijl(ctx, 480, 620, 480, 670, C.line, E, 4, 16);
    b63_laag(ctx, E, () => { b63_peul(ctx, 480, 730, 300, { kleur: 'geel', n: 6 }); });
    b63_chip(ctx, 450, 805, 'G', { r: 24, a: E }); b63_chip(ctx, 510, 805, 'g', { r: 24, a: E, grijs: true });
    const L = [['allel', 'een versie van een gen', ramp(t, 0.3, 0.5)], ['dominant', 'zie je al bij één', q.on('dominant', 1, 0.4)], ['recessief', 'zie je alleen bij twee', q.on('recessief', 1, 0.4)], ['genotype', 'welke allelen je hebt', q.on('verstopt', 1, 0.4)], ['fenotype', 'wat je ziet', q.on('verstopt', 1, 0.4)]];
    L.forEach(([n, d, a], i) => { regel(ctx, n, 1060, 250 + i * 110, a, C.goud, 44, 'left', 700); regel(ctx, d, 1060, 290 + i * 110, a, C.text2, 30, 'left', 500); });
    b63_tijdlijn(ctx, 1, 1);
  },

  // ---------- Raadsel (Macro: volgend jaar; 1 m = 330 px) ----------
  s20(ctx, t, q) { const V = B63.voet; b63_tuin(ctx, V);
    const R = q.on('rijpe', 1, 1.2);
    const pl = [260, 560]; let pk = null;
    pl.forEach((x, i) => { const a = b63_plant(ctx, x, V, 330, { rijp: R, t }); if (i === 1) pk = a; b63_bordje(ctx, x + 110, V, 'geel'); });
    persoon(ctx, 'henk', 790, V, 600, R < 0.5 ? { pose: 'vasthouden', kijk: -1, uit: 'blij', t, hold: b63_penseel } : { pose: 'staan', kijk: 1, uit: 'blij', t });
    b63_stuifmeel(ctx, 640, V - 300, q.on('kruist', 1, 0.5) * (1 - R), t);
    b63_laag(ctx, R, () => regel(ctx, 'JULI', 200, 120, 1, C.text, 40, 'left', 700));
    persoon(ctx, 'noor', 1150, V, 545, { pose: 'staan', kijk: 1, uit: q.on('groene', 1, 0.4) > 0.5 ? 'verbaasd' : 'neutraal', t });
    const K = q.on('peulen', 1, 0.6), src = pk && pk.peul ? pk.peul : [700, 560];
    const kl = ['geel', 'geel', 'groen', 'geel', 'geel', 'geel', 'groen', 'geel'];
    zoomCircle(ctx, 1600, 450, 250, src[0], src[1], 'peul · vergroot', K, () => { bg(ctx, 'schema');
      const gr = q.on('groene', 1, 0.6);
      b63_peul(ctx, 1600, 450, 420, { kleur: kl.map(k => k === 'groen' && gr < 0.5 ? null : k), n: 8 }); });
    b63_puzzel(ctx, 'Raadsel', q.on('raadsel', 1, 0.5));
  },
});
