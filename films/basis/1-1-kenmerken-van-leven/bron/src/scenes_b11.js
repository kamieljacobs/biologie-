// Basis biologie 1.1 Kenmerken van leven — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema als basis; Micro alleen in zoomcirkels (bladcellen, cellen in het zaadje, dierlijke cellen).
// Cast: de leerling = Noor (outfit standaard 'school'), de docent = Visser (outfit 'practicum'), zonder naam.
// Schaal: elk voorwerp in een eigen kader met maatstreep (zie storyboard.md); personen en kleine voorwerpen via een zoomcirkel.

const B11L = {
  PF: { x: 110, y: 96, w: 520, h: 480 }, GF: { x: 1290, y: 96, w: 520, h: 480 }, // H1: kader plant, kader grutto
  BORD1: { x: 120, y: 612, w: 1680, h: 250 },                                       // H1: zes vakjes op één rij
  OA: { x: 90, y: 90, w: 800, h: 590 },                                              // H2: keuringsplek
  BORD2: { x: 950, y: 84, w: 900, h: 400 }, BAK: { x: 950, y: 520, w: 900, h: 330 }  // H2: beslisbord + drie bakken
};
const B11_plantVoet = () => [B11L.PF.x + B11L.PF.w * 0.5, B11L.PF.y + B11L.PF.h - 70];
const B11_gruttoVoet = () => [B11L.GF.x + B11L.GF.w * 0.62, B11L.GF.y + B11L.GF.h - 60];

function B11_kaders1(ctx, a = 1) { const P = B11L.PF, G = B11L.GF;
  b11_kader(ctx, P.x, P.y, P.w, P.h, '2 cm', 100, a, 'TUINKERS'); b11_kader(ctx, G.x, G.y, G.w, G.h, '10 cm', 95, a, 'GRUTTO'); }
function B11_grond(ctx, x0, x1, y, a = 1) { b11_laag(ctx, a, () => { ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }); }
// H1-bord: lit[i] = 0..1
function B11_bord1(ctx, lit, a = 1, knip = []) { const B = B11L.BORD1; return b11_bord(ctx, B.x, B.y, B.w, B.h, lit.map((v, i) => ({ aan: v, knip: knip[i] || 0 })), { cols: 6, a }); }
// H2-bord en bakken
function B11_bord2(ctx, st, a = 1) { const B = B11L.BORD2; return b11_bord(ctx, B.x, B.y, B.w, B.h, st, { cols: 3, a }); }
function B11_bakken(ctx, inhoud, a = 1, hl = -1) { const B = B11L.BAK; return b11_bakken(ctx, B.x, B.y, B.w, B.h, inhoud, a, hl); }
function B11_vol(o = {}) { return Array.from({ length: 6 }, (_, i) => Object.assign({ aan: 1 }, (o[i] || {}))); }
function B11_knip(t, t0, t1) { return t >= t0 && t <= t1 + 0.6 ? 0.5 + 0.5 * Math.sin((t - t0) * 9) : 0; }
function B11_sokkel(ctx, a = 1) { const O = B11L.OA; b11_laag(ctx, a, () => {
  ctx.beginPath(); ctx.moveTo(O.x + O.w * 0.5 - 90, O.y + 6); ctx.lineTo(O.x + 110, O.y + O.h - 70); ctx.lineTo(O.x + O.w - 110, O.y + O.h - 70); ctx.lineTo(O.x + O.w * 0.5 + 90, O.y + 6); ctx.closePath(); ctx.fillStyle = rgba(C.goud, 0.05); ctx.fill();
  roundRect(ctx, O.x + 90, O.y + O.h - 72, O.w - 180, 34, 10); shape(ctx, '#33415C', C.line, 1.5); }); }
const B11_SOK = () => B11L.OA.y + B11L.OA.h - 72; // bovenkant sokkel
function B11_zon(ctx, x, y, r, a = 1, t = 0) { zon(ctx, x, y, r, a, t); }

