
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

// ===== Blok 8 Werken als bioloog: gedeelde proef- en grafiektekeningen (10 dec 2026) =====
// Kleurtaal (alle drie films en de opdrachten): teal = wat je VERANDERT (x-as), koraal = wat je MEET (y-as),
// text2/grijs = wat je GELIJK HOUDT, goud = focus en rekenstap. Echte maten: fles 250 mL ± 14 cm hoog,
// ballon opgeblazen tot ± 22 cm omtrek (± 7 cm doorsnede), waterbak ± 30 × 20 cm. Bij s = 1 is 1 cm = 20 px.

// Erlenmeyer (250 mL) met gist + suikerwater en een ballon over de hals. (x, yb) = midden onderkant.
// o.ballon = omtrek in cm (0 = slap); o.lek = ballon met scheurtje; o.hl = 'ballon' | 'vloeistof' | 'fles'.
// Geeft ankers {ballon, vloeistof, hals, fles}.
function gistFles(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, ballon = 0, t = 0, hl = null, bubbels = true, lek = false, label = null } = o;
  const u = 20 * s, Hf = 14 * u, Bb = 8.5 * u / 2, Nb = 1.4 * u, nh = 3.2 * u; // hoogte, halve bodem, halve hals, halslengte
  const yTop = yb - Hf, ySch = yb - Hf + nh; // bovenkant hals, schouder
  const d = Math.max(0, ballon) / Math.PI * u; // doorsnede ballon in px (omtrek in cm)
  const ank = { fles: [x, yb - Hf * 0.45], vloeistof: [x, yb - 1.6 * u], hals: [x, yTop], ballon: [x, yTop - Math.max(1.2 * u, d * 0.55)] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const pad = () => { ctx.beginPath(); ctx.moveTo(x - Nb, yTop); ctx.lineTo(x - Nb, ySch); ctx.lineTo(x - Bb, yb - 0.5 * u); ctx.quadraticCurveTo(x - Bb, yb, x - Bb + 0.6 * u, yb);
    ctx.lineTo(x + Bb - 0.6 * u, yb); ctx.quadraticCurveTo(x + Bb, yb, x + Bb, yb - 0.5 * u); ctx.lineTo(x + Nb, ySch); ctx.lineTo(x + Nb, yTop); };
  // glas
  pad(); ctx.fillStyle = rgba('#AFC0D0', 0.08); ctx.fill();
  // vloeistof (troebel oker) tot ± 3,5 cm hoog
  ctx.save(); pad(); ctx.clip(); const yv = yb - 3.6 * u;
  ctx.fillStyle = rgba(C.oker, 0.42); ctx.fillRect(x - Bb - 5, yv, 2 * Bb + 10, yb - yv + 5);
  ctx.strokeStyle = rgba(C.oker, 0.9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - Bb, yv); ctx.lineTo(x + Bb, yv); ctx.stroke();
  for (let i = 0; i < 26; i++) { ctx.fillStyle = rgba('#E8D9B5', 0.35); ctx.beginPath(); ctx.arc(x + (hash(i * 3 + 1) - 0.5) * 2 * Bb * 0.85, yv + 6 + hash(i * 3 + 2) * (yb - yv - 12), 1.6 * Math.max(0.7, s), 0, 6.283); ctx.fill(); }
  if (bubbels && ballon > 0) for (let i = 0; i < 7; i++) { const ph = (t * 0.6 + hash(i * 11)) % 1; const by = yb - 0.6 * u - ph * (yb - yv - 0.4 * u);
    ctx.strokeStyle = rgba('#DCE6F0', 0.7 * (1 - ph)); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + (hash(i * 5 + 2) - 0.5) * Bb * 1.2, by, 2.5 * Math.max(0.8, s), 0, 6.283); ctx.stroke(); }
  ctx.restore();
  pad(); ctx.strokeStyle = hl === 'fles' ? C.goud : '#AFC0D0'; ctx.lineWidth = Math.max(2, 3 * s); ctx.stroke();
  // maatstreepjes
  ctx.strokeStyle = rgba('#AFC0D0', 0.5); ctx.lineWidth = 1.5; for (let k = 1; k <= 3; k++) { const yy = yb - k * 2.2 * u; const hw = lerp(Bb, Nb, (yb - yy - 0.5 * u) / (Hf - nh - 0.5 * u)) - 0.5 * u; ctx.beginPath(); ctx.moveTo(x - hw, yy); ctx.lineTo(x - hw + 0.7 * u, yy); ctx.stroke(); }
  // ballon
  const rub = '#D8E2EC';
  ctx.fillStyle = rgba(rub, 0.28); ctx.strokeStyle = hl === 'ballon' ? C.goud : rgba(rub, 0.95); ctx.lineWidth = Math.max(2, 3 * s);
  roundRect(ctx, x - Nb - 3, yTop - 0.9 * u, 2 * Nb + 6, 1.2 * u, 3); ctx.fill(); ctx.stroke(); // rand over de hals
  if (d < 1.0 * u) { // slap: hangend vel
    ctx.beginPath(); ctx.moveTo(x - Nb, yTop - 0.9 * u); ctx.quadraticCurveTo(x - Nb * 0.6, yTop - 2.2 * u, x + 0.2 * u, yTop - 2.6 * u - d * 0.4);
    ctx.quadraticCurveTo(x + 1.4 * u, yTop - 2.0 * u, x + Nb, yTop - 0.9 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    const r = d / 2, cy = yTop - 0.9 * u - r * 0.92 - 0.4 * u;
    ctx.beginPath(); ctx.moveTo(x - Nb * 0.8, yTop - 0.9 * u); ctx.bezierCurveTo(x - Nb, cy + r * 0.8, x - r * 1.02, cy + r * 0.4, x - r, cy);
    ctx.arc(x, cy, r, Math.PI, 0); ctx.bezierCurveTo(x + r * 1.02, cy + r * 0.4, x + Nb, cy + r * 0.8, x + Nb * 0.8, yTop - 0.9 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = rgba('#FFFFFF', 0.35); ctx.lineWidth = Math.max(1.5, 2 * s); ctx.beginPath(); ctx.arc(x - r * 0.3, cy - r * 0.3, r * 0.45, 3.6, 4.6); ctx.stroke();
    if (lek) { ctx.strokeStyle = C.koraal; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + r * 0.55, cy - r * 0.15); ctx.lineTo(x + r * 0.7, cy - r * 0.02); ctx.lineTo(x + r * 0.6, cy + r * 0.12); ctx.stroke(); }
    ank.ballon = [x, cy];
  }
  if (label) metaText(ctx, label, x, yb + 0.9 * u + 14, C.text2, 'center', Math.round(22 * Math.max(0.8, s)));
  ctx.restore();
  return ank;
}

// Bak water met thermometer. (x, yb) = linksonder, w × h in px. o.temp = getal (°C) als label bij de thermometer.
// o.warm 0..1 kleurt het water iets warmer (alleen sfeer). Geeft ankers {water, thermometer}.
function waterbak(ctx, x, yb, w, h, o = {}) {
  const { a = 1, temp = null, warm = 0, hl = null, tekstKleur = C.teal, toonThermo = true } = o;
  const ank = { water: [x + w * 0.5, yb - h * 0.35], thermometer: [x + w - 28, yb - h - 30] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  const yw = yb - h * 0.62;
  ctx.fillStyle = warm > 0 ? `rgba(${Math.round(lerp(46, 170, warm))},${Math.round(lerp(111, 95, warm))},${Math.round(lerp(191, 120, warm))},0.30)` : rgba(C.water, 0.30);
  ctx.fillRect(x + 3, yw, w - 6, yb - yw - 3);
  ctx.strokeStyle = rgba('#DCE6F0', 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 4, yw); ctx.lineTo(x + w - 4, yw); ctx.stroke();
  ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, yb - h); ctx.lineTo(x, yb); ctx.lineTo(x + w, yb); ctx.lineTo(x + w, yb - h); ctx.stroke();
  if (toonThermo) { // thermometer: staaf schuin in de bak, bol onder water
    const tx = x + w - 34, ty0 = yb - h - 46, ty1 = yb - 18;
    ctx.save(); ctx.strokeStyle = hl === 'thermometer' ? C.goud : '#DCE6F0'; ctx.lineWidth = 2.5; ctx.fillStyle = rgba('#DCE6F0', 0.15);
    roundRect(ctx, tx - 7, ty0, 14, ty1 - ty0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.koraal; ctx.beginPath(); ctx.arc(tx, ty1 - 4, 9, 0, 6.283); ctx.fill();
    const f = temp == null ? 0.4 : clamp(temp / 70, 0.05, 1); ctx.fillRect(tx - 2.5, lerp(ty1 - 10, ty0 + 8, f), 5, (ty1 - 10) - lerp(ty1 - 10, ty0 + 8, f));
    ctx.restore();
    if (temp != null) { const lx = tx, ly = ty0 - 14; ctx.save(); ctx.font = `700 34px ${F.tekst}`; ctx.fillStyle = tekstKleur; ctx.textAlign = 'center'; ctx.fillText(`${temp} °C`, lx, ly); ctx.restore(); ank.thermometer = [lx, ly - 12]; }
  }
  ctx.restore();
  return ank;
}

// Assenstelsel met (optioneel) punten, lijn of staven. (x, y) = linksboven van het plotvlak, w × h in px.
// o = {xmin,xmax,ymin,ymax, xstap, ystap, xtitel, ytitel, punten:[[vx,vy],...], p (0..1 hoeveel van de lijn),
//      staven:[[label, waarde],...], toonPunten, toonLijn, kx (kleur x), ky (kleur y), hl:[vx] (aflezen met stippellijnen), hlp 0..1,
//      verbergXTitel, verbergYTitel, labelPx}. Geeft {X(v), Y(v), opLijn(vx)} terug.
function grafiek(ctx, x, y, w, h, o = {}) {
  const { a = 1, xmin = 0, xmax = 10, ymin = 0, ymax = 10, xstap = 1, ystap = 1, xtitel = '', ytitel = '', punten = [], p = 1,
    staven = null, toonPunten = true, toonLijn = true, kx = C.teal, ky = C.koraal, hl = null, hlp = 1, verbergXTitel = false, verbergYTitel = false, labelPx = 26, lijnKleur = C.koraal, assenA = 1 } = o;
  const X = v => x + (v - xmin) / (xmax - xmin) * w, Y = v => y + h - (v - ymin) / (ymax - ymin) * h;
  const opLijn = vx => { for (let i = 0; i < punten.length - 1; i++) { const [x0, y0] = punten[i], [x1, y1] = punten[i + 1]; if (vx >= x0 && vx <= x1) return lerp(y0, y1, (vx - x0) / (x1 - x0)); } return null; };
  const r = { X, Y, opLijn };
  if (a <= 0.01) return r;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // raster
  ctx.save(); ctx.globalAlpha *= assenA;
  ctx.strokeStyle = rgba(C.line, 0.16); ctx.lineWidth = 1.5;
  for (let v = ymin + ystap; v <= ymax + 1e-9; v += ystap) { ctx.beginPath(); ctx.moveTo(x, Y(v)); ctx.lineTo(x + w, Y(v)); ctx.stroke(); }
  // assen
  ctx.lineWidth = 3; ctx.strokeStyle = kx; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w + 18, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w + 18, y + h); ctx.lineTo(x + w + 6, y + h - 7); ctx.moveTo(x + w + 18, y + h); ctx.lineTo(x + w + 6, y + h + 7); ctx.stroke();
  ctx.strokeStyle = ky; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y - 18); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x - 7, y - 6); ctx.moveTo(x, y - 18); ctx.lineTo(x + 7, y - 6); ctx.stroke();
  ctx.font = `600 ${labelPx}px ${F.tekst}`; ctx.fillStyle = C.text2; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  if (!staven) for (let v = xmin; v <= xmax + 1e-9; v += xstap) { ctx.strokeStyle = kx; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(v), y + h); ctx.lineTo(X(v), y + h + 9); ctx.stroke(); ctx.fillText(String(v).replace('.', ','), X(v), y + h + 14); }
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let v = ymin; v <= ymax + 1e-9; v += ystap) { ctx.strokeStyle = ky; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 9, Y(v)); ctx.lineTo(x, Y(v)); ctx.stroke(); ctx.fillText(String(v).replace('.', ','), x - 16, Y(v)); }
  if (!verbergXTitel && xtitel) { ctx.font = `700 ${labelPx + 2}px ${F.tekst}`; ctx.fillStyle = kx; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(xtitel, x + w / 2, y + h + labelPx + 26); }
  if (!verbergYTitel && ytitel) { ctx.save(); ctx.translate(x - 16 - labelPx * 2.4, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.font = `700 ${labelPx + 2}px ${F.tekst}`; ctx.fillStyle = ky; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(ytitel, 0, 0); ctx.restore(); }
  ctx.restore();
  if (staven) { // staafdiagram: losse groepen gelijk verdeeld
    const n = staven.length, bw = w / n * 0.5;
    staven.forEach(([lab, v], i) => { const cx = x + w * (i + 0.5) / n, f = clamp(p * n - i, 0, 1); const yy = Y(ymin + (v - ymin) * ease(f));
      ctx.fillStyle = rgba(lijnKleur, 0.55); ctx.strokeStyle = lijnKleur; ctx.lineWidth = 2.5; ctx.fillRect(cx - bw / 2, yy, bw, y + h - yy); ctx.strokeRect(cx - bw / 2, yy, bw, y + h - yy);
      ctx.font = `600 ${labelPx}px ${F.tekst}`; ctx.fillStyle = C.text2; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(lab, cx, y + h + 14); });
  } else if (punten.length) {
    const n = punten.length;
    if (toonLijn && p > 0) { // lijn tekent mee met p
      const tot = p * (n - 1); ctx.strokeStyle = lijnKleur; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(X(punten[0][0]), Y(punten[0][1]));
      for (let i = 1; i < n; i++) { const f = clamp(tot - (i - 1), 0, 1); if (f <= 0) break; const [x0, y0] = punten[i - 1], [x1, y1] = punten[i]; ctx.lineTo(X(lerp(x0, x1, f)), Y(lerp(y0, y1, f))); }
      ctx.stroke();
    }
    if (toonPunten) punten.forEach(([vx, vy], i) => { const f = toonLijn ? clamp(p * (n - 1) - i + 1, 0, 1) : clamp(p * n - i, 0, 1); if (f <= 0) return;
      ctx.fillStyle = C.bgSchema; ctx.strokeStyle = lijnKleur; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(X(vx), Y(vy), 8 * ease(Math.min(1, f * 2)), 0, 6.283); ctx.fill(); ctx.stroke(); });
  }
  if (hl != null && hlp > 0) { // aflezen: omhoog vanaf de x-as, dan opzij naar de y-as
    hl.forEach(vx => { const vy = opLijn(vx); if (vy == null) return; ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.setLineDash([10, 9]);
      const f1 = clamp(hlp * 2, 0, 1), f2 = clamp(hlp * 2 - 1, 0, 1);
      ctx.beginPath(); ctx.moveTo(X(vx), y + h); ctx.lineTo(X(vx), lerp(y + h, Y(vy), f1)); ctx.stroke();
      if (f2 > 0) { ctx.beginPath(); ctx.moveTo(X(vx), Y(vy)); ctx.lineTo(lerp(X(vx), x, f2), Y(vy)); ctx.stroke(); }
      ctx.setLineDash([]); ctx.fillStyle = C.goud; ctx.beginPath(); ctx.arc(X(vx), Y(vy), 7 * f1, 0, 6.283); ctx.fill(); ctx.restore(); });
  }
  ctx.restore();
  return r;
}

