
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
// castboek heeft circ() nodig
function circ(ctx,x,y,r,fill,stroke,lw=1.5){ ctx.beginPath(); ctx.arc(x,y,r,0,6.283); if(fill){ctx.fillStyle=fill;ctx.fill();} if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();} }
// ===== Anatomie — realistisch lichaam met organen (21 okt 2026) =====
// Vervangt het oude 'poppetje' (rond hoofd, blokkenlijf) in lichaamskaarten. Vooraanzicht van een tiener,
// echte verhoudingen (hoofd = 1/7,3 van de lengte), organen op hun echte plek (hart en maag links in het lichaam
// = rechts in beeld, lever rechts in het lichaam = links in beeld).
// Gebruik: zet BODY = {cx, yb, h} (midden, voeten, lengte) en roep bodyOrgans({...}) aan, zelfde sleutels als vroeger:
//   sil (lichaam), zenuw, spijs, adem, bloed, uitsch, skelet, spier, afweer, hormoon, voortpl (0..1), t, beat, breath
// Losse organen (met gloed als ze oplichten): liver, pancreas, mouth, skull, skin, eyes, nose, testes, spleen.
// AP(x,y): hoofdhoogte-coördinaten (x vanaf het midden, y vanaf de kruin, voeten op 7,3) → pixels.

const ANA = { huid:'#D9A982', huidS:'#BF8C66', haar:'#4A2E1E', ink:'#3A2418', short:'#3F5F86',
  brein:'#E7B2BC', breinS:'#C98C99', long:'#E8A2A8', longS:'#C9787F', hart:'#B8333B', hartL:'#D9555B',
  slag:'#D04A44', ader:'#5677C2', lever:'#8E3B32', leverL:'#A84E43', gal:'#6E9A4A', maag:'#E39C8A', maagS:'#C67D6C',
  darm:'#EDB79F', darmS:'#C98C74', dik:'#D9967A', dikS:'#B67459', alv:'#E9C27E', milt:'#7D3A52', nier:'#9B3D3A', nierL:'#B85450',
  blaas:'#E6C878', urine:'#F0D66A', bot:'#ECE5D3', botS:'#BDB49E', spier:'#B9524C', spierL:'#D47A70', zenuw:'#B79AE6', lymf:'#7CC48A',
  klier:'#E8B84A', baar:'#D9868A', slok:'#D98C80', lucht:'#E6D3C3' };
const AN_H = 7.3;
function AB(){ const HH=BODY.h/AN_H; return { HH, top:BODY.yb-BODY.h, cx:BODY.cx }; }
function AP(x,y){ const b=AB(); return [b.cx+x*b.HH, b.top+y*b.HH]; }
function APs(pts){ return pts.map(p=>AP(p[0],p[1])); }
function AHH(){ return AB().HH; }
// vloeiend pad door punten (Catmull-Rom → Bézier)
function anPath(ctx,P,closed=true){ const n=P.length; ctx.beginPath(); ctx.moveTo(P[0][0],P[0][1]); const N=closed?n:n-1;
  for(let i=0;i<N;i++){ const p0=P[(i-1+n)%n], p1=P[i], p2=P[(i+1)%n], p3=P[(i+2)%n]; const a0=(!closed&&i===0)?p1:p0, a3=(!closed&&i===n-2)?p2:p3;
    ctx.bezierCurveTo(p1[0]+(p2[0]-a0[0])/6, p1[1]+(p2[1]-a0[1])/6, p2[0]-(a3[0]-p1[0])/6, p2[1]-(a3[1]-p1[1])/6, p2[0], p2[1]); }
  if(closed) ctx.closePath(); }
// rechterhelft (x ≥ 0, van boven naar beneden) → hele omtrek, gespiegeld
function anSym(R){ const L=R.slice().reverse().filter(p=>p[0]!==0).map(p=>[-p[0],p[1]]); return R.concat(L); }
function anMir(pts,s){ return pts.map(p=>[p[0]*s,p[1]]); }
function anGlow(color,g){ if(g>0.01){ ctx.shadowColor=color; ctx.shadowBlur=26*g; } }
function anShape(pts,fill,stroke,lw=1.5,closed=true,glow=0){ ctx.save(); anGlow(fill,glow); anPath(ctx,APs(pts),closed); ctx.fillStyle=fill; ctx.fill(); ctx.shadowBlur=0; if(stroke){ ctx.strokeStyle=stroke; ctx.lineWidth=lw; ctx.stroke(); } ctx.restore(); }
function anLine(pts,color,w,closed=false,dash=null){ ctx.save(); ctx.strokeStyle=color; ctx.lineWidth=w; ctx.lineCap='round'; ctx.lineJoin='round'; if(dash) ctx.setLineDash(dash); anPath(ctx,APs(pts),closed); ctx.stroke(); ctx.restore(); }
// punt op een polylijn (in px) op fractie u, met lengtes
function anAlong(P,u){ let L=0; const seg=[]; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); seg.push(d); L+=d; }
  let r=clamp(u,0,1)*L; for(let i=0;i<seg.length;i++){ if(r<=seg[i]||i===seg.length-1){ const k=seg[i]?Math.min(1,r/seg[i]):0; return [lerp(P[i][0],P[i+1][0],k), lerp(P[i][1],P[i+1][1],k)]; } r-=seg[i]; } return P[P.length-1]; }
// dichte versie van een vloeiend pad (voor bewegende deeltjes)
function anDense(pts,n=60){ const P=APs(pts), out=[]; const m=P.length; for(let i=0;i<m-1;i++){ const p0=P[Math.max(0,i-1)], p1=P[i], p2=P[i+1], p3=P[Math.min(m-1,i+2)];
  for(let k=0;k<n/m+2;k++){ const s=k/(n/m+2); const s2=s*s, s3=s2*s; const f=(a,b,c,d)=>0.5*((2*b)+(-a+c)*s+(2*a-5*b+4*c-d)*s2+(-a+3*b-3*c+d)*s3); out.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])]); } } out.push(P[m-1]); return out; }

// ---------- het lichaam zelf ----------
const AN_BODY=[[0.15,0.9],[0.17,1.16],[0.3,1.3],[0.6,1.37],[0.86,1.45],[0.99,1.6],[1.06,1.9],[1.1,2.35],[1.14,2.8],[1.2,3.2],[1.25,3.65],[1.27,3.98],[1.33,4.2],[1.34,4.46],[1.27,4.66],[1.17,4.63],[1.12,4.38],[1.09,4.05],[1.03,3.62],[0.97,3.18],[0.93,2.82],[0.89,2.35],[0.85,2.02],[0.79,1.88],[0.73,2.05],[0.7,2.55],[0.63,2.98],[0.68,3.35],[0.76,3.72],[0.75,4.25],[0.66,4.85],[0.56,5.28],[0.57,5.55],[0.6,5.92],[0.52,6.45],[0.42,6.92],[0.48,7.1],[0.47,7.3],[0.2,7.3],[0.17,7.08],[0.22,6.9],[0.16,6.35],[0.13,5.85],[0.13,5.3],[0.1,4.8],[0.07,4.3],[0,4.04]];
const AN_HEAD=[[0,-0.01],[0.22,0.03],[0.36,0.18],[0.39,0.42],[0.36,0.66],[0.28,0.86],[0.14,0.98],[0,1.01]];
const AN_TRUNK=[[0,1.36],[0.55,1.5],[0.64,2.1],[0.6,2.95],[0.65,3.5],[0.45,3.9],[0,3.98]];
function anFigure(a,t=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  const body=APs(anSym(AN_BODY)), head=APs(anSym(AN_HEAD));
  // lijf: schaduwtint, dan de lichte kant er bovenop (licht van links)
  const fillBody=(col,dx)=>{ ctx.save(); ctx.translate(dx,0); anPath(ctx,body); ctx.fillStyle=col; ctx.fill(); anPath(ctx,head); ctx.fill(); ctx.restore(); };
  fillBody(ANA.huidS,0); ctx.save(); anPath(ctx,body); ctx.clip(); fillBody(ANA.huid,-0.07*HH); ctx.restore();
  ctx.save(); anPath(ctx,head); ctx.clip(); fillBody(ANA.huid,-0.06*HH); ctx.restore();
  // oren
  for(const s of [-1,1]){ const [ex,ey]=AP(s*0.385,0.53); ctx.beginPath(); ctx.ellipse(ex,ey,0.06*HH,0.12*HH,0,0,6.283); ctx.fillStyle=s<0?ANA.huid:ANA.huidS; ctx.fill(); }
  // kaaklijn-schaduw, sleutelbeenderen, navel, knieën (zachte lijntjes)
  ctx.save(); ctx.globalAlpha*=0.5; anShape([[-0.2,1.0],[0,1.08],[0.2,1.0],[0.17,1.12],[0,1.17],[-0.17,1.12]],ANA.huidS,null);
  anLine([[-0.62,1.42],[-0.3,1.47],[-0.08,1.43]],ANA.huidS,0.025*HH); anLine([[0.62,1.42],[0.3,1.47],[0.08,1.43]],ANA.huidS,0.025*HH);
  const [nx,ny]=AP(0,3.12); dot(ctx,nx,ny,0.03*HH,ANA.huidS);
  for(const s of [-1,1]) anLine([[s*0.24,5.2],[s*0.33,5.27],[s*0.42,5.2]],ANA.huidS,0.02*HH); ctx.restore();
  // zwembroek
  const SH=[[0,3.48],[0.66,3.44],[0.75,3.72],[0.76,4.0],[0.73,4.32],[0.13,4.36],[0.09,4.12],[0,4.07]];
  ctx.save(); anPath(ctx,body); ctx.clip(); anShape(anSym(SH),ANA.short,null); ctx.globalAlpha*=0.35; anShape([[0.45,3.48],[0.66,3.44],[0.75,3.72],[0.76,4.0],[0.73,4.32],[0.5,4.34]],'#1E2E44',null); ctx.restore();
  // haar
  const HR=[[0,-0.07],[0.24,-0.04],[0.4,0.12],[0.43,0.34],[0.39,0.47],[0.36,0.3],[0.3,0.22],[0.22,0.25],[0.16,0.19],[0.08,0.24],[0,0.2]];
  anShape(anSym(HR),ANA.haar,null); ctx.save(); ctx.globalAlpha*=0.35; anLine([[-0.1,0.0],[0.05,0.08],[0.2,0.04]],'#7A5236',0.02*HH); anLine([[0.12,-0.03],[0.28,0.06],[0.36,0.2]],'#7A5236',0.018*HH); ctx.restore();
  // gezicht (iets sterker dan het lijf, zodat het een mens blijft)
  ctx.save(); ctx.globalAlpha=Math.min(1,ctx.globalAlpha*1.6);
  for(const s of [-1,1]){ const [bx,by]=AP(s*0.15,0.4); ctx.strokeStyle=ANA.haar; ctx.lineWidth=0.03*HH; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(bx-s*0.07*HH,by+0.01*HH); ctx.quadraticCurveTo(bx,by-0.025*HH,bx+s*0.07*HH,by+0.005*HH); ctx.stroke();
    const [ex,ey]=AP(s*0.15,0.5); ctx.beginPath(); ctx.ellipse(ex,ey,0.072*HH,0.042*HH,0,0,6.283); ctx.fillStyle='#FBF7F0'; ctx.fill(); dot(ctx,ex+0.008*HH,ey,0.034*HH,'#5A3A26'); dot(ctx,ex+0.008*HH,ey,0.018*HH,'#1E140E'); dot(ctx,ex+0.02*HH,ey-0.012*HH,0.009*HH,'#FFFFFF');
    const [cx2,cy2]=AP(s*0.24,0.7); dot(ctx,cx2,cy2,0.06*HH,rgba('#E07A5F',0.18)); }
  ctx.strokeStyle=ANA.huidS; ctx.lineWidth=0.022*HH; ctx.lineCap='round'; const [n1x,n1y]=AP(0.02,0.55), [n2x,n2y]=AP(0.05,0.69); ctx.beginPath(); ctx.moveTo(n1x,n1y); ctx.quadraticCurveTo(n2x+0.02*HH,n2y-0.04*HH,n2x,n2y); ctx.lineTo(n2x-0.07*HH,n2y+0.005*HH); ctx.stroke();
  const [mx,my]=AP(0,0.81); ctx.strokeStyle='#A85E50'; ctx.lineWidth=0.028*HH; ctx.beginPath(); ctx.moveTo(mx-0.1*HH,my-0.01*HH); ctx.quadraticCurveTo(mx,my+0.05*HH,mx+0.1*HH,my-0.01*HH); ctx.stroke();
  ctx.restore(); ctx.restore(); }
// lichaamsholte: iets donkerder in de romp, zodat organen eruit springen
function anCavity(a){ if(a<=0.01) return; ctx.save(); ctx.globalAlpha*=a*0.6; ctx.filter='blur('+Math.round(0.08*AHH())+'px)'; anShape(anSym(AN_TRUNK),'#1A1220',null); ctx.restore(); }

// ---------- skelet ----------
function anBone(x1,y1,x2,y2,w,a=1){ const HH=AHH(); const [p,q]=[AP(x1,y1),AP(x2,y2)]; ctx.save(); ctx.globalAlpha*=a; ctx.lineCap='round';
  ctx.strokeStyle=ANA.botS; ctx.lineWidth=w*HH+3; ctx.beginPath(); ctx.moveTo(p[0],p[1]); ctx.lineTo(q[0],q[1]); ctx.stroke();
  ctx.strokeStyle=ANA.bot; ctx.lineWidth=w*HH; ctx.stroke(); for(const e of [p,q]){ ctx.beginPath(); ctx.arc(e[0],e[1],w*HH*0.95,0,6.283); ctx.fillStyle=ANA.bot; ctx.fill(); ctx.strokeStyle=ANA.botS; ctx.lineWidth=1.2; ctx.stroke(); } ctx.restore(); }
