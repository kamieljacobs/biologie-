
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
// Basis biologie 4.3 Voeding en vertering — eigen tekeningen (v1.0, 10 dec 2026).
// Lichaam met organen: castpersonage + spijsverteringskanaal uit personages/lib_anatomie.js (vormen AN_SLOK, AN_MAAG,
// AN_LEVER, AN_DIK, anDunPts, kleuren ANA), afgestemd op de verhoudingen van het castpersonage (zie B43_map).
// Maag links in het lichaam = rechts in beeld, net onder het middenrif; lever rechts in het lichaam = links in beeld.

// ---------- uit personages/lib_anatomie.js (alleen wat deze film nodig heeft) ----------
let BODY = { cx: 960, yb: 900, h: 700 };
const ANA = { huid: '#D9A982', lever: '#8E3B32', leverL: '#A84E43', maag: '#E39C8A', maagS: '#C67D6C',
  darm: '#EDB79F', darmS: '#C98C74', dik: '#D9967A', dikS: '#B67459', slok: '#D98C80' };
const AN_H = 7.3;
function AB() { const HH = BODY.h / AN_H; return { HH, top: BODY.yb - BODY.h, cx: BODY.cx }; }
function AP(x, y) { const b = AB(); return [b.cx + x * b.HH, b.top + y * b.HH]; }
function APs(pts) { return pts.map(p => AP(p[0], p[1])); }
function AHH() { return AB().HH; }
function anPath(ctx, P, closed = true) { const n = P.length; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); const N = closed ? n : n - 1;
  for (let i = 0; i < N; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n]; const a0 = (!closed && i === 0) ? p1 : p0, a3 = (!closed && i === n - 2) ? p2 : p3;
    ctx.bezierCurveTo(p1[0] + (p2[0] - a0[0]) / 6, p1[1] + (p2[1] - a0[1]) / 6, p2[0] - (a3[0] - p1[0]) / 6, p2[1] - (a3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (closed) ctx.closePath(); }
function anSym(R) { const L = R.slice().reverse().filter(p => p[0] !== 0).map(p => [-p[0], p[1]]); return R.concat(L); }
function anDense(pts, n = 60) { const P = APs(pts), out = []; const m = P.length; for (let i = 0; i < m - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m - 1, i + 2)];
  for (let k = 0; k < n / m + 2; k++) { const s = k / (n / m + 2); const s2 = s * s, s3 = s2 * s; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3); out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(P[m - 1]); return out; }
const AN_SLOK = [[0.0, 1.2], [0.01, 1.5], [0.02, 1.9], [0.06, 2.2], [0.12, 2.37]];
const AN_MAAG = [[0.1, 2.38], [0.26, 2.29], [0.46, 2.32], [0.58, 2.47], [0.59, 2.71], [0.48, 2.89], [0.27, 2.96], [0.06, 2.91], [-0.07, 2.82], [-0.06, 2.74], [0.08, 2.77], [0.22, 2.74], [0.31, 2.63], [0.27, 2.49], [0.16, 2.45]];
const AN_LEVER = [[-0.67, 2.3], [-0.4, 2.2], [-0.12, 2.23], [0.08, 2.27], [0.2, 2.32], [0.06, 2.42], [-0.1, 2.52], [-0.34, 2.67], [-0.58, 2.7], [-0.69, 2.55]];
const AN_DIK = [[-0.44, 3.72], [-0.5, 3.42], [-0.52, 3.05], [-0.46, 2.84], [-0.22, 2.98], [0.1, 3.04], [0.38, 2.92], [0.54, 2.76], [0.57, 3.05], [0.54, 3.5], [0.42, 3.8], [0.2, 3.74], [0.07, 3.82], [0.0, 3.98]];
function anDunPts() { const P = [[-0.06, 2.76], [-0.18, 2.84], [-0.2, 3.02], [0.02, 3.1]]; const rows = 5; for (let r = 0; r < rows; r++) { const y = 3.16 + r * 0.1, dir = r % 2 ? -1 : 1; for (let k = 0; k <= 6; k++) { const u = k / 6; P.push([dir * (-0.34 + 0.68 * u), y + Math.sin(u * Math.PI * 3) * 0.025]); } } P.push([-0.38, 3.66], [-0.44, 3.7]); return P; }
const AN_TRUNK = [[0, 1.36], [0.55, 1.5], [0.64, 2.1], [0.6, 2.95], [0.65, 3.5], [0.45, 3.9], [0, 3.98]];
const AN_MAAGWEG = [[0.12, 2.37], [0.3, 2.45], [0.45, 2.6], [0.4, 2.8], [0.2, 2.85], [0.0, 2.8], [-0.06, 2.76]]; // pad van de hap door de maag

// ---------- het castpersonage met het kanaal erin ----------
// B43_map: anatomie-eenheden (lib_anatomie) → pixels, afgestemd op de schouders en heupen van het castpersonage.
function B43_map(wie, x, voet, h) { const P = CAST[wie] || {}; const hE = h * (P.lengte || 1), hh = hE / (P.kop || 6.1), top = voet - hE;
  const sch = top + 1.42 * hh, heup = top + 3.45 * hh; const ky = (heup + 0.42 * hh - sch) / (3.98 - 1.36), kx = ky * 1.18;
  return { ky, kx, sx: kx / ky, y0: sch - 1.36 * ky, x, hh, top, mond: [x, top + 0.95 * hh] }; }
function B43_zet(M) { BODY = { cx: M.x, yb: M.y0 + 7.3 * M.ky, h: 7.3 * M.ky }; }
function B43_px(M, p) { return [M.x + (p[0] - M.x) * M.sx, p[1]]; } // horizontale rek
function B43_dicht(M, pts, n) { B43_zet(M); return anDense(pts, n).map(p => B43_px(M, p)); }
// paden van de route (pixels): mond → slokdarm → maag → dunne darm → dikke darm (tot de anus)
function B43_route(M) { B43_zet(M); const slokStart = AP(0, 1.2); const mondPad = [[M.x, M.top + 1.18 * M.hh], B43_px(M, slokStart)]; // hap vanaf de hals: niets over het gezicht
  return { mond: mondPad, slok: B43_dicht(M, AN_SLOK, 40), maag: B43_dicht(M, AN_MAAGWEG, 50), dun: B43_dicht(M, anDunPts(), 200), dik: B43_dicht(M, AN_DIK.slice().reverse().slice(0, -1).concat([[-0.44, 3.72]]).reverse(), 120) }; }
function B43_lang(P) { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
function B43_op(P, u) { u = clamp(u, 0, 1); const L = B43_lang(P); let r = u * L; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (r <= d || i === P.length - 1) { const k = d ? Math.min(1, r / d) : 0; return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } r -= d; } return P[P.length - 1]; }
function B43_lijn(ctx, P, w, col, dash = null) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); }
function B43_vorm(ctx, M, pts, fill, stroke, lw = 2, dash = null) { B43_zet(M); ctx.save(); ctx.translate(M.x, 0); ctx.scale(M.sx, 1); ctx.translate(-M.x, 0); anPath(ctx, APs(pts)); ctx.restore();
  ctx.save(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.stroke(); } ctx.restore(); }
// buis met wand: donkere rand + lichte vulling; dash = gestippelde omtrek (orgaan ontbreekt)
function B43_buis(ctx, P, w, col, colS, o = {}) { const { dash = null, t = 0, golf = 0 } = o;
  if (dash) { B43_lijn(ctx, P, w + 3, rgba(colS, 0.9), dash); B43_lijn(ctx, P, w - 3, C.bgSchema); return; }
  B43_lijn(ctx, P, w + 3, colS);
  if (golf > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; for (let i = 1; i < P.length; i++) { ctx.lineWidth = w * (1 + golf * Math.sin(i * 0.35 - t * 4)); ctx.beginPath(); ctx.moveTo(P[i - 1][0], P[i - 1][1]); ctx.lineTo(P[i][0], P[i][1]); ctx.stroke(); } ctx.restore(); }
  else B43_lijn(ctx, P, w, col); }
function B43_gloed(ctx, P, w, g) { if (g <= 0.01) return; ctx.save(); ctx.globalAlpha *= g; ctx.shadowColor = C.goud; ctx.shadowBlur = 18; B43_lijn(ctx, P, w + 10, rgba(C.goud, 0.55)); ctx.restore(); }

