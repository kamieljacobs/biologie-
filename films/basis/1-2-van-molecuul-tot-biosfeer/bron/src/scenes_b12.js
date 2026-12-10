// Basis biologie 1.2 Van molecuul tot biosfeer — scènes per alinea (v1.0, 10 dec 2026).
// Eén lange uitzoom van klein naar groot met 'jij' als voorbeeld; rechts groeit de ladder mee (teal onder, oker boven, actief goud).
// Look: Micro in zoomcirkels (molecuul, cel, weefsel); Schema voor lichaam, stad, ladder; Macro kort voor het park.
// Cast (zonder naam): de leerling = Noor (outfit 'school'), de docent = mevrouw Visser (outfit 'practicum', verrekijker), mensen in de stad = castpersonages.
// Raadselveiligheid: hartspierweefsel en losse hartspiercellen staan stil; geen animatie van samentrekken, geen labels over samenwerken of signalen.

const B12_HX = 560, B12_HY = 470, B12_HS = 1.8; // groot hart in s08 (en begin s09)
const B12_ZX = 640, B12_ZY = 440, B12_ZR = 330; // vaste zoomcirkel in H1
function b12_micro(ctx, x, y, r) { ctx.fillStyle = C.bgMicro; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function b12_moleculen(ctx, t, x, y, r, s = 34, a = 1) { for (let i = 0; i < 14; i++) { const an = hash(i) * 6.283, d = Math.sqrt(hash(i + 20)) * r * 0.85, w = wander(i, t, 10, 0.6);
  b12_water(ctx, x + Math.cos(an) * d + w.x, y + Math.sin(an) * d + w.y, s, hash(i + 5) * 6 + t * 0.3 * (hash(i) - 0.5), a); } }
function b12_maat(ctx, s, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; metaText(ctx, s, x, y, C.grain, 'center', 26); ctx.restore(); }
function b12_aw(ctx, s, a) { regel(ctx, s, 80, 120, a, C.groen, 36, 'left', 700); }
// Noor met de bloedsomloop op de romp (hart op zijn plek, iets links van het midden van het lichaam = rechts voor de kijker)
function b12_lijfMetVaten(ctx, x, voet, h, t, o = {}) { const { vat = 0, hart = 0, goud = 0, uit = 'neutraal', a = 1 } = o;
  const r = persoon(ctx, 'noor', x, voet, h, { uit, t, a }); if (!r.hoofd) return r; const hh = r.hoofd.r / 0.55, top = voet - h * ((CAST.noor && CAST.noor.lengte) || 1);
  const hx = x + hh * 0.28, hy = top + hh * 2.05; r.hart = [hx, hy];
  if (vat > 0) { ctx.save(); ctx.globalAlpha *= vat * a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const lijn = (pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
    const hl = r.handL || { x: x - hh * 1.05, y: top + hh * 4.1 }, hr = r.handR || { x: x + hh * 1.05, y: top + hh * 4.1 }, hp = r.heup || { x, y: top + hh * 3.45 };
    for (const [col, d] of [['#D8604A', -6], ['#5C8FC4', 6]]) {
      lijn([[hx, hy], [x + d * 0.5, top + hh * 1.5], [x + d * 0.5, top + hh * 1.12]], col, 9);                                     // naar de hals (niet over het gezicht)
      lijn([[hx, hy], [x - hh * 0.75, top + hh * 1.55 + d], [hl.x + d * 0.4, hl.y - hh * 0.15]], col, 8);                             // linkerarm
      lijn([[hx, hy], [x + hh * 0.78, top + hh * 1.55 + d], [hr.x + d * 0.4, hr.y - hh * 0.15]], col, 8);                             // rechterarm
      lijn([[hx, hy], [x + d * 0.6, hp.y], [x - hh * 0.32 + d * 0.4, voet - hh * 0.35]], col, 9);                                    // linkerbeen
      lijn([[x + d * 0.6, hp.y], [x + hh * 0.32 + d * 0.4, voet - hh * 0.35]], col, 9); }                                           // rechterbeen
    // bloed stroomt (kleine bolletjes langs de armen en benen)
    for (let i = 0; i < 10; i++) { const u = (t * 0.35 + i / 10) % 1, k = i % 4, tgt = [[hl.x, hl.y - hh * 0.15], [hr.x, hr.y - hh * 0.15], [x - hh * 0.32, voet - hh * 0.35], [x + hh * 0.32, voet - hh * 0.35]][k]; circ(ctx, lerp(hx, tgt[0], u), lerp(hy, tgt[1], u), 4.5, '#F08A70'); }
    ctx.restore(); }
  if (hart > 0) b12_hart(ctx, hx, hy, hh * 0.62 / 180, { a: hart * a, goud });
  return r; }
function b12_mensen(ctx, t, a = 1, glow = 0) { const ids = [['henk', 'gewoon'], ['lotte', 'zomer'], ['bilal', 'zomer'], ['noor', 'school'], ['sam', 'zomer'], ['yasmin', 'school'], ['daan', 'school'], ['kim', 'gewoon']];
  ids.forEach(([id, of], i) => persoon(ctx, id, 140 + i * 172, 800 - (i % 2) * 24, id === 'henk' || id === 'kim' ? 380 : 360, { outfit: of, t, a: id === 'noor' ? 1 : a, uit: i % 3 ? 'blij' : 'neutraal', kijk: i < 4 ? 1 : -1 }));
  if (glow > 0) { ctx.save(); ctx.globalAlpha *= glow * a; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); roundRect(ctx, 40, 380, 1420, 460, 40); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); } }
