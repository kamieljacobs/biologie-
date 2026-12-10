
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

// ===== Basis biologie blok 4 Energie: stofsymbolen en vergelijkingsstrook (gedeeld door 4.1, 4.2, 4.3) =====
// Vaste kleuren (reeksbrief blok 4): glucose oker zeshoek · zuurstof teal 2 bolletjes · koolstofdioxide grijs 3 bolletjes
// (midden donker = koolstof) · water lichtblauwe druppel · licht goud stralen · energie koraal flits.
// Symbolen, níet op schaal: nooit naast een organel alsof ze even groot zijn. r = straal in px (± 14–40).
const BB_WATER = '#7FB6E6';
function _bbBol(ctx, x, y, r, kleur, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = kleur; ctx.fill();
  ctx.lineWidth = Math.max(1.2, r * 0.12); ctx.strokeStyle = rgba('#0D1420', 0.55); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.32, r * 0.28, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.22); ctx.fill(); ctx.restore(); }
function molGlucose(ctx, x, y, r = 22, o = {}) { const { a = 1, rot = 0 } = o; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3 + Math.PI / 6; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath();
  ctx.fillStyle = C.oker; ctx.fill(); ctx.lineWidth = Math.max(1.5, r * 0.12); ctx.strokeStyle = rgba('#0D1420', 0.55); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.18); ctx.fill(); ctx.restore(); }
function molZuurstof(ctx, x, y, r = 14, o = {}) { const { a = 1, rot = 0 } = o; const dx = Math.cos(rot) * r * 0.8, dy = Math.sin(rot) * r * 0.8;
  _bbBol(ctx, x - dx, y - dy, r, C.teal, a); _bbBol(ctx, x + dx, y + dy, r, C.teal, a); }
function molCO2(ctx, x, y, r = 13, o = {}) { const { a = 1, rot = 0 } = o; const dx = Math.cos(rot) * r * 1.55, dy = Math.sin(rot) * r * 1.55;
  _bbBol(ctx, x - dx, y - dy, r * 0.85, '#B9C1CE', a); _bbBol(ctx, x + dx, y + dy, r * 0.85, '#B9C1CE', a); _bbBol(ctx, x, y, r, '#4A5568', a); }
function molWater(ctx, x, y, r = 16, o = {}) { const { a = 1 } = o; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath();
  ctx.moveTo(x, y - r * 1.5); ctx.bezierCurveTo(x + r * 0.35, y - r * 0.9, x + r, y - r * 0.2, x + r, y + r * 0.25); ctx.arc(x, y + r * 0.25, r, 0, Math.PI); ctx.bezierCurveTo(x - r, y - r * 0.2, x - r * 0.35, y - r * 0.9, x, y - r * 1.5); ctx.closePath();
  ctx.fillStyle = BB_WATER; ctx.fill(); ctx.lineWidth = Math.max(1.2, r * 0.1); ctx.strokeStyle = rgba('#0D1420', 0.5); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - r * 0.35, y + r * 0.05, r * 0.18, r * 0.32, 0.3, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.35); ctx.fill(); ctx.restore(); }
function lichtStralen(ctx, x, y, len = 120, o = {}) { const { a = 1, t = 0, n = 3, hoek = 0.6 } = o; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 34; ctx.save(); ctx.translate(x + Math.cos(hoek + Math.PI / 2) * off, y + Math.sin(hoek + Math.PI / 2) * off); ctx.rotate(hoek); ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40, px = -len + u * len, py = Math.sin(u * 12 - t * 6 + k) * 7; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-16, -10); ctx.moveTo(0, 0); ctx.lineTo(-16, 10); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function energieFlits(ctx, x, y, r = 22, o = {}) { const { a = 1 } = o; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath();
  ctx.moveTo(x + r * 0.15, y - r); ctx.lineTo(x - r * 0.55, y + r * 0.12); ctx.lineTo(x - r * 0.02, y + r * 0.12); ctx.lineTo(x - r * 0.2, y + r); ctx.lineTo(x + r * 0.6, y - r * 0.18); ctx.lineTo(x + r * 0.05, y - r * 0.18); ctx.closePath();
  ctx.fillStyle = C.koraal; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba('#0D1420', 0.5); ctx.stroke(); ctx.restore(); }
