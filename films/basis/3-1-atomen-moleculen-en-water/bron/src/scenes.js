
function tag(ctx, s, x, y, col, a = 1, align = 'center', px = 32) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTekst(px, 600); const w = ctx.measureText(s).width + 40; const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x; roundRect(ctx, x0, y - px - 6, w, px + 22, (px + 22) / 2); shape(ctx, rgba(col, 0.16), col, 1.5); text(ctx, s, x0 + w / 2, y, fTekst(px, 600), C.text, 'center'); ctx.restore(); }
function regel(ctx, s, x, y, a = 1, col = C.text, px = 32, align = 'left', w = 600) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; text(ctx, s, x, y, fTekst(px, w), col, align); ctx.restore(); }
function vraagteken(ctx, x, y, a = 1, px = 120) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; text(ctx, '?', x, y, fTitel(px), C.goud, 'center'); ctx.restore(); }
function kruis(ctx, x, y, s, a = 1, col = C.koraal) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore(); }
function vink_(ctx, x, y, s, a = 1, col = C.groen) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s * 0.3, y + s * 0.7); ctx.lineTo(x + s, y - s * 0.8); ctx.stroke(); ctx.restore(); }
function pijl(ctx, x1, y1, x2, y2, col, a = 1, lw = 4, kop = 16) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const an = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - kop * Math.cos(an - 0.45), y2 - kop * Math.sin(an - 0.45)); ctx.lineTo(x2 - kop * Math.cos(an + 0.45), y2 - kop * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill(); ctx.restore(); }
function wolk(ctx, x, y, w, h, s, a = 1, col = '#F2F2EE', px = 28) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 6.283); shape(ctx, rgba(col, 0.95), null); circ(ctx, x + 30, y + h + 12, 10, rgba(col, 0.95)); circ(ctx, x + 10, y + h + 34, 6, rgba(col, 0.95)); ctx.font = fTekst(px, 600); ctx.fillStyle = '#121A26'; ctx.textAlign = 'center'; const words = s.split(' '); let l1 = '', l2 = ''; for (const wd of words) { if (ctx.measureText(l1 + ' ' + wd).width < w - 50 && !l2) l1 = l1 ? l1 + ' ' + wd : wd; else l2 = l2 ? l2 + ' ' + wd : wd; } if (l2) { ctx.fillText(l1, x + w / 2, y + h / 2 - 4); ctx.fillText(l2, x + w / 2, y + h / 2 + px + 2); } else ctx.fillText(l1, x + w / 2, y + h / 2 + 10); ctx.textAlign = 'left'; ctx.restore(); }


function paneel(ctx, x, y, w, h, titel, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.fill, 0.45), C.line, 1.5); if (titel) regel(ctx, titel, x + w / 2, y + 44, 1, C.text2, 26, 'center', 700); ctx.restore(); }
function zon(ctx, x, y, r, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const an = i * 0.628 + t * 0.2; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 1.3, y + Math.sin(an) * r * 1.3); ctx.lineTo(x + Math.cos(an) * r * 1.65, y + Math.sin(an) * r * 1.65); ctx.stroke(); } circ(ctx, x, y, r, '#F2C94C'); ctx.restore(); }

// ---------- tekeningen ----------
function figuur(ctx, x, y, h, col = '#5A6478', o = {}) { const { a = 1, jas = null, hoofd = '#C9A688' } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const s = h / 300; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#2A3446'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-18, -110); ctx.moveTo(20, 0); ctx.lineTo(18, -110); ctx.stroke();
  roundRect(ctx, -48, -230, 96, 130, 30); shape(ctx, jas || col, null); circ(ctx, 0, -262, 34, hoofd); ctx.restore(); }
function bubbel(ctx, x, y, s2, col = '#F2F2EE', a = 1, px = 34) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTekst(px, 800); const w = Math.max(56, ctx.measureText(s2).width + 30); roundRect(ctx, x - w / 2, y - px - 12, w, px + 24, 14); shape(ctx, col, null); ctx.beginPath(); ctx.moveTo(x - 8, y + 12); ctx.lineTo(x, y + 26); ctx.lineTo(x + 8, y + 12); ctx.fillStyle = col; ctx.fill(); text(ctx, s2, x, y, fTekst(px, 800), '#121A26', 'center'); ctx.restore(); }
function lijnenKaart(ctx, x, y, w, h, a = 1, hl = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 12); shape(ctx, '#F2F2EE', '#9AA3B2', 2); ctx.strokeStyle = '#121A26'; ctx.lineWidth = 8; ctx.lineCap = 'butt';
  const base = y + h - 50, L = [h * 0.5, h * 0.62, h * 0.38]; ctx.beginPath(); ctx.moveTo(x + w * 0.16, base); ctx.lineTo(x + w * 0.16, base - h * 0.62); ctx.stroke();
  ['A', 'B', 'C'].forEach((l, i) => { const xx = x + w * (0.45 + i * 0.18); ctx.strokeStyle = i === 1 && hl > 0.5 ? C.groen : '#121A26'; ctx.beginPath(); ctx.moveTo(xx, base); ctx.lineTo(xx, base - L[i]); ctx.stroke(); text(ctx, l, xx, base + 36, fTekst(30, 800), '#121A26', 'center'); }); ctx.restore(); }
function stippen(ctx, x, y, n, k, col, a = 1, per = 10, r = 14, gap = 36) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < n; i++) circ(ctx, x + (i % per) * gap, y + Math.floor(i / per) * gap, r, i < k ? col : '#3A4458'); ctx.restore(); }
function balk(ctx, x, y, w, frac, col, label, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, 40, 10); shape(ctx, '#2A3446', C.line, 1.5); if (frac > 0.005) { roundRect(ctx, x, y, Math.max(20, w * frac), 40, 10); shape(ctx, rgba(col, 0.75), col, 2); } if (label) regel(ctx, label, x, y - 14, 1, C.text, 24, 'left', 700); ctx.restore(); }
function schakelaars(ctx, x, y, n, aan, a = 1, max = 30) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 20, y - 40, n * 44 + 30, 150, 12); shape(ctx, '#3A3E46', '#6A7080', 2); for (let i = 0; i < n; i++) { const on = i < aan; roundRect(ctx, x + i * 44, y, 28, 50, 6); shape(ctx, on ? C.koraal : '#8A8E96', null); circ(ctx, x + i * 44 + 14, y - 16, 6, on ? '#F2C94C' : '#5A5E66'); if (i % 5 === 0 || i === n - 1) text(ctx, String(15 * (i + 1)), x + i * 44 + 14, y + 84, fTekst(16, 700), '#C9CED6', 'center'); } ctx.restore(); }
function marshmallow(ctx, x, y, s = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, 28 * s, 10 * s, 0, 0, 6.283); ctx.fillStyle = '#E8E2D8'; ctx.fill(); ctx.fillStyle = '#F8F4EE'; ctx.fillRect(x - 28 * s, y - 36 * s, 56 * s, 36 * s); ctx.beginPath(); ctx.ellipse(x, y - 36 * s, 28 * s, 10 * s, 0, 0, 6.283); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore(); }
function bord(ctx, x, y, s = 1, n = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, 90 * s, 26 * s, 0, 0, 6.283); shape(ctx, '#D8DEE4', '#9AA3B2', 2); for (let i = 0; i < n; i++) marshmallow(ctx, x + (i - (n - 1) / 2) * 60 * s, y + 4 * s, s); ctx.restore(); }
function klokje(ctx, x, y, r, frac, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; circ(ctx, x, y, r, '#F2F2EE', '#9AA3B2', 3); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 6, -Math.PI / 2, -Math.PI / 2 + frac * 6.283); ctx.closePath(); ctx.fillStyle = rgba(C.goud, 0.6); ctx.fill(); ctx.restore(); }
function stempel(ctx, x, y, s2, col, a = 1, rot = -0.15) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.font = fTekst(40, 800); const w = ctx.measureText(s2).width + 50; roundRect(ctx, -w / 2, -38, w, 70, 10); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke(); text(ctx, s2, 0, 12, fTekst(40, 800), col, 'center'); ctx.restore(); }
function map_(ctx, x, y, a = 1, lab = 'archief') { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#C9A35C'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 80, y); ctx.lineTo(x + 100, y + 20); ctx.lineTo(x + 240, y + 20); ctx.lineTo(x + 240, y + 180); ctx.lineTo(x, y + 180); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#F2EAD8'; ctx.fillRect(x + 20, y + 40, 200, 120); ctx.strokeStyle = '#9A8A6A'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x + 36, y + 64 + i * 20); ctx.lineTo(x + 200 - (i % 2) * 40, y + 64 + i * 20); ctx.stroke(); } text(ctx, lab, x + 120, y + 214, fTekst(22, 700), C.text2, 'center'); ctx.restore(); }
function assen(ctx, x, y, w, h, xl, yl) { ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke(); if (xl) metaText(ctx, xl, x + w, y + h + 34, C.text2, 'right', 18); metaText(ctx, yl, x, y - 16, C.text2, 'left', 18); }

function chip(ctx, s, x, y, col, a = 1, px = 24) { tag(ctx, s, x, y, col, a, 'center', px); }
const SCENES = {};
// hersenen in zijaanzicht, voorkant links
function brein(ctx, x, y, s, a = 1, o = {}) { if (a <= 0.01) return; const { amy = 0, pfc = 0, rem = 0, gloed = 0, t = 0 } = o; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-300, 40); ctx.bezierCurveTo(-330, -120, -170, -230, 10, -220); ctx.bezierCurveTo(200, -215, 320, -110, 300, 20); ctx.bezierCurveTo(290, 100, 220, 130, 150, 120); ctx.bezierCurveTo(100, 170, 20, 160, -40, 120); ctx.bezierCurveTo(-140, 140, -260, 120, -300, 40); ctx.closePath(); shape(ctx, '#3A3550', '#8C7BBF', 2.5);
  ctx.strokeStyle = rgba('#8C7BBF', 0.5); ctx.lineWidth = 2; [[-200, -120, -120, -40], [-60, -190, -20, -80], [80, -190, 60, -60], [180, -130, 200, -30], [-230, 20, -120, 40], [20, 40, 140, 30]].forEach(([a1, b1, a2, b2]) => { ctx.beginPath(); ctx.moveTo(a1, b1); ctx.quadraticCurveTo((a1 + a2) / 2 + 30, (b1 + b2) / 2, a2, b2); ctx.stroke(); });
  // cerebellum + hersenstam
  ctx.beginPath(); ctx.ellipse(210, 120, 80, 45, 0.2, 0, 6.283); shape(ctx, '#34304A', rgba('#8C7BBF', 0.7), 2); roundRect(ctx, 90, 110, 50, 130, 20); shape(ctx, '#34304A', rgba('#8C7BBF', 0.7), 2);
  if (pfc > 0.01) { ctx.save(); ctx.globalAlpha *= pfc; ctx.beginPath(); ctx.ellipse(-230, 40, 70, 50, 0.3, 0, 6.283); shape(ctx, rgba(C.teal, 0.55), C.teal, 2.5); ctx.restore(); }
  if (amy > 0.01) { ctx.save(); ctx.globalAlpha *= amy; const pulse = gloed ? 1 + 0.25 * Math.sin(t * 6) * gloed : 1; if (gloed) { circ(ctx, -40, 70, 40 * pulse, rgba(C.koraal, 0.18 * gloed)); circ(ctx, -40, 70, 62 * pulse, rgba(C.koraal, 0.08 * gloed)); } ctx.beginPath(); ctx.ellipse(-40, 70, 26, 18, 0, 0, 6.283); shape(ctx, C.koraal, lighten(C.koraal, 0.4), 2); ctx.restore(); }
  if (rem > 0.01) { ctx.save(); ctx.globalAlpha *= rem; ctx.strokeStyle = C.teal; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-175, 60); ctx.quadraticCurveTo(-120, 100, -78, 72); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-74, 52); ctx.lineTo(-82, 92); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
// Wat word jij? · Psychologie 2 / Neurowetenschappen · Kijken in een denkend brein — eigen tekeningen (v1.0, 20 okt 2026).
// Rode draad: het methodenbord (WAAR · WANNEER · OORZAAK?). Elke rij komt erbij, het bord wordt nooit vervangen.

// ---------- methodenbord ----------
// rows: [{n, waar (0..1), wanneer (0..1), oorzaak: 'ja'|'nee'|'?', a (0..1), hi (0..1)}]
const BORD_RIJEN = {
  laesie:  { n: 'laesie',        waar: 0.5,  wanneer: 0.05, oorzaak: 'ja?' },
  cel:     { n: 'elektrode bij één cel', waar: 0.95, wanneer: 0.97, oorzaak: 'nee' },
  eeg:     { n: 'EEG',           waar: 0.22, wanneer: 0.95, oorzaak: 'nee' },
  fmri:    { n: 'fMRI',          waar: 0.8,  wanneer: 0.2,  oorzaak: 'nee' },
  tms:     { n: 'TMS',           waar: 0.55, wanneer: 0.85, oorzaak: 'ja' },
  opto:    { n: 'optogenetica',  waar: 0.95, wanneer: 0.97, oorzaak: 'ja' }
};
function methodenBord(ctx, x, y, s, rij, a = 1, o = {}) { if (a <= 0.01) return; const { hi = null, groei = {} } = o; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  roundRect(ctx, 0, 0, 840, 120 + rij.length * 92, 16); shape(ctx, rgba(C.fill, 0.75), C.line, 1.5);
  metaText(ctx, 'METHODE', 28, 52, C.grain, 'left', 28); metaText(ctx, 'WAAR', 330, 52, C.grain, 'left', 28); metaText(ctx, 'WANNEER', 500, 52, C.grain, 'left', 28); metaText(ctx, 'OORZAAK?', 672, 52, C.grain, 'left', 28);
  ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(20, 74); ctx.lineTo(820, 74); ctx.stroke();
  rij.forEach((k, i) => { const R = BORD_RIJEN[k]; if (!R) return; const g = groei[k] == null ? 1 : groei[k]; if (g <= 0.01) return; const yy = 120 + i * 92; ctx.save(); ctx.globalAlpha *= Math.min(1, g * 1.5);
    const on = hi === k; if (on) { roundRect(ctx, 10, yy - 46, 820, 80, 10); shape(ctx, rgba(C.goud, 0.12), C.goud, 2); }
    text(ctx, R.n, 28, yy + 6, fTekst(R.n.length > 14 ? 26 : 32, 700), on ? C.goud : C.text, 'left');
    const bar = (bx, v, col) => { roundRect(ctx, bx, yy - 14, 130, 22, 8); shape(ctx, '#2A3A58', rgba(C.line, 0.6), 1); const w = 130 * v * clamp(g * 1.4 - 0.3, 0, 1); if (w > 16) { roundRect(ctx, bx, yy - 14, w, 22, 8); shape(ctx, rgba(col, 0.8), col, 1.5); } };
    bar(330, R.waar, C.teal); bar(500, R.wanneer, C.oker);
    const oz = R.oorzaak, oa = clamp(g * 2 - 1, 0, 1); if (oa > 0.01) { ctx.save(); ctx.globalAlpha *= oa;
      if (oz === 'nee') { kruis(ctx, 740, yy - 4, 30, 1, C.koraal); }
      else if (oz === 'ja') { vink_(ctx, 740, yy - 4, 34, 1, C.groen); }
      else { vink_(ctx, 730, yy - 4, 28, 1, rgba(C.groen, 0.7)); text(ctx, '?', 762, yy + 8, fTekst(30, 800), C.groen, 'left'); }
      ctx.restore(); }
    ctx.restore(); });
  ctx.restore(); }

