// Basis biologie 4.1 Fotosynthese — scènes per alinea (v1.0, 10 dec 2026).
// Look: Macro voor de wilg in het gras (cold open), Schema voor de proef, de klas, de vergelijking en de samenvatting;
// Micro alleen binnen zoomcirkels (blad → plantencellen → bladgroenkorrel). Stofsymbolen uit engine/teken_basis.js.
// Cast (zonder naam): de leerling = Noor, de docent = visser (practicum), onderzoeker = figurant joost (outfit b41).
// Schaal per scène: zie storyboard.md.

const B41_G = 800;               // vloerlijn in de proef (s03–s07)
const B41_PXM = 215;             // proef: 215 px per meter (man 1,75 m = 376 px, wilg na 5 jaar 3 m = 645 px)
const B41_PX = 900;              // x van de pot
function B41_vloer(ctx, y = B41_G) { ctx.strokeStyle = '#8FA0B5'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(1860, y); ctx.stroke(); }
function B41_kaart(ctx, a, kop, r1, r2, x = 110, y = 130, w = 620) { B41_laag(ctx, a, () => { roundRect(ctx, x, y, w, r2 ? 180 : 140, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2);
  metaText(ctx, kop, x + 36, y + 48, C.goud, 'left', 26); text(ctx, r1, x + 36, y + 106, fTitel(46), C.text, 'left'); if (r2) text(ctx, r2, x + 36, y + 156, fTitel(46), C.text, 'left'); }); }
function B41_onderzoeker(ctx, x, a = 1, o = {}) { return persoon(ctx, 'joost', x, B41_G, 1.75 * B41_PXM / 1.0, Object.assign({ outfit: 'b41', uit: 'neutraal', kijk: 1, a }, o)); }
// denkwolkje met inhoud
function B41_denk(ctx, x, y, r, a, inhoud) { B41_laag(ctx, a, () => { ctx.fillStyle = rgba('#F2F2EE', 0.95); ctx.beginPath(); ctx.ellipse(x, y, r * 1.25, r, 0, 0, 6.283); ctx.fill();
  ctx.beginPath(); ctx.arc(x - r * 0.9, y + r * 1.15, r * 0.18, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(x - r * 1.15, y + r * 1.5, r * 0.1, 0, 6.283); ctx.fill(); inhoud(); }); }
function B41_zon(ctx, x, y, r, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const an = i * 0.628 + t * 0.15; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 1.3, y + Math.sin(an) * r * 1.3); ctx.lineTo(x + Math.cos(an) * r * 1.65, y + Math.sin(an) * r * 1.65); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = C.goud; ctx.fill(); ctx.restore(); }
// pijl met vraagteken en meta-naam
function B41_vpijl(ctx, x1, y1, x2, y2, kleur, naam, a, vraag = 1, lw = 6) { if (a <= 0.01) return; pijl(ctx, x1, y1, x2, y2, kleur, a, lw, 22);
  B41_laag(ctx, a, () => { if (vraag > 0.01) { ctx.save(); ctx.globalAlpha *= vraag; text(ctx, '?', (x1 + x2) / 2 + 26, (y1 + y2) / 2 - 10, fTitel(64), C.goud, 'center'); ctx.restore(); }
    if (naam) metaText(ctx, naam, x1, y1 + (y1 > y2 ? 44 : -22), kleur === C.text2 ? '#B9C1CE' : kleur, 'center', 28); }); }

// vaste opstelling van de proef (s04, s06): wilg na vijf jaar in de pot
function B41_proef(ctx, t) { bg(ctx, 'schema'); B41_vloer(ctx); return B41_potWilg(ctx, B41_PX, B41_G, B41_PXM, 1, { t }); }

// keukenopstelling (s13–s15): bladgroenkorrel in een zoomcirkel in het midden, ingrediënten links, energie boven, gerecht en restje rechts
const B41_K = { x: 960, y: 470, r: 220 };
function B41_keukenCirkel(ctx, t, a = 1) { zoomCircle(ctx, B41_K.x, B41_K.y, B41_K.r, B41_K.x, B41_K.y, 'BLADGROENKORREL · ± 5 µM', a, () => { B41_micro(ctx);
  chloroplast(ctx, B41_K.x, B41_K.y + 10, 340, 1, -0.12 + Math.sin(t * 0.3) * 0.02); }); }
function B41_stroom(ctx, naam, x1, y1, x2, y2, t, t0, n = 4, r = 22, a = 1) { // symbolen die van x1,y1 naar x2,y2 drijven (blijven komen)
  if (a <= 0.01 || t < t0) return; for (let i = 0; i < n; i++) { const u = ((t - t0) * 0.35 + i / n) % 1; const fade = Math.min(1, (t - t0) * 2) * Math.min(1, u * 6) * Math.min(1, (1 - u) * 6);
    const x = lerp(x1, x2, ease(u)), y = lerp(y1, y2, ease(u)) + Math.sin(u * 6 + i) * 10; stof(ctx, naam, x, y, r, { a: a * fade, rot: i }); } }