// stof(ctx, naam, x, y, r): één aanroep voor alle symbolen; naam = glucose|zuurstof|koolstofdioxide|water|licht|energie
function stof(ctx, naam, x, y, r = 20, o = {}) { ({ glucose: molGlucose, zuurstof: molZuurstof, koolstofdioxide: molCO2, water: molWater, energie: energieFlits })[naam]
  ? ({ glucose: molGlucose, zuurstof: molZuurstof, koolstofdioxide: molCO2, water: molWater, energie: energieFlits })[naam](ctx, x, y, naam === 'zuurstof' || naam === 'koolstofdioxide' ? r * 0.7 : r, o)
  : lichtStralen(ctx, x + r * 2, y, r * 3, Object.assign({ n: 1, hoek: 0 }, o)); }
// Woordvergelijking als vaste strook (4.1 en 4.2 spiegelen elkaar): links/rechts = lijst stofnamen; boven = tekst op de pijl.
// u (0..1) bouwt de strook op van links naar rechts; o.toon = per naam 0..1 extra (bv. oplichten).
function vergelijking(ctx, cx, cy, links, rechts, boven = '', o = {}) { const { a = 1, u = 1, schaal = 1, namen = true, onder = '' } = o;
  const vak = 210 * schaal, plus = 52 * schaal, pijlB = 240 * schaal;
  const delen = [...links.flatMap((n, i) => i ? ['+', n] : [n]), '→', ...rechts.flatMap((n, i) => i ? ['+', n] : [n])];
  const bw = delen.reduce((s, d) => s + (d === '+' ? plus : d === '→' ? pijlB : vak), 0); let x = cx - bw / 2; const n = delen.length;
  ctx.save(); ctx.globalAlpha *= a;
  delen.forEach((d, i) => { const ui = clamp(u * n - i, 0, 1); const b = d === '+' ? plus : d === '→' ? pijlB : vak; const mx = x + b / 2;
    if (ui > 0) { ctx.save(); ctx.globalAlpha *= ui;
      if (d === '+') text(ctx, '+', mx, cy + 12 * schaal, `600 ${44 * schaal}px ${F.tekst}`, C.text2, 'center');
      else if (d === '→') { ctx.strokeStyle = C.text; ctx.lineWidth = 4 * schaal; ctx.beginPath(); ctx.moveTo(x + 18 * schaal, cy); ctx.lineTo(x + b - 18 * schaal, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + b - 18 * schaal, cy); ctx.lineTo(x + b - 38 * schaal, cy - 13 * schaal); ctx.moveTo(x + b - 18 * schaal, cy); ctx.lineTo(x + b - 38 * schaal, cy + 13 * schaal); ctx.stroke();
        if (boven) text(ctx, boven, mx, cy - 22 * schaal, `600 ${26 * schaal}px ${F.tekst}`, C.goud, 'center');
        if (onder) text(ctx, onder, mx, cy + 44 * schaal, `500 ${24 * schaal}px ${F.tekst}`, C.text2, 'center'); }
      else { const ex = (o.toon && o.toon[d]) || 0; stof(ctx, d, mx, cy - 18 * schaal, 26 * schaal * (1 + 0.15 * ex));
        if (namen) text(ctx, d, mx, cy + 46 * schaal, `600 ${24 * schaal}px ${F.tekst}`, ex > 0.5 ? C.goud : C.text, 'center'); }
      ctx.restore(); }
    x += b; });
  ctx.restore(); }
// ===== Basis biologie 4.1 Fotosynthese — eigen tekeningen (10 dec 2026) =====
// Wilg (treurwilg-achtig: stam, takken, hangende twijgen), pot met aarde, weegschaal, gieter, huis, boterham,
// klaslokaal als doos in perspectief, blad (lancetvormig, nerven), bladweefsel met plantencellen, kast met kamerplant,
// kalender, zak potgrond. Stofsymbolen en plantenCel komen uit engine/teken_basis.js.

const B41 = { stam: '#6B5440', stamL: '#8A6E54', kroon: '#3F7A4E', kroonL: '#5FA86E', twijg: '#7FC48F', gras: '#3A5540', grasV: '#2F4A3A',
  pot: '#9A5E3E', potL: '#B8775A', aarde: '#4A3A2C', aardeL: '#5E4A38', hout: '#6B5440', houtL: '#8A6E54', geel: '#D9C25A', bruin: '#8C5A3A' };

