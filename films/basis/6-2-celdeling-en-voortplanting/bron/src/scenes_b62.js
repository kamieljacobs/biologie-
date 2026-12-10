// Basis biologie 6.2 · Celdeling en voortplanting — scènes per alinea (v1.0, 10 dec 2026).
// Look: Macro kort (gang met deurpost, familiefoto, wei), Micro alleen in zoomcirkels (huid), verder Schema.
// Cast (geen namen in beeld of stem): de leerling = noor, het broertje = kind, vader = rachid, moeder = linda (familiefoto), docent = visser.
// Kleuren: chromosoom van vader B6.vader (donkerblauw), van moeder B6.moeder (zandgeel); celkern paars.
// Echte maten (reeksbrief): lichaamscel 10–20 µm, kern ± 6 µm, eicel ± 0,1 mm, zaadcel kop ± 5 µm (met staart ± 50 µm),
// broertje 1,15 m (vorig jaar 1,09 m), leerling 1,65 m, paard ± 1,60 m, ezel ± 1,10 m, muilezel ± 1,40 m schofthoogte (in beeld alleen 'groter/kleiner', geen maten).

const B62_KIND = 115, B62_NOOR = 165; // cm
// eenvoudige cel (schema-icoon voor tellen): rond, lichte membraan, paarse kern
function B62_celIcoon(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#2A3448'; ctx.fill(); ctx.strokeStyle = C.er; ctx.lineWidth = Math.max(1.5, r * 0.06); ctx.stroke(); ctx.beginPath(); ctx.arc(x + r * 0.1, y - r * 0.05, r * 0.36, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.restore(); }
// cel die zich in tweeën deelt (zonder chromosomen): u 0 = één cel, 1 = twee cellen naast elkaar
function B62_splits(ctx, x, y, r, u, a = 1) { if (a <= 0.01) return; const e = ease(u), d = r * 1.05 * e, rr = r * (1 - 0.22 * e);
  if (e < 0.02) return B62_celIcoon(ctx, x, y, r, a); B62_celIcoon(ctx, x - d, y, rr, a); B62_celIcoon(ctx, x + d, y, rr, a); }
// rooster van n cellen (n = 1, 2, 4, 8 …), gecentreerd op (x, y)
function B62_rooster(ctx, x, y, n, r, a = 1) { const cols = n <= 2 ? n : n === 4 ? 2 : n === 8 ? 4 : Math.ceil(Math.sqrt(n * 2)), rows = Math.ceil(n / cols); let k = 0;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols && k < n; i++, k++) { const cx = x + (i - (Math.min(cols, n - j * cols) - 1) / 2) * r * 2.3, cy = y + (j - (rows - 1) / 2) * r * 2.3; B62_celIcoon(ctx, cx, cy, r, a); } }

