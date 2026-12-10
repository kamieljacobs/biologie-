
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
// Basis biologie 3.3 Diffusie en osmose — eigen tekeningen (voorvoegsel b33_), v1.0, 10 dec 2026.
// Gedeelde reeksobjecten komen uit engine/teken_basis.js: watermolecuul, zoutBlokje, beker, membraanStuk, plantenCel, dierlijkeCel.
// Nieuw in deze film (kandidaat voor teken_basis.js): b33_kleurstof (oranje kleurstofmolecuul), b33_rozijn, b33_komkommerPlak.
const B33 = { oranje: '#E8913A', oranjeL: '#F4B66C', tegel: '#22385C', blad: '#8A7560', bladD: '#5E4E3E', kast: '#4A3E33',
  rind: '#3F7A4C', vlees: '#CFE3B0', vleesD: '#A9C98C', pit: '#EEF2D8', kom: '#D8DEE4', komD: '#AEB8C4', rozijn: '#4A2C3C', rozijnL: '#6E4258',
  druif: '#6B3F5A', tafel: '#7A6550', tafelD: '#54463A', celVul: '#16233A' };

// ---------- Macro: keuken (muur met tegels, aanrecht). blad = y van het werkblad ----------
function b33_keuken(ctx, blad = 560, o = {}) {
  const { raam = true, tegel = 85 } = o;
  ctx.fillStyle = C.bgMacroSky; ctx.fillRect(0, 0, W, H);
  if (raam) { roundRect(ctx, 1380, 110, 380, 270, 10); shape(ctx, '#2C4470', '#3E5684', 3); ctx.strokeStyle = '#3E5684'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1570, 110); ctx.lineTo(1570, 380); ctx.moveTo(1380, 245); ctx.lineTo(1760, 245); ctx.stroke(); }
  const th = Math.min(blad, tegel * 2); ctx.fillStyle = B33.tegel; ctx.fillRect(0, blad - th, W, th);
  ctx.strokeStyle = rgba('#8FA0B5', 0.10); ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += tegel) { ctx.beginPath(); ctx.moveTo(x, blad - th); ctx.lineTo(x, blad); ctx.stroke(); }
  for (let y = blad - th; y < blad; y += tegel) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const bd = Math.max(10, tegel * 0.2); ctx.fillStyle = B33.blad; ctx.fillRect(0, blad, W, bd); ctx.fillStyle = B33.kast; ctx.fillRect(0, blad + bd, W, H - blad - bd);
  if (blad < 700) { const vloer = o.vloer || 840; ctx.strokeStyle = rgba('#000000', 0.18); ctx.lineWidth = 3; for (let x = 120; x < W; x += 360) { roundRect(ctx, x, blad + 30, 330, vloer - blad - 50, 8); ctx.stroke(); }
    ctx.fillStyle = '#3A4256'; ctx.fillRect(0, vloer - 12, W, 12); ctx.fillStyle = '#2E3546'; ctx.fillRect(0, vloer, W, H - vloer); }
}

// ---------- Macro: tafel voor het raadsel ----------
function b33_tafel(ctx, blad = 720) {
  ctx.fillStyle = C.bgMacroSky; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#22355A'; ctx.fillRect(0, blad - 260, W, 260);
  ctx.fillStyle = B33.tafel; ctx.fillRect(0, blad, W, 26); ctx.fillStyle = B33.tafelD; ctx.fillRect(0, blad + 26, W, H - blad - 26);
}

// ---------- ranjafles (zijaanzicht), voetpunt (x,y) onderaan; h = hoogte in px ----------
function b33_fles(ctx, x, y, h, o = {}) {
  const { a = 1, rot = 0 } = o; if (a <= 0.01) return;
  const w = h * 0.36; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2, -h * 0.62); ctx.quadraticCurveTo(-w / 2, -h * 0.78, -w * 0.16, -h * 0.84); ctx.lineTo(-w * 0.16, -h); ctx.lineTo(w * 0.16, -h); ctx.lineTo(w * 0.16, -h * 0.84); ctx.quadraticCurveTo(w / 2, -h * 0.78, w / 2, -h * 0.62); ctx.lineTo(w / 2, 0); ctx.closePath();
  shape(ctx, rgba(B33.oranje, 0.85), lighten(B33.oranje, 0.3), 2);
  roundRect(ctx, -w * 0.2, -h * 1.04, w * 0.4, h * 0.08, 3); shape(ctx, '#C9CED6', null);
  roundRect(ctx, -w * 0.38, -h * 0.5, w * 0.76, h * 0.26, 4); shape(ctx, '#F2EAD8', null);
  ctx.restore();
}

// ---------- glas met water, en de ranja die zich verspreidt ----------
// fase 0..1: 0 = helder; druppel valt (0–0.12), zakt als sliert naar de bodem (0.1–0.35), bodemlaag groeit (0.25–0.7), egaal (0.5–1)
function b33_glas(ctx, x, y, w, h, fase = 0, o = {}) {
  const { a = 1, t = 0, vulling = 0.82 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  beker(ctx, x, y, w, h, { vulling, kleur: C.teal, kleurA: 0.13, rand: '#AFC0D0' });
  const tp = w * 0.08, yv = y + h * (1 - vulling), yb = y + h - 4;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x + tp * (1 - vulling) + 2, yv + 2); ctx.lineTo(x + w - tp * (1 - vulling) - 2, yv + 2); ctx.lineTo(x + w - tp - 2, yb); ctx.lineTo(x + tp + 2, yb); ctx.closePath(); ctx.clip();
  const uni = ease((fase - 0.5) / 0.5), laag = ease((fase - 0.22) / 0.5), sl = clamp((fase - 0.08) / 0.3, 0, 1);
  const L = y + h - 4, cx = x + w / 2;
  // sliert die naar de bodem zakt (ranja is zwaarder dan water)
  if (sl > 0 && fase < 0.75) { ctx.strokeStyle = rgba(B33.oranje, 0.55 * (1 - ease((fase - 0.3) / 0.3))); ctx.lineWidth = Math.max(3, w * 0.018); ctx.lineCap = 'round'; ctx.beginPath();
    const yEnd = lerp(yv + 6, L - 6, ease(sl)); for (let yy = yv + 6; yy <= yEnd; yy += 6) { const xx = cx + Math.sin(yy / (h * 0.09) + t * 0.8) * w * 0.12 * (yy - yv) / h; yy === yv + 6 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, yv + 8, w * 0.04, 0, 6.283); ctx.fillStyle = rgba(B33.oranje, 0.6 * (1 - laag)); ctx.fill(); }
  // bodemlaag die langzaam omhoog uitwaaiert (wolkjes, geen verloop)
  if (laag > 0) { const top = lerp(L - 10, yv + (L - yv) * 0.25, laag);
    for (let k = 0; k < 4; k++) { const yy = lerp(L, top, k / 3); ctx.fillStyle = rgba('#F5A443', 0.36 * laag * (1 - uni) * (1 - k * 0.2));
      ctx.beginPath(); ctx.moveTo(x, L); for (let xx = x; xx <= x + w; xx += 10) ctx.lineTo(xx, yy + Math.sin(xx / 30 + k * 1.7 + t * 0.6) * 10); ctx.lineTo(x + w, L); ctx.closePath(); ctx.fill(); } }
  if (uni > 0) { ctx.fillStyle = rgba('#F5A443', 0.82 * uni); ctx.fillRect(x, yv, w, L - yv + 4); }
  ctx.restore();
  ctx.restore();
}

