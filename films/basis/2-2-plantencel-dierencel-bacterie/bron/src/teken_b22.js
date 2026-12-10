// Basis biologie 2.2 · Plantencel, dierencel, bacterie — eigen tekeningen (v1.0, 10 dec 2026).
// Cellen en microscoop komen uit engine/teken_basis.js (reeksbibliotheek). Hier: beeldvelden, de herkenningskaart (het 'dossier'),
// labspullen (glaasjes, slablad, wattenstaafje, yoghurt, ui, plantje, pillendoosje).

const B22K = { x: 1330, y: 150, w: 550 }; // vaste plek van de herkenningskaart in de hoofdstukken
const B22_RIJ = ['KERN?', 'CELWAND?', 'BLADGROEN?'];

function B22_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B22_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); }

// etiket zoals op een preparaatglaasje: wit vlak met een cijfer
function B22_etiket(ctx, x, y, nr, a = 1, s = 1, hl = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - 30 * s, y - 28 * s, 60 * s, 56 * s, 8 * s); shape(ctx, '#F2EEE4', hl > 0.01 ? C.goud : '#B8B0A0', hl > 0.01 ? 4 : 2);
  text(ctx, String(nr), x, y + 14 * s, fTekst(40 * s, 800), '#1A2740', 'center'); ctx.restore(); }

// rond beeldveld (wat je door de microscoop ziet), Micro binnen de cirkel
function B22_veld(ctx, x, y, r, soort, o = {}) {
  const { a = 1, t = 0, hlKern = 0, hlRod = 0, nr = null, rand = C.goud } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.clip(); ctx.fillStyle = C.bgMicro; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  const kernen = [];
  if (soort === 'plant') { const cw = r * 0.8, ch = r * 0.56;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const cx = x + i * cw + (j % 2 ? cw / 2 : 0), cy = y + j * ch; if (Math.abs(cx - x) > r + cw || Math.abs(cy - y) > r + ch) continue;
      const k = plantenCel(ctx, cx, cy, cw - 3, ch - 3, { t, toonMito: false, bladgroen: o.groen !== false }); if (Math.hypot(k.kern[0] - x, k.kern[1] - y) < r * 0.75) kernen.push(k.kern); } }
  if (soort === 'wang') { [[-0.42, -0.3, 0.62, 0.46, 3], [0.38, 0.18, 0.6, 0.44, 7], [-0.25, 0.62, 0.5, 0.34, 11]].forEach(c => { const k = dierlijkeCel(ctx, x + c[0] * r, y + c[1] * r, c[2] * r, c[3] * r, { t, seed: c[4] }); if (c[4] !== 11) kernen.push(k.kern); }); }
  if (soort === 'bact') { for (let i = 0; i < 46; i++) { const an = hash(i * 13 + 2) * 6.283, d = Math.sqrt(hash(i * 13 + 5)) * r * 0.95; const w = wander(i, t, 3, 0.3);
      bacterieCel(ctx, x + Math.cos(an) * d + w.x, y + Math.sin(an) * d + w.y, r * 0.17, r * 0.065, { rot: hash(i * 7 + 1) * 3.14 }); } }
  ctx.restore();
  ctx.strokeStyle = rand; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.stroke();
  if (hlKern > 0.01) kernen.forEach(k => { ctx.save(); ctx.globalAlpha *= hlKern; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(k[0], k[1], r * 0.13, 0, 6.283); ctx.stroke(); ctx.restore(); });
  if (hlRod > 0.01) { ctx.save(); ctx.globalAlpha *= hlRod; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, 6.283); ctx.stroke(); ctx.restore(); }
  if (nr != null) B22_etiket(ctx, x, y - r - 4, nr, 1, 0.9);
  ctx.restore();
}