// ---------- hersenen van boven / zij ----------
// gebruikt brein() uit de therapiefilm (zijaanzicht, voorkant links) voor de basisvorm
function vlek(ctx, x, y, r, col, a = 1, t = 0, puls = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const p = 1 + puls * 0.08 * Math.sin(t * 5); ctx.beginPath(); ctx.ellipse(x, y, r * p, r * 0.75 * p, 0.2, 0, 6.283); shape(ctx, rgba(col, 0.75), lighten(col, 0.35), 2); ctx.restore(); }
// schets van de schedel met de baan van de staaf (Gage), voorkant links
function schedelStaaf(ctx, x, y, s, a = 1, u = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-170, 60); ctx.bezierCurveTo(-200, -120, -60, -230, 60, -215); ctx.bezierCurveTo(190, -200, 230, -60, 200, 40); ctx.bezierCurveTo(190, 100, 140, 120, 120, 150); ctx.lineTo(60, 160); ctx.lineTo(40, 210); ctx.lineTo(-60, 210); ctx.bezierCurveTo(-110, 200, -150, 160, -170, 60); ctx.closePath(); shape(ctx, '#E8E2D2', '#B8B0A0', 2.5);
  // oogkas
  ctx.beginPath(); ctx.ellipse(-110, 10, 34, 26, 0, 0, 6.283); shape(ctx, '#3A3550', null);
  // staaf: van onder de wang schuin omhoog door de voorkant van de schedel
  const x0 = -150, y0 = 300, x1 = 60, y1 = -300; const xe = lerp(x0, x1, u), ye = lerp(y0, y1, u);
  ctx.strokeStyle = '#6E6A66'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xe, ye); ctx.stroke();
  ctx.strokeStyle = '#9A958E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 - 4, y0); ctx.lineTo(xe - 4, ye); ctx.stroke();
  ctx.restore(); }

// ---------- lab en apparaten ----------
// EEG-kap: elektroden als stipjes op een halve boog boven een hoofd op (x, y = kruin)
function eegKap(ctx, x, y, r, a = 1, t = 0, act = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y + r * 0.85, r, Math.PI * 1.08, Math.PI * 1.92); ctx.strokeStyle = rgba(C.line, 0.9); ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 9; i++) { const an = Math.PI * (1.12 + i * 0.095); const px = x + Math.cos(an) * r, py = y + r * 0.85 + Math.sin(an) * r; const on = act > 0 && (Math.sin(t * 3 + i) > 0.3); circ(ctx, px, py, 9, on ? C.teal : '#AFC0D0', '#121A26', 1.5); }
  ctx.restore(); }
// golflijn (EEG-spoor): freq in Hz, amp in px, piek = extra uitslag rond tPiek (s)
function golf(ctx, x, y, w, amp, a = 1, o = {}) { if (a <= 0.01) return; const { freq = 10, t = 0, col = C.teal, piek = 0, tPiek = 0.6, seed = 1, schaal = 1 } = o; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= w; i += 3) { const tt = i / w * schaal; let v = Math.sin((tt + t * 0.25) * freq * 6.283) * 0.6 + Math.sin((tt * 3.7 + seed) * freq * 2.1) * 0.25 + (hash(Math.floor(i / 3) + seed * 97) - 0.5) * 0.35; if (piek) v -= piek * Math.exp(-Math.pow((tt - tPiek) / 0.05, 2)) * 2.2; const py = y + v * amp; if (i === 0) ctx.moveTo(x + i, py); else ctx.lineTo(x + i, py); }
  ctx.stroke(); ctx.restore(); }
// één neuron met elektrode; spikes = pulsjes langs het axon
function neuronElektrode(ctx, x, y, s, a = 1, t = 0, vuurt = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = rgba(C.teal, 0.8); ctx.lineWidth = 4; ctx.lineCap = 'round';
  [[-1.1, 120], [-2.3, 110], [-2.9, 90], [2.6, 100], [-0.5, 90]].forEach(([an, l]) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Math.cos(an) * l * 0.5 + 10, Math.sin(an) * l * 0.5 - 10, Math.cos(an) * l, Math.sin(an) * l); ctx.stroke(); });
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(120, 30, 220, -20, 380, 20); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 36, 0.3, 0, 6.283); shape(ctx, rgba(C.teal, 0.3), C.teal, 2.5);
  if (vuurt > 0.01) { for (let k = 0; k < 3; k++) { const u = ((t * 1.3 + k * 0.33) % 1); const px = lerp(40, 380, u), py = Math.sin(u * 3.2) * 12; circ(ctx, px, py, 9, rgba(C.goud, vuurt), lighten(C.goud, 0.4), 1.5); } }
  // elektrode: dunne naald van rechtsboven naar de cel
  ctx.strokeStyle = '#D4D8DE'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(260, -260); ctx.lineTo(48, -30); ctx.stroke(); roundRect(ctx, 250, -300, 40, 60, 6); shape(ctx, '#8A8E96', null);
  ctx.restore(); }
// spike-spoor: verticale streepjes op tijden (s) binnen venster w
function spikeSpoor(ctx, x, y, w, tijden, a = 1, nu = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(C.line, 0.7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  ctx.strokeStyle = C.goud; ctx.lineWidth = 3; tijden.forEach(tt => { if (tt > nu) return; const px = x + tt * w; ctx.beginPath(); ctx.moveTo(px, y + 10); ctx.lineTo(px, y - 46); ctx.stroke(); }); ctx.restore(); }
// lichtstreepje op een scherm, onder hoek an (rad)
function streepScherm(ctx, x, y, s, an, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 90 * s, y - 70 * s, 180 * s, 140 * s, 8); shape(ctx, '#121A26', C.line, 2); ctx.translate(x, y); ctx.rotate(an); ctx.fillStyle = '#F2F2EE'; roundRect(ctx, -50 * s, -6 * s, 100 * s, 12 * s, 4); ctx.fill(); ctx.restore(); }
// MRI-scanner van opzij: ring + bed; inhoud = callback die tekent wat er op het bed ligt
function scanner(ctx, x, y, s, a = 1, bedIn = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  roundRect(ctx, -560, 120, 1100, 40, 12); shape(ctx, '#3A4A66', rgba(C.line, 0.7), 1.5); // bed
  roundRect(ctx, -160, -230, 380, 420, 60); shape(ctx, '#C9D2DE', '#8FA0B5', 2.5); // ring
  ctx.beginPath(); ctx.ellipse(30, 0, 120, 150, 0, 0, 6.283); shape(ctx, '#1A2740', '#8FA0B5', 2);
  metaText(ctx, 'MRI-SCANNER', 30, -260, C.grain, 'center', 28);
  ctx.restore(); }
// bloedvat met rode bloedcellen; zuurstofrijk (koraal, vol) vs zuurstofarm (donkerder); stroom = extra toevoer
function bloedvat(ctx, x, y, w, a = 1, t = 0, extra = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y - 60, w, 120, 60); shape(ctx, rgba(C.koraal, 0.12), rgba(C.koraal, 0.7), 2);
  const n = 10 + Math.round(extra * 8); for (let i = 0; i < n; i++) { const u = ((t * (0.08 + extra * 0.12) + hash(i + 11)) % 1); const px = x + 40 + u * (w - 80), py = y + (hash(i + 40) - 0.5) * 70; const rijk = hash(i + 77) < 0.55 + extra * 0.35; ctx.beginPath(); ctx.ellipse(px, py, 22, 13, 0, 0, 6.283); shape(ctx, rijk ? C.koraal : '#7A3B4A', lighten(rijk ? C.koraal : '#7A3B4A', 0.3), 1.5); }
  ctx.restore(); }
// raster van blokjes (voxels) over een vlak
function voxelRaster(ctx, x, y, w, h, n, a = 1, kleur = null) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const dx = w / n, dy = h / Math.round(n * h / w); ctx.strokeStyle = rgba(C.line, 0.35); ctx.lineWidth = 1;
  for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(x + i * dx, y); ctx.lineTo(x + i * dx, y + h); ctx.stroke(); }
  for (let j = 0; j * dy <= h + 0.1; j++) { ctx.beginPath(); ctx.moveTo(x, y + j * dy); ctx.lineTo(x + w, y + j * dy); ctx.stroke(); }
  if (kleur) kleur.forEach(([i, j, col, aa]) => { ctx.save(); ctx.globalAlpha *= aa; ctx.fillStyle = col; ctx.fillRect(x + i * dx + 1, y + j * dy + 1, dx - 2, dy - 2); ctx.restore(); });
  ctx.restore(); }
// zalm in zijaanzicht (Macro-silhouet), kop rechts
function zalm(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-220, 0); ctx.lineTo(-290, -50); ctx.lineTo(-280, 0); ctx.lineTo(-290, 50); ctx.closePath(); shape(ctx, '#8C9AAE', '#B8C0D0', 1.5);
  ctx.beginPath(); ctx.moveTo(-230, 0); ctx.bezierCurveTo(-150, -80, 120, -95, 230, -10); ctx.bezierCurveTo(240, 0, 240, 10, 230, 18); ctx.bezierCurveTo(120, 80, -150, 70, -230, 0); ctx.closePath(); shape(ctx, '#9AA8BC', '#C8D0DC', 1.5);
  ctx.beginPath(); ctx.moveTo(-100, 10); ctx.bezierCurveTo(0, 40, 120, 30, 200, 12); ctx.lineTo(200, 22); ctx.bezierCurveTo(100, 60, -20, 60, -100, 10); ctx.closePath(); ctx.fillStyle = '#E3A08A'; ctx.fill(); // roze buik
  ctx.beginPath(); ctx.moveTo(-20, -62); ctx.lineTo(30, -110); ctx.lineTo(60, -66); ctx.closePath(); shape(ctx, '#8C9AAE', null);
  circ(ctx, 190, -8, 5, '#121A26'); ctx.restore(); }
// TMS-spoel: acht-vormige spoel aan een handvat
function spoel(ctx, x, y, s, a = 1, puls = 0, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  roundRect(ctx, -14, -200, 28, 150, 10); shape(ctx, '#5A6478', '#8FA0B5', 1.5);
  [-58, 58].forEach(dx => { ctx.beginPath(); ctx.arc(dx, 0, 56, 0, 6.283); shape(ctx, '#3A4458', '#AFC0D0', 3); ctx.beginPath(); ctx.arc(dx, 0, 30, 0, 6.283); ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 2; ctx.stroke(); });
  if (puls > 0.01) { for (let k = 1; k <= 3; k++) { ctx.save(); ctx.globalAlpha *= puls * (1 - k * 0.25) * (0.6 + 0.4 * Math.sin(t * 8 - k)); ctx.beginPath(); ctx.ellipse(0, 70 + k * 26, 90 - k * 18, 16, 0, 0, 6.283); ctx.strokeStyle = C.teal; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); } }
  ctx.restore(); }
// muis van opzij met lichtvezel op de kop
function muis(ctx, x, y, s, a = 1, licht = 0, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#B08A7A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-110, 10); ctx.bezierCurveTo(-180, 20, -200, -30, -240, -10); ctx.stroke(); // staart
  ctx.beginPath(); ctx.ellipse(0, 0, 110, 60, 0, 0, 6.283); shape(ctx, '#B8B0A8', '#D8D2CC', 1.5);
  ctx.beginPath(); ctx.ellipse(110, -10, 56, 40, -0.2, 0, 6.283); shape(ctx, '#B8B0A8', '#D8D2CC', 1.5);
  circ(ctx, 92, -50, 22, '#C9A6A0', '#D8D2CC', 1.5); circ(ctx, 132, -16, 4, '#121A26'); circ(ctx, 166, -4, 5, '#C98A8A');
  // lichtvezel
  ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(110, -46); ctx.bezierCurveTo(120, -160, 40, -220, -40, -300); ctx.stroke(); roundRect(ctx, 100, -58, 22, 16, 4); shape(ctx, '#8A8E96', null);
  if (licht > 0.01) { ctx.save(); ctx.globalAlpha *= licht * (0.7 + 0.3 * Math.sin(t * 9)); circ(ctx, 111, -40, 16, rgba(C.teal, 0.6)); ctx.restore(); }
  ctx.restore(); }
// lichtgevoelig kanaaltje in een membraan: open = ionen erdoor
function lichtKanaal(ctx, x, y, s, open = 0, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 700, 700, -Math.PI / 2 - 0.47, -Math.PI / 2 + 0.47); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 740, 700, -Math.PI / 2 - 0.47, -Math.PI / 2 + 0.47); ctx.stroke();
  const g = 18 + open * 26; roundRect(ctx, -g - 40, -40, 40, 120, 14); shape(ctx, '#7A8BA8', '#AFC0D0', 1.5); roundRect(ctx, g, -40, 40, 120, 14); shape(ctx, '#7A8BA8', '#AFC0D0', 1.5);
  if (open > 0.05) { for (let k = 0; k < 4; k++) { const u = (t * 0.9 + k * 0.25) % 1; circ(ctx, Math.sin(k * 2) * 6, lerp(-110, 150, u), 9, rgba(C.goud, open), lighten(C.goud, 0.4), 1); } }
  ctx.restore(); }
function fiets(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#2E3A55'; ctx.lineWidth = 4 * s; circ(ctx, x - 40 * s, y, 26 * s, null, '#2E3A55', 4 * s); circ(ctx, x + 40 * s, y, 26 * s, null, '#2E3A55', 4 * s); ctx.beginPath(); ctx.moveTo(x - 40 * s, y); ctx.lineTo(x - 5 * s, y - 34 * s); ctx.lineTo(x + 40 * s, y); ctx.moveTo(x - 5 * s, y - 34 * s); ctx.lineTo(x + 28 * s, y - 34 * s); ctx.stroke(); ctx.restore(); }
function auto(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 90 * s, y - 50 * s, 180 * s, 44 * s, 12 * s); shape(ctx, C.koraal, null); roundRect(ctx, x - 50 * s, y - 84 * s, 100 * s, 40 * s, 12 * s); shape(ctx, lighten(C.koraal, 0.2), null); circ(ctx, x - 50 * s, y - 4 * s, 18 * s, '#2A2F3E'); circ(ctx, x + 50 * s, y - 4 * s, 18 * s, '#2A2F3E'); ctx.restore(); }
function gezichtIcoon(ctx, x, y, s, a = 1, id = 'noor') { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 44 * s, y - 50 * s, 88 * s, 100 * s, 8); shape(ctx, '#F2EEE4', '#B8B0A0', 2); ctx.beginPath(); ctx.rect(x - 40 * s, y - 46 * s, 80 * s, 92 * s); ctx.clip(); const L = (CAST[id] && CAST[id].lengte) || 1; persoon(ctx, id, x, y + s * (360 * L - 44), 360 * s, {}); ctx.restore(); }
function vraagKaartje(ctx, x, y, w, tekst, a = 1, stempelT = '', stCol = C.koraal, goed = false) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, 90, 12); shape(ctx, '#F2EEE4', goed ? C.groen : '#B8B0A0', goed ? 3 : 2); ctx.font = fTekst(28, 700); ctx.fillStyle = '#1A2740'; wrap(ctx, tekst, x + 20, y + 38, w - 40, 32); ctx.restore(); if (stempelT) stempel(ctx, x + w - 90, y + 70, stempelT, stCol, a); }
function document_(ctx, x, y, s, col, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 20 * s, y - 26 * s, 40 * s, 52 * s, 4); shape(ctx, '#F2EEE4', col, 2); ctx.fillStyle = col; ctx.fillRect(x - 12 * s, y - 14 * s, 24 * s, 4 * s); ctx.fillRect(x - 12 * s, y - 2 * s, 24 * s, 4 * s); ctx.fillRect(x - 12 * s, y + 10 * s, 16 * s, 4 * s); ctx.restore(); }
// ===== Basis biologie: gedeelde celtekeningen voor blok 2 (reeksbibliotheek) =====
// Zelfde cel in 2.1, 2.2 en 2.3, en gelijk aan de opdrachttekeningen (basis/bron/tekeningen.py):
// dierlijke cel = rond-ovaal, kern niet in het midden (paars), mitochondriën koraal, celmembraan lichte dubbele lijn;
// plantencel = afgeronde rechthoek met celwand (groen, dikke ring), membraan er strak tegenaan, grote vacuole (teal),
// kern opzij tegen de rand, bladgroenkorrels langs de rand; bacterie = staafje, celwand teal, DNA paars los kluwen.
// Alle inhoud wordt binnen het membraan geclipt (BEELDAFSPRAKEN: niets steekt buiten de cel).
// Geeft ankerpunten terug voor naamBij(): {kern:[x,y], mito:[x,y], membraan:[x,y], cyto:[x,y], ...}