// Tabel met kop en eenheid. (x, y) = linksboven. kol = [{kop, eenheid, w, kleur}], rijen = [[...], ...].
// o.p 0..1 = hoeveel rijen al zichtbaar; o.hl = index van een rij die goud oplicht; o.hlKop = kolomindex waarvan de kop oplicht.
function tabel(ctx, x, y, kol, rijen, o = {}) {
  const { a = 1, p = 1, rijH = 64, kopH = 92, hl = null, hlKop = null, px = 34, leeg = [] } = o;
  const Wt = kol.reduce((s, k) => s + k.w, 0), Ht = kopH + rijen.length * rijH;
  const ank = { rij: i => [x + Wt / 2, y + kopH + (i + 0.5) * rijH], kop: j => [x + kol.slice(0, j).reduce((s, k) => s + k.w, 0) + kol[j].w / 2, y + kopH / 2], breed: Wt, hoog: Ht };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(C.fill, 0.75); roundRect(ctx, x, y, Wt, Ht, 12); ctx.fill();
  let cx = x;
  kol.forEach((k, j) => { const kl = k.kleur || C.text;
    if (hlKop === j) { ctx.fillStyle = rgba(C.goud, 0.22); ctx.fillRect(cx + 2, y + 2, k.w - 4, kopH - 4); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `700 ${px - 2}px ${F.tekst}`; ctx.fillStyle = kl; ctx.fillText(k.kop, cx + k.w / 2, y + kopH * 0.46);
    if (k.eenheid) { ctx.font = `600 ${px - 6}px ${F.meta}`; ctx.fillStyle = hlKop === j ? C.goud : kl; ctx.fillText(`(${k.eenheid})`, cx + k.w / 2, y + kopH * 0.82); }
    if (j > 0) { ctx.strokeStyle = rgba(C.line, 0.45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, y + 10); ctx.lineTo(cx, y + Ht - 10); ctx.stroke(); }
    cx += k.w; });
  ctx.strokeStyle = rgba(C.line, 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + 8, y + kopH); ctx.lineTo(x + Wt - 8, y + kopH); ctx.stroke();
  rijen.forEach((r, i) => { const f = clamp(p * rijen.length - i, 0, 1); if (f <= 0) return; const ry = y + kopH + i * rijH;
    ctx.save(); ctx.globalAlpha *= ease(f);
    if (hl === i) { ctx.fillStyle = rgba(C.goud, 0.2); ctx.fillRect(x + 4, ry + 3, Wt - 8, rijH - 6); }
    let cx2 = x; r.forEach((v, j) => { ctx.font = `600 ${px}px ${F.tekst}`; ctx.fillStyle = hl === i ? C.goud : C.text; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (!leeg.some(([li, lj]) => li === i && lj === j)) ctx.fillText(String(v), cx2 + kol[j].w / 2, ry + rijH / 2); cx2 += kol[j].w; });
    if (i < rijen.length - 1) { ctx.strokeStyle = rgba(C.line, 0.2); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 10, ry + rijH); ctx.lineTo(x + Wt - 10, ry + rijH); ctx.stroke(); }
    ctx.restore(); });
  ctx.strokeStyle = rgba(C.line, 0.6); ctx.lineWidth = 2; roundRect(ctx, x, y, Wt, Ht, 12); ctx.stroke();
  ctx.restore();
  return ank;
}

// Binas als dik tabellenboek (A4, ± 2,5 cm dik), schuin van voren. (x, yb) = midden onderkant; s = 1 → 30 cm hoog = 300 px (1 cm = 10 px).
// o.hl = 'register' laat de achterste bladzijden goud oplichten.
function binasBoek(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, hl = null } = o;
  const h = 300 * s, b = 210 * s, d = 26 * s;
  const ank = { boek: [x, yb - h / 2], register: [x + b / 2 + d * 0.5, yb - h * 0.4], rug: [x - b / 2, yb - h / 2] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const x0 = x - b / 2, y0 = yb - h;
  ctx.fillStyle = '#E8E4D8'; ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d, y0 + d * 0.6); ctx.lineTo(x0 + b + d, yb + d * 0.6 - 4); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#8A8676', 0.6); ctx.lineWidth = 1; for (let i = 1; i < 9; i++) { const xx = x0 + b + d * i / 9; ctx.beginPath(); ctx.moveTo(xx, y0 + d * 0.6 * i / 9 + 2); ctx.lineTo(xx, yb + d * 0.6 * i / 9 - 3); ctx.stroke(); }
  if (hl === 'register') { ctx.fillStyle = rgba(C.goud, 0.55); ctx.beginPath(); ctx.moveTo(x0 + b + d * 0.72, y0 + d * 0.43); ctx.lineTo(x0 + b + d, y0 + d * 0.6); ctx.lineTo(x0 + b + d, yb + d * 0.6 - 4); ctx.lineTo(x0 + b + d * 0.72, yb + d * 0.43); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#1F4E8C'; roundRect(ctx, x0, y0, b, h, 6 * s); ctx.fill(); ctx.strokeStyle = '#5B86C4'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2F2EE'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `800 ${Math.round(46 * s)}px ${F.tekst}`; ctx.fillText('BINAS', x, y0 + h * 0.3);
  ctx.font = `600 ${Math.round(15 * s)}px ${F.meta}`; ctx.fillStyle = rgba('#F2F2EE', 0.8); ctx.fillText('TABELLENBOEK', x, y0 + h * 0.3 + 26 * s);
  ctx.strokeStyle = rgba('#F2F2EE', 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 24 * s, y0 + h * 0.3 + 42 * s); ctx.lineTo(x0 + b - 24 * s, y0 + h * 0.3 + 42 * s); ctx.stroke();
  ctx.restore();
  return ank;
}

// Gistcellen voor in een zoomcirkel (Micro): ovale cellen ± 5–10 µm met knopjes. (cx, cy) = midden, r = straal van het veld.
function gistCellen(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, n = 9 } = o;
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const an = hash(i * 7 + 3) * 6.283, dd = Math.sqrt(hash(i * 7 + 4)) * r * 0.72; const w = wander(i + 200, t, 5, 0.3);
    const px = cx + Math.cos(an) * dd + w.x, py = cy + Math.sin(an) * dd + w.y, rr = r * (0.12 + 0.05 * hash(i * 7 + 5)), rot = hash(i * 7 + 6) * 3;
    ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
    ctx.fillStyle = rgba(C.oker, 0.35); ctx.strokeStyle = rgba('#E8D9B5', 0.9); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * 0.78, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgba(C.kern, 0.55); ctx.beginPath(); ctx.arc(-rr * 0.2, 0, rr * 0.28, 0, 6.283); ctx.fill();
    if (i % 3 === 0) { ctx.fillStyle = rgba(C.oker, 0.35); ctx.beginPath(); ctx.ellipse(rr * 1.18, -rr * 0.1, rr * 0.38, rr * 0.32, 0, 0, 6.283); ctx.fill(); ctx.stroke(); } // knopje (knopvorming)
    ctx.restore(); }
  ctx.restore();
}

// ---- blok 5 Je lichaam als systeem
// ===== Basis biologie, blok 5 'Je lichaam als systeem': gedeelde reekstekeningen (10 dec 2026) =====
// Voor 5.1 De orgaanstelsels, 5.2 Bloed, hart en longen, 5.3 Regelen: zenuwen en hormonen, en de opdrachten.
// Alle functies tekenen GEEN tekst: labels zet de filmhelper zelf met naamBij() op de ankers die terugkomen.
// Alle functies: o.a (0..1, doorzichtigheid), o.t (seconden, voor rustige beweging). Geen gloed, geen verloop (Part C).
//
// KLEUREN (const B5; reeksbrief SERIES COLOURS):
//   bloed met zuurstof B5.rood '#D9544A' · bloed met weinig zuurstof B5.donker '#8A2E48' (donker-/paarsrood, NOOIT blauw)
//   zuurstof = teal-stipjes (C.teal) · koolstofdioxide = grijze stipjes (B5.co2 '#9AA3B2') · voedingsstoffen/suiker = oker (C.oker)
//   zenuwimpuls = goud lichtflits (C.goud) · hormoon = paarse stipjes (C.paars) · focus/oplichten = goud (C.goud)
//   Stelselkleuren in lichaamOrganen (rustig, elk stelsel één familie):
//     spijs   oker      maag '#D9AE6A', dunne darm '#E0C48C', dikke darm '#B08A4E', lever roodbruin '#9C5A3C', slokdarm '#C99E68'
//     adem    teal      longen '#3F6F8C' met rand '#8CC3DE', luchtpijp '#A9CFE3'
//     bloed   rood      hart en slagaders B5.rood, aders B5.donker
//     uitsch  groen     nieren '#6FAF84', urineleiders en blaas '#8CC79B'
//     zenuw   ivoor     hersenen '#D8C7CC' (roze-grijs), ruggenmerg en zenuwen '#E9E3D6'
//     hormoon paars     klieren C.paars (hypofyse, schildklier, bijnieren, eilandjes in de alvleesklier)
//
// API
// lichaamOrganen(ctx, cx, yb, h, o) → ankers
//   Vooraanzicht van een tiener (rustig anatomisch silhouet, echte verhoudingen: hoofd = 1/7,3 van de lengte; maten in
//   'hoofdhoogtes' HH = h/7,3, bij 1,65 m is 1 HH ± 22,6 cm). cx = midden, yb = onder de voeten, h = lengte in px.
//   Huid en haar van een castpersonage (o.wie, standaard 'noor'), eenvoudig gezicht, sporttopje en korte broek.
//   'Links' = links in het lichaam = RECHTS in beeld: hart iets naar rechts in beeld, maag rechts boven in de buik, lever links boven.
//   o.stelsels = {spijs, adem, bloed, uitsch, zenuw, hormoon} 0..1 (ontbrekend = 1; o.uit:'leeg' = alles 0: alleen het silhouet)
//   o.licht    = orgaan of stelsel dat goud oplicht (en vooraan getekend wordt): 'hersenen','ruggenmerg','zenuwen','luchtpijp','longen',
//                'hart','slagaders','aders','slokdarm','maag','lever','alvleesklier','dunneDarm','dikkeDarm','darmen','nieren','blaas',
//                'schildklier','hypofyse','bijnieren', of een stelselnaam; ook een lijst
//   o.dimRest  = doorzichtigheid van de rest als er iets oplicht (standaard 1 = niet dimmen; 0.35 = dimmen volgens Part C)
//   o.hoofd    = 'kijkje' (hersenen in een venstertje boven de wenkbrauwen, gezicht blijft heel) | 'dicht' (geen hersenen in het hoofd:
//                teken ze dan in een zoomCircle naast het hoofd met b5Hersenen)
//   o.t        = tijd: ademen (4 s per ademhaling) en hartslag (0,85 s); o.beweeg:false = stil; o.adem / o.klop = sterkte 0..1 (standaard 1)
//   o.outfit   = {top, broek} kleuren (standaard rustig leigrijs topje, donkere broek)
//   Ankers [x,y]: hoofd, hersenen, hypofyse, ruggenmerg, schildklier, luchtpijp, longR (in beeld links), longL (in beeld rechts), longen,
//   hart, maag, lever, alvleesklier, dunneDarm, dikkeDarm, nierR, nierL, nieren, bijnieren, blaas, romp, hand (in beeld rechts); HH (px).
// b5Hersenen(ctx, cx, cy, w, o)   hersenen in vooraanzicht (twee hersenhelften, rustige windingen) voor in een zoomcirkel; o.licht (bool), o.a
// hartSchema(ctx, x, y, s, o) → ankers
//   Hart in doorsnede, schematisch, midden (x,y); s = 1 → ± 360 × 420 px (met vaten ± 620 × 560). Rechterhelft = IN BEELD LINKS,
//   donkerrood bloed; linkerhelft = in beeld rechts, rood bloed; tussenschot ertussen; linkerwand dikker dan rechterwand.
//   Aan elke kant een ader die van opzij binnenkomt en een slagader die naar boven weggaat (geen kleppen of boezems/kamers bij naam).
//   o.pomp 0..1 = samenknijpen (of o.klop:true → klopt vanzelf op o.t, 0,85 s) · o.pijlen 0..1 = stroompijlen (lopen mee op o.t)
//   o.licht = 'rechts'|'links'|'tussenschot'|'aders'|'slagaders' · o.a
//   Ankers: rechts, links, tussenschot, aderR, slagaderR, aderL, slagaderL, top, onder.
// longenSchema(ctx, cx, cy, s, o) → ankers
//   Luchtpijp, vertakkende luchtwegen, twee longen en het middenrif; s = 1 → ± 620 × 600 px.
//   o.inadem 0..1 (middenrif zakt en wordt platter, longen worden groter) · o.lucht 0..1 = teal stipjes die mee in en uit stromen (o.t)
//   o.licht = 'luchtpijp'|'longen'|'middenrif'|'luchtwegen' · o.a.  Ankers: luchtpijp, luchtwegen, longR, longL, middenrif, blaasjes (voor een zoomcirkel).
// longblaasje(ctx, cx, cy, r, o) → ankers      (Micro, bedoeld voor binnen een zoomCircle met straal r)
//   o.zoom = 'trosje' (standaard: trosje longblaasjes ± 0,2 mm aan een luchtwegtakje, met een haarvat eromheen; het haarvat is ± 2× te dik
//            getekend zodat de rode bloedcellen zichtbaar zijn: zet er 'vergroot' bij) | 'wand' (één blaaswand met haarvat erlangs, rode
//            bloedcellen op echte verhouding tot het haarvat, één voor één)
//   Rode bloedcellen kleuren van donkerrood naar rood terwijl ze langs het blaasje gaan; teal stipjes (zuurstof) gaan het bloed in,
//   grijze stipjes (koolstofdioxide) eruit. o.t · o.gassen 0..1 · o.achtergrond (standaard true: vult de cirkel met Micro-blauwzwart) · o.a
//   Ankers: blaasje, haarvat, inkomend (donkerrood), uitgaand (rood), luchtweg.
// bloedbaan(ctx, x, y, w, h, o) → ankers
//   Schema dubbele bloedsomloop in het vak (x,y,w,h) (ontwerpmaat 1000 × 1000, uniform geschaald en gecentreerd): longen boven, hart midden
//   (twee helften), lichaam (weefsel met haarvaten) onder. Links in beeld alles donkerrood (rechterhelft), rechts alles rood (linkerhelft).
//   Slagaders met dikke wand, aders met dunne wand, haarvaten dun; rode bloedcellen stromen rond op o.t (o.stroom 0..1, o.snel).
//   o.licht = 'long'|'lichaam'|'hart'|'rechts'|'links'|'slagader'|'ader'|'haarvat'|'longslagader'|'longader'|'aorta'|'holleAder'
//   o.dimRest (standaard 1) · o.pijlen 0..1 (richtingspijltjes langs de buizen) · o.a
//   Ankers: long, lichaam, hart, rechts, links, longslagader, longader, aorta, holleAder, haarvatLong, haarvatLichaam.
// rodeBloedcellen(ctx, cx, cy, r, o) → ankers
//   Groepje rode bloedcellen (schijf met deuk; sommige van opzij als halter) in plasma, binnen een rond veld met straal r.
//   o.n (standaard 9) · o.zuurstof 0..1 (donkerrood → rood, standaard 1) · o.voeding 0..1 (oker stipjes in het plasma)
//   o.afval 0..1 (grijze stipjes) · o.plasma (standaard true: lichtgeel plasmaveld) · o.t (rustig drijven) · o.a.  Ankers: cel, plasma.
// zenuwbaan(ctx, o) → ankers
//   Schema reflexboog: hand op een hete plaat (zintuig in de huid van de vingertop) → gevoelszenuw langs de arm → ruggenmerg (band met
//   wervels, loopt omhoog naar de hersenen) → bewegingszenuw terug → armspier (biceps). Ontwerpmaat 1600 × 780 px vanaf (o.x, o.y),
//   schaal o.s (standaard x 160, y 90, s 1).
//   o.impuls 0..1 = goud flitsje: 0–0,5 vingertop → ruggenmerg, 0,5–1 ruggenmerg → spier (spier trekt samen bij aankomst)
//   o.hersen 0..1 = flitsje van het ruggenmerg omhoog naar de hersenen (pas daarna: je voelt het later); hersenen lichten op bij 1
//   o.trek 0..1 = onderarm trekt omhoog weg van de plaat · o.prikkel 'heet' (standaard) | 'geen' · o.licht 'zintuig'|'zenuwIn'|'ruggenmerg'|
//   'zenuwUit'|'spier'|'hersenen' · o.t · o.a.  Ankers: zintuig, zenuwIn, ruggenmerg, zenuwUit, spier, hersenen, hand, plaat.
// zenuwcel(ctx, x, y, s, o) → ankers
//   Eén zenuwcel, rustig: cellichaam met kern (x,y), 5 vertakte uitlopers naar links, één lange uitloper naar rechts met eindknopjes.
//   s = 1 → lange uitloper o.L px (standaard 760). o.impuls 0..1 = goud bandje langs de lange uitloper · o.licht 'cellichaam'|'uitloper'
//   o.rot (rad) · o.t · o.a.  Ankers: cellichaam, kern, uitloper, eind, korteUitlopers.
// hormoonRoute(ctx, o) → ankers
//   Schema: hormoonklier links → bloedvat (rood, horizontaal) met paarse stipjes die meestromen → doelcellen rechts boven en onder het vat.
//   Ontwerpmaat 1600 × 560 px vanaf (o.x, o.y), schaal o.s (standaard 160, 220, 1).
//   o.klier 'alvleesklier' (standaard; eilandjes paars) | 'schildklier' | 'bijnier' | 'klier' (eenvoudige vorm)
//   o.fase 0..1: 0–0,25 klier maakt hormoon · 0,25–0,6 hormoon stroomt mee · 0,6–0,75 hormoon zet zich vast op de doelcellen ·
//   0,75–1 de doelcellen reageren: oker suikerstipjes (zeshoekjes) gaan uit het bloed de cellen in
//   o.t (stroming) · o.licht 'klier'|'bloedvat'|'doelcel' · o.a.  Ankers: klier, bloedvat, hormoon, doelcel, doelcel2.
//
// Echte maten (reeksbrief): hart ± 12 cm, longen ± 25 cm hoog, nieren ± 11 cm, hersenen ± 15 cm lang, ruggenmerg ± 45 cm,
// longblaasje ± 0,2 mm, rode bloedcel 7–8 µm, haarvat 5–10 µm. lichaamOrganen volgt die maten bij 1,65 m.

