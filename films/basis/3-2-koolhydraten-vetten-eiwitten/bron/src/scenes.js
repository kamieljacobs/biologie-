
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
// ===== Basis biologie 3.2 Koolhydraten, vetten, eiwitten — eigen tekeningen (voorvoegsel b32_) =====
// Moleculen komen uit engine/teken_basis.js (BB3: glucoseRing, zetmeelKetting, aminozuurKetting, vetMolecuul, watermolecuul).
// Hier: keuken en ontbijt, voedingsmiddelen, planten (aardappel, graanaar, zonnebloempit), vogel, vetcel, membraan met
// kopjes en twee staarten, spier en haar, bakjes en energiemeters. Schaal per scène in storyboard.md.

const B32 = { hout: '#5A4636', houtL: '#6E5844', kleed: '#24344F', bord: '#D8DEE4', bordR: '#AEB8C8', korst: '#A8743E', kruim: '#E2C68E',
  boter: '#F0D77A', boterD: '#D9BC55', eiwit: '#EEF0EC', dooier: '#F2B53A', dop: '#E07A5F', aard: '#4A3A2C', aardL: '#5C4836',
  aardappel: '#B8894E', aardappelD: '#7E5A32', graan: '#D9B46A', pit: '#3A3A40', pitStreep: '#C9CED6', mees: '#E8D25A' };

// ---------- keuken (vooraanzicht), 1 cm = s px ----------
function b32_tafelVoor(ctx, x0, x1, yTop, s, o = {}) { // tafelblad 3 cm dik, poten 6 cm; voorkant tot de vloer
  const { a = 1, vloer = 860 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = B32.hout; ctx.fillRect(x0, yTop, x1 - x0, 3 * s);
  ctx.fillStyle = rgba(B32.houtL, 1); ctx.fillRect(x0, yTop, x1 - x0, 0.8 * s);
  ctx.fillStyle = '#4A3A2E'; ctx.fillRect(x0 + 4 * s, yTop + 3 * s, 6 * s, vloer - yTop - 3 * s); ctx.fillRect(x1 - 10 * s, yTop + 3 * s, 6 * s, vloer - yTop - 3 * s);
  ctx.fillStyle = '#4A3A2E'; ctx.fillRect(x0 + 2 * s, yTop + 3 * s, x1 - x0 - 4 * s, 8 * s);
  if (o.kleed) { ctx.fillStyle = '#3F5A78'; ctx.fillRect(x0 - 2 * s, yTop + 0.6 * s, x1 - x0 + 4 * s, 42 * s); ctx.fillStyle = '#4C6A8A'; for (let k = 0; k < (x1 - x0) / (8 * s); k++) ctx.fillRect(x0 + k * 8 * s, yTop + 0.6 * s, 4 * s, 42 * s);
    ctx.fillStyle = '#E8ECEF'; ctx.fillRect(x0 - 2 * s, yTop + 40 * s, x1 - x0 + 4 * s, 2.6 * s); }
  ctx.restore();
}
// bord in vooraanzicht (plat ovaal), boterham, ei in dopje, boterkuipje; x = midden, y = tafelblad
function b32_bordVoor(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y - 0.6 * s, 13 * s, 2.2 * s, 0, 0, 6.283); shape(ctx, B32.bord, B32.bordR, 1.5); ctx.restore(); }
function b32_boterhamVoor(ctx, x, y, s, boter = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // plak op het bord, van opzij gezien: 1,2 cm dik
  roundRect(ctx, x - 5 * s, y - 2.4 * s, 10 * s, 1.4 * s, 0.4 * s); shape(ctx, B32.kruim, B32.korst, Math.max(1.5, 0.35 * s));
  if (boter > 0) { ctx.fillStyle = B32.boter; ctx.fillRect(x - 5 * s + 1, y - 2.75 * s, 10 * s * boter - 2, 0.4 * s); }
  ctx.restore(); }
function b32_eiDopVoor(ctx, x, y, s, open = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // dopje 4 cm, ei 5,7 cm hoog, 4,4 cm breed
  ctx.beginPath(); ctx.moveTo(x - 2 * s, y); ctx.lineTo(x + 2 * s, y); ctx.lineTo(x + 1.2 * s, y - 1.2 * s); ctx.lineTo(x + 1.2 * s, y - 2 * s); ctx.quadraticCurveTo(x + 2.4 * s, y - 2.4 * s, x + 2.5 * s, y - 3.6 * s);
  ctx.lineTo(x - 2.5 * s, y - 3.6 * s); ctx.quadraticCurveTo(x - 2.4 * s, y - 2.4 * s, x - 1.2 * s, y - 2 * s); ctx.lineTo(x - 1.2 * s, y - 1.2 * s); ctx.closePath(); shape(ctx, B32.dop, lighten(B32.dop, 0.3), 1.5);
  const ey = y - 3.6 * s; // onderkant van het zichtbare ei
  ctx.save(); ctx.beginPath(); ctx.rect(x - 4 * s, ey - 7 * s, 8 * s, 7 * s); ctx.clip();
  const kap = 4.6 * s; // tot hier is het ei, daarboven het kapje dat eraf gaat
  ctx.beginPath(); ctx.ellipse(x, ey - 1.2 * s, 2.2 * s, 2.9 * s, 0, Math.PI, 0); ctx.lineTo(x + 2.2 * s, ey); ctx.lineTo(x - 2.2 * s, ey); ctx.closePath();
  if (open < 1) { ctx.save(); ctx.beginPath(); ctx.rect(x - 4 * s, ey - kap * 0.55, 8 * s, 7 * s); ctx.clip(); ctx.beginPath(); ctx.ellipse(x, ey - 1.2 * s, 2.2 * s, 2.9 * s, 0, 0, 6.283); shape(ctx, '#F2E6D0', '#C9B896', 1.2); ctx.restore(); }
  else { ctx.save(); ctx.beginPath(); ctx.rect(x - 4 * s, ey - kap * 0.55, 8 * s, 7 * s); ctx.clip(); ctx.beginPath(); ctx.ellipse(x, ey - 1.2 * s, 2.2 * s, 2.9 * s, 0, 0, 6.283); shape(ctx, '#F2E6D0', '#C9B896', 1.2); ctx.restore();
    ctx.beginPath(); ctx.ellipse(x, ey - kap * 0.55, 2.0 * s, 0.45 * s, 0, 0, 6.283); ctx.fillStyle = B32.eiwit; ctx.fill(); ctx.beginPath(); ctx.ellipse(x, ey - kap * 0.55, 0.9 * s, 0.22 * s, 0, 0, 6.283); ctx.fillStyle = B32.dooier; ctx.fill(); }
  ctx.restore();
  // kapje: zit erop (open 0), barst (0..0.5), wipt eraf (0.5..1)
  const u = clamp((open - 0.5) / 0.5, 0, 1);
  if (u < 1) { ctx.save(); ctx.globalAlpha *= 1 - u; ctx.translate(x + u * 3 * s, ey - kap * 0.55 - u * 2 * s); ctx.rotate(u * 0.9);
    ctx.beginPath(); ctx.ellipse(0, kap * 0.55 - 1.2 * s, 2.2 * s, 2.9 * s, 0, Math.PI, 0); ctx.closePath(); ctx.save(); ctx.clip(); ctx.beginPath(); ctx.rect(-4 * s, -7 * s, 8 * s, 7 * s); ctx.fillStyle = '#F2E6D0'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, kap * 0.55 - 1.2 * s, 2.2 * s, 2.9 * s, 0, Math.PI * 1.08, -0.08 * Math.PI); ctx.strokeStyle = '#C9B896'; ctx.lineWidth = 1.2; ctx.stroke();
    if (open > 0.15) { ctx.strokeStyle = '#8C7A60'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const px = -2.1 * s + k * 0.52 * s, py = (k % 2 ? -0.25 : 0.2) * s; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    ctx.restore(); }
  ctx.restore(); }
function b32_kuipjeVoor(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // boterkuipje 10 × 4 cm
  roundRect(ctx, x - 5 * s, y - 4 * s, 10 * s, 4 * s, 0.8 * s); shape(ctx, '#E8ECEF', '#AEB8C8', 1.5);
  ctx.fillStyle = B32.boter; ctx.fillRect(x - 4.4 * s, y - 4 * s - 0.6 * s, 8.8 * s, 0.8 * s); ctx.restore(); }
function b32_mes(ctx, x, y, s, hoek = 0, a = 1, boter = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); // tafelmes 21 cm; (x,y) = greep in de hand
  roundRect(ctx, -2 * s, -0.6 * s, 9 * s, 1.2 * s, 0.6 * s); shape(ctx, '#3A4458', '#6A7488', 1);
  ctx.beginPath(); ctx.moveTo(7 * s, -0.5 * s); ctx.lineTo(18 * s, -0.7 * s); ctx.quadraticCurveTo(19.5 * s, -0.2 * s, 18.5 * s, 0.6 * s); ctx.lineTo(7 * s, 0.5 * s); ctx.closePath(); shape(ctx, '#C9D2DC', '#8F9AA8', 1);
  if (boter > 0) { ctx.globalAlpha *= boter; roundRect(ctx, 14 * s, -0.9 * s, 4 * s, 0.8 * s, 0.3 * s); ctx.fillStyle = B32.boter; ctx.fill(); }
  ctx.restore(); }
function b32_lepel(ctx, x, y, s, hoek = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); // eierlepeltje 11 cm
  ctx.strokeStyle = '#C9D2DC'; ctx.lineWidth = Math.max(2, 0.5 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-1 * s, 0); ctx.lineTo(7.5 * s, 0); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(9 * s, 0, 1.8 * s, 1.1 * s, 0, 0, 6.283); shape(ctx, '#C9D2DC', '#8F9AA8', 1); ctx.restore(); }