// vallende druppel boven het glas (u 0..1)
function b33_druppel(ctx, x, y0, y1, u, r = 9, a = 1) { if (a <= 0.01 || u <= 0 || u >= 1) return; const y = lerp(y0, y1, u * u);
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.quadraticCurveTo(x + r, y - r * 0.2, x, y + r); ctx.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.8); ctx.fillStyle = B33.oranje; ctx.fill(); ctx.restore(); }

// ---------- kleurstofmolecuul (oranje): twee ringen aan de uiteinden van een zigzagketen; s=1 → ± 92 px lang ----------
function b33_kleurstof(ctx, x, y, s = 1, rot = 0, o = {}) { // kleurstofdeeltje: klein oranje klavertje (drie rondjes), s=1 → ± 40 px; eigen vorm, geen glucosering
  const { a = 1, glow = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  if (glow > 0) { ctx.beginPath(); ctx.arc(0, 0, 26 * s, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }
  for (let k = 0; k < 3; k++) { const an = k * 2.094 - 1.571; ctx.beginPath(); ctx.arc(Math.cos(an) * 8 * s, Math.sin(an) * 8 * s, 10 * s, 0, 6.283); ctx.fillStyle = '#E8873A'; ctx.fill(); }
  for (let k = 0; k < 3; k++) { const an = k * 2.094 - 1.571; ctx.beginPath(); ctx.arc(Math.cos(an) * 8 * s, Math.sin(an) * 8 * s, 10 * s, 0, 6.283); ctx.strokeStyle = rgba('#F7C07A', 0.9); ctx.lineWidth = Math.max(1, 1.4 * s); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, 9 * s, 0, 6.283); ctx.fillStyle = '#E8873A'; ctx.fill();
  ctx.restore();
}

// ---------- deeltjesveld in een zoomcirkel: watermoleculen + kleurstof ----------
// spread 0..1: kleurstof van een dichte wolk links naar gelijk verdeeld; tt = tijd waarmee bewogen wordt (bevriezen = vaste tt)
function b33_veldPos(i, n, cx, cy, R, seed) { // plek in de cirkel (gelijk verdeeld, deterministisch)
  const an = hash(i * 13 + seed) * 6.283, d = Math.sqrt(0.08 + 0.92 * hash(i * 13 + 5 + seed)) * R * 0.86; return [cx + Math.cos(an) * d, cy + Math.sin(an) * d]; }
function b33_kleurstofPos(i, cx, cy, R, spread, tt) {
  const g1 = hash(i * 7 + 2) + hash(i * 7 + 3) - 1, g2 = hash(i * 7 + 4) + hash(i * 7 + 5) - 1;
  const sx = cx - R * 0.55 + g1 * R * 0.32, sy = cy + g2 * R * 0.5; const e = b33_veldPos(i, 0, cx, cy, R, 300);
  const u = ease(spread); const w = wander(i + 200, tt, 16, 1.3);
  return [lerp(sx, e[0], u) + w.x, lerp(sy, e[1], u) + w.y];
}
function b33_deeltjesVeld(ctx, cx, cy, R, tt, o = {}) {
  const { spread = 0, nW = 34, nK = 16, sporen = 0, kleur = 1, water = 1, glowK = -1 } = o;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = B33.celVul; ctx.fill();
  // watermoleculen: trillen en botsen; korte zigzagsporen
  for (let i = 0; i < nW; i++) { const p = b33_veldPos(i, nW, cx, cy, R, 11);
    const pos = (tk) => { const w = wander(i, tk, 24, 1.6); return [p[0] + w.x, p[1] + w.y]; };
    if (sporen > 0) { ctx.strokeStyle = rgba(C.line, 0.35 * sporen * water); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const q = pos(tt - 0.8 + k * 0.1); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
    const q = pos(tt); watermolecuul(ctx, q[0], q[1], 0.78, (hash(i * 3) * 360 + tt * 40 * (hash(i) - 0.5)) % 360, { a: water }); }
  // kleurstof
  for (let i = 0; i < nK; i++) { const q = b33_kleurstofPos(i, cx, cy, R, spread, tt);
    if (sporen > 0) { ctx.strokeStyle = rgba(B33.oranje, 0.3 * sporen * kleur); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const z = b33_kleurstofPos(i, cx, cy, R, spread, tt - 0.8 + k * 0.1); k ? ctx.lineTo(z[0], z[1]) : ctx.moveTo(z[0], z[1]); } ctx.stroke(); }
    b33_kleurstof(ctx, q[0], q[1], 0.95, hash(i * 9) * 6.283 + tt * 0.3 * (hash(i * 4) - 0.5), { a: kleur, glow: i === glowK ? 1 : 0 }); }
  ctx.restore();
}

// concentratiebalk: 6 vakjes; dichtheid volgt het kleurstofprofiel (links hoog), spread 0..1 → gelijk
function b33_concBalk(ctx, x, y, w, spread, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const n = 6, bw = w / n; for (let k = 0; k < n; k++) { const prof = Math.exp(-Math.pow((k + 0.5) / n / 0.22, 2)); const d = lerp(prof, 0.42, ease(spread));
    roundRect(ctx, x + k * bw + 2, y, bw - 4, 34, 6); shape(ctx, rgba(B33.oranje, 0.12 + 0.75 * d), C.line, 1); }
  metaText(ctx, 'CONCENTRATIE', x + w / 2, y - 14, C.grain, 'center', 28);
  metaText(ctx, 'HOOG', x - 16, y + 28, B33.oranjeL, 'right', 28); metaText(ctx, 'LAAG', x + w + 16, y + 28, C.text2, 'left', 28);
  ctx.restore(); }

// ---------- kom met komkommerplakjes (schuin bovenaanzicht); s = px per cm ----------
// zout 0..1 (korrels op de plakjes), plas 0..1 (vocht op de bodem), slap 0..1 (plakje over de rand hangt slap)
function b33_komkommerPlak(ctx, x, y, r, o = {}) { // r = straal in px (± 2 cm), plat ellips
  const { a = 1, rot = 0, zout = 0, slap = 0, seed = 1 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const ry = r * 0.42 * (1 - slap * 0.25);
  ctx.beginPath(); ctx.ellipse(0, slap * r * 0.12, r, ry, 0, 0, 6.283); shape(ctx, B33.rind, null);
  ctx.beginPath(); ctx.ellipse(0, slap * r * 0.12 - 2, r * 0.9, ry * 0.86, 0, 0, 6.283); shape(ctx, slap > 0.5 ? B33.vleesD : B33.vlees, null);
  for (let k = 0; k < 3; k++) { const an = k * 2.094 + seed; ctx.beginPath(); ctx.ellipse(Math.cos(an) * r * 0.32, Math.sin(an) * ry * 0.32, r * 0.11, ry * 0.11, an, 0, 6.283); ctx.fillStyle = B33.pit; ctx.fill(); }
  if (zout > 0) for (let k = 0; k < 14; k++) { if (hash(k * 5 + seed) > zout) continue; const px = (hash(k * 3 + seed) - 0.5) * r * 1.5, py = (hash(k * 3 + 1 + seed) - 0.5) * ry * 1.4; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(px - 2.5, py - 2.5, 5, 5); }
  ctx.restore();
}
function b33_kom(ctx, x, y, w, o = {}) { // (x,y) = midden van de rand; w = breedte rand
  const { a = 1, zout = 0, plas = 0, slap = 0 } = o; if (a <= 0.01) return;
  const h = w * 0.42, ry = w * 0.16; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, ry, 0, Math.PI, 0, true); ctx.quadraticCurveTo(x + w * 0.46, y + h, x, y + h); ctx.quadraticCurveTo(x - w * 0.46, y + h, x - w / 2, y); shape(ctx, B33.kom, B33.komD, 2);
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, ry, 0, 0, 6.283); shape(ctx, '#3A4A62', B33.komD, 2);
  if (plas > 0) { ctx.beginPath(); ctx.ellipse(x, y + ry * 0.25, w * 0.4 * (0.4 + 0.6 * plas), ry * 0.7 * (0.4 + 0.6 * plas), 0, 0, 6.283); ctx.fillStyle = rgba('#9FD0EA', 0.45 * plas); ctx.fill(); ctx.strokeStyle = rgba('#CDEAF6', 0.7 * plas); ctx.lineWidth = 2; ctx.stroke(); }
  const r = w * 0.125; // plak ± 4 cm in een kom van ± 16 cm
  [[-0.2, -0.05, 0.2], [0.15, 0.1, -0.3], [-0.02, 0.22, 0.1], [0.22, -0.2, 0.5]].forEach((p, i) => b33_komkommerPlak(ctx, x + p[0] * w, y + p[1] * ry * 2.2, r, { rot: p[2], zout, slap: slap * 0.6, seed: i + 1 }));
  // één plakje ligt op de rand en hangt naar buiten: stijf recht, slap = buigt door met de punt omlaag
  b33_slapPlak(ctx, x + w * 0.36, y - ry * 0.05, r, slap);
  ctx.restore();
}

// ---------- zoutvaatje ----------
function b33_zoutvaatje(ctx, x, y, h, o = {}) { const { a = 1, rot = 0 } = o; if (a <= 0.01) return; const w = h * 0.5;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); roundRect(ctx, -w / 2, -h, w, h, w * 0.2); shape(ctx, '#E6ECF4', '#9AA3B2', 2);
  roundRect(ctx, -w / 2 - 2, -h - h * 0.18, w + 4, h * 0.22, 5); shape(ctx, '#AFC0D0', null); ctx.restore(); }