Object.assign(SCENES, {
  title(ctx, t) { const cx = 1680, cy = 470; b11_plant(ctx, cx, cy + 190, 340, { blad: 4, wortel: 0.6, buig: 0.1 * Math.sin(t * 0.6) });
    for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + i * Math.PI / 3; b11_picto(ctx, i, cx + Math.cos(an) * 180, cy + Math.sin(an) * 290, 48, ramp(t, 0.8 + i * 0.15, 0.4)); } },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema');
    const kast = 1 - q.on('Op', 1, 0.6) * 0.55; b11_kast(ctx, 150, 140, 380, 430, 1, 1);
    // het zakje: eerst achter in de kast, dan op het aanrecht
    const mv = q.on('Op', 1, 0.9); b11_zakje(ctx, lerp(300, 1220, mv), lerp(510 - 40, 612, mv), lerp(70, 90, mv), 1, lerp(-0.2, 0.08, mv));
    persoon(ctx, 'noor', 860, 880, 560, { uit: t < q.at('Leefde') ? 'neutraal' : 'verbaasd', pose: t > q.at('watje') - 0.3 ? 'wijs' : 'staan', kijk: 1, t, a: ramp(t, 0, 0.3) });
    roundRect(ctx, -10, 690, 1940, 200, 0); shape(ctx, '#2C3A52', '#4A5A74', 2); ctx.fillStyle = '#4A5A74'; ctx.fillRect(-10, 690, 1940, 12); // aanrecht
    const sch = q.on('watje', 1, 0.5), kiem = q.on('drie', 1, 1.6); b11_schotel(ctx, 1040, 688, 220, kiem, sch);
    // zoomcirkel: één zaadje van 2–3 mm, vergroot
    zoomCircle(ctx, 1520, 330, 210, 1040, 672, '', q.on('kiemt', 1, 0.5), () => { bg(ctx, 'schema'); ctx.fillStyle = '#EFEFEA'; ctx.fillRect(1300, 380, 440, 200); for (let k = 0; k < 40; k++) circ(ctx, 1300 + hash(k) * 440, 380 + hash(k + 40) * 200, 18, rgba('#FFFFFF', 0.6));
      b11_zaadje(ctx, 1500, 360, 110, kiem, -0.25, kiem);
      if (kiem > 0.3) b11_laag(ctx, (kiem - 0.3) / 0.7, () => { b11_zaadlob(ctx, 1460, 300 - 40 * kiem, 46, Math.PI + 0.5); b11_zaadlob(ctx, 1460, 300 - 40 * kiem, 46, -0.5); ctx.strokeStyle = B11.stengel; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1470, 350); ctx.lineTo(1460, 300 - 40 * kiem); ctx.stroke(); });
      ctx.strokeStyle = C.grain; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1440, 500); ctx.lineTo(1484, 500); ctx.stroke(); metaText(ctx, '1 mm', 1462, 484, '#5A4A30', 'center', 18); });
    b11_laag(ctx, q.on('drie', 1, 0.4), () => metaText(ctx, 'DRIE DAGEN LATER', 1520, 625, C.goud, 'center', 28));
    b11_laag(ctx, q.on('Leefde', 1, 0.5), () => { roundRect(ctx, 680, 70, 560, 150, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, 'RAADSEL VAN HET ZAADJE', 710, 112, C.goud, 'left', 22); text(ctx, 'Leefde dit zaadje al?', 710, 180, fTitel(46), C.text, 'left'); });
    b11_laag(ctx, kast * 0, () => {}); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); B11_kaders1(ctx, ramp(t, 0, 0.5)); const [px, py] = B11_plantVoet(), [gx, gy] = B11_gruttoVoet();
    b11_plant(ctx, px, py, 300, { blad: 3, wortel: 0.3, a: ramp(t, 0.1, 0.5) }); b11_grutto(ctx, gx, gy, 180, { t, a: ramp(t, 0.2, 0.5), kop: 0.3 * Math.sin(t * 0.8) });
    B11_bord1(ctx, [0, 0, 0, 0, 0, 0], ramp(t, 0.3, 0.6)); // het lege beslisbord staat er al; de pictogrammen komen in s04
    vraagteken(ctx, 960, 330, ramp(t, 0.3, 0.4) * (1 - q.on('organisme', 2, 0.4)), 150);
    const O = q.on('organisme', 2, 0.5);
    b11_laag(ctx, O, () => { roundRect(ctx, 760, 120, 400, 120, 16); shape(ctx, C.bgSchema, C.groen, 2); text(ctx, 'organisme', 960, 178, fTekst(40, 700), C.text, 'center'); metaText(ctx, 'een levend wezen', 960, 216, C.grain, 'center', 22); });
    [['plant', 'plant', 750], ['dier', 'dier', 885], ['schimmel', 'schimmel', 1035], ['bacterie', 'bacterie', 1170]].forEach(([w, lab, x], i) => { const a = q.on(w, 1, 0.4); if (a <= 0) return; const y = 400;
      b11_laag(ctx, a, () => { if (i === 0) b11_plant(ctx, x, y + 50, 120, { blad: 2 }); else if (i === 1) b11_grutto(ctx, x + 10, y + 56, 52, { t }); else if (i === 2) b11_paddenstoel(ctx, x, y + 50, 110);
        else { zoomCircle(ctx, x, y, 62, x, y, '', 1, () => { bg(ctx, 'micro'); bacterieCel(ctx, x, y, 86, 34, { t }); }); }
        metaText(ctx, lab, x, y + 104, C.grain, 'center', 20); }); }); },

  s04(ctx, t, q) { bg(ctx, 'schema'); B11_kaders1(ctx); const [px, py] = B11_plantVoet(), [gx, gy] = B11_gruttoVoet();
    const pl = b11_plant(ctx, px, py, 300, { blad: 3, wortel: 0.3 }); b11_grutto(ctx, gx, gy, 180, { t });
    const Pi = q.on('zes', 1, 0.6); B11_bord1(ctx, [q.on('Eén', 1, 0.4), 0.0, 0, 0, 0, 0].map((v, i) => i ? 0 : v));
    // de zes pictogrammen verschijnen even als overzicht in het midden (pas nu, niet in s03), daarna de zoom
    const Z = q.on('cellen', 1, 0.6), tt = t;
    b11_laag(ctx, Pi * (1 - q.on('Eén', 1, 0.4)), () => { for (let i = 0; i < 6; i++) b11_picto(ctx, i, 770 + (i % 3) * 190, 240 + Math.floor(i / 3) * 180, 54, ramp(t, q.at('zes') + i * 0.1, 0.3)); });
    zoomCircle(ctx, 860, 330, 165, pl.blad[0] + 20, pl.blad[1], 'VERGROOT', Z, () => { bg(ctx, 'micro'); b11_bladCellen(ctx, 860, 330, 270, tt, 1);
      ctx.strokeStyle = C.grain; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(817, 440); ctx.lineTo(901, 440); ctx.stroke(); metaText(ctx, '50 µm', 859, 428, C.grain, 'center', 18); });
    naamBij(ctx, 'cellen', Z > 0 && q.on('bouwsteentjes', 1, 0.4) > 0.5 ? 'heel kleine bouwsteentjes' : '', 860, 128, Z, 'center');
    const Z2 = q.on('Alles', 1, 0.6);
    zoomCircle(ctx, 1140, 470, 100, gx + 10, gy - 200, '', Z2, () => { bg(ctx, 'micro'); [[-45, -35], [40, -28], [0, 40], [-62, 52], [70, 52]].forEach(([dx, dy], k) => dierlijkeCel(ctx, 1140 + dx, 470 + dy, 42, 35, { t: tt + k, toonMito: false, seed: k + 2 })); }); },

  s05(ctx, t, q) { bg(ctx, 'schema'); B11_kaders1(ctx); const [px, py] = B11_plantVoet(), [gx, gy] = B11_gruttoVoet();
    const te = q.at('eet'), pik = clamp((t - te + 0.2) / 0.25, 0, 1) * (1 - clamp((t - te - 0.45) / 0.25, 0, 1)), op = t > te + 0.2;
    b11_plant(ctx, px, py, 300, { blad: 3, wortel: 0.3 });
    const Ad = q.on('ademt', 1, 0.3) * (1 - q.on('poept', 1, 0.3)), borst = Ad * (0.5 + 0.5 * Math.sin((t - q.at('ademt')) * 7));
    const gr = b11_grutto(ctx, gx, gy, 180, { t, pose: pik > 0.5 ? 'pik' : 'staan', borst });
    // worm ligt voor de snavel op de grond; bij 'eet' pikt de grutto hem op (daarna weg)
    if (!op) b11_worm(ctx, gx - 205, gy - 4, 44, 1, t);
    else if (pik > 0.05) b11_worm(ctx, gr.snavel[0] - 20, Math.min(gy - 4, gr.snavel[1] + 6), 36, pik, t);
    B11_bord1(ctx, [1, q.on('stofwisseling', 1, 0.4), 0, 0, 0, 0]);
    // klein schema: stoffen erin (oker) en afvalstoffen eruit (grijs)
    const In = q.on('neemt', 1, 0.5), Om = q.on('zet', 1, 0.5), Af = q.on('afvalstoffen', 1, 0.5), cx = 960, cy = 320;
    b11_laag(ctx, In, () => { circ(ctx, cx, cy, 62, rgba(C.oker, 0.08), rgba(C.oker, 0.7), 3); });
    for (let i = 0; i < 3; i++) { const u = (t * 0.4 + i / 3) % 1; circ(ctx, lerp(760, cx - 50, u), cy - 30 + i * 30, 8, rgba(C.oker, In * (1 - u * 0.4))); }
    if (Om > 0) { ctx.save(); ctx.globalAlpha *= Om; ctx.strokeStyle = C.oker; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, 34, t * 2, t * 2 + 4.6); ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 3; i++) { const u = (t * 0.4 + i / 3) % 1; circ(ctx, lerp(cx + 50, 1160, u), cy - 26 + i * 26, 7, rgba(C.text2, Af * (1 - u))); }
    b11_laag(ctx, In, () => metaText(ctx, 'STOFFEN ERIN', 830, 430, C.oker, 'center', 20)); b11_laag(ctx, Af, () => metaText(ctx, 'AFVALSTOFFEN ERUIT', 1080, 470, C.text2, 'center', 20));
    // ademen: borst zet uit, klein luchtpijltje naar de snavelbasis
    if (Ad > 0) { const k = gr.kop; pijl(ctx, k[0] - 70, k[1] + 30, k[0] - 22, k[1] + 12, C.teal, Ad * (0.4 + 0.6 * Math.max(0, Math.sin((t - q.at('ademt')) * 7))), 3, 10); }
    // poepen: een klein poepje valt onder de staart naar de grond
    const tp = q.at('poept'), Po = clamp((t - tp) / 0.6, 0, 1); if (t > tp) { const y = lerp(gr.staart[1] + 8, gy - 6, ease(Po)); ctx.beginPath(); ctx.ellipse(gr.staart[0] + 4, y, 7, 5, 0, 0, 6.283); ctx.fillStyle = '#EDE6D6'; ctx.fill(); circ(ctx, gr.staart[0] + 6, y - 1, 3, '#6A5A44'); }
    for (let i = 0; i < 3; i++) { const u = (t * 0.35 + i / 3) % 1; circ(ctx, px + 2, lerp(py + 100, py - 120, u), 6, rgba(C.teal, In * 0.9)); } },

  s06(ctx, t, q) { bg(ctx, 'schema'); B11_kaders1(ctx); const [px, py] = B11_plantVoet(), [gx, gy] = B11_gruttoVoet();
    const G = q.on('groei', 1, 3.5), V = q.on('Vier', 1, 0.5), N = q.on('nakomelingen', 1, 0.6);
    b11_plant(ctx, px - N * 90, py, lerp(120, 300, G), { blad: Math.round(lerp(0, 3, G)), wortel: 0.3, zaden: q.on('voortplanting', 1, 0.6) });
    if (N > 0) [[px + 70, 110], [px + 160, 90]].forEach(([x, h]) => b11_plant(ctx, x, py, h, { blad: 1, a: N }));
    b11_grutto(ctx, gx + N * 50, gy, 180, { t });
    // gruttokuikens: ± 9 cm op de schaal van het kader (10 cm = 95 px)
    if (N > 0) [[gx - 150, 88], [gx - 245, 82]].forEach(([x, s], k) => b11_kuiken(ctx, x, gy, s, { a: ramp(t, q.at('nakomelingen') + k * 0.25, 0.4) }));
    B11_bord1(ctx, [1, 1, q.on('groei', 1, 0.4), V, 0, 0]);
    const R = 1 - V; b11_laag(ctx, R, () => { const y = 430; b11_ei(ctx, 730, y - 40, 50, ramp(t, 0.2, 0.4), q.on('kuiken', 1, 0.5));
      b11_laag(ctx, q.on('kuiken', 1, 0.4), () => { pijl(ctx, 770, y - 40, 820, y - 40, C.groen, 1, 3, 10); b11_kuiken(ctx, 890, y, 74, { a: 1 }); });
      b11_laag(ctx, q.on('groter', 1, 0.4), () => { pijl(ctx, 960, y - 40, 1010, y - 40, C.groen, 1, 3, 10); b11_grutto(ctx, 1140, y + 6, 92 + 30 * q.on('vliegen', 1, 0.6), { t, pose: q.on('vliegen', 1, 0.3) > 0.5 ? 'vlieg' : 'staan' }); });
      metaText(ctx, 'GROEI EN ONTWIKKELING', 960, 210, C.groen, 'center', 22); });
    b11_laag(ctx, N, () => naamBij(ctx, 'nakomelingen', 'lijken op de ouders', 960, 330, 1, 'center')); },

  s07(ctx, t, q) { bg(ctx, 'schema'); B11_kaders1(ctx); const [px, py] = B11_plantVoet(), [gx, gy] = B11_gruttoVoet();
    const Li = q.on('licht', 1, 0.5), Ho = q.on('hond', 1, 0.4), Sc = q.on('schrikt', 1, 0.2) * (1 - q.on('Zes', 1, 0.4)), Be = q.on('beweging', 1, 0.4);
    b11_laag(ctx, Li, () => B11_zon(ctx, B11L.PF.x + 420, B11L.PF.y + 170, 30, 1, t));
    b11_plant(ctx, px, py, 300, { blad: 3, wortel: 0.3, buig: 0.35 * q.on('licht', 1, 3) });
    b11_laag(ctx, Ho * (1 - Be), () => { b11_kader(ctx, 760, 260, 300, 240, '', 0, 1, 'HOND'); b11_hond(ctx, 880, 470, 120, { blaf: 0.5 + 0.5 * Math.sin(t * 14) }); b11_geluid(ctx, 1080, 380, 70, t, 1); });
    // beweging, in drie stukken: lopen (een paar stappen), kort opvliegen en landen, kop draaien
    const tB = q.at('beweging'), tL = tB + 0.2, tV = tL + 1.4, tK = Math.max(tV + 1.3, q.at('draait'));
    const lp = clamp((t - tL) / 1.3, 0, 1), vu = clamp((t - tV) / 1.2, 0, 1), vl = Math.sin(vu * Math.PI), dr = clamp((t - tK) / 0.4, 0, 1);
    const x = gx + 40 - lp * 90, y = gy - vl * 45;
    ctx.save(); roundRect(ctx, B11L.GF.x, B11L.GF.y + 56, B11L.GF.w, B11L.GF.h - 56, 18); ctx.clip(); // vliegen blijft binnen het kader, onder titel en maatstreep
    b11_grutto(ctx, x, y, 180, { t, pose: vu > 0.05 && vu < 0.95 ? 'vlieg' : (Sc > 0.5 ? 'schrik' : 'staan'), stap: lp < 1 && lp > 0 ? lp * 3 : 0, kop: dr * Math.sin((t - tK) * 3.5) }); ctx.restore();
    b11_laag(ctx, Sc, () => text(ctx, '!', gx + 70, gy - 300, fTitel(70), C.paars, 'center'));
    B11_bord1(ctx, [1, 1, 1, 1, q.on('prikkels', 1, 0.4), Be]);
    b11_laag(ctx, q.on('prikkels', 1, 0.5) * (1 - Ho), () => naamBij(ctx, 'prikkel', 'licht, geluid, aanraking', 960, 300, 1, 'center'));
    // vinkjes bij wat de grutto doet, op 'vliegt', 'loopt' en 'kop'
    [['vliegt', 'VLIEGT'], ['loopt', 'LOOPT'], ['kop', 'DRAAIT ZIJN KOP']].forEach(([w, lab], k) => { const a = q.on(w, 1, 0.3); if (a <= 0) return; b11_laag(ctx, a, () => { const yy = 220 + k * 56;
      roundRect(ctx, 980, yy - 34, 295, 46, 12); shape(ctx, rgba(C.fill, 0.7), rgba(C.er, 0.6), 1.5); vink_(ctx, 1008, yy - 12, 11, 1, C.groen); metaText(ctx, lab, 1034, yy - 3, C.er, 'left', 20); }); }); },

  // ---------- H2 ----------
  s08(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '2 cm', 95, 1, 'PLANTJE'); B11_sokkel(ctx);
    const L = q.on('leeft', 1, 0.6), Li = q.on('draait', 1, 0.5), Z = q.on('cellen', 1, 0.5) * (1 - q.on('voedsel', 1, 0.4));
    b11_laag(ctx, Li, () => B11_zon(ctx, O.x + 120, O.y + 120, 34, 1, t));
    const pl = b11_plant(ctx, O.x + O.w * 0.55, B11_SOK(), 380, { blad: 4, wortel: 0, a: 1 - L, buig: -0.55 * ramp(t, q.at('draait') + 0.2, 2.2), zaden: q.on('zaadjes', 1, 0.6), bloem: q.on('groeit', 1, 0.6) });
    zoomCircle(ctx, O.x + 600, O.y + 170, 110, pl.blad ? pl.blad[0] : 0, pl.blad ? pl.blad[1] : 0, '', Z, () => { bg(ctx, 'micro'); b11_bladCellen(ctx, O.x + 600, O.y + 170, 200, t, 1); });
    // water naar de wortel/stengel bij 'voedsel'
    const Vo = q.on('voedsel', 1, 0.4) * (1 - q.on('groeit', 1, 0.4)); for (let i = 0; i < 3; i++) { const u = (t * 0.4 + i / 3) % 1; circ(ctx, O.x + O.w * 0.55, lerp(B11_SOK(), B11_SOK() - 200, u), 7, rgba(C.oker, Vo)); }
    b11_laag(ctx, q.on('zaadjes', 1, 0.5) * (1 - q.on('draait', 1, 0.5)), () => naamBij(ctx, 'peultje met zaadjes', '', O.x + 220, O.y + 160, 1, 'center'));
    const kn = B11_knip(t, q.at('Beslis'), q.at('zelf'));
    const st = B11_vol({ 0: { oordeel: t > q.at('cellen') ? 'vink' : null, oa: q.on('cellen', 1, 0.3) }, 1: { oordeel: t > q.at('voedsel') ? 'vink' : null, oa: q.on('voedsel', 1, 0.3) }, 2: { oordeel: t > q.at('groeit') ? 'vink' : null, oa: q.on('groeit', 1, 0.3) },
      3: { oordeel: t > q.at('zaadjes') ? 'vink' : null, oa: q.on('zaadjes', 1, 0.3) }, 4: { oordeel: t > q.at('licht') ? 'vink' : null, oa: q.on('licht', 1, 0.3) }, 5: { oordeel: t > q.at('beweging') ? 'vink' : null, oa: q.on('beweging', 1, 0.3) } }); // prikkel vinkt op 'licht', beweging op 'beweging'
    st.forEach(s => s.knip = kn); B11_bord2(ctx, st);
    B11_bakken(ctx, [[['plant', L]], [], []], 1, L > 0 && L < 1 ? 0 : -1);
    b11_laag(ctx, q.on('Alle', 1, 0.4) * (1 - L), () => metaText(ctx, 'ALLE ZES', O.x + O.w / 2, O.y + 60, C.groen, 'center', 26)); },

  s09(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '10 cm', 86, 1, 'ROBOTSTOFZUIGER'); B11_sokkel(ctx);
    // muur rechts op de keuringsplek
    roundRect(ctx, O.x + O.w - 150, O.y + 150, 26, B11_SOK() - O.y - 150, 4); shape(ctx, '#3A4A66', C.line, 1.5);
    const tm = q.at('muur'), u = clamp((t - 0.5) / Math.max(0.5, tm - 0.5), 0, 1), terug = clamp((t - tm - 0.6) / 2.5, 0, 1);
    const xr = lerp(O.x + 200, O.x + O.w - 300, ease(u)) - terug * 250, rot = t < tm + 0.2 ? 0 : Math.min(Math.PI, (t - tm - 0.2) * 3);
    b11_robot(ctx, xr, B11_SOK() - 22, 150, rot, 1, t > tm - 0.2 && t < tm + 0.6 ? 1 : 0);
    if (t > tm - 0.15 && t < tm + 0.5) b11_laag(ctx, 1, () => text(ctx, 'bots', O.x + O.w - 210, B11_SOK() - 120, fTekst(26, 700), C.koraal, 'center'));
    const H = q.on('Hoeveel', 1, 0.4), kn = B11_knip(t, q.at('Hoeveel'), q.at('je?') + 2);
    const st = B11_vol(); st.forEach(s => s.knip = kn); B11_bord2(ctx, st); vraagteken(ctx, O.x + O.w / 2, O.y + 260, H, 140);
    B11_bakken(ctx, [[['plant', 1]], [], []]);
    b11_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', O.x + O.w / 2, O.y + O.h + 60, C.goud, 'center', 28)); },

  s11(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '10 cm', 86, 1, 'ROBOTSTOFZUIGER'); B11_sokkel(ctx);
    regel(ctx, 'antwoord b: twee van de zes', O.x + 30, O.y + 100, ramp(t, 0.1, 0.4), C.groen, 34, 'left', 700);
    const L = q.on('leeft', 1, 0.6); b11_robot(ctx, O.x + O.w / 2 + 40 * Math.sin(t * 0.8), B11_SOK() - 22, 150, t * 0.4, 1 - L);
    const o = (w, n = 1) => ({ oordeel: t > q.at(w, n) ? 'kruis' : null, oa: q.on(w, n, 0.3) });
    const st = B11_vol({ 0: o('cellen'), 1: o('robotjes'), 2: o('groeit'), 3: o('robotjes'), 4: { oordeel: t > q.at('reageert') ? 'half' : null, oa: q.on('reageert', 1, 0.3) }, 5: { oordeel: t > q.at('beweegt') ? 'half' : null, oa: q.on('beweegt', 1, 0.3) } });
    B11_bord2(ctx, st); B11_bakken(ctx, [[['plant', 1]], [], [['robot', L]]], 1, L > 0 && L < 1 ? 2 : -1); },

  s12(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '50 cm', 135, 1, 'DE DOCENT MET EEN GLAS');
    // docent (± 1,70 m) naast een labtafel (± 90 cm): op dezelfde schaal (1 cm ≈ 2,7 px); het glas (± 10 cm) via een zoomcirkel
    const voet = O.y + O.h - 40, tafX = O.x + 330, tafY = voet - 245; persoon(ctx, 'visser', O.x + 170, voet, 470, { outfit: 'practicum', pose: t > q.at('zet') ? 'wijs' : 'staan', uit: 'blij', kijk: 1, t });
    roundRect(ctx, tafX, tafY, 200, 14, 4); shape(ctx, '#5A6478', C.line, 1.5); [tafX + 12, tafX + 176].forEach(x => { ctx.fillStyle = '#5A6478'; ctx.fillRect(x, tafY + 14, 12, 231); });
    const G = q.on('glas', 1, 0.4), Kr = q.on('groeit', 1, 2.5) * 0.6 + q.on('groter', 1, 1.2) * 0.4, gx = tafX + 110;
    b11_glas(ctx, gx, tafY, 27, Kr, G);
    zoomCircle(ctx, O.x + 620, O.y + 230, 150, gx, tafY - 14, 'GLAS · VERGROOT', G, () => { bg(ctx, 'schema'); b11_glas(ctx, O.x + 620, O.y + 340, 200, Kr); });
    const L = q.on('heeft', 1, 0.6), kn = B11_knip(t, q.at('Beslis'), q.at('zelf'));
    const kr = { oordeel: t > q.at('niets') ? 'kruis' : null, oa: q.on('niets', 1, 0.3) };
    const st = B11_vol({ 0: kr, 1: kr, 2: { oordeel: t > q.at('groter') ? 'half' : null, oa: q.on('groter', 1, 0.3), knip: q.on('kenmerk', 1, 0.3) * (1 - q.on('Iets', 1, 0.3)) }, 3: kr, 4: kr, 5: kr });
    st.forEach((s, i) => { if (i !== 2) s.knip = kn; else s.knip = Math.max(s.knip || 0, kn); }); B11_bord2(ctx, st);
    B11_bakken(ctx, [[['plant', 1]], [], [['robot', 1], ['kristal', L]]], 1, L > 0 && L < 1 ? 2 : -1);
    b11_laag(ctx, q.on('Iets', 1, 0.5), () => { roundRect(ctx, O.x + 420, O.y + 430, 360, 70, 14); shape(ctx, rgba(C.bgSchema, 0.95), C.groen, 2); text(ctx, 'alle kenmerken nodig', O.x + 600, O.y + 476, fTekst(30, 700), C.groen, 'center'); }); },

  s13(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '1 mm', 100, 1, 'DROOG ZAADJE · VERGROOT'); B11_sokkel(ctx);
    const zx = O.x + 290, zy = B11_SOK() - 70; b11_zaadje(ctx, zx, zy, 250, 0, -0.1, 0);
    zoomCircle(ctx, O.x + 590, O.y + 260, 140, zx + 30, zy - 10, '', ramp(t, 0.3, 0.5), () => { bg(ctx, 'micro'); b11_bladCellen(ctx, O.x + 590, O.y + 260, 220, t * 0.15, 0.4); });
    const kn = B11_knip(t, q.at('Wat'), q.at('je?') + 2), st = B11_vol(); st.forEach(s => s.knip = kn); B11_bord2(ctx, st);
    vraagteken(ctx, zx, zy - 190, q.on('Wat', 1, 0.4), 120);
    B11_bakken(ctx, [[['plant', 1]], [], [['robot', 1], ['kristal', 1]]]);
    b11_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', O.x + O.w / 2, O.y + O.h + 60, C.goud, 'center', 28)); },

  s15(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '1 mm', 100, 1, 'ZAADJE · VERGROOT'); B11_sokkel(ctx);
    regel(ctx, 'antwoord c: levend', O.x + 30, O.y + 100, ramp(t, 0.1, 0.4), C.groen, 34, 'left', 700);
    const W = q.on('water', 1, 0.8), G = q.on('gang', 1, 2.5), L = q.on('leven', 1, 0.6) * ramp(t, q.at('leven') + 0.5, 0.6);
    const zx = O.x + 290, zy = B11_SOK() - 70; b11_zaadje(ctx, zx, zy, 250, G * 0.3, -0.1, W);
    // druppel water valt op het zaadje
    const dt = t - q.at('water') + 0.4; if (dt > 0 && dt < 0.9) { const y = lerp(O.y + 140, zy - 40, dt / 0.9); ctx.beginPath(); ctx.ellipse(zx, y, 16, 22, 0, 0, 6.283); ctx.fillStyle = rgba(C.teal, 0.8); ctx.fill(); }
    if (W > 0) { ctx.save(); ctx.globalAlpha *= W * 0.5; ctx.beginPath(); ctx.ellipse(zx, zy + 40, 170, 18, 0, 0, 6.283); ctx.fillStyle = rgba(C.teal, 0.35); ctx.fill(); ctx.restore(); }
    // cellen: eerst heel traag, met water sneller
    const sp = lerp(0.15, 1.4, W), tt = (t < q.at('water') ? t * 0.15 : q.at('water') * 0.15 + (t - q.at('water')) * sp);
    zoomCircle(ctx, O.x + 590, O.y + 250, 140, zx + 30, zy - 10, '', 1, () => { bg(ctx, 'micro'); b11_bladCellen(ctx, O.x + 590, O.y + 250, 220, tt, lerp(0.4, 1.6, W)); });
    b11_laag(ctx, q.on('langzaam', 1, 0.4) * (1 - W), () => metaText(ctx, 'HEEL LANGZAAM', O.x + 590, O.y + 430, C.grain, 'center', 22));
    b11_laag(ctx, W, () => metaText(ctx, 'MET WATER: SNELLER', O.x + 590, O.y + 430, C.teal, 'center', 22));
    const later = q.on('tegelijk', 1, 0.4), nu = q.on('ergens', 1, 0.5);
    const st = B11_vol({ 0: { oordeel: t > q.at('cellen') ? 'vink' : null, oa: q.on('cellen', 1, 0.3) }, 1: { oordeel: t > q.at('gang') ? 'vink' : null, oa: q.on('gang', 1, 0.3) } });
    [2, 3, 4, 5].forEach(i => { st[i].oordeel = nu > 0.5 ? 'vink' : (later > 0 ? 'later' : null); st[i].oa = nu > 0.5 ? nu : later; });
    B11_bord2(ctx, st); B11_bakken(ctx, [[['plant', 1], ['zaad', L]], [], [['robot', 1], ['kristal', 1]]], 1, L > 0 && L < 1 ? 0 : -1); },

  s16(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA, hw = (O.w - 20) / 2;
    const Ta = q.on('tafel', 1, 0.4), St = q.on('steen', 1, 0.4), Lf = q.on('leefde', 1, 0.8), No = q.on('nooit', 1, 0.8), Bo = q.on('boom', 1, 0.5) * (1 - q.on('steen', 1, 0.6) * 0.6);
    b11_laag(ctx, Ta, () => { b11_kader(ctx, O.x, O.y, hw, O.h, '50 cm', 110, 1, 'TAFEL'); b11_tafel(ctx, O.x + hw / 2, O.y + O.h - 90, 260, 1 - Lf * 0.7);
      // eigen kader voor de boom (± 15 m, maatstreep 5 m), daarna stam → plank → tafel
      const xi = O.x + 20, yi = O.y + 60, wi = hw - 40, hi = 280;
      b11_laag(ctx, Bo, () => { b11_kader(ctx, xi, yi, wi, hi, '5 m', 70, 1, 'BOOM'); b11_boom(ctx, xi + 95, yi + hi - 20, 210);
        naamBij(ctx, 'boom', '', xi + 150, yi + hi - 50, 1, 'left');
        const K = q.on('gemaakt', 1, 0.5); b11_laag(ctx, K, () => { b11_stam(ctx, xi + 295, yi + 110, 70); pijl(ctx, xi + 295, yi + 120, xi + 295, yi + 150, C.grain, 1, 3, 9);
          b11_plank(ctx, xi + 295, yi + 180, 80); pijl(ctx, xi + 295, yi + 188, xi + 295, yi + 300, C.grain, 1, 3, 9); }); }); });
    b11_laag(ctx, St, () => { b11_kader(ctx, O.x + hw + 20, O.y, hw, O.h, '5 cm', 90, 1, 'STEEN'); b11_steen(ctx, O.x + hw + 20 + hw / 2, O.y + O.h - 110, 90, 1 - No * 0.7); });
    B11_bord2(ctx, B11_vol(Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => [i, { dim: 1 }]))), 0.6);
    B11_bakken(ctx, [[['plant', 1], ['zaad', 1]], [['tafel', Lf]], [['robot', 1], ['kristal', 1], ['steen', No]]], 1, Lf > 0 && Lf < 1 ? 1 : (No > 0 && No < 1 ? 2 : -1)); },

  s17(ctx, t, q) { bg(ctx, 'schema'); const O = B11L.OA; b11_kader(ctx, O.x, O.y, O.w, O.h, '', 0, 1, 'JIJ'); B11_sokkel(ctx);
    persoon(ctx, 'noor', O.x + O.w / 2, B11_SOK(), 470, { uit: 'blij', kijk: 1, t });
    const A = q.on('alle', 1, 0.4), Or = q.on('organisme', 1, 0.5);
    const st = B11_vol(Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => [i, { oordeel: A > 0 ? 'vink' : null, oa: ramp(t, q.at('alle') + i * 0.1, 0.3) }]))); B11_bord2(ctx, st);
    naamBij(ctx, 'organisme', '', O.x + O.w / 2 + 230, O.y + 200, Or, 'center');
    B11_bakken(ctx, [[['plant', 1], ['zaad', 1], ['mens', Or]], [['tafel', 1]], [['robot', 1], ['kristal', 1], ['steen', 1]]]); },

  // ---------- samenvatting ----------
  s18(ctx, t, q) { bg(ctx, 'schema'); const cx = 960, cy = 540, W_ = ['cellen', 'stofwisseling', 'groeien', 'voort', 'prikkels', 'bewegen'];
    text(ctx, 'Kenmerken van leven', cx, 120, fTitel(52), C.text, 'center');
    for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + i * Math.PI / 3, x = cx + Math.cos(an) * 560, y = cy + Math.sin(an) * 230, a = q.on(W_[i], 1, 0.4);
      b11_picto(ctx, i, x, y, 70, 0.45 + 0.55 * a, { aan: a }); b11_laag(ctx, 0.45 + 0.55 * a, () => text(ctx, B11.namen[i], x, y + (Math.sin(an) > 0.2 ? 104 : (Math.sin(an) < -0.2 ? -90 : 106)), fTekst(32, 700), B11.kleur[i], 'center')); }
    const A = q.on('alle', 1, 0.5); b11_laag(ctx, A, () => { circ(ctx, cx, cy, 130, rgba(C.groen, 0.12), C.groen, 3); text(ctx, 'ALLE ZES', cx, cy + 16, fTitel(50), C.groen, 'center'); }); },

  // ---------- raadsel ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const G = q.on('groeit', 1, 1.5), Ro = q.on('rook', 1, 0.8), As = ramp(t, q.at('rook') + 0.6, 0.8), Vo = q.at('vonk');
    b11_vuur(ctx, 860, 700, 300, t, { groot: 0.55 + 0.45 * G, rook: Ro, as: As });
    // een vonk vliegt weg en maakt een nieuw vuurtje
    const u = clamp((t - Vo) / 1.0, 0, 1); if (t > Vo && u < 1) circ(ctx, lerp(900, 1300, u), 560 - Math.sin(u * Math.PI) * 160 + u * 140, 7, C.goud);
    b11_vuur(ctx, 1320, 700, 140, t + 3, { groot: q.on('vuurtje', 1, 1.4), a: q.on('vuurtje', 1, 0.4) });
    b11_laag(ctx, q.on('raadsel', 1, 0.5), () => { roundRect(ctx, 1240, 110, 560, 140, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, 'RAADSEL', 1280, 156, C.goud, 'left', 24); b11_laag(ctx, q.on('Vuur', 1, 0.5), () => text(ctx, 'Waarom leeft vuur niet?', 1280, 220, fTitel(42), C.text, 'left')); }); }
});