// lichaam: castpersonage, romp half doorzichtig, organen op hun plek. o.hl = {mond, slok, maag, dun, dik} 0..1 (goud)
// o.weg = {maag: true} of {dun: true}: orgaan gestippeld (ontbreekt). o.lever: 0..1 (zonder naam, voor de plek).
function B43_lijf(ctx, wie, x, voet, h, o = {}) { const { t = 0, hl = {}, weg = {}, kanaal = 1, outfit, uit = 'neutraal', pose = 'staan', kijk = 1, lever = 0.6, romp = 0.62 } = o;
  const r = persoon(ctx, wie, x, voet, h, { t, outfit, uit, pose, kijk });
  const M = B43_map(wie, x, voet, h); const R = B43_route(M); if (kanaal <= 0.01) return { M, R, r };
  ctx.save(); ctx.globalAlpha *= kanaal;
  B43_vorm(ctx, M, anSym(AN_TRUNK), rgba(C.bgSchema, romp), rgba(C.line, 0.35), 1.5); // kijkje in de buik
  const w = M.ky, k = (v) => v * w;
  if (lever > 0) { ctx.save(); ctx.globalAlpha *= lever * 0.55; B43_vorm(ctx, M, AN_LEVER, rgba(ANA.lever, 0.8), ANA.leverL, 1.5); ctx.restore(); }
  B43_gloed(ctx, R.slok, k(0.05), hl.slok || 0); B43_buis(ctx, R.slok, k(0.05), ANA.slok, '#A8625A');
  B43_gloed(ctx, R.dik, k(0.12), hl.dik || 0); B43_buis(ctx, R.dik, k(0.12), ANA.dik, ANA.dikS, { dash: weg.dik ? [10, 9] : null, t, golf: 0.04 });
  if (weg.dun) { const n = R.dun.length, keep = Math.floor(n * 0.16); B43_lijn(ctx, R.dun.slice(keep), 2.5, rgba(ANA.darm, 0.8), [7, 7]); B43_buis(ctx, R.dun.slice(0, keep + 1), k(0.065), ANA.darm, ANA.darmS); }
  else { B43_gloed(ctx, R.dun, k(0.065), hl.dun || 0); B43_buis(ctx, R.dun, k(0.065), ANA.darm, ANA.darmS, { t, golf: 0.06 }); }
  if (weg.maag) { B43_vorm(ctx, M, AN_MAAG, rgba(C.bgSchema, 0.9), ANA.maag, 4, [9, 7]); }
  else { if ((hl.maag || 0) > 0.01) { ctx.save(); ctx.globalAlpha *= hl.maag; ctx.shadowColor = C.goud; ctx.shadowBlur = 24; B43_vorm(ctx, M, AN_MAAG, null, C.goud, 8); ctx.restore(); }
    const kn = o.kneed || 0; B43_zet(M); const c = B43_px(M, AP(0.3, 2.62)); ctx.save(); ctx.translate(c[0], c[1]); const sq = 1 + kn * 0.05 * Math.sin(t * 5); ctx.scale(sq, 2 - sq); ctx.translate(-c[0], -c[1]);
    B43_vorm(ctx, M, AN_MAAG, ANA.maag, ANA.maagS, 2); ctx.restore(); }
  ctx.restore();
  if ((hl.mond || 0) > 0.01) { ctx.save(); ctx.globalAlpha *= hl.mond; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(M.mond[0], M.mond[1] + 2, M.hh * 0.24, 0, 6.283); ctx.stroke(); ctx.restore(); }
  return { M, R, r }; }
// plekken voor namen en zoomcirkels (pixels)
function B43_plek(M, naam) { B43_zet(M); const p = { slok: [0.02, 1.75], maag: [0.36, 2.62], dun: [0.0, 3.36], dik: [-0.5, 3.2], dikR: [0.56, 3.3], lever: [-0.35, 2.45], anus: [0, 3.98] }[naam]; return B43_px(M, AP(p[0], p[1])); }

// hap (bolus) op de route; fase: 0..1 mond, 1..2 slokdarm, 2..3 maag, 3..4 dunne darm, 4..5 dikke darm
function B43_hapPos(R, f) { const d = ['mond', 'slok', 'maag', 'dun', 'dik']; const i = clamp(Math.floor(f), 0, 4); return B43_op(R[d[i]], f >= 5 ? 1 : f - i); }
function B43_hap(ctx, x, y, s = 1, a = 1, kleur = null) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, 13 * s, 10 * s, 0.3, 0, 6.283); shape(ctx, kleur || C.oker, rgba('#0D1420', 0.6), 2);
  ctx.beginPath(); ctx.arc(x + 4 * s, y - 2 * s, 4 * s, 0, 6.283); ctx.fillStyle = '#F2D46A'; ctx.fill(); ctx.restore(); }

// ---------- voedsel en moleculen ----------
// broodje kaas (zijaanzicht), w = breedte in px; hap = 0..1 hap eruit (rechterkant)
function B43_broodje(ctx, x, y, w, o = {}) { const { a = 1, hap = 0 } = o; if (a <= 0.01) return; const s = w / 250; ctx.save(); ctx.globalAlpha *= a;
  if (hap > 0) { ctx.beginPath(); ctx.rect(x - 200 * s, y - 120 * s, 400 * s, 240 * s); for (let i = 0; i < 3; i++) ctx.arc(x + (125 - 10) * s, y + (-40 + i * 34) * s, 34 * s * hap, 0, 6.283, true); ctx.clip('evenodd'); }
  broodje(ctx, x, y, s, 1); ctx.restore(); }
// zetmeel = ketting van okerkleurige zeshoekjes (molGlucose); cuts = indexen waarna geknipt is, sep = 0..1 uit elkaar
function B43_zetmeelPos(x, y, n, r = 18, o = {}) { const { cuts = [], sep = 0, golf = 0.25, ph = 0, rot = 0 } = o; const sp = (c) => typeof sep === 'function' ? sep(c) : sep;
  const step = r * 2.05, pos = []; let off = 0, grp = 0; for (let i = 0; i < n; i++) { if (cuts.includes(i - 1)) { off += sp(i - 1) * r * 2.2; grp++; } const yy = Math.sin(i * 0.8 + ph) * r * golf + (typeof sep !== 'function' && sep > 0 ? Math.sin(grp * 2.1) * sep * r * 1.2 : 0);
    pos.push([x + (i * step + off) * Math.cos(rot) - yy * Math.sin(rot), y + (i * step + off) * Math.sin(rot) + yy * Math.cos(rot)]); } return pos; }
// o.sep mag een functie zijn (per knip 0..1); o.gloed(i) = 0..1 gouden binding tussen i en i+1 vlak voor het knippen
function B43_zetmeel(ctx, x, y, n, r = 18, o = {}) { const { a = 1, cuts = [], sep = 0, gloed = null } = o; if (a <= 0.01) return []; const sp = (c) => typeof sep === 'function' ? sep(c) : sep; ctx.save(); ctx.globalAlpha *= a;
  const pos = B43_zetmeelPos(x, y, n, r, o);
  for (let i = 1; i < n; i++) { if (cuts.includes(i - 1) && sp(i - 1) > 0.03) continue; const g = gloed ? gloed(i - 1) : 0; ctx.strokeStyle = g > 0.05 ? C.goud : lighten(C.oker, 0.25); ctx.lineWidth = Math.max(2, r * 0.18) * (1 + g); ctx.beginPath(); ctx.moveTo(pos[i - 1][0], pos[i - 1][1]); ctx.lineTo(pos[i][0], pos[i][1]); ctx.stroke(); }
  pos.forEach(p => molGlucose(ctx, p[0], p[1], r)); ctx.restore(); return pos; }
// vet = geel druppeltje
function B43_vet(ctx, x, y, r = 16, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.86, 0, 0, 6.283); ctx.fillStyle = '#F2D46A'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = rgba('#0D1420', 0.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.3, r * 0.25, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.45); ctx.fill(); ctx.restore(); }
// eiwit = kralenketting (kralen in vier tinten); pts = punten; los = 0..1 kralen uit elkaar (geknipt)
const B43_KRAAL = ['#C9A35C', '#D98C80', '#9FBF7F', '#8CB4D9'];
function B43_kraal(ctx, x, y, r, i, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = B43_KRAAL[i % 4]; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = rgba('#0D1420', 0.55); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.28, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.25); ctx.fill(); ctx.restore(); }
function B43_eiwit(ctx, x, y, n, r = 11, o = {}) { const { a = 1, knip = [], sep = 0, ph = 0, golf = 1, rot = 0 } = o; if (a <= 0.01) return []; const pos = []; let off = 0, grp = 0;
  for (let i = 0; i < n; i++) { if (knip.includes(i - 1)) { off += sep * r * 2.4; grp++; } const u = i * r * 1.9 + off, v = Math.sin(i * 0.9 + ph) * r * 1.6 * golf + (sep > 0 ? Math.cos(grp * 1.7) * sep * r * 1.2 : 0); pos.push([x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)]); }
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(C.text, 0.55); ctx.lineWidth = 2.5; for (let i = 1; i < n; i++) { if (knip.includes(i - 1) && sep > 0.03) continue; ctx.beginPath(); ctx.moveTo(pos[i - 1][0], pos[i - 1][1]); ctx.lineTo(pos[i][0], pos[i][1]); ctx.stroke(); }
  pos.forEach((p, i) => B43_kraal(ctx, p[0], p[1], r, i * 3 + 1)); ctx.restore(); return pos; }