function B41_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); } // Micro zonder korrel
function B41_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// Macro-achtergrond: vlakke lucht en gras (C3), geen korrel
function B41_buiten(ctx, grondY) { ctx.fillStyle = C.bgMacroSky || '#1E2E4A'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = B41.grasV; ctx.beginPath(); ctx.moveTo(0, grondY - 30); ctx.bezierCurveTo(500, grondY - 70, 1200, grondY - 10, 1920, grondY - 50); ctx.lineTo(1920, H); ctx.lineTo(0, H); ctx.fill();
  ctx.fillStyle = B41.gras; ctx.fillRect(0, grondY, W, H - grondY); }

// Wilg. x = voet van de stam, g = grondlijn, Hh = hoogte in px. o.nieuw (0..1): nieuwe takjes in oker. o.wortels: niet (bomen zonder wortels in landschap)
function B41_wilg(ctx, x, g, Hh, o = {}) { const { a = 1, t = 0, nieuw = 0, blad = 1, dimBlad = 1 } = o; if (a <= 0.01) return {}; ctx.save(); ctx.globalAlpha *= a;
  const s = Hh / 800, kx = x, ky = g - Hh * 0.62; // midden van de kroon
  const tw = Math.max(3, 46 * s); // stamdikte
  ctx.fillStyle = B41.stam; ctx.beginPath(); ctx.moveTo(x - tw * 0.75, g); ctx.bezierCurveTo(x - tw * 0.5, g - Hh * 0.15, x - tw * 0.55, g - Hh * 0.3, x - tw * 0.4, g - Hh * 0.42);
  ctx.lineTo(x + tw * 0.4, g - Hh * 0.42); ctx.bezierCurveTo(x + tw * 0.55, g - Hh * 0.3, x + tw * 0.5, g - Hh * 0.15, x + tw * 0.75, g); ctx.closePath(); ctx.fill();
  // hoofdtakken
  const takken = [[-0.38, 0.9], [-0.18, 0.98], [0.05, 1.0], [0.24, 0.95], [0.4, 0.86]];
  ctx.strokeStyle = B41.stam; ctx.lineCap = 'round';
  takken.forEach(([dx, h], i) => { ctx.lineWidth = Math.max(2, tw * 0.42); ctx.beginPath(); ctx.moveTo(x, g - Hh * 0.4); ctx.quadraticCurveTo(x + dx * Hh * 0.25, g - Hh * 0.7, x + dx * Hh * 0.55, g - Hh * h * 0.93); ctx.stroke(); });
  // kroon (vlakken, twee tinten)
  const R = Hh * 0.47;
  ctx.save(); ctx.globalAlpha *= dimBlad;
  ctx.fillStyle = B41.kroon; for (let i = 0; i < 9; i++) { const an = Math.PI * (1.05 + i * 0.11), rr = R * (0.72 + 0.12 * hash(i + 3)); ctx.beginPath(); ctx.ellipse(kx + Math.cos(an) * R * 0.45, ky + Math.sin(an) * R * 0.32 + R * 0.05, rr * 0.55, rr * 0.42, 0, 0, 6.283); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(kx, ky + R * 0.05, R * 0.98, R * 0.62, 0, 0, 6.283); ctx.fill();
  // hangende twijgen
  const n = 34; for (let i = 0; i < n; i++) { const u = i / (n - 1), sx = kx + (u - 0.5) * R * 1.9, top = ky - R * 0.55 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.5) * 2, 2))) + R * 0.1;
    const len = R * (0.75 + 0.35 * hash(i * 7)) * (0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.5) * 2, 2)))), sway = Math.sin(t * 0.8 + i) * 6 * s;
    ctx.strokeStyle = i % 3 ? B41.kroonL : B41.twijg; ctx.lineWidth = Math.max(1.2, 9 * s); ctx.beginPath(); ctx.moveTo(sx, top); ctx.bezierCurveTo(sx + (u - 0.5) * R * 0.5, top + len * 0.3, sx + (u - 0.5) * R * 0.4 + sway, top + len * 0.7, sx + (u - 0.5) * R * 0.35 + sway * 1.5, Math.min(g - 6 * s, top + len)); ctx.stroke(); }
  ctx.restore();
  // nieuwe takjes (bouwstof uit glucose): okerkleurige twijgen aan de buitenkant van de kroon
  if (nieuw > 0) { ctx.save(); ctx.globalAlpha *= nieuw; ctx.strokeStyle = C.oker; ctx.lineWidth = Math.max(2, 12 * s); ctx.lineCap = 'round';
    [[-0.85, -0.1], [-0.55, -0.55], [0, -0.66], [0.55, -0.55], [0.88, -0.08]].forEach(([u, v], i) => { const bx = kx + u * R, by = ky + v * R; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + u * R * 0.18, by - R * 0.12, bx + u * R * 0.26, by - R * 0.02 + R * 0.25); ctx.stroke();
      for (let k = 0; k < 4; k++) { const px = bx + u * R * 0.07 * k, py = by - R * 0.06 + k * R * 0.05; ctx.fillStyle = C.oker; ctx.beginPath(); ctx.ellipse(px + 8 * s, py, 14 * s, 5 * s, u > 0 ? 0.6 : -0.6, 0, 6.283); ctx.fill(); } });
    ctx.restore(); }
  ctx.restore();
  return { kroon: [kx, ky], R, stamTop: [x, g - Hh * 0.42], blad: [kx + R * 0.6, ky + R * 0.2], top: ky - R * 0.62 };
}

