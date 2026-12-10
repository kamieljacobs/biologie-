// Basis biologie 7.2 · Voedselketens, -webben en kringlopen — scènes per alinea (v1.0, 11 dec 2026).
// Look: Macro voor de poel (cold open s01, klas s03, staccato s04, de docent met de bak s11–q12, slot s17), Schema voor keten, web en
// kringloop; Micro alleen in zoomcirkels (algen in s04/s05, schimmeldraden en bacteriën op het blad in s13–s14), zonder korrel.
// Cast: de leerling (noor, outfit winter), klasgenoten (sam, lotte), de docent (visser); geen namen in beeld.
// Kleurtaal: producent groen, consument koraal, reducent oker (rand van de webknoop), voedselpijl goud van gegeten naar eter,
// koolstofdioxide grijze stipjes, mineralen lichte ruitjes, licht teal (zonIcoon), warmte koraal golfjes.
// Echte maten: poel ± 10 m, leerling 1,65 m, kikkervisje ± 3 cm, waterkever ± 3,5 cm, reiger ± 90 cm, eikenblad ± 10 cm,
// netje ± 20 cm, waterpissebed ± 1 cm, alg 5–50 µm, bacterie 1–2 µm. Webknopen zijn Schema ('niet op schaal').

const B72W = { // vaste plekken van het web (s07–s10, s17)
  alg: [260, 620], kv: [640, 620], kever: [1040, 620], reiger: [1440, 620], mug: [840, 330], vis: [1240, 330], kikker: [1720, 360] };
const B72R = 95; // straal webknoop
function b72_web(ctx, t, o = {}) {
  const { extra = 1, rij = 1, pijl1 = 1, pijlen = 1, kruisKv = 0, algen = 3, licht1 = 0, dik = 0 } = o, P = B72W, r = B72R;
  // de keten (rij)
  const ket = [['alg', 'kv'], ['kv', 'kever'], ['kever', 'reiger']];
  ket.forEach(([v, n], i) => { const u = i === 0 ? pijl1 : pijlen; if (u > 0) voedselPijl(ctx, P[v], P[n], { marge: [r + 8, r + 12], u, lw: i === 0 && licht1 ? 5 + 3 * licht1 : 5 }); });
  // extra pijlen van het web
  if (extra > 0) {
    voedselPijl(ctx, P.alg, P.mug, { marge: [r + 8, r + 12], u: clamp(extra * 3, 0, 1), krom: 30 });
    voedselPijl(ctx, P.mug, P.kever, { marge: [r + 8, r + 12], u: clamp(extra * 3, 0, 1), lw: 5 + 4 * dik });
    voedselPijl(ctx, P.vis, P.reiger, { marge: [r + 8, r + 12], u: clamp(extra * 3 - 1, 0, 1) });
    voedselPijl(ctx, P.kikker, P.reiger, { marge: [r + 8, r + 12], u: clamp(extra * 3 - 2, 0, 1) });
  }
  b72_algKnoop(ctx, P.alg[0], P.alg[1], r, algen, { a: rij, t });
  b72_knoop(ctx, P.kv[0], P.kv[1], r, 'kikkervisje', 'consument', { a: rij, t });
  b72_knoop(ctx, P.kever[0], P.kever[1], r, 'waterkever', 'consument', { a: rij, t });
  b72_knoop(ctx, P.reiger[0], P.reiger[1], r, 'reiger', 'consument', { a: rij, t });
  if (extra > 0) { const e = ease(clamp(extra * 1.5, 0, 1));
    b72_knoop(ctx, P.mug[0], P.mug[1], r, 'muggenlarve', 'consument', { a: e, t });
    b72_knoop(ctx, P.vis[0], P.vis[1], r, 'vis', 'consument', { a: e, t });
    b72_knoop(ctx, P.kikker[0], P.kikker[1], r, 'kikker', 'consument', { a: e, t }); }
  if (kruisKv > 0) _b7kruis(ctx, P.kv[0], P.kv[1], r * 0.62, kruisKv);
}
function b72_webNamen(ctx, a = 1) { const P = B72W, r = B72R;
  naamBij(ctx, 'algen', '', P.alg[0], P.alg[1] + r + 46, a, 'center'); naamBij(ctx, 'kikkervisje', '', P.kv[0], P.kv[1] + r + 46, a, 'center');
  naamBij(ctx, 'waterkever', '', P.kever[0], P.kever[1] + r + 46, a, 'center'); naamBij(ctx, 'reiger', '', P.reiger[0], P.reiger[1] + r + 46, a, 'center'); }
