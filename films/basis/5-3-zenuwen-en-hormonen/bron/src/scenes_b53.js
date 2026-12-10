// Basis biologie 5.3 · Regelen: zenuwen en hormonen — scènes per alinea (v1.0, 10 dec 2026)
// Look Schema; Macro kort in de keuken (cold open), de kantine (s09, s11) en op straat (raadsel); Micro alleen in zoomcirkels (zenuwcel, spiercel).
// Cast: de leerling (noor), de docent (visser), een klasgenoot (sam) als figurant; geen namen.
// Kleurtaal blok 5: impuls = goud flits, hormoon = paarse stipjes, suiker = oker zeshoekjes, bloed rood.

// zenuwbaan (s03–s08): ontwerp vanaf (160, 90), s = 1 → hand ± 25 cm = 190 px, dus 1 cm ≈ 7,6 px (vereenvoudigd: arm en ruggenmerg niet op dezelfde schaal, schema)
const B53_ZB = { x: 160, y: 90, s: 1 };
function B53_zb(ctx, o) { return zenuwbaan(ctx, Object.assign({}, B53_ZB, o)); }
function B53_hitte(ctx, ank, t, a = 1) { if (a <= 0.01) return; const [px, py] = ank.plaat; ctx.save(); ctx.globalAlpha *= a * 0.6; ctx.strokeStyle = C.koraal; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const bx = px - 90 + k * 55, ph = (t * 0.5 + k * 0.25) % 1; ctx.globalAlpha = a * 0.6 * (1 - ph); ctx.beginPath(); for (let q = 0; q <= 8; q++) { const yy = py - 30 - ph * 60 - q * 8, xx = bx + Math.sin(q * 0.9 + t * 3 + k) * 6; q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore(); }
// bundel zenuwcellen in een zoomcirkel (Micro): vier zenuwcellen naast elkaar, lange uitlopers samen = zenuw
function B53_bundel(ctx, cx, cy, r, t, imp) { bg(ctx, 'micro'); for (let i = 0; i < 4; i++) zenuwcel(ctx, cx - r * 0.85, cy - r * 0.42 + i * r * 0.28, r / 520, { t, seed: i * 2 + 1, L: 900, impuls: i === 1 ? imp : -1 }); }

  // lichaam van voren, ingezoomd op de buik (1,65 m = 2400 px, schema): maag rechts boven in beeld, alvleesklier erachter
function B53_body(ctx, t, q, o = {}) { bg(ctx, 'schema'); const h = 2000, HH = h / 7.3, top = 500 - 2.6 * HH, yb = top + h;
  const A0 = lichaamOrganen(ctx, 0, yb, h, { a: 0 }); const cx = 1000 - A0.romp[0];
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 880); ctx.clip();
  const A = lichaamOrganen(ctx, cx, yb, h, { t, hoofd: 'dicht', stelsels: { zenuw: 0, adem: 0.35, uitsch: 0.3, bloed: 0.5, spijs: 1, hormoon: 1 }, licht: 'alvleesklier', dimRest: 0.6 });
  ctx.restore(); return A; }
// labels maag en alvleesklier direct naast het orgaan
function B53_orgLabels(ctx, A, aM, aK) { const HH = A.HH; naamBij(ctx, 'maag', '', A.maag[0] + 0.42 * HH, A.maag[1] - 0.18 * HH, aM, 'left'); naamBij(ctx, 'alvleesklier', '', A.alvleesklier[0] + 0.25 * HH, A.alvleesklier[1] + 0.38 * HH, aK, 'left', C.goud); }