Object.assign(SCENES, {
  title(ctx, t) { // blad met licht erop; koolstofdioxide en water erin, glucose in het blad, zuurstof eruit
    lichtStralen(ctx, 1460, 360, 170, { t, n: 3, hoek: 2.1 });
    B41_blad(ctx, 1400, 520, 560, -0.35, {});
    molCO2(ctx, 1100 + Math.sin(t) * 6, 700, 18); molWater(ctx, 1180, 760, 18);
    molGlucose(ctx, 1400, 520, 30, { rot: t * 0.2 }); molZuurstof(ctx, 1700, 380 - (t * 20) % 60, 16);
  },

  // ---------- Cold open (Macro): de leerling eet onder een wilg van 12 m naast een huis van ± 9 m; schaal 66 px/m ----------
  s01(ctx, t, q) { const g = 840, pxm = 66; ctx.fillStyle = '#1E2E4A'; ctx.fillRect(0, 0, W, H);
    const z = lerp(2.6, 1, ramp(t, q.at('boom') - 0.2, Math.max(1, q.at('hoger') - q.at('boom') + 0.4)));
    const fx = lerp(760, 960, (2.6 - z) / 1.6), fy = lerp(720, 470, (2.6 - z) / 1.6);
    ctx.save(); ctx.translate(960, 470); ctx.scale(z, z); ctx.translate(-fx, -fy);
    ctx.fillStyle = B41.grasV; ctx.beginPath(); ctx.moveTo(-400, g - 20); ctx.bezierCurveTo(500, g - 60, 1200, g - 5, 2300, g - 40); ctx.lineTo(2300, g + 600); ctx.lineTo(-400, g + 600); ctx.fill();
    ctx.fillStyle = B41.gras; ctx.fillRect(-400, g, 2700, 600);
    B41_huis(ctx, 1520, g, 9 * pxm);
    const boom = B41_wilg(ctx, 960, g, 12 * pxm, { t });
    const hap = q.on('eet', 1, 0.3);
    // zittend in het gras (zithoogte ± 0,15 m); de handen gaan met de boterham naar de mond (tafel-hoogte = kin), daarna terug naar de schoot
    const nh = 1.65 * pxm / 0.97, hh = nh * 0.97 / 6.1, mond = g - hh * 0.4 - hh * 3.45 + hh * 0.75, hoog = 1 - q.on('boom', 1, 0.6);
    const r = persoon(ctx, 'noor', 760, g, nh, { outfit: 'sport', pose: 'zit', zitHoogte: hh * 0.45, tafel: hoog > 0.01 ? lerp(g - hh * 0.4, mond + hh * 1.05, hoog) : undefined, uit: t < q.at('boom') ? 'blij' : 'verbaasd', kijk: 1, t });
    const hx = r.handR && r.handL ? (r.handR.x + r.handL.x) / 2 : 760, hy = r.handR && r.handL ? Math.min(r.handR.y, r.handL.y) : g - hh * 2;
    B41_boterham(ctx, hx, hy - 0.04 * pxm, 0.1 * pxm, hap);
    ctx.restore();
    // hoogtes in beeld zodra 'hoger dan een huis' klinkt (bij z = 1)
    const Ho = q.on('hoger', 1, 0.5);
    B41_laag(ctx, Ho, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.moveTo(1180, boom.top); ctx.lineTo(1760, boom.top); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1300, g - 9 * pxm); ctx.lineTo(1760, g - 9 * pxm); ctx.stroke(); ctx.setLineDash([]);
      metaText(ctx, 'WILG ± 12 M', 1860, boom.top - 12, C.goud, 'right', 26); metaText(ctx, 'HUIS ± 9 M', 1860, g - 9 * pxm - 12, C.grain, 'right', 26); });
    B41_kaart(ctx, q.on('Wat', 1, 0.4), 'RAADSEL VAN DE BOOM', 'Wat eet een boom?', null, 110, 130, 560); },

  // ---------- H1: de proef (Schema), 215 px/m ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); B41_vloer(ctx);
    const groei = ramp(t, q.at('Vijf'), q.at('Toen') - q.at('Vijf') + 0.2);
    B41_onderzoeker(ctx, 330, 1, { pose: t > q.at('zette') && t < q.at('Daarin') ? 'wijs' : 'staan', t });
    const P = B41_potWilg(ctx, B41_PX, B41_G, B41_PXM, groei, { t });
    metaText(ctx, 'BIJNA 400 JAAR GELEDEN', 110, 150, C.goud, 'left', 28);
    const Tw = q.on('twee', 1, 0.4) * (1 - q.on('Vijf', 1, 0.4));
    naamBij(ctx, 'wilgje', '± 2 KG', B41_PX + 60, P.top + 40, Tw, 'left');
    naamBij(ctx, 'aarde', '± 90 KG', B41_PX + P.potW * 0.55 + 16, B41_G - 40, q.on('negentig', 1, 0.4), 'left');
    // vijf jaar: kalender telt, gieter giet
    const J = q.on('Vijf', 1, 0.3) * (1 - q.on('Toen', 1, 0.4)); const jaar = Math.min(5, 1 + Math.floor(4.99 * clamp((t - q.at('Vijf')) / (q.at('Toen') - q.at('Vijf')), 0, 1)));
    B41_kalender(ctx, 1600, 260, 170, String(jaar), jaar === 1 ? 'JAAR' : 'JAAR', J);
    B41_gieter(ctx, 1260, 560, 0.9, ramp(t, q.at('water') - 0.6, 0.4) * (1 - q.on('Toen', 1, 0.3)), t, q.on('alleen', 1, 0.3) * (1 - q.on('Toen', 1, 0.3)));
    const Z = q.on('zevenenzeventig', 1, 0.4);
    naamBij(ctx, 'wilg na 5 jaar', '± 77 KG', 1300, 330, Z, 'left');
    B41_laag(ctx, q.on('vierenzeventig', 1, 0.4), () => { text(ctx, '+ 74 kg', 1300, 470, fTitel(64), C.goud, 'left'); }); },

  s04(ctx, t, q) { const P = B41_proef(ctx, t); B41_onderzoeker(ctx, 330, 1, { pose: 'denk', t });
    const a = ramp(t, 0.1, 0.4), k = P.kroon;
    B41_gieter(ctx, 1300, 600, 0.9, 1, t, a); pijl(ctx, 1110, 620, 1000, 690, BB_WATER, a, 6, 20); B41_laag(ctx, a, () => metaText(ctx, 'WATER', 1180, 700, BB_WATER, 'left', 28));
    B41_vpijl(ctx, B41_PX + 34, B41_G - 20, B41_PX + 34, P.aY - 170, '#B08A5C', 'AARDE', ramp(t, 0.3, 0.4));
    B41_vpijl(ctx, 230, 260, k[0] - P.R * 0.9, k[1] - 40, '#B9C1CE', 'LUCHT', ramp(t, 0.6, 0.4));
    B41_zon(ctx, 1620, 200, 44, ramp(t, 0.9, 0.4), t); B41_vpijl(ctx, 1550, 230, k[0] + P.R * 0.85, k[1] - 60, C.goud, '', ramp(t, 0.9, 0.4)); B41_laag(ctx, ramp(t, 0.9, 0.4), () => metaText(ctx, 'LICHT', 1620, 310, C.goud, 'center', 28));
    B41_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 110, 150, C.goud, 'left', 30)); },

  s06(ctx, t, q) { const P = B41_proef(ctx, t); B41_onderzoeker(ctx, 330, 1, { t });
    const k = P.kroon, aL = 1, Li = 1 - 0.75 * q.on('Licht', 1, 0.5), Aa = 1 - 0.75 * q.on('aarde', 1, 0.5);
    regel(ctx, 'antwoord b: uit de lucht en het water', 110, 150, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    const Lu = q.on('lucht', 1, 0.4), Wa = q.on('water', 1, 0.4);
    B41_gieter(ctx, 1300, 600, 0.9, 1, t); pijl(ctx, 1110, 620, 1000, 690, BB_WATER, 1, 6 + 4 * Wa, 20); metaText(ctx, 'WATER', 1180, 700, BB_WATER, 'left', 28);
    B41_vpijl(ctx, 230, 260, k[0] - P.R * 0.9, k[1] - 40, '#B9C1CE', 'LUCHT', aL, 1 - Lu, 6 + 4 * Lu);
    B41_laag(ctx, Li, () => { B41_zon(ctx, 1620, 200, 44, 1, t); B41_vpijl(ctx, 1550, 230, k[0] + P.R * 0.85, k[1] - 60, C.goud, '', 1, 1 - q.on('Licht', 1, 0.4)); metaText(ctx, 'LICHT', 1620, 310, C.goud, 'center', 28); });
    B41_laag(ctx, Li < 0.9 ? 1 : 0, () => metaText(ctx, 'WEEGT NIETS', 1620, 350, C.text2, 'center', 26));
    B41_laag(ctx, Aa, () => B41_vpijl(ctx, B41_PX + 34, B41_G - 20, B41_PX + 34, P.aY - 170, '#B08A5C', 'AARDE', 1, 1 - q.on('aarde', 1, 0.4)));
    kruis(ctx, B41_PX + 34, P.aY - 90, 30, q.on('aarde', 2, 0.4));
    // de aarde opnieuw gewogen
    const Wg = q.on('woog', 1, 0.4); B41_laag(ctx, Wg, () => { const x = 1560, y = B41_G - 66; ctx.setLineDash([8, 8]); pijl(ctx, B41_PX + 80, B41_G - 70, x - 160, y - 30, C.goud, 1, 2, 14); ctx.setLineDash([]); ctx.beginPath(); ctx.ellipse(x, y - 10, 120, 40, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = B41.aarde; ctx.fill(); ctx.strokeStyle = B41.aardeL; ctx.lineWidth = 1.5; ctx.stroke();
      B41_weegschaal(ctx, x, y - 6, 300, t < q.at('zestig') ? '90 KG' : '90 KG − 57 G', 1, t < q.at('zestig') ? C.text : C.goud); metaText(ctx, 'DE AARDE NA 5 JAAR', x, y - 70, C.grain, 'center', 26); }); },

  s07(ctx, t, q) { bg(ctx, 'schema'); B41_vloer(ctx); const P = B41_potWilg(ctx, B41_PX, B41_G, B41_PXM, 1, { t }); const k = P.kroon;
    const Ad = q.at('adem'); const onz = t < Ad - 0.15;
    if (onz) B41_onderzoeker(ctx, 330, 1, { pose: 'denk', t });
    B41_denk(ctx, 470, 250, 90, q.on('alles', 1, 0.4) * (onz ? 1 : 0), () => molWater(ctx, 470, 260, 42));
    B41_laag(ctx, q.on('half', 1, 0.4) * (onz ? 1 : 0), () => { text(ctx, 'half waar', 110, 410, fTitel(48), C.goud, 'left'); });
    // water: grondstof 1
    const Wt = q.on('Water', 1, 0.4); B41_laag(ctx, Wt, () => { molWater(ctx, 1300, 650, 30); }); naamBij(ctx, 'water', 'GRONDSTOF 1', 1350, 660, Wt, 'left');
    // koolstofdioxide in de lucht rond de kroon
    const Ko = q.on('lucht', 1, 0.5); for (let i = 0; i < 6; i++) { const an = i * 1.05 + 0.3, x = k[0] + Math.cos(an) * P.R * 1.25 + Math.sin(t * 0.7 + i) * 8, y = k[1] + Math.sin(an) * P.R * 0.85; if (y > 640) continue; molCO2(ctx, x, y, 15, { a: Ko, rot: t * 0.3 + i }); }
    naamBij(ctx, 'koolstofdioxide', 'GRONDSTOF 2 · GAS IN DE LUCHT', 1270, 210, q.on('koolstofdioxide', 1, 0.5), 'left');
    // de leerling ademt koolstofdioxide uit
    if (!onz) { const r = persoon(ctx, 'noor', 330, B41_G, 1.65 * B41_PXM / 0.97, { outfit: 'sport', uit: 'neutraal', kijk: 1, t }); const h = r.hoofd || { x: 330, y: 300, r: 30 };
      for (let i = 0; i < 4; i++) { const u = ((t - Ad) * 0.5 + i / 4) % 1; molCO2(ctx, h.x + 40 + u * 200, h.y + 20 - u * 60 + Math.sin(u * 8 + i) * 8, 12, { a: Math.min(1, (t - Ad) * 3) * (1 - u), rot: i }); } } },

  // ---------- H1 slot: de docent in een klaslokaal (8 × 7 × 3 m), 120 px/m ----------
  s08(ctx, t, q) { bg(ctx, 'schema'); const pxm = 120, x0 = 250, g = 820;
    const Tw = q.on('tweehonderd', 1, 0.6); const L = B41_lokaal(ctx, x0, g, pxm, 1, Tw);
    const r = persoon(ctx, 'noor', 600, g - 20, 1.65 * pxm / 0.97, { outfit: 'sport', pose: 'denk', uit: 'verbaasd', kijk: 1, t });
    vraagteken(ctx, 600, (r.top || 560) - 20, q.on('lucht', 1, 0.4) * (1 - q.on('Toch', 2, 0.3)), 80);
    persoon(ctx, 'visser', 960, g - 30, 1.7 * pxm, { outfit: 'practicum', pose: t > q.at('Toch', 2) ? 'wijs' : 'staan', uit: 'blij', kijk: -1, t });
    B41_laag(ctx, Tw, () => { roundRect(ctx, 1320, 200, 480, 150, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.teal, 2); metaText(ctx, 'LUCHT IN DIT LOKAAL', 1350, 250, C.teal, 'left', 26); text(ctx, '± 200 kg', 1350, 320, fTitel(60), C.text, 'left'); });
    metaText(ctx, 'LOKAAL 8 × 7 × 3 M', x0 + L.w / 2, g + 46, C.grain, 'center', 26);
    // wind met nieuwe lucht langs een boom rechts
    const Wi = q.on('wind', 1, 0.5); B41_laag(ctx, Wi, () => { B41_wilg(ctx, 1630, 830, 380, { t }); ctx.strokeStyle = '#B9C1CE'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) { const y = 440 + i * 70, off = ((t * 220 + i * 90) % 500); ctx.beginPath(); ctx.moveTo(1300 + off, y); ctx.quadraticCurveTo(1360 + off, y - 20, 1420 + off, y); ctx.stroke(); molCO2(ctx, 1330 + ((t * 160 + i * 130) % 560), y + 30, 11, { a: 1, rot: i }); } }); },

  // ---------- H2: waar in de plant? (Schema), wilg 3 m = 560 px; wortels in een bodemband ----------
  s09(ctx, t, q) { bg(ctx, 'schema'); const g = 690; ctx.fillStyle = '#3A2E24'; ctx.fillRect(0, g, W, 190);
    B41_wortels(ctx, 960, g, 1, t); const B = B41_wilg(ctx, 960, g, 560, { t });
        const V = q.on('waar', 1, 0.4); vraagteken(ctx, B.kroon[0] + B.R * 0.55, B.kroon[1] - 30, V, 100); vraagteken(ctx, 1080, g + 120, V, 90);
    B41_laag(ctx, V, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.setLineDash([10, 10]); roundRect(ctx, 560, 110, 800, 750, 30); ctx.stroke(); ctx.setLineDash([]); vraagteken(ctx, 600, 210, 1, 80); });
    B41_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 110, 150, C.goud, 'left', 30)); },

  s11(ctx, t, q) { bg(ctx, 'schema'); const g = 690; ctx.fillStyle = '#3A2E24'; ctx.fillRect(0, g, W, 190);
    const Wo = q.on('wortels', 1, 0.4);
    B41_laag(ctx, 1 - 0.55 * Wo * (1 - q.on('Wortels', 2, 0.4)), () => B41_wortels(ctx, 960, g, 1, t));
    const B = B41_wilg(ctx, 960, g, 560, { t });
    regel(ctx, 'antwoord a: in de bladeren', 110, 150, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    // bladeren lichten op
    const Bl = q.on('bladeren', 1, 0.5); B41_laag(ctx, Bl, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(B.kroon[0], B.kroon[1] + 40, B.R * 1.08, B.R * 0.85, 0, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'bladeren', 'HIER HET MEEST', B.kroon[0] + B.R + 40, B.kroon[1] - 40, Bl, 'left');
    naamBij(ctx, 'wortels', 'BIJNA NIET', 1220, g + 90, Wo, 'left');
    // water omhoog door de stam
    const Wa = q.on('water', 1, 0.4); if (Wa > 0) for (let i = 0; i < 7; i++) { const u = ((t - q.at('water')) * 0.45 + i / 7) % 1; const y = lerp(g + 110, B.kroon[1], u), x = 960 + Math.sin(u * 9 + i) * 6; molWater(ctx, x, y, 11, { a: Wa * Math.min(1, u * 5) * Math.min(1, (1 - u) * 5) }); }
    naamBij(ctx, 'water', 'NAAR BOVEN', 1000, 660, Wa, 'left'); },

  // ---------- H2: zoom blad (± 8 cm) → plantencellen (± 50 µm) → bladgroenkorrel (± 5 µm) ----------
  s12(ctx, t, q) { bg(ctx, 'schema');
    B41_blad(ctx, 300, 470, 420, -0.6, {}); metaText(ctx, 'BLAD ± 8 CM', 300, 720, C.grain, 'center', 26);
    const Z1 = q.on('Zoom', 1, 0.6), Ce = q.on('cellen', 1, 0.5), Bg = q.on('bladgroenkorrels', 1, 0.5), Z2 = q.on('Zie', 1, 0.6);
    let ch = null;
    zoomCircle(ctx, 880, 440, 280, 360, 430, 'PLANTENCELLEN · ± 50 µM', Z1, () => { B41_micro(ctx); ctx.save(); const s = lerp(0.6, 1, ramp(t, 0.2, 2.5)); ctx.translate(880, 440); ctx.scale(s, s); ctx.translate(-880, -440);
      const A = B41_bladweefsel(ctx, 880, 440, 170, t, { focus: Bg > 0.5 ? 'bladgroen' : null }); ch = A[7].a.bladgroen;
      if (Bg > 0) { ctx.save(); ctx.globalAlpha *= Bg; ctx.strokeStyle = C.goud; ctx.lineWidth = 4 / s; ctx.beginPath(); ctx.arc(ch[0], ch[1], 22, 0, 6.283); ctx.stroke(); ctx.restore(); }
      ch = [880 + (ch[0] - 880) * s, 440 + (ch[1] - 440) * s]; ctx.restore(); });
    naamBij(ctx, 'cel', '', 790, 360, Ce * (1 - Bg), 'center');
    naamBij(ctx, 'bladgroenkorrels', 'GROENE KORRELTJES', 880, 125, Bg, 'center');
    const sx = ch ? 880 + (ch[0] - 880) * 1 : 900, sy = ch ? ch[1] : 360;
    zoomCircle(ctx, 1540, 420, 230, sx, sy, 'BLADGROENKORREL · ± 5 µM', Z2, () => { B41_micro(ctx); chloroplast(ctx, 1540, 420, 330, 1, -0.15 + Math.sin(t * 0.3) * 0.03); });
    const Ke = q.on('keukentje', 1, 0.5); B41_laag(ctx, Ke, () => { B41_pan(ctx, 1540, 540, 0.8); }); naamBij(ctx, 'keukentje', '', 1540, 750, Ke, 'center'); },

  s13(ctx, t, q) { bg(ctx, 'schema'); B41_keukenCirkel(ctx, t);
    const In = q.on('ingrediënten', 1, 0.4), Co = q.on('koolstofdioxide', 1, 0.5), Wa = q.on('water', 1, 0.5), St = q.on('stengel', 1, 0.5), En = q.on('energie', 1, 0.4), Li = q.on('licht', 1, 0.5), LE = q.on('lichtenergie', 1, 0.5);
    metaText(ctx, 'INGREDIËNTEN', 330, 200, C.grain, 'center', 28);
    B41_laag(ctx, Co, () => molCO2(ctx, 260, 320, 22)); naamBij(ctx, 'koolstofdioxide', 'UIT DE LUCHT', 330, 400, Co, 'center');
    B41_stroom(ctx, 'koolstofdioxide', 400, 320, B41_K.x - 180, B41_K.y - 60, t, q.at('koolstofdioxide') + 0.4, 3, 20, Co);
    B41_laag(ctx, Wa, () => molWater(ctx, 260, 560, 24)); naamBij(ctx, 'water', 'UIT DE GROND', 330, 640, Wa, 'center');
    // stengel: water komt van onder via de stengel
    B41_stroom(ctx, 'water', 400, 560, B41_K.x - 200, B41_K.y + 30, t, q.at('water') + 0.4, 2, 16, Wa);
    // stengel: los plantje-pictogram linksonder (eigen schaal, niet in de µm-cirkel); water stijgt door de stengel naar het blad
    B41_laag(ctx, St, () => { ctx.strokeStyle = '#4F8F5E'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(560, 860); ctx.quadraticCurveTo(570, 780, 560, 700); ctx.stroke();
      B41_blad(ctx, 610, 690, 110, -0.5, {}); B41_blad(ctx, 515, 735, 90, 0.5 + Math.PI, {});
      for (let i = 0; i < 3; i++) { const u = ((t - q.at('stengel')) * 0.5 + i / 3) % 1; molWater(ctx, 562, lerp(855, 705, u), 7, { a: Math.min(1, u * 5) * Math.min(1, (1 - u) * 5) }); } });
    naamBij(ctx, 'stengel', 'VAN WORTEL NAAR BLAD', 600, 800, St, 'left');
    // energie uit licht
    lichtStralen(ctx, B41_K.x, B41_K.y - B41_K.r + 10, 140, { a: Li, t, n: 3, hoek: Math.PI / 2 });
    metaText(ctx, 'ENERGIE', B41_K.x + 110, 150, C.goud, 'left', 28);
    B41_laag(ctx, En * (1 - Li), () => { energieFlits(ctx, B41_K.x, 180, 26); });
    naamBij(ctx, 'lichtenergie', 'ENERGIE UIT LICHT', B41_K.x + 110, 210, LE, 'left'); },

  s14(ctx, t, q) { bg(ctx, 'schema'); B41_keukenCirkel(ctx, t);
    B41_keukenVast(ctx, t, 1);
    const Gl = q.on('glucose', 1, 0.5), Zu = q.on('zuurstof', 1, 0.5), Fo = q.on('fotosynthese', 1, 0.5), Fl = q.on('Foto', 1, 0.4), Sy = q.on('Synthese', 1, 0.4);
    metaText(ctx, 'GERECHT', 1560, 220, C.grain, 'center', 28);
    B41_stroom(ctx, 'glucose', B41_K.x + 180, B41_K.y - 40, 1500, 330, t, q.at('glucose') - 0.3, 3, 20, Gl);
    B41_laag(ctx, Gl, () => molGlucose(ctx, 1560, 320, 30)); naamBij(ctx, 'glucose', 'EEN SUIKER', 1560, 400, Gl, 'center');
    metaText(ctx, 'RESTJE', 1560, 520, C.grain, 'center', 28);
    B41_stroom(ctx, 'zuurstof', B41_K.x + 180, B41_K.y + 60, 1500, 610, t, q.at('zuurstof') - 0.3, 3, 20, Zu);
    B41_laag(ctx, Zu, () => molZuurstof(ctx, 1560, 610, 18)); naamBij(ctx, 'zuurstof', 'EEN GAS', 1560, 680, Zu, 'center');
    B41_laag(ctx, Fo, () => { text(ctx, 'fotosynthese', B41_K.x, 800, fTitel(64), C.groen, 'center'); });
    B41_laag(ctx, Fl, () => metaText(ctx, 'FOTO = LICHT', B41_K.x - 40, 850, C.goud, 'right', 28));
    B41_laag(ctx, Sy, () => metaText(ctx, 'SYNTHESE = MAKEN', B41_K.x + 40, 850, C.groen, 'left', 28)); },

  s15(ctx, t, q) { bg(ctx, 'schema'); B41_keukenCirkel(ctx, t); B41_keukenVast(ctx, t, 0.35);
    const Re = q.on('restje', 1, 0.4), Ui = q.on('meeste', 1, 0.5), In = q.on('inademen', 1, 0.3);
    metaText(ctx, 'RESTJE', 1400, 560, Re > 0.5 ? C.teal : C.grain, 'center', 28 + 4 * Re);
    molZuurstof(ctx, 1400, 630, 18); naamBij(ctx, 'zuurstof', '', 1400, 700, q.on('zuurstof', 2, 0.4), 'center');
    // het meeste gaat het blad uit: zuurstof drijft naar rechts het beeld uit
    if (Ui > 0) for (let i = 0; i < 6; i++) { const u = ((t - q.at('meeste')) * 0.3 + i / 6) % 1; molZuurstof(ctx, lerp(B41_K.x + 200, 1900, u), lerp(B41_K.y - 40, 330, u) + Math.sin(u * 7 + i) * 14, 15, { a: Ui * Math.min(1, u * 6) * Math.min(1, (1 - u) * 4), rot: i }); }
    // wij ademen het in: eigen klein Macro-vak rechtsonder (andere schaal), zuurstof drijft daar naar de leerling
    B41_laag(ctx, In, () => { const bx = 1560, by = 520, bw = 320, bh = 330; ctx.save(); roundRect(ctx, bx, by, bw, bh, 16); ctx.clip(); ctx.fillStyle = '#1E2E4A'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = B41.gras; ctx.fillRect(bx, by + bh - 50, bw, 50);
      B41_wilg(ctx, bx + 250, by + bh - 50, 230, { t }); const r = persoon(ctx, 'noor', bx + 110, by + bh - 40, 200 / 0.97, { outfit: 'sport', uit: 'blij', kijk: 1, t }); ctx.restore();
      roundRect(ctx, bx, by, bw, bh, 16); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke();
      const hx = (r.hoofd || { x: bx + 110 }).x, hy = (r.hoofd || { y: by + 120 }).y; for (let i = 0; i < 3; i++) { const u = ((t - q.at('inademen')) * 0.5 + i / 3) % 1; molZuurstof(ctx, lerp(bx + bw - 20, hx + 22, u), lerp(by + 70, hy + 8, u), 8, { a: Math.min(1, u * 5) * (1 - u) }); } });
    regel(ctx, 'nee: niet voor ons', 110, 140, q.on('Nee', 1, 0.3), C.koraal, 40, 'left', 700); },

  // ---------- H2: de keukenstrook wordt de woordvergelijking ----------
  s16(ctx, t, q) { bg(ctx, 'schema'); const s = 1.3, cy = 520;
    const u = (q.on('koolstofdioxide', 1, 0.4) + q.on('plus', 1, 0.3) + q.on('water', 1, 0.4) + q.on('lichtenergie', 1, 0.4) + q.on('glucose', 1, 0.4) + q.on('plus', 2, 0.3) + q.on('zuurstof', 1, 0.4)) / 7;
    vergelijking(ctx, 960, cy, ['koolstofdioxide', 'water'], ['glucose', 'zuurstof'], 'lichtenergie', { u, schaal: s });
    const X = B41_vglX(s); const kop = (s2, x, a) => B41_laag(ctx, a, () => metaText(ctx, s2, x, cy - 130, C.grain, 'center', 28));
    kop('INGREDIËNTEN', (X.k + X.w) / 2, 1); kop('ENERGIE', X.p, 1); kop('GERECHT', X.g, 1); kop('RESTJE', X.z, 1);
    regel(ctx, 'woordvergelijking', 110, 200, 1, C.text, 44, 'left', 700); },

  s17(ctx, t, q) { bg(ctx, 'schema'); const Gl = ramp(t, 0, 0.4), Bo = q.on('bouwstof', 1, 0.5), Br = q.on('brandstof', 1, 0.5), Nt = q.on('takken', 1, 0.8), En = q.on('energie', 1, 0.5);
    B41_laag(ctx, Gl, () => molGlucose(ctx, 480, 440, 70, { rot: t * 0.1 })); naamBij(ctx, 'glucose', 'VOEDSEL VAN DE PLANT', 480, 570, q.on('voedsel', 1, 0.5), 'center');
    B41_wilg(ctx, 1450, 840, 760, { t, nieuw: Nt });
    B41_laag(ctx, Bo, () => { tag(ctx, 'bouwstof', 760, 300, C.oker, 1, 'center', 36); pijl(ctx, 870, 285, 1180, 200, C.oker, 1, 4, 16); });
    B41_laag(ctx, Nt, () => metaText(ctx, 'NIEUWE TAKKEN EN BLADEREN', 1450, 92, C.oker, 'center', 28));
    B41_laag(ctx, Br, () => { tag(ctx, 'brandstof', 760, 720, C.koraal, 1, 'center', 36); pijl(ctx, 870, 700, 920, 650, C.koraal, 1, 4, 16); });
    B41_laag(ctx, En, () => { [[930, 560], [1010, 590], [960, 500]].forEach(([x, y], i) => energieFlits(ctx, x, y + Math.sin(t * 3 + i) * 6, 30)); }); naamBij(ctx, 'energie', '', 970, 630, En, 'center', C.koraal); },

  // ---------- Samenvatting ----------
  s18(ctx, t, q) { bg(ctx, 'schema'); const cy = 600, s = 1.1;
    const Je = q.on('Jij', 1, 0.4), Pl = q.on('plant', 1, 0.4), Bk = q.on('bladgroenkorrels', 1, 0.5), Ko = q.on('koolstofdioxide', 1, 0.4), Le = q.on('lichtenergie', 1, 0.4), Zu = q.on('zuurstof', 1, 0.4), Bo = q.on('bouwstof', 1, 0.4), Br = q.on('brandstof', 1, 0.4);
    // Noor (1,65 m = 291 px → 176 px/m) bij het raam; kamerplant ± 0,45 m op de vensterbank (0,9 m hoog)
    B41_laag(ctx, ramp(t, 0, 0.3), () => { ctx.strokeStyle = '#8FA0B5'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(140, 440); ctx.lineTo(720, 440); ctx.stroke();
      ctx.fillStyle = rgba('#86C3E8', 0.18); ctx.fillRect(460, 110, 200, 170); ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.strokeRect(460, 110, 200, 170); ctx.beginPath(); ctx.moveTo(560, 110); ctx.lineTo(560, 280); ctx.stroke();
      roundRect(ctx, 440, 280, 240, 14, 4); shape(ctx, '#8A6E54', '#AFC0D0', 1.5); });
    const r = persoon(ctx, 'noor', 300, 440, 300, { outfit: 'sport', pose: 'vasthouden', uit: 'blij', kijk: 1, t, a: Je > 0 ? 1 : 0 }); if (Je > 0 && r.handR) B41_boterham(ctx, r.handR.x, r.handR.y - 4, 18, 0.6);
    const kp = B41_kamerplant(ctx, 580, 280, 42, 0, Pl > 0 ? 1 : 0) || { blad: [586, 200] };
    zoomCircle(ctx, 900, 240, 110, kp.blad[0], kp.blad[1], 'BLADGROENKORREL', Bk, () => { B41_micro(ctx); chloroplast(ctx, 900, 240, 160, 1, -0.2); });
    const u = Ko > 0 ? 1 : 0; const toon = { glucose: q.on('glucose', 1, 0.4) * (1 - Le), zuurstof: Zu * (1 - Bo) };
    B41_laag(ctx, u, () => vergelijking(ctx, 960, cy, ['koolstofdioxide', 'water'], ['glucose', 'zuurstof'], 'lichtenergie', { u: Math.min(1, (t - q.at('koolstofdioxide')) / 2.5), schaal: s, toon }));
    const X = B41_vglX(s);
    B41_laag(ctx, Le * (1 - Zu), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 2; roundRect(ctx, X.p - 130, cy - 60, 260, 80, 12); ctx.stroke(); });
    B41_laag(ctx, Bo, () => tag(ctx, 'bouwstof', X.g - 90, cy + 130, C.oker, 1, 'center', 30)); B41_laag(ctx, Br, () => tag(ctx, 'brandstof', X.g + 110, cy + 130, C.koraal, 1, 'center', 30)); },

  // ---------- Raadsel: kamerplant in een donkere kast (blijft staan) ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const kx = 760, ky = 230, kw = 420, kh = 600; B41_vloer(ctx, ky + kh);
    const dicht = q.on('donkere', 1, 0.6) * (1 - q.on('Toch', 1, 0.6)); const slap = ramp(t, q.at('slap') - 0.3, 1.4);
    B41_kast(ctx, kx, ky, kw, kh, 1 - dicht, (sy) => { B41_kamerplant(ctx, kx + kw / 2, sy, 115, slap, 1); });
    B41_kaart(ctx, ramp(t, 0.1, 0.4), 'RAADSEL', 'Waarom wordt', 'de plant geel?', 110, 130, 560);
    const n = Math.max(1, Math.round(lerp(1, 30, clamp((t - q.at('maand')) / Math.max(0.5, q.at('Toch') - q.at('maand')), 0, 1))));
    B41_kalender(ctx, 1450, 340, 180, String(n), 'DAGEN', q.on('maand', 1, 0.4));
    B41_gieter(ctx, 1420, 780, 0.75, 0, t, q.on('water', 1, 0.4), 1);
    B41_zak(ctx, 1660, ky + kh, 150, q.on('potgrond', 1, 0.4));
    vraagteken(ctx, 1760, 330, q.on('Waarom', 1, 0.4), 130); }
});