function anSkeleton(a,o={}){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  if(o.schedel!==false) anSkull(1,0);
  // wervelkolom
  for(let i=0;i<24;i++){ const y=1.05+i*0.118; const w=(i<7?0.05:i<19?0.06:0.075); const [x0,y0]=AP(-w,y); roundRect(ctx,x0,y0,2*w*HH,0.085*HH,0.02*HH); shape(ctx,ANA.bot,ANA.botS,1); }
  // bekken
  for(const s of [-1,1]) anShape([[s*0.08,3.42],[s*0.4,3.2],[s*0.66,3.28],[s*0.64,3.55],[s*0.48,3.72],[s*0.32,3.92],[s*0.06,3.98],[s*0.1,3.78]],ANA.bot,ANA.botS,1.2);
  anShape([[-0.1,3.4],[0.1,3.4],[0.07,3.75],[0,3.85],[-0.07,3.75]],ANA.botS,null);
  // ribbenkast + borstbeen + sleutelbeenderen
  ctx.save(); ctx.lineCap='round'; for(let i=0;i<10;i++){ const y=1.58+i*0.105, w=0.42+Math.min(i,5)*0.045-Math.max(0,i-6)*0.02; for(const s of [-1,1]){ const P=APs([[s*0.06,y],[s*w*0.7,y-0.02],[s*w,y+0.12],[s*(w+0.02),y+0.28+i*0.01]]); ctx.strokeStyle=ANA.botS; ctx.lineWidth=0.05*HH; anPath(ctx,P,false); ctx.stroke(); ctx.strokeStyle=ANA.bot; ctx.lineWidth=0.034*HH; ctx.stroke(); } }
  anShape([[-0.06,1.48],[0.06,1.48],[0.05,2.3],[0,2.42],[-0.05,2.3]],ANA.bot,ANA.botS,1.2);
  for(const s of [-1,1]){ anLine([[s*0.07,1.42],[s*0.35,1.47],[s*0.8,1.42]],ANA.botS,0.05*HH); anLine([[s*0.07,1.42],[s*0.35,1.47],[s*0.8,1.42]],ANA.bot,0.034*HH); } ctx.restore();
  // armen en benen
  for(const s of [-1,1]){ anBone(s*0.88,1.55,s*1.03,2.82,0.07); anBone(s*1.04,2.92,s*1.16,3.98,0.045); anBone(s*1.0,2.92,s*1.1,3.98,0.04);
    for(let k=0;k<4;k++){ const fx=s*(1.15+k*0.035); anBone(s*1.17,4.05,fx,4.45+(k===1||k===2?0.05:0),0.022); }
    anBone(s*0.4,3.75,s*0.33,5.15,0.09); const [px2,py2]=AP(s*0.33,5.2); dot(ctx,px2,py2,0.07*HH,ANA.bot,ANA.botS,1.2);
    anBone(s*0.31,5.3,s*0.3,6.92,0.07); anBone(s*0.42,5.33,s*0.4,6.92,0.035);
    anShape([[s*0.24,6.98],[s*0.42,6.98],[s*0.47,7.22],[s*0.22,7.24]],ANA.bot,ANA.botS,1.2); }
  ctx.restore(); }
// schedel als losse laag (ook voor 'schedel'-label); g = gloed
function anSkull(a,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  anShape(anSym([[0,0.0],[0.22,0.03],[0.35,0.17],[0.38,0.42],[0.33,0.63],[0.24,0.72],[0,0.74]]),ANA.bot,ANA.botS,1.5,true,g);
  anShape(anSym([[0,0.7],[0.24,0.7],[0.27,0.84],[0.18,0.98],[0,1.0]]),ANA.bot,ANA.botS,1.5);
  for(const s of [-1,1]){ const [ex,ey]=AP(s*0.15,0.5); ctx.beginPath(); ctx.ellipse(ex,ey,0.1*HH,0.085*HH,0,0,6.283); ctx.fillStyle='#3A3442'; ctx.fill(); }
  anShape([[0,0.58],[0.05,0.68],[0,0.7],[-0.05,0.68]],'#3A3442',null);
  ctx.strokeStyle=ANA.botS; ctx.lineWidth=1.2; for(let k=-3;k<=3;k++){ const [tx,ty]=AP(k*0.04,0.76); ctx.strokeRect(tx-0.018*HH,ty,0.036*HH,0.06*HH); }
  ctx.restore(); }

// ---------- spieren ----------
function anMuscle(pts,a=1,fib=null){ anShape(pts,ANA.spier,ANA.spierL,1.2); if(fib){ ctx.save(); ctx.globalAlpha*=0.45; fib.forEach(f=>anLine(f,ANA.spierL,1.2)); ctx.restore(); } }
function anMuscles(a){ if(a<=0.01) return; ctx.save(); ctx.globalAlpha*=a;
  for(const s of [-1,1]){ const M=p=>anMir(p,s);
    anMuscle(M([[0.06,1.55],[0.5,1.5],[0.78,1.62],[0.66,1.98],[0.3,2.12],[0.07,2.05]]),1,[M([[0.1,1.7],[0.6,1.68]]),M([[0.1,1.88],[0.62,1.82]])]); // borstspier
    anMuscle(M([[0.72,1.44],[0.92,1.48],[1.04,1.72],[0.98,2.05],[0.84,1.85]])); // schouder
    anMuscle(M([[0.9,2.0],[1.02,2.05],[1.08,2.5],[1.04,2.82],[0.94,2.75],[0.9,2.35]]),1,[M([[0.97,2.1],[1.0,2.75]])]); // biceps
    anMuscle(M([[0.97,2.92],[1.12,2.92],[1.2,3.35],[1.2,3.8],[1.12,3.8],[1.02,3.35]])); // onderarm
    anMuscle(M([[0.56,2.2],[0.66,2.6],[0.6,3.0],[0.62,3.35],[0.4,3.4],[0.42,2.7]])); // schuine buikspier
    anMuscle(M([[0.34,3.75],[0.72,3.8],[0.7,4.4],[0.56,5.05],[0.38,5.1],[0.3,4.5]]),1,[M([[0.45,3.9],[0.48,5.0]]),M([[0.6,3.95],[0.55,4.9]])]); // dijbeen
    anMuscle(M([[0.14,4.15],[0.3,4.3],[0.36,5.0],[0.2,4.95],[0.12,4.6]])); // binnenkant dij
    anMuscle(M([[0.42,5.35],[0.56,5.45],[0.6,5.9],[0.52,6.35],[0.44,6.1]])); // kuit
    anMuscle(M([[0.26,5.4],[0.34,5.38],[0.36,6.2],[0.3,6.6],[0.24,6.0]])); // scheenbeenspier
  }
  // rechte buikspier met 'blokjes'
  anMuscle([[-0.3,2.3],[0.3,2.3],[0.32,3.1],[0.24,3.75],[0,3.85],[-0.24,3.75],[-0.32,3.1]]);
  ctx.save(); ctx.globalAlpha*=0.7; anLine([[0,2.3],[0,3.82]],ANA.spierL,2); [2.55,2.82,3.1].forEach(y=>anLine([[-0.3,y],[0.3,y+0.01]],ANA.spierL,2)); ctx.restore();
  ctx.restore(); }

// ---------- spijsvertering ----------
const AN_SLOK=[[0.0,0.92],[0.01,1.3],[0.02,1.9],[0.06,2.2],[0.12,2.37]];
const AN_MAAG=[[0.1,2.38],[0.26,2.29],[0.46,2.32],[0.58,2.47],[0.59,2.71],[0.48,2.89],[0.27,2.96],[0.06,2.91],[-0.07,2.82],[-0.06,2.74],[0.08,2.77],[0.22,2.74],[0.31,2.63],[0.27,2.49],[0.16,2.45]];
const AN_LEVER=[[-0.67,2.3],[-0.4,2.2],[-0.12,2.23],[0.08,2.27],[0.2,2.32],[0.06,2.42],[-0.1,2.52],[-0.34,2.67],[-0.58,2.7],[-0.69,2.55]];
const AN_ALV=[[-0.16,2.79],[-0.06,2.75],[0.18,2.72],[0.38,2.66],[0.52,2.64],[0.54,2.7],[0.38,2.75],[0.16,2.82],[-0.04,2.87],[-0.14,2.91]];
const AN_DIK=[[-0.44,3.72],[-0.5,3.42],[-0.52,3.05],[-0.46,2.84],[-0.22,2.98],[0.1,3.04],[0.38,2.92],[0.54,2.76],[0.57,3.05],[0.54,3.5],[0.42,3.8],[0.2,3.74],[0.07,3.82],[0.0,3.98]];
function anDunPts(){ const P=[[-0.06,2.76],[-0.18,2.84],[-0.2,3.02],[0.02,3.1]]; const rows=5; for(let r=0;r<rows;r++){ const y=3.16+r*0.1, dir=r%2?-1:1; for(let k=0;k<=6;k++){ const u=k/6; P.push([dir*(-0.34+0.68*u),y+Math.sin(u*Math.PI*3)*0.025]); } } P.push([-0.38,3.66],[-0.44,3.7]); return P; }
const AN_GUT=()=>{ const d=anDunPts(); return [[0,0.8],[0,0.95]].concat(AN_SLOK.slice(1)).concat([[0.25,2.47],[0.38,2.57],[0.36,2.75],[0.15,2.83]]).concat(d.slice(0)).concat(AN_DIK.slice(1)); };
function anTube(pts,w,col,colS,t=0,amp=0){ const HH=AHH(); const P=anDense(pts,Math.max(60,pts.length*10)); ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.strokeStyle=colS; ctx.lineWidth=w*HH+3; ctx.beginPath(); P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.stroke();
  if(amp>0){ for(let i=1;i<P.length;i++){ const k=1+amp*Math.sin(i*0.35-t*4); ctx.strokeStyle=col; ctx.lineWidth=w*HH*k; ctx.beginPath(); ctx.moveTo(P[i-1][0],P[i-1][1]); ctx.lineTo(P[i][0],P[i][1]); ctx.stroke(); } }
  else { ctx.strokeStyle=col; ctx.lineWidth=w*HH; ctx.stroke(); }
  ctx.restore(); return P; }
function anDigest(a,t=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  anTube(AN_SLOK,0.05,ANA.slok,'#A8625A');
  // dikke darm met haustra-insnoeringen
  const D=anTube(AN_DIK,0.12,ANA.dik,ANA.dikS,t,0.04); ctx.strokeStyle=ANA.dikS; ctx.lineWidth=1.5; for(let i=6;i<D.length-8;i+=6){ const p=D[i], q=D[i+1]; const dx=q[0]-p[0], dy=q[1]-p[1], L=Math.hypot(dx,dy)||1; const nx=-dy/L*0.055*HH, ny=dx/L*0.055*HH; ctx.beginPath(); ctx.moveTo(p[0]-nx,p[1]-ny); ctx.lineTo(p[0]+nx,p[1]+ny); ctx.stroke(); }
  anLine([[-0.42,3.74],[-0.4,3.83],[-0.36,3.86]],ANA.dikS,0.035*HH); // blindedarm/appendix
  // dunne darm: kronkelende buis
  anTube(anDunPts(),0.065,ANA.darm,ANA.darmS,t,0.06);
  // maag met plooien
  anShape(AN_MAAG,ANA.maag,ANA.maagS,2); ctx.save(); ctx.globalAlpha*=0.5; anLine([[0.2,2.37],[0.38,2.45],[0.45,2.65]],ANA.maagS,1.5); anLine([[0.12,2.81],[0.3,2.8],[0.42,2.73]],ANA.maagS,1.5); ctx.restore();
  ctx.restore(); }
function liver(a,g=0){ if(a<=0.01) return; ctx.save(); ctx.globalAlpha*=a; anShape(AN_LEVER,ANA.lever,ANA.leverL,2,true,g); ctx.globalAlpha*=0.6; anLine([[0.05,2.26],[-0.02,2.4],[-0.1,2.54]],ANA.leverL,1.5); anShape([[-0.3,2.6],[-0.22,2.62],[-0.2,2.72],[-0.28,2.72]],ANA.gal,null); ctx.restore(); }
function pancreas(a,g=0){ if(a<=0.01) return; ctx.save(); ctx.globalAlpha*=a; anShape(AN_ALV,ANA.alv,'#C99E58',1.5,true,g); ctx.globalAlpha*=0.5; for(let k=0;k<7;k++){ const [x,y]=AP(-0.08+k*0.08,2.79-k*0.017); dot(ctx,x,y,1.8,'#C99E58'); } ctx.restore(); }
function spleen(a,g=0){ if(a<=0.01) return; ctx.save(); ctx.globalAlpha*=a; anShape([[0.5,2.46],[0.6,2.4],[0.68,2.53],[0.66,2.76],[0.57,2.76],[0.55,2.62]],ANA.milt,'#9A5470',1.5,true,g); ctx.restore(); }
function mouth(a){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; anGlow(C.oker,a); const [x,y]=AP(0,0.82); ctx.beginPath(); ctx.ellipse(x,y,0.11*HH,0.045*HH,0,0,6.283); ctx.fillStyle='#7A2E30'; ctx.fill(); ctx.shadowBlur=0; ctx.beginPath(); ctx.ellipse(x,y+0.012*HH,0.06*HH,0.025*HH,0,0,6.283); ctx.fillStyle='#D9787A'; ctx.fill(); ctx.fillStyle='#F4EFE4'; ctx.fillRect(x-0.08*HH,y-0.045*HH,0.16*HH,0.022*HH); ctx.restore(); }

// ---------- ademhaling ----------
const AN_LONG_R=[[-0.24,1.48],[-0.42,1.6],[-0.6,1.9],[-0.69,2.24],[-0.7,2.5],[-0.55,2.5],[-0.34,2.42],[-0.14,2.36],[-0.1,2.15],[-0.11,1.8],[-0.16,1.56]];
const AN_LONG_L=[[0.24,1.48],[0.42,1.6],[0.6,1.9],[0.69,2.24],[0.7,2.52],[0.55,2.52],[0.38,2.46],[0.3,2.36],[0.2,2.22],[0.12,2.02],[0.12,1.76],[0.17,1.56]];
function anLungs(a,breath=0,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; const k=1+0.06*Math.sin(breath);
  for(const [L,s] of [[AN_LONG_R,-1],[AN_LONG_L,1]]){ const [ox,oy]=AP(s*0.4,1.75); ctx.save(); ctx.translate(ox,oy); ctx.scale(k,1+0.07*Math.sin(breath)); ctx.translate(-ox,-oy);
    anShape(L,ANA.long,ANA.longS,2,true,g);
    ctx.save(); anPath(ctx,APs(L)); ctx.clip(); ctx.globalAlpha*=0.35; for(let i=0;i<40;i++){ const [x,y]=AP(s*(0.18+hash(i*3.1+s)*0.5),1.6+hash(i*5.7+s)*0.9); dot(ctx,x,y,1.6+hash(i)*2.2,ANA.longS); } ctx.restore();
    ctx.save(); ctx.globalAlpha*=0.7; s<0?anLine([[-0.68,2.05],[-0.4,2.15],[-0.2,2.3]],ANA.longS,1.5):anLine([[0.66,1.95],[0.4,2.15],[0.27,2.3]],ANA.longS,1.5); if(s<0) anLine([[-0.67,1.86],[-0.4,1.92]],ANA.longS,1.5); ctx.restore();
    // vertakkende luchtwegen
    ctx.save(); ctx.globalAlpha*=0.8; const b0=[s*0.06,1.85]; const tree=(p,ang,len,d)=>{ if(d>3) return; const q=[p[0]+Math.cos(ang)*len*s,p[1]+Math.sin(ang)*len]; anLine([p,q],ANA.lucht,(0.035-d*0.007)*HH); tree(q,ang-0.45,len*0.66,d+1); tree(q,ang+0.45,len*0.66,d+1); }; tree(b0,0.75,0.24,0); ctx.restore();
    ctx.restore(); }
  ctx.restore(); }
function anTrachea(a){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; const [x0,y0]=AP(-0.035,1.02); ctx.fillStyle=ANA.lucht; roundRect(ctx,x0,y0,0.07*HH,0.84*HH,0.03*HH); ctx.fill(); ctx.strokeStyle='#BBA898'; ctx.lineWidth=1.2; for(let i=0;i<10;i++){ const [a1,b1]=AP(-0.035,1.08+i*0.08), [a2]=AP(0.035,0); ctx.beginPath(); ctx.moveTo(a1,b1); ctx.lineTo(a2,b1); ctx.stroke(); } ctx.restore(); }
function nose(a){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; anGlow(C.teal,a); anLine([[0.04,0.68],[0.02,0.58],[-0.02,0.6],[-0.03,0.72],[-0.01,0.92],[0,1.05]],C.teal,0.04*HH); ctx.restore(); anTrachea(a); }