// enzym = opgevouwen kralenketting tot een bolletje met een inkeping (bek opent en sluit: knip 0..1)
function B43_enzym(ctx, x, y, R = 60, o = {}) { const { a = 1, rot = 0, knip = 0, gloed = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const bek = 0.55 - 0.35 * knip; // halve openingshoek van de inkeping (rad), naar rechts
  ctx.beginPath(); ctx.moveTo(R * 0.18, 0); ctx.arc(0, 0, R, bek, 6.283 - bek); ctx.closePath(); ctx.fillStyle = rgba('#7A8BA8', 0.55); ctx.fill();
  if (gloed > 0) { ctx.save(); ctx.globalAlpha *= gloed; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(R * Math.cos(bek), R * Math.sin(bek)); ctx.lineTo(R * 0.18, 0); ctx.lineTo(R * Math.cos(bek), -R * Math.sin(bek)); ctx.stroke(); ctx.restore(); }
  // de keten: kralen langs de rand en een kronkel erbinnen
  const k = []; const nR = 16; for (let i = 0; i <= nR; i++) { const an = bek + 0.12 + (6.283 - 2 * bek - 0.24) * i / nR; k.push([Math.cos(an) * R * 0.82, Math.sin(an) * R * 0.82]); }
  [[-0.35, -0.5], [-0.5, 0], [-0.3, 0.45], [0.05, 0.3], [-0.1, -0.05], [0.0, -0.4]].forEach(p => k.push([p[0] * R, p[1] * R]));
  ctx.strokeStyle = rgba('#C9D2E2', 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); k.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  k.forEach((p, i) => { ctx.beginPath(); ctx.arc(p[0], p[1], R * 0.11, 0, 6.283); ctx.fillStyle = ['#8FA0C0', '#A8B4CC', '#7A8BA8'][i % 3]; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = rgba('#0D1420', 0.5); ctx.stroke(); });
  ctx.restore(); }
// kruimel: onregelmatig brokje brood met een stukje zetmeelketting erin (hij bestaat nog uit grote moleculen)
function B43_kruimel(ctx, x, y, r = 50, o = {}) { const { a = 1, seed = 2, binnen = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); for (let i = 0; i <= 9; i++) { const an = i / 9 * 6.283, rr = r * (0.82 + 0.3 * hash(seed * 13 + i % 9)); i ? ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr) : ctx.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath();
  ctx.fillStyle = '#B98F4E'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = lighten('#B98F4E', 0.35); ctx.stroke();
  if (binnen > 0) { ctx.save(); ctx.clip(); ctx.globalAlpha *= 0.85 * binnen; const rr = r * 0.17; for (let j = -1; j <= 1; j++) B43_zetmeel(ctx, x - r * 0.95, y + j * rr * 2.6, 7, rr, { ph: j + seed }); ctx.restore(); }
  ctx.restore(); }

// ---------- bloedvat (Micro, recht stuk) en darmwand ----------
function B43_rbc(ctx, x, y, r, an = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, 6.283); ctx.fillStyle = '#C2453E'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = lighten('#C2453E', 0.25); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, r * 0.18, 0, 0, 6.283); ctx.fillStyle = rgba('#7A1E1E', 0.35); ctx.fill(); ctx.restore(); }
// horizontaal bloedvat van x0 tot x1 rond y, binnenhoogte hh; wand bovenaan met openingen (alleen kleine moleculen passen)
function B43_vat(ctx, x0, x1, y, hh, t = 0, o = {}) { const { a = 1, n = 0, speed = 60, wandBoven = true } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#5A1E26'; ctx.fillRect(x0, y - hh / 2, x1 - x0, hh); ctx.fillStyle = rgba('#C2453E', 0.18); for (let k = 0; k < 3; k++) { const xx = x0 + (((t * speed * 0.6 + k * 0.33 * (x1 - x0)) % (x1 - x0)) + (x1 - x0)) % (x1 - x0); ctx.fillRect(xx, y - hh * 0.3, 60, hh * 0.6); } // stroming
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y - hh / 2, x1 - x0, hh); ctx.clip(); for (let i = 0; i < n; i++) { const xx = x0 + (((hash(i * 3) * (x1 - x0) + t * speed * (0.8 + 0.4 * hash(i))) % (x1 - x0)) + (x1 - x0)) % (x1 - x0); B43_rbc(ctx, xx, y + (hash(i * 5) - 0.5) * hh * 0.5, hh * 0.24, 0.2 * Math.sin(i + t)); } ctx.restore();
  ctx.fillStyle = '#B5574A'; for (const yy of [y - hh / 2, y + hh / 2]) { if (yy < y && !wandBoven) continue; for (let xx = x0; xx < x1; xx += 46) ctx.fillRect(xx, yy - 6, 36, 12); } // wand met kleine openingen
  ctx.restore(); }
function B43_micro(ctx) { ctx.fillStyle = C.bgMicro; ctx.fillRect(0, 0, W, H); } // Micro zonder korrel (beeldafspraak)
// plooiige darmwand: golvende band van cellen; y = midden, amp = hoogte van de plooien
function B43_wand(ctx, x0, x1, y, dik = 46, amp = 40, o = {}) { const { a = 1, gloed = 0, per = 260 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const f = (x) => y + Math.sin((x - x0) / per * 6.283) * amp; const pad = (off) => { ctx.beginPath(); for (let x = x0; x <= x1; x += 6) { const yy = f(x) + off; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } };
  pad(-dik / 2); for (let x = x1; x >= x0; x -= 6) ctx.lineTo(x, f(x) + dik / 2); ctx.closePath(); ctx.fillStyle = '#E8B4A0'; ctx.fill();
  ctx.strokeStyle = '#C98C74'; ctx.lineWidth = 2; pad(-dik / 2); ctx.stroke(); pad(dik / 2); ctx.stroke();
  for (let x = x0 + 16; x < x1; x += 30) { ctx.beginPath(); ctx.moveTo(x, f(x) - dik / 2); ctx.lineTo(x, f(x) + dik / 2); ctx.strokeStyle = rgba('#C98C74', 0.7); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.arc(x + 15, f(x + 15) + 4, 4, 0, 6.283); ctx.fillStyle = rgba(C.kern, 0.75); ctx.fill(); }
  if (gloed > 0) { ctx.globalAlpha *= gloed; ctx.strokeStyle = C.goud; ctx.lineWidth = 5; pad(-dik / 2); ctx.stroke(); }
  ctx.restore(); return f; }

// ---------- kantine, tanden, docent-attributen, infuus ----------
function B43_kantine(ctx) { ctx.save(); ctx.fillStyle = rgba('#2A3A58', 0.55); ctx.fillRect(0, 760, W, 120); ctx.strokeStyle = rgba(C.line, 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 760); ctx.lineTo(W, 760); ctx.stroke();
  roundRect(ctx, 1240, 640, 560, 26, 6); shape(ctx, '#3E4F6E', rgba(C.line, 0.5), 1.5); ctx.fillStyle = '#34445F'; ctx.fillRect(1280, 666, 18, 160); ctx.fillRect(1742, 666, 18, 160); // tafel
  ctx.beginPath(); ctx.ellipse(1600, 634, 70, 12, 0, 0, 6.283); shape(ctx, '#D8DEE4', '#9AA3B2', 1.5); // bordje
  roundRect(ctx, 1380, 586, 40, 52, 6); shape(ctx, rgba('#AFC0D0', 0.35), '#AFC0D0', 1.5); // beker
  for (let i = 0; i < 3; i++) { roundRect(ctx, 140 + i * 300, 120, 220, 300, 10); ctx.strokeStyle = rgba(C.line, 0.25); ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(250 + i * 300, 120); ctx.lineTo(250 + i * 300, 420); ctx.stroke(); } // ramen
  ctx.restore(); }
// tanden (boven + onder) die kauwen: dicht = 0..1
function B43_tanden(ctx, x, y, w, dicht = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const n = 6, tw = w / n, gap = lerp(120, 0, dicht);
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(0, y + s * (gap / 2 + 40)); roundRect(ctx, x - w / 2 - 20, s < 0 ? -70 : 30, w + 40, 40, 16); ctx.fillStyle = '#C97A7A'; ctx.fill();
    for (let i = 0; i < n; i++) { const tx = x - w / 2 + i * tw + 4; roundRect(ctx, tx, s < 0 ? -36 : -8, tw - 8, 44, 12); shape(ctx, '#F2EFE6', '#BDB49E', 1.5); } ctx.restore(); }
  ctx.restore(); }