// ---------- rozijn: rimpel 0..1 (1 = gedroogd en gerimpeld, 0 = dik en rond); r in px ----------
function b33_rozijn(ctx, x, y, r, rimpel = 1, o = {}) { const { a = 1, t = 0 } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; const rr = r * lerp(1.45, 1, rimpel);
  ctx.beginPath(); for (let k = 0; k <= 40; k++) { const an = k / 40 * 6.283; const d = rr * (1 + rimpel * 0.12 * Math.sin(an * 7 + 1) + rimpel * 0.06 * Math.sin(an * 3)); const px = x + Math.cos(an) * d * 1.1, py = y + Math.sin(an) * d * lerp(0.95, 0.75, rimpel); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); shape(ctx, lerp(0, 1, rimpel) > 0.5 ? B33.rozijn : B33.druif, B33.rozijnL, 1.5);
  if (rimpel > 0.05) { ctx.strokeStyle = rgba('#1E1218', 0.6 * rimpel); ctx.lineWidth = Math.max(1.5, r * 0.06); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - rr * 0.7, y - rr * 0.4 + k * rr * 0.28); ctx.quadraticCurveTo(x, y - rr * 0.2 + k * rr * 0.25 + (k % 2 ? 6 : -6), x + rr * 0.7, y - rr * 0.35 + k * rr * 0.26); ctx.stroke(); } }
  else { ctx.beginPath(); ctx.ellipse(x - rr * 0.35, y - rr * 0.35, rr * 0.22, rr * 0.12, -0.5, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.25); ctx.fill(); }
  ctx.restore(); }

// ---------- membraanscène (Schema): buiten links, cel rechts ----------
// opties: zoutL/zoutR (aantal blokjes), stroom (-1 = water de cel uit), tel (0..1 tellers), tt = tijd
function b33_membraanScene(ctx, tt, o = {}) {
  const { x = 960, y0 = 185, y1 = 790, zoutL = 22, zoutR = 4, stroom = 0, tel = 0, telT = 0, a = 1, zoutGlow = 0, bevries = false, binnenLabel = 'IN DE CEL', buitenLabel = 'BUITEN DE CEL', toonZout = 1 } = o;
  if (a <= 0.01) return null; ctx.save(); ctx.globalAlpha *= a;
  const X = membraanStuk(ctx, x, y0, y1, { buig: -60, kanalen: 6 });
  metaText(ctx, buitenLabel, x - 470, y0 - 30, C.text2, 'center', 28); metaText(ctx, binnenLabel, x + 470, y0 - 30, C.text2, 'center', 28);
  // zoutblokjes: ketsen af op het membraan zelf en blijven aan hun kant
  const blok = (i, kant, n) => { const bx0 = kant < 0 ? x - 820 : x + 160, bw = 640; const px = bx0 + hash(i * 11 + kant * 50) * bw, py = y0 + 30 + hash(i * 11 + 3 + kant * 50) * (y1 - y0 - 60);
    const w = wander(i + 400 + kant * 40, tt, 14, 1.1); let qx = px + w.x; const lim = X(py) + (kant < 0 ? -26 : 26); if (kant < 0 && qx > lim) qx = 2 * lim - qx; if (kant > 0 && qx < lim) qx = 2 * lim - qx; return [qx, py + w.y]; };
  if (toonZout > 0) { for (let i = 0; i < zoutL; i++) { const p = blok(i, -1); if (zoutGlow > 0) { ctx.beginPath(); ctx.arc(p[0], p[1], 15, 0, 6.283); ctx.strokeStyle = rgba(C.goud, zoutGlow); ctx.lineWidth = 2; ctx.stroke(); } zoutBlokje(ctx, p[0], p[1], 13, hash(i) * 1.5 + tt * 0.2, { a: toonZout }); }
    for (let i = 0; i < zoutR; i++) { const p = blok(i, 1); b33_eigenStof(ctx, p[0], p[1], 8, toonZout); } }
  // watermoleculen aan beide kanten (gelijk aantal, gewone beweging)
  for (let i = 0; i < 24; i++) { const kant = i % 2 ? 1 : -1; const bx0 = kant < 0 ? x - 820 : x + 160; const px = bx0 + hash(i * 17 + 1) * 640, py = y0 + 30 + hash(i * 17 + 2) * (y1 - y0 - 60); const w = wander(i + 600, tt, 20, 1.4);
    watermolecuul(ctx, px + w.x, py + w.y, 0.8, hash(i * 5) * 360 + tt * 30); }
  // water door de kanaaltjes: stroom < 0 = meer van rechts (cel) naar links (buiten)
  const kan = []; for (let k = 0; k < 6; k++) kan.push(y0 + (y1 - y0) * (k + 0.5) / 6);
  if (stroom !== 0) kan.forEach((ky, k) => { const naarBuiten = k % 3 !== 2; const dir = naarBuiten ? -1 : 1; const sp = naarBuiten ? 0.55 : 0.3;
    const u = ((tt * sp + hash(k * 7)) % 1); const xx = X(ky) - dir * lerp(-140, 140, u) * -1;
    watermolecuul(ctx, xx, ky + Math.sin(u * 6) * 4, 0.8, dir > 0 ? 90 : 270, { a: Math.abs(stroom) * Math.min(1, Math.sin(u * Math.PI) * 3), glow: 0.6 }); });
  if (tel > 0) { const uit = Math.floor(telT * 2.2), in_ = Math.floor(telT * 1.0);
    ctx.save(); ctx.globalAlpha *= tel; roundRect(ctx, x - 470 - 130, y1 + 10, 260, 60, 12); shape(ctx, rgba(C.teal, 0.15), C.teal, 1.5); text(ctx, 'ERUIT  ' + uit, x - 470, y1 + 52, fTekst(36, 700), C.text, 'center');
    roundRect(ctx, x + 470 - 130, y1 + 10, 260, 60, 12); shape(ctx, rgba(C.teal, 0.08), C.line, 1.5); text(ctx, 'ERIN  ' + in_, x + 470, y1 + 52, fTekst(36, 700), C.text, 'center'); ctx.restore(); }
  ctx.restore(); return X;
}