// herkenningskaart: drie rijen (KERN? CELWAND? BLADGROEN?) x drie kolommen (glaasje 1, 2, 3)
// o.rijen = alpha per rij; o.cel = {'r,c': [v(1 ja | -1 nee), a]}; o.namen = [[tekst, a], ...] per kolom (alleen bij brede kaart)
function B22_kaart(ctx, x, y, o = {}) {
  const { a = 1, w = B22K.w, rijen = [0, 0, 0], cel = {}, hlRij = [0, 0, 0], hlKol = [0, 0, 0], namen = [], lw = 220, rh = 96, hh = 124, wandLetOp = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; const cw = (w - lw) / 3, nR = 3, Hh = hh + nR * rh + 16;
  roundRect(ctx, x, y, w, Hh, 16); shape(ctx, rgba(C.fill, 0.92), C.line, 1.5);
  metaText(ctx, 'HERKENNINGSKAART', x + 22, y + 40, C.grain, 'left', 28);
  for (let c = 0; c < 3; c++) { const cx = x + lw + cw * (c + 0.5);
    if (hlKol[c] > 0.01) B22_laag(ctx, hlKol[c], () => { roundRect(ctx, cx - cw / 2 + 6, y + 8, cw - 12, Hh - 16, 12); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); });
    const nm = namen[c]; const ny = nm && nm[1] > 0.01 ? 1 : 0;
    B22_etiket(ctx, cx, y + 86, c + 1, 1, 0.8, 0);
  }
  for (let r = 0; r < nR; r++) { const ra = rijen[r]; if (ra <= 0.01) continue; const ry = y + hh + r * rh;
    B22_laag(ctx, ra, () => {
      ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 16, ry); ctx.lineTo(x + w - 16, ry); ctx.stroke();
      if (hlRij[r] > 0.01) B22_laag(ctx, hlRij[r], () => { roundRect(ctx, x + 8, ry + 6, w - 16, rh - 12, 12); ctx.fillStyle = rgba(C.goud, 0.14); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); });
      text(ctx, B22_RIJ[r], x + 24, ry + rh / 2 + 12, fTekst(32, 700), C.text, 'left');
      for (let c = 0; c < 3; c++) { const k = cel[r + ',' + c]; const cx = x + lw + cw * (c + 0.5), cy = ry + rh / 2;
        if (!k || k[1] <= 0.01) { circ(ctx, cx, cy, 6, rgba(C.line, 0.4)); continue; }
        if (k[0] > 0) vink_(ctx, cx, cy, 22, k[1], C.groen); else kruis(ctx, cx, cy, 17, k[1], C.koraal);
        if (r === 1 && c === 2 && wandLetOp > 0.01) B22_laag(ctx, wandLetOp, () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 36, 0, 6.283); ctx.stroke(); }); }
    }); }
  // namen onder de kolommen (brede kaart in de samenvatting)
  namen.forEach((nm, c) => { if (!nm || nm[1] <= 0.01) return; const cx = x + lw + cw * (c + 0.5); metaText(ctx, nm[0], cx, y + Hh + 44, nm[2] || C.text, 'center', 28); });
  ctx.restore();
}

// ---------- labspullen (Schema, lijntekening met vlakke kleur) ----------
function B22_glaasje(ctx, x, y, s, nr, a = 1, hl = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  roundRect(ctx, -120, -36, 240, 72, 6); shape(ctx, rgba('#AFC0D0', 0.28), hl > 0.01 ? C.goud : '#AFC0D0', hl > 0.01 ? 4 : 2);
  roundRect(ctx, -110, -28, 64, 56, 4); shape(ctx, '#F2EEE4', '#B8B0A0', 1.5); text(ctx, String(nr), -78, 14, fTekst(40, 800), '#1A2740', 'center');
  ctx.beginPath(); ctx.ellipse(40, 0, 34, 20, 0, 0, 6.283); ctx.fillStyle = rgba('#C9C4BA', 0.5); ctx.fill();
  roundRect(ctx, 0, -28, 80, 56, 3); ctx.strokeStyle = rgba('#F2F2EE', 0.5); ctx.lineWidth = 1.5; ctx.stroke(); // dekglaasje
  ctx.restore(); }
