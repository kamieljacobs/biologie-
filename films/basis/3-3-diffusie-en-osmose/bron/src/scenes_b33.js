// Basis biologie 3.3 Diffusie en osmose — scènes per alinea (v1.0, 10 dec 2026).
// Looks: Macro (keuken, tafel) voor de herkenbare momenten; Schema voor deeltjes en membraan (zoomcirkel of eigen vlak, NIET OP SCHAAL);
// Micro voor de komkommercellen. Cast: de leerling = Noor (outfit 'school'), zonder naam.
// Schaal (zie storyboard.md): breed keukenbeeld 3,4 px/cm (Noor 165 cm = 560 px, glas 12 cm = 41 px, kom 16 cm = 54 px);
// close-up glas 41,7 px/cm (glas 12 cm = 500 px); close-up kom 40 px/cm (kom 16 cm = 640 px, plak 4 cm = 160 px); raadsel 41,7 px/cm (rozijn ± 1 cm = 42 px).

const B33_GL = { x: 150, y: 250, w: 330, h: 500 };       // close-up glas (counter op y = 750)
const B33_Z = { x: 1180, y: 480, r: 330 };               // zoomcirkel deeltjes
const B33_BLAD = 535;                                     // werkblad in het brede beeld (90 cm hoog)
const B33_laag = (ctx, a, fn) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); };

function b33_breed(ctx, t, o = {}) { // breed keukenbeeld: Noor met fles of zoutvaatje boven glas of kom
  const { wat = 'fles', druppel = 0, tilt = 0, zout = 0 } = o; b33_keuken(ctx, B33_BLAD);
  let hand = null; const nx = 700, h = 560, voet = 840;
  persoon(ctx, 'noor', nx, voet, h, { outfit: 'school', uit: 'neutraal', pose: 'wijs', kijk: 1, t, hold: (c, x, y) => { hand = [x, y]; } });
  if (hand) { if (wat === 'fles') b33_fles(ctx, hand[0] + 10, hand[1] - 20, 100, { rot: 0.4 + tilt * 2.4 }); else b33_zoutvaatje(ctx, hand[0] + 8, hand[1] - 6, 34, { rot: 0.4 + tilt * 2.4 }); }
  const tuit = hand ? (wat === 'fles' ? [hand[0] + 10 + Math.sin(0.4 + tilt * 2.4) * 100, hand[1] - 20 - Math.cos(0.4 + tilt * 2.4) * 100] : [hand[0] + 8 + Math.sin(0.4 + tilt * 2.4) * 40, hand[1] - 6 - Math.cos(0.4 + tilt * 2.4) * 40]) : [nx + 160, 400];
  const gx = tuit[0];
  if (wat === 'fles') { b33_glas(ctx, gx - 14, B33_BLAD - 41, 28, 41, druppel > 0.9 ? 0.2 : 0, { t }); b33_druppel(ctx, gx, tuit[1] + 6, B33_BLAD - 30, druppel, 5); }
  else { b33_kom(ctx, gx, B33_BLAD - 14, 54, { zout }); if (zout > 0 && zout < 1) for (let k = 0; k < 5; k++) { const u = (t * 2 + k / 5) % 1; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(gx - 8 + hash(k) * 16, lerp(tuit[1] + 4, B33_BLAD - 14, u), 3, 3); } }
  return gx;
}
function b33_closeGlas(ctx, fase, t, a = 1, gx = B33_GL.x) { b33_keuken(ctx, B33_GL.y + B33_GL.h, { raam: false, tegel: 420 }); b33_glas(ctx, gx, B33_GL.y, B33_GL.w, B33_GL.h, fase, { t, a }); }
function b33_zoom(ctx, t, tt, o = {}) { const { a = 1, spread = 0, sporen = 1, bron = [B33_GL.x + 90, B33_GL.y + 380] } = o;
  zoomCircle(ctx, B33_Z.x, B33_Z.y, B33_Z.r, bron[0], bron[1], '', a, () => b33_deeltjesVeld(ctx, B33_Z.x, B33_Z.y, B33_Z.r, tt, { spread, sporen, glowK: o.glowK }));
  B33_laag(ctx, a, () => metaText(ctx, 'VEEL KLEINER DAN EEN CEL · NIET OP SCHAAL', B33_Z.x, B33_Z.y + B33_Z.r + 44, C.goud, 'center', 28)); }