function _bbPadOvaal(ctx, cx, cy, rx, ry, seed = 4, t = 0) { blob(ctx, cx, cy, rx, ry, 0.045, seed, t); }

function dierlijkeCel(ctx, cx, cy, rx, ry, o = {}) {
  const { a = 1, t = 0, focus = null, toonKern = true, toonMito = true, kernDraden = 0, bol = 0, seed = 4 } = o;
  const s = Math.min(rx / 380, ry / 300);
  const A = n => (focus === null || focus === n || (Array.isArray(focus) && focus.includes(n))) ? 1 : 0.35;
  const kern = [cx + rx * 0.2, cy - ry * 0.12, Math.min(rx, ry) * 0.33];
  const mitos = [[cx - rx * 0.55, cy + ry * 0.25, 120 * s, -0.45], [cx - rx * 0.3, cy - ry * 0.55, 105 * s, 0.35], [cx + rx * 0.45, cy + ry * 0.55, 112 * s, 0.18], [cx - rx * 0.08, cy + ry * 0.62, 95 * s, -1.0]];
  const ank = { kern: [kern[0], kern[1]], mito: [mitos[0][0], mitos[0][1]], membraan: [cx + Math.cos(0.6) * rx, cy + Math.sin(0.6) * ry], cyto: [cx - rx * 0.6, cy - ry * 0.15], mitos };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  // bol-effect (0..1): een iets lichtere rand onder en een schaduwrand, alleen vlakken (geen verloop)
  _bbPadOvaal(ctx, cx, cy, rx, ry, seed, t * 0.3); ctx.fillStyle = rgba('#2A3448', 0.85); ctx.fill();
  if (bol > 0) { ctx.save(); _bbPadOvaal(ctx, cx, cy, rx, ry, seed, t * 0.3); ctx.clip(); ctx.globalAlpha *= bol;
    ctx.beginPath(); ctx.ellipse(cx + rx * 0.18, cy + ry * 0.22, rx * 0.95, ry * 0.9, 0, 0, 6.283); ctx.fillStyle = rgba('#121A26', 0.35); ctx.fill(); ctx.restore(); }
  ctx.save(); _bbPadOvaal(ctx, cx, cy, rx - 8, ry - 8, seed, t * 0.3); ctx.clip();
  ctx.save(); ctx.globalAlpha *= A('cyto');
  for (let i = 0; i < Math.round(rx * ry / 900); i++) { const an = hash(i * 17 + seed) * 6.283, d = Math.sqrt(hash(i * 17 + 1 + seed)); const px = cx + Math.cos(an) * d * rx * 0.92, py = cy + Math.sin(an) * d * ry * 0.92;
    if (Math.hypot(px - kern[0], py - kern[1]) < kern[2] + 14) continue; const w = wander(i, t, 4, 0.6); ctx.fillStyle = rgba(C.ribo, 0.28); ctx.beginPath(); ctx.arc(px + w.x, py + w.y, 2.6 * Math.max(0.7, s), 0, 6.283); ctx.fill(); }
  ctx.restore();
  if (toonMito) mitos.forEach((m, i) => { const w = wander(i + 50, t, 6, 0.4); mitochondrion(ctx, m[0] + w.x, m[1] + w.y, m[2], m[3] + Math.sin(t * 0.3 + i) * 0.05, A('mito')); });
  if (toonKern) { nucleus(ctx, kern[0], kern[1], kern[2], A('kern'), t);
    if (kernDraden > 0) { ctx.save(); ctx.globalAlpha *= kernDraden * A('kern'); ctx.beginPath(); ctx.arc(kern[0], kern[1], kern[2] * 0.9, 0, 6.283); ctx.clip(); // DNA als losse, zacht kronkelende draden (chromatine, grijs: palet B, BEELDAFSPRAKEN 15 en 28 okt 2026)
      ctx.strokeStyle = '#AEB8C8'; ctx.lineWidth = Math.max(1.5, kern[2] * 0.022); ctx.lineCap = 'round';
      for (let k = 0; k < 6; k++) { let px = kern[0] + (hash(k * 5 + 1) - 0.5) * kern[2] * 1.1, py = kern[1] + (hash(k * 5 + 2) - 0.5) * kern[2] * 1.1, an = hash(k * 5 + 3) * 6.283; ctx.beginPath(); ctx.moveTo(px, py);
        for (let j = 0; j < 26; j++) { an += Math.sin(j * 0.7 + k * 1.3 + t * 0.2) * 0.55; px += Math.cos(an) * kern[2] * 0.07; py += Math.sin(an) * kern[2] * 0.07; const dx = px - kern[0], dy = py - kern[1], d = Math.hypot(dx, dy); if (d > kern[2] * 0.8) { an += Math.PI * 0.8; px = kern[0] + dx * 0.8 * kern[2] / d; py = kern[1] + dy * 0.8 * kern[2] / d; } ctx.lineTo(px, py); } ctx.stroke(); }
      ctx.restore(); } }
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= A('membraan'); membrane(ctx, cx, cy, rx, ry, C.er, 0.045, seed, t * 0.3); ctx.restore();
  ctx.restore();
  return ank;
}

function plantenCel(ctx, cx, cy, w, h, o = {}) {
  const { a = 1, t = 0, focus = null, toonWand = true, toonVacuole = true, toonBladgroen = true, toonMito = true, bladgroen = true } = o;
  const A = n => (focus === null || focus === n || (Array.isArray(focus) && focus.includes(n))) ? 1 : 0.35;
  const x0 = cx - w / 2, y0 = cy - h / 2, R = Math.min(w, h) * 0.11, wd = Math.max(10, Math.min(w, h) * 0.04);
  const kern = [x0 + w * 0.16, y0 + h * 0.24, Math.min(w, h) * 0.12];
  const chl = [[0.37, 0.1, 0.05], [0.6, 0.1, -0.05], [0.83, 0.15, 0.35], [0.92, 0.47, 1.57], [0.9, 0.77, 2.0], [0.67, 0.9, 0.05], [0.43, 0.9, -0.1], [0.09, 0.66, 1.5]].map(p => [x0 + w * p[0], y0 + h * p[1], p[2]]);
  const ank = { wand: [x0 + wd * 0.5, cy + h * 0.2], membraan: [x0 + w - wd - 4, cy], kern: [kern[0], kern[1]], vacuole: [cx + w * 0.06, cy + h * 0.04], bladgroen: [chl[1][0], chl[1][1]], cyto: [x0 + w * 0.27, y0 + h - wd - 14], mito: [x0 + w * 0.2, y0 + h * 0.8] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  // celwand
  if (toonWand) { ctx.save(); ctx.globalAlpha *= A('wand'); roundRect(ctx, x0, y0, w, h, R); shape(ctx, rgba(C.groen, 0.22), lighten(C.groen, 0.25), 2); ctx.restore(); }
  // cytoplasma binnen het membraan
  const xi = x0 + wd, yi = y0 + wd, wi = w - 2 * wd, hi = h - 2 * wd;
  roundRect(ctx, xi, yi, wi, hi, Math.max(4, R - wd)); ctx.fillStyle = rgba('#2A3448', 0.95); ctx.fill();
  ctx.save(); roundRect(ctx, xi, yi, wi, hi, Math.max(4, R - wd)); ctx.clip();
  for (let i = 0; i < Math.round(wi * hi / 1400); i++) { const px = xi + hash(i * 7 + 3) * wi, py = yi + hash(i * 7 + 5) * hi; ctx.fillStyle = rgba(C.ribo, 0.25 * A('cyto')); ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 6.283); ctx.fill(); }
  if (toonVacuole) { ctx.save(); ctx.globalAlpha *= A('vacuole'); vacuole(ctx, cx + w * 0.06, cy + h * 0.04, w * 0.33, h * 0.33, 1, o.vacFill || 0.95); ctx.restore(); }
  if (toonBladgroen && bladgroen) chl.forEach((c, i) => chloroplast(ctx, c[0], c[1], Math.min(w, h) * 0.13, A('bladgroen'), c[2] + Math.sin(t * 0.3 + i) * 0.04));
  if (toonMito) { mitochondrion(ctx, x0 + w * 0.2, y0 + h * 0.8, Math.min(w, h) * 0.1, 0.5, A('mito')); mitochondrion(ctx, x0 + w * 0.78, y0 + h * 0.8, Math.min(w, h) * 0.09, -0.6, A('mito')); }
  nucleus(ctx, kern[0], kern[1], kern[2], A('kern'), t);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= A('membraan'); roundRect(ctx, xi, yi, wi, hi, Math.max(4, R - wd)); ctx.strokeStyle = C.er; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.restore();
  return ank;
}