// ---------- plantencellen in een weefselrij (Micro), met vacuolegrootte vac (0.45 slap .. 1.0 stevig) ----------
function b33_plantRij(ctx, x0, y, n, w, h, o = {}) { const { t = 0, vac = 0.95, focus = null, wandGlow = 0 } = o; const ank = [];
  for (let i = 0; i < n; i++) { const cx = x0 + i * (w - 6) + w / 2; const A = plantenCel(ctx, cx, y, w, h, { t, focus, toonBladgroen: false, vacFill: vac });
    if (wandGlow > 0) { roundRect(ctx, cx - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.11); ctx.strokeStyle = rgba(C.goud, wandGlow); ctx.lineWidth = 5; ctx.stroke(); }
    ank.push(Object.assign({ cx, cy: y }, A)); }
  return ank; }

// opgeloste stof in de vacuole: een paar lichtgrijze deeltjes (klein)
function b33_eigenStof(ctx, x, y, r = 6, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#B9A6E0'; ctx.fill(); ctx.strokeStyle = '#DCD0F4'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
function b33_vacDeeltjes(ctx, cx, cy, rx, ry, n, tt, a = 1) { if (a <= 0.01) return; // eigen opgeloste stof van de cel (geen zout, geen naam in beeld)
  for (let i = 0; i < n; i++) { const an = hash(i * 5 + 1) * 6.283, d = Math.sqrt(hash(i * 5 + 2)) * 0.7; const w = wander(i + 900, tt, 5, 0.8); b33_eigenStof(ctx, cx + Math.cos(an) * rx * d + w.x, cy + Math.sin(an) * ry * d + w.y, 6, a); } }

// telpijltjes heen en terug (even groot)
function b33_heenTerug(ctx, x, y, a = 1, n = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  pijl(ctx, x - 110, y - 22, x + 110, y - 22, C.line, 1, 4, 16); pijl(ctx, x + 110, y + 22, x - 110, y + 22, C.line, 1, 4, 16);
  metaText(ctx, 'HEEN ' + n, x - 130, y - 14, C.text2, 'right', 28); metaText(ctx, 'TERUG ' + n, x + 130, y + 30, C.text2, 'left', 28); ctx.restore(); }

// puzzelkaart (zoals 2.1)
function b33_puzzel(ctx, x, y, w, kop, r1, r2, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = r2 ? 175 : 128;
  roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, kop, x + 36, y + 48, C.goud, 'left', 28);
  text(ctx, r1, x + 36, y + 104, fTitel(44), C.text, 'left'); if (r2) text(ctx, r2, x + 36, y + 152, fTitel(44), C.text, 'left'); ctx.restore(); }

// klein stuk membraan in een zoomcirkel (Schema): water gaat door de kanaaltjes heen en weer, zoutblokjes ketsen af
function b33_miniMembraan(ctx, cx, cy, R, tt, o = {}) { const { zout = 1 } = o;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = C.bgSchema; ctx.fill();
  const X = membraanStuk(ctx, cx, cy - R, cy + R, { buig: -R * 0.18, kanalen: 3 });
  for (let k = 0; k < 3; k++) { const ky = cy - R + 2 * R * (k + 0.5) / 3, dir = k % 2 ? 1 : -1, u = (tt * 0.5 + k * 0.33) % 1;
    watermolecuul(ctx, X(ky) + dir * lerp(-R * 0.55, R * 0.55, u), ky, 0.75, dir > 0 ? 90 : 270, { a: Math.min(1, Math.sin(u * Math.PI) * 3) }); }
  for (let i = 0; i < 4; i++) { const ky = cy - R * 0.6 + i * R * 0.4, u = (tt * 0.7 + i * 0.27) % 1, d = Math.abs(u - 0.5) * 2; // heen naar het membraan, terug
    zoutBlokje(ctx, X(ky) - 26 - d * R * 0.5, ky + 8, 13, i + tt * 0.4, { a: zout }); }
  b33_eigenStof(ctx, cx + R * 0.55, cy - R * 0.3, 7); b33_eigenStof(ctx, cx + R * 0.45, cy + R * 0.45, 7);
  ctx.restore(); }

function b33_slapPlak(ctx, x0, y0, r, slap) { // plakje in zijaanzicht-ish: band langs een kromme; ligt deels in de kom (x0) en steekt over de rand
  const L = r * 2.1, hw = r * 0.2, N = 18, P = []; let ang = -0.05, px = x0, py = y0;
  for (let k = 0; k <= N; k++) { const u = k / N; P.push([px, py, ang]); const d = L / N; ang = -0.05 + (u > 0.35 ? slap * 3.4 * (u - 0.35) : 0); px += Math.cos(ang) * d; py += Math.sin(ang) * d; }
  ctx.save(); ctx.beginPath(); P.forEach((p, k) => { const nx = -Math.sin(p[2]), ny = Math.cos(p[2]); k ? ctx.lineTo(p[0] + nx * hw, p[1] + ny * hw) : ctx.moveTo(p[0] + nx * hw, p[1] + ny * hw); });
  for (let k = N; k >= 0; k--) { const p = P[k], nx = -Math.sin(p[2]), ny = Math.cos(p[2]); ctx.lineTo(p[0] - nx * hw, p[1] - ny * hw); } ctx.closePath();
  shape(ctx, slap > 0.5 ? B33.vleesD : B33.vlees, B33.rind, 5); [0.3, 0.5, 0.7].forEach(u => { const p = P[Math.round(u * N)]; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 0.07, r * 0.05, p[2], 0, 6.283); ctx.fillStyle = B33.pit; ctx.fill(); }); ctx.restore(); }