// ---------- ontbijtbord van bovenaf, 1 cm = s px (standaard s = 20) ----------
// geeft ankers terug: brood, ei, boter (middelpunt van elk voedingsmiddel)
function b32_bordBoven(ctx, cx, cy, s = 20, o = {}) {
  const { a = 1, t = 0, hl = null, dimRest = 0 } = o;
  const ank = { brood: [cx - 3.6 * s, cy + 1.2 * s], ei: [cx + 5.6 * s, cy - 4.2 * s], boter: [cx + 19.5 * s, cy + 5.5 * s], bord: [cx, cy] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  const A = (n) => (hl && hl !== n ? 1 - 0.65 * dimRest : 1);
  // tafelblad
  roundRect(ctx, cx - 30 * s, cy - 18 * s, 60 * s, 40 * s, 2 * s); shape(ctx, '#3E3430', null);
  ctx.strokeStyle = rgba('#5A4A40', 0.6); ctx.lineWidth = 2; for (let k = 1; k < 8; k++) { ctx.beginPath(); ctx.moveTo(cx - 30 * s, cy - 18 * s + k * 5.2 * s); ctx.lineTo(cx + 30 * s, cy - 18 * s + k * 5.2 * s + Math.sin(k) * 4); ctx.stroke(); }
  // bord 26 cm
  ctx.beginPath(); ctx.arc(cx, cy, 13 * s, 0, 6.283); shape(ctx, B32.bord, B32.bordR, 2);
  ctx.beginPath(); ctx.arc(cx, cy, 9.6 * s, 0, 6.283); ctx.strokeStyle = rgba('#AEB8C8', 0.8); ctx.lineWidth = 2; ctx.stroke();
  // boterham 10 × 9,5 cm met korst en boter
  { const [bx, by] = ank.brood; ctx.save(); ctx.globalAlpha *= A('brood'); ctx.translate(bx, by); ctx.rotate(-0.12);
    ctx.beginPath(); ctx.moveTo(-5 * s, 4.7 * s); ctx.lineTo(-5 * s, -2.8 * s); ctx.bezierCurveTo(-5.4 * s, -5.6 * s, -1.5 * s, -5.4 * s, 0, -4.8 * s); ctx.bezierCurveTo(1.5 * s, -5.4 * s, 5.4 * s, -5.6 * s, 5 * s, -2.8 * s); ctx.lineTo(5 * s, 4.7 * s); ctx.closePath();
    shape(ctx, B32.korst, lighten(B32.korst, 0.2), 1.5);
    ctx.beginPath(); ctx.moveTo(-4.4 * s, 4.1 * s); ctx.lineTo(-4.4 * s, -2.6 * s); ctx.bezierCurveTo(-4.7 * s, -4.9 * s, -1.4 * s, -4.7 * s, 0, -4.2 * s); ctx.bezierCurveTo(1.4 * s, -4.7 * s, 4.7 * s, -4.9 * s, 4.4 * s, -2.6 * s); ctx.lineTo(4.4 * s, 4.1 * s); ctx.closePath();
    ctx.fillStyle = B32.kruim; ctx.fill();
    for (let k = 0; k < 26; k++) { const px = (hash(k * 3 + 1) - 0.5) * 8 * s, py = (hash(k * 3 + 2) - 0.5) * 7.4 * s; ctx.beginPath(); ctx.ellipse(px, py, (0.12 + hash(k) * 0.2) * s, 0.1 * s, hash(k * 7) * 3, 0, 6.283); ctx.fillStyle = rgba('#B8955E', 0.55); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-4 * s, 3.4 * s); ctx.bezierCurveTo(-3.8 * s, -1 * s, -3.2 * s, -3.6 * s, 0.5 * s, -3.4 * s); ctx.bezierCurveTo(3.6 * s, -3.6 * s, 3.9 * s, 0, 3.6 * s, 3.2 * s); ctx.closePath(); ctx.fillStyle = rgba(B32.boter, 0.55); ctx.fill();
    ctx.restore(); }
  // ei in dopje, open: rand dopje, eiwit (wit) en dooier
  { const [ex, ey] = ank.ei; ctx.save(); ctx.globalAlpha *= A('ei');
    ctx.beginPath(); ctx.arc(ex, ey, 2.6 * s, 0, 6.283); shape(ctx, B32.dop, lighten(B32.dop, 0.3), 2);
    ctx.beginPath(); ctx.arc(ex, ey, 2.05 * s, 0, 6.283); shape(ctx, '#F2E6D0', '#C9B896', 1.5);
    ctx.beginPath(); ctx.arc(ex, ey, 1.75 * s, 0, 6.283); ctx.fillStyle = B32.eiwit; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + 0.1 * s, ey + 0.05 * s, 0.85 * s, 0, 6.283); ctx.fillStyle = B32.dooier; ctx.fill();
    ctx.restore();
    b32_lepel(ctx, ex + 2.4 * s, ey + 3.4 * s, s, -0.5, A('ei')); }
  // boterkuipje naast het bord (10 × 7 cm) met een blok boter
  { const [kx, ky] = ank.boter; ctx.save(); ctx.globalAlpha *= A('boter');
    roundRect(ctx, kx - 5 * s, ky - 3.6 * s, 10 * s, 7.2 * s, 1.2 * s); shape(ctx, '#E8ECEF', '#AEB8C8', 2);
    roundRect(ctx, kx - 4.2 * s, ky - 2.8 * s, 8.4 * s, 5.6 * s, 0.8 * s); shape(ctx, B32.boter, B32.boterD, 1.5);
    ctx.beginPath(); ctx.moveTo(kx - 3.4 * s, ky - 1.5 * s); ctx.quadraticCurveTo(kx - 1 * s, ky - 2.2 * s, kx + 1 * s, ky - 1.2 * s); ctx.strokeStyle = rgba(B32.boterD, 0.9); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore(); }
  b32_mes(ctx, cx + 9.5 * s, cy + 14.5 * s, s * 0.9, -0.25, A('boter'));
  ctx.restore(); return ank;
}

// ---------- ingezoomde vlakken (wat je ziet als je in het voedingsmiddel duikt) ----------
function b32_kruimVlak(ctx, x, y, R, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // broodkruim met luchtgaatjes en zetmeelkorrels
  ctx.fillStyle = B32.kruim; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
  for (let k = 0; k < 40; k++) { const px = x + (hash(k * 5 + 1) - 0.5) * 2 * R, py = y + (hash(k * 5 + 2) - 0.5) * 2 * R, r = R * (0.03 + hash(k * 5 + 3) * 0.07);
    ctx.beginPath(); ctx.ellipse(px, py, r * 1.3, r, hash(k) * 3, 0, 6.283); ctx.fillStyle = rgba('#9C7A48', 0.55); ctx.fill(); }
  ctx.restore(); }
function b32_zetmeelKorrel(ctx, x, y, r, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); // korrel met groeiringen
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.78, 0, 0, 6.283); shape(ctx, rgba(B32.kruim, 0.9), lighten(B32.glucose || '#C9A35C', 0.2), 1.5);
  ctx.strokeStyle = rgba('#A8843E', 0.6); ctx.lineWidth = 1.2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-r * 0.25 * (k / 4), -r * 0.1, r * (1 - k * 0.22), r * 0.78 * (1 - k * 0.22), 0, 0, 6.283); ctx.stroke(); }
  ctx.restore(); }
function b32_moleculeVlak(ctx, x, y, R) { ctx.save(); ctx.fillStyle = C.bgSchema; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); ctx.restore(); }

// ---------- membraan met fosfolipiden: gele kopjes met twee staarten, gebogen ----------
// cx,cy = middelpunt van de cel (cirkel), R = straal van de membraanmidden-lijn, a0..a1 = hoekbereik
function b32_membraanVet(ctx, cx, cy, R, a0, a1, kop = 9, o = {}) {
  const { a = 1, hl = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const L = kop * 2.1, n = Math.floor((a1 - a0) * R / (kop * 2.15));
  for (const laag of [-1, 1]) for (let i = 0; i <= n; i++) {
    const an = a0 + (a1 - a0) * i / n, ux = Math.cos(an), uy = Math.sin(an), rk = R + laag * (L + kop * 0.9);
    const hx = cx + ux * rk, hy = cy + uy * rk;
    ctx.strokeStyle = BB3.vet; ctx.lineWidth = Math.max(1.5, kop * 0.28); ctx.lineCap = 'round';
    for (const d of [-0.32, 0.32]) { const px = -uy * d * kop, py = ux * d * kop; ctx.beginPath(); ctx.moveTo(hx + px, hy + py);
      for (let j = 1; j <= 4; j++) { const rr = rk - laag * (kop * 0.6 + L * j / 4); ctx.lineTo(cx + ux * rr + px + (j % 2 ? 1 : -1) * -uy * kop * 0.15, cy + uy * rr + py + (j % 2 ? 1 : -1) * ux * kop * 0.15); } ctx.stroke(); }
    ctx.beginPath(); ctx.arc(hx, hy, kop * 0.62, 0, 6.283); shape(ctx, hl > 0 ? lighten(BB3.vet, 0.15 * hl) : BB3.vet, lighten(BB3.vet, 0.35), 1);
  }
  ctx.restore(); }

// ---------- vetcellen (vetweefsel): ronde cellen met één grote gele druppel, kern opzij ----------
function b32_vetcellen(ctx, x, y, R, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const cel = 0.42 * R; const pts = [];
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const px = x + i * cel * 1.02 + (j % 2 ? cel * 0.5 : 0) + (hash(i * 7 + j * 3) - 0.5) * cel * 0.15, py = y + j * cel * 0.88 + (hash(i * 5 + j * 11) - 0.5) * cel * 0.15; pts.push([px, py, cel * (0.5 + hash(i * 3 + j) * 0.06)]); }
  for (const [px, py, r] of pts) { blob(ctx, px, py, r, r * 0.95, 0.05, px + py, t * 0.2); shape(ctx, rgba('#2A3448', 0.95), C.er, 1.5);
    ctx.save(); blob(ctx, px, py, r - 5, r * 0.95 - 5, 0.05, px + py, t * 0.2); ctx.clip();
    ctx.beginPath(); ctx.arc(px - r * 0.06, py + r * 0.04, r * 0.8, 0, 6.283); shape(ctx, rgba(BB3.vet, 0.75), BB3.vet, 1.5);
    ctx.beginPath(); ctx.ellipse(px + r * 0.72, py - r * 0.42, r * 0.12, r * 0.2, 0.6, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.restore(); }
  ctx.restore(); }

// ---------- planten en zaden (Macro-voorwerpen), 1 cm = s px ----------
function b32_aardappel(ctx, x, y, s, a = 1, o = {}) { if (a <= 0.01) return; const { door = 0 } = o; ctx.save(); ctx.globalAlpha *= a; // knol 8 × 5,5 cm
  ctx.beginPath(); for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283, r = 1 + 0.05 * Math.sin(an * 3 + 1) + 0.03 * Math.sin(an * 5); const px = x + Math.cos(an) * 4 * s * r, py = y + Math.sin(an) * 2.75 * s * r; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath();
  shape(ctx, B32.aardappel, B32.aardappelD, 2);
  [[-2, -0.8], [1.2, -1.2], [2.4, 0.9], [-0.6, 1.1]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, 0.22 * s, 0.13 * s, 0.4, 0, 6.283); ctx.fillStyle = B32.aardappelD; ctx.fill(); });
  if (door > 0) { ctx.save(); ctx.globalAlpha *= door; ctx.beginPath(); ctx.ellipse(x, y, 3.6 * s, 2.4 * s, 0, 0, 6.283); ctx.fillStyle = '#EFE0B0'; ctx.fill(); ctx.restore(); }
  ctx.restore(); }