function B22_sla(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 70); for (let i = 0; i <= 24; i++) { const u = i / 24, an = Math.PI * 0.5 + u * Math.PI * 2; const rr = 78 + 9 * Math.sin(u * 6.283 * 7); ctx.lineTo(Math.cos(an) * rr * 0.85, -10 + Math.sin(an) * rr); } ctx.closePath(); shape(ctx, '#7FC48F', '#A9DDB4', 2);
  ctx.strokeStyle = '#D8F0DC'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 70); ctx.lineTo(0, -60); ctx.stroke(); ctx.lineWidth = 2;
  for (let k = 0; k < 4; k++) { const yy = 40 - k * 28; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(-40, yy - 26); ctx.moveTo(0, yy); ctx.lineTo(40, yy - 26); ctx.stroke(); }
  ctx.restore(); }
function B22_watten(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.35);
  roundRect(ctx, -90, -5, 180, 10, 5); shape(ctx, '#E8E2D8', '#B8B0A0', 1.5);
  ctx.beginPath(); ctx.ellipse(-96, 0, 22, 13, 0, 0, 6.283); shape(ctx, '#F8F6F0', '#C9C4BA', 1.5); ctx.beginPath(); ctx.ellipse(96, 0, 22, 13, 0, 0, 6.283); shape(ctx, '#F8F6F0', '#C9C4BA', 1.5);
  ctx.restore(); }
function B22_yoghurt(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); // y = onderkant
  ctx.beginPath(); ctx.moveTo(-62, -150); ctx.lineTo(62, -150); ctx.lineTo(50, 0); ctx.lineTo(-50, 0); ctx.closePath(); shape(ctx, '#F2EEE4', '#B8B0A0', 2);
  ctx.beginPath(); ctx.moveTo(-58, -105); ctx.lineTo(58, -105); ctx.lineTo(54, -62); ctx.lineTo(-54, -62); ctx.closePath(); ctx.fillStyle = C.teal; ctx.fill();
  roundRect(ctx, -70, -164, 140, 18, 6); shape(ctx, '#D4D8DE', '#9AA3B2', 1.5); ctx.restore(); }
function B22_lepel(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.6);
  roundRect(ctx, -6, 0, 12, 90, 6); shape(ctx, '#C9CED6', '#9AA3B2', 1.5); ctx.beginPath(); ctx.ellipse(0, -8, 16, 22, 0, 0, 6.283); shape(ctx, '#C9CED6', '#9AA3B2', 1.5);
  ctx.beginPath(); ctx.ellipse(0, -10, 11, 15, 0, 0, 6.283); ctx.fillStyle = '#F2EEE4'; ctx.fill(); ctx.restore(); }
function B22_plantje(ctx, x, y, s, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); // y = onderkant pot
  ctx.beginPath(); ctx.moveTo(-60, -90); ctx.lineTo(60, -90); ctx.lineTo(46, 0); ctx.lineTo(-46, 0); ctx.closePath(); shape(ctx, C.oker, lighten(C.oker, 0.3), 2);
  ctx.strokeStyle = '#5FA86E'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(0, -330); ctx.stroke();
  for (let k = 0; k < 4; k++) { const yy = -140 - k * 50, sd = k % 2 ? 1 : -1; ctx.save(); ctx.translate(0, yy); ctx.rotate(sd * (0.7 + 0.04 * Math.sin(t + k)));
    ctx.beginPath(); ctx.ellipse(0, -42, 20, 44, 0, 0, 6.283); shape(ctx, '#7FC48F', '#A9DDB4', 1.5); ctx.restore(); }
  ctx.restore(); }