// Basis biologie 3.3 Diffusie en osmose — scènes per alinea (v1.0, 10 dec 2026).
// Looks: Macro (keuken, tafel) voor de herkenbare momenten; Schema voor deeltjes en membraan (zoomcirkel of eigen vlak, NIET OP SCHAAL);
// Micro voor de komkommercellen. Cast: de leerling = Noor (outfit 'school'), zonder naam.
// Schaal (zie storyboard.md): breed keukenbeeld 3,4 px/cm (Noor 165 cm = 560 px, glas 12 cm = 41 px, kom 16 cm = 54 px);
// close-up glas 41,7 px/cm (glas 12 cm = 500 px); close-up kom 40 px/cm (kom 16 cm = 640 px, plak 4 cm = 160 px); raadsel 41,7 px/cm (rozijn ± 1 cm = 42 px).

const B33_GL = { x: 150, y: 250, w: 330, h: 500 };       // close-up glas (counter op y = 750)
const B33_Z = { x: 1180, y: 480, r: 330 };               // zoomcirkel deeltjes
const B33_BLAD = 535;                                     // werkblad in het brede beeld (90 cm hoog)
const B33_laag = (ctx, a, fn) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); };

function b33_breed(ctx, t, o = {}) { // breed keukenbeeld: Noor met fles of zoutvaatje boven glas of kom
  const { wat = 'fles', druppel = 0, tilt = 0, zout = 0 } = o; b33_keuken(ctx, B33_BLAD);
  let hand = null; const nx = 700, h = 560, voet = 840;
  persoon(ctx, 'noor', nx, voet, h, { outfit: 'school', uit: 'neutraal', pose: 'wijs', kijk: 1, t, hold: (c, x, y) => { hand = [x, y]; } });
  if (hand) { if (wat === 'fles') b33_fles(ctx, hand[0] + 10, hand[1] - 20, 100, { rot: 0.4 + tilt * 2.4 }); else b33_zoutvaatje(ctx, hand[0] + 8, hand[1] - 6, 34, { rot: 0.4 + tilt * 2.4 }); }
  const tuit = hand ? (wat === 'fles' ? [hand[0] + 10 + Math.sin(0.4 + tilt * 2.4) * 100, hand[1] - 20 - Math.cos(0.4 + tilt * 2.4) * 100] : [hand[0] + 8 + Math.sin(0.4 + tilt * 2.4) * 40, hand[1] - 6 - Math.cos(0.4 + tilt * 2.4) * 40]) : [nx + 160, 400];
  const gx = tuit[0];
  if (wat === 'fles') { b33_glas(ctx, gx - 14, B33_BLAD - 41, 28, 41, druppel > 0.9 ? 0.2 : 0, { t }); b33_druppel(ctx, gx, tuit[1] + 6, B33_BLAD - 30, druppel, 5); }
  else { b33_kom(ctx, gx, B33_BLAD - 14, 54, { zout }); if (zout > 0 && zout < 1) for (let k = 0; k < 5; k++) { const u = (t * 2 + k / 5) % 1; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(gx - 8 + hash(k) * 16, lerp(tuit[1] + 4, B33_BLAD - 14, u), 3, 3); } }
  return gx;
}
function b33_closeGlas(ctx, fase, t, a = 1, gx = B33_GL.x) { b33_keuken(ctx, B33_GL.y + B33_GL.h, { raam: false, tegel: 420 }); b33_glas(ctx, gx, B33_GL.y, B33_GL.w, B33_GL.h, fase, { t, a }); }
function b33_zoom(ctx, t, tt, o = {}) { const { a = 1, spread = 0, sporen = 1, bron = [B33_GL.x + 90, B33_GL.y + 380] } = o;
  zoomCircle(ctx, B33_Z.x, B33_Z.y, B33_Z.r, bron[0], bron[1], '', a, () => b33_deeltjesVeld(ctx, B33_Z.x, B33_Z.y, B33_Z.r, tt, { spread, sporen, glowK: o.glowK }));
  B33_laag(ctx, a, () => metaText(ctx, 'VEEL KLEINER DAN EEN CEL · NIET OP SCHAAL', B33_Z.x, B33_Z.y + B33_Z.r + 44, C.goud, 'center', 28)); }
function b33_legenda(ctx, aW, aK, t) { // naam direct naast een voorbeelddeeltje, rechts van de cirkel
  B33_laag(ctx, aW, () => { watermolecuul(ctx, 1600, 330, 1.2, Math.sin(t) * 10); naamBij(ctx, 'watermolecuul', '', 1645, 342, 1, 'left'); });
  B33_laag(ctx, aK, () => { b33_kleurstof(ctx, 1600, 470, 0.85, Math.sin(t * 0.7) * 0.2); naamBij(ctx, 'kleurstof', '', 1655, 482, 1, 'left'); }); }
function b33_cellen(ctx, t, vac, o = {}) { // drie komkommercellen die het beeld vullen (Micro)
  ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); const { omgeving = 'zout', omgA = 1, wandGlow = 0, focus = null } = o;
  if (omgeving === 'water') { ctx.fillStyle = rgba(C.teal, 0.10 * omgA); ctx.fillRect(0, 0, W, H); }
  const ank = b33_plantRij(ctx, 260, 470, 3, 450, 500, { t, vac: Math.min(vac, 0.93), wandGlow, focus });
  ank.forEach((A, i) => b33_vacDeeltjes(ctx, A.vacuole[0], A.vacuole[1], 450 * 0.3 * vac, 500 * 0.3 * vac, 4, t + i));
  if (omgeving === 'zout') B33_laag(ctx, omgA, () => { for (let i = 0; i < 34; i++) { const bx = 120 + hash(i * 3) * 1680, by = hash(i * 3 + 1) < 0.5 ? 150 + hash(i * 3 + 2) * 50 : 790 + hash(i * 3 + 2) * 50; const w = wander(i + 700, t, 4, 0.7); zoutBlokje(ctx, bx + w.x, by + w.y, 12, hash(i) * 2); } });
  return ank; }