// ---------- bloed ----------
const AN_SLAG={ aorta:[[0.04,2.02],[0.02,1.84],[0.1,1.76],[0.17,1.84],[0.1,2.05],[0.06,2.4],[0.05,2.9],[0.04,3.38]],
  hals:s=>[[s*0.06,1.82],[s*0.09,1.4],[s*0.12,1.0],[s*0.2,0.78],[s*0.28,0.5],[s*0.24,0.28]],
  arm:s=>[[s*0.12,1.8],[s*0.42,1.58],[s*0.82,1.68],[s*0.92,2.2],[s*1.0,2.85],[s*1.08,3.42],[s*1.16,4.02],[s*1.26,4.48]],
  been:s=>[[s*0.04,3.38],[s*0.2,3.66],[s*0.34,3.96],[s*0.37,4.62],[s*0.34,5.22],[s*0.31,5.82],[s*0.3,6.52],[s*0.32,7.02],[s*0.4,7.22]],
  nier:s=>[[s*0.05,2.86],[s*0.26,2.86]] };
const AN_ADER={ hol:[[-0.09,2.06],[-0.09,1.74],[-0.12,1.4],[-0.16,0.98],[-0.24,0.7]], holO:[[-0.04,2.3],[-0.05,2.9],[-0.02,3.38]], hals2:[[0.12,1.74],[0.16,1.4],[0.18,0.98],[0.24,0.7]],
  arm:s=>[[s*0.1,1.74],[s*0.46,1.64],[s*0.86,1.76],[s*0.96,2.28],[s*1.05,2.88],[s*1.13,3.44],[s*1.21,4.02],[s*1.3,4.44]],
  been:s=>[[s*0.0,3.4],[s*0.15,3.72],[s*0.27,4.0],[s*0.3,4.62],[s*0.27,5.22],[s*0.25,5.82],[s*0.24,6.52],[s*0.26,7.02],[s*0.33,7.24]] };
function anVesselList(){ const A=[AN_SLAG.aorta], V=[AN_ADER.hol,AN_ADER.holO,AN_ADER.hals2]; for(const s of [-1,1]){ A.push(AN_SLAG.hals(s),AN_SLAG.arm(s),AN_SLAG.been(s),AN_SLAG.nier(s)); V.push(AN_ADER.arm(s),AN_ADER.been(s)); } return {A,V}; }
function anVessels(a,t=0,flow=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; const {A,V}=anVesselList();
  V.forEach(p=>anLine(p,ANA.ader,0.042*HH)); A.forEach(p=>anLine(p,ANA.slag,0.036*HH));
  // haarvaatjes in handen en voeten
  ctx.save(); ctx.globalAlpha*=0.7; for(const s of [-1,1]){ for(let k=0;k<4;k++){ anLine([[s*1.24,4.42],[s*(1.18+k*0.045),4.58]],ANA.slag,1.2); anLine([[s*0.38,7.2],[s*(0.26+k*0.06),7.28]],ANA.slag,1.2); } } ctx.restore();
  if(flow>0.01){ ctx.save(); ctx.globalAlpha*=flow; A.forEach((p,j)=>{ const P=anDense(p,40); for(let i=0;i<4;i++){ const u=((t*0.35+i/4+j*0.13)%1); const [x,y]=anAlong(P,u); dot(ctx,x,y,0.022*HH,'#FFB3A8'); } });
    V.forEach((p,j)=>{ const P=anDense(p,40); for(let i=0;i<3;i++){ const u=1-((t*0.28+i/3+j*0.17)%1); const [x,y]=anAlong(P,u); dot(ctx,x,y,0.022*HH,'#B9C8F2'); } }); ctx.restore(); }
  ctx.restore(); }
function anHeart(a,beat=0,g=0){ if(a<=0.01) return; const HH=AHH(); const p=Math.pow(Math.max(0,Math.sin(beat)),3); const k=1+0.09*p; const [ox,oy]=AP(0.09,2.22);
  ctx.save(); ctx.globalAlpha*=a; ctx.translate(ox,oy); ctx.scale(k,k); ctx.translate(-ox,-oy);
  anLine([[0.04,2.02],[0.02,1.84],[0.1,1.76],[0.17,1.84],[0.12,1.98]],ANA.slag,0.07*HH); anLine([[-0.08,1.76],[-0.08,2.06]],ANA.ader,0.075*HH); anLine([[0.06,2.0],[0.14,1.88],[0.24,1.9]],'#3E5FA8',0.055*HH);
  anShape([[-0.13,1.99],[0.04,1.95],[0.2,2.02],[0.33,2.2],[0.33,2.36],[0.28,2.48],[0.12,2.46],[-0.04,2.38],[-0.15,2.22],[-0.16,2.08]],p>0.5?ANA.hartL:ANA.hart,'#7E1E26',2,true,g+0.4*p);
  ctx.save(); ctx.globalAlpha*=0.7; anLine([[0.06,1.98],[0.12,2.2],[0.22,2.42]],'#E8C27A',1.6); anLine([[-0.1,2.05],[-0.06,2.25],[0.06,2.4]],'#E8C27A',1.4); ctx.restore();
  ctx.restore(); }

// ---------- zenuwstelsel ----------
const AN_ZEN={ merg:[[0,0.62],[0,1.0],[0,2.0],[0,3.32]],
  arm:s=>[[s*0.02,1.3],[s*0.4,1.5],[s*0.86,1.62],[s*0.97,2.3],[s*1.06,2.95],[s*1.14,3.5],[s*1.21,4.05],[s*1.25,4.42]],
  been:s=>[[s*0.01,3.25],[s*0.2,3.7],[s*0.35,4.0],[s*0.38,4.7],[s*0.37,5.15],[s*0.32,6.0],[s*0.29,6.9],[s*0.33,7.2]],
  been2:s=>[[s*0.37,5.15],[s*0.45,5.5],[s*0.43,6.2],[s*0.39,6.95]] };
function anNerveList(){ const N=[AN_ZEN.merg]; for(const s of [-1,1]) N.push(AN_ZEN.arm(s),AN_ZEN.been(s),AN_ZEN.been2(s)); return N; }
function anBrain(a,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; const B=anSym([[0,0.1],[0.17,0.1],[0.29,0.18],[0.33,0.32],[0.31,0.45],[0.22,0.5],[0.1,0.47],[0,0.44]]);
  anShape(B,ANA.brein,ANA.breinS,2,true,g); ctx.save(); anPath(ctx,APs(B)); ctx.clip(); ctx.globalAlpha*=0.8;
  for(let i=0;i<9;i++){ const s=i%2?1:-1, y=0.14+i*0.04; const pts=[]; for(let k=0;k<=8;k++){ const u=k/8; pts.push([s*(0.03+u*0.3),y+Math.sin(u*14+i)*0.025+u*0.05]); } anLine(pts,ANA.breinS,1.5); }
  anLine([[0,0.1],[0,0.46]],ANA.breinS,2.5); ctx.restore(); anLine([[0,0.46],[0,0.7]],ANA.breinS,0.06*HH); ctx.restore(); }
function anNerves(a,t=0,imp=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; const N=anNerveList();
  anLine(AN_ZEN.merg,ANA.zenuw,0.05*HH); N.slice(1).forEach(p=>anLine(p,ANA.zenuw,0.022*HH));
  ctx.save(); ctx.globalAlpha*=0.6; for(let i=0;i<6;i++){ const y=1.72+i*0.2; for(const s of [-1,1]) anLine([[s*0.01,y],[s*0.3,y+0.02],[s*0.6,y+0.12]],ANA.zenuw,1.2); }
    for(const s of [-1,1]){ for(let k=0;k<4;k++) anLine([[s*1.25,4.42],[s*(1.17+k*0.04),4.6]],ANA.zenuw,1.1); for(let k=0;k<4;k++) anLine([[s*0.33,7.2],[s*(0.24+k*0.07),7.28]],ANA.zenuw,1.1); anLine([[s*0.04,0.48],[s*0.15,0.5]],ANA.zenuw,1.5); } ctx.restore();
  anBrain(1); if(imp>0.01) anImpulses(t,imp); ctx.restore(); }
function anImpulses(t,a){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; anNerveList().forEach((p,j)=>{ const P=anDense(p,40); for(let i=0;i<2;i++){ const u=((t*0.55+i/2+j*0.21)%1); const [x,y]=anAlong(P,j===0?u:(j%2?u:1-u)); ctx.save(); ctx.shadowColor='#E6D8FF'; ctx.shadowBlur=12; dot(ctx,x,y,0.026*HH,'#F2EAFF'); ctx.restore(); } }); ctx.restore(); }
function eyes(a){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; for(const s of [-1,1]){ const [x,y]=AP(s*0.15,0.5); ctx.save(); anGlow(C.teal,1); ctx.strokeStyle=C.teal; ctx.lineWidth=3; ctx.beginPath(); ctx.ellipse(x,y,0.1*HH,0.065*HH,0,0,6.283); ctx.stroke(); ctx.restore(); } anLine([[-0.15,0.5],[-0.06,0.5],[0,0.52]],C.teal,1.5,false,[4,4]); anLine([[0.15,0.5],[0.06,0.5],[0,0.52]],C.teal,1.5,false,[4,4]); ctx.restore(); }

// ---------- uitscheiding ----------
function anKidney(s,a=1,g=0){ const cx=s*0.37, cy=s<0?2.9:2.84;
  // nier: bolle kant naar buiten, inham (hilus) naar het midden
  const P=[[0,-0.15],[0.09,-0.12],[0.12,0.0],[0.09,0.12],[0,0.15],[-0.06,0.1],[-0.035,0.0],[-0.06,-0.1]].map(p=>[cx+p[0]*s,cy+p[1]]);
  anShape(P,ANA.nier,ANA.nierL,1.8,true,g); ctx.save(); ctx.globalAlpha*=0.5; anShape([[cx+0.04*s,cy-0.09],[cx+0.07*s,cy],[cx+0.04*s,cy+0.09],[cx-0.0*s,cy]],ANA.nierL,null); ctx.restore(); }
function anUrinary(a,t=0,flow=0,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  for(const s of [-1,1]){ anKidney(s,1,g); anLine(AN_URL(s),'#E0C070',0.022*HH); }
  anShape([[0,3.72],[0.14,3.76],[0.17,3.88],[0.08,3.97],[0,3.98],[-0.08,3.97],[-0.17,3.88],[-0.14,3.76]],ANA.blaas,'#C9A84E',1.8,true,g);
  if(flow>0.01){ ctx.save(); ctx.globalAlpha*=flow; for(const s of [-1,1]){ const P=anDense(AN_URL(s),30); for(let i=0;i<3;i++){ const u=((t*0.45+i/3+(s>0?0.15:0))%1); const [x,y]=anAlong(P,u); dot(ctx,x,y,0.022*HH,ANA.urine); } } ctx.restore(); }
  ctx.restore(); }
function AN_URL(s){ return [[s*0.31,2.88],[s*0.24,3.2],[s*0.2,3.55],[s*0.12,3.78]]; }
function anAdrenal(a){ if(a<=0.01) return; ctx.save(); ctx.globalAlpha*=a; for(const s of [-1,1]){ const cx=s*0.37, cy=(s<0?2.9:2.84)-0.17; anShape([[cx-0.07,cy+0.03],[cx,cy-0.05],[cx+0.07,cy+0.03]],ANA.klier,'#B88A2A',1.2); } ctx.restore(); }

// ---------- afweer ----------
const AN_LYMF=[[-0.15,1.12],[0.15,1.12],[-0.2,1.22],[0.2,1.22],[-0.72,1.86],[-0.66,1.92],[-0.74,1.95],[0.72,1.86],[0.66,1.92],[0.74,1.95],[-0.3,3.86],[-0.36,3.92],[0.3,3.86],[0.36,3.92],[0.12,3.4],[-0.1,3.46],[0.02,3.3]];
function anLymph(a,t=0,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  ctx.save(); ctx.globalAlpha*=0.55; anLine([[0.02,3.25],[0.03,2.4],[0.04,1.6],[0.12,1.32]],ANA.lymf,1.5); for(const s of [-1,1]){ anLine([[s*0.2,1.22],[s*0.46,1.6],[s*0.7,1.9],[s*0.95,2.5],[s*1.1,3.4],[s*1.22,4.2]],ANA.lymf,1.2); anLine([[s*0.33,3.9],[s*0.33,4.6],[s*0.3,5.6],[s*0.27,6.8]],ANA.lymf,1.2); } ctx.restore();
  spleen(1,g); anShape([[-0.08,1.52],[0.08,1.52],[0.07,1.72],[0,1.78],[-0.07,1.72]],'#9CD0A6',null); // thymus
  AN_LYMF.forEach(([x,y],i)=>{ const [px2,py2]=AP(x,y); ctx.save(); anGlow(ANA.lymf,g); ctx.beginPath(); ctx.ellipse(px2,py2,0.035*HH,0.026*HH,hash(i)*3,0,6.283); ctx.fillStyle=ANA.lymf; ctx.fill(); ctx.strokeStyle='#3E8A50'; ctx.lineWidth=1; ctx.stroke(); ctx.restore(); });
  ctx.restore(); }

// ---------- hormoonklieren ----------
function anGlands(a,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; anGlow(ANA.klier,g);
  const [hx,hy]=AP(0,0.55); dot(ctx,hx,hy,0.035*HH,ANA.klier,'#B88A2A',1.2);
  anShape([[0,1.2],[0.06,1.12],[0.11,1.15],[0.11,1.3],[0.06,1.33],[0,1.26],[-0.06,1.33],[-0.11,1.3],[-0.11,1.15],[-0.06,1.12]],ANA.klier,'#B88A2A',1.2,true,g);
  ctx.shadowBlur=0; anAdrenal(1); ctx.restore(); }

// ---------- voortplanting ----------
function anRepro(a,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a;
  for(const s of [-1,1]){ anLine([[s*0.07,3.62],[s*0.17,3.55],[s*0.24,3.58]],ANA.baar,0.02*HH); const [ox,oy]=AP(s*0.27,3.62); ctx.save(); anGlow(ANA.baar,g); ctx.beginPath(); ctx.ellipse(ox,oy,0.045*HH,0.03*HH,0,0,6.283); ctx.fillStyle='#E9B3A6'; ctx.fill(); ctx.restore(); }
  anShape([[0,3.56],[0.08,3.58],[0.07,3.7],[0.03,3.78],[0,3.8],[-0.03,3.78],[-0.07,3.7],[-0.08,3.58]],ANA.baar,'#B86468',1.5,true,g);
  ctx.restore(); }