// klein wilgje (stekje → boompje van 3 m) in een pot; groei 0..1
function B41_potWilg(ctx, x, g, pxm, groei, o = {}) { // pxm = pixels per meter; pot staat op g
  const potH = 0.42 * pxm, potW = 0.62 * pxm, aY = g - potH * 0.88; // aardelijn
  const Hh = lerp(0.5, 3.0, groei) * pxm;
  if (groei < 0.12) { // stekje: rechte tak met een paar blaadjes
    ctx.save(); ctx.globalAlpha *= (o.a == null ? 1 : o.a); ctx.strokeStyle = B41.stam; ctx.lineWidth = Math.max(3, pxm * 0.025); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, aY + potH * 0.2); ctx.lineTo(x + 3, aY - Hh); ctx.stroke();
    for (let i = 0; i < 6; i++) { const y = aY - Hh * (0.35 + i * 0.11), sd = i % 2 ? 1 : -1; ctx.fillStyle = B41.kroonL; ctx.beginPath(); ctx.ellipse(x + sd * pxm * 0.05, y, pxm * 0.06, pxm * 0.015, sd * 0.7, 0, 6.283); ctx.fill(); } ctx.restore(); }
  else B41_wilg(ctx, x, aY, Hh, o);
  B41_pot(ctx, x, g, potW, potH, o.a);
  return { aarde: [x, aY + potH * 0.15], pot: [x, g - potH / 2], top: aY - Hh, Hh, aY, potW, potH, kroon: [x, aY - Hh * 0.62], R: Hh * 0.47 };
}
function B41_pot(ctx, x, g, w, h, a = 1) { ctx.save(); ctx.globalAlpha *= (a == null ? 1 : a);
  ctx.beginPath(); ctx.moveTo(x - w / 2, g - h); ctx.lineTo(x + w / 2, g - h); ctx.lineTo(x + w * 0.38, g); ctx.lineTo(x - w * 0.38, g); ctx.closePath(); shape(ctx, B41.pot, B41.potL, 1.5);
  ctx.beginPath(); ctx.ellipse(x, g - h, w / 2, h * 0.1, 0, 0, 6.283); shape(ctx, B41.aarde, B41.potL, 1.5);
  ctx.fillStyle = B41.aardeL; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(x + (hash(i) - 0.5) * w * 0.8, g - h + (hash(i + 9) - 0.5) * h * 0.1, Math.max(1.5, w * 0.012), 0, 6.283); ctx.fill(); }
  ctx.restore(); }

// weegschaal (plateau met display) — toont het getal dat de stem noemt
function B41_weegschaal(ctx, x, y, w, tekst, a = 1, kleur = C.text) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y, w, 26, 6); shape(ctx, '#3A4A68', '#8FA0B5', 1.5);
  roundRect(ctx, x - w / 2 + 10, y + 26, w - 20, 40, 8); shape(ctx, '#2A3A58', '#8FA0B5', 1.5);
  if (tekst) { roundRect(ctx, x - 90, y + 32, 180, 30, 5); shape(ctx, '#0D1420', null); text(ctx, tekst, x, y + 56, fMeta(26), kleur, 'center'); }
  ctx.restore(); }