const B5 = { rood: '#D9544A', roodL: '#F08E80', donker: '#8A2E48', donkerL: '#C0607E', co2: '#9AA3B2', plasma: '#E8D49A',
  maag: '#D9AE6A', dun: '#E0C48C', dik: '#B08A4E', lever: '#9C5A3C', slok: '#C99E68', long: '#3F6F8C', longR: '#8CC3DE', lucht: '#A9CFE3',
  nier: '#6FAF84', nierR: '#A6D9B4', blaas: '#8CC79B', brein: '#D8C7CC', breinS: '#A8949A', zenuw: '#E9E3D6', klier: '#8C7BBF', klierR: '#B5A8DD',
  wand: '#C78578', wandR: '#E2AFA2', spier: '#B9524C', spierR: '#D9847A', bot: '#E6DFCF', botS: '#B8AF9A', holte: '#2A2232', top: '#4A5A78', broek: '#2A2F3E' };

// ---------- hulpjes (alleen voor dit blok) ----------
function _b5hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function _b5mix(a, b, u) { const A = _b5hex(a), B = _b5hex(b); u = clamp(u, 0, 1); return `rgb(${Math.round(A[0] + (B[0] - A[0]) * u)},${Math.round(A[1] + (B[1] - A[1]) * u)},${Math.round(A[2] + (B[2] - A[2]) * u)})`; }
function _b5mixHex(a, b, u) { const A = _b5hex(a), B = _b5hex(b); u = clamp(u, 0, 1); return '#' + [0, 1, 2].map(i => Math.round(A[i] + (B[i] - A[i]) * u).toString(16).padStart(2, '0')).join(''); }
// vloeiend pad (Catmull-Rom) door punten in px
function _b5pad(ctx, P, closed = true) { const n = P.length; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); const N = closed ? n : n - 1;
  for (let i = 0; i < N; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n]; const a0 = (!closed && i === 0) ? p1 : p0, a3 = (!closed && i === n - 2) ? p2 : p3;
    ctx.bezierCurveTo(p1[0] + (p2[0] - a0[0]) / 6, p1[1] + (p2[1] - a0[1]) / 6, p2[0] - (a3[0] - p1[0]) / 6, p2[1] - (a3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (closed) ctx.closePath(); }
// dichte, vloeiende polylijn door punten (voor buizen en bewegende deeltjes)
function _b5dicht(P, per = 12) { const out = []; const m = P.length; if (m < 2) return P.slice();
  for (let i = 0; i < m - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(m - 1, i + 2)];
    for (let k = 0; k < per; k++) { const s = k / per, s2 = s * s, s3 = s2 * s; const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  out.push(P[m - 1]); return out; }
function _b5len(D) { const L = [0]; for (let i = 1; i < D.length; i++) L.push(L[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1])); return L; }
// punt + richting op fractie u van een dichte polylijn (L = _b5len(D))
function _b5op(D, L, u) { const tot = L[L.length - 1], d = clamp(u, 0, 1) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(D[i - 1][0], D[i][0], k), lerp(D[i - 1][1], D[i][1], k), Math.atan2(D[i][1] - D[i - 1][1], D[i][0] - D[i - 1][0])]; }
function _b5lijn(ctx, D, col, w, cap = 'round') { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.beginPath(); D.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
function _b5stip(ctx, x, y, r, col, rand) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = col; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = 1; ctx.stroke(); } }
// open pijlpunt (Part C: open kop)
function _b5kop(ctx, x, y, an, k, col, lw) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  ctx.moveTo(x - k * Math.cos(an - 0.5), y - k * Math.sin(an - 0.5)); ctx.lineTo(x, y); ctx.lineTo(x - k * Math.cos(an + 0.5), y - k * Math.sin(an + 0.5)); ctx.stroke(); }
// pijl langs een gebogen pad (dichte punten), van u0 tot u1
function _b5pijlPad(ctx, D, L, u0, u1, col, lw = 4, kop = 16) { const n = 24; const pts = []; for (let i = 0; i <= n; i++) pts.push(_b5op(D, L, lerp(u0, u1, i / n)));
  _b5lijn(ctx, pts, col, lw); const e = pts[n]; _b5kop(ctx, e[0], e[1], e[2], kop, col, lw); }
// rode bloedcel: schijf met deuk; kant 0 = van boven, 1 = van opzij (halter)
function _b5rbc(ctx, x, y, r, an, kant, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(an);
  if (kant < 0.6) { const ry = r * lerp(1, 0.55, kant / 0.6); ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, 6.283); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = _b5mix(col.startsWith('#') ? col : B5.rood, '#FFFFFF', 0.3); ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, ry * 0.45, 0, 0, 6.283); ctx.fillStyle = rgba('#3A0E18', 0.3); ctx.fill(); }
  else { const w = r, hh = r * 0.3; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w, -hh * 1.25, -w * 0.4, -hh * 1.2, 0, -hh * 0.55); ctx.bezierCurveTo(w * 0.4, -hh * 1.2, w, -hh * 1.25, w, 0);
    ctx.bezierCurveTo(w, hh * 1.25, w * 0.4, hh * 1.2, 0, hh * 0.55); ctx.bezierCurveTo(-w * 0.4, hh * 1.2, -w, hh * 1.25, -w, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = _b5mix(col.startsWith('#') ? col : B5.rood, '#FFFFFF', 0.3); ctx.lineWidth = Math.max(1, r * 0.08); ctx.stroke(); }
  ctx.restore(); }
function _b5zeshoek(ctx, x, y, r, col, rand) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + 0.52; const px = x + Math.cos(an) * r, py = y + Math.sin(an) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = 1.2; ctx.stroke(); } }
function _b5isLicht(licht, ...namen) { if (!licht) return false; const L = Array.isArray(licht) ? licht : [licht]; return namen.some(n => L.includes(n)); }
// vorm vullen; licht = goud rand en een goud-getinte vulling (geen gloed)
function _b5vorm(ctx, P, fill, rand, lw, licht, closed = true) { _b5pad(ctx, P, closed); ctx.fillStyle = licht ? _b5mix(fill, C.goud, 0.35) : fill; ctx.fill(); ctx.strokeStyle = licht ? C.goud : rand; ctx.lineWidth = licht ? Math.max(4, lw * 2.2) : lw; ctx.stroke(); }

// ---------- hersenen in vooraanzicht (ook los te gebruiken in een zoomcirkel) ----------
function b5Hersenen(ctx, cx, cy, w, o = {}) {
  const { a = 1, licht = false } = o; if (a <= 0.01) return; const k = w / 0.66;
  const R = [[0, -0.17], [0.17, -0.17], [0.29, -0.09], [0.33, 0.05], [0.31, 0.17], [0.22, 0.21], [0.1, 0.18], [0.02, 0.16]];
  ctx.save(); ctx.globalAlpha *= a;
  for (const s of [-1, 1]) { const P = R.map(p => [cx + s * (p[0] + 0.006) * k, cy + p[1] * k]).concat([[cx + s * 0.006 * k, cy + 0.16 * k]]);
    _b5vorm(ctx, P, B5.brein, B5.breinS, Math.max(1.2, k * 0.007), licht);
    ctx.save(); _b5pad(ctx, P); ctx.clip(); ctx.globalAlpha *= 0.7; // enkele rustige windingen
    for (let i = 0; i < 5; i++) { const y0 = -0.11 + i * 0.065; const pts = []; for (let q = 0; q <= 8; q++) { const u = q / 8; pts.push([cx + s * (0.04 + u * 0.27) * k, cy + (y0 + Math.sin(u * 9 + i * 1.7) * 0.018 + u * 0.03) * k]); } _b5lijn(ctx, pts, B5.breinS, Math.max(1, k * 0.006)); }
    ctx.restore(); }
  ctx.restore(); }

