// Basis biologie 8.1 · Onderzoek opzetten — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema; Macro alleen in de cold open (keuken), Micro alleen in de zoomcirkel van s03 (gistcellen).
// Cast: de leerling (noor, practicum), de docent (visser, practicum), twee klasgenoten (sam, bilal) als figuranten in het raadsel; geen namen.
// Kleurtaal blok 8: teal = wat je verandert, koraal = wat je meet, grijs = wat je gelijk houdt, goud = focus.
// Meetwaarden (hoogte van de ballon boven de hals, voorbeeldmetingen, gelijk aan 8.2): 10 °C ± 4 cm, 30 °C ± 22 cm, 50 °C ± 2 cm.

// gistFles: ballon = hoogte in cm (doorsnede ≈ 0,55 × hoogte, < 3 = slap vel). 30 °C: de twee goede ballonnen staan buiten (4,4 en 21,8 cm), de lekke in het midden,
// zodat twee ballonnen van ± 12 cm doorsnede elkaar niet raken. 50 °C: plat hangend (B81_platteBallon).
const B81_BEELD = [[4, 4.4, 3.7], [6, 22, 21], [2, 2, 2]]; // [bak][fles: midden, links, rechts]; [1][0] = de lekke ballon
// bovenband met de drie soorten variabelen (s09–s11)
function B81_band(ctx, A) {
  const K = [[C.teal, 'onafhankelijke variabele', 'verander je'], [C.koraal, 'afhankelijke variabele', 'meet je'], [B81.grijs, 'houd je gelijk', A[3] || '']];
  K.forEach(([col, naam, meta], i) => B81_laag(ctx, A[i], () => { const x = [110, 650, 1190][i]; text(ctx, naam, x, 215, fTekst(44, 700), col, 'left'); if (meta) metaText(ctx, meta, x, 260, col, 'left', 28); }));
}