function B43_infuus(ctx, x, voet, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, voet); ctx.lineTo(x, voet - h); ctx.lineTo(x + 50, voet - h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 50, voet); ctx.lineTo(x + 50, voet); ctx.stroke(); roundRect(ctx, x + 22, voet - h + 10, 60, 96, 14); shape(ctx, rgba('#E6E1D3', 0.85), '#AFC0D0', 2);
  ctx.fillStyle = rgba(C.oker, 0.55); roundRect(ctx, x + 28, voet - h + 50, 48, 50, 10); ctx.fill(); ctx.strokeStyle = rgba('#E6E1D3', 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + 52, voet - h + 106); ctx.bezierCurveTo(x + 52, voet - h + 260, x - 60, voet - h + 200, x - 150, voet - h + 250); ctx.stroke(); ctx.restore(); }
function B43_bordjes(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < 6; i++) { const px = x + (i % 3) * 110, py = y + Math.floor(i / 3) * 70; ctx.beginPath(); ctx.ellipse(px, py, 46, 13, 0, 0, 6.283); shape(ctx, '#D8DEE4', '#9AA3B2', 1.5); ctx.beginPath(); ctx.ellipse(px, py - 5, 18, 7, 0, 0, 6.283); ctx.fillStyle = C.oker; ctx.fill(); } ctx.restore(); }
// spiercel (vezel) met strepen, koraal gloed als er energie vrijkomt
function B43_spiercel(ctx, x, y, w, h, o = {}) { const { a = 1, gloed = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, h / 2); ctx.fillStyle = rgba('#B9524C', 0.55); ctx.fill();
  if (gloed > 0) { ctx.save(); ctx.shadowColor = C.koraal; ctx.shadowBlur = 30 * gloed; ctx.strokeStyle = rgba(C.koraal, gloed); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); } ctx.strokeStyle = '#D47A70'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); roundRect(ctx, x, y, w, h, h / 2); ctx.clip(); ctx.strokeStyle = rgba('#F0B8A6', 0.35); ctx.lineWidth = 3; for (let xx = x + 10; xx < x + w; xx += 16) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); } ctx.restore();
  [0.25, 0.6, 0.85].forEach(u => { ctx.beginPath(); ctx.ellipse(x + w * u, y + h * 0.78, 16, 7, 0, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); });
  ctx.restore(); }
function B43_kaart(ctx, x, y, w, kop, regels, a = 1, kleur = C.goud) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = 70 + regels.length * 52; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.bgSchema, 0.95), kleur, 2);
  metaText(ctx, kop, x + 36, y + 48, kleur, 'left', 24); regels.forEach((r, i) => text(ctx, r, x + 36, y + 104 + i * 52, fTitel(42), C.text, 'left')); ctx.restore(); }
// Basis biologie 4.3 Voeding en vertering — scènes per alinea (v1.0, 10 dec 2026).
// Look: Schema voor de kantine, het lichaam en de samenvatting; Micro (B43_micro, zonder korrel) binnen zoomcirkels en
// als de darmwand het hele beeld vult. Cast: de leerling = Noor (outfit school), de docent = Visser (outfit practicum),
// raadsel: figuranten Henk en Erik; nooit een naam in beeld.
// Schaal: Noor 1,65 m = 560 px in de kantine (broodje 12 cm = 41 px); in het lichaam 1,65 m = 700 px (maag ± vuist).
const B43_N = { x: 520, voet: 860, h: 720 }; // vaste plek van Noor in H2 (lichaam)
let B43_hand = null;
const B43_a = (ctx, a, fn) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); };
function B43_vraag(ctx, q, w = 'denk') { B43_a(ctx, q.on(w, 1, 0.4), () => metaText(ctx, 'WAT DENK JE?', 960, 150, C.goud, 'center', 30)); }
function B43_klok(ctx, x, y, frac, tekst, a = 1) { if (a <= 0.01) return; klokje(ctx, x, y, 46, frac, a); B43_a(ctx, a, () => metaText(ctx, tekst, x, y + 90, C.goud, 'center', 28)); }