function b32_graanaar(ctx, x, y, s, a = 1, hoek = -0.15) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); // aar 8 cm + stengel; (x,y) = onderkant stengel
  ctx.strokeStyle = '#B8963E'; ctx.lineWidth = Math.max(2, 0.18 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -6 * s); ctx.stroke();
  for (let k = 0; k < 9; k++) for (const sd of [-1, 1]) { const py = -6.4 * s - k * 0.85 * s; ctx.save(); ctx.translate(sd * 0.42 * s, py); ctx.rotate(sd * 0.38);
    ctx.beginPath(); ctx.ellipse(0, 0, 0.42 * s, 0.68 * s, 0, 0, 6.283); shape(ctx, B32.graan, '#A8843E', 1.2);
    ctx.strokeStyle = rgba('#E8D29A', 0.8); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -0.6 * s); ctx.lineTo(sd * 0.6 * s, -2.2 * s); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function b32_zonnebloempit(ctx, x, y, s, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); // pit 1,6 × 0,8 cm, druppelvorm, gestreept
  const L = 1.6 * s, B = 0.8 * s;
  const pad = () => { ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L / 2, -B * 0.55, L * 0.2, -B * 0.7, L / 2, -B * 0.12); ctx.quadraticCurveTo(L * 0.56, 0, L / 2, B * 0.12); ctx.bezierCurveTo(L * 0.2, B * 0.7, -L / 2, B * 0.55, -L / 2, 0); ctx.closePath(); };
  pad(); shape(ctx, B32.pit, '#5A5A64', 1.2);
  ctx.save(); pad(); ctx.clip(); ctx.strokeStyle = B32.pitStreep; ctx.lineWidth = Math.max(1, 0.07 * s);
  for (const dy of [-0.26, -0.09, 0.09, 0.26]) { ctx.beginPath(); ctx.moveTo(-L * 0.45, dy * B * 0.6); ctx.quadraticCurveTo(0, dy * B * 1.6, L * 0.5, dy * B * 0.2); ctx.stroke(); } ctx.restore();
  ctx.restore(); }
// koolmees, zijaanzicht (± 14 cm snavel–staart), 1 cm = s px; (x,y) = voeten op de grond; kijk = 1 naar rechts; pik 0..1 = kop omlaag
function b32_mees(ctx, x, y, s, o = {}) { const { a = 1, kijk = 1, pik = 0, t = 0, pitInSnavel = false } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  // poten (± 2 cm), loopbeen + tenen
  ctx.strokeStyle = '#6E7A8C'; ctx.lineWidth = Math.max(1.5, 0.18 * s); ctx.lineCap = 'round';
  for (const dx of [-0.4, 0.5]) { ctx.beginPath(); ctx.moveTo(dx * s, -2.2 * s); ctx.lineTo(dx * s + 0.1 * s, 0); ctx.moveTo(dx * s - 0.5 * s, 0); ctx.lineTo(dx * s + 0.8 * s, 0); ctx.stroke(); }
  // staart
  ctx.beginPath(); ctx.moveTo(-3 * s, -4.2 * s); ctx.lineTo(-7.2 * s, -2.6 * s); ctx.lineTo(-7 * s, -1.8 * s); ctx.lineTo(-2.6 * s, -3.2 * s); ctx.closePath(); shape(ctx, '#4E5E70', null);
  // lijf: groene rug, gele buik met zwarte bef
  ctx.beginPath(); ctx.ellipse(0, -4 * s, 3.6 * s, 2.3 * s, -0.2, 0, 6.283); ctx.fillStyle = '#6E8A5A'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -4 * s, 3.6 * s, 2.3 * s, -0.2, 0, 6.283); ctx.clip(); ctx.beginPath(); ctx.ellipse(0.8 * s, -2.6 * s, 3.4 * s, 1.9 * s, -0.25, 0, 6.283); ctx.fillStyle = B32.mees; ctx.fill();
  ctx.fillStyle = '#1E2228'; ctx.beginPath(); ctx.moveTo(2.4 * s, -5.8 * s); ctx.quadraticCurveTo(1.6 * s, -3.4 * s, 1.2 * s, -1.8 * s); ctx.lineTo(1.9 * s, -1.8 * s); ctx.quadraticCurveTo(2.6 * s, -3.6 * s, 3.4 * s, -5.4 * s); ctx.closePath(); ctx.fill(); ctx.restore();
  // vleugel (blauwgrijs met witte streep)
  ctx.beginPath(); ctx.moveTo(1.6 * s, -5.2 * s); ctx.quadraticCurveTo(-1.6 * s, -6.2 * s, -4.2 * s, -3.6 * s); ctx.quadraticCurveTo(-1.2 * s, -2.8 * s, 1.4 * s, -3.6 * s); ctx.closePath(); shape(ctx, '#5C7088', null);
  ctx.strokeStyle = '#E6ECF4'; ctx.lineWidth = Math.max(1, 0.16 * s); ctx.beginPath(); ctx.moveTo(0.6 * s, -4.5 * s); ctx.lineTo(-2 * s, -4.1 * s); ctx.stroke();
  // kop (draait omlaag bij pikken)
  ctx.save(); ctx.translate(2.6 * s, -5.6 * s); ctx.rotate(pik * 0.9);
  ctx.beginPath(); ctx.arc(0.6 * s, -0.4 * s, 1.55 * s, 0, 6.283); ctx.fillStyle = '#1E2228'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.75 * s, 0, 0.95 * s, 0.62 * s, 0, 0, 6.283); ctx.fillStyle = '#F2F2EE'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(1.9 * s, -0.5 * s); ctx.lineTo(3 * s, -0.25 * s); ctx.lineTo(1.9 * s, 0.05 * s); ctx.closePath(); ctx.fillStyle = '#2A2E36'; ctx.fill();
  ctx.beginPath(); ctx.arc(1.15 * s, -0.75 * s, 0.22 * s, 0, 6.283); ctx.fillStyle = '#0A0C10'; ctx.fill(); ctx.beginPath(); ctx.arc(1.2 * s, -0.82 * s, 0.07 * s, 0, 6.283); ctx.fillStyle = '#F2F2EE'; ctx.fill();
  if (pitInSnavel) b32_zonnebloempit(ctx, 3.1 * s, -0.2 * s, s, 1, 0.2);
  ctx.restore();
  ctx.restore(); }
// grond in doorsnede met graspolletjes bovenop
function b32_grond(ctx, x0, x1, yTop, yBot, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = B32.aard; ctx.fillRect(x0, yTop, x1 - x0, yBot - yTop); ctx.fillStyle = B32.aardL; ctx.fillRect(x0, yTop, x1 - x0, 10);
  for (let k = 0; k < 30; k++) { const px = x0 + hash(k * 3) * (x1 - x0), py = yTop + 30 + hash(k * 3 + 1) * (yBot - yTop - 40); ctx.beginPath(); ctx.arc(px, py, 2 + hash(k) * 4, 0, 6.283); ctx.fillStyle = rgba('#6A5440', 0.7); ctx.fill(); }
  ctx.strokeStyle = '#5FA86E'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const px = x0 + 20 + k * (x1 - x0 - 40) / 13; for (const d of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(px + d * 0.5, yTop); ctx.lineTo(px + d, yTop - 12 - hash(k + d) * 10); ctx.stroke(); } }
  ctx.restore(); }

// ---------- voedingsmiddelen als iconen (Schema: eenvoudige vorm met lichte rand) ----------
function b32_icoon(ctx, soort, x, y, r = 44, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  roundRect(ctx, -r * 1.2, -r * 1.2, r * 2.4, r * 2.4, r * 0.35); shape(ctx, rgba(C.fill, 0.9), C.line, 1.5);
  const st = (f, s2) => shape(ctx, f, s2 || lighten(f.startsWith('#') ? f : '#888888', 0.3), 1.5);
  if (soort === 'vlees') { ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.2); ctx.bezierCurveTo(-r * 0.7, -r * 0.8, r * 0.6, -r * 0.8, r * 0.85, -r * 0.1); ctx.bezierCurveTo(r * 0.9, r * 0.6, -r * 0.2, r * 0.75, -r * 0.8, -r * 0.2); ctx.closePath(); st('#B5524A');
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.3); ctx.bezierCurveTo(-r * 0.4, -r * 0.65, r * 0.5, -r * 0.6, r * 0.7, -r * 0.1); ctx.strokeStyle = '#EAD7C0'; ctx.lineWidth = r * 0.1; ctx.stroke(); }
  if (soort === 'vis') { ctx.beginPath(); ctx.ellipse(-r * 0.1, 0, r * 0.7, r * 0.34, 0, 0, 6.283); st('#8FA6BE'); ctx.beginPath(); ctx.moveTo(r * 0.55, 0); ctx.lineTo(r * 0.95, -r * 0.35); ctx.lineTo(r * 0.95, r * 0.35); ctx.closePath(); st('#8FA6BE');
    ctx.beginPath(); ctx.arc(-r * 0.5, -r * 0.06, r * 0.07, 0, 6.283); ctx.fillStyle = '#1A2740'; ctx.fill(); }
  if (soort === 'bonen') { [[-0.35, 0.15, 0.5], [0.3, 0.2, -0.4], [0, -0.3, 0.2], [-0.2, 0.55, 1.2]].forEach(([dx, dy, rt]) => { ctx.save(); ctx.translate(dx * r, dy * r); ctx.rotate(rt); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.32, r * 0.2, 0, 0, 6.283); st('#9A4A3A'); ctx.restore(); }); }
  if (soort === 'olie') { roundRect(ctx, -r * 0.32, -r * 0.4, r * 0.64, r * 1.25, r * 0.12); st('#E8C65A'); roundRect(ctx, -r * 0.13, -r * 0.85, r * 0.26, r * 0.5, r * 0.06); st('#C9D2DC'); }
  if (soort === 'noten') { [[-0.3, 0.1], [0.3, 0.15], [0, -0.35]].forEach(([dx, dy], i) => { ctx.beginPath(); ctx.ellipse(dx * r, dy * r, r * 0.36, r * 0.28, i, 0, 6.283); st('#B08A5C'); ctx.strokeStyle = '#8C6A40'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(dx * r - r * 0.2, dy * r); ctx.lineTo(dx * r + r * 0.2, dy * r); ctx.stroke(); }); }
  if (soort === 'pasta') { ctx.strokeStyle = '#E8CC7A'; ctx.lineWidth = r * 0.14; ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 0.5 + k * r * 0.33); ctx.bezierCurveTo(-r * 0.2, -r * 0.8 + k * r * 0.33, r * 0.2, -r * 0.2 + k * r * 0.33, r * 0.75, -r * 0.5 + k * r * 0.33); ctx.stroke(); } }
  if (soort === 'brood') { ctx.beginPath(); ctx.moveTo(-r * 0.65, r * 0.6); ctx.lineTo(-r * 0.65, -r * 0.2); ctx.bezierCurveTo(-r * 0.75, -r * 0.8, r * 0.75, -r * 0.8, r * 0.65, -r * 0.2); ctx.lineTo(r * 0.65, r * 0.6); ctx.closePath(); st(B32.korst); ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.48); ctx.lineTo(-r * 0.5, -r * 0.15); ctx.bezierCurveTo(-r * 0.6, -r * 0.62, r * 0.6, -r * 0.62, r * 0.5, -r * 0.15); ctx.lineTo(r * 0.5, r * 0.48); ctx.closePath(); ctx.fillStyle = B32.kruim; ctx.fill(); }
  if (soort === 'aardappel') { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.48, -0.2, 0, 6.283); st(B32.aardappel, B32.aardappelD); }
  if (soort === 'boter') { roundRect(ctx, -r * 0.7, -r * 0.35, r * 1.4, r * 0.75, r * 0.1); st(B32.boter, B32.boterD); }
  if (soort === 'ei') { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, r * 0.6, 0, 0, 6.283); st('#F2E6D0', '#C9B896'); }
  ctx.restore(); }