Object.assign(SCENES, {
  title(ctx, t) { // schaal 1 cm = 18 px: bak 30 cm, fles 14 cm
    const bx = 1290, yb = 780; const b = 22 * ease(clamp((t - 0.8) / 3, 0, 1));
    B81_fles(ctx, bx + 13 * 18, yb - 6, 0.9, { ballon: b, t });
    waterbak(ctx, bx, yb, 540, 360, { temp: 30, warm: 0.5 });
  },

  // ---------- Cold open (Macro: keuken; 1 cm = 8 px: kom 24 cm = 192 px, raam 80 cm = 640 px, radiator 80 cm) ----------
  s01(ctx, t, q) {
    const Wm = q.on('verwarming', 1, 0.4), Ko = q.on('koude', 1, 0.4), U = q.on('uur', 1, 0.5), Wt = q.on('warmte', 1, 0.5);
    const k = B81_keuken(ctx, t, { warmA: 0.55 + 0.45 * Wt, koudA: 1 });
    const groei = ease(clamp((t - q.at('uur')) / 2.2, 0, 1));
    B81_kom(ctx, 440, 560, 192, 0.5, 1); // koud: blijft vrijwel plat
    B81_kom(ctx, 1420, 560, 192, 0.5 + 0.75 * groei, 1, { gaatjes: groei > 0.3 }); // warm: duidelijk twee keer zo hoog
    tag(ctx, 'koud', 440, 380, C.teal, Ko, 'center', 34);
    tag(ctx, 'warm', 1420, 380, C.koraal, Wm, 'center', 34);
    // klok: een uur verstrijkt
    B81_klok(ctx, 960, 470, 54, clamp((t - q.at('uur')) / 2.2, 0, 1));
    tag(ctx, 'een uur later', 960, 590, C.goud, U, 'center', 30);
    const Pz = q.on('zoek', 1, 0.5);
    B81_laag(ctx, Pz, () => { B81_kaart(ctx, 680, 120, 560, 200, 1, C.goud); text(ctx, 'Hoe zoek je', 960, 200, fTitel(60), C.text, 'center'); text(ctx, 'dat uit?', 960, 275, fTitel(60), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // kom 1 cm = 14 px (24 cm = 336 px); zoomcirkel: gistcellen ± 5–10 µm, suiker en gas niet op schaal
  s03(ctx, t, q) { bg(ctx, 'schema');
    const R = q.on('rijzen', 1, 1.5); const kom = B81_kom(ctx, 420, 720, 336, 1.1 + 1.0 * R, 1, { gaatjes: R > 0.3 });
    const cx = 1250, cy = 440, r = 320, Z = ramp(t, 0.2, 0.5);
    const Su = q.on('suiker', 1, 0.5), Ga = q.on('gas', 1, 0.5);
    const cel = i => { const an = hash(i * 7 + 3) * 6.283, dd = Math.sqrt(hash(i * 7 + 4)) * r * 0.72, w = wander(i + 200, t, 5, 0.3); return [cx + Math.cos(an) * dd + w.x, cy + Math.sin(an) * dd + w.y, r * (0.12 + 0.05 * hash(i * 7 + 5))]; };
    zoomCircle(ctx, cx, cy, r, kom.deeg[0] + 40, kom.deeg[1], 'GISTCELLEN · VERGROOT', Z, () => { bg(ctx, 'micro');
      ctx.fillStyle = rgba('#E6CF9E', 0.06); ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      gistCellen(ctx, cx, cy, r, { t, n: 9 });
      // suiker (zeshoekjes) drijft naar de cellen en verdwijnt erin
      for (let k = 0; k < 12; k++) { const [gx, gy] = cel(k % 9); const ph = ((t - q.at('suiker')) * 0.28 + hash(k * 13)) % 1; if (t < q.at('suiker')) break;
        const sx = cx + (hash(k * 5 + 1) - 0.5) * 2 * r, sy = cy + (hash(k * 5 + 2) - 0.5) * 2 * r; const e = ease(ph);
        B81_suikerMol(ctx, lerp(sx, gx, e), lerp(sy, gy, e), 11, Su * (1 - ramp(ph, 0.8, 0.2)), k + t * 0.5); }
      // gas: belletjes komen uit de cellen en stijgen op
      if (t > q.at('gas')) for (let k = 0; k < 14; k++) { const [gx, gy, rr] = cel(k % 9); const ph = ((t - q.at('gas')) * 0.32 + hash(k * 17)) % 1;
        B81_bel(ctx, gx + rr * 0.6 + Math.sin(ph * 7 + k) * 8, gy - rr * 0.6 - ph * 220, 10 + 8 * hash(k), Ga * (1 - 0.7 * ph)); }
    });
    let li = 0; for (let i = 1; i < 9; i++) if (cel(i)[0] > cel(li)[0]) li = i; const [lx, ly] = cel(li);
    naamBij(ctx, 'gistcel', 'één cel', cx + r + 16, ly + 4, q.on('schimmel', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'suiker', '', 1490, 220, Su * Z, 'left', C.oker);
    naamBij(ctx, 'gas', '', 1500, 690, Ga * Z, 'left', B81.gas);
    naamBij(ctx, 'deeg', '', 420, 790, 1, 'center');
  },

  // lokaal: leerling 1,65 m = 600 px (1 cm = 3,6 px), tafel 90 cm = 327 px, fles 14 cm = 51 px; zoomcirkel 1 cm = 22 px
  s04(ctx, t, q) { bg(ctx, 'schema');
    const vy = 860, tafelY = vy - 327, fx = 720;
    ctx.save(); ctx.fillStyle = '#3A4A66'; ctx.fillRect(500, tafelY, 440, 18); ctx.fillStyle = '#2E3C56'; ctx.fillRect(520, tafelY + 18, 14, vy - tafelY - 18); ctx.fillRect(906, tafelY + 18, 14, vy - tafelY - 18); ctx.restore();
    const Wa = q.on('water', 1, 0.8), Bl = q.on('ballon', 1, 0.4), groei = ease(clamp((t - q.at('meer')) / 2.6, 0, 1)), b = 22 * groei;
    const fles = (x, yb, s) => { B81_glas(ctx, x, yb, s, 1 - Wa); if (Bl < 0.5) B81_fles(ctx, x, yb, s, { zonder: true, a: Wa }); else B81_fles(ctx, x, yb, s, { ballon: b, t }); };
    fles(fx, tafelY, 0.182);
    persoon(ctx, 'noor', 380, vy, 600, { outfit: 'practicum', pose: 'staan', kijk: 1, uit: groei > 0.5 ? 'blij' : 'neutraal', t });
    const cx = 1340, cy = 440, r = 330, Z = q.on('fles', 1, 0.5);
    zoomCircle(ctx, cx, cy, r, fx, tafelY - 30, '', Z, () => { bg(ctx, 'schema');
      fles(1470, 710, 0.8); // zoom: 1 cm = 16 px, ballon 22 cm hoog ± 12 cm breed past in de cirkel
      B81_gistZakje(ctx, 1150, 300, 0.9, q.on('gist', 1, 0.4));
      B81_suiker(ctx, 1150, 470, 0.9, q.on('suiker', 1, 0.4));
      B81_maatbeker(ctx, 1150, 650, 0.9, q.on('water', 1, 0.4) * (1 - 0.6 * Wa));
    });
    naamBij(ctx, 'gist', '', 1205, 310, q.on('gist', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'suiker', '', 1215, 470, q.on('suiker', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'water', '', 1200, 640, q.on('water', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'ballon', '', 1600, 330, Bl * Z, 'left');
    B81_laag(ctx, q.on('groter', 1, 0.4) * Z, () => metaText(ctx, 'MEER GAS · GROTERE BALLON', cx, cy + r + 44, C.goud, 'center', 28));
  },

  // docent 1,70 m = 620 px; bord 3 m breed (niet volledig in beeld)
  s05(ctx, t, q) { bg(ctx, 'schema');
    B81_bord(ctx, 110, 150, 1130, 470, 1);
    persoon(ctx, 'visser', 1540, 860, 620, { outfit: 'practicum', pose: 'wijs', kijk: -1, uit: 'praat', t });
    const O = q.on('onderzoeksvraag', 1, 0.4);
    B81_laag(ctx, O, () => { text(ctx, 'Onderzoeksvraag', 170, 250, fTitel(56), C.goud, 'left'); });
    const r1 = [['Wat doet de ', C.text], ['temperatuur', C.teal]], r2 = [['met de ', C.text], ['grootte van de ballon', C.koraal], ['?', C.text]];
    const t0 = q.at('Zoals'), t1 = q.at('ballon') - 0.1; const rev = clamp((t - t0) / Math.max(0.5, t1 - t0), 0, 1);
    const n1 = r1.reduce((s, [d]) => s + d.length, 0), n2 = r2.reduce((s, [d]) => s + d.length, 0), f1 = clamp(rev * (n1 + n2) / n1, 0, 1), f2 = clamp((rev * (n1 + n2) - n1) / n2, 0, 1);
    const p1 = B81_spans(ctx, r1, 170, 370, 58, f1, 600), p2 = B81_spans(ctx, r2, 170, 455, 58, f2, 600);
    // labels rechts naast de regel waar het woord komt (temperatuur in regel 1, ballon in regel 2)
    tag(ctx, 'wat je verandert', 950, 368, C.teal, q.on('verandert', 1, 0.4), 'left', 32);
    tag(ctx, 'wat je meet', 950, 453, C.koraal, q.on('meet', 1, 0.4), 'left', 32);
  },

  s06(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'Hypothese', 160, 230, fTitel(64), C.goud, 'left');
    // de onderzoeksvraag uit s05 blijft klein staan, zodat het beeld vanaf t = 0 gevuld is
    metaText(ctx, 'ONDERZOEKSVRAAG', 160, 286, C.text2, 'left', 26);
    B81_spans(ctx, [['Wat doet de ', C.text], ['temperatuur', C.teal], [' met de ', C.text], ['grootte van de ballon', C.koraal], ['?', C.text]], 470, 286, 36, 1, 600);
    B81_fles(ctx, 1640, 290, 0.5, { ballon: 0, t, a: 1 - q.on('Welke', 1, 0.4) });
    [0, 1, 2].forEach(i => B81_optie(ctx, i, 330 + i * 160, ramp(t, q.at('Welke') + i * 0.35, 0.4)));
  },

  s08(ctx, t, q) { bg(ctx, 'schema'); B81_antw(ctx, 'antwoord c: verwachting + reden');
    const A = ramp(t, 0, 0.4), V = q.on('vraag', 1, 0.4), uit = B81_UIT();
    if (uit) { // Vragen uit: geen kaarten a/b, geen vink; alleen de goede zin met verwachting en reden
      const oc = B81_optie(ctx, 2, 480, 1, { letter: false, rand: C.groen }); ctx.font = fTekst(44, 600); const w1 = ctx.measureText('Warm water geeft meer gas,').width;
      const Vw = q.on('verwachting', 1, 0.4), Rd = q.on('reden', 1, 0.4);
      B81_laag(ctx, Vw, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0, oc.y + 14); ctx.lineTo(oc.x0 + w1 - 14, oc.y + 14); ctx.stroke(); });
      B81_laag(ctx, Rd, () => { ctx.strokeStyle = C.groen; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0 + w1 + 6, oc.y + 14); ctx.lineTo(oc.x0 + oc.w, oc.y + 14); ctx.stroke(); });
      naamBij(ctx, 'verwachting', '', oc.x0 + (w1 - 14) / 2, 652, Vw, 'center', C.goud); naamBij(ctx, 'reden', '', oc.x0 + w1 + (oc.w - w1) / 2, 652, Rd, 'center', C.groen);
      return; }
    B81_optie(ctx, 0, 320, 1, { dim: 1 - 0.65 * A });
    const ob = B81_optie(ctx, 1, 480, 1, { dim: 1 - 0.5 * V, rand: V > 0.5 ? C.koraal : C.line });
    B81_laag(ctx, V, () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ob.x0 - 6, ob.y - 14); ctx.lineTo(ob.x0 + ob.w * ease(clamp((t - q.at('vraag')) / 0.5, 0, 1)), ob.y - 14); ctx.stroke(); });
    tag(ctx, 'een vraag', 1640, 552, C.koraal, V, 'center', 30);
    const oc = B81_optie(ctx, 2, 640, 1, { rand: A > 0.5 ? C.groen : C.line });
    vink_(ctx, 1700, 700, 26, A, C.groen);
    ctx.font = fTekst(44, 600); const w1 = ctx.measureText('Warm water geeft meer gas,').width;
    const Vw = q.on('verwachting', 1, 0.4), Rd = q.on('reden', 1, 0.4);
    B81_laag(ctx, Vw, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0, oc.y + 14); ctx.lineTo(oc.x0 + w1 - 14, oc.y + 14); ctx.stroke(); });
    B81_laag(ctx, Rd, () => { ctx.strokeStyle = C.groen; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0 + w1 + 6, oc.y + 14); ctx.lineTo(oc.x0 + oc.w, oc.y + 14); ctx.stroke(); });
    naamBij(ctx, 'verwachting', '', oc.x0 + (w1 - 14) / 2, 812, Vw, 'center', C.goud);
    naamBij(ctx, 'reden', '', oc.x0 + w1 + (oc.w - w1) / 2, 812, Rd, 'center', C.groen);
  },

  // ---------- H2 (opstelling: 1 cm = 17 px, s = 0,85, bakken x 105–1815; bak 30 × 20 cm, fles 14 cm) ----------
  s09(ctx, t, q) { bg(ctx, 'schema');
    const O = q.on('onafhankelijke', 1, 0.4);
    B81_opstelling(ctx, { t, temp: [q.on('tien', 1, 0.3), q.on('dertig', 1, 0.3), q.on('vijftig', 1, 0.3)], hlTemp: q.on('temperatuur', 1, 0.4) });
    B81_band(ctx, [O, 0, 0]);
  },

  s10(ctx, t, q) { bg(ctx, 'schema');
    const M = q.on('meet', 1, 0.4), G = q.on('grootte', 1, 0.4), Hg = B81_fase(t, q.at('hangt'), 99, 0.4);
    B81_opstelling(ctx, { t, hlBallon: G, hlTemp: 0.3 + 0.7 * Hg, pil: (i, fx, yb, u, r) => tag(ctx, 'meet je', fx + 44, r.ballon[1] - 6, C.koraal, M, 'left', 26) });
    B81_band(ctx, [1, M, 0]);
  },

  s11(ctx, t, q) { bg(ctx, 'schema');
    const Gl = q.on('gelijk', 1, 0.4);
    const items = [['gist', 'gist'], ['suiker', 'suiker'], ['water', 'water'], ['flessen', 'fles']].filter(([w]) => t >= q.at(w, 1)).map(([, s]) => s).join(' · ');
    const Ex = B81_fase(t, q.at('warme'), q.at('Verander'), 0.4), X = B81_fase(t, q.at('Dan'), q.at('Verander'), 0.3), Vr = q.on('Verander', 1, 0.4);
    const Ev = q.on('Evenveel', 1, 0.4);
    B81_opstelling(ctx, { t, gelijk: Ev, hlTemp: Vr, pil: (i, fx, yb, u) => tag(ctx, 'gelijk', fx - 4.25 * u - 12, yb - 1.4 * u, B81.grijs, Ev, 'right', 26) });
    B81_band(ctx, [1, 1, Gl, items]);
    // fout voorbeeld: extra schep suiker in de warmste fles (50 °C), naast de hals
    const fx = B81_flesX(2), ny = B81_YB - 6 - 14 * 17;
    B81_laag(ctx, Ex, () => { B81_lepelSuiker(ctx, fx + 70, ny - 10 - 18 * (1 - Ex), 0.9, 1); tag(ctx, 'extra suiker', fx + 30, ny - 110, C.koraal, 1, 'center', 30); });
    kruis(ctx, fx + 80, ny - 14, 40, X, C.koraal);
    B81_laag(ctx, Vr, () => metaText(ctx, 'VERANDER MAAR ÉÉN DING', 960, 340, C.teal, 'center', 32));
  },

  s12(ctx, t, q) { bg(ctx, 'schema');
    B81_opstelling(ctx, { t });
  },

  s14(ctx, t, q) { bg(ctx, 'schema'); B81_antw(ctx, 'antwoord a: drie flessen per temperatuur');
    const Hf = B81_fase(t, q.at('fles'), q.at('herhaal') + 0.4, 0.3), N = q.on('herhaal', 1, 1.0);
    B81_opstelling(ctx, { t, n: 3, n2: N, hlFles: Hf > 0.5 ? [1, 0] : null });
    B81_laag(ctx, Hf, () => metaText(ctx, 'KAN TOEVALLIG AFWIJKEN', B81_flesX(1), 350, C.goud, 'center', 28));
    const D = q.on('drie', 1, 0.4);
    for (let i = 0; i < 3; i++) chip(ctx, '× 3', B81_bakMid(i), 300, C.goud, D, 34);
  },

  s15(ctx, t, q) { bg(ctx, 'schema');
    const fT = [q.at('tien'), q.at('dertig', 1), q.at('vijftig'), q.at('hypothese'), q.at('ballon', 2)];
    const G = [0, 1, 2].map(i => ease(clamp((t - fT[i] + 0.3) / 1.6, 0, 1))); // elke bak groeit pas als hij genoemd wordt
    let focus = -1; if (t >= fT[0]) focus = 0; if (t >= fT[1]) focus = 1; if (t >= fT[2]) focus = 2; if (t >= fT[3]) focus = -1; if (t >= fT[4]) focus = 1;
    const dimBak = [0, 1, 2].map(i => focus < 0 || focus === i ? 1 : 0.35);
    const Lk = q.on('lekte', 1, 0.4), Dr = q.on('drie', 1, 0.4);
    const ank = B81_opstelling(ctx, { t, n: 3, dimBak, ballon: (i, k) => B81_BEELD[i][k] * G[i], plat: (i) => i === 2 ? G[2] : 0, lek: G[1] > 0.6 ? [1, 0] : null });
    tag(ctx, 'een uur later', 960, 170, C.goud, 1 - q.on('dertig', 1, 0.4), 'center', 32);
    tag(ctx, 'te warm', B81_bakMid(2), 300, C.koraal, B81_fase(t, q.at('warm'), q.at('hypothese'), 0.4), 'center', 34);
    // hypothese klopte maar half
    const Hy = B81_fase(t, q.at('hypothese'), q.at('ballon', 2), 0.4), Hl = q.on('half', 1, 0.4);
    B81_laag(ctx, Hy, () => { text(ctx, 'Warm water geeft meer gas', 960, 200, fTekst(46, 700), C.text, 'center'); metaText(ctx, 'HYPOTHESE', 960, 140, C.text2, 'center', 28); });
    vink_(ctx, B81_bakMid(1), 300, 30, Hy * Hl, C.groen); kruis(ctx, B81_bakMid(2), 300, 28, Hy * Hl, C.koraal);
    // de lekke ballon
    const [lx, ly] = ank.ballon[1][0];
    B81_laag(ctx, Lk, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, 40, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'lekte', '', lx, Math.min(ly - 54, 310), Lk, 'center', C.koraal); // boven de grote ballonnen, niet ertussen
    B81_laag(ctx, Dr, () => { for (const k of [1, 2]) { const [bx, by] = ank.ballon[1][k]; ctx.strokeStyle = C.groen; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 116, 0, 6.283); ctx.stroke(); } });
  },

  // ---------- Samenvatting (mini-opstelling 1 cm = 9 px) ----------
  s16(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'Een onderzoek opzetten', 120, 170, fTitel(56), C.text, 'left');
    const R = [['onderzoeksvraag', 'onderzoeksvraag', C.text], ['hypothese', 'hypothese: verwachting + reden', C.text], ['veranderen', 'verander één ding', C.teal],
      ['meten', 'meet de uitkomst', C.koraal], ['gelijk', 'houd de rest gelijk', B81.grijs], ['herhalen', 'herhaal: drie flessen', C.goud]];
    const A = R.map(([w]) => q.on(w, 1, 0.4));
    R.forEach(([, s, col], i) => B81_laag(ctx, A[i], () => { const y = 290 + i * 96; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(140, y - 15, 10, 0, 6.283); ctx.fill(); text(ctx, s, 175, y, fTekst(48, 700), col, 'left'); }));
    B81_opstelling(ctx, { t, s: 0.45, x0: 892, gap: 30, bakCm: 33, yb: 760, // icoon: bak iets breder (33 cm), zodat de derde fles niet achter de thermometer valt
      n: 3, n2: A[5], hlTemp: A[2], hlBallon: A[3], gelijk: A[4] });
  },

  // ---------- Raadsel (panelen 1 cm = 6 px; figuranten 1,65 m = 470 px) ----------
  s17(ctx, t, q) { bg(ctx, 'schema');
    const u = 6, Wk = q.on('weken', 1, 0.5), gr = ease(clamp((t - q.at('weken')) / 2, 0, 1));
    const PA = q.on('Plant', 2, 0.4), PB = q.on('Plant', 3, 0.4), Mu = q.on('muziek', 2, 0.5);
    // paneel A: bij het raam, met muziek (rechts van de klasgenoten, zodat de wijzende klasgenoot naar A wijst)
    const ax = 640, ay = 150, pw = 520, ph = 480;
    B81_laag(ctx, 0.45 + 0.55 * PA, () => { ctx.save(); roundRect(ctx, ax, ay, pw, ph, 14); ctx.clip(); ctx.fillStyle = '#24344F'; ctx.fillRect(ax, ay, pw, ph);
      ctx.fillStyle = '#6E8CA8'; ctx.fillRect(ax + 40, ay + 40, 260, 250); ctx.strokeStyle = '#C8D0DA'; ctx.lineWidth = 8; ctx.strokeRect(ax + 40, ay + 40, 260, 250); ctx.beginPath(); ctx.moveTo(ax + 170, ay + 40); ctx.lineTo(ax + 170, ay + 290); ctx.stroke();
      ctx.fillStyle = '#1C2A42'; ctx.fillRect(ax, ay + ph - 40, pw, 40);
      B81_plant(ctx, ax + 190, ay + ph - 40, (20 + 25 * gr) * u, u, 1, t);
      B81_luidspreker(ctx, ax + 400, ay + ph - 40, u, 1, t, Mu);
      ctx.restore(); roundRect(ctx, ax, ay, pw, ph, 14); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); });
    naamBij(ctx, 'plant A', 'met muziek', ax + 10, ay - 40, PA, 'left');
    // paneel B: donkere kast, deur dicht, plant zichtbaar door een venstertje
    const bx = 1240; B81_laag(ctx, 0.45 + 0.55 * PB, () => { ctx.save(); roundRect(ctx, bx, ay, pw, ph, 14); ctx.clip(); ctx.fillStyle = '#24344F'; ctx.fillRect(bx, ay, pw, ph);
      ctx.fillStyle = '#1C2A42'; ctx.fillRect(bx, ay + ph - 40, pw, 40);
      const kx = bx + 90, ky = ay + 40, kw = 340, kh = 400; ctx.fillStyle = B81.kastD; ctx.fillRect(kx, ky, kw, kh);
      const vx = kx + 70, vy2 = ky + 110, vw = 200, vh = 250;
      ctx.save(); ctx.beginPath(); ctx.rect(vx, vy2, vw, vh); ctx.clip(); ctx.fillStyle = '#10151F'; ctx.fillRect(vx, vy2, vw, vh); B81_plant(ctx, vx + vw / 2, ky + kh - 20, (20 + 5 * gr) * u, u, 1, 0); ctx.restore();
      ctx.fillStyle = B81.kast; ctx.beginPath(); ctx.rect(kx + 10, ky + 10, kw - 20, kh - 20); ctx.rect(vx + vw, vy2, -vw, vh); ctx.fill('evenodd');
      ctx.strokeStyle = '#7A6650'; ctx.lineWidth = 6; ctx.strokeRect(vx, vy2, vw, vh); ctx.fillStyle = '#C9B896'; ctx.beginPath(); ctx.arc(kx + kw - 34, ky + kh / 2, 8, 0, 6.283); ctx.fill();
      ctx.restore(); roundRect(ctx, bx, ay, pw, ph, 14); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); });
    naamBij(ctx, 'plant B', 'zonder muziek', bx + 10, ay - 40, PB, 'left');
    tag(ctx, 'drie weken later', 1200, 676, C.goud, Wk, 'center', 30);
    // twee klasgenoten (figuranten, 1,65 m = 470 px); de voorste wijst naar plant A
    const L = q.on('leerlingen', 1, 0.3), Hp = q.on('helpt', 1, 0.4);
    persoon(ctx, 'bilal', 200, 860, 470, { pose: 'handenHeup', kijk: 1, uit: Hp > 0.5 ? 'blij' : 'neutraal', t, a: L });
    persoon(ctx, 'sam', 430, 860, 470, { pose: 'wijs', kijk: 1, uit: Hp > 0.5 ? 'praat' : 'neutraal', t, a: L });
    B81_spreek(ctx, 150, 200, 440, 110, 'Muziek helpt!', 430, 372, Hp, 42);
    // raadselkaart (blijft staan; vanaf het begin met de kernvraag)
    B81_kaart(ctx, 640, 700, 1120, 170, 1, C.goud); metaText(ctx, 'RAADSEL', 680, 748, C.goud, 'left', 30);
    const Mi = q.on('mis', 1, 0.4);
    B81_laag(ctx, 1 - Mi, () => text(ctx, 'Helpt muziek een plant?', 680, 820, fTekst(42, 700), C.text, 'left'));
    B81_laag(ctx, Mi, () => text(ctx, 'Wat is er mis met deze proef?', 680, 805, fTekst(42, 700), C.text, 'left'));
    B81_laag(ctx, q.on('eerlijk', 1, 0.4), () => text(ctx, 'Hoe zet jij hem eerlijk op?', 680, 855, fTekst(42, 700), C.text, 'left'));
  },
});