// gieter, schenkend (giet 0..1) met waterdruppels
function B41_gieter(ctx, x, y, s, giet = 0, t = 0, a = 1, vol = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.35 * giet);
  ctx.fillStyle = '#5B8CC9'; ctx.strokeStyle = lighten('#5B8CC9', 0.3); ctx.lineWidth = 2;
  roundRect(ctx, -60, -50, 120, 90, 14); ctx.fill(); ctx.stroke();
  if (vol > 0) { ctx.save(); roundRect(ctx, -60, -50, 120, 90, 14); ctx.clip(); ctx.fillStyle = BB_WATER; ctx.fillRect(-60, -50 + 90 * (1 - 0.85 * vol), 120, 90); ctx.strokeStyle = '#FFFFFF'; ctx.globalAlpha *= 0.5; ctx.beginPath(); ctx.moveTo(-60, -50 + 90 * (1 - 0.85 * vol)); ctx.lineTo(60, -50 + 90 * (1 - 0.85 * vol)); ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-58, 10); ctx.lineTo(-150, -48); ctx.lineTo(-146, -58); ctx.lineTo(-56, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-150, -54, 10, 16, -0.5, 0, 6.283); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(10, -52, 40, Math.PI, 0); ctx.stroke();
  ctx.restore();
  if (giet > 0.3) { for (let i = 0; i < 6; i++) { const u = ((t * 1.4 + i / 6) % 1); const dx = x - 160 * s - 8 * s, dy = y + (-40 + u * 160) * s; molWater(ctx, dx - 14 * s * Math.sin(i), dy, 8 * s, { a: a * (1 - u) }); } }
}

function B41_huis(ctx, x, g, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const w = h * 0.75, mh = h * 0.62;
  ctx.beginPath(); ctx.rect(x - w / 2, g - mh, w, mh); shape(ctx, '#4B5878', '#6A7898', 1.5);
  ctx.beginPath(); ctx.moveTo(x - w / 2 - 14, g - mh); ctx.lineTo(x, g - h); ctx.lineTo(x + w / 2 + 14, g - mh); ctx.closePath(); shape(ctx, '#7A4A3A', '#9A6A5A', 1.5);
  ctx.fillStyle = '#E0B64A'; ctx.globalAlpha *= 0.55; [[-0.25, 0.3], [0.25, 0.3], [-0.25, 0.62]].forEach(([u, v]) => ctx.fillRect(x + u * w - w * 0.09, g - mh + v * mh - w * 0.09, w * 0.18, w * 0.16));
  ctx.globalAlpha /= 0.55; ctx.fillStyle = '#2A3446'; ctx.fillRect(x + w * 0.16, g - mh * 0.38, w * 0.18, mh * 0.38); ctx.restore(); }

function B41_boterham(ctx, x, y, s, hap = 0) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); roundRect(ctx, -s / 2, -s / 2, s, s, s * 0.18); shape(ctx, '#C9A35C', '#8C6A3A', Math.max(1, s * 0.06));
  ctx.beginPath(); roundRect(ctx, -s * 0.38, -s * 0.38, s * 0.76, s * 0.76, s * 0.12); ctx.fillStyle = '#EAD7A8'; ctx.fill();
  if (hap > 0) { ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(s * 0.5, -s * 0.5, s * 0.32 * hap, 0, 6.283); ctx.fill(); }
  ctx.restore(); }

