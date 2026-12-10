// Basis biologie 7.3 · Evolutie: variatie en selectie — scènes per alinea (v1.0, 11 dec 2026).
// Look: Macro voor de poel (cold open) en het eiland; Schema voor de rijen vinken, de generaties en de samenvatting.
// Cast: de leerling (noor, outfit 'buiten') en de docent (visser, outfit 'school'), zonder naam; figurant joost in het raadsel.
// Voorbeeld: middelste grondvink op Daphne Major, droogte 1977 (bronnen.md 11–16). Geen getallen van snavels in beeld (geen botsing met de sitefilm).
// Kleurtaal: de eigenschap in focus (snavelhoogte) goud: gouden snavel en gouden meetstreepje onder de vink.
// Schaal vinken: s = 1 → 1 cm ≈ 21,6 px (vink ± 12,5 cm); in een rij s = 0,95 (vink ± 255 px), altijd in een eigen kader met '± 12 cm'.

const B73_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
function B73_antw(ctx, s, a = 1) { if (B73_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
// de tien vinken van vóór 1977 (snavelhoogte in mm, ± 8–11 mm) en wie de droogte overleeft
const B73_MM = [8.2, 9.6, 10.8, 8.8, 9.2, 11.0, 8.5, 10.1, 9.0, 10.5];
const B73_OVER = [1, 2, 5, 9], B73_DOOD = [0, 3, 4, 6, 7, 8];
const B73_JONG = [8.6, 10.6, 11.2, 9.3, 10.4, 8.9, 11.1, 9.9, 8.4, 10.8]; // jongen 1978: gemiddeld iets hoger, nog steeds variatie
const B73_PIKX = 74; // snavelpunt bij 'pikken', in eenheden van s vanaf het grondpunt (gemeten op een still)
const B73_gem = (L) => L.reduce((a, b) => a + b, 0) / L.length;

// rij met gouden meetstreepjes en een gemiddeldelijn (schema): (x0..x1, y = voetlijn)
function B73_meterRij(ctx, x0, x1, y, mms, o = {}) { const a = o.a ?? 1; const n = mms.length, dx = (x1 - x0) / n, s = o.s || 0.55, h0 = o.h0 ?? 6, hk = o.hk || 22;
  const hb = (mm) => (mm - h0) * hk, top = 11.6, yb = y + 22 + hb(top); const yG = (mm) => yb - hb(mm);
  const res = { yMeter: y + 22, hb, dx, yGem: yG(B73_gem(mms)), yOud: o.gemOud ? yG(o.gemOud) : null }; if (a <= 0.01) return res; ctx.save(); ctx.globalAlpha *= a;
  mms.forEach((mm, i) => { const x = x0 + (i + 0.5) * dx; let sk = 1; if (o.weg && o.weg.includes(i)) sk = 1 - ease(o.wegU ?? 0);
    if (sk > 0.02) { grondvink(ctx, x - 6, y, s * sk, { snavel: mm, snavelKleur: o.goud === false ? null : C.goud }); }
    if (o.licht && o.licht.includes(i)) { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x - 14, y + 4, 80 * s + 20, 16, 0, 0, 6.283); ctx.stroke(); }
    if (o.meter !== false && sk > 0.98) { ctx.fillStyle = rgba(C.goud, 0.18); ctx.fillRect(x - 9, y + 22, 18, hb(top)); ctx.fillStyle = C.goud; ctx.fillRect(x - 9, yG(mm), 18, hb(mm)); } });
  if (o.gem) { ctx.save(); ctx.setLineDash([12, 8]); ctx.lineWidth = 2.5; ctx.globalAlpha *= o.gem;
    if (o.gemOud) { ctx.strokeStyle = rgba(C.text2, 0.8); ctx.beginPath(); ctx.moveTo(x0, res.yOud); ctx.lineTo(x1, res.yOud); ctx.stroke(); }
    ctx.strokeStyle = C.text; ctx.beginPath(); ctx.moveTo(x0, res.yGem); ctx.lineTo(x1, res.yGem); ctx.stroke(); ctx.restore(); }
  ctx.restore(); return res;
}

Object.assign(SCENES, {
  // titel: grote vink met gouden snavel bij een hard zaad (1 cm = 54 px: vink 12,5 cm ± 675 px, zaad 8 mm = 43 px)
  title(ctx, t) { bg(ctx, 'schema'); const s = 2.5, x = 1430, y = 800;
    ctx.save(); ctx.fillStyle = '#5E5244'; ctx.fillRect(1000, y, 920, 70); ctx.restore();
    B73_vink(ctx, x, y, s, 10.6, { goud: true, houding: 'pikken', pik: 0.55 + 0.1 * Math.sin(t * 2) });
    B73_tribulus(ctx, x + 250, y - 18, 54, { hoek: 0.3 });
    naamBij(ctx, '± 12 cm', '', 1180, 880, 1, 'left', C.text2);
  },

  // ---------- Cold open: poel → wereldbol → eiland (camerareis) ----------
  // poel ± 10 m over 1920 px: 1 cm ≈ 1,9 px; personen 1,65 m ≈ 310 px. Eiland: Daphne Major ± 0,8 km, schematisch klein in zee.
  s01(ctx, t, q) {
    const tE = q.at('eiland'), tO = q.at('oceaan'), tH = q.at('hier');
    const Zuit = ramp(t, tE - 0.4, 1.2), P1 = clamp((t - (tE + 0.5)) / 0.7, 0, 1); // poel tot ± 2,9 s, dan cirkelwip naar de wereldbol
    const rotU = ease(clamp((t - (tE + 0.6)) / Math.max(1, tO - tE + 0.2), 0, 1)), Zin = ease(clamp((t - (tO + 0.4)) / 1.0, 0, 1));
    const Wi = clamp((t - (tH + 0.45)) / 0.6, 0, 1); // cirkelwip naar het eiland
    const eiland = () => { B73_zeeLucht(ctx, 560, { t }); B73_eiland(ctx, 960, 600, 900, { droog: 0.2 }); };
    const globe = () => { bg(ctx, 'schema'); const R = lerp(300, 2600, Zin); const rot = lerp(0, 25.5, rotU); const cy = 460 - 0.375 * R * rotU; // de Galápagos-stip blijft op (960, 460)
      aarde(ctx, 960, cy, R, 1, rot); if (rotU > 0.9) { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(960, 460, 18 + 40 * Zin, 0, 6.283); ctx.stroke(); ctx.restore(); naamBij(ctx, 'Galápagos', '', 1010 + 40 * Zin, 470, ramp(t, tE + 0.6 + 1.6, 0.4), 'left'); } };
    if (P1 < 1) { // poel (Macro), de camera stijgt op (zoomt uit)
      bg(ctx, 'macro'); const zs = 1 - 0.45 * ease(Zuit); ctx.save(); ctx.translate(960, 640); ctx.scale(zs, zs); ctx.translate(-960, -640);
      ctx.fillStyle = C.bgMacroSky; ctx.fillRect(-2000, -2000, 6000, 2330); ctx.fillStyle = B7.gras; ctx.fillRect(-2000, 330, 6000, 3000);
      const pk = poel(ctx, 260, 330, 1400, 520, { t, grond: false }); const sch = (pk && pk.schaal) || 1.9;
      persoon(ctx, 'visser', 1500, 830, 172 * sch * 1.05, { outfit: 'school', kijk: -1, pose: 'wijs', uit: 'blij', t });
      persoon(ctx, 'noor', 1680, 830, 165 * sch * 1.05, { outfit: 'buiten', kijk: -1, uit: 'verbaasd', t });
      ctx.restore();
      if (P1 > 0) { ctx.save(); ctx.beginPath(); ctx.arc(960, 460, 1250 * ease(P1), 0, 6.283); ctx.clip(); globe(); ctx.restore(); } // cirkelwip: niets halfdoorzichtig
      return;
    }
    if (Wi < 1) { globe(); if (Wi > 0) { ctx.save(); ctx.beginPath(); ctx.arc(960, 460, 1250 * ease(Wi), 0, 6.283); ctx.clip(); eiland(); ctx.restore(); } return; }
    // eiland, kaal en droog; vinken in een eigen kader
    eiland();
    const V = q.on('vinken', 1, 0.4), Sn = q.on('snavels', 1, 0.5);
    if (V > 0.01) { ctx.save(); ctx.globalAlpha = V; roundRect(ctx, 1240, 560, 600, 300, 16); ctx.fillStyle = '#1E2C44'; ctx.fill(); ctx.restore();
      B73_grond(ctx, 1240, 560, 600, 300, { droog: 0.2, grondY: 0.8 }); B73_kader(ctx, 1240, 560, 600, 300, { a: 1, maat: '± 12 cm' });
      [8.6, 10.8, 9.4].forEach((mm, i) => B73_vink(ctx, 1370 + i * 175, 800, 0.62, mm, { goud: Sn > 0.5 })); }
    const Pz = ramp(t, q.at('droog') - 0.2, 0.4); if (Pz > 0.01) { ctx.save(); const sc = 0.92 + 0.08 * Pz; ctx.globalAlpha = Pz; ctx.translate(560, 220); ctx.scale(sc, sc); roundRect(ctx, -400, -110, 800, 220, 22); ctx.fillStyle = '#0D1420'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); text(ctx, 'Hoe kan dat?', 0, 30, fTitel(96), C.text, 'center'); ctx.restore(); }
  },

  // ---------- H1 ----------
  // kader met tien vinken in twee rijen (s = 0,95: vink ± 12 cm = 255 px); schuifmaat in een zoomcirkel (snavel ± 1 cm hoog)
  s03(ctx, t, q) { bg(ctx, 'schema');
    B73_grond(ctx, 140, 110, 1640, 740, { grondY: 0.0 }); B73_kader(ctx, 140, 110, 1640, 740, { maat: '± 12 cm' });
    const Sn = q.on('snavel', 1, 0.6);
    B73_rij(ctx, 960, 470, B73_MM, { cols: 5, s: 0.95, dx: 310, dy: 330, goud: Sn > 0.5 });
    const M = q.on('meten', 1, 0.5); // schuifmaat bij één snavel
    zoomCircle(ctx, 1520, 300, 170, 1452, 245, '', M, () => { bg(ctx, 'schema'); B73_vink(ctx, 1440, 470, 3.1, 10.8, { goud: Sn > 0.5 });
      const bx = 1440 + 56 * 3.1, by = 470 - 107 * 3.1; ctx.fillStyle = '#C8CED8'; ctx.fillRect(bx + 6, by - 120, 16, 240); ctx.fillRect(bx - 60, by - 120, 70, 14); ctx.fillRect(bx - 60, by + 106, 70, 14); });
    naamBij(ctx, 'middelste grondvink', '', 960, 92, q.on('grondvinken', 1, 0.4), 'center');
  },
  // docent met een foto (Macro-kader links), de rij rechts (s = 0,8)
  s04(ctx, t, q) { bg(ctx, 'schema');
    B73_grond(ctx, 760, 110, 1060, 740, { grondY: 0.0 }); B73_kader(ctx, 760, 110, 1060, 740, { maat: '± 12 cm' });
    B73_rij(ctx, 1290, 470, B73_MM, { cols: 5, s: 0.62, dx: 200, dy: 320, goud: true });
    B73_docentKader(ctx, 80, 300, 620, 560, { t, uitNoor: 'neutraal' });
    B73_ballon(ctx, 'Zijn twee vinken gelijk?', 270, 320, q.on('zijn', 1, 0.3), { px: 32, links: true });
  },
  s05(ctx, t, q) { bg(ctx, 'schema');
    B73_grond(ctx, 140, 110, 1640, 740, { grondY: 0.0 }); B73_kader(ctx, 140, 110, 1640, 740, { maat: '± 12 cm' });
    // de camera glijdt langs de rij: meetstreepjes verschijnen één voor één
    const gl = clamp((t - 0.3) / Math.max(1, q.at('sommige') - 0.3), 0, 1);
    const lage = q.on('lage', 1, 0.4), hoge = q.on('hoge', 1, 0.4);
    const licht = []; if (lage > 0.5) licht.push(0); if (hoge > 0.5) licht.push(5);
    const R = B73_rij(ctx, 960, 470, B73_MM, { cols: 5, s: 0.95, dx: 310, dy: 330, goud: true, licht });
    R.pos.forEach(([x, y], i) => { const u = clamp(gl * 10 - i, 0, 1); if (u <= 0) return; const mm = B73_MM[i], hb = (mm - 6) * 18; ctx.save(); ctx.globalAlpha = u; ctx.fillStyle = rgba(C.goud, 0.2); ctx.fillRect(x + 90, y - 100, 16, 100); ctx.fillStyle = C.goud; ctx.fillRect(x + 90, y - hb * 100 / 99, 16, hb * 100 / 99); ctx.restore(); });
    naamBij(ctx, 'lage snavel', '', R.pos[0][0] - 40, R.pos[0][1] + 52, lage, 'center', C.goud);
    naamBij(ctx, 'hoge snavel', '', R.pos[5][0] - 40, R.pos[5][1] + 52, hoge, 'center', C.goud);
    B73_begrip(ctx, 'variatie', 960, 90, q.on('variatie', 1, 0.5));
  },
  // ouder en jong (1 cm = 41 px: vink ± 510 px) met dezelfde hoge snavel; DNA-draad ertussen
  s06(ctx, t, q) { bg(ctx, 'schema');
    B73_begrip(ctx, 'variatie', 960, 90, 1 - ramp(t, 4.6, 0.6));
    const D = q.on('dna', 1, 0.6), J = q.on('jongen', 1, 0.5);
    B73_vink(ctx, 640, 760, 1.9, 10.8, { goud: true }); naamBij(ctx, 'ouder', '', 560, 830, 1, 'center');
    B73_vink(ctx, 1380, 760, 1.75, 10.6, { goud: true, a: q.on('jongen', 1, 0.25) }); naamBij(ctx, 'jong', '', 1310, 830, J, 'center');
    if (D > 0.01) { dnaDraad(ctx, 760, 300, 1200, 300, { w: 50, t, a: D, gen: [0.4, 0.6] }); naamBij(ctx, 'DNA', '', 980, 240, D, 'center'); }
    if (J > 0.01) pijl(ctx, 900, 560, 1110, 560, C.goud, J, 4, 18);
  },
  // droogte: de grond verdort; zaden in een kader op 1 cm = 60 px (klein zaadje 2 mm = 12 px, Tribulus 8 mm = 48 px)
  s07(ctx, t, q) { bg(ctx, 'schema');
    const Dr = q.on('regent', 1, 1.5), Op = q.on('op', 1, 1.2), Gr = q.on('grote', 1, 0.6);
    B73_grond(ctx, 140, 110, 820, 740, { droog: Dr, grondY: 0.55 }); B73_kader(ctx, 140, 110, 820, 740, {});
    // regen die wegblijft: zon boven het eiland
    zonIcoon(ctx, 550, 260, 140, { a: Dr, t }); tag(ctx, '1977', 550, 450, C.goud, q.on('1977', 1, 0.4), 'center', 40);
    // zadenkader
    roundRect(ctx, 1040, 110, 740, 740, 16); ctx.fillStyle = '#2B2620'; ctx.fill(); B73_kader(ctx, 1040, 110, 740, 740, {}); B73_liniaal(ctx, 1500, 800, 6, 20, 'mm');
    for (let i = 0; i < 26; i++) { const x = 1090 + hash(i * 3.7) * 640, y = 160 + hash(i * 5.3) * 380; B73_zaadKlein(ctx, x, y, 60, q.on('kleine', 1, 0.4) * (1 - ease(clamp(Op * 26 - i, 0, 1)))); }
    for (let i = 0; i < 4; i++) B73_tribulus(ctx, 1160 + i * 170, 680 + (i % 2) * 40, 60, { hoek: i * 0.8, a: Gr });
    B73_maatLabel(ctx, 'klein en zacht', '± 2 mm', 1410, 590, q.on('kleine', 1, 0.4) * (1 - Op));
    B73_maatLabel(ctx, 'groot en hard', '± 8 mm', 1280, 790, Gr);
  },
  // vraag 1: rij op droge grond met harde zaden, niets uitgelicht
  s08(ctx, t, q) { bg(ctx, 'schema');
    B73_grond(ctx, 140, 110, 1640, 740, { droog: 1, grondY: 0.0 }); B73_kader(ctx, 140, 110, 1640, 740, { maat: '± 12 cm' });
    const R = B73_rij(ctx, 960, 470, B73_MM, { cols: 5, s: 0.95, dx: 310, dy: 330, goud: true });
    R.pos.forEach(([x, y], i) => B73_tribulus(ctx, x + 70, y - 8, 21.6 * 0.95, { hoek: i }));
  },
  // antwoord c: twee zoomkaders (1 cm = 65 px: vink 12,5 cm ± 810 px, kop in beeld), daarna de rij: zes van de tien sterven
  s10(ctx, t, q) { bg(ctx, 'schema');
    const tSt = q.at('sterven'); const fase2 = ramp(t, tSt - 0.3, 0.6);
    B73_antw(ctx, 'antwoord c: een hoge snavel', 1 - fase2);
    if (fase2 < 1) { ctx.save(); ctx.globalAlpha = 1 - fase2;
      // zoom op de kop van opzij (s = 4,4: 1 mm snavelhoogte ± 12 px, snavel iets hoger getekend dan echt); gouden hoogtestreepje + mm-liniaal per kader
      const K = q.on('kraakt', 1, 0.5), L = q.on('lage', 1, 0.5), tK = q.at('kraakt'), tL = q.at('lage');
      [[110, 11.2, K, tK, 'hoge snavel', 1], [990, 7.8, L, tL, 'lage snavel', 0]].forEach(([kx, mm, u, t0, nm, open]) => {
        const s4 = 4.4, vx = kx + 230, vy = 200 + 330 + 111 * s4;
        ctx.save(); roundRect(ctx, kx, 200, 820, 640, 16); ctx.clip(); ctx.fillStyle = '#26354F'; ctx.fillRect(kx, 200, 820, 640);
        const A = B73_vink(ctx, vx, vy, s4, mm, { goud: true });
        // zaad (8 mm, 1 cm = 88 px) komt naar de snavelpunt
        const tip = A.tip, ph = clamp((t - t0) / 1.2, 0, 1), aan = ease(clamp(ph / 0.5, 0, 1)), na = clamp((ph - 0.5) / 0.5, 0, 1);
        let zx = lerp(kx + 690, tip[0] + 18, aan), zy = tip[1];
        if (open) { B73_tribulus(ctx, zx, zy, 88, { hoek: 0.2, open: ease(na) }); }
        else { zy += 260 * na * na; zx += 40 * na; B73_tribulus(ctx, zx, zy, 88, { hoek: 0.2 + 1.2 * na, open: 0 }); }
        ctx.restore();
        // hoogtestreepje langs de snavelbasis en liniaal (1 mm = 2,75 eenheden × s)
        const pmm = 2.75 * s4, bx = A.basisOnder[0], by = A.basisOnder[1];
        ctx.fillStyle = C.goud; ctx.fillRect(bx - 3, by - mm * pmm, 6, mm * pmm); // gouden hoogtestreepje op de snavelbasis
        ctx.fillRect(bx - 3, by - mm * pmm, kx + 770 - bx, 2); ctx.fillRect(bx - 3, by - 1, kx + 770 - bx, 2); // hulplijntjes naar de liniaal
        B73_liniaal(ctx, kx + 800, by, pmm, 12, 'mm', { vert: true });
        B73_kader(ctx, kx, 200, 820, 640, { maat: 'vergroot' }); naamBij(ctx, nm, '', kx + 30, 250, Math.max(u, 0.0), 'left', C.goud);
        if (open) naamBij(ctx, 'kraakt het zaad', '', kx + 790, 250, clamp((t - t0 - 0.9) / 0.4, 0, 1), 'right', C.groen);
        else naamBij(ctx, 'zaad glijdt weg', '', kx + 790, 250, clamp((t - t0 - 0.9) / 0.4, 0, 1), 'right', C.koraal); });
      ctx.restore(); }
    if (fase2 > 0) { ctx.save(); ctx.globalAlpha = fase2;
      B73_grond(ctx, 140, 110, 1640, 740, { droog: 1, grondY: 0.0 }); B73_kader(ctx, 140, 110, 1640, 740, { maat: '± 12 cm' });
      const W2 = ramp(t, tSt + 0.2, 1.6), O = q.on('overlevers', 1, 0.5);
      B73_rij(ctx, 960, 470, B73_MM, { cols: 5, s: 0.95, dx: 310, dy: 330, goud: true, weg: B73_DOOD, wegU: W2, licht: O > 0.5 ? B73_OVER : [] });
      ctx.restore(); }
  },
  // twee verklaringen vallen af (geen letters; de kaartjes noemen de misvatting zelf)
  s11(ctx, t, q) { bg(ctx, 'schema');
    B73_grond(ctx, 140, 110, 1640, 360, { droog: 1, grondY: 0.0 }); B73_kader(ctx, 140, 110, 1640, 360, { maat: '± 12 cm' });
    const sel = B73_OVER.map(i => B73_MM[i]); B73_rij(ctx, 960, 300, sel, { s: 0.75, dx: 320, goud: true });
    const S = q.on('sterkste', 1, 0.4), Oe = q.on('oefenen', 1, 0.4);
    B73_kaartAf(ctx, 960, 600, 820, 'De sterkste wint', S, ramp(t, q.at('sterkste') + 0.6, 1.0));
    B73_kaartAf(ctx, 960, 740, 820, 'Oefenen maakt de snavel hoger', Oe, ramp(t, q.at('hoger') + 0.2, 1.0));
  },
  s12(ctx, t, q) { bg(ctx, 'schema');
    B73_grond(ctx, 140, 160, 1640, 690, { droog: 1, grondY: 0.0 }); B73_kader(ctx, 140, 160, 1640, 690, { maat: '± 12 cm' });
    const sel = B73_OVER.map(i => B73_MM[i]); const R = B73_rij(ctx, 960, 400, sel, { s: 0.95, dx: 380, goud: true });
    R.pos.forEach(([x, y], i) => B73_tribulus(ctx, x + 70, y - 8, 21.6 * 0.95, { hoek: i, open: q.on('past', 1, 1.0) }));
    const J = q.on('jongen', 1, 0.5); R.pos.forEach(([x, y], i) => { B73_vink(ctx, x - 60, y + 250, 0.6, sel[i] - 0.2 + 0.3 * hash(i), { goud: true, a: J }); B73_vink(ctx, x + 60, y + 250, 0.6, sel[i] + 0.1 - 0.4 * hash(i + 4), { goud: true, a: J }); });
    B73_begrip(ctx, 'natuurlijke selectie', 960, 100, q.on('natuurlijke', 1, 0.5));
  },

  // ---------- H2 ----------
  // twee rijen van tien (s = 0,5: vink ± 135 px) met gouden meetstreepjes; de gemiddeldelijn schuift iets omhoog
  s13(ctx, t, q) { bg(ctx, 'schema');
    const J = q.on('jongen', 1, 0.6), G = q.on('gemiddeld', 1, 0.6), P = q.on('populatie', 1, 0.5);
    const o1 = { s: 0.5, hk: 36, h0: 7 };
    metaText(ctx, 'vóór de droogte', 230, 130, C.text2, 'left', 26);
    const M1 = B73_meterRij(ctx, 230, 1630, 250, B73_MM, Object.assign({ licht: B73_OVER, gem: G }, o1));
    metaText(ctx, 'hun jongen', 230, 520, C.text2, 'left', 26);
    const M2 = B73_meterRij(ctx, 230, 1630, 640, B73_JONG, Object.assign({ a: J, gem: G, gemOud: B73_gem(B73_MM) }, o1));
    if (G > 0.01) { naamBij(ctx, 'gemiddeld', '', 1650, M1.yGem + 10, G, 'left'); naamBij(ctx, 'gemiddeld', '', 1650, M2.yGem + 10, G * J, 'left');
      const yo = M2.yOud; ctx.save(); ctx.globalAlpha = G * J; pijl(ctx, 1600, yo, 1600, M2.yGem + 4, C.goud, 1, 3, 12); ctx.restore(); }
    B73_maatLabel(ctx, 'snavelhoogte', '', 120, 360, ramp(t, 0.5, 0.5));
    if (P > 0.01) { B73_kader(ctx, 200, 545, 1540, 330, { a: P, kleur: C.goud, lw: 3 }); B73_begrip(ctx, 'populatie', 1560, 530, P); }
  },
  s14(ctx, t, q) { bg(ctx, 'schema');
    const In = ramp(t, 0.1, 0.6);
    metaText(ctx, 'vóór de droogte', 760, 150, C.text2, 'left', 26); B73_meterRij(ctx, 760, 1800, 330, B73_MM, { s: 0.4, hk: 18 });
    metaText(ctx, 'hun jongen', 760, 560, C.text2, 'left', 26); B73_meterRij(ctx, 760, 1800, 740, B73_JONG, { s: 0.4, hk: 18 });
    B73_docentKader(ctx, 80, 300, 620, 560, { t, a: In, wijs: true });
    B73_kader(ctx, 740, 585, 1100, 290, { kleur: C.goud, lw: 3 }); B73_begrip(ctx, 'populatie', 1640, 570, 1);
    if (!B73_UIT()) B73_ballon(ctx, 'Waar komen die hoge snavels vandaan?', 250, 320, q.on('waar', 1, 0.3), { px: 30, links: true });
  },
  // antwoord b: de hoge snavels stonden al in de rij van vóór de droogte
  s16(ctx, t, q) { bg(ctx, 'schema'); B73_antw(ctx, 'antwoord b: ze waren er al');
    const V = q.on('vóór', 1, 0.5), O = q.on('overleven', 1, 0.5);
    const hoog = B73_MM.map((m, i) => m >= 10 ? i : -1).filter(i => i >= 0);
    metaText(ctx, 'vóór de droogte', 150, 260, C.text2, 'left', 26);
    B73_meterRij(ctx, 150, 1770, 470, B73_MM, { s: 0.6, licht: V > 0.5 ? (O > 0.5 ? B73_OVER : hoog) : [], hk: 24 });
    const dxr = (1770 - 150) / 10; if (O < 0.5) hoog.forEach(i => naamBij(ctx, 'al hoog', '', 150 + (i + 0.5) * dxr - 14, 365, V, 'center', C.goud));
    else naamBij(ctx, 'de overlevers van de droogte', '', 960, 340, O, 'center', C.goud);
  },
  // mutatie: een stukje DNA (palet B) waarin één basenpaar verandert; dan twee verklaringen af
  s17(ctx, t, q) { bg(ctx, 'schema');
    const tAf = q.at('ook'); const af = ramp(t, tAf - 0.3, 0.6);
    const Mu = q.on('mutatie', 1, 0.5), Ve = q.on('verandering', 1, 0.8), Er = q.on('erven', 1, 0.5);
    ctx.save(); ctx.globalAlpha = 1 - af;
    const seq = Ve > 0.5 ? 'ATGCCTAGGTCA' : 'ATGCCGAGGTCA';
    // vink (s = 1,4) → zoomcirkel: een cel uit de snavel met celkern → het DNA (palet B), schematisch vergroot
    const Ce = ramp(t, 0.1, 0.6); B73_vink(ctx, 190, 820, 1.4, 10.5, { goud: true });
    zoomCircle(ctx, 470, 330, 190, 190 + 50 * 1.4, 820 - 111 * 1.4, 'cel uit de snavel', Ce, () => { bg(ctx, 'schema');
      circ(ctx, 470, 330, 150, '#2A3448', C.er, 3); circ(ctx, 470, 330, 62, C.kern, C.kernR, 3);
      ctx.strokeStyle = C.kernR; ctx.lineWidth = 2; for (let k = 0; k < 5; k++) { ctx.beginPath(); for (let j = 0; j <= 12; j++) { const an = k * 1.3 + j * 0.45; const rr = 12 + 34 * (j / 12); const px = 470 + Math.cos(an) * rr * 0.9, py = 330 + Math.sin(an) * rr * 0.7; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } });
    if (Mu > 0.01) { pijl(ctx, 670, 330, 760, 330, C.line, Mu, 3, 14); const A = dnaDraad(ctx, 790, 330, 1790, 330, { w: 120, basen: true, seq, t: 0, draai: 0, a: Mu });
      if (Ve > 0.01) { ctx.save(); ctx.globalAlpha *= Ve; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(790 + 1000 * 5.5 / 12, 330, 88, 0, 6.283); ctx.stroke(); ctx.restore(); } }
    B73_begrip(ctx, 'mutatie', 1290, 120, Mu); naamBij(ctx, 'toevallig', '', 790 + 1000 * 5.5 / 12, 470, q.on('toevallig', 1, 0.4), 'center', C.goud);
    if (Er > 0.01) { B73_vink(ctx, 820, 790, 0.9, 10.5, { goud: true, a: Er }); naamBij(ctx, 'ouder', '', 750, 850, Er, 'center');
      pijl(ctx, 960, 690, 1160, 690, C.goud, Er, 4, 16); naamBij(ctx, 'DNA', '', 1060, 660, Er, 'center');
      B73_vink(ctx, 1360, 790, 0.85, 10.4, { goud: true, a: Er }); naamBij(ctx, 'jong', '', 1290, 850, Er, 'center'); }
    ctx.restore();
    if (af > 0.01) { B73_kaartAf(ctx, 960, 400, 900, 'Een mutatie omdat het nodig is', af, ramp(t, tAf + 0.5, 0.8)); B73_kaartAf(ctx, 960, 560, 900, 'Geoefend is geërfd', af, ramp(t, tAf + 1.0, 0.8)); }
  },
  // veel generaties: vijf rijen meetstreepjes onder elkaar, de gemiddeldelijn schuift stap voor stap omhoog
  s18(ctx, t, q) { bg(ctx, 'schema');
    const n = 5, G = clamp((t - 0.2) / Math.max(1, q.at('soort') - 0.2), 0, 1);
    for (let r = 0; r < n; r++) { const u = clamp(G * n - r, 0, 1); if (u <= 0) continue; const mms = B73_MM.map((m, i) => clamp(m + r * 0.28 + (hash(r * 10 + i) - 0.5) * 0.6, 7.6, 11.6));
      metaText(ctx, 'generatie ' + (r === 0 ? '1' : r === n - 1 ? '…' : r + 1), 120, 130 + r * 150, C.text2, 'left', 22);
      B73_meterRij(ctx, 360, 1700, 150 + r * 150, mms, { a: u, s: 0.28, hk: 9, gem: 1 }); }
    B73_begrip(ctx, 'evolutie', 960, 900 - 50, Math.max(q.on('verandert', 1, 0.5), q.on('evolutie', 1, 0.5)));
  },
  // aanpassing: grote vink (1 cm = 54 px) kraakt een hard zaad; omgeving als icoon
  s19(ctx, t, q) { bg(ctx, 'schema'); const s = 2.5, x = 900, y = 820;
    ctx.save(); roundRect(ctx, 300, 180, 1100, 690, 16); ctx.clip(); ctx.fillStyle = '#26354F'; ctx.fillRect(300, 180, 1100, 690); ctx.fillStyle = '#5E5244'; ctx.fillRect(300, y, 1100, 60); ctx.restore(); B73_kader(ctx, 300, 180, 1100, 690, { maat: '± 12 cm' });
    B73_vink(ctx, x, y, s, 10.8, { goud: true, houding: 'pikken', pik: 0.6, kraak: (t * 1.2) % 1 });
    B73_tribulus(ctx, x + 250, y - 18, 54, { hoek: 0.3, open: ramp(t, 1.0, 1.5) });
    zonIcoon(ctx, 1650, 300, 150, { a: q.on('droog', 1, 0.5), t });
    B73_begrip(ctx, 'aanpassing', 850, 150, q.on('aanpassing', 1, 0.5)); B73_begrip(ctx, 'evolutie', 1650, 640, 1 - ramp(t, 3.4, 0.6), C.text2);
    naamBij(ctx, 'omgeving', '', 1650, 440, q.on('omgeving', 1, 0.5), 'center', C.teal);
  },
  // samenvatting: drie stappen
  s20(ctx, t, q) { bg(ctx, 'schema');
    const A = [q.on('variatie', 1, 0.5), q.on('selectie', 1, 0.5), q.on('generaties', 1, 0.5)], E = q.on('evolutie', 1, 0.5);
    const X = [330, 960, 1590];
    ['variatie', 'selectie', 'doorgeven'].forEach((nm, i) => { if (A[i] <= 0.01) return; ctx.save(); ctx.globalAlpha = A[i]; roundRect(ctx, X[i] - 280, 160, 560, 470, 18); ctx.fillStyle = rgba('#0D1420', 0.6); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      tag(ctx, nm, X[i], 230, C.goud, A[i], 'center', 36); });
    if (A[0] > 0.01) B73_meterRij(ctx, X[0] - 250, X[0] + 250, 460, [8.2, 10.8, 9.2, 11.0, 8.6], { s: 0.42, hk: 11, a: A[0] });
    if (A[1] > 0.01) { B73_meterRij(ctx, X[1] - 250, X[1] + 250, 460, [8.2, 10.8, 9.2, 11.0, 8.6], { s: 0.42, hk: 11, a: A[1], weg: [0, 2, 4], wegU: ramp(t, q.at('selectie') + 0.3, 1.2) });
      ctx.save(); ctx.globalAlpha = A[1]; ctx.fillStyle = '#5E5244'; ctx.fillRect(X[1] - 60, 382, 120, 10); ctx.restore(); B73_tribulus(ctx, X[1], 370, 30, { a: A[1] }); }
    if (A[2] > 0.01) B73_meterRij(ctx, X[2] - 250, X[2] + 250, 460, [10.4, 9.6, 10.9, 10.1, 9.2], { s: 0.42, hk: 11, a: A[2] });
    if (E > 0.01) { pijl(ctx, 160, 720, 1760, 720, C.goud, E, 5, 22); B73_begrip(ctx, 'veel generaties: evolutie', 960, 820, E); }
  },
  // raadsel: figurant aan de keukentafel (1 cm = 3,6 px: persoon ± 1,75 m zittend), kalender met maar een paar vinkjes; LATER: op de bank
  s21(ctx, t, q) { bg(ctx, 'schema');
    const L = q.on('later', 1, 0.5);
    if (L < 1) { ctx.save(); ctx.globalAlpha = 1 - L;
      B73_tafel(ctx, 760, 600, 560); B73_stoel(ctx, 560, 860); persoon(ctx, 'joost', 560, 860, 620, { outfit: 'gewoon', pose: 'zit', zitHoogte: 260, kijk: 1, uit: 'neutraal', t });
      B73_doosje(ctx, 860, 600, 1.2); B73_kalender(ctx, 1180, 230, 380, 3, 1); naamBij(ctx, 'kuur', '', 1370, 210, q.on('kuur', 1, 0.4), 'center');
      ctx.restore(); }
    if (L > 0.01) { ctx.save(); ctx.globalAlpha = L; B73_bank(ctx, 760, 860, 680); persoon(ctx, 'joost', 700, 860, 620, { outfit: 'gewoon', pose: 'zit', zitHoogte: 200, kijk: 1, uit: 'moe', t }); tag(ctx, 'later', 1300, 300, C.text2, L, 'center', 36); ctx.restore(); }
    const R = q.on('raadsel', 1, 0.5); if (R > 0.01) { ctx.save(); ctx.globalAlpha = R; roundRect(ctx, 1380, 640, 400, 120, 18); ctx.fillStyle = rgba('#0D1420', 0.9); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); text(ctx, 'Raadsel', 1580, 718, fTitel(52), C.text, 'center'); ctx.restore(); }
  },
});

// Vragen uit (B9): s14 is als geheel de vraag van de docent ('Waar komen die hoge snavels vandaan, vraagt de docent. Wat denk je?').
// De speler knipt alleen zinnen die op '?' eindigen; hier knippen we de hele alinea, vanaf de stilte vóór 'Waar'. De speler bouwt zijn tijdlijn pas bij 'load', dus deze vervanging (DOMContentLoaded, na het spelerscript) telt al mee.
window.addEventListener('DOMContentLoaded', () => { try { if (typeof vraagCuts !== 'function' || typeof buildTimeline !== 'function') return;
  const org = vraagCuts; vraagCuts = function (seg) { if (seg && seg.id === 's14') { const w = seg.words || []; if (w.length) return [[Math.max(0, w[0].s - 0.05), seg.dur || (w[w.length - 1].e + 0.3)]]; } return org(seg); };
  } catch (e) {} });
