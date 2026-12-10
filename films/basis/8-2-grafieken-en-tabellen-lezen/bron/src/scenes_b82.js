// Basis biologie 8.2 · Grafieken en tabellen lezen — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema. Vast beeld: het schrift van de leerling van dichtbij (geen persoon ernaast, dus geen schaalconflict).
// Cast: de leerling (noor, practicum), de docent (visser, practicum), een klasgenoot (sam) als figurant in het raadsel; geen namen.
// Kleurtaal: teal = x-as / wat je verandert, koraal = y-as / wat je meet, goud = aflezen en focus.
// Schaal per scène staat bij de scène. Scènes met mensen (s03, s06): leerling 1,65 m = 600 px → 1 cm = 3,6 px;
// fles 14 cm = 51 px (gistFles s = 0,18), labtafel 90 cm = 327 px, schriftje 21 cm = 76 px. Wat groot getekend is, staat in een zoomcirkel.

// vaste plek van de temperatuurgrafiek in het schrift (s08–s12, s14)
const B82_S = [120, 160, 1180, 690];               // schrift x, y, w, h
const B82_G = [360, 250, 820, 400];                // plotvlak x, y, w, h
const B82_TOPT = { xmin: 0, xmax: 60, xstap: 10, ymin: 0, ymax: 25, ystap: 5, labelPx: 28 };
const B82_XT = ['TEMPERATUUR', '°C'], B82_YT = ['HOOGTE BALLON', 'cm'];
const B82_KOL = (w, px) => [{ kop: 'TEMPERATUUR', eenheid: '°C', w, kleur: C.teal }, { kop: 'HOOGTE BALLON', eenheid: 'cm', w, kleur: C.koraal }];

// temperatuurgrafiek met titels; o gaat door naar grafiek()
function B82_tempGrafiek(ctx, o = {}, tit = {}) {
  const [gx, gy, gw, gh] = B82_G;
  const g = grafiek(ctx, gx, gy, gw, gh, Object.assign({}, B82_TOPT, { verbergXTitel: true, verbergYTitel: true }, o));
  B82_asTitels(ctx, gx, gy, gw, gh, B82_XT, B82_YT, Object.assign({ px: 30 }, tit));
  return g;
}