// ---------- lichaamOrganen ----------
function lichaamOrganen(ctx, cx, yb, h, o = {}) {
  const { a = 1, t = 0, licht = null, wie = 'noor', hoofd = 'kijkje', beweeg = true, dimRest = 1 } = o;
  const st = Object.assign({ spijs: 1, adem: 1, bloed: 1, uitsch: 1, zenuw: 1, hormoon: 1 }, o.stelsels || {});
  if (o.uit === 'leeg') for (const k in st) st[k] = 0;
  const HH = h / 7.3, top = yb - h;
  const P = (x, y) => [cx + x * HH, top + y * HH], Ps = pts => pts.map(p => P(p[0], p[1]));
  const sym = R => R.concat(R.slice().reverse().filter(p => p[0] !== 0).map(p => [-p[0], p[1]]));
  const ank = { HH, hoofd: P(0, 0.5), hersenen: P(0, 0.25), hypofyse: P(0, 0.43), ruggenmerg: P(0, 1.05), schildklier: P(0, 1.2), luchtpijp: P(0, 1.1),
    longR: P(-0.42, 1.95), longL: P(0.46, 1.9), longen: P(0, 1.95), hart: P(0.08, 2.1), maag: P(0.36, 2.58), lever: P(-0.4, 2.42), alvleesklier: P(0.2, 2.8),
    dunneDarm: P(0, 3.33), dikkeDarm: P(-0.47, 3.25), nierR: P(-0.36, 2.92), nierL: P(0.36, 2.86), nieren: P(0, 2.9), bijnieren: P(-0.34, 2.66), blaas: P(0, 3.86),
    romp: P(0, 2.6), hand: P(1.28, 4.45) };
  if (a <= 0.01) return ank;
  const cast = (typeof CAST !== 'undefined' && CAST[wie]) || { huid: '#D9A982', haar: '#3A2418', wenkbrauw: '#2A1A12' };
  const huid = cast.huid, huidS = _b5mixHex(huid, '#3A2418', 0.14), haar = cast.haar, ink = _b5mixHex(huid, '#1A100A', 0.7);
  const kl = Object.assign({ top: B5.top, broek: B5.broek }, o.outfit || {});
  const br = beweeg ? Math.sin(t * 6.283 / 4) * (o.adem ?? 1) : 0; // ademen: 4 s
  const klop = beweeg ? Math.pow(Math.max(0, Math.sin(t * 6.283 / 0.85)), 4) * (o.klop ?? 1) : 0;
  const maxSt = Math.max(st.spijs, st.adem, st.bloed, st.uitsch, st.zenuw, st.hormoon);
  const isL = (...n) => _b5isLicht(licht, ...n);
  const A = (stelsel, ...namen) => { const v = Array.isArray(stelsel) ? Math.max(...stelsel.map(s => st[s])) : st[stelsel]; if (!licht) return v; return v * (isL(...namen, ...(Array.isArray(stelsel) ? stelsel : [stelsel])) ? 1 : dimRest); };
  const lw = Math.max(1.2, HH * 0.012);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  // --- lichaam (silhouet uit lib_anatomie: echte verhoudingen) ---
  const BODY = [[0.15, 0.9], [0.17, 1.16], [0.3, 1.3], [0.6, 1.37], [0.86, 1.45], [0.99, 1.6], [1.06, 1.9], [1.1, 2.35], [1.14, 2.8], [1.2, 3.2], [1.25, 3.65], [1.27, 3.98], [1.33, 4.2], [1.34, 4.46], [1.27, 4.66], [1.17, 4.63], [1.12, 4.38], [1.09, 4.05], [1.03, 3.62], [0.97, 3.18], [0.93, 2.82], [0.89, 2.35], [0.85, 2.02], [0.79, 1.88], [0.73, 2.05], [0.7, 2.55], [0.63, 2.98], [0.68, 3.35], [0.76, 3.72], [0.75, 4.25], [0.66, 4.85], [0.56, 5.28], [0.57, 5.55], [0.6, 5.92], [0.52, 6.45], [0.42, 6.92], [0.48, 7.1], [0.47, 7.3], [0.2, 7.3], [0.17, 7.08], [0.22, 6.9], [0.16, 6.35], [0.13, 5.85], [0.13, 5.3], [0.1, 4.8], [0.07, 4.3], [0, 4.04]];
  const HEAD = [[0, -0.01], [0.22, 0.03], [0.36, 0.18], [0.39, 0.42], [0.36, 0.66], [0.28, 0.86], [0.14, 0.98], [0, 1.01]];
  const body = Ps(sym(BODY)), head = Ps(sym(HEAD));
  // lang haar achter het hoofd (golf), alleen zichtbaar naast hoofd en hals
  _b5pad(ctx, Ps(sym([[0, -0.08], [0.27, -0.05], [0.44, 0.14], [0.47, 0.45], [0.47, 0.8], [0.5, 1.12], [0.42, 1.26], [0.26, 1.2], [0, 1.1]]))); ctx.fillStyle = haar; ctx.fill();
  const vulLijf = (col, dx) => { ctx.save(); ctx.translate(dx, 0); _b5pad(ctx, body); ctx.fillStyle = col; ctx.fill(); _b5pad(ctx, head); ctx.fill(); ctx.restore(); };
  vulLijf(huidS, 0); ctx.save(); _b5pad(ctx, body); ctx.clip(); vulLijf(huid, -0.07 * HH); ctx.restore(); ctx.save(); _b5pad(ctx, head); ctx.clip(); vulLijf(huid, -0.06 * HH); ctx.restore();
  for (const s of [-1, 1]) { const [ex, ey] = P(s * 0.385, 0.55); ctx.beginPath(); ctx.ellipse(ex, ey, 0.06 * HH, 0.12 * HH, 0, 0, 6.283); ctx.fillStyle = s < 0 ? huid : huidS; ctx.fill(); }
  // sporttopje en korte broek (rustige vlakken, binnen het silhouet)
  ctx.save(); _b5pad(ctx, body); ctx.clip();
  _b5pad(ctx, Ps(sym([[0, 1.52], [0.22, 1.4], [0.42, 1.38], [0.6, 1.5], [0.76, 1.9], [0.74, 2.5], [0.66, 3.0], [0.7, 3.4], [0, 3.46]]))); ctx.fillStyle = kl.top; ctx.fill();
  _b5pad(ctx, Ps(sym([[0, 3.42], [0.68, 3.38], [0.77, 3.72], [0.78, 4.0], [0.76, 4.3], [0.14, 4.34], [0.09, 4.1], [0, 4.06]]))); ctx.fillStyle = kl.broek; ctx.fill();
  ctx.restore();
  // romp-venster: de organen worden zichtbaar op een donkere holte (vlak, geen verloop)
  const VENSTER = sym([[0, 1.3], [0.3, 1.34], [0.55, 1.44], [0.67, 1.74], [0.69, 2.2], [0.65, 2.7], [0.6, 3.0], [0.64, 3.45], [0.56, 3.86], [0.3, 4.03], [0, 4.07]]);
  if (maxSt > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, maxSt * 1.6); _b5pad(ctx, Ps(VENSTER)); ctx.fillStyle = B5.holte; ctx.fill(); ctx.strokeStyle = rgba('#8FA0B5', 0.35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }

  // --- organen, van achter naar voor; wat oplicht komt daarna vooraan ---
  const items = [];
  const item = (namen, alpha, f) => items.push({ namen, alpha, f });
  // zenuwen (ruggenmerg ligt achter de organen; zenuwen in armen en benen over de huid)
  item(['ruggenmerg', 'zenuwen'], A('zenuw', 'ruggenmerg', 'zenuwen'), L => {
    const zc = L ? C.goud : B5.zenuw, ander = Math.max(st.spijs, st.adem, st.bloed, st.uitsch, st.hormoon);
    ctx.save(); if (!L) ctx.globalAlpha *= 1 - 0.45 * ander; _b5lijn(ctx, Ps([[0, 0.44], [0, 1.0], [0, 2.0], [0, 2.95]]), zc, (0.045 - 0.015 * ander) * HH); ctx.restore();
    ctx.save(); ctx.globalAlpha *= 0.75;
    for (let i = 0; i < 6; i++) { const y = 1.5 + i * 0.25; for (const s of [-1, 1]) _b5lijn(ctx, _b5dicht(Ps([[0, y], [s * 0.25, y + 0.04], [s * 0.5, y + 0.14]]), 6), zc, 0.012 * HH); }
    for (const s of [-1, 1]) {
      _b5lijn(ctx, _b5dicht(Ps([[s * 0.02, 1.32], [s * 0.4, 1.5], [s * 0.86, 1.62], [s * 0.97, 2.3], [s * 1.06, 2.95], [s * 1.14, 3.5], [s * 1.21, 4.05], [s * 1.25, 4.42]]), 8), zc, 0.018 * HH);
      _b5lijn(ctx, _b5dicht(Ps([[s * 0.02, 2.95], [s * 0.18, 3.5], [s * 0.33, 4.0], [s * 0.38, 4.7], [s * 0.36, 5.2], [s * 0.32, 6.0], [s * 0.29, 6.9], [s * 0.33, 7.2]]), 8), zc, 0.018 * HH); }
    ctx.restore(); });
  // nieren met urineleiders (achter in de buik, ter hoogte van de onderste ribben; ± 11 cm; rechter nier iets lager)
  const nierPts = s => { const ncx = s * 0.36, ncy = s < 0 ? 2.93 : 2.87; return [[0, -0.245], [0.1, -0.2], [0.135, -0.05], [0.12, 0.12], [0.05, 0.235], [-0.04, 0.22], [-0.08, 0.1], [-0.05, 0.0], [-0.08, -0.1], [-0.05, -0.2]].map(p => [ncx + p[0] * s, ncy + p[1]]); };
  item(['nieren'], A('uitsch', 'nieren'), L => { for (const s of [-1, 1]) { _b5vorm(ctx, Ps(nierPts(s)), B5.nier, B5.nierR, lw, L);
    _b5lijn(ctx, _b5dicht(Ps([[s * 0.29, 2.92], [s * 0.24, 3.25], [s * 0.2, 3.6], [s * 0.1, 3.8]]), 8), L ? C.goud : B5.nierR, 0.016 * HH); } });
  item(['bijnieren'], A('hormoon', 'bijnieren'), L => { for (const s of [-1, 1]) { const ncx = s * 0.33, ncy = (s < 0 ? 2.93 : 2.87) - 0.27; _b5vorm(ctx, Ps([[ncx - 0.07, ncy + 0.04], [ncx + 0.01 * s, ncy - 0.05], [ncx + 0.08, ncy + 0.04]]), C.paars, B5.klierR, lw, L); } });
  // grote bloedvaten: slagaders rood, aders donkerrood (nooit blauw)
  const ARM = s => [[s * 0.12, 1.8], [s * 0.42, 1.58], [s * 0.82, 1.68], [s * 0.92, 2.2], [s * 1.0, 2.85], [s * 1.08, 3.42], [s * 1.16, 4.02], [s * 1.26, 4.48]];
  const BEEN = s => [[s * 0.04, 3.38], [s * 0.2, 3.66], [s * 0.34, 3.96], [s * 0.37, 4.62], [s * 0.34, 5.22], [s * 0.31, 5.82], [s * 0.3, 6.52], [s * 0.32, 7.02], [s * 0.4, 7.22]];
  item(['aders'], A('bloed', 'aders'), L => { const c = L ? C.goud : B5.donker, w = 0.034 * HH;
    _b5lijn(ctx, _b5dicht(Ps([[-0.09, 2.0], [-0.1, 1.6], [-0.13, 1.25], [-0.15, 1.02]]), 8), c, w); _b5lijn(ctx, _b5dicht(Ps([[-0.06, 2.3], [-0.06, 2.9], [-0.03, 3.38]]), 8), c, w);
    for (const s of [-1, 1]) { _b5lijn(ctx, _b5dicht(Ps(ARM(s).map(p => [p[0] + s * 0.05, p[1] + 0.05])), 8), c, w * 0.6); _b5lijn(ctx, _b5dicht(Ps(BEEN(s).map(p => [p[0] - s * 0.06, p[1] + 0.02])), 8), c, w * 0.6); } });
  item(['slagaders'], A('bloed', 'slagaders'), L => { const c = L ? C.goud : B5.rood, w = 0.03 * HH;
    _b5lijn(ctx, _b5dicht(Ps([[0.06, 1.92], [0.04, 1.74], [0.12, 1.66], [0.18, 1.76], [0.08, 1.98], [0.05, 2.4], [0.04, 2.9], [0.03, 3.38]]), 8), c, w);
    for (const s of [-1, 1]) { _b5lijn(ctx, _b5dicht(Ps([[s * 0.06, 1.72], [s * 0.08, 1.35], [s * 0.1, 1.02]]), 8), c, w * 0.7); _b5lijn(ctx, _b5dicht(Ps(ARM(s)), 8), c, w * 0.6); _b5lijn(ctx, _b5dicht(Ps(BEEN(s)), 8), c, w * 0.6); } });
  // slokdarm en luchtpijp
  item(['slokdarm'], A('spijs', 'slokdarm'), L => _b5lijn(ctx, _b5dicht(Ps([[0.03, 0.95], [0.03, 1.3], [0.04, 1.9], [0.08, 2.22], [0.16, 2.4]]), 8), L ? C.goud : B5.slok, 0.04 * HH));
  item(['luchtpijp'], A('adem', 'luchtpijp'), L => { const c = L ? C.goud : B5.lucht;
    _b5lijn(ctx, Ps([[0, 0.98], [0, 1.82]]), c, 0.075 * HH, 'butt'); ctx.strokeStyle = rgba(B5.holte, 0.45); ctx.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) { const [x1, y1] = P(-0.035, 1.03 + i * 0.09), [x2] = P(0.035, 0); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y1); ctx.stroke(); }
    for (const s of [-1, 1]) _b5lijn(ctx, _b5dicht(Ps([[0, 1.8], [s * 0.1, 1.9], [s * 0.2, 1.98]]), 6), c, 0.05 * HH); });
  // longen: van sleutelbeen tot middenrif (± 25 cm), ademen mee
  const LONG = s => [[0.24, 1.48], [0.42, 1.6], [0.57, 1.9], [0.64, 2.24], [0.65, 2.5], [0.52, 2.5], [0.34, 2.42], [s > 0 ? 0.28 : 0.15, 2.32], [s > 0 ? 0.2 : 0.11, 2.12], [s > 0 ? 0.13 : 0.11, 1.85], [0.16, 1.58]].map(p => [s * p[0], p[1]]);
  item(['longen'], A('adem', 'longen'), L => { for (const s of [-1, 1]) { const k = 1 + 0.035 * br; const pts = LONG(s).map(p => [s * 0.38 + (p[0] - s * 0.38) * k, 1.6 + (p[1] - 1.6) * (1 + 0.04 * br)]);
    _b5vorm(ctx, Ps(pts), B5.long, B5.longR, lw * 1.2, L);
    ctx.save(); _b5pad(ctx, Ps(pts)); ctx.clip(); ctx.globalAlpha *= 0.55; // luchtwegen vertakken zich in de long
    const tak = (p, an, len, d) => { if (d > 2) return; const q = [p[0] + Math.cos(an) * len * s, p[1] + Math.sin(an) * len]; _b5lijn(ctx, Ps([p, q]), B5.lucht, (0.03 - d * 0.008) * HH); tak(q, an - 0.5, len * 0.62, d + 1); tak(q, an + 0.55, len * 0.62, d + 1); };
    tak([s * 0.2, 1.98], 0.55, 0.22, 0); ctx.restore(); } });
  // lever (rechts in het lichaam = links in beeld, onder het middenrif)
  item(['lever'], A('spijs', 'lever'), L => { _b5vorm(ctx, Ps([[-0.64, 2.32], [-0.4, 2.24], [-0.12, 2.27], [0.08, 2.31], [0.2, 2.36], [0.06, 2.46], [-0.1, 2.56], [-0.34, 2.7], [-0.56, 2.73], [-0.66, 2.56]]), B5.lever, _b5mixHex(B5.lever, '#FFFFFF', 0.3), lw, L); });
  // alvleesklier achter de maag: oker (spijsvertering), met paarse eilandjes als het hormoonstelsel aan staat
  item(['alvleesklier'], Math.max(A('spijs', 'alvleesklier'), A('hormoon', 'alvleesklier')), L => {
    const pts = [[-0.14, 2.8], [-0.04, 2.76], [0.18, 2.73], [0.38, 2.67], [0.5, 2.65], [0.52, 2.71], [0.38, 2.76], [0.16, 2.83], [-0.04, 2.88], [-0.12, 2.92]];
    const kleur = st.spijs > 0.01 ? '#E3C27E' : _b5mixHex(C.paars, '#FFFFFF', 0.2); _b5vorm(ctx, Ps(pts), kleur, '#B89A5A', lw, L);
    if (st.hormoon > 0.01) { ctx.save(); ctx.globalAlpha *= st.hormoon; for (let k = 0; k < 6; k++) { const [x, y] = P(-0.04 + k * 0.09, 2.81 - k * 0.022); _b5stip(ctx, x, y, 0.017 * HH, C.paars, B5.klierR); } ctx.restore(); } });
  // maag: links boven in de buik (rechts in beeld), net onder de ribben, NIET bij de navel (navel ± 3,12)
  item(['maag'], A('spijs', 'maag'), L => { _b5vorm(ctx, Ps([[0.12, 2.4], [0.27, 2.33], [0.46, 2.36], [0.57, 2.49], [0.58, 2.69], [0.48, 2.84], [0.28, 2.9], [0.08, 2.86], [-0.05, 2.79], [-0.04, 2.72], [0.09, 2.74], [0.22, 2.71], [0.3, 2.62], [0.27, 2.5], [0.17, 2.47]]), B5.maag, _b5mixHex(B5.maag, '#FFFFFF', 0.35), lw, L);
    ctx.save(); ctx.globalAlpha *= 0.45; _b5lijn(ctx, _b5dicht(Ps([[0.22, 2.42], [0.38, 2.48], [0.46, 2.64]]), 6), '#A8823E', 1.4); ctx.restore(); });
  // dikke darm als lijst rond de dunne darm; dunne darm als rustige kronkelbuis rond de navel
  item(['dikkeDarm', 'darmen'], A('spijs', 'dikkeDarm', 'darmen'), L => { const D = _b5dicht(Ps([[-0.42, 3.72], [-0.48, 3.42], [-0.5, 3.08], [-0.45, 2.92], [-0.22, 3.0], [0.1, 3.05], [0.38, 2.96], [0.52, 2.86], [0.55, 3.1], [0.52, 3.5], [0.4, 3.78], [0.2, 3.74], [0.07, 3.84], [0.0, 3.98]]), 10);
    _b5lijn(ctx, D, L ? C.goud : _b5mixHex(B5.dik, '#FFFFFF', 0.25), 0.115 * HH + 3); _b5lijn(ctx, D, L ? _b5mix(B5.dik, C.goud, 0.35) : B5.dik, 0.115 * HH);
    ctx.save(); ctx.globalAlpha *= 0.45; ctx.strokeStyle = _b5mixHex(B5.dik, '#1A1008', 0.3); ctx.lineWidth = 1.3; for (let i = 6; i < D.length - 6; i += 9) { const p = D[i], q = D[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * 0.05 * HH, ny = dx / l * 0.05 * HH; ctx.beginPath(); ctx.moveTo(p[0] - nx, p[1] - ny); ctx.lineTo(p[0] + nx, p[1] + ny); ctx.stroke(); } ctx.restore(); });
  item(['dunneDarm', 'darmen'], A('spijs', 'dunneDarm', 'darmen'), L => { const pts = [[-0.04, 2.9], [-0.2, 2.98], [-0.16, 3.12]]; for (let r = 0; r < 4; r++) { const y = 3.16 + r * 0.13, dir = r % 2 ? -1 : 1; for (let k = 0; k <= 4; k++) pts.push([dir * (-0.3 + 0.6 * k / 4), y + Math.sin(k * 1.6) * 0.03]); } pts.push([-0.36, 3.66], [-0.42, 3.7]);
    const D = _b5dicht(Ps(pts), 8); _b5lijn(ctx, D, L ? C.goud : _b5mixHex(B5.dun, '#7A5A2A', 0.35), 0.07 * HH + 3); _b5lijn(ctx, D, L ? _b5mix(B5.dun, C.goud, 0.35) : B5.dun, 0.07 * HH); });
  // blaas onderin het bekken
  item(['blaas'], A('uitsch', 'blaas'), L => _b5vorm(ctx, Ps([[0, 3.74], [0.13, 3.77], [0.16, 3.88], [0.08, 3.97], [0, 3.98], [-0.08, 3.97], [-0.16, 3.88], [-0.13, 3.77]]), B5.blaas, B5.nierR, lw, L));
  // hart (± 12 cm, midden in de borst, iets naar links = rechts in beeld), klopt rustig
  item(['hart'], A('bloed', 'hart'), L => { const [ox, oy] = P(0.08, 2.1), k = 1 - 0.05 * klop; ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k); ctx.translate(-ox, -oy);
    _b5lijn(ctx, _b5dicht(Ps([[0.05, 1.92], [0.04, 1.76], [0.12, 1.68], [0.19, 1.78]]), 6), L ? C.goud : B5.rood, 0.06 * HH); _b5lijn(ctx, Ps([[-0.09, 1.72], [-0.09, 1.98]]), L ? C.goud : B5.donker, 0.065 * HH);
    const H = [[-0.13, 1.89], [0.04, 1.85], [0.2, 1.92], [0.33, 2.1], [0.33, 2.26], [0.28, 2.38], [0.12, 2.36], [-0.04, 2.28], [-0.15, 2.12], [-0.16, 1.98]];
    _b5vorm(ctx, Ps(H), B5.rood, B5.roodL, lw, L); ctx.save(); _b5pad(ctx, Ps(H)); ctx.clip(); ctx.globalAlpha *= 0.35; _b5lijn(ctx, _b5dicht(Ps([[0.03, 1.88], [0.08, 2.1], [0.2, 2.36]]), 6), '#5A1420', 1.6 * Math.max(1, HH / 80)); ctx.restore(); ctx.restore(); });
  // schildklier (hals, voor de luchtpijp)
  item(['schildklier'], A('hormoon', 'schildklier'), L => _b5vorm(ctx, Ps([[0, 1.2], [0.05, 1.13], [0.1, 1.15], [0.1, 1.29], [0.05, 1.32], [0, 1.26], [-0.05, 1.32], [-0.1, 1.29], [-0.1, 1.15], [-0.05, 1.13]]), C.paars, B5.klierR, lw, L));
  items.forEach(it => { if (it.alpha > 0.01 && !_b5isLicht(licht, ...it.namen)) { ctx.save(); ctx.globalAlpha *= it.alpha; it.f(false); ctx.restore(); } });
  items.forEach(it => { if (it.alpha > 0.01 && _b5isLicht(licht, ...it.namen)) { ctx.save(); ctx.globalAlpha *= it.alpha; it.f(true); ctx.restore(); } });

  // --- hoofd: haar, venstertje met hersenen (boven de wenkbrauwen), gezicht blijft heel ---
  _b5pad(ctx, Ps(sym([[0, -0.07], [0.24, -0.04], [0.4, 0.12], [0.43, 0.34], [0.39, 0.47], [0.36, 0.3], [0.3, 0.2], [0.16, 0.15], [0, 0.17]]))); ctx.fillStyle = haar; ctx.fill();
  const hz = A('zenuw', 'hersenen'), hh2 = A('hormoon', 'hypofyse');
  if (hoofd === 'kijkje' && Math.max(hz, hh2) > 0.01) {
    ctx.save(); ctx.globalAlpha *= Math.max(hz, hh2); const [wx, wy] = P(0, 0.245); ctx.beginPath(); ctx.ellipse(wx, wy, 0.35 * HH, 0.2 * HH, 0, 0, 6.283); ctx.fillStyle = B5.holte; ctx.fill(); ctx.strokeStyle = rgba('#8FA0B5', 0.35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    if (hz > 0.01 || hh2 > 0.01) { ctx.save(); ctx.globalAlpha *= Math.max(hz, 0.35 * hh2); const [bx, by] = P(0, 0.235); b5Hersenen(ctx, bx, by, 0.6 * HH, { licht: isL('hersenen', 'zenuw') }); ctx.restore(); }
    if (hh2 > 0.01) { ctx.save(); ctx.globalAlpha *= hh2; const [x, y] = P(0, 0.41); _b5stip(ctx, x, y, 0.028 * HH, isL('hypofyse', 'hormoon') ? C.goud : C.paars, B5.klierR); ctx.restore(); }
  }
  // gezicht (castboekstijl: eenvoudig, geen oogwit)
  for (const s of [-1, 1]) { const [bx, by] = P(s * 0.15, 0.455); ctx.strokeStyle = cast.wenkbrauw || haar; ctx.lineWidth = 0.028 * HH; ctx.beginPath(); ctx.moveTo(bx - s * 0.065 * HH, by + 0.01 * HH); ctx.quadraticCurveTo(bx, by - 0.022 * HH, bx + s * 0.065 * HH, by + 0.006 * HH); ctx.stroke();
    const [ex, ey] = P(s * 0.15, 0.53); _b5stip(ctx, ex, ey, 0.032 * HH, ink); }
  ctx.strokeStyle = huidS; ctx.lineWidth = 0.02 * HH; { const [n1x, n1y] = P(0.02, 0.6), [n2x, n2y] = P(0.04, 0.7); ctx.beginPath(); ctx.moveTo(n1x, n1y); ctx.quadraticCurveTo(n2x + 0.02 * HH, n2y - 0.03 * HH, n2x, n2y); ctx.lineTo(n2x - 0.06 * HH, n2y + 0.005 * HH); ctx.stroke(); }
  { const [mx, my] = P(0, 0.81); ctx.strokeStyle = _b5mixHex(huid, '#7A2E30', 0.55); ctx.lineWidth = 0.026 * HH; ctx.beginPath(); ctx.moveTo(mx - 0.09 * HH, my - 0.01 * HH); ctx.quadraticCurveTo(mx, my + 0.045 * HH, mx + 0.09 * HH, my - 0.01 * HH); ctx.stroke(); }
  ctx.restore();
  return ank;
}