function testes(a,g=0){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; for(const s of [-1,1]){ const [x,y]=AP(s*0.06,4.1); ctx.save(); anGlow(ANA.baar,g||a); ctx.beginPath(); ctx.ellipse(x,y,0.04*HH,0.055*HH,0,0,6.283); ctx.fillStyle='#E9B3A6'; ctx.fill(); ctx.strokeStyle='#B86468'; ctx.lineWidth=1.2; ctx.stroke(); ctx.restore(); } ctx.restore(); }

// ---------- huid ----------
function skin(a){ if(a<=0.01) return; const HH=AHH(); ctx.save(); ctx.globalAlpha*=a; ctx.shadowColor='#F0C9A0'; ctx.shadowBlur=18; ctx.strokeStyle='#F0C9A0'; ctx.lineWidth=0.045*HH; ctx.lineJoin='round';
  anPath(ctx,APs(anSym(AN_BODY))); ctx.stroke(); anPath(ctx,APs(anSym(AN_HEAD))); ctx.stroke(); ctx.restore(); }
function skull(a){ anSkull(a,a); }

// ---------- alles samen (zelfde sleutels als het oude bodyOrgans) ----------
function bodyOrgans(o={}){ const A=k=>o[k]===undefined?0:o[k]; const t=o.t||0; const sil=o.sil===undefined?0.3:o.sil;
  const figA=Math.min(1,0.25+sil*1.0);
  anFigure(figA,t); anCavity(0.35*Math.max(A('spijs'),A('adem'),A('bloed'),A('uitsch'),A('hormoon'),A('afweer'),A('voortpl'),A('zenuw'),0.4)*Math.min(1,sil*3));
  const rest=Math.max(A('spijs'),A('adem'),A('bloed'),A('uitsch'),A('zenuw'),A('afweer'),A('hormoon'),A('voortpl'));
  anSkeleton(A('skelet'),{schedel:A('skelet')>0.5});
  anMuscles(A('spier')*(1-0.55*rest));
  anVessels(A('bloed')*0.9,t,A('bloed')>0.5?A('bloed'):0);
  anNerves(A('zenuw'),t,o.impuls||0);
  anUrinary(A('uitsch'),t,o.urine||0);
  anRepro(A('voortpl'));
  pancreas(A('spijs')*0.9); anDigest(A('spijs'),t);
  anTrachea(A('adem')); anLungs(A('adem'),o.breath||0);
  anHeart(A('bloed'),o.beat||0);
  anLymph(A('afweer'),t);
  anGlands(A('hormoon'));
}
// mens = vaste personage uit het castboek in plaats van het oude poppetje (Kamiel 20 okt 2026)
function human(ctx,x,y,h,a=1,color,o={}){ persoon(ctx,o.wie||'lotte',x,y,h,Object.assign({a},o)); }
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
// ===== Basis biologie 4.2 Verbranding in je cellen — eigen tekeningen (10 dec 2026) =====
// Trappenhuis (schaal 110 px/m: de leerling 1,65 m), adem-wolkjes, lichaam met organen (personages/lib_anatomie.js, meegebouwd),
// spiervezel met mitochondriën op schaal (± 80 µm dik, mitochondrium ± 1,5 µm), kampvuur, boom en blad, plantencel met kleine
// mitochondriën, glazen bak met kamerplant en CO2-meter, vetdruppel. Stofsymbolen en de strook komen uit engine/teken_basis.js.

const B42 = { muur: '#22314D', muurL: '#2C3D5E', vloer: '#33415C', trede: '#AFC0D0', leuning: '#8FA0B5', raam: '#3B5A86', lucht: '#7FA8D8',
  vezel: '#4A3236', vezelR: '#B07A80', vet: '#EDCF5A', vetR: '#C9A93A', stam: '#7A5A3E', kruin: '#4F8F5A', kruinL: '#6FAE74', glas: '#BFD8EE', aarde: '#5A4030', pot: '#B8684A' };
var BODY = { cx: 700, yb: 870, h: 800 };
function dot(ctx, x, y, r, c) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = c; ctx.fill(); } // nodig voor lib_anatomie.js
function B42_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); } // Micro zonder korrel (BEELDAFSPRAKEN)
function B42_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// ---------- trappenhuis (zijaanzicht, doorsnede) ----------
// 110 px per meter; verdiepingen 3 m (330 px), elke verdieping twee trappen met een tussenbordes op 1,5 m.
const B42_M = 110;
const B42_TRAP = (() => { const y0 = 860, L = [[560, 1060]], r = [];
  // trap i: van (xa, ya) naar (xb, yb); afwisselend naar rechts en naar links
  for (let i = 0; i < 4; i++) { const ya = y0 - i * 165, yb = ya - 165; const naarR = i % 2 === 0; r.push({ xa: naarR ? 560 : 1060, ya, xb: naarR ? 1060 : 560, yb }); }
  return r; })();
function B42_trappenhuis(ctx, o = {}) { const { raam = 1 } = o;
  ctx.fillStyle = B42.muur; ctx.fillRect(300, 120, 1000, 760);
  ctx.strokeStyle = rgba(C.line, 0.35); ctx.lineWidth = 2; ctx.strokeRect(300, 120, 1000, 760);
  // vloeren: begane grond, eerste en tweede verdieping (links), bordessen (rechts)
  ctx.fillStyle = B42.vloer; ctx.fillRect(300, 860, 1000, 20); ctx.fillRect(300, 530, 260, 16); ctx.fillRect(300, 200, 260, 16);
  ctx.fillRect(1060, 695, 240, 14); ctx.fillRect(1060, 365, 240, 14);
  B42_TRAP.forEach((f, i) => { const n = 10, dx = (f.xb - f.xa) / n, dy = (f.yb - f.ya) / n;
    ctx.beginPath(); ctx.moveTo(f.xa, f.ya); for (let k = 0; k < n; k++) { ctx.lineTo(f.xa + dx * k, f.ya + dy * (k + 1)); ctx.lineTo(f.xa + dx * (k + 1), f.ya + dy * (k + 1)); }
    ctx.strokeStyle = B42.trede; ctx.lineWidth = 3; ctx.stroke();
    // leuning 0,9 m boven de treden
    ctx.strokeStyle = B42.leuning; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(f.xa, f.ya - 99); ctx.lineTo(f.xb, f.yb - 99); ctx.stroke(); });
  // raam op de tweede verdieping (open)
  if (raam > 0) B42_raam(ctx, 330, 250, 150, 190, raam);
  metaText(ctx, '± 6 M', 1340, 540, C.text2, 'left', 24); ctx.strokeStyle = rgba(C.text2, 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1325, 200); ctx.lineTo(1325, 860); ctx.moveTo(1315, 200); ctx.lineTo(1335, 200); ctx.moveTo(1315, 860); ctx.lineTo(1335, 860); ctx.stroke(); }
// positie op de trappen bij voortgang u (0..1) over de trappen van/tot index
function B42_trapPos(u, i0 = 2, i1 = 3) { const n = i1 - i0 + 1, k = Math.min(n - 1, Math.floor(u * n)), f = B42_TRAP[i0 + k], v = clamp(u * n - k, 0, 1);
  return { x: lerp(f.xa, f.xb, v), y: lerp(f.ya, f.yb, v), kijk: f.xb > f.xa ? 1 : -1 }; }
function B42_raam(ctx, x, y, w, h, open = 1, nacht = 0) { ctx.save();
  ctx.fillStyle = nacht > 0.5 ? '#101A2E' : B42.lucht; ctx.fillRect(x, y, w, h);
  if (nacht <= 0.5) { ctx.fillStyle = rgba('#FFFFFF', 0.5); ctx.beginPath(); ctx.ellipse(x + w * 0.35, y + h * 0.3, w * 0.22, h * 0.06, 0, 0, 6.283); ctx.fill(); }
  ctx.strokeStyle = '#D8E0EA'; ctx.lineWidth = 6; ctx.strokeRect(x, y, w, h);
  // het open raam: de vleugel staat schuin naar binnen open (lichter vlak links)
  if (open > 0) { ctx.globalAlpha *= open; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.42, y + h * 0.08); ctx.lineTo(x + w * 0.42, y + h * 0.92); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fillStyle = rgba('#D8E8F6', 0.35); ctx.fill(); ctx.strokeStyle = '#D8E0EA'; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore(); }

// ---------- adem: wolkjes uit de mond ----------
// rate = wolkjes per seconde, size = straal in px, dir = -1/1 (kant waar het wolkje heen gaat)
function B42_adem(ctx, x, y, t, rate = 1, size = 14, dir = 1, a = 1, kleur = '#F2F2EE') { if (a <= 0.01) return;
  for (let k = 0; k < 3; k++) { const p = (t * rate + k / 3) % 1; if (p > 0.85) continue; const al = a * Math.sin(p / 0.85 * Math.PI) * 0.75; const px = x + dir * (10 + p * size * 4), py = y - p * size * 1.2, r = size * (0.5 + p * 0.9);
    ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = kleur; ctx.beginPath(); ctx.arc(px, py, r, 0, 6.283); ctx.arc(px + dir * r * 0.8, py - r * 0.3, r * 0.75, 0, 6.283); ctx.arc(px + dir * r * 0.3, py + r * 0.45, r * 0.6, 0, 6.283); ctx.fill(); ctx.restore(); } }

// ---------- lichaam (lib_anatomie) ----------
function B42_body(cx, yb, h) { BODY = { cx, yb, h }; }
function B42_pad(pts) { return anDense(pts, 80); } // punten in px langs een vloeiend pad
const B42_PAD = { // in hoofd-eenheden (AP); s = -1 rechterbeen (links in beeld), 1 linkerbeen
  o2In: s => [[0.0, 0.82], [0.0, 1.1], [0.0, 1.6], [s * 0.1, 1.85], [s * 0.38, 2.05]],
  o2Been: s => [[0.38 * -s, 2.05], [0.09, 2.15], [0.06, 2.4], [0.05, 2.9], [0.04, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.42, 4.35]],
  co2Uit: s => [[s * 0.42, 4.45], [s * 0.3, 4.2], [s * 0.27, 4.0], [s * 0.15, 3.72], [0.0, 3.4], [-0.02, 3.38], [-0.05, 2.9], [-0.04, 2.3], [0.04, 2.15], [s * 0.36, 2.0], [s * 0.1, 1.8], [0.0, 1.5], [0.0, 1.05], [0.0, 0.84]]
};
function B42_langs(ctx, P, n, t, speed, teken, a = 1, off = 0) { if (a <= 0.01) return; for (let i = 0; i < n; i++) { const u = ((t * speed + i / n + off) % 1 + 1) % 1; const [x, y] = anAlong(P, u); ctx.save(); ctx.globalAlpha *= a * Math.min(1, u * 8, (1 - u) * 8); teken(x, y, i); ctx.restore(); } }
// cellen in het lichaam: stipjes binnen de omtrek (niet in de vaten: die worden erover getekend)
const _b42Cel = {};
function B42_celStippen(ctx, a, t) { if (a <= 0.01) return; const k = BODY.cx + ',' + BODY.yb + ',' + BODY.h; let P = _b42Cel[k];
  if (!P) { P = []; ctx.save(); anPath(ctx, APs(anSym(AN_BODY))); for (let i = 0; i < 900 && P.length < 260; i++) { const [x, y] = AP((hash(i * 3 + 1) - 0.5) * 2.8, 0.95 + hash(i * 3 + 2) * 6.3); if (ctx.isPointInPath(x, y)) P.push([x, y, hash(i * 7)]); }
    anPath(ctx, APs(anSym(AN_HEAD))); for (let i = 0; i < 200 && P.length < 290; i++) { const [x, y] = AP((hash(i * 5 + 3) - 0.5) * 0.7, 0.1 + hash(i * 5 + 4) * 0.85); if (ctx.isPointInPath(x, y)) P.push([x, y, hash(i * 9)]); } ctx.restore(); _b42Cel[k] = P; }
  const HH = AHH(); ctx.save(); P.forEach(([x, y, r], i) => { const al = a * clamp(a * 3 - r * 2, 0, 1) * (0.7 + 0.3 * Math.sin(t * 3 + i)); if (al <= 0) return; ctx.globalAlpha = al; dot(ctx, x, y, HH * 0.035, C.goud); }); ctx.restore(); }
// gloed op de dijspieren (beide benen)
function B42_dijGloed(ctx, a, t) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; for (const s of [-1, 1]) { const M = p => anMir(p, s); anShape(M([[0.34, 3.75], [0.72, 3.8], [0.7, 4.4], [0.56, 5.05], [0.38, 5.1], [0.3, 4.5]]), rgba(C.koraal, 0.55 + 0.2 * Math.sin(t * 5)), C.koraal, 2.5); } ctx.restore(); }

// ---------- spiervezel op schaal (lengteaanzicht) ----------
// px = pixels per µm; de vezel is ± 80 µm dik; mitochondriën ± 1,5 µm lang tussen de myofibrillen; kernen aan de rand.
function B42_spiervezel(ctx, cx, cy, w, px, t = 0, o = {}) { const { mitoA = 1, hl = 0, hlN = 0 } = o; const h = 80 * px, y0 = cy - h / 2;
  // vezel: licht gebogen randen (een cilinder; de rand is nooit een rechte lijn)
  const rand = (sgn) => { const P = []; for (let i = 0; i <= 30; i++) { const x = cx - w / 2 + w * i / 30; P.push([x, cy + sgn * (h / 2 + Math.sin(i * 0.5 + sgn) * 4 + Math.sin(i * 0.17) * 6)]); } return P; };
  const T = rand(-1), B = rand(1).reverse(); ctx.save(); ctx.beginPath(); T.concat(B).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = B42.vezel; ctx.fill(); ctx.save(); ctx.clip();
  // myofibrillen als banden met dwarsstreping
  const nf = 9, fh = h / nf; for (let j = 0; j < nf; j++) { const yy = y0 + j * fh + fh * 0.12; roundRect(ctx, cx - w / 2 - 20, yy, w + 40, fh * 0.62, fh * 0.3); ctx.fillStyle = '#5E3E44'; ctx.fill();
    ctx.strokeStyle = rgba('#E8C0C0', 0.22); ctx.lineWidth = Math.max(1, px * 0.5); for (let x = cx - w / 2; x < cx + w / 2; x += 2.5 * px) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + fh * 0.62); ctx.stroke(); } }
  // mitochondriën tussen de myofibrillen (± 1,5 µm × 0,5 µm)
  const ml = 1.5 * px, mh = Math.max(3, 0.55 * px), lijst = [];
  for (let j = 1; j < nf; j++) { const yy = y0 + j * fh + fh * 0.02; for (let x = cx - w / 2 + (j % 2) * 1.2 * px; x < cx + w / 2; x += 2.6 * px) { const xx = x + (hash(j * 97 + Math.round(x)) - 0.5) * px; lijst.push([xx, yy]);
      ctx.save(); ctx.globalAlpha *= mitoA; roundRect(ctx, xx - ml / 2, yy - mh / 2, ml, mh, mh / 2); ctx.fillStyle = C.mito; ctx.fill(); ctx.strokeStyle = C.mitoR; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); } }
  // kernen aan de rand (± 10 µm lang)
  for (const kx of [-0.32, 0.12, 0.41]) { ctx.beginPath(); ctx.ellipse(cx + kx * w, y0 + 3.2 * px, 5 * px, 1.6 * px, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.2); }
  ctx.restore();
  ctx.beginPath(); T.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.strokeStyle = C.er; ctx.lineWidth = 2.5; ctx.stroke(); ctx.beginPath(); B.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  ctx.restore();
  // oplichten: gouden ringetjes om een paar mitochondriën
  if (hl > 0.01) { ctx.save(); ctx.globalAlpha *= hl; ctx.strokeStyle = C.mitoR; ctx.lineWidth = 2.5; lijst.forEach((m, i) => { if (hash(i * 13) > (hlN || 0.12)) return; ctx.beginPath(); ctx.arc(m[0], m[1], ml * 0.9, 0, 6.283); ctx.stroke(); }); ctx.restore(); }
  return { h, lijst, y0 }; }