Object.assign(SCENES, {
  title(ctx, t) { ctx.save(); ctx.beginPath(); ctx.arc(1480, 680, 250, 0, 6.283); ctx.fillStyle = C.bgMicro; ctx.fill(); ctx.clip();
    const u = clamp((t % 6) / 6, 0, 1), k = ease(clamp((u - 0.35) / 0.2, 0, 1));
    B43_zetmeel(ctx, 1310, 740, 8, 22, { cuts: [1, 3, 5], sep: k, ph: t * 0.4 });
    B43_enzym(ctx, lerp(1300, 1520, ease(u / 0.4)), 610, 60, { knip: k > 0 && k < 1 ? 1 : 0, rot: 0.6 }); ctx.restore(); },

  // ---------- Cold open ----------
  s01(ctx, t, q) { bg(ctx, 'schema'); B43_kantine(ctx);
    const nx = 760, voet = 875, h = 700, hap = q.on('hap', 1, 0.4), kauw = t > q.at('Kauw') && t < q.at('zoet') + 0.5;
    // hap: de hand brengt het broodje naar de mond (vrije armhoek), daarna zakt de arm half
    const th = q.at('hap'), k = ramp(t, th - 0.7, 0.45) * (1 - 0.55 * ramp(t, th + 0.45, 0.5)), A = [0.15, 2 * Math.PI - 3.05];
    POSES.b43hap = { R: [lerp(0.55, A[0], k), lerp(1.55, A[1], k)], L: [0.14, 0.06] };
    const r = persoon(ctx, 'noor', nx, voet, h, { t, outfit: 'sport', uit: t > q.at('zoet') - 0.2 ? 'verbaasd' : 'neutraal', pose: 'b43hap', kijk: 1,
      hold: (c, x, y) => { B43_hand = [x, y]; } });
    if (B43_hand) { const hE = h * 0.97, mx = nx + 30, my = voet - hE + 0.98 * hE / 6.1 + 10, kk = ramp(t, th - 0.5, 0.35) * (1 - ramp(t, th + 0.45, 0.5)); // broodje tegen de mond bij de hap
      B43_broodje(ctx, lerp(B43_hand[0] + 20 * (1 - k), mx, kk), lerp(B43_hand[1] - 4, my, kk), 49, { hap }); B43_hand = null; }
    const hd = r.hoofd || { x: nx, y: voet - h * 0.9, r: 40 };
    if (kauw) { const k = 0.5 + 0.5 * Math.sin(t * 9); ctx.save(); ctx.strokeStyle = rgba('#8A5A3C', 0.7); ctx.lineWidth = 2.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(hd.x + s * hd.r * 0.62, hd.y + hd.r * 0.42, 5 + 3 * k, s > 0 ? -0.9 : Math.PI - 0.9, s > 0 ? 0.9 : Math.PI + 0.9); ctx.stroke(); } ctx.restore(); }
    const Kl = q.on('Kauw', 1, 0.4), fr = clamp((t - q.at('Kauw')) / (q.at('zoet') - q.at('Kauw')), 0, 1);
    B43_klok(ctx, 1080, 230, fr, fr >= 1 ? '1 MIN' : Math.round(fr * 60) + ' S', Kl);
    B43_a(ctx, Kl, () => metaText(ctx, 'NIET SLIKKEN', 1080, 120, C.text2, 'center', 22));
    const Z = q.on('zoet', 1, 0.4); wolk(ctx, hd.x + 70, hd.y - 230, 220, 110, 'ZOET?', Z, '#F2F2EE', 36);
    const P = q.on('Waar', 1, 0.5); B43_kaart(ctx, 1240, 170, 600, 'RAADSEL VAN DE HAP', ['Waar komt die', 'zoete smaak vandaan?'], P); },

  // ---------- H1 ----------
  s03(ctx, t, q) { bg(ctx, 'schema'); B43_broodje(ctx, 300, 520, 250, { hap: 1 }); metaText(ctx, 'BROODJE KAAS · ± 12 CM', 300, 640, C.grain, 'center', 24);
    const Zb = q.on('brood', 1, 0.5), Zk = q.on('kaas', 1, 0.5);
    // cirkels zo dat de zoomlijnen van de kaas onder de broodcirkel langs lopen
    zoomCircle(ctx, 760, 250, 180, 300, 470, '', Zb, () => { B43_micro(ctx); B43_zetmeel(ctx, 625, 200, 9, 17, { ph: t * 0.5, golf: 0.5 });
      B43_zetmeel(ctx, 610, 270, 9, 17, { ph: 1 + t * 0.4 }); B43_zetmeel(ctx, 640, 335, 7, 17, { ph: 2 + t * 0.4 }); });
    B43_a(ctx, q.on('zetmeel', 1, 0.5), () => naamBij(ctx, 'zetmeel', q.on('ketting', 1, 0.5) > 0.5 ? 'ketting van suikers' : '', 958, 240, 1, 'left'));
    B43_a(ctx, Zb, () => metaText(ctx, 'BROOD', 565, 160, C.grain, 'right', 26));
    zoomCircle(ctx, 1480, 590, 230, 330, 530, '', Zk, () => { B43_micro(ctx);
      const V = q.on('vet', 1, 0.5); [[1370, 480], [1440, 530], [1340, 550], [1410, 460]].forEach((p, i) => B43_vet(ctx, p[0] + Math.sin(t + i) * 4, p[1], 22, V));
      B43_a(ctx, V, () => naamBij(ctx, 'vet', '', 1500, 500, 1, 'left'));
      const Ew = q.on('eiwit', 1, 0.5); B43_eiwit(ctx, 1340, 660, 10, 14, { a: Ew, ph: t * 0.6 }); B43_a(ctx, Ew, () => naamBij(ctx, 'eiwit', '', 1480, 750, 1, 'center')); });
    B43_a(ctx, Zk, () => metaText(ctx, 'KAAS', 1480, 860, C.grain, 'center', 26));
    B43_a(ctx, q.on('grote', 1, 0.5), () => metaText(ctx, 'GROTE MOLECULEN · NIET OP SCHAAL', 560, 820, C.grain, 'center', 26)); },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const kr = q.on('kruimels', 1, 0.6), kauw = t < q.at('kruimels') + 0.6 ? 0.5 + 0.5 * Math.sin(t * 7) : 0.4;
    const B = q.on('Die', 1, 0.6);
    // tanden kauwen de hap in kruimels; dan schuift alles naar links en verschijnt het bloedvat met één kruimel erboven
    ctx.save(); ctx.translate(-420 * B, 0);
    B43_tanden(ctx, 960, 360, 520, kauw, 1 - B * 0.6);
    if (kr < 1) B43_hap(ctx, 960, 360, 4.2, 1 - kr, '#B98F4E');
    for (let i = 0; i < 7; i++) B43_kruimel(ctx, 960 + (hash(i) - 0.5) * 360 * kr, 360 + (hash(i + 9) - 0.2) * 300 * kr, 26 + hash(i + 3) * 12, { a: kr, seed: i, binnen: 0 });
    ctx.restore();
    zoomCircle(ctx, 1260, 440, 330, 1260, 440, '', B, () => { B43_micro(ctx); B43_vat(ctx, 900, 1620, 600, 160, t);
      const g = ramp(t, q.at('Die') + 0.3, 0.5); B43_kruimel(ctx, 1200, lerp(160, 330, g), 64, { a: g, seed: 3 }); vraagteken(ctx, 1360, 380, q.on('gebeuren', 1, 0.4), 140); });
    B43_a(ctx, B, () => { naamBij(ctx, 'bloed', '', 1260, 830, 1, 'center'); metaText(ctx, 'NIET OP SCHAAL', 1860, 860, C.grain, 'right', 24); });
    B43_a(ctx, ramp(t, q.at('Die') + 0.5, 0.4), () => naamBij(ctx, 'kruimel', '', 1100, 250, 1, 'center')); },

  s06(ctx, t, q) { B43_micro(ctx); B43_vat(ctx, -20, 1940, 700, 220, t);
    regel(ctx, 'antwoord a: knippen tot kleine moleculen', 80, 128, ramp(t, 0.1, 0.4), C.groen, 36, 'left', 700);
    naamBij(ctx, 'wand van het bloedvat', '', 960, 860, ramp(t, 0.3, 0.5), 'center');
    metaText(ctx, 'NIET OP SCHAAL', 1860, 880, C.grain, 'right', 24);
    // kruimel botst tegen de wand en past niet; op 'Kauwen' wordt hij half zo groot: nog steeds niet
    const half = q.on('Kauwen', 1, 0.6), r = lerp(90, 48, half);
    const ph = ((t * 0.9) % 1), y = 560 - r - 6 - Math.abs(Math.sin(ph * Math.PI)) * 150;
    B43_kruimel(ctx, 700, y, r, { seed: 3 }); if (half > 0) B43_kruimel(ctx, 1220, 560 - 48 - 6 - Math.abs(Math.sin(((t * 0.9 + 0.5) % 1) * Math.PI)) * 150, 48, { seed: 5, a: half });
    const bots = Math.abs(Math.sin(ph * Math.PI)) < 0.12; if (bots) { kruis(ctx, 700, 560 - 4, 20, 0.9); if (half > 0) kruis(ctx, 1220, 556, 20, 0.9); }
    B43_a(ctx, q.on('stukjes', 1, 0.5), () => metaText(ctx, 'NOG STEEDS TE GROOT', 960, 230, C.koraal, 'center', 30)); },

  s07(ctx, t, q) { B43_micro(ctx);
    // het enzym legt de ketting in zijn inkeping en knipt één binding tegelijk; het enzym blijft heel
    const E = q.on('enzymen', 1, 0.5), t0 = q.at('knipt', 2) - 0.2, cuts = [1, 3, 5, 7, 9], dt = 0.55, R = 100, y = 600;
    const sep = (c) => ramp(t, t0 + cuts.indexOf(c) * dt + 0.3, 0.3), gl = (c) => cuts.includes(c) ? clamp((t - (t0 + cuts.indexOf(c) * dt)) / 0.3, 0, 1) * (1 - sep(c)) : 0;
    const pos = B43_zetmeelPos(590, y, 12, 30, { cuts, sep, ph: 0.4 }); const bond = (c) => [(pos[c][0] + pos[c + 1][0]) / 2, (pos[c][1] + pos[c + 1][1]) / 2];
    let ex, eyy; if (t < t0) { const b = bond(1); ex = lerp(b[0] - 260, b[0], ramp(t, 1.2, 1.4)); eyy = b[1] - R * 0.72; }
    else { const j = Math.min(cuts.length - 1, Math.floor((t - t0) / dt)), u = clamp((t - t0 - j * dt) / 0.25, 0, 1), a = bond(cuts[Math.max(0, j - 1)]), b = bond(cuts[j]); ex = lerp(j ? a[0] : b[0], b[0], ease(u)); eyy = b[1] - R * 0.72; if (t > t0 + cuts.length * dt + 0.2) { ex += (t - t0 - cuts.length * dt - 0.2) * 120; eyy -= (t - t0 - cuts.length * dt - 0.2) * 60; } }
    B43_enzym(ctx, ex, eyy, R, { a: E, rot: Math.PI / 2, knip: 0, gloed: 0 });
    B43_zetmeel(ctx, 590, y, 12, 30, { cuts, sep, ph: 0.4, gloed: gl });
    B43_a(ctx, E, () => naamBij(ctx, 'enzym', q.on('speeksel', 1, 0.4) > 0.5 ? 'in je speeksel' : '', ex + R * 1.1, eyy - 20, 1, 'left'));
    B43_a(ctx, q.on('suikers', 1, 0.5), () => naamBij(ctx, 'kleinere suikers', '', 960, y + 110, 1, 'center'));
    wolk(ctx, 1460, 170, 220, 100, 'ZOET!', q.on('zoet', 1, 0.4), '#F2F2EE', 36); },

  s08(ctx, t, q) { bg(ctx, 'schema');
    const W8 = q.on('Waarom', 1, 0.6), P = 1 - W8;
    // twee panelen: kauwen = stukjes, enzym = kleine moleculen
    B43_a(ctx, P, () => { paneel(ctx, 200, 220, 700, 560, '', 1); paneel(ctx, 1020, 220, 700, 560, '', 1);
      B43_tanden(ctx, 550, 440, 360, 0.5 + 0.5 * Math.sin(t * 7), 1); for (let i = 0; i < 4; i++) B43_kruimel(ctx, 400 + i * 100, 640, 28, { seed: i, binnen: 0 });
      regel(ctx, 'KAUWEN: STUKJES', 550, 740, 1, C.text, 30, 'center', 700);
      B43_enzym(ctx, 1200, 400, 70, { rot: Math.PI / 2 }); ctx.save(); ctx.beginPath(); roundRect(ctx, 1020, 220, 700, 560, 16); ctx.clip(); B43_zetmeel(ctx, 1110, 560, 8, 24, { cuts: [1, 3, 5], sep: 1, ph: 0.4 }); ctx.restore();
      regel(ctx, 'ENZYM: KLEINE MOLECULEN', 1370, 740, 1, C.text, 30, 'center', 700); });
    // de wand: alleen het kleine molecuul gaat erdoor
    B43_a(ctx, W8, () => { B43_micro(ctx); B43_vat(ctx, -20, 1940, 720, 220, t);
      const k = q.on('kleine', 1, 0.5), d = ramp(t, q.at('kunnen') - 0.2, 1.6);
      const by = 600 - 70 - Math.abs(Math.sin(((t * 0.9) % 1) * Math.PI)) * 130; B43_kruimel(ctx, 640, by, 70, { seed: 3 });
      const gy = lerp(470, 760, d); molGlucose(ctx, 1280, gy, 34, { a: k });
      if (d > 0.95) vink_(ctx, 1380, 760, 26, ramp(t, q.at('kunnen') + 1.4, 0.4));
      naamBij(ctx, 'klein molecuul', '', 1340, gy - 30, k, 'left'); metaText(ctx, 'NIET OP SCHAAL', 1860, 880, C.grain, 'right', 24); });
    naamBij(ctx, 'vertering', 'eten klein maken', 960, 150, ramp(t, 0.1, 0.4), 'center'); },

  s09(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const S = q.on('spijsverteringskanaal', 1, 0.6), M = q.on('mond', 1, 0.4), A = q.on('anus', 1, 0.4);
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { mond: M, slok: S * 0.8, maag: S * 0.6, dun: S * 0.8, dik: S * 0.8 } });
    const h0 = B43_op(L.R.mond, 0); B43_hap(ctx, h0[0], h0[1], 0.9, ramp(t, 0.3, 0.4));
    B43_a(ctx, S, () => naamBij(ctx, 'spijsverteringskanaal', 'één buis', 700, 470, 1, 'left'));
    B43_a(ctx, M, () => naamBij(ctx, 'mond', '', L.M.mond[0] + 70, L.M.mond[1] + 10, 1, 'left'));
    const an = B43_plek(L.M, 'anus'); B43_a(ctx, A, () => { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(an[0], an[1], 18, 0, 6.283); ctx.stroke(); ctx.restore(); naamBij(ctx, 'anus', '', an[0] + 160, an[1] + 12, 1, 'left'); });
    metaText(ctx, 'LENGTE ± 1,65 M', N.x, 905, C.grain, 'center', 26); },

  s10(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const tS = q.at('Slokdarm'), tM = q.at('Maag'), tE = q.at('eiwit');
    const f = t < tS ? 0.6 * ramp(t, 0.4, 1.2) : t < tM ? 1 + ramp(t, tS + 0.6, 1.4) : 2 + 0.5 * ramp(t, tM, 1.2) + 0.08 * Math.sin(t * 4);
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', kneed: t > tM ? 1 : 0, hl: { mond: t < tS ? 1 : 0, slok: q.on('Slokdarm', 1, 0.3) * (t < tM ? 1 : 0), maag: q.on('Maag', 1, 0.3) } });
    const p = B43_hapPos(L.R, f); B43_hap(ctx, p[0], p[1], 0.9);
    B43_a(ctx, 1 - ramp(t, 1.2, 0.5), () => naamBij(ctx, 'spijsverteringskanaal', '', 700, 470, 1, 'left'));
    const mo = L.M.mond; B43_a(ctx, 1 - q.on('Slokdarm', 1, 0.3), () => naamBij(ctx, 'MOND', 'kauwen en speeksel', mo[0] + 70, mo[1] + 10, 1, 'left', C.goud));
    const sl = B43_plek(L.M, 'slok'); B43_a(ctx, q.on('Slokdarm', 1, 0.3) * (1 - q.on('Maag', 1, 0.3) * 0.6), () => naamBij(ctx, 'SLOKDARM', '', sl[0] + 120, sl[1], 1, 'left', C.goud));
    const ma = B43_plek(L.M, 'maag'); B43_a(ctx, q.on('Maag', 1, 0.3), () => naamBij(ctx, 'MAAG', 'kneden en mengen', ma[0] + 150, ma[1] - 10, 1, 'left', C.goud));
    const kl = t < tM ? 'SECONDEN' : 'UREN', fr = t < tM ? clamp((t - tS) / 3, 0, 1) * 0.1 : 0.1 + 0.25 * ramp(t, tM, 3);
    B43_klok(ctx, 960, 170, fr, kl, q.on('Slokdarm', 1, 0.4));
    // maagsap begint met het eiwit: zoomcirkel naast de maag (vanaf 'Maag', knippen vanaf 'maagsap')
    zoomCircle(ctx, 1340, 560, 200, ma[0] + 40, ma[1], 'IN DE MAAG', q.on('Maag', 1, 0.5), () => { B43_micro(ctx); const k = ramp(t, q.at('maagsap') + 0.2, 2.4);
      B43_enzym(ctx, lerp(1240, 1400, k), 580 - 34, 46, { rot: Math.PI / 2 }); B43_eiwit(ctx, 1200, 580, 9, 14, { knip: [2, 5], sep: k, ph: 0.5, golf: 0.5 });
      B43_a(ctx, q.on('eiwit', 1, 0.4), () => naamBij(ctx, 'eiwit', '', 1330, 670, 1, 'center')); });
  },

  s11(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const tD = q.at('brij'), tO = q.at('opgevouwen'), tH = q.at('Hier');
    const kS = ramp(t, tO - 0.3, 0.6) * (1 - ramp(t, tH + 0.9, 0.6)); // leerling klein
    const kL = ramp(t, tO + 0.3, 1.0) * (1 - ramp(t, tH + 0.1, 0.7)); // darm uitgerold
    const L = B43_lijf(ctx, 'noor', lerp(N.x, 210, kS), N.voet, lerp(N.h, 340, kS), { t, outfit: 'sport', hl: { dun: q.on('dunne', 1, 0.4) * (1 - kS) } });
    const p = B43_hapPos(L.R, Math.min(2.6 + 0.4 * ramp(t, tD - 0.4, 1.2), 3) + 0.5 * ramp(t, tH, 8)); B43_hap(ctx, p[0], p[1], lerp(0.9, 0.5, kS));
    const du = B43_plek(L.M, 'dun');
    B43_a(ctx, q.on('dunne', 1, 0.4) * (1 - ramp(t, tO - 0.6, 0.3)) + ramp(t, tH + 1.4, 0.4) * (1 - q.on('verteringssappen', 1, 0.4)), () => naamBij(ctx, 'DUNNE DARM', 'opgevouwen buis', du[0] + 200, du[1] + 10, 1, 'left', C.goud));
    B43_a(ctx, ramp(t, 0.2, 0.4) * (1 - q.on('dunne', 1, 0.4)), () => metaText(ctx, 'RUSTIGER', 1100, 300, C.goud, 'center', 28));
    // uitrollen: vanuit de buik naar rechts, ruim twee keer haar lengte; daarna weer helemaal terug de buik in
    if (kL > 0) { const hP = 340 * 0.97, x0 = du[0] + 50, y = du[1], len = 2.4 * hP * ease(kL);
      const P = [[du[0], y]]; for (let x = x0; x <= x0 + Math.max(4, len); x += 6) P.push([x, y + Math.sin((x - x0) / 60) * 10]); B43_buis(ctx, P, 30, ANA.darm, ANA.darmS);
      for (let k = 1; k <= 2; k++) { const xx = x0 + hP * k; if (xx <= x0 + len) { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xx, y - 40); ctx.lineTo(xx, y + 40); ctx.stroke(); ctx.restore(); metaText(ctx, k === 1 ? '1× HAAR LENGTE' : '2×', xx, y + 80, C.goud, 'center', 26); } }
      naamBij(ctx, 'dunne darm', 'meters lang', x0 + 120, y - 70, ramp(t, tO + 0.8, 0.4) * (1 - ramp(t, tH, 0.3)), 'left'); }
    // verteringssappen en enzymen: zoomcirkel naast de dunne darm
    const Z = q.on('verteringssappen', 1, 0.5); zoomCircle(ctx, 1380, 470, 260, du[0] + 60, du[1], 'IN DE DUNNE DARM', Z, () => { B43_micro(ctx);
      const kz = ramp(t, q.at('knippen') - 0.1, 1.6), kv = ramp(t, q.at('Ook') + 0.4, 1.2);
      B43_enzym(ctx, lerp(1210, 1500, kz), 330 - 30, 40, { rot: Math.PI / 2, a: q.on('Enzymen', 1, 0.4) });
      B43_zetmeel(ctx, 1220, 330, 8, 16, { cuts: [0, 1, 2, 3, 4, 5, 6], sep: (c) => ramp(t, q.at('knippen') + c * 0.2, 0.3), ph: 0.3 });
      B43_a(ctx, q.on('glucose', 1, 0.4), () => naamBij(ctx, 'glucose', '', 1380, 400, 1, 'center'));
      const vs = 1 - kv * 0.55; [[1250, 490], [1330, 530]].forEach((pp, i) => { B43_vet(ctx, pp[0], pp[1], 24 * vs, 1); if (kv > 0) for (let j = 0; j < 3; j++) B43_vet(ctx, pp[0] + Math.cos(j * 2.1 + i) * 40 * kv, pp[1] + Math.sin(j * 2.1 + i) * 34 * kv, 10, kv); });
      B43_eiwit(ctx, 1230, 620, 8, 14, { knip: [0, 1, 2, 3, 4, 5, 6], sep: kv * 0.8, ph: 0.2 }); }); },

  s12(ctx, t, q) { const N = B43_N; const Z = ease(clamp(t / 1.6, 0, 1));
    if (Z < 1) { bg(ctx, 'schema'); const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { dun: 1 } }); const du = B43_plek(L.M, 'dun');
      const cx = lerp(du[0], 960, Z), cy = lerp(du[1], 470, Z); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, lerp(110, 1200, Z), 0, 6.283); ctx.clip();
      ctx.translate(cx - 960, cy - 470); B43_s12binnen(ctx, t, q); ctx.restore(); ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, lerp(110, 1200, Z), 0, 6.283); ctx.stroke(); ctx.restore(); return; }
    B43_s12binnen(ctx, t, q); },

  s13(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { dik: q.on('dikke', 1, 0.4) } });
    const p = B43_hapPos(L.R, 3.6 + 0.4 * ramp(t, 0.2, 1.6) + 0.35 * ramp(t, q.at('dikke') - 0.2, 1.6)); B43_hap(ctx, p[0], p[1], 0.9, 1, '#9C7A3C');
    const dk = B43_plek(L.M, 'dik'); B43_a(ctx, q.on('dikke', 1, 0.4), () => naamBij(ctx, 'DIKKE DARM', '', dk[0] - 120, dk[1] + 10, 1, 'right', C.goud));
    vraagteken(ctx, 900, 640, q.on('neemt', 1, 0.4), 200); },

  s15(ctx, t, q) { bg(ctx, 'schema'); const N = B43_N;
    const L = B43_lijf(ctx, 'noor', N.x, N.voet, N.h, { t, outfit: 'sport', hl: { dik: 1 - q.on('rest', 1, 0.5) * 0.5 } });
    regel(ctx, 'antwoord c: het water', 80, 128, ramp(t, 0.1, 0.4), C.groen, 36, 'left', 700);
    const p = B43_hapPos(L.R, 4.35 + 0.65 * ramp(t, q.at('rest'), 2.2)); B43_hap(ctx, p[0], p[1], 0.75, 1 - ramp(t, q.at('ontlasting') + 0.6, 0.6), '#8C6A3A');
    const dk = B43_plek(L.M, 'dikR');
    zoomCircle(ctx, 1320, 470, 260, dk[0] + 20, dk[1], 'DIKKE DARM', ramp(t, 0.6, 0.6), () => { B43_micro(ctx);
      B43_vat(ctx, 1060, 1580, 650, 120, t); ctx.fillStyle = '#E8B4A0'; ctx.fillRect(1060, 540, 520, 36);
      naamBij(ctx, 'wand', '', 1560, 530, 1, 'right');
      const W = q.on('water', 1, 0.4); for (let i = 0; i < 6; i++) { const u = ((t * 0.3 + i / 6) % 1); const x = 1130 + i * 60; molWater(ctx, x, lerp(400, 660, u), 16, { a: W * clamp((1 - u) * 6, 0, 1) * clamp(u * 8, 0, 1) }); }
      B43_a(ctx, W, () => naamBij(ctx, 'water', 'gaat door de wand', 1110, 380, 1, 'left'));
      B43_kruimel(ctx, 1420, 480, 36, { seed: 4, a: 0.8, binnen: 0 }); });
    B43_klok(ctx, 960, 170, 0.95, 'ONGEVEER EEN DAG', q.on('vooral', 1, 0.5));
    const an = B43_plek(L.M, 'anus'); B43_a(ctx, q.on('ontlasting', 1, 0.4), () => naamBij(ctx, 'ontlasting', '', an[0] + 160, an[1] + 12, 1, 'left')); },

  s16(ctx, t, q) { bg(ctx, 'schema');
    // stukje dunne darmwand (links), bloedvat loopt naar een spiercel (rechts)
    const D = ramp(t, q.at('Daarom') - 0.4, 0.3);
    zoomCircle(ctx, 360, 380, 220, 360, 380, 'DUNNE DARM', 1, () => { B43_micro(ctx); B43_wand(ctx, 100, 620, 300, 40, 30, { per: 220 }); B43_vat(ctx, 100, 620, 480, 120, t);
      for (let i = 0; i < 4; i++) { const u = (t * 0.4 + i / 4) % 1; molGlucose(ctx, 220 + i * 90, lerp(250, 480, u), 15); } });
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#B5574A'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(560, 480); ctx.bezierCurveTo(900, 600, 1100, 380, 1400, 420); ctx.stroke(); ctx.strokeStyle = '#7A2A2E'; ctx.lineWidth = 24; ctx.stroke(); ctx.restore();
    const bez = (u) => { const a = [560, 480], b = [900, 600], c = [1100, 380], d = [1400, 420], m = 1 - u; return [m * m * m * a[0] + 3 * m * m * u * b[0] + 3 * m * u * u * c[0] + u * u * u * d[0], m * m * m * a[1] + 3 * m * m * u * b[1] + 3 * m * u * u * c[1] + u * u * u * d[1]]; };
    for (let i = 0; i < 6; i++) { const u = (t * 0.22 + i / 6) % 1, p = bez(u); if (i % 2) molGlucose(ctx, p[0], p[1], 11); else B43_kraal(ctx, p[0], p[1], 9, i); }
    naamBij(ctx, 'bloed', '', 1000, 440, ramp(t, 0.2, 0.4), 'center');
    const Cg = q.on('cellen', 1, 0.5); zoomCircle(ctx, 1560, 400, 230, 1420, 420, 'SPIERCEL', Cg, () => { B43_micro(ctx); const Bf = q.on('brandstof', 1, 0.5);
      B43_spiercel(ctx, 1360, 320, 400, 160, { gloed: Bf * (0.6 + 0.4 * Math.sin(t * 5)) });
      const u = (t * 0.5) % 1; molGlucose(ctx, lerp(1340, 1470, u), 400, 12, { a: Bf * (u < 0.85 ? 1 : 0) }); // glucose de cel in
      for (let i = 0; i < 2; i++) energieFlits(ctx, 1560 + i * 90, 370 - 8 * Math.sin(t * 3 + i), 18, { a: Bf });
      const Bo = q.on('bouwstof', 1, 0.5); B43_eiwit(ctx, 1440, 440, 9, 9, { a: Bo, ph: t * 0.4, golf: 0.5 }); });
    B43_a(ctx, q.on('brandstof', 1, 0.4), () => naamBij(ctx, 'brandstof', '', 1300, 320, 1, 'right'));
    B43_a(ctx, q.on('bouwstof', 1, 0.4), () => naamBij(ctx, 'bouwstof', 'om te groeien', 1300, 560, 1, 'right'));
    // de docent staat onder het bloedvat en wijst ernaar
    B43_a(ctx, D, () => persoon(ctx, 'visser', 640, 880, 300, { outfit: 'practicum', pose: 'wijsOmhoog', kijk: 1, uit: 'blij', t }));
    B43_a(ctx, q.on('Alleen', 1, 0.5), () => { molGlucose(ctx, 1080, 720, 22); B43_kraal(ctx, 1140, 720, 16, 1); vink_(ctx, 1200, 720, 22); B43_kruimel(ctx, 1320, 720, 36, { seed: 2, binnen: 0 }); kruis(ctx, 1390, 720, 18); }); },

  s17(ctx, t, q) { bg(ctx, 'schema');
    const vak = [['MOND', 'KAUWEN EN SPEEKSEL', 'mond'], ['SLOKDARM', 'NAAR BENEDEN', 'slokdarm'], ['MAAG', 'KNEDEN EN MENGEN', 'maag'], ['DUNNE DARM', 'KNIPPEN EN OPNEMEN', 'dunne'], ['DIKKE DARM', 'WATER OPNEMEN', 'dikke']];
    B43_broodje(ctx, 120, 360, 120, { hap: 1 }); pijl(ctx, 196, 350, 236, 350, C.text2, 1, 4, 14);
    const x0 = 250, w = 300, g = 20, y = 250, h = 200;
    vak.forEach((v, i) => { const n = v[2] === 'dunne' ? q.at('dunne', 1) : v[2] === 'dikke' ? q.at('dikke', 1) : q.at(v[2], 1); const a = 0.35 + 0.65 * ramp(t, n - 0.1, 0.3);
      const hl = v[2] === 'dunne' ? q.on('dunne', 2, 0.4) * (1 - q.on('dikke', 2, 0.3)) : v[2] === 'dikke' ? q.on('dikke', 2, 0.4) : v[2] === 'mond' ? q.on('Kauwen', 1, 0.3) * (1 - q.on('Enzymen', 1, 0.3)) : 0;
      const x = x0 + i * (w + g); ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.fill, 0.7), hl > 0.3 ? C.goud : C.line, hl > 0.3 ? 4 : 1.5);
      text(ctx, v[0], x + w / 2, y + 70, fTekst(36, 700), C.text, 'center'); metaText(ctx, v[1], x + w / 2, y + 140, C.grain, 'center', 22); ctx.restore();
      if (i < 4) pijl(ctx, x + w + 2, y + h / 2, x + w + g - 2, y + h / 2, C.text2, a, 3, 10); });
    // vertering maakt klein: kruimels en geknipte keten onder de strook
    B43_a(ctx, q.on('Kauwen', 1, 0.4), () => { for (let i = 0; i < 4; i++) B43_kruimel(ctx, 330 + i * 70, 560, 24, { seed: i, binnen: 0 }); metaText(ctx, 'STUKJES', 430, 630, C.grain, 'center', 20); });
    B43_a(ctx, q.on('Enzymen', 1, 0.4), () => { B43_zetmeel(ctx, 700, 560, 6, 18, { cuts: [1, 3], sep: ramp(t, q.at('knippen'), 1) }); B43_enzym(ctx, 1000, 550, 40, { rot: 1.2 }); metaText(ctx, 'KLEINE MOLECULEN', 820, 630, C.grain, 'center', 20); });
    // bloedvat van de dunne darm naar een cel
    const B = q.on('bloed', 1, 0.5); B43_a(ctx, B, () => { const bx = x0 + 3 * (w + g) + w / 2; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#B5574A'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(bx, y + h + 10); ctx.bezierCurveTo(bx, 700, 1500, 740, 1660, 740); ctx.stroke(); ctx.strokeStyle = '#7A2A2E'; ctx.lineWidth = 20; ctx.stroke(); ctx.restore();
      for (let i = 0; i < 4; i++) { const u = (t * 0.25 + i / 4) % 1, m = 1 - u; const px = m * m * m * bx + 3 * m * m * u * bx + 3 * m * u * u * 1500 + u * u * u * 1660, py = m * m * m * (y + h + 10) + 3 * m * m * u * 700 + 3 * m * u * u * 740 + u * u * u * 740; molGlucose(ctx, px, py, 10); }
      dierlijkeCel(ctx, 1760, 740, 90, 70, { t }); naamBij(ctx, 'cel', '', 1760, 860, 1, 'center'); naamBij(ctx, 'bloed', '', 1320, 690, 1, 'center'); });
    B43_a(ctx, q.on('water', 1, 0.4), () => { const x = x0 + 4 * (w + g) + w / 2; for (let i = 0; i < 3; i++) molWater(ctx, x - 50 + i * 50, y + h + 50 + 10 * Math.sin(t * 3 + i), 14); }); },

  // ---------- Raadsel ----------
  s18(ctx, t, q) { bg(ctx, 'schema');
    // twee naamloze figuranten (castboek: 'joost' en 'passant'), van t = 0 in beeld; pas op hun zin wordt het ontbrekende deel gestippeld
    const A = q.on('maag', 1, 0.5), Bb = q.on('darm', 1, 0.5);
    B43_lijf(ctx, 'joost', 420, 860, 560, { t, weg: { maag: A > 0.5 }, lever: 0.4 }); B43_bordjes(ctx, 640, 600, q.on('porties', 1, 0.5)); B43_a(ctx, q.on('porties', 1, 0.5), () => metaText(ctx, 'VAKER KLEINE PORTIES', 750, 750, C.text, 'center', 26));
    B43_a(ctx, A, () => metaText(ctx, 'ZONDER MAAG', 420, 905, C.grain, 'center', 24));
    B43_lijf(ctx, 'passant', 1340, 860, 580, { t, weg: { dun: Bb > 0.5 }, lever: 0.4 }); B43_infuus(ctx, 1600, 860, 520, q.on('infuus', 1, 0.5)); B43_a(ctx, q.on('infuus', 1, 0.5), () => metaText(ctx, 'VOEDING VIA EEN INFUUS', 1660, 310, C.text, 'center', 26));
    B43_a(ctx, Bb, () => metaText(ctx, 'ZONDER GROOT DEEL DUNNE DARM', 1340, 905, C.grain, 'center', 24));
    vraagteken(ctx, 1010, 470, q.on('Waarom', 1, 0.5), 180);
    B43_kaart(ctx, 560, 70, 800, 'RAADSEL', ['Wel zonder maag,', 'bijna niet zonder dunne darm?'], 1); },

});