// helpers die scènes delen
function B41_wortels(ctx, x, g, a, t) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#C9A88A'; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const an = -0.2 + i * (Math.PI + 0.4) / 8; let px = x, py = g; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(px, py);
    for (let k = 1; k <= 6; k++) { px += Math.cos(an) * 30 + Math.sin(k + i) * 10; py += Math.abs(Math.sin(an)) * 22 + 6; py = Math.min(py, g + 170); ctx.lineWidth = Math.max(1.5, 7 - k); ctx.lineTo(px, py); } ctx.stroke(); }
  ctx.restore(); }
function B41_pan(ctx, x, y, a) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 80, y); ctx.lineTo(x - 66, y + 70); ctx.lineTo(x + 66, y + 70); ctx.lineTo(x + 80, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 80, y + 12); ctx.lineTo(x + 140, y + 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 90, y); ctx.lineTo(x + 90, y); ctx.stroke(); ctx.restore(); }
// vaste linker- en bovenkant van de keuken (in s14 en s15 al bekend)
function B41_keukenVast(ctx, t, a) { B41_laag(ctx, a, () => { metaText(ctx, 'INGREDIËNTEN', 330, 200, C.grain, 'center', 28); molCO2(ctx, 260, 320, 22); naamBij(ctx, 'koolstofdioxide', '', 330, 400, 1, 'center');
  molWater(ctx, 260, 560, 24); naamBij(ctx, 'water', '', 330, 640, 1, 'center');
  lichtStralen(ctx, B41_K.x, B41_K.y - B41_K.r + 10, 140, { t, n: 3, hoek: Math.PI / 2 }); metaText(ctx, 'ENERGIE', B41_K.x + 110, 150, C.goud, 'left', 28); naamBij(ctx, 'lichtenergie', '', B41_K.x + 110, 210, 1, 'left'); }); }
// x-midden van de delen van de vergelijkingsstrook (zelfde maten als vergelijking() in teken_basis.js)
function B41_vglX(s) { const vak = 210 * s, plus = 52 * s, pb = 240 * s, x0 = 960 - (4 * vak + 2 * plus + pb) / 2;
  return { k: x0 + vak / 2, w: x0 + vak + plus + vak / 2, p: x0 + 2 * vak + plus + pb / 2, g: x0 + 2 * vak + plus + pb + vak / 2, z: x0 + 3 * vak + 2 * plus + pb + vak / 2 }; }