// klaslokaal als doos in perspectief (8 × 7 × 3 m); pxm = pixels per meter; geeft hoeken terug
function B41_lokaal(ctx, x0, g, pxm, a = 1, vul = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const w = 8 * pxm, h = 3 * pxm, dx = 2.2 * pxm, dy = -1.4 * pxm; // diepte 7 m, schuin naar achteren
  const F = [[x0, g], [x0 + w, g], [x0 + w, g - h], [x0, g - h]], B = F.map(p => [p[0] + dx, p[1] + dy]);
  // vloer en achterwand
  ctx.beginPath(); ctx.moveTo(...F[0]); ctx.lineTo(...F[1]); ctx.lineTo(...B[1]); ctx.lineTo(...B[0]); ctx.closePath(); ctx.fillStyle = '#2A3A58'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(...B[0]); ctx.lineTo(...B[1]); ctx.lineTo(...B[2]); ctx.lineTo(...B[3]); ctx.closePath(); ctx.fillStyle = '#22314C'; ctx.fill();
  // bord en raam op de achterwand
  ctx.fillStyle = '#2F4A3A'; ctx.fillRect(B[0][0] + w * 0.12, B[3][1] + h * 0.25, w * 0.34, h * 0.35);
  ctx.fillStyle = rgba('#86C3E8', 0.25); ctx.fillRect(B[0][0] + w * 0.62, B[3][1] + h * 0.2, w * 0.25, h * 0.45);
  if (vul > 0) { ctx.save(); ctx.globalAlpha *= vul; ctx.fillStyle = rgba(C.teal, 0.12); ctx.beginPath(); ctx.moveTo(...F[0]); ctx.lineTo(...F[1]); ctx.lineTo(...B[1]); ctx.lineTo(...B[2]); ctx.lineTo(...B[3]); ctx.lineTo(...F[3]); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = '#8FA0B5'; ctx.lineWidth = 2; ctx.setLineDash([]);
  [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(...B[i]); ctx.lineTo(...B[j]); ctx.stroke(); });
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(...F[i]); ctx.lineTo(...B[i]); ctx.stroke(); }
  [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(...F[i]); ctx.lineTo(...F[j]); ctx.stroke(); });
  ctx.restore(); return { F, B, w, h }; }

// blad (lancetvormig, wilg): midden x,y, lengte L, hoek rot; o.licht = goud rand (0..1)
function B41_blad(ctx, x, y, L, rot = 0, o = {}) { const { a = 1, licht = 0, kleur = B41.kroonL } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const b = L * 0.16; ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L * 0.3, -b * 1.3, L * 0.2, -b * 1.1, L / 2, 0); ctx.bezierCurveTo(L * 0.2, b * 1.1, -L * 0.3, b * 1.3, -L / 2, 0); ctx.closePath();
  shape(ctx, kleur, lighten(kleur, 0.3), 1.5);
  ctx.strokeStyle = lighten(kleur, 0.35); ctx.lineWidth = Math.max(1, L * 0.008); ctx.beginPath(); ctx.moveTo(-L / 2 - L * 0.06, 0); ctx.lineTo(L * 0.46, 0); ctx.stroke();
  ctx.lineWidth = Math.max(0.8, L * 0.004); for (let i = 1; i < 9; i++) { const u = -0.4 + i * 0.09, px = u * L; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, 0); ctx.quadraticCurveTo(px + L * 0.04, sd * b * 0.5, px + L * 0.08, sd * b * 0.8 * (1 - Math.abs(u) * 1.3)); ctx.stroke(); } }
  if (licht > 0) { ctx.globalAlpha *= licht; ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L * 0.3, -b * 1.3, L * 0.2, -b * 1.1, L / 2, 0); ctx.bezierCurveTo(L * 0.2, b * 1.1, -L * 0.3, b * 1.3, -L / 2, 0); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore(); }

// bladweefsel: rij langwerpige plantencellen (palissade) met plantenCel uit teken_basis.js; cx,cy midden, cw celbreedte
function B41_bladweefsel(ctx, cx, cy, cw, t = 0, o = {}) { const ch = cw * 1.45, ank = [];
  for (let r = -1; r <= 1; r++) for (let c = -2; c <= 2; c++) { const x = cx + c * cw + (r % 2 ? cw * 0.5 : 0), y = cy + r * ch;
    ank.push({ x, y, a: plantenCel(ctx, x, y, cw - 4, ch - 4, { t, toonMito: false, focus: o.focus || null }) }); }
  return ank; }