Object.assign(SCENES, {
  // titel: schrift met een kale grafiek (zonder getallen of as-titels: verraadt vraag 1 niet) en een gistfles (s 0,8: 1 cm = 16 px)
  title(ctx, t) {
    B82_schrift(ctx, 1080, 480, 560, 370, 1);
    B82_kaal(ctx, 1170, 560, 400, 230, { vals: B82_TEMP, p: 1, pt: 1, piek: 1 });
    gistFles(ctx, 1765, 850, 0.75, { ballon: 22, t });
  },

  // ---------- Cold open ---------- (schrift van dichtbij, geen schaalreferentie)
  s01(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = [260, 110, 1400, 740]; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const gx = 480, gy = 400, gw = 1000, gh = 340, X = v => gx + v / 60 * gw;
    // vijf getallen in een rij (elk boven zijn eigen punt)
    B82_TEMP.forEach(([vx, vy], i) => B82_laag(ctx, ramp(t, 0.05 + i * 0.15, 0.3), () => text(ctx, String(vy), X(vx), 260, fTekst(76, 700), C.text, 'center')));
    vraagteken(ctx, 1560, 290, q.on('meteen', 1, 0.4) * (1 - q.on('nu?', 1, 0.3)), 110);
    const Nu = q.on('nu?', 1, 0.6), L = q.on('grafiek', 1, 1.2), Pk = q.on('patroon', 1, 0.5);
    B82_kaal(ctx, gx, gy, gw, gh, { a: Nu, vals: B82_TEMP, pt: Nu, p: L, piek: Pk });
    // stippellijntjes van elk getal naar zijn punt
    B82_laag(ctx, Nu * 0.5 * (1 - L), () => { ctx.strokeStyle = C.text2; ctx.lineWidth = 2; ctx.setLineDash([6, 8]); B82_TEMP.forEach(([vx, vy]) => { ctx.beginPath(); ctx.moveTo(X(vx), 285); ctx.lineTo(X(vx), gy + gh - vy / 25 * gh - 14); ctx.stroke(); }); });
    // haar vinger bij het lezen
  },

  // ---------- H1 De tabel ----------
  // schaal: leerling 1,65 m = 600 px (1 cm = 3,6 px); tafel 90 cm = 327 px; flessen s 0,18 (14 cm = 51 px). Zoomcirkel: flessen s 0,6.
  s03(ctx, t, q) { bg(ctx, 'schema');
    const vy = 840, top = vy - 327; B82_tafel(ctx, 400, 960, top, vy);
    const fx = i => 480 + i * 105; const klein = B82_TEMP.map(([, v], i) => gistFles(ctx, fx(i), top, 0.18, { ballon: v, bubbels: false }));
    let hand = [330, 520];
    persoon(ctx, 'noor', 230, vy, 600, { outfit: 'practicum', pose: 'vasthouden', kijk: 1, uit: 'neutraal', t, hold: (c, x, y) => { hand = [x, y]; B82_schriftje(c, x, y, 76); } });
    const Tb1 = ramp(t, q.at('tabel') - 0.3, 0.35), Tb = ramp(t, q.at('tabel') + 0.15, 0.4);
    const cx = 1360, cy = 420, r = 330;
    zoomCircle(ctx, cx, cy, r, fx(2), top - 40, 'VAN DICHTBIJ', 1 - Tb1, () => { bg(ctx, 'schema'); metaText(ctx, 'TEMPERATUUR (°C)', cx, 632, C.teal, 'center', 28);
      const G = q.at('gemeten') - 0.2, k = Math.floor((t - G) / 0.45);
      B82_TEMP.forEach(([tc, v], i) => { const x = cx + (i - 2) * 115, ank = gistFles(ctx, x, 540, 0.45, { ballon: v, bubbels: false, t });
        text(ctx, String(tc), x, 585, fTekst(32, 700), C.teal, 'center');
        if (t > G && k >= i) { const yTop = ank.hals[1] - 0.3 * 9, h = v * 9, lx = x + 50; ctx.save(); ctx.strokeStyle = i === Math.min(k, 4) ? C.goud : rgba(C.goud, 0.45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, yTop); ctx.lineTo(lx, yTop - h); ctx.moveTo(lx - 7, yTop); ctx.lineTo(lx + 7, yTop); ctx.moveTo(lx - 7, yTop - h); ctx.lineTo(lx + 7, yTop - h); ctx.stroke(); ctx.restore(); } });
    });
    zoomCircle(ctx, cx, cy, r, hand[0] + 27, hand[1] - 19, 'HAAR SCHRIFT', Tb, () => { bg(ctx, 'schema'); B82_schrift(ctx, cx - 300, cy - 260, 620, 520, 1);
      tabel(ctx, cx - 250, cy - 170, B82_KOL(250), B82_TEMP, { p: 0, px: 34, rijH: 56, kopH: 96 }); });
  },

  // schrift van dichtbij; tabel 2 × 360 px
  s04(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const tx = 300, ty = 240, rijH = 76, kopH = 110;
    const Lk = q.on('Links', 1, 0.3), Re = q.on('Rechts', 1, 0.3);
    const hlKop = t >= q.at('Rechts') ? 1 : t >= q.at('Links') ? 0 : null;
    const ank = tabel(ctx, tx, ty, B82_KOL(360), B82_TEMP, { p: ramp(t, 0.1, 2.2), px: 40, rijH, kopH, hlKop });
    if (hlKop != null) B82_laag(ctx, hlKop === 0 ? Lk : Re, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, tx + hlKop * 360 + 4, ty + 4, 352, kopH - 8, 10); ctx.stroke(); });
    // de kop: gouden rand om de kopregel
    B82_laag(ctx, B82_fase(t, q.at('kop'), q.at('Links') + 0.2, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, tx - 6, ty - 6, 732, kopH + 12, 14); ctx.stroke(); });
    // eenheid omcirkeld bij 'Celsius' en 'centimeter'
    const ring = (j, a) => B82_laag(ctx, a, () => { const [kx] = ank.kop(j); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(kx, ty + kopH * 0.82 - 11, 56, 26, 0, 0, 6.283); ctx.stroke(); });
    ring(0, q.on('Celsius', 1, 0.3) * (1 - Re)); ring(1, q.on('centimeter', 1, 0.3));
    naamBij(ctx, 'wat ze veranderde', '', tx + 180, ty + kopH + 5 * rijH + 50, Lk, 'center', C.teal);
    naamBij(ctx, 'wat ze mat', '', tx + 540, ty + kopH + 5 * rijH + 50, Re, 'center', C.koraal);
    // zonder eenheid: een kaal getal
    const Z = q.on('Zonder', 1, 0.5);
    B82_laag(ctx, Z, () => { text(ctx, '22', 1590, 470, fTitel(130), C.text, 'center'); metaText(ctx, 'MM? CM? METER?', 1590, 540, C.koraal, 'center', 30); });
    kruis(ctx, 1590, 640, 34, q.on('niets', 1, 0.3), C.koraal);
  },

  // schrift van dichtbij; rechts twee flessen op s 0,85 (1 cm = 17 px, fles 238 px), los van het schrift
  s05(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const tx = 300, ty = 240, rijH = 76, kopH = 110;
    const D = q.on('dertig', 1, 0.3), V = q.on('vijftig', 1, 0.3), hl = t >= q.at('vijftig') ? 4 : t >= q.at('dertig') ? 2 : null;
    const ank = tabel(ctx, tx, ty, B82_KOL(360), B82_TEMP, { px: 40, rijH, kopH, hl });
    // haar vinger wijst de rij aan
    const rij = hl == null ? 2 : hl, fy = ank.rij(rij)[1];
    B82_stip(ctx, tx - 34, fy, D);
    // de twee flessen erbij
    const a30 = gistFles(ctx, 1480, 720, 0.85, { ballon: 22, t, a: D });
    B82_laag(ctx, D, () => metaText(ctx, '30 °C', 1480, 772, C.teal, 'center', 30));
    B82_laag(ctx, q.on('tweeëntwintig', 1, 0.4), () => metaText(ctx, '22 cm', 1480, 810, C.koraal, 'center', 30));
    gistFles(ctx, 1720, 720, 0.85, { ballon: 2, t, a: V, bubbels: false });
    B82_laag(ctx, V, () => metaText(ctx, '50 °C', 1720, 772, C.teal, 'center', 30));
    B82_laag(ctx, q.on('twee', 2, 0.4), () => metaText(ctx, '2 cm', 1720, 810, C.koraal, 'center', 30));
  },

  // ---------- H2 Aflezen ----------
  // schaal als s03 (leerling 600 px, docent 1,70 m = 620 px); het schrift in de zoomcirkel. Tijdens de vraag: kale assen, geen kleur, geen getallen.
  s06(ctx, t, q) { bg(ctx, 'schema');
    // ± 0,5 m tussen leerling en docent (1 m = 364 px); de docent wijst met een korte gebogen arm
    const vy = 840; let hand = [380, 520];
    persoon(ctx, 'noor', 280, vy, 600, { outfit: 'practicum', pose: 'vasthouden', kijk: 1, uit: 'neutraal', t, hold: (c, x, y) => { hand = [x, y]; B82_schriftje(c, x, y, 76); } });
    persoon(ctx, 'visser', 770, vy, 620, { outfit: 'practicum', pose: 'handdruk', hand: { x: hand[0] + 150, y: hand[1] - 40 }, kijk: -1, uit: t < q.at('docent') + 0.2 ? 'praat' : 'neutraal', t });
    const cx = 1360, cy = 420, r = 330;
    zoomCircle(ctx, cx, cy, r, hand[0] + 27, hand[1] - 19, 'HAAR SCHRIFT', 1, () => { bg(ctx, 'schema'); B82_schrift(ctx, cx - 300, cy - 280, 620, 560, 1);
      B82_kaal(ctx, cx - 190, cy - 110, 420, 280, {});
      const T = q.on('temperatuur', 1, 0.4);
      tag(ctx, 'TEMPERATUUR (°C)', cx + 20, cy - 175, C.line, T, 'center', 30);
      vraagteken(ctx, cx + 230, cy - 160, T, 80); });
  },

  // schrift; assen kleuren pas bij hun woord
  s08(ctx, t, q) { bg(ctx, 'schema'); B82_antw(ctx, 'b', 'op de x-as');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const [gx, gy, gw, gh] = B82_G, Kx = q.on('verandert', 1, 0.4), Ky = q.on('meet', 1, 0.4), E = q.on('eenheid', 1, 0.4);
    const g = B82_tempGrafiek(ctx, { punten: [], kx: C.line, ky: C.line }, { ax: Kx, ay: Ky, hlE: E });
    B82_laag(ctx, Kx, () => { ctx.strokeStyle = C.teal; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(gx + gw + 18, gy + gh); ctx.stroke(); });
    B82_laag(ctx, Ky, () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(gx, gy - 18); ctx.stroke(); });
    naamBij(ctx, 'x-as', 'wat je verandert', gx + gw, gy + gh - 70, Kx, 'right', C.teal);
    naamBij(ctx, 'y-as', 'wat je meet', gx + 30, gy + 30, Ky, 'left', C.koraal);
  },

  // schrift; punten staan er, de lijn tekent mee; rechts de tabel (2 × 240 px) bij 'vijfendertig'
  s09(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const [gx, gy, gw, gh] = B82_G, L = clamp((t - q.at('verbindt')) / (q.at('lijn') + 0.6 - q.at('verbindt')), 0, 1);
    const g = B82_tempGrafiek(ctx, { punten: B82_TEMP, toonLijn: false, p: 1 });
    B82_tempGrafiek(ctx, { punten: B82_TEMP, toonPunten: false, p: ease(L), assenA: 0 }, { a: 0 });
    // vinger volgt de tekenende lijn
    const pts = B82_TEMP.map(([a, b]) => [g.X(a), g.Y(b)]), tip = B82_langs(pts, ease(L));
    B82_stip(ctx, tip[0], tip[1], q.on('verbindt', 1, 0.3) * (1 - q.on('vijfendertig', 1, 0.4)));
    // 35 °C op de x-as (geen antwoord: alleen de plek op de as)
    const V = q.on('vijfendertig', 1, 0.4);
    B82_laag(ctx, V, () => { const x = g.X(35); ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, gy + gh - 12); ctx.lineTo(x, gy + gh + 12); ctx.stroke();
      text(ctx, '35', x, gy + gh + 42, fTekst(30, 800), C.teal, 'center'); });
    tabel(ctx, 1360, 250, B82_KOL(240), B82_TEMP, { a: V, px: 32, rijH: 64, kopH: 92 });
  },

  s11(ctx, t, q) { bg(ctx, 'schema'); B82_antw(ctx, 'c', 'ongeveer negentien');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const [gx, gy, gw, gh] = B82_G;
    const hlp = 0.5 * q.on('omhoog', 1, 1.0) + 0.5 * q.on('opzij', 1, 1.0);
    const g = B82_tempGrafiek(ctx, { punten: B82_TEMP, hl: [35], hlp });
    B82_laag(ctx, ramp(t, 0, 0.3), () => { const x = g.X(35); ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, gy + gh - 12); ctx.lineTo(x, gy + gh + 12); ctx.stroke(); text(ctx, '35', x, gy + gh + 42, fTekst(30, 800), C.teal, 'center'); });
    // vinger: eerst omhoog, dan opzij
    const f1 = clamp(hlp * 2, 0, 1), f2 = clamp(hlp * 2 - 1, 0, 1), y19 = g.Y(19);
    const tip = f2 > 0 ? [lerp(g.X(35), gx, f2), y19] : [g.X(35), lerp(gy + gh, y19, f1)];
    const N = q.on('negentien', 1, 0.4);
    B82_stip(ctx, tip[0], tip[1], q.on('grafiek', 1, 0.3) * (1 - N));
    B82_laag(ctx, N, () => { ctx.fillStyle = B82.pagina; roundRect(ctx, gx + 8, y19 - 22, 52, 42, 10); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); text(ctx, '19', gx + 34, y19 + 11, fTekst(32, 800), C.goud, 'center'); });
    // tabel: eerst zonder rij 35, dan met een lege rij op de plek waar 35 zou staan
    const R = q.on('rij', 1, 0.5);
    tabel(ctx, 1360, 250, B82_KOL(240), B82_TEMP, { a: 1 - R, px: 32, rijH: 64, kopH: 92 });
    const rij6 = [[10, 4], [20, 12], [30, 22], [35, '± 19'], [40, 16], [50, 2]];
    const ank = tabel(ctx, 1360, 250, B82_KOL(240), rij6, { a: R, px: 32, rijH: 64, kopH: 92, leeg: [[3, 0], [3, 1]] });
    B82_laag(ctx, R, () => { const [, yy] = ank.rij(3); ctx.save(); ctx.strokeStyle = C.koraal; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); roundRect(ctx, 1368, yy - 28, 464, 56, 8); ctx.stroke(); ctx.restore();
      text(ctx, '35', 1480, yy + 11, fTekst(32, 600), C.koraal, 'center'); });
    B82_laag(ctx, N, () => { const [, yy] = ank.rij(3); text(ctx, '± 19', 1720, yy + 11, fTekst(32, 800), C.goud, 'center'); });
  },

  // ---------- H3 Wat doet de lijn? ----------
  s12(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const g = B82_tempGrafiek(ctx, { punten: B82_TEMP });
    const S = q.on('stijgt', 1, 0.4), Hp = q.on('hoogste', 1, 0.4), Dl = q.on('daalt', 1, 0.4);
    B82_stuk(ctx, g, B82_TEMP, 10, 30, S * (1 - 0.6 * Hp));
    B82_stuk(ctx, g, B82_TEMP, 30, 50, Dl);
    B82_laag(ctx, Hp, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(g.X(30), g.Y(22), 26, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'stijgt', '', g.X(20) - 34, g.Y(12) - 10, S, 'right', C.goud);
    naamBij(ctx, 'hoogste punt', 'bij 30 °C', g.X(30) - 44, g.Y(22) - 4, Hp, 'right', C.goud);
    naamBij(ctx, 'daalt', '', g.X(40) - 30, g.Y(6), Dl, 'right', C.goud);
    // vinger loopt mee over de lijn
    const pts = B82_TEMP.map(([a, b]) => [g.X(a), g.Y(b)]);
    const u = t < q.at('stijgt') ? 0 : t < q.at('hoogste') ? 0.5 * ease((t - q.at('stijgt')) / Math.max(0.5, q.at('hoogste') - q.at('stijgt'))) : t < q.at('daalt') ? 0.5 : 0.5 + 0.5 * ease((t - q.at('daalt')) / 1.0);
    const tip = B82_langs(pts, u); B82_stip(ctx, tip[0], tip[1], ramp(t, 0.1, 0.4));
  },

  // links drie flessen (s 0,75: 1 cm = 15 px, fles 210 px), rechts het schrift met het staafdiagram
  s13(ctx, t, q) { bg(ctx, 'schema');
    const fx = [200, 410, 620], base = 640;
    B82_SOORT.forEach(([n, v], i) => { gistFles(ctx, fx[i], base, 0.75, { ballon: v, t }); naamBij(ctx, n, '', fx[i], base + 64, 1, 'center'); });
    const Ts = q.on('tussen', 1, 0.3); kruis(ctx, 305, 520, 22, Ts, C.koraal); kruis(ctx, 515, 520, 22, Ts, C.koraal);
    B82_schrift(ctx, 800, 160, 1000, 690, 1);
    const gx = 1010, gy = 250, gw = 720, gh = 400;
    const L = q.on('lijn', 1, 0.5), St = q.on('staven', 1, 0.9);
    grafiek(ctx, gx, gy, gw, gh, { staven: B82_SOORT, p: St, ymin: 0, ymax: 25, ystap: 5, labelPx: 28 });
    B82_asTitels(ctx, gx, gy, gw, gh, ['SOORT GIST', ''], B82_YT, { px: 30, ax: 1 });
    // fout: een lijn tussen losse groepen
    const cxs = B82_SOORT.map((_, i) => gx + gw * (i + 0.5) / 3), Y = v => gy + gh - v / 25 * gh;
    B82_laag(ctx, L * (1 - St), () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 4.5; ctx.beginPath(); B82_SOORT.forEach(([, v], i) => i ? ctx.lineTo(cxs[i], Y(v)) : ctx.moveTo(cxs[i], Y(v))); ctx.stroke();
      B82_SOORT.forEach(([, v], i) => { ctx.fillStyle = C.bgSchema; ctx.strokeStyle = C.koraal; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cxs[i], Y(v), 8, 0, 6.283); ctx.fill(); ctx.stroke(); }); });
    kruis(ctx, gx + gw / 2, gy + 120, 40, q.on('geen', 1, 0.3) * (1 - St), C.koraal);
    naamBij(ctx, 'staafdiagram', '', gx + gw - 10, gy + 10, q.on('staafdiagram', 1, 0.4), 'right', C.text);
  },

  // volgende bladzijde: de ballon bij 30 °C in de tijd; rechts de fles (s 0,9: 1 cm = 18 px, fles 252 px)
  s14(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S, Fl = ramp(t, 0.1, 0.8);
    // oude bladzijde schuift weg
    B82_laag(ctx, 1 - Fl, () => { ctx.save(); ctx.translate(-240 * Fl, 0); B82_schrift(ctx, sx, sy, sw, sh, 1); B82_tempGrafiek(ctx, { punten: B82_TEMP }); ctx.restore(); });
    const Nw = ramp(t, 0.4, 0.6);
    B82_laag(ctx, Nw, () => { ctx.save(); ctx.translate(200 * (1 - Nw), 0); B82_schrift(ctx, sx, sy, sw, sh, 1); ctx.restore(); });
    const [gx, gy, gw, gh] = B82_G;
    const t0 = q.at('minuut'), tv = q.at('veertig'), tp = tv + 0.8, t1 = Math.max(tp + 0.8, q.at('vlak') + 1.0);
    const nuMin = t < tp ? 40 * clamp((t - t0) / (tv - t0), 0, 1) : 40 + 20 * clamp((t - tp) / (t1 - tp), 0, 1), P = nuMin / 60;
    let g = null;
    B82_laag(ctx, Nw, () => { g = grafiek(ctx, gx, gy, gw, gh, Object.assign({}, B82_TOPT, { punten: B82_TIJD, p: P, verbergXTitel: true, verbergYTitel: true }));
      B82_asTitels(ctx, gx, gy, gw, gh, ['TIJD', 'min'], B82_YT, { px: 30 }); });
    if (!g) g = grafiek(ctx, gx, gy, gw, gh, Object.assign({}, B82_TOPT, { punten: B82_TIJD, a: 0 }));
    const nu = P * 60, v = g.opLijn(nu) || 0;
    // 40 minuten en het vlakke stuk
    const V40 = q.on('veertig', 1, 0.4), Vl = q.on('vlak', 1, 0.4);
    B82_laag(ctx, V40, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(40), gy + gh + 28, 24, 0, 6.283); ctx.stroke(); });
    B82_stuk(ctx, g, B82_TIJD, 40, 60, Vl);
    naamBij(ctx, 'blijft gelijk', '', g.X(50), g.Y(22) - 30, q.on('blijft', 1, 0.4), 'center', C.goud);
    // fles met ballon die meegroeit met de lijn; minuutteller
    const ank = gistFles(ctx, 1570, 740, 0.9, { ballon: v, t, bubbels: nu < 40, a: Nw });
    B82_laag(ctx, Nw, () => { metaText(ctx, '30 °C', 1570, 794, C.teal, 'center', 30); });
    B82_laag(ctx, ramp(t, t0, 0.3), () => text(ctx, `${Math.round(nu)} min`, 1570, 190, fTekst(44, 800), C.goud, 'center'));
    B82_laag(ctx, q.on('blijft', 1, 0.4), () => metaText(ctx, '22 cm', ank.ballon[0] + 128, ank.ballon[1] + 10, C.koraal, 'left', 30));
    // suiker op
    const Sg = q.on('gas', 1, 0.4), Op = q.on('suiker', 1, 0.6);
    B82_schaal(ctx, 1770, 680, Sg, Op);
    B82_laag(ctx, Op, () => metaText(ctx, 'SUIKER OP', 1770, 740, C.text2, 'center', 28));
  },

  // ---------- Samenvatting ----------
  s15(ctx, t, q) { bg(ctx, 'schema');
    B82_schrift(ctx, 90, 150, 1150, 700, 1);
    const T = q.on('tabel', 1, 0.4), G = q.on('grafiek', 1, 0.4);
    tabel(ctx, 140, 230, B82_KOL(248), B82_TEMP, { px: 32, rijH: 58, kopH: 88, a: 0.35 + 0.65 * T });
    naamBij(ctx, 'tabel', 'precieze getallen', 388, 690, T, 'center');
    const g = grafiek(ctx, 760, 250, 440, 320, { xmin: 0, xmax: 60, xstap: 10, ymin: 0, ymax: 25, ystap: 5, labelPx: 28, punten: B82_TEMP, hl: [35], hlp: 1, verbergXTitel: true, verbergYTitel: true, a: 0.35 + 0.65 * G });
    B82_asTitels(ctx, 760, 250, 440, 320, B82_XT, B82_YT, { px: 28, a: 0.35 + 0.65 * G });
    naamBij(ctx, 'grafiek', 'het patroon', 980, 760, G, 'center');
    const X = q.on('verandert', 1, 0.4), Y = q.on('meet', 1, 0.4);
    B82_laag(ctx, X, () => { text(ctx, 'x-as', 1290, 300, fTekst(50, 800), C.teal, 'left'); text(ctx, 'wat je verandert', 1290, 352, fTekst(40, 600), C.text, 'left'); });
    B82_laag(ctx, Y, () => { text(ctx, 'y-as', 1290, 460, fTekst(50, 800), C.koraal, 'left'); text(ctx, 'wat je meet', 1290, 512, fTekst(40, 600), C.text, 'left'); });
    const ic = [['stijgen', [[0, 1], [1, 0]], 'stijgen'], ['dalen', [[0, 0], [1, 1]], 'dalen'], ['gelijk', [[0, 0.5], [1, 0.5]], 'gelijk']];
    ic.forEach(([w, pp, lab], i) => B82_laag(ctx, ramp(t, q.at(w) - 0.15, 0.3), () => { const x0 = 1290 + i * 190, y0 = 600; ctx.strokeStyle = C.goud; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + pp[0][0] * 120, y0 + pp[0][1] * 80); ctx.lineTo(x0 + pp[1][0] * 120, y0 + pp[1][1] * 80); ctx.stroke();
      text(ctx, lab, x0 + 60, y0 + 140, fTekst(36, 600), C.text, 'center'); }));
  },

  // ---------- Raadsel ---------- (blijft staan tot het einde; geen antwoord in beeld)
  // schrift van dichtbij links; klasgenoot (sam, figurant) 1,70 m = 560 px rechts, los van het schrift
  s16(ctx, t, q) { bg(ctx, 'schema');
    B82_schrift(ctx, 90, 150, 880, 700, 1);
    const gx = 320, gy = 240, gw = 590, gh = 400;
    const L = clamp((t - q.at('grafiek')) / Math.max(0.8, q.at('hardlopen') + 0.4 - q.at('grafiek')), 0, 1);
    const g = grafiek(ctx, gx, gy, gw, gh, { xmin: 0, xmax: 6, xstap: 1, ymin: 0, ymax: 200, ystap: 50, labelPx: 28, punten: B82_HART, toonPunten: false, p: L, verbergXTitel: true, verbergYTitel: true });
    B82_asTitels(ctx, gx, gy, gw, gh, ['TIJD', 'min'], ['HARTSLAG', 'slagen per minuut'], { px: 28 });
    const Vl = q.on('vlak', 1, 0.4);
    B82_stuk(ctx, g, B82_HART, 2, 4, Vl);
    B82_laag(ctx, q.on('twee', 1, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(2), gy + gh + 28, 22, 0, 6.283); ctx.stroke(); });
    B82_laag(ctx, q.on('vier', 1, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(4), gy + gh + 28, 22, 0, 6.283); ctx.stroke(); });
    B82_laag(ctx, q.on('honderdvijftig', 1, 0.4), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(gx - 40, g.Y(150), 36, 22, 0, 0, 6.283); ctx.stroke(); });
    // klasgenoot met tekstwolk
    const K = q.on('klasgenoot', 1, 0.3);
    persoon(ctx, 'sam', 1390, 840, 560, { pose: 'wijs', kijk: -1, uit: t > q.at('zegt') && t < q.at('mis') ? 'praat' : 'neutraal', t, a: K });
    B82_ballon(ctx, 1040, 100, 520, 110, 'Toen stond haar hart stil!', 1380, 262, q.on('zegt', 1, 0.4), 34);
    // raadselkaart
    B82_laag(ctx, q.on('mis', 1, 0.5), () => { B82_kaart(ctx, 1530, 330, 360, 400, 1, C.goud); metaText(ctx, 'RAADSEL', 1560, 390, C.goud, 'left', 30); });
    B82_laag(ctx, q.on('mis', 1, 0.4), () => text(ctx, 'Wat is er mis?', 1560, 470, fTekst(40, 700), C.text, 'left'));
    B82_laag(ctx, q.on('echt', 1, 0.4), () => { text(ctx, 'Wat deed haar', 1560, 570, fTekst(40, 700), C.text, 'left'); text(ctx, 'hartslag echt?', 1560, 620, fTekst(40, 700), C.text, 'left'); });
  },
});