function b33_legenda(ctx, aW, aK, t) { // naam direct naast een voorbeelddeeltje, rechts van de cirkel
  B33_laag(ctx, aW, () => { watermolecuul(ctx, 1600, 330, 1.2, Math.sin(t) * 10); naamBij(ctx, 'watermolecuul', '', 1645, 342, 1, 'left'); });
  B33_laag(ctx, aK, () => { b33_kleurstof(ctx, 1600, 470, 0.85, Math.sin(t * 0.7) * 0.2); naamBij(ctx, 'kleurstof', '', 1655, 482, 1, 'left'); }); }
function b33_cellen(ctx, t, vac, o = {}) { // drie komkommercellen die het beeld vullen (Micro)
  ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); const { omgeving = 'zout', omgA = 1, wandGlow = 0, focus = null } = o;
  if (omgeving === 'water') { ctx.fillStyle = rgba(C.teal, 0.10 * omgA); ctx.fillRect(0, 0, W, H); }
  const ank = b33_plantRij(ctx, 260, 470, 3, 450, 500, { t, vac: Math.min(vac, 0.93), wandGlow, focus });
  ank.forEach((A, i) => b33_vacDeeltjes(ctx, A.vacuole[0], A.vacuole[1], 450 * 0.3 * vac, 500 * 0.3 * vac, 4, t + i));
  if (omgeving === 'zout') B33_laag(ctx, omgA, () => { for (let i = 0; i < 34; i++) { const bx = 120 + hash(i * 3) * 1680, by = hash(i * 3 + 1) < 0.5 ? 150 + hash(i * 3 + 2) * 50 : 790 + hash(i * 3 + 2) * 50; const w = wander(i + 700, t, 4, 0.7); zoutBlokje(ctx, bx + w.x, by + w.y, 12, hash(i) * 2); } });
  return ank; }