// kamerplant in pot: slap (0..1) laat bladeren hangen en geel worden
function B41_kamerplant(ctx, x, g, s, slap = 0, a = 1) { const ank = { blad: [x + 0.15 * s, g - s * 1.9] }; if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  const kl = slap > 0 ? (() => { const A = [0x5F, 0xA8, 0x6E], B = [0xD9, 0xC2, 0x5A]; return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * slap)).join(',') + ')'; })() : B41.kroonL;
  const steel = [[-0.5, 1.0], [-0.2, 1.25], [0.15, 1.15], [0.45, 0.95], [0, 0.8]];
  steel.forEach(([dx, h], i) => { const tx = x + dx * s * (1 + slap * 0.35), ty = g - s * 0.75 - h * s * (1 - slap * 0.55);
    ctx.strokeStyle = slap > 0.5 ? '#9A9A5A' : '#4F8F5E'; ctx.lineWidth = s * 0.035; ctx.beginPath(); ctx.moveTo(x, g - s * 0.7); ctx.quadraticCurveTo(x + dx * s * 0.3, ty + s * 0.2 * slap, tx, ty); ctx.stroke();
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(dx * 1.2 + slap * (dx < 0 ? -1.4 : 1.4) + (dx === 0 ? slap * 1.5 : 0)); ctx.beginPath(); ctx.ellipse(0, -s * 0.16, s * 0.12, s * 0.2, 0, 0, 6.283);
    ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.34); ctx.stroke(); ctx.restore(); });
  B41_pot(ctx, x, g, s * 0.62, s * 0.7, 1); ctx.restore(); return ank; }

function B41_kalender(ctx, x, y, s, tekst, sub, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - s / 2, y - s / 2, s, s * 1.05, 12); shape(ctx, '#F2F2EE', '#9AA3B2', 2);
  roundRect(ctx, x - s / 2, y - s / 2, s, s * 0.26, 12); ctx.fillStyle = C.koraal; ctx.fill(); ctx.fillRect(x - s / 2, y - s / 2 + s * 0.14, s, s * 0.12);
  text(ctx, tekst, x, y + s * 0.25, fTitel(s * 0.42), '#121A26', 'center'); if (sub) text(ctx, sub, x, y + s * 0.45, fMeta(Math.max(18, s * 0.11)), '#121A26', 'center'); ctx.restore(); }

function B41_zak(ctx, x, g, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(x - s * 0.4, g); ctx.lineTo(x - s * 0.45, g - s * 0.95); ctx.quadraticCurveTo(x, g - s * 1.08, x + s * 0.45, g - s * 0.95); ctx.lineTo(x + s * 0.4, g); ctx.closePath(); shape(ctx, '#5A7A4A', '#7A9A6A', 2);
  ctx.beginPath(); ctx.ellipse(x, g - s * 0.38, s * 0.22, s * 0.14, 0, 0, 6.283); ctx.fillStyle = B41.aarde; ctx.fill(); text(ctx, 'potgrond', x, g - s * 0.66, fTekst(Math.max(22, s * 0.17), 700), '#F2F2EE', 'center'); ctx.restore(); }

// kast (vooraanzicht): open 0..1 = deur open; binnen donker
function B41_kast(ctx, x, y, w, h, open, inhoud) { roundRect(ctx, x, y, w, h, 8); shape(ctx, B41.hout, B41.houtL, 2);
  ctx.fillStyle = '#0B1018'; ctx.fillRect(x + 16, y + 16, w - 32, h - 32); ctx.fillStyle = B41.houtL; ctx.fillRect(x + 16, y + h * 0.62, w - 32, 12);
  if (inhoud) { ctx.save(); ctx.beginPath(); ctx.rect(x + 16, y + 16, w - 32, h - 32); ctx.clip(); inhoud(y + h * 0.62); ctx.restore(); }
  // deur: scharnier links; dicht = vlak over de opening, open = smal paneel links
  const dw = (w - 24) * (1 - open * 0.85); ctx.beginPath(); ctx.rect(x + 12 - (open > 0 ? (w - 24) * 0.0 : 0), y + 12, dw, h - 24); shape(ctx, '#7A6248', B41.houtL, 2);
  if (open < 0.5) { ctx.fillStyle = '#C9A35C'; ctx.beginPath(); ctx.arc(x + 12 + dw - 28, y + h / 2, 9, 0, 6.283); ctx.fill(); } }

// figurant onderzoeker (17e eeuw): Joost uit het castboek in een lange donkere jas met witte kraag
if (typeof CAST !== 'undefined' && CAST.joost) CAST.joost.garderobe = Object.assign({}, CAST.joost.garderobe || {}, { b41: { top: 'labjas', topKleur: '#3A3030', topAccent: '#2C2424', binnen: '#E8E2D4', broek: '#2E2620', schoen: '#2A2420', schoenAccent: '#1E1A16', accessoire: [] } }); // lange donkere jas tot de knie met witte kraag, geen bril (± 1640)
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