function b72_webNamen2(ctx, a = 1) { const P = B72W, r = B72R;
  naamBij(ctx, 'muggenlarve', '', P.mug[0], P.mug[1] - r - 22, a, 'center'); naamBij(ctx, 'vis', '', P.vis[0], P.vis[1] - r - 22, a, 'center');
  naamBij(ctx, 'kikker', '', P.kikker[0], P.kikker[1] - r - 22, a, 'center'); }

// Macro-poel van dichtbij (schuin), seizoen herfst → lente; personen op de voorgrond: 1,65 m = 520 px (1 m ≈ 315 px)
function b72_oever(ctx, seizoen, t, blad = 0) { bg(ctx, 'macro');
  return poel(ctx, -120, 150, 2160, 720, { seizoen, blad, kroos: seizoen === 'herfst' ? 0.15 : 0.3, t }); }

Object.assign(SCENES, {
  // titel: de keten van de poel op het Schema (rechts), knopen 'niet op schaal'
  title(ctx, t) { bg(ctx, 'schema'); const r = 78, P = [[1060, 820], [1300, 720], [1540, 620], [1780, 520]], u = (i) => ease(clamp((t - 0.4 - i * 0.5) / 0.6, 0, 1));
    for (let i = 0; i < 3; i++) voedselPijl(ctx, P[i], P[i + 1], { marge: [r + 8, r + 12], u: u(i + 1) });
    b72_algKnoop(ctx, P[0][0], P[0][1], r, 3, { t }); b72_knoop(ctx, P[1][0], P[1][1], r, 'kikkervisje', 'consument', { a: u(1), t });
    b72_knoop(ctx, P[2][0], P[2][1], r, 'waterkever', 'consument', { a: u(2), t }); b72_knoop(ctx, P[3][0], P[3][1], r, 'reiger', 'consument', { a: u(3), t }); },

  // ---------- Cold open (Macro, poel van dichtbij; personen 1,65 m = 520 px; netje 20 cm in de zoom vergroot: 1 cm = 17 px) ----------
  s01(ctx, t, q) {
    const L = q.on('lente', 1, 1.0), Op = q.on('trekken', 1, 0.8);
    let p; if (L < 1) p = b72_oever(ctx, 'herfst', t, 0.6); if (L > 0) { ctx.save(); ctx.globalAlpha *= L; p = b72_oever(ctx, 'lente', t, 0); ctx.restore(); }
    const V = 870, wp = [880, 640]; let hand = null;
    persoon(ctx, 'noor', 170, V, 520, { pose: 'staan', kijk: 1, outfit: 'winter', uit: q.on('beetje', 1, 0.4) > 0.5 ? 'verbaasd' : 'neutraal', t });
    persoon(ctx, 'visser', 520, V, 540, { pose: 'vasthouden', kijk: 1, uit: 'neutraal', t, hold: (c, x, y) => { hand = [x, y]; } });
    // touw van de hand naar het water (herfst: netje onder water; lente: netje boven water bij de hand)
    const netPos = [lerp(wp[0], 720, Op), lerp(wp[1] + 20, 560, Op)];
    if (hand) { ctx.save(); ctx.strokeStyle = '#B8A07A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hand[0], hand[1]); ctx.quadraticCurveTo((hand[0] + netPos[0]) / 2, Math.max(hand[1], netPos[1]) + 40 * (1 - Op), netPos[0], netPos[1] - 14); ctx.stroke(); ctx.restore(); }
    if (Op > 0.1) b72_netje(ctx, netPos[0], netPos[1], 3, { a: Op, bladeren: b72_bladerenNet(1) });
    // het netje vergroot (zoom), met de bladeren erin
    const Z = q.on('netje', 1, 0.6);
    zoomCircle(ctx, 1500, 400, 260, netPos[0], netPos[1], 'netje · vergroot', Z, () => { ctx.fillStyle = L > 0.5 ? '#26496E' : '#2A4A66'; ctx.fillRect(1200, 100, 600, 600);
      b72_netje(ctx, 1500, 410, 17, { bladeren: b72_bladerenNet(q.on('beetje', 1, 0.8)) }); });
    regel(ctx, L > 0.5 ? 'lente' : 'herfst', 110, 110, 1, C.text, 44, 'left', 700);
    b72_puzzel(ctx, 'Waar is het blad?', q.on('gebleven', 1, 0.5));
  },

  // ---------- H1 Wie eet wie? ----------
  // Macro: de poel in doorsnede (schaal uit poel(); leerling en docent op de oever op echte maat)
  s03(ctx, t, q) { bg(ctx, 'macro');
    const p = poel(ctx, 60, 140, 1800, 720, { doorsnede: true, seizoen: 'lente', kroos: 0.4, blad: 0.15, t });
    const h = 165 * p.schaal, V = p.oeverL[1];
    persoon(ctx, 'noor', 115, V, h, { pose: 'staan', kijk: 1, outfit: 'winter', t });
    persoon(ctx, 'visser', 1800, p.oeverR[1], h * 1.03, { pose: 'wijs', kijk: -1, t });
    regel(ctx, 'wie eet wie?', 960, 120, q.on('wie', 1, 0.5), C.text, 52, 'center', 700);
  },

  // staccato: één beeld per korte zin. Elk beeld een eigen kader met de echte maat (meta).
  s04(ctx, t, q) { bg(ctx, 'schema');
    const b1 = 1, b2 = q.on('kikkervisje', 1, 0.3), b3 = q.on('waterkever', 1, 0.3), b4 = q.on('reiger', 1, 0.3);
    const fase = b4 > 0.5 ? 4 : b3 > 0.5 ? 3 : b2 > 0.5 ? 2 : 1;
    const wat = (x, y, w, h) => { ctx.fillStyle = '#21405E'; ctx.fillRect(x, y, w, h); };
    if (fase === 1) { // waterplant (stengel 60 cm, hier 1 cm = 6 px) met groen laagje; zoom op de algen
      wat(0, 0, 1920, 880); _b7waterplant(ctx, 520, 860, 620, { t }); ctx.save(); ctx.globalAlpha *= 0.85; ctx.fillStyle = '#7FC48F';
      for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(520 + Math.sin(i * 1.7) * 14, 840 - i * 22, 6, 0, 6.283); ctx.fill(); } ctx.restore();
      zoomCircle(ctx, 1240, 430, 300, 530, 520, '', ramp(t, 0.2, 0.5), () => { ctx.fillStyle = '#1C3A3A'; ctx.fillRect(900, 100, 700, 700);
        alg(ctx, 1170, 420, 110, { t }); alg(ctx, 1360, 300, 50, { soort: 'bol' }); alg(ctx, 1380, 540, 46, { soort: 'bol' }); alg(ctx, 1080, 620, 40, { soort: 'bol' }); });
      naamBij(ctx, 'algen', '', 600, 500, ramp(t, 0.2, 0.5), 'left'); if (ramp(t, 0.2, 0.5) > 0.5) b72_maat(ctx, 'algen · ± 10 µm', 1240, 775);
    } else if (fase === 2) { // kikkervisje 3 cm; 1 cm = 110 px; blad van een waterplant met een groen laagje algen
      wat(0, 0, 1920, 880); ctx.save(); ctx.globalAlpha *= b2;
      const vreet = clamp((t - q.at('knabbelt')) / 2.0, 0, 1), xk = 1250 - vreet * 520;
      _b7vul(ctx, [[180, 640], [600, 560], [1100, 530], [1600, 540], [1800, 600], [1600, 650], [1100, 660], [600, 670]], '#447F52');
      ctx.strokeStyle = '#3A6A46'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(200, 638); ctx.quadraticCurveTo(1000, 590, 1790, 600); ctx.stroke();
      for (let i = 0; i < 90; i++) { const x = 260 + (i * 97) % 1460, y = 575 + ((i * 53) % 70), r = 10 + (i * 7) % 9; if (x > xk - 40 && x < 1290) continue;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = i % 3 ? '#8FCB8A' : '#A8D58A'; ctx.fill(); }
      b72_kikkervisje(ctx, xk, 520, 110, { t, kijk: -1, hoek: 0.12 }); ctx.restore();
      naamBij(ctx, 'algen', '', 400, 520, b2, 'center', B7.rol.producent);
      b72_maat(ctx, 'kikkervisje · ± 3 cm', 1500, 820);
    } else if (fase === 3) { // waterkever 3,5 cm grijpt kikkervisje; 1 cm = 60 px
      wat(0, 0, 1920, 880); ctx.save(); ctx.globalAlpha *= b3; const g = clamp((t - q.at('grijpt')) / 0.8, 0, 1);
      b72_kikkervisje(ctx, 1080, 480, 60, { t: t * (1 - g), kijk: -1 });
      waterkever(ctx, lerp(560, 960, ease(g)), lerp(560, 470, ease(g)), 60, { hoek: -0.2, t }); ctx.restore();
      b72_maat(ctx, 'waterkever · ± 3,5 cm', 1500, 820);
    } else { // reiger 90 cm; 1 cm = 6 px (reiger 540 px); de kever in de snavel is dan ± 20 px
      bg(ctx, 'macro'); ctx.save(); ctx.globalAlpha *= b4; ctx.fillStyle = '#2A5F96'; ctx.fillRect(0, 740, 1920, 140); ctx.fillStyle = '#4E7A52'; ctx.fillRect(0, 720, 760, 30);
      const v = clamp((t - q.at('prikt')) / 0.7, 0, 1), terug = clamp((t - q.at('water', 3)) / 0.6, 0, 1);
      const R = reiger(ctx, 860, 790, 6, { vang: v * (1 - terug), t });
      ctx.restore(); const Kz = clamp((t - q.at('kever', 2)) / 0.5, 0, 1) * b4;
      if (R && R.snavel) zoomCircle(ctx, 1420, 360, 220, R.snavel[0], R.snavel[1], 'vergroot', Kz, () => { ctx.fillStyle = '#26496E'; ctx.fillRect(1180, 120, 480, 480); waterkever(ctx, 1420, 360, 70, { hoek: 0.5, zwem: v < 0.5, t }); });
      b72_maat(ctx, 'blauwe reiger · ± 90 cm', 1500, 820);
    }
  },

  // producent en consumenten; knopen 'niet op schaal'
  s05(ctx, t, q) { bg(ctx, 'schema'); const r = 120;
    const Z = zonIcoon(ctx, 260, 230, 130, { t, a: q.on('licht', 1, 0.5) });
    const lt = q.on('licht', 1, 0.8); if (lt > 0) { ctx.save(); ctx.globalAlpha *= lt; ctx.strokeStyle = B7.abio; ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(320, 300); ctx.lineTo(430, 430); ctx.stroke(); ctx.restore(); }
    b72_algKnoop(ctx, 500, 540, r, 3, { t });
    regel(ctx, '+ licht → glucose', 500, 740, q.on('glucose', 1, 0.5), C.text2, 32, 'center', 600);
    naamBij(ctx, 'producent', 'maakt zijn eigen voedsel', 500, 800, q.on('producent', 1, 0.5), 'center', B7.rol.producent);
    const D = q.on('dieren', 1, 0.5), K = q.on('consumenten', 1, 0.5);
    b72_knoop(ctx, 1080, 540, r, 'kikkervisje', 'consument', { a: D, t }); b72_knoop(ctx, 1380, 540, r, 'waterkever', 'consument', { a: D, t }); b72_knoop(ctx, 1680, 540, r, 'reiger', 'consument', { a: D, t });
    naamBij(ctx, 'consumenten', 'eten andere organismen', 1380, 760, K, 'center', B7.rol.consument);
    b72_schaal(ctx);
  },

  // de keten: eerst de rij, dan de stille beat na 'heen?' (nog geen pijl), dan de eerste pijl heel langzaam
  s06(ctx, t, q) { bg(ctx, 'schema');
    const Rij = q.on('rij', 1, 0.5), Tw = q.on('tussen', 1, 0.5), V1 = clamp((t - q.at('van') + 0.2) / 1.6, 0, 1), W = q.on('wijst', 1, 1.0);
    const grijs = Tw * (V1 > 0 ? 0 : 1); // grijze plekken zonder punt, tot de eerste pijl komt
    if (grijs > 0) { ctx.save(); ctx.globalAlpha *= grijs; ctx.strokeStyle = '#5A6478'; ctx.lineWidth = 4; ctx.setLineDash([8, 12]);
      [['alg', 'kv'], ['kv', 'kever'], ['kever', 'reiger']].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(B72W[a][0] + B72R + 14, B72W[a][1]); ctx.lineTo(B72W[b][0] - B72R - 14, B72W[b][1]); ctx.stroke(); }); ctx.restore(); }
    b72_web(ctx, t, { extra: 0, rij: Rij, pijl1: V1, pijlen: W });
    b72_webNamen(ctx, Rij);
    regel(ctx, 'de pijl volgt het voedsel', 960, 250, q.on('regel', 1, 0.5), C.text2, 40, 'center', 600);
    b72_term(ctx, 'voedselketen', 960, 380, q.on('voedselketen', 1, 0.5));
    b72_schaal(ctx);
  },

  s07(ctx, t, q) { bg(ctx, 'schema');
    const E1 = q.on('muggenlarven', 1, 0.6), E2 = q.on('vissen', 1, 0.6), E3 = q.on('kikkers', 1, 0.6);
    const P = B72W, r = B72R;
    b72_web(ctx, t, { extra: 0 });
    voedselPijl(ctx, P.alg, P.mug, { marge: [r + 8, r + 12], u: E1, krom: 30 }); voedselPijl(ctx, P.mug, P.kever, { marge: [r + 8, r + 12], u: E1 }); voedselPijl(ctx, P.vis, P.reiger, { marge: [r + 8, r + 12], u: E2 }); voedselPijl(ctx, P.kikker, P.reiger, { marge: [r + 8, r + 12], u: E3 });
    b72_knoop(ctx, P.mug[0], P.mug[1], r, 'muggenlarve', 'consument', { a: E1, t }); b72_knoop(ctx, P.vis[0], P.vis[1], r, 'vis', 'consument', { a: E2, t }); b72_knoop(ctx, P.kikker[0], P.kikker[1], r, 'kikker', 'consument', { a: E2, t });
    b72_webNamen(ctx, 1); naamBij(ctx, 'muggenlarve', '', P.mug[0], P.mug[1] - r - 22, E1, 'center'); naamBij(ctx, 'vis', '', P.vis[0], P.vis[1] - r - 22, E2, 'center'); naamBij(ctx, 'kikker', '', P.kikker[0], P.kikker[1] - r - 22, E2, 'center');
    b72_term(ctx, 'voedselweb', 960, 840, q.on('voedselweb', 1, 0.5));
    b72_schaal(ctx);
  },

  // vraag 1: het web staat stil, het kikkervisje krijgt een kruis; verder verandert er niets
  s08(ctx, t, q) { bg(ctx, 'schema'); b72_web(ctx, t, { kruisKv: q.on('verdwijnen', 1, 0.8) }); b72_webNamen(ctx, 1); b72_webNamen2(ctx, 1); b72_schaal(ctx); },
  q09(ctx, t) { bg(ctx, 'schema'); b72_web(ctx, 0, { kruisKv: 1 }); b72_webNamen(ctx, 1); b72_webNamen2(ctx, 1); },

  s10(ctx, t, q) { bg(ctx, 'schema');
    const L1 = q.on('pijl', 1, 0.5), M = q.on('gegeten', 1, 1.2), D = q.on('vaker', 1, 0.8);
    b72_web(ctx, t, { kruisKv: 1, licht1: L1 * (1 - q.on('zonder', 1, 0.5) * 0.5), algen: 3 + 6 * M, dik: D });
    b72_webNamen(ctx, 1); b72_webNamen2(ctx, 1);
    b72_antw(ctx, 'antwoord b: meer algen', ramp(t, 0.1, 0.4));
    naamBij(ctx, 'meer algen', '', B72W.alg[0], B72W.alg[1] - B72R - 24, M, 'center', B7.rol.producent);
    b72_schaal(ctx);
  },

  // ---------- H2 Wat zit er nog in het netje? (Macro aan de oever; personen 1,65 m = 520 px, bak 40 cm = 125 px op de grond) ----------
  s11(ctx, t, q) { b72_oever(ctx, 'lente', t, 0);
    const V = 870; let bak = [860, 560];
    persoon(ctx, 'visser', 620, V, 540, { pose: 'vasthouden', kijk: 1, t, hold: (c, x, y) => { bak = [x + 66, y + 34]; b72_bakVol(c, bak[0], bak[1]); } });
    persoon(ctx, 'noor', 1120, V, 520, { pose: 'staan', kijk: -1, outfit: 'winter', uit: 'verbaasd', t });
    b72_netje(ctx, 960, 830, 2.4, { bladeren: [] });
    // zoom op de bladresten in de bak (eikenblad 10 cm, 1 cm = 26 px)
    zoomCircle(ctx, 1600, 380, 230, bak[0], bak[1] - 20, 'bladresten · vergroot', q.on('gaten', 1, 0.6), () => { ctx.fillStyle = '#D9E4EA'; ctx.fillRect(1360, 140, 480, 480);
      blad(ctx, 1570, 350, 26, { vergaan: 0.75, hoek: -0.3 }); blad(ctx, 1660, 460, 18, { vergaan: 0.9, hoek: 0.8 }); });
    b72_ballon(ctx, b72_uit() || t < q.at('waar') ? 'Tien bladeren gingen erin.' : 'Tien bladeren gingen erin. Waar is de rest?', 120, 90, 560, 290, q.on('tien', 1, 0.4), 620);
  },
  q12(ctx, t) { b72_oever(ctx, 'lente', 0, 0); const V = 870;
    persoon(ctx, 'visser', 620, V, 540, { pose: 'vasthouden', kijk: 1, t: 0, hold: (c, x, y) => b72_bakVol(c, x + 66, y + 34) });
    persoon(ctx, 'noor', 1120, V, 520, { pose: 'staan', kijk: -1, outfit: 'winter', t: 0 }); b72_netje(ctx, 960, 830, 2.4, { bladeren: [] }); },

  // antwoord: kleine diertjes (kader, 1 cm = 70 px), dan de zoom met schimmeldraden en bacteriën (Micro, niet op schaal t.o.v. elkaar)
  s13(ctx, t, q) { bg(ctx, 'schema');
    b72_antw(ctx, 'antwoord a: levende afbrekers', ramp(t, 0.1, 0.4));
    const D = q.on('diertjes', 1, 0.5), Bs = q.on('bacteriën', 1, 0.6), Rd = q.on('reducenten', 1, 0.5);
    const knip = clamp((t - q.at('knippen')) / 2.5, 0, 1);
    // kader links: blad (10 cm, 1 cm = 34 px) met waterpissebedden (1 cm)
    roundRect(ctx, 90, 240, 760, 560, 18); shape(ctx, '#21405E', C.line, 1.5);
    blad(ctx, 470, 540, 40, { vergaan: lerp(0.3, 0.6, knip), hoek: -0.2 });
    ctx.save(); ctx.globalAlpha *= D; [[300, 430, 0.6], [640, 600, -2.4], [520, 380, 2.2]].forEach(([x, y, h], i) => b72_pissebed(ctx, x + Math.sin(t + i) * 6 + (1 - D) * 60, y, 45, { hoek: h, t }));
    ctx.restore(); b72_maat(ctx, 'blad ± 10 cm · waterpissebed ± 1 cm', 470, 840);
    naamBij(ctx, 'kleine diertjes', '', 470, 290, D, 'center');
    // zoomcirkel rechts: schimmeldraden en bacteriën in het blad
    zoomCircle(ctx, 1380, 520, 300, 600, 520, '', Bs, () => { ctx.fillStyle = '#1E2A22'; ctx.fillRect(1080, 220, 600, 600);
      blad(ctx, 1380, 520, 48, { vergaan: lerp(0.35, 0.7, clamp((t - q.at('breken')) / 3, 0, 1)), hoek: -0.2 });
      schimmeldraden(ctx, 1110, 290, 540, 460, { groei: clamp((t - q.at('bacteriën')) / 3, 0.05, 1) });
      bacterien(ctx, 1150, 360, 460, 320, { n: 14, L: 30, t }); });
    if (Bs > 0.5) b72_maat(ctx, 'schimmeldraden en bacteriën · vergroot', 1380, 862);
    naamBij(ctx, 'reducenten', '', 1380, 140, Rd, 'center', B7.rol.reducent); if (Rd > 0.01) { ctx.save(); ctx.globalAlpha *= Rd; b72_maat(ctx, 'bacteriën en schimmels', 1380, 188); ctx.restore(); }
  },

  // wat er overblijft: mineralen en koolstofdioxide naar de waterplant; planten eten geen blad of modder
  s14(ctx, t, q) { bg(ctx, 'schema'); const r = 130;
    b72_knoop(ctx, 360, 520, r, 'schimmel', 'reducent', { t }); naamBij(ctx, 'reducent', '', 360, 520 + r + 44, 1, 'center', B7.rol.reducent);
    b72_knoop(ctx, 1560, 520, r, 'waterplant', 'producent', { t }); naamBij(ctx, 'waterplant', '', 1560, 520 + r + 44, 1, 'center', B7.rol.producent);
    const U = q.on('mineralen', 1, 0.4), Op = clamp((t - q.at('nemen')) / 2.2, 0, 1);
    for (let i = 0; i < 14; i++) { const ph = (i * 0.37) % 1, x0 = 560 + ph * 560, y0 = 520 + Math.sin(i * 2.1) * 130 + Math.sin(t * 0.8 + i) * 10;
      const x = lerp(x0, 1560, ease(clamp(Op * 1.6 - ph * 0.6, 0, 1))), y = lerp(y0, 520, ease(clamp(Op * 1.6 - ph * 0.6, 0, 1)));
      const a = U * (x > 1450 ? clamp((1540 - x) / 90, 0, 1) : 1); i % 2 ? b72_mineraal(ctx, x, y, 14, a) : b72_co2(ctx, x, y, 9, a); }
    naamBij(ctx, 'mineralen', '', 760, 340, q.on('mineralen', 1, 0.5) * (1 - Op), 'center', B7.mineraal);
    naamBij(ctx, 'koolstofdioxide', '', 1100, 340, q.on('koolstof', 1, 0.5) * (1 - Op), 'center', B7.co2);
    // 'geen blad of modder': klein blad en modderklont met een kruis, naast de plant
    const G = q.on('geen', 1, 0.5); ctx.save(); ctx.globalAlpha *= G; blad(ctx, 1180, 790, 9, { vergaan: 0.2, hoek: 0.3 }); ctx.fillStyle = B7.modder; ctx.beginPath(); ctx.ellipse(1400, 800, 70, 36, 0, 0, 6.283); ctx.fill(); ctx.restore();
    kruis(ctx, 1180, 790, 44, G); kruis(ctx, 1400, 800, 44, G); naamBij(ctx, 'blad', '', 1180, 730, G, 'center'); naamBij(ctx, 'modder', '', 1400, 730, G, 'center');
    const Lc = q.on('voedsel', 1, 0.5); zonIcoon(ctx, 1740, 210, 170, { a: Lc, t, licht: q.on('licht', 1, 0.4) > 0.5 }); if (Lc > 0) { ctx.save(); ctx.globalAlpha *= Lc; ctx.strokeStyle = B7.abio; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); [-30, 0, 30].forEach(d => { ctx.beginPath(); ctx.moveTo(1690 + d, 290); ctx.lineTo(1610 + d, 390); ctx.stroke(); }); ctx.restore(); }
    naamBij(ctx, 'licht', '', 1740, 340, q.on('licht', 1, 0.4), 'center', B7.abio);
  },

  // kringloop: de kring tekent zich op de woorden; één stof (goud omrand bolletje) gaat rond
  s15(ctx, t, q) { bg(ctx, 'schema');
    const f = clamp(0.1 + q.on('naar', 1, 0.45) * 0.2 + q.on('reducent', 1, 0.45) * 0.2 + q.on('terug', 1, 0.6) * 0.3, 0, 0.8);
    const st = clamp((t - q.at('volg')) / 7, 0, 1);
    const k = kringloopSchema(ctx, { fase: f, stof: st, t, y: 520 });
    ['producent', 'consument', 'reducent', 'mineralen'].forEach((n, i) => naamBij(ctx, n === 'mineralen' ? 'mineralen + CO₂' : n, '', k[n].naam[0], k[n].naam[1], clamp(f * 5 - i * 1.0, 0, 1), n === 'producent' ? 'right' : 'left'));
    naamBij(ctx, 'kringloop', '', 960, 520, q.on('kringloop', 1, 0.5), 'center', C.goud);
  },

  // energie gaat niet rond: licht erin, bij elke stap warmte eruit
  s16(ctx, t, q) { bg(ctx, 'schema');
    const k = kringloopSchema(ctx, { fase: 1, t, y: 520 });
    ['producent', 'consument', 'reducent', 'mineralen'].forEach(n => naamBij(ctx, n === 'mineralen' ? 'mineralen + CO₂' : n, '', k[n].naam[0], k[n].naam[1], 1, n === 'producent' ? 'right' : 'left'));
    const Wm = q.on('warmte', 1, 0.3); const golf = (t - q.at('warmte')) / 2.2;
    [[k.producent.midden, -2.0], [k.consument.midden, -1.57], [k.reducent.midden, -1.15]].forEach(([p, ang], i) => { if (Wm > 0) { const u = ((golf + i * 0.33) % 1 + 1) % 1; b72_warmte(ctx, p[0] + Math.cos(ang) * 90, p[1] + Math.sin(ang) * 90, ang, u, Wm); } });
    naamBij(ctx, 'warmte', '', k.consument.midden[0] + 210, k.consument.midden[1] - 150, Wm, 'left', C.koraal);
    const Lc = q.on('licht', 1, 0.5); naamBij(ctx, 'nieuw licht', '', k.zon.naam[0], k.zon.naam[1], Lc, 'center', B7.abio);
    if (Lc > 0) zonIcoon(ctx, k.zon.midden[0], k.zon.midden[1], k.zon.r * 2 + 30, { licht: true, a: Lc, t });
  },

  // ---------- Samenvatting ----------
  s17(ctx, t, q) { bg(ctx, 'schema');
    const N = q.on('deel', 1, 0.8);
    if (N < 1) { ctx.save(); ctx.globalAlpha *= 1 - N;
      const k = kringloopSchema(ctx, { fase: 1, t, y: 520, R: 280 });
      [['producent', 'producenten'], ['consument', 'consumenten'], ['reducent', 'reducenten']].forEach(([n, w]) => naamBij(ctx, n, '', k[n].naam[0], k[n].naam[1], q.on(w, 1, 0.5), n === 'producent' ? 'right' : 'left'));
      naamBij(ctx, 'mineralen + CO₂', '', k.mineralen.naam[0], k.mineralen.naam[1], q.on('stoffen', 1, 0.5), 'left');
      regel(ctx, 'voedselketen → voedselweb', 1560, 170, q.on('ketens', 1, 0.5), C.goud, 40, 'center', 700);
      ctx.restore(); }
    if (N > 0) { ctx.save(); ctx.globalAlpha *= N; bg(ctx, 'macro'); poel(ctx, -120, 150, 2160, 720, { seizoen: 'lente', kroos: 0.35, t }); ctx.restore(); }
  },

  // ---------- Raadsel: alleen de lege, dichte bol met de zon; geen kaartjes, geen groepsnamen, geen pijlen ----------
  s18(ctx, t, q) { bg(ctx, 'schema');
    zonIcoon(ctx, 1380, 220, 140, { t });
    ctx.save(); ctx.globalAlpha *= 0.8; ctx.strokeStyle = B7.abio; ctx.lineWidth = 4; ctx.setLineDash([10, 12]); [[-40, 0], [0, 0], [40, 0]].forEach(([d]) => { ctx.beginPath(); ctx.moveTo(1320 + d, 300); ctx.lineTo(1080 + d, 440); ctx.stroke(); }); ctx.restore();
    b72_bol(ctx, 960, 560, 230, { a: ramp(t, 0.2, 0.6) });
    naamBij(ctx, 'alleen licht erin', '', 1420, 380, q.on('licht', 1, 0.5), 'left', B7.abio);
    b72_puzzel(ctx, 'Raadsel', q.on('raadsel', 1, 0.5));
  },
});