function b12_parkScene(ctx, t, q, o = {}) { const { ladder = 8, actief = 8, goud = 0, wijs = 0, zon: Z = 1 } = o;
  const v = b12_park(ctx, t, { zon: Z }); b12_vijver(ctx, v, 1, o.vijverGoud || 0);
  b12_boom(ctx, 170, 640, 420); b12_boom(ctx, 1320, 620, 380, 1, '#46805A'); b12_boom(ctx, 1050, 560, 260, 1, '#3A6E48');
  const ea = o.eek == null ? 1 : o.eek; b12_eekhoorn(ctx, 300, 760, 1.2, ea);
  const ee = o.eend == null ? 1 : o.eend, vi = o.vis == null ? 1 : o.vis;
  for (let i = 0; i < 3; i++) b12_vis(ctx, 600 + i * 150 + Math.sin(t * 0.8 + i) * 30, 728 + (i % 2) * 22, 1.1, vi, i % 2 ? -1 : 1);
  b12_vijverVoor(ctx, v, vi);
  b12_eend(ctx, 560 + Math.sin(t * 0.4) * 20, 670, 1.3, ee, 1); b12_eend(ctx, 930 - Math.sin(t * 0.5) * 16, 684, 1.2, ee, -1);
  b12_bank(ctx, 1240, 820, 1.2);
  persoon(ctx, 'visser', 1150, 830, 560, { outfit: 'practicum', pose: wijs > 0.5 ? 'wijs' : 'vasthouden', kijk: -1, t, uit: 'blij', hold: (c, x, y, an) => b12_verrekijker(c, x, y, an) });
  b12_ladder(ctx, ladder, actief, 1);
  return v; }