Object.assign(SCENES, {
  title(ctx, t) { b33_glas(ctx, 1260, 230, 340, 520, 0.62 + 0.1 * Math.sin(t * 0.3), { t }); ctx.fillStyle = B33.blad; ctx.fillRect(1120, 750, 620, 12); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { const close = t >= q.at('roert') - 0.1, later = t >= q.at('Toch') - 0.05;
    if (!close) { b33_breed(ctx, t, { wat: 'fles', tilt: ramp(t, 0.2, 0.6) * (1 - ramp(t, q.at('vallen') + 0.6, 0.4)), druppel: clamp((t - q.at('vallen') + 0.2) / 0.8, 0, 1) }); return; }
    const fase = later ? lerp(0.35, 1, ramp(t, q.at('Toch'), 2.2)) : lerp(0.08, 0.3, ramp(t, q.at('roert'), 1.5));
    b33_closeGlas(ctx, fase, t, 1, 520);
    if (later) metaText(ctx, 'EEN TIJDJE LATER', 120, 120, C.goud, 'left', 30);
    else metaText(ctx, 'NIEMAND ROERT', 120, 120, C.goud, 'left', 30);
    b33_puzzel(ctx, 1060, 240, 640, 'HOE KAN DAT', 'zonder roeren?', null, q.on('Hoe', 1, 0.5)); },

  // ---------- H1 ----------
  s03(ctx, t, q) { b33_closeGlas(ctx, 0.3, t); const Z = ramp(t, 0.1, 0.8);
    b33_zoom(ctx, t, t, { a: Z, spread: 0, sporen: q.on('trillen', 1, 0.6), glowK: -1 });
    b33_legenda(ctx, q.on('watermoleculen', 1, 0.5), q.on('kleurstof', 1, 0.5), t);
    B33_laag(ctx, 1 - ramp(t, 2.6, 0.5), () => metaText(ctx, 'NET NA DE DRUPPEL', 60, 100, C.goud, 'left', 28)); },
  s04(ctx, t, q) { b33_closeGlas(ctx, 0.3, t); b33_zoom(ctx, t, t + 20, { spread: 0, sporen: 0.6 }); b33_legenda(ctx, 1, 1, t);
    const Hg = q.on('hoog', 1, 0.5), Lg = q.on('laag', 1, 0.5);
    b33_concBalk(ctx, 900, 80, 560, 0, q.on('druppel', 1, 0.5));
    B33_laag(ctx, Hg, () => { ctx.beginPath(); ctx.ellipse(B33_Z.x - B33_Z.r * 0.55, B33_Z.y, B33_Z.r * 0.3, B33_Z.r * 0.55, 0, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); });
    B33_laag(ctx, Lg, () => { ctx.beginPath(); ctx.ellipse(B33_Z.x + B33_Z.r * 0.5, B33_Z.y, B33_Z.r * 0.3, B33_Z.r * 0.55, 0, 0, 6.283); ctx.setLineDash([10, 8]); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); }); },
  s05(ctx, t, q) { b33_closeGlas(ctx, lerp(0.3, 0.45, ramp(t, q.at('vanzelf'), 3)), t); const sp = 0.6 * ramp(t, q.at('toevallig'), Math.max(1, q.at('diffusie') - q.at('toevallig')));
    b33_zoom(ctx, t, t + 40, { spread: sp, sporen: 0.8 }); b33_legenda(ctx, 1, 1, t); b33_concBalk(ctx, 900, 80, 560, sp, 1);
    const D = ramp(t, q.at('diffusie') - 0.35, 0.3); B33_laag(ctx, D, () => { roundRect(ctx, B33_Z.x - 150, B33_Z.y + 145, 300, 90, 14); shape(ctx, rgba(C.bgSchema, 0.92), C.goud, 1.5); text(ctx, 'diffusie', B33_Z.x, B33_Z.y + 188, fTekst(40, 700), C.text, 'center'); metaText(ctx, 'HOOG → LAAG', B33_Z.x, B33_Z.y + 222, C.goud, 'center', 24); });
    B33_laag(ctx, q.on('vanzelf', 1, 0.6), () => pijl(ctx, B33_Z.x - 180, B33_Z.y + B33_Z.r * 0.72, B33_Z.x + 180, B33_Z.y + B33_Z.r * 0.72, C.goud, 1, 5, 20)); },
  s06(ctx, t, q) { b33_closeGlas(ctx, 0.55, t); const St = q.on('stil', 1, 0.5), Sr = q.on('Stroompjes', 1, 0.5), Ce = q.on('piepkleine', 1, 0.6);
    B33_laag(ctx, St * (1 - Sr), () => metaText(ctx, 'STIL WATER · LANGZAAM', 315, 200, C.goud, 'center', 28));
    B33_laag(ctx, Sr, () => { metaText(ctx, 'STROOMPJES HELPEN MEE', 315, 200, C.teal, 'center', 28);
      for (let k = 0; k < 3; k++) { const cy = 470 + k * 90, ph = t * 0.8 + k; ctx.strokeStyle = rgba(C.teal, 0.9); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(B33_GL.x + 165, cy, 100, 30, 0, ph, ph + 2.2); ctx.stroke();
        const ex = B33_GL.x + 165 + Math.cos(ph + 2.2) * 100, ey = cy + Math.sin(ph + 2.2) * 30; pijl(ctx, ex - Math.sin(ph + 2.2) * 2, ey + Math.cos(ph + 2.2) * 2, ex - Math.sin(ph + 2.2) * 14, ey + Math.cos(ph + 2.2) * 6, C.teal, 1, 4, 14); } });
    // rechts: in een cel (korte afstand) gaat het snel
    const cx = 1200, cy = 450, R = 290; B33_laag(ctx, Ce, () => { roundRect(ctx, cx - 380, 80, 760, 790, 20); shape(ctx, C.bgSchema, null); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.clip();
        dierlijkeCel(ctx, cx, cy, 230, 190, { t, toonMito: false, toonKern: true });
        const u = ((t - q.at('piepkleine')) * 0.55) % 1, sp = ease(clamp(u * 1.8, 0, 1)); for (let i = 0; i < 14; i++) { const an = hash(i * 3) * 6.283, d = Math.sqrt(hash(i * 3 + 1)); const w = wander(i + 50, t, 4, 2);
          const sx = cx - 140 + (hash(i * 3 + 2) - 0.5) * 40, sy = cy + (hash(i * 3 + 5) - 0.5) * 40; b33_kleurstof(ctx, lerp(sx, cx + Math.cos(an) * d * 190, sp) + w.x, lerp(sy, cy + Math.sin(an) * d * 150, sp) + w.y, 0.55, hash(i) * 6); }
        ctx.restore(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke();
        metaText(ctx, 'IN EEN CEL · KORTE AFSTAND · SNEL', cx, cy + R + 44, C.goud, 'center', 28); metaText(ctx, 'NIET OP SCHAAL', cx, cy - R - 22, C.text2, 'center', 28); }); },
  s07(ctx, t, q) { b33_closeGlas(ctx, 1, t); b33_zoom(ctx, t, t + 60, { spread: 1, sporen: 0.6, a: ramp(t, 0.1, 0.6) }); b33_legenda(ctx, 1, 1, t); b33_concBalk(ctx, 900, 80, 560, 1, ramp(t, 0.1, 0.6)); },
  s08(ctx, t, q) { b33_closeGlas(ctx, 1, t); const fr = q.at('Wat') + 0.4; const tt = Math.min(t, fr) + 70;
    b33_zoom(ctx, t, tt, { spread: 1, sporen: t < fr ? 0.6 : 0 }); b33_concBalk(ctx, 900, 80, 560, 1, 1); vraagteken(ctx, 1640, 540, q.on('denk', 1, 0.4), 150); },
  s10(ctx, t, q) { b33_closeGlas(ctx, 1, t); b33_zoom(ctx, t, t + 80, { spread: 1, sporen: 0.6 }); b33_concBalk(ctx, 900, 80, 560, 1, 1 - q.on('Antwoord', 1, 0.4));
    tag(ctx, 'antwoord b: zonder plan', B33_Z.x, 115, C.goud, q.on('Antwoord', 1, 0.4) * (1 - q.on('evenveel', 1, 0.4)));
    const E = q.on('evenveel', 1, 0.5); B33_laag(ctx, E, () => { ctx.setLineDash([10, 10]); ctx.strokeStyle = rgba(C.text2, 0.7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(B33_Z.x, B33_Z.y - B33_Z.r); ctx.lineTo(B33_Z.x, B33_Z.y + B33_Z.r); ctx.stroke(); ctx.setLineDash([]);
      roundRect(ctx, 25, 95, 580, 110, 14); shape(ctx, rgba(C.bgSchema, 0.95), C.line, 1.5); b33_heenTerug(ctx, 315, 150, 1, Math.floor(Math.max(0, t - q.at('evenveel')) * 3)); }); },

  // ---------- H2 ----------
  s11(ctx, t, q) { const close = t >= q.at('tijdje') - 0.1;
    if (!close) { b33_breed(ctx, t, { wat: 'zout', tilt: ramp(t, 0.2, 0.5), zout: clamp((t - 0.5) / 1.6, 0, 1) }); return; }
    b33_keuken(ctx, 760, { raam: false, tegel: 400 }); metaText(ctx, 'EVEN LATER', 120, 120, C.goud, 'left', 30);
    b33_kom(ctx, 960, 560, 640, { zout: 1, plas: ramp(t, q.at('plasje') - 0.2, 1.2), slap: ramp(t, q.at('slap') - 0.2, 1.0) });
    B33_laag(ctx, q.on('plasje', 1, 0.5), () => naamBij(ctx, 'vocht', '', 960 - 150, 640, 1, 'center')); },
  s12(ctx, t, q) { b33_keuken(ctx, 760, { raam: false, tegel: 400 }); b33_kom(ctx, 400, 600, 520, { zout: 1, plas: 1, slap: 1 });
    const Z = ramp(t, 0.1, 0.8), zx = 1030, zy = 440, R = 350; let ank = null;
    const M = q.on('celmembraan', 1, 0.5), Wt = q.on('Water', 1, 0.6), Hd = q.on('halfdoorlatend', 1, 0.5);
    zoomCircle(ctx, zx, zy, R, 400 - 40, 590, '', Z, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); ctx.fillStyle = rgba('#9FD0EA', 0.12); ctx.fillRect(zx - R, zy - R, 2 * R, 175);
      for (let i = 0; i < 16; i++) { const w = wander(i + 300, t, 5, 0.8); zoutBlokje(ctx, zx - R + 60 + hash(i * 7) * (2 * R - 120) + w.x, zy - R + 90 + hash(i * 7 + 1) * 70 + w.y, 12, hash(i) * 2); }
      ank = b33_plantRij(ctx, zx - 640, zy + 90, 3, 440, 520, { t, vac: 0.95, focus: M > 0.5 ? 'membraan' : null });
      ank.forEach((A, i) => b33_vacDeeltjes(ctx, A.vacuole[0], A.vacuole[1], 120, 140, 4, t + i));
      if (M > 0) { roundRect(ctx, ank[1].cx - 220 + 18, zy + 90 - 260 + 18, 404, 484, 30); ctx.strokeStyle = rgba(C.goud, M); ctx.lineWidth = 4; ctx.stroke(); } });
    B33_laag(ctx, Z * q.on('plantencellen', 1, 0.5) * (1 - M), () => naamBij(ctx, 'plantencel', '', zx, zy + 250, 1, 'center'));
    B33_laag(ctx, Z * M, () => naamBij(ctx, 'celmembraan', '', zx, zy + 250, 1, 'center'));
    // tweede zoomcirkel: een stukje membraan, water gaat erdoor, zout ketst af
    const mx = zx + 60, my = zy + 90 - 260 + 18; zoomCircle(ctx, 1660, 320, 200, mx, my, '', Wt, () => b33_miniMembraan(ctx, 1660, 320, 200, t, { zout: ramp(t, q.at('zout') - 0.2, 0.3) }));
    B33_laag(ctx, Wt, () => { metaText(ctx, 'NIET OP SCHAAL', 1660, 92, C.text2, 'center', 24); metaText(ctx, 'VOCHT', 1560, 330, C.text2, 'center', 22); metaText(ctx, 'CEL', 1770, 330, C.text2, 'center', 22); });
    B33_laag(ctx, Hd, () => naamBij(ctx, 'halfdoorlatend', 'water wel, zout bijna niet', 1660, 580, 1, 'center')); },
  s13(ctx, t, q) { bg(ctx, 'schema'); const Bu = q.on('Buiten', 1, 0.6), Oo = q.on('Ook', 1, 0.5);
    b33_membraanScene(ctx, t, { toonZout: 1, zoutL: Math.round(22 * Bu), zoutR: Oo > 0.1 ? 4 : 0 });
    B33_laag(ctx, q.on('zout', 1, 0.5), () => tag(ctx, 'veel opgeloste stof', 960 - 470, 835, C.goud, 1));
    B33_laag(ctx, q.on('minder', 1, 0.5), () => tag(ctx, 'weinig opgeloste stof', 960 + 470, 835, C.line, 1));
    metaText(ctx, 'NIET OP SCHAAL', 1860, 100, C.text2, 'right', 26); },
  s14(ctx, t, q) { bg(ctx, 'schema'); b33_membraanScene(ctx, Math.min(t, 0.3) + 50, { zoutL: 22, zoutR: 4 }); metaText(ctx, 'NIET OP SCHAAL', 1860, 100, C.text2, 'right', 26); vraagteken(ctx, 960, 150, q.on('denk', 1, 0.4), 90); },
  s16(ctx, t, q) { bg(ctx, 'schema'); const St = q.on('meeste', 1, 0.5), Os = q.on('osmose', 1, 0.5), Zo = q.on('zout', 1, 0.5), Al = q.on('Alleen', 1, 0.5);
    b33_membraanScene(ctx, t + 50, { zoutL: 22, zoutR: 4, stroom: -St, tel: St, telT: Math.max(0, t - q.at('meeste')), zoutGlow: Zo * (1 - Al) });
    tag(ctx, 'antwoord c: water gaat de cel uit', 960, 100, C.goud, q.on('Antwoord', 1, 0.4) * (1 - Os));
    tag(ctx, 'osmose', 960, 100, C.goud, Os); B33_laag(ctx, q.on('buiten', 1, 0.5), () => pijl(ctx, 1140, 132, 780, 132, C.teal, 1, 6, 22));
    metaText(ctx, 'NIET OP SCHAAL', 1860, 100, C.text2, 'right', 26); },
  s17(ctx, t, q) { const V = q.on('vacuole', 1, 1.6), Ve = q.on('verliest', 1, 0.5); const ank = b33_cellen(ctx, t, lerp(0.95, 0.5, V), { omgeving: 'zout' });
    metaText(ctx, 'IN ZOUT · NIET OP SCHAAL', 60, 100, C.goud, 'left', 26);
    B33_laag(ctx, q.on('Gaat', 1, 0.4) * (1 - q.on('andersom', 1, 0.4)), () => { tag(ctx, 'meeste water', ank[1].cx, ank[1].cy + 12, C.teal, 1); tag(ctx, 'meeste opgeloste stof', 960, 120, C.line, 1); });
    B33_laag(ctx, q.on('andersom', 1, 0.5), () => ank.forEach((A, i) => { const u = ((t * 0.7 + i * 0.3) % 1); for (const d of [-1, 1]) pijl(ctx, A.cx, A.cy + d * lerp(150, 230, u), A.cx, A.cy + d * lerp(230, 300, u), C.teal, Math.min(1, Math.sin(u * Math.PI) * 2.5), 6, 20); }));
    B33_laag(ctx, V, () => naamBij(ctx, 'vacuole', 'krimpt', ank[0].vacuole[0], ank[0].vacuole[1] + 10, 1, 'center'));
    B33_laag(ctx, q.on('slap', 1, 0.5) * (1 - q.on('plasje', 1, 0.4)), () => tag(ctx, 'slap', ank[2].cx, 800, C.koraal, 1));
    const Pl = q.on('plasje', 1, 0.5); B33_laag(ctx, Pl, () => { roundRect(ctx, 1630, 560, 250, 190, 16); ctx.save(); ctx.clip(); b33_keuken(ctx, 700, { raam: false, tegel: 300 }); b33_kom(ctx, 1745, 640, 180, { zout: 1, plas: 1, slap: 1 }); ctx.restore();
      roundRect(ctx, 1630, 560, 250, 190, 16); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); }); },
  s18(ctx, t, q) { const G = q.on('gewoon', 1, 0.6), Ce = q.on('celwand', 1, 0.5), Di = q.on('dierlijke', 1, 0.5), Kn = q.on('knappen', 1, 0.5), Pc = q.on('plantencel', 1, 0.5);
    const vac = lerp(0.5, 1.02, ramp(t, q.at('gewoon') + 0.3, 2.2)); const ank = b33_cellen(ctx, t, vac, { omgeving: G > 0.5 ? 'water' : 'zout', omgA: G > 0.5 ? G : 1 - G * 2, wandGlow: Ce });
    metaText(ctx, G > 0.5 ? 'IN GEWOON WATER · NIET OP SCHAAL' : 'IN ZOUT · NIET OP SCHAAL', 60, 100, C.goud, 'left', 26);
    B33_laag(ctx, ramp(t, 0.1, 0.4) * (1 - Di * 0.5), () => ank.forEach((A, i) => { const u = ((t * 0.7 + i * 0.3) % 1); for (const d of [-1, 1]) pijl(ctx, A.cx, A.cy + d * lerp(310, 250, u), A.cx, A.cy + d * lerp(250, 190, u), C.teal, Math.min(1, 0.4 + Math.sin(u * Math.PI) * 2), 7, 22); }));
    // klein icoon rechtsboven: een dierlijke cel (zonder celwand) zwelt en kan knappen
    B33_laag(ctx, Di * (1 - Ce), () => { const ix = 1755, iy = 440, R = 100; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, R, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
      const g = 1 + 0.22 * ramp(t, q.at('dierlijke'), 1.6); dierlijkeCel(ctx, ix, iy, 72 * g, 60 * g, { t, toonMito: false });
      if (Kn > 0) { ctx.strokeStyle = rgba('#F2F2EE', Kn); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ix + 72 * g * 0.7, iy - 60 * g * 0.72); ctx.lineTo(ix + 72 * g * 0.82, iy - 60 * g * 0.5); ctx.lineTo(ix + 72 * g * 0.76, iy - 60 * g * 0.35); ctx.lineTo(ix + 72 * g * 0.92, iy - 60 * g * 0.2); ctx.stroke(); }
      ctx.restore(); metaText(ctx, 'DIERLIJKE CEL', ix, iy + R + 36, C.text2, 'center', 26); });
    B33_laag(ctx, Ce, () => naamBij(ctx, 'celwand', '', ank[0].cx - 225 + 4, ank[0].cy - 272, 1, 'left'));
    B33_laag(ctx, q.on('stevig', 2, 0.5), () => tag(ctx, 'stevig', ank[2].cx, 800, C.groen, 1)); },

  // ---------- Samenvatting ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const D = ramp(t, 0.1, 0.5), M = q.on('celmembraan', 1, 0.5), O = q.on('Water', 1, 0.5);
    card(ctx, 110, 90, 520, 230, 'diffusie', 'van hoog naar laag', D, C.goud);
    card(ctx, 700, 90, 520, 230, 'halfdoorlatend', 'water wel, zout niet', M, C.teal);
    card(ctx, 1290, 90, 520, 230, 'osmose', 'water naar de meeste opgeloste stof', O, C.groen);
    const P = q.on('celmembraan', 1, 0.8); B33_laag(ctx, P, () => { plantenCel(ctx, 700, 620, 300, 340, { t, toonBladgroen: false, vacFill: 0.5 }); plantenCel(ctx, 1220, 620, 300, 340, { t, toonBladgroen: false, vacFill: 0.93 });
      b33_vacDeeltjes(ctx, 718, 634, 50, 56, 4, t); b33_vacDeeltjes(ctx, 1238, 634, 92, 104, 4, t);
      metaText(ctx, 'IN ZOUT · SLAP', 700, 425, C.koraal, 'center', 28); metaText(ctx, 'IN WATER · STEVIG', 1220, 425, C.groen, 'center', 28); }); },

  // ---------- Raadsel ----------
  s20(ctx, t, q) { b33_tafel(ctx, 740); const Vo = q.on('volgende', 1, 0.5), ochtend = t >= q.at('volgende') - 0.1;
    beker(ctx, 600, 240, 330, 500, { vulling: 0.82, kleur: C.teal, kleurA: 0.13, rand: '#AFC0D0' });
    const Rz = q.on('rozijn', 1, 0.5); b33_rozijn(ctx, 765, 712 - (ochtend ? 9 : 0), 21, ochtend ? 1 - ramp(t, q.at('volgende'), 1.4) : 1, { a: Rz });
    B33_laag(ctx, Rz * (1 - Vo), () => naamBij(ctx, 'rozijn', '± 1 cm', 738, 690, 1, 'right'));
    if (ochtend) metaText(ctx, 'DE VOLGENDE OCHTEND', 120, 120, C.goud, 'left', 30); else B33_laag(ctx, q.on('nacht', 1, 0.5), () => metaText(ctx, 'EEN NACHT IN GEWOON WATER', 120, 120, C.goud, 'left', 30));
    b33_puzzel(ctx, 1080, 200, 720, 'RAADSEL', 'Waarom is de rozijn', 'nu dik en rond?', q.on('Hoe', 1, 0.5)); }
});