// ---------- bakje met 1 gram stof (zijaanzicht) en energiemeter ----------
function b32_bakje(ctx, x, y, soort, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // weegschaaltje met schaaltje; (x,y) = onderkant
  roundRect(ctx, x - 110, y - 46, 220, 46, 10); shape(ctx, '#3A4A66', C.line, 1.5);
  roundRect(ctx, x - 50, y - 36, 100, 26, 5); shape(ctx, '#121A26', '#5A6A86', 1); text(ctx, '1,0 g', x, y - 15, fMeta(22), C.groen, 'center');
  ctx.beginPath(); ctx.moveTo(x - 90, y - 60); ctx.quadraticCurveTo(x, y - 40, x + 90, y - 60); ctx.lineTo(x + 80, y - 50); ctx.quadraticCurveTo(x, y - 36, x - 80, y - 50); ctx.closePath(); shape(ctx, '#E8ECEF', '#AEB8C8', 1.5);
  if (soort === 'suiker') { ctx.beginPath(); ctx.moveTo(x - 20, y - 54); ctx.quadraticCurveTo(x - 4, y - 76, x + 2, y - 74); ctx.quadraticCurveTo(x + 10, y - 72, x + 20, y - 54); ctx.closePath(); shape(ctx, '#F4F6F8', '#C9D2DC', 1);
    for (let k = 0; k < 9; k++) { const px = x - 12 + hash(k * 3) * 24, py = y - 58 - hash(k * 3 + 1) * 12; ctx.fillStyle = '#AEB8C8'; ctx.fillRect(px, py, 2.5, 2.5); } }
  if (soort === 'vet') { roundRect(ctx, x - 24, y - 84, 48, 32, 5); shape(ctx, B32.boter, B32.boterD, 1.5); }
  if (soort === 'eiwit') { ctx.beginPath(); ctx.moveTo(x - 22, y - 54); ctx.bezierCurveTo(x - 26, y - 70, x - 8, y - 80, x + 6, y - 76); ctx.bezierCurveTo(x + 22, y - 74, x + 26, y - 62, x + 20, y - 54); ctx.closePath(); shape(ctx, '#FAFAF6', '#B8C2D0', 1.5);
    ctx.beginPath(); ctx.ellipse(x - 4, y - 70, 7, 3, -0.3, 0, 6.283); ctx.fillStyle = '#FFFFFF'; ctx.fill(); }
  ctx.restore(); }
function b32_meter(ctx, x, yBot, w, hMax, frac, a = 1, glow = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // staande energiemeter (koraal)
  roundRect(ctx, x - w / 2, yBot - hMax, w, hMax, 10); shape(ctx, '#202C44', C.line, 1.5);
  const h = hMax * clamp(frac, 0, 1); if (h > 2) { roundRect(ctx, x - w / 2 + 4, yBot - h + 4 - 4, w - 8, h - 4, 7); shape(ctx, rgba(C.koraal, 0.85), C.koraal, 1.5); }
  if (glow > 0) { roundRect(ctx, x - w / 2 - 6, yBot - hMax - 6, w + 12, hMax + 12, 14); ctx.strokeStyle = rgba(C.goud, glow); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore(); }
function b32_bliksem(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); // energie-icoon
  ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(-10, 3); ctx.lineTo(-1, 3); ctx.lineTo(-5, 20); ctx.lineTo(10, -4); ctx.lineTo(1, -4); ctx.closePath(); ctx.fillStyle = C.koraal; ctx.fill(); ctx.restore(); }

// ---------- spiervezel en haar (in zoomcirkels) ----------
function b32_spierVezels(ctx, x, y, R, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // lange vezels met dwarsstrepen (sarcomeren)
  for (let k = -3; k <= 3; k++) { const yy = y + k * R * 0.27; roundRect(ctx, x - R * 1.1, yy - R * 0.11, R * 2.2, R * 0.22, R * 0.1); shape(ctx, rgba('#B5524A', 0.85), '#D0786E', 1.2);
    ctx.strokeStyle = rgba('#F0B8A6', 0.55); ctx.lineWidth = 2; for (let j = -12; j <= 12; j++) { const xx = x + j * R * 0.09 + (k % 2) * 4; ctx.beginPath(); ctx.moveTo(xx, yy - R * 0.09); ctx.lineTo(xx, yy + R * 0.09); ctx.stroke(); } }
  ctx.restore(); }
function b32_haren(ctx, x, y, R, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // een paar haren met schubjes
  for (let k = -1; k <= 1; k++) { const yy = y + k * R * 0.5; ctx.save(); ctx.translate(x, yy); ctx.rotate(-0.25 + k * 0.08);
    roundRect(ctx, -R * 1.2, -R * 0.12, R * 2.4, R * 0.24, R * 0.12); shape(ctx, '#4A3020', '#6A4A34', 1.5);
    ctx.strokeStyle = rgba('#8C6A50', 0.8); ctx.lineWidth = 1.5; for (let j = -10; j <= 10; j++) { ctx.beginPath(); ctx.moveTo(j * R * 0.11, -R * 0.12); ctx.quadraticCurveTo(j * R * 0.11 + R * 0.05, 0, j * R * 0.11, R * 0.12); ctx.stroke(); } ctx.restore(); }
  ctx.restore(); }
// vezeleiwit (zoals keratine): drie gevouwen kralenketens naast elkaar, gedraaid tot een draad
function b32_eiwitDraad(ctx, x, y, L, r = 9, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  for (let s = 0; s < 3; s++) { const n = Math.floor(L / (r * 1.9)); for (let i = 0; i < n; i++) { const u = i / n, px = x - L / 2 + u * L, py = y + Math.sin(u * 14 + s * 2.1 + t * 0.4) * r * 1.6;
      ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.fillStyle = BB3.aa[(i * 7 + s * 3) % 4]; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1; ctx.stroke(); } }
  ctx.restore(); }

// ---------- gewone kaartjes ----------
function b32_kaart(ctx, x, y, w, h, a = 1, rand = C.goud) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - h / 2, w, h, 16); shape(ctx, rgba(C.bgSchema, 0.95), rand, 2); ctx.restore(); }
function b32_antw(ctx, s, a = 1) { regel(ctx, s, 80, 110, a, C.groen, 36, 'left', 700); }