function B53_split(ctx, t, q, kant) {
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960, 120); ctx.lineTo(960, 820); ctx.stroke();
    // links: zenuw (zenuwbaan klein); in s15 één flits die meteen voorbij is
    const zL = kant === 'zenuw', tF = zL ? q.at('snel') - 0.4 : -9; const imp = zL ? clamp((t - tF) / 1.1, -1, 1) : 1;
    B53_laag(ctx, 1, () => zenuwbaan(ctx, { x: 70, y: 200, s: 0.62, t, impuls: zL && t >= tF && imp < 1 ? imp : -1, trek: zL ? ease(clamp((t - tF - 1.1) / 0.4, 0, 1)) : 0, licht: zL && t > tF + 1.0 ? 'spier' : null }));
    metaText(ctx, 'ZENUW', 480, 170, zL ? C.goud : C.text2, 'center', 34); if (zL) { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; roundRect(ctx, 40, 130, 880, 700, 18); ctx.stroke(); }
    const L = [['snel', 'snel'], ['kort', 'kort'], ['plek', 'één plek']];
    L.forEach(([w, s], i) => regel(ctx, s, 160 + i * 250, 790, zL ? q.on(w, 1, 0.4) : 1, C.goud, 44, 'left', 700));
    // rechts: hormoon (lichaam 1,65 m = 560 px) met paarse stipjes overal in het bloed (niet bij het hart)
    const hR = kant === 'hormoon';
    B53_laag(ctx, 1, () => { const A = lichaamOrganen(ctx, 1440, 740, 560, { t, hoofd: 'dicht', stelsels: { zenuw: 0, adem: 0.3, uitsch: 0.3, spijs: 0.4, bloed: 0.7, hormoon: 1 } });
      const HH = A.HH, [rx, ry] = A.romp, Ov = hR ? q.on('overal', 1, 0.8) : 0;
      for (let i = 0; i < 26; i++) { const w = wander(i + 130, t, 3, 0.25); const k = i < 6 ? 1 : Ov; const [sx, sy] = B53_binnen(A, i);
        B53_stip(ctx, sx + w.x, sy + w.y, 6, C.paars, k); } });
    metaText(ctx, 'HORMOON', 1440, 170, hR ? C.paars : C.text2, 'center', 34); if (hR) { ctx.strokeStyle = C.paars; ctx.lineWidth = 3; roundRect(ctx, 1000, 130, 880, 700, 18); ctx.stroke(); }
    const R2 = [['duurt', 'langzamer'], ['werken', 'langer'], ['overal', 'overal']];
    R2.forEach(([w, s], i) => regel(ctx, s, 1040 + i * 280, 790, hR ? q.on(w, 1, 0.4) : 0, C.paars, 44, 'left', 700));
  }

// punt binnen het lichaam (romp, armen niet, benen) voor hormoonstipjes; i = index
function B53_binnen(A, i) { const HH = A.HH, [rx, ry] = A.romp, k = i % 5;
  if (k < 3) return [rx + (hash(i * 3 + 1) - 0.5) * 1.1 * HH, ry - 0.5 * HH + hash(i * 5 + 2) * 1.5 * HH]; // romp
  const z = k === 3 ? -1 : 1; return [rx + z * (0.3 + (hash(i * 7) - 0.5) * 0.12) * HH, ry + 1.7 * HH + hash(i * 11) * 2.8 * HH]; } // benen
// meereizende impuls in de zenuwbaan (trek 0): punt op de gevoelszenuw bij impuls 0..0.5
const B53_ZIN = [[96, 514], [160, 502], [250, 486], [350, 410], [460, 382], [640, 360], [800, 352], [950, 380], [1096, 430]].map(p => [p[0] + 160, p[1] + 90]);
function B53_flitsPos(imp) { return B53_langs(B53_ZIN, clamp(imp / 0.5, 0, 1)); }