// darmwand van binnen (Micro): plooien, moleculen door de wand in het bloedvat, kruimel blijft buiten
function B43_s12binnen(ctx, t, q) { B43_micro(ctx);
  const Pl = q.on('plooien', 1, 0.8), amp = lerp(26, 70, Pl);
  const f = B43_wand(ctx, -40, 1960, 470, 60, amp, { gloed: q.on('plooien', 1, 0.4) * (1 - q.on('plek', 1, 0.6) * 0.5), per: 300 });
  B43_vat(ctx, -20, 1940, 730, 170, t);
  metaText(ctx, 'DARMHOLTE', 140, 140, C.grain, 'left', 26); naamBij(ctx, 'wand van de dunne darm', '', 960, 600 + 0, ramp(t, 1.0, 0.5) * (1 - q.on('heet', 1, 0.4)), 'center');
  naamBij(ctx, 'bloed', '', 1780, 870, ramp(t, q.at('bloed') - 0.2, 0.4), 'right');
  const G = q.at('gaan') - 0.3;
  for (let i = 0; i < 12; i++) { const x = 120 + i * 150 + 20 * Math.sin(i), start = G + (i % 4) * 0.7 + Math.floor(i / 4) * 2.6; const u = clamp((t - start) / 2.0, 0, 1);
    const y0 = 250 + 60 * hash(i), y = u < 0.5 ? lerp(y0, f(x), u * 2) : lerp(f(x), 720 + (hash(i + 3) - 0.5) * 60, (u - 0.5) * 2); const xx = x + (u >= 1 ? ((t - start - 2) * 60) : 0);
    if (i % 3 === 2) B43_kraal(ctx, xx, y, 17, i); else molGlucose(ctx, xx, y, 22);
    const La = q.on('Kleine', 1, 0.4) * (1 - q.on('heet', 1, 0.4)); if (i === 0) naamBij(ctx, 'glucose', '', xx + 30, y - 28, La, 'left'); if (i === 2) naamBij(ctx, 'bouwsteen van eiwit', '', xx + 26, y - 28, La, 'left'); }
  const by = 300 - Math.abs(Math.sin(((t * 0.8) % 1) * Math.PI)) * 90; B43_kruimel(ctx, 900, Math.min(by, f(900) - 90), 60, { seed: 6 });
  B43_a(ctx, q.on('heet', 1, 0.4), () => naamBij(ctx, 'opname', '', 960, 610, 1, 'center'));
  metaText(ctx, 'NIET OP SCHAAL', 60, 880, C.grain, 'left', 24);
  B43_a(ctx, q.on('plooien', 1, 0.4), () => metaText(ctx, 'PLOOIEN: VEEL PLEK VOOR OPNAME', 960, 120, C.goud, 'center', 26)); }
