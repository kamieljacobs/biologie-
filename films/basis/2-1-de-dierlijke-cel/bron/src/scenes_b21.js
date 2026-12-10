// Basis biologie 2.1 De dierlijke cel — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema voor de straat, de vergelijking en de samenvatting; Micro binnen zoomcirkels en als de cel het hele beeld vult.
// Cast: de leerling = Noor (outfit 'sport', korte broek zodat de knie zichtbaar is), zonder naam.
// Eén vaste cel (dierlijkeCel uit engine/teken_basis.js) in H2 op dezelfde plek: B21_C.

const B21_C = { x: 900, y: 470, rx: 460, ry: 320 };
const B21_knie = (x, voet, h) => [x + 33 * h / 560, voet - 0.236 * h]; // rechterknie (kijker) van Noor, staand, outfit sport
const B21_huid = () => B21_weefselCellen('huid', -40, -40, 2000, 1000, 118, 3);
const B21_laag = (a, fn) => { if (a <= 0.01) return; ctx_save_alpha(a, fn); };
let _b21ctx = null; function ctx_save_alpha(a, fn) { const c = _b21ctx; c.save(); c.globalAlpha *= a; fn(); c.restore(); }
function B21_cel(ctx, t, o = {}) { return dierlijkeCel(ctx, B21_C.x, B21_C.y, B21_C.rx, B21_C.ry, Object.assign({ t, bol: 1 }, o)); }