Object.assign(SCENES, {
  title(ctx, t) { bg(ctx, 'schema'); // zenuwcel met impuls en een paar paarse hormoonstipjes; schema, niet op schaal
    zenuwcel(ctx, 1080, 640, 0.7, { t, impuls: (t * 0.35) % 1 });
    for (let i = 0; i < 9; i++) { const w = wander(i + 40, t, 30, 0.2); B53_stip(ctx, 1220 + (i % 3) * 140 + w.x, 300 + Math.floor(i / 3) * 70 + w.y, 11, C.paars, 0.9); }
  },

  // ---------- Cold open (Macro: keuken; 1 cm = 3,4 px: Noor 1,65 m = 560 px, aanrecht 90 cm, pan 25 cm, steel 18 cm) ----------
  s01(ctx, t, q) { const u = 3.4, vy = 860;
    const k = B53_keuken(ctx, t, u, vy, { kx: 1080 });
    B53_klok(ctx, 560, 210, 70, 7, 30, 1); naamBij(ctx, 'half acht', '', 560, 330, q.on('Half', 1, 0.4), 'center');
    // tijd: 0 → 'eerder': hand boven de pan (al teruggetrokken); daarna spoelt het beeld terug tot de vingers het handvat raken
    const T0 = q.at('eerder') - 0.2, Tr = ease(clamp((t - T0) / 1.6, 0, 1));
    const hoog = [1.15, 1.75], laag = [1.3, 0.1], arm = [lerp(hoog[0], laag[0], Tr), lerp(hoog[1], laag[1], Tr)];
    const r = persoon(ctx, 'noor', k.handvat[0] - 150, vy, 560, { zij: true, kijk: 1, arm, uit: Tr > 0.5 ? 'neutraal' : 'verbaasd', t });
    B53_terug(ctx, 150, 120, B53_fase(t, T0, T0 + 1.8, 0.25));
    const Au = B53_fase(t, q.at('au'), T0 + 0.1, 0.25);
    B53_spreek(ctx, r.hoofd ? r.hoofd.x - 40 : 700, 260, 200, 110, 'Au!', r.hoofd ? r.hoofd.x + 30 : 760, r.hoofd ? r.hoofd.y - 40 : 380, Au, 54);
    const Pz = q.on('Hoe', 1, 0.4);
    B53_laag(ctx, Pz, () => { B53_kaart(ctx, 1060, 130, 720, 150, 1, C.goud); text(ctx, 'Wat ging er eerst?', 1420, 228, fTitel(56), C.text, 'center'); });
  },

  // ---------- H1 Mee met de impuls (schema zenuwbaan; camera rijdt mee) ----------
  s03(ctx, t, q) { bg(ctx, 'schema');
    const A0 = B53_zb(ctx, { a: 0 }); const cam = B53_cam(A0.hand[0] + 60, A0.hand[1] - 60, 1.8, 900, 470);
    B53_inCam(ctx, cam, () => { B53_zb(ctx, { t }); B53_hitte(ctx, A0, t, 0.4 + 0.6 * q.on('hitte', 1, 0.5)); });
    const [zx, zy] = cam.P(A0.zintuig); const Z = q.on('zintuig', 1, 0.4);
    B53_laag(ctx, Z, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(zx, zy, 34, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'zintuig', 'huid van je vingers', zx - 10, zy - 120, Z, 'center', C.goud);
  },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const A0 = B53_zb(ctx, { a: 0 }); const cam = B53_cam(A0.hand[0] + 160, A0.hand[1] - 120, 1.4, 760, 520);
    const imp = 0.13 * ease(clamp((t - q.at('vertrekt')) / 2.5, 0, 1)) - (t < q.at('vertrekt') ? 1.2 : 0);
    B53_inCam(ctx, cam, () => B53_zb(ctx, { t, impuls: imp, licht: B53_fase(t, q.at('zenuw'), q.at('bundel') + 1.2, 0.3) > 0.5 ? 'zenuwIn' : null }));
    const pz = cam.P([A0.hand[0] + 230, A0.hand[1] - 90]);
    naamBij(ctx, 'zenuw', '', pz[0], pz[1] - 40, q.on('zenuw', 1, 0.4), 'center');
    // zoomcirkel: een zenuw is een bundel lange zenuwcellen; een impuls loopt langs één uitloper
    const cx = 1420, cy = 330, rr = 250, Zc = q.on('bundel', 1, 0.5);
    const ie = ((t - q.at('elektrisch')) * 0.45) % 1; const ii = t >= q.at('elektrisch') ? ie : -1;
    zoomCircle(ctx, cx, cy, rr, pz[0], pz[1], '', Zc, () => B53_bundel(ctx, cx, cy, rr, t, ii));
    naamBij(ctx, 'zenuwcellen', 'samen een zenuw', cx, cy + rr + 60, Zc, 'center');
    const Ip = q.on('elektrisch', 1, 0.4); if (imp >= 0) { const fp = cam.P(B53_flitsPos(imp)); naamBij(ctx, 'impuls', 'elektrisch signaal', fp[0], fp[1] - 70, Ip, 'center', C.goud); }
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    const A0 = B53_zb(ctx, { a: 0 }); const m = ease(clamp((t - q.at('schiet')) / Math.max(1, q.at('ruggenmerg') - q.at('schiet') + 0.4), 0, 1));
    const cam = B53_cam(lerp(A0.hand[0] + 160, 790, m), lerp(A0.hand[1] - 120, 450, m), lerp(1.4, 1.0, m), lerp(760, 960, m), lerp(520, 450, m));
    const imp = lerp(0.13, 0.5, ease(clamp((t - q.at('schiet')) / Math.max(1, q.at('ruggenmerg') - q.at('schiet')), 0, 1)));
    B53_inCam(ctx, cam, () => B53_zb(ctx, { t, impuls: imp, licht: q.on('loopt', 1, 0.3) > 0.5 && t < q.at('hersenen') + 0.2 ? 'ruggenmerg' : null }));
    { const fp = cam.P(B53_flitsPos(imp)); naamBij(ctx, 'impuls', '', fp[0], fp[1] - 60, 1 - q.on('loopt', 1, 0.5), 'center', C.goud); }
    const [rx, ry] = cam.P(A0.ruggenmerg), [hx, hy] = cam.P(A0.hersenen);
    naamBij(ctx, 'ruggenmerg', '', rx + 90, ry + 120, q.on('ruggenmerg', 1, 0.4), 'left');
    naamBij(ctx, 'hersenen', '', hx + 200, hy + 70, q.on('hersenen', 1, 0.4), 'left');
  },

  // vraag 1: de flits staat stil in het ruggenmerg; de weg omhoog en de weg terug zijn even grijs (niets licht op)
  s06(ctx, t, q) { bg(ctx, 'schema');
    const A0 = B53_zb(ctx, { a: 0 }); B53_zb(ctx, { t, impuls: 0.5 });
    naamBij(ctx, 'ruggenmerg', '', A0.ruggenmerg[0] + 90, A0.ruggenmerg[1] + 120, 1, 'left');
    naamBij(ctx, 'hersenen', '', A0.hersenen[0] + 200, A0.hersenen[1] + 70, 1, 'left');
  },

  s08(ctx, t, q) { bg(ctx, 'schema'); B53_antw(ctx, 'antwoord a: het ruggenmerg stuurt hem terug');
    const A0 = B53_zb(ctx, { a: 0 });
    const tN = q.at('nieuwe'), tS = q.at('armspier') + 0.2;
    const imp = t < tN ? -1 : lerp(0.5, 1, ease(clamp((t - tN) / Math.max(1, tS - tN), 0, 1)));
    const trek = ease(clamp((t - q.at('weg')) / 0.5, 0, 1)), her = ease(clamp((t - q.at('daarna')) / 1.6, 0, 1));
    B53_zb(ctx, { t, impuls: imp, trek, hersen: t >= q.at('daarna') ? her : 0, licht: B53_fase(t, q.at('samen'), q.at('weg') + 0.8, 0.3) > 0.5 ? 'spier' : null });
    // de eerste flits dooft in het ruggenmerg; een nieuwe flits start daar
    const [ix, iy] = [A0.ruggenmerg[0] - 24, A0.zenuwIn[1] + 130]; const oud = 1 - ramp(t, tN - 0.6, 0.8);
    B53_laag(ctx, oud, () => { ctx.fillStyle = rgba(C.goud, 0.5); ctx.beginPath(); ctx.arc(ix, iy, 20, 0, 6.283); ctx.fill(); });
    const Nw = B53_fase(t, tN, tS + 0.3, 0.3); B53_laag(ctx, Nw, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ix, iy + 26, 34 + 8 * Math.sin(t * 6), 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'nieuwe impuls', '', ix - 60, iy + 110, Nw, 'right', C.goud);
    naamBij(ctx, 'ruggenmerg', '', A0.ruggenmerg[0] + 90, A0.ruggenmerg[1] + 120, 1, 'left');
    naamBij(ctx, 'armspier', '', A0.spier[0], A0.spier[1] - 70, q.on('armspier', 1, 0.4), 'center');
    tag(ctx, 'reflex: zonder nadenken', 640, 760, C.goud, q.on('reflex', 1, 0.4), 'center', 36);
    const Pn = ramp(t, q.at('daarna') + 1.4, 0.3); const [hx, hy] = A0.hersenen;
    naamBij(ctx, 'hersenen', '', hx + 200, hy + 70, 1, 'left');
    B53_spreek(ctx, hx - 430, hy + 10, 170, 100, 'au', hx - 175, hy + 60, Pn, 50);
  },

  // ---------- H2 Mee met het bloed ----------
  // kantine: 1 cm = 3,4 px (Noor 1,65 m = 560 px, tafel 75 cm hoog en 160 cm breed, boterham 10 cm = 34 px)
  s09(ctx, t, q) { const u = 3.4, vy = 860, tA = q.at('Achter') - 0.15; const kant = 1 - ramp(t, tA, 0.3);
    if (kant > 0.01) { B53_laag(ctx, 1, () => { const k = B53_kantine(ctx, u, vy); const top = vy - 75 * u;
      const rN = persoon(ctx, 'noor', 830, vy, 560, { pose: 'zit', tafel: top, kijk: 1, uit: 'neutraal', t });
      persoon(ctx, 'sam', 1110, vy, 560, { pose: 'zit', tafel: top, kijk: -1, uit: 'neutraal', t });
      B53_tafel(ctx, 960, vy, u, 160 * u);
      const hap = ramp(t, q.at('boterham') + 0.3, 0.4); const bh = rN.handR || { x: 880, y: top - 10 };
      B53_boterham(ctx, bh.x, bh.y - 30 - 40 * Math.sin(Math.PI * clamp((t - q.at('boterham')) / 1.2, 0, 1)), u, 1, hap);
      persoon(ctx, 'visser', 1480, vy, 570, { kijk: -1, uit: 'neutraal', t });
      naamBij(ctx, 'in de pauze', '', 960, 90, q.on('pauze', 1, 0.4), 'center', C.goud);
      // suiker in het bloed: oker zeshoekjes in een zoomcirkel naast Noor (bloedvat, niet op schaal)
      const Su = q.on('suiker', 1, 0.4), cx = 330, cy = 360, rr = 170;
      zoomCircle(ctx, cx, cy, rr, 830, top - 150, '', Su, () => { bg(ctx, 'micro'); ctx.fillStyle = rgba('#D9544A', 0.25); ctx.fillRect(cx - rr, cy - rr * 0.45, 2 * rr, rr * 0.9);
        for (let i = 0; i < 9; i++) { const w = wander(i + 5, t, 8, 0.4), xx = cx - rr + ((i * 47 + t * 40) % (2 * rr)); B53_suiker(ctx, xx, cy - rr * 0.3 + (i % 3) * rr * 0.3 + w.y, 12, 1, i + t * 0.3); } });
      naamBij(ctx, 'suiker', 'in je bloed (vergroot)', cx, cy + rr + 50, Su, 'center', C.oker);
    }, kant); }
    if (kant < 0.99) B53_laag(ctx, 1 - kant, () => { const A = B53_body(ctx, t, q); B53_orgLabels(ctx, A, q.on('maag', 1, 0.4), q.on('alvleesklier', 1, 0.4)); });
  },

  s10(ctx, t, q) { const A = B53_body(ctx, t, q); const [ax, ay] = A.alvleesklier, [dx, dy] = A.dunneDarm, HH = A.HH;
    B53_orgLabels(ctx, A, 1, 1);
    // suiker uit de darm in het bloed (oker), binnen de buik
    for (let i = 0; i < 10; i++) { const ph = (t * 0.18 + hash(i * 3)) % 1, x0 = dx + (hash(i * 5) - 0.5) * 0.9 * HH, y0 = dy + 0.2 * HH - hash(i * 7) * 0.4 * HH; B53_suiker(ctx, x0 + Math.sin(ph * 6 + i) * 8, y0 - ph * 0.3 * HH, 10, 0.9 * Math.sin(Math.PI * ph), i + t * 0.4); }
    // insuline: paarse stipjes uit de alvleesklier, blijven binnen de romp
    const tI = q.at('insuline'); if (t > tI) for (let i = 0; i < 14; i++) { const ph = ((t - tI) * 0.22 + i / 14) % 1, an = hash(i * 11) * 6.283, d = 0.12 * HH + ph * 0.45 * HH; B53_stip(ctx, ax - 0.1 * HH + Math.cos(an) * d, ay + Math.sin(an) * d * 0.7, 9, C.paars, ramp(t, tI + i * 0.08, 0.3) * (1 - ph * 0.6)); }
    const LX = A.romp[0] + 1.75 * HH;
    tag(ctx, 'insuline', LX, ay - 0.1 * HH, C.paars, q.on('insuline', 1, 0.3), 'left', 34);
    tag(ctx, 'een hormoon', LX, ay + 0.55 * HH, C.paars, q.on('stof', 2, 0.3), 'left', 34);
    tag(ctx, 'een hormoonklier', LX, ay + 1.2 * HH, C.goud, q.on('orgaan', 1, 0.3), 'left', 34);
  },

  s11(ctx, t, q) { const u = 3.4, vy = 860; B53_kantine(ctx, u, vy); const top = vy - 75 * u;
    const P1 = B53_fase(t, 0, q.at('Nee') - 0.1, 0.3), Nee = q.on('Nee', 1, 0.3);
    const rN = persoon(ctx, 'noor', 830, vy, 560, { pose: 'zit', tafel: top, kijk: 1, uit: 'neutraal', t });
    const rS = persoon(ctx, 'sam', 1110, vy, 560, { pose: 'zit', tafel: top, kijk: 1, uit: P1 > 0.5 ? 'praat' : 'denkt', t });
    B53_tafel(ctx, 960, vy, u, 160 * u);
    B53_boterham(ctx, (rN.handR || { x: 880 }).x, top - 40, u, 1, 1);
    const rV = persoon(ctx, 'visser', 1480, vy, 570, { kijk: -1, pose: 'staan', uit: Nee > 0.5 && t < q.at('maaltijd') + 0.6 ? 'praat' : 'blij', t });
    const sh = rS.hoofd || { x: 1110, y: 430 }, vh = rV.hoofd || { x: 1480, y: 330 };
    B53_spreek(ctx, 500, 120, 640, 140, 'Hormonen? Dat is toch', sh.x - 10, sh.y - 60, P1, 36, 'iets van de puberteit?');
    B53_spreek(ctx, 1180, 90, 700, 150, 'Nee! Je maakt elke dag hormonen.', vh.x - 20, vh.y - 70, Nee, 36, 'Insuline na elke maaltijd.');
  },

  // vraag 2: alleen alvleesklier met paarse stipjes en de beenspier; geen bloedvat, geen zenuw, geen ruggenmerg
  // lichaam 1,65 m = 780 px (1 cm ≈ 4,7 px, schema)
  s12(ctx, t, q) { bg(ctx, 'schema'); const cx = 760, yb = 860, h = 780;
    const A = lichaamOrganen(ctx, cx, yb, h, { t, hoofd: 'dicht', stelsels: { zenuw: 0, bloed: 0, adem: 0.3, uitsch: 0.3, spijs: 0.5, hormoon: 1 }, licht: 'alvleesklier', dimRest: 0.6 });
    const sp = B53_beenSpier(ctx, A, 1, q.on('spier', 1, 0.3));
    const [ax, ay] = A.alvleesklier; for (let i = 0; i < 6; i++) { const w = wander(i + 70, t, 6, 0.5), an = i * 1.05; B53_stip(ctx, ax + Math.cos(an) * 26 + w.x, ay + Math.sin(an) * 16 + w.y, 6, C.paars, 0.95); }
    naamBij(ctx, 'alvleesklier', 'insuline', ax + 210, ay - 10, 1, 'left', C.goud);
    naamBij(ctx, 'spier', 'in je been', sp[0] + 170, sp[1], q.on('spier', 1, 0.4), 'left');
  },

  s14(ctx, t, q) { bg(ctx, 'schema'); B53_antw(ctx, 'antwoord c: via het bloed'); const cx = 760, yb = 860, h = 780;
    const B = q.on('bloed', 1, 0.5);
    const A = lichaamOrganen(ctx, cx, yb, h, { t, hoofd: 'dicht', stelsels: { zenuw: 0, bloed: 0.25 + 0.75 * B, adem: 0.3, uitsch: 0.3, spijs: 0.5, hormoon: 1 }, licht: 'alvleesklier', dimRest: 0.6 });
    const sp = B53_beenSpier(ctx, A, 1, q.on('spier', 2, 0.3));
    const R = B53_bloedRoute(A), tD = q.at('draagt'), tS = q.at('spier', 1);
    // één paars stipje drijft rustig met het bloed van de alvleesklier naar de beenspier
    const u = ease(clamp((t - tD) / Math.max(2, tS - tD), 0, 1)); const [px, py] = B53_langs(R, u);
    if (t > q.at('insuline') - 0.2) B53_stip(ctx, px, py, 9, C.paars, 1);
    // ook overal elders in het lichaam paarse stipjes
    const He = q.on('hele', 1, 0.8), HH = A.HH, [rx, ry] = A.romp;
    for (let i = 0; i < 22; i++) { const w = wander(i + 90, t, 4, 0.3); const [sx, sy] = B53_binnen(A, i); B53_stip(ctx, sx + w.x, sy + w.y, 6, C.paars, He * 0.85); }
    tag(ctx, 'langzamer dan een impuls', px + 160, py - 30, C.paars, B53_fase(t, q.at('langzamer'), q.at('spier', 1) + 0.2, 0.3), 'left', 30);
    // zoomcirkel bij de spier: insuline hecht aan de spiercellen, suiker gaat uit het bloed de cellen in
    const zc = 1450, zy = 450, zr = 300, Zm = q.on('spier', 1, 0.5);
    const fase = lerp(0.55, 1, ease(clamp((t - q.at('spier', 1)) / Math.max(1.5, q.at('daalt') - q.at('spier', 1) + 0.5), 0, 1)));
    zoomCircle(ctx, zc, zy, zr, sp[0], sp[1], '', Zm, () => { bg(ctx, 'micro'); hormoonRoute(ctx, { x: zc - 1270 * 0.55, y: zy - 300 * 0.55, s: 0.55, t, fase, klier: 'klier' }); });
    naamBij(ctx, 'spiercel', 'neemt suiker op', zc, zy + zr + 50, q.on('suiker', 1, 0.4) * Zm, 'center', C.oker);
  },

  // ---------- H3 Twee ritten (split screen, geen tijdas of klok) ----------
  s15(ctx, t, q) { bg(ctx, 'schema'); B53_split(ctx, t, q, 'zenuw'); },
  s16(ctx, t, q) { bg(ctx, 'schema'); B53_split(ctx, t, q, 'hormoon'); },
  // ---------- Samenvatting ----------
  s17(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'Zo regelt je lichaam', 120, 170, fTitel(56), C.text, 'left');
    const Z = q.on('zenuw', 1, 0.4), Hk = q.on('hormoonklier', 1, 0.4);
    const route = (y, items, col, a) => B53_laag(ctx, a, () => { let x = 120; ctx.font = fTekst(40, 700); items.forEach((s, i) => { text(ctx, s, x, y, fTekst(40, 700), col, 'left'); x += ctx.measureText(s).width + 20; if (i < items.length - 1) { pijl(ctx, x, y - 13, x + 50, y - 13, col, 1, 4, 14); x += 70; } }); });
    route(300, ['zintuig', 'zenuw', 'ruggenmerg of hersenen', 'zenuw', 'spier'], C.goud, Z);
    B53_laag(ctx, q.on('elektrisch', 1, 0.4), () => text(ctx, 'impuls: elektrisch, snel en kort', 120, 370, fTekst(36, 600), C.text, 'left'));
    B53_laag(ctx, q.on('reflex', 1, 0.4), () => text(ctx, 'reflex: via je ruggenmerg, zonder nadenken', 120, 430, fTekst(36, 600), C.text, 'left'));
    route(560, ['hormoonklier', 'bloed', 'orgaan'], C.paars, Hk);
    B53_laag(ctx, q.on('langzamer', 1, 0.4), () => text(ctx, 'hormoon: langzamer, maar werkt langer', 120, 630, fTekst(36, 600), C.text, 'left'));
    // klein beeld rechts: flits en stipjes
    zenuwcel(ctx, 1250, 470, 0.5, { t, impuls: Z > 0.5 ? (t * 0.5) % 1 : -1, a: 0.9 });
    for (let i = 0; i < 6; i++) { const w = wander(i + 20, t, 14, 0.3); B53_stip(ctx, 1300 + i * 80 + w.x, 600 + (i % 2) * 40 + w.y, 10, C.paars, Hk); }
  },

  // ---------- Raadsel (Macro: straat; 1 cm = 2,6 px: Noor 1,65 m = 430 px, fiets 1,8 m = 470 px, auto 4,2 m = 1090 px) ----------
  s18(ctx, t, q) { const u = 2.6, vy = 700; B53_straat(ctx, u, vy);
    // twee rijstroken: de auto op de verre strook (achter de fiets getekend, dekt haar nooit af), de fiets op de dichte strook
    const tA = q.at('auto'), tO = q.at('opzij'), tV = q.at('voorbij');
    const ax = t < tA - 0.3 ? 2700 : lerp(2150, 1300, ease(clamp((t - tA + 0.3) / Math.max(0.8, tO - tA + 0.6), 0, 1))) - Math.max(0, t - tO - 0.3) * 1100;
    B53_auto(ctx, ax, vy - 6 * u, u, -1, t, 1);
    // fiets rijdt naar het midden; bij 'opzij' stuurt ze duidelijk weg van de auto (naar voren in beeld) en daarna terug
    const fx = lerp(330, 820, ease(clamp(t / Math.max(1, tO + 1.5), 0, 1))) + Math.max(0, t - tO - 1.5) * 4;
    const uit = ramp(t, tO - 0.2, 0.35) * (1 - ramp(t, tV + 0.6, 1.2));
    const fy = vy + 30 * u + uit * 36 * u;
    const fiets = B53_fiets(ctx, fx, fy, u, 1, t, 1);
    const rN = persoon(ctx, 'noor', fiets.zadel[0] + 6 * u, fiets.trap[1] + 14 * u, 430, { zij: true, kijk: 1, pose: 'zit', zitHoogte: fiets.trap[1] + 14 * u - fiets.zadel[1], tafel: fiets.stuur[1], reik: 1.15, uit: t > tO - 0.2 ? 'verbaasd' : 'neutraal', t });
    // hartje klopt nog snel, blijft tot het einde
    const Hb = q.on('bonkt', 1, 0.4); const klop = Math.max(0, Math.sin(t * 2 * Math.PI * 2.2));
    if (rN.hoofd) B53_hartje(ctx, rN.hoofd.x + 6, rN.hoofd.y + 105, 1.25, klop, Hb);
    // raadselkaart bovenin, vrij van de fiets
    B53_kaart(ctx, 900, 70, 960, 160, 1, C.goud); metaText(ctx, 'RAADSEL', 940, 116, C.goud, 'left', 30);
    B53_laag(ctx, 1 - q.on('Waarom', 1, 0.4), () => text(ctx, 'Snel opzij, en dan?', 940, 180, fTekst(42, 700), C.text, 'left'));
    B53_laag(ctx, q.on('Waarom', 1, 0.4), () => text(ctx, 'Waarom reageer je in een flits?', 940, 168, fTekst(38, 700), C.text, 'left'));
    B53_laag(ctx, q.on('waarom', 2, 0.4), () => text(ctx, 'Waarom bonkt je hart daarna zo lang?', 940, 210, fTekst(38, 700), C.text, 'left'));
  },
});