function B42_schaal(ctx, x, y, px, um = 10, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const L = um * px; ctx.strokeStyle = C.text; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8); ctx.moveTo(x + L, y - 8); ctx.lineTo(x + L, y + 8); ctx.stroke();
  text(ctx, um + ' µm', x + L / 2, y - 14, fTekst(24, 700), C.text, 'center'); ctx.restore(); }

// ---------- glucose die in stukjes breekt ----------
function B42_glucoseBreekt(ctx, x, y, r, u, a = 1) { if (a <= 0.01) return; if (u <= 0.01) { molGlucose(ctx, x, y, r, { a }); return; }
  ctx.save(); ctx.globalAlpha *= a * (1 - clamp((u - 0.7) / 0.3, 0, 1)); for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3 + Math.PI / 6, an2 = an + Math.PI / 3, d = u * r * 1.4, mx = Math.cos(an + Math.PI / 6) * d, my = Math.sin(an + Math.PI / 6) * d;
    ctx.beginPath(); ctx.moveTo(x + mx + Math.cos(an) * r, y + my + Math.sin(an) * r); ctx.lineTo(x + mx + Math.cos(an2) * r, y + my + Math.sin(an2) * r); ctx.strokeStyle = C.oker; ctx.lineWidth = r * 0.3; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }

// ---------- kampvuur (Schema) ----------
function B42_kampvuur(ctx, x, y, s, t, a = 1, vlam = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  // stenen en houtblokken
  for (let i = 0; i < 7; i++) { const an = Math.PI * (0.05 + i * 0.15); ctx.beginPath(); ctx.ellipse(x + Math.cos(an) * 120 * s * (i % 2 ? 1 : 1.02) - 0 * s, y + 8 * s, 24 * s, 16 * s, 0, 0, 6.283); }
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(x + i * 38 * s, y + 6 * s, 22 * s, 15 * s, 0, 0, 6.283); shape(ctx, '#5A6478', '#7A8498', 1.5); }
  ctx.lineCap = 'round'; ctx.strokeStyle = '#7A5236'; ctx.lineWidth = 26 * s; ctx.beginPath(); ctx.moveTo(x - 100 * s, y - 4 * s); ctx.lineTo(x + 70 * s, y - 40 * s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 100 * s, y - 4 * s); ctx.lineTo(x - 70 * s, y - 40 * s); ctx.stroke();
  ctx.strokeStyle = '#E07A3F'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 22 * s); ctx.lineTo(x + 20 * s, y - 28 * s); ctx.stroke(); // gloeiend hout
  if (vlam > 0.01) { ctx.globalAlpha *= vlam; B42_vlam(ctx, x, y - 30 * s, 150 * s, t); }
  ctx.restore(); }
function B42_vlam(ctx, x, y, h, t, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const lagen = [['#E0573F', 1], ['#F0A03A', 0.7], ['#F7D774', 0.42]];
  lagen.forEach(([col, k], j) => { const hh = h * k * (1 + 0.07 * Math.sin(t * 9 + j)), w = h * 0.42 * k; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * 1.1, y - hh * 0.45, x - w * 0.2 + Math.sin(t * 7 + j) * w * 0.25, y - hh * 0.7, x + Math.sin(t * 6 + j) * w * 0.2, y - hh);
    ctx.bezierCurveTo(x + w * 0.3, y - hh * 0.6, x + w * 1.1, y - hh * 0.45, x + w, y); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }); ctx.restore(); }
// warmte: golvende lijntjes omhoog
function B42_warmte(ctx, x, y, w, h, t, a = 1, kleur = C.koraal) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = kleur; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const xx = x - w / 2 + w * (k + 0.5) / 3, p = (t * 0.6 + k * 0.33) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(p * Math.PI); ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, py = y - p * 30 - u * h; const px = xx + Math.sin(u * 9 - t * 4 + k) * 9; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
  ctx.restore(); }

// ---------- vet: geel druppeltje ----------
function B42_vet(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); // geel druppeltje (reeksbrief: vet = geel druppeltje)
  ctx.moveTo(x, y - r * 1.5); ctx.bezierCurveTo(x + r * 0.35, y - r * 0.9, x + r, y - r * 0.2, x + r, y + r * 0.25); ctx.arc(x, y + r * 0.25, r, 0, Math.PI); ctx.bezierCurveTo(x - r, y - r * 0.2, x - r * 0.35, y - r * 0.9, x, y - r * 1.5); ctx.closePath();
  ctx.fillStyle = B42.vet; ctx.fill(); ctx.lineWidth = Math.max(1.5, r * 0.08); ctx.strokeStyle = B42.vetR; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x - r * 0.35, y + r * 0.05, r * 0.18, r * 0.32, 0.3, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.4); ctx.fill(); ctx.restore(); }

// ---------- boom, blad, gebouw (Schema, 55 px/m) ----------
function B42_boom(ctx, x, yb, h, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // geen zichtbare wortels (BEELDAFSPRAKEN)
  ctx.fillStyle = B42.stam; ctx.beginPath(); ctx.moveTo(x - h * 0.04, yb); ctx.lineTo(x - h * 0.025, yb - h * 0.45); ctx.lineTo(x + h * 0.025, yb - h * 0.45); ctx.lineTo(x + h * 0.04, yb); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = B42.stam; ctx.lineWidth = h * 0.02; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, yb - h * 0.42); ctx.lineTo(x - h * 0.13, yb - h * 0.62); ctx.moveTo(x, yb - h * 0.45); ctx.lineTo(x + h * 0.12, yb - h * 0.66); ctx.stroke();
  const bol = [[0, 0.66, 0.3], [-0.17, 0.58, 0.2], [0.18, 0.6, 0.2], [-0.1, 0.8, 0.19], [0.12, 0.82, 0.18], [0, 0.88, 0.14]];
  bol.forEach(([dx, dy, r], i) => { ctx.beginPath(); ctx.arc(x + dx * h, yb - dy * h + Math.sin(t * 0.8 + i) * 2, r * h * 0.85, 0, 6.283); ctx.fillStyle = i % 2 ? B42.kruinL : B42.kruin; ctx.fill(); });
  ctx.restore(); }
function B42_blad(ctx, x, y, L, rot = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L * 0.25, -L * 0.3, L * 0.25, -L * 0.28, L / 2, 0); ctx.bezierCurveTo(L * 0.25, L * 0.28, -L * 0.25, L * 0.3, -L / 2, 0); ctx.closePath(); shape(ctx, '#5FA86E', '#8FCB98', 2);
  ctx.strokeStyle = '#A8DBB0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-L / 2 - L * 0.12, 0); ctx.lineTo(L * 0.46, 0); ctx.stroke(); ctx.lineWidth = 1.6;
  for (let i = 1; i < 6; i++) { const px = -L / 2 + L * i / 6.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, 0); ctx.quadraticCurveTo(px + L * 0.06, s * L * 0.08, px + L * 0.12, s * L * 0.16 * Math.sin(Math.PI * (i / 6.5 + 0.05))); ctx.stroke(); } }
  ctx.restore(); }
function B42_gebouw(ctx, x, yb, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = B42.muur; ctx.fillRect(x, yb - h, w, h); ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 2; ctx.strokeRect(x, yb - h, w, h);
  for (let f = 0; f < 3; f++) for (let k = 0; k < 3; k++) { const wx = x + 40 + k * (w - 80) / 3 + 10, wy = yb - h + 30 + f * (h / 3); ctx.fillStyle = '#3B4F72'; ctx.fillRect(wx, wy, (w - 80) / 3 - 30, h / 3 - 70); }
  ctx.restore(); }

