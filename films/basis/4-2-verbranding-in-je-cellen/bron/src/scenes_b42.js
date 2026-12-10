// Basis biologie 4.2 Verbranding in je cellen — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema voor de trap, het lichaam, de stroken en de samenvatting; Micro binnen zoomcirkels en -vlakken (spier → spiercel → mitochondrium; blad → plantencel).
// Cast: de leerling = Noor (standaardkleding; in het lichaam-met-organen de anatomiefiguur), de docent = mevrouw Visser (outfit 'practicum'); geen namen.
// Schaal: trap 110 px/m (Noor 1,65 m); spiervezel ± 80 µm dik met mitochondriën van ± 1,5 µm; plantencel ± 50 µm (12 px/µm); stofsymbolen zijn symbolen (strook, niet op schaal).

const L42 = (ctx, a, fn) => B42_laag(ctx, a, fn);
// Strook tekenen uit vaste posities: A(i) = zichtbaarheid per deel, over(i) = [x,y] voor een symbool dat onderweg is
function B42_strook(ctx, cy, pos, A, o = {}) { const { schaal = 1, boven = '', licht = 0, t = 0, over = null, toon = {} } = o;
  pos.forEach((p, i) => { const a = A(i); if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (p.d === '+') text(ctx, '+', p.x, cy + 12 * schaal, `600 ${44 * schaal}px ${F.tekst}`, C.text2, 'center');
    else if (p.d === '→') { const x0 = p.x - 120 * schaal + 18 * schaal, x1 = p.x + 120 * schaal - 18 * schaal; ctx.strokeStyle = C.text; ctx.lineWidth = 4 * schaal; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(x1 - 20 * schaal, cy - 13 * schaal); ctx.moveTo(x1, cy); ctx.lineTo(x1 - 20 * schaal, cy + 13 * schaal); ctx.stroke();
      if (boven) text(ctx, boven, p.x, cy - 22 * schaal, `600 ${26 * schaal}px ${F.tekst}`, C.goud, 'center');
      if (licht > 0.01) lichtStralen(ctx, p.x + 10, cy - 64 * schaal, 90 * schaal, { a: licht, t, n: 2, hoek: 1.2 }); }
    else { const ov = over && over(i); const ex = toon[p.d] || 0; if (ov) stof(ctx, p.d, ov[0], ov[1], 26 * schaal); else stof(ctx, p.d, p.x, cy - 18 * schaal, 26 * schaal * (1 + 0.15 * ex));
      if (!ov) text(ctx, p.d, p.x, cy + 46 * schaal, `600 ${Math.max(24, 24 * schaal)}px ${F.tekst}`, C.text, 'center'); }
    ctx.restore(); }); }
// stap-voor-stap opbouwen: aantal zichtbare delen (float) → zichtbaarheid van deel i
const B42_opbouw = (n) => (i) => clamp(n - i, 0, 1);
function B42_noorBoven(ctx, t, q, rate, o = {}) { // close-up boven aan de trap: Noor hijgt, open raam achter haar
  bg(ctx, 'schema'); ctx.fillStyle = B42.muur; ctx.fillRect(0, 0, W, 840); ctx.fillStyle = B42.vloer; ctx.fillRect(0, 840, W, 40);
  B42_raam(ctx, 220, 200, 300, 380, 1);
  // bovenkant van de trap rechts, met leuning
  ctx.strokeStyle = B42.leuning; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1250, 540); ctx.lineTo(1920, 540); ctx.stroke(); ctx.lineWidth = 5; for (let x = 1250; x <= 1920; x += 70) { ctx.beginPath(); ctx.moveTo(x, 545); ctx.lineTo(x, 840); ctx.stroke(); }
  metaText(ctx, 'TRAPGAT', 1585, 500, C.text2, 'center', 22);
  const r = persoon(ctx, 'noor', 860, 842, 580, { outfit: 'sport', uit: o.uit || 'moe', pose: o.pose || 'handenHeup', kijk: 1, t });
  const h = r.hoofd || { x: 860, y: 320, r: 40 }; B42_adem(ctx, h.x + h.r * 0.35, h.y + h.r * 0.55, t, rate, o.wolk || 16, 1, 1);
  return r; }