// ---------- eiwit dat zich echt tot een kluwen vouwt (verbetervoorstel voor aminozuurKetting in teken_basis.js) ----------
// Zelfde kralen en kleuren als aminozuurKetting (BB3.aa), maar gecentreerd op (cx, cy) en de gevouwen vorm is een compacte
// kluwen (onregelmatige spiraal met lussen) in plaats van een ring. vouw 0 = rechte keten langs x, 1 = kluwen. Geeft de kraalposities.
function b32_eiwit(ctx, cx, cy, n = 16, r = 11, o = {}) {
  const { a = 1, vouw = 0, t = 0, glowIdx = -1, seed = 3, upto = n, rot = 0, hl = 0 } = o; if (a <= 0.01) return [];
  const stap = r * 2.6, g = stap * 1.25, doel = []; let th = Math.PI * 0.9;
  for (let i = 0; i < n; i++) { const rr = Math.max(stap * 0.55, g * th / (2 * Math.PI)) * (1 + 0.16 * Math.sin(2 * th + seed) + 0.08 * Math.sin(5 * th + seed * 2));
    const an = th + rot + seed; doel.push([cx + Math.cos(an) * rr + (hash(i * 13 + seed) - 0.5) * stap * 0.15, cy + Math.sin(an) * rr * 0.92 + (hash(i * 17 + seed) - 0.5) * stap * 0.15]);
    th += stap / Math.max(rr, stap * 0.8) * 1.02; }
  // het zwaartepunt van de kluwen op (cx, cy)
  const mx = doel.reduce((s, p) => s + p[0], 0) / n, my = doel.reduce((s, p) => s + p[1], 0) / n; doel.forEach(p => { p[0] += cx - mx; p[1] += cy - my; });
  const v = ease(vouw), pos = [];
  for (let i = 0; i < n; i++) { const sx = cx + (i - (n - 1) / 2) * stap, sy = cy; const bocht = Math.sin(Math.PI * v) * Math.sin(i * 0.9 + seed) * stap * 0.6;
    pos.push([sx + (doel[i][0] - sx) * v + Math.sin(t * 1.3 + i) * 0.6, sy + (doel[i][1] - sy) * v + bocht + Math.cos(t * 1.1 + i) * 0.6]); }
  ctx.save(); ctx.globalAlpha *= a;
  const pad = () => { ctx.beginPath(); for (let i = 0; i < Math.min(upto, n); i++) i ? ctx.lineTo(pos[i][0], pos[i][1]) : ctx.moveTo(pos[i][0], pos[i][1]); };
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (hl > 0) { pad(); ctx.strokeStyle = rgba(C.goud, 0.45 * hl); ctx.lineWidth = r * 1.5; ctx.stroke(); }
  pad(); ctx.strokeStyle = '#DCE3EC'; ctx.lineWidth = Math.max(2, r * 0.38); ctx.stroke();
  for (let i = 0; i < Math.min(upto, n); i++) { const [px, py] = pos[i], kl = BB3.aa[(i * 7 + seed) % 4];
    if (i === glowIdx) { ctx.beginPath(); ctx.arc(px, py, r * 1.7, 0, 6.283); ctx.fillStyle = rgba(C.goud, 0.28); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.restore(); return pos;
}

function b32_vetdruppel(ctx, x, y, R, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // gele vetdruppel (voorraad) met klein bliksempje
  ctx.beginPath(); ctx.moveTo(x, y - R * 1.45); ctx.bezierCurveTo(x + R * 0.5, y - R * 0.7, x + R, y - R * 0.2, x + R, y + R * 0.3); ctx.arc(x, y + R * 0.3, R, 0, Math.PI); ctx.bezierCurveTo(x - R, y - R * 0.2, x - R * 0.5, y - R * 0.7, x, y - R * 1.45); ctx.closePath();
  shape(ctx, rgba(BB3.vet, 0.8), BB3.vet, 3); ctx.beginPath(); ctx.ellipse(x - R * 0.4, y - R * 0.1, R * 0.12, R * 0.28, 0.4, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.5); ctx.fill();
  b32_bliksem(ctx, x + R * 0.1, y + R * 0.4, R / 45); ctx.restore(); }
// Basis biologie 3.2 Koolhydraten, vetten, eiwitten — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema (navy) voor keuken, bord, moleculen en vergelijkingen; Micro alleen binnen zoomcirkels (cel, vetcellen, membraan, spier, haar).
// Cast: de leerling = Noor (standaard-outfit; 'basis' bestaat niet in het castboek), zonder naam.
// Moleculen (zetmeelKetting, aminozuurKetting, vetMolecuul, glucoseRing, watermolecuul) uit engine/teken_basis.js (BB3).
// Schaal: keuken 1 cm = 5 px; bord van bovenaf 1 cm = 20 px; moleculen alleen in de kijkcirkel met 'NIET OP SCHAAL'.

const B32_B = { x: 960, y: 430, s: 20 };                 // ontbijtbord van bovenaf
const B32_K = { x: 960, y: 430, r: 320 };                // kijkcirkel voor moleculen
const B32_bordAnk = () => b32_bordBoven({ save() {}, restore() {} }, B32_B.x, B32_B.y, B32_B.s, { a: 0 });
function B32_bakjeG(ctx, x, y, soort, a) { ctx.save(); ctx.translate(x, y); ctx.scale(1.6, 1.6); b32_bakje(ctx, 0, 0, soort, a); ctx.restore(); }
function B32_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// camera: duik naar punt f; Z 0..1 → schaal 1..kmax, het punt schuift naar het midden
function B32_duik(ctx, f, Z, kmax, draw) { const k = Math.exp(Math.log(kmax) * Z); ctx.save(); ctx.translate(lerp(f[0], B32_K.x, Z), lerp(f[1], B32_K.y, Z)); ctx.scale(k, k); ctx.translate(-f[0], -f[1]); draw(); ctx.restore(); return k; }
// kijkcirkel met moleculen (eigen vlak, goud omrand), achtergrond gedimd
function B32_cirkel(ctx, A, fn) { if (A <= 0.01) return; const { x, y, r } = B32_K, rr = r * (0.15 + 0.85 * ease(A));
  ctx.save(); ctx.fillStyle = rgba(C.bgSchema, 0.6 * A); ctx.fillRect(0, 0, W, H); ctx.globalAlpha *= clamp(A * 2, 0, 1);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.fillStyle = '#16213A'; ctx.fill(); ctx.clip(); fn(); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
// schaalbalk links onder (Part C8): echte lengte van 160 px bij zoom k; boven 0,5 → 'NIET OP SCHAAL'
function B32_schaal(ctx, k, cA, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  if (cA > 0.05) { metaText(ctx, 'NIET OP SCHAAL · MOLECULEN', 60, 860, C.goud, 'left', 28); ctx.restore(); return; }
  const cm = 160 / (B32_B.s * k), lab = cm >= 1 ? `${Math.round(cm)} CM` : `${Math.max(1, Math.round(cm * 10))} MM`;
  ctx.strokeStyle = C.text2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 820); ctx.lineTo(220, 820); ctx.moveTo(60, 810); ctx.lineTo(60, 830); ctx.moveTo(220, 810); ctx.lineTo(220, 830); ctx.stroke();
  metaText(ctx, lab, 240, 832, C.text2, 'left', 28); ctx.restore(); }
// kaartjes boven brood, ei en boter: '?' of de naam
const B32_KAART = { brood: [820, 250, 'zetmeel', BB3.glucose], ei: [1110, 205, 'eiwit', '#B49AD9'], boter: [1350, 385, 'vet', BB3.vet] };
function B32_kaartjes(ctx, a, ing = {}) { if (a <= 0.01) return;
  for (const k of ['brood', 'ei', 'boter']) { const [x, y, naam, kl] = B32_KAART[k], f = ing[k] || 0; b32_kaart(ctx, x, y, 190, 86, a, f > 0.5 ? kl : C.goud);
    B32_laag(ctx, a * (1 - f), () => text(ctx, '?', x, y + 22, fTitel(64), C.goud, 'center'));
    B32_laag(ctx, a * f, () => text(ctx, naam, x, y + 13, fTekst(40, 700), C.text, 'center')); } }
// het bord, met dimmen van de andere voedingsmiddelen
function B32_bord(ctx, t, hl = null, dim = 0) { return b32_bordBoven(ctx, B32_B.x, B32_B.y, B32_B.s, { t, hl, dimRest: dim }); }

// ---- moleculen in de kijkcirkel ----
function B32_zetmeel(ctx, t, o = {}) { const { a = 1, glowIdx = -1, scroll = 0, golfA = 0, n = 26 } = o; const r = 22, stap = r * 2.5;
  const x0 = B32_K.x - 6 * stap - scroll; const pos = zetmeelKetting(ctx, x0, B32_K.y + 20, n, r, { a, t, glowIdx, golf: 0.5 });
  if (golfA > 0) pos.forEach((p, i) => { const g = Math.max(0, Math.sin(golfA * 9 - i * 0.6)); if (g > 0.05 && i !== glowIdx) glucoseRing(ctx, p[0], p[1], r, { a: a * g, rot: i * 0.25, glow: g }); });
  return pos; }
function B32_eiwitKeten(ctx, t, o = {}) { const { a = 1, vouw = 0, n = 22, r = 13, glowIdx = -1, seed = 3 } = o; return b32_eiwit(ctx, B32_K.x, B32_K.y + 10, n, r, { a, vouw, t, glowIdx, seed }); }
function B32_vetVeld(ctx, t, o = {}) { const { a = 1, glowIdx = -1 } = o; let i = 0;
  for (let rij = 0; rij < 5; rij++) for (let kol = 0; kol < 2; kol++) { const flip = kol === 1, x = B32_K.x + (flip ? 175 : -175), y = B32_K.y - 220 + rij * 105 + (kol ? 30 : 0) + Math.sin(t * 0.8 + i) * 2;
    vetMolecuul(ctx, x, y, 0.95, { a, hoek: flip ? Math.PI : 0, glow: i === glowIdx ? 1 : 0 }); i++; } }
function B32_eiwitWater(ctx, t, o = {}) { const { a = 1, hlW = 0, hlE = 0 } = o; // wit van een ei: vooral water, een paar eiwitkluwens
  for (let i = 0; i < 70; i++) { const px = B32_K.x + (hash(i * 7 + 1) - 0.5) * 640, py = B32_K.y + (hash(i * 7 + 2) - 0.5) * 640, w = wander(i, t, 5, 0.5);
    if ([[840, 310], [1090, 440], [860, 590]].some(([kx, ky]) => Math.hypot(px - kx, py - ky) < 110) || (Math.abs(px - 1000) < 130 && Math.abs(py - 648) < 45)) continue;
    watermolecuul(ctx, px + w.x, py + w.y, 0.75, hash(i) * 360, { a, glow: hlW }); }
  [[840, 310, 2], [1090, 440, 5], [860, 590, 8]].forEach(([kx, ky, sd], j) => b32_eiwit(ctx, kx, ky, 14, 10, { a, vouw: 1, t, seed: sd, hl: hlE })); }

Object.assign(SCENES, {
  title(ctx, t) { // drie moleculen, niet op schaal
    zetmeelKetting(ctx, 1320, 500, 8, 20, { t, golf: 0.5 });
    b32_eiwit(ctx, 1700, 680, 14, 14, { vouw: 0.5 + 0.5 * Math.sin(t * 0.5), t });
    vetMolecuul(ctx, 1300, 700, 1.1, {}); metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.text2, 'right', 28); },

  // ---------- Cold open: ontbijt (keuken, 1 cm = 5 px; Noor 165 cm = 825 px) ----------
  s01(ctx, t, q) { bg(ctx, 'schema');
    const s = 5, vloer = 860, yT = vloer - 75 * s, nx = 820, bx = 960, ex = 1150;
    const tSm = q.at('smeert'), tTik = q.at('tikt'), tSp = q.at('spieren'), tZo = q.at('Zoom');
    const Z1 = ramp(t, tZo, 0.7), Zc = t >= tZo + 0.7 ? 1 : 0, Z = ramp(t, tZo + 0.7, 0.5); // inzoomen op het bord, dan een knip naar het bord van bovenaf (geen halfdoorzichtige persoon)
    const opEi = clamp((t - tTik + 0.2) / 0.6, 0, 1), boter = clamp((t - tSm) / 1.8, 0, 1);
    let hand; if (opEi < 1) { const sx = bx + Math.sin((t - tSm) * 7) * 16 * (boter > 0 && boter < 1 ? 1 : 0); hand = { x: lerp(sx, ex - 14, ease(opEi)), y: yT - 18 - 10 * Math.sin(Math.PI * opEi) }; }
    else { const tap = Math.max(0, Math.sin((t - tTik - 0.4) * 12)) * (t < tTik + 1.6 ? 1 : 0); hand = { x: ex - 14, y: yT - 34 - 10 * tap }; }
    const open = clamp((t - tTik - 0.5) / 1.4, 0, 1);
    if (!Zc) B32_laag(ctx, 1, () => { ctx.save(); const k = 1.25 + Z1 * 1.6; ctx.translate(bx, yT - 40); ctx.scale(k, k); ctx.translate(-bx, -yT);
      const r = persoon(ctx, 'noor', nx, vloer, 165 * s, { pose: 'zit', tafel: yT, handOpHand: hand, t, uit: t > tSp ? 'blij' : 'neutraal', stoel: true });
      b32_tafelVoor(ctx, 520, 1400, yT, s, { kleed: true });
      b32_bordVoor(ctx, bx, yT, s); b32_boterhamVoor(ctx, bx, yT, s, boter); b32_eiDopVoor(ctx, ex, yT, s, open); b32_kuipjeVoor(ctx, 700, yT, s);
      if (r.handR) { if (opEi < 0.5) b32_mes(ctx, r.handR.x, r.handR.y, s, 0.2, 1, 1 - boter); else b32_lepel(ctx, r.handR.x, r.handR.y, s, -0.5); }
      else b32_mes(ctx, bx + 60, yT - 4, s, 0, 1);
      // spieren en haar lichten op (goud), alleen in het vooraanzicht
      const Sp = q.on('spieren', 1, 0.4) * (1 - q.on('Zoom', 1, 0.3)), Ha = q.on('haar', 1, 0.4) * (1 - q.on('Zoom', 1, 0.3));
      if (r.hoofd) { const hd = r.hoofd;
        B32_laag(ctx, Sp, () => { const sh = [nx + 90, yT - 45], hd2 = r.handR || { x: ex - 14, y: yT - 34 }, mx = sh[0] + 0.38 * (hd2.x - sh[0]), my = sh[1] + 0.38 * (hd2.y - sh[1]), an = Math.atan2(hd2.y - sh[1], hd2.x - sh[0]);
          ctx.beginPath(); ctx.ellipse(mx, my, 80, 38, an, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); naamBij(ctx, 'spieren', '', mx + 20, my - 60, 1, 'left'); });
        B32_laag(ctx, Ha, () => { ctx.beginPath(); ctx.ellipse(hd.x - hd.r * 1.05, hd.y + hd.r * 1.7, hd.r * 0.45, hd.r * 0.8, 0, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); naamBij(ctx, 'haar', '', hd.x - hd.r * 1.6, hd.y + hd.r * 1.8, 1, 'right'); }); }
      ctx.restore(); });
    // de camera schuift naar het bord: bord van bovenaf
    B32_laag(ctx, Zc, () => { ctx.save(); const k = lerp(0.82, 1, Z); ctx.translate(B32_B.x, B32_B.y); ctx.scale(k, k); ctx.translate(-B32_B.x, -B32_B.y); B32_bord(ctx, t); ctx.restore(); });
    B32_kaartjes(ctx, q.on('drie', 1, 0.5));
    const P = q.on('Welke', 1, 0.4); B32_laag(ctx, P, () => { b32_kaart(ctx, 1740, 190, 330, 170, 1); metaText(ctx, 'DRIE SOORTEN', 1740, 150, C.goud, 'center', 28); text(ctx, 'Waar bestaat', 1740, 205, fTitel(40), C.text, 'center'); text(ctx, 'dit uit?', 1740, 252, fTitel(40), C.text, 'center'); }); },

  // ---------- H1 zoom 1: brood ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), f = A.brood;
    const Hl = q.on('brood', 1, 0.5), Z = q.on('zoomt', 1, 1.2), Ck = q.on('lange', 1, 0.5), Ze = q.on('zetmeel', 1, 0.5);
    const k = B32_duik(ctx, f, Z, 9, () => B32_bord(ctx, t, 'brood', Hl));
    B32_kaartjes(ctx, 1 - ramp(Z, 0, 0.3));
    B32_cirkel(ctx, Ck, () => B32_zetmeel(ctx, t));
    B32_laag(ctx, Ze, () => naamBij(ctx, 'zetmeel', 'een lange keten', 960, 300, 1, 'center'));
    B32_schaal(ctx, k, Ck, Z); },
  s04(ctx, t, q) { bg(ctx, 'schema'); const f = B32_bordAnk().brood;
    B32_duik(ctx, f, 1, 9, () => B32_bord(ctx, t, 'brood', 1));
    B32_cirkel(ctx, 1, () => { B32_zetmeel(ctx, t, { a: 0.4 }); vraagteken(ctx, 960, 650, ramp(t, 0.3, 0.5), 150); });
    naamBij(ctx, 'zetmeel', 'een lange keten', 960, 300, 0.5, 'center'); B32_schaal(ctx, 9, 1); },
  s06(ctx, t, q) { bg(ctx, 'schema'); const f = B32_bordAnk().brood;
    B32_duik(ctx, f, 1, 9, () => B32_bord(ctx, t, 'brood', 1));
    const Ri = q.on('ringetjes', 1, 0.4), Gl = q.on('Elk', 1, 0.5), Ho = q.on('Honderden', 1, 0.5), Su = q.on('Suiker', 2, 0.6), Ko = q.on('koolhydraten', 1, 0.6);
    const scroll = Ho > 0 ? (t - q.at('Honderden')) * 70 * (1 - Su) + (Su > 0 ? (q.at('Suiker', 2) - q.at('Honderden')) * 70 : 0) : 0;
    const gi = Gl > 0 && Ho < 0.5 ? 6 : -1;
    B32_cirkel(ctx, 1, () => { const pos = B32_zetmeel(ctx, t, { glowIdx: gi, scroll: Math.max(0, scroll), golfA: Ri > 0 && Gl < 1 ? (t - q.at('ringetjes')) : 0, n: 40 });
      if (gi >= 0 && pos[gi]) { const g = Gl * (1 - Ho); hexagon(ctx, pos[gi][0], pos[gi][1], 22 * (1 + 0.3 * g), '#4B4433', C.goud, 3, gi * 0.25); }
      B32_laag(ctx, Ko, () => { roundRect(ctx, 660, 200, 600, 400, 24); ctx.setLineDash([12, 8]); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); });
      // losse glucose (suiker) naast de keten
      B32_laag(ctx, Su, () => { glucoseRing(ctx, 1080, 250, 30, { glow: 1 - Ko }); naamBij(ctx, 'suiker', 'glucose', 1080, 330, 1, 'center'); }); });
    B32_laag(ctx, Gl * (1 - Ho), () => naamBij(ctx, 'glucose', 'een kleine suiker', 960, 520, 1, 'center'));
    B32_laag(ctx, Ho * (1 - Su), () => metaText(ctx, 'HONDERDEN TOT DUIZENDEN', 960, 660, C.goud, 'center', 28));
    B32_laag(ctx, Su, () => naamBij(ctx, 'zetmeel', 'keten van glucose', 870, 540, 1, 'center'));
    B32_laag(ctx, Ko, () => { tag(ctx, 'koolhydraten', 960, 815, C.goud, 1, 'center', 44); });
    b32_antw(ctx, 'antwoord a: veel kleine suikers, aan elkaar vast', ramp(t, 0.1, 0.4) * (1 - Ko * 0.0)); B32_schaal(ctx, 9, 1); },

  // ---------- zoom 2: ei ----------
  s07(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fB = A.brood, fE = [A.ei[0] - 26, A.ei[1] - 4];
    const Te = ramp(t, 0.15, 1.3), Ei = q.on('ei', 1, 0.5), Z = q.on('zoomt', 1, 1.6), Ck = q.on('keten', 1, 0.6), Kr = q.on('kraal', 1, 0.5), Tw = q.on('twintig', 1, 0.6);
    let k;
    if (Z <= 0) { k = B32_duik(ctx, fB, 1 - Te, 9, () => B32_bord(ctx, t, Ei > 0 ? 'ei' : 'brood', Ei > 0 ? Ei : 1 - Te));
      B32_cirkel(ctx, 1 - Te * 1.4, () => B32_zetmeel(ctx, t, { n: 40 })); B32_kaartjes(ctx, ramp(Te, 0.6, 0.4), { brood: 1 });
      B32_laag(ctx, 1 - ramp(t, 2.2, 0.4), () => tag(ctx, 'koolhydraten', 960, 815, C.goud, 1, 'center', 44)); }
    else { k = B32_duik(ctx, fE, Z, 14, () => B32_bord(ctx, t, 'ei', 1)); B32_kaartjes(ctx, 1 - ramp(Z, 0, 0.3), { brood: 1 }); }
    B32_cirkel(ctx, Ck, () => { B32_eiwitKeten(ctx, t, { glowIdx: Kr > 0 ? 10 : -1 });
      B32_laag(ctx, Tw, () => { BB3.aa.forEach((kl, i) => { ctx.beginPath(); ctx.arc(870 + i * 60, 270, 16, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.2; ctx.stroke(); }); }); });
    B32_laag(ctx, Kr, () => naamBij(ctx, 'aminozuur', 'een kraal', 960, 530, 1, 'center'));
    B32_laag(ctx, Tw, () => metaText(ctx, '20 SOORTEN', 960, 225, C.goud, 'center', 28));
    B32_schaal(ctx, k, Z > 0 ? Ck : 1 - Te, Z > 0 ? Z : 1 - Te); },
  s08(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fE = [A.ei[0] - 26, A.ei[1] - 4];
    B32_duik(ctx, fE, 1, 14, () => B32_bord(ctx, t, 'ei', 1));
    const Bo = q.on('bolletje', 1, 0.4), Ne = q.on('Nee', 1, 0.3), Hd = q.on('honderden', 1, 0.6), Vo = q.on('vouwt', 1, 2.4), Vm = q.on('vorm', 1, 0.6);
    const n = Math.round(lerp(22, 30, Hd)), r = lerp(13, 12, Hd);
    B32_cirkel(ctx, 1, () => {
      B32_laag(ctx, 1 - Vm * 0.65, () => B32_eiwitKeten(ctx, t, { vouw: Vo, n, r, a: 1 - Bo * (1 - Ne) * 0.6 }));
      B32_laag(ctx, Bo * (1 - Hd), () => { ctx.beginPath(); ctx.arc(960, 300, 60, 0, 6.283); shape(ctx, '#7A8BA8', '#AFC0D0', 2); kruis(ctx, 960, 300, 44, Ne); });
      B32_laag(ctx, Vm, () => { [[770, 290, 7], [1150, 580, 11]].forEach(([kx, ky, sd]) => { const nn = 14, rr = 10, st = rr * 2.15, R = nn * st / (2 * Math.PI) * 0.92; b32_eiwit(ctx, kx, ky, nn, rr, { vouw: 1, t, seed: sd }); }); }); });
    B32_laag(ctx, Hd * (1 - Vo), () => metaText(ctx, 'VAAK HONDERDEN AMINOZUREN', 960, 560, C.goud, 'center', 28));
    B32_laag(ctx, q.on('kluwen', 1, 0.5), () => naamBij(ctx, 'eiwit', 'een gevouwen keten', 960, 650, 1, 'center'));
    B32_schaal(ctx, 14, 1); },
  s09(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fE = [A.ei[0] - 26, A.ei[1] - 4];
    const Wa = q.on('water', 1, 0.5), Er = q.on('erin', 1, 0.5), Do = q.on('dooier', 1, 1.3);
    const k = B32_duik(ctx, fE, 1 - Do, 14, () => B32_bord(ctx, t, 'ei', 1 - Do * 0.0));
    B32_cirkel(ctx, 1 - Do * 1.3, () => { B32_eiwitWater(ctx, t, { hlW: Wa * (1 - Er), hlE: Er }); });
    B32_laag(ctx, ramp(t, 0.1, 0.5) * (1 - Do), () => metaText(ctx, 'IN HET WIT VAN EEN EI', 960, 800, C.goud, 'center', 28));
    B32_laag(ctx, Wa * (1 - Do), () => naamBij(ctx, 'water', 'het meeste', 1000, 655, 1, 'center', C.teal));
    B32_laag(ctx, Er * (1 - Do), () => naamBij(ctx, 'eiwit', 'een beetje', 840, 420, 1, 'center'));
    // terug naar het bord: dooier licht op, vlees, vis en bonen ernaast
    B32_laag(ctx, Do, () => { const [ex, ey] = A.ei; ctx.beginPath(); ctx.arc(ex + 2, ey + 1, 22, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); naamBij(ctx, 'dooier', '', ex + 70, ey - 40, 1, 'left'); });
    [['vlees', 'vlees', 250], ['vis', 'vis', 450], ['bonen', 'bonen', 650]].forEach(([w, s, y]) => { const a = q.on(w, 1, 0.4); b32_icoon(ctx, s, 1745, y, 52, a); B32_laag(ctx, a, () => naamBij(ctx, w, '', 1650, y + 12, 1, 'right')); });
    B32_kaartjes(ctx, ramp(Do, 0.6, 0.4), { brood: 1, ei: 1 });
    B32_schaal(ctx, k, 1 - Do, 1); },

  // ---------- zoom 3: boter ----------
  s10(ctx, t, q) { bg(ctx, 'schema'); const A = B32_bordAnk(), fV = A.boter;
    const Bo = q.on('boter', 1, 0.5), Z = q.on('zoomt', 1, 1.5), Ko = q.on('kopjes', 1, 0.6), St = q.on('staarten', 1, 0.5), Vm = q.on('vetmoleculen', 1, 0.5), Ol = q.on('olie', 1, 1.0);
    const Zz = Z * (1 - Ol);
    const k = B32_duik(ctx, fV, Zz, 8, () => B32_bord(ctx, t, Bo > 0 ? 'boter' : null, Bo * (1 - Ol)));
    const icoA = 1 - ramp(t, 0, 0.5); ['vlees', 'vis', 'bonen'].forEach((s, i) => b32_icoon(ctx, s, 1745, 250 + i * 200, 52, icoA));
    B32_kaartjes(ctx, Z > 0 ? (Ol > 0 ? ramp(Ol, 0.6, 0.4) : 1 - ramp(Z, 0, 0.3)) : 1, { brood: 1, ei: 1, boter: Ol });
    B32_cirkel(ctx, Ko * (1 - Ol * 1.3), () => B32_vetVeld(ctx, t, { glowIdx: St > 0 && Vm < 1 ? 4 : -1 }));
    B32_laag(ctx, Vm * (1 - Ol), () => naamBij(ctx, 'vet', 'kopje met drie staarten', 960, 800, 1, 'center'));
    [['olie', 'olie', 300], ['noten', 'noten', 520]].forEach(([w, s, y]) => { const a = q.on(w, 1, 0.4) * ramp(Ol, 0.5, 0.5); b32_icoon(ctx, s, 1745, y, 52, a); B32_laag(ctx, a, () => naamBij(ctx, w, '', 1650, y + 12, 1, 'right')); });
    B32_schaal(ctx, k, Ko * (1 - Ol), Z > 0 ? 1 : 0); },

  // ---------- H2 Wat doen ze? ----------
  s11(ctx, t, q) { bg(ctx, 'schema');
    const X = [440, 960, 1480], a = (i) => ramp(t, i * 0.25, 0.3);
    B32_laag(ctx, a(0), () => { zetmeelKetting(ctx, 300, 380, 6, 22, { t }); naamBij(ctx, 'koolhydraten', '', X[0], 520, 1, 'center'); });
    B32_laag(ctx, a(1), () => { const n = 16, r = 12, st = r * 2.15, R = n * st / (2 * Math.PI) * 0.92; b32_eiwit(ctx, X[2], 370, 14, 15, { vouw: 1, t }); naamBij(ctx, 'eiwitten', '', X[2], 520, 1, 'center'); });
    B32_laag(ctx, a(0.5), () => { vetMolecuul(ctx, X[1] - 80, 380, 1, {}); naamBij(ctx, 'vetten', '', X[1], 520, 1, 'center'); });
    [0, 1, 2].forEach(i => vraagteken(ctx, X[i], 680, q.on('taak', 1, 0.5), 90));
    metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.text2, 'right', 28); },

  s12(ctx, t, q) { bg(ctx, 'schema'); // links: bloedvat en cel (1 µm = 15 px); rechts: aardappel en graanaar (1 cm = 30 px)
    const Br = q.on('brandstof', 1, 0.6), Bl = q.on('bloed', 1, 0.6), Pl = q.on('Planten', 1, 0.6), Aa = q.on('aardappel', 1, 0.5), Gr = q.on('graankorrels', 1, 0.5);
    const L = 1 - Pl * 0.65;
    B32_laag(ctx, L, () => {
      // haarvat (± 8 µm wijd) met rode bloedcellen
      ctx.fillStyle = rgba(C.koraal, 0.14); ctx.fillRect(40, 150, 900, 120); ctx.strokeStyle = rgba(C.koraal, 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, 150); ctx.lineTo(940, 150); ctx.moveTo(40, 270); ctx.lineTo(940, 270); ctx.stroke();
      for (let i = 0; i < 4; i++) { const px = 40 + ((i * 240 + t * 60 * Bl) % 960); ctx.beginPath(); ctx.ellipse(px, 210, 52, 44, 0, 0, 6.283); shape(ctx, '#C4524A', '#E07A5F', 2); ctx.beginPath(); ctx.ellipse(px, 210, 24, 20, 0, 0, 6.283); ctx.fillStyle = rgba('#8E3A36', 0.6); ctx.fill(); }
      metaText(ctx, 'BLOED', 60, 130, C.koraal, 'left', 28);
      dierlijkeCel(ctx, 420, 470, 230, 190, { t, bol: 1 });
      for (let i = 0; i < 6; i++) glucoseRing(ctx, 40 + ((i * 160 + 30 + t * 60 * Bl) % 900), 180 + (i % 2) * 60, 9, {});
      zoomCircle(ctx, 800, 560, 150, 560, 300, 'NIET OP SCHAAL', Br, () => { ctx.fillStyle = '#121A26'; ctx.fillRect(600, 380, 400, 400);
        ctx.fillStyle = rgba(C.koraal, 0.14); ctx.fillRect(600, 380, 400, 110); // bloedkant boven
        ctx.strokeStyle = C.er; ctx.lineWidth = 3; for (const dy of [0, 16]) { ctx.beginPath(); for (let xx = 640; xx <= 960; xx += 10) { const yy = 500 + dy + ((xx - 800) / 160) ** 2 * 22; xx === 640 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); }
        for (let i = 0; i < 5; i++) { const u = ((t * 0.35 + i * 0.21) % 1), px = 700 + i * 48, py = 410 + u * 270; glucoseRing(ctx, px, py, 16, { a: Math.min(1, u * 5, (1 - u) * 5) }); } });
      B32_laag(ctx, Br, () => naamBij(ctx, 'brandstof', 'voor je cellen', 970, 560, 1, 'left')); });
    B32_laag(ctx, Pl, () => { const s = 30;
      b32_aardappel(ctx, 1440, 580, s, Aa > 0 ? 1 : 0.6); b32_graanaar(ctx, 1760, 800, s, Gr > 0 ? 1 : 0.6, -0.1);
      zoomCircle(ctx, 1440, 250, 130, 1440, 540, 'VERGROOT', Aa, () => { ctx.fillStyle = '#121A26'; ctx.fillRect(1280, 100, 320, 320);
        for (let i = 0; i < 9; i++) b32_zetmeelKorrel(ctx, 1350 + (i % 3) * 90 + (Math.floor(i / 3) % 2) * 25, 170 + Math.floor(i / 3) * 80, 30 + hash(i) * 8, 1, hash(i) * 3); });
      B32_laag(ctx, Aa, () => naamBij(ctx, 'zetmeelkorrels', '± 30 µm', 1600, 250, 1, 'left'));
      B32_laag(ctx, Pl, () => naamBij(ctx, 'voorraad van planten', '', 1500, 760, 1, 'center')); }); },

  s13(ctx, t, q) { bg(ctx, 'schema');
    const Vo = q.on('voorraad', 1, 0.5), Li = q.on('lichaam', 1, 0.5), Me = q.on('celmembraan', 1, 0.6), Sl = q.on('slecht', 1, 0.5), No = q.on('nodig', 1, 0.5);
    metaText(ctx, 'TAAK 1', 480, 90, C.goud, 'center', 28); B32_laag(ctx, Me, () => metaText(ctx, 'TAAK 2', 1440, 90, C.goud, 'center', 28));
    B32_laag(ctx, 1 - Vo, () => { vetMolecuul(ctx, 760, 420, 2.4, {}); metaText(ctx, 'TWEE TAKEN', 960, 640, C.goud, 'center', 28); metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.text2, 'right', 28); });
    // taak 1: voorraad energie, ook in je lichaam (persoon 165 cm = 560 px; vetcellen ± 0,1 mm in zoomcirkel)
    B32_laag(ctx, 1, () => {
      const l1 = clamp(1 - 2 * Li, 0, 1), l2 = clamp(2 * Li - 1, 0, 1);
      B32_laag(ctx, Vo * l1, () => { b32_vetdruppel(ctx, 640, 440, 120); naamBij(ctx, 'voorraad', 'energie', 640, 680, 1, 'center'); });
      if (Li > 0.01) { persoon(ctx, 'noor', 260, 840, 560, { t, uit: 'blij' });
        zoomCircle(ctx, 640, 420, 210, 300, 840 - 560 * 0.44, 'VETCELLEN · VERGROOT', Li, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(420, 200, 440, 440); b32_vetcellen(ctx, 640, 420, 300, 1, t); });
        B32_laag(ctx, l2, () => naamBij(ctx, 'voorraad', 'energie', 640, 160, 1, 'center')); } });
    // taak 2: elk celmembraan (cel ± 20 µm; membraan in zoomcirkel, niet op schaal)
    B32_laag(ctx, Me, () => { dierlijkeCel(ctx, 1150, 560, 150, 130, { t, bol: 1, focus: 'membraan' });
      zoomCircle(ctx, 1560, 420, 230, 1270, 460, 'NIET OP SCHAAL', Me, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(1320, 180, 480, 480); b32_membraanVet(ctx, 1162, 755, 520, -1.35, -0.05, 13, { hl: 1 }); });
      naamBij(ctx, 'celmembraan', 'een soort vet', 1560, 735, 1, 'center'); });
    haak(ctx, 520, 1760, 780, 'vet is nodig', C.groen, No); },

  s14(ctx, t, q) { bg(ctx, 'schema');
    const Bs = ramp(t, 0.1, 0.5), Sp = q.on('spieren', 1, 0.5), Ha = q.on('haar', 1, 0.5), We = q.on('doen', 1, 0.4);
    const nx = 300, voet = 840, h = 600; const r = persoon(ctx, 'noor', nx, voet, h, { t, uit: 'blij' });
    B32_laag(ctx, 1 - We * 0.55, () => {
      zoomCircle(ctx, 700, 300, 170, nx + 58, voet - h * 0.66, 'SPIER · NIET OP SCHAAL', Sp, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(520, 120, 360, 360); b32_spierVezels(ctx, 700, 300, 200, 1, t); b32_eiwitDraad(ctx, 700, 300, 340, 7, 0.9, t); });
      zoomCircle(ctx, 700, 680, 150, (r.hoofd ? r.hoofd.x - r.hoofd.r * 0.9 : nx - 30), (r.hoofd ? r.hoofd.y + r.hoofd.r * 0.6 : 300), 'HAAR · NIET OP SCHAAL', Ha, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(540, 520, 320, 320); b32_haren(ctx, 700, 680, 150); b32_eiwitDraad(ctx, 700, 680, 300, 6, 0.9, t); });
      B32_laag(ctx, Bs, () => tag(ctx, 'bouwstof', 300, 110, C.groen, 1, 'center', 40)); });
    // werkers in de cel (cel ± 20 µm; eiwitten in zoomcirkel, niet op schaal)
    B32_laag(ctx, We, () => { dierlijkeCel(ctx, 1180, 640, 150, 125, { t, bol: 1 });
      zoomCircle(ctx, 1520, 360, 230, 1240, 560, 'NIET OP SCHAAL', We, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(1290, 130, 460, 460);
        [[1430, 250, 2], [1640, 260, 5], [1600, 490, 11]].forEach(([kx, ky, sd], j) => { const w = wander(j, t, 14, 0.6); b32_eiwit(ctx, kx + w.x, ky + w.y, 12, 9, { vouw: 1, t, seed: sd }); });
        // één werker sleept een glucose de cel door (vervoer)
        const u = ((t - q.at('doen')) * 0.35) % 1, px = lerp(1330, 1700, ease(Math.max(0, u))), py = 420 + Math.sin(u * 6.283) * 20;
        b32_eiwit(ctx, px, py, 12, 9, { vouw: 1, t, seed: 8, hl: 0.6 }); glucoseRing(ctx, px + 44, py - 10, 16, {}); });
      tag(ctx, 'werkers', 1520, 110, C.groen, 1, 'center', 40); }); },

  s15(ctx, t, q) { bg(ctx, 'schema'); const X = [520, 960, 1400], nm = ['suiker', 'vet', 'eiwit'];
    const Gr = q.on('gram', 1, 0.5), En = q.on('energie', 1, 0.5);
    X.forEach((x, i) => { const a = ramp(t, i * 0.15, 0.3); B32_bakjeG(ctx, x, 800, nm[i], a); B32_laag(ctx, a, () => naamBij(ctx, nm[i], Gr > 0.5 ? '1 gram' : '', x, 595, 1, 'center'));
      b32_meter(ctx, x, 560, 90, 330, 0, En); vraagteken(ctx, x, 440, En, 90); }); },
  s17(ctx, t, q) { bg(ctx, 'schema'); const X = [520, 960, 1400], nm = ['suiker', 'vet', 'eiwit'];
    const Be = q.on('bevat', 1, 1.4), Ze = q.on('zetmeel', 1, 0.5), Ei = q.on('Ook', 1, 0.5), Al = q.on('alleen', 1, 0.6);
    const fr = [0.43 * Be, 0.95 * Be, 0.43 * Be];
    X.forEach((x, i) => { B32_bakjeG(ctx, x, 800, nm[i], 1); const naam = i === 0 && Ze > 0.5 ? 'suiker, zetmeel' : nm[i]; naamBij(ctx, naam, '1 gram', x, 595, 1, 'center');
      b32_meter(ctx, x, 560, 90, 330, fr[i], 1, i === 1 ? q.on('ruim', 1, 0.5) * (1 - Ei) : (i === 2 ? Ei * (1 - Al) : 0)); });
    B32_laag(ctx, q.on('ruim', 1, 0.5), () => { metaText(ctx, 'RUIM 2 ×', 1030, 300, C.koraal, 'left', 28); b32_bliksem(ctx, 960, 190, 1.6); });
    b32_antw(ctx, 'antwoord b: in een gram vet', ramp(t, 0.1, 0.4));
    B32_laag(ctx, Al, () => { b32_bliksem(ctx, 520, 190, 1.2); b32_bliksem(ctx, 1400, 190, 1.2); }); },

  // ---------- Samenvatting: tabel van drie ----------
  s18(ctx, t, q) { bg(ctx, 'schema'); const X = [400, 960, 1520], w = 500;
    const Ko = q.on('Koolhydraten', 1, 0.5), Ve = q.on('Vetten', 1, 0.5), Ei = q.on('Eiwitten', 1, 0.5), En = q.on('meeste', 1, 0.5);
    const kol = [[Ko, 'koolhydraten', BB3.glucose, ['BROOD · PASTA', 'AARDAPPEL'], 'brandstof'], [Ve, 'vetten', BB3.vet, ['BOTER · OLIE', 'NOTEN'], 'voorraad · celmembraan'], [Ei, 'eiwitten', '#B49AD9', ['VLEES · VIS', 'BONEN · EI'], 'bouwstof · werkers']];
    kol.forEach(([a0, naam, kl, eten, taak], i) => { const x = X[i], a = Math.max(a0, 0.35 * ramp(t, 0, 0.3)); B32_laag(ctx, a, () => {
      roundRect(ctx, x - w / 2 + 10, 70, w - 20, 740, 18); shape(ctx, rgba(C.fill, 0.5), kl, 2);
      text(ctx, naam, x, 140, fTekst(44, 700), C.text, 'center');
      if (i === 0) zetmeelKetting(ctx, x - 165, 280, 7, 20, { t });
      if (i === 1) vetMolecuul(ctx, x - 80, 280, 1, {});
      if (i === 2) { const n = 16, r = 11, st = r * 2.15, R = n * st / (2 * Math.PI) * 0.92; b32_eiwit(ctx, x, 290, 14, 14, { vouw: 1, t }); }
      metaText(ctx, eten[0], x, 440, C.grain, 'center', 28); metaText(ctx, eten[1], x, 480, C.grain, 'center', 28);
      text(ctx, taak, x, 580, fTekst(40, 700), C.groen, 'center'); }); });
    B32_laag(ctx, En, () => { b32_bliksem(ctx, 960, 680, 1.6); metaText(ctx, 'MEESTE ENERGIE', 960, 730, C.koraal, 'center', 28); metaText(ctx, 'PER GRAM', 960, 765, C.koraal, 'center', 28); }); },

  // ---------- Raadsel (1 cm = 25 px): zonnebloempit 1,6 cm, mees 14 cm, aardappel 8 cm ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const s = 25, grondY = 700;
    const Pi = q.on('zonnebloempit', 1, 0.5), Aa = q.on('aardappel', 1, 0.5), Vo = q.on('vogels', 1, 0.5), Wa = q.on('Waarom', 1, 0.6);
    // links: grond met pitten en een mees
    ctx.fillStyle = '#2F4A3A'; ctx.fillRect(60, grondY, 820, 14);
    B32_laag(ctx, Pi, () => { b32_zonnebloempit(ctx, 300, grondY - 9, s, 1, 0.1); b32_zonnebloempit(ctx, 560, grondY - 9, s, 1, -0.2); });
    zoomCircle(ctx, 190, 370, 105, 300, grondY - 9, 'VERGROOT', Pi, () => { ctx.fillStyle = C.bgSchema; ctx.fillRect(80, 260, 230, 230); b32_zonnebloempit(ctx, 190, 370, 110, 1, 0.1); });
    B32_laag(ctx, Pi, () => naamBij(ctx, 'voorraad: vet', '', 190, 565, 1, 'center', BB3.vet));
    const tV = q.at('vogels'), pik = Vo > 0 ? clamp(Math.sin(clamp((t - tV) / 1.0, 0, 1) * Math.PI), 0, 1) : 0, heeft = Vo > 0 && t > tV + 0.5;
    B32_laag(ctx, ramp(t, 0.2, 0.5), () => b32_mees(ctx, 450 + (Vo > 0 ? 0 : 0), grondY, s, { kijk: 1, pik, t, pitInSnavel: heeft }));
    if (heeft) { /* de pit is weg van de grond */ } else B32_laag(ctx, Pi, () => {});
    if (heeft) { ctx.save(); ctx.fillStyle = C.bgSchema; ctx.fillRect(530, grondY - 30, 60, 28); ctx.restore(); }
    // rechts: grond in doorsnede met een aardappel
    b32_grond(ctx, 1000, 1860, 560, 860, 1);
    ctx.strokeStyle = '#5FA86E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1430, 560); ctx.lineTo(1420, 420); ctx.stroke();
    [[-1, 470], [1, 450], [-1, 430]].forEach(([d, y]) => { ctx.beginPath(); ctx.ellipse(1422 + d * 40, y, 42, 18, d * 0.4, 0, 6.283); ctx.fillStyle = '#5FA86E'; ctx.fill(); });
    ctx.strokeStyle = '#B8A080'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1430, 580); ctx.quadraticCurveTo(1420, 650, 1380, 690); ctx.stroke();
    B32_laag(ctx, Math.max(Aa, 0.0), () => { b32_aardappel(ctx, 1340, 730, s, 1); naamBij(ctx, 'voorraad: zetmeel', '', 1340, 840, 1, 'center', BB3.glucose); });
    if (Aa <= 0.01) b32_aardappel(ctx, 1340, 730, s, 0.0);
    // raadselkaart, blijft staan
    b32_kaart(ctx, 960, 210, 980, 210, 1);
    metaText(ctx, 'RAADSEL', 960, 150, C.goud, 'center', 28);
    B32_laag(ctx, 1 - Wa, () => text(ctx, 'Vet of zetmeel?', 960, 240, fTitel(56), C.text, 'center'));
    B32_laag(ctx, Wa, () => { text(ctx, 'Waarom is vet zo handig', 960, 222, fTitel(50), C.text, 'center'); text(ctx, 'voor een klein, licht zaadje?', 960, 282, fTitel(50), C.text, 'center'); }); },
});