// ---------- plantencel (2.2-tekening) met kleine mitochondriën en eigen kleur van de organellen ----------
// px = pixels per µm; de cel is ± 50 µm breed; bladgroenkorrel ± 5 µm (uit plantenCel); mitochondrium ± 1,2 µm.
const B42_PMITO = [[0.26, 0.1, 0.2], [0.49, 0.13, -0.3], [0.73, 0.09, 0.1], [0.95, 0.3, 1.4], [0.95, 0.62, 1.6], [0.79, 0.92, 0.3], [0.55, 0.93, -0.2], [0.3, 0.92, 0.4], [0.1, 0.82, 1.2], [0.06, 0.48, 1.5]];
function B42_plantCel(ctx, cx, cy, w, h, t, o = {}) { const { grijs = 0, chlLicht = 0, mitoFlits = 0, mitoHl = 0, chlHl = 0 } = o; const mGrijs = o.mitoGrijs == null ? grijs : o.mitoGrijs;
  const ank = plantenCel(ctx, cx, cy, w, h, { t, toonBladgroen: false, toonMito: false });
  const x0 = cx - w / 2, y0 = cy - h / 2, chl = [[0.37, 0.1, 0.05], [0.6, 0.1, -0.05], [0.83, 0.15, 0.35], [0.92, 0.47, 1.57], [0.9, 0.77, 2.0], [0.67, 0.9, 0.05], [0.43, 0.9, -0.1], [0.09, 0.66, 1.5]].map(p => [x0 + w * p[0], y0 + h * p[1], p[2]]);
  const L = Math.min(w, h) * 0.13; ctx.save(); if (grijs > 0) ctx.filter = `grayscale(${grijs}) brightness(${1 - 0.3 * grijs})`;
  chl.forEach((c, i) => { chloroplast(ctx, c[0], c[1], L, 1, c[2] + Math.sin(t * 0.3 + i) * 0.04); });
  ctx.filter = 'none'; ctx.restore();
  if (chlLicht > 0.01) chl.forEach((c, i) => { ctx.save(); ctx.globalAlpha *= chlLicht * (0.5 + 0.5 * Math.sin(t * 4 + i)); ctx.beginPath(); ctx.ellipse(c[0], c[1], L * 0.62, L * 0.4, c[2], 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
  if (chlHl > 0.01) chl.forEach((c) => { ctx.save(); ctx.globalAlpha *= chlHl; ctx.beginPath(); ctx.ellipse(c[0], c[1], L * 0.7, L * 0.48, c[2], 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
  const ml = Math.max(14, w * 0.026), ms = B42_PMITO.map(p => [x0 + w * p[0], y0 + h * p[1], p[2]]);
  ms.forEach((m, i) => { ctx.save(); if (mGrijs > 0) ctx.filter = `grayscale(${mGrijs}) brightness(${1 - 0.3 * mGrijs})`; ctx.translate(m[0], m[1]); ctx.rotate(m[2]); roundRect(ctx, -ml / 2, -ml * 0.2, ml, ml * 0.4, ml * 0.2); ctx.fillStyle = C.mito; ctx.fill(); ctx.strokeStyle = C.mitoR; ctx.lineWidth = 1.2; ctx.stroke(); ctx.filter = 'none'; ctx.restore();
    if (mitoHl > 0.01) { ctx.save(); ctx.globalAlpha *= mitoHl; ctx.beginPath(); ctx.arc(m[0], m[1], ml * 0.95, 0, 6.283); ctx.strokeStyle = C.mitoR; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
    if (mitoFlits > 0.01) { const p = (t * 0.9 + i * 0.37) % 1; energieFlits(ctx, m[0] + ml * 0.6 + p * 22, m[1] - 8 - p * 26, 9, { a: mitoFlits * Math.sin(p * Math.PI) }); } });
  return Object.assign(ank, { chl, ms, L }); }

// ---------- glazen bak met kamerplant, CO2-meter ----------
function B42_kamerplant(ctx, x, yb, h, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // h = hoogte inclusief pot
  const ph = h * 0.3, pw = h * 0.36; ctx.beginPath(); ctx.moveTo(x - pw / 2, yb - ph); ctx.lineTo(x + pw / 2, yb - ph); ctx.lineTo(x + pw * 0.38, yb); ctx.lineTo(x - pw * 0.38, yb); ctx.closePath(); shape(ctx, B42.pot, '#8A4A34', 1.5);
  ctx.fillStyle = B42.aarde; ctx.fillRect(x - pw * 0.46, yb - ph, pw * 0.92, 5);
  ctx.strokeStyle = '#4F8F5A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  [[-0.5, 0.95], [-0.2, 1], [0.15, 0.98], [0.45, 0.9], [0, 0.8]].forEach(([dx, k], i) => { const ex = x + dx * h * 0.5, ey = yb - ph - (h - ph) * k; ctx.beginPath(); ctx.moveTo(x + dx * 8, yb - ph); ctx.quadraticCurveTo(x + dx * h * 0.15, ey + (h - ph) * 0.4, ex, ey); ctx.stroke(); B42_blad(ctx, ex, ey, h * 0.32, -Math.PI / 2 + dx * 1.4 + Math.sin(t + i) * 0.03, 1); });
  ctx.restore(); }
function B42_bak(ctx, x, yb, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(B42.glas, 0.12); ctx.fillRect(x - w / 2, yb - h, w, h); ctx.strokeStyle = rgba(B42.glas, 0.85); ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, yb - h, w, h);
  ctx.fillStyle = rgba(B42.glas, 0.6); ctx.fillRect(x - w / 2 - 8, yb - h - 10, w + 16, 10); // deksel: de bak is dicht
  ctx.strokeStyle = rgba('#FFFFFF', 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2 + 14, yb - h + 20); ctx.lineTo(x - w / 2 + 14, yb - h * 0.45); ctx.stroke(); ctx.restore(); }
function B42_meter(ctx, x, y, w, h, frac, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 10); shape(ctx, '#1E2534', C.line, 2);
  const ih = (h - 16) * clamp(frac, 0, 1); roundRect(ctx, x + 8, y + h - 8 - ih, w - 16, Math.max(4, ih), 6); ctx.fillStyle = '#B9C1CE'; ctx.fill();
  for (let k = 1; k < 5; k++) { ctx.strokeStyle = rgba(C.line, 0.6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + w - 14, y + 8 + (h - 16) * k / 5); ctx.lineTo(x + w - 4, y + 8 + (h - 16) * k / 5); ctx.stroke(); }
  text(ctx, 'CO₂', x + w / 2, y - 16, fTekst(28, 700), C.text, 'center'); ctx.restore(); }
function B42_tafel(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#6A5440'; ctx.fillRect(x - w / 2, y, w, 16); ctx.fillRect(x - w / 2 + 20, y + 16, 14, 860 - y - 16); ctx.fillRect(x + w / 2 - 34, y + 16, 14, 860 - y - 16); ctx.restore(); }
function B42_zon(ctx, x, y, r, a = 1, t = 0) { zon(ctx, x, y, r, a, t); }
function B42_maan(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#E8E4D0'; ctx.fill(); ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.25, r * 0.9, 0, 6.283); ctx.fillStyle = C.bgSchema; ctx.fill(); ctx.restore(); }

// ---------- strook met vaste posities (voor het spiegelen van fotosynthese en verbranding) ----------
// geeft de x-middens van de delen; pijlX = midden van de pijl; zelfde maten als vergelijking() in teken_basis.js
function B42_strookPos(cx, links, rechts, schaal = 1) { const vak = 210 * schaal, plus = 52 * schaal, pijlB = 240 * schaal;
  const delen = [...links.flatMap((n, i) => i ? ['+', n] : [n]), '→', ...rechts.flatMap((n, i) => i ? ['+', n] : [n])];
  const bw = delen.reduce((s, d) => s + (d === '+' ? plus : d === '→' ? pijlB : vak), 0); let x = cx - bw / 2; const uit = [];
  delen.forEach((d, i) => { const b = d === '+' ? plus : d === '→' ? pijlB : vak; uit.push({ d, x: x + b / 2, kant: i < links.length * 2 - 1 ? 'L' : (d === '→' ? 'P' : 'R') }); x += b; }); return uit; }

// ---------- röntgenblik: Noor zelf (castboek) met organen en vaten uit lib_anatomie óver haar lichaam ----------
// Romp: anatomie-schaal zo gezet dat schouder (1,45 kop) en heup (3,45 kop) samenvallen met die van het castpersonage;
// benen: apart geschaald van heup tot voet (het castpersonage heeft kortere benen dan de anatomiefiguur van 7,3 koppen).
let B42X = null;
function B42_xrayZet(x, voet, h, id = 'noor') { const P = CAST[id]; const H = h * (P.lengte || 1), hh = H / (P.kop || 6.1), top = voet - H;
  const sch = top + hh * 1.42, heup = top + hh * 3.45, HH = (heup - sch) / 2; B42X = { cx: x, voet, sch, heup, HH, hh, top };
  BODY = { cx: x, yb: sch - 1.45 * HH + 7.3 * HH, h: 7.3 * HH }; }
function XP(ax, ay) { const X = B42X; return [X.cx + ax * X.HH, ay <= 3.45 ? X.sch + (ay - 1.45) * X.HH : X.heup + (ay - 3.45) * (X.voet - X.heup) / 3.85]; }
function B42_xpad(pts) { const out = [], m = pts.length; for (let i = 0; i < m - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(m - 1, i + 2)];
    for (let k = 0; k < 8; k++) { const s = k / 8, s2 = s * s, s3 = s2 * s; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3); out.push(XP(f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]))); } }
  out.push(XP(pts[m - 1][0], pts[m - 1][1])); return out; }
function B42_xlijn(ctx, pts, col, w) { const P = B42_xpad(pts); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function B42_xpoly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => { const [x, y] = XP(p[0], p[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); }
const B42_DIJ = s => [[0.34, 3.75], [0.66, 3.82], [0.64, 4.4], [0.52, 5.05], [0.36, 5.1], [0.3, 4.5]].map(p => [p[0] * s, p[1]]);
function B42_noorXray(ctx, x, voet, h, t, o = {}) {
  const { outfit = 'sport', pose = 'handenHeup', uit = 'neutraal', xa = 0.85, breath = t * 2.4, beat = t * 7, longG = 0, dij = 0, vaten = 1 } = o;
  const r = persoon(ctx, 'noor', x, voet, h, { outfit, pose, uit, kijk: 1, t }); B42_xrayZet(x, voet, h); const HH = B42X.HH;
  ctx.save(); ctx.globalAlpha *= xa;
  // röntgenblik: de romp iets donkerder, zodat de organen erop te zien zijn
  ctx.save(); ctx.globalAlpha *= 0.45; B42_xpoly(ctx, [[-0.62, 1.5], [0.62, 1.5], [0.66, 2.6], [0.6, 3.4], [-0.6, 3.4], [-0.66, 2.6]]); ctx.fillStyle = '#0E1522'; ctx.fill(); ctx.restore();
  if (dij > 0.01) for (const s of [-1, 1]) { ctx.save(); ctx.globalAlpha *= dij; B42_xpoly(ctx, B42_DIJ(s)); ctx.fillStyle = rgba(C.koraal, 0.6 + 0.2 * Math.sin(t * 5)); ctx.fill(); ctx.strokeStyle = C.koraal; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
  if (vaten > 0.01) { ctx.save(); ctx.globalAlpha *= vaten; const A = [AN_SLAG.aorta, AN_SLAG.hals(-1), AN_SLAG.hals(1), AN_SLAG.been(-1), AN_SLAG.been(1)], V = [AN_ADER.hol, AN_ADER.holO, AN_ADER.hals2, AN_ADER.been(-1), AN_ADER.been(1)];
    V.forEach(p => B42_xlijn(ctx, p, ANA.ader, Math.max(2, 0.04 * HH))); A.forEach(p => B42_xlijn(ctx, p, ANA.slag, Math.max(2, 0.034 * HH))); ctx.restore(); }
  anTrachea(1); anLungs(1, breath, longG); anHeart(1, beat);
  ctx.restore(); return r; }
// paden in het lichaam (anatomie-coördinaten; begint in de hals, niet over het gezicht)
const B42_XPAD = {
  o2In: s => [[0.0, 1.05], [0.0, 1.6], [s * 0.1, 1.85], [s * 0.38, 2.05]],
  o2Been: s => [[0.09, 2.15], [0.06, 2.4], [0.05, 2.9], [0.04, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.4, 4.35]],
  co2Uit: s => [[s * 0.4, 4.45], [s * 0.3, 4.2], [s * 0.27, 4.0], [s * 0.15, 3.72], [0.0, 3.4], [-0.05, 2.9], [-0.04, 2.3], [0.04, 2.15], [s * 0.36, 2.0], [s * 0.1, 1.8], [0.0, 1.5], [0.0, 1.05]] };
// cellen in het lichaam (röntgen): stipjes in romp en benen, niet in de vaten (die liggen erover)
function _b42inPoly(x, y, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
let _b42xc = null;
function B42_xcellen(ctx, a, t) { if (a <= 0.01) return; if (!_b42xc) { _b42xc = []; const P = anSym(AN_BODY); for (let i = 0; i < 2000 && _b42xc.length < 130; i++) { const ax = (hash(i * 3 + 1) - 0.5) * 1.6, ay = 1.55 + hash(i * 3 + 2) * 5.5; if (Math.abs(ax) > 0.62 && ay < 3.6) continue; if (_b42inPoly(ax, ay, P)) _b42xc.push([ax, ay, hash(i * 7)]); } }
  ctx.save(); _b42xc.forEach(([ax, ay, r], i) => { const al = a * clamp(a * 3 - r * 2, 0, 1) * (0.7 + 0.3 * Math.sin(t * 3 + i)); if (al <= 0) return; const [x, y] = XP(ax, ay); ctx.globalAlpha = al; dot(ctx, x, y, Math.max(2.5, B42X.HH * 0.028), rgba('#F2F2EE', 0.75)); }); ctx.restore(); }
// Basis biologie 4.2 Verbranding in je cellen — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema voor de trap, het lichaam, de stroken en de samenvatting; Micro binnen zoomcirkels en -vlakken (spier → spiercel → mitochondrium; blad → plantencel).
// Cast: de leerling = Noor (standaardkleding; in het lichaam-met-organen de anatomiefiguur), de docent = mevrouw Visser (outfit 'practicum'); geen namen.
// Schaal: trap 110 px/m (Noor 1,65 m); spiervezel ± 80 µm dik met mitochondriën van ± 1,5 µm; plantencel ± 50 µm (12 px/µm); stofsymbolen zijn symbolen (strook, niet op schaal).

const L42 = (ctx, a, fn) => B42_laag(ctx, a, fn);
// Strook tekenen uit vaste posities: A(i) = zichtbaarheid per deel, over(i) = [x,y] voor een symbool dat onderweg is
function B42_strook(ctx, cy, pos, A, o = {}) { const { schaal = 1, boven = '', licht = 0, t = 0, over = null, toon = {} } = o;
  pos.forEach((p, i) => { const a = A(i); if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (p.d === '+') text(ctx, '+', p.x, cy + 12 * schaal, `600 ${44 * schaal}px ${F.tekst}`, C.text2, 'center');
    else if (p.d === '→') { const x0 = p.x - 120 * schaal + 18 * schaal, x1 = p.x + 120 * schaal - 18 * schaal; ctx.strokeStyle = C.text; ctx.lineWidth = 4 * schaal; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(x1 - 20 * schaal, cy - 13 * schaal); ctx.moveTo(x1, cy); ctx.lineTo(x1 - 20 * schaal, cy + 13 * schaal); ctx.stroke();
      if (boven) text(ctx, boven, p.x, cy - 22 * schaal, `600 ${26 * schaal}px ${F.tekst}`, C.goud, 'center');
      if (licht > 0.01) lichtStralen(ctx, p.x + 10, cy - 64 * schaal, 90 * schaal, { a: licht, t, n: 2, hoek: 1.2 }); }
    else { const ov = over && over(i); const ex = toon[p.d] || 0; if (ov) stof(ctx, p.d, ov[0], ov[1], 26 * schaal); else stof(ctx, p.d, p.x, cy - 18 * schaal, 26 * schaal * (1 + 0.15 * ex));
      if (!ov) text(ctx, p.d, p.x, cy + 46 * schaal, `600 ${Math.max(24, 24 * schaal)}px ${F.tekst}`, C.text, 'center'); }
    ctx.restore(); }); }
// stap-voor-stap opbouwen: aantal zichtbare delen (float) → zichtbaarheid van deel i
const B42_opbouw = (n) => (i) => clamp(n - i, 0, 1);
function B42_noorBoven(ctx, t, q, rate, o = {}) { // close-up boven aan de trap: Noor hijgt, open raam achter haar
  bg(ctx, 'schema'); ctx.fillStyle = B42.muur; ctx.fillRect(0, 0, W, 840); ctx.fillStyle = B42.vloer; ctx.fillRect(0, 840, W, 40);
  B42_raam(ctx, 220, 200, 300, 380, 1);
  // bovenkant van de trap rechts, met leuning
  ctx.strokeStyle = B42.leuning; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1250, 540); ctx.lineTo(1920, 540); ctx.stroke(); ctx.lineWidth = 5; for (let x = 1250; x <= 1920; x += 70) { ctx.beginPath(); ctx.moveTo(x, 545); ctx.lineTo(x, 840); ctx.stroke(); }
  metaText(ctx, 'TRAPGAT', 1585, 500, C.text2, 'center', 22);
  const r = persoon(ctx, 'noor', 860, 842, 580, { outfit: 'sport', uit: o.uit || 'moe', pose: o.pose || 'handenHeup', kijk: 1, t });
  const h = r.hoofd || { x: 860, y: 320, r: 40 }; B42_adem(ctx, h.x + h.r * 0.35, h.y + h.r * 0.55, t, rate, o.wolk || 16, 1, 1);
  return r; }

Object.assign(SCENES, {
  title(ctx, t) { ctx.save(); ctx.beginPath(); ctx.arc(1580, 500, 270, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.clip();
    const v = B42_spiervezel(ctx, 1580, 500, 640, 3.2, t); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(1580, 500, 270, 0, 6.283); ctx.clip(); v.lijst.forEach((m, i) => { if (hash(i * 7) > 0.1) return; const p = (t * 0.7 + hash(i * 3)) % 1; energieFlits(ctx, m[0] + p * 16, m[1] - 10 - p * 30, 10, { a: Math.sin(p * Math.PI) }); }); ctx.restore();
    ctx.beginPath(); ctx.arc(1580, 500, 270, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 1.5; ctx.stroke(); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { const tB = q.at('Boven') - 0.1;
    if (t < tB) { bg(ctx, 'schema'); B42_trappenhuis(ctx); const u = clamp(t / Math.max(0.5, tB - 0.05), 0, 1), p = B42_trapPos(u, 2, 3);
      persoon(ctx, 'noor', p.x, p.y, 187, { outfit: 'sport', zij: true, gang: 'ren', kijk: p.kijk, t }); return; }
    const rate = 1.4 + 1.0 * q.on('sneller', 1, 0.8);
    B42_noorBoven(ctx, t, q, rate, { wolk: 16 + 6 * q.on('sneller', 1, 0.8) });
    const Pz = q.on('Waarom', 1, 0.5);
    L42(ctx, Pz, () => { roundRect(ctx, 1240, 150, 580, 150, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); metaText(ctx, 'RAADSEL VAN DE TRAP', 1280, 200, C.goud, 'left', 24); text(ctx, 'Waarom hijg je?', 1280, 262, fTitel(48), C.text, 'left'); }); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); const Zu = q.on('zuurstof', 1, 0.5), In = q.on('adem', 1, 1.6);
    const r = B42_noorXray(ctx, 640, 862, 800, t, { breath: t * 2.4 });
    const En = q.on('energie', 1, 0.5) * (1 - q.on('Waar', 1, 0.5));
    if (En > 0) for (let i = 0; i < 6; i++) { const [x, y] = XP((i % 2 ? 0.3 : -0.3), 2.0 + i * 0.45), p = (t * 0.8 + i * 0.3) % 1; energieFlits(ctx, x, y - p * 10, 14, { a: En * (0.4 + 0.6 * Math.sin(p * Math.PI)) }); }
    // zuurstof: eerst bij de mond, dan ingeademd naar de longen
    const h = r.hoofd || { x: 640, y: 150, r: 50 }, mx = h.x, my = h.y + h.r * 0.55;
    for (let i = 0; i < 3; i++) { const sx = mx + 170 + i * 46, sy = my - 30 + (i % 2) * 40; if (In < 1) molZuurstof(ctx, lerp(sx, mx + 20, In), lerp(sy, my, In), 11, { a: Zu * (1 - In), rot: t + i }); }
    if (In > 0.5) for (const s of [-1, 1]) B42_langs(ctx, B42_xpad(B42_XPAD.o2In(s)), 3, t, 0.35, (x, y, i) => molZuurstof(ctx, x, y, 7, { rot: i }), clamp(In * 2 - 1, 0, 1), s * 0.2);
    L42(ctx, Zu * (1 - In), () => naamBij(ctx, 'zuurstof', '', mx + 230, my - 60, 1, 'left', C.teal));
    const Vb = q.on('verbranding', 1, 0.5);
    L42(ctx, Vb, () => { text(ctx, 'verbranding', 1180, 300, fTitel(72), C.text, 'left'); metaText(ctx, 'ENERGIE UIT JE ETEN', 1184, 350, C.koraal, 'left', 26); });
    vraagteken(ctx, 1420, 640, q.on('Waar', 1, 0.5), 220);
    L42(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 1420, 740, C.goud, 'center', 30)); },

  s05(ctx, t, q) { bg(ctx, 'schema'); const Lo = q.on('longen', 1, 0.5), Bl = q.on('bloed', 1, 0.6), Ce = q.on('cellen', 1, 1.2);
    B42_noorXray(ctx, 760, 862, 800, t, { longG: Lo * 0.8 });
    B42_xcellen(ctx, Ce, t);
    for (const s of [-1, 1]) B42_langs(ctx, B42_xpad(B42_XPAD.o2In(s)), 2, t, 0.35, (x, y, i) => molZuurstof(ctx, x, y, 6, { rot: i }), Lo, s * 0.3);
    if (Bl > 0) [-1, 1].forEach((s, j) => B42_langs(ctx, B42_xpad(AN_SLAG.aorta.concat(AN_SLAG.been(s).slice(1))), 3, t, 0.22, (x, y, i) => molZuurstof(ctx, x, y, 5, { rot: i + j }), Bl, j * 0.17));
    regel(ctx, 'antwoord c: in je cellen', 80, 140, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    const [cx, cy] = XP(0.62, 4.55); naamBij(ctx, 'cellen', '', cx + 70, cy, Ce, 'left');
    const [lx, ly] = XP(-0.75, 2.05); naamBij(ctx, 'longen', '', lx - 120, ly, Lo, 'right');
    const [bx, by] = XP(-0.32, 5.8); naamBij(ctx, 'bloed', '', bx - 110, by, Bl, 'right', C.koraal); },

  s06(ctx, t, q) { bg(ctx, 'schema'); B42_noorXray(ctx, 210, 862, 760, t, { dij: 1, vaten: 0.6 });
    const [tx, ty] = XP(-0.48, 4.4); const Z1 = ramp(t, 0, 0.8), px = lerp(3.2, 5.4, ramp(t, 0.4, 2.6)), Mi = q.on('mitochondri', 1, 0.6);
    let v = null;
    zoomCircle(ctx, 760, 420, 300, tx, ty, '', Z1, () => { B42_micro(ctx); v = B42_spiervezel(ctx, 760, 420, 760, px, t, { hl: Mi, hlN: 0.06 }); B42_schaal(ctx, 700, 680, px, 10, 1); });
    naamBij(ctx, 'spiercel', '± 80 µm dik', 760, 790, Z1, 'center');
    L42(ctx, Mi, () => naamBij(ctx, 'mitochondriën', '', 760, 178, 1, 'center'));
    const m = v && v.lijst.length ? v.lijst.reduce((b, c) => Math.hypot(c[0] - 900, c[1] - 380) < Math.hypot(b[0] - 900, b[1] - 380) ? c : b) : [900, 380];
    const Z2 = ramp(t, q.at('mitochondri') + 0.5, 0.8);
    zoomCircle(ctx, 1500, 320, 210, m[0], m[1], '', Z2, () => { B42_micro(ctx); mitochondrion(ctx, 1500, 320, 300, -0.12, 1, 7); });
    naamBij(ctx, 'mitochondrium', '', 1500, 585, Z2, 'center');
    const St = ramp(t, q.at('glucose') - 0.4, 0.5); if (St <= 0.01) return;
    L42(ctx, St, () => { roundRect(ctx, 1110, 615, 780, 250, 16); shape(ctx, rgba(C.fill, 0.55), C.line, 1.5); metaText(ctx, 'VERBRANDING', 1140, 656, C.goud, 'left', 26);
      L42(ctx, q.on('boek', 1, 0.5), () => metaText(ctx, 'OOK: DISSIMILATIE', 1866, 656, C.text, 'right', 24)); });
    const cy = 740, G = q.on('glucose', 1, 0.5), Zu = q.on('zuurstof', 1, 0.5), Af = q.on('afgebroken', 1, 0.5), Co = q.on('koolstofdioxide', 1, 0.5), Wa = q.on('water', 1, 0.5), En = q.on('energie', 1, 0.5);
    const item = (a, x, naam) => L42(ctx, a, () => { stof(ctx, naam, x, cy, 22); text(ctx, naam, x, cy + 64, fTekst(24, 600), C.text, 'center'); });
    item(G, 1180, 'glucose'); item(Zu, 1295, 'zuurstof');
    L42(ctx, Math.max(G, Zu), () => { pijl(ctx, 1355, cy, 1490, cy, C.text, 1, 4); });
    item(Co, 1585, 'koolstofdioxide'); item(Wa, 1712, 'water'); item(En, 1822, 'energie');
    if (Af > 0) { const u = clamp((t - q.at('afgebroken')) / 1.6, 0, 1); B42_glucoseBreekt(ctx, lerp(1180, 1425, ease(u * 1.6)), cy - 50, 20, clamp(u * 1.6 - 0.6, 0, 1), 1 - clamp((t - q.at('afgebroken') - 2.4) / 0.5, 0, 1)); }
  },

  s07(ctx, t, q) { bg(ctx, 'schema'); const S = 1.15, pos = B42_strookPos(960, ['glucose', 'zuurstof'], ['koolstofdioxide', 'water', 'energie'], S);
    const w = [['glucose', 1], ['plus', 1], ['zuurstof', 1], ['wordt', 1], ['koolstofdioxide', 1], ['plus', 2], ['water', 1], ['energie', 1], ['energie', 1]];
    const n = w.reduce((s, [x, k], i) => s + ramp(t, q.at(x, k) - 0.15 + (i === 8 ? 0.25 : 0), 0.35), 0);
    zoomCircle(ctx, 960, 250, 120, 960, 250, '', ramp(t, 0, 0.4), () => { B42_micro(ctx); mitochondrion(ctx, 960, 250, 170, -0.12, 1, 6); });
    metaText(ctx, 'VERBRANDING · IN HET MITOCHONDRIUM', 960, 430, C.goud, 'center', 28); metaText(ctx, 'OOK: DISSIMILATIE', 960, 470, C.text, 'center', 24);
    B42_strook(ctx, 600, pos, (i) => 0.3 + 0.7 * clamp(n - i, 0, 1), { schaal: S, toon: { energie: q.on('energie', 1, 0.4) } });
  },

  s08(ctx, t, q) { bg(ctx, 'schema'); const Ce = q.on('cellen', 1, 0.5), Vl = q.on('vlammen', 1, 0.4), Sp = q.on('stapjes', 1, 0.6), Wa2 = q.on('warmte', 2, 0.5), Vt = q.on('vet', 1, 0.5), Ge = q.on('geen', 2, 0.6);
    // links: kampvuur (tot 'stapjes')
    const Kv = 1 - Sp;
    L42(ctx, Kv, () => { B42_kampvuur(ctx, 470, 720, 1, t, 1, 1);
      const Zu = q.on('zuurstof', 1, 0.5); for (let i = 0; i < 4; i++) { const p = (t * 0.35 + i / 4) % 1; molZuurstof(ctx, lerp(120, 380, p), 640 - i * 18 + Math.sin(t + i) * 8, 11, { a: Zu * Math.sin(p * Math.PI), rot: i }); }
      naamBij(ctx, 'zuurstof', '', 140, 560, Zu, 'left', C.teal);
      const Co = q.on('koolstofdioxide', 1, 0.5); for (let i = 0; i < 4; i++) { const p = (t * 0.3 + i / 4) % 1; molCO2(ctx, 470 + Math.sin(i * 2 + t) * 60, lerp(520, 260, p), 10, { a: Co * Math.sin(p * Math.PI), rot: i }); }
      naamBij(ctx, 'koolstofdioxide', '', 560, 300, Co, 'left', '#B9C1CE');
      const Wm = q.on('warmte', 1, 0.5); B42_warmte(ctx, 470, 480, 300, 160, t, Wm); naamBij(ctx, 'warmte', '', 300, 420, Wm, 'right', C.koraal); });
    // rechts: een spiercel (Micro) zonder vlam
    zoomVak42(ctx, 1340, 420, 230, 760, Ce, () => { B42_micro(ctx); B42_spiervezel(ctx, 1340, 420, 800, 3.6, t); });
    naamBij(ctx, 'spiercel', '', 1340, 700, Ce, 'center');
    const Fl = Vl * (1 - Sp); L42(ctx, Fl, () => { B42_vlam(ctx, 1340, 470, 160, t, 0.9); kruis(ctx, 1340, 400, 80, ramp(t, q.at('vlammen') + 0.3, 0.3)); });
    // kleine stapjes: glucose (en vet) gaan een trap af; bij elke tree een flitsje
    const tS = q.at('stapjes');
    L42(ctx, Sp * (1 - Ge), () => { const x0 = 160, y0 = 300, dx = 120, dy = 85; ctx.strokeStyle = C.text; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 40, y0 + 30); for (let k = 0; k < 5; k++) { ctx.lineTo(x0 + dx * (k + 1) - 40, y0 + 30 + dy * k); ctx.lineTo(x0 + dx * (k + 1) - 40, y0 + 30 + dy * (k + 1)); } ctx.stroke();
      const u = clamp((t - tS) / 5.5, 0, 1), k = Math.min(4, Math.floor(u * 5)), f = u * 5 - k, gx = x0 + dx * (k + ease(f)), gy = y0 + dy * (k + (f > 0.5 ? ease((f - 0.5) * 2) : 0));
      for (let j = 0; j <= k; j++) { const p = j === k ? f : 1; if (j > 0 || p > 0.5) energieFlits(ctx, x0 + dx * j + 50, y0 - 30 + dy * j - p * 20, 22, { a: j === k ? Math.sin(Math.min(1, p) * Math.PI) : 0.25 }); }
      molGlucose(ctx, gx, gy - 10, 34 * (1 - u * 0.4), { rot: u * 3 }); B42_vet(ctx, gx - 70, gy - 4, 24, Vt); });
    L42(ctx, Vt * (1 - Ge), () => naamBij(ctx, 'vet', '', 120, 260, 1, 'left', B42.vet));
    B42_warmte(ctx, 1340, 170, 360, 110, t, Wa2 * (1 - Ge * 0.6)); L42(ctx, Wa2, () => naamBij(ctx, 'warmte', '', 1560, 150, 1, 'left', C.koraal));
    // de energie zat al in de glucose
    L42(ctx, Ge, () => { const x = 480, y = 470, r = 120; molGlucose(ctx, x, y, r, { rot: 0 }); for (let i = 0; i < 3; i++) energieFlits(ctx, x + (i - 1) * 50, y + (i % 2) * 20 - 10, 26, { a: 0.6 + 0.4 * Math.sin(t * 5 + i) }); text(ctx, 'glucose', x, y + r + 60, fTekst(32, 700), C.oker, 'center'); }); },

  s09(ctx, t, q) { const Bs = q.on('beenspieren', 1, 0.5), Gl = q.on('glucose', 1, 0.6), Zu = q.on('zuurstof', 1, 0.6), Co = q.on('koolstofdioxide', 1, 0.6), Lo = q.on('longen', 1, 0.6), Sn = q.on('sneller', 1, 1), Zu2 = q.on('zuurstof', 2, 0.6), Ui = q.on('uit', 1, 0.6);
    // terug naar de trap: zelfde plek als de cold open, nu met röntgenblik (geen sprong)
    bg(ctx, 'schema'); ctx.fillStyle = B42.muur; ctx.fillRect(0, 0, W, 840); ctx.fillStyle = B42.vloer; ctx.fillRect(0, 840, W, 40); B42_raam(ctx, 120, 200, 280, 360, 1);
    ctx.strokeStyle = B42.leuning; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1300, 540); ctx.lineTo(1920, 540); ctx.stroke(); ctx.lineWidth = 5; for (let x = 1300; x <= 1920; x += 70) { ctx.beginPath(); ctx.moveTo(x, 545); ctx.lineTo(x, 840); ctx.stroke(); }
    const X = ramp(t, q.at('beenspieren') - 0.3, 0.6), br = t * (2.4 + 2.6 * Sn);
    const r = B42_noorXray(ctx, 760, 842, 760, t, { uit: 'moe', xa: 0.85 * X, breath: br, beat: t * (7 + 3 * Bs), dij: Bs * (0.7 + 0.3 * Math.sin(t * 6)) });
    const [bx, by] = XP(0.6, 4.95); naamBij(ctx, 'beenspieren', '', bx + 40, by, Bs, 'left');
    for (const s of [-1, 1]) { const P = B42_xpad(B42_XPAD.o2Been(s)); B42_langs(ctx, P, 3, t, 0.3, (x, y) => molGlucose(ctx, x, y, 7), Gl, 0.1 + s * 0.2);
      B42_langs(ctx, P, 3, t, 0.3, (x, y, i) => molZuurstof(ctx, x, y, 5, { rot: i }), Zu, 0.25 + s * 0.2);
      const Pc = B42_xpad(B42_XPAD.co2Uit(s)); B42_langs(ctx, Pc.slice(0, Math.round(Pc.length * (Lo > 0 ? 1 : 0.55))), 3, t, 0.3, (x, y) => molCO2(ctx, x, y, 5), Co, s * 0.25);
      const [tx, ty] = XP(s * 0.48, 4.4); for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3 + s * 0.2) % 1; energieFlits(ctx, tx + (i - 1) * 16, ty - p * 26, 11, { a: Gl * Math.sin(p * Math.PI) }); } }
    // adem: wolkjes uit de mond, groter en sneller; koolstofdioxide naar buiten, meer zuurstof naar binnen
    const h = r.hoofd || { x: 760, y: 150, r: 50 }, mx = h.x + h.r * 0.35, my = h.y + h.r * 0.55;
    B42_adem(ctx, mx, my, t, 1.8 + 1.4 * Sn, 16 + 12 * Sn, 1, 1);
    for (let i = 0; i < 4; i++) { const p = (t * (0.5 + 0.4 * Sn) + i / 4) % 1; molCO2(ctx, mx + 60 + p * 260, my - p * 70 + Math.sin(i + t) * 10, 8, { a: Math.max(Lo * 0.6, Ui) * Math.sin(p * Math.PI), rot: i }); }
    L42(ctx, Zu2, () => { for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; molZuurstof(ctx, mx + 300 - p * 240, my + 80 - p * 60, 8, { a: Zu2 * Math.sin(p * Math.PI), rot: i }); } });
    const [lx, ly] = XP(-0.75, 2.05); naamBij(ctx, 'longen', '', lx - 130, ly, Lo, 'right'); },


  // ---------- H2 ----------
  s10(ctx, t, q) { bg(ctx, 'schema'); const Fo = q.on('fotosynthese', 1, 0.6), Om = q.on('omgekeerde', 1, 0.8);
    // buiten: gebouw met open raam, boom (± 12 m), blad (± 8 cm) in een zoomcirkel; 55 px/m
    L42(ctx, 1 - Fo, () => { ctx.fillStyle = '#22304A'; ctx.fillRect(0, 860, W, 20); B42_gebouw(ctx, 120, 860, 500, 550); B42_raam(ctx, 470, 455, 110, 120, 1); B42_boom(ctx, 1060, 860, 660, 1, t);
      const u = clamp(t / Math.max(1, q.at('blad') + 0.4), 0, 1); const cx = lerp(560, 1160, ease(u)), cy = lerp(500, 330, ease(u)) + Math.sin(t * 2) * 6;
      ctx.save(); ctx.globalAlpha *= 0.8 * (1 - clamp((u - 0.92) * 12, 0, 1)); ctx.fillStyle = '#C9D0DA'; ctx.beginPath(); ctx.arc(cx, cy, 44, 0, 6.283); ctx.arc(cx + 40, cy - 14, 34, 0, 6.283); ctx.arc(cx - 36, cy + 8, 30, 0, 6.283); ctx.fill(); ctx.restore();
      if (u < 0.97) for (let i = 0; i < 3; i++) molCO2(ctx, cx - 30 + i * 30, cy - 2 + (i % 2) * 14, 7, { rot: i + t });
      const Zb = q.on('blad', 1, 0.6); zoomCircle(ctx, 1560, 380, 240, 1190, 330, '', Zb, () => { ctx.fillStyle = '#20324E'; ctx.fillRect(1300, 120, 520, 520); B42_blad(ctx, 1560, 380, 380, -0.35, 1);
        for (let i = 0; i < 3; i++) { const p = (t * 0.4 + i / 3) % 1; molCO2(ctx, lerp(1380, 1540, p), 230 + i * 40 + p * 60, 9, { a: Zb * Math.sin(p * Math.PI), rot: i }); } });
      naamBij(ctx, 'blad', '± 8 cm', 1560, 660, Zb, 'center'); metaText(ctx, 'BOOM ± 12 M', 1060, 160, C.text2, 'center', 22); });
    // strook fotosynthese (boven) en verbranding (onder, gespiegeld)
    if (Fo <= 0.01) return;
    const P1 = B42_strookPos(960, ['koolstofdioxide', 'water'], ['glucose', 'zuurstof']), P2 = B42_strookPos(960 + (1446 - 1184) / 2, ['glucose', 'zuurstof'], ['koolstofdioxide', 'water', 'energie']);
    const a1 = (i) => [Fo, q.on('water', 1, 0.4), q.on('water', 1, 0.4), q.on('licht', 1, 0.4), q.on('glucose', 1, 0.4), q.on('zuurstof', 1, 0.4), q.on('zuurstof', 1, 0.4)][i];
    L42(ctx, Fo, () => metaText(ctx, 'FOTOSYNTHESE', P1[0].x - 100, 240, C.groen, 'left', 26));
    B42_strook(ctx, 330, P1, a1, { boven: 'licht', licht: q.on('licht', 1, 0.5), t, toon: {} });
    if (q.on('Verbranding', 1, 0.5) <= 0.01) return;
    L42(ctx, q.on('Verbranding', 1, 0.5), () => metaText(ctx, Om > 0.5 ? 'VERBRANDING · OMGEKEERD' : 'VERBRANDING', P2[0].x - 100, 570, C.koraal, 'left', 26));
    const bron = { glucose: P1[4].x, zuurstof: P1[6].x, koolstofdioxide: P1[0].x, water: P1[2].x };
    B42_strook(ctx, 660, P2, (i) => P2[i].d === 'energie' ? ramp(t, q.at('Verbranding') + 1.5, 0.5) : (P2[i].d === '+' || P2[i].d === '→' ? ramp(t, q.at('Verbranding') + 1.2, 0.5) : (t >= q.at('Verbranding') ? 1 : 0)),
      { over: (i) => { const d = P2[i].d, u = ease(clamp((t - q.at('Verbranding')) / 1.6, 0, 1)); if (!(d in bron) || u >= 1) return null; return [lerp(bron[d], P2[i].x, u), lerp(330 - 18, 660 - 18, u)]; } }); },

  s11(ctx, t, q) { bg(ctx, 'schema'); const Vr = q.on('Verbrandt', 1, 0.8);
    B42_blad(ctx, 230, 470, 280, -0.5, 1); naamBij(ctx, 'blad', '', 230, 620, 1, 'center');
    zoomCircle(ctx, 1000, 450, 380, 300, 430, '', ramp(t, 0, 0.5), () => { B42_micro(ctx); const A = B42_plantCel(ctx, 1000, 450, 600, 420, t, { grijs: Vr, chlLicht: (1 - Vr) * q.on('glucose', 1, 0.5) });
      if (Vr < 1) A.chl.forEach((c, i) => { const p = (t * 0.5 + i * 0.29) % 1; molGlucose(ctx, c[0] + (500 - c[0] > 0 ? 1 : -1) * 0 + Math.cos(i) * p * 30, c[1] + Math.sin(i) * p * 30, 7, { a: (1 - Vr) * q.on('glucose', 1, 0.5) * Math.sin(p * Math.PI) }); });
      B42_schaal(ctx, 940, 770, 12, 10, 1); });
    naamBij(ctx, 'plantencel', '± 50 µm', 1400, 160, ramp(t, 0, 0.5), 'left');
    vraagteken(ctx, 1640, 600, Vr, 200); L42(ctx, q.on('denk', 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 1640, 700, C.goud, 'center', 30)); },

  s13(ctx, t, q) { bg(ctx, 'schema'); const tN1 = q.at('nacht', 1), tMi = q.at('mitochondri'), tOv = q.at('Overdag'), tNa = q.at('Nachts');
    // dag (1) of nacht (0): dag → nacht → wisselt rustig → overdag → 's nachts
    let dag; if (t < tN1) dag = 1; else if (t < tMi) dag = 0; else if (t < tOv - 0.3) dag = (Math.sin((t - tMi) * 1.6 + 1.6) > 0 ? 1 : 0); else if (t < tNa) dag = 1; else dag = 0;
    const D = dag; const Hl = q.on('mitochondri', 1, 0.5) * (1 - q.on('groeien', 1, 0.6) * 0.7);
    B42_blad(ctx, 230, 470, 280, -0.5, 1); naamBij(ctx, 'blad', '', 230, 620, 1, 'center');
    zoomCircle(ctx, 1000, 450, 380, 300, 430, '', 1, () => { B42_micro(ctx); B42_plantCel(ctx, 1000, 450, 600, 420, t, { grijs: 1 - D, mitoGrijs: 0, chlLicht: D, mitoFlits: 1, mitoHl: Hl });
      if (!D) { ctx.fillStyle = rgba('#0A1020', 0.35); ctx.fillRect(600, 50, 800, 800); } B42_schaal(ctx, 940, 770, 12, 10, 1); });
    B42_zon(ctx, 1700, 640, 55, D, t); B42_maan(ctx, 1700, 640, 55, 1 - D);
    metaText(ctx, D ? 'DAG' : 'NACHT', 1700, 750, D ? C.goud : C.text2, 'center', 28);
    regel(ctx, 'antwoord a: ja, dag en nacht', 80, 140, ramp(t, 0.1, 0.4), C.groen, 40, 'left', 700);
    naamBij(ctx, 'mitochondrium', '', 1392, 515, q.on('mitochondri', 1, 0.5), 'left');
    naamBij(ctx, 'bladgroenkorrel', '', 1362, 300, q.on('fotosynthese', 1, 0.5) * D, 'left', C.groen);
  },

  s14(ctx, t, q) { bg(ctx, 'schema'); const Dk = q.on('donker', 1, 0.8), Oc = q.on('ochtend', 1, 0.6), Vb = q.on('verbranding', 1, 0.5);
    const nacht = Oc > 0.5 ? 0 : 1; ctx.fillStyle = B42.muur; ctx.fillRect(0, 0, W, 860); ctx.fillStyle = B42.vloer; ctx.fillRect(0, 860, W, 20);
    B42_raam(ctx, 1460, 170, 300, 260, 0, nacht); if (nacht) B42_maan(ctx, 1610, 270, 40, 1); else B42_zon(ctx, 1610, 270, 36, 1, t);
    // docent (± 1,70 m = 560 px → 330 px/m); tafel 0,75 m; bak 60 × 55 cm; kamerplant ± 40 cm
    persoon(ctx, 'visser', 470, 860, 560, { outfit: 'practicum', pose: t < q.at('donker') ? 'wijs' : 'staan', uit: 'praat', kijk: 1, t });
    B42_tafel(ctx, 1080, 612, 560); B42_kamerplant(ctx, 1040, 612, 132, 1, t); B42_bak(ctx, 1040, 612, 200, 180);
    const frac = 0.2 + 0.55 * clamp((t - q.at('donker')) / Math.max(1, q.at('ochtend') - q.at('donker') + 1.2), 0, 1);
    B42_meter(ctx, 1190, 440, 52, 170, frac);
    // in het donker: koolstofdioxide komt uit de plant in de bak
    for (let i = 0; i < 6; i++) { const p = (t * 0.25 + i / 6) % 1; molCO2(ctx, 975 + (i % 3) * 60, lerp(540, 450, p), 6, { a: Math.max(Dk, Vb) * Math.sin(p * Math.PI) * 0.9, rot: i }); }
    if (Vb > 0) for (let i = 0; i < 3; i++) { const p = (t * 0.8 + i / 3) % 1; energieFlits(ctx, 1010 + i * 30, 540 - p * 20, 10, { a: Vb * Math.sin(p * Math.PI) }); }
    // het donker: de kamer wordt donkerder (alleen buiten de meter en de bak zichtbaar)
    const dk = Dk * (1 - Oc); if (dk > 0) { ctx.fillStyle = rgba('#05080F', 0.35 * dk); ctx.fillRect(0, 0, W, 880); }
  },

  // ---------- Samenvatting ----------
  s15(ctx, t, q) { bg(ctx, 'schema'); const Ce = q.on('cellen', 1, 0.5), Mi = q.on('mitochondri', 1, 0.6), Gl = q.on('Glucose', 1, 0.4), Vt = q.on('vet', 1, 0.5), In = q.on('inspanning', 1, 0.5), Pl = q.on('planten', 1, 0.5);
    // route: longen → bloed → spiercel → mitochondrium
    const R = 1; L42(ctx, R, () => { B42_longIcoon(ctx, 260, 240, 1); naamBij(ctx, 'longen', '', 260, 380, 1, 'center');
      ctx.strokeStyle = '#C2453E'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(380, 240); ctx.lineTo(680, 240); ctx.stroke(); for (let i = 0; i < 4; i++) { const p = (t * 0.4 + i / 4) % 1; molZuurstof(ctx, 390 + p * 280, 240, 6, { rot: i }); }
      pijl(ctx, 690, 240, 720, 240, '#C2453E', 1, 6, 22); naamBij(ctx, 'bloed', '', 530, 300, 1, 'center', C.koraal); });
    zoomVak42(ctx, 920, 240, 110, 340, 1, () => { B42_micro(ctx); B42_spiervezel(ctx, 920, 240, 380, 1.8, t); });
    naamBij(ctx, 'spiercel', '', 920, 395, 1, 'center', Ce > 0.5 ? C.goud : C.text);
    zoomCircle(ctx, 1330, 240, 130, 960, 240, '', 1, () => { B42_micro(ctx); mitochondrion(ctx, 1330, 240, 190, -0.12, 1, 6); });
    naamBij(ctx, 'mitochondrium', '', 1480, 250, 1, 'left', Mi > 0.5 ? C.goud : C.text);
    // strook
    const S = 0.95, pos = B42_strookPos(960, ['glucose', 'zuurstof'], ['koolstofdioxide', 'water', 'energie'], S), n = Gl * 3 + q.on('koolstofdioxide', 1, 0.4) * 4 + q.on('energie', 1, 0.4) * 2;
    B42_strook(ctx, 560, pos, (i) => 0.3 + 0.7 * clamp(n - i, 0, 1), { schaal: S });
    L42(ctx, Vt, () => { B42_vet(ctx, pos[0].x - 170 + 30 * (1 - Vt), 540, 18); text(ctx, 'vet', pos[0].x - 170, 606, fTekst(24, 600), C.text, 'center'); text(ctx, 'of', pos[0].x - 85, 552, fTekst(30, 600), C.text2, 'center'); });
    // de leerling: hijgt bij inspanning
    L42(ctx, In, () => { const r = persoon(ctx, 'noor', 260, 862, 240, { outfit: 'sport', uit: Pl > 0.5 ? 'neutraal' : 'moe', pose: 'handenHeup', kijk: 1, t }); const h = r.hoofd || { x: 260, y: 650, r: 18 };
      B42_adem(ctx, h.x + h.r * 0.35, h.y + h.r * 0.55, t, Pl > 0.5 ? 0.6 : 2.2, Pl > 0.5 ? 7 : 11, 1, 1); });
    // de plant: dag en nacht
    L42(ctx, Pl, () => { const D = Math.sin(t * 1.8) > 0 ? 1 : 0; // een tak van de boom door het raam (de boom zelf is ± 12 m)
      ctx.save(); roundRect(ctx, 1530, 640, 330, 220, 10); ctx.fillStyle = D ? '#7FA8D8' : '#101A2E'; ctx.fill(); ctx.clip();
      ctx.strokeStyle = B42.stam; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1880, 700); ctx.quadraticCurveTo(1720, 760, 1560, 830); ctx.stroke();
      [[1820, 715, -0.6], [1760, 745, 0.5], [1700, 770, -0.9], [1640, 795, 0.4], [1600, 812, -0.4]].forEach(([x, y, r], i) => B42_blad(ctx, x, y + (i % 2 ? 28 : -28), 70, r + Math.sin(t + i) * 0.04, 1));
      B42_zon(ctx, 1580, 690, 22, D, t); B42_maan(ctx, 1580, 690, 22, 1 - D); ctx.restore(); roundRect(ctx, 1530, 640, 330, 220, 10); ctx.strokeStyle = '#D8E0EA'; ctx.lineWidth = 5; ctx.stroke(); }); },

  // ---------- Raadsel ----------
  s16(ctx, t, q) { bg(ctx, 'schema');
    roundRect(ctx, 760, 70, 400, 90, 16); shape(ctx, rgba(C.bgSchema, 0.95), C.goud, 2); text(ctx, 'Raadsel', 960, 132, fTitel(52), C.text, 'center');
    const Af = 1; L42(ctx, Af, () => metaText(ctx, 'IEMAND RAAKT 10 KG VET KWIJT', 960, 270, C.text2, 'center', 28));
    const r = lerp(150, 100, ramp(t, q.at('kwijt'), 14)); B42_vet(ctx, 960, 520, r * 0.85, 1);
    vraagteken(ctx, 1320, 600, q.on('Hoe', 1, 0.5), 200); },
});

// Micro-vlak (afgeronde rechthoek); Micro alleen binnen het vlak, Schema eromheen (naar zoomVak uit 2.1).
function zoomVak42(ctx, x, y, h2, w, a, fn) { if (a <= 0.01) return; const w2 = w / 2; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w2, y - h2, 2 * w2, 2 * h2, 22); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.save(); roundRect(ctx, x - w2, y - h2, 2 * w2, 2 * h2, 22); ctx.clip(); fn(); ctx.restore();
  roundRect(ctx, x - w2, y - h2, 2 * w2, 2 * h2, 22); ctx.strokeStyle = rgba(C.line, 0.5); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
// longen als icoon (samenvatting)
function B42_longIcoon(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#E6D3C3'; roundRect(ctx, x - 7, y - 95, 14, 70, 6); ctx.fill();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 14, y - 40); ctx.bezierCurveTo(x + s * 70, y - 80, x + s * 100, y + 10, x + s * 90, y + 80); ctx.bezierCurveTo(x + s * 60, y + 95, x + s * 22, y + 80, x + s * 16, y + 50); ctx.closePath(); shape(ctx, '#E8A2A8', '#C9787F', 2); }
  ctx.restore(); }