function bacterieCel(ctx, cx, cy, L, H, o = {}) {
  const { a = 1, t = 0, rot = 0, focus = null, toonDNA = true } = o;
  const A = n => (focus === null || focus === n || (Array.isArray(focus) && focus.includes(n))) ? 1 : 0.35;
  const ank = { wand: [cx - L * 0.42, cy - H * 0.42], dna: [cx, cy], cyto: [cx - L * 0.3, cy + H * 0.1] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.rotate(rot);
  const lw = Math.max(1.5, H * 0.06);
  ctx.save(); ctx.globalAlpha *= A('wand'); roundRect(ctx, -L / 2, -H / 2, L, H, H / 2); shape(ctx, rgba(C.teal, 0.18), C.teal, lw); ctx.restore();
  const g = H * 0.07; roundRect(ctx, -L / 2 + g, -H / 2 + g, L - 2 * g, H - 2 * g, H / 2 - g); ctx.fillStyle = rgba('#2A3448', 0.9); ctx.fill(); ctx.strokeStyle = rgba(C.er, 0.9); ctx.lineWidth = Math.max(1, lw * 0.6); ctx.stroke();
  if (H > 40) { ctx.save(); roundRect(ctx, -L / 2 + g, -H / 2 + g, L - 2 * g, H - 2 * g, H / 2 - g); ctx.clip();
    for (let i = 0; i < Math.round(L * H / 500); i++) { const px = (hash(i * 3 + 1) - 0.5) * L * 0.9, py = (hash(i * 3 + 2) - 0.5) * H * 0.8; if (Math.hypot(px / 1.6, py) < H * 0.28) continue; ctx.fillStyle = rgba(C.ribo, 0.3); ctx.beginPath(); ctx.arc(px, py, Math.max(1.2, H * 0.015), 0, 6.283); ctx.fill(); }
    if (toonDNA) { ctx.save(); ctx.globalAlpha *= A('dna'); ctx.strokeStyle = C.kernR; ctx.lineWidth = Math.max(1.2, H * 0.016); ctx.beginPath();
      for (let i = 0; i <= 120; i++) { const u = i / 120 * 6.283 * 5; const rr = H * (0.12 + 0.16 * Math.abs(Math.sin(u * 0.37 + 1))); const px = Math.cos(u) * rr * 1.7 + Math.sin(t * 0.3 + u) * 2, py = Math.sin(u * 1.13) * rr * 0.85; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke(); ctx.restore(); }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// lichtmicroscoop in zijaanzicht (Part C4 labbibliotheek), lijntekening #AFC0D0; s = schaal (1 = ± 360 px hoog). Geeft ankers terug.
function lichtMicroscoop(ctx, x, y, s = 1, o = {}) {
  const { a = 1, hl = null, revolverHoek = 0 } = o; // hl: 'oculair' | 'objectief' | 'preparaat'
  const L = '#AFC0D0';
  const ank = { oculair: [x + 106 * s, y + 18 * s], objectief: [x + 129 * s, y + 188 * s], preparaat: [x + 129 * s, y + 211 * s], tafel: [x + 129 * s, y + 220 * s] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 3 / Math.max(0.6, s) * 0.9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const st = (n) => (hl === n ? C.goud : L);
  ctx.strokeStyle = L; ctx.fillStyle = rgba('#2A3A58', 0.9);
  ctx.beginPath(); ctx.moveTo(188, 330); ctx.bezierCurveTo(198, 290, 206, 250, 200, 214); ctx.bezierCurveTo(194, 170, 176, 130, 150, 104); ctx.lineTo(166, 90); ctx.bezierCurveTo(196, 120, 218, 165, 222, 214); ctx.bezierCurveTo(226, 256, 220, 296, 214, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(128, 150); ctx.rotate(-0.244); ctx.translate(-128, -150);
  roundRect(ctx, 113, 40, 30, 110, 4); ctx.fill(); ctx.stroke();
  roundRect(ctx, 141, 92, 30, 30, 5); ctx.fill(); ctx.stroke(); // houder: verbindt de buis met de arm (beeldreview b23)
  roundRect(ctx, 109, 0, 38, 44, 5); ctx.fill(); ctx.strokeStyle = st('oculair'); ctx.stroke(); ctx.strokeStyle = L;
  ctx.restore();
  ctx.save(); ctx.translate(130, 157); ctx.rotate(revolverHoek); ctx.translate(-130, -157);
  roundRect(ctx, 104, 148, 52, 18, 5); ctx.fill(); ctx.stroke();
  roundRect(ctx, 120, 166, 18, 38, 4); ctx.fill(); ctx.strokeStyle = st('objectief'); ctx.stroke(); ctx.strokeStyle = L;
  roundRect(ctx, 141, 166, 12, 24, 3); ctx.save(); ctx.globalAlpha *= 0.5; ctx.stroke(); ctx.restore();
  ctx.restore();
  roundRect(ctx, 46, 214, 166, 11, 3); ctx.fill(); ctx.stroke();
  roundRect(ctx, 88, 208, 82, 6, 1); ctx.fillStyle = rgba(C.teal, 0.4); ctx.fill(); ctx.strokeStyle = st('preparaat'); ctx.stroke(); ctx.strokeStyle = L; ctx.fillStyle = rgba('#2A3A58', 0.9);
  roundRect(ctx, 112, 225, 34, 12, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(129, 300, 15, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(210, 262, 14, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(210, 262, 5, 0, 6.283); ctx.stroke();
  roundRect(ctx, 30, 330, 230, 24, 8); ctx.fill(); ctx.stroke();
  ctx.restore();
  return ank;
}

// ===== Blok 3 Stoffen van het leven: gedeelde moleculen (reeksbrief blok 3) =====
// Zelfde kleuren als de opdrachttekeningen (basis/bron/tekeningen.py, blok 3):
// O koraal, H licht, C donkergrijs, N lichtblauw; water = O + 2 H in een V (± 105°); glucose = oker zeshoek;
// zetmeel = keten van zeshoeken; eiwit = kralenketen die vouwt; vet = geel kopje met drie staarten; zout = grijze blokjes.
// Moleculen nooit op schaal naast een cel of voorwerp: altijd in een zoomcirkel of op een eigen vlak met 'NIET OP SCHAAL'.
const BB3 = { O: '#E07A5F', H: '#E6ECF4', C: '#6F7A8A', N: '#7FB2E5', glucose: '#C9A35C', vet: '#E8C65A', zout: '#B8C2D0',
  aa: ['#E07A5F', '#5BA4C9', '#7FC48F', '#B49AD9'] };

function atoom(ctx, x, y, r, soort = 'O', o = {}) {
  const { a = 1, letter = r >= 9, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { ctx.beginPath(); ctx.arc(x, y, r * 1.6, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.25 * glow); ctx.fill(); }
  const kl = BB3[soort] || C.text2;
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, lighten(kl, 0.35)); g.addColorStop(1, kl);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
  if (letter) text(ctx, soort, x, y + r * 0.04, `700 ${Math.round(r * 1.05)}px "Source Sans 3", sans-serif`, soort === 'H' ? '#1B2433' : '#FFFFFF', 'center', 'middle');
  ctx.restore();
}

// watermolecuul: s=1 → O straal 13 px; hoek in graden (0 = H's naar beneden)
function watermolecuul(ctx, x, y, s = 1, hoek = 0, o = {}) {
  const { a = 1, letters = s >= 1.4, glow = 0, uiteen = 0 } = o; if (a <= 0.01) return;
  const ro = 13 * s, rh = 8.5 * s, d = 17 * s * (1 + uiteen * 2.5);
  ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { ctx.beginPath(); ctx.arc(x, y, ro * 2.2, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.22 * glow); ctx.fill(); }
  for (const da of [-52.5, 52.5]) { const t = (hoek + 90 + da) * Math.PI / 180; atoom(ctx, x + d * Math.cos(t), y + d * Math.sin(t), rh, 'H', { letter: letters }); }
  atoom(ctx, x, y, ro, 'O', { letter: letters });
  ctx.restore();
}

function glucoseRing(ctx, x, y, r = 16, o = {}) {
  const { a = 1, rot = 0, glow = 0, kl = BB3.glucose } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (glow > 0) { hexagon(ctx, x, y, r * 1.45, rgba(C.goud, 0.2 * glow), null, 0, rot); }
  hexagon(ctx, x, y, r, '#4B4433', kl, Math.max(1.5, r * 0.14), rot);
  ctx.restore();
}

// zetmeel: keten van n glucoses langs een licht golvende lijn; los (0..1) laat de ringen uit elkaar drijven
function zetmeelKetting(ctx, x, y, n, r = 16, o = {}) {
  const { a = 1, los = 0, t = 0, hoek = 0, golf = 0.35, glowIdx = -1, upto = n } = o; if (a <= 0.01) return [];
  const stap = r * 2.5, pos = [];
  for (let i = 0; i < n; i++) {
    const px = i * stap, py = Math.sin(i * 0.8 + t * 0.6) * r * golf * 2;
    const ex = los * Math.sin(i * 2.1 + 1) * r * 2.2, ey = los * Math.cos(i * 1.7) * r * 2.6;
    const c = Math.cos(hoek), s = Math.sin(hoek);
    pos.push([x + (px + ex) * c - (py + ey) * s, y + (px + ex) * s + (py + ey) * c]);
  }
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = BB3.glucose; ctx.lineWidth = Math.max(2, r * 0.16); ctx.globalAlpha *= (1 - los);
  ctx.beginPath(); for (let i = 0; i < Math.min(upto, n); i++) i ? ctx.lineTo(pos[i][0], pos[i][1]) : ctx.moveTo(pos[i][0], pos[i][1]); ctx.stroke();
  ctx.restore();
  for (let i = 0; i < Math.min(upto, n); i++) glucoseRing(ctx, pos[i][0], pos[i][1], r, { a, rot: i * 0.25, glow: i === glowIdx ? 1 : 0 });
  return pos;
}

// eiwit: kralenketen; vouw 0 = recht langs x, 1 = opgevouwen kluwen; geeft de kraalposities terug
function aminozuurKetting(ctx, x, y, n = 16, r = 11, o = {}) {
  const { a = 1, vouw = 0, t = 0, glowIdx = -1, upto = n, los = 0, seed = 3 } = o; if (a <= 0.01) return [];
  const pos = [], stap = r * 2.15;
  for (let i = 0; i < n; i++) {
    const rx = x + i * stap, ry = y;
    const R = n * stap / (2 * Math.PI) * 0.92, u = i / n, ang = Math.PI + u * Math.PI * 2, rr = R * (1 + 0.22 * Math.sin(3 * ang + seed));
    const kx = x + R + Math.cos(ang) * rr, ky = y + Math.sin(ang) * rr * 0.85;
    const ex = los * Math.sin(i * 2.3 + seed) * r * 3, ey = los * Math.cos(i * 1.9 + seed) * r * 3;
    pos.push([rx + (kx - rx) * vouw + ex + Math.sin(t * 1.3 + i) * 0.6, ry + (ky - ry) * vouw + ey + Math.cos(t * 1.1 + i) * 0.6]);
  }
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba(C.line, 0.85 * (1 - los)); ctx.lineWidth = Math.max(1.5, r * 0.2);
  ctx.beginPath(); for (let i = 0; i < Math.min(upto, n); i++) i ? ctx.lineTo(pos[i][0], pos[i][1]) : ctx.moveTo(pos[i][0], pos[i][1]); ctx.stroke();
  for (let i = 0; i < Math.min(upto, n); i++) {
    const [px, py] = pos[i], kl = BB3.aa[(i * 7 + seed) % 4];
    if (i === glowIdx) { ctx.beginPath(); ctx.arc(px, py, r * 1.7, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.28); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore(); return pos;
}

// vetmolecuul: geel kopje met drie zigzagstaarten naar rechts; s=1 → ± 170 × 80 px; los 0..1 = staarten komen los
function vetMolecuul(ctx, x, y, s = 1, o = {}) {
  const { a = 1, los = 0, hoek = 0, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek);
  if (glow > 0) { ctx.beginPath(); ctx.ellipse(70 * s, 0, 110 * s, 60 * s, 0, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.18 * glow); ctx.fill(); }
  roundRect(ctx, -10 * s, -36 * s, 20 * s, 72 * s, 9 * s); shape(ctx, rgba(BB3.vet, 0.55), BB3.vet, 2 * s);
  [-24, 0, 24].forEach((dy, i) => {
    const sx = los * 34 * s * (1 + i * 0.4), sy = los * (i - 1) * 24 * s;
    ctx.strokeStyle = BB3.vet; ctx.lineWidth = 3.2 * s; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
    for (let j = 0; j <= 11; j++) { const px = 12 * s + sx + j * 13 * s, py = dy * s + sy + (j % 2 ? 6 : -6) * s; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
  });
  ctx.restore();
}

function zoutBlokje(ctx, x, y, s = 11, rot = 0, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  roundRect(ctx, -s / 2, -s / 2, s, s, s * 0.15); shape(ctx, BB3.zout, '#8C97A8', 1.2); ctx.restore();
}

// glas of bekerglas in zijaanzicht; vulling 0..1, kleur van de vloeistof
function beker(ctx, x, y, w, h, o = {}) {
  const { a = 1, vulling = 0.7, kleur = C.teal, kleurA = 0.22, rand = C.line } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  const t = w * 0.08, yb = y + h, yv = y + h * (1 - vulling);
  ctx.beginPath(); ctx.moveTo(x + t * (1 - vulling) , yv); ctx.lineTo(x + w - t * (1 - vulling), yv); ctx.lineTo(x + w - t, yb - 10); ctx.quadraticCurveTo(x + w - t, yb, x + w - t - 10, yb); ctx.lineTo(x + t + 10, yb); ctx.quadraticCurveTo(x + t, yb, x + t, yb - 10); ctx.closePath();
  ctx.fillStyle = rgba(kleur, kleurA); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + t * (1 - vulling), yv); ctx.lineTo(x + w - t * (1 - vulling), yv); ctx.strokeStyle = kleur; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + t, yb - 10); ctx.quadraticCurveTo(x + t, yb, x + t + 10, yb); ctx.lineTo(x + w - t - 10, yb); ctx.quadraticCurveTo(x + w - t, yb, x + w - t, yb - 10); ctx.lineTo(x + w, y);
  ctx.strokeStyle = rand; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

// stuk halfdoorlatend membraan (verticaal, licht gebogen): dubbele lichte lijn met smalle kanaaltjes; geeft x(y) terug
function membraanStuk(ctx, x, y0, y1, o = {}) {
  const { a = 1, buig = 0, kanalen = 7, kl = C.line } = o; if (a <= 0.01) return () => x;
  const X = yy => x + buig * Math.sin((yy - y0) / (y1 - y0) * Math.PI);
  ctx.save(); ctx.globalAlpha *= a;
  const gh = 16, gaten = []; for (let k = 0; k < kanalen; k++) gaten.push(y0 + (y1 - y0) * (k + 0.5) / kanalen);
  ctx.fillStyle = rgba(kl, 0.10); ctx.beginPath(); for (let yy = y0; yy <= y1; yy += 4) ctx.lineTo(X(yy) - 7, yy); for (let yy = y1; yy >= y0; yy -= 4) ctx.lineTo(X(yy) + 7, yy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = kl; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const grenzen = [y0]; gaten.forEach(g => grenzen.push(g - gh / 2, g + gh / 2)); grenzen.push(y1);
  for (const side of [-7, 7]) for (let k = 0; k < grenzen.length; k += 2) {
    ctx.beginPath(); for (let yy = grenzen[k]; yy <= grenzen[k + 1]; yy += 3) { const px = X(yy) + side; yy === grenzen[k] ? ctx.moveTo(px, yy) : ctx.lineTo(px, yy); } ctx.stroke();
  }
  ctx.restore(); return X;
}
// Basis biologie 3.1 Atomen, moleculen en water — eigen tekeningen (voorvoegsel b31_), 10 dec 2026.
// Gedeelde reekstekeningen (atoom, watermolecuul, glucoseRing, zoutBlokje, beker, dierlijkeCel) komen uit engine/teken_basis.js.
// Kandidaten voor teken_basis.js (hoofdsessie): b31_sucrose (tafelsuiker: zeshoek + vijfhoek), b31_suikerKlontje, b31_silhouetVul.

const B31_THEE = '#9C6A3C';

// tafelsuiker (sucrose) = glucose-zesring + fructose-vijfring, verbonden via één O-brugje; oker (BB3.glucose). r = straal zeshoek.
function b31_sucrose(ctx, x, y, r = 14, o = {}) {
  const { a = 1, rot = 0, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const kl = BB3.glucose, lw = Math.max(1.5, r * 0.16);
  const hx = -r * 1.15, px = r * 1.2, pr = r * 0.88;
  if (glow > 0) { ctx.beginPath(); ctx.ellipse(0, 0, r * 2.9, r * 1.7, 0, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.22 * glow); ctx.fill(); }
  const poly = (cx, cy, rr, n, r0) => { ctx.beginPath(); for (let i = 0; i < n; i++) { const an = r0 + i * 6.283 / n; const X = cx + Math.cos(an) * rr, Y = cy + Math.sin(an) * rr; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.closePath(); };
  ctx.strokeStyle = kl; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(hx + r, 0); ctx.lineTo(px - pr, 0); ctx.stroke();
  poly(hx, 0, r, 6, 0); ctx.fillStyle = '#4B4433'; ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = lw; ctx.stroke();
  poly(px, 0, pr, 5, Math.PI); ctx.fillStyle = '#4B4433'; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// suikerklontje in zijaanzicht (kubus met lichte bovenkant); s = ribbe in px; los 0..1 = korrelrand
function b31_suikerKlontje(ctx, x, y, s, o = {}) {
  const { a = 1 } = o; if (a <= 0.01 || s < 1) return;
  ctx.save(); ctx.globalAlpha *= a; const d = s * 0.28;
  ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x - s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2, y - s / 2); ctx.closePath(); shape(ctx, '#FFFFFF', '#B8C2D0', 1);
  ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y + s / 2 - d); ctx.lineTo(x + s / 2, y + s / 2); ctx.closePath(); shape(ctx, '#CDD5DF', '#B8C2D0', 1);
  ctx.beginPath(); ctx.rect(x - s / 2, y - s / 2, s, s); shape(ctx, '#EEF1F5', '#B8C2D0', 1);
  ctx.fillStyle = 'rgba(160,170,185,0.5)'; for (let i = 0; i < 6; i++) ctx.fillRect(x - s / 2 + hash(i + 3) * s * 0.85, y - s / 2 + hash(i + 9) * s * 0.85, Math.max(1, s * 0.06), Math.max(1, s * 0.06));
  ctx.restore();
}

// silhouet van een castpersonage als 'glas dat volloopt': egaal donker silhouet (geen kleren), van onder gevuld met water
// (verzadigd teal, golvende bovenrand, glans, een paar V'tjes). Geeft yVul (waterlijn) en de ankers van persoon terug.
let _b31off = null;
function b31_silhouetVul(ctx, id, x, voet, h, vul, o = {}) {
  const { outfit, pose = 'staan', t = 0, kijk = 1, a = 1, vs = 0.55 } = o;
  if (!_b31off) { _b31off = document.createElement('canvas'); _b31off.width = W; _b31off.height = H; }
  const c = _b31off.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'source-over';
  const r = persoon(c, id, x, voet, h, { outfit, uit: 'neutraal', pose, t, kijk });
  c.globalCompositeOperation = 'source-in'; c.fillStyle = '#34425E'; c.fillRect(0, 0, W, H);
  const top = voet - h * 0.99, yv = voet - (voet - top) * vul;
  c.globalCompositeOperation = 'source-atop';
  if (vul > 0.001) {
    c.beginPath(); c.moveTo(0, H); for (let px = 0; px <= W; px += 12) c.lineTo(px, yv + Math.sin(px * 0.045 + t * 3) * 5); c.lineTo(W, H); c.closePath(); c.fillStyle = '#3D8FBF'; c.fill();
    c.strokeStyle = '#9FD3EE'; c.lineWidth = 4; c.beginPath(); for (let px = 0; px <= W; px += 12) { const yy = yv + Math.sin(px * 0.045 + t * 3) * 5; px ? c.lineTo(px, yy) : c.moveTo(px, yy); } c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - h * 0.07, yv + 18, h * 0.018, Math.max(0, voet - yv - 40));
    for (let i = 0; i < 12; i++) { const yy = yv + 30 + hash(i + 3) * (voet - yv - 50), xx = x + (hash(i + 8) - 0.5) * h * (yy < voet - h * 0.47 ? 0.24 : 0.14); if (yy < voet - 10 && yy > yv + 20) watermolecuul(c, xx, yy + Math.sin(t + i) * 3, vs, hash(i) * 360 + t * 20); }
  }
  c.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalAlpha *= a; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(_b31off, 0, 0); ctx.restore();
  return Object.assign({ yVul: yv, top }, r);
}

// personenweegschaal (± 30 cm breed); cm = px per cm; getal = tekst op het schermpje
function b31_personenWeegschaal(ctx, x, y, cm, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; const w = 30 * cm, hgt = 3.2 * cm;
  ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - hgt, w, hgt, hgt * 0.45); shape(ctx, '#D8DEE6', '#9AA3B2', 2);
  roundRect(ctx, x - w * 0.16, y - hgt * 0.78, w * 0.32, hgt * 0.5, 3); shape(ctx, '#1B2433', null); ctx.restore();
  return { x, y: y - hgt * 0.53 };
}
function b31_display(ctx, x, y, w, s, o = {}) { // groot leesbaar schermpje (LCD)
  const { a = 1, glow = 0 } = o; if (a <= 0.01) return; const h = w * 0.42;
  ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - h / 2, w, h, 12); shape(ctx, '#1B2433', glow > 0 ? C.goud : '#5A6478', glow > 0 ? 3 : 2);
  text(ctx, s, x, y + h * 0.02, `700 ${Math.round(h * 0.62)}px "IBM Plex Mono", monospace`, '#9FE3B0', 'center', 'middle'); ctx.restore();
}

// keukenweegschaal in zijaanzicht; cm = px per cm; bovenkant plateau op y; geeft plateau-hoogte terug
function b31_keukenWeegschaal(ctx, x, y, cm, getal, o = {}) {
  const { a = 1, glow = 0 } = o; if (a <= 0.01) return y; const w = 22 * cm;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y + 0.4 * cm, w, 2.6 * cm, 0.8 * cm); shape(ctx, '#C9CFD8', '#9AA3B2', 2); // voet
  roundRect(ctx, x - w / 2 - 0.5 * cm, y, w + cm, 0.5 * cm, 3); shape(ctx, '#E6EAF0', '#9AA3B2', 2); // plateau
  const dw = 7 * cm; roundRect(ctx, x - dw / 2, y + 1.0 * cm, dw, 1.6 * cm, 4); shape(ctx, '#1B2433', glow > 0 ? C.goud : null, 3);
  text(ctx, getal, x, y + 1.82 * cm, `700 ${Math.round(1.25 * cm)}px "IBM Plex Mono", monospace`, '#9FE3B0', 'center', 'middle');
  ctx.restore(); return y;
}

// theeglas (zijaanzicht) met thee; vul 0..1; cm schaal; glas 7 cm breed, 10 cm hoog; onderkant op y
function b31_theeglas(ctx, x, y, cm, o = {}) {
  const { a = 1, vul = 0.85, kleur = B31_THEE } = o; if (a <= 0.01) return;
  beker(ctx, x - 3.5 * cm, y - 10 * cm, 7 * cm, 10 * cm, { a, vulling: vul, kleur, kleurA: 0.55, rand: '#AFC0D0' });
}
function b31_schoteltje(ctx, x, y, w, o = {}) {
  const { a = 1, vul = 0, kleur = B31_THEE, kleef = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - w * 0.09); ctx.quadraticCurveTo(x - w * 0.36, y, x - w * 0.22, y + w * 0.02); ctx.lineTo(x + w * 0.22, y + w * 0.02); ctx.quadraticCurveTo(x + w * 0.36, y, x + w / 2, y - w * 0.09); ctx.closePath(); shape(ctx, '#E3E8EE', '#9AA3B2', 2);
  if (vul > 0.01) { ctx.beginPath(); ctx.ellipse(x, y - w * 0.035, w * 0.36, w * 0.045 * Math.max(0.35, vul), 0, 0, 6.283); ctx.fillStyle = rgba(kleur, 0.75); ctx.fill(); }
  if (kleef > 0.01) { ctx.save(); ctx.globalAlpha *= kleef; ctx.beginPath(); ctx.ellipse(x, y - w * 0.03, w * 0.3, w * 0.022, 0, 0, 6.283); ctx.fillStyle = '#D9B56E'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function b31_lepeltje(ctx, x, y, hoek, cm, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek);
  ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 0.35 * cm; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -12 * cm); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0.6 * cm, 0.8 * cm, 1.2 * cm, 0, 0, 6.283); ctx.fillStyle = '#C9CED6'; ctx.fill(); ctx.restore();
}

// tafelblad (Schema-vlak)
function b31_tafel(ctx, y) { ctx.fillStyle = '#3A3226'; ctx.fillRect(0, y, W, H - y); ctx.fillStyle = '#4A4030'; ctx.fillRect(0, y, W, 10); }
// badkamer: lichte tegelwand + vloer (vlak, Schema-kleuren)
function b31_badkamer(ctx, vloerY) {
  ctx.fillStyle = '#22324E'; ctx.fillRect(0, 0, W, vloerY);
  ctx.strokeStyle = 'rgba(143,160,181,0.10)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, vloerY); ctx.stroke(); } for (let y = 0; y < vloerY; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = '#2E3C55'; ctx.fillRect(0, vloerY, W, H - vloerY);
}

// telefoon (vooraanzicht), w = breedte px
function b31_telefoon(ctx, x, y, w, a = 1) {
  if (a <= 0.01) return; const h = w * 2.05; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, w * 0.16); shape(ctx, '#2A2F3E', '#8FA0B5', 3);
  roundRect(ctx, x - w * 0.42, y - h * 0.44, w * 0.84, h * 0.86, w * 0.08); shape(ctx, '#1B2433', null); ctx.restore();
}

// hartslaglijntje; door = doorgestreept
function b31_hartslag(ctx, x, y, w, col, a = 1, t = 0, door = false) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
  const pts = door ? [[0, 0], [1, 0]] : [[0, 0], [0.3, 0], [0.38, -0.5], [0.46, 0.45], [0.54, -0.15], [0.6, 0], [1, 0]];
  pts.forEach(([u, v], i) => { const X = x - w / 2 + u * w, Y = y + v * w * 0.5; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  if (door) kruis(ctx, x, y, w * 0.28, 1, C.koraal);
  ctx.restore();
}

// losse atomen in een veld (zonnebloempatroon: gelijkmatig, geen overlap); soorten = string zoals 'CHONOCH'
function b31_atoomVeld(ctx, cx, cy, rx, ry, soorten, t, o = {}) {
  const { a = 1, r = 22, seed = 1 } = o; if (a <= 0.01) return; const n = soorten.length;
  for (let i = 0; i < n; i++) { const d = Math.sqrt((i + 0.5) / n) * 0.88, an = i * 2.39996 + seed; const w = wander(i + seed * 10, t, Math.min(6, r * 0.25), 0.5);
    const s = soorten[i]; atoom(ctx, cx + Math.cos(an) * d * rx + w.x, cy + Math.sin(an) * d * ry + w.y, s === 'H' ? r * 0.65 : r, s, { a }); }
}

// huidweefsel (Micro): bolle, tegen elkaar gedrukte cellen met kern, onregelmatig (geen raster)
function b31_huid(ctx, x0, y0, w, h, d, t = 0, o = {}) {
  const { gold = -1 } = o; const cells = [];
  for (let j = -1; j * d * 0.86 < h + d; j++) for (let i = -1; i * d < w + d; i++) {
    const k = (j + 7) * 50 + i + 7; cells.push([x0 + i * d + (j % 2 ? d / 2 : 0) + (hash(k) - 0.5) * d * 0.3, y0 + j * d * 0.86 + (hash(k + 99) - 0.5) * d * 0.25, k]); }
  cells.forEach(([x, y, k], n) => { blob(ctx, x, y, d * 0.5, d * 0.44, 0.12, k, t * 0.2); shape(ctx, '#3A3346', '#C8A6B8', 1.5);
    circ(ctx, x + (hash(k + 5) - 0.5) * d * 0.2, y + (hash(k + 6) - 0.5) * d * 0.15, d * 0.14, rgba(C.paars, 0.8), '#B4A7DA', 1); });
  return cells;
}

// kampvuur (Macro, licht van boven): stenen in een kring (ellips), hout, as binnen de kring, gelaagde vlammen, gloed en rook
// brand 0..1 (0 = vol hout, 1 = klein hoopje as); cm = px per cm; geeft het rookpunt boven het vuur terug
function b31_kampvuur(ctx, x, y, cm, brand, t, o = {}) {
  const { asGlow = 0, a = 1 } = o; if (a <= 0.01) return [x, y - 60 * cm]; ctx.save(); ctx.globalAlpha *= a;
  const RX = 52 * cm, RY = 13 * cm, f = Math.max(0, 1 - brand * 1.05), k = 1 - brand * 0.9;
  ctx.beginPath(); ctx.ellipse(x, y, RX * 1.6, RY * 2.2, 0, 0, 6.283); ctx.fillStyle = rgba('#F2B14E', 0.10 + 0.10 * f); ctx.fill(); // gloed op de grond
  ctx.beginPath(); ctx.ellipse(x, y, RX * 0.85, RY * 0.8, 0, 0, 6.283); ctx.fillStyle = '#2C3A2E'; ctx.fill();
  const steen = (u) => { const an = u * 6.283; const sx = x + Math.cos(an) * RX, sy = y + Math.sin(an) * RY; blob(ctx, sx, sy - 3 * cm, 9 * cm, 6 * cm, 0.15, Math.round(u * 40), 0); shape(ctx, '#6E7888', '#98A2B2', 1.5); };
  const N = 12; for (let i = 0; i < N; i++) { const u = i / N; if (Math.sin(u * 6.283) < 0) steen(u); } // achterste stenen
  // as binnen de kring
  const asW = (12 + brand * 10) * cm, asH = (2 + brand * 4) * cm;
  ctx.beginPath(); ctx.ellipse(x, y - 1 * cm, asW, asH, 0, Math.PI, 0); ctx.closePath(); shape(ctx, '#8E8E8A', '#B4B4AE', 1.5);
  if (asGlow > 0) { ctx.save(); ctx.globalAlpha *= asGlow; ctx.beginPath(); ctx.ellipse(x, y - 2 * cm, asW + 10, asH + 14, 0, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  // hout (tipi), krimpt met brand
  if (k > 0.15) [[-1, 0.5], [1, -0.5], [0, 0]].forEach(([d, rot]) => { ctx.save(); ctx.translate(x + d * 14 * cm * k, y - 12 * cm * k); ctx.rotate(rot); roundRect(ctx, -30 * cm * k, -4 * cm * k, 60 * cm * k, 8 * cm * k, 3 * cm * k); shape(ctx, '#7A5236', '#A0714C', 2); ctx.fillStyle = rgba('#2A1E16', 0.6 * brand); ctx.fill(); ctx.restore(); });
  // vlammen: drie lagen golvende tongen
  if (f > 0.03) [[1, '#E07A5F'], [0.72, '#F2994A'], [0.45, '#F2CF5A']].forEach(([sz, col], L) => {
    ctx.beginPath(); const bw = 34 * cm * sz * f, bh = 75 * cm * sz * f, by = y - 6 * cm; ctx.moveTo(x - bw, by);
    for (let i = 0; i <= 4; i++) { const u = i / 4, tx = x - bw + u * 2 * bw, th = bh * (0.55 + 0.45 * Math.sin(u * Math.PI)) * (0.88 + 0.12 * Math.sin(t * 6 + i * 1.7 + L)); const mx = tx - bw * 0.25; ctx.quadraticCurveTo(mx, by - th * 0.55, tx + Math.sin(t * 4 + i + L) * 3 * cm, by - th); ctx.quadraticCurveTo(tx + bw * 0.2, by - th * 0.4, tx + bw * 0.25, by); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); });
  for (let i = 0; i < N; i++) { const u = i / N; if (Math.sin(u * 6.283) >= 0) steen(u); } // voorste stenen
  // rook
  for (let i = 0; i < 7; i++) { const u = ((t * 0.18 + i / 7) % 1), ry = y - 60 * cm - u * 70 * cm; ctx.beginPath(); ctx.ellipse(x + Math.sin(u * 4 + i) * 12 * cm, ry, (10 + u * 18) * cm, (7 + u * 10) * cm, 0, 0, 6.283); ctx.fillStyle = rgba('#C9CED6', 0.16 * (1 - u)); ctx.fill(); }
  ctx.restore(); return [x, y - 85 * cm];
}

// CO2-achtig groepje (C met twee O op een lijn) en H2O; alleen als 'nieuwe moleculen', geen namen
function b31_co2(ctx, x, y, r, rot = 0, a = 1) { if (a <= 0.01) return; const d = r * 1.75, c = Math.cos(rot), sn = Math.sin(rot); atoom(ctx, x - d * c, y - d * sn, r, 'O', { a }); atoom(ctx, x + d * c, y + d * sn, r, 'O', { a }); atoom(ctx, x, y, r, 'C', { a }); }

// bouwblokje (3D-achtig) in een atoomkleur
function b31_blok(ctx, x, y, w, h, kl, rot = 0, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  roundRect(ctx, -w / 2, -h / 2, w, h, 6); shape(ctx, kl, lighten(kl, 0.3), 2);
  const n = Math.max(1, Math.round(w / 38)); for (let i = 0; i < n; i++) { const nx = -w / 2 + (i + 0.5) * w / n; roundRect(ctx, nx - 9, -h / 2 - 8, 18, 9, 3); shape(ctx, kl, lighten(kl, 0.3), 1.5); }
  ctx.restore();
}

// bloedvat in doorsnede (Schema): horizontale buis met stroom; molecuulniveau binnen een zoomcirkel
function b31_bloedStroom(ctx, cx, cy, r, t) {
  ctx.fillStyle = rgba(C.teal, 0.20); ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  for (let i = 0; i < 34; i++) { const sp = 40 + 30 * hash(i + 2); const x = cx - r + ((hash(i) * 2 * r + t * sp) % (2 * r)), y = cy - r * 0.85 + hash(i + 50) * r * 1.7 + Math.sin(t + i) * 4;
    watermolecuul(ctx, x, y, 0.75, hash(i + 7) * 360 + t * 20); }
  for (let i = 0; i < 7; i++) { const x = cx - r + ((hash(i + 200) * 2 * r + t * 45) % (2 * r)), y = cy - r * 0.7 + hash(i + 300) * r * 1.4; zoutBlokje(ctx, x, y, 16, t * 0.5 + i); }
  for (let i = 0; i < 5; i++) { const x = cx - r + ((hash(i + 400) * 2 * r + t * 38) % (2 * r)), y = cy - r * 0.6 + hash(i + 500) * r * 1.2; circ(ctx, x, y, 7, 'rgba(230,236,244,0.55)', 'rgba(230,236,244,0.8)', 1); }
}

// spierweefsel (Micro): lange vezels met dwarsstrepen en kernen aan de rand
function b31_spier(ctx, cx, cy, r) {
  ctx.fillStyle = C.bgMicro; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  for (let k = -3; k <= 3; k++) { const y = cy + k * r * 0.3; roundRect(ctx, cx - r * 1.2, y - r * 0.12, r * 2.4, r * 0.24, r * 0.1); shape(ctx, '#7A3A40', '#B0626A', 1.5);
    ctx.strokeStyle = 'rgba(240,200,200,0.25)'; ctx.lineWidth = 2; for (let x = cx - r * 1.2; x < cx + r * 1.2; x += 12) { ctx.beginPath(); ctx.moveTo(x, y - r * 0.11); ctx.lineTo(x, y + r * 0.11); ctx.stroke(); }
    for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.ellipse(cx - r + (j * 0.7 + hash(k + 9) * 0.5) * r, y - r * 0.08, 10, 4, 0, 0, 6.283); ctx.fillStyle = rgba(C.paars, 0.9); ctx.fill(); } }
}

// boterham met kaas op een bordje (cm = px per cm; bord 26 cm)
function b31_boterham(ctx, x, y, cm, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y, 13 * cm, 2.6 * cm, 0, 0, 6.283); shape(ctx, '#E3E8EE', '#9AA3B2', 2);
  roundRect(ctx, x - 5.5 * cm, y - 2.8 * cm, 11 * cm, 1.6 * cm, 0.6 * cm); shape(ctx, '#C98E4E', '#A6703A', 1.5);
  roundRect(ctx, x - 5.2 * cm, y - 3.4 * cm, 10.4 * cm, 0.7 * cm, 0.2 * cm); shape(ctx, '#F2CF5A', '#D9B23C', 1.5);
  roundRect(ctx, x - 5.5 * cm, y - 4.6 * cm, 11 * cm, 1.3 * cm, 0.6 * cm); shape(ctx, '#C98E4E', '#A6703A', 1.5);
  ctx.restore();
}

// gestippelde gouden pijl
function b31_stippelPijl(ctx, x1, y1, x2, y2, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([14, 12]); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
  pijl(ctx, x2 - (x2 - x1) * 0.02, y2 - (y2 - y1) * 0.02, x2, y2, C.goud, 1, 4, 22); ctx.restore();
}

// puzzelkaart rechtsboven
function b31_puzzelKaart(ctx, kop, r1, r2, a = 1, x = 1240, y = 110) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, 600, r2 ? 190 : 140, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2);
  metaText(ctx, kop, x + 40, y + 50, C.goud, 'left', 26); text(ctx, r1, x + 40, y + 108, fTitel(44), C.text, 'left'); if (r2) text(ctx, r2, x + 40, y + 160, fTitel(44), C.text, 'left'); ctx.restore();
}

// keukenwand achter de tafel: tegeltjes en een kastje (Schema-vlak)
function b31_keukenWand(ctx, tafelY) {
  ctx.fillStyle = '#22324E'; ctx.fillRect(0, 0, W, tafelY);
  ctx.strokeStyle = 'rgba(143,160,181,0.13)'; ctx.lineWidth = 2; for (let y = tafelY - 300; y < tafelY; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let x = 0; x < W; x += 50) { ctx.beginPath(); ctx.moveTo(x, tafelY - 300); ctx.lineTo(x, tafelY); ctx.stroke(); }
  roundRect(ctx, 80, 90, 560, 230, 8); shape(ctx, '#2E3C55', '#4A5A76', 2); ctx.fillStyle = '#4A5A76'; ctx.fillRect(357, 100, 4, 210); circ(ctx, 340, 210, 6, '#8FA0B5'); circ(ctx, 378, 210, 6, '#8FA0B5');
}
// rode bloedcel in zijaanzicht/schuin (schijf met lichtere deuk), r = straal in px
function b31_rbc(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, 6.283); shape(ctx, '#B5474A', '#D97A78', 1.5); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.5, r * 0.25, 0, 0, 6.283); ctx.fillStyle = '#C9605F'; ctx.fill(); ctx.restore(); }
// bloedvat in een zoomcirkel: gebogen buis met wand, plasma (water) met zoutblokjes, kleine deeltjes, rode bloedcellen aan de rand; geeft één zoutblokje terug
function b31_bloedvatZoom(ctx, cx, cy, r, t) {
  ctx.fillStyle = '#3A2530'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const bocht = xx => cy + Math.sin((xx - cx) / r * 0.9) * r * 0.12, hw = r * 0.6;
  ctx.beginPath(); for (let xx = cx - r; xx <= cx + r; xx += 8) ctx.lineTo(xx, bocht(xx) - hw); for (let xx = cx + r; xx >= cx - r; xx -= 8) ctx.lineTo(xx, bocht(xx) + hw); ctx.closePath(); ctx.fillStyle = '#1E3348'; ctx.fill();
  ctx.strokeStyle = '#B0626A'; ctx.lineWidth = 10; for (const sg of [-1, 1]) { ctx.beginPath(); for (let xx = cx - r; xx <= cx + r; xx += 8) ctx.lineTo(xx, bocht(xx) + sg * (hw + 5)); ctx.stroke(); }
  const pos = (i, sp, off) => { const xx = cx - r + ((hash(i + off) * 2 * r + t * sp) % (2 * r)); return [xx, bocht(xx) + (hash(i + off + 50) - 0.5) * hw * 1.5]; };
  for (let i = 0; i < 26; i++) { const [xx, yy] = pos(i, 40 + 25 * hash(i + 2), 0); watermolecuul(ctx, xx, yy, 0.8, hash(i + 7) * 360 + t * 20); }
  for (let i = 0; i < 5; i++) { const [xx, yy] = pos(i, 45, 200); circ(ctx, xx, yy, 6, 'rgba(230,236,244,0.75)', '#E6ECF4', 1); }
  for (let i = 0; i < 6; i++) { const [xx, yy] = pos(i, 42, 300); zoutBlokje(ctx, xx, yy, 18, t * 0.5 + i); }
  for (let i = 0; i < 3; i++) { const xx = cx - r + ((hash(i + 900) * 2 * r + t * 30) % (2 * r)); b31_rbc(ctx, xx, bocht(xx) + (i % 2 ? 1 : -1) * hw * 0.78, r * 0.17, 0.2 * i); }
  const zx = cx + r * 0.15, zy = bocht(zx) - hw * 0.25; zoutBlokje(ctx, zx, zy, 22, 0.3); return [zx, zy];
}
// Basis biologie 3.1 Atomen, moleculen en water — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema (navy) voor badkamer, keukentafel, moleculen, samenvatting; Macro kort voor vensterbank en kampvuur;
// Micro alleen binnen zoomcirkels met cellen. Moleculen altijd in een zoomcirkel of eigen vlak met 'NIET OP SCHAAL'.
// Cast: de leerling = Noor (outfit school; sport in het raadsel), zonder naam. Schaal per scène: zie storyboard.md.

function B31_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
const B31_CM = 26, B31_TAFEL = 760, B31_PLAT = B31_TAFEL - 3 * B31_CM; // keukentafel: 1 cm = 18 px
const B31_GLAS = [640, B31_PLAT], B31_SCHOTEL = [905, B31_PLAT], B31_R = 1.5 * B31_CM, B31_SW = 6.5 * B31_CM;

// keukentafel met weegschaal, glas thee en (optioneel) klontje op een schoteltje; st = { klontje: [x,y,ribbe] | null, lepel: hoek | null }
function B31_keuken(ctx, st = {}) {
  b31_keukenWand(ctx, B31_TAFEL); b31_tafel(ctx, B31_TAFEL);
  b31_keukenWeegschaal(ctx, 760, B31_PLAT, B31_CM, '312 g');
  b31_schoteltje(ctx, B31_SCHOTEL[0], B31_SCHOTEL[1] - 2, B31_SW);
  if (st.klontjeAchter) b31_suikerKlontje(ctx, ...st.klontjeAchter);
  b31_theeglas(ctx, B31_GLAS[0], B31_GLAS[1], B31_CM, { vul: 0.82 });
  if (st.lepel != null) b31_lepeltje(ctx, B31_GLAS[0] + Math.sin(st.lepel) * 1.2 * B31_CM, B31_GLAS[1] - 1.6 * B31_CM, Math.sin(st.lepel) * 0.12, B31_CM);
  if (st.klontje) b31_suikerKlontje(ctx, ...st.klontje);
}
const B31_DISP = [760, B31_PLAT + 1.8 * B31_CM];
function B31_displayZoom(ctx, x, y, r, a, glow = 0, s = '312 g') {
  zoomCircle(ctx, x, y, r, B31_DISP[0], B31_DISP[1], '', a, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); b31_display(ctx, x, y, r * 1.5, s, { glow }); });
}

// water in een zoomcirkel: n watermoleculen die zacht bewegen
function B31_water(ctx, cx, cy, r, t, n = 34, s = 0.95, seed = 0, a = 1) {
  for (let i = 0; i < n; i++) { const an = hash(i * 3 + seed) * 6.283, d = Math.sqrt(hash(i * 5 + 1 + seed)) * r * 0.92, w = wander(i + seed, t, 10, 0.4);
    watermolecuul(ctx, cx + Math.cos(an) * d + w.x, cy + Math.sin(an) * d + w.y, s, hash(i + 11 + seed) * 360 + t * 15 * (hash(i) - 0.5), { a }); }
}

Object.assign(SCENES, {
  title(ctx, t) { const cx = 1560, cy = 680, R = 230; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = '#16213A'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
    B31_water(ctx, cx, cy, R - 10, t, 12, 1.0, 3, 0.5); watermolecuul(ctx, cx - 40, cy - 30, 3.6, Math.sin(t * 0.4) * 8, { letters: true });
    b31_sucrose(ctx, cx + 60, cy + 120, 26, { rot: 0.2 + t * 0.05 }); ctx.restore(); },
  s01(ctx, t, q) { bg(ctx, 'schema'); const vloer = 830, h = 560, nx = 760, cm = h / 165;
    b31_badkamer(ctx, vloer);
    b31_personenWeegschaal(ctx, nx, vloer, cm);
    const th = q.at('helft') - 0.2, vul = 0.58 * ramp(t, th + 0.1, 1.4);
    let r;
    if (t < th) r = persoon(ctx, 'noor', nx, vloer - 3.2 * cm, h, { uit: 'neutraal', t });
    else { r = b31_silhouetVul(ctx, 'noor', nx, vloer - 3.2 * cm, h, vul, { t });
      B31_laag(ctx, ramp(t, q.at('water') - 0.2, 0.5), () => naamBij(ctx, 'water', 'ruim de helft', nx - 110, r.yVul + 12, 1, 'right', C.teal)); }
    const kg = Math.round(58 * ramp(t, 0.3, 1.6));
    zoomCircle(ctx, 1250, 610, 120, nx, vloer - 2 * cm, '', ramp(t, 0.1, 0.5), () => { ctx.fillStyle = '#22324E'; ctx.fillRect(1130, 490, 240, 240); b31_display(ctx, 1250, 610, 190, kg + ' kg'); });
    vraagteken(ctx, nx + 190, vloer - h * 0.78, q.on('rest', 1, 0.5), 150);
    b31_puzzelKaart(ctx, 'WAAR BEN JE VAN GEMAAKT?', 'Water, en', 'de rest?', q.on('Waar', 1, 0.5)); },
  s03(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 600;
    const r = persoon(ctx, 'noor', 290, voet, h, { uit: 'neutraal', pose: 'vasthouden', kijk: 1, t });
    const hand = r.handR || r.handL || { x: 360, y: 560 };
    const Z1 = ramp(t, q.at('hand') - 0.5, 0.7), Z2 = q.on('verder', 1, 0.8), cel = [880 + 55, 420 - 30];
    zoomCircle(ctx, 880, 420, 270, hand.x, hand.y, 'HUIDCELLEN · VERGROOT', Z1, () => { bg(ctx, 'micro'); ctx.save(); ctx.translate(880, 420); ctx.scale(lerp(0.7, 1, Z1), lerp(0.7, 1, Z1)); ctx.translate(-880, -420);
      b31_huid(ctx, 560, 120, 660, 620, 115, t); ctx.restore();
      B31_laag(ctx, Z2, () => { ctx.beginPath(); ctx.arc(cel[0], cel[1], 48, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }); });
    zoomCircle(ctx, 1530, 420, 260, cel[0], cel[1], 'NIET OP SCHAAL', Z2, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(1270, 160, 520, 520);
      b31_atoomVeld(ctx, 1530, 400, 225, 205, 'COHCHOHNHCOHHCOHHOCNH', t, { r: 26, seed: 2 }); });
    B31_laag(ctx, Z2, () => metaText(ctx, 'VEEL KLEINER DAN EEN CEL', 1530, 135, C.goud, 'center', 26));
    B31_laag(ctx, q.on('atomen', 1, 0.5), () => naamBij(ctx, 'atomen', '', 1530, 655, 1, 'center')); },
  s04(ctx, t, q) { bg(ctx, 'schema'); const x0 = 170, y0 = 300, gap = 40, hl = { 0: 'H', 5: 'C', 6: 'N', 7: 'O' };
    const V = q.on('vier', 1, 0.6);
    for (let i = 0; i < 90; i++) { const x = x0 + (i % 10) * gap, y = y0 + Math.floor(i / 10) * gap, a = ramp(t, 0.1 + i * 0.012, 0.3);
      if (hl[i]) { B31_laag(ctx, a, () => { circ(ctx, x, y, 14, '#3A4458'); }); atoom(ctx, x, y, 15, hl[i], { a: a * V, letter: false, glow: V }); }
      else B31_laag(ctx, a * (1 - 0.5 * V), () => circ(ctx, x, y, 14, '#4A5468', '#5E6A80', 1)); }
    B31_laag(ctx, q.on('soorten', 1, 0.5), () => metaText(ctx, "ZO'N 90 SOORTEN ATOMEN", x0 - 14, y0 - 60, C.goud, 'left', 28));
    [['koolstof', 'C', 1000], ['waterstof', 'H', 1240], ['zuurstof', 'O', 1480], ['stikstof', 'N', 1720]].forEach(([w, s, x]) => {
      const a = ramp(t, q.at(w) - 0.25, 0.4); atoom(ctx, x, 440 - 10 * (1 - a), s === 'H' ? 52 : 74, s, { a }); naamBij(ctx, w, '', x, 580, a, 'center'); });
    B31_laag(ctx, V, () => metaText(ctx, 'IN JOU VOORAL', 1360, 300, C.text2, 'center', 28)); },
  s05(ctx, t, q) { bg(ctx, 'schema');
    persoon(ctx, 'noor', 330, 840, 580, { uit: 'neutraal', pose: 'denk', kijk: 1, t });
    [780, 1110, 1440].forEach((x, i) => { const a = ramp(t, 0.15 + i * 0.15, 0.4); B31_laag(ctx, a, () => { roundRect(ctx, x, 260, 270, 340, 20); shape(ctx, rgba(C.fill, 0.6), C.line, 1.5); }); vraagteken(ctx, x + 135, 480, a * q.on('atomen', 1, 0.5), 130); });
    B31_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 1110, 180, C.goud, 'center', 30)); },
  s07(ctx, t, q) { bg(ctx, 'schema'); const F2 = q.on('atoom', 1, 0.6), F1 = 1 - F2;
    regel(ctx, 'antwoord c: dezelfde soorten atomen', 80, 128, ramp(t, 0.05, 0.4), C.groen, 40, 'left', 700);
    B31_laag(ctx, F1, () => {
      const kaart = (i, a, naam, teken, inhoud) => B31_laag(ctx, a, () => { const x = 90 + i * 445, y = 200;
        roundRect(ctx, x, y, 405, 560, 18); shape(ctx, rgba(C.fill, 0.5), C.line, 1.5);
        const bron = teken(x + 110, y + 470); zoomCircle(ctx, x + 260, y + 165, 115, bron[0], bron[1], '', 1, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(x + 140, y + 45, 240, 240); inhoud(x + 260, y + 165); });
        naamBij(ctx, naam, '', x + 202, y + 535, 1, 'center'); });
      kaart(0, ramp(t, 0.1, 0.4), 'jij', (x, y) => { const r = persoon(ctx, 'noor', x, y + 60, 330, { uit: 'blij', t }); return [x + 34, y - 140]; },
        (cx, cy) => b31_atoomVeld(ctx, cx, cy, 95, 95, 'COHNHOCHH', t, { r: 22, seed: 4 }));
      kaart(1, q.on('lucht', 1, 0.5), 'lucht', (x, y) => { ctx.strokeStyle = rgba(C.text2, 0.7); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - 70 + k * 12, y - 40 + k * 34); ctx.quadraticCurveTo(x + 20, y - 60 + k * 34, x + 70, y - 40 + k * 34); ctx.stroke(); } return [x + 40, y - 30]; },
        (cx, cy) => { [[-45, -50, 'N', 0.3], [45, -35, 'N', -0.5], [-50, 40, 'O', 0.9], [40, 55, 'N', 0.1], [0, 0, 'O', -0.2]].forEach(([dx, dy, s, rot]) => { const d = 20; atoom(ctx, cx + dx - Math.cos(rot) * d, cy + dy - Math.sin(rot) * d, 20, s); atoom(ctx, cx + dx + Math.cos(rot) * d, cy + dy + Math.sin(rot) * d, 20, s); }); });
      kaart(2, q.on('water', 1, 0.5), 'water', (x, y) => { beker(ctx, x - 40, y - 120, 80, 120, { vulling: 0.8 }); return [x, y - 50]; },
        (cx, cy) => { [[-50, -45, 20], [45, -50, -30], [-10, 10, 60], [-60, 60, 150], [55, 50, 200]].forEach(([dx, dy, h]) => watermolecuul(ctx, cx + dx, cy + dy, 1.6, h + t * 10)); });
      kaart(3, q.on('telefoon', 1, 0.5), 'telefoon', (x, y) => { b31_telefoon(ctx, x, y - 70, 70); return [x, y - 70]; },
        (cx, cy) => b31_atoomVeld(ctx, cx, cy, 95, 95, 'CHOCNHCH', t, { r: 22, seed: 6 }));
      B31_laag(ctx, ramp(t, 0.1, 0.4), () => metaText(ctx, 'NIET OP SCHAAL', 1830, 180, C.grain, 'right', 26));
    });
    B31_laag(ctx, F2, () => {
      atoom(ctx, 620, 430, 90, 'O'); b31_hartslag(ctx, 620, 640, 220, C.text2, q.on('leeft', 1, 0.5), t, true);
      naamBij(ctx, 'atoom', 'leeft niet', 620, 300, 1, 'center');
      const C2 = q.on('Leven', 1, 0.6);
      B31_laag(ctx, C2, () => { dierlijkeCel(ctx, 1280, 430, 190, 150, { t }); b31_hartslag(ctx, 1280, 640, 220, C.groen, 1, t); naamBij(ctx, 'cel', 'leeft', 1280, 255, 1, 'center');
        metaText(ctx, 'LEVEN BEGINT BIJ DE CEL', 960, 790, C.groen, 'center', 30); metaText(ctx, 'NIET OP SCHAAL', 1820, 200, C.grain, 'right', 26); });
    }); },
  s08(ctx, t, q) { bg(ctx, 'schema');
    const A = q.on('atoom', 1, 0.5); atoom(ctx, 440, 430, 70, 'O', { a: A }); naamBij(ctx, 'atoom', 'één bolletje', 440, 590, A, 'center');
    B31_laag(ctx, q.on('Nee', 1, 0.4), () => text(ctx, '≠', 760, 455, fTitel(110), C.koraal, 'center', 'middle'));
    // losse atomen → groepjes
    const G = q.on('groepjes', 1, 1.2), M = q.on('molecuul', 2, 0.5);
    const groepen = [ // [soort, losX, losY, groepX, groepY]
      ['O', 1000, 250, 1150, 300], ['H', 1300, 220, 1112, 330], ['H', 1600, 300, 1188, 330],
      ['C', 1100, 520, 1460, 300], ['O', 1500, 600, 1400, 300], ['O', 1700, 480, 1520, 300],
      ['O', 1250, 380, 1240, 560], ['O', 1650, 650, 1310, 560],
      ['C', 1550, 420, 1560, 570], ['H', 1050, 690, 1510, 520], ['H', 1750, 260, 1610, 520], ['H', 1380, 700, 1510, 620], ['H', 1200, 640, 1610, 620]];
    const molA = q.on('kleine', 1, 0.4);
    B31_laag(ctx, molA, () => groepen.forEach(([s, lx, ly, gx, gy], i) => { const w = wander(i, t, 14 * (1 - G), 0.5); atoom(ctx, lerp(lx, gx, G) + w.x, lerp(ly, gy, G) + w.y, s === 'H' ? 22 : 34, s); }));
    B31_laag(ctx, M, () => { ctx.beginPath(); ctx.arc(1150, 318, 78, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); naamBij(ctx, 'molecuul', 'groepje atomen', 1150, 450, 1, 'center'); }); },
  s09(ctx, t, q) { bg(ctx, 'schema'); const s = 7, x = 960, y = 400, A = ramp(t, 0, 0.6);
    watermolecuul(ctx, x, y, s * lerp(0.6, 1, A), 0, { letters: true, a: A });
    const d = 17 * s; const hx = [-1, 1].map(k => x + d * Math.cos((90 + k * 52.5) * Math.PI / 180));
    const hY = y + d * Math.sin((90 + 52.5) * Math.PI / 180);
    naamBij(ctx, 'watermolecuul', 'H₂O', x, 200, q.on('watermolecuul', 1, 0.5), 'center');
    naamBij(ctx, 'waterstof', '', Math.min(...hx) - 75, hY + 12, q.on('waterstofatomen', 1, 0.5), 'right');
    naamBij(ctx, 'waterstof', '', Math.max(...hx) + 75, hY + 12, q.on('waterstofatomen', 1, 0.5), 'left');
    naamBij(ctx, 'zuurstof', '', x + 110, y - 40, q.on('zuurstofatoom', 1, 0.5), 'left');
    B31_laag(ctx, ramp(t, 0.3, 0.5), () => metaText(ctx, 'NIET OP SCHAAL', 1820, 820, C.grain, 'right', 26)); },

  // ---------- H2 Water lost op ----------
  s10(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 600, nx = 480;
    const vul = 0.6 * q.on('zestig', 1, 1.2);
    const r = b31_silhouetVul(ctx, 'noor', nx, voet, h, vul, { t });
    B31_laag(ctx, q.on('zestig', 1, 0.6), () => naamBij(ctx, '± 60 %', 'water', nx + 110, r.yVul + 12, 1, 'left', C.teal));
    const Z = q.on('cel', 1, 0.7), V = q.on('zeventig', 1, 1.0), bron = [nx - 70, voet - h * 0.5], cx = 1330, cy = 420;
    zoomCircle(ctx, cx, cy, 280, bron[0], bron[1], 'ÉÉN CEL · VERGROOT', Z, () => { bg(ctx, 'micro');
      const ank = dierlijkeCel(ctx, cx, cy, 230, 190, { t });
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 214, 174, 0, 0, 6.283); ctx.clip(); ctx.globalAlpha *= V;
      for (let i = 0; i < 46; i++) { const d = Math.sqrt((i + 0.5) / 46) * 0.93, an = i * 2.39996; const px = cx + Math.cos(an) * d * 214, py = cy + Math.sin(an) * d * 174;
        if (Math.hypot(px - ank.kern[0], py - ank.kern[1]) < 85) continue; const w = wander(i, t, 4, 0.5); watermolecuul(ctx, px + w.x, py + w.y, 0.75, hash(i) * 360 + t * 15); }
      ctx.restore(); });
    // meter 70 %
    B31_laag(ctx, V, () => { const mx = 1700, my0 = 180, mh = 440; roundRect(ctx, mx, my0, 56, mh, 12); shape(ctx, '#22324E', C.line, 1.5);
      const f = 0.7 * V; roundRect(ctx, mx + 4, my0 + mh - mh * f, 48, mh * f - 4, 10); shape(ctx, C.teal, null);
      naamBij(ctx, '± 70 %', 'water', mx + 28, my0 + mh + 50, 1, 'center', C.teal); }); },
  s11(ctx, t, q) { bg(ctx, 'schema');
    const tg = q.at('gooit'), u = clamp((t - tg) / 1.0, 0, 1), tr = q.at('roert'), tn = q.at('niet') + 0.3;
    const R = B31_R, sx = B31_SCHOTEL[0], sy = B31_SCHOTEL[1] - 6 - R / 2, gx = B31_GLAS[0], bodem = B31_GLAS[1] - 0.6 * B31_CM - R / 2;
    const ribbe = R * (1 - clamp((t - tr - 0.4) / Math.max(1, tn - tr - 0.4), 0, 1));
    let kl = null, ka = null;
    if (u <= 0) ka = [sx, sy, R]; else if (u < 1) kl = [lerp(sx, gx, u), u < 0.6 ? lerp(sy, B31_GLAS[1] - 11.5 * B31_CM, Math.sin(u / 0.6 * Math.PI / 2)) : lerp(B31_GLAS[1] - 11.5 * B31_CM, bodem, (u - 0.6) / 0.4), R];
    else ka = [gx, bodem + (R - ribbe) / 2, ribbe];
    B31_keuken(ctx, { klontje: kl, lepel: t > tr ? t * 7 : null });
    if (ka && ribbe > 0.5) { ctx.save(); if (u >= 1) { ctx.beginPath(); ctx.rect(gx - 3.3 * B31_CM, B31_GLAS[1] - 10 * B31_CM, 6.6 * B31_CM, 10 * B31_CM - 2); ctx.clip(); } b31_suikerKlontje(ctx, ...ka); ctx.restore(); }
    if (u >= 1 && ribbe > 0.5 && ribbe < R - 1) B31_laag(ctx, 1, () => { for (let i = 0; i < 6; i++) { circ(ctx, gx - 30 + hash(i) * 60, bodem - hash(i + 3) * 60 - (t % 2) * 10, 2.5, 'rgba(255,255,255,0.5)'); } });
    B31_displayZoom(ctx, 1420, 430, 190, ramp(t, 0.1, 0.5));
    B31_laag(ctx, q.on('suikerklontje', 1, 0.5), () => naamBij(ctx, 'suikerklontje', '± 1,5 cm', sx + 50, sy - 70, 1 - ramp(t, tg, 0.4), 'center'));
    metaText(ctx, 'THEEGLAS ± 10 CM', B31_GLAS[0] - 3.8 * B31_CM, B31_GLAS[1] - 5 * B31_CM, C.text2, 'right', 26); },
  s12(ctx, t, q) { bg(ctx, 'schema'); B31_keuken(ctx, {});
    B31_displayZoom(ctx, 1420, 430, 190, 1);
    vraagteken(ctx, B31_GLAS[0], 420, q.on('Waar', 1, 0.5), 150);
    B31_laag(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 960, 150, C.goud, 'center', 30)); },
  s14(ctx, t, q) { bg(ctx, 'schema'); const tw = q.at('wegen'), B = ramp(t, tw - 0.4, 0.7), A = 1 - B;
    regel(ctx, 'antwoord a: nog in de thee, in losse deeltjes', 80, 128, ramp(t, 0.05, 0.4) * A, C.groen, 40, 'left', 700);
    B31_keuken(ctx, {});
    // zoom in de thee (suikermolecuul ± 3× zo groot als een watermolecuul)
    const Z = ramp(t, 0.6, 0.8) * A, zx = 1330, zy = 470, zr = 280, tu = q.at('uiteengevallen') - 0.3, U = clamp((t - tu) / 2.8, 0, 1);
    const Lo = q.on('oplossen', 1, 0.5), Lm = q.on('oplosmiddel', 1, 0.5);
    const doel = [[-150, -120], [90, -150], [150, 20], [-170, 60], [-20, 140], [40, -30]];
    zoomCircle(ctx, zx, zy, zr, B31_GLAS[0], B31_GLAS[1] - 80, 'IN DE THEE · NIET OP SCHAAL', Z, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(zx - zr, zy - zr, 2 * zr, 2 * zr);
      for (let i = 0; i < 30; i++) { const d = Math.sqrt((i + 0.5) / 30) * 0.95 * zr, an = i * 2.39996 + 0.7; const w = wander(i, t, 9, 0.4); watermolecuul(ctx, zx + Math.cos(an) * d + w.x, zy + Math.sin(an) * d + w.y, 0.95, hash(i + 11) * 360 + t * 12);
        if (i === 17) B31_laag(ctx, Lm, () => { ctx.beginPath(); ctx.arc(zx + Math.cos(an) * d + w.x, zy + Math.sin(an) * d + w.y, 30, 0, 6.283); ctx.strokeStyle = C.teal; ctx.lineWidth = 3; ctx.stroke(); }); }
      doel.forEach(([dx, dy], i) => { const bx = zx - 60 + (i % 3) * 62, by = zy + 150 + Math.floor(i / 3) * 40, w = wander(i + 70, t, 10 * U, 0.4);
        const px = lerp(bx, zx + dx, ease(U)) + w.x, py = lerp(by, zy + dy, ease(U)) + w.y;
        b31_sucrose(ctx, px, py, 24, { rot: lerp(0, hash(i) * 2 - 1, U) });
        if (i === 1) B31_laag(ctx, Lo, () => { ctx.beginPath(); ctx.arc(px, py, 70, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }); }); });
    B31_laag(ctx, Z * Lo, () => naamBij(ctx, 'oplossen', 'suiker in losse moleculen', zx, zy - zr - 20, 1, 'center'));
    B31_laag(ctx, Z * Lm, () => naamBij(ctx, 'oplosmiddel', 'water', zx + zr + 24, zy + 60, 1, 'left', C.teal));
    // weegschaal: vóór en na
    B31_laag(ctx, B, () => {
      roundRect(ctx, 1120, 130, 680, 330, 18); shape(ctx, rgba(C.fill, 0.6), C.line, 1.5); metaText(ctx, 'VÓÓR HET ROEREN', 1150, 180, C.text2, 'left', 26);
      ctx.save(); ctx.translate(1260, 250); ctx.scale(0.36, 0.36); ctx.translate(-760, -(B31_PLAT - 120)); b31_keukenWeegschaal(ctx, 760, B31_PLAT, B31_CM, '312 g');
        b31_schoteltje(ctx, B31_SCHOTEL[0], B31_SCHOTEL[1] - 2, B31_SW); b31_suikerKlontje(ctx, B31_SCHOTEL[0], B31_SCHOTEL[1] - 6 - B31_R / 2, B31_R); b31_theeglas(ctx, B31_GLAS[0], B31_GLAS[1], B31_CM, { vul: 0.82 }); ctx.restore();
      b31_display(ctx, 1600, 320, 270, '312 g');
      b31_display(ctx, 1460, 640, 330, '312 g', { glow: 1 }); metaText(ctx, 'NA HET ROEREN', 1460, 760, C.goud, 'center', 26); });
    B31_laag(ctx, q.on('ervoor', 1, 0.5), () => text(ctx, '=', 1460, 520, fTitel(80), C.groen, 'center', 'middle')); },
  s15(ctx, t, q) { // vensterbank in de zon (Macro, kort): 1 cm = 21 px (schoteltje 14 cm)
    ctx.fillStyle = '#2A2F3E'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6E8CA8'; ctx.fillRect(220, 90, 1480, 560); ctx.fillStyle = '#8FA9C0'; ctx.fillRect(220, 470, 1480, 180);
    zon(ctx, 470, 250, 70, 1, t); ctx.strokeStyle = '#D8DEE6'; ctx.lineWidth = 14; ctx.strokeRect(220, 90, 1480, 560); ctx.beginPath(); ctx.moveTo(960, 90); ctx.lineTo(960, 650); ctx.stroke();
    ctx.fillStyle = '#E3E8EE'; ctx.fillRect(160, 650, 1600, 40); ctx.fillStyle = '#3A4458'; ctx.fillRect(160, 690, 1600, 190);
    const tv = q.at('verdampt'), E = clamp((t - tv + 0.3) / 2.2, 0, 1), L = q.on('achter', 1, 0.5);
    b31_schoteltje(ctx, 760, 648, 300, { vul: 1 - E, kleef: L });
    if (E > 0 && E < 1) { ctx.save(); ctx.strokeStyle = rgba(C.teal, 0.7 * Math.sin(E * Math.PI)); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = 680 + i * 50; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const yy = 620 - k * 9 - ((t * 40) % 30); ctx.lineTo(x + Math.sin(k * 0.6 + t * 3 + i) * 9, yy); } ctx.stroke(); } ctx.restore(); }
    B31_laag(ctx, ramp(t, tv - 0.2, 0.4), () => { roundRect(ctx, 250, 112, 400, 56, 10); shape(ctx, rgba(C.bgMicro, 0.85), null); metaText(ctx, 'TWEE DAGEN LATER', 450, 150, C.goud, 'center', 30); });
    B31_laag(ctx, L, () => { roundRect(ctx, 640, 538, 240, 76, 10); shape(ctx, rgba(C.bgMicro, 0.85), null); naamBij(ctx, 'suiker', 'kleverig laagje', 760, 572, 1, 'center'); });
    const Zs = q.on('suiker', 1, 0.6);
    zoomCircle(ctx, 1380, 360, 200, 790, 640, '', Zs, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(1180, 160, 400, 400);
      [[-70, -70], [40, -85], [-95, 20], [15, 0], [95, 40], [-40, 95], [70, 120]].forEach(([dx, dy], i) => b31_sucrose(ctx, 1380 + dx, 360 + dy, 20, { rot: hash(i) * 0.6 - 0.3 })); });
    B31_laag(ctx, Zs, () => { roundRect(ctx, 1260, 572, 240, 48, 10); shape(ctx, rgba(C.bgMicro, 0.85), null); metaText(ctx, 'NIET OP SCHAAL', 1380, 605, C.grain, 'center', 24); }); },
  s16(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 600;
    const r = persoon(ctx, 'noor', 330, voet, h, { uit: 'neutraal', kijk: 1, t });
    const arm = r.handR || r.handL || { x: 400, y: 560 }, armP = [arm.x - 6, arm.y - 70];
    const Z1 = q.on('bloed', 1, 0.7) * (1 - q.on('cytoplasma', 1, 0.5)), Z2 = ramp(t, q.at('cytoplasma') + 0.1, 0.6), cx = 960, cy = 420, R = 270;
    let zout = [cx, cy];
    zoomCircle(ctx, cx, cy, R, armP[0], armP[1], 'BLOED · NIET OP SCHAAL', Z1, () => { zout = b31_bloedvatZoom(ctx, cx, cy, R, t); });
    B31_laag(ctx, Z1 * q.on('zout', 1, 0.5), () => { ctx.beginPath(); ctx.arc(zout[0], zout[1], 26, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); naamBij(ctx, 'zout', 'opgelost', cx + R + 30, cy - 60, 1, 'left'); });
    B31_laag(ctx, Z1 * q.on('opgeloste', 1, 0.5), () => naamBij(ctx, 'opgeloste stoffen', 'in water', cx + R + 30, cy + 60, 1, 'left'));
    zoomCircle(ctx, cx, cy, R, armP[0], armP[1] + 20, 'CYTOPLASMA · NIET OP SCHAAL', Z2, () => { bg(ctx, 'micro');
      ctx.fillStyle = '#2A3448'; ctx.beginPath(); ctx.arc(cx + 620, cy, 840, 0, 6.283); ctx.fill();
      ctx.strokeStyle = C.er; ctx.lineWidth = 4; for (const dd of [0, 12]) { ctx.beginPath(); ctx.arc(cx + 620, cy, 840 - dd, Math.PI * 0.78, Math.PI * 1.22); ctx.stroke(); }
      mitochondrion(ctx, cx + 120, cy + 150, 120, 0.3, 1, 5, t);
      ctx.save(); ctx.beginPath(); ctx.arc(cx + 620, cy, 826, 0, 6.283); ctx.clip();
      for (let i = 0; i < 28; i++) { const d = Math.sqrt((i + 0.5) / 28) * 0.95 * R, an = i * 2.39996; const px = cx + Math.cos(an) * d, py = cy + Math.sin(an) * d; if (Math.hypot(px - cx - 120, py - cy - 150) < 80) continue; const w = wander(i, t, 6, 0.4); watermolecuul(ctx, px + w.x, py + w.y, 1.0, hash(i) * 360 + t * 15); }
      ctx.restore(); });
    B31_laag(ctx, Z2, () => naamBij(ctx, 'cytoplasma', 'vooral water', cx + R + 30, cy, 1, 'left')); },
  s17(ctx, t, q) { bg(ctx, 'macro'); // kampvuur, avond: 1 cm = 8 px (kring ± 1 m)
    ctx.fillStyle = C.bgMacroHill; ctx.beginPath(); ctx.moveTo(0, 560); ctx.quadraticCurveTo(500, 500, 1000, 560); ctx.quadraticCurveTo(1500, 620, 1920, 530); ctx.lineTo(1920, 1080); ctx.lineTo(0, 1080); ctx.fill();
    ctx.fillStyle = C.bgMacroFront; ctx.fillRect(0, 660, W, 420);
    const B = clamp((t - q.at('hout') + 0.2) / Math.max(1.5, q.at('verdwenen') - q.at('hout')), 0, 1) * 0.95;
    const rook = b31_kampvuur(ctx, 700, 780, 8, B, t, { asGlow: q.on('as', 1, 0.5) });
    B31_laag(ctx, q.on('as', 1, 0.5), () => naamBij(ctx, 'as', 'klein deel van de atomen', 700, 545, 1, 'center'));
    const Z = q.on('zweven', 1, 0.7), zx = 1400, zy = 330, zr = 230;
    zoomCircle(ctx, zx, zy, zr, rook[0], rook[1], 'NIEUWE MOLECULEN IN DE LUCHT', Z, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(zx - zr, zy - zr, 2 * zr, 2 * zr);
      for (let i = 0; i < 10; i++) { const kol = i % 5, rij = Math.floor(i / 5); const xx = zx - 150 + kol * 75, yy = zy + 110 - ((rij * 140 + (kol % 2) * 70 + t * 40) % 280);
        if (i % 2) b31_co2(ctx, xx, yy, 15, 0.3 * Math.sin(t * 0.5 + i)); else watermolecuul(ctx, xx, yy, 1.2, 10 * Math.sin(t + i)); } });
    metaText(ctx, 'KAMPVUUR · KRING ± 1 M', 1820, 850, C.grain, 'right', 26); },
  s18(ctx, t, q) { bg(ctx, 'schema'); const tz = q.at('Zoals'), P2 = ramp(t, tz - 0.3, 0.6), P1 = 1 - P2;
    const U1 = q.on('elkaar', 1, 1.0), U2 = q.on('ontstaan', 1, 1.2);
    // 1 C · 4 H · 4 O: groepjes vóór (links) → los (midden) → nieuwe groepjes (rechts)
    const at = [ // soort, vóór, los, na
      ['C', [520, 430], [900, 470], [1360, 330]], ['H', [465, 375], [800, 330], [1215, 575]], ['H', [575, 375], [1040, 360], [1305, 575]], ['H', [465, 485], [860, 600], [1455, 575]], ['H', [575, 485], [1080, 570], [1545, 575]],
      ['O', [720, 330], [960, 280], [1296, 330]], ['O', [784, 330], [760, 480], [1424, 330]], ['O', [720, 540], [1140, 450], [1260, 530]], ['O', [784, 540], [980, 640], [1500, 530]]];
    B31_laag(ctx, P1, () => {
      at.forEach(([s, v, l, n], i) => { const p1 = [lerp(v[0], l[0], U1), lerp(v[1], l[1], U1)], p = [lerp(p1[0], n[0], U2), lerp(p1[1], n[1], U2)], w = wander(i, t, 8 * U1 * (1 - U2), 0.6); atoom(ctx, p[0] + w.x, p[1] + w.y, s === 'H' ? 22 : 32, s); });
      metaText(ctx, 'VÓÓR', 620, 240, C.text2, 'center', 26); metaText(ctx, '1 C · 4 H · 4 O', 620, 690, C.goud, 'center', 28);
      B31_laag(ctx, U2, () => { metaText(ctx, 'NA', 1380, 240, C.text2, 'center', 26); metaText(ctx, '1 C · 4 H · 4 O', 1380, 690, C.goud, 'center', 28); pijl(ctx, 900, 760, 1060, 760, C.line, 1, 3, 16); });
      metaText(ctx, 'NIET OP SCHAAL', 1820, 140, C.grain, 'right', 26); });
    B31_laag(ctx, P2, () => { const kl = [BB3.O, BB3.C, BB3.N, '#D8DEE6', BB3.O, BB3.N], U = ramp(t, tz + 0.2, 1.5);
      const toren = i => [600, 740 - i * 60], boot = [[1150, 700], [1230, 700], [1310, 700], [1390, 700], [1270, 640], [1270, 580]];
      B31_laag(ctx, 1 - U, () => metaText(ctx, 'TORENTJE', 600, 820, C.text2, 'center', 26));
      for (let i = 0; i < 6; i++) { const a = toren(i), b = boot[i], k = ease(clamp(U * 1.6 - i * 0.1, 0, 1)), boog = Math.sin(k * Math.PI) * 140;
        b31_blok(ctx, lerp(a[0], b[0], k), lerp(a[1], b[1], k) - boog, 76, 56, kl[i], Math.sin(k * Math.PI) * 0.6); }
      const K = ramp(t, tz + 1.8, 0.4);
      B31_laag(ctx, K, () => {
        ctx.beginPath(); ctx.moveTo(1290, 540); ctx.lineTo(1290, 660); ctx.lineTo(1400, 660); ctx.closePath(); shape(ctx, rgba('#E6ECF4', 0.85), '#B8C2D0', 2); // zeiltje
        ctx.beginPath(); ctx.moveTo(1090, 735); ctx.lineTo(1450, 735); ctx.lineTo(1410, 790); ctx.lineTo(1130, 790); ctx.closePath(); shape(ctx, '#5E6A80', '#8FA0B5', 2); // romp
        ctx.fillStyle = rgba(C.teal, 0.3); ctx.fillRect(1000, 790, 540, 24);
        metaText(ctx, 'ZELFDE BLOKJES, NIEUW BOOTJE', 1270, 860, C.goud, 'center', 26); }); }); },
  s19(ctx, t, q) { bg(ctx, 'schema');
    const kaarten = [['atomen', 'atoom', 'één bolletje'], ['molecuul', 'molecuul', 'groepje atomen'], ['Water', 'water', 'twee H, één O'], ['lost', 'oplossen', 'niet weg']];
    kaarten.forEach(([w, naam, sub], i) => { const a = ramp(t, q.at(w) - 0.2, 0.4), x = 120 + i * 430, cx = x + 180;
      B31_laag(ctx, a, () => { roundRect(ctx, x, 150, 360, 400, 18); shape(ctx, rgba(C.fill, 0.6), C.line, 1.5);
        if (i === 0) atoom(ctx, cx, 310, 62, 'C');
        if (i === 1) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => atoom(ctx, cx + dx * 40, 310 + dy * 40, 26, 'H')); atoom(ctx, cx, 310, 42, 'C'); }
        if (i === 2) watermolecuul(ctx, cx, 300, 3.4, 0, { letters: true });
        if (i === 3) { beker(ctx, cx - 140, 270, 70, 110, { vulling: 0.85 }); zoomCircle(ctx, cx + 45, 300, 95, cx - 105, 340, '', 1, () => { ctx.fillStyle = '#16213A'; ctx.fillRect(cx - 50, 205, 190, 190); [[-35, -30, 20], [40, 40, 140], [45, -40, 80], [-45, 45, 250]].forEach(([dx, dy, h]) => watermolecuul(ctx, cx + 45 + dx, 300 + dy, 0.8, h)); b31_sucrose(ctx, cx + 45, 300, 15, { rot: 0.3 }); }); metaText(ctx, 'NIET OP SCHAAL', cx, 182, C.grain, 'center', 20); }
        naamBij(ctx, naam, sub, cx, 480, 1, 'center'); }); });
    const V = ramp(t, q.at('verdwijnen') - 0.5, 0.35);
    B31_laag(ctx, V, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(780, 710, 70, 0.3, 5.8); ctx.stroke(); pijl(ctx, 780 + 70 * Math.cos(5.6), 710 + 70 * Math.sin(5.6), 780 + 70 * Math.cos(5.85), 710 + 70 * Math.sin(5.85), C.goud, 1, 3, 16);
      ['C', 'O', 'H'].forEach((s, i) => { const an = t * 0.8 + i * 2.09; atoom(ctx, 780 + Math.cos(an) * 70, 710 + Math.sin(an) * 70, s === 'H' ? 15 : 20, s); });
      metaText(ctx, 'ATOMEN VERDWIJNEN NIET', 880, 722, C.goud, 'left', 32); }); },
  s20(ctx, t, q) { bg(ctx, 'schema'); const voet = 840, h = 620, cm = h / 165, nx = 1480;
    // tafel 75 cm hoog, bord 26 cm
    const tafelY = voet - 75 * cm; roundRect(ctx, 240, tafelY, 520, 16, 4); shape(ctx, '#7A5A3E', '#9A7650', 1.5); ctx.fillStyle = '#6A4C34'; ctx.fillRect(270, tafelY + 16, 14, voet - tafelY - 16); ctx.fillRect(716, tafelY + 16, 14, voet - tafelY - 16);
    b31_boterham(ctx, 500, tafelY - 3, cm, ramp(t, q.at('boterham') - 0.3, 0.5));
    B31_laag(ctx, q.on('boterham', 1, 0.6), () => metaText(ctx, 'BOTERHAM MET KAAS', 355, 395, C.grain, 'right', 26));
    zoomCircle(ctx, 470, 385, 100, 500, tafelY - 12, '', q.on('boterham', 1, 0.6), () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(370, 285, 200, 200); b31_boterham(ctx, 470, 430, 13); });
    persoon(ctx, 'noor', nx, voet, h, { outfit: 'sport', uit: 'neutraal', kijk: -1, t, a: ramp(t, q.at('weken') - 0.3, 0.3) });
    const bovenarm = [nx - 62, voet - h * 0.66];
    const Zs = q.on('spieren', 1, 0.6);
    zoomCircle(ctx, 1060, 260, 140, bovenarm[0], bovenarm[1], '', Zs, () => b31_spier(ctx, 1060, 260, 140));
    B31_laag(ctx, Zs, () => metaText(ctx, 'SPIERCELLEN · VERGROOT', 1060, 95, C.grain, 'center', 26));
    b31_stippelPijl(ctx, 600, 440, bovenarm[0] - 12, bovenarm[1] + 6, q.on('Hoe', 1, 0.6));
    vraagteken(ctx, 960, 540, q.on('Hoe', 1, 0.6), 110);
    B31_laag(ctx, q.on('weken', 1, 0.5), () => metaText(ctx, 'EEN PAAR WEKEN LATER', 960, 610, C.goud, 'center', 26));
    b31_puzzelKaart(ctx, 'RAADSEL', 'Brood en kaas', 'in jouw spieren?', q.on('raadsel', 1, 0.5), 80, 84); }
});