function B22_ui(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -120); ctx.bezierCurveTo(20, -80, 95, -60, 92, 0); ctx.bezierCurveTo(90, 60, 40, 84, 0, 84); ctx.bezierCurveTo(-40, 84, -90, 60, -92, 0); ctx.bezierCurveTo(-95, -60, -20, -80, 0, -120); ctx.closePath(); shape(ctx, '#E8D9C0', '#B8A688', 2);
  ctx.strokeStyle = rgba('#B8A688', 0.8); ctx.lineWidth = 1.5; for (const k of [-0.55, 0, 0.55]) { ctx.beginPath(); ctx.moveTo(0, -112); ctx.quadraticCurveTo(k * 140, 0, k * 40, 82); ctx.stroke(); }
  ctx.strokeStyle = '#C9C0AA'; ctx.lineWidth = 2; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 8, 84); ctx.lineTo(i * 12, 100); ctx.stroke(); }
  ctx.restore(); }
function B22_pillen(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  roundRect(ctx, -160, -70, 320, 140, 12); shape(ctx, '#F2EEE4', '#B8B0A0', 2); ctx.fillStyle = C.teal; ctx.fillRect(-160, -70, 320, 22);
  text(ctx, 'PENICILLINE', 0, 18, fTekst(40, 800), '#1A2740', 'center'); text(ctx, 'tegen bacteriën', 0, 52, fTekst(26, 600), '#4A5670', 'center');
  [[200, -10, 0.5], [230, 40, -0.3]].forEach(([px, py, r]) => { ctx.save(); ctx.translate(px, py); ctx.rotate(r); roundRect(ctx, -34, -14, 68, 28, 14); ctx.fillStyle = '#F2F2EE'; ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(0, -14, 34, 28); ctx.clip(); roundRect(ctx, -34, -14, 68, 28, 14); ctx.fillStyle = C.teal; ctx.fill(); ctx.restore(); roundRect(ctx, -34, -14, 68, 28, 14); ctx.strokeStyle = '#9AA3B2'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); });
  ctx.restore(); }
function B22_maan(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#E8E2C8'; ctx.fill(); ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.2, r * 0.9, 0, 6.283); ctx.fillStyle = C.bgSchema; ctx.fill(); ctx.restore(); }
function B22_tafel(ctx, x1, x2, y) { roundRect(ctx, x1, y, x2 - x1, 22, 6); shape(ctx, '#3A4A66', '#56627E', 1.5); ctx.fillStyle = '#2E3A52'; ctx.fillRect(x1 + 30, y + 22, 18, 860 - y - 22); ctx.fillRect(x2 - 48, y + 22, 18, 860 - y - 22); }

// lichtstralen (goud) die van linksboven op een punt vallen
function B22_licht(ctx, x, y, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ox = x - 150 + i * 70, oy = y - 190; const u = ((t * 0.7 + i * 0.25) % 1); const sx = ox, sy = oy; ctx.save(); ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 90, sy + 150); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }

// bacterie met een kapotte celwand (raadsel): open = 0..1
function B22_bacterieKapot(ctx, cx, cy, L, Hh, open, o = {}) { const { a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  bacterieCel(ctx, cx, cy, L, Hh, { t, rot: 0 });
  if (open > 0.01) { const gx = cx + L * 0.12, gy = cy - Hh / 2; ctx.save(); // scheur in de celwand bovenop, cytoplasma bolt naar buiten
    ctx.fillStyle = C.bgMicro; open *= 1.7; ctx.fillRect(gx - 30 * open, gy - 8, 60 * open, Hh * 0.16);
    ctx.beginPath(); ctx.ellipse(gx, gy, 34 * open, 30 * open, 0, Math.PI, 0); ctx.fillStyle = rgba('#2A3448', 0.95); ctx.fill(); ctx.strokeStyle = rgba(C.er, 0.9); ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx - 30 * open - 10, gy - 4); ctx.lineTo(gx - 30 * open, gy + 6); ctx.moveTo(gx + 30 * open + 10, gy - 4); ctx.lineTo(gx + 30 * open, gy + 6); ctx.stroke();
    ctx.restore(); }
  ctx.restore(); }