Object.assign(SCENES, {
  // titel: gewone celdeling als schema (fase 1: twee gelijke cellen)
  title(ctx, t) { bg(ctx, 'schema'); celdelingSchema(ctx, { x: 1380, y: 470, R: 150, fase: 0.25 + 0.75 * ease(clamp((t - 0.6) / 4, 0, 1)), t }); },

  // ---------- Cold open (Macro: gang; 1 cm = 4 px: broertje 1,15 m = 460 px, leerling 1,65 m = 660 px, deurpost 2,15 m) ----------
  s01(ctx, t, q) { bg(ctx, 'macro');
    const u = 4, yb = 860, px = 1000;
    const Z = ease(clamp((t - q.at('broertje') + 0.2) / 1.6, 0, 1)); // camera: van dichtbij de streepjes (laag → hoog) naar het hele beeld
    // dichtbij: de streepjes (88–115 cm) met de hand van de leerling; de camera glijdt langs de oude streepjes omhoog naar het nieuwe
    const zs = lerp(1.5, 1, Z), fy = lerp(yb - (92 + 18 * ease(clamp(t / 2.0, 0, 1))) * u, 540, Z), fx = lerp(px + 150, 960, Z);
    ctx.save(); ctx.translate(960, 520); ctx.scale(zs, zs); ctx.translate(-fx, -fy);
    const Nw = ramp(t, 0.9, 1.0);
    B62_gang(ctx, px, yb, u, { nieuw: Nw, labels: 1 });
    // broertje met zijn rug tegen de post, de leerling zet het streepje (hand op de post, op zijn hoofdhoogte)
    persoon(ctx, 'kind', px - 34, yb, B62_KIND * u, { uit: 'blij', kijk: 1, t, outfit: undefined });
    B62_pleister(ctx, px - 34 + 0.1 * u, yb - 33 * u, u, 1);
    persoon(ctx, 'noor', px - 380, yb, B62_NOOR * u, { uit: 'blij', kijk: 1, t });
    // potlood tekent het nieuwe streepje (± 15 cm lang, schuin)
    B62_laag(ctx, B62_fase(t, 0.7, 2.4, 0.3), () => { const y = yb - B62_KIND * u, x = px + (0.8 + 7.4 * ease(clamp((t - 0.9) / 0.7, 0, 1))) * u; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.9);
      ctx.fillStyle = '#E8B84A'; ctx.fillRect(0, -1 * u, 14 * u, 2 * u); ctx.fillStyle = '#E8D2A8'; ctx.beginPath(); ctx.moveTo(0, -1 * u); ctx.lineTo(-2.4 * u, 0); ctx.lineTo(0, 1 * u); ctx.fill(); ctx.fillStyle = '#2A2F3E'; ctx.beginPath(); ctx.moveTo(-1.6 * u, -0.35 * u); ctx.lineTo(-2.4 * u, 0); ctx.lineTo(-1.6 * u, 0.35 * u); ctx.fill(); ctx.fillStyle = '#D88E9A'; ctx.fillRect(14 * u, -1 * u, 2 * u, 2 * u); ctx.restore(); });
    ctx.restore();
    // meetlint en '+ 6 cm' (na het uitzoomen; maat 109 → 115 cm)
    const Ml = q.on('zes', 1, 0.4) * Z;
    B62_meetlint(ctx, px + 9 * u + 30, yb - 109 * u, yb - 115 * u, Ml);
    tag(ctx, '+ 6 cm', px + 9 * u + 150, yb - 108 * u, C.goud, Ml, 'center', 34);
    // de knie met pleister: zoomcirkeltje
    const Kn = q.on('knie', 1, 0.4) * (1 - q.on('Waar', 1, 0.4) * 0.0);
    B62_laag(ctx, Kn, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px - 34, yb - 33 * u, 46, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'schaafwond', 'bijna weg', px + 70, yb - 33 * u + 10, Kn, 'left');
    const Pz = q.on('Waar', 1, 0.5);
    B62_laag(ctx, Pz, () => { B62_kaart(ctx, 1260, 120, 600, 200, 1, C.goud); text(ctx, 'Waar komt dat', 1560, 205, fTitel(58), C.text, 'center'); text(ctx, 'vandaan?', 1560, 280, fTitel(58), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // links het broertje (1 cm = 3 px: 1,15 m = 345 px); zoomcirkel 1: huid (cel ± 15 µm, 1 µm = 6 px); zoomcirkel 2: één celkern (± 6 µm, 1 µm = 50 px)
  s03(ctx, t, q) { bg(ctx, 'schema');
    const u = 3, yb = 820, kx = 230;
    persoon(ctx, 'kind', kx, yb, B62_KIND * u, { uit: 'neutraal', kijk: 1, t });
    const kneeY = yb - 33 * u; B62_pleister(ctx, kx + 2, kneeY, u, 1);
    const Z1 = ramp(t, 0.3, 0.6), Ce = q.on('cellen', 1, 0.5);
    zoomCircle(ctx, 760, 430, 270, kx + 8, kneeY - 30, 'HUID · VERGROOT', Z1, () => { bg(ctx, 'micro'); B62_huid(ctx, 760, 430, 270, 6, { t }); });
    naamBij(ctx, 'cellen', '± 15 µm', 470, 260, Ce * Z1, 'right');
    const Z2 = q.on('celkern', 1, 0.6);
    zoomCircle(ctx, 1460, 430, 300, 790, 440, '', Z2, () => { bg(ctx, 'schema'); celkernMetChromosomen(ctx, 1460, 430, 250, { n: 23, t }); });
    const N = q.on('46', 1, 0.4), P = q.on('paren', 1, 0.4);
    naamBij(ctx, 'celkern', '', 1460, 785, Z2 * (1 - N), 'center');
    B62_laag(ctx, N, () => { tag(ctx, '46 chromosomen', 1460, 800, C.goud, 1, 'center', 34); });
    B62_laag(ctx, P, () => { metaText(ctx, '= 23 paren · van vader en van moeder', 1460, 860, C.grain, 'center', 26); });
  },

  // vraag 1: het broertje met '+ 6 cm' en één huidcel in rust; geen pijlen, geen getallen bij de cel
  s04(ctx, t, q) { bg(ctx, 'schema');
    const u = 3, yb = 820, kx = 260;
    persoon(ctx, 'kind', kx, yb, B62_KIND * u, { uit: 'neutraal', kijk: 1, t });
    B62_meetlint(ctx, kx + 110, yb - 109 * u, yb - 115 * u, 1); tag(ctx, '+ 6 cm', kx + 210, yb - 108 * u, C.goud, 1, 'center', 30);
    zoomCircle(ctx, 1150, 440, 330, kx + 10, yb - 40 * u, 'EÉN HUIDCEL · VERGROOT', ramp(t, 0, 0.4), () => { bg(ctx, 'micro'); dierlijkeCel(ctx, 1150, 440, 230, 190, { t, toonMito: true }); });
  },

  // antwoord b: er komen cellen bij; één cel deelt zich in tweeën
  s06(ctx, t, q) { bg(ctx, 'schema'); B62_antw(ctx, 'antwoord b: er kwamen cellen bij');
    const Bij = q.on('bijkomen', 1, 0.4), D = clamp((t - q.at('deelt')) / 1.4, 0, 1);
    B62_rooster(ctx, 560, 470, t >= q.at('bijkomen') ? 8 : 4, 70, 1);
    naamBij(ctx, 'er komen cellen bij', '', 560, 720, Bij, 'center', C.goud);
    B62_splits(ctx, 1380, 470, 130, D, 1);
    naamBij(ctx, 'één cel', '', 1380, 680, 1 - ramp(t, q.at('deelt'), 0.3), 'center');
    naamBij(ctx, 'twee cellen', '', 1380, 680, ramp(t, q.at('deelt') + 1.2, 0.3), 'center');
  },

  // gewone celdeling, stap voor stap (schema, niet op schaal: 4 chromosomen als voorbeeld)
  s07(ctx, t, q) { bg(ctx, 'schema');
    const Ko = clamp((t - q.at('kopieert')) / 1.4, 0, 1), Tr = clamp((t - q.at('trekt')) / 2.2, 0, 1);
    const fase = 0.25 * ease(Ko) + 0.5 * ease(Tr);
    const A = celdelingSchema(ctx, { x: 960, y: 470, R: 230, fase, t });
    metaText(ctx, 'voorbeeld: 4 chromosomen · zo gaat het met alle 46', 960, 860, C.grain, 'center', 26);
    naamBij(ctx, 'kopiëren', '', 960, 180, B62_fase(t, q.at('kopieert'), q.at('trekt'), 0.4), 'center', C.goud);
    const X = B62_fase(t, q.at('X'), q.at('trekt'), 0.4);
    B62_laag(ctx, X, () => { const c = A.chrom && A.chrom[0]; if (c) { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x, c.y, 60, 0, 6.283); ctx.stroke(); } });
    naamBij(ctx, 'een X: twee gelijke helften', '', 960, 790, X, 'center');
    naamBij(ctx, 'verdelen', '', 960, 180, q.on('trekt', 1, 0.4), 'center', C.goud);
  },

  s08(ctx, t, q) { bg(ctx, 'schema');
    const fase = 0.75 + 0.25 * ease(clamp((t + 0.2) / 1.6, 0, 1));
    const A = celdelingSchema(ctx, { x: 960, y: 470, R: 230, fase, t });
    const N = q.on('46', 1, 0.4), Pr = q.on('Precies', 1, 0.4), G = q.on('gewone', 1, 0.5);
    const cel = A.cellen && A.cellen.length >= 2 ? A.cellen : [[700, 470], [1220, 470]];
    cel.slice(0, 2).forEach(([x, y]) => chip(ctx, '46', x, y - 250, C.goud, N, 40));
    tag(ctx, 'precies dezelfde', 960, 790, C.groen, B62_fase(t, q.at('Precies'), q.at('Dit'), 0.4), 'center', 32);
    metaText(ctx, 'voorbeeld: 4 chromosomen · zo gaat het met alle 46', 960, 860, C.grain, 'center', 26);
    B62_laag(ctx, G, () => text(ctx, 'gewone celdeling', 960, 160, fTitel(60), C.goud, 'center'));
  },

  // telrij: de cellen verdubbelen op de maat; de camera zoomt uit
  s09(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'gewone celdeling', 960, 160, fTitel(60), C.goud, 'center');
    const T = ['Eén', 'Twee', 'Vier', 'Acht'].map(w => q.at(w)); let n = 1; T.forEach((tt, i) => { if (t >= tt - 0.2) n = [1, 2, 4, 8][i]; });
    const zoom = lerp(1.6, 0.62, clamp((t - T[0] + 0.3) / (T[3] - T[0] + 0.6), 0, 1));
    ctx.save(); ctx.translate(960, 480); ctx.scale(zoom, zoom); B62_rooster(ctx, 0, 0, n, 110, 1); ctx.restore();
    ['1', '2', '4', '8'].forEach((s, i) => chip(ctx, s, 600 + i * 240, 840, C.goud, ramp(t, T[i] - 0.2, 0.15), 36));
  },

  // groeien (broertje, + 6 cm) en herstellen (huid: de wond groeit dicht)
  s10(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'gewone celdeling', 960, 160, fTitel(60), C.goud, 'center');
    const Gr = 1, He = 1, GrL = q.on('groeien', 1, 0.4), HeL = q.on('herstellen', 1, 0.4);
    const u = 3, yb = 820, kx = 360;
    B62_laag(ctx, Gr, () => { persoon(ctx, 'kind', kx, yb, B62_KIND * u, { uit: 'blij', kijk: 1, t }); B62_meetlint(ctx, kx + 110, yb - 109 * u, yb - 115 * u, q.on('broertje', 1, 0.4)); tag(ctx, '+ 6 cm', kx + 210, yb - 108 * u, C.goud, q.on('broertje', 1, 0.4), 'center', 30); });
    naamBij(ctx, 'groeien', '', kx, 330, GrL, 'center', C.goud);
    const dicht = clamp((t - q.at('schaafwond')) / 1.6, 0, 1);
    zoomCircle(ctx, 1300, 500, 280, kx + 8, yb - 33 * u, 'HUID MET WOND · VERGROOT', He, () => { bg(ctx, 'micro'); B62_huid(ctx, 1300, 500, 280, 6, { t, wond: 0.55 * (1 - ease(dicht)) + 0.0001 }); });
    B62_pleister(ctx, kx + 2, yb - 33 * u, u, Gr);
    naamBij(ctx, 'herstellen', '', 1300, 860, HeL, 'center', C.goud);
  },

  // ---------- H2 ----------
  // familiefoto (Macro, in een lijst) → één cel → zaadcel en eicel op echte verhouding (1 µm = 3 px: eicel 0,1 mm = 300 px breed, zaadkop 15 px)
  s11(ctx, t, q) { bg(ctx, 'schema');
    const Een = B62_fase(t, q.at('Met'), q.at('Die'), 0.4), Tw = q.on('twee', 1, 0.5), Va = q.on('vader', 1, 0.4), Mo = q.on('moeder', 1, 0.4), Gs = q.on('geslachtscellen', 1, 0.5);
    const f = B62_foto(ctx, 120, 200, 620, 440, { t });
    // kader om het broertje (begin), om vader en moeder bij hun zin
    const kader = (p, a, col) => B62_laag(ctx, a, () => { ctx.strokeStyle = col; ctx.lineWidth = 4; roundRect(ctx, p[0] - 60, p[1] - 70, 120, 140 + (p === f.kind ? 0 : 120), 12); ctx.stroke(); });
    kader(f.kind, 1 - Tw, C.goud); kader(f.vader, Va, B6.vader); kader(f.moeder, Mo, B6.moeder);
    naamBij(ctx, 'vader', '', f.vader[0], 720, Va, 'center'); naamBij(ctx, 'moeder', '', f.moeder[0], 720, Mo, 'center');
    // één cel (de eerste cel), daarna zaadcel en eicel
    B62_laag(ctx, Een, () => { eicel(ctx, 1350, 450, 150, { dicht: 1 }); naamBij(ctx, 'één cel', '', 1350, 690, 1, 'center'); });
    B62_laag(ctx, Tw, () => { eicel(ctx, 1450, 450, 150, {}); zaadcel(ctx, 1080, 450, 3, { t, zwem: 1 }); });
    naamBij(ctx, 'zaadcel', 'van vader', 1040, 380, Va, 'center');
    naamBij(ctx, 'eicel', 'van moeder', 1450, 672, Mo, 'center'); B62_laag(ctx, Mo, () => text(ctx, '± 0,1 mm', 1450, 745, fTekst(28, 600), C.grain, 'center'));
    tag(ctx, 'geslachtscellen', 1060, 830, C.goud, Gs, 'center', 36);
  },

  // vraag 2: alleen een eicel met een lege paarse kern; geen getal, geen chromosomen
  s12(ctx, t, q) { bg(ctx, 'schema');
    eicel(ctx, 960, 460, 270, {});
    naamBij(ctx, 'eicel', '', 960, 820, 1, 'center');
  },

  // antwoord c: 23 in de eicel, 23 in de zaadcel; daarna drie eicellen met elk een andere mix
  s14(ctx, t, q) { bg(ctx, 'schema'); B62_antw(ctx, 'antwoord c: 23, en elke eicel krijgt een andere');
    const Ei = q.on('eicel', 1, 0.4), Za = q.on('zaadcel', 1, 0.4), Mx = q.on('niet', 1, 0.5);
    B62_laag(ctx, 1 - Mx, () => {
      eicel(ctx, 1200, 470, 200, {}); B62_getal(ctx, '23', 1200, 330, Ei);
      zaadcel(ctx, 640, 470, 4, { t, zwem: 1 }); B62_getal(ctx, '23', 640, 400, Za);
      naamBij(ctx, 'eicel', '', 1200, 730, 1, 'center'); naamBij(ctx, 'zaadcel', '', 580, 540, Za, 'center'); });
    // drie eicellen, elk een andere mix van chromosomen (rij blokjes = 23 chromosomen, kleur = van wie)
    const MIX = [[1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,0,1,0,0,1], [0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0], [1,1,0,0,0,1,1,0,1,1,0,0,0,0,1,1,0,1,0,0,1,1,1]];
    B62_laag(ctx, Mx, () => { MIX.forEach((m, i) => { const x = 380 + i * 580; eicel(ctx, x, 440, 120, {}); B62_mix(ctx, x - 230, 640, m, 1, 14, 34, B6.moeder); });
      metaText(ctx, 'elk blokje: één van een paar · licht of donker = welke van de twee', 960, 740, C.grain, 'center', 24); });
  },

  // de docent: één zin in directe rede (spreekballon), daarna ± 3 s alleen het bord met 46 + 46 = 92 en een rood kruis
  s15(ctx, t, q) { bg(ctx, 'schema');
    B62_bord(ctx, 120, 150, 1080, 560, 1);
    persoon(ctx, 'visser', 1560, 860, 620, { pose: 'wijs', kijk: -1, uit: 'praat', t });
    text(ctx, 'Waarom maar 23?', 170, 250, fTitel(56), C.goud, 'left');
    B62_spreek(ctx, 1260, 90, 560, 120, 'Stel dat ze er\nelk 46 hadden …', 1540, 290, B62_fase(t, q.at('Stel'), q.at('Dan'), 0.3), 38);
    const Z1 = q.on('92', 1, 0.4), Z2 = q.on('dubbele', 1, 0.4), K = q.on('kan', 1, 0.4);
    B62_laag(ctx, q.on('Dan', 1, 0.4), () => text(ctx, '46 + 46', 170, 400, fTekst(64, 700), C.text, 'left'));
    B62_laag(ctx, Z1, () => text(ctx, '= 92', 400, 400, fTekst(64, 700), C.text, 'left'));
    B62_laag(ctx, Z2, () => text(ctx, '92 + 92 = 184 …', 170, 520, fTekst(64, 700), C.text, 'left'));
    kruis(ctx, 520, 440, 110, K, C.koraal);
  },

  // reductiedeling (schema): van elk paar één; vier geslachtscellen, elk anders
  s16(ctx, t, q) { bg(ctx, 'schema');
    const S = q.at('speciale'), fase = clamp((t - S) / (q.at('mee') - S + 1.2), 0, 1);
    const A = reductiedelingSchema(ctx, { x: 960, y: 450, R: 180, fase, t });
    B62_laag(ctx, q.on('reductiedeling', 1, 0.5), () => text(ctx, 'reductiedeling', 960, 150, fTitel(60), C.goud, 'center'));
    metaText(ctx, 'voorbeeld: 2 paren · zo gaat het met alle 23 paren', 960, 865, C.grain, 'center', 26);
    const Tv = q.on('toeval', 1, 0.4), El = q.on('Daarom', 1, 0.4);
    B62_laag(ctx, B62_fase(t, q.at('Welke'), q.at('Daarom') + 0.6, 0.3), () => text(ctx, 'Welke van de twee? Toeval.', 960, 790, fTekst(44, 700), C.goud, 'center'));
    // vier mogelijke geslachtscellen bij 2 paren: lang van vader of moeder × kort van vader of moeder
    B62_laag(ctx, El, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(0, 600, 1920, 300);
      [['vader', 'vader'], ['vader', 'moeder'], ['moeder', 'vader'], ['moeder', 'moeder']].forEach(([l, k], i) => { const x = 600 + i * 240, y = 690;
        B62_celIcoon(ctx, x, y, 70, 1); chromosoom(ctx, x - 14, y + 2, 64, { kleur: l, w: 11 }); chromosoom(ctx, x + 18, y + 8, 40, { kleur: k, w: 11 }); });
      text(ctx, 'vier mogelijke geslachtscellen bij 2 paren', 960, 812, fTekst(34, 700), C.text, 'center'); });
  },

  // bevruchting: één zaadcel komt binnen, kernen smelten samen; 23 + 23 = 46; daarna gewone celdeling
  s17(ctx, t, q) { bg(ctx, 'schema');
    const b0 = q.at('bevruchting'), sm = q.at('samen'), dr = q.at('Drieëntwintig'), zv = q.at('zesenveertig');
    let fase = 0; if (t < sm + 0.3) fase = 0.6 * clamp((t - b0 + 0.3) / (sm - b0 + 0.6), 0, 1); else fase = 0.6 + 0.4 * clamp((t - dr) / (zv - dr + 0.8), 0, 1);
    const Da = q.on('Daarna', 1, 0.5), n = t >= q.at('heel') ? 4 : t >= q.at('gewone') ? 2 : 1;
    B62_laag(ctx, 1 - Da, () => { bevruchting(ctx, { x: 1100, y: 470, r: 270, fase, chrom: 2, t });
      metaText(ctx, 'voorbeeld: 2 chromosomen per kern', 1100, 150, C.grain, 'center', 24); });
    B62_laag(ctx, Da, () => { B62_rooster(ctx, 1100, 470, n, 110, 1); naamBij(ctx, 'gewone celdeling', 'heel vaak', 1100, 760, 1, 'center', C.goud); });
    // teller
    const A1 = q.on('Drieëntwintig', 1, 0.3), A2 = q.on('drieëntwintig', 2, 0.3), A3 = q.on('zesenveertig', 1, 0.3);
    B62_laag(ctx, A1 * (1 - Da), () => { text(ctx, '23', 180, 420, fTitel(90), B6.vader, 'left'); });
    B62_laag(ctx, A2 * (1 - Da), () => { text(ctx, '+ 23', 330, 420, fTitel(90), B6.moeder, 'left'); });
    B62_laag(ctx, A3 * (1 - Da), () => { text(ctx, '= 46', 180, 540, fTitel(90), C.text, 'left'); });
    tag(ctx, 'bevruchting', 330, 230, C.goud, q.on('bevruchting', 1, 0.4) * (1 - Da), 'center', 36);
    naamBij(ctx, 'bevruchte eicel', 'de eerste cel van een nieuw mens', 1100, 822, q.on('bevruchte', 1, 0.5) * (1 - Da), 'center');
  },

  // de leerling en het broertje: elk een andere mix; aardbei met uitlopers maakt kopieën (kaartje, niet op schaal met de personen)
  s18(ctx, t, q) { bg(ctx, 'schema');
    const u = 3, yb = 820, Ab = q.on('aardbei', 1, 0.5);
    persoon(ctx, 'noor', 300, yb, B62_NOOR * u, { uit: 'blij', kijk: 1, t });
    persoon(ctx, 'kind', 620, yb, B62_KIND * u, { uit: 'lacht', kijk: -1, t });
    const MN = [1,0,1,1,0,0,1,0,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0], MK = [0,0,1,0,1,1,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,0];
    const Mx = q.on('mix', 1, 0.5);
    const MN2 = MN.slice().reverse(), MK2 = MK.map((v, i) => i % 3 ? v : 1 - v);
    B62_laag(ctx, Mx, () => { [[MN, MN2, 300, 220], [MK, MK2, 620, 380]].forEach(([a1, a2, cx, y]) => { const x0 = cx - 23 * 16 / 2; B62_mix(ctx, x0, y, a1, 1, 10, 26, B6.vader); B62_mix(ctx, x0, y + 32, a2, 1, 10, 26, B6.moeder); });
      metaText(ctx, 'blauw = van vader · geel = van moeder · licht of donker = welke van het paar', 80, 150, C.grain, 'left', 22); });
    tag(ctx, 'lijken op elkaar, niet hetzelfde', 720, 600, C.goud, q.on('lijken', 1, 0.4) * (1 - Ab), 'left', 28);
    B62_laag(ctx, Ab, () => { B62_kaart(ctx, 960, 250, 860, 520, 1, C.line); B62_aardbei(ctx, 1080, 640, 5, { uit: clamp((t - q.at('uitlopers')) / 1.8, 0, 1), t });
      naamBij(ctx, 'uitlopers', '', 1300, 700, q.on('uitlopers', 1, 0.4), 'center'); tag(ctx, 'kopieën', 1560, 330, C.groen, q.on('kopieën', 1, 0.4), 'center', 32); });
  },

  // ---------- Samenvatting: gewone knip terug naar de deurpost (1 cm = 3 px), daarna twee kolommen ----------
  s19(ctx, t, q) { bg(ctx, 'macro');
    const u = 3, yb = 860, px = 300;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 620, 900); ctx.clip(); B62_gang(ctx, px, yb, u, { nieuw: 1, labels: 1 }); ctx.restore();
    B62_meetlint(ctx, px + 9 * u + 24, yb - 109 * u, yb - 115 * u, 1); tag(ctx, '+ 6 cm', px + 9 * u + 120, yb - 108 * u, C.goud, 1, 'center', 30);
    tag(ctx, 'vooral nieuwe cellen', 330, 200, C.goud, q.on('nieuwe', 1, 0.4), 'center', 30);
    ctx.fillStyle = C.bgSchema; ctx.fillRect(620, 0, 1300, 900);
    const L = q.on('Gewone', 1, 0.4), R = q.on('Reductiedeling', 1, 0.4), B = q.on('bevruchting', 1, 0.4);
    B62_laag(ctx, L, () => { text(ctx, 'gewone celdeling', 700, 200, fTitel(48), C.goud, 'left'); B62_splits(ctx, 900, 400, 90, clamp((t - q.at('Gewone')) / 1.4, 0, 1)); text(ctx, '46 → 46 + 46', 700, 600, fTekst(46, 700), C.text, 'left'); metaText(ctx, 'groeien en herstellen', 700, 660, C.grain, 'left', 26); });
    B62_laag(ctx, R, () => { text(ctx, 'reductiedeling', 1300, 200, fTitel(48), C.goud, 'left'); eicel(ctx, 1420, 400, 90, {}); zaadcel(ctx, 1640, 400, 2.4, { t, zwem: 1 }); text(ctx, '46 → 23', 1300, 600, fTekst(46, 700), C.text, 'left'); metaText(ctx, 'geslachtscellen', 1300, 660, C.grain, 'left', 26); });
    B62_laag(ctx, B, () => { text(ctx, 'bevruchting: 23 + 23 = 46', 1300, 780, fTekst(44, 700), C.groen, 'left'); });
  },

  // ---------- Raadsel (Macro: wei; 1 cm = 2 px; alleen getalkaartjes bij de dieren, geen pijlen of sommen) ----------
  s20(ctx, t, q) { bg(ctx, 'macro');
    ctx.fillStyle = C.bgMacroHill; ctx.fillRect(0, 560, 1920, 340); ctx.fillStyle = C.bgMacroFront; ctx.fillRect(0, 700, 1920, 200);
    const Pa = q.on('paard', 1, 0.4), Ez = q.on('ezel', 1, 0.4), Mu = q.on('muilezel', 1, 0.4);
    const yb = 780;
    B62_laag(ctx, 1, () => { if (typeof paard === 'function') paard(ctx, 360, yb, 2, { t, kijk: 1 }); });
    B62_laag(ctx, 1, () => { if (typeof ezel === 'function') ezel(ctx, 1560, yb, 2, { t, kijk: -1 }); });
    B62_laag(ctx, 1, () => { if (typeof muilezel === 'function') muilezel(ctx, 960, yb, 2, { t, kijk: 1 }); });
    B62_getal(ctx, '64', 360, 330, q.on('64', 1, 0.4)); naamBij(ctx, 'paard', '', 360, 850, Pa, 'center');
    B62_getal(ctx, '62', 1560, 430, q.on('62', 1, 0.4)); naamBij(ctx, 'ezel', '', 1560, 850, Ez, 'center');
    B62_getal(ctx, '63', 960, 370, q.on('63', 1, 0.4)); naamBij(ctx, 'muilezel', '', 960, 850, Mu, 'center');
    B62_kaart(ctx, 560, 60, 800, 150, 1, C.goud); metaText(ctx, 'RAADSEL', 600, 106, C.goud, 'left', 28);
    B62_laag(ctx, 1 - q.on('Hoe', 1, 0.4), () => text(ctx, 'Paard, ezel en muilezel', 600, 172, fTekst(42, 700), C.text, 'left'));
    B62_laag(ctx, q.on('Hoe', 1, 0.4), () => text(ctx, 'Hoe komt de muilezel aan 63?', 600, 172, fTekst(42, 700), C.text, 'left'));
  },
});