Object.assign(SCENES, {
  title(ctx, t) { ctx.save(); ctx.beginPath(); ctx.arc(1580, 500, 270, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.clip();
    const v = B42_spiervezel(ctx, 1580, 500, 640, 3.2, t); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(1580, 500, 270, 0, 6.283); ctx.clip(); v.lijst.forEach((m, i) => { if (hash(i * 7) > 0.1) return; const p = (t * 0.7 + hash(i * 3)) % 1; energieFlits(ctx, m[0] + p * 16, m[1] - 10 - p * 30, 10, { a: Math.sin(p * Math.PI) }); }); ctx.restore();
    ctx.beginPath(); ctx.arc(1580, 500, 270, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke(); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { const tB = q.at('Boven') - 0.1;
    if (t < tB) { bg(ctx, 'schema'); B42_trappenhuis(ctx); const u = clamp(t / Math.max(0.5, tB - 0.05), 0, 1), p = B42_trapPos(u, 2, 3);
      persoon(ctx, 'noor', p.x, p.y, 187, { outfit: 'sport', zij: true, gang: 'ren', kijk: p.kijk, t }); return; }
    const rate = 1.4 + 1.0 * q.on('sneller', 1, 0.8);
    B42_noorBoven(ctx, t, q, rate, { wolk: 16 + 6 * q.on('sneller', 1, 0.8) });
    const Pz = q.on('Waarom', 1, 0.5);
    L42(ctx, Pz, () => { roundRect(ctx, 1240, 150, 580, 150, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, 'RAADSEL VAN DE TRAP', 1280, 200, C.goud, 'left', 24); text(ctx, 'Waarom hijg je?', 1280, 262, fTitel(48), C.text, 'left'); }); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); const Zu = q.on('zuurstof', 1, 0.5), In = q.on('adem', 1, 1.6);
    const r = B42_noorXray(ctx, 640, 862, 800, t, { breath: t * 2.4 });
    const En = q.on('energie', 1, 0.5) * (1 - q.on('Waar', 1, 0.5));
    if (En > 0) for (let i = 0; i < 6; i++) { const [x, y] = XP((i % 2 ? 0.3 : -0.3), 2.0 + i * 0.45), p = (t * 0.8 + i * 0.3) % 1; energieFlits(ctx, x, y - p * 10, 14, { a: En * (0.4 + 0.6 * Math.sin(p * Math.PI)) }); }
    // zuurstof: eerst bij de mond, dan ingeademd naar de longen
    const h = r.hoofd || { x: 640, y: 150, r: 50 }, mx = h.x, my = h.y + h.r * 0.55;
    for (let i = 0; i < 3; i++) { const sx = mx + 170 + i * 46, sy = my - 30 + (i % 2) * 40; if (In < 1) molZuurstof(ctx, lerp(sx, mx + 20, In), lerp(sy, my, In), 11, { a: Zu * (1 - In), rot: t + i }); }
    if (In > 0.5) for (const s of [-1, 1]) B42_langs(ctx, B42_xpad(B42_XPAD.o2In(s)), 3, t, 0.35, (x, y, i) => molZuurstof(ctx, x, y, 7, { rot: i }), clamp(In * 2 - 1, 0, 1), s * 0.2);
    L42(ctx, Zu * (1 - In), () => naamBij(ctx, 'zuurstof', '', mx + 230, my - 60, 1, 'left', C.teal));
    const Vb = q.on('verbranding', 1, 0.5);
    L42(ctx, Vb, () => { text(ctx, 'verbranding', 1180, 300, fTitel(72), C.text, 'left'); metaText(ctx, 'ENERGIE UIT JE ETEN', 1184, 350, C.koraal, 'left', 26); });
    vraagteken(ctx, 1420, 640, q.on('Waar', 1, 0.5), 220);
    L42(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 1420, 740, C.goud, 'center', 30)); },

  s05(ctx, t, q) { bg(ctx, 'schema'); const Lo = q.on('longen', 1, 0.5), Bl = q.on('bloed', 1, 0.6), Ce = q.on('cellen', 1, 1.2);
    B42_noorXray(ctx, 760, 862, 800, t, { longG: Lo * 0.8 });
    B42_xcellen(ctx, Ce, t);
    for (const s of [-1, 1]) B42_langs(ctx, B42_xpad(B42_XPAD.o2In(s)), 2, t, 0.35, (x, y, i) => molZuurstof(ctx, x, y, 6, { rot: i }), Lo, s * 0.3);
    if (Bl > 0) [-1, 1].forEach((s, j) => B42_langs(ctx, B42_xpad(AN_SLAG.aorta.concat(AN_SLAG.been(s).slice(1))), 3, t, 0.22, (x, y, i) => molZuurstof(ctx, x, y, 5, { rot: i + j }), Bl, j * 0.17));
    regel(ctx, 'antwoord c: in je cellen', 80, 140, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    const [cx, cy] = XP(0.62, 4.55); naamBij(ctx, 'cellen', '', cx + 70, cy, Ce, 'left');
    const [lx, ly] = XP(-0.75, 2.05); naamBij(ctx, 'longen', '', lx - 120, ly, Lo, 'right');
    const [bx, by] = XP(-0.32, 5.8); naamBij(ctx, 'bloed', '', bx - 110, by, Bl, 'right', C.koraal); },

  s06(ctx, t, q) { bg(ctx, 'schema'); B42_noorXray(ctx, 210, 862, 760, t, { dij: 1, vaten: 0.6 });
    const [tx, ty] = XP(-0.48, 4.4); const Z1 = ramp(t, 0, 0.8), px = lerp(3.2, 5.4, ramp(t, 0.4, 2.6)), Mi = q.on('mitochondri', 1, 0.6);
    let v = null;
    zoomCircle(ctx, 760, 420, 300, tx, ty, '', Z1, () => { B42_micro(ctx); v = B42_spiervezel(ctx, 760, 420, 760, px, t, { hl: Mi, hlN: 0.06 }); B42_schaal(ctx, 700, 680, px, 10, 1); });
    naamBij(ctx, 'spiercel', '± 80 µm dik', 760, 790, Z1, 'center');
    L42(ctx, Mi, () => naamBij(ctx, 'mitochondriën', '', 760, 178, 1, 'center'));
    const m = v && v.lijst.length ? v.lijst.reduce((b, c) => Math.hypot(c[0] - 900, c[1] - 380) < Math.hypot(b[0] - 900, b[1] - 380) ? c : b) : [900, 380];
    const Z2 = ramp(t, q.at('mitochondri') + 0.5, 0.8);
    zoomCircle(ctx, 1500, 320, 210, m[0], m[1], '', Z2, () => { B42_micro(ctx); mitochondrion(ctx, 1500, 320, 300, -0.12, 1, 7); });
    naamBij(ctx, 'mitochondrium', '', 1500, 585, Z2, 'center');
    const St = ramp(t, q.at('glucose') - 0.4, 0.5); if (St <= 0.01) return;
    L42(ctx, St, () => { roundRect(ctx, 1110, 615, 780, 250, 16); shape(ctx, rgba(C.fill, 0.55), C.line, 1.5); metaText(ctx, 'VERBRANDING', 1140, 656, C.goud, 'left', 26);
      L42(ctx, q.on('boek', 1, 0.5), () => metaText(ctx, 'OOK: DISSIMILATIE', 1866, 656, C.text, 'right', 24)); });
    const cy = 740, G = q.on('glucose', 1, 0.5), Zu = q.on('zuurstof', 1, 0.5), Af = q.on('afgebroken', 1, 0.5), Co = q.on('koolstofdioxide', 1, 0.5), Wa = q.on('water', 1, 0.5), En = q.on('energie', 1, 0.5);
    const item = (a, x, naam) => L42(ctx, a, () => { stof(ctx, naam, x, cy, 22); text(ctx, naam, x, cy + 64, fTekst(24, 600), C.text, 'center'); });
    item(G, 1180, 'glucose'); item(Zu, 1295, 'zuurstof');
    L42(ctx, Math.max(G, Zu), () => { pijl(ctx, 1355, cy, 1490, cy, C.text, 1, 4); });
    item(Co, 1585, 'koolstofdioxide'); item(Wa, 1712, 'water'); item(En, 1822, 'energie');
    if (Af > 0) { const u = clamp((t - q.at('afgebroken')) / 1.6, 0, 1); B42_glucoseBreekt(ctx, lerp(1180, 1425, ease(u * 1.6)), cy - 50, 20, clamp(u * 1.6 - 0.6, 0, 1), 1 - clamp((t - q.at('afgebroken') - 2.4) / 0.5, 0, 1)); }
  },

  s07(ctx, t, q) { bg(ctx, 'schema'); const S = 1.15, pos = B42_strookPos(960, ['glucose', 'zuurstof'], ['koolstofdioxide', 'water', 'energie'], S);
    const w = [['glucose', 1], ['plus', 1], ['zuurstof', 1], ['wordt', 1], ['koolstofdioxide', 1], ['plus', 2], ['water', 1], ['energie', 1], ['energie', 1]];
    const n = w.reduce((s, [x, k], i) => s + ramp(t, q.at(x, k) - 0.15 + (i === 8 ? 0.25 : 0), 0.35), 0);
    zoomCircle(ctx, 960, 250, 120, 960, 250, '', ramp(t, 0, 0.4), () => { B42_micro(ctx); mitochondrion(ctx, 960, 250, 170, -0.12, 1, 6); });
    metaText(ctx, 'VERBRANDING · IN HET MITOCHONDRIUM', 960, 430, C.goud, 'center', 28); metaText(ctx, 'OOK: DISSIMILATIE', 960, 470, C.text, 'center', 24);
    B42_strook(ctx, 600, pos, (i) => 0.3 + 0.7 * clamp(n - i, 0, 1), { schaal: S, toon: { energie: q.on('energie', 1, 0.4) } });
  },

  s08(ctx, t, q) { bg(ctx, 'schema'); const Ce = q.on('cellen', 1, 0.5), Vl = q.on('vlammen', 1, 0.4), Sp = q.on('stapjes', 1, 0.6), Wa2 = q.on('warmte', 2, 0.5), Vt = q.on('vet', 1, 0.5), Ge = q.on('geen', 2, 0.6);
    // links: kampvuur (tot 'stapjes')
    const Kv = 1 - Sp;
    L42(ctx, Kv, () => { B42_kampvuur(ctx, 470, 720, 1, t, 1, 1);
      const Zu = q.on('zuurstof', 1, 0.5); for (let i = 0; i < 4; i++) { const p = (t * 0.35 + i / 4) % 1; molZuurstof(ctx, lerp(120, 380, p), 640 - i * 18 + Math.sin(t + i) * 8, 11, { a: Zu * Math.sin(p * Math.PI), rot: i }); }
      naamBij(ctx, 'zuurstof', '', 140, 560, Zu, 'left', C.teal);
      const Co = q.on('koolstofdioxide', 1, 0.5); for (let i = 0; i < 4; i++) { const p = (t * 0.3 + i / 4) % 1; molCO2(ctx, 470 + Math.sin(i * 2 + t) * 60, lerp(520, 260, p), 10, { a: Co * Math.sin(p * Math.PI), rot: i }); }
      naamBij(ctx, 'koolstofdioxide', '', 560, 300, Co, 'left', '#B9C1CE');
      const Wm = q.on('warmte', 1, 0.5); B42_warmte(ctx, 470, 480, 300, 160, t, Wm); naamBij(ctx, 'warmte', '', 300, 420, Wm, 'right', C.koraal); });
    // rechts: een spiercel (Micro) zonder vlam
    zoomVak42(ctx, 1340, 420, 230, 760, Ce, () => { B42_micro(ctx); B42_spiervezel(ctx, 1340, 420, 800, 3.6, t); });
    naamBij(ctx, 'spiercel', '', 1340, 700, Ce, 'center');
    const Fl = Vl * (1 - Sp); L42(ctx, Fl, () => { B42_vlam(ctx, 1340, 470, 160, t, 0.9); kruis(ctx, 1340, 400, 80, ramp(t, q.at('vlammen') + 0.3, 0.3)); });
    // kleine stapjes: glucose (en vet) gaan een trap af; bij elke tree een flitsje
    const tS = q.at('stapjes');
    L42(ctx, Sp * (1 - Ge), () => { const x0 = 160, y0 = 300, dx = 120, dy = 85; ctx.strokeStyle = C.text; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 40, y0 + 30); for (let k = 0; k < 5; k++) { ctx.lineTo(x0 + dx * (k + 1) - 40, y0 + 30 + dy * k); ctx.lineTo(x0 + dx * (k + 1) - 40, y0 + 30 + dy * (k + 1)); } ctx.stroke();
      const u = clamp((t - tS) / 5.5, 0, 1), k = Math.min(4, Math.floor(u * 5)), f = u * 5 - k, gx = x0 + dx * (k + ease(f)), gy = y0 + dy * (k + (f > 0.5 ? ease((f - 0.5) * 2) : 0));
      for (let j = 0; j <= k; j++) { const p = j === k ? f : 1; if (j > 0 || p > 0.5) energieFlits(ctx, x0 + dx * j + 50, y0 - 30 + dy * j - p * 20, 22, { a: j === k ? Math.sin(Math.min(1, p) * Math.PI) : 0.25 }); }
      molGlucose(ctx, gx, gy - 10, 34 * (1 - u * 0.4), { rot: u * 3 }); B42_vet(ctx, gx - 70, gy - 4, 24, Vt); });
    L42(ctx, Vt * (1 - Ge), () => naamBij(ctx, 'vet', '', 120, 260, 1, 'left', B42.vet));
    B42_warmte(ctx, 1340, 170, 360, 110, t, Wa2 * (1 - Ge * 0.6)); L42(ctx, Wa2, () => naamBij(ctx, 'warmte', '', 1560, 150, 1, 'left', C.koraal));
    // de energie zat al in de glucose
    L42(ctx, Ge, () => { const x = 480, y = 470, r = 120; molGlucose(ctx, x, y, r, { rot: 0 }); for (let i = 0; i < 3; i++) energieFlits(ctx, x + (i - 1) * 50, y + (i % 2) * 20 - 10, 26, { a: 0.6 + 0.4 * Math.sin(t * 5 + i) }); text(ctx, 'glucose', x, y + r + 60, fTekst(32, 700), C.oker, 'center'); }); },

  s09(ctx, t, q) { const Bs = q.on('beenspieren', 1, 0.5), Gl = q.on('glucose', 1, 0.6), Zu = q.on('zuurstof', 1, 0.6), Co = q.on('koolstofdioxide', 1, 0.6), Lo = q.on('longen', 1, 0.6), Sn = q.on('sneller', 1, 1), Zu2 = q.on('zuurstof', 2, 0.6), Ui = q.on('uit', 1, 0.6);
    // terug naar de trap: zelfde plek als de cold open, nu met röntgenblik (geen sprong)
    bg(ctx, 'schema'); ctx.fillStyle = B42.muur; ctx.fillRect(0, 0, W, 840); ctx.fillStyle = B42.vloer; ctx.fillRect(0, 840, W, 40); B42_raam(ctx, 120, 200, 280, 360, 1);
    ctx.strokeStyle = B42.leuning; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1300, 540); ctx.lineTo(1920, 540); ctx.stroke(); ctx.lineWidth = 5; for (let x = 1300; x <= 1920; x += 70) { ctx.beginPath(); ctx.moveTo(x, 545); ctx.lineTo(x, 840); ctx.stroke(); }
    const X = ramp(t, q.at('beenspieren') - 0.3, 0.6), br = t * (2.4 + 2.6 * Sn);
    const r = B42_noorXray(ctx, 760, 842, 760, t, { uit: 'moe', xa: 0.85 * X, breath: br, beat: t * (7 + 3 * Bs), dij: Bs * (0.7 + 0.3 * Math.sin(t * 6)) });
    const [bx, by] = XP(0.6, 4.95); naamBij(ctx, 'beenspieren', '', bx + 40, by, Bs, 'left');
    for (const s of [-1, 1]) { const P = B42_xpad(B42_XPAD.o2Been(s)); B42_langs(ctx, P, 3, t, 0.3, (x, y) => molGlucose(ctx, x, y, 7), Gl, 0.1 + s * 0.2);
      B42_langs(ctx, P, 3, t, 0.3, (x, y, i) => molZuurstof(ctx, x, y, 5, { rot: i }), Zu, 0.25 + s * 0.2);
      const Pc = B42_xpad(B42_XPAD.co2Uit(s)); B42_langs(ctx, Pc.slice(0, Math.round(Pc.length * (Lo > 0 ? 1 : 0.55))), 3, t, 0.3, (x, y) => molCO2(ctx, x, y, 5), Co, s * 0.25);
      const [tx, ty] = XP(s * 0.48, 4.4); for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3 + s * 0.2) % 1; energieFlits(ctx, tx + (i - 1) * 16, ty - p * 26, 11, { a: Gl * Math.sin(p * Math.PI) }); } }
    // adem: wolkjes uit de mond, groter en sneller; koolstofdioxide naar buiten, meer zuurstof naar binnen
    const h = r.hoofd || { x: 760, y: 150, r: 50 }, mx = h.x + h.r * 0.35, my = h.y + h.r * 0.55;
    B42_adem(ctx, mx, my, t, 1.8 + 1.4 * Sn, 16 + 12 * Sn, 1, 1);
    for (let i = 0; i < 4; i++) { const p = (t * (0.5 + 0.4 * Sn) + i / 4) % 1; molCO2(ctx, mx + 60 + p * 260, my - p * 70 + Math.sin(i + t) * 10, 8, { a: Math.max(Lo * 0.6, Ui) * Math.sin(p * Math.PI), rot: i }); }
    L42(ctx, Zu2, () => { for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; molZuurstof(ctx, mx + 300 - p * 240, my + 80 - p * 60, 8, { a: Zu2 * Math.sin(p * Math.PI), rot: i }); } });
    const [lx, ly] = XP(-0.75, 2.05); naamBij(ctx, 'longen', '', lx - 130, ly, Lo, 'right'); },


  // ---------- H2 ----------
  s10(ctx, t, q) { bg(ctx, 'schema'); const Fo = q.on('fotosynthese', 1, 0.6), Om = q.on('omgekeerde', 1, 0.8);
    // buiten: gebouw met open raam, boom (± 12 m), blad (± 8 cm) in een zoomcirkel; 55 px/m
    L42(ctx, 1 - Fo, () => { ctx.fillStyle = '#22304A'; ctx.fillRect(0, 860, W, 20); B42_gebouw(ctx, 120, 860, 500, 550); B42_raam(ctx, 470, 455, 110, 120, 1); B42_boom(ctx, 1060, 860, 660, 1, t);
      const u = clamp(t / Math.max(1, q.at('blad') + 0.4), 0, 1); const cx = lerp(560, 1160, ease(u)), cy = lerp(500, 330, ease(u)) + Math.sin(t * 2) * 6;
      ctx.save(); ctx.globalAlpha *= 0.8 * (1 - clamp((u - 0.92) * 12, 0, 1)); ctx.fillStyle = '#C9D0DA'; ctx.beginPath(); ctx.arc(cx, cy, 44, 0, 6.283); ctx.arc(cx + 40, cy - 14, 34, 0, 6.283); ctx.arc(cx - 36, cy + 8, 30, 0, 6.283); ctx.fill(); ctx.restore();
      if (u < 0.97) for (let i = 0; i < 3; i++) molCO2(ctx, cx - 30 + i * 30, cy - 2 + (i % 2) * 14, 7, { rot: i + t });
      const Zb = q.on('blad', 1, 0.6); zoomCircle(ctx, 1560, 380, 240, 1190, 330, '', Zb, () => { ctx.fillStyle = '#20324E'; ctx.fillRect(1300, 120, 520, 520); B42_blad(ctx, 1560, 380, 380, -0.35, 1);
        for (let i = 0; i < 3; i++) { const p = (t * 0.4 + i / 3) % 1; molCO2(ctx, lerp(1380, 1540, p), 230 + i * 40 + p * 60, 9, { a: Zb * Math.sin(p * Math.PI), rot: i }); } });
      naamBij(ctx, 'blad', '± 8 cm', 1560, 660, Zb, 'center'); metaText(ctx, 'BOOM ± 12 M', 1060, 160, C.text2, 'center', 22); });
    // strook fotosynthese (boven) en verbranding (onder, gespiegeld)
    if (Fo <= 0.01) return;
    const P1 = B42_strookPos(960, ['koolstofdioxide', 'water'], ['glucose', 'zuurstof']), P2 = B42_strookPos(960 + (1446 - 1184) / 2, ['glucose', 'zuurstof'], ['koolstofdioxide', 'water', 'energie']);
    const a1 = (i) => [Fo, q.on('water', 1, 0.4), q.on('water', 1, 0.4), q.on('licht', 1, 0.4), q.on('glucose', 1, 0.4), q.on('zuurstof', 1, 0.4), q.on('zuurstof', 1, 0.4)][i];
    L42(ctx, Fo, () => metaText(ctx, 'FOTOSYNTHESE', P1[0].x - 100, 240, C.groen, 'left', 26));
    B42_strook(ctx, 330, P1, a1, { boven: 'licht', licht: q.on('licht', 1, 0.5), t, toon: {} });
    if (q.on('Verbranding', 1, 0.5) <= 0.01) return;
    L42(ctx, q.on('Verbranding', 1, 0.5), () => metaText(ctx, Om > 0.5 ? 'VERBRANDING · OMGEKEERD' : 'VERBRANDING', P2[0].x - 100, 570, C.koraal, 'left', 26));
    const bron = { glucose: P1[4].x, zuurstof: P1[6].x, koolstofdioxide: P1[0].x, water: P1[2].x };
    B42_strook(ctx, 660, P2, (i) => P2[i].d === 'energie' ? ramp(t, q.at('Verbranding') + 1.5, 0.5) : (P2[i].d === '+' || P2[i].d === '→' ? ramp(t, q.at('Verbranding') + 1.2, 0.5) : (t >= q.at('Verbranding') ? 1 : 0)),
      { over: (i) => { const d = P2[i].d, u = ease(clamp((t - q.at('Verbranding')) / 1.6, 0, 1)); if (!(d in bron) || u >= 1) return null; return [lerp(bron[d], P2[i].x, u), lerp(330 - 18, 660 - 18, u)]; } }); },

  s11(ctx, t, q) { bg(ctx, 'schema'); const Vr = q.on('Verbrandt', 1, 0.8);
    B42_blad(ctx, 230, 470, 280, -0.5, 1); naamBij(ctx, 'blad', '', 230, 620, 1, 'center');
    zoomCircle(ctx, 1000, 450, 380, 300, 430, '', ramp(t, 0, 0.5), () => { B42_micro(ctx); const A = B42_plantCel(ctx, 1000, 450, 600, 420, t, { grijs: Vr, chlLicht: (1 - Vr) * q.on('glucose', 1, 0.5) });
      if (Vr < 1) A.chl.forEach((c, i) => { const p = (t * 0.5 + i * 0.29) % 1; molGlucose(ctx, c[0] + (500 - c[0] > 0 ? 1 : -1) * 0 + Math.cos(i) * p * 30, c[1] + Math.sin(i) * p * 30, 7, { a: (1 - Vr) * q.on('glucose', 1, 0.5) * Math.sin(p * Math.PI) }); });
      B42_schaal(ctx, 940, 770, 12, 10, 1); });
    naamBij(ctx, 'plantencel', '± 50 µm', 1400, 160, ramp(t, 0, 0.5), 'left');
    vraagteken(ctx, 1640, 600, Vr, 200); L42(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 1640, 700, C.goud, 'center', 30)); },

  s13(ctx, t, q) { bg(ctx, 'schema'); const tN1 = q.at('nacht', 1), tMi = q.at('mitochondri'), tOv = q.at('Overdag'), tNa = q.at('Nachts');
    // dag (1) of nacht (0): dag → nacht → wisselt rustig → overdag → 's nachts
    let dag; if (t < tN1) dag = 1; else if (t < tMi) dag = 0; else if (t < tOv - 0.3) dag = (Math.sin((t - tMi) * 1.6 + 1.6) > 0 ? 1 : 0); else if (t < tNa) dag = 1; else dag = 0;
    const D = dag; const Hl = q.on('mitochondri', 1, 0.5) * (1 - q.on('groeien', 1, 0.6) * 0.7);
    B42_blad(ctx, 230, 470, 280, -0.5, 1); naamBij(ctx, 'blad', '', 230, 620, 1, 'center');
    zoomCircle(ctx, 1000, 450, 380, 300, 430, '', 1, () => { B42_micro(ctx); B42_plantCel(ctx, 1000, 450, 600, 420, t, { grijs: 1 - D, mitoGrijs: 0, chlLicht: D, mitoFlits: 1, mitoHl: Hl });
      if (!D) { ctx.fillStyle = rgba('#0A1020', 0.35); ctx.fillRect(600, 50, 800, 800); } B42_schaal(ctx, 940, 770, 12, 10, 1); });
    B42_zon(ctx, 1700, 640, 55, D, t); B42_maan(ctx, 1700, 640, 55, 1 - D);
    metaText(ctx, D ? 'DAG' : 'NACHT', 1700, 750, D ? C.goud : C.text2, 'center', 28);
    regel(ctx, 'antwoord a: ja, dag en nacht', 80, 140, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    naamBij(ctx, 'mitochondrium', '', 1392, 515, q.on('mitochondri', 1, 0.5), 'left');
    naamBij(ctx, 'bladgroenkorrel', '', 1362, 300, q.on('fotosynthese', 1, 0.5) * D, 'left', C.groen);
  },

  s14(ctx, t, q) { bg(ctx, 'schema'); const Dk = q.on('donker', 1, 0.8), Oc = q.on('ochtend', 1, 0.6), Vb = q.on('verbranding', 1, 0.5);
    const nacht = Oc > 0.5 ? 0 : 1; ctx.fillStyle = B42.muur; ctx.fillRect(0, 0, W, 860); ctx.fillStyle = B42.vloer; ctx.fillRect(0, 860, W, 20);
    B42_raam(ctx, 1460, 170, 300, 260, 0, nacht); if (nacht) B42_maan(ctx, 1610, 270, 40, 1); else B42_zon(ctx, 1610, 270, 36, 1, t);
    // docent (± 1,70 m = 560 px → 330 px/m); tafel 0,75 m; bak 60 × 55 cm; kamerplant ± 40 cm
    persoon(ctx, 'visser', 470, 860, 560, { outfit: 'practicum', pose: t < q.at('donker') ? 'wijs' : 'staan', uit: 'praat', kijk: 1, t });
    B42_tafel(ctx, 1080, 612, 560); B42_kamerplant(ctx, 1040, 612, 132, 1, t); B42_bak(ctx, 1040, 612, 200, 180);
    const frac = 0.2 + 0.55 * clamp((t - q.at('donker')) / Math.max(1, q.at('ochtend') - q.at('donker') + 1.2), 0, 1);
    B42_meter(ctx, 1190, 440, 52, 170, frac);
    // in het donker: koolstofdioxide komt uit de plant in de bak
    for (let i = 0; i < 6; i++) { const p = (t * 0.25 + i / 6) % 1; molCO2(ctx, 975 + (i % 3) * 60, lerp(540, 450, p), 6, { a: Math.max(Dk, Vb) * Math.sin(p * Math.PI) * 0.9, rot: i }); }
    if (Vb > 0) for (let i = 0; i < 3; i++) { const p = (t * 0.8 + i / 3) % 1; energieFlits(ctx, 1010 + i * 30, 540 - p * 20, 10, { a: Vb * Math.sin(p * Math.PI) }); }
    // het donker: de kamer wordt donkerder (alleen buiten de meter en de bak zichtbaar)
    const dk = Dk * (1 - Oc); if (dk > 0) { ctx.fillStyle = rgba('#05080F', 0.35 * dk); ctx.fillRect(0, 0, W, 880); }
  },

  // ---------- Samenvatting ----------
  s15(ctx, t, q) { bg(ctx, 'schema'); const Ce = q.on('cellen', 1, 0.5), Mi = q.on('mitochondri', 1, 0.6), Gl = q.on('Glucose', 1, 0.4), Vt = q.on('vet', 1, 0.5), In = q.on('inspanning', 1, 0.5), Pl = q.on('planten', 1, 0.5);
    // route: longen → bloed → spiercel → mitochondrium
    const R = 1; L42(ctx, R, () => { B42_longIcoon(ctx, 260, 240, 1); naamBij(ctx, 'longen', '', 260, 380, 1, 'center');
      ctx.strokeStyle = '#C2453E'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(380, 240); ctx.lineTo(680, 240); ctx.stroke(); for (let i = 0; i < 4; i++) { const p = (t * 0.4 + i / 4) % 1; molZuurstof(ctx, 390 + p * 280, 240, 6, { rot: i }); }
      pijl(ctx, 690, 240, 720, 240, '#C2453E', 1, 6, 22); naamBij(ctx, 'bloed', '', 530, 300, 1, 'center', C.koraal); });
    zoomVak42(ctx, 920, 240, 110, 340, 1, () => { B42_micro(ctx); B42_spiervezel(ctx, 920, 240, 380, 1.8, t); });
    naamBij(ctx, 'spiercel', '', 920, 395, 1, 'center', Ce > 0.5 ? C.goud : C.text);
    zoomCircle(ctx, 1330, 240, 130, 960, 240, '', 1, () => { B42_micro(ctx); mitochondrion(ctx, 1330, 240, 190, -0.12, 1, 6); });
    naamBij(ctx, 'mitochondrium', '', 1480, 250, 1, 'left', Mi > 0.5 ? C.goud : C.text);
    // strook
    const S = 0.95, pos = B42_strookPos(960, ['glucose', 'zuurstof'], ['koolstofdioxide', 'water', 'energie'], S), n = Gl * 3 + q.on('koolstofdioxide', 1, 0.4) * 4 + q.on('energie', 1, 0.4) * 2;
    B42_strook(ctx, 560, pos, (i) => 0.3 + 0.7 * clamp(n - i, 0, 1), { schaal: S });
    L42(ctx, Vt, () => { B42_vet(ctx, pos[0].x - 170 + 30 * (1 - Vt), 540, 18); text(ctx, 'vet', pos[0].x - 170, 606, fTekst(24, 600), C.text, 'center'); text(ctx, 'of', pos[0].x - 85, 552, fTekst(30, 600), C.text2, 'center'); });
    // de leerling: hijgt bij inspanning
    L42(ctx, In, () => { const r = persoon(ctx, 'noor', 260, 862, 240, { outfit: 'sport', uit: Pl > 0.5 ? 'neutraal' : 'moe', pose: 'handenHeup', kijk: 1, t }); const h = r.hoofd || { x: 260, y: 650, r: 18 };
      B42_adem(ctx, h.x + h.r * 0.35, h.y + h.r * 0.55, t, Pl > 0.5 ? 0.6 : 2.2, Pl > 0.5 ? 7 : 11, 1, 1); });
    // de plant: dag en nacht
    L42(ctx, Pl, () => { const D = Math.sin(t * 1.8) > 0 ? 1 : 0; // een tak van de boom door het raam (de boom zelf is ± 12 m)
      ctx.save(); roundRect(ctx, 1530, 640, 330, 220, 10); ctx.fillStyle = D ? '#7FA8D8' : '#101A2E'; ctx.fill(); ctx.clip();
      ctx.strokeStyle = B42.stam; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1880, 700); ctx.quadraticCurveTo(1720, 760, 1560, 830); ctx.stroke();
      [[1820, 715, -0.6], [1760, 745, 0.5], [1700, 770, -0.9], [1640, 795, 0.4], [1600, 812, -0.4]].forEach(([x, y, r], i) => B42_blad(ctx, x, y + (i % 2 ? 28 : -28), 70, r + Math.sin(t + i) * 0.04, 1));
      B42_zon(ctx, 1580, 690, 22, D, t); B42_maan(ctx, 1580, 690, 22, 1 - D); ctx.restore(); roundRect(ctx, 1530, 640, 330, 220, 10); ctx.strokeStyle = '#D8E0EA'; ctx.lineWidth = 5; ctx.stroke(); }); },

  // ---------- Raadsel ----------
  s16(ctx, t, q) { bg(ctx, 'schema');
    roundRect(ctx, 760, 70, 400, 90, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'Raadsel', 960, 132, fTitel(52), C.text, 'center');
    const Af = 1; L42(ctx, Af, () => metaText(ctx, 'IEMAND RAAKT 10 KG VET KWIJT', 960, 270, C.text2, 'center', 28));
    const r = lerp(150, 100, ramp(t, q.at('kwijt'), 14)); B42_vet(ctx, 960, 520, r * 0.85, 1);
    vraagteken(ctx, 1320, 600, q.on('Hoe', 1, 0.5), 200); },
});

// Micro-vlak (afgeronde rechthoek); Micro alleen binnen het vlak, Schema eromheen (naar zoomVak uit 2.1).
function zoomVak42(ctx, x, y, h2, w, a, fn) { if (a <= 0.01) return; const w2 = w / 2; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w2, y - h2, 2 * w2, 2 * h2, 22); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.save(); roundRect(ctx, x - w2, y - h2, 2 * w2, 2 * h2, 22); ctx.clip(); fn(); ctx.restore();
  roundRect(ctx, x - w2, y - h2, 2 * w2, 2 * h2, 22); ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
// longen als icoon (samenvatting)
function B42_longIcoon(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#E6D3C3'; roundRect(ctx, x - 7, y - 95, 14, 70, 6); ctx.fill();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 14, y - 40); ctx.bezierCurveTo(x + s * 70, y - 80, x + s * 100, y + 10, x + s * 90, y + 80); ctx.bezierCurveTo(x + s * 60, y + 95, x + s * 22, y + 80, x + s * 16, y + 50); ctx.closePath(); shape(ctx, '#E8A2A8', '#C9787F', 2); }
  ctx.restore(); }