Object.assign(SCENES, {
  title(ctx, t) { _b21ctx = ctx; ctx.save(); ctx.beginPath(); ctx.arc(1420, 500, 330, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.restore();
    B21_bolCel(ctx, 1420, 500, 270, t * 0.25, 1, t); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema'); B21_straat(ctx);
    const wk = t >= q.at('week') - 0.15 ? 1 : 0, voet = 840, h = 560, nx = 700;
    const k = B21_knie(nx, voet, h);
    if (wk < 1) B21_laag(1 - wk, () => { B21_fiets(ctx, 1150, 815, 1.05, 0.05, 1, 0.36); // de fiets ligt op de stoep
      persoon(ctx, 'noor', nx, voet, h, { outfit: 'sport', uit: t < q.at('knie') ? 'verbaasd' : 'huilt', kijk: 1, t });
      B21_schaaf(ctx, k[0], k[1], 22, q.on('knie', 1, 0.4), 0); });
    if (wk > 0) B21_laag(wk, () => { B21_fiets(ctx, 1080, 760, 1, 0, 1);
      persoon(ctx, 'noor', nx, voet, h, { outfit: 'sport', uit: 'blij', pose: 'staan', kijk: 1, t });
      B21_schaaf(ctx, k[0], k[1], 22, 1 - q.on('dicht', 1, 1.2) * 0.75, 1);
      metaText(ctx, 'EEN WEEK LATER', 120, 120, C.goud, 'left', 30); });
    const Pz = q.on('Waar', 1, 0.5);
    B21_laag(Pz, () => { roundRect(ctx, 1240, 150, 580, 170, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, 'RAADSEL VAN DE KNIE', 1280, 200, C.goud, 'left', 24); text(ctx, 'Waar komt de', 1280, 255, fTitel(44), C.text, 'left'); text(ctx, 'nieuwe huid vandaan?', 1280, 302, fTitel(44), C.text, 'left'); }); },

  // ---------- H1 ----------
  s03(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema'); B21_straat(ctx);
    const voet = 840, h = 560, nx = 360, k = B21_knie(nx, voet, h);
    persoon(ctx, 'noor', nx, voet, h, { outfit: 'sport', uit: 'neutraal', kijk: 1, t }); B21_schaaf(ctx, k[0], k[1], 22, 1, 0);
    const Z = ramp(t, 0.2, 0.9), cells = B21_huid(), Ce = q.on('cellen', 1, 0.5), Le = q.on('leeft', 1, 0.5);
    zoomCircle(ctx, 1130, 440, 380, k[0] + 20, k[1], '', Z, () => { B21_micro(ctx); ctx.save(); ctx.translate(1130, 440); const s = lerp(0.6, 1, ramp(t, 0.3, 3)); ctx.scale(s, s); ctx.translate(-960, -470);
      B21_weefsel(ctx, cells, { d: 118 }); const one = cells.reduce((b, c) => Math.hypot(c.c[0] - 960, c.c[1] - 470) < Math.hypot(b.c[0] - 960, b.c[1] - 470) ? c : b);
      if (Ce > 0) B21_weefselCel(ctx, one, { d: 118, gold: Ce }); ctx.restore(); });
    B21_laag(Ce, () => naamBij(ctx, 'cel', Le > 0.5 ? 'het kleinste stukje dat leeft' : '', 1130, 440 - 70, 1, 'center'));
    B21_laag(Z, () => metaText(ctx, 'HUID VAN DE KNIE · VERGROOT', 1130, 862, C.grain, 'center', 26)); },

  s04(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema');
    const voet = 830, h = 520, nx = 960; const r = persoon(ctx, 'noor', nx, voet, h, { outfit: 'sport', uit: 'neutraal', t });
    const hoofd = r.hoofd || { x: nx, y: voet - h * 0.9 };
    const items = [['hersenen', 520, 250, hoofd.x - 30, hoofd.y, 'HERSENEN', B21_hersen], ['spier', 1400, 250, nx + 62, voet - h * 0.6, 'SPIER', B21_spier],
      ['botten', 1400, 630, nx + 30, voet - h * 0.33, 'BOT', B21_bot], ['bloed', 520, 630, nx - 70, voet - h * 0.42, 'BLOED', B21_bloed]];
    items.forEach(([w, x, y, sx, sy, cap, fn]) => { const a = q.on(w, 1, 0.5); zoomCircle(ctx, x, y, 150, sx, sy, cap, a, () => { B21_micro(ctx); fn(ctx, x, y, 150, t); }); });
    const Hu = ramp(t, 0, 0.4) * (1 - q.on('botten', 1, 0.5)), k = B21_knie(nx, voet, h); B21_schaaf(ctx, k[0], k[1], 18, 1, 1);
    zoomCircle(ctx, 960, 150, 100, 960, 150, 'HUID', Hu, () => { B21_micro(ctx); ctx.save(); ctx.translate(960, 150); ctx.scale(0.45, 0.45); ctx.translate(-960, -470); B21_weefsel(ctx, B21_huid(), { d: 118 }); ctx.restore(); });
    const N = q.on('dertigduizend', 1, 0.6); B21_laag(N, () => { roundRect(ctx, 700, 66, 520, 110, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, '± 30 000 miljard', 960, 128, fTitel(50), C.text, 'center'); metaText(ctx, 'CELLEN IN JE LICHAAM', 960, 162, C.goud, 'center', 22); }); },

  s05(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const cells = B21_huid();
    const dl = q.on('groeit', 1, 2.6), edge = 1180 + 330 * dl;
    // wond: rechts van de wondrand, koraal vlak met een paar rode bloedcellen
    ctx.fillStyle = rgba(C.koraal, 0.16); ctx.fillRect(edge - 40, 0, W - edge + 40, 880);
    for (let i = 0; i < 7; i++) rodeBloedcel(ctx, edge + 120 + hash(i) * 500, 120 + hash(i + 4) * 640, 22, hash(i) * 3, 0.2, 0.9);
    const sh = 220 * dl, px = 1110 + sh * 0.6;
    B21_weefsel(ctx, cells, { d: 118, skip: c => c.c[0] > edge - 60 || (Math.hypot(c.c[0] - px, c.c[1] - 440) < 95 + 40 * dl), dimBuiten: c => c.c[0] > 1120 ? clamp((edge - 60 - c.c[0]) / 60, 0, 1) : 1 });
    B21_laag(1 - q.on('dicht', 1, 0.6) * 0.0, () => metaText(ctx, 'WOND', Math.min(1700, edge + 260), 90, C.koraal, 'center', 28));
    // de delende cel bij de wondrand
    const u = clamp((t - q.at('langer') + 0.3) / Math.max(1, q.at('twee', 1) - q.at('langer') + 0.6), 0, 1);
    B21_delendeCel(ctx, px, 440, 62, u, 0, 1, u > 0 && u < 1 ? 1 : 0);
    const Cd = q.on('celdeling', 1, 0.5); B21_laag(Cd, () => naamBij(ctx, 'celdeling', 'één cel wordt twee', edge + 40, 300, 1, 'left'));
  },

  s06(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const cells = B21_huid();
    const one = cells.reduce((b, c) => Math.hypot(c.c[0] - 960, c.c[1] - 440) < Math.hypot(b.c[0] - 960, b.c[1] - 440) ? c : b);
    const z = ramp(t, q.at('dichtbij') - 0.4, 2.2), s = lerp(1, 3.2, z);
    ctx.save(); ctx.translate(960, 440); ctx.scale(s, s); ctx.translate(-one.c[0], -one.c[1]);
    B21_weefsel(ctx, cells, { d: 118, skip: c => c === one, dimBuiten: () => lerp(1, 0.35, z) });
    B21_weefselCel(ctx, one, { d: 118, gold: 1, leeg: true, vul: '#1E2638' }); ctx.restore();
    const V = q.on('Hoe', 1, 0.5); vraagteken(ctx, 960, 500, V, 200);
    B21_laag(q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 960, 110, C.goud, 'center', 30)); },

  // ---------- H2 ----------
  s08(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const ank = B21_cel(ctx, t);
    regel(ctx, 'antwoord c: een bolletje vol onderdelen', 80, 128, ramp(t, 0.1, 0.4), C.groen, 36, 'left', 700);
    const V = q.at('vier'); [ank.membraan, ank.cyto, ank.mito, ank.kern].forEach((p, i) => { const a = ramp(t, V + i * 0.3, 0.3); if (a <= 0) return; const r = 26 + 10 * Math.sin(t * 4 + i);
      ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); text(ctx, String(i + 1), p[0], p[1] - r - 12, fTekst(36, 800), C.goud, 'center'); ctx.restore(); }); },

  s09(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const M = q.on('celmembraan', 1, 0.5);
    const ank = B21_cel(ctx, t, { focus: M > 0.5 ? 'membraan' : null });
    // de rand licht op (goud) zodra hij genoemd wordt
    if (M > 0) { ctx.save(); ctx.globalAlpha *= M * (0.6 + 0.4 * Math.sin(t * 3)); blob(ctx, B21_C.x, B21_C.y, B21_C.rx, B21_C.ry, 0.045, 4, t * 0.3); ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
    naamBij(ctx, 'celmembraan', 'dun vlies', 1385, 640, M, 'left');
    // voedingsstoffen (oker) en zuurstof (teal) gaan van buiten door het membraan naar binnen
    const Vd = q.at('Voedingsstoffen'), Zu = q.at('zuurstof');
    for (let i = 0; i < 5; i++) { const t0 = Vd + i * 0.5, u = clamp((t - t0) / 2.4, 0, 1), y = 210 + i * 120; const x = lerp(170, 640 + (i % 2) * 60, ease(u)); B21_glucose(ctx, x, y + Math.sin(t + i) * 6, 15, ramp(t, t0 - 0.3, 0.3), t * 0.4 + i); }
    for (let i = 0; i < 5; i++) { const t0 = Zu + i * 0.45, u = clamp((t - t0) / 2.2, 0, 1), y = 250 + i * 110; const x = lerp(1720, 1180 - (i % 2) * 50, ease(u)); B21_zuurstof(ctx, x, y + Math.cos(t + i) * 6, 10, ramp(t, t0 - 0.3, 0.3), i); }
    B21_laag(ramp(t, Vd, 0.4), () => metaText(ctx, 'VOEDINGSSTOF', 170, 150, C.oker, 'center', 24));
    B21_laag(ramp(t, Zu, 0.4), () => metaText(ctx, 'ZUURSTOF', 1720, 190, C.teal, 'center', 24));
    const io = q.on('bepaalt', 1, 0.5) * (1 - q.on('Voedingsstoffen', 1, 0.4));
    B21_laag(io, () => { pijl(ctx, 250, 470, 400, 470, C.line, 1, 4); pijl(ctx, 1410, 470, 1560, 470, C.line, 1, 4); }); },

  s10(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const Cy = q.on('cytoplasma', 1, 0.5), On = q.on('onderdelen', 1, 0.5);
    const ank = B21_cel(ctx, t * (1 + Cy), { focus: On > 0.5 ? null : (Cy > 0.5 ? 'cyto' : null) });
    // gelei: het cytoplasma licht op als vlak binnen het membraan
    if (Cy > 0) { ctx.save(); ctx.globalAlpha *= Cy * (1 - On * 0.6) * 0.12; blob(ctx, B21_C.x, B21_C.y, B21_C.rx - 10, B21_C.ry - 10, 0.045, 4, t * 0.3); ctx.fillStyle = C.goud; ctx.fill(); ctx.restore(); }
    naamBij(ctx, 'cytoplasma', 'gelei', B21_C.x - 140, B21_C.y + 10, Cy, 'center');
    if (On > 0) ank.mitos.forEach((m, i) => { ctx.save(); ctx.globalAlpha *= On * ramp(t, q.at('onderdelen') + i * 0.12, 0.3); ctx.beginPath(); ctx.arc(m[0], m[1], m[2] * 0.62, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
    if (On > 0) { ctx.save(); ctx.globalAlpha *= On; ctx.beginPath(); ctx.arc(ank.kern[0], ank.kern[1], B21_C.ry * 0.38, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } },

  s11(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const Mi = q.on('mitochondri', 1, 0.5);
    const ank = B21_cel(ctx, t, { focus: Mi > 0.5 ? 'mito' : null });
    ank.mitos.forEach((m, i) => { if (Mi <= 0) return; ctx.save(); ctx.globalAlpha *= Mi; ctx.beginPath(); ctx.arc(m[0], m[1], m[2] * 0.62, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
    naamBij(ctx, 'mitochondriën', '', ank.mito[0] - 150, ank.mito[1] + 6, Mi, 'right');
    // zoomcirkel op één mitochondrium: zuurstof + voedingsstof erin, energie eruit
    const Z = q.on('haalt', 1, 0.6), m = ank.mitos[2], zx = 1560, zy = 330, R = 230, En = q.on('energie', 1, 0.5);
    zoomCircle(ctx, zx, zy, R, m[0], m[1], '', Z, () => { B21_micro(ctx); ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, R, 0, 6.283); ctx.fillStyle = B21.celVul; ctx.fill(); ctx.restore();
      mitochondrion(ctx, zx, zy + 10, 230, 0, 1);
      for (let i = 0; i < 3; i++) { const u = ((t * 0.35 + i / 3) % 1); B21_zuurstof(ctx, lerp(zx - 200, zx - 70, u), zy - 100 + i * 12, 9, (1 - u) * Z, i); B21_glucose(ctx, lerp(zx - 200, zx - 70, u), zy + 100 - i * 14, 13, (1 - u) * Z, t + i); }
      for (let i = 0; i < 4; i++) { const u = ((t * 0.4 + i / 4) % 1); B21_energie(ctx, lerp(zx + 70, zx + 190, u), zy - 60 + i * 40, 16, En * (u < 0.85 ? 1 : (1 - u) / 0.15)); } });
    B21_laag(Z, () => { metaText(ctx, 'ZUURSTOF', zx - 105, zy - 135, C.teal, 'center', 22); metaText(ctx, 'VOEDINGSSTOF', zx - 60, zy + 175, C.oker, 'center', 22); });
    B21_laag(En * Z, () => metaText(ctx, 'ENERGIE', zx + 110, zy - 135, C.koraal, 'center', 24));
    // met die energie doet de cel zijn werk: energie verspreidt zich door de cel
    const Wk = q.on('werk', 1, 0.6); if (Wk > 0) for (let i = 0; i < 12; i++) { const an = hash(i * 3) * 6.283, u = ((t * 0.3 + hash(i)) % 1); B21_energie(ctx, m[0] + Math.cos(an) * u * 300, m[1] + Math.sin(an) * u * 200, 11, Wk * (1 - u)); } },

  s12(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema'); const Sp = q.on('Welke', 1, 0.5);
    zoomVak(ctx, 520, 400, 260, () => B21_huidcel(ctx, 520, 400, 190, 0, 1, t));
    zoomVak(ctx, 1290, 400, 260, () => B21_spiercel(ctx, 1290, 400, 680, 230, 0, 1, t), 560);
    naamBij(ctx, 'huidcel', '', 520, 705, 1, 'center'); naamBij(ctx, 'spiercel', '', 1290, 705, 1, 'center');
    vraagteken(ctx, 520, 450, Sp, 140); vraagteken(ctx, 1290, 450, Sp, 140);
    B21_laag(q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 960, 105, C.goud, 'center', 30)); },

  s14(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema');
    const n1 = Math.round(3 * ramp(t, 0.6, 1.2)), n2 = Math.round(27 * ramp(t, q.at('vol') - 0.3, 1.4));
    zoomVak(ctx, 520, 400, 260, () => B21_huidcel(ctx, 520, 400, 190, n1, 1, t));
    zoomVak(ctx, 1290, 400, 260, () => B21_spiercel(ctx, 1290, 400, 680, 230, n2, 1, t), 560);
    naamBij(ctx, 'huidcel', 'een paar mitochondriën', 520, 705, 1, 'center'); naamBij(ctx, 'spiercel', 'vol mitochondriën', 1290, 705, 1, 'center');
    regel(ctx, 'antwoord b: een spiercel', 80, 110, ramp(t, 0.1, 0.4), C.groen, 36, 'left', 700);
    // Noor rent onderin over het beeld (castboek-looppatroon)
    const R = q.on('Spieren', 1, 0.4); if (R > 0) { const x = lerp(-120, 2040, (t - q.at('Spieren')) / 6); persoon(ctx, 'noor', x, 872, 130, { outfit: 'sport', zij: true, gang: 'ren', kijk: 1, t }); } },

  s15(ctx, t, q) { _b21ctx = ctx; B21_micro(ctx); const K = q.on('celkern', 1, 0.5), In = q.on('instructies', 1, 0.8);
    const ank = B21_cel(ctx, t, { focus: K > 0.5 ? 'kern' : null, kernDraden: In });
    if (K > 0) { ctx.save(); ctx.globalAlpha *= K; ctx.beginPath(); ctx.arc(ank.kern[0], ank.kern[1], B21_C.ry * 0.36, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    naamBij(ctx, 'celkern', In > 0.3 ? 'instructies (DNA)' : '', ank.kern[0], ank.kern[1] - B21_C.ry * 0.36 - 60, K, 'center');
    // de kern regelt: signalen (teal, informatie) gaan van de kern naar de delen van de cel
    const Rg = q.on('regelt', 1, 0.5) * (1 - q.on('wanneer', 1, 0.5) * 0.7);
    if (Rg > 0) for (let i = 0; i < 4; i++) { const m = ank.mitos[i], u = ((t * 0.5 + i * 0.25) % 1); const px = lerp(ank.kern[0], m[0], u), py = lerp(ank.kern[1], m[1], u); ctx.save(); ctx.globalAlpha *= Rg * (1 - u * 0.5); ctx.beginPath(); ctx.arc(px, py, 8, 0, 6.283); shape(ctx, C.teal, lighten(C.teal, 0.4), 1.5); ctx.restore(); }
    // en hij bepaalt wanneer de cel zich deelt: kleine cel die insnoert, rechtsboven
    const Dl = q.on('wanneer', 1, 0.4); if (Dl > 0) zoomVak(ctx, 1590, 270, 210, () => { B21_micro(ctx); B21_delendeCel(ctx, 1590, 270, 88, clamp((t - q.at('wanneer') + 0.2) / 1.4, 0, 1), 0, Dl); }, 520, Dl); },

  s16(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema'); const Z = ramp(t, 0, 1.6);
    // links: een plat rondje op papier (fout), rechts: de cel als bolletje dat draait
    const Pl = q.on('plat', 1, 0.5); B21_laag(Pl, () => { ctx.save(); ctx.translate(470, 470); ctx.beginPath(); ctx.moveTo(-250, 40); ctx.lineTo(160, -60); ctx.lineTo(260, 60); ctx.lineTo(-150, 160); ctx.closePath(); shape(ctx, '#E8E4DA', '#9AA3B2', 2);
      ctx.beginPath(); ctx.ellipse(5, 50, 120, 46, -0.22, 0, 6.283); shape(ctx, rgba(C.kern, 0.5), C.kern, 2); ctx.restore(); kruis(ctx, 470, 520, 70, q.on('geen', 1, 0.4)); metaText(ctx, 'GEEN PLAT RONDJE', 470, 730, C.koraal, 'center', 26); });
    const x = lerp(900, 1330, Pl), R = lerp(420, 300, Z * 0.5 + Pl * 0.5); ctx.save(); ctx.beginPath(); ctx.arc(x, 450, R + 40, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.restore();
    B21_bolCel(ctx, x, 450, R, t * 0.35 - 2.6, 1, t);
    B21_laag(q.on('levend', 1, 0.5), () => metaText(ctx, 'LEVEND BOLLETJE', x, 450 + R + 80, C.groen, 'center', 26)); },

  // ---------- Samenvatting ----------
  s17(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema'); const cx = 960, cy = 470, rx = 340, ry = 260;
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx + 50, ry + 50, 0, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.restore();
    const Mb = q.on('celmembraan', 1, 0.5), Cy = q.on('cytoplasma', 1, 0.5), Mi = q.on('Mitochondri', 1, 0.5), Ke = q.on('celkern', 1, 0.5);
    const nu = t >= q.at('celkern') ? 'kern' : t >= q.at('Mitochondri') ? 'mito' : t >= q.at('cytoplasma') ? 'cyto' : t >= q.at('celmembraan') ? 'membraan' : null;
    const ank = dierlijkeCel(ctx, cx, cy, rx, ry, { t, bol: 1, focus: nu });
    naamBij(ctx, 'celmembraan', 'wat gaat erin en eruit', 1290, 650, Mb, 'left');
    naamBij(ctx, 'cytoplasma', 'gelei met onderdelen', 570, 380, Cy, 'right');
    naamBij(ctx, 'mitochondrium', 'energie uit voedingsstoffen', 570, 600, Mi, 'right');
    naamBij(ctx, 'celkern', 'instructies', ank.kern[0], ank.kern[1] - ry * 0.33 - 30, Ke, 'center'); },

  // ---------- Raadsel ----------
  s18(ctx, t, q) { _b21ctx = ctx; bg(ctx, 'schema');
    roundRect(ctx, 760, 66, 400, 90, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'Raadsel', 960, 128, fTitel(52), C.text, 'center');
    const Rb = q.on('rode', 1, 0.5), Gk = q.on('geen', 1, 0.5), Vm = q.on('maanden', 1, 0.5), Hc = q.on('huidcellen', 1, 0.5), Wl = q.on('wel', 1, 0.5);
    zoomVak(ctx, 1360, 430, 250, () => rodeBloedcel(ctx, 1360, 430, 55, -0.15, 0.25, 1), 500, Rb); // ± 8 µm tegen een huidcel van ± 30 µm: zelfde schaal in beide vakken
    naamBij(ctx, 'rode bloedcel', Gk > 0.5 ? 'geen celkern' : '', 1360, 760, Rb, 'center');
    B21_laag(Vm, () => metaText(ctx, 'NA ± 120 DAGEN OP', 1360, 860, C.koraal, 'center', 26));
    zoomVak(ctx, 560, 430, 250, () => B21_huidcel(ctx, 560, 430, 190, 3, 1, t), 500, Hc);
    naamBij(ctx, 'huidcel', 'met celkern', 560, 760, Hc, 'center');
    B21_laag(Hc, () => metaText(ctx, 'WOND GROEIT DICHT', 560, 860, C.groen, 'center', 26));
    vraagteken(ctx, 960, 480, q.on('Waarom', 1, 0.5), 160);
    B21_laag(Rb, () => { metaText(ctx, 'OP DEZELFDE', 960, 330, C.text2, 'center', 28); metaText(ctx, 'SCHAAL', 960, 366, C.text2, 'center', 28); }); },
});

// Micro-vlak (afgeronde rechthoek) waarin een cel staat: Micro alleen binnen het vlak, Schema eromheen.
function zoomVak(ctx, x, y, h2, fn, w = null, a = 1) { if (a <= 0.01) return; const w2 = (w || h2 * 2) / 2, hh = h2; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w2, y - hh, 2 * w2, 2 * hh, 22); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.save(); roundRect(ctx, x - w2, y - hh, 2 * w2, 2 * hh, 22); ctx.clip(); fn(); ctx.restore();
  roundRect(ctx, x - w2, y - hh, 2 * w2, 2 * hh, 22); ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