Object.assign(SCENES, {
  title(ctx, t) { b33_glas(ctx, 1260, 230, 340, 520, 0.62 + 0.1 * Math.sin(t * 0.3), { t }); ctx.fillStyle = B33.blad; ctx.fillRect(1120, 750, 620, 12); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { const close = t >= q.at('roert') - 0.1, later = t >= q.at('Toch') - 0.05;
    if (!close) { b33_breed(ctx, t, { wat: 'fles', tilt: ramp(t, 0.2, 0.6) * (1 - ramp(t, q.at('vallen') + 0.6, 0.4)), druppel: clamp((t - q.at('vallen') + 0.2) / 0.8, 0, 1) }); return; }
    const fase = later ? lerp(0.35, 1, ramp(t, q.at('Toch'), 2.2)) : lerp(0.08, 0.3, ramp(t, q.at('roert'), 1.5));
    b33_closeGlas(ctx, fase, t, 1, 520);
    if (later) metaText(ctx, 'EEN TIJDJE LATER', 120, 120, C.goud, 'left', 30);
    else metaText(ctx, 'NIEMAND ROERT', 120, 120, C.goud, 'left', 30);
    b33_puzzel(ctx, 1060, 240, 640, 'HOE KAN DAT', 'zonder roeren?', null, q.on('Hoe', 1, 0.5)); },

  // ---------- H1 ----------
  s03(ctx, t, q) { b33_closeGlas(ctx, 0.3, t); const Z = ramp(t, 0.1, 0.8);
    b33_zoom(ctx, t, t, { a: Z, spread: 0, sporen: q.on('trillen', 1, 0.6), glowK: -1 });
    b33_legenda(ctx, q.on('watermoleculen', 1, 0.5), q.on('kleurstof', 1, 0.5), t);
    B33_laag(ctx, 1 - ramp(t, 2.6, 0.5), () => metaText(ctx, 'NET NA DE DRUPPEL', 60, 100, C.goud, 'left', 28)); },
  s04(ctx, t, q) { b33_closeGlas(ctx, 0.3, t); b33_zoom(ctx, t, t + 20, { spread: 0, sporen: 0.6 }); b33_legenda(ctx, 1, 1, t);
    const Hg = q.on('hoog', 1, 0.5), Lg = q.on('laag', 1, 0.5);
    b33_concBalk(ctx, 900, 80, 560, 0, q.on('druppel', 1, 0.5));
    B33_laag(ctx, Hg, () => { ctx.beginPath(); ctx.ellipse(B33_Z.x - B33_Z.r * 0.55, B33_Z.y, B33_Z.r * 0.3, B33_Z.r * 0.55, 0, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); });
    B33_laag(ctx, Lg, () => { ctx.beginPath(); ctx.ellipse(B33_Z.x + B33_Z.r * 0.5, B33_Z.y, B33_Z.r * 0.3, B33_Z.r * 0.55, 0, 0, 6.283); ctx.setLineDash([10, 8]); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]); }); },
  s05(ctx, t, q) { b33_closeGlas(ctx, lerp(0.3, 0.45, ramp(t, q.at('vanzelf'), 3)), t); const sp = 0.6 * ramp(t, q.at('toevallig'), Math.max(1, q.at('diffusie') - q.at('toevallig')));
    b33_zoom(ctx, t, t + 40, { spread: sp, sporen: 0.8 }); b33_legenda(ctx, 1, 1, t); b33_concBalk(ctx, 900, 80, 560, sp, 1);
    const D = ramp(t, q.at('diffusie') - 0.35, 0.3); B33_laag(ctx, D, () => { roundRect(ctx, B33_Z.x - 150, B33_Z.y + 145, 300, 90, 14); shape(ctx, rgba(C.bgSchema, 0.92), C.goud, 1.5); text(ctx, 'diffusie', B33_Z.x, B33_Z.y + 188, fTekst(40, 700), C.text, 'center'); metaText(ctx, 'HOOG → LAAG', B33_Z.x, B33_Z.y + 222, C.goud, 'center', 24); });
    B33_laag(ctx, q.on('vanzelf', 1, 0.6), () => pijl(ctx, B33_Z.x - 180, B33_Z.y + B33_Z.r * 0.72, B33_Z.x + 180, B33_Z.y + B33_Z.r * 0.72, C.goud, 1, 5, 20)); },
  s06(ctx, t, q) { b33_closeGlas(ctx, 0.55, t); const St = q.on('stil', 1, 0.5), Sr = q.on('Stroompjes', 1, 0.5), Ce = q.on('piepkleine', 1, 0.6);
    B33_laag(ctx, St * (1 - Sr), () => metaText(ctx, 'STIL WATER · LANGZAAM', 315, 200, C.goud, 'center', 28));
    B33_laag(ctx, Sr, () => { metaText(ctx, 'STROOMPJES HELPEN MEE', 315, 200, C.teal, 'center', 28);
      for (let k = 0; k < 3; k++) { const cy = 470 + k * 90, ph = t * 0.8 + k; ctx.strokeStyle = rgba(C.teal, 0.9); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(B33_GL.x + 165, cy, 100, 30, 0, ph, ph + 2.2); ctx.stroke();
        const ex = B33_GL.x + 165 + Math.cos(ph + 2.2) * 100, ey = cy + Math.sin(ph + 2.2) * 30; pijl(ctx, ex - Math.sin(ph + 2.2) * 2, ey + Math.cos(ph + 2.2) * 2, ex - Math.sin(ph + 2.2) * 14, ey + Math.cos(ph + 2.2) * 6, C.teal, 1, 4, 14); } });
    // rechts: in een cel (korte afstand) gaat het snel
    const cx = 1200, cy = 450, R = 290; B33_laag(ctx, Ce, () => { roundRect(ctx, cx - 380, 80, 760, 790, 20); shape(ctx, C.bgSchema, null); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.clip();
        dierlijkeCel(ctx, cx, cy, 230, 190, { t, toonMito: false, toonKern: true });
        const u = ((t - q.at('piepkleine')) * 0.55) % 1, sp = ease(clamp(u * 1.8, 0, 1)); for (let i = 0; i < 14; i++) { const an = hash(i * 3) * 6.283, d = Math.sqrt(hash(i * 3 + 1)); const w = wander(i + 50, t, 4, 2);
          const sx = cx - 140 + (hash(i * 3 + 2) - 0.5) * 40, sy = cy + (hash(i * 3 + 5) - 0.5) * 40; b33_kleurstof(ctx, lerp(sx, cx + Math.cos(an) * d * 190, sp) + w.x, lerp(sy, cy + Math.sin(an) * d * 150, sp) + w.y, 0.55, hash(i) * 6); }
        ctx.restore(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke();
        metaText(ctx, 'IN EEN CEL · KORTE AFSTAND · SNEL', cx, cy + R + 44, C.goud, 'center', 28); metaText(ctx, 'NIET OP SCHAAL', cx, cy - R - 22, C.text2, 'center', 28); }); },
  s07(ctx, t, q) { b33_closeGlas(ctx, 1, t); b33_zoom(ctx, t, t + 60, { spread: 1, sporen: 0.6, a: ramp(t, 0.1, 0.6) }); b33_legenda(ctx, 1, 1, t); b33_concBalk(ctx, 900, 80, 560, 1, ramp(t, 0.1, 0.6)); },
  s08(ctx, t, q) { b33_closeGlas(ctx, 1, t); const fr = q.at('Wat') + 0.4; const tt = Math.min(t, fr) + 70;
    b33_zoom(ctx, t, tt, { spread: 1, sporen: t < fr ? 0.6 : 0 }); b33_concBalk(ctx, 900, 80, 560, 1, 1); vraagteken(ctx, 1640, 540, q.on('denk', 1, 0.4), 150); },
  s10(ctx, t, q) { b33_closeGlas(ctx, 1, t); b33_zoom(ctx, t, t + 80, { spread: 1, sporen: 0.6 }); b33_concBalk(ctx, 900, 80, 560, 1, 1 - q.on('Antwoord', 1, 0.4));
    tag(ctx, 'antwoord b: zonder plan', B33_Z.x, 115, C.goud, q.on('Antwoord', 1, 0.4) * (1 - q.on('evenveel', 1, 0.4)));
    const E = q.on('evenveel', 1, 0.5); B33_laag(ctx, E, () => { ctx.setLineDash([10, 10]); ctx.strokeStyle = rgba(C.text2, 0.7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(B33_Z.x, B33_Z.y - B33_Z.r); ctx.lineTo(B33_Z.x, B33_Z.y + B33_Z.r); ctx.stroke(); ctx.setLineDash([]);
      roundRect(ctx, 25, 95, 580, 110, 14); shape(ctx, rgba(C.bgSchema, 0.95), C.line, 1.5); b33_heenTerug(ctx, 315, 150, 1, Math.floor(Math.max(0, t - q.at('evenveel')) * 3)); }); },

  // ---------- H2 ----------
  s11(ctx, t, q) { const close = t >= q.at('tijdje') - 0.1;
    if (!close) { b33_breed(ctx, t, { wat: 'zout', tilt: ramp(t, 0.2, 0.5), zout: clamp((t - 0.5) / 1.6, 0, 1) }); return; }
    b33_keuken(ctx, 760, { raam: false, tegel: 400 }); metaText(ctx, 'EVEN LATER', 120, 120, C.goud, 'left', 30);
    b33_kom(ctx, 960, 560, 640, { zout: 1, plas: ramp(t, q.at('plasje') - 0.2, 1.2), slap: ramp(t, q.at('slap') - 0.2, 1.0) });
    B33_laag(ctx, q.on('plasje', 1, 0.5), () => naamBij(ctx, 'vocht', '', 960 - 150, 640, 1, 'center')); },
  s12(ctx, t, q) { b33_keuken(ctx, 760, { raam: false, tegel: 400 }); b33_kom(ctx, 400, 600, 520, { zout: 1, plas: 1, slap: 1 });
    const Z = ramp(t, 0.1, 0.8), zx = 1030, zy = 440, R = 350; let ank = null;
    const M = q.on('celmembraan', 1, 0.5), Wt = q.on('Water', 1, 0.6), Hd = q.on('halfdoorlatend', 1, 0.5);
    zoomCircle(ctx, zx, zy, R, 400 - 40, 590, '', Z, () => { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); ctx.fillStyle = rgba('#9FD0EA', 0.12); ctx.fillRect(zx - R, zy - R, 2 * R, 175);
      for (let i = 0; i < 16; i++) { const w = wander(i + 300, t, 5, 0.8); zoutBlokje(ctx, zx - R + 60 + hash(i * 7) * (2 * R - 120) + w.x, zy - R + 90 + hash(i * 7 + 1) * 70 + w.y, 12, hash(i) * 2); }
      ank = b33_plantRij(ctx, zx - 640, zy + 90, 3, 440, 520, { t, vac: 0.95, focus: M > 0.5 ? 'membraan' : null });
      ank.forEach((A, i) => b33_vacDeeltjes(ctx, A.vacuole[0], A.vacuole[1], 120, 140, 4, t + i));
      if (M > 0) { roundRect(ctx, ank[1].cx - 220 + 18, zy + 90 - 260 + 18, 404, 484, 30); ctx.strokeStyle = rgba(C.goud, M); ctx.lineWidth = 4; ctx.stroke(); } });
    B33_laag(ctx, Z * q.on('plantencellen', 1, 0.5) * (1 - M), () => naamBij(ctx, 'plantencel', '', zx, zy + 250, 1, 'center'));
    B33_laag(ctx, Z * M, () => naamBij(ctx, 'celmembraan', '', zx, zy + 250, 1, 'center'));
    // tweede zoomcirkel: een stukje membraan, water gaat erdoor, zout ketst af
    const mx = zx + 60, my = zy + 90 - 260 + 18; zoomCircle(ctx, 1660, 320, 200, mx, my, '', Wt, () => b33_miniMembraan(ctx, 1660, 320, 200, t, { zout: ramp(t, q.at('zout') - 0.2, 0.3) }));
    B33_laag(ctx, Wt, () => { metaText(ctx, 'NIET OP SCHAAL', 1660, 92, C.text2, 'center', 24); metaText(ctx, 'VOCHT', 1560, 330, C.text2, 'center', 22); metaText(ctx, 'CEL', 1770, 330, C.text2, 'center', 22); });
    B33_laag(ctx, Hd, () => naamBij(ctx, 'halfdoorlatend', 'water wel, zout bijna niet', 1660, 580, 1, 'center')); },
  s13(ctx, t, q) { bg(ctx, 'schema'); const Bu = q.on('Buiten', 1, 0.6), Oo = q.on('Ook', 1, 0.5);
    b33_membraanScene(ctx, t, { toonZout: 1, zoutL: Math.round(22 * Bu), zoutR: Oo > 0.1 ? 4 : 0 });
    B33_laag(ctx, q.on('zout', 1, 0.5), () => tag(ctx, 'veel opgeloste stof', 960 - 470, 835, C.goud, 1));
    B33_laag(ctx, q.on('minder', 1, 0.5), () => tag(ctx, 'weinig opgeloste stof', 960 + 470, 835, C.line, 1));
    metaText(ctx, 'NIET OP SCHAAL', 1860, 100, C.text2, 'right', 26); },
  s14(ctx, t, q) { bg(ctx, 'schema'); b33_membraanScene(ctx, Math.min(t, 0.3) + 50, { zoutL: 22, zoutR: 4 }); metaText(ctx, 'NIET OP SCHAAL', 1860, 100, C.text2, 'right', 26); vraagteken(ctx, 960, 150, q.on('denk', 1, 0.4), 90); },
  s16(ctx, t, q) { bg(ctx, 'schema'); const St = q.on('meeste', 1, 0.5), Os = q.on('osmose', 1, 0.5), Zo = q.on('zout', 1, 0.5), Al = q.on('Alleen', 1, 0.5);
    b33_membraanScene(ctx, t + 50, { zoutL: 22, zoutR: 4, stroom: -St, tel: St, telT: Math.max(0, t - q.at('meeste')), zoutGlow: Zo * (1 - Al) });
    tag(ctx, 'antwoord c: water gaat de cel uit', 960, 100, C.goud, q.on('Antwoord', 1, 0.4) * (1 - Os));
    tag(ctx, 'osmose', 960, 100, C.goud, Os); B33_laag(ctx, q.on('buiten', 1, 0.5), () => pijl(ctx, 1140, 132, 780, 132, C.teal, 1, 6, 22));
    metaText(ctx, 'NIET OP SCHAAL', 1860, 100, C.text2, 'right', 26); },
  s17(ctx, t, q) { const V = q.on('vacuole', 1, 1.6), Ve = q.on('verliest', 1, 0.5); const ank = b33_cellen(ctx, t, lerp(0.95, 0.5, V), { omgeving: 'zout' });
    metaText(ctx, 'IN ZOUT · NIET OP SCHAAL', 60, 100, C.goud, 'left', 26);
    B33_laag(ctx, q.on('Gaat', 1, 0.4) * (1 - q.on('andersom', 1, 0.4)), () => { tag(ctx, 'meeste water', ank[1].cx, ank[1].cy + 12, C.teal, 1); tag(ctx, 'meeste opgeloste stof', 960, 120, C.line, 1); });
    B33_laag(ctx, q.on('andersom', 1, 0.5), () => ank.forEach((A, i) => { const u = ((t * 0.7 + i * 0.3) % 1); for (const d of [-1, 1]) pijl(ctx, A.cx, A.cy + d * lerp(150, 230, u), A.cx, A.cy + d * lerp(230, 300, u), C.teal, Math.min(1, Math.sin(u * Math.PI) * 2.5), 6, 20); }));
    B33_laag(ctx, V, () => naamBij(ctx, 'vacuole', 'krimpt', ank[0].vacuole[0], ank[0].vacuole[1] + 10, 1, 'center'));
    B33_laag(ctx, q.on('slap', 1, 0.5) * (1 - q.on('plasje', 1, 0.4)), () => tag(ctx, 'slap', ank[2].cx, 800, C.koraal, 1));
    const Pl = q.on('plasje', 1, 0.5); B33_laag(ctx, Pl, () => { roundRect(ctx, 1630, 560, 250, 190, 16); ctx.save(); ctx.clip(); b33_keuken(ctx, 700, { raam: false, tegel: 300 }); b33_kom(ctx, 1745, 640, 180, { zout: 1, plas: 1, slap: 1 }); ctx.restore();
      roundRect(ctx, 1630, 560, 250, 190, 16); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.stroke(); }); },
  s18(ctx, t, q) { const G = q.on('gewoon', 1, 0.6), Ce = q.on('celwand', 1, 0.5), Di = q.on('dierlijke', 1, 0.5), Kn = q.on('knappen', 1, 0.5), Pc = q.on('plantencel', 1, 0.5);
    const vac = lerp(0.5, 1.02, ramp(t, q.at('gewoon') + 0.3, 2.2)); const ank = b33_cellen(ctx, t, vac, { omgeving: G > 0.5 ? 'water' : 'zout', omgA: G > 0.5 ? G : 1 - G * 2, wandGlow: Ce });
    metaText(ctx, G > 0.5 ? 'IN GEWOON WATER · NIET OP SCHAAL' : 'IN ZOUT · NIET OP SCHAAL', 60, 100, C.goud, 'left', 26);
    B33_laag(ctx, ramp(t, 0.1, 0.4) * (1 - Di * 0.5), () => ank.forEach((A, i) => { const u = ((t * 0.7 + i * 0.3) % 1); for (const d of [-1, 1]) pijl(ctx, A.cx, A.cy + d * lerp(310, 250, u), A.cx, A.cy + d * lerp(250, 190, u), C.teal, Math.min(1, 0.4 + Math.sin(u * Math.PI) * 2), 7, 22); }));
    // klein icoon rechtsboven: een dierlijke cel (zonder celwand) zwelt en kan knappen
    B33_laag(ctx, Di * (1 - Ce), () => { const ix = 1755, iy = 440, R = 100; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, R, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
      const g = 1 + 0.22 * ramp(t, q.at('dierlijke'), 1.6); dierlijkeCel(ctx, ix, iy, 72 * g, 60 * g, { t, toonMito: false });
      if (Kn > 0) { ctx.strokeStyle = rgba('#F2F2EE', Kn); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ix + 72 * g * 0.7, iy - 60 * g * 0.72); ctx.lineTo(ix + 72 * g * 0.82, iy - 60 * g * 0.5); ctx.lineTo(ix + 72 * g * 0.76, iy - 60 * g * 0.35); ctx.lineTo(ix + 72 * g * 0.92, iy - 60 * g * 0.2); ctx.stroke(); }
      ctx.restore(); metaText(ctx, 'DIERLIJKE CEL', ix, iy + R + 36, C.text2, 'center', 26); });
    B33_laag(ctx, Ce, () => naamBij(ctx, 'celwand', '', ank[0].cx - 225 + 4, ank[0].cy - 272, 1, 'left'));
    B33_laag(ctx, q.on('stevig', 2, 0.5), () => tag(ctx, 'stevig', ank[2].cx, 800, C.groen, 1)); },

  // ---------- Samenvatting ----------
  s19(ctx, t, q) { bg(ctx, 'schema'); const D = ramp(t, 0.1, 0.5), M = q.on('celmembraan', 1, 0.5), O = q.on('Water', 1, 0.5);
    card(ctx, 110, 90, 520, 230, 'diffusie', 'van hoog naar laag', D, C.goud);
    card(ctx, 700, 90, 520, 230, 'halfdoorlatend', 'water wel, zout niet', M, C.teal);
    card(ctx, 1290, 90, 520, 230, 'osmose', 'water naar de meeste opgeloste stof', O, C.groen);
    const P = q.on('celmembraan', 1, 0.8); B33_laag(ctx, P, () => { plantenCel(ctx, 700, 620, 300, 340, { t, toonBladgroen: false, vacFill: 0.5 }); plantenCel(ctx, 1220, 620, 300, 340, { t, toonBladgroen: false, vacFill: 0.93 });
      b33_vacDeeltjes(ctx, 718, 634, 50, 56, 4, t); b33_vacDeeltjes(ctx, 1238, 634, 92, 104, 4, t);
      metaText(ctx, 'IN ZOUT · SLAP', 700, 425, C.koraal, 'center', 28); metaText(ctx, 'IN WATER · STEVIG', 1220, 425, C.groen, 'center', 28); }); },

  // ---------- Raadsel ----------
  s20(ctx, t, q) { b33_tafel(ctx, 740); const Vo = q.on('volgende', 1, 0.5), ochtend = t >= q.at('volgende') - 0.1;
    beker(ctx, 600, 240, 330, 500, { vulling: 0.82, kleur: C.teal, kleurA: 0.13, rand: '#AFC0D0' });
    const Rz = q.on('rozijn', 1, 0.5); b33_rozijn(ctx, 765, 712 - (ochtend ? 9 : 0), 21, ochtend ? 1 - ramp(t, q.at('volgende'), 1.4) : 1, { a: Rz });
    B33_laag(ctx, Rz * (1 - Vo), () => naamBij(ctx, 'rozijn', '± 1 cm', 738, 690, 1, 'right'));
    if (ochtend) metaText(ctx, 'DE VOLGENDE OCHTEND', 120, 120, C.goud, 'left', 30); else B33_laag(ctx, q.on('nacht', 1, 0.5), () => metaText(ctx, 'EEN NACHT IN GEWOON WATER', 120, 120, C.goud, 'left', 30));
    b33_puzzel(ctx, 1080, 200, 720, 'RAADSEL', 'Waarom is de rozijn', 'nu dik en rond?', q.on('Hoe', 1, 0.5)); }
});