// ---------- hartSchema ----------
function hartSchema(ctx, x, y, s = 1, o = {}) {
  const { a = 1, t = 0, licht = null, pijlen = 0 } = o;
  const pomp = o.pomp != null ? o.pomp : (o.klop ? Math.pow(Math.max(0, Math.sin(t * 6.283 / 0.85)), 3) : 0);
  const Q = (u, v) => [x + u * s, y + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const ank = { rechts: Q(-80, 50), links: Q(92, 50), tussenschot: Q(12, 70), aderR: Q(-250, -70), slagaderR: Q(-90, -260), aderL: Q(255, -70), slagaderL: Q(100, -260), top: Q(0, -300), onder: Q(30, 260) };
  if (a <= 0.01) return ank;
  const isL = (...n) => _b5isLicht(licht, ...n);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const kO = 1 - 0.06 * pomp; const knijp = (pts, c, k) => pts.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]);
  const OUT = knijp([[-165, -105], [-90, -148], [0, -138], [90, -148], [168, -108], [182, -10], [152, 90], [92, 180], [32, 248], [-28, 200], [-110, 122], [-172, 22]], [0, 40], kO);
  const CR = knijp([[-140, -92], [-28, -112], [-16, 0], [-10, 110], [-12, 170], [-48, 158], [-104, 98], [-146, 12]], [-75, 40], 1 - 0.22 * pomp);
  const CL = knijp([[30, -112], [138, -92], [146, 0], [124, 86], [82, 150], [44, 182], [30, 100], [22, 0]], [85, 40], 1 - 0.22 * pomp);
  const buis = (pts, bloed, lichtB, dik) => { const D = _b5dicht(Qs(pts), 10); _b5lijn(ctx, D, lichtB ? C.goud : B5.wandR, (dik + 14) * s); _b5lijn(ctx, D, B5.wand, (dik + 8) * s); _b5lijn(ctx, D, bloed, dik * s); return D; };
  // vaten: aders komen van opzij binnen, slagaders gaan naar boven weg
  const aR = [[-320, -70], [-230, -70], [-150, -70]], sR = [[-55, -100], [-58, -210], [-100, -285]], aL = [[325, -70], [235, -70], [155, -70]], sL = [[58, -100], [62, -215], [110, -285]];
  buis(aR, B5.donker, isL('aders'), 46); buis(sR, B5.donker, isL('slagaders'), 46); buis(aL, B5.rood, isL('aders'), 46); buis(sL, B5.rood, isL('slagaders'), 52);
  // hartwand (spier) en de twee holtes; tussenschot = de wand ertussen
  _b5vorm(ctx, Qs(OUT), B5.wand, B5.wandR, 2, false);
  if (isL('tussenschot')) { ctx.save(); ctx.strokeStyle = C.goud; ctx.lineWidth = 6; _b5lijn(ctx, _b5dicht(Qs([[6, -120], [8, 0], [18, 120], [24, 220]]), 8), C.goud, 26 * s); ctx.restore(); }
  _b5vorm(ctx, Qs(CR), B5.donker, isL('rechts') ? C.goud : B5.donkerL, isL('rechts') ? 4 : 1.5, false);
  _b5vorm(ctx, Qs(CL), B5.rood, isL('links') ? C.goud : B5.roodL, isL('links') ? 4 : 1.5, false);
  // openingen: het bloed loopt van het vat door de wand de holte in (zelfde kleur, ronde kop valt weg in de holte)
  _b5lijn(ctx, Qs([[-170, -70], [-120, -60], [-95, -30]]), B5.donker, 40 * s); _b5lijn(ctx, Qs([[-55, -175], [-60, -60], [-70, -20]]), B5.donker, 40 * s);
  _b5lijn(ctx, Qs([[172, -70], [125, -60], [100, -30]]), B5.rood, 40 * s); _b5lijn(ctx, Qs([[58, -175], [64, -60], [74, -20]]), B5.rood, 44 * s);
  // stroompijlen (lichtere tint van het eigen bloed), lopen rustig mee
  if (pijlen > 0.01) { ctx.save(); ctx.globalAlpha *= pijlen; const ph = (t * 0.35) % 1;
    for (const [pts, col] of [[[[-300, -70], [-150, -66], [-95, 20], [-70, 70], [-52, -20], [-57, -170], [-90, -275]], B5.donkerL], [[[300, -70], [150, -66], [95, 20], [80, 80], [60, -20], [60, -170], [100, -275]], B5.roodL]]) {
      const D = _b5dicht(Qs(pts), 12), L = _b5len(D); for (let k = 0; k < 3; k++) { const u0 = (ph + k / 3) % 1; if (u0 > 0.86) continue; _b5pijlPad(ctx, D, L, u0, u0 + 0.12, col, 4.5 * Math.max(0.6, s), 15 * Math.max(0.6, s)); } }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- longenSchema ----------
function longenSchema(ctx, cx, cy, s = 1, o = {}) {
  const { a = 1, t = 0, inadem = 0, lucht = 0, licht = null } = o;
  const Q = (u, v) => [cx + u * s, cy + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const zak = 45 * inadem, k = 1 + 0.07 * inadem;
  const ank = { luchtpijp: Q(0, -230), luchtwegen: Q(-60, -70), longR: Q(-175, 20), longL: Q(180, 20), middenrif: Q(0, 190 + zak * 1.2), blaasjes: Q(-230, 120) };
  if (a <= 0.01) return ank;
  const isL = (...n) => _b5isLicht(licht, ...n);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // middenrif: koepelvormige spierplaat direct onder de longen; zakt en wordt platter bij inademen (de longen gaan mee naar beneden)
  const dome = u => 250 + zak * 0.3 - (95 - zak * 1.4) * (1 - (u / 300) * (u / 300)); // y van de bovenkant van het middenrif op x = u
  const mr = []; for (let i = 0; i <= 24; i++) { const u = (i / 24 * 2 - 1) * 300; mr.push(Q(u, dome(u) + 10)); }
  _b5lijn(ctx, mr, isL('middenrif') ? C.goud : B5.spierR, 26 * s); _b5lijn(ctx, mr, B5.spier, 18 * s);
  // longen: de onderkant volgt de koepel van het middenrif
  for (const sg of [-1, 1]) { const R = [[40, -190], [110, -160], [170, -80], [200, 40]].map(p => [120 + (p[0] - 120) * k, -20 + (p[1] + 20) * (1 + 0.06 * inadem) + zak * 0.25]);
    R.push([120 + 88 * k, dome(208) - 40]); for (const bx of [200, 165, 130, 98]) R.push([bx, dome(bx) - 8]); R.push([72, dome(72) - 40]);
    R.push([sg > 0 ? 60 : 40, 90], [sg > 0 ? 70 : 45, 0], [45, -100].map((v, i) => i ? -20 + (v + 20) * (1 + 0.06 * inadem) + zak * 0.25 : v));
    const pts = R.map(p => [sg * p[0], p[1]]);
    _b5vorm(ctx, Qs(pts), B5.long, B5.longR, 2, isL('longen'));
    ctx.save(); _b5pad(ctx, Qs(pts)); ctx.clip(); ctx.globalAlpha *= 0.6; // luchtwegen vertakken zich
    const tak = (p, an, len, d) => { if (d > 3) return; const q = [p[0] + Math.cos(an) * len * sg, p[1] + Math.sin(an) * len]; _b5lijn(ctx, Qs([p, q]), isL('luchtwegen') ? C.goud : B5.lucht, (10 - d * 2.2) * s); tak(q, an - 0.55, len * 0.66, d + 1); tak(q, an + 0.5, len * 0.66, d + 1); };
    tak([sg * 45, -60], 0.45, 80, 0); ctx.restore(); }
  // luchtpijp met kraakbeenringen en twee hoofdtakken
  const c = isL('luchtpijp') ? C.goud : B5.lucht; _b5lijn(ctx, Qs([[0, -300], [0, -90]]), c, 34 * s, 'butt');
  ctx.strokeStyle = rgba(C.bgSchema, 0.5); ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { const [x1, y1] = Q(-17, -285 + i * 22), [x2] = Q(17, 0); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y1); ctx.stroke(); }
  for (const sg of [-1, 1]) _b5lijn(ctx, _b5dicht(Qs([[0, -95], [sg * 30, -75], [sg * 50, -55]]), 6), isL('luchtwegen', 'luchtpijp') ? C.goud : B5.lucht, 22 * s);
  // lucht (teal stipjes) stroomt mee in bij inademen, uit bij uitademen
  if (lucht > 0.01) { ctx.save(); ctx.globalAlpha *= lucht; const D = _b5dicht(Qs([[0, -330], [0, -90], [-40, -60], [-110, 0], [-170, 70]]), 10), D2 = _b5dicht(Qs([[0, -330], [0, -90], [40, -60], [110, 0], [170, 70]]), 10), L1 = _b5len(D), L2 = _b5len(D2);
    for (let i = 0; i < 8; i++) { const ph = ((t * 0.25 + i / 8) % 1); const u = inadem >= 0.5 ? ph : 1 - ph; const [px, py] = _b5op(i % 2 ? D : D2, i % 2 ? L1 : L2, u); _b5stip(ctx, px, py, 6 * Math.max(0.6, s), C.teal, lighten(C.teal, 0.4)); } ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- longblaasje (Micro) ----------
function longblaasje(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, zoom = 'trosje', gassen = 1, achtergrond = true } = o;
  const Q = (u, v) => [cx + u * r, cy + v * r];
  const ank = { blaasje: Q(0, 0.05), haarvat: Q(0.15, 0.5), inkomend: Q(-0.75, 0.62), uitgaand: Q(0.75, 0.62), luchtweg: Q(0, -0.7) };
  if (zoom === 'wand') Object.assign(ank, { blaasje: Q(0, -0.35), haarvat: Q(0, 0.32), inkomend: Q(-0.8, 0.3), uitgaand: Q(0.8, 0.3), luchtweg: Q(0, -0.75) });
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.clip();
  if (achtergrond) { ctx.fillStyle = C.bgMicro; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  const lucht = rgba(C.teal, 0.16), wandK = '#9CCBE3';
  if (zoom === 'wand') {
    // één longblaasje van dichtbij: boven de lucht in het blaasje, een dunne gebogen wand, eronder één haarvat (± 8 µm) waar
    // de rode bloedcellen (7–8 µm) één voor één doorheen gaan en vervormen
    const R0 = r * 2.2, oc = [cx, cy - R0 + r * 0.1]; // grote cirkel: stukje blaaswand
    ctx.beginPath(); ctx.arc(oc[0], oc[1], R0, 0, 6.283); ctx.fillStyle = lucht; ctx.fill(); ctx.strokeStyle = wandK; ctx.lineWidth = Math.max(2, r * 0.012); ctx.stroke();
    const pad = []; for (let i = 0; i <= 40; i++) { const an = Math.PI / 2 + (i / 40 - 0.5) * 1.1; pad.push([oc[0] + Math.cos(an) * (R0 + r * 0.14), oc[1] + Math.sin(an) * (R0 + r * 0.14)]); }
    const D = pad.slice().reverse(), L = _b5len(D), bw = r * 0.2;
    _b5lijn(ctx, D, '#D9A6A0', bw + 6); _b5lijn(ctx, D, '#3A1A24', bw);
    for (let i = 0; i < 6; i++) { const u = ((t * 0.07 + i / 6) % 1); const [px, py, an] = _b5op(D, L, u); const kleur = _b5mix(B5.donker, B5.rood, clamp((u - 0.25) / 0.5, 0, 1));
      ctx.save(); ctx.translate(px, py); ctx.rotate(an); ctx.beginPath(); const w = bw * 0.46; ctx.moveTo(-w * 0.9, -w * 0.85); ctx.quadraticCurveTo(w * 1.3, 0, -w * 0.9, w * 0.85); ctx.quadraticCurveTo(-w * 0.2, 0, -w * 0.9, -w * 0.85); ctx.fillStyle = kleur; ctx.fill(); ctx.strokeStyle = _b5mix(B5.rood, '#FFFFFF', 0.3); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
    if (gassen > 0.01) { ctx.save(); ctx.globalAlpha *= gassen;
      for (let i = 0; i < 9; i++) { const ph = (t * 0.22 + hash(i * 5 + 1)) % 1, u = 0.25 + 0.5 * hash(i * 5 + 2); const [qx, qy] = _b5op(D, L, u); const bx = qx + (hash(i * 5 + 3) - 0.5) * r * 0.2, by = qy - r * (0.35 + 0.3 * hash(i * 5 + 4));
        const zx = lerp(bx, qx, ease(ph)), zy = lerp(by, qy, ease(ph)); ctx.globalAlpha = a * gassen * (ph < 0.85 ? 1 : (1 - ph) / 0.15); _b5stip(ctx, zx, zy, r * 0.022, C.teal, lighten(C.teal, 0.4));
        const ph2 = (t * 0.2 + hash(i * 7 + 9)) % 1; const zx2 = lerp(qx + r * 0.05, bx - r * 0.06, ease(ph2)), zy2 = lerp(qy, by, ease(ph2)); ctx.globalAlpha = a * gassen * (ph2 < 0.85 ? 1 : (1 - ph2) / 0.15); _b5stip(ctx, zx2, zy2, r * 0.02, B5.co2, lighten(B5.co2, 0.4)); }
      ctx.restore(); }
    ctx.restore(); return ank;
  }
  // trosje: luchtwegtakje van boven, 7 blaasjes als druiventros, een haarvat kronkelt eroverheen
  const AL = [[0, -0.05, 0.22], [-0.33, -0.08, 0.2], [0.33, -0.1, 0.2], [-0.2, 0.28, 0.21], [0.2, 0.26, 0.22], [-0.5, 0.22, 0.17], [0.5, 0.18, 0.17]];
  _b5lijn(ctx, _b5dicht([Q(0, -1.1), Q(0.02, -0.6), Q(0, -0.3)], 8), '#5D8FAA', r * 0.13); _b5lijn(ctx, _b5dicht([Q(0, -1.1), Q(0.02, -0.6), Q(0, -0.3)], 8), lucht, r * 0.09);
  for (const [u, v, rr] of AL) { const [px, py] = Q(u, v); const ad = 1 + 0.03 * Math.sin(t * 6.283 / 4); ctx.beginPath(); ctx.arc(px, py, rr * r * ad, 0, 6.283); ctx.fillStyle = '#1F3546'; ctx.fill(); ctx.fillStyle = lucht; ctx.fill(); ctx.strokeStyle = wandK; ctx.lineWidth = Math.max(1.5, r * 0.008); ctx.stroke(); }
  const HV = _b5dicht([Q(-1.05, 0.62), Q(-0.68, 0.5), Q(-0.52, 0.06), Q(-0.18, -0.24), Q(0.12, 0.12), Q(0.42, -0.02), Q(0.62, 0.42), Q(1.05, 0.62)], 14), HL = _b5len(HV), bw = r * 0.06;
  _b5lijn(ctx, HV, '#D9A6A0', bw + 5); _b5lijn(ctx, HV, '#3A1A24', bw);
  for (let i = 0; i < 12; i++) { const u = ((t * 0.05 + i / 12) % 1); const [px, py, an] = _b5op(HV, HL, u); const kleur = _b5mix(B5.donker, B5.rood, clamp((u - 0.3) / 0.4, 0, 1));
    _b5rbc(ctx, px, py, bw * 0.55, an + Math.PI / 2, 0.35, kleur); }
  if (gassen > 0.01) { ctx.save();
    for (let i = 0; i < 12; i++) { const al = AL[i % 5]; const [bx0, by0] = Q(al[0], al[1]); const uc = clamp(0.3 + 0.4 * hash(i * 3 + 7), 0, 1); const [qx, qy] = _b5op(HV, HL, uc);
      const bx = bx0 + (hash(i * 3 + 1) - 0.5) * al[2] * r * 0.8, by = by0 + (hash(i * 3 + 2) - 0.5) * al[2] * r * 0.8;
      const ph = (t * 0.2 + hash(i * 3 + 5)) % 1; ctx.globalAlpha = a * gassen * (ph < 0.8 ? 1 : (1 - ph) / 0.2); _b5stip(ctx, lerp(bx, qx, ease(ph)), lerp(by, qy, ease(ph)), r * 0.018, C.teal, lighten(C.teal, 0.4));
      const ph2 = (t * 0.18 + hash(i * 3 + 11)) % 1; ctx.globalAlpha = a * gassen * (ph2 < 0.8 ? 1 : (1 - ph2) / 0.2); _b5stip(ctx, lerp(qx, bx + r * 0.04, ease(ph2)), lerp(qy, by + r * 0.03, ease(ph2)), r * 0.016, B5.co2, lighten(B5.co2, 0.4)); }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- rodeBloedcellen ----------
function rodeBloedcellen(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, n = 9, zuurstof = 1, voeding = 0, afval = 0, plasma = true } = o;
  const ank = { cel: [cx - r * 0.05, cy - r * 0.05], plasma: [cx + r * 0.62, cy + r * 0.55] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  if (plasma) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.fillStyle = rgba(B5.plasma, 0.16); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.clip();
  const kleur = _b5mix(B5.donker, B5.rood, zuurstof), rc = r * 0.17;
  for (let i = 0; i < n; i++) { const an = i * 2.39996 + 0.4, d = Math.sqrt((i + 0.5) / n) * r * 0.74; const w = wander(i + 300, t, rc * 0.25, 0.25);
    const kant = hash(i * 13 + 2) > 0.8 ? 0.85 : hash(i * 13 + 3) * 0.45;
    _b5rbc(ctx, cx + Math.cos(an) * d + w.x, cy + Math.sin(an) * d + w.y, rc, hash(i * 13 + 1) * 3 + Math.sin(t * 0.3 + i) * 0.1, kant, kleur); }
  const stipjes = (m, col, rr, seed, vorm) => { for (let i = 0; i < m; i++) { const an = hash(i * 7 + seed) * 6.283, d = Math.sqrt(hash(i * 7 + seed + 1)) * r * 0.9; const w = wander(i + seed, t, r * 0.05, 0.4);
    const px = cx + Math.cos(an) * d + w.x, py = cy + Math.sin(an) * d + w.y; if (vorm) _b5zeshoek(ctx, px, py, rr, col, lighten(col, 0.35)); else _b5stip(ctx, px, py, rr, col, lighten(col, 0.4)); } };
  if (voeding > 0.01) { ctx.save(); ctx.globalAlpha *= voeding; stipjes(10, C.oker, r * 0.03, 500, false); ctx.restore(); }
  if (afval > 0.01) { ctx.save(); ctx.globalAlpha *= afval; stipjes(8, B5.co2, r * 0.026, 700, false); ctx.restore(); }
  ctx.restore();
  ctx.restore();
  return ank;
}

// ---------- bloedbaan (dubbele bloedsomloop) ----------
function bloedbaan(ctx, x, y, w, h, o = {}) {
  const { a = 1, t = 0, licht = null, dimRest = 1, pijlen = 1, stroom = 1, snel = 1 } = o;
  const s = Math.min(w / 1000, h / 1000), ox = x + (w - 1000 * s) / 2, oy = y + (h - 1000 * s) / 2;
  const Q = (u, v) => [ox + u * s, oy + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const isL = (...n) => _b5isLicht(licht, ...n);
  const ank = { long: Q(380, 170), lichaam: Q(500, 870), hart: Q(500, 520), rechts: Q(462, 520), links: Q(540, 520), longslagader: Q(258, 380), longader: Q(742, 380),
    aorta: Q(758, 700), holleAder: Q(242, 700), haarvatLong: Q(500, 270), haarvatLichaam: Q(500, 850) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const dimA = (...n) => (!licht || isL(...n)) ? 1 : dimRest;
  // routes (ontwerpmaat 1000 × 1000): rechterhelft (in beeld links) → longen → linkerhelft → lichaam → terug
  const R = {
    longslagader: [[462, 450], [420, 400], [300, 395], [262, 330], [300, 268]],
    haarvatLong: [[300, 268], [360, 300], [420, 240], [500, 290], [580, 240], [640, 300], [700, 268]],
    longader: [[700, 268], [738, 330], [700, 395], [580, 400], [538, 450]],
    aorta: [[538, 590], [580, 640], [720, 645], [760, 730], [710, 830]],
    haarvatLichaam: [[710, 830], [640, 880], [570, 820], [500, 885], [430, 820], [360, 880], [290, 830]],
    holleAder: [[290, 830], [240, 730], [280, 645], [420, 640], [462, 590]] };
  const D = {}, L = {}; for (const k in R) { D[k] = _b5dicht(Qs(R[k]), 12); L[k] = _b5len(D[k]); }
  const kl = { longslagader: B5.donker, longader: B5.rood, aorta: B5.rood, holleAder: B5.donker };
  const slag = { longslagader: 1, aorta: 1 };
  // longen (boven) en lichaam (onder): achtergrondvlakken
  ctx.save(); ctx.globalAlpha *= dimA('long', 'haarvat', 'haarvatLong');
  for (const sg of [-1, 1]) { const P = [[40, -120], [120, -95], [190, -20], [215, 80], [200, 155], [120, 165], [60, 140], [38, 60]].map(p => Q(500 + sg * p[0], 200 + p[1] * 0.95));
    _b5vorm(ctx, P, B5.long, B5.longR, 2, isL('long')); }
  _b5lijn(ctx, Qs([[500, 40], [500, 128]]), B5.lucht, 24 * s, 'butt'); for (const sg of [-1, 1]) _b5lijn(ctx, _b5dicht(Qs([[500, 125], [500 + sg * 22, 143], [500 + sg * 45, 161]]), 6), B5.lucht, 16 * s);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= dimA('lichaam', 'haarvat', 'haarvatLichaam');
  roundRect(ctx, ...Q(230, 770), 540 * s, 175 * s, 40 * s); ctx.fillStyle = isL('lichaam') ? _b5mix('#3A3048', C.goud, 0.25) : '#3A3048'; ctx.fill(); ctx.strokeStyle = isL('lichaam') ? C.goud : '#6E6080'; ctx.lineWidth = isL('lichaam') ? 4 : 2; ctx.stroke();
  ctx.save(); roundRect(ctx, ...Q(230, 770), 540 * s, 175 * s, 40 * s); ctx.clip(); // weefselcellen (rond, tegen elkaar, wisselende maat)
  for (let i = 0; i < 26; i++) { const px = 255 + (i % 13) * 40 + (Math.floor(i / 13) % 2) * 20 + (hash(i * 3) - 0.5) * 10, py = 795 + Math.floor(i / 13) * 120 + (hash(i * 3 + 1) - 0.5) * 12; const rr = 15 + 5 * hash(i * 3 + 2);
    ctx.beginPath(); ctx.ellipse(...Q(px, py), rr * s, rr * 0.85 * s, hash(i) * 3, 0, 6.283); ctx.fillStyle = '#4A3E5A'; ctx.fill(); ctx.strokeStyle = '#6E6080'; ctx.lineWidth = 1; ctx.stroke(); _b5stip(ctx, ...Q(px + 3, py), 4.5 * s, '#5E4E70'); }
  ctx.restore(); ctx.restore();
  // buizen: slagader dikke wand, ader dunne wand, haarvat dun; haarvat kleurt van donkerrood naar rood (long) of omgekeerd (lichaam)
  const tw = 30 * s;
  for (const k of ['longslagader', 'longader', 'aorta', 'holleAder']) { const L1 = isL(k, slag[k] ? 'slagader' : 'ader'); ctx.save(); ctx.globalAlpha *= dimA(k, slag[k] ? 'slagader' : 'ader');
    _b5lijn(ctx, D[k], L1 ? C.goud : B5.wandR, tw + (slag[k] ? 18 : 8) * s); _b5lijn(ctx, D[k], B5.wand, tw + (slag[k] ? 13 : 4) * s); _b5lijn(ctx, D[k], kl[k], tw); ctx.restore(); }
  for (const [k, van, naar] of [['haarvatLong', B5.donker, B5.rood], ['haarvatLichaam', B5.rood, B5.donker]]) { const L1 = isL(k, 'haarvat'); ctx.save(); ctx.globalAlpha *= dimA(k, 'haarvat', k === 'haarvatLong' ? 'long' : 'lichaam');
    _b5lijn(ctx, D[k], L1 ? C.goud : B5.wandR, 14 * s + (L1 ? 5 : 2)); const n = D[k].length; for (let i = 1; i < n; i++) _b5lijn(ctx, [D[k][i - 1], D[k][i]], _b5mix(van, naar, clamp((i / n - 0.2) / 0.6, 0, 1)), 14 * s, 'butt'); ctx.restore(); }
  // het hart in het midden: twee helften met tussenschot
  ctx.save(); ctx.globalAlpha *= dimA('hart', 'rechts', 'links');
  const HO = Qs([[420, 445], [470, 430], [500, 440], [530, 430], [580, 445], [600, 510], [570, 580], [530, 615], [500, 625], [470, 615], [430, 580], [400, 510]]);
  _b5vorm(ctx, HO, B5.wand, B5.wandR, 2, isL('hart'));
  _b5vorm(ctx, Qs([[428, 455], [490, 448], [492, 520], [488, 605], [445, 575], [415, 510]]), B5.donker, isL('rechts') ? C.goud : B5.donkerL, isL('rechts') ? 4 : 1.2, false);
  _b5vorm(ctx, Qs([[510, 448], [572, 455], [588, 512], [560, 572], [514, 605], [508, 520]]), B5.rood, isL('links') ? C.goud : B5.roodL, isL('links') ? 4 : 1.2, false);
  ctx.restore();
  // stromende rode bloedcellen; ze krijgen de kleur van waar ze zijn
  if (stroom > 0.01) { ctx.save(); ctx.globalAlpha *= stroom; const volg = ['longslagader', 'haarvatLong', 'longader', 'aorta', 'haarvatLichaam', 'holleAder'];
    const lens = volg.map(k => L[k][L[k].length - 1]), tot = lens.reduce((p, q) => p + q, 0);
    for (let i = 0; i < 30; i++) { let d = ((t * 90 * s * snel + i / 30 * tot) % tot + tot) % tot; let j = 0; while (d > lens[j]) { d -= lens[j]; j++; } const k = volg[j], u = d / lens[j];
      const [px, py, an] = _b5op(D[k], L[k], u); let col = kl[k]; if (k === 'haarvatLong') col = _b5mix(B5.donker, B5.rood, clamp((u - 0.2) / 0.6, 0, 1)); if (k === 'haarvatLichaam') col = _b5mix(B5.rood, B5.donker, clamp((u - 0.2) / 0.6, 0, 1));
      const haar = k.startsWith('haarvat'); const ga = (!licht || isL(k, slag[k] ? 'slagader' : (haar ? 'haarvat' : 'ader'))) ? 1 : dimRest; ctx.save(); ctx.globalAlpha *= ga;
      _b5rbc(ctx, px, py, (haar ? 6.5 : 9.5) * s, an + Math.PI / 2, haar ? 0.85 : 0.3 + 0.3 * Math.sin(t + i), col); ctx.restore(); }
    ctx.restore(); }
  // richtingspijltjes naast de buizen
  if (pijlen > 0.01) { ctx.save(); ctx.globalAlpha *= pijlen * 0.9;
    for (const k of ['longslagader', 'longader', 'aorta', 'holleAder']) { const [px, py, an] = _b5op(D[k], L[k], 0.55); const nx = -Math.sin(an), ny = Math.cos(an), off = (k === 'longslagader' || k === 'holleAder' ? 1 : -1) * 38 * s;
      const pa = [px + nx * off - Math.cos(an) * 16 * s, py + ny * off - Math.sin(an) * 16 * s], pb = [px + nx * off + Math.cos(an) * 16 * s, py + ny * off + Math.sin(an) * 16 * s];
      _b5lijn(ctx, [pa, pb], C.line, 3); _b5kop(ctx, pb[0], pb[1], an, 12 * Math.max(0.7, s), C.line, 3); }
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- zenuwbaan (reflexboog) ----------
function zenuwbaan(ctx, o = {}) {
  const { a = 1, t = 0, x = 160, y = 90, s = 1, impuls = -1, hersen = 0, trek = 0, prikkel = 'heet', licht = null, wie = 'noor' } = o;
  const Q = (u, v) => [x + u * s, y + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const isL = (...n) => _b5isLicht(licht, ...n);
  const huid = ((typeof CAST !== 'undefined' && CAST[wie]) || { huid: '#D9A982' }).huid, huidS = _b5mixHex(huid, '#3A2418', 0.18);
  // arm van opzij: bovenarm vast (schouder rechts), onderarm + hand draaien om de elleboog omhoog bij o.trek
  const sch = [800, 330], ell = [450, 360], th = 0.62 * ease(trek);
  const rot = p => { const dx = p[0] - ell[0], dy = p[1] - ell[1]; return [ell[0] + dx * Math.cos(th) - dy * Math.sin(th), ell[1] + dx * Math.sin(th) + dy * Math.cos(th)]; };
  const pols = rot([250, 486]), top = rot([82, 520]);
  const RM = 1120, KR = 430; // ruggenmerg: x, en hoogte waar de zenuwen binnenkomen
  const ank = { zintuig: Q(...rot([100, 512])), hand: Q(...rot([170, 505])), zenuwIn: Q(640, 300), ruggenmerg: Q(RM, 600), zenuwUit: Q(980, 470), spier: Q(610, 318),
    hersenen: Q(RM, 95), plaat: Q(150, 560) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // hete plaat met rustige warmtegolfjes (verdwijnen niet: de plaat blijft heet)
  if (prikkel === 'heet') { roundRect(ctx, ...Q(20, 536), 280 * s, 34 * s, 8 * s); ctx.fillStyle = '#3A4256'; ctx.fill(); roundRect(ctx, ...Q(40, 528), 240 * s, 12 * s, 5 * s); ctx.fillStyle = C.koraal; ctx.fill();
    ctx.save(); ctx.globalAlpha *= 0.55 * ease(trek); for (let k = 0; k < 3; k++) { const bx = 120 + k * 45, ph = t * 1.5 + k; const pts = []; for (let q = 0; q <= 8; q++) pts.push([bx + Math.sin(q * 0.9 + ph) * 6, 518 - q * 9]); _b5lijn(ctx, Qs(pts), C.koraal, 3 * s); } ctx.restore(); }
  // ruggenmerg als band met wervels erachter, loopt omhoog naar de hersenen
  for (let i = 0; i < 6; i++) { const wy = 230 + i * 95; roundRect(ctx, ...Q(RM - 62, wy), 124 * s, 80 * s, 18 * s); ctx.fillStyle = rgba(B5.bot, 0.16); ctx.fill(); ctx.strokeStyle = rgba(B5.bot, 0.38); ctx.lineWidth = 1.5; ctx.stroke(); }
  const rmL = isL('ruggenmerg'); _b5lijn(ctx, Qs([[RM, 160], [RM, 790]]), rmL ? C.goud : B5.zenuw, 46 * s); _b5lijn(ctx, Qs([[RM, 165], [RM, 790]]), rmL ? _b5mix(B5.zenuw, C.goud, 0.4) : '#CFC7B6', 18 * s);
  // hersenen (zijaanzicht, rustig) met kleine hersenen en hersenstam
  { const hL = isL('hersenen') || hersen >= 0.99;
    ctx.beginPath(); ctx.ellipse(...Q(RM + 75, 150), 62 * s, 34 * s, -0.15, 0, 6.283); ctx.fillStyle = hL ? _b5mix(B5.brein, C.goud, 0.35) : B5.brein; ctx.fill(); ctx.strokeStyle = hL ? C.goud : B5.breinS; ctx.lineWidth = 2; ctx.stroke();
    const B = Qs([[RM - 170, 90], [RM - 120, 25], [RM - 20, 0], [RM + 100, 12], [RM + 165, 70], [RM + 150, 125], [RM + 60, 140], [RM - 10, 150], [RM - 90, 150], [RM - 160, 135]]);
    _b5vorm(ctx, B, B5.brein, B5.breinS, 2, hL); ctx.save(); _b5pad(ctx, B); ctx.clip(); ctx.globalAlpha *= 0.55; for (let i = 0; i < 5; i++) { const pts = []; for (let q = 0; q <= 8; q++) { const u = q / 8; pts.push([RM - 160 + u * 310, 30 + i * 24 + Math.sin(u * 10 + i * 2) * 7]); } _b5lijn(ctx, _b5dicht(Qs(pts), 4), B5.breinS, 2); } ctx.restore(); }
  // arm: bovenarm, onderarm en een hand die plat op de plaat ligt (vingers naar links)
  const huidLijn = (pts, w) => { const D = _b5dicht(Qs(pts), 8); _b5lijn(ctx, D, huidS, (w + 5) * s); _b5lijn(ctx, D, huid, w * s); };
  huidLijn([sch, [620, 345], ell], 100);
  huidLijn([ell, rot([350, 420]), pols], 76);
  { // hand: handpalm + vier vingers + duim, plat (van opzij)
    const D1 = _b5dicht(Qs([pols, rot([190, 508]), rot([130, 516]), top]), 6); _b5lijn(ctx, D1, huidS, 41 * s); _b5lijn(ctx, D1, huid, 36 * s);
    const du = _b5dicht(Qs([rot([225, 480]), rot([180, 478]), rot([152, 488])]), 6); _b5lijn(ctx, du, huidS, 19 * s); _b5lijn(ctx, du, huid, 15 * s);
    ctx.save(); ctx.globalAlpha *= 0.5; for (const f of [[176, 503], [146, 508], [116, 512]]) { const [p1, p2] = [rot(f), rot([f[0] - 4, f[1] + 12])]; _b5lijn(ctx, Qs([p1, p2]), huidS, 1.6); } ctx.restore(); }
  // biceps (spier aan de voorkant van de bovenarm), wordt dikker en korter als hij samentrekt
  const bulk = Math.max(impuls >= 0.98 ? 1 : 0, ease(trek)); const sp = isL('spier');
  { const rx = 135 - 18 * bulk, ry = 26 + 12 * bulk; ctx.save(); ctx.translate(...Q(615 + 8 * bulk, 320 - 4 * bulk)); ctx.rotate(-0.05); ctx.beginPath(); ctx.ellipse(0, 0, rx * s, ry * s, 0, 0, 6.283);
    ctx.fillStyle = sp ? _b5mix(B5.spier, C.goud, 0.35) : B5.spier; ctx.fill(); ctx.strokeStyle = sp ? C.goud : B5.spierR; ctx.lineWidth = sp ? 4 : 2; ctx.stroke();
    ctx.restore(); _b5lijn(ctx, Qs([[615 + 8 * bulk - rx + 6, 322 - 4 * bulk], [ell[0] - 18, ell[1] + 4]]), sp ? C.goud : B5.spierR, 5 * s); } // pees naar de onderarm
  // zenuwen (ivoor met donkere rand): gevoelszenuw vingertop → ruggenmerg, bewegingszenuw ruggenmerg → biceps
  const zIn = _b5dicht(Qs([rot([96, 514]), rot([160, 502]), pols, rot([350, 410]), [ell[0] + 10, ell[1] + 22], [640, 360], [800, 352], [950, 380], [RM - 24, KR]]), 8);
  const zUit = _b5dicht(Qs([[RM - 24, KR + 26], [950, 420], [800, 395], [720, 360], [660, 335]]), 8);
  const zH = _b5dicht(Qs([[RM, KR], [RM, 300], [RM, 150]]), 8);
  const Lin = _b5len(zIn), Luit = _b5len(zUit), LH = _b5len(zH);
  for (const [D, n] of [[zIn, 'zenuwIn'], [zUit, 'zenuwUit']]) { _b5lijn(ctx, D, rgba(B5.holte, 0.6), 9 * s); _b5lijn(ctx, D, isL(n) ? C.goud : B5.zenuw, 5 * s); }
  // zintuig: vertakte zenuwuiteinden in de huid van de vingertop
  { const zk = isL('zintuig') ? C.goud : B5.zenuw; const [zx, zy] = Q(...rot([96, 514])); for (let k = -1; k <= 1; k++) { const an = Math.PI + 0.35 * k + th; _b5lijn(ctx, [[zx, zy], [zx + Math.cos(an) * 16 * s, zy + Math.sin(an) * 16 * s]], rgba(B5.holte, 0.6), 6 * s); _b5lijn(ctx, [[zx, zy], [zx + Math.cos(an) * 16 * s, zy + Math.sin(an) * 16 * s]], zk, 3 * s); _b5stip(ctx, zx + Math.cos(an) * 17 * s, zy + Math.sin(an) * 17 * s, 3.5 * s, zk); } }
  // impuls: goud flitsje (vlak, geen gloed) met een kort staartje
  const flits = (D, L, u) => { const u0 = clamp(u - 0.07, 0, 1); const pts = []; for (let q = 0; q <= 10; q++) pts.push(_b5op(D, L, lerp(u0, u, q / 10))); ctx.save(); ctx.globalAlpha *= 0.5; _b5lijn(ctx, pts, C.goud, 12 * s); ctx.restore(); const [px, py] = _b5op(D, L, u); _b5stip(ctx, px, py, 12 * s, C.goud, '#F6E3A8'); };
  if (impuls >= 0 && impuls < 0.5) flits(zIn, Lin, impuls / 0.5);
  if (impuls >= 0.5 && impuls <= 1) flits(zUit, Luit, (impuls - 0.5) / 0.5);
  if (hersen > 0 && hersen < 0.99) flits(zH, LH, hersen);
  ctx.restore();
  return ank;
}

// ---------- zenuwcel ----------
function zenuwcel(ctx, x, y, s = 1, o = {}) {
  const { a = 1, t = 0, impuls = -1, licht = null, rot = 0, seed = 3 } = o; const Lx = (o.L || 760) * s;
  const col = '#C9D2E0', colR = '#E6ECF4';
  const R = p => [x + p[0] * Math.cos(rot) - p[1] * Math.sin(rot), y + p[0] * Math.sin(rot) + p[1] * Math.cos(rot)];
  const ax = []; for (let i = 0; i <= 30; i++) { const u = i / 30; ax.push(R([40 * s + u * (Lx - 40 * s), Math.sin(u * Math.PI * 1.4 + seed) * 10 * s * Math.sin(u * Math.PI)])); }
  const AD = _b5dicht(ax, 4), AL = _b5len(AD), eind = AD[AD.length - 1];
  const ank = { cellichaam: R([0, 0]), kern: R([-4 * s, 0]), uitloper: _b5op(AD, AL, 0.55).slice(0, 2), eind, korteUitlopers: R([-110 * s, -60 * s]) };
  if (a <= 0.01) return ank;
  const isL = (...n) => _b5isLicht(licht, ...n);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const ck = isL('cellichaam') ? C.goud : col, uk = isL('uitloper') ? C.goud : col;
  // korte, vertakte uitlopers (worden dunner bij elke vertakking)
  const tak = (p, an, len, w, d, sd) => { if (d > 2) return; const b = (hash(sd * 13 + d) - 0.5) * 0.5; const q = [p[0] + Math.cos(an + b) * len, p[1] + Math.sin(an + b) * len]; const m = [p[0] + Math.cos(an + b * 2) * len * 0.5, p[1] + Math.sin(an + b * 2) * len * 0.5];
    ctx.strokeStyle = ck; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); ctx.stroke();
    tak(q, an - 0.4 - 0.2 * hash(sd + d), len * 0.66, w * 0.6, d + 1, sd * 2 + 1); tak(q, an + 0.4 + 0.2 * hash(sd + d + 3), len * 0.66, w * 0.6, d + 1, sd * 2 + 2); };
  for (let k = 0; k < 5; k++) { const an = rot + Math.PI + (k - 2) * 0.62 + (hash(seed * 7 + k) - 0.5) * 0.3; const p = [x + Math.cos(an) * 26 * s, y + Math.sin(an) * 26 * s]; tak(p, an, (55 + 25 * hash(seed + k)) * s, 7 * s, 0, seed * 11 + k); }
  // lange uitloper: overal even dik, eindigt in knopjes
  _b5lijn(ctx, AD, uk, 6 * s); const ea = Math.atan2(eind[1] - AD[AD.length - 3][1], eind[0] - AD[AD.length - 3][0]);
  for (let k = -1; k <= 1; k++) { const an = ea + k * 0.55, bx = eind[0] + Math.cos(an) * 32 * s, by = eind[1] + Math.sin(an) * 32 * s; ctx.strokeStyle = uk; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(eind[0], eind[1]); ctx.quadraticCurveTo(eind[0] + Math.cos(ea) * 14 * s, eind[1] + Math.sin(ea) * 14 * s, bx, by); ctx.stroke(); _b5stip(ctx, bx, by, 7 * s, _b5mixHex(col, '#FFFFFF', 0.2), colR); }
  // impuls: goud bandje dat langs de uitloper loopt (geen gloed)
  if (impuls >= 0 && impuls <= 1) { const u = impuls, du = 30 * s / AL[AL.length - 1]; const pts = []; for (let q = 0; q <= 8; q++) pts.push(_b5op(AD, AL, clamp(u - du + du * 2 * q / 8, 0, 1))); _b5lijn(ctx, pts, C.goud, 13 * s, 'butt');
    ctx.save(); ctx.globalAlpha *= 0.4; const st = []; for (let q = 0; q <= 8; q++) st.push(_b5op(AD, AL, clamp(u - du * 5 + du * 4 * q / 8, 0, 1))); _b5lijn(ctx, st, C.goud, 8 * s); ctx.restore(); }
  // cellichaam met kern en kernlichaampje
  ctx.beginPath(); for (let i = 0; i <= 36; i++) { const an = i / 36 * 6.283; const rr = (32 + 5 * Math.cos(3 * (an - rot))) * s; i ? ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr) : ctx.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath();
  ctx.fillStyle = isL('cellichaam') ? _b5mix(col, C.goud, 0.35) : _b5mixHex(col, '#2A3A58', 0.15); ctx.fill(); ctx.strokeStyle = isL('cellichaam') ? C.goud : colR; ctx.lineWidth = isL('cellichaam') ? 4 : 2; ctx.stroke();
  const [kx, ky] = ank.kern; ctx.beginPath(); ctx.arc(kx, ky, 13 * s, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.strokeStyle = C.kernR; ctx.lineWidth = 1.5; ctx.stroke(); _b5stip(ctx, kx + 2 * s, ky - 3 * s, 4 * s, C.kernR);
  ctx.restore();
  return ank;
}

// ---------- hormoonRoute ----------
function hormoonRoute(ctx, o = {}) {
  const { a = 1, t = 0, x = 160, y = 220, s = 1, fase = 1, klier = 'alvleesklier', licht = null } = o;
  const Q = (u, v) => [x + u * s, y + v * s], Qs = pts => pts.map(p => Q(p[0], p[1]));
  const isL = (...n) => _b5isLicht(licht, ...n);
  const VY = 300; // midden van het bloedvat
  const cellen = [[1150, 150, 0], [1400, 155, 1], [1275, 450, 2]]; // doelcellen boven en onder het vat
  const ank = { klier: Q(150, 290), bloedvat: Q(760, VY), hormoon: Q(620, VY - 10), doelcel: Q(1150, 150), doelcel2: Q(1275, 450) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // bloedvat: van de klier naar de doelcellen (rood, met wand)
  const vat = _b5dicht(Qs([[230, VY], [600, VY - 10], [1000, VY + 6], [1560, VY]]), 12), VL = _b5len(vat), vb = 92 * s;
  _b5lijn(ctx, vat, isL('bloedvat') ? C.goud : B5.wandR, vb + 14); _b5lijn(ctx, vat, '#55303C', vb);
  for (let i = 0; i < 14; i++) { const u = ((t * 0.04 + i / 14) % 1); const [px, py, an] = _b5op(vat, VL, u); _b5rbc(ctx, px, py + (hash(i * 3) - 0.5) * vb * 0.5, 15 * s, an + Math.PI / 2 + Math.sin(t + i) * 0.3, 0.2 + 0.6 * hash(i * 5), B5.rood); }
  // klier
  const kL = isL('klier');
  if (klier === 'schildklier') { _b5vorm(ctx, Qs([[150, 230], [210, 170], [260, 200], [255, 360], [205, 390], [150, 330], [95, 390], [45, 360], [40, 200], [90, 170]]), C.paars, B5.klierR, 2, kL); }
  else if (klier === 'bijnier') { _b5vorm(ctx, Qs([[40, 380], [150, 190], [260, 380], [150, 350]]), C.paars, B5.klierR, 2, kL); }
  else if (klier === 'klier') { ctx.beginPath(); ctx.ellipse(...Q(150, 290), 110 * s, 90 * s, 0, 0, 6.283); ctx.fillStyle = kL ? _b5mix(C.paars, C.goud, 0.35) : C.paars; ctx.fill(); ctx.strokeStyle = kL ? C.goud : B5.klierR; ctx.lineWidth = kL ? 4 : 2; ctx.stroke(); }
  else { _b5vorm(ctx, Qs([[20, 330], [60, 250], [160, 230], [260, 240], [300, 280], [270, 320], [170, 335], [90, 370], [30, 380]]), '#E3C27E', '#B89A5A', 2, kL);
    for (let k = 0; k < 5; k++) { const [ex, ey] = Q(70 + k * 45, 300 - (k % 2) * 26); ctx.beginPath(); ctx.arc(ex, ey, 14 * s, 0, 6.283); ctx.fillStyle = _b5mixHex(C.paars, '#FFFFFF', 0.1); ctx.fill(); ctx.strokeStyle = B5.klierR; ctx.lineWidth = 1.5; ctx.stroke(); } } // eilandjes
  // doelcellen: ronde cellen met kern en receptoren (paarse inkepingen) aan de kant van het vat
  const dL = isL('doelcel'); const rc = 92 * s;
  for (const [ux, uy, i] of cellen) { const [px, py] = Q(ux, uy); ctx.beginPath(); ctx.arc(px, py, rc, 0, 6.283); ctx.fillStyle = dL ? _b5mix('#2A3448', C.goud, 0.18) : '#2A3448'; ctx.fill(); ctx.strokeStyle = dL ? C.goud : C.er; ctx.lineWidth = dL ? 4 : 2; ctx.stroke();
    nucleus(ctx, px - rc * 0.3 * (i === 2 ? -1 : 1), py + (uy < VY ? -1 : 1) * rc * 0.25, rc * 0.3, 0.55, t); // kern gedimd: paars is hier hormoon
    const naarVat = uy < VY ? Math.PI / 2 : -Math.PI / 2; for (let k = -1; k <= 1; k++) { const an = naarVat + k * 0.45, rx = px + Math.cos(an) * rc, ry = py + Math.sin(an) * rc; ctx.save(); ctx.translate(rx, ry); ctx.rotate(an); ctx.strokeStyle = C.paars; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(0, -9 * s); ctx.lineTo(10 * s, -9 * s); ctx.moveTo(0, 9 * s); ctx.lineTo(10 * s, 9 * s); ctx.stroke(); ctx.restore(); } }
  // suiker (oker zeshoekjes) in het bloed; vanaf fase 0,75 gaan ze de cellen in
  const fs = clamp((fase - 0.75) / 0.25, 0, 1);
  for (let i = 0; i < 16; i++) { const u = 0.45 + 0.52 * hash(i * 11 + 4); const [bx, by] = _b5op(vat, VL, u); const sy = by + (hash(i * 11 + 5) - 0.5) * vb * 0.6, sx = bx + Math.sin(t * 0.6 + i) * 6 * s;
    const doel = cellen[i % 3], kz = doel[2] === 2 ? -1 : 1, [dx, dy] = Q(doel[0] + kz * (28 + hash(i * 11 + 6) * 40), doel[1] + (doel[1] < VY ? 1 : -1) * (10 + hash(i * 11 + 7) * 45)); const k = ease(clamp(fs * 1.4 - hash(i * 11 + 8) * 0.4, 0, 1));
    _b5zeshoek(ctx, lerp(sx, dx, k), lerp(sy, dy, k), 8 * s, C.oker, lighten(C.oker, 0.35)); }
  // hormoon (paarse stipjes): uit de klier het vat in, stroomt mee, zet zich op de receptoren
  const fm = clamp(fase / 0.25, 0, 1), fs2 = clamp((fase - 0.25) / 0.35, 0, 1), fb = clamp((fase - 0.6) / 0.15, 0, 1);
  for (let i = 0; i < 9; i++) { const [kx, ky] = Q(110 + hash(i * 5 + 1) * 120, 300 + (hash(i * 5 + 2) - 0.5) * 50); if (fm * 9 < i) continue;
    const doel = cellen[i % 3], naarVat = doel[1] < VY ? Math.PI / 2 : -Math.PI / 2, kk = Math.floor(i / 3) - 1, an = naarVat + kk * 0.45; const [rx0, ry0] = Q(doel[0], doel[1]); const rx = rx0 + Math.cos(an) * (rc + 14 * s), ry = ry0 + Math.sin(an) * (rc + 14 * s);
    const uu = 0.05 + (0.62 + 0.26 * hash(i * 5 + 3)) * ease(fs2); let [px, py] = _b5op(vat, VL, uu); py += (hash(i * 5 + 4) - 0.5) * vb * 0.5 + Math.sin(t * 1.3 + i) * 4 * s;
    if (fs2 <= 0) { px = lerp(kx, px, ease(fm * 9 - i)); py = lerp(ky, py, ease(fm * 9 - i)); }
    _b5stip(ctx, lerp(px, rx, ease(fb)), lerp(py, ry, ease(fb)), 9 * s, C.paars, B5.klierR); }
  ctx.restore();
  return ank;
}
// Basis biologie 5.3 · Regelen: zenuwen en hormonen — eigen tekeningen (10 dec 2026)
// Gedeelde reekstekeningen uit teken_basis.js (blok 5): lichaamOrganen, zenuwbaan, zenuwcel, hormoonRoute. Niet gewijzigd.
// Eigen: keuken met fornuis en pan, klok, kantine met tafel, boterham, fiets, auto, hartje, spreekballon, kaart, camera.
// Kleurtaal blok 5: impuls = goud flits, hormoon = paarse stipjes, suiker = oker zeshoekjes, bloed rood (nooit blauw).

const B53 = { muur: '#22324C', vloer: '#1C2A42', kast: '#3A4A66', kastD: '#2E3C56', blad: '#8C9BB0', fornuis: '#2A2F3A', pan: '#9AA6B6', panD: '#6E7A8C', greep: '#2B2B30',
  tafel: '#B08A5E', tafelD: '#8A6A44', brood: '#D9AE6A', korst: '#A8743C', kaas: '#F2CF7A', weg: '#3A4256', stoep: '#56607A', auto: '#C9654B', autoD: '#A8523C', ruit: '#9CC3DA', spier: '#B07A5A' };

function B53_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B53_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
const B53_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
// antwoordregel; bij Vragen uit alleen de inhoud (zonder 'antwoord x:')
function B53_antw(ctx, s, a = 1) { if (B53_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
function B53_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }
// spreekballon met staartje naar (tx, ty)
function B53_spreek(ctx, x, y, w, h, s, tx, ty, a = 1, px = 40, s2 = null) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 22); ctx.fill(); const bx = clamp(tx, x + 40, x + w - 40), by = ty < y ? y + 2 : y + h - 2; ctx.beginPath(); ctx.moveTo(bx - 20, by); ctx.lineTo(tx, ty); ctx.lineTo(bx + 20, by); ctx.closePath(); ctx.fill();
  if (s2) { text(ctx, s, x + w / 2, y + h / 2 - px * 0.25, fTekst(px, 700), '#121A26', 'center'); text(ctx, s2, x + w / 2, y + h / 2 + px * 0.95, fTekst(px, 700), '#121A26', 'center'); }
  else text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }
// camera: punt (fx, fy) van de tekening komt op scherm (sx, sy), vergroting z. P() rekent een tekenpunt om naar het scherm.
function B53_cam(fx, fy, z, sx = 960, sy = 450) { return { fx, fy, z, sx, sy, P: (p) => [sx + (p[0] - fx) * z, sy + (p[1] - fy) * z] }; }
function B53_inCam(ctx, cam, fn) { ctx.save(); ctx.translate(cam.sx, cam.sy); ctx.scale(cam.z, cam.z); ctx.translate(-cam.fx, -cam.fy); const r = fn(); ctx.restore(); return r; }
// klok met uur- en minuutwijzer (uur, minuut)
function B53_klok(ctx, x, y, r, uur, min, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; circ(ctx, x, y, r, '#F2F2EE', '#9AA3B2', 3);
  ctx.strokeStyle = '#5A6478'; ctx.lineWidth = 3; for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78); ctx.lineTo(x + Math.cos(an) * r * 0.9, y + Math.sin(an) * r * 0.9); ctx.stroke(); }
  const hm = -Math.PI / 2 + min / 60 * 6.283, hu = -Math.PI / 2 + ((uur % 12) + min / 60) * Math.PI / 6; ctx.lineCap = 'round';
  ctx.strokeStyle = '#1A2740'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(hu) * r * 0.45, y + Math.sin(hu) * r * 0.45); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(hm) * r * 0.72, y + Math.sin(hm) * r * 0.72); ctx.stroke();
  ctx.fillStyle = '#1A2740'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill(); ctx.restore(); }

// ---------- keuken (Macro, 1 cm = u px): aanrecht 90 cm hoog, fornuis met pan (25 cm doorsnede, steel 18 cm) ----------
function B53_keuken(ctx, t, u, vy, o = {}) { const { kx = 900, warm = 1 } = o;
  ctx.fillStyle = B53.muur; ctx.fillRect(0, 0, W, H); ctx.fillStyle = B53.vloer; ctx.fillRect(0, vy, W, H - vy);
  // tegelrand achter het aanrecht
  ctx.fillStyle = '#2A3B58'; ctx.fillRect(0, vy - 150 * u, W, 60 * u);
  // bovenkastjes
  ctx.fillStyle = B53.kast; for (let i = 0; i < 3; i++) { roundRect(ctx, 1080 + i * 270, 90, 250, 220, 10); ctx.fill(); } ctx.fillStyle = '#AFC0D0'; for (let i = 0; i < 3; i++) ctx.fillRect(1190 + i * 270, 280, 30, 6);
  // aanrecht
  const top = vy - 90 * u; ctx.fillStyle = B53.kastD; ctx.fillRect(kx - 80 * u, top, W - kx + 80 * u, 90 * u); ctx.fillStyle = B53.blad; ctx.fillRect(kx - 84 * u, top - 4 * u, W - kx + 84 * u, 5 * u);
  ctx.strokeStyle = '#25324A'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { const xx = kx - 80 * u + i * 60 * u; ctx.strokeRect(xx + 4, top + 10, 60 * u - 8, 90 * u - 16); }
  // kookplaat met pit en pan
  const px = kx + 10 * u, py = top - 4 * u; ctx.fillStyle = B53.fornuis; ctx.fillRect(px - 32 * u, py - 1.5 * u, 64 * u, 2 * u);
  roundRect(ctx, px - 13 * u, py - 2.4 * u, 26 * u, 1.2 * u, 0.5 * u); ctx.fillStyle = rgba(C.koraal, 0.4 + 0.3 * warm); ctx.fill();
  const pw = 25 * u, ph = 8 * u, pb = py - 2.4 * u; // pan van opzij
  ctx.fillStyle = B53.panD; roundRect(ctx, px - pw / 2, pb - ph, pw, ph, 1.2 * u); ctx.fill(); ctx.fillStyle = B53.pan; ctx.fillRect(px - pw / 2, pb - ph, pw, 1.4 * u);
  // steel naar links, iets omhoog
  const sx0 = px - pw / 2, sy0 = pb - ph + 1.6 * u, sx1 = sx0 - 18 * u, sy1 = sy0 - 3 * u;
  ctx.strokeStyle = B53.greep; ctx.lineWidth = 2.6 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.lineTo(sx1, sy1); ctx.stroke();
  // damp boven de pan en warmte bij de steel
  ctx.save(); ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { const gx = px - 6 * u + k * 6 * u, ph2 = (t * 0.4 + k * 0.33) % 1, gy = pb - ph - 2 * u - ph2 * 30 * u;
    ctx.globalAlpha = (1 - ph2) * 0.5; ctx.strokeStyle = '#DCE6F0'; ctx.lineWidth = 3; ctx.beginPath(); for (let q = 0; q <= 8; q++) { const yy = gy - q * 2 * u, xx = gx + Math.sin(q * 0.9 + t * 2 + k) * 1.5 * u; q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
  return { handvat: [sx1 + 3 * u, sy1 + 0.5 * u], pan: [px, pb - ph], top };
}
// terugspoelen: drie dubbele driehoekjes en strepen
function B53_terug(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.goud;
  for (const dx of [0, 46]) { ctx.beginPath(); ctx.moveTo(x + dx, y); ctx.lineTo(x + dx + 40, y - 26); ctx.lineTo(x + dx + 40, y + 26); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = rgba('#F2F2EE', 0.25); ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = 120 + i * 85 + (Math.sin(i * 7.3) * 20); ctx.beginPath(); ctx.moveTo(60, yy); ctx.lineTo(W - 60, yy); ctx.stroke(); }
  ctx.restore(); }

// ---------- kantine (Macro, 1 cm = u px): tafel 75 cm hoog, 160 cm breed ----------
function B53_kantine(ctx, u, vy, o = {}) { const { tx = 960, tw = 160 } = o;
  ctx.fillStyle = B53.muur; ctx.fillRect(0, 0, W, H); ctx.fillStyle = B53.vloer; ctx.fillRect(0, vy, W, H - vy);
  // ramen in de achterwand
  for (let i = 0; i < 3; i++) { const rx = 160 + i * 580; ctx.fillStyle = '#2F4466'; ctx.fillRect(rx, 110, 420, 300); ctx.strokeStyle = '#8C9BB0'; ctx.lineWidth = 8; ctx.strokeRect(rx, 110, 420, 300); ctx.beginPath(); ctx.moveTo(rx + 210, 110); ctx.lineTo(rx + 210, 410); ctx.stroke(); }
  return { tafelY: vy - 75 * u, tx, tw: tw * u };
}
function B53_tafel(ctx, tx, vy, u, w) { const top = vy - 75 * u; ctx.save(); ctx.fillStyle = B53.tafelD; ctx.fillRect(tx - w / 2 + 6 * u, top + 4 * u, 4 * u, 71 * u); ctx.fillRect(tx + w / 2 - 10 * u, top + 4 * u, 4 * u, 71 * u);
  roundRect(ctx, tx - w / 2, top, w, 4 * u, 1 * u); ctx.fillStyle = B53.tafel; ctx.fill(); ctx.restore(); return top; }
// boterham (10 cm) van voren, iets schuin; met kaas
function B53_boterham(ctx, x, y, u, a = 1, hap = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-0.15);
  const s = 10 * u; roundRect(ctx, -s / 2, -s / 2, s, s, s * 0.22); ctx.fillStyle = B53.korst; ctx.fill(); roundRect(ctx, -s / 2 + s * 0.08, -s / 2 + s * 0.08, s * 0.84, s * 0.84, s * 0.18); ctx.fillStyle = B53.brood; ctx.fill();
  ctx.fillStyle = B53.kaas; ctx.fillRect(-s * 0.36, -s * 0.36, s * 0.72, s * 0.5);
  if (hap > 0) { ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(s * 0.42, -s * 0.42, s * 0.3 * hap, 0, 6.283); ctx.fill(); }
  ctx.restore(); }

// spier in het bovenbeen (in lichaamOrganen): ovaal, koraalrood; ankers uit lichaamOrganen
function B53_beenSpier(ctx, ank, a = 1, licht = 0) { if (a <= 0.01) return null; const HH = ank.HH, [rx, ry] = ank.romp; const x = rx + 0.33 * HH, y = ry + 2.2 * HH;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, 0.17 * HH, 0.62 * HH, 0.05, 0, 6.283); ctx.fillStyle = rgba(B53.spier, 0.85); ctx.fill();
  ctx.strokeStyle = licht > 0.5 ? C.goud : '#D9A27E'; ctx.lineWidth = licht > 0.5 ? 4 : 2; ctx.stroke(); ctx.restore(); return [x, y]; }
// route door het bloed van de alvleesklier naar de beenspier (punten in lichaamOrganen)
function B53_bloedRoute(ank) { const HH = ank.HH, [ax, ay] = ank.alvleesklier, [rx, ry] = ank.romp;
  return [[ax, ay], [rx + 0.05 * HH, ay + 0.15 * HH], [rx + 0.05 * HH, ry + 0.9 * HH], [rx + 0.2 * HH, ry + 1.4 * HH], [rx + 0.3 * HH, ry + 1.75 * HH], [rx + 0.33 * HH, ry + 2.1 * HH]]; }
function B53_langs(pts, u) { u = clamp(u, 0, 1); let L = 0; const d = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(l); L += l; }
  let r = u * L; for (let i = 0; i < d.length; i++) { if (r <= d[i]) { const k = r / d[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } r -= d[i]; } return pts[pts.length - 1]; }
function B53_stip(ctx, x, y, r, col, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = lighten(col, 0.35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
function B53_suiker(ctx, x, y, r, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = rot + k * Math.PI / 3; k ? ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r) : ctx.moveTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); shape(ctx, rgba(C.oker, 0.75), lighten(C.oker, 0.35), 1.5); ctx.restore(); }

// ---------- straat, fiets en auto (Macro, 1 cm = u px) ----------
function B53_straat(ctx, u, vy) { ctx.fillStyle = '#24365A'; ctx.fillRect(0, 0, W, H); // lucht in de ochtend
  ctx.fillStyle = '#2C3F62'; for (let i = 0; i < 6; i++) { const hx = 40 + i * 330, hh = 260 + (i % 3) * 60; ctx.fillRect(hx, vy - 60 * u - hh, 260, hh); ctx.fillStyle = '#3A5078'; for (let k = 0; k < 4; k++) ctx.fillRect(hx + 30 + (k % 2) * 120, vy - 60 * u - hh + 40 + Math.floor(k / 2) * 110, 80, 70); ctx.fillStyle = '#2C3F62'; }
  ctx.fillStyle = B53.stoep; ctx.fillRect(0, vy - 60 * u, W, 30 * u); ctx.fillStyle = B53.weg; ctx.fillRect(0, vy - 30 * u, W, H - vy + 30 * u);
  ctx.fillStyle = '#E8E2D4'; for (let i = 0; i < 8; i++) ctx.fillRect(i * 280 + 60, vy + 40, 140, 8); }
// fiets van opzij, 1,8 m lang; (x, y) = midden tussen de wielen op de grond; kijk = rijrichting
function B53_fiets(ctx, x, y, u, kijk = 1, t = 0, a = 1) { if (a <= 0.01) return {}; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  const R = 34 * u, wb = 108 * u, achter = [-wb / 2, -R], voor = [wb / 2, -R], trap = [-wb / 2 + 50 * u, -R + 4 * u], zadel = [-wb / 2 + 34 * u, -R - 58 * u], stuur = [wb / 2 - 8 * u, -R - 66 * u];
  for (const w of [achter, voor]) { ctx.beginPath(); ctx.arc(w[0], w[1], R, 0, 6.283); ctx.strokeStyle = '#1A1F2A'; ctx.lineWidth = 4 * u; ctx.stroke(); ctx.strokeStyle = '#8C9BB0'; ctx.lineWidth = 1.2; for (let k = 0; k < 8; k++) { const an = k * 0.785 + t * 3; ctx.beginPath(); ctx.moveTo(w[0], w[1]); ctx.lineTo(w[0] + Math.cos(an) * R, w[1] + Math.sin(an) * R); ctx.stroke(); } }
  ctx.strokeStyle = '#2E6F8E'; ctx.lineWidth = 3.5 * u; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(...achter); ctx.lineTo(...trap); ctx.lineTo(zadel[0] + 4 * u, zadel[1] + 8 * u); ctx.lineTo(...achter); ctx.moveTo(...trap); ctx.lineTo(stuur[0] - 6 * u, stuur[1] + 16 * u); ctx.lineTo(...voor); ctx.moveTo(zadel[0] + 4 * u, zadel[1] + 8 * u); ctx.lineTo(stuur[0] - 6 * u, stuur[1] + 16 * u); ctx.stroke();
  ctx.strokeStyle = '#1A1F2A'; ctx.lineWidth = 3 * u; ctx.beginPath(); ctx.moveTo(stuur[0] - 6 * u, stuur[1] + 16 * u); ctx.lineTo(stuur[0], stuur[1]); ctx.lineTo(stuur[0] - 10 * u, stuur[1] - 2 * u); ctx.stroke();
  roundRect(ctx, zadel[0] - 10 * u, zadel[1] - 2 * u, 22 * u, 5 * u, 2 * u); ctx.fillStyle = '#1A1F2A'; ctx.fill();
  const tr = trap, pr = 17 * u, an = t * 3; ctx.strokeStyle = '#5A6478'; ctx.lineWidth = 2.5 * u; ctx.beginPath(); ctx.moveTo(tr[0] + Math.cos(an) * pr, tr[1] + Math.sin(an) * pr); ctx.lineTo(tr[0] - Math.cos(an) * pr, tr[1] - Math.sin(an) * pr); ctx.stroke();
  ctx.restore(); const Pt = p => [x + kijk * p[0], y + p[1]];
  return { zadel: Pt(zadel), stuur: Pt([stuur[0] - 10 * u, stuur[1]]), trap: Pt(trap) }; }
// auto van opzij, 4,2 m lang en 1,5 m hoog; (x, y) = midden onder
function B53_auto(ctx, x, y, u, kijk = -1, t = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  const L = 420 * u, Hh = 150 * u, r = 32 * u;
  ctx.fillStyle = B53.auto; ctx.beginPath(); ctx.moveTo(-L / 2, -22 * u); ctx.lineTo(-L / 2, -80 * u); ctx.quadraticCurveTo(-L / 2 + 10 * u, -92 * u, -L / 2 + 80 * u, -95 * u); ctx.lineTo(-L / 2 + 140 * u, -Hh); ctx.lineTo(L / 2 - 150 * u, -Hh); ctx.lineTo(L / 2 - 70 * u, -95 * u); ctx.lineTo(L / 2 - 10 * u, -88 * u); ctx.quadraticCurveTo(L / 2, -80 * u, L / 2, -60 * u); ctx.lineTo(L / 2, -22 * u); ctx.closePath(); ctx.fill();
  ctx.fillStyle = B53.ruit; ctx.beginPath(); ctx.moveTo(-L / 2 + 150 * u, -Hh + 8 * u); ctx.lineTo(-L / 2 + 95 * u, -98 * u); ctx.lineTo(-10 * u, -98 * u); ctx.lineTo(-10 * u, -Hh + 8 * u); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(5 * u, -Hh + 8 * u); ctx.lineTo(L / 2 - 155 * u, -Hh + 8 * u); ctx.lineTo(L / 2 - 85 * u, -98 * u); ctx.lineTo(5 * u, -98 * u); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F2CF7A'; roundRect(ctx, L / 2 - 14 * u, -78 * u, 12 * u, 12 * u, 3 * u); ctx.fill();
  for (const wx of [-L / 2 + 85 * u, L / 2 - 85 * u]) { ctx.beginPath(); ctx.arc(wx, -r, r, 0, 6.283); ctx.fillStyle = '#1A1F2A'; ctx.fill(); ctx.beginPath(); ctx.arc(wx, -r, r * 0.45, 0, 6.283); ctx.fillStyle = '#8C9BB0'; ctx.fill(); }
  ctx.restore(); }
// klein kloppend hartje (symbool, geen orgaan); klop 0..1
function B53_hartje(ctx, x, y, s, klop = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const k = 1 + 0.18 * klop; ctx.scale(s * k, s * k);
  ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-22, -6, -12, -22, 0, -10); ctx.bezierCurveTo(12, -22, 22, -6, 0, 8); ctx.closePath(); ctx.fillStyle = '#D9544A'; ctx.fill(); ctx.strokeStyle = '#F08E80'; ctx.lineWidth = 1.5 / s; ctx.stroke(); ctx.restore(); }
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