Object.assign(SCENES, {
  title(ctx, t) { b12_ladder(ctx, 11, -1, 1, { x: 1440, w: 400, step: 66 }); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { const v = b12_park(ctx, t, { br: W, zon: 1 }); b12_vijver(ctx, v); b12_boom(ctx, 170, 640, 420); b12_boom(ctx, 1080, 560, 260, 1, '#3A6E48');
    b12_eend(ctx, 620 + Math.sin(t * 0.5) * 20, 676, 1.3, 1, 1); b12_eend(ctx, 880, 690, 1.2, 1, -1); b12_vijverVoor(ctx, v, 0.4);
    b12_bank(ctx, 360, 830, 1.2); const wijs = t < q.at('kaartapp') + 0.2;
    persoon(ctx, 'visser', 330, 830, 560, { outfit: 'practicum', pose: 'wijs', kijk: 1, t, uit: 'blij', hold: (c, x, y, an) => b12_verrekijker(c, x, y, an) });
    const P = q.on('kaartapp', 1, 0.5), z = clamp((t - q.at('huis') + 0.2) / Math.max(1, q.at('aarde') - q.at('huis') + 0.3), 0, 1) * 4;
    const Kl = q.on('allerkleinste', 1, 1.0);
    b12_telefoon(ctx, 1460, 450, 400, 760, P * (1 - Kl), (x0, y0, w, h) => b12_kaart(ctx, x0, y0, w, h, z, t));
    if (P > 0 && Kl < 1) { const lab = z < 0.6 ? 'ÉÉN HUIS' : z < 3.4 ? '' : 'DE AARDE'; if (lab) metaText(ctx, lab, 1460, 875 - 10, C.goud, 'center', 26); }
    if (Kl > 0) { ctx.fillStyle = C.bgSchema; ctx.fillRect(0, 0, W, H); /* harde wissel: geen halfdoorzichtige docent */ const r = lerp(2, 14, Kl); circ(ctx, 960, 440, r, C.goud); b12_maat(ctx, 'HEEL KLEIN', 960, 520, Kl); } },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); const Z = ramp(t, 0, 0.6);
    zoomCircle(ctx, B12_ZX, B12_ZY, B12_ZR, 960, 440, '', Z, () => { b12_micro(ctx, B12_ZX, B12_ZY, B12_ZR); b12_moleculen(ctx, t, B12_ZX, B12_ZY, B12_ZR, 34, 1);
      const Wa = q.on('water', 1, 0.5); if (Wa > 0) b12_water(ctx, B12_ZX, B12_ZY, 70, 0.2, Wa); });
    naamBij(ctx, 'molecuul', 'piepklein deeltje', B12_ZX + B12_ZR + 30, B12_ZY - 160, q.on('moleculen', 1, 0.5), 'left');
    naamBij(ctx, 'water', '', B12_ZX, B12_ZY - 135, q.on('water', 1, 0.5), 'center');
    b12_maat(ctx, '± 0,3 NM PER MOLECUUL', B12_ZX, B12_ZY + B12_ZR + 44, Z);
    tag(ctx, 'leeft niet', B12_ZX + B12_ZR + 160, B12_ZY + 40, C.text2, q.on('leeft', 1, 0.5), 'center', 30);
    b12_ladder(ctx, ramp(t, 0.2, 0.5), q.on('moleculen', 1, 0.4) > 0.5 ? 0 : -1); },

  s04(ctx, t, q) { bg(ctx, 'schema'); const Ce = q.on('cel', 1, 0.6), Or = q.on('organellen', 1, 0.5);
    zoomCircle(ctx, B12_ZX, B12_ZY, B12_ZR, 960, 440, '', 1, () => { b12_micro(ctx, B12_ZX, B12_ZY, B12_ZR);
      // de moleculen zakken weg in de cel: uitzoom
      b12_moleculen(ctx, t, B12_ZX, B12_ZY, B12_ZR, 34 * (1 - Ce * 0.9), 1 - Ce);
      b12_hartspiercel(ctx, B12_ZX, B12_ZY, lerp(60, 520, Ce), lerp(14, 120, Ce), { a: Ce, org: Or, goud: q.on('kleinste', 1, 0.5) * (1 - Or) }); });
    if (Or > 0) b12_orgPos(B12_ZX, B12_ZY, 520, 120).forEach((p, i) => { ctx.save(); ctx.globalAlpha *= Or * ramp(t, q.at('organellen') + i * 0.06, 0.3); ctx.beginPath(); ctx.arc(p[0], p[1], 15, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); });
    naamBij(ctx, 'cel', q.on('kleinste', 1, 0.5) > 0.5 ? 'kleinste levende stukje' : '', B12_ZX + B12_ZR + 30, B12_ZY - 120, Ce, 'left');
    naamBij(ctx, 'hartspiercel', 'uit je hart', B12_ZX + B12_ZR + 30, B12_ZY + 20, q.on('hart', 1, 0.5) * (1 - q.on('Erin', 1, 0.3)), 'left');
    naamBij(ctx, 'organellen', 'kleine onderdelen', B12_ZX, B12_ZY + 120, Or, 'center');
    b12_maat(ctx, '± 0,1 MM LANG', B12_ZX, B12_ZY + B12_ZR + 44, q.on('millimeter', 1, 0.5));
    b12_ladder(ctx, 1 + Or + (Or > 0.99 ? 1 : 0), Or > 0.5 ? 1 : (Ce > 0.5 ? -1 : 0)); // organel komt pas als hij genoemd wordt
    b12_ladderCel(ctx, Ce, Or); },

  s05(ctx, t, q) { bg(ctx, 'schema'); const He = ramp(t, 0, 0.6);
    zoomCircle(ctx, B12_ZX, B12_ZY, B12_ZR, 960, 440, '', 1, () => { b12_micro(ctx, B12_ZX, B12_ZY, B12_ZR);
      const s = lerp(1, 0.35, He); for (let i = -3; i <= 3; i++) for (let j = -4; j <= 4; j++) { const show = (i === 0 && j === 0) ? 1 : He; b12_hartspiercel(ctx, B12_ZX + i * 520 * s * 1.06 + (j % 2) * 260 * s, B12_ZY + j * 130 * s, 520 * s, 120 * s, { a: show, strepen: 1 }); }
      ctx.fillStyle = rgba(C.bgMicro, 0.55 * q.on('hoop', 1, 0.5)); ctx.fillRect(B12_ZX - B12_ZR, B12_ZY - B12_ZR, 2 * B12_ZR, 2 * B12_ZR); });
    vraagteken(ctx, B12_ZX, B12_ZY + 50, q.on('hoop', 1, 0.5), 220);
    regel(ctx, 'WAT DENK JE?', B12_ZX + B12_ZR + 40, 130, q.on('denk', 1, 0.4), C.goud, 34, 'left', 700);
    b12_ladder(ctx, 3, 2); },

  s07(ctx, t, q) { bg(ctx, 'schema'); b12_aw(ctx, 'antwoord a: ook andere cellen', ramp(t, 0.1, 0.4));
    const We = q.on('weefsel', 1, 0.5), Vl = q.on('vlies', 1, 0.5), Hs = q.on('hartspierweefsel', 1, 0.5);
    zoomCircle(ctx, B12_ZX, B12_ZY + 20, B12_ZR, 960, 440, '', 1, () => { b12_micro(ctx, B12_ZX, B12_ZY + 20, B12_ZR);
      const cy = B12_ZY + 20; b12_weefsel(ctx, B12_ZX, cy, 2 * B12_ZR, 2 * B12_ZR * lerp(1, 0.62, Vl), { L: 230, Hh: 44, goud: (1 - Vl) * We * 0.6 });
      b12_vlies(ctx, B12_ZX, cy - B12_ZR * 0.62 - 18, 2 * B12_ZR, 34, Vl, Vl * (q.on('Ook', 1, 0.4)));
      b12_vlies(ctx, B12_ZX, cy + B12_ZR * 0.62 + 18, 2 * B12_ZR, 34, Vl, Vl * (q.on('Ook', 1, 0.4))); });
    naamBij(ctx, 'weefsel', 'lijken op elkaar', B12_ZX + B12_ZR + 26, B12_ZY - 40, We * (1 - Hs), 'left');
    naamBij(ctx, 'hartspierweefsel', '', B12_ZX + B12_ZR + 26, B12_ZY + 30, Hs, 'left');
    naamBij(ctx, 'dun vlies', 'ook een weefsel', B12_ZX + B12_ZR + 26, B12_ZY - B12_ZR * 0.62 - 30, Vl, 'left');
    b12_maat(ctx, 'STUKJE HARTWAND · VERGROOT', B12_ZX, B12_ZY + B12_ZR + 64, 1);
    b12_ladder(ctx, 3 + We, We > 0.5 ? 3 : 2); },

  s08(ctx, t, q) { bg(ctx, 'schema'); const Or = q.on('orgaan', 1, 0.5), Po = q.on('pompt', 1, 0.5);
    const sx = B12_HX, sy = B12_HY, S = B12_HS; b12_hart(ctx, sx, sy, S, { goud: Or * 0.8, puls: Po * 0.035 * Math.max(0, Math.sin(t * 7)) }); // knijpt als geheel
    // twee weefsels als delen van het orgaan (zoomcirkels kloppen niet mee)
    const Vs = q.on('Verschillende', 1, 0.5);
    [['hartspierweefsel', 0], ['dun vlies', 1]].forEach(([n, i]) => { const x = 1100, y = 300 + i * 270; zoomCircle(ctx, x, y, 105, sx + S * (50 - i * 120), sy + S * (20 + i * 30), '', Vs, () => { b12_micro(ctx, x, y, 105); if (i === 0) b12_weefsel(ctx, x, y, 220, 220, { L: 130, Hh: 28 }); else b12_vlies(ctx, x, y, 220, 60, 1); });
      naamBij(ctx, n, '', x, y + 150, Vs, 'center'); });
    naamBij(ctx, 'orgaan', 'eigen taak', sx - S * 120, sy + 20, Or, 'right');
    // bloed wordt rondgepompt: de aortaboog uit, de holle ader in (blijft onder y ± 200)
    if (Po > 0) for (let i = 0; i < 8; i++) { const u = (t * 0.45 + i / 8) % 1, ab = (v) => { const P = [[-8, -52], [-14, -125], [30, -150], [62, -128]], m = 1 - v; return [m * m * m * P[0][0] + 3 * m * m * v * P[1][0] + 3 * m * v * v * P[2][0] + v * v * v * P[3][0], m * m * m * P[0][1] + 3 * m * m * v * P[1][1] + 3 * m * v * v * P[2][1] + v * v * v * P[3][1]]; };
      const [ax, ay] = ab(u); circ(ctx, sx + S * ax, sy + S * ay, 7, rgba('#F4A08A', Po)); circ(ctx, sx + S * -54, sy + S * lerp(-140, -55, u), 7, rgba('#9CC0E8', Po)); }
    b12_maat(ctx, 'HART · ONGEVEER ZO GROOT ALS JE VUIST', sx, 862, ramp(t, 0.2, 0.5));
    b12_ladder(ctx, 4 + Or, Or > 0.5 ? 4 : 3); },

  s09(ctx, t, q) { bg(ctx, 'schema'); const Bv = q.on('bloedvaten', 1, 0.6), Os = q.on('orgaanstelsel', 1, 0.5), Bs = q.on('bloedsomloop', 1, 0.5);
    // korte uitzoom: het grote hart uit s08 krimpt naar zijn plek in de borst, het lichaam verschijnt eromheen
    const Z = ramp(t, 0.05, 1.1), La = ramp(t, 0.55, 0.3);
    const r = b12_lijfMetVaten(ctx, 700, 840, 640, t, { vat: Bv, hart: 0, a: La }); const hh = r.hoofd ? r.hoofd.r / 0.55 : 105, hp = r.hart || [729, 413];
    b12_hart(ctx, lerp(B12_HX, hp[0], Z), lerp(B12_HY, hp[1], Z), lerp(B12_HS, hh * 0.62 / 180, Z), { goud: q.on('Hart', 1, 0.5) * (1 - Bv) });
    const hr = r.handR || { x: 800, y: 600 };
    naamBij(ctx, 'hart', '', hp[0] + 46, hp[1] + 10, q.on('Hart', 1, 0.5) * (1 - Os) * La, 'left');
    naamBij(ctx, 'bloedvaten', '', hr.x + 34, hr.y - 70, Bv * (1 - Os), 'left');
    naamBij(ctx, 'orgaanstelsel', Bs > 0.5 ? 'de bloedsomloop' : 'organen met één grote taak', 960, 330, Os, 'left');
    b12_ladder(ctx, 5 + Os, Os > 0.5 ? 5 : 4); },

  s10(ctx, t, q) { bg(ctx, 'schema'); const Or = q.on('organisme', 1, 0.5), Ji = q.on('jij', 1, 0.5);
    // het lichaam: eerst nog met bloedsomloop, dan het hele organisme
    b12_lijfMetVaten(ctx, 700, 840, 640, t, { vat: 1 - Ji, hart: 1 - Ji, uit: Ji > 0.5 ? 'blij' : 'neutraal' });
    if (Ji > 0) { ctx.save(); ctx.globalAlpha *= Ji; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); roundRect(ctx, 520, 170, 360, 690, 40); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
    naamBij(ctx, 'organisme', 'één levend wezen', 960, 420, Or, 'left');
    b12_ladder(ctx, 6 + Or, Or > 0.5 ? 6 : 5); },

  // ---------- H2 ----------
  s11(ctx, t, q) { b12_straat(ctx); const Me = q.on('mensen', 1, 0.3), Po = q.on('populatie', 1, 0.5);
    b12_mensen(ctx, t, Me, Po);
    naamBij(ctx, 'populatie', q.on('soort', 1, 0.5) > 0.5 ? 'één soort · één gebied' : '', 750, 330, Po, 'center');
    b12_ladder(ctx, 7 + Po, Po > 0.5 ? 7 : 6); },

  s12(ctx, t, q) { b12_straat(ctx); b12_mensen(ctx, t, 1, 1 - q.on('Nee', 1, 0.4) * 0.6);
    const Ho = q.on('honden', 1, 0.5), Ne = q.on('Nee', 1, 0.5), Ei = q.on('eigen', 1, 0.6);
    // één hond tussen de mensen, dan de honden apart
    const hx = lerp(820, 1240, Ei), hy = lerp(840, 860, Ei); b12_hond(ctx, hx, hy, 1.0, Ho, -1, '#B08A5C', t);
    kruis(ctx, 820, 690, 34, Ne * (1 - Ei));
    b12_hond(ctx, 1110, 860, 0.9, Ei, 1, '#6A5040', t); b12_hond(ctx, 1380, 860, 0.85, Ei, -1, '#D8C4A0', t);
    if (Ei > 0) { ctx.save(); ctx.globalAlpha *= Ei; ctx.strokeStyle = C.oker; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); roundRect(ctx, 1020, 740, 460, 140, 30); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
    naamBij(ctx, 'populatie honden', '', 1250, 715, Ei, 'center');
    naamBij(ctx, 'populatie mensen', '', 560, 330, Ne, 'center');
    b12_ladder(ctx, 8, 7); },

  s13(ctx, t, q) { const Pa = q.on('park', 1, 0.4), Lg = q.on('vijver', 1, 0.8);
    b12_parkScene(ctx, t, q, { ladder: 8 + Lg, actief: Lg > 0.5 ? 8 : 7, wijs: q.on('vissen', 1, 0.3), zon: 1 });
    // namen kort bij elke populatie, zodra genoemd
    naamBij(ctx, 'bomen', '', 170, 210, q.on('Bomen', 1, 0.4) * (1 - Lg), 'center'); naamBij(ctx, 'eekhoorns', '', 300, 640, q.on('eekhoorns', 1, 0.4) * (1 - Lg), 'center');
    naamBij(ctx, 'eenden', '', 600, 610, q.on('eenden', 1, 0.4) * (1 - Lg), 'center'); naamBij(ctx, 'vissen', '', 760, 800, q.on('vissen', 1, 0.4) * (1 - Lg), 'center');
    if (Lg > 0) { ctx.save(); ctx.globalAlpha *= Lg; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); for (const [x, y, rx, ry] of [[170, 440, 190, 230], [300, 715, 70, 70], [745, 700, 290, 80], [1320, 430, 170, 210], [1050, 440, 120, 140]]) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.283); ctx.stroke(); } ctx.setLineDash([]); ctx.restore(); }
    naamBij(ctx, 'levensgemeenschap', 'alle populaties samen', 760, 130, Lg, 'center'); },

  s14(ctx, t, q) { b12_parkScene(ctx, t, q, { ladder: 9, actief: 8, zon: 1 });
    vraagteken(ctx, 760, 520, q.on('hoort', 1, 0.5), 220);
    regel(ctx, 'WAT DENK JE?', 760, 130, q.on('denk', 1, 0.4), C.goud, 34, 'center', 700); },

  s16(ctx, t, q) { const Ec = q.on('ecosysteem', 1, 0.5), Wa = q.on('Water', 1, 0.5), Bo = q.on('bodem', 1, 0.5), Li = q.on('licht', 1, 0.5), Zo = q.on('Zonder', 1, 0.5);
    b12_parkScene(ctx, t, q, { ladder: 9 + Ec, actief: Ec > 0.5 ? 9 : 8, zon: 1, vijverGoud: Wa });
    b12_aw(ctx, 'antwoord c: met water en bodem', ramp(t, 0.1, 0.4));
    if (Bo > 0) { ctx.save(); ctx.globalAlpha *= Bo; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(10, 862); ctx.lineTo(1495, 862); ctx.stroke(); ctx.restore(); }
    if (Li > 0) { ctx.save(); ctx.globalAlpha *= Li; ctx.beginPath(); ctx.arc(1260, 150, 90, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    naamBij(ctx, 'water', '', 760, 640, Wa, 'center'); naamBij(ctx, 'bodem', '', 120, 850, Bo, 'left'); naamBij(ctx, 'licht', '', 1260, 290, Li, 'center');
    naamBij(ctx, 'ecosysteem', 'levend + levenloos', 820, 270, Ec, 'center');
    // zonder vijver: klein kaartje met doorgestreepte vijver, vissen en eenden
    if (Zo > 0) { const X0 = 80, Y0 = 160; ctx.save(); ctx.globalAlpha *= Zo; roundRect(ctx, X0, Y0, 520, 170, 18); shape(ctx, rgba(C.bgSchema, 0.95), C.line, 2);
      ctx.beginPath(); ctx.ellipse(X0 + 90, Y0 + 90, 60, 24, 0, 0, 6.283); ctx.fillStyle = '#2E5F9A'; ctx.fill(); kruis(ctx, X0 + 90, Y0 + 90, 30, 1);
      text(ctx, '→', X0 + 180, Y0 + 102, fTekst(44, 700), C.text2, 'center'); b12_vis(ctx, X0 + 270, Y0 + 90, 1.1, 1); kruis(ctx, X0 + 270, Y0 + 90, 26, q.on('vissen', 1, 0.4));
      b12_eend(ctx, X0 + 420, Y0 + 105, 1.0, 1); kruis(ctx, X0 + 420, Y0 + 90, 30, q.on('eenden', 1, 0.4)); ctx.restore(); } },

  s17(ctx, t, q) { bg(ctx, 'schema'); const Ze = ramp(t, 0, 1.4), Bi = q.on('biosfeer', 1, 0.6);
    // uitzoom: het park wordt een stipje op de aarde (echte wereldbol, aarde() uit de oude film Van molecuul tot biosfeer)
    ctx.fillStyle = '#0E1420'; ctx.fillRect(0, 0, 1505, 880);
    const X = 740, Y = 480, R = lerp(900, 330, Ze); aarde(ctx, X, Y, R, 1, 0);
    if (Bi > 0) { ctx.save(); ctx.globalAlpha *= Bi; ctx.beginPath(); ctx.arc(X, Y, R + 10, 0, 6.283); ctx.strokeStyle = C.groen; ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); }
    // labels op hun gebied: zelfde projectie als aarde() (midden 12° O, 22° N)
    const P = (lo, la) => { const d = (lo - 12) * Math.PI / 180, f = la * Math.PI / 180, c = 22 * Math.PI / 180; return [X + R * Math.cos(f) * Math.sin(d), Y - R * (Math.cos(c) * Math.sin(f) - Math.sin(c) * Math.cos(f) * Math.cos(d))]; };
    const pl = [['steden', 'Steden', 5, 50], ['bossen', 'bossen', 22, 0], ['zeeën', 'zeeën', -28, 14], ['woestijnen', 'woestijnen', 14, 24]];
    pl.forEach(([s2, w, lo, la]) => { const [x, y] = P(lo, la), a = q.on(w, 1, 0.4) * (1 - Bi * 0.7); if (a <= 0.01) return; circ(ctx, x, y, 7, rgba(C.goud, a)); tag(ctx, s2, x, y - 16, C.groen, a, 'center', 28); });
    naamBij(ctx, 'biosfeer', 'overal waar leven is', 1010, 140, Bi, 'left');
    b12_ladder(ctx, 10 + Bi, Bi > 0.5 ? 10 : 9); },

  // ---------- Samenvatting ----------
  s18(ctx, t, q) { bg(ctx, 'schema'); const n = clamp((t - 0.3) / Math.max(1, q.at('eronder') + 0.8), 0, 1) * 11;
    b12_ladder(ctx, Math.max(1, n), Math.min(10, Math.floor(n)), 1, { x: 1120, w: 380, paneel: false });
    const Sp = q.on('springen', 1, 0.4), Ji = q.on('Jij', 1, 0.4);
    // één losse cel naast de leerling
    zoomCircle(ctx, 300, 380, 150, 300, 380, '', Sp, () => { b12_micro(ctx, 300, 380, 150); b12_hartspiercel(ctx, 300, 380, 200, 46, {}); });
    naamBij(ctx, 'één cel', '', 300, 580, Sp, 'center'); kruis(ctx, 410, 270, 26, Sp);
    // de plas ligt er al; bij 'Jij' springt de leerling eroverheen van links naar rechts
    ctx.beginPath(); ctx.ellipse(740, 850, 120, 20, 0, 0, 6.283); ctx.fillStyle = '#2E5F9A'; ctx.fill();
    const u = clamp((t - q.at('Jij') + 0.1) / 0.9, 0, 1), sp = ease(u), nx = lerp(560, 930, sp), hop = Math.sin(Math.PI * u) * 130;
    persoon(ctx, 'noor', nx, 840 - hop, 520, { outfit: 'school', t, uit: u > 0 ? 'lacht' : 'neutraal', a: 1, pose: u > 0 && u < 1 ? 'zwaai' : (u >= 1 ? 'wijsOmhoog' : 'staan') });
    vink_(ctx, 1030, 300, 30, ramp(t, q.at('Jij') + 0.9, 0.3)); },

  // ---------- Raadsel ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const Sc = q.on('laboratorium', 1, 0.6), Ha = q.on('hart', 2, 0.6);
    b12_schaaltje(ctx, 520, 500, 330, Sc); ctx.save(); ctx.globalAlpha *= Sc; metaText(ctx, 'LOSSE HARTSPIERCELLEN', 520, 720, C.grain, 'center', 26); ctx.restore();
    b12_hart(ctx, 1380, 470, 1.55, { a: Ha }); ctx.save(); ctx.globalAlpha *= Ha; metaText(ctx, 'HART', 1380, 720, C.grain, 'center', 26); ctx.restore();
    ctx.save(); ctx.globalAlpha *= ramp(t, 0.1, 0.5); roundRect(ctx, 760, 60, 400, 110, 18); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'RAADSEL', 960, 132, fTitel(52), C.goud, 'center'); ctx.restore();}
});

// cel op de ladder: de trede CEL verschijnt met de cel, ORGANEL pas als hij genoemd wordt (ladder-volgorde molecuul · organel · cel)
function b12_ladderCel(ctx, Ce, Or) { if (Ce <= 0.01 || Or > 0.99) return; // tekent alleen de trede CEL, zolang ORGANEL er nog niet staat
  const x = 1545, w = 345, yb = 842, step = 67, hT = 54, i = 2, y = yb - step * i - hT; ctx.save(); ctx.globalAlpha *= Ce * (1 - Or);
  roundRect(ctx, x, y, w, hT, 10); shape(ctx, rgba(C.goud, 0.28), C.goud, 3.5); ctx.font = fMeta(21); ctx.letterSpacing = '2px'; ctx.fillStyle = C.text; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CEL', x + w / 2, y + hT / 2 + 1); ctx.letterSpacing = '0px'; ctx.restore(); }
