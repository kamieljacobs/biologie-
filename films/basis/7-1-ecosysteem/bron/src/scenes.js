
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

// ---- blok 6 Doorgeven
// ===== Basis biologie, blok 6 'Doorgeven': gedeelde reekstekeningen (10 dec 2026) =====
// Voor 6.1 DNA, gen, chromosoom · 6.2 Celdeling en voortplanting · 6.3 Eigenschappen erven.
// Geen tekst in deze functies (alleen de letter op een allelChip): namen zet de filmhelper met naamBij() op de ankers.
// Alle functies: o.a (0..1, doorzichtigheid), o.t (seconden, voor rustige beweging). Geen gloed, geen verloop (Part C).
// Ankers zijn [x, y] in schermpixels (ook na draaien), tenzij anders vermeld.
//
// KLEUREN (const B6; reeksbrief SERIES COLOURS):
//   chromosoom van vader B6.vader = donkerblauw '#34609A' · van moeder B6.moeder = zandgeel '#F2CF7A' (BEELDAFSPRAKEN palet B, Kamiel 28 okt 2026) · zonder herkomst B6.chrom '#AEB8C8' (palet B)
//   gen/allel in focus = goud (C.goud) · DNA-ruggengraat grijs (B6.rugR '#97A3B6', donker B6.rug '#5E6A80')
//   basen palet B: A '#D8604A', T '#F2CF7A', C '#86C3E8', G '#34609A' (staafje met puzzelrand: A punt / T inkeping, C nok / G sleuf)
//   celkern paars (C.kern, rand C.kernR) zoals nucleus() en dierlijkeCel() van blok 2; cytoplasma '#2A3448', membraan C.er
//   erwt geel B6.geel '#F0CB4A' · erwt groen B6.groen '#8CC66A' (de groene erwt is lichter en geler dan het blad)
//   Let op: BEELDAFSPRAKEN noemt voor herkomst donkerblauw/zandgeel (beeldbank); deze reeks volgt de reeksbrief en de
//   BEELDAFSPRAKEN (palet B: vader donkerblauw, moeder zandgeel; de reeksbrief noemde eerst teal/oker). Eén plek om te wisselen: B6.vader / B6.moeder.
//
// API
// dnaDraad(ctx, x0, y0, x1, y1, o) → ankers
//   Dubbele helix langs de lijn (x0,y0) → (x1,y1). o.w = breedte van de helix in px (standaard 28); spoed = 1,7 × breedte
//   (echte B-DNA: 2 nm breed, 3,4 nm per draai, 10 basenparen per draai).
//   o.basen  false (standaard): grijze sporten · true: basenparen in palet B als staafjes (puzzelrand vanaf ± 7 px dik;
//            gebruik dan o.w ≥ 90, anders zijn het gekleurde streepjes) · o.seq = basenvolgorde van de bovenste streng ('ATGC…')
//   o.oprol  0..1: 0 = lange rechte draad; groter = de draad windt zich op tot een kluwen (lussen); 1 = compacte, dikke rol
//            (zo dik als een chromosoom) rond het midden van de lijn. De draad zelf blijft even lang.
//   o.gen    [u0, u1] (0..1 langs de draad): dat stuk heeft gouden ruggengraten en een zachte gouden band eronder (een gen)
//   o.draai  fase van de helix (rad; standaard o.t × 0,6, dus hij draait rustig) · o.kleur (ruggengraat, standaard B6.rugR) · o.a
//   Ankers: begin, eind, midden, gen (midden van het gen-stuk, of null), kluwen (midden van de rol), w.
// chromosoom(ctx, x, y, h, o) → ankers
//   Eén chromosoom; (x, y) = centromeer (insnoering, op 38 % van de lengte vanaf de top), h = totale lengte in px.
//   o.kleur 'vader' | 'moeder' | hex (standaard grijs B6.chrom)
//   o.x     true/1 = X-vorm na het kopiëren (twee zusterchromatiden vast aan het centromeer); false/0 = één staafje; 0..1 = overgang
//   o.gen   positie 0..1 (vanaf de top) van een gemarkeerd goud bandje (gen), of null · o.hoek (rad, standaard 0 = rechtop)
//   o.w breedte van één staafje (standaard 0,17 h) · o.cen (standaard 0,38) · o.licht (gouden rand) · o.a
//   Ankers: midden (= centromeer), top, onder, gen (of null), links, rechts (middens van de twee zusterchromatiden), breed (halve breedte).
// chromosomenPaar(ctx, x, y, h, o) → ankers
//   Homoloog paar naast elkaar: links van vader (teal), rechts van moeder (oker); (x, y) = midden tussen de centromeren.
//   o.x, o.gen, o.hoek, o.w, o.licht ('vader'|'moeder'|true) zoals chromosoom · o.afstand (tussen de centromeren, standaard 0,34 h,
//   bij o.x 0,5 h) · o.allelen ['G','g'] = allelChip naast elk gen-bandje (buitenkant; vader links, moeder rechts; vraagt o.gen)
//   · o.kleur false = allebei grijs · o.a
//   Ankers: midden, vader, moeder, genV, genM, chipV, chipM (middens van de allelChips of null), top, onder.
// celkernMetChromosomen(ctx, cx, cy, r, o) → ankers
//   Celkern (paars, met kernporiën, zoals nucleus() / dierlijkeCel() van blok 2) met daarin o.n paren (standaard 23 = 46 chromosomen)
//   netjes in rijen, op volgorde van lengte zoals de echte chromosomen 1–22 (het 23e paar is als een gewoon paar getekend: geen X/Y).
//   Elk paar: links vader (teal), rechts moeder (oker). Bij o.n ≤ 4 schematische lengtes (1 / 0,62 / 0,8 / 0,45).
//   o.uitgerold 0..1: 0 = opgerolde chromosomen; 1 = losse, dunne, kronkelende draden (zoals de kern eruitziet als de cel niet deelt)
//   o.x (X-vormen) · o.kleur false (alles grijs) · o.licht = index van een paar met gouden rand · o.gen {paar, p} = goud bandje
//   · o.leeg true = alleen de kern, zonder chromosomen · o.t · o.a
//   Past in de kern van dierlijkeCel(): dierlijkeCel(ctx, …, {toonKern:false}) en dan deze functie op ank.kern met dezelfde straal.
//   Ankers: kern, rand (rechtsboven op de rand), paren [{midden, vader, moeder}], n, hmax.
// celdelingSchema(ctx, o) → ankers
//   Gewone celdeling (Schema) met 2 chromosomenparen als voorbeeld (lang paar, kort paar; vader teal, moeder oker).
//   o.x, o.y = midden (standaard 960, 470) · o.R = straal van de startcel (standaard 240; breedte bij fase 1 ± 4,6 R)
//   o.fase 0..1, vaste standen (elke overgang in de eerste 80 % van het stuk, daarna stil):
//     0     cel met kern, 2 paren (4 staafjes)
//     0,25  gekopieerd: elk chromosoom een X (nog in de kern)
//     0,5   kern weg, de X'en op een rij in het midden
//     0,75  de zusterchromatiden uit elkaar naar links en rechts, de cel snoert in
//     1     twee gelijke cellen, elk met een kern en dezelfde 2 paren
//   o.gen true = goud bandje op het lange paar · o.t · o.a
//   Ankers: stap (0..4), cel (start), cellen [[x,y],…] (de losse cellen van nu), kernen, evenaar, links, rechts, chrom [{x,y,kleur,paar}].
// reductiedelingSchema(ctx, o) → ankers
//   Reductiedeling (Schema): cel met 2 paren → 4 geslachtscellen met van elk paar één chromosoom. Twee delingen na elkaar, zonder
//   namen van fasen. o.x, o.y, o.R (standaard 960, 470, 200; breedte bij fase 1 ± 7 R) · o.fase 0..1, vaste standen per 1/6:
//     0     cel met 2 paren · 1/6 gekopieerd (X'en) · 2/6 de paren liggen naast elkaar in het midden (kern weg)
//     3/6   eerste deling: van elk paar gaat één X naar elke kant (links vader-lang + moeder-kort, rechts moeder-lang + vader-kort)
//     4/6   in beide cellen de X'en op een rij · 5/6 zusterchromatiden uit elkaar, beide cellen snoeren in
//     1     vier kleine cellen, elk met een kern en 2 staafjes: één lang, één kort (de helft)
//   o.gen · o.t · o.a.  Ankers: stap (0..6), cellen, kernen, chrom, gameten (de 4 eindposities, ook vóór ze er zijn).
// zaadcel(ctx, x, y, s, o) → ankers
//   Zaadcel op echte verhouding; (x, y) = midden van de kop; s = px per µm (kop ± 5 µm lang, 3 µm breed; middenstuk 5 µm;
//   staart 45 µm). o.hoek = richting waarin hij zwemt (rad, standaard 0 = naar rechts) · o.t (staart golft) · o.zwem 0..1 (golfsterkte)
//   · o.kern (standaard true: paarse kern in de kop) · o.staartA (doorzichtigheid van staart en middenstuk) · o.a
//   Ankers: kop, kern, staart (eind), lengte (px).
// eicel(ctx, x, y, r, o) → ankers
//   Eicel; r = straal van de cel zelf (echte maat ± 50 µm, dus bij s px/µm: r = 50 s; dan is de eicel 20× zo breed als de zaadkop).
//   Cel in de blok-2-stijl (donker cytoplasma, lichte membraan, paarse kern), met een glazige laag eromheen (± 0,12 r).
//   o.krans (standaard false) = rustige krans van kleine cellen eromheen · o.kern ([dx, dy] in r, standaard [0,18, −0,14]; false = geen)
//   · o.kernR (standaard 0,22 r) · o.dicht 0..1 = glazige laag sluit (lichter, dikkere rand: er kan geen zaadcel meer in) · o.a
//   Ankers: eicel, kern, rand (rechtsboven op de glazige laag), laag (straal van de glazige laag in px), r.
// bevruchting(ctx, o) → ankers
//   Zaadcellen zwemmen naar de eicel, één komt erin, de kernen smelten samen. o.x, o.y = midden eicel (standaard 1180, 470),
//   o.r = straal eicel (standaard 270; zaadcellen op dezelfde schaal: s = r / 50). o.fase 0..1:
//     0–0,45 vijf zaadcellen zwemmen aan · 0,45–0,6 één gaat door de glazige laag naar binnen (staart vervaagt), de laag sluit,
//     de andere blijven buiten liggen (vervagen naar 35 %) · 0,6–0,85 zaadkern zwelt en schuift naar de eikern ·
//     0,85–1 de kernen smelten tot één kern (bevruchte eicel).
//   o.chrom = aantal staafjes per kern (0 = geen; bv. 3 als voorbeeld: teal in de zaadkern, oker in de eikern, samen in de nieuwe kern)
//   o.t · o.a.  Ankers: eicel, eikern, zaadkern, kern (de samengesmolten kern), winnaar (kop van de zaadcel die erin gaat), zaadcellen [[x,y]].
// erwtPlant(ctx, x, yb, h, o) → ankers
//   Erwtenplant (Macro), (x, yb) = voet op de grond, h = hoogte in px (echt 0,5–1,5 m). Stengel met knopen, steunblaadjes,
//   samengestelde bladeren met ranken, twee witte vlinderbloemen, drie peulen; één peul hangt open met erwten in o.kleur.
//   o.kleur 'geel' | 'groen' (standaard 'geel') · o.peulSchaal (standaard 1 = echte maat: peul ± 8 % van een plant van 1 m;
//   1,6–2 voor in een totaalbeeld, zet dan 'peul vergroot' erbij, of zoom in met erwtPeul) · o.grond (standaard true: bergje aarde)
//   · o.stok (bamboestok ernaast) · o.t (wiegt zacht) · o.a
//   Ankers: plant, top, bloem, peul (de open peul), erwten [[x,y]], wortel, grond.
// erwtPeul(ctx, x, y, len, o) → ankers      (extra: open peul los, voor een zoomcirkel of een close-up)
//   Open peul (gezien van boven, de twee kleppen uit elkaar), (x, y) = midden, len = lengte in px; o.n erwten (standaard 6),
//   o.kleur 'geel'|'groen' of een lijst per erwt, o.hoek, o.open 0..1 (standaard 1), o.a. Ankers: peul, erwten [[x,y]], steel.
// erwt(ctx, x, y, r, kleur, o) → ankers
//   Eén ronde erwt (± 7–9 mm). kleur 'geel' | 'groen' | hex. o.rimpel (gerimpeld) · o.licht (gouden rand) · o.a.  Ankers: midden, r.
// allelChip(ctx, x, y, letter, o) → ankers
//   Rond plaatje (of pil) met één letter (G of g; hoofdletter = dominant, kleine letter = recessief). Enige tekst in dit blok.
//   o.kleur 'vader' | 'moeder' | hex (vulling; standaard goud) · o.vorm 'rond' (standaard) | 'pil' · o.r (standaard 30; letter 1,6 r)
//   · o.licht (gouden ring eromheen) · o.a.  Ankers: midden, links, rechts, boven, onder, r.
//
// Echte maten (reeksbrief): lichaamscel 10–20 µm, celkern ± 6 µm, chromosoom 2–10 µm, DNA uit één kern ± 2 m, 46 = 23 paren,
// eicel ± 0,1 mm, zaadcel kop ± 5 µm (met staart ± 50 µm), erwt 7–9 mm, erwtenplant 0,5–1,5 m.
// Schema's (celdeling, reductiedeling) zijn niet op schaal: chromosomen veel groter getekend dan in het echt.

const B6 = { vader: '#34609A', moeder: '#F2CF7A', chrom: '#AEB8C8', rug: '#5E6A80', rugR: '#97A3B6', sport: '#7D899E',
  base: { A: '#D8604A', T: '#F2CF7A', C: '#86C3E8', G: '#34609A' }, comp: { A: 'T', T: 'A', C: 'G', G: 'C' },
  geel: '#F0CB4A', groen: '#8CC66A', blad: '#6FAE7A', bladD: '#4E8A5C', stengel: '#5E9C6A', peulIn: '#C9DDB0',
  cyto: '#2A3448', zaad: '#E9E4D6', zaadR: '#BDB6A4', ei: '#3A3C4C', laag: '#DCE3EC', krans: '#B8956E',
  lengte: [248, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51, 156] };

// ---------- hulpjes (alleen voor dit blok) ----------
function _b6hex(h) { if (h[0] !== '#') return [154, 163, 178]; const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function _b6mix(a, b, u) { const A = _b6hex(a), B = _b6hex(b); u = clamp(u, 0, 1); return '#' + [0, 1, 2].map(i => Math.round(A[i] + (B[i] - A[i]) * u).toString(16).padStart(2, '0')).join(''); }
function _b6kl(k) { return k === 'vader' ? B6.vader : k === 'moeder' ? B6.moeder : (typeof k === 'string' && k[0] === '#') ? k : B6.chrom; }
function _b6rot(x, y, dx, dy, an) { const c = Math.cos(an), s = Math.sin(an); return [x + dx * c - dy * s, y + dx * s + dy * c]; }
function _b6x(v) { return v === true ? 1 : (v === false || v == null) ? 0 : clamp(v, 0, 1); }
// stand tussen vaste keyframes: overgang in de eerste 80 % van elk stuk, daarna stil
function _b6stand(f, n) { f = clamp(f, 0, 1) * (n - 1); const i = Math.min(n - 2, Math.floor(f)); return [i, ease(clamp((f - i) / 0.8, 0, 1))]; }

// één chromatide/staafje in lokale coördinaten (centromeer in de oorsprong, as langs y): kant = −1/+1, buig 0..1 (X-vorm)
function _b6staafPad(ctx, h, w, cen, kant, buig) {
  const top = -h * cen, bot = h * (1 - cen), N = 22, L = [], R = [];
  const X = v => kant * buig * w * (0.47 + 0.42 * Math.min(1, Math.abs(v) / (0.5 * h)));
  const hw = v => w / 2 * (1 - 0.32 * Math.exp(-Math.pow(v / (0.07 * h + 0.6 * w), 2)));
  const r0 = w / 2, v0 = top + r0, v1 = bot - r0;
  for (let i = 0; i <= N; i++) { const v = lerp(v0, v1, i / N); L.push([X(v) - hw(v), v]); R.push([X(v) + hw(v), v]); }
  ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
  const c0 = X(v0); for (let k = 0; k <= 8; k++) { const an = Math.PI + k / 8 * Math.PI; ctx.lineTo(c0 + Math.cos(an) * hw(v0), v0 + Math.sin(an) * r0); }
  R.forEach(p => ctx.lineTo(p[0], p[1]));
  const c1 = X(v1); for (let k = 0; k <= 8; k++) { const an = k / 8 * Math.PI; ctx.lineTo(c1 + Math.cos(an) * hw(v1), v1 + Math.sin(an) * r0); }
  for (let i = N; i >= 0; i--) ctx.lineTo(L[i][0], L[i][1]);
  ctx.closePath(); return X;
}
// teken een staafje (al getransleerd/gedraaid): kleur, gen-bandje, rustige windingen
function _b6staaf(ctx, h, w, cen, kant, buig, kl, o = {}) {
  const X = _b6staafPad(ctx, h, w, cen, kant, buig);
  ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = o.licht ? C.goud : _b6mix(kl, '#000000', 0.38); ctx.lineWidth = o.licht ? Math.max(3, w * 0.16) : Math.max(1.2, w * 0.07); ctx.lineJoin = 'round'; ctx.stroke();
  if (w >= 10) { ctx.save(); _b6staafPad(ctx, h, w, cen, kant, buig); ctx.clip(); ctx.strokeStyle = rgba('#FFFFFF', 0.16); ctx.lineWidth = Math.max(1, w * 0.08);
    const n = Math.max(3, Math.round(h / (w * 1.3))); for (let q = 0; q < n; q++) { const v = -h * cen + (q + 0.5) / n * h; if (Math.abs(v) < w * 0.7) continue; const xx = X(v);
      ctx.beginPath(); ctx.ellipse(xx, v, w * 0.42, w * 0.13, 0.3, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke(); } ctx.restore(); }
  if (o.gen != null) { const v = -h * cen + o.gen * h, xx = X(v), bh = Math.max(4, w * 0.42); roundRect(ctx, xx - w / 2 - 2, v - bh / 2, w + 4, bh, Math.min(4, bh / 2)); shape(ctx, C.goud, '#1A2740', Math.max(2, w * 0.1)); return [xx, v]; }
  return null;
}
// celkern zoals nucleus() van blok 2 (paars, lichte rand, kernporiën), zonder cache; vul = doorzichtigheid van de vulling
function _b6kern(ctx, x, y, r, a = 1, o = {}) {
  if (a <= 0.01 || r < 2) return; ctx.save(); ctx.globalAlpha *= a;
  if (r > 70) { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.94, 0, 0, 6.283); } else blob(ctx, x, y, r, r * 0.94, 0.03, o.seed || 4, 0); shape(ctx, C.kern, o.licht ? C.goud : C.kernR, o.licht ? 3 : 1.5);
  if (o.stip !== false) for (let i = 0; i < Math.round(r * 0.8); i++) { const an = hash(i * 11 + 3) * 6.283, d = Math.sqrt(hash(i * 11 + 7)) * r * 0.85; ctx.fillStyle = rgba(C.kernR, 0.28); ctx.beginPath(); ctx.arc(x + Math.cos(an) * d, y + Math.sin(an) * d * 0.94, Math.max(1, r * 0.011), 0, 6.283); ctx.fill(); }
  const off = Math.max(4, r * 0.055), pores = Math.max(8, Math.round(r / 12)); ctx.strokeStyle = C.kernR; ctx.lineWidth = Math.max(1, Math.min(1.5, r * 0.012));
  for (let i = 0; i < pores; i++) { const a0 = i / pores * 6.283 + 0.08, a1 = (i + 1) / pores * 6.283 - 0.08; ctx.beginPath(); ctx.ellipse(x, y, r + off, (r + off) * 0.94, 0, a0, a1); ctx.stroke(); }
  ctx.restore();
}
// cellen als vereniging van ellipsen (insnoerende cel): vulling, rustige stipjes, dubbele membraanlijn met kopjes (zoals membrane())
function _b6cellen(ctx, E, a = 1, o = {}) {
  if (a <= 0.01) return; const S = E.length, same = (p, q) => Math.abs(p.x - q.x) < 0.5 && Math.abs(p.y - q.y) < 0.5 && Math.abs(p.rx - q.rx) < 0.5 && Math.abs(p.ry - q.ry) < 0.5;
  const uniek = E.map((e, i) => !E.some((f, j) => j < i && same(e, f)));
  const binnen = (e, x, y, d = 0) => Math.pow((x - e.x) / (e.rx - d), 2) + Math.pow((y - e.y) / (e.ry - d), 2) < 1;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); E.forEach(e => { ctx.moveTo(e.x + e.rx, e.y); ctx.ellipse(e.x, e.y, e.rx, e.ry, 0, 0, 6.283); }); ctx.fillStyle = rgba(B6.cyto, 0.9); ctx.fill('nonzero');
  // stipjes: elke cel zijn eigen deel (index mod S), zodat samenvallende cellen samen één gewone dichtheid geven
  E.forEach((e, i) => { ctx.save(); ctx.beginPath(); ctx.ellipse(e.x, e.y, e.rx - 9, e.ry - 9, 0, 0, 6.283); ctx.clip(); ctx.fillStyle = rgba(C.ribo, 0.26);
    const n = Math.round(160 * (o.dicht || 1)); for (let k = i; k < n; k += S) { const an = hash(k * 17 + 5) * 6.283, d = Math.sqrt(hash(k * 17 + 6)); const px = e.x + Math.cos(an) * d * e.rx, py = e.y + Math.sin(an) * d * e.ry;
      ctx.beginPath(); ctx.arc(px, py, Math.max(1.6, e.ry * 0.011), 0, 6.283); ctx.fill(); } ctx.restore(); });
  // membraan: elke ellips alleen buiten de andere (vereniging), buitenlijn + binnenlijn + kopjes
  const lijn = (d, lw) => E.forEach((e, i) => { if (!uniek[i]) return; ctx.save();
    E.forEach((f, j) => { if (j === i || same(e, f)) return; ctx.beginPath(); ctx.rect(-1e4, -1e4, 2e4, 2e4); ctx.ellipse(f.x, f.y, Math.max(1, f.rx - d), Math.max(1, f.ry - d), 0, 0, 6.283); ctx.clip('evenodd'); });
    ctx.beginPath(); ctx.ellipse(e.x, e.y, Math.max(1, e.rx - d), Math.max(1, e.ry - d), 0, 0, 6.283); ctx.strokeStyle = C.er; ctx.lineWidth = lw; ctx.stroke(); ctx.restore(); });
  lijn(0, 2); lijn(7, 1.2);
  ctx.fillStyle = C.er; E.forEach((e, i) => { if (!uniek[i]) return; const n = Math.round((e.rx + e.ry) / 9);
    for (let k = 0; k < n; k++) { const an = k / n * 6.283, px = e.x + Math.cos(an) * (e.rx - 3.5), py = e.y + Math.sin(an) * (e.ry - 3.5);
      if (E.some((f, j) => j !== i && !same(e, f) && binnen(f, px, py, 3.5))) continue; ctx.beginPath(); ctx.arc(px, py, 1.6, 0, 6.283); ctx.fill(); } });
  ctx.restore();
}
function _b6puzzel(ctx, y0, y1, hw, b) { // staaf langs de lokale y-as van y0 (voet) tot y1 (paarlijn), zelfde vorm als _dhPuzzel (lib_bio)
  const sg = Math.sign(y1 - y0) || 1, L = Math.abs(y1 - y0), d = Math.min(hw * 0.5, L * 0.18), tw = hw * 0.5;
  ctx.save(); ctx.translate(0, y0); ctx.scale(1, sg); ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(hw, 0);
  if (b === 'A') { ctx.lineTo(hw, L - d); ctx.lineTo(0, L + d); ctx.lineTo(-hw, L - d); }
  else if (b === 'T') { ctx.lineTo(hw, L + d); ctx.lineTo(0, L - d); ctx.lineTo(-hw, L + d); }
  else if (b === 'C') { ctx.lineTo(hw, L - d); ctx.lineTo(tw, L - d); ctx.lineTo(tw, L + d); ctx.lineTo(-tw, L + d); ctx.lineTo(-tw, L - d); ctx.lineTo(-hw, L - d); }
  else { ctx.lineTo(hw, L + d); ctx.lineTo(tw, L + d); ctx.lineTo(tw, L - d); ctx.lineTo(-tw, L - d); ctx.lineTo(-tw, L + d); ctx.lineTo(-hw, L + d); }
  ctx.closePath(); ctx.restore(); }

// ---------- dnaDraad ----------
function dnaDraad(ctx, x0, y0, x1, y1, o = {}) {
  const { a = 1, t = 0, basen = false, w = 28, gen = null, kleur = B6.rugR } = o, oprol = clamp(o.oprol || 0, 0, 1), e = ease(oprol);
  const dxL = x1 - x0, dyL = y1 - y0, L = Math.hypot(dxL, dyL) || 1, ux = dxL / L, uy = dyL / L, nx = -uy, ny = ux;
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, spoed = 1.7 * w, stap = spoed / 10, draai = o.draai == null ? t * 0.6 : o.draai;
  // pad van de draad: as (korter bij oprollen) + lussen; de draad zelf blijft even lang
  const La = L * (1 - 0.78 * e), N = 4, Rc = e < 0.001 ? 0 : Math.sqrt(Math.max(0, L * L - La * La)) / (2 * Math.PI * N) * 0.97;
  const M = Math.max(60, Math.round(L / 2)), P = [];
  for (let i = 0; i <= M; i++) { const u = i / M, ph = 2 * Math.PI * N * u, ax = -La / 2 + La * u + Rc * 0.45 * (Math.cos(ph) - 1) * Math.min(1, u * 8, (1 - u) * 8), nv = Rc * Math.sin(ph);
    P.push([mx + ux * ax + nx * nv, my + uy * ax + ny * nv, e > 0.001 ? Math.cos(ph) : 0]); }
  // booglengte en raaklijn
  const S = [0]; for (let i = 1; i <= M; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const tot = S[M] || 1;
  const op = (s) => { s = clamp(s, 0, tot); let i = 1; while (i < M && S[i] < s) i++; const u = (s - S[i - 1]) / ((S[i] - S[i - 1]) || 1);
    const tx = P[i][0] - P[i - 1][0], ty = P[i][1] - P[i - 1][1], tl = Math.hypot(tx, ty) || 1; return { x: lerp(P[i - 1][0], P[i][0], u), y: lerp(P[i - 1][1], P[i][1], u), z: lerp(P[i - 1][2], P[i][2], u), nx: -ty / tl, ny: tx / tl, s }; };
  const hw = w / 2, OFF = Math.PI * 0.72; // kleine en grote groef
  const fase = (s) => s / spoed * 2 * Math.PI + draai;
  const ank = { begin: [x0, y0], eind: [x1, y1], midden: [mx, my], kluwen: [mx, my], gen: null, w };
  if (gen) { const q = op(tot * (gen[0] + gen[1]) / 2); ank.gen = [q.x, q.y]; }
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const ds = Math.max(1.5, Math.min(4, w / 10)), K = Math.ceil(tot / ds), Q = []; for (let k = 0; k <= K; k++) Q.push(op(k * ds));
  const inGen = s => gen && s >= gen[0] * tot && s <= gen[1] * tot;
  const lw = Math.max(1.4, w * 0.12), dim = 0.42;
  // zachte gouden band onder het gen
  if (gen) { ctx.save(); ctx.strokeStyle = rgba(C.goud, 0.22); ctx.lineWidth = w + Math.max(10, w * 0.5); ctx.beginPath(); let aan = false; Q.forEach(q => { if (inGen(q.s)) { aan ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); aan = true; } }); ctx.stroke(); ctx.restore(); }
  const streng = (k, achterLus, voorStreng) => { // k = 0/1 streng; achterLus: lus-achterkant (z<0) of voorkant; voorStreng: helix-voorkant
    ctx.lineWidth = voorStreng ? lw : lw * 0.7; let vorige = null;
    for (let i = 0; i < Q.length; i++) { const q = Q[i], f = fase(q.s) + (k ? OFF : 0), zz = Math.cos(f), ok = (q.z < -0.15) === achterLus && ((zz >= 0) === voorStreng);
      const px = q.x + q.nx * hw * Math.sin(f), py = q.y + q.ny * hw * Math.sin(f);
      if (ok && vorige) { ctx.strokeStyle = inGen(q.s) ? C.goud : (voorStreng ? kleur : _b6mix(kleur, '#1A2740', 0.35)); ctx.beginPath(); ctx.moveTo(vorige[0], vorige[1]); ctx.lineTo(px, py); ctx.stroke(); }
      vorige = ok ? [px, py] : null; } };
  const seq = o.seq || null;
  const sporten = (achterLus) => { const n = Math.floor(tot / stap);
    for (let k = 0; k < n; k++) { const s = (k + 0.5) * stap, q = op(s); if ((q.z < -0.15) !== achterLus) continue; const f = fase(s);
      const A = [q.x + q.nx * hw * Math.sin(f), q.y + q.ny * hw * Math.sin(f)], B = [q.x + q.nx * hw * Math.sin(f + OFF), q.y + q.ny * hw * Math.sin(f + OFF)];
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]); if (len < lw * 1.2) continue; const dik = Math.max(1.2, stap * 0.55);
      if (!basen) { ctx.strokeStyle = B6.sport; ctx.lineWidth = Math.max(1, dik * 0.6); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); continue; }
      const b = seq ? seq[k % seq.length] : 'ATGC'[Math.floor(hash(k * 7 + 3) * 4)], c = B6.comp[b] || 'A';
      ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]) - Math.PI / 2);
      const hwB = dik / 2, mid = len / 2;
      if (hwB >= 3.5 && len > dik * 1.6) { _b6puzzel(ctx, lw * 0.4, mid, hwB, b); ctx.fillStyle = B6.base[b]; ctx.fill(); ctx.save(); ctx.translate(0, len); ctx.scale(1, -1); _b6puzzel(ctx, lw * 0.4, mid, hwB, c); ctx.restore(); ctx.fillStyle = B6.base[c]; ctx.fill(); }
      else { ctx.fillStyle = B6.base[b]; ctx.fillRect(-hwB, 0, hwB * 2, mid - 0.6); ctx.fillStyle = B6.base[c]; ctx.fillRect(-hwB, mid + 0.6, hwB * 2, len - mid - 0.6); }
      ctx.restore(); } };
  // volgorde: achterkant van de lussen gedimd, dan de voorkant. Bij oprollen gaat de helix over in een gladde buis (rustig)
  const detail = 1 - ease(clamp((oprol - 0.15) / 0.45, 0, 1));
  const bw = lerp(w * 0.72, Math.min(w * 0.72, Math.max(3, Rc * 0.55)), e); const buis = (achter) => { ctx.save(); ctx.globalAlpha *= 1 - detail; let aan = false; ctx.beginPath();
    Q.forEach(q => { const ok = (q.z < -0.15) === achter; if (ok) { aan ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); aan = true; } else aan = false; });
    ctx.strokeStyle = _b6mix(kleur, '#000000', 0.3); ctx.lineWidth = bw + 2.5; ctx.stroke(); ctx.strokeStyle = achter ? _b6mix(kleur, '#1A2740', 0.3) : kleur; ctx.lineWidth = bw; ctx.stroke();
    if (gen) { ctx.beginPath(); aan = false; Q.forEach(q => { const ok = (q.z < -0.15) === achter && inGen(q.s); if (ok) { aan ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); aan = true; } else aan = false; }); ctx.strokeStyle = achter ? _b6mix(C.goud, '#1A2740', 0.3) : C.goud; ctx.stroke(); }
    ctx.restore(); };
  for (const achter of [true, false]) { ctx.save(); if (achter) ctx.globalAlpha *= dim;
    if (detail > 0.01) { ctx.save(); ctx.globalAlpha *= detail; streng(0, achter, false); streng(1, achter, false); sporten(achter); streng(0, achter, true); streng(1, achter, true); ctx.restore(); }
    if (detail < 0.99) buis(achter); ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- chromosoom ----------
function chromosoom(ctx, x, y, h, o = {}) {
  const { a = 1, hoek = 0, cen = 0.38, gen = null, licht = false } = o, w = o.w || h * 0.17, xv = _b6x(o.x), kl = o.kleurHex || _b6kl(o.kleur);
  const top = _b6rot(x, y, 0, -h * cen, hoek), ond = _b6rot(x, y, 0, h * (1 - cen), hoek);
  const zij = w * (0.47 + 0.2) * ease(xv);
  const ank = { midden: [x, y], top, onder: ond, gen: null, links: _b6rot(x, y, -zij, 0, hoek), rechts: _b6rot(x, y, zij, 0, hoek), breed: w / 2 + w * 0.89 * ease(xv) };
  if (gen != null) { const v = -h * cen + gen * h; ank.gen = _b6rot(x, y, 0, v, hoek); }
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek);
  if (xv < 0.01) _b6staaf(ctx, h, w, cen, 1, 0, kl, { gen, licht });
  else { const b = ease(xv); _b6staaf(ctx, h, w, cen, -1, b, kl, { gen, licht }); _b6staaf(ctx, h, w, cen, 1, b, kl, { gen, licht });
    ctx.beginPath(); ctx.arc(0, 0, w * 0.3 * b, 0, 6.283); ctx.fillStyle = _b6mix(kl, '#000000', 0.38); ctx.fill(); }
  ctx.restore();
  return ank;
}

// ---------- chromosomenPaar ----------
function chromosomenPaar(ctx, x, y, h, o = {}) {
  const { a = 1, hoek = 0, gen = null } = o, xv = _b6x(o.x), w = o.w || h * 0.17;
  const d = (o.afstand || lerp(0.34, 0.5, ease(xv)) * h) / 2;
  const pV = _b6rot(x, y, -d, 0, hoek), pM = _b6rot(x, y, d, 0, hoek);
  const lv = o.licht === true || o.licht === 'vader', lm = o.licht === true || o.licht === 'moeder';
  const grijs = o.kleur === false;
  const aV = chromosoom(ctx, pV[0], pV[1], h, { a, hoek, x: xv, gen, w, kleur: grijs ? null : 'vader', licht: lv });
  const aM = chromosoom(ctx, pM[0], pM[1], h, { a, hoek, x: xv, gen, w, kleur: grijs ? null : 'moeder', licht: lm });
  const ank = { midden: [x, y], vader: pV, moeder: pM, genV: aV.gen, genM: aM.gen, chipV: null, chipM: null, top: _b6rot(x, y, 0, -h * 0.38, hoek), onder: _b6rot(x, y, 0, h * 0.62, hoek) };
  if (o.allelen && gen != null) { const r = o.chipR || Math.max(18, Math.min(34, h * 0.14)), uit = aV.breed + r + 8;
    ank.chipV = _b6rot(aV.gen[0], aV.gen[1], -uit, 0, hoek); ank.chipM = _b6rot(aM.gen[0], aM.gen[1], uit, 0, hoek);
    if (o.allelen[0]) allelChip(ctx, ank.chipV[0], ank.chipV[1], o.allelen[0], { kleur: grijs ? null : 'vader', r, a });
    if (o.allelen[1]) allelChip(ctx, ank.chipM[0], ank.chipM[1], o.allelen[1], { kleur: grijs ? null : 'moeder', r, a }); }
  return ank;
}

// ---------- celkernMetChromosomen ----------
function celkernMetChromosomen(ctx, cx, cy, r, o = {}) {
  const { a = 1, t = 0, n = 23, licht = null, leeg = false } = o, u = ease(clamp(o.uitgerold || 0, 0, 1)), xv = _b6x(o.x), grijs = o.kleur === false;
  const lens = n <= 4 ? [1, 0.62, 0.8, 0.45].slice(0, n) : B6.lengte.slice(0, n).sort((p, q) => q - p).map(v => v / 248);
  const cols = n <= 2 ? n : n <= 4 ? 2 : Math.ceil(Math.sqrt(n * 1.5)), rows = Math.ceil(n / cols);
  const rijMax = []; for (let i = 0; i < rows; i++) rijMax.push(Math.max(...lens.slice(i * cols, i * cols + cols)));
  const binnen = r * (n <= 4 ? 0.62 : 0.74), gap = r * 0.07;
  let hmax = (2 * binnen - gap * (rows - 1)) / rijMax.reduce((s, v) => s + v, 0);
  const slotW = 2 * binnen / cols; hmax = Math.min(hmax, slotW * 2.6, r * 0.85);
  const w = Math.min(slotW * (xv > 0 ? 0.13 : 0.2), hmax * 0.2), d = w * lerp(0.85, 1.55, ease(xv));
  const ank = { kern: [cx, cy], rand: [cx + r * 0.72, cy - r * 0.72], paren: [], n, hmax };
  // posities
  let yy = cy - (rijMax.reduce((s, v) => s + v, 0) * hmax + gap * (rows - 1)) / 2; const P = [];
  for (let ri = 0; ri < rows; ri++) { const ids = []; for (let k = ri * cols; k < Math.min(n, ri * cols + cols); k++) ids.push(k); const rh = rijMax[ri] * hmax;
    ids.forEach((k, j) => { const px = cx + (j - (ids.length - 1) / 2) * slotW, h = lens[k] * hmax, py = yy + h * 0.38 + (rh - h) * 0.15;
      P.push({ k, x: px, y: py, h }); ank.paren.push({ midden: [px, py], vader: [px - d, py], moeder: [px + d, py] }); });
    yy += rh + gap; }
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  _b6kern(ctx, cx, cy, r, 1, { stip: leeg || u > 0.5 });
  if (!leeg) { ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, r - 3, (r - 3) * 0.94, 0, 0, 6.283); ctx.clip();
    P.forEach(p => [0, 1].forEach(m => { const kl = grijs ? B6.chrom : (m ? B6.moeder : B6.vader), xx = p.x + (m ? d : -d);
      const gn = o.gen && o.gen.paar === p.k ? o.gen.p : null, li = licht === p.k;
      if (u < 0.999) { ctx.save(); ctx.globalAlpha *= 1 - clamp(u * 2.2, 0, 1); chromosoom(ctx, xx, p.y, p.h, { x: xv, w, kleurHex: kl, gen: gn, licht: li }); ctx.restore(); }
      if (u > 0.01) { // losse draad: begint op de plek van het chromosoom en kronkelt rustig door de kern
        const seed = p.k * 2 + m, Lr = p.h * lerp(1, 4.2, u), stp = 40, st = Lr / stp; let px = xx, py = p.y - p.h * 0.38, an = Math.PI / 2 + u * (hash(seed * 3 + 1) - 0.5) * 6.283;
        ctx.save(); ctx.globalAlpha *= clamp(u * 2.2, 0, 1) * lerp(1, 0.85, u); ctx.strokeStyle = grijs ? B6.chrom : _b6mix(kl, B6.chrom, 0.3); ctx.lineWidth = lerp(w * 0.7, Math.max(1.8, r * 0.009), Math.sqrt(u)); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(px, py);
        for (let j = 0; j < stp; j++) { an += u * (0.3 * Math.sin(j * 0.47 + seed * 1.3 + t * 0.12) + 0.2 * Math.sin(j * 0.19 + seed * 2.7));
          const dx = px - cx, dy = py - cy; if (Math.hypot(dx, dy) > r * 0.78) { const naar = Math.atan2(-dy, -dx); let d = naar - an; d = Math.atan2(Math.sin(d), Math.cos(d)); an += d * 0.3; }
          px += Math.cos(an) * st; py += Math.sin(an) * st; ctx.lineTo(px, py); }
        ctx.stroke(); ctx.restore(); }
    }));
    ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- gedeelde motor voor de delingsschema's ----------
// KF: [{cel:[{x,y,rx,ry}], kern:[{x,y,r,a}], chr:[{x,y,b,a,hk}]}] (relatief: x,y,rx,ry,r in R, rond (0,0)); CH: [{kl, h, kant, gen}]
function _b6deling(ctx, o, KF, CH, R) {
  const cx = o.x == null ? 960 : o.x, cy = o.y == null ? 470 : o.y, a = o.a == null ? 1 : o.a; const [i, u] = _b6stand(o.fase || 0, KF.length), K0 = KF[i], K1 = KF[i + 1];
  const L = (p, q, k) => lerp(p[k], q[k], u) ;
  const cel = K0.cel.map((c, j) => { const d = K1.cel[j]; return { x: cx + L(c, d, 'x') * R, y: cy + L(c, d, 'y') * R, rx: L(c, d, 'rx') * R, ry: L(c, d, 'ry') * R }; });
  const kern = K0.kern.map((c, j) => { const d = K1.kern[j]; return { x: cx + L(c, d, 'x') * R, y: cy + L(c, d, 'y') * R, r: L(c, d, 'r') * R, a: L(c, d, 'a') }; });
  const chr = K0.chr.map((c, j) => { const d = K1.chr[j]; return { x: cx + L(c, d, 'x') * R, y: cy + L(c, d, 'y') * R, b: L(c, d, 'b'), a: L(c, d, 'a'), hk: L({ hk: c.hk || 0 }, { hk: d.hk || 0 }, 'hk') }; });
  const stap = i + (u > 0.5 ? 1 : 0);
  if (a > 0.01) { ctx.save(); ctx.globalAlpha *= a;
    _b6cellen(ctx, cel, 1);
    // kernen: samenvallende kernen één keer tekenen
    kern.forEach((k, j) => { if (kern.some((m, q) => q < j && Math.abs(m.x - k.x) < 0.5 && Math.abs(m.y - k.y) < 0.5)) return; _b6kern(ctx, k.x, k.y, k.r, k.a, { seed: 4 + j }); });
    const gens = []; chr.forEach((c, j) => { if (c.a <= 0.01) return; const s = CH[j]; ctx.save(); ctx.globalAlpha *= c.a; ctx.translate(c.x, c.y); ctx.rotate(c.hk);
      const g = _b6staaf(ctx, s.h * R, s.w * R, 0.38, s.kant, c.b, s.kl, { gen: o.gen ? s.gen : null }); ctx.restore(); });
    ctx.restore(); }
  const uniek = (arr) => arr.filter((p, j) => !arr.some((q, k) => k < j && Math.hypot(q.x - p.x, q.y - p.y) < 1)).map(p => [p.x, p.y]);
  return { stap, cel: [cx, cy], cellen: uniek(cel), kernen: uniek(kern.filter(k => k.a > 0.5)), evenaar: [cx, cy], chrom: chr.map((c, j) => ({ x: c.x, y: c.y, kleur: CH[j].naam, paar: CH[j].paar })), R };
}
// chromatiden-lijst: 4 chromosomen (lang vader, lang moeder, kort vader, kort moeder) × 2 zusters (kant −1 / +1)
function _b6vier(hL, hK, w) { const out = []; [['vader', 'lang', hL], ['moeder', 'lang', hL], ['vader', 'kort', hK], ['moeder', 'kort', hK]].forEach(([nm, paar, h]) => [-1, 1].forEach(k => out.push({ kl: _b6kl(nm), naam: nm, paar, h, w, kant: k, gen: paar === 'lang' ? 0.25 : null }))); return out; }

// ---------- celdelingSchema ----------
function celdelingSchema(ctx, o = {}) {
  const R = o.R || 240, hL = 0.5, hK = 0.32, w = 0.085, CH = _b6vier(hL, hK, w);
  const yc = h => -h * (0.5 - 0.38); // y van het centromeer als het staafje rond y = 0 moet liggen
  const lay = (dx, xs, b, a2) => CH.map((c, j) => { const id = j >> 1; return { x: dx + xs[id], y: yc(id < 2 ? hL : hK), b, a: c.kant > 0 ? a2 : 1, hk: 0 }; });
  const rij = [0, 3, 1, 2], ry = []; { let y = -(2 * hL + 2 * hK + 3 * 0.04) / 2; rij.forEach(id => { const h = id < 2 ? hL : hK; ry[id] = y + h * 0.38; y += h + 0.04; }); }
  const een = { x: 0, y: 0, rx: 1.12, ry: 1 }, kern1 = { x: 0, y: 0, r: 0.66, a: 1 }, D = 1.18;
  const KF = [
    { cel: [een, een], kern: [kern1, kern1], chr: lay(0, [-0.32, -0.14, 0.14, 0.32], 0, 0) },
    { cel: [een, een], kern: [kern1, kern1], chr: lay(0, [-0.44, -0.2, 0.2, 0.44], 1, 1) },
    { cel: [{ x: 0, y: 0, rx: 1.02, ry: 1.1 }, { x: 0, y: 0, rx: 1.02, ry: 1.1 }], kern: [{ x: 0, y: 0, r: 0.66, a: 0 }, { x: 0, y: 0, r: 0.66, a: 0 }],
      chr: CH.map((c, j) => ({ x: 0, y: ry[j >> 1], b: 1, a: 1, hk: 0 })) },
    { cel: [{ x: -0.6, y: 0, rx: 1.0, ry: 0.92 }, { x: 0.6, y: 0, rx: 1.0, ry: 0.92 }], kern: [{ x: -0.62, y: 0, r: 0.3, a: 0 }, { x: 0.62, y: 0, r: 0.3, a: 0 }],
      chr: CH.map((c, j) => ({ x: c.kant * 0.68, y: ry[j >> 1] * 0.9, b: 0, a: 1, hk: 0 })) },
    { cel: [{ x: -D, y: 0, rx: 0.92, ry: 0.86 }, { x: D, y: 0, rx: 0.92, ry: 0.86 }], kern: [{ x: -D, y: 0, r: 0.58, a: 1 }, { x: D, y: 0, r: 0.58, a: 1 }],
      chr: CH.map((c, j) => { const id = j >> 1; return { x: c.kant * D + [-0.3, -0.13, 0.13, 0.3][id], y: yc(id < 2 ? hL : hK), b: 0, a: 1, hk: 0 }; }) }
  ];
  const ank = _b6deling(ctx, o, KF, CH, R), cx = o.x == null ? 960 : o.x, cy = o.y == null ? 470 : o.y;
  ank.links = [cx - D * R, cy]; ank.rechts = [cx + D * R, cy];
  return ank;
}

// ---------- reductiedelingSchema ----------
function reductiedelingSchema(ctx, o = {}) {
  const R = o.R || 200, hL = 0.5, hK = 0.32, w = 0.085, CH = _b6vier(hL, hK, w);
  const yc = h => -h * (0.5 - 0.38), yL = -0.36, yK = 0.22;
  const lay = (xs, b, a2) => CH.map((c, j) => { const id = j >> 1; return { x: xs[id], y: yc(id < 2 ? hL : hK), b, a: c.kant > 0 ? a2 : 1, hk: 0 }; });
  const C1 = { x: 0, y: 0, rx: 1.12, ry: 1 }, k0 = { x: 0, y: 0, r: 0.66, a: 1 }, kw = (x, r = 0.4) => ({ x, y: 0, r, a: 0 });
  // chromosoom → cel na de eerste deling: lang vader en kort moeder links (−), lang moeder en kort vader rechts (+)
  const kantI = [-1, 1, 1, -1], XL = 1.9, XF = [-2.85, -0.95, 0.95, 2.85];
  const cel5 = XF.map(x => x * 0.55 + (x < 0 ? -XL : XL) * 0.45);
  const KF = [
    { cel: [C1, C1, C1, C1], kern: [k0, k0, k0, k0], chr: lay([-0.32, -0.14, 0.14, 0.32], 0, 0) },
    { cel: [C1, C1, C1, C1], kern: [k0, k0, k0, k0], chr: lay([-0.44, -0.2, 0.2, 0.44], 1, 1) },
    { cel: [0, 1, 2, 3].map(() => ({ x: 0, y: 0, rx: 1.06, ry: 1.06 })), kern: [kw(0, 0.66), kw(0, 0.66), kw(0, 0.66), kw(0, 0.66)],
      chr: CH.map((c, j) => { const id = j >> 1; return { x: kantI[id] * 0.15, y: id < 2 ? yL : yK, b: 1, a: 1, hk: 0 }; }) },
    { cel: [-1, -1, 1, 1].map(s => ({ x: s * XL, y: 0, rx: 0.9, ry: 0.88 })), kern: [kw(-XL), kw(-XL), kw(XL), kw(XL)],
      chr: CH.map((c, j) => { const id = j >> 1; return { x: kantI[id] * XL + (id < 2 ? -0.2 : 0.2), y: id < 2 ? yL : yK, b: 1, a: 1, hk: 0 }; }) },
    { cel: [-1, -1, 1, 1].map(s => ({ x: s * XL, y: 0, rx: 0.86, ry: 0.94 })), kern: [kw(-XL), kw(-XL), kw(XL), kw(XL)],
      chr: CH.map((c, j) => { const id = j >> 1; return { x: kantI[id] * XL, y: id < 2 ? yL : yK, b: 1, a: 1, hk: 0 }; }) },
    { cel: cel5.map(x => ({ x, y: 0, rx: 0.74, ry: 0.74 })), kern: cel5.map(x => kw(x)),
      chr: CH.map((c, j) => { const id = j >> 1; return { x: kantI[id] * XL + c.kant * 0.5, y: (id < 2 ? yL : yK) * 0.9, b: 0, a: 1, hk: 0 }; }) },
    { cel: XF.map(x => ({ x, y: 0, rx: 0.62, ry: 0.6 })), kern: XF.map(x => ({ x, y: 0, r: 0.44, a: 1 })),
      chr: CH.map((c, j) => { const id = j >> 1, cel = kantI[id] * XL + c.kant * 0.95, lang = id < 2; return { x: cel + (lang ? -0.11 : 0.11), y: yc(lang ? hL : hK), b: 0, a: 1, hk: 0 }; }) }
  ];
  const ank = _b6deling(ctx, o, KF, CH, R); const cx = o.x == null ? 960 : o.x, cy = o.y == null ? 470 : o.y;
  ank.gameten = XF.map(x => [cx + x * R, cy]);
  return ank;
}

// ---------- zaadcel ----------
function zaadcel(ctx, x, y, s, o = {}) {
  const { a = 1, t = 0, hoek = 0, zwem = 1, kern = true } = o, staartA = o.staartA == null ? 1 : o.staartA;
  const kopL = 5 * s, kopB = 3 * s, midL = 5 * s, staartL = 45 * s, tot = midL + staartL;
  const ank = { kop: [x, y], kern: _b6rot(x, y, -kopL * 0.08, 0, hoek), staart: _b6rot(x, y, -kopL / 2 - tot, 0, hoek), lengte: kopL + tot };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (staartA > 0.01) { ctx.save(); ctx.globalAlpha *= staartA; const golf = 0.45 * staartL, ph = t * 9;
    const pts = []; for (let i = 0; i <= 48; i++) { const d = i / 48 * tot, amp = zwem * (0.15 + 3.4 * Math.pow(d / tot, 1.3)) * s; pts.push([-kopL * 0.46 - d, Math.sin(d / golf * 6.283 - ph) * amp]); }
    for (let i = 1; i < pts.length; i++) { const d = i / 48 * tot; ctx.strokeStyle = B6.zaad; ctx.lineWidth = d < midL ? Math.max(1.5, 1.1 * s) : Math.max(1, lerp(0.7 * s, 0.22 * s, (d - midL) / staartL));
      ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
    ctx.restore(); }
  // kop: platte peddel (van boven), lichte kap vooraan
  ctx.beginPath(); ctx.ellipse(0, 0, kopL / 2, kopB / 2, 0, 0, 6.283); shape(ctx, B6.zaad, B6.zaadR, Math.max(1, s * 0.12));
  if (kern && s >= 2) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, kopL / 2, kopB / 2, 0, 0, 6.283); ctx.clip(); ctx.beginPath(); ctx.ellipse(-kopL * 0.08, 0, kopL * 0.34, kopB * 0.36, 0, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.restore(); }
  ctx.restore();
  return ank;
}

// ---------- eicel ----------
function eicel(ctx, x, y, r, o = {}) {
  const { a = 1, krans = false, dicht = 0 } = o, kp = o.kern === false ? null : (o.kern || [0.18, -0.14]), kr = (o.kernR || 0.22) * r, lr = r * 1.12;
  const ank = { eicel: [x, y], kern: kp ? [x + kp[0] * r, y + kp[1] * r] : null, rand: [x + lr * 0.72, y - lr * 0.72], laag: lr, r };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  if (krans) { const n = 40; for (let k = 0; k < n; k++) { const an = (k + 0.3 * (hash(k * 3 + 1) - 0.5)) / n * 6.283, cr = r * (0.075 + 0.015 * hash(k * 7)), rr = lr + cr * 0.95;
      ctx.beginPath(); ctx.ellipse(x + Math.cos(an) * rr, y + Math.sin(an) * rr, cr * 1.2, cr * 0.85, an, 0, 6.283); shape(ctx, rgba(B6.krans, 0.38), rgba(B6.krans, 0.7), 1); } }
  // glazige laag
  ctx.beginPath(); ctx.arc(x, y, lr, 0, 6.283); ctx.fillStyle = rgba(B6.laag, 0.1 + 0.12 * dicht); ctx.fill(); ctx.strokeStyle = rgba(B6.laag, 0.45 + 0.4 * dicht); ctx.lineWidth = 1.5 + 2.5 * dicht; ctx.stroke();
  // de cel zelf (blok-2-stijl)
  blob(ctx, x, y, r, r, 0.012, 7, 0); ctx.fillStyle = B6.ei; ctx.fill();
  ctx.save(); blob(ctx, x, y, r - 8, r - 8, 0.012, 7, 0); ctx.clip(); ctx.fillStyle = rgba(C.oker, 0.22);
  for (let i = 0; i < Math.round(r * 0.9); i++) { const an = hash(i * 13 + 2) * 6.283, d = Math.sqrt(hash(i * 13 + 4)) * r; const px = x + Math.cos(an) * d, py = y + Math.sin(an) * d;
    if (kp && Math.hypot(px - ank.kern[0], py - ank.kern[1]) < kr + 8) continue; ctx.beginPath(); ctx.arc(px, py, Math.max(1.5, r * 0.009), 0, 6.283); ctx.fill(); }
  ctx.restore();
  membrane(ctx, x, y, r, r, C.er, 0.012, 7, 0);
  if (kp) _b6kern(ctx, ank.kern[0], ank.kern[1], kr, 1, { seed: 9 });
  ctx.restore();
  return ank;
}

// ---------- bevruchting ----------
function bevruchting(ctx, o = {}) {
  const { a = 1, t = 0, chrom = 0 } = o, X = o.x == null ? 1180 : o.x, Y = o.y == null ? 470 : o.y, r = o.r || 270, s = r / 50, f = clamp(o.fase || 0, 0, 1);
  const lr = r * 1.12, dicht = ease(clamp((f - 0.5) / 0.1, 0, 1));
  const kern0 = [X + 0.18 * r, Y - 0.14 * r], kr = 0.22 * r;
  // zaadcellen: eindhoek op de glazige laag (links), de winnaar is nr. 0
  const hoeken = [Math.PI * 0.97, Math.PI * 0.86, Math.PI * 1.08, Math.PI * 0.76, Math.PI * 1.18], vert = [0, 0.05, 0.02, 0.09, 0.07];
  const ank = { eicel: [X, Y], eikern: kern0, zaadkern: null, kern: null, winnaar: null, zaadcellen: [] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  const ea = eicel(ctx, X, Y, r, { kern: false, dicht });
  // kernen
  const reis = ease(clamp((f - 0.6) / 0.25, 0, 1)), smelt = ease(clamp((f - 0.85) / 0.13, 0, 1));
  const ingang = [X + Math.cos(hoeken[0]) * r * 0.86, Y + Math.sin(hoeken[0]) * r * 0.86];
  const doel = [kern0[0] - kr * 1.55, kern0[1] + kr * 0.15], zk = [lerp(ingang[0], doel[0], reis), lerp(ingang[1], doel[1], reis)];
  const zkr = lerp(1.6 * s, kr * 0.85, ease(clamp((f - 0.55) / 0.3, 0, 1)));
  const nieuw = [(kern0[0] + doel[0]) / 2 + kr * 0.2, (kern0[1] + doel[1]) / 2], nr = kr * 1.28;
  const ek = [lerp(kern0[0], nieuw[0], smelt), lerp(kern0[1], nieuw[1], smelt)], zk2 = [lerp(zk[0], nieuw[0], smelt), lerp(zk[1], nieuw[1], smelt)];
  ank.eikern = ek; ank.zaadkern = f >= 0.55 ? zk2 : null; ank.kern = smelt > 0.5 ? nieuw : null;
  const stokjes = (cx2, cy2, rr, kl, n, off = 0) => { if (!n) return; for (let i = 0; i < n; i++) { const an = (i + off) / n * 6.283 + 0.4, d = rr * 0.42; chromosoom(ctx, cx2 + Math.cos(an) * d, cy2 + Math.sin(an) * d * 0.9 + rr * 0.06, rr * 0.55, { kleurHex: kl, hoek: an + 1.2, w: Math.max(3, rr * 0.11) }); } };
  if (smelt < 1) { ctx.save(); ctx.globalAlpha *= 1 - smelt; _b6kern(ctx, ek[0], ek[1], kr, 1, { seed: 9 }); stokjes(ek[0], ek[1], kr, B6.moeder, chrom);
    if (f >= 0.55) { _b6kern(ctx, zk2[0], zk2[1], zkr, 1, { seed: 5, stip: zkr > 25 }); if (zkr > kr * 0.6) stokjes(zk2[0], zk2[1], zkr, B6.vader, chrom, 0.5); } ctx.restore(); }
  if (smelt > 0) { ctx.save(); ctx.globalAlpha *= smelt; const rr = lerp(kr, nr, smelt); _b6kern(ctx, nieuw[0], nieuw[1], rr, 1, { seed: 6 });
    if (chrom) { for (let i = 0; i < chrom * 2; i++) { const an = i / (chrom * 2) * 6.283 + 0.3, d = rr * 0.5; chromosoom(ctx, nieuw[0] + Math.cos(an) * d, nieuw[1] + Math.sin(an) * d * 0.9, rr * 0.42, { kleurHex: i % 2 ? B6.moeder : B6.vader, hoek: an + 1.4, w: Math.max(3, rr * 0.085) }); } }
    ctx.restore(); }
  // zaadcellen (buiten), van links aangezwommen
  const zwemU = ease(clamp(f / 0.45, 0, 1));
  hoeken.forEach((hk, i) => { const eind = [X + Math.cos(hk) * (lr + 2.5 * s), Y + Math.sin(hk) * (lr + 2.5 * s)];
    const start = [X + Math.cos(hk) * (lr + r * 1.7) - r * 0.3, Y + Math.sin(hk) * (lr + r * 0.9) + (hash(i * 9) - 0.5) * r * 0.5];
    const u = clamp(zwemU * (1 + vert[i]) - vert[i], 0, 1); let p = [lerp(start[0], eind[0], u) + Math.sin(u * 7 + i) * s * 3 * (1 - u), lerp(start[1], eind[1], u) + Math.cos(u * 5 + i * 2) * s * 4 * (1 - u)];
    let ang = Math.atan2(eind[1] - start[1], eind[0] - start[0]) * (1 - u) + (hk + Math.PI) * u; let aa = 1, stA = 1;
    if (i === 0) { const binnen = ease(clamp((f - 0.45) / 0.12, 0, 1)); p = [lerp(p[0], ingang[0], binnen), lerp(p[1], ingang[1], binnen)]; stA = 1 - ease(clamp((f - 0.5) / 0.1, 0, 1)); aa = f >= 0.6 ? 0 : 1; ank.winnaar = p; }
    else aa = lerp(1, 0.35, ease(clamp((f - 0.55) / 0.2, 0, 1)));
    ank.zaadcellen.push(p);
    if (aa > 0.01) { if (i === 0 && f >= 0.45) { // kop gaat door de glazige laag: alleen de kop binnen tekenen boven de laag
        zaadcel(ctx, p[0], p[1], s, { t, hoek: ang, a: aa, staartA: stA, zwem: 1 }); }
      else zaadcel(ctx, p[0], p[1], s, { t: t + i * 0.37, hoek: ang, a: aa, zwem: lerp(1, 0.4, ease(clamp((f - 0.5) / 0.3, 0, 1))) }); } });
  ctx.restore();
  return ank;
}

// ---------- erwt, erwtPeul, erwtPlant ----------
function _b6erwtKl(k) { return k === 'groen' ? B6.groen : k === 'geel' || k == null ? B6.geel : k; }
function erwt(ctx, x, y, r, kleur, o = {}) {
  const { a = 1, rimpel = false, licht = false } = o, kl = _b6erwtKl(kleur), rand = licht ? C.goud : _b6mix(kl, '#000000', 0.35), lw = licht ? Math.max(3, r * 0.14) : Math.max(1, r * 0.08);
  const ank = { midden: [x, y], r };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  if (rimpel) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const an = i / 40 * 6.283, rr = r * (0.88 + 0.07 * Math.sin(an * 7 + 1) + 0.04 * Math.sin(an * 13)); const px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr * 0.94; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); shape(ctx, kl, rand, lw);
    if (r > 6) { ctx.strokeStyle = rgba(_b6mix(kl, '#000000', 0.4), 0.6); ctx.lineWidth = Math.max(1, r * 0.06); [[-0.4, -0.2, 0.5], [0.1, 0.3, 0.45], [0.3, -0.35, 0.35]].forEach(([dx, dy, l]) => { ctx.beginPath(); ctx.moveTo(x + dx * r, y + dy * r); ctx.quadraticCurveTo(x + (dx + l * 0.5) * r, y + (dy + 0.15) * r, x + (dx + l) * r, y + dy * r); ctx.stroke(); }); } }
  else { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); shape(ctx, kl, rand, lw); if (r > 5) { ctx.beginPath(); ctx.ellipse(x - r * 0.32, y - r * 0.34, r * 0.24, r * 0.17, -0.6, 0, 6.283); ctx.fillStyle = rgba('#FFFFFF', 0.3); ctx.fill(); } }
  ctx.restore(); return ank;
}
function erwtPeul(ctx, x, y, len, o = {}) {
  const { a = 1, hoek = 0, n = 6 } = o, open = o.open == null ? 1 : clamp(o.open, 0, 1), hb = len * 0.16;
  const er = len * 0.06, ank = { peul: [x, y], erwten: [], steel: _b6rot(x, y, -len * 0.56, 0, hoek) };
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, dx = (u - 0.5) * len * 0.78; ank.erwten.push(_b6rot(x, y, dx, Math.sin(u * Math.PI) * hb * 0.08, hoek)); }
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.lineJoin = 'round';
  const klep = (s, w) => { ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.bezierCurveTo(-len * 0.3, s * w * 1.25, len * 0.3, s * w * 1.25, len / 2, -w * 0.1); ctx.bezierCurveTo(len * 0.25, s * w * 0.35, -len * 0.25, s * w * 0.35, -len / 2, 0); ctx.closePath(); };
  const wO = hb * lerp(0.5, 1.15, open);
  // binnenkant (bleek) tussen de kleppen
  ctx.beginPath(); ctx.ellipse(0, 0, len * 0.46, hb * 0.55 * open + 1, 0, 0, 6.283); ctx.fillStyle = B6.peulIn; ctx.fill();
  klep(-1, wO); shape(ctx, '#8FC27A', _b6mix('#8FC27A', '#000000', 0.35), Math.max(1, len * 0.012));
  klep(1, wO); shape(ctx, '#7DB46A', _b6mix('#7DB46A', '#000000', 0.35), Math.max(1, len * 0.012));
  ctx.strokeStyle = B6.stengel; ctx.lineWidth = Math.max(1.5, len * 0.025); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(-len * 0.56, -hb * 0.1, -len * 0.6, -hb * 0.5); ctx.stroke();
  ctx.restore();
  if (open > 0.2) { ctx.save(); ctx.globalAlpha *= a * clamp((open - 0.2) / 0.3, 0, 1); ank.erwten.forEach((p, i) => { const k = Array.isArray(o.kleur) ? o.kleur[i % o.kleur.length] : o.kleur; erwt(ctx, p[0], p[1], er, k); }); ctx.restore(); }
  return ank;
}
function erwtPlant(ctx, x, yb, h, o = {}) {
  const { a = 1, t = 0, kleur = 'geel', grond = true, stok = false } = o, ps = o.peulSchaal || 1;
  const sway = Math.sin(t * 0.9 + x * 0.01) * h * 0.008;
  // stengel: licht zigzag bij de knopen
  const knopen = 7, St = []; for (let i = 0; i <= knopen; i++) { const u = i / knopen; St.push([x + (i % 2 ? 1 : -1) * h * 0.018 * (i > 0 ? 1 : 0) + sway * u * u * 2, yb - u * h * 0.97]); }
  const pt = (u) => { const f = u * knopen, i = Math.min(knopen - 1, Math.floor(f)), v = f - i; return [lerp(St[i][0], St[i + 1][0], v), lerp(St[i][1], St[i + 1][1], v)]; };
  const peulLen = h * 0.08 * ps, er = peulLen * 0.06;
  const open = pt(0.42), pO = [open[0] + h * 0.1, open[1] + peulLen * 0.55];
  const ank = { plant: [x, yb - h * 0.5], top: St[knopen], bloem: null, peul: pO, erwten: [], wortel: [x, yb + h * 0.03], grond: [x, yb] };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (stok) { ctx.strokeStyle = '#C9B07A'; ctx.lineWidth = Math.max(3, h * 0.012); ctx.beginPath(); ctx.moveTo(x + h * 0.04, yb + h * 0.02); ctx.lineTo(x + h * 0.04, yb - h * 1.02); ctx.stroke(); }
  if (grond) { ctx.beginPath(); ctx.ellipse(x, yb + h * 0.01, h * 0.2, h * 0.035, 0, Math.PI, 0); ctx.closePath(); shape(ctx, '#5A4030', '#7A5A44', 1.5); }
  ctx.strokeStyle = B6.stengel; ctx.lineWidth = Math.max(2, h * 0.012); ctx.beginPath(); St.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  const blaadje = (bx, by, rx, ry, an, kl = B6.blad) => { ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, an, 0, 6.283); shape(ctx, kl, B6.bladD, 1.2); };
  const rank = (bx, by, s, L) => { ctx.strokeStyle = B6.stengel; ctx.lineWidth = Math.max(1, h * 0.004); ctx.beginPath(); ctx.moveTo(bx, by); let px = bx, py = by, an = -Math.PI / 2 + s * 0.6; for (let k = 0; k < 14; k++) { an += s * (0.12 + k * 0.035); px += Math.cos(an) * L / 14; py += Math.sin(an) * L / 14; ctx.lineTo(px, py); } ctx.stroke(); };
  // knopen: steunblaadjes + samengesteld blad (2 paar blaadjes + rank), om en om links/rechts
  for (let i = 1; i < knopen; i++) { const p = St[i], s = i % 2 ? 1 : -1, sw = Math.sin(t * 1.1 + i) * h * 0.004;
    blaadje(p[0] + s * h * 0.03, p[1] + h * 0.012, h * 0.035, h * 0.022, s * 0.5, '#7DBA86'); blaadje(p[0] - s * h * 0.022, p[1] + h * 0.016, h * 0.026, h * 0.017, -s * 0.5, '#7DBA86');
    const L = h * 0.2, ex = p[0] + s * L, ey = p[1] - h * 0.06 + sw; ctx.strokeStyle = B6.stengel; ctx.lineWidth = Math.max(1.2, h * 0.006); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + s * L * 0.5, p[1] - h * 0.05, ex, ey); ctx.stroke();
    [0.38, 0.72].forEach((u, k) => { const bx = lerp(p[0], ex, u), by = lerp(p[1], ey, u) - h * 0.02 * Math.sin(u * Math.PI); blaadje(bx, by - h * 0.028, h * 0.03, h * 0.018, s * 0.5 - 0.9 * s, B6.blad); blaadje(bx, by + h * 0.026, h * 0.03, h * 0.018, s * 0.5 + 0.9 * s, B6.blad); });
    rank(ex, ey, s, h * 0.08); }
  // bloemen (wit, vlinderbloem) bovenaan
  const vb = (bx, by, r, rot) => { ctx.save(); ctx.translate(bx, by); ctx.rotate(rot); ctx.beginPath(); ctx.ellipse(0, -r * 0.35, r * 0.85, r * 0.7, 0, 0, 6.283); shape(ctx, '#F2F2EE', '#C9CFC4', 1.2); ctx.beginPath(); ctx.ellipse(-r * 0.3, r * 0.25, r * 0.4, r * 0.34, -0.4, 0, 6.283); shape(ctx, '#E4E8DE', '#C9CFC4', 1.2); ctx.beginPath(); ctx.ellipse(r * 0.3, r * 0.25, r * 0.4, r * 0.34, 0.4, 0, 6.283); shape(ctx, '#E4E8DE', '#C9CFC4', 1.2); ctx.restore(); };
  { const p = St[knopen]; blaadje(p[0] - h * 0.022, p[1] + h * 0.01, h * 0.022, h * 0.013, 0.7, '#8CC796'); blaadje(p[0] + h * 0.02, p[1] + h * 0.016, h * 0.02, h * 0.012, -0.6, '#8CC796'); rank(p[0], p[1], 1, h * 0.05); }
  const b1 = pt(0.86), b2 = pt(0.74);
  ctx.strokeStyle = B6.stengel; ctx.lineWidth = Math.max(1, h * 0.005); ctx.beginPath(); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b1[0] - h * 0.07, b1[1] - h * 0.01); ctx.moveTo(b2[0], b2[1]); ctx.lineTo(b2[0] + h * 0.075, b2[1]); ctx.stroke();
  vb(b1[0] - h * 0.07, b1[1] - h * 0.01, h * 0.036, -0.4); vb(b2[0] + h * 0.075, b2[1] + h * 0.005, h * 0.034, 0.5);
  ank.bloem = [b1[0] - h * 0.07, b1[1] - h * 0.01];
  // dichte peulen (hangend) + één open peul
  const dicht = (pp, s) => { ctx.save(); ctx.translate(pp[0], pp[1]); ctx.rotate(s * 1.25); ctx.beginPath(); ctx.ellipse(peulLen * 0.5, 0, peulLen * 0.5, peulLen * 0.13, 0, 0, 6.283); shape(ctx, '#8FC27A', B6.bladD, 1.2); ctx.restore(); };
  const p1 = pt(0.3), p2 = pt(0.56); dicht([p1[0] - h * 0.01, p1[1]], 1.6); dicht([p2[0] - h * 0.01, p2[1]], 1.75);
  ctx.strokeStyle = B6.stengel; ctx.lineWidth = Math.max(1.2, h * 0.006); ctx.beginPath(); ctx.moveTo(open[0], open[1]); ctx.quadraticCurveTo(open[0] + h * 0.05, open[1] - h * 0.01, pO[0] - peulLen * 0.5, pO[1] - peulLen * 0.25); ctx.stroke();
  const pa = erwtPeul(ctx, pO[0], pO[1], peulLen, { kleur, hoek: 0.35 }); ank.erwten = pa.erwten;
  ctx.restore();
  return ank;
}

// ---------- allelChip ----------
function allelChip(ctx, x, y, letter, o = {}) {
  const { a = 1, vorm = 'rond', licht = false } = o, r = o.r || 30, kl = o.kleur ? _b6kl(o.kleur) : C.goud, w = vorm === 'pil' ? r * 1.5 : r;
  const ank = { midden: [x, y], links: [x - w, y], rechts: [x + w, y], boven: [x, y - r], onder: [x, y + r], r };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a;
  if (vorm === 'pil') roundRect(ctx, x - w, y - r, w * 2, r * 2, r); else { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); }
  shape(ctx, kl, _b6mix(kl, '#000000', 0.4), Math.max(1.5, r * 0.07));
  if (licht) { ctx.beginPath(); if (vorm === 'pil') roundRect(ctx, x - w - 6, y - r - 6, w * 2 + 12, r * 2 + 12, r + 6); else ctx.arc(x, y, r + 6, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }
  const px = Math.round(r * 1.6), lum = _b6hex(kl).reduce((s, v, i) => s + v * [0.299, 0.587, 0.114][i], 0);
  ctx.font = fTekst(px, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = lum > 120 ? '#121A26' : C.text;
  const m = ctx.measureText(letter), hy = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; ctx.fillText(letter, x, y + hy);
  ctx.restore();
  return ank;
}

// ---- blok 7 Samenleven
// ===== Basis biologie, blok 7 'Samenleven': gedeelde reekstekeningen (11 dec 2026) =====
// Voor 7.1 Ecosysteem: biotisch en abiotisch · 7.2 Voedselketens, -webben en kringlopen · 7.3 Evolutie: variatie en selectie.
// Rode draad: de poel in het park (± 10 m breed). Geen tekst in deze functies: namen zet de filmhelper met naamBij() op de ankers.
// Alle functies: o.a (0..1, doorzichtigheid van het geheel, alleen voor in- en uitfaden), o.t (seconden, rustige beweging).
// Geen gloed, geen verloop, geen omlijning in zwart (Part C). Ankers zijn [x, y] in schermpixels, tenzij anders vermeld.
// Elk organisme geeft ook ank.box = [x0, y0, x1, y1] terug (ook bij o.a = 0), zodat je het ergens in kunt passen.
//
// KLEUREN (const B7; reeksbrief SERIES COLOURS):
//   levend = groen (B7.plant, C.groen) · niet-levend (water, licht, temperatuur, bodem) = teal/blauwgrijs (B7.abio = C.teal, B7.abioD)
//   voedselpijl 'wordt gegeten door' = goud (C.goud), pijlpunt bij de eter · rol-rand: producent groen, consument koraal, reducent oker (B7.rol)
//   koolstofdioxide grijze stipjes (B7.co2 '#9AA3B2') · mineralen blauwgrijs (B7.mineraal) · variatie/selectie: de eigenschap in focus goud
//   water B7.water (gedempt #2E6FBF), modder B7.modder, grond B7.grond · dieren in echte, gedempte tinten (oker/bruin/grijs), nooit paars.
//
// SCHAAL: bij alle organismen is s = px per cm (echte maat). Voorbeelden bij s = 20: kikker ± 160 px, libel ± 130 px, waterkever ± 70 px.
//   Een reiger (90 cm) bij s = 5 is 450 px hoog; een kikker op die schaal maar 40 px: zet kleine dieren in een eigen kader of zoom.
//   poel() geeft zijn eigen schaal terug (ank.schaal = px per cm) zodat riet, mensen en dieren in de poel op echte maat staan.
//
// API
// poel(ctx, x, y, w, h, o) → ankers          Macro. (x, y, w, h) = kader waarbinnen de poel getekend wordt (lucht tekent de film zelf).
//   o.doorsnede true: zijaanzicht (dwarsdoorsnede) met oevers, water, modderbodem, ondergedoken waterplanten en riet in de ondiepe rand
//     (water ± 10 m breed: o.breedte in m, standaard 10; o.diepte in m, standaard 1,5; zelfde schaal horizontaal en verticaal).
//   o.doorsnede false (standaard): schuin vooraanzicht, ovale poel met oever, riet aan de achterkant, waterlelieblad, kroos.
//   o.seizoen 'zomer' (standaard) | 'lente' (jong riet + oude stengels, fris groen) | 'herfst' (riet geelbruin, blad op het water)
//     | 'winter' (ijslaag, kale oever, strokleurig riet, geen kroos, planten afgestorven)
//   o.kroos 0..1 (deel van het wateroppervlak met kroos; standaard 0,3; in de winter 0; in de doorsnede minstens 16 px/cm getekend = vergroot, anders onzichtbaar) · o.blad 0..1 (dode bladeren op de bodem; schuin: drijvend)
//   o.riet (standaard true) · o.planten (standaard true: ondergedoken waterplanten) · o.grond (schuin, standaard true: grasvlak vanaf de horizon) · o.t (riet en planten wiegen zacht) · o.a
//   Ankers: schaal (px per cm), oppervlak (y van het water), water, bodem, modder, oeverL, oeverR, rietL, rietR (top van een rietpluim),
//     kroos, ijs, plant (top van een waterplant), winterplek (in de modder, voor kikker 'winterrust'), randen [xLinks, xRechts] van het water.
//     Schuin ook: voor, achter (randen van het water), lelie.
// zonIcoon(ctx, x, y, s, o) · thermometerIcoon(ctx, x, y, s, o) · waterdruppelIcoon(ctx, x, y, s, o) · bodemIcoon(ctx, x, y, s, o) → ankers
//   Abiotische factoren als rond icoon (Schema). (x, y) = midden, s = doorsnede in px (± 90–160).
//   Rond plaatje (#2A3A58) met teal rand en het teken in teal/blauwgrijs (niet-levend). o.plaatje false = alleen het teken
//   · o.kleur (teken en rand) · o.licht (gouden rand: in focus) · o.a.  thermometerIcoon: o.waarde 0..1 (hoogte van de vloeistof, standaard 0,55).
//   zonIcoon: o.t laat de stralen heel rustig draaien. Ankers: midden, r, boven, onder, links, rechts.
// kikker(ctx, x, y, s, o) → ankers          Bruine kikker (± 8 cm kop-romp), zijaanzicht naar rechts (o.kijk −1 = naar links).
//   (x, y) = grondpunt onder het midden. o.pose 'zit' (standaard) | 'zwem' (horizontaal, o.t = trapcyclus) | 'winterrust' (ingedoken,
//   poten strak tegen het lijf, ogen half dicht, donkerder) · o.a.  Kenmerken: donkere 'masker'-vlek achter het oog, gouden oog met
//   liggende pupil, lichte rugrand, zwemvliezen. Ankers: kop, oog, lijf, poot (achterpoot), box.
// libel(ctx, x, y, s, o) → ankers           Glazenmaker (± 6,5 cm lang, spanwijdte ± 9 cm), van boven. (x, y) = midden borststuk.
//   o.hoek (rad, 0 = kop naar rechts) · o.vlieg 0..1 (vleugelslag zichtbaar via o.t) · o.a.  Ankers: kop, lijf, staart, vleugel, box.
// reiger(ctx, x, y, s, o) → ankers          Blauwe reiger (± 90 cm hoog), zijaanzicht naar rechts. (x, y) = grondpunt tussen de voeten.
//   o.pose 'staan' (standaard; S-hals) | 'vang' (hals gestrekt naar voren-onder, snavel naar het water); o.vang 0..1 = tussenstand
//   (voor een vangbeweging; overschrijft o.pose) · o.kijk · o.t (ademt) · o.a.  Ankers: kop, snavel (punt), oog, lijf, poten, box.
// waterkever(ctx, x, y, s, o) → ankers      Geelgerande watertor (± 3,5 cm), van boven. o.hoek · o.t (zwempoten slaan) · o.zwem (standaard true)
//   · o.a.  Ankers: kop, lijf, poot, box.
// waterslak(ctx, x, y, s, o) → ankers       Poelslak (huis ± 5 cm), zijaanzicht. (x, y) = onderkant van de voet. o.kijk · o.hoek (op een stengel)
//   · o.t · o.a.  Ankers: huis, kop, voet, box.
// muggenlarve(ctx, x, y, s, o) → ankers     Muggenlarve (± 8 mm), hangt schuin onder het wateroppervlak met de ademsifon omhoog.
//   (x, y) = punt van de sifon (op het wateroppervlak). o.kijk · o.t (kronkelt zacht) · o.a. Bij s ≥ 60 zichtbaar; anders in een zoom.
//   Ankers: kop, lijf, sifon, box.
// alg(ctx, x, y, r, o) → ankers             Micro (alleen in een zoomcirkel): eencellige groene alg. r = halve lengte van de cel in px.
//   o.soort 'zweep' (standaard: Chlamydomonas, ± 10 µm, twee zweepdraden, komvormig bladgroen, rode oogvlek) | 'bol' (Chlorella, rond, ± 5 µm)
//   · o.hoek · o.t (zweepdraden slaan) · o.a.  Ankers: cel, kern, bladgroen, oogvlek, zweep, box.
// schimmeldraden(ctx, x, y, w, h, o) → ankers   Micro: vertakte schimmeldraden (hyfen) die over een vlak (blad) groeien, vanaf de linkeronderhoek.
//   o.groei 0..1 (hoe ver ze zijn) · o.n (aantal startdraden, standaard 4) · o.dik (px, standaard 3) · o.seed · o.a.  Ankers: midden, tips [[x,y]].
// bacterien(ctx, x, y, w, h, o) → ankers    (ook als bacteriën(…)) Micro: losse bacteriën (staafjes en bolletjes, teal) in een vlak.
//   o.n (standaard 14) · o.L (lengte staafje in px, standaard 26) · o.t (bewegen zacht) · o.seed · o.a.  Ankers: midden, posities [[x,y]].
// kroos(ctx, x, y, s, o) → ankers           Eendenkroos (blaadje 3–4 mm, worteltje 1–2 cm). (x, y) = midden op het wateroppervlak.
//   o.w = breedte van het veld in px (0 = één plantje) · o.dicht 0..1 · o.aanzicht 'zij' (standaard: dunne blaadjes met hangende
//   worteltjes) | 'boven' (ovale blaadjes in groepjes) · o.seed · o.a.  Ankers: midden, box.
// riet(ctx, x, yb, s, o) → ankers           Riet (± 1,8 m), (x, yb) = voet. o.h (cm, standaard 180) · o.n (stengels in de pol, standaard 1)
//   · o.breed (px, spreiding van de pol) · o.seizoen (zie poel) · o.pluim (standaard true, niet in de lente) · o.t (wiegt) · o.a.
//   Ankers: top (pluim van de eerste stengel), voet, box.
// blad(ctx, x, y, s, o) → ankers            Dood eikenblad (± 10 cm). o.hoek · o.vergaan 0..1 (0 = vers gevallen, bruin; 0,5 = gaten,
//   donker; 1 = alleen nog stukjes nerf) · o.vers true (groen, aan de boom) · o.licht (gouden rand) · o.a.  Ankers: midden, steel, box.
// voedselPijl(ctx, van, naar, o) → ankers   Gouden pijl 'wordt gegeten door', van [x,y] (gegeten) naar [x,y] (eter), punt bij de eter.
//   o.marge (px van beide uiteinden af, standaard 0; of [begin, eind]) · o.krom (zijwaartse bocht in px) · o.u 0..1 (groeit van van naar naar)
//   · o.lw (standaard 5) · o.kleur (standaard goud) · o.a.  Ankers: begin, eind, midden.
// voedselWeb(ctx, knopen, pijlen, o) → ankers
//   knopen = [{ id, soort, rol, x, y, r }]; soort = 'kikker' | 'libel' | 'larve' (libellenlarve) | 'reiger' | 'waterkever' | 'waterslak' |
//   'muggenlarve' | 'alg' | 'kroos' | 'riet' | 'waterplant' | 'blad' | 'bacterie' | 'schimmel' | 'mot' | 'kever'; rol = 'producent' (groene rand)
//   | 'consument' (koraal) | 'reducent' (oker); r = straal in px (standaard 70). Knoop = rond plaatje met het organisme erin.
//   pijlen = [[vanId, naarId]] of [{ van, naar, krom }]: gouden voedselpijlen (van gegeten naar eter).
//   o.fase 0..1 (standaard 1): eerst verschijnen de knopen (0–0,35), daarna groeien de pijlen één voor één · o.licht = id of lijst ids
//   in focus (de rest 35 %; pijlen van/naar de focus blijven vol) · o.a.  Ankers: knopen {id: {midden, r, boven, onder, links, rechts}}, pijlen [{midden}].
// kringloopSchema(ctx, o) → ankers          Schema: producent → consument → reducent → mineralen + koolstofdioxide → producent, in een kring
//   (links, boven, rechts, onder; met de klok mee); de zon (licht = energie) staat erbuiten en straalt naar de producent.
//   o.x, o.y (midden, standaard 960, 470) · o.R (straal van de kring, standaard 300) · o.fase 0..1 (opbouw: producent 0–0,1, pijl 0,1–0,2,
//   consument –0,3, pijl –0,4, reducent –0,5, pijl –0,6, mineralen + CO2 –0,7, pijl terug –0,8, zon en licht 0,8–0,95)
//   · o.stof 0..1 of null: een goud omrand bolletje dat de kring rondgaat (één stof volgen) · o.dood (standaard false): extra pijl
//   producent → reducent (dode planten) · o.licht = knoopnaam in focus · o.t · o.a.
//   Pijl producent → consument is goud (wordt gegeten door); de andere stofpijlen neutraal #8FA0B5; licht teal golvend.
//   Ankers: producent, consument, reducent, mineralen, zon (elk {midden, r, naam}; naam = plek voor naamBij buiten de kring: producent align 'right', reducent/consument/mineralen 'left', zon 'center'), pijlen {pc, cr, rm, mp, licht, pr}.
// populatieRij(ctx, x, y, n, o) → ankers     Rij van n individuen van één soort met variatie in één eigenschap (kleur).
//   (x, y) = midden van de rij. o.soort 'mot' (standaard: berkenspanner van boven, spanwijdte ± 4,5 cm) | 'kever' (± 1 cm, van boven)
//   · o.s (px per cm, standaard 22 voor mot, 60 voor kever) · o.kleuren (lijst, per individu; korter = herhaald) · o.afstand (px tussen de
//   middens, standaard 1,25 × de breedte) · o.rijen (standaard 1; meer = raster) · o.weg = indices die weggevangen worden
//   · o.wegU 0..1 (0 = nog levend; 0–1 kruisje tekent zich / dier krimpt weg) · o.wegStijl 'kruis' (standaard: koraal kruis over het dier,
//   dier blijft vol zichtbaar) | 'weg' (dier krimpt tot niets; nooit doorzichtig) · o.licht = indices met gouden ring (eigenschap in focus)
//   · o.t (vleugels/poten bewegen heel licht) · o.a.  Ankers: posities [[x,y]], breedte, maat (px van één individu).
//
// Echte maten (reeksbrief): poel ± 10 m, riet 1,5–2 m, bruine kikker 7–9 cm, libel 5–7 cm, blauwe reiger ± 90 cm hoog, waterkever 3–4 cm,
// poelslak 4,5–6 cm, muggenlarve ± 8 mm, kroosblaadje 3–5 mm, eikenblad ± 10 cm, berkenspanner spanwijdte 4,5 cm, alg 5–50 µm, bacterie 1–2 µm.

const B7 = { abio: '#5BA4C9', abioD: '#8FB4C8', plaat: '#2A3A58', co2: '#9AA3B2', mineraal: '#8FB4C8', water: '#2A5F96', waterL: '#6E9CC8',
  ijs: '#BFD3E0', ijsR: '#E6EEF4', modder: '#5A4A34', modderL: '#6E5C44', grond: '#33291F', gras: '#4E7A52', grasD: '#3A5540',
  plant: '#5FA86E', plantD: '#447F52', plantL: '#7FC48F', riet: '#6FA676', rietD: '#4E7E58', pluim: '#8A6A5A',
  rol: { producent: '#7FC48F', consument: '#E07A5F', reducent: '#C9A35C' },
  seizoen: { zomer: { gras: '#4E7A52', riet: '#6FA676', plant: '#5FA86E', pluim: '#8A6A5A' }, lente: { gras: '#5E9A5E', riet: '#86C08A', plant: '#6FB67A', pluim: null },
    herfst: { gras: '#6E7A4A', riet: '#B39A5E', plant: '#7A8A4E', pluim: '#9A7E62' }, winter: { gras: '#5A6052', riet: '#C9B88A', plant: '#6A6250', pluim: '#B8AC94' } } };

// ---------- hulpjes (alleen voor dit blok) ----------
function _b7hex(h) { if (!h || h[0] !== '#') return [154, 163, 178]; const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function _b7mix(a, b, u) { const A = _b7hex(a), B = _b7hex(b); u = clamp(u, 0, 1); return '#' + [0, 1, 2].map(i => Math.round(A[i] + (B[i] - A[i]) * u).toString(16).padStart(2, '0')).join(''); }
const _b7d = (h, k = 0.3) => _b7mix(h, '#000000', k), _b7l = (h, k = 0.3) => _b7mix(h, '#FFFFFF', k);
// zachte gesloten/open lijn door punten; een punt [x, y, 1] is een scherpe hoek
function _b7glad(ctx, P, dicht = true) { const n = P.length; ctx.beginPath(); if (n < 2) return; const M = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (!dicht) { ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i < n - 1; i++) { const m = M(P[i], P[i + 1]); if (P[i][2]) { ctx.lineTo(P[i][0], P[i][1]); ctx.lineTo(m[0], m[1]); } else ctx.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]); } ctx.lineTo(P[n - 1][0], P[n - 1][1]); return; }
  const s = M(P[n - 1], P[0]); ctx.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const p = P[i], m = M(p, P[(i + 1) % n]); if (p[2]) { ctx.lineTo(p[0], p[1]); ctx.lineTo(m[0], m[1]); } else ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]); } ctx.closePath(); }
function _b7vul(ctx, P, fill, rand = null, lw = 1, dicht = true) { _b7glad(ctx, P, dicht); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (rand) { ctx.strokeStyle = rand; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } }
function _b7lijn(ctx, P, col, lw) { _b7glad(ctx, P, false); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
// buis langs een middellijn met breedtes per punt → omtrek
function _b7buis(P, W) { const L = [], R = [], n = P.length; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const nx = -dy / d, ny = dx / d, w = W[i] / 2; L.push([P[i][0] + nx * w, P[i][1] + ny * w]); R.push([P[i][0] - nx * w, P[i][1] - ny * w]); } return [...L, ...R.reverse()]; }
function _b7oog(ctx, x, y, r, iris = '#B8902E', o = {}) { const { pupil = 'liggend', dicht = 0 } = o; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = iris; ctx.fill(); ctx.strokeStyle = _b7d(iris, 0.5); ctx.lineWidth = r * 0.12; ctx.stroke();
  ctx.fillStyle = '#14100C'; ctx.beginPath(); if (pupil === 'liggend') ctx.ellipse(x, y, r * 0.62, r * 0.3, 0, 0, 6.283); else ctx.arc(x, y, r * 0.42, 0, 6.283); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.35, r * 0.16, 0, 6.283); ctx.fill();
  if (dicht > 0) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 1.02, 0, 6.283); ctx.clip(); ctx.fillStyle = o.lid || '#6A5A40'; ctx.fillRect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2 * dicht); ctx.restore(); } }
function _b7box(x, y, s, kijk, B) { const xs = [x + B[0] * s * kijk, x + B[2] * s * kijk]; return [Math.min(...xs), y + B[1] * s, Math.max(...xs), y + B[3] * s]; }
function _b7rotBox(x, y, s, hoek, B) { const c = Math.cos(hoek), si = Math.sin(hoek); const P = [[B[0], B[1]], [B[2], B[1]], [B[2], B[3]], [B[0], B[3]]].map(([u, v]) => [x + (u * c - v * si) * s, y + (u * si + v * c) * s]);
  return [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))]; }
const _b7T = (x, y, s, kijk, P) => [x + P[0] * s * kijk, y + P[1] * s];
function _b7kruis(ctx, x, y, r, u, col = C.koraal) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(4, r * 0.16); ctx.lineCap = 'round';
  const a = clamp(u * 2, 0, 1), b = clamp(u * 2 - 1, 0, 1); ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore(); }

// ---------- abiotische iconen ----------
function _b7icoonPlaat(ctx, x, y, s, o, teken) {
  const { a = 1, plaatje = true, licht = false } = o, kl = o.kleur || B7.abio, r = s / 2;
  const ank = { midden: [x, y], r, boven: [x, y - r], onder: [x, y + r], links: [x - r, y], rechts: [x + r, y] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (plaatje) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = B7.plaat; ctx.fill(); ctx.strokeStyle = licht ? C.goud : kl; ctx.lineWidth = licht ? Math.max(4, s * 0.04) : Math.max(2, s * 0.02); ctx.stroke(); }
  else if (licht) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = Math.max(3, s * 0.03); ctx.stroke(); }
  teken(kl, r); ctx.restore(); return ank;
}
function zonIcoon(ctx, x, y, s, o = {}) { return _b7icoonPlaat(ctx, x, y, s, o, (kl, r) => {
  const t = o.t || 0, r0 = r * 0.3; ctx.beginPath(); ctx.arc(x, y, r0, 0, 6.283); ctx.fillStyle = _b7mix(kl, B7.plaat, 0.55); ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = Math.max(2.5, r * 0.07); ctx.stroke();
  ctx.lineWidth = Math.max(2.5, r * 0.08); for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283 + t * 0.08, l0 = r0 + r * 0.14, l1 = r0 + r * (i % 2 ? 0.3 : 0.4); ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * l0, y + Math.sin(an) * l0); ctx.lineTo(x + Math.cos(an) * l1, y + Math.sin(an) * l1); ctx.stroke(); } }); }
function thermometerIcoon(ctx, x, y, s, o = {}) { return _b7icoonPlaat(ctx, x, y, s, o, (kl, r) => {
  const v = clamp(o.waarde == null ? 0.55 : o.waarde, 0, 1), bw = r * 0.13, top = y - r * 0.6, by = y + r * 0.42, br = r * 0.2;
  ctx.lineWidth = Math.max(2.5, r * 0.06); ctx.strokeStyle = kl;
  ctx.beginPath(); ctx.moveTo(x - bw, by - br * 0.7); ctx.lineTo(x - bw, top); ctx.arc(x, top, bw, Math.PI, 0); ctx.lineTo(x + bw, by - br * 0.7); ctx.arc(x, by, br, -Math.PI / 2 + 0.6, Math.PI * 1.5 - 0.6); ctx.closePath(); ctx.fillStyle = B7.plaat; ctx.fill(); ctx.stroke();
  const fl = _b7mix(kl, '#FFFFFF', 0.15), yv = lerp(by - br, top, v); ctx.fillStyle = fl; ctx.beginPath(); ctx.arc(x, by, br * 0.62, 0, 6.283); ctx.fill(); ctx.fillRect(x - bw * 0.45, yv, bw * 0.9, by - yv);
  ctx.lineWidth = Math.max(2, r * 0.04); for (let i = 0; i < 4; i++) { const yy = lerp(by - br * 1.5, top + bw, i / 3); ctx.beginPath(); ctx.moveTo(x + bw + r * 0.06, yy); ctx.lineTo(x + bw + r * (i % 3 === 0 ? 0.2 : 0.13), yy); ctx.stroke(); } }); }
function waterdruppelIcoon(ctx, x, y, s, o = {}) { return _b7icoonPlaat(ctx, x, y, s, o, (kl, r) => {
  const h = r * 1.1, top = y - h * 0.55, cy = y + h * 0.15, rr = h * 0.34;
  ctx.beginPath(); ctx.moveTo(x, top); ctx.bezierCurveTo(x + rr * 0.35, top + h * 0.25, x + rr, cy - rr * 0.6, x + rr, cy); ctx.arc(x, cy, rr, 0, Math.PI); ctx.bezierCurveTo(x - rr, cy - rr * 0.6, x - rr * 0.35, top + h * 0.25, x, top); ctx.closePath();
  ctx.fillStyle = _b7mix(kl, B7.plaat, 0.45); ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = Math.max(2.5, r * 0.06); ctx.stroke();
  ctx.strokeStyle = _b7l(kl, 0.45); ctx.lineWidth = Math.max(2, r * 0.05); ctx.beginPath(); ctx.arc(x, cy, rr * 0.62, Math.PI * 0.62, Math.PI * 0.95); ctx.stroke(); }); }
function bodemIcoon(ctx, x, y, s, o = {}) { return _b7icoonPlaat(ctx, x, y, s, o, (kl, r) => {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.98, 0, 6.283); ctx.clip();
  const yb = y - r * 0.08; // maaiveld
  ctx.fillStyle = _b7mix(kl, B7.plaat, 0.62); ctx.fillRect(x - r, yb, 2 * r, r * 1.1);
  ctx.strokeStyle = kl; ctx.lineWidth = Math.max(2.5, r * 0.06); ctx.beginPath(); ctx.moveTo(x - r, yb); ctx.lineTo(x + r, yb); ctx.stroke();
  ctx.lineWidth = Math.max(1.5, r * 0.035); ctx.strokeStyle = _b7mix(kl, B7.plaat, 0.35); ctx.beginPath(); ctx.moveTo(x - r, yb + r * 0.36); ctx.bezierCurveTo(x - r * 0.4, yb + r * 0.3, x + r * 0.3, yb + r * 0.44, x + r, yb + r * 0.36); ctx.stroke();
  [[-0.45, 0.17, 0.09], [0.1, 0.2, 0.07], [0.5, 0.13, 0.1], [-0.15, 0.58, 0.11], [0.42, 0.6, 0.08], [-0.6, 0.62, 0.07]].forEach(([dx, dy, rr], i) => { ctx.beginPath(); ctx.ellipse(x + dx * r, yb + dy * r, rr * r * 1.3, rr * r, i * 0.7, 0, 6.283); ctx.fillStyle = B7.plaat; ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = Math.max(1.5, r * 0.035); ctx.stroke(); });
  ctx.restore(); }); }

// ---------- kikker (bruine kikker, Rana temporaria) ----------
// Eenheid 1 = 1 cm. Kop-romp ± 8 cm; zittend ± 4,5 cm hoog. Achterpoot: dij → knie (naar voren) → scheen (terug) → enkel bij de anus → lange voet naar voren.
function kikker(ctx, x, y, s, o = {}) {
  const { a = 1, kijk = 1, pose = 'zit', t = 0 } = o;
  const B = pose === 'zwem' ? [-12, -3.6, 5, 0.6] : pose === 'winterrust' ? [-4.4, -3.4, 4.6, 0.2] : [-4.4, -4.8, 4.8, 0.2];
  const P = (p) => _b7T(x, y, s, kijk, p);
  const ank = pose === 'zwem' ? { kop: P([3.6, -2.3]), oog: P([2.6, -2.8]), lijf: P([0, -1.8]), poot: P([-6, -1.6]) }
    : pose === 'winterrust' ? { kop: P([3.4, -1.9]), oog: P([2.2, -2.75]), lijf: P([-0.5, -1.6]), poot: P([-1.5, -0.8]) }
    : { kop: P([3.4, -3.4]), oog: P([2.3, -4.1]), lijf: P([-0.8, -2.4]), poot: P([-1.2, -1.2]) };
  ank.box = _b7box(x, y, s, kijk, B);
  if (a <= 0.01) return ank;
  const rust = pose === 'winterrust', kl = rust ? '#6E6248' : '#8A7350', d = _b7d(kl, 0.25), l = _b7l(kl, 0.2), buik = rust ? '#A49A7E' : '#D2C29C', vlek = _b7d(kl, 0.45), masker = '#4A3828';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * kijk, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const lw = 1.2 / s;
  const voet = (enkel, rich, len, kleur, waaier = 0) => { // lange voet (± 4,5 cm) met tenen en zwemvlies; van opzij liggen de tenen bijna op elkaar
    const [ex, ey] = enkel, c = Math.cos(rich), si = Math.sin(rich), Q = (u, v) => [ex + c * u - si * v, ey + si * u + c * v];
    const sp = 0.1 + waaier * 0.55; // spreiding van de tenen (waaier 1 = gespreid zwemvlies bij de trap)
    const tenen = [0, 1, 2, 3, 4].map(k => { const an = (k - 2.4) * sp * 0.5, l = len * (0.78 + 0.22 * [0.45, 0.7, 0.85, 1, 0.75][k]); return Q(len * 0.4 + Math.cos(an) * (l - len * 0.4), Math.sin(an) * (l - len * 0.4)); });
    const vl = [Q(0, -0.24), Q(len * 0.4, -0.2), ...tenen.map(p => [p[0], p[1], 1]), Q(len * 0.4, 0.2), Q(0, 0.22)];
    _b7vul(ctx, vl, _b7mix(kleur, '#000000', 0.06)); tenen.forEach(p => _b7lijn(ctx, [Q(len * 0.42, 0), p], _b7d(kleur, 0.28), 0.07));
  };
  const banden = (P) => { ctx.save(); _b7glad(ctx, P); ctx.clip(); ctx.fillStyle = rgba(vlek, 0.75); return () => ctx.restore(); };
  const achterpoot = (ver) => { const k = ver ? _b7d(d, 0.25) : kl;
    let hip, knie, hiel, voetR, vlen, wD, wS, waaier = 0;
    if (pose === 'zwem') { const u = 0.5 + 0.5 * Math.sin(t * 5); hip = [-3.3, -1.9]; knie = [lerp(-0.8, -5.9, u), lerp(-0.5, -1.7, u)]; hiel = [lerp(-4.2, -9.0, u), lerp(-1.0, -1.8, u)]; voetR = Math.PI + lerp(0.35, 0.05, u); vlen = 3.0; wD = [1.7, 0.95]; wS = [0.85, 0.55]; waaier = u; }
    else if (rust) { hip = [-3.5, -1.3]; knie = [0.0, -0.75]; hiel = [-3.1, -0.3]; voetR = -0.04; vlen = 3.8; wD = [1.6, 0.85]; wS = [0.8, 0.5]; }
    else { hip = [-3.3, -1.9]; knie = [0.45, -1.15]; hiel = [-3.1, -0.36]; voetR = -0.03; vlen = 4.6; wD = [2.0, 1.0]; wS = [0.95, 0.58]; }
    voet([hiel[0] - 0.1, hiel[1] + 0.12], voetR, vlen, k, waaier);
    const sch = _b7buis([knie, [lerp(knie[0], hiel[0], 0.5), lerp(knie[1], hiel[1], 0.5) + (pose === 'zwem' ? 0 : 0.08)], hiel], [wS[0], (wS[0] + wS[1]) / 2, wS[1]]);
    _b7vul(ctx, sch, ver ? k : _b7l(kl, 0.05)); if (!ver) { const r = banden(sch); [0.3, 0.6].forEach(f => { const px = lerp(knie[0], hiel[0], f), py = lerp(knie[1], hiel[1], f); ctx.beginPath(); ctx.ellipse(px, py, 0.18, 0.8, Math.atan2(hiel[1] - knie[1], hiel[0] - knie[0]), 0, 6.283); ctx.fill(); }); r(); }
    ctx.beginPath(); ctx.arc(knie[0], knie[1], wD[1] * 0.5, 0, 6.283); ctx.fillStyle = k; ctx.fill();
    const dij = _b7buis([hip, [lerp(hip[0], knie[0], 0.45), lerp(hip[1], knie[1], 0.45) - 0.15], knie], [wD[0], wD[0] * 0.85, wD[1]]);
    _b7vul(ctx, dij, k); if (!ver) { const r = banden(dij); [0.35, 0.65].forEach(f => { const px = lerp(hip[0], knie[0], f), py = lerp(hip[1], knie[1], f); ctx.beginPath(); ctx.ellipse(px, py, 0.22, 1.2, Math.atan2(knie[1] - hip[1], knie[0] - hip[0]), 0, 6.283); ctx.fill(); }); r(); }
  };
  achterpoot(true);
  // lijf + kop (één silhouet)
  const L = pose === 'zwem' ? [[-4.0, -1.9], [-3.2, -2.9], [-0.6, -3.3], [1.6, -3.2], [2.4, -3.35], [3.2, -2.9], [4.6, -2.2], [4.7, -1.9], [3.6, -1.3], [1.8, -0.9], [-1.2, -0.8], [-3.4, -1.1]]
    : rust ? [[-3.9, -0.9], [-3.4, -2.2], [-1.2, -2.8], [1.2, -2.85], [2.2, -3.05], [3.2, -2.6], [4.4, -1.6], [4.3, -1.2], [3.0, -0.7], [1.2, -0.35], [-1.6, -0.3], [-3.6, -0.5]]
    : [[-3.8, -1.0], [-3.9, -2.0], [-2.8, -3.3], [-1.0, -3.9], [1.2, -4.05], [2.0, -4.45], [2.7, -4.4], [3.4, -3.75], [4.5, -2.75], [4.45, -2.4], [3.6, -2.1], [2.2, -1.5], [1.4, -1.0], [-1.0, -0.65]];
  _b7vul(ctx, L, kl, _b7l(kl, 0.25), lw);
  ctx.save(); _b7glad(ctx, L); ctx.clip();
  // lichte buik
  ctx.fillStyle = buik; ctx.beginPath(); if (pose === 'zwem') { ctx.moveTo(-5, -1.35); ctx.quadraticCurveTo(0, -1.25, 5, -1.95); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); } else if (rust) { ctx.moveTo(-5, -0.75); ctx.quadraticCurveTo(1, -0.65, 5, -1.5); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); } else { ctx.moveTo(-5, -1.0); ctx.quadraticCurveTo(0.5, -1.3, 2.6, -1.7); ctx.lineTo(5, -2.55); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); } ctx.fill();
  // vlekjes op de rug
  ctx.fillStyle = vlek; const vl = pose === 'zwem' ? [[-2.6, -2.6, 0.28], [-1.0, -2.9, 0.24], [0.4, -2.8, 0.26], [-2.0, -2.1, 0.22]] : rust ? [[-2.4, -2.2, 0.26], [-0.8, -2.5, 0.24], [0.6, -2.4, 0.22]] : [[-2.6, -2.9, 0.3], [-1.2, -3.4, 0.26], [0.2, -3.5, 0.26], [-3.0, -2.0, 0.26], [-1.6, -2.4, 0.22]];
  vl.forEach(([px, py, r]) => { ctx.beginPath(); ctx.ellipse(px, py, r * 1.35, r, 0.3, 0, 6.283); ctx.fill(); });
  // lichte rugrand (dorsolaterale plooi)
  const rug = pose === 'zwem' ? [[-3.4, -2.4], [-1, -2.95], [1.8, -2.95]] : rust ? [[-3.2, -1.7], [-1, -2.45], [1.6, -2.55]] : [[-3.4, -2.4], [-1.6, -3.4], [1.0, -3.7]];
  _b7lijn(ctx, rug, _b7l(kl, 0.4), 0.18);
  // masker: donkere vlek achter het oog over het trommelvlies
  const ms = pose === 'zwem' ? [[2.4, -2.75], [1.6, -2.7], [0.9, -2.3], [1.3, -1.8], [2.2, -2.0], [3.0, -2.4]] : rust ? [[2.0, -2.6], [1.2, -2.5], [0.6, -2.0], [1.0, -1.6], [2.0, -1.8], [2.8, -2.2]] : [[2.2, -3.9], [1.3, -3.75], [0.6, -3.1], [1.0, -2.55], [2.0, -2.8], [2.9, -3.25]];
  _b7vul(ctx, ms, masker); const tv = pose === 'zwem' ? [1.5, -2.25] : rust ? [1.3, -1.95] : [1.45, -3.15]; ctx.beginPath(); ctx.arc(tv[0], tv[1], 0.42, 0, 6.283); ctx.fillStyle = _b7mix(masker, kl, 0.3); ctx.fill();
  // lichte bovenlip
  const lip = pose === 'zwem' ? [[2.6, -1.75], [4.5, -2.05]] : rust ? [[2.4, -1.45], [4.2, -1.45]] : [[2.4, -2.35], [4.3, -2.55]]; _b7lijn(ctx, lip, _b7l(kl, 0.5), 0.16);
  ctx.restore();
  achterpoot(false);
  // voorpoot
  if (pose === 'zwem') { _b7vul(ctx, _b7buis([[2.0, -1.4], [0.8, -0.9], [-0.4, -0.85]], [0.6, 0.45, 0.4]), kl); }
  else if (rust) { _b7vul(ctx, _b7buis([[2.2, -1.2], [2.6, -0.5], [3.3, -0.3]], [0.6, 0.45, 0.35]), kl); }
  else { _b7vul(ctx, _b7buis([[2.0, -1.9], [2.35, -1.0], [2.5, -0.2]], [0.75, 0.5, 0.45]), kl); for (let k = 0; k < 4; k++) _b7lijn(ctx, [[2.5, -0.2], [2.0 + k * 0.38, 0.05]], kl, 0.2); }
  // oog bovenop de kop
  const oog = pose === 'zwem' ? [2.6, -3.0] : rust ? [2.2, -2.85] : [2.3, -4.25];
  ctx.beginPath(); ctx.ellipse(oog[0], oog[1] + 0.05, 0.58, 0.5, 0, Math.PI, 0); ctx.fillStyle = kl; ctx.fill();
  _b7oog(ctx, oog[0], oog[1] + 0.08, 0.42, '#B8902E', { dicht: rust ? 0.55 : 0, lid: kl });
  ctx.restore(); return ank;
}

// ---------- libel (glazenmaker), van boven ----------
// Eenheid 1 = 1 cm. Kop met grote ogen 0,9 breed; borststuk 1,4; achterlijf 4,6; vleugels ± 4,3 lang (voorvleugel smaller, achtervleugel bredere basis).
function libel(ctx, x, y, s, o = {}) {
  const { a = 1, hoek = 0, vlieg = 0, t = 0 } = o, c = Math.cos(hoek), si = Math.sin(hoek);
  const R = (p) => [x + (p[0] * c - p[1] * si) * s, y + (p[0] * si + p[1] * c) * s];
  const ank = { kop: R([1.25, 0]), lijf: R([0, 0]), staart: R([-5.2, 0]), vleugel: R([0.1, -3]), box: _b7rotBox(x, y, s, hoek, [-5.6, -4.6, 1.7, 4.6]) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const lw = 1 / s, body = '#7A5A36', bodyD = '#4E3A24', vlek = '#C9A35C', oogK = '#6E8A5A';
  const slag = vlieg > 0 ? 1 - vlieg * 0.55 * (0.5 + 0.5 * Math.sin(t * 40)) : 1;
  const vleugel = (bx, kant, len, br, hoekV, achter) => { // kant = -1 boven, 1 onder; breedste deel op ± 35 %, ronde punt
    const L = len * slag, ax = [Math.sin(hoekV), kant * Math.cos(hoekV)], nx = [Math.cos(hoekV), -kant * Math.sin(hoekV)]; // ax = langs de vleugel, nx = naar voren
    const wv = (u) => br * Math.pow(Math.sin(Math.PI * clamp(0.06 + u * 0.94, 0, 1)), 0.55) * (achter ? (1.15 - 0.35 * u) : (0.95 - 0.1 * u));
    const voor = [], achterR = []; for (let i = 0; i <= 14; i++) { const u = i / 14, w = wv(u), c0 = [bx + ax[0] * L * u, kant * 0.18 + ax[1] * L * u];
      voor.push([c0[0] + nx[0] * w * 0.32, c0[1] + nx[1] * w * 0.32]); achterR.push([c0[0] - nx[0] * w * 0.68, c0[1] - nx[1] * w * 0.68]); }
    const P = [...voor, ...achterR.reverse()]; _b7vul(ctx, P, 'rgba(226,228,214,0.26)', 'rgba(226,228,214,0.7)', 0.9 * lw);
    ctx.strokeStyle = 'rgba(226,228,214,0.4)'; ctx.lineWidth = 0.7 * lw; for (const f of [0.15, -0.2, -0.5]) { ctx.beginPath(); for (let i = 1; i <= 13; i++) { const u = i / 14, w = wv(u), c0 = [bx + ax[0] * L * u, kant * 0.18 + ax[1] * L * u]; const p = [c0[0] + nx[0] * w * f, c0[1] + nx[1] * w * f]; i > 1 ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    const ps = [bx + ax[0] * L * 0.86 + nx[0] * wv(0.86) * 0.2, kant * 0.18 + ax[1] * L * 0.86 + nx[1] * wv(0.86) * 0.2]; ctx.save(); ctx.translate(ps[0], ps[1]); ctx.rotate(Math.atan2(ax[1], ax[0])); ctx.fillStyle = '#5A4630'; ctx.fillRect(-0.16, -0.07, 0.32, 0.14); ctx.restore(); // vleugelvlekje
  };
  // achtervleugels (iets naar achter), dan voorvleugels (iets naar voor)
  for (const k of [-1, 1]) vleugel(-0.3, k, 4.2, 1.45, -0.14, true);
  for (const k of [-1, 1]) vleugel(0.3, k, 4.4, 1.1, 0.08, false);
  // achterlijf: lange dunne buis met segmentbanden
  const AL = []; const W = []; for (let i = 0; i <= 10; i++) { const u = i / 10; AL.push([-0.6 - u * 4.7, 0]); W.push(u < 0.12 ? lerp(0.62, 0.36, u / 0.12) : u > 0.9 ? 0.4 : 0.36); }
  const omt = _b7buis(AL, W); _b7vul(ctx, omt, body, _b7l(body, 0.2), lw);
  ctx.save(); _b7glad(ctx, omt); ctx.clip(); for (let i = 1; i < 10; i++) { const xx = -0.6 - i * 0.47; ctx.fillStyle = bodyD; ctx.fillRect(xx - 0.06, -0.4, 0.09, 0.8); ctx.fillStyle = vlek; ctx.beginPath(); ctx.ellipse(xx + 0.2, -0.11, 0.1, 0.06, 0, 0, 6.283); ctx.ellipse(xx + 0.2, 0.11, 0.1, 0.06, 0, 0, 6.283); ctx.fill(); } ctx.restore();
  // aanhangsels aan het eind
  _b7lijn(ctx, [[-5.25, -0.1], [-5.55, -0.18]], bodyD, 0.08); _b7lijn(ctx, [[-5.25, 0.1], [-5.55, 0.18]], bodyD, 0.08);
  // borststuk
  _b7vul(ctx, [[-0.75, 0], [-0.4, -0.5], [0.5, -0.55], [0.95, -0.3], [0.95, 0.3], [0.5, 0.55], [-0.4, 0.5]], '#6E5A34', _b7l('#6E5A34', 0.2), lw);
  ctx.fillStyle = '#9AAA5A'; ctx.beginPath(); ctx.ellipse(0.1, -0.28, 0.42, 0.08, 0.1, 0, 6.283); ctx.ellipse(0.1, 0.28, 0.42, 0.08, -0.1, 0, 6.283); ctx.fill();
  // kop met twee grote samengestelde ogen die elkaar raken
  ctx.beginPath(); ctx.ellipse(1.22, -0.26, 0.42, 0.36, 0.25, 0, 6.283); ctx.ellipse(1.22, 0.26, 0.42, 0.36, -0.25, 0, 6.283); ctx.fillStyle = oogK; ctx.fill(); ctx.strokeStyle = _b7l(oogK, 0.25); ctx.lineWidth = lw; ctx.stroke();
  ctx.fillStyle = _b7d(oogK, 0.35); ctx.beginPath(); ctx.ellipse(1.3, -0.3, 0.14, 0.1, 0, 0, 6.283); ctx.ellipse(1.3, 0.3, 0.14, 0.1, 0, 0, 6.283); ctx.fill();
  ctx.restore(); return ank;
}

// ---------- reiger (blauwe reiger, Ardea cinerea) ----------
// Eenheid 1 = 1 cm, grondpunt tussen de voeten. Staand ± 90 cm hoog; tarsus ± 15 cm, onderbeen zichtbaar ± 18 cm (onderste helft kaal), snavel ± 12 cm.
function reiger(ctx, x, y, s, o = {}) {
  const { a = 1, kijk = 1, t = 0 } = o; let v = o.vang != null ? clamp(o.vang, 0, 1) : (o.pose === 'vang' ? 1 : 0); v = ease(v);
  const L = (A, Bp) => [lerp(A[0], Bp[0], v), lerp(A[1], Bp[1], v)];
  const adem = Math.sin(t * 1.2) * 0.3;
  // romp (± 36 cm lang, 16 cm dik): staand schuin (voorkant omhoog), bij het vangen bijna horizontaal
  const rc = L([-2, -50 + adem], [-3, -45]), rh = lerp(-0.42, -0.05, v);
  const Rr = (p) => { const c = Math.cos(rh), si = Math.sin(rh); return [rc[0] + p[0] * c - p[1] * si, rc[1] + p[0] * si + p[1] * c]; };
  const nv = Rr([14, -4]);
  const N1 = L([nv[0] + 4, nv[1] - 8], [nv[0] + 9, nv[1] + 1]), N2 = L([nv[0] - 0.5, nv[1] - 17], [nv[0] + 18, nv[1] + 7]), N3 = L([nv[0] + 4.5, nv[1] - 25], [nv[0] + 25, nv[1] + 15]);
  const kopP = L([nv[0] + 10, nv[1] - 28], [nv[0] + 29, nv[1] + 21]), kopH = lerp(0.04, 1.05, v);
  const KR = (p) => { const c = Math.cos(kopH), si = Math.sin(kopH); return [kopP[0] + p[0] * c - p[1] * si, kopP[1] + p[0] * si + p[1] * c]; };
  const P = (p) => _b7T(x, y, s, kijk, p);
  const ank = { kop: P(KR([0, -1])), snavel: P(KR([17.5, 0.5])), oog: P(KR([2, -1.4])), lijf: P(rc), poten: P([0, -12]) };
  const pts = [[-12, 0], [14, 0], KR([17.5, 0.5]), KR([-12, -2]), KR([0, -4.5]), Rr([-26, 4]), Rr([16, -9]), N2, N3];
  ank.box = _b7box(x, y, s, kijk, [Math.min(...pts.map(p => p[0])) - 1, Math.min(...pts.map(p => p[1])) - 1, Math.max(...pts.map(p => p[0])) + 1, 1]);
  if (a <= 0.01) return ank;
  const grijs = '#9AA2AD', grijsD = '#7E8692', wit = '#E4E6EA', zw = '#24262C', poot = '#B49A5C', snav = '#C9A44A';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * kijk, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const lw = 1.2 / s;
  // poten: tarsus ± 15 cm verticaal, enkel (wijst naar achter), onderbeen schuin naar voren omhoog de romp in (bovenste helft bevederd)
  const been = (dx, ver) => { const kl = ver ? _b7d(poot, 0.25) : poot; const voetP = [dx, 0], enk = [dx - 1.5, -15], knie = Rr([1 + dx * 0.4, 7]);
    const onder = [lerp(enk[0], knie[0], 0.55), lerp(enk[1], knie[1], 0.55)];
    _b7vul(ctx, _b7buis([voetP, enk], [1.2, 1.4]), kl); _b7vul(ctx, _b7buis([enk, onder], [1.5, 1.8]), kl);
    _b7vul(ctx, _b7buis([onder, knie], [2.2, 4.0]), ver ? _b7d(grijsD, 0.2) : grijsD);
    ctx.beginPath(); ctx.arc(enk[0], enk[1], 0.85, 0, 6.283); ctx.fillStyle = kl; ctx.fill();
    for (const [tx, ty] of [[dx + 8.5, 0.2], [dx + 6.5, 0.5], [dx + 5, -0.1]]) _b7lijn(ctx, [voetP, [tx, ty]], kl, 0.7); _b7lijn(ctx, [voetP, [dx - 4, 0.2]], kl, 0.65); };
  been(-2.5, true);
  // staart: kort, onder de vleugelpunten
  _b7vul(ctx, [Rr([-15, -0.5]), Rr([-23, 1.5]), Rr([-23.5, 4]), Rr([-15, 5])], grijsD);
  // romp met lichte borst
  const romp = [Rr([-17, 2]), Rr([-11, -5.5]), Rr([3, -7.5]), Rr([12, -6]), Rr([16, -1]), Rr([14, 6]), Rr([6, 8.5]), Rr([-6, 8]), Rr([-15, 6])];
  _b7vul(ctx, romp, grijs, _b7l(grijs, 0.2), lw);
  ctx.save(); _b7glad(ctx, romp); ctx.clip(); _b7vul(ctx, [Rr([18, -4]), Rr([16, 10]), Rr([4, 11]), Rr([5, 3]), Rr([11, -1])], '#C9CDD3'); ctx.restore();
  // vleugel (gevouwen) met donkere handpennen achteraan en zwarte schoudervlek
  const vl = [Rr([11, -5]), Rr([4, -7]), Rr([-8, -6.5]), Rr([-18, -2.5]), Rr([-24, 1.5]), Rr([-17, 3.5]), Rr([-5, 4.5]), Rr([8, 3])];
  _b7vul(ctx, vl, '#A3AAB4', _b7l('#A3AAB4', 0.2), lw);
  ctx.save(); _b7glad(ctx, vl); ctx.clip(); _b7vul(ctx, [Rr([-11, -8]), Rr([-27, -3]), Rr([-27, 6]), Rr([-13, 5])], '#3E424A');
  ctx.strokeStyle = 'rgba(200,205,212,0.45)'; ctx.lineWidth = 0.3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(...Rr([-6 - i * 4, -5 + i])); ctx.lineTo(...Rr([-20 - i * 1.5, 0.5 + i * 0.6])); ctx.stroke(); } ctx.restore();
  _b7vul(ctx, [Rr([14.5, -3.5]), Rr([11, -4.8]), Rr([10.2, -1.2]), Rr([13.6, 0])], zw);
  been(2.5, false);
  // hals: S-vorm (staan) of gestrekt (vangen); wit, met een rij zwarte streepjes aan de voorkant
  const NK = [nv, N1, N2, N3, KR([-2.5, 0.6])], NW = [9, 7.4, 6.4, 5.6, 5.0].map((w, i) => lerp(w, [7.5, 5.2, 4.4, 4.0, 3.8][i], v));
  const nek = _b7buis(NK, NW); _b7vul(ctx, nek, wit, _b7d(wit, 0.12), lw);
  ctx.save(); _b7glad(ctx, nek); ctx.clip(); ctx.fillStyle = zw;
  for (let i = 1; i < 11; i++) { const u = i / 11 * 0.92, j = Math.min(3, Math.floor(u * 4)), f = u * 4 - j, A = NK[j], Bq = NK[j + 1]; const px = lerp(A[0], Bq[0], f), py = lerp(A[1], Bq[1], f);
    const dx = Bq[0] - A[0], dy = Bq[1] - A[1], dd = Math.hypot(dx, dy) || 1, nx = -dy / dd, ny = dx / dd, w = lerp(NW[j], NW[j + 1], f) * 0.3; // voorkant van de hals
    ctx.beginPath(); ctx.ellipse(px + nx * w, py + ny * w, 0.85, 0.32, Math.atan2(dy, dx), 0, 6.283); ctx.fill(); }
  ctx.restore();
  // kop: wit, zwarte streep van boven het oog naar achter, overlopend in twee pluimveren; gele dolksnavel (± 12 cm)
  const kopV = [KR([-4.5, -1]), KR([-3, -3.6]), KR([1, -4.3]), KR([4.5, -3]), KR([5.5, -0.6]), KR([4, 1.8]), KR([-1, 2.4]), KR([-4, 1.4])];
  _b7lijn(ctx, [KR([-2, -2.6]), KR([-9, -2.2]), KR([-15, 0])], zw, 0.9); _b7lijn(ctx, [KR([-2, -2.2]), KR([-8, -1.2]), KR([-13, 1.6])], zw, 0.65);
  _b7vul(ctx, kopV, wit, _b7d(wit, 0.12), lw);
  ctx.save(); _b7glad(ctx, kopV); ctx.clip(); _b7vul(ctx, [KR([2.6, -3.0]), KR([-1, -3.6]), KR([-5, -2.4]), KR([-5, -0.6]), KR([-1, -1.9]), KR([2.4, -2.2])], zw); ctx.restore();
  _b7vul(ctx, [KR([4.2, -1.9]), KR([11, -0.7]), KR([17.5, 0.5, 1]), KR([11, 1.3]), KR([4.4, 1.5])], snav, _b7l(snav, 0.25), lw);
  _b7lijn(ctx, [KR([4.8, 0.2]), KR([16, 0.55])], _b7d(snav, 0.4), 0.3);
  _b7oog(ctx, ...KR([2.0, -1.4]), 0.75, '#D8B43A', { pupil: 'rond' });
  ctx.restore(); return ank;
}

// ---------- waterkever (geelgerande watertor, Dytiscus marginalis), van boven ----------
// Eenheid 1 = 1 cm: lijf 3,5 × 1,9 cm, plat ovaal; halsschild en dekschilden met gele rand; achterpoten als roeispanen met haren.
function waterkever(ctx, x, y, s, o = {}) {
  const { a = 1, hoek = 0, t = 0, zwem = true } = o, c = Math.cos(hoek), si = Math.sin(hoek);
  const R = (p) => [x + (p[0] * c - p[1] * si) * s, y + (p[0] * si + p[1] * c) * s];
  const ank = { kop: R([1.85, 0]), lijf: R([0, 0]), poot: R([-1.6, -1.9]), box: _b7rotBox(x, y, s, hoek, [-3.1, -2.6, 2.7, 2.6]) };
  if (a <= 0.01) return ank;
  const kl = '#3E4632', rand = '#C9A35C', poot = '#5A5A3C', lw = 1 / s;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const slag = zwem ? Math.sin(t * 6) : 0;
  for (const k of [-1, 1]) {
    // voor- en middenpoten (klein, naar voren)
    _b7lijn(ctx, [[1.1, k * 0.6], [1.6, k * 1.05], [2.2, k * 1.15]], poot, 0.12); _b7lijn(ctx, [[0.5, k * 0.75], [0.6, k * 1.3], [1.0, k * 1.7]], poot, 0.13);
    // achterpoot: roeispaan, slaat naar achter
    const an = 2.4 - 0.45 * slag, b0 = [-0.2, k * 0.75], b1 = [b0[0] + Math.cos(an) * 1.1, k * (0.75 + Math.sin(an) * 1.1)], b2 = [b1[0] - 1.4 + 0.3 * slag, b1[1] + k * (0.25 + 0.25 * slag)];
    _b7lijn(ctx, [b0, b1], poot, 0.16); const spaan = _b7buis([b1, [lerp(b1[0], b2[0], 0.5), lerp(b1[1], b2[1], 0.5)], b2], [0.18, 0.32, 0.2]); _b7vul(ctx, spaan, poot);
    ctx.strokeStyle = _b7l(poot, 0.35); ctx.lineWidth = 0.035; for (let i = 1; i < 8; i++) { const u = i / 8, px = lerp(b1[0], b2[0], u), py = lerp(b1[1], b2[1], u); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 0.08, py + k * 0.28); ctx.stroke(); }
    // voelsprieten
    _b7lijn(ctx, [[2.05, k * 0.25], [2.4, k * 0.5], [2.65, k * 0.85]], poot, 0.05);
  }
  // dekschilden (één ovaal met naad), halsschild, kop
  const L = [[-1.75, 0], [-1.5, -0.8], [-0.6, -0.97], [0.6, -0.95], [1.05, -0.8], [1.05, 0.8], [0.6, 0.95], [-0.6, 0.97], [-1.5, 0.8]];
  _b7vul(ctx, L, rand); _b7vul(ctx, L.map(([px, py]) => [px * 0.9 - 0.04, py * 0.83]), kl);
  _b7lijn(ctx, [[1.0, 0], [-1.6, 0]], _b7d(kl, 0.35), 0.04);
  ctx.strokeStyle = 'rgba(200,210,170,0.18)'; ctx.lineWidth = 0.04; for (const k of [-1, 1]) for (const f of [0.3, 0.55]) { ctx.beginPath(); ctx.moveTo(0.9, k * f); ctx.quadraticCurveTo(-0.4, k * (f + 0.05), -1.4, k * f * 0.6); ctx.stroke(); }
  const H = [[1.0, -0.8], [1.5, -0.68], [1.62, 0], [1.5, 0.68], [1.0, 0.8]]; _b7vul(ctx, H, rand); _b7vul(ctx, [[1.06, -0.62], [1.42, -0.52], [1.5, 0], [1.42, 0.52], [1.06, 0.62]], kl);
  _b7vul(ctx, [[1.5, -0.42], [1.85, -0.36], [2.08, 0], [1.85, 0.36], [1.5, 0.42]], '#4A4E36', _b7l('#4A4E36', 0.2), lw);
  ctx.fillStyle = '#1E2018'; ctx.beginPath(); ctx.ellipse(1.75, -0.32, 0.12, 0.08, 0, 0, 6.283); ctx.ellipse(1.75, 0.32, 0.12, 0.08, 0, 0, 6.283); ctx.fill();
  ctx.restore(); return ank;
}

// ---------- waterslak (poelslak, Lymnaea stagnalis), zijaanzicht ----------
// Eenheid 1 = 1 cm. Huis ± 5 cm: spits, rechtsgewonden, grote laatste winding, mondopening rechts-onder; driehoekige platte tentakels, ogen aan de voet ervan.
function waterslak(ctx, x, y, s, o = {}) {
  const { a = 1, kijk = 1, hoek = 0, t = 0 } = o;
  const B = [-3.9, -5.0, 4.0, 0.2];
  const P = (p) => { const c = Math.cos(hoek), si = Math.sin(hoek), u = p[0] * kijk, w = p[1]; return [x + (u * c - w * si) * s, y + (u * si + w * c) * s]; };
  const ank = { huis: P([-1.4, -2.0]), kop: P([2.8, -0.9]), voet: P([0.6, -0.2]), box: _b7rotBox(x, y, s, hoek, kijk > 0 ? B : [-B[2], B[1], -B[0], B[3]]) };
  if (a <= 0.01) return ank;
  const huid = '#6E6452', huidL = '#8A806C', schelp = '#9A7A52', schelpD = '#6E5434', lw = 1 / s, g = Math.sin(t * 2) * 0.06;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(s * kijk, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // voet: lang en plat, glijdt over de ondergrond
  const V = [[-2.4, 0], [-2.0, -0.45], [0, -0.7], [2.4, -0.75], [3.5, -0.5 + g], [3.8, -0.05], [2.8, 0.05]]; _b7vul(ctx, V, huid, huidL, lw);
  // kop met twee platte, driehoekige tentakels; ogen aan de voet ervan
  _b7vul(ctx, [[1.6, -0.6], [2.4, -1.25], [3.3, -1.2], [3.7, -0.62], [3.0, -0.45]], huid);
  for (const [dx, an] of [[2.55, -0.55], [2.95, -0.3]]) _b7vul(ctx, [[dx - 0.3, -1.1], [dx + Math.cos(an) * 1.25, -1.1 + Math.sin(an) * 1.25, 1], [dx + 0.3, -1.05]], huidL);
  ctx.fillStyle = '#1E1A16'; ctx.beginPath(); ctx.arc(2.45, -1.12, 0.09, 0, 6.283); ctx.fill();
  // huis: spits, ± 5 cm; de as loopt van de mondopening (onder, bij de kop) schuin naar achter-boven naar de spitse top.
  // Windingen van boven naar onder getekend: elke grotere winding bedekt de onderkant van de vorige (naad).
  ctx.save(); ctx.translate(0.1, -0.8); ctx.rotate(-0.78);
  const W = [[0, -1.5, 1.22, 1.6], [0.08, -3.0, 0.8, 0.62], [0.14, -3.7, 0.55, 0.42], [0.18, -4.2, 0.37, 0.3], [0.2, -4.55, 0.24, 0.2]];
  ctx.beginPath(); ctx.moveTo(0.21, -5.0); ctx.lineTo(0.2 + 0.22, -4.55); ctx.lineTo(0.2 - 0.22, -4.55); ctx.closePath(); ctx.fillStyle = schelpD; ctx.fill();
  for (let i = W.length - 1; i >= 0; i--) { const [cx, cy, rx, ry] = W[i]; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0.12, 0, 6.283); ctx.fillStyle = i === 0 ? schelp : _b7mix(schelp, schelpD, 0.12 + 0.1 * i); ctx.fill(); ctx.strokeStyle = _b7d(schelp, 0.35); ctx.lineWidth = lw; ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.ellipse(W[0][0], W[0][1], W[0][2], W[0][3], 0.12, 0, 6.283); ctx.clip();
  ctx.strokeStyle = 'rgba(70,52,30,0.35)'; ctx.lineWidth = 0.05; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-1.4 + k * 0.38, -2.9); ctx.quadraticCurveTo(-1.0 + k * 0.38, -1.4, -1.3 + k * 0.38, 0.1); ctx.stroke(); } // groeilijnen
  ctx.beginPath(); ctx.ellipse(0.55, -0.75, 0.55, 0.85, 0.15, 0, 6.283); ctx.fillStyle = '#3A3226'; ctx.fill(); ctx.strokeStyle = '#C9B48A'; ctx.lineWidth = 0.1; ctx.stroke(); // mondopening (deels zichtbaar)
  ctx.restore(); ctx.restore();
  ctx.restore(); return ank;
}

// ---------- muggenlarve, hangt aan het wateroppervlak ----------
// Eenheid 1 = 1 cm (lengte ± 0,8 cm). (x, y) = punt van de ademsifon op het oppervlak. Het achterlijf hangt schuin naar beneden
// (± 50° met het oppervlak), kop het diepst; borststuk breder dan kop en achterlijf; haarbosjes opzij; sifon op het een-na-laatste segment.
function muggenlarve(ctx, x, y, s, o = {}) {
  const { a = 1, kijk = 1, t = 0 } = o, kr = Math.sin(t * 3) * 0.04;
  const E = [-0.03, 0.16], dx = -Math.cos(0.9 + kr), dy = Math.sin(0.9 + kr), Ltot = 0.74; // E = eind van het achterlijf (bij de sifon)
  const as = (u) => [E[0] + dx * Ltot * u + Math.sin(u * 3.1) * 0.025, E[1] + dy * Ltot * u]; // u 0 = eind achterlijf, 1 = kop
  const P = (p) => _b7T(x, y, s, kijk, p), kop = as(1);
  const ank = { kop: P(kop), lijf: P(as(0.45)), sifon: P([0, 0]), box: _b7box(x, y, s, kijk, [kop[0] - 0.14, -0.04, 0.12, kop[1] + 0.12]) };
  if (a <= 0.01) return ank;
  const kl = '#8A8270', d = _b7d(kl, 0.3), lw = 1 / s, haar = 'rgba(210,206,190,0.7)';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * kijk, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // anale papillen (vier lobjes) aan het eind, schuin naar beneden-achter
  for (const an of [0.3, 0.6, 0.9, 1.2]) _b7vul(ctx, _b7buis([[E[0] + 0.01, E[1] + 0.02], [E[0] + 0.01 + Math.cos(an) * 0.07, E[1] + 0.02 + Math.sin(an) * 0.07]], [0.018, 0.012]), _b7l(kl, 0.25));
  // sifon: buisje van het eind naar het oppervlak
  _b7vul(ctx, _b7buis([[E[0] + 0.02, E[1] + 0.03], [0.0, 0.08], [0, 0]], [0.05, 0.04, 0.034]), d);
  // lijf
  const C0 = [], Wd = []; const prof = [[0, 0.06], [0.1, 0.07], [0.62, 0.085], [0.66, 0.11], [0.72, 0.18], [0.82, 0.19], [0.88, 0.15], [0.9, 0.11], [1, 0.1]];
  for (let i = 0; i <= 24; i++) { const u = i / 24; C0.push(as(u)); let w = 0.06; for (let j = 0; j < prof.length - 1; j++) if (u >= prof[j][0] && u <= prof[j + 1][0]) w = lerp(prof[j][1], prof[j + 1][1], (u - prof[j][0]) / (prof[j + 1][0] - prof[j][0])); Wd.push(w); }
  const omt = _b7buis(C0, Wd); _b7vul(ctx, omt, kl, _b7l(kl, 0.2), lw);
  ctx.save(); _b7glad(ctx, omt); ctx.clip(); ctx.strokeStyle = d; ctx.lineWidth = 0.012; for (let k = 1; k <= 8; k++) { const p = as(k * 0.077), nx = -dy, ny = dx; ctx.beginPath(); ctx.moveTo(p[0] + nx * 0.1, p[1] + ny * 0.1); ctx.lineTo(p[0] - nx * 0.1, p[1] - ny * 0.1); ctx.stroke(); }
  ctx.fillStyle = rgba(d, 0.5); const bo = as(0.77); ctx.beginPath(); ctx.ellipse(bo[0], bo[1], 0.05, 0.03, Math.atan2(dy, dx), 0, 6.283); ctx.fill(); ctx.restore();
  // haarbosjes opzij van het achterlijf en het borststuk
  ctx.strokeStyle = haar; ctx.lineWidth = 0.01; for (let k = 0; k < 7; k++) { const u = 0.1 + k * 0.1 + (k > 5 ? 0.12 : 0), p = as(u), w = Wd[Math.round(u * 24)] * 0.5, nx = -dy, ny = dx;
    for (const sg of [-1, 1]) for (const da of [-0.25, 0.25]) { const an = Math.atan2(ny * sg, nx * sg) + da; ctx.beginPath(); ctx.moveTo(p[0] + nx * w * sg, p[1] + ny * w * sg); ctx.lineTo(p[0] + nx * w * sg + Math.cos(an) * 0.07, p[1] + ny * w * sg + Math.sin(an) * 0.07); ctx.stroke(); } }
  // kop: donker, oogvlek, mondborstels naar voren (onder)
  ctx.beginPath(); ctx.ellipse(kop[0], kop[1], 0.07, 0.055, Math.atan2(dy, dx), 0, 6.283); ctx.fillStyle = d; ctx.fill();
  ctx.fillStyle = '#1A1612'; ctx.beginPath(); ctx.arc(kop[0] + 0.01, kop[1] - 0.025, 0.018, 0, 6.283); ctx.fill();
  ctx.strokeStyle = haar; ctx.lineWidth = 0.01; for (const da of [-0.4, 0, 0.4]) { const an = Math.atan2(dy, dx) + da; ctx.beginPath(); ctx.moveTo(kop[0] + dx * 0.05, kop[1] + dy * 0.05); ctx.lineTo(kop[0] + Math.cos(an) * 0.13, kop[1] + Math.sin(an) * 0.13); ctx.stroke(); }
  ctx.restore(); return ank;
}

// ---------- alg (micro, eencellig groen) ----------
function alg(ctx, x, y, r, o = {}) {
  const { a = 1, soort = 'zweep', hoek = 0, t = 0 } = o, c = Math.cos(hoek), si = Math.sin(hoek);
  const R = (p) => [x + (p[0] * c - p[1] * si) * r, y + (p[0] * si + p[1] * c) * r]; // eenheid = r; voorkant = -y (boven)
  const bol = soort === 'bol';
  const ank = { cel: [x, y], kern: R(bol ? [0.25, -0.15] : [0, -0.35]), bladgroen: R(bol ? [-0.3, 0.2] : [0.45, 0.35]), oogvlek: bol ? null : R([0.72, -0.2]), zweep: bol ? null : R([0, -2.2]),
    box: bol ? [x - r, y - r, x + r, y + r] : _b7rotBox(x, y, r, hoek, [-1.4, -2.4, 1.4, 1.05]) };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(r, r); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const lw = 1.5 / r, groen = '#5FA86E', groenD = '#3E7A4C';
  if (!bol) for (const k of [-1, 1]) { // twee zweepdraden aan de voorkant, slaan als bij schoolslag
    const f = Math.sin(t * 6 + (k > 0 ? 0 : 0.2)); ctx.strokeStyle = '#AFC0B0'; ctx.lineWidth = 2 / r; ctx.beginPath(); ctx.moveTo(k * 0.08, -0.98);
    ctx.bezierCurveTo(k * (0.3 + 0.2 * f), -1.6, k * (0.9 + 0.3 * f), -1.7 + 0.2 * f, k * (1.15 + 0.15 * f), -1.1 + 0.5 * f); ctx.stroke(); }
  const rx = bol ? 1 : 0.8, ry = 1;
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283); ctx.fillStyle = '#26382E'; ctx.fill(); ctx.strokeStyle = '#B8D0B8'; ctx.lineWidth = lw * 1.2; ctx.stroke(); // celwand
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx - 0.07, ry - 0.07, 0, 0, 6.283); ctx.clip();
  // komvormig bladgroen
  ctx.beginPath(); if (bol) { ctx.ellipse(0.0, 0.05, 0.92, 0.92, 0, 0, 6.283); ctx.ellipse(0.32, -0.25, 0.48, 0.46, 0, 0, 6.283); }
  else { ctx.ellipse(0, 0.12, 0.76, 0.9, 0, 0, 6.283); ctx.ellipse(0, -0.42, 0.46, 0.52, 0, 0, 6.283); }
  ctx.fillStyle = groen; ctx.fill('evenodd'); ctx.strokeStyle = _b7l(groen, 0.3); ctx.lineWidth = lw; ctx.stroke();
  // pyrenoïde (zetmeelkorrel) in de bodem van de kom
  ctx.beginPath(); ctx.arc(bol ? -0.35 : 0, bol ? 0.4 : 0.58, 0.16, 0, 6.283); ctx.fillStyle = _b7l(groen, 0.4); ctx.fill(); ctx.strokeStyle = groenD; ctx.lineWidth = lw; ctx.stroke();
  // kern in de holte
  ctx.beginPath(); ctx.arc(ank.kern ? (bol ? 0.25 : 0) : 0, bol ? -0.15 : -0.35, 0.22, 0, 6.283); ctx.fillStyle = C.kern; ctx.fill(); ctx.strokeStyle = C.kernR; ctx.lineWidth = lw; ctx.stroke();
  if (!bol) { ctx.beginPath(); ctx.ellipse(0.66, -0.2, 0.08, 0.13, 0.3, 0, 6.283); ctx.fillStyle = '#D8604A'; ctx.fill(); // rode oogvlek
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 0.18, -0.8, 0.07, 0, 6.283); ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = lw; ctx.stroke(); } } // trilblaasjes
  ctx.restore(); ctx.restore(); return ank;
}

// ---------- schimmeldraden en bacteriën (micro, afbraak) ----------
function schimmeldraden(ctx, x, y, w, h, o = {}) {
  const { a = 1, groei = 1, n = 4, dik = 3, seed = 3 } = o;
  const takken = []; // [pad, start-u]
  const maak = (px, py, an, len, diepte, u0, id) => { const P = [[px, py]]; let cx = px, cy = py, aa = an; const stappen = 12;
    for (let i = 1; i <= stappen; i++) { aa += (hash(id * 13 + i * 7 + seed) - 0.5) * 0.5; let nx2 = cx + Math.cos(aa) * len / stappen, ny2 = cy + Math.sin(aa) * len / stappen; if (nx2 < x + 6 || nx2 > x + w - 6) { aa = Math.PI - aa; nx2 = cx + Math.cos(aa) * len / stappen; } if (ny2 < y + 6 || ny2 > y + h - 6) { aa = -aa; ny2 = cy + Math.sin(aa) * len / stappen; } cx = clamp(nx2, x + 4, x + w - 4); cy = clamp(ny2, y + 4, y + h - 4); P.push([cx, cy]); }
    takken.push([P, u0, diepte]); if (diepte < 3) for (let k = 1; k <= 2; k++) { const j = Math.floor(stappen * (0.3 + 0.3 * k + 0.1 * hash(id + k * 3 + seed))) % stappen; const q = P[j]; maak(q[0], q[1], aa + (k % 2 ? 0.9 : -0.9) * (0.7 + 0.5 * hash(id * 3 + k)), len * 0.62, diepte + 1, u0 + (1 - u0) * (j / stappen) * 0.5 + 0.12, id * 4 + k); } };
  for (let i = 0; i < n; i++) maak(x + w * (0.05 + 0.08 * i), y + h * (0.95 - 0.06 * i), -0.5 - i * 0.22 + (hash(i + seed) - 0.5) * 0.3, Math.min(w, h) * 0.9, 0, i * 0.04, i + 1);
  const ank = { midden: [x + w / 2, y + h / 2], tips: [] };
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [P, u0, dp] of takken) { const u = clamp((groei - u0) / Math.max(0.05, 1 - u0), 0, 1); if (u <= 0) continue; const m = Math.max(1, Math.round(u * (P.length - 1)));
    ctx.strokeStyle = '#D9D6C8'; ctx.lineWidth = Math.max(1.2, dik * (1 - dp * 0.18)); ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i <= m; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.stroke();
    // tussenwandjes
    ctx.strokeStyle = '#9A978A'; ctx.lineWidth = 1; for (let i = 3; i < m; i += 4) { const p = P[i], q = P[i + 1] || P[i], an = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, ww = dik * 0.6; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * ww, p[1] + Math.sin(an) * ww); ctx.lineTo(p[0] - Math.cos(an) * ww, p[1] - Math.sin(an) * ww); ctx.stroke(); }
    ank.tips.push(P[m]); }
  ctx.restore(); return ank;
}
function bacterien(ctx, x, y, w, h, o = {}) {
  const { a = 1, n = 14, L = 26, t = 0, seed = 5 } = o; const ank = { midden: [x + w / 2, y + h / 2], posities: [] };
  for (let i = 0; i < n; i++) { const wv = wander(i + seed * 31, t, L * 0.15, 0.5); ank.posities.push([x + L + hash(i * 3 + seed) * (w - 2 * L) + wv.x, y + L * 0.6 + hash(i * 3 + 1 + seed) * (h - 1.2 * L) + wv.y]); }
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  ank.posities.forEach((p, i) => { const bol = hash(i * 7 + seed) < 0.3, an = hash(i * 5 + seed) * 3.14 + Math.sin(t * 0.4 + i) * 0.1, Lb = L * (0.8 + 0.4 * hash(i * 11 + seed)), Hb = L * 0.42;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(an); if (bol) { ctx.beginPath(); ctx.arc(0, 0, Hb * 0.6, 0, 6.283); } else roundRect(ctx, -Lb / 2, -Hb / 2, Lb, Hb, Hb / 2);
    ctx.fillStyle = rgba(C.teal, 0.35); ctx.fill(); ctx.strokeStyle = C.teal; ctx.lineWidth = Math.max(1.5, L * 0.07); ctx.stroke(); ctx.restore(); });
  ctx.restore(); return ank;
}
function bacteriën(ctx, x, y, w, h, o = {}) { return bacterien(ctx, x, y, w, h, o); }

// ---------- kroos (eendenkroos, Lemna minor) ----------
function kroos(ctx, x, y, s, o = {}) {
  const { a = 1, w = 0, dicht = 0.7, aanzicht = 'zij', seed = 2 } = o, bl = 0.38 * s; // blaadje ± 3,8 mm
  const n = w > 0 ? Math.max(1, Math.round(w / (bl * 2.6) * (0.4 + dicht))) : 1;
  const ank = { midden: [x, y], box: [x - Math.max(w / 2, bl * 1.4), y - bl, x + Math.max(w / 2, bl * 1.4), y + (aanzicht === 'zij' ? 1.6 * s : bl)] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const kl = '#7FBF6A', klD = '#5E9A4E';
  for (let i = 0; i < n; i++) { const px = n === 1 ? x : x - w / 2 + (i + 0.5) / n * w + (hash(i * 3 + seed) - 0.5) * bl * 1.6, sc = 0.8 + 0.4 * hash(i * 5 + seed), m = 2 + Math.floor(hash(i * 7 + seed) * 3);
    if (aanzicht === 'boven') { const py = y + (hash(i * 9 + seed) - 0.5) * (o.h || bl * 2);
      for (let k = 0; k < m; k++) { const an = hash(i * 11 + k + seed) * 6.283, dx = k ? Math.cos(an) * bl * 1.0 * sc : 0, dy = k ? Math.sin(an) * bl * 0.8 * sc : 0; ctx.beginPath(); ctx.ellipse(px + dx, py + dy, bl * sc * (k ? 0.85 : 1), bl * sc * 0.72 * (k ? 0.85 : 1), an, 0, 6.283); ctx.fillStyle = k % 2 ? klD : kl; ctx.fill(); ctx.strokeStyle = _b7l(kl, 0.3); ctx.lineWidth = Math.max(0.8, bl * 0.06); ctx.stroke(); } }
    else { if (n === 1 || hash(i * 17 + seed) < 0.45) { ctx.strokeStyle = 'rgba(201,214,192,0.7)'; ctx.lineWidth = Math.max(1, s * 0.025); ctx.beginPath(); ctx.moveTo(px, y + bl * 0.15); ctx.quadraticCurveTo(px + bl * 0.3, y + s * 0.6, px + bl * 0.1, y + s * (0.9 + 0.5 * hash(i * 5 + seed))); ctx.stroke(); }
      for (let k = 0; k < m; k++) { const dx = (k - (m - 1) / 2) * bl * 1.5 * sc; ctx.beginPath(); ctx.ellipse(px + dx, y, bl * sc * 0.95, Math.max(2.2, bl * 0.24), 0, 0, 6.283); ctx.fillStyle = k % 2 ? klD : kl; ctx.fill(); } } }
  ctx.restore(); return ank;
}

// ---------- riet (Phragmites australis) ----------
function riet(ctx, x, yb, s, o = {}) {
  const { a = 1, h = 180, n = 1, t = 0, seizoen = 'zomer' } = o, S = B7.seizoen[seizoen] || B7.seizoen.zomer, breed = o.breed != null ? o.breed : n > 1 ? h * s * 0.18 : 0;
  const pluim = o.pluim !== false && S.pluim, lente = seizoen === 'lente', winter = seizoen === 'winter';
  const stengels = []; for (let i = 0; i < n; i++) { const u = n === 1 ? 0.5 : i / (n - 1), hh = h * s * (0.78 + 0.3 * hash(i * 7 + x * 0.01)), bx = x + (u - 0.5) * breed + (hash(i * 3 + x) - 0.5) * breed * 0.15;
    const sw = Math.sin(t * 0.9 + i * 0.8 + x * 0.003) * hh * 0.012, lean = (u - 0.5) * 0.18 + (hash(i * 13) - 0.5) * 0.08; stengels.push({ bx, hh, sw, lean, nieuw: lente ? (i % 2 === 0) : false }); }
  const top = (st) => [st.bx + Math.sin(st.lean) * st.hh + st.sw, yb - Math.cos(st.lean) * st.hh];
  const st0 = stengels[Math.floor(n / 2)] || stengels[0];
  const ank = { top: top(st0), voet: [x, yb], box: [x - breed / 2 - h * s * 0.25, yb - h * s * 1.12, x + breed / 2 + h * s * 0.25, yb] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lwS = Math.max(1.2, 0.7 * s);
  stengels.forEach((st, i) => { let hh = st.hh, kl = S.riet, oud = false;
    if (lente) { if (st.nieuw) { hh *= 0.38; kl = '#86C08A'; } else { oud = true; kl = '#B8A882'; hh *= 0.92; } }
    const [tx, ty] = [st.bx + Math.sin(st.lean) * hh + st.sw, yb - Math.cos(st.lean) * hh];
    const kn = (u) => [lerp(st.bx, tx, u) + Math.sin(u * 2.2) * st.sw * 0.4, lerp(yb, ty, u)];
    ctx.strokeStyle = kl; ctx.lineWidth = lwS; ctx.beginPath(); for (let k = 0; k <= 10; k++) { const p = kn(k / 10); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    // bladeren: lang en smal (± 30 cm), schuin omhoog naar buiten, laatste derde hangt over; om en om (winter: bijna allemaal weg)
    const nb = winter || oud ? 2 : lente && st.nieuw ? 3 : 6;
    for (let k = 0; k < nb; k++) { const u = (winter || oud) ? 0.3 + k * 0.25 : 0.14 + k * (0.7 / nb), p = kn(u), sgn = (k + i) % 2 ? 1 : -1, Lb = Math.min(hh * 0.3, 32 * s) * (1 - u * 0.3) * (lente && st.nieuw ? 0.9 : 1), bw = Math.max(1.6, 1.6 * s), hk = winter ? 1.1 : 0.62;
      const c = (q) => [p[0] + sgn * (Math.sin(hk) * Lb * q + Lb * 0.2 * q * q), p[1] - Math.cos(hk) * Lb * q + Lb * (winter ? 0.9 : 0.62) * q * q * q];
      const Lz = [], Rz = []; for (let j = 0; j <= 10; j++) { const q = j / 10, c0 = c(q), c1 = c(Math.min(1, q + 0.05)), c2 = c(Math.max(0, q - 0.05)); const tx = c1[0] - c2[0], ty = c1[1] - c2[1], tl = Math.hypot(tx, ty) || 1, w = bw * Math.pow(1 - q, 0.7) * (q < 0.08 ? 0.6 + q * 5 : 1);
        Lz.push([c0[0] - ty / tl * w, c0[1] + tx / tl * w]); Rz.push([c0[0] + ty / tl * w, c0[1] - tx / tl * w]); }
      ctx.beginPath(); [...Lz, ...Rz.reverse()].forEach((q, j) => j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath();
      ctx.fillStyle = winter ? _b7mix(kl, '#8A7E66', 0.3) : (k % 2 ? kl : _b7d(kl, 0.15)); ctx.fill(); }
    if (pluim && !(lente && st.nieuw)) { // pluim (± 25 cm): losse bundel die aan de top naar één kant overbuigt
      const pl = Math.min(hh * 0.15, 28 * s), sg = st.lean >= 0 ? 1 : -1, pk = winter || oud ? B7.seizoen.winter.pluim : S.pluim;
      const c = (q) => [tx + sg * pl * (0.15 * q + 0.5 * q * q), ty - pl * (0.95 * q - 0.45 * q * q)];
      ctx.strokeStyle = pk; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let j = -2; j <= 2; j++) { ctx.lineWidth = Math.max(1.2, pl * (j === 0 ? 0.11 : 0.075)); ctx.beginPath(); for (let q2 = 0; q2 <= 12; q2++) { const q = q2 / 12, c0 = c(q), c1 = c(Math.min(1, q + 0.04)), ux = c1[0] - c0[0], uy = c1[1] - c0[1], ul = Math.hypot(ux, uy) || 1, off = j * pl * 0.05 * Math.sin(Math.PI * Math.min(1, q * 1.15)) + (j ? sg * pl * 0.04 * q * q : 0);
        const px = c0[0] - uy / ul * off, py = c0[1] + ux / ul * off + Math.abs(j) * pl * 0.05 * q * q; q2 ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } }
    else if (oud) { /* oude stengel van vorig jaar: afgeknakte top */ ctx.strokeStyle = kl; ctx.lineWidth = lwS; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + hh * 0.05, ty + hh * 0.09); ctx.stroke(); }
  });
  ctx.restore(); return ank;
}

// ---------- blad (dood eikenblad) ----------
function blad(ctx, x, y, s, o = {}) {
  const { a = 1, hoek = 0, vergaan = 0, vers = false, licht = false } = o, v = clamp(vergaan, 0, 1), c = Math.cos(hoek), si = Math.sin(hoek);
  const R = (p) => [x + (p[0] * c - p[1] * si) * s, y + (p[0] * si + p[1] * c) * s];
  const ank = { midden: [x, y], steel: R([-5.6, 0]), box: _b7rotBox(x, y, s, hoek, [-5.8, -3.2, 5.2, 3.2]) };
  if (a <= 0.01) return ank;
  // omtrek eikenblad: 5 ronde lobben per kant, lengte ± 10 cm (x van −4,8 tot 5), steel 0,8 cm
  const rand = (kant) => { const P = []; for (let i = 0; i <= 60; i++) { const u = i / 60, xx = lerp(-4.6, 5.0, u); const env = Math.sin(Math.PI * Math.pow(u, 0.85)) * 3.0 * (0.75 + 0.25 * u);
    const lob = 0.62 + 0.38 * Math.abs(Math.cos(u * Math.PI * 4.6 + 0.4)); const erosie = v > 0.6 ? 1 - (v - 0.6) * 1.3 * (0.5 + 0.5 * hash(Math.floor(u * 14) + (kant > 0 ? 50 : 0))) : 1; P.push([xx, kant * env * lob * Math.max(0.1, erosie)]); } return P; };
  const omt = [...rand(-1), ...rand(1).reverse()];
  const kl = vers ? '#6FAE6A' : _b7mix('#B5843E', '#5A4632', clamp(v * 1.4, 0, 1));
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const lw = 1 / s;
  // steel
  _b7lijn(ctx, [[-4.6, 0], [-5.7, 0.15]], _b7d(kl, 0.2), 0.22);
  if (v < 0.97) { ctx.beginPath(); omt.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    // gaten (vraat en afbraak) als uitsparingen
    const ng = Math.floor(v * 14); for (let k = 0; k < ng; k++) { const hx = -3.6 + hash(k * 3 + 1) * 7.6, hy = (hash(k * 3 + 2) - 0.5) * 3.2, hr = 0.25 + hash(k * 3 + 3) * 0.55 * (0.5 + v); ctx.moveTo(hx + hr, hy); ctx.ellipse(hx, hy, hr, hr * 0.75, k, 0, 6.283); }
    ctx.fillStyle = kl; ctx.fill('evenodd'); ctx.strokeStyle = licht ? C.goud : _b7d(kl, 0.25); ctx.lineWidth = licht ? 3 * lw : lw; ctx.stroke(); }
  // nerven (blijven het langst over)
  const nerf = vers ? '#A8D49A' : _b7mix('#D8B070', '#8A7458', v); const nv = clamp(1 - Math.max(0, v - 0.85) * 4, 0.25, 1);
  ctx.save(); ctx.globalAlpha *= nv; _b7lijn(ctx, [[-4.6, 0], [0, 0.05], [4.8, 0]], nerf, 0.16);
  for (let k = 0; k < 5; k++) for (const kant of [-1, 1]) { const u = 0.14 + k * 0.17, xx = lerp(-4.6, 5.0, u); if (v > 0.9 && hash(k * 2 + kant) < 0.5) continue; _b7lijn(ctx, [[xx, 0], [xx + 0.7, kant * 1.6 * Math.sin(Math.PI * u)]], nerf, 0.08); }
  ctx.restore();
  ctx.restore(); return ank;
}

// ---------- kleine eigen plantjes voor de iconen ----------
function _b7waterplant(ctx, x, yb, hp, o = {}) { // ondergedoken waterplant (fonteinkruid): stengel met smalle blaadjes om en om
  const { t = 0, kl = B7.plant } = o; ctx.save(); ctx.lineCap = 'round';
  const pt = (u) => [x + Math.sin(u * 3 + t * 0.8) * hp * 0.05 * u, yb - u * hp];
  ctx.strokeStyle = _b7d(kl, 0.15); ctx.lineWidth = Math.max(1.2, hp * 0.018); ctx.beginPath(); for (let k = 0; k <= 12; k++) { const p = pt(k / 12); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  for (let k = 1; k <= 7; k++) { const u = k / 8, p = pt(u), sg = k % 2 ? 1 : -1, l = hp * 0.16 * (1 - u * 0.4); ctx.beginPath(); ctx.ellipse(p[0] + sg * l * 0.45, p[1] - l * 0.2, l * 0.52, Math.max(1.2, l * 0.14), sg * -0.45, 0, 6.283); ctx.fillStyle = k % 2 ? kl : _b7d(kl, 0.12); ctx.fill(); }
  ctx.restore(); }
function _b7moleculeCO2(ctx, x, y, r) { ctx.fillStyle = B7.co2; for (const dx of [-1.6, 0, 1.6]) { ctx.beginPath(); ctx.arc(x + dx * r, y, dx ? r * 0.85 : r, 0, 6.283); ctx.fill(); } }
function _b7mineraal(ctx, x, y, r, an = 0) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a2 = an + i / 6 * 6.283; ctx.lineTo(x + Math.cos(a2) * r, y + Math.sin(a2) * r * 0.85); } ctx.closePath(); ctx.fillStyle = _b7mix(B7.mineraal, B7.plaat, 0.35); ctx.fill(); ctx.strokeStyle = B7.mineraal; ctx.lineWidth = Math.max(1.5, r * 0.18); ctx.stroke(); }

// ---------- mot (berkenspanner) en kever, van boven (voor populatieRij en iconen) ----------
function _b7mot(ctx, x, y, s, kl, o = {}) { // berkenspanner in rust, van boven; eenheid 1 = 1 cm, spanwijdte ± 4,5 cm. Kop wijst naar +x (draai met o.hoek).
  // Voorvleugels breed driehoekig en plat uitgespreid, achtervleugels rond en deels eronder; geveerde sprieten.
  const { hoek = 0 } = o; ctx.save(); ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(s, s); ctx.lineJoin = 'round';
  const som = _b7hex(kl).reduce((a2, b) => a2 + b, 0), licht = som > 400, d = _b7d(kl, licht ? 0.3 : 0.25), lw = 1 / s, sp = licht ? _b7d(kl, 0.6) : _b7l(kl, 0.12);
  for (const k of [-1, 1]) {
    const ach = [[-0.25, k * 0.15], [-0.55, k * 0.9], [-0.95, k * 1.55], [-1.45, k * 1.45], [-1.55, k * 0.85], [-1.1, k * 0.2]]; _b7vul(ctx, ach, _b7mix(kl, '#000000', 0.08), d, lw);
    const voor = [[0.32, k * 0.14], [0.35, k * 1.0], [0.12, k * 2.25, 1], [-0.75, k * 2.0], [-1.25, k * 1.25], [-0.85, k * 0.2]]; _b7vul(ctx, voor, kl, d, lw);
    ctx.save(); _b7glad(ctx, voor); ctx.clip(); ctx.fillStyle = sp; // spikkels en twee dwarslijntjes (tekening van de berkenspanner)
    for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(-1.0 + hash(i * 3 + k + 7) * 1.3, k * (0.3 + hash(i * 5 + k + 3) * 1.8), 0.07, 0.045, i, 0, 6.283); ctx.fill(); }
    ctx.strokeStyle = sp; ctx.lineWidth = 0.06; ctx.beginPath(); ctx.moveTo(0.1, k * 0.4); ctx.quadraticCurveTo(-0.15, k * 1.2, -0.25, k * 2.1); ctx.moveTo(-0.55, k * 0.35); ctx.quadraticCurveTo(-0.75, k * 1.1, -0.9, k * 1.85); ctx.stroke(); ctx.restore(); }
  _b7vul(ctx, _b7buis([[0.5, 0], [-0.2, 0], [-1.15, 0]], [0.34, 0.36, 0.2]), _b7mix(kl, '#6A6458', 0.45), null);
  for (const k of [-1, 1]) { _b7lijn(ctx, [[0.5, k * 0.08], [0.85, k * 0.32], [1.1, k * 0.62]], _b7mix(kl, '#6A6458', 0.5), 0.05);
    ctx.strokeStyle = _b7mix(kl, '#6A6458', 0.5); ctx.lineWidth = 0.025; for (let i = 1; i < 6; i++) { const q = i / 6, px = lerp(0.5, 1.1, q), py = k * lerp(0.08, 0.62, q); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 0.06, py - k * 0.06); ctx.stroke(); } }
  ctx.restore(); }
function _b7kever(ctx, x, y, s, kl, o = {}) { // eenheid 1 = 1 cm, lijf ± 1 × 0,65 cm (bladkever), van boven; kop wijst naar +x
  const { hoek = 0, t = 0 } = o; ctx.save(); ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const lw = 1 / s, poot = '#3A342C', st = Math.sin(t * 8) * 0.03;
  for (const k of [-1, 1]) for (const [px, an, l] of [[0.22, 0.75, 0.22], [0.02, 1.5, 0.2], [-0.2, 2.25, 0.24]]) { const b = [px, k * 0.25], m = [px + Math.cos(an) * l, k * (0.25 + Math.sin(an) * l)], e = [m[0] + (an < 1.2 ? 0.12 : an > 2 ? -0.12 : 0) + st * k, m[1] + k * 0.1]; _b7lijn(ctx, [b, m, e], poot, 0.045); }
  for (const k of [-1, 1]) _b7lijn(ctx, [[0.5, k * 0.07], [0.64, k * 0.17], [0.72, k * 0.3]], poot, 0.03);
  const L = [[0.2, -0.33], [0.2, 0.33], [-0.3, 0.34], [-0.5, 0.17], [-0.54, 0], [-0.5, -0.17], [-0.3, -0.34]]; _b7vul(ctx, L, kl, _b7d(kl, 0.35), lw);
  _b7lijn(ctx, [[0.2, 0], [-0.53, 0]], _b7d(kl, 0.4), 0.022);
  ctx.beginPath(); ctx.ellipse(-0.06, -0.17, 0.11, 0.05, 0.2, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
  _b7vul(ctx, [[0.2, -0.26], [0.4, -0.21], [0.43, 0], [0.4, 0.21], [0.2, 0.26]], _b7d(kl, 0.3)); ctx.beginPath(); ctx.ellipse(0.48, 0, 0.08, 0.12, 0, 0, 6.283); ctx.fillStyle = '#2A2620'; ctx.fill();
  ctx.restore(); }

// ---------- organisme-icoon: tekent een soort passend in een cirkel met straal r ----------
function _b7icoon(ctx, soort, x, y, r, o = {}) {
  const t = o.t || 0, fit = (fn, ext) => { const b = fn(0, 0, 1, true); const bw = b[2] - b[0], bh = b[3] - b[1], k = (r * 1.7) / Math.max(bw, bh * 1.05) * (ext || 1); fn(x - (b[0] + bw / 2) * k, y - (b[1] + bh / 2) * k, k, false); };
  const A = (no) => no ? { a: 0 } : {};
  switch (soort) {
    case 'kikker': return fit((px, py, k, no) => kikker(ctx, px, py, k, Object.assign({ t }, A(no))).box);
    case 'libel': return fit((px, py, k, no) => libel(ctx, px, py, k, Object.assign({ hoek: -0.5, t }, A(no))).box);
    case 'reiger': return fit((px, py, k, no) => reiger(ctx, px, py, k, Object.assign({ t }, A(no))).box);
    case 'waterkever': return fit((px, py, k, no) => waterkever(ctx, px, py, k, Object.assign({ hoek: -0.6, t }, A(no))).box);
    case 'waterslak': return fit((px, py, k, no) => waterslak(ctx, px, py, k, Object.assign({ t }, A(no))).box);
    case 'muggenlarve': return fit((px, py, k, no) => muggenlarve(ctx, px, py, k, Object.assign({ t }, A(no))).box);
    case 'larve': return fit((px, py, k, no) => _b7libellarve(ctx, px, py, k, Object.assign({}, A(no))).box);
    case 'alg': return fit((px, py, k, no) => alg(ctx, px, py, k, Object.assign({ t, hoek: 0.35 }, A(no))).box, 0.95);
    case 'blad': return fit((px, py, k, no) => blad(ctx, px, py, k, Object.assign({ hoek: -0.5 }, A(no))).box);
    case 'riet': return fit((px, py, k, no) => riet(ctx, px, py, k, Object.assign({ h: 180, t }, A(no))).box, 1.05);
    case 'kroos': { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.9, 0, 6.283); ctx.clip(); ctx.fillStyle = B7.water; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); kroos(ctx, x, y, r * 0.42, { w: r * 1.4, aanzicht: 'boven', h: r * 1.2, dicht: 0.6 }); ctx.restore(); return; }
    case 'waterplant': { _b7waterplant(ctx, x - r * 0.22, y + r * 0.75, r * 1.45, { t }); return _b7waterplant(ctx, x + r * 0.28, y + r * 0.75, r * 1.1, { t: t + 1 }); }
    case 'bacterie': return bacterien(ctx, x - r * 0.7, y - r * 0.55, r * 1.4, r * 1.1, { n: 5, L: r * 0.42, seed: 2 });
    case 'schimmel': { blad(ctx, x, y, r * 0.15, { hoek: -0.4, vergaan: 0.35 }); return schimmeldraden(ctx, x - r * 0.62, y - r * 0.5, r * 1.24, r * 1.0, { n: 3, dik: Math.max(1.5, r * 0.035) }); }
    case 'mot': return _b7mot(ctx, x, y, r * 0.32, '#D8D4C8', { hoek: -Math.PI / 2 });
    case 'kever': return _b7kever(ctx, x, y, r * 1.2, '#7A9A4E', { hoek: -Math.PI / 2 });
  }
}
// libellenlarve (± 4 cm), zijaanzicht, alleen als icoon in een voedselweb
function _b7libellarve(ctx, x, y, s, o = {}) { // glazenmakerlarve (± 4,5 cm), van opzij: lang achterlijf, vleugelschedes, brede kop met grote ogen, zes poten
  const { a = 1 } = o; const ank = { box: [x - 2.6 * s, y - 1.1 * s, x + 2.0 * s, y + 0.45 * s] }; if (a <= 0.01) return ank;
  const kl = '#6E6A48'; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [b, m, e] of [[[0.9, -0.35], [1.3, 0.05], [1.6, 0.4]], [[0.45, -0.35], [0.55, 0.05], [0.3, 0.42]], [[0.05, -0.35], [-0.35, 0.05], [-0.75, 0.42]]]) _b7lijn(ctx, [b, m, e], _b7d(kl, 0.2), 0.09);
  const L = [[-2.5, -0.45], [-2.0, -0.85], [-0.6, -0.95], [0.3, -0.85], [1.15, -0.75], [1.55, -0.95], [1.95, -0.7], [1.95, -0.35], [1.3, -0.25], [0.3, -0.3], [-1.0, -0.2], [-2.3, -0.25]];
  _b7vul(ctx, L, kl, _b7l(kl, 0.2), 1 / s);
  ctx.save(); _b7glad(ctx, L); ctx.clip(); ctx.fillStyle = _b7d(kl, 0.22); for (let i = 0; i < 7; i++) ctx.fillRect(-2.3 + i * 0.32, -1, 0.05, 0.9);
  ctx.fillStyle = _b7l(kl, 0.12); ctx.beginPath(); ctx.ellipse(-0.1, -0.78, 0.75, 0.14, 0.05, 0, 6.283); ctx.fill(); ctx.restore(); // vleugelschedes
  ctx.beginPath(); ctx.ellipse(1.6, -0.75, 0.24, 0.2, 0, 0, 6.283); ctx.fillStyle = '#3A3A28'; ctx.fill();
  ctx.restore(); return ank; }

// ---------- voedselPijl ----------
function voedselPijl(ctx, van, naar, o = {}) {
  const { a = 1, krom = 0, lw = 5, kleur = C.goud } = o, u = o.u == null ? 1 : clamp(o.u, 0, 1), mg = Array.isArray(o.marge) ? o.marge : [o.marge || 0, o.marge || 0];
  const dx = naar[0] - van[0], dy = naar[1] - van[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const ctrl = [(van[0] + naar[0]) / 2 + nx * krom * 2, (van[1] + naar[1]) / 2 + ny * krom * 2];
  const Q = (tt) => [(1 - tt) * (1 - tt) * van[0] + 2 * (1 - tt) * tt * ctrl[0] + tt * tt * naar[0], (1 - tt) * (1 - tt) * van[1] + 2 * (1 - tt) * tt * ctrl[1] + tt * tt * naar[1]];
  const Lb = L * (1 + Math.abs(krom) / L * 0.6), t0 = clamp(mg[0] / Lb, 0, 0.45), t1 = 1 - clamp(mg[1] / Lb, 0, 0.45), te = lerp(t0, t1, u);
  const ank = { begin: Q(t0), eind: Q(t1), midden: Q((t0 + t1) / 2) };
  if (a <= 0.01 || u <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = kleur; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const p = Q(lerp(t0, te, i / 30)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  const e = Q(te), e2 = Q(te - 0.01), an = Math.atan2(e[1] - e2[1], e[0] - e2[0]), kop = lw * 4.2;
  ctx.beginPath(); ctx.moveTo(e[0] - kop * Math.cos(an - 0.5), e[1] - kop * Math.sin(an - 0.5)); ctx.lineTo(e[0], e[1]); ctx.lineTo(e[0] - kop * Math.cos(an + 0.5), e[1] - kop * Math.sin(an + 0.5)); ctx.stroke();
  ctx.restore(); return ank;
}

// ---------- voedselWeb ----------
function voedselWeb(ctx, knopen, pijlen, o = {}) {
  const { a = 1, t = 0 } = o, fase = o.fase == null ? 1 : clamp(o.fase, 0, 1), focus = o.licht == null ? null : (Array.isArray(o.licht) ? o.licht : [o.licht]);
  const K = {}; knopen.forEach(k => { const r = k.r || 70; K[k.id] = { midden: [k.x, k.y], r, boven: [k.x, k.y - r], onder: [k.x, k.y + r], links: [k.x - r, k.y], rechts: [k.x + r, k.y] }; });
  const PL = pijlen.map(p => Array.isArray(p) ? { van: p[0], naar: p[1] } : p);
  const ank = { knopen: K, pijlen: [] };
  const fA = (id) => focus === null || focus.includes(id) ? 1 : 0.35;
  ctx.save(); ctx.globalAlpha *= a;
  // pijlen eerst (onder de knopen)
  PL.forEach((p, i) => { const A = K[p.van], Bn = K[p.naar]; if (!A || !Bn) return; const u = clamp((fase - 0.35 - i / PL.length * 0.65) / (0.65 / PL.length), 0, 1);
    const al = focus === null || focus.includes(p.van) || focus.includes(p.naar) ? 1 : 0.35;
    ank.pijlen.push(voedselPijl(ctx, A.midden, Bn.midden, { marge: [A.r + 8, Bn.r + 10], krom: p.krom || 0, u, a: al, lw: o.lw || 5 })); });
  knopen.forEach((k, i) => { const u = clamp((fase - i / knopen.length * 0.3) / 0.06, 0, 1); if (u <= 0) return; const r = (k.r || 70) * lerp(0.7, 1, ease(u));
    ctx.save(); ctx.globalAlpha *= ease(u) * fA(k.id); ctx.beginPath(); ctx.arc(k.x, k.y, r, 0, 6.283); ctx.fillStyle = B7.plaat; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(k.x, k.y, r - 2, 0, 6.283); ctx.clip(); _b7icoon(ctx, k.soort, k.x, k.y, r * 0.8, { t }); ctx.restore();
    ctx.beginPath(); ctx.arc(k.x, k.y, r, 0, 6.283); ctx.strokeStyle = B7.rol[k.rol] || C.line; ctx.lineWidth = Math.max(3, r * 0.06); ctx.stroke();
    if (focus && focus.includes(k.id) && o.gouden !== false && focus.length < knopen.length) { ctx.beginPath(); ctx.arc(k.x, k.y, r + 9, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore(); });
  ctx.restore(); return ank;
}

// ---------- kringloopSchema ----------
function kringloopSchema(ctx, o = {}) {
  const { a = 1, t = 0, dood = false } = o, x = o.x || 960, y = o.y || 470, R = o.R || 300, fase = o.fase == null ? 1 : clamp(o.fase, 0, 1), rk = R * 0.34;
  const pos = { producent: [x - R, y], consument: [x, y - R * 0.78], reducent: [x + R, y], mineralen: [x, y + R * 0.78] };
  const zon = [x - R * 1.05, y - R * 1.0], zr = R * 0.22;
  const nm = (n) => { const p = pos[n]; return n === 'producent' ? [p[0] - rk - 20, p[1] + 12] : n === 'consument' ? [p[0] + rk + 20, p[1] - rk * 0.55] : n === 'reducent' ? [p[0] + rk + 20, p[1] + 12] : [p[0] + rk + 20, p[1] + rk * 0.5]; };
  const ank = { pijlen: {}, zon: { midden: zon, r: zr, naam: [zon[0], zon[1] - zr - 22] } };
  Object.keys(pos).forEach(n => ank[n] = { midden: pos[n], r: rk, naam: nm(n) });
  const st = (f0) => clamp((fase - f0) / 0.1, 0, 1);
  const fA = (n) => (o.licht == null || o.licht === n || (Array.isArray(o.licht) && o.licht.includes(n))) ? 1 : 0.35;
  // pijlen langs de kring (boog met de klok mee)
  const boog = (A, Bn, kl, u, sleutel, lwd = 5, gouden = false) => { const a0 = Math.atan2(A[1] - y, (A[0] - x) / 1) , a1 = Math.atan2(Bn[1] - y, Bn[0] - x); let d = a1 - a0; while (d <= 0) d += 6.283;
    const rr = (an) => { const ex = R, ey = R * 0.78; return [x + Math.cos(an) * ex, y + Math.sin(an) * ey]; };
    // start en eind net buiten de cirkels
    const da = (rk + 14) / R; const s0 = a0 + da, s1 = a0 + d - da - 0.02; ank.pijlen[sleutel] = { midden: rr((s0 + s1) / 2) };
    if (u <= 0.01) return; const se = lerp(s0, s1, u); ctx.save(); ctx.strokeStyle = kl; ctx.lineWidth = lwd; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const p = rr(lerp(s0, se, i / 40)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    const e = rr(se), e2 = rr(se - 0.02), an = Math.atan2(e[1] - e2[1], e[0] - e2[0]), kop = lwd * 4; ctx.beginPath(); ctx.moveTo(e[0] - kop * Math.cos(an - 0.5), e[1] - kop * Math.sin(an - 0.5)); ctx.lineTo(e[0], e[1]); ctx.lineTo(e[0] - kop * Math.cos(an + 0.5), e[1] - kop * Math.sin(an + 0.5)); ctx.stroke(); ctx.restore(); };
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalAlpha *= Math.min(fA('producent'), fA('consument')) < 1 && o.licht !== 'producent' && o.licht !== 'consument' ? 0.35 : 1; boog(pos.producent, pos.consument, C.goud, st(0.1), 'pc', 5); ctx.restore();
  ctx.save(); ctx.globalAlpha *= (o.licht == null || ['consument', 'reducent'].includes(o.licht)) ? 1 : 0.35; boog(pos.consument, pos.reducent, C.line, st(0.3), 'cr', 4); ctx.restore();
  ctx.save(); ctx.globalAlpha *= (o.licht == null || ['reducent', 'mineralen'].includes(o.licht)) ? 1 : 0.35; boog(pos.reducent, pos.mineralen, C.line, st(0.5), 'rm', 4); ctx.restore();
  ctx.save(); ctx.globalAlpha *= (o.licht == null || ['mineralen', 'producent'].includes(o.licht)) ? 1 : 0.35; boog(pos.mineralen, pos.producent, C.line, st(0.7), 'mp', 4); ctx.restore();
  if (dood) { const u = st(0.8); const p0 = [pos.producent[0] + rk + 14, pos.producent[1] + 8], p1 = [pos.reducent[0] - rk - 14, pos.reducent[1] + 8]; ank.pijlen.pr = { midden: [x, y + 8] };
    if (u > 0.01) { ctx.save(); ctx.setLineDash([14, 10]); ctx.globalAlpha *= 0.9; voedselPijl(ctx, p0, [lerp(p0[0], p1[0], u), p1[1]], { kleur: C.line, lw: 3.5 }); ctx.restore(); } }
  // licht van de zon naar de producent: golvende teal lijn
  { const u = clamp((fase - 0.8) / 0.15, 0, 1), p0 = [zon[0] + zr * 0.75, zon[1] + zr * 0.75], p1 = [pos.producent[0] - rk * 0.35, pos.producent[1] - rk - 10]; ank.pijlen.licht = { midden: [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2] };
    if (u > 0.01) { ctx.save(); ctx.globalAlpha *= ease(u) * fA('zon'); zonIcoon(ctx, zon[0], zon[1], zr * 2, { t });
      const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ux = (p1[0] - p0[0]) / L, uy = (p1[1] - p0[1]) / L, nx = -uy, ny = ux, le = L * u;
      ctx.strokeStyle = B7.abio; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 50; i++) { const d = le * i / 50, w = Math.sin(d / 16 - t * 3) * 7 * Math.min(1, (le - d) / 30 + 0.2); const px = p0[0] + ux * d + nx * w, py = p0[1] + uy * d + ny * w; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
      const e = [p0[0] + ux * le, p0[1] + uy * le], an = Math.atan2(uy, ux); ctx.beginPath(); ctx.moveTo(e[0] - 18 * Math.cos(an - 0.5), e[1] - 18 * Math.sin(an - 0.5)); ctx.lineTo(e[0], e[1]); ctx.lineTo(e[0] - 18 * Math.cos(an + 0.5), e[1] - 18 * Math.sin(an + 0.5)); ctx.stroke(); ctx.restore(); } }
  // knopen
  const knoop = (n, f0, rol, teken) => { const u = st(f0); if (u <= 0) return; const p = pos[n]; ctx.save(); ctx.globalAlpha *= ease(u) * fA(n); const r = rk * lerp(0.75, 1, ease(u));
    ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.283); ctx.fillStyle = B7.plaat; ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], r - 2, 0, 6.283); ctx.clip(); teken(p, r); ctx.restore();
    ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.283); ctx.strokeStyle = rol; ctx.lineWidth = Math.max(3, r * 0.05); ctx.stroke();
    if (o.licht === n) { ctx.beginPath(); ctx.arc(p[0], p[1], r + 9, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore(); };
  knoop('producent', 0, B7.rol.producent, (p, r) => { _b7waterplant(ctx, p[0] - r * 0.25, p[1] + r * 0.75, r * 1.35, { t }); _b7waterplant(ctx, p[0] + r * 0.3, p[1] + r * 0.75, r * 1.05, { t: t + 1 }); });
  knoop('consument', 0.2, B7.rol.consument, (p, r) => _b7icoon(ctx, 'kikker', p[0], p[1] + r * 0.05, r * 0.85, { t }));
  knoop('reducent', 0.4, B7.rol.reducent, (p, r) => _b7icoon(ctx, 'schimmel', p[0], p[1], r * 0.85, { t }));
  knoop('mineralen', 0.6, B7.mineraal, (p, r) => { [[-0.45, 0.2, 0.17, 0.3], [-0.12, 0.38, 0.13, 1], [-0.5, -0.25, 0.12, 2]].forEach(([dx, dy, rr, an]) => _b7mineraal(ctx, p[0] + dx * r, p[1] + dy * r, rr * r, an));
    [[0.35, -0.3], [0.42, 0.2], [0.05, -0.05], [0.12, -0.5]].forEach(([dx, dy], i) => { const w = wander(i + 70, t, r * 0.03, 0.4); _b7moleculeCO2(ctx, p[0] + dx * r + w.x, p[1] + dy * r + w.y, r * 0.065); }); });
  // één stof volgen
  if (o.stof != null && fase >= 0.8) { const order = ['producent', 'consument', 'reducent', 'mineralen']; const u = ((o.stof % 1) + 1) % 1, f = u * 4, i = Math.floor(f), w = ease(f - i);
    const A = Math.atan2(pos[order[i]][1] - y, pos[order[i]][0] - x); let Bn = Math.atan2(pos[order[(i + 1) % 4]][1] - y, pos[order[(i + 1) % 4]][0] - x); while (Bn <= A) Bn += 6.283;
    const an = lerp(A, Bn, w), px = x + Math.cos(an) * R, py = y + Math.sin(an) * R * 0.78; ctx.beginPath(); ctx.arc(px, py, 12, 0, 6.283); ctx.fillStyle = B7.co2; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); ank.stof = [px, py]; }
  ctx.restore(); return ank;
}

// ---------- populatieRij ----------
function populatieRij(ctx, x, y, n, o = {}) {
  const { a = 1, soort = 'mot', t = 0, rijen = 1, wegStijl = 'kruis' } = o, s = o.s || (soort === 'mot' ? 22 : 60);
  const maat = soort === 'mot' ? 4.6 * s : 1.3 * s, afst = o.afstand || maat * 1.25, kl = o.kleuren || ['#D8D4C8'], weg = o.weg || [], licht = o.licht || [], wu = clamp(o.wegU || 0, 0, 1);
  const perRij = Math.ceil(n / rijen), br = (perRij - 1) * afst, hRij = soort === 'mot' ? 2.8 * s : 1.5 * s;
  const ank = { posities: [], breedte: br + maat, maat };
  for (let i = 0; i < n; i++) { const r = Math.floor(i / perRij), c = i % perRij; ank.posities.push([x - br / 2 + c * afst + (hash(i * 3 + 1) - 0.5) * afst * 0.12, y - (rijen - 1) * hRij * 0.6 + r * hRij * 1.2 + (hash(i * 3 + 2) - 0.5) * hRij * 0.15]); }
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a;
  ank.posities.forEach((p, i) => { const isWeg = weg.includes(i), k = kl[i % kl.length], hk = (soort === 'mot' ? 0 : -Math.PI / 2) + (hash(i * 7) - 0.5) * 0.25;
    let sc = 1; if (isWeg && wegStijl === 'weg') sc = 1 - ease(wu); if (sc <= 0.02) return;
    if (licht.includes(i)) { ctx.beginPath(); ctx.arc(p[0], p[1], maat * 0.58 * sc, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); }
    if (soort === 'mot') _b7mot(ctx, p[0], p[1] + s * 0.2, s * sc, k, { hoek: -Math.PI / 2 + hk, t: t + i }); else _b7kever(ctx, p[0], p[1], s * sc, k, { hoek: hk, t: t + i });
    if (isWeg && wegStijl === 'kruis') _b7kruis(ctx, p[0], p[1], maat * 0.4, wu); });
  ctx.restore(); return ank;
}

// ---------- poel ----------
function poel(ctx, x, y, w, h, o = {}) { return o.doorsnede ? _b7poelDoorsnede(ctx, x, y, w, h, o) : _b7poelSchuin(ctx, x, y, w, h, o); }
function _b7poelDoorsnede(ctx, x, y, w, h, o) {
  const { a = 1, t = 0, seizoen = 'zomer' } = o, S = B7.seizoen[seizoen] || B7.seizoen.zomer, winter = seizoen === 'winter';
  const Bm = o.breedte || 10, k = w / (Bm * 100 * 1.3); // px per cm
  const kroosF = winter ? 0 : clamp(o.kroos == null ? 0.3 : o.kroos, 0, 1), bladF = clamp(o.blad == null ? (seizoen === 'herfst' ? 0.5 : 0) : o.blad, 0, 1);
  const m = (w - Bm * 100 * k) / 2, xa = x + m, xb = x + w - m, yW = y + h * 0.42, D = Math.min((o.diepte || 1.5) * 100 * k, (y + h - yW) * 0.62), yG = yW - 25 * k, Tm = Math.max(18, 30 * k);
  const diep = (u) => D * Math.pow(Math.sin(Math.PI * clamp(u, 0, 1)), 0.55) * (1 + 0.06 * Math.sin(u * 7));
  const bed = []; for (let i = 0; i <= 40; i++) { const u = i / 40; bed.push([lerp(xa, xb, u), yW + diep(u)]); }
  const bedY = (px) => yW + diep((px - xa) / (xb - xa));
  const sl = 70 * k; // breedte van het talud boven water
  const top = [[x, yG], [xa - sl, yG], [xa - sl * 0.45, yG + (yW - yG) * 0.25], [xa, yW], ...bed.slice(1, -1), [xb, yW], [xb + sl * 0.45, yG + (yW - yG) * 0.25], [xb + sl, yG], [x + w, yG]];
  const xm = (xa + xb) / 2;
  const ank = { schaal: k, oppervlak: yW, water: [xm, yW + D * 0.62], bodem: [xm, yW + D], modder: [xm, yW + D + Tm * 0.5], oeverL: [x + (xa - sl - x) * 0.5, yG], oeverR: [xb + sl + (x + w - xb - sl) * 0.5, yG],
    rietL: null, rietR: null, kroos: [lerp(xa, xb, 0.55), yW], ijs: [xm, yW + 6], plant: null, winterplek: [lerp(xa, xb, 0.62), bedY(lerp(xa, xb, 0.62)) + Tm * 0.45], randen: [xa, xb], diepte: D };
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // grond
  ctx.beginPath(); ctx.moveTo(x, y + h); top.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fillStyle = B7.grond; ctx.fill();
  // grassprietjes/graslaag op de oevers
  ctx.fillStyle = S.gras; ctx.fillRect(x, yG - 3, xa - sl - x + 2, Math.max(6, 6 * k)); ctx.fillRect(xb + sl - 2, yG - 3, x + w - xb - sl + 2, Math.max(6, 6 * k));
  ctx.strokeStyle = S.gras; ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const px = i < 13 ? x + 10 + hash(i) * (xa - sl - x - 20) : xb + sl + 10 + hash(i) * (x + w - xb - sl - 20); const hh = (winter ? 4 : 8 + 6 * hash(i * 3)) * Math.max(1, k * 0.8); ctx.beginPath(); ctx.moveTo(px, yG - 2); ctx.lineTo(px + (hash(i * 5) - 0.5) * 5, yG - 2 - hh); ctx.stroke(); }
  if (winter) { ctx.fillStyle = '#DCE4EA'; ctx.fillRect(x, yG - 5, xa - sl - x, 4); ctx.fillRect(xb + sl, yG - 5, x + w - xb - sl, 4); }
  // modderlaag langs de bodem
  ctx.beginPath(); bed.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = bed.length - 1; i >= 0; i--) { const p = bed[i], u = i / 40, tm = Tm * Math.pow(Math.sin(Math.PI * u), 0.4); ctx.lineTo(p[0], p[1] + tm); } ctx.closePath(); ctx.fillStyle = B7.modder; ctx.fill();
  ctx.fillStyle = rgba(B7.modderL, 0.8); for (let i = 0; i < 26; i++) { const u = 0.08 + hash(i * 7 + 3) * 0.84, px = lerp(xa, xb, u), py = bedY(px) + Tm * (0.2 + 0.55 * hash(i * 5 + 1)) * Math.pow(Math.sin(Math.PI * u), 0.4); ctx.beginPath(); ctx.ellipse(px, py, 2.5, 1.6, 0, 0, 6.283); ctx.fill(); }
  // water
  ctx.beginPath(); ctx.moveTo(xa, yW); bed.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(xb, yW); ctx.closePath(); ctx.fillStyle = B7.water; ctx.fill();
  // ondergedoken waterplanten vanuit de bodem
  if (o.planten !== false) { [[0.24, 0.7], [0.34, 0.85], [0.66, 0.78], [0.77, 0.6]].forEach(([u, f], i) => { const px = lerp(xa, xb, u), pb = bedY(px) + 3, hp = (pb - yW) * f * (winter ? 0.35 : seizoen === 'herfst' ? 0.75 : seizoen === 'lente' ? 0.6 : 1);
    _b7waterplant(ctx, px, pb, hp, { t: t + i, kl: S.plant }); if (i === 1) ank.plant = [px, pb - hp]; }); }
  // dode bladeren op de bodem
  if (bladF > 0) { const nb = Math.round(bladF * 16); for (let i = 0; i < nb; i++) { const u = 0.12 + hash(i * 11 + 2) * 0.76, px = lerp(xa, xb, u), py = bedY(px) - 1.5; blad(ctx, px, py, Math.max(1.6, k * 0.9), { hoek: (hash(i * 3) - 0.5) * 0.5, vergaan: 0.2 + 0.6 * hash(i * 5) }); } }
  // riet in de ondiepe rand en op de oever
  if (o.riet !== false) { const pl = (px, n, sd) => { const pb = px > xa && px < xb ? bedY(px) : yG; return riet(ctx, px, pb, k, { n, breed: 40 * k * n * 0.5, t: t + sd, seizoen, h: 175 }); };
    ank.rietL = pl(xa + 25 * k, 5, 0).top; pl(xa - 30 * k, 3, 2); ank.rietR = pl(xb - 30 * k, 4, 1).top; }
  // drijvend blad in de herfst
  if (seizoen === 'herfst' && bladF > 0) for (let i = 0; i < 4; i++) { const px = lerp(xa, xb, 0.2 + i * 0.18 + hash(i) * 0.05); blad(ctx, px, yW - 1, Math.max(1.6, k * 0.9), { hoek: hash(i * 9) * 3, vergaan: 0 }); }
  // kroos op het oppervlak (vlekken)
  if (kroosF > 0) { const nPl = Math.round(kroosF * 5) || 1; for (let i = 0; i < nPl; i++) { const c = lerp(xa, xb, (i + 0.5) / nPl), bw = (xb - xa) / nPl * Math.min(1, kroosF * 1.6) * 0.9; kroos(ctx, c, yW, Math.max(16, k * 6), { w: bw, dicht: 0.9, seed: i + 3 }); if (i === Math.floor(nPl / 2)) ank.kroos = [c, yW]; } }
  // oppervlak / ijs
  if (winter) { const ti = Math.max(10, 10 * k); ctx.beginPath(); ctx.moveTo(xa - 2, yW - 2); ctx.lineTo(xb + 2, yW - 2); ctx.lineTo(xb - 4, yW + ti); ctx.lineTo(xa + 4, yW + ti); ctx.closePath(); ctx.fillStyle = B7.ijs; ctx.fill();
    ctx.strokeStyle = B7.ijsR; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xa - 2, yW - 2); ctx.lineTo(xb + 2, yW - 2); ctx.stroke();
    ctx.strokeStyle = '#8FAABC'; ctx.lineWidth = 1.5; for (let i = 0; i < 5; i++) { const px = lerp(xa, xb, 0.15 + i * 0.17 + hash(i) * 0.04); ctx.beginPath(); ctx.moveTo(px, yW); ctx.lineTo(px + 3, yW + ti * 0.9); ctx.stroke(); } ank.ijs = [xm, yW + ti / 2]; }
  else { ctx.strokeStyle = B7.waterL; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xa, yW); ctx.lineTo(xb, yW); ctx.stroke(); }
  ctx.restore(); return ank;
}
function _b7poelSchuin(ctx, x, y, w, h, o) {
  const { a = 1, t = 0, seizoen = 'zomer' } = o, S = B7.seizoen[seizoen] || B7.seizoen.zomer, winter = seizoen === 'winter';
  const kroosF = winter ? 0 : clamp(o.kroos == null ? 0.3 : o.kroos, 0, 1), bladF = clamp(o.blad == null ? (seizoen === 'herfst' ? 0.5 : 0) : o.blad, 0, 1);
  const cx = x + w / 2, cy = y + h * 0.6, rx = w * 0.4, ry = Math.min(h * 0.2, rx * 0.28), k = rx * 2 / ((o.breedte || 10) * 100); // px per cm aan de voorkant
  const ank = { schaal: k, oppervlak: cy, water: [cx, cy], voor: [cx, cy + ry], achter: [cx, cy - ry], oeverL: [cx - rx * 1.12, cy], oeverR: [cx + rx * 1.12, cy], rietL: null, rietR: null,
    kroos: [cx + rx * 0.3, cy + ry * 0.2], ijs: [cx, cy], plant: null, lelie: [cx - rx * 0.35, cy + ry * 0.25], winterplek: [cx, cy], randen: [cx - rx, cx + rx], bodem: [cx, cy], modder: [cx, cy] };
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // grasveld: brede, platte ovaal
  if (o.grond !== false) { ctx.fillStyle = _b7d(S.gras, 0.18); ctx.fillRect(x, y + h * 0.24, w, h * 0.76); } // grasveld als voorgrondvlak (harde horizon, Part C3)
  ctx.beginPath(); ctx.ellipse(cx, cy + ry * 0.05, rx * 1.16, ry * 1.42, 0, 0, 6.283); ctx.fillStyle = S.gras; ctx.fill();
  // modderige oeverrand; aan de achterkant zie je het talud (water iets lager)
  ctx.beginPath(); ctx.ellipse(cx, cy - ry * 0.05, rx * 1.03, ry * 1.08, 0, 0, 6.283); ctx.fillStyle = '#5A4A36'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, cy + ry * 0.07, rx, ry, 0, 0, 6.283); ctx.fillStyle = winter ? B7.ijs : B7.water; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy + ry * 0.07, rx, ry, 0, 0, 6.283); ctx.clip();
  if (!winter) { ctx.strokeStyle = rgba(B7.waterL, 0.55); ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { const px = cx + (hash(i * 3) - 0.5) * rx * 1.4, py = cy + (hash(i * 3 + 1) - 0.5) * ry * 1.2, l = rx * (0.06 + 0.06 * hash(i)); ctx.beginPath(); ctx.moveTo(px - l, py); ctx.lineTo(px + l, py); ctx.stroke(); }
    // waterlelieblad
    const nl = seizoen === 'lente' ? 3 : seizoen === 'herfst' ? 4 : 6; for (let i = 0; i < nl; i++) { const px = cx - rx * 0.55 + i * rx * 0.13 + (hash(i * 5) - 0.5) * rx * 0.1, py = cy + ry * (0.15 + 0.35 * hash(i * 7)), r = rx * 0.045 * (0.8 + 0.4 * hash(i)); const kl = seizoen === 'herfst' ? '#8A8A4E' : '#5FA86E', n0 = hash(i * 9) * 6.283;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.ellipse(px, py, r, r * ry / rx * 1.1, 0, n0 + 0.3, n0 + 6.283 - 0.3); ctx.closePath(); ctx.fillStyle = kl; ctx.fill(); ctx.strokeStyle = _b7l(kl, 0.25); ctx.lineWidth = 1.2; ctx.stroke(); }
    // kroosvlekken
    if (kroosF > 0) { const nv = Math.max(1, Math.round(kroosF * 6)); for (let i = 0; i < nv; i++) { const px = cx + rx * (0.05 + 0.55 * hash(i * 13 + 4)) * (i % 2 ? 1 : 0.6), py = cy + ry * (-0.4 + 0.9 * hash(i * 17 + 2)), pr = rx * 0.22 * Math.sqrt(kroosF) * (0.6 + 0.5 * hash(i));
      ctx.fillStyle = '#6FA85A'; for (let j = 0; j < 60; j++) { const an = hash(j * 3 + i * 101) * 6.283, d = Math.sqrt(hash(j * 5 + i * 77)) * pr; ctx.beginPath(); ctx.ellipse(px + Math.cos(an) * d, py + Math.sin(an) * d * ry / rx * 1.6, Math.max(2, k * 0.5), Math.max(1.2, k * 0.3), 0, 0, 6.283); ctx.fill(); } }
      ank.kroos = [cx + rx * 0.3, cy]; }
    if (bladF > 0) for (let i = 0; i < Math.round(bladF * 8); i++) { blad(ctx, cx + (hash(i * 7 + 1) - 0.5) * rx * 1.5, cy + (hash(i * 7 + 2) - 0.4) * ry, Math.max(1.5, k * 0.9), { hoek: hash(i) * 6, vergaan: 0.1 }); } }
  else { ctx.strokeStyle = '#8FAABC'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { const px = cx + (hash(i * 3 + 9) - 0.5) * rx * 1.4, py = cy + (hash(i * 3 + 7) - 0.5) * ry; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + rx * 0.12, py + ry * 0.05); ctx.stroke(); }
    ctx.fillStyle = rgba('#FFFFFF', 0.25); ctx.beginPath(); ctx.ellipse(cx - rx * 0.3, cy - ry * 0.25, rx * 0.25, ry * 0.12, -0.1, 0, 6.283); ctx.fill(); }
  ctx.restore();
  // riet langs de achterkant (in perspectief iets kleiner) en een pol links-voor
  if (o.riet !== false) { const kv = k * 0.8; ank.rietL = riet(ctx, cx - rx * 0.62, cy - ry * 0.72, kv, { n: 6, breed: rx * 0.28, t, seizoen }).top; riet(ctx, cx - rx * 0.12, cy - ry * 0.98, kv, { n: 4, breed: rx * 0.18, t: t + 1, seizoen });
    ank.rietR = riet(ctx, cx + rx * 0.58, cy - ry * 0.78, kv, { n: 5, breed: rx * 0.24, t: t + 2, seizoen }).top; riet(ctx, cx - rx * 0.95, cy + ry * 0.45, k, { n: 4, breed: rx * 0.12, t: t + 3, seizoen }); }
  ctx.restore(); return ank;
}
// Basis biologie 7.1 · Ecosysteem: biotisch en abiotisch — eigen tekeningen (v1.0, 11 dec 2026).
// Gebruikt de gedeelde blok-7-tekeningen uit teken_basis.js (poel, kikker, reiger, riet, kroos, waterkever, libel, alg, iconen); niets daarvan is gewijzigd.
// Eigen: hulpjes (laag, antwoordlabel, kaart, spreekballon), oever (Macro met mensen), schepnet, mug, zuurstof-icoon, plaatje (organisme in een rond kader),
// draad (teal of groen, met pijlpunt), maatstreepje, bos voor het raadsel (boom, stronk, bloem, struik; zonder zon of lichtvlekken).

function B71_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
const B71_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
function B71_antw(ctx, s, a = 1, x = 120) { if (B71_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, x, 150, a, C.groen, 40, 'left', 700); }
function B71_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }
function B71_fase(t, t0, t1, d = 0.4) { return clamp((t - t0) / d, 0, 1) * (1 - clamp((t - t1) / d, 0, 1)); }
// spreekballon met staart naar (tx, ty)
function B71_spreek(ctx, x, y, w, h, s, tx, ty, a = 1, px = 38) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 22); ctx.fill(); const bx = clamp(tx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 20, y + h - 2); ctx.lineTo(tx, ty); ctx.lineTo(bx + 20, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }
// maatstreepje: lijn van len px met de maat eronder (text(), zodat 'cm' klein blijft)
function B71_maat(ctx, x, y, len, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#C9D3DE'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - 9); ctx.lineTo(x, y + 9); ctx.moveTo(x + len, y - 9); ctx.lineTo(x + len, y + 9); ctx.stroke();
  text(ctx, s, x + len / 2, y + 40, fTekst(30, 600), '#C9D3DE', 'center'); ctx.restore(); }
// eigen kader (voor een dier op een andere schaal dan de rest van het beeld)
function B71_kader(ctx, x, y, w, h, a = 1, fn, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 18); ctx.fillStyle = '#1E3048'; ctx.fill();
  ctx.save(); roundRect(ctx, x, y, w, h, 18); ctx.clip(); fn && fn(); ctx.restore(); roundRect(ctx, x, y, w, h, 18); ctx.strokeStyle = rand; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
// rond plaatje met een organisme erin (Schema); rand groen = levend
function B71_plaat(ctx, x, y, r, a = 1, fn, rand = C.groen, lw = 3) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#22344E'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, 6.283); ctx.clip(); fn && fn(); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = rand; ctx.lineWidth = lw; ctx.stroke(); ctx.restore(); }
// zuurstof-icoon in de stijl van de abiotische iconen: teal stipjes (zuurstof, zoals blok 4/5) in een rond plaatje
function B71_zuurstofIcoon(ctx, x, y, s, o = {}) { return _b7icoonPlaat(ctx, x, y, s, o, (kl, r) => {
  const P = [[-0.32, -0.2, 0.17], [0.05, -0.38, 0.13], [0.34, -0.08, 0.16], [-0.1, 0.18, 0.15], [0.26, 0.34, 0.12], [-0.38, 0.38, 0.11]];
  P.forEach(([u, v, rr]) => { ctx.beginPath(); ctx.arc(x + u * r, y + v * r, rr * r, 0, 6.283); ctx.fillStyle = _b7mix(kl, B7.plaat, 0.35); ctx.fill(); ctx.strokeStyle = kl; ctx.lineWidth = Math.max(2, r * 0.045); ctx.stroke(); }); }); }
// teal stipje (zuurstof)
function B71_o2(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = C.teal; ctx.fill(); ctx.strokeStyle = _b7l(C.teal, 0.4); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
// draad tussen twee punten (Schema), u = hoe ver getekend (0..1), pijlpunt bij het eind; kleur teal (niet-levend) of groen
function B71_draad(ctx, x1, y1, x2, y2, u, col = B7.abio, o = {}) { if (u <= 0.01) return; const { lw = 5, kop = true, marge = 0, a = 1, krom = 0 } = o;
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const sx = x1 + ux * marge, sy = y1 + uy * marge, ex = x2 - ux * marge, ey = y2 - uy * marge, mx = (sx + ex) / 2 - uy * krom, my = (sy + ey) / 2 + ux * krom;
  const P = []; for (let i = 0; i <= 30; i++) { const s = i / 30 * clamp(u, 0, 1); P.push([(1 - s) * (1 - s) * sx + 2 * (1 - s) * s * mx + s * s * ex, (1 - s) * (1 - s) * sy + 2 * (1 - s) * s * my + s * s * ey]); }
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  if (kop && u > 0.95) { const [px, py] = P[P.length - 1], [qx, qy] = P[P.length - 3]; const an = Math.atan2(py - qy, px - qx), k = lw * 3.6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - k * Math.cos(an - 0.45), py - k * Math.sin(an - 0.45)); ctx.lineTo(px - k * Math.cos(an + 0.45), py - k * Math.sin(an + 0.45)); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
// mug (insect, ± 6 mm lang) van opzij; s = px per cm
function B71_mug(ctx, x, y, s, o = {}) { const { a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const u = s * 0.1; // u = px per mm
  ctx.strokeStyle = '#5A4A3A'; ctx.lineWidth = Math.max(1.2, u * 0.12); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-u * 0.2 + i * u * 0.45, u * 0.3); ctx.lineTo(-u * 1.2 + i * u * 0.9, u * 2.8); ctx.lineTo(-u * 1.5 + i * u * 1.1, u * 3.4); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(-u * 1.9, u * 0.2, u * 2.1, u * 0.45, -0.12, 0, 6.283); ctx.fillStyle = '#7A6A52'; ctx.fill(); // achterlijf
  ctx.beginPath(); ctx.ellipse(0, 0, u * 0.75, u * 0.6, 0, 0, 6.283); ctx.fillStyle = '#6A5A44'; ctx.fill(); // borststuk
  ctx.beginPath(); ctx.arc(u * 0.9, -u * 0.1, u * 0.42, 0, 6.283); ctx.fillStyle = '#4A3E30'; ctx.fill(); // kop
  ctx.beginPath(); ctx.moveTo(u * 1.2, 0); ctx.lineTo(u * 2.4, u * 0.6); ctx.stroke(); // steeksnuit
  const fl = 0.25 * Math.sin(t * 40); ctx.beginPath(); ctx.ellipse(-u * 1.2, -u * 0.9, u * 1.7, u * 0.4, -0.35 + fl, 0, 6.283); ctx.fillStyle = 'rgba(210,225,235,0.55)'; ctx.fill(); ctx.strokeStyle = 'rgba(210,225,235,0.9)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore(); }
// lelieblad (drijfblad) van opzij-schuin
function B71_lelieblad(ctx, x, y, w, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * 0.11, 0, 0.12, 6.16); ctx.lineTo(x, y); ctx.closePath(); ctx.fillStyle = B7.plant; ctx.fill();
  ctx.strokeStyle = B7.plantD; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
// schepnet (± 1,5 m steel, ring ± 30 cm): van de hand (hx, hy) naar het punt (nx, ny) in het water
function B71_schepnet(ctx, hx, hy, nx, ny, k) { ctx.save(); ctx.strokeStyle = '#B08A5A'; ctx.lineWidth = Math.max(4, 3 * k); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(nx, ny); ctx.stroke();
  const an = Math.atan2(ny - hy, nx - hx), rr = 15 * k; const cx = nx + Math.cos(an) * rr, cy = ny + Math.sin(an) * rr;
  ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.35, an, 0, 6.283); ctx.strokeStyle = '#8A8F96'; ctx.lineWidth = Math.max(3, 1.5 * k); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr); ctx.quadraticCurveTo(cx + Math.cos(an) * rr * 0.4 - Math.sin(an) * rr * 1.2, cy + Math.sin(an) * rr * 0.4 + Math.cos(an) * rr * 1.2, cx - Math.cos(an) * rr, cy - Math.sin(an) * rr);
  ctx.fillStyle = 'rgba(220,226,232,0.35)'; ctx.fill(); ctx.restore(); }

// Macro: oever links, water rechts (zijaanzicht van de rand van de poel). k = px per cm. Geeft {grond (y), water (y), rand (x)}.
// zomer: riet en kroos; winter: ijs op het water, strokleurig riet, wit laagje op de oever.
function B71_oever(ctx, o = {}) { const { k = 2.5, winter = false, t = 0, rand = 860, grond = 790 } = o; const yW = grond + 18;
  ctx.save(); ctx.fillStyle = winter ? '#31435E' : '#2C4466'; ctx.fillRect(0, 0, W, grond); // lucht (vlak)
  // achterste oever (ver weg, klein)
  ctx.fillStyle = winter ? '#5A6052' : B7.grasD; ctx.fillRect(rand, grond - 70, W - rand, 70);
  for (let i = 0; i < 9; i++) riet(ctx, rand + 80 + i * 120 + hash(i) * 40, grond - 66, 0.9, { n: 3, t: t + i, seizoen: winter ? 'winter' : 'zomer', h: 175 });
  // water
  ctx.fillStyle = B7.water; ctx.fillRect(rand - 30, yW - 6, W - rand + 30, 880 - yW + 6);
  if (winter) { ctx.fillStyle = B7.ijs; ctx.fillRect(rand - 30, yW - 10, W - rand + 30, 22); ctx.fillStyle = B7.ijsR; ctx.fillRect(rand - 30, yW - 12, W - rand + 30, 4); }
  else { ctx.strokeStyle = B7.waterL; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const xx = rand + 60 + i * 170 + 20 * Math.sin(t * 0.6 + i); ctx.beginPath(); ctx.moveTo(xx, yW + 22 + i % 3 * 14); ctx.lineTo(xx + 70, yW + 22 + i % 3 * 14); ctx.stroke(); }
    kroos(ctx, rand + 520, yW - 4, k * 2.2, { w: 360, dicht: 0.85, seed: 4 }); kroos(ctx, rand + 860, yW - 4, k * 2.2, { w: 220, dicht: 0.8, seed: 7 }); }
  // voorste oever (grond met gras)
  ctx.beginPath(); ctx.moveTo(0, grond); ctx.lineTo(rand - 40, grond); ctx.quadraticCurveTo(rand, grond + 6, rand + 10, yW + 40); ctx.lineTo(rand + 10, 880); ctx.lineTo(0, 880); ctx.closePath(); ctx.fillStyle = B7.grond; ctx.fill();
  ctx.fillStyle = winter ? '#5A6052' : B7.gras; ctx.fillRect(0, grond - 4, rand - 40, 10); if (winter) { ctx.fillStyle = '#DCE4EA'; ctx.fillRect(0, grond - 7, rand - 40, 4); }
  // riet aan de rand van het water (echte maat: 1,8 m)
  riet(ctx, rand + 20, yW, k, { n: 5, breed: 60 * k * 0.5, t, seizoen: winter ? 'winter' : 'zomer', h: 180 });
  ctx.restore(); return { grond, water: yW, rand }; }

// Raadsel: een stuk bos. o.kap 0..1: 0 = hoge bomen, kale bosgrond; 1 = veel stronken, bloemen en struikjes. Geen zon, geen lichtvlekken.
function B71_bos(ctx, x, y, w, h, o = {}) { const { kap = 0, bloei = kap, a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 14); ctx.clip(); ctx.fillStyle = '#2C4466'; ctx.fillRect(x, y, w, h); const yg = y + h * 0.82;
  ctx.fillStyle = '#4A3A28'; ctx.fillRect(x, yg, w, h - (yg - y)); // bosgrond
  const N = 7; for (let i = 0; i < N; i++) { const bx = x + w * (0.08 + i * 0.84 / (N - 1)), weg = i % 3 !== 1; // twee van de drie bomen worden gekapt
    if (weg && kap > 0.5) B71_stronk(ctx, bx, yg, 26); else B71_boom(ctx, bx, yg, h * 0.78, i); }
  // bosgrond: kaal (bruin blad) of vol bloemen en struikjes
  for (let i = 0; i < 26; i++) { const bx = x + 20 + hash(i * 3 + 1) * (w - 40), by = yg + 6 + hash(i * 3 + 2) * (h - (yg - y) - 14);
    if (bloei > 0.5) { if (i % 3 === 0) B71_struik(ctx, bx, by + 4, 26 + hash(i) * 14); else B71_bloem(ctx, bx, by + 4, 14 + hash(i * 5) * 8, i, t); }
    else { ctx.fillStyle = '#6A5236'; ctx.beginPath(); ctx.ellipse(bx, by, 7, 3, hash(i) * 3, 0, 6.283); ctx.fill(); } }
  ctx.restore(); roundRect(ctx, x, y, w, h, 14); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
function B71_boom(ctx, x, yb, hb, seed = 0) { ctx.save(); const sw = hb * 0.045; ctx.fillStyle = '#5E4632'; ctx.beginPath(); ctx.moveTo(x - sw, yb); ctx.lineTo(x - sw * 0.6, yb - hb * 0.62); ctx.lineTo(x + sw * 0.6, yb - hb * 0.62); ctx.lineTo(x + sw, yb); ctx.closePath(); ctx.fill();
  const kl = ['#3F6E4C', '#467A52', '#3A6446'][seed % 3]; const cy = yb - hb * 0.72; // brede kroon van een loofboom
  [[0, 0, 0.26, 0.2], [-0.16, 0.06, 0.18, 0.15], [0.16, 0.05, 0.19, 0.15], [-0.05, -0.12, 0.2, 0.15], [0.08, 0.13, 0.17, 0.12]].forEach(([u, v, rx, ry]) => { ctx.beginPath(); ctx.ellipse(x + u * hb, cy + v * hb, rx * hb, ry * hb, 0, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); });
  ctx.restore(); }
function B71_stronk(ctx, x, yb, r) { ctx.save(); ctx.fillStyle = '#5E4632'; ctx.fillRect(x - r, yb - r * 0.9, 2 * r, r * 0.9); ctx.beginPath(); ctx.ellipse(x, yb - r * 0.9, r, r * 0.32, 0, 0, 6.283); ctx.fillStyle = '#C9A877'; ctx.fill();
  ctx.strokeStyle = '#9A7A52'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, yb - r * 0.9, r * 0.55, r * 0.17, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }
function B71_bloem(ctx, x, yb, h, seed = 0, t = 0) { ctx.save(); ctx.strokeStyle = '#4E7A52'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x + Math.sin(t + seed) * 2, yb - h); ctx.stroke();
  const kl = ['#E8C24A', '#F2F2EE', '#D97A9A', '#8FB0E0'][seed % 4]; for (let i = 0; i < 5; i++) { const an = i / 5 * 6.283; ctx.beginPath(); ctx.arc(x + Math.cos(an) * h * 0.18, yb - h + Math.sin(an) * h * 0.18, h * 0.14, 0, 6.283); ctx.fillStyle = kl; ctx.fill(); }
  ctx.beginPath(); ctx.arc(x, yb - h, h * 0.1, 0, 6.283); ctx.fillStyle = '#C9A35C'; ctx.fill(); ctx.restore(); }
function B71_struik(ctx, x, yb, r) { ctx.save(); [[-0.5, 0.75], [0.5, 0.75], [0, 1]].forEach(([u, s]) => { ctx.beginPath(); ctx.arc(x + u * r, yb - r * 0.55 * s, r * 0.62 * s, 0, 6.283); ctx.fillStyle = '#4E8A5A'; ctx.fill(); }); ctx.restore(); }

// bovenaanzicht van de poel voor populatie/levensgemeenschap (Schema). Dieren vergroot (niet op schaal), elk op een vaste plek.
const B71_POP = { kikker: [[560, 420], [760, 560], [980, 470], [1180, 600], [1400, 470], [1300, 380], [700, 650], [1520, 600]],
  kever: [[640, 520], [1080, 380], [1250, 520], [880, 640], [1440, 680]],
  libel: [[860, 330], [1560, 360]] };
function B71_poelBoven(ctx, o = {}) { const { t = 0 } = o; ctx.save();
  ctx.beginPath(); ctx.ellipse(1040, 510, 640, 270, 0, 0, 6.283); ctx.fillStyle = B7.grasD; ctx.fill();
  ctx.beginPath(); ctx.ellipse(1040, 510, 590, 230, 0, 0, 6.283); ctx.fillStyle = B7.water; ctx.fill(); ctx.strokeStyle = B7.modderL; ctx.lineWidth = 6; ctx.stroke();
  kroos(ctx, 900, 400, 14, { w: 180, aanzicht: 'boven', dicht: 0.8, seed: 3 }); kroos(ctx, 1260, 640, 14, { w: 160, aanzicht: 'boven', dicht: 0.8, seed: 5 });
  ctx.restore(); }
// riet rond de poel (bovenaanzicht: pollen als groene sterretjes)
function B71_rietBoven(ctx, x, y, r, kl = B7.riet) { ctx.save(); ctx.strokeStyle = kl; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const an = i / 9 * 6.283 + hash(i + x) * 0.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); ctx.stroke(); } ctx.restore(); }
const B71_RIET = [[470, 330], [520, 650], [1560, 300], [1640, 520], [1090, 260], [1180, 770]];

// klembord (± 23 × 32 cm) in de hand; k = px per cm
function B71_klembord(ctx, hx, hy, k) { ctx.save(); const w = 23 * k, h = 32 * k, x = hx - w * 0.2, y = hy - h * 0.7;
  roundRect(ctx, x, y, w, h, 4); ctx.fillStyle = '#B08A5A'; ctx.fill(); ctx.fillStyle = '#F2F2EE'; ctx.fillRect(x + 5, y + 10, w - 10, h - 15);
  ctx.fillStyle = '#8A8F96'; ctx.fillRect(x + w * 0.3, y - 3, w * 0.4, 9); ctx.strokeStyle = '#9AA3B2'; ctx.lineWidth = 1.5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 10, y + 22 + i * 12); ctx.lineTo(x + w - 12, y + 22 + i * 12); ctx.stroke(); } ctx.restore(); }
// winteroutfits voor s17, alleen in deze film: docent in winterjas, iedereen een muts (CAST wordt niet aangepast, er komt alleen een extra garderobe-item bij)
function B71_winterCast() { if (typeof CAST === 'undefined') return; const zet = (id, basis, extra) => { const P = CAST[id]; if (!P) return; P.garderobe = P.garderobe || {}; if (P.garderobe.b71winter) return;
    P.garderobe.b71winter = Object.assign({}, basis, extra, { accessoire: (P.accessoire || []).filter(a => a !== 'muts').concat(['muts']) }); };
  zet('noor', (CAST.noor.garderobe || {}).winter || {}, { mutsKleur: '#C9503C' });
  zet('bilal', (CAST.bilal.garderobe || {}).winter || {}, { mutsKleur: '#2B3F66' });
  zet('visser', {}, { top: 'jas', topKleur: '#6B4E3A', topAccent: '#584030', sjaal: '#4F8F6A', mutsKleur: '#4F8F6A' }); }
// Basis biologie 7.1 · Ecosysteem: biotisch en abiotisch — scènes per alinea (v1.0, 11 dec 2026).
// Perspectief: de kijker is een bruine kikker ('jij'). Look Macro voor de poel (s01, s03, s12, s17), Schema voor 'wat heb jij nodig?' (s04–s07),
// populatie/levensgemeenschap (s08–s11), de doorsnede in de winter (s13–s16) en de samenvatting; Micro alleen in één zoomcirkel (algen, s16).
// Cast (geen namen): de leerling (noor) met het schepnet, de docent (visser), een klasgenoot (bilal). Winter: noor en bilal in outfit 'winter'.
// Kleurtaal blok 7: levend groen, niet-levend teal (B7.abio), voedselpijl goud van gegeten naar eter, zuurstof teal stipjes.
// ECHTE MATEN: bruine kikker ± 8 cm · mug ± 6 mm · reiger ± 90 cm · waterkever ± 3,5 cm · riet ± 1,8 m · leerling 1,65 m · poel ± 10 m breed, ± 1–1,5 m diep · alg ± 10 µm.
// Een kikker naast een mens staat altijd in een eigen kader met maatstreepje.

const B71_BORD = { kik: [960, 520], ins: [330, 400], riet: [330, 720], rei: [680, 750], abio: { water: [1250, 380], zuurstof: [1490, 380], temperatuur: [1730, 380], licht: [1370, 680], bodem: [1610, 680] } };

// het bord 'wat heb jij nodig?' (s04–s07): A = zichtbaarheid per onderdeel
function B71_bordTeken(ctx, t, A0) { const B = B71_BORD, [kx, ky] = B.kik; const A = new Proxy(A0, { get: (o, k) => o[k] || 0 });
  // kolomkoppen
  B71_laag(ctx, A.levend, () => metaText(ctx, 'levend', 480, 150, C.groen, 'center', 34));
  B71_laag(ctx, A.nietlevend, () => metaText(ctx, 'niet-levend', 1490, 150, B7.abio, 'center', 34));
  // levend: plaatjes met een organisme (elk op een eigen schaal; maat eronder)
  B71_plaat(ctx, ...B.ins, 100, A.ins, () => { B71_mug(ctx, B.ins[0] + 10, B.ins[1] - 10, 220, { t }); });
  B71_laag(ctx, A.ins, () => text(ctx, '± 6 mm', B.ins[0], B.ins[1] + 140, fTekst(26, 600), C.text2, 'center'));
  B71_plaat(ctx, ...B.riet, 100, A.riet, () => { riet(ctx, B.riet[0] - 30, B.riet[1] + 90, 0.9, { n: 3, t, h: 180 }); ctx.fillStyle = B7.water; ctx.fillRect(B.riet[0] - 100, B.riet[1] + 40, 200, 70); kroos(ctx, B.riet[0] + 30, B.riet[1] + 40, 3.5, { w: 120, dicht: 0.9 }); });
  B71_plaat(ctx, ...B.rei, 100, A.rei, () => { reiger(ctx, B.rei[0] - 10, B.rei[1] + 92, 1.95, { t }); });
  B71_laag(ctx, A.rei, () => text(ctx, '± 90 cm', B.rei[0] + 112, B.rei[1] + 80, fTekst(26, 600), C.text2, 'left'));
  // voedselpijlen (goud, van gegeten naar eter)
  voedselPijl(ctx, B.ins, B.kik, { marge: [108, 140], u: A.pIns, a: A.pIns > 0 ? 1 : 0 });
  voedselPijl(ctx, B.kik, B.rei, { marge: [140, 108], u: A.pRei, a: A.pRei > 0 ? 1 : 0 });
  B71_draad(ctx, B.riet[0], B.riet[1], kx, ky, A.pRiet, C.groen, { marge: 115, kop: false, krom: -20 });
  tag(ctx, 'voedsel', 640, 380, C.goud, A.tIns, 'center', 30);
  tag(ctx, 'schuilplek', 560, 580, C.groen, A.tRiet, 'center', 30);
  tag(ctx, 'vijand', 860, 745, C.goud, A.tRei, 'center', 30);
  // jij: de kikker in het midden (8 cm = 192 px, dus 1 cm = 24 px)
  B71_plaat(ctx, kx, ky, 135, 1, () => kikker(ctx, kx + 4, ky + 52, 24, { t }), C.goud, 4);
  text(ctx, 'jij', kx, ky + 182, fTekst(34, 700), C.goud, 'center');
  // niet-levend: iconen
  const ic = { water: waterdruppelIcoon, zuurstof: B71_zuurstofIcoon, temperatuur: thermometerIcoon, licht: zonIcoon, bodem: bodemIcoon };
  for (const k of Object.keys(ic)) { const [x, y] = B.abio[k]; ic[k](ctx, x, y, 170, { a: A[k], t }); B71_laag(ctx, A[k], () => naamBij(ctx, k, '', x, k === 'licht' || k === 'bodem' ? y + 125 : y - 98, 1, 'center')); }
  // teal draden van wat de kikker nodig heeft (water, zuurstof, temperatuur) naar de kikker
  ['water', 'zuurstof', 'temperatuur'].forEach(k => { const [x, y] = B.abio[k]; B71_draad(ctx, x, y, kx, ky, A['d' + k] || 0, B7.abio, { marge: 0, kop: true, lw: 4 }); });
  // namen biotisch/abiotisch
  B71_laag(ctx, A.bio, () => { text(ctx, 'biotisch', 480, 215, fTitel(50), C.groen, 'center'); });
  B71_laag(ctx, A.abiot, () => { text(ctx, 'abiotisch', 1490, 215, fTitel(50), B7.abio, 'center'); });
}
// de draden starten aan de rand van het icoon (85) en eindigen aan de rand van de kikker (140)
function B71_draadIcoon(ctx, k, u) { const B = B71_BORD, [x, y] = B.abio[k], [kx, ky] = B.kik; const L = Math.hypot(kx - x, ky - y), ux = (kx - x) / L, uy = (ky - y) / L;
  B71_draad(ctx, x + ux * 90, y + uy * 90, kx - ux * 145, ky - uy * 145, u, B7.abio, { lw: 4 }); }

// bovenaanzicht van de poel met dieren (s08–s11): o.ring = {kikker, kever, riet, libel}: [kleur, alpha]; o.jij = alpha van de gouden ring om 'jij'
function B71_popTeken(ctx, t, o = {}) { B71_poelBoven(ctx, { t });
  B71_RIET.forEach(([x, y], i) => { B71_rietBoven(ctx, x, y, 34, B7.riet); });
  B71_POP.kever.forEach(([x, y], i) => waterkever(ctx, x, y, 12, { hoek: hash(i * 3) * 6.28, t: t + i }));
  B71_POP.libel.forEach(([x, y], i) => libel(ctx, x, y, 9, { hoek: 0.4 + i * 2.2, vlieg: 1, t: t + i }));
  B71_POP.kikker.forEach(([x, y], i) => kikker(ctx, x, y + 22, 9, { pose: 'zit', kijk: i % 2 ? -1 : 1, t: t + i }));
  const ring = (lijst, kl, a, r = 50, dy = 0) => B71_laag(ctx, a, () => lijst.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y + dy, r, 0, 6.283); ctx.strokeStyle = kl; ctx.lineWidth = 5; ctx.stroke(); }));
  const R = o.ring || {};
  if (R.kikker) ring(B71_POP.kikker, R.kikker[0], R.kikker[1]);
  if (R.kever) ring(B71_POP.kever, R.kever[0], R.kever[1], 42);
  if (R.libel) ring(B71_POP.libel, R.libel[0], R.libel[1], 52);
  if (R.riet) ring(B71_RIET, R.riet[0], R.riet[1], 46);
  if (o.jij) ring([B71_POP.kikker[2]], C.goud, o.jij, 56);
  metaText(ctx, 'dieren vergroot', 1790, 815, C.text2, 'right', 24);
}

// winterdoorsnede (s13–s16): poel 10 m, kader 1920 px breed (± 1,5 px per cm), bodem boven y 880; de kikker zelf staat in een zoomcirkel (1 cm = 30 px)
function B71_plant(ctx, x, yb, hp, t = 0) { // ondergedoken waterplant, dikker en lichter dan _b7waterplant (leesbaar op de doorsnede)
  ctx.save(); ctx.lineCap = 'round'; const pt = u => [x + Math.sin(u * 3 + t * 0.8) * hp * 0.06 * u, yb - u * hp];
  ctx.strokeStyle = '#5E9E68'; ctx.lineWidth = 5; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const q = pt(k / 12); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke();
  for (let k = 1; k <= 7; k++) { const u = k / 8, q = pt(u), sg = k % 2 ? 1 : -1, l = hp * 0.2 * (1 - u * 0.4); ctx.beginPath(); ctx.ellipse(q[0] + sg * l * 0.45, q[1] - l * 0.2, l * 0.55, Math.max(3, l * 0.16), sg * -0.45, 0, 6.283); ctx.fillStyle = k % 2 ? '#7FC48F' : '#6FB67A'; ctx.fill(); }
  ctx.restore(); }
function B71_doorsnede(ctx, t) { const p = poel(ctx, 0, 80, 1920, 780, { doorsnede: true, seizoen: 'winter', diepte: 1.5, t, riet: true, planten: false });
  const [xa, xb] = p.randen; p.planten = [];
  [0.2, 0.33, 0.5, 0.68, 0.8].forEach((u, i) => { const x = lerp(xa, xb, u), yb = p.oppervlak + p.diepte * Math.pow(Math.sin(Math.PI * u), 0.55) * (1 + 0.06 * Math.sin(u * 7)); const hp = Math.min((70 + 30 * hash(i)) * p.schaal, (yb - p.oppervlak) * 0.75); B71_plant(ctx, x, yb + 2, hp, t + i); p.planten.push([x, yb - hp]); });
  return p; }
const B71_ZK = { x: 1340, y: 380, r: 300 };
// zoomcirkel: lucht en ijs bovenin, water, modder onderin; o.half 0..1 = de kikker zakt half in de modder (onderkant achter de modderlaag)
function B71_kikkerZoom(ctx, t, p, o = {}) { const { zak = 1, huid = 0, a = 1, half = 1 } = o; const Z = B71_ZK;
  const yIjs = Z.y - 190, yb = Z.y + 150;
  zoomCircle(ctx, Z.x, Z.y, Z.r, p.winterplek[0], p.winterplek[1], '', a, () => {
    ctx.fillStyle = '#31435E'; ctx.fillRect(Z.x - Z.r, Z.y - Z.r, 2 * Z.r, yIjs - (Z.y - Z.r)); // lucht
    ctx.fillStyle = B7.water; ctx.fillRect(Z.x - Z.r, yIjs, 2 * Z.r, yb - yIjs);
    ctx.fillStyle = B7.ijs; ctx.fillRect(Z.x - Z.r, yIjs - 14, 2 * Z.r, 30); ctx.fillStyle = B7.ijsR; ctx.fillRect(Z.x - Z.r, yIjs - 16, 2 * Z.r, 5);
    const modder = () => { ctx.fillStyle = B7.modder; ctx.fillRect(Z.x - Z.r, yb, 2 * Z.r, Z.r); ctx.fillStyle = B7.modderL; ctx.fillRect(Z.x - Z.r, yb, 2 * Z.r, 10); };
    modder();
    B71_plant(ctx, Z.x - 190, yb + 4, 300, t);
    const ky = lerp(Z.y - 60, lerp(yb + 4, yb + 44, half), ease(zak)); // de kikker zakt naar de bodem (8 cm = 240 px)
    ctx.save(); ctx.filter = 'brightness(1.35)'; kikker(ctx, Z.x + 40, ky, 30, { pose: zak > 0.95 ? 'winterrust' : 'zwem', t: t * 0.2 }); ctx.restore();
    if (half > 0.01 && zak > 0.95) { ctx.save(); ctx.globalAlpha *= half; ctx.beginPath(); ctx.rect(Z.x - 160, yb, 420, 70); ctx.clip(); modder(); ctx.restore(); } // modder over de onderkant
    if (huid > 0.01) for (let i = 0; i < 9; i++) { const ph = (t * 0.25 + hash(i * 7)) % 1, sx = Z.x - 160 + hash(i * 3) * 380, sy = yIjs + 40 + hash(i * 5) * 80;
      B71_o2(ctx, lerp(sx, Z.x + 30 + (i - 4) * 18, ph), lerp(sy, yb - 50, ph), 9, huid * (1 - ramp(ph, 0.85, 0.15))); }
  });
  B71_maat(ctx, Z.x - 80, Z.y + Z.r - 70, 240, '8 cm', a * zak);
  return { yIjs, yb };
}

Object.assign(SCENES, {
  title(ctx, t) { // kikker op schaal 1 cm = 34 px (8 cm = 272 px) met de abiotische iconen eromheen
    const a = ramp(t, 0.2, 0.8);
    B71_plaat(ctx, 1500, 560, 190, a, () => kikker(ctx, 1505, 636, 32, { t }), C.groen, 4);
    zonIcoon(ctx, 1790, 300, 120, { a, t }); waterdruppelIcoon(ctx, 1810, 560, 120, { a }); thermometerIcoon(ctx, 1760, 810, 120, { a });
  },

  // ---------- Cold open (Macro op kikkerhoogte; 1 cm = 30 px: kikker 8 cm = 240 px, lelieblad 25 cm = 750 px; riet ver weg, kleiner) ----------
  s01(ctx, t, q) { bg(ctx, 'macro'); const yW = 600;
    ctx.fillStyle = '#2C4466'; ctx.fillRect(0, 0, W, yW);
    ctx.fillStyle = B7.grasD; ctx.fillRect(0, yW - 110, W, 110); // overkant (ver weg)
    for (let i = 0; i < 11; i++) riet(ctx, 60 + i * 180 + hash(i) * 60, yW - 104, 2.2, { n: 3, t: t + i, h: 175 });
    ctx.fillStyle = B7.water; ctx.fillRect(0, yW - 4, W, 880 - yW + 4);
    ctx.strokeStyle = B7.waterL; ctx.lineWidth = 2; for (let i = 0; i < 8; i++) { const xx = 80 + i * 240 + 30 * Math.sin(t * 0.5 + i); ctx.beginPath(); ctx.moveTo(xx, yW + 40 + (i % 3) * 60); ctx.lineTo(xx + 110, yW + 40 + (i % 3) * 60); ctx.stroke(); }
    kroos(ctx, 300, yW, 30, { w: 420, dicht: 0.85, seed: 2 }); kroos(ctx, 1580, yW, 30, { w: 520, dicht: 0.85, seed: 6 });
    // schaduw van een reiger glijdt over het water (bij 'groeit'); de kikker springt het water in
    const tS = q.at('groeit'), S = clamp((t - tS) / 2.4, 0, 1), sp = clamp((t - tS - 1.2) / 0.7, 0, 1);
    if (S > 0 && S < 1) { ctx.save(); ctx.globalAlpha = 0.35 * Math.sin(S * Math.PI); ctx.fillStyle = '#0E1A2A'; ctx.beginPath(); ctx.ellipse(lerp(-300, 2200, S), yW + 140, 420, 46, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
    B71_lelieblad(ctx, 960, yW + 30, 750);
    if (sp < 0.5) kikker(ctx, 940, yW + 26 - Math.sin(sp * Math.PI) * 120, 30, { pose: 'zit', t });
    else kikker(ctx, lerp(1060, 1300, sp), yW + 150 + 60 * sp, 30, { pose: 'zwem', t }); // onder water
    if (sp >= 0.5) { ctx.save(); ctx.fillStyle = B7.water; ctx.globalAlpha = 0.0; ctx.restore(); }
    // een mug (± 6 mm = 18 px) zoemt rond de kikker
    if (sp < 0.3) B71_mug(ctx, 1080 + 90 * Math.sin(t * 1.3), yW - 150 + 40 * Math.sin(t * 2.1), 30, { t });
    B71_maat(ctx, 820, yW + 120, 240, '8 cm', q.on('Acht', 1, 0.4) * (1 - sp));
    const Pz = q.on('nodig', 1, 0.5);
    B71_laag(ctx, Pz, () => { B71_kaart(ctx, 1180, 120, 620, 150, 1, C.goud); text(ctx, 'Wat heb jij nodig?', 1490, 215, fTitel(56), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // Macro: oever; 1 cm = 2,5 px (leerling 1,65 m = 412 px, riet 1,8 m = 450 px). De kikker staat in een eigen kader (1 cm = 20 px).
  s03(ctx, t, q) { bg(ctx, 'macro'); const k = 2.5, ov = B71_oever(ctx, { k, t });
    const Kl = q.on('klas', 1, 0.3);
    // docent links met een klembord (± 23 × 32 cm), dan een klasgenoot, dan de leerling met het schepnet: geen armen over elkaar
    persoon(ctx, 'bilal', 470, ov.grond, 1.65 * 100 * k * 1.02, { t, kijk: 1, a: Kl });
    persoon(ctx, 'visser', 130, ov.grond, 1.70 * 100 * k, { t, kijk: 1, pose: 'vasthouden', a: Kl, hold: (c, hx, hy) => B71_klembord(c, hx, hy, k) });
    persoon(ctx, 'noor', 700, ov.grond, 1.65 * 100 * k, { t, kijk: 1, pose: 'vasthouden', a: Kl, hold: (c, hx, hy) => B71_schepnet(c, hx, hy, ov.rand + 150, ov.water + 40, k) });
    const S1 = B71_fase(t, q.at('Schrijf'), q.at('ook'), 0.3), S2 = q.on('ook', 1, 0.3);
    B71_spreek(ctx, 30, 200, 560, 100, 'Schrijf op wat hier leeft.', 140, 350, S1, 36);
    B71_spreek(ctx, 30, 200, 560, 100, 'En ook wat niet leeft!', 140, 350, S2, 36);
    // jij: de kikker in een eigen kader (1 cm = 20 px: 8 cm = 160 px)
    B71_kader(ctx, 1460, 110, 400, 300, 1, () => { ctx.fillStyle = B7.water; ctx.fillRect(1460, 300, 400, 120); B71_lelieblad(ctx, 1660, 306, 360); kikker(ctx, 1650, 302, 20, { t }); });
    text(ctx, 'jij', 1490, 160, fTekst(34, 700), C.goud, 'left'); B71_maat(ctx, 1570, 350, 160, '8 cm');
  },

  s04(ctx, t, q) { bg(ctx, 'schema');
    const Ins = q.on('Insecten', 1, 0.4), Ri = q.on('Riet', 1, 0.4), Re = q.on('reiger', 1, 0.4);
    B71_bordTeken(ctx, t, { levend: q.on('leeft', 1, 0.4), ins: Ins, pIns: clamp((t - q.at('eet')) / 0.7, 0, 1), tIns: q.on('eet', 1, 0.4),
      riet: Ri, pRiet: clamp((t - q.at('verstopt')) / 0.7, 0, 1), tRiet: q.on('verstopt', 1, 0.4), rei: Re, pRei: clamp((t - q.at('eten')) / 0.7, 0, 1), tRei: q.on('eten', 1, 0.4) });
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    B71_bordTeken(ctx, t, { levend: 1, ins: 1, pIns: 1, tIns: 1, riet: 1, pRiet: 1, tRiet: 1, rei: 1, pRei: 1, tRei: 1, bio: q.on('biotische', 1, 0.4) });
    // voedsel · vijand · concurrent: lichten op onder 'biotisch'
    // geen losse chips meer: de tags 'voedsel' en 'vijand' staan al bij hun pijl (één chip per pijl); 'concurrent' alleen in de stem
  },

  s06(ctx, t, q) { bg(ctx, 'schema');
    const Wa = q.on('water', 1, 0.4), Zu = q.on('zuurstof', 1, 0.4), Te = q.on('temperatuur', 1, 0.4), Li = q.on('licht', 1, 0.4), Bo = q.on('bodem', 1, 0.4);
    B71_bordTeken(ctx, t, { levend: 1, ins: 1, pIns: 1, tIns: 0, riet: 1, pRiet: 1, tRiet: 0, rei: 1, pRei: 1, tRei: 0, bio: 1, nietlevend: Wa, water: Wa, zuurstof: Zu, temperatuur: Te, licht: Li, bodem: Bo,
      abiot: q.on('abiotische', 1, 0.4) });
    B71_draadIcoon(ctx, 'water', clamp((t - q.at('droog')) / 0.7, 0, 1)); B71_draadIcoon(ctx, 'zuurstof', clamp((t - q.at('nodig')) / 0.7, 0, 1)); B71_draadIcoon(ctx, 'temperatuur', clamp((t - q.at('temperatuur') - 0.3) / 0.7, 0, 1));
  },

  s07(ctx, t, q) { bg(ctx, 'schema');
    B71_bordTeken(ctx, t, { levend: 1, ins: 1, pIns: 1, riet: 1, pRiet: 1, rei: 1, pRei: 1, bio: 1, nietlevend: 1, water: 1, zuurstof: 1, temperatuur: 1, licht: 1, bodem: 1, abiot: 1 });
    ['water', 'zuurstof', 'temperatuur'].forEach(k => B71_draadIcoon(ctx, k, 1));
    const Or = q.on('organismen', 1, 0.4), Om = q.on('omgeving', 1, 0.4), E = q.on('ecosysteem', 1, 0.5);
    B71_laag(ctx, Or * (1 - E), () => { roundRect(ctx, 150, 100, 960, 780, 24); ctx.strokeStyle = C.groen; ctx.lineWidth = 4; ctx.stroke(); });
    B71_laag(ctx, Om * (1 - E), () => { roundRect(ctx, 1110, 100, 760, 780, 24); ctx.strokeStyle = B7.abio; ctx.lineWidth = 4; ctx.stroke(); });
    B71_laag(ctx, E, () => { roundRect(ctx, 130, 80, 1760, 800, 28); ctx.strokeStyle = C.goud; ctx.lineWidth = 6; ctx.stroke(); });
    B71_laag(ctx, E, () => { roundRect(ctx, 760, 40, 400, 76, 38); ctx.fillStyle = '#16202E'; ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); text(ctx, 'ecosysteem', 960, 92, fTitel(48), C.goud, 'center'); });
  },

  // ---------- H2 (bovenaanzicht van de poel, Schema; dieren vergroot) ----------
  s08(ctx, t, q) { bg(ctx, 'schema');
    const J = B71_fase(t, 0.2, q.at('Welke'), 0.4); // tijdens de vraag: niets opgelicht, geen label
    B71_popTeken(ctx, t, { jij: J });
    B71_laag(ctx, J, () => naamBij(ctx, 'jij', '', B71_POP.kikker[2][0] + 70, B71_POP.kikker[2][1] + 14, 1, 'left', C.goud));
  },

  s10(ctx, t, q) { bg(ctx, 'schema'); B71_antw(ctx, 'antwoord a: alle bruine kikkers in deze poel');
    const P = ramp(t, 0.2, 0.5), Di = B71_fase(t, q.at('dieren'), q.at('poelen'), 0.4), Po = q.on('poelen', 1, 0.4);
    B71_popTeken(ctx, t, { ring: { kikker: [C.groen, P] } });
    naamBij(ctx, 'populatie', 'één soort · één plek', 1340, 120, q.on('soort', 1, 0.4), 'center', C.groen);
    // niet alle dieren: kevers en libellen krijgen een koraal kruis
    B71_laag(ctx, Di, () => { [...B71_POP.kever, ...B71_POP.libel].forEach(([x, y]) => kruis(ctx, x, y, 22, 1, C.koraal)); });
    tag(ctx, 'niet alle dieren', 1040, 840, C.koraal, Di, 'center', 30);
    // niet alle poelen: een tweede poel in de hoek met een kruis
    B71_laag(ctx, Po, () => { ctx.beginPath(); ctx.ellipse(250, 760, 150, 64, 0, 0, 6.283); ctx.fillStyle = B7.water; ctx.fill(); kikker(ctx, 220, 780, 5, {}); kikker(ctx, 290, 770, 5, { kijk: -1 }); kruis(ctx, 250, 760, 40, 1, C.koraal); });
    tag(ctx, 'niet alle poelen', 250, 680, C.koraal, Po, 'center', 28);
  },

  s11(ctx, t, q) { bg(ctx, 'schema');
    const Kv = q.on('waterkevers', 1, 0.4), Ri = q.on('riet', 1, 0.4), Kr = q.on('kroos', 1, 0.4), L = q.on('levensgemeenschap', 1, 0.5), E = q.on('ecosysteem', 1, 0.5);
    const Wa = q.on('water', 2, 0.4), Li = q.on('licht', 1, 0.4), Bo = q.on('bodem', 1, 0.4);
    B71_popTeken(ctx, t, { ring: { kikker: [C.groen, 1], kever: [B7.plantL, Kv], riet: ['#A8D68F', Ri], libel: ['#6FD0A0', L] } });
    // kroos: rand om de kroosvelden
    B71_laag(ctx, Kr, () => { [[900, 400, 110], [1260, 640, 100]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, 0, 6.283); ctx.strokeStyle = '#C6E6A0'; ctx.lineWidth = 5; ctx.stroke(); }); });
    naamBij(ctx, 'levensgemeenschap', 'alle populaties samen', 1040, 110, L, 'center', C.groen);
    // niet-levend erbij: iconen rond de poel
    waterdruppelIcoon(ctx, 230, 300, 130, { a: Wa }); zonIcoon(ctx, 230, 500, 130, { a: Li, t }); bodemIcoon(ctx, 230, 700, 130, { a: Bo });
    B71_laag(ctx, E, () => { roundRect(ctx, 120, 175, 1700, 670, 28); ctx.strokeStyle = C.goud; ctx.lineWidth = 6; ctx.stroke(); });
    naamBij(ctx, 'ecosysteem', '', 1790, 230, E, 'right', C.goud);
  },

  // ---------- H3 (winter) ----------
  // Macro schuin vooraanzicht van de bevroren poel (± 10 m); de kikker in een eigen kader (1 cm = 16 px) met een thermometer, gelijk aan die in het water
  s12(ctx, t, q) { bg(ctx, 'macro');
    const Wi = q.on('winter', 1, 1.2);
    poel(ctx, 60, 120, 1200, 700, { seizoen: Wi > 0.5 ? 'winter' : 'zomer', t, kroos: 0.3 });
    const Af = clamp((t - q.at('koelt')) / 2.2, 0, 1), v = lerp(0.7, 0.18, Af);
    thermometerIcoon(ctx, 1100, 760, 120, { waarde: v, a: q.on('water', 1, 0.4) });
    naamBij(ctx, 'temperatuur water', '', 1100, 860, q.on('water', 1, 0.4), 'center');
    B71_kader(ctx, 1320, 150, 520, 520, 1, () => { ctx.fillStyle = B7.water; ctx.fillRect(1320, 150, 520, 520); kikker(ctx, 1560, 470, 16, { pose: 'zwem', t: t * lerp(1, 0.2, Af) }); });
    text(ctx, 'jij', 1350, 200, fTekst(34, 700), C.goud, 'left'); B71_maat(ctx, 1500, 560, 128, '8 cm');
    thermometerIcoon(ctx, 1760, 300, 120, { waarde: v, a: q.on('jij', 2, 0.4) });
    const Gl = q.on('koud', 1, 0.4); tag(ctx, 'even koud', 1580, 780, B7.abio, Gl, 'center', 32);
  },

  // doorsnede winter (poel 10 m breed); zoomcirkel 1 cm = 22 px
  s13(ctx, t, q) { bg(ctx, 'macro'); const p = B71_doorsnede(ctx, t);
    const Z = clamp((t - q.at('zakt')) / 2.0, 0, 1), H = q.on('huid', 1, 0.6);
    const Mo = q.on('modder', 1, 0.8);
    B71_kikkerZoom(ctx, t, p, { zak: Z, huid: H, half: Mo });
    naamBij(ctx, 'modder', '', B71_ZK.x - 100, B71_ZK.y + 205, Mo, 'center');
    naamBij(ctx, 'zuurstof', 'door je huid', B71_ZK.x + B71_ZK.r + 20, B71_ZK.y - 120, H, 'left', B7.abio);
  },

  s14(ctx, t, q) { bg(ctx, 'macro'); const p = B71_doorsnede(ctx, t);
    const Ij = q.on('ijs', 1, 0.4), Lu = B71_fase(t, q.at('lucht'), q.at('Waar'), 0.4);
    B71_laag(ctx, Ij, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.strokeRect(p.randen[0] - 10, p.oppervlak - 16, p.randen[1] - p.randen[0] + 20, 40); });
    B71_kikkerZoom(ctx, t, p, { zak: 1 });
    naamBij(ctx, 'ijs', '', p.randen[0] + 40, p.oppervlak - 34, Ij, 'left');
    // lucht kan er niet bij: pijl van boven, koraal kruis op het ijs
    B71_laag(ctx, Lu, () => { naamBij(ctx, 'lucht', '', 560, 140, 1, 'center', C.text2); pijl(ctx, 560, 170, 560, p.oppervlak - 30, C.text2, 1, 4, 18); kruis(ctx, 560, p.oppervlak - 4, 26, 1, C.koraal); });
  },

  s16(ctx, t, q) { bg(ctx, 'macro'); const p = B71_doorsnede(ctx, t); B71_antw(ctx, 'antwoord c: waterplanten en algen', 1, 780);
    B71_kikkerZoom(ctx, t, p, { zak: 1, a: 1 - ramp(t, 0.3, 0.5) });
    // zuurstof (teal stipjes) komt uit de waterplanten op de bodem en verspreidt zich door het water
    const Zs = q.on('zuurstof', 1, 0.5); const xa = p.randen[0], xb = p.randen[1];
    if (Zs > 0) for (let i = 0; i < 25; i++) { const ph = (t * 0.18 + hash(i * 11)) % 1, [x0, y0] = p.planten[i % 5]; B71_o2(ctx, x0 + (hash(i * 3) - 0.5) * 60 + Math.sin(ph * 6 + i) * 16, lerp(y0 + 20, p.oppervlak + 30, ph), 7, Zs * Math.sin(ph * Math.PI)); }
    naamBij(ctx, 'waterplanten', '', p.planten[1][0], p.planten[1][1] - 16, q.on('Waterplanten', 1, 0.4), 'center', C.groen);
    tag(ctx, 'zuurstof', 960, p.oppervlak + 100, B7.abio, Zs, 'center', 32);
    // algen in een zoomcirkel (Micro, ± 10 µm), boven het water met een korte kegel naar het water eronder
    const Al = q.on('algen', 1, 0.5), zx = 1600, zy = 240, zr = 130;
    zoomCircle(ctx, zx, zy, zr, 1520, p.oppervlak + 70, '', Al, () => { bg(ctx, 'micro'); alg(ctx, zx - 30, zy - 5, 52, { t }); alg(ctx, zx + 70, zy + 55, 26, { soort: 'bol' }); alg(ctx, zx + 50, zy - 75, 24, { soort: 'bol' });
      for (let i = 0; i < 6; i++) { const ph = (t * 0.3 + i / 6) % 1; B71_o2(ctx, zx - 10 + i * 10, zy - 20 - ph * 100, 7, Al * Zs * (1 - ph)); } });
    naamBij(ctx, 'algen', '', zx - zr - 16, zy - 10, Al, 'right', C.groen); B71_laag(ctx, Al, () => text(ctx, '± 0,01 mm', zx - zr - 16, zy + 26, fTekst(26, 600), C.text2, 'right'));
  },

  // Macro: oever in de winter (1 cm = 2,5 px); rechts boven een schema: waterplant → zuurstof → kikker
  s17(ctx, t, q) { bg(ctx, 'macro'); const k = 2.5, ov = B71_oever(ctx, { k, t, winter: true });
    B71_winterCast(); // winterjas en mutsen alleen in deze film (castboek ongewijzigd)
    persoon(ctx, 'bilal', 150, ov.grond, 1.65 * 100 * k * 1.02, { t, kijk: 1, outfit: 'b71winter' });
    persoon(ctx, 'noor', 380, ov.grond, 1.65 * 100 * k, { t, kijk: 1, outfit: 'b71winter' });
    const Kij = q.on('Kijk', 1, 0.3);
    // de docent staat vooraan bij de rand en wijst over het ijs
    persoon(ctx, 'visser', 700, ov.grond, 1.70 * 100 * k, { t, kijk: 1, outfit: 'b71winter', pose: Kij > 0.5 ? 'wijs' : 'staan' });
    B71_spreek(ctx, 520, 190, 300, 96, 'Kijk!', 700, 360, B71_fase(t, q.at('Kijk'), q.at('kikker'), 0.3), 44);
    // schema rechtsboven: kaart met waterplant, zuurstof en kikker
    const kx = 900, ky = 110, kw = 960, kh = 400; const Kk = q.on('kikker', 1, 0.4), Pn = q.on('planten', 1, 0.4), Ov = q.on('Organismen', 1, 0.4); B71_kaart(ctx, kx, ky, kw, kh, Kk);
    const Pl = [1060, 300], Ox = [1380, 300], Ki = [1700, 300];
    B71_plaat(ctx, ...Ki, 100, Kk, () => kikker(ctx, Ki[0] + 4, Ki[1] + 36, 18, { pose: 'winterrust', t }));
    B71_zuurstofIcoon(ctx, ...Ox, 170, { a: Kk });
    B71_plaat(ctx, ...Pl, 100, Pn, () => _b7waterplant(ctx, Pl[0], Pl[1] + 95, 190, { t, kl: B7.plant }));
    B71_draad(ctx, Ox[0] + 90, Ox[1], Ki[0] - 105, Ki[1], clamp((t - q.at('nodig')) / 0.7, 0, 1), B7.abio, { lw: 5 });
    B71_draad(ctx, Pl[0] + 105, Pl[1], Ox[0] - 90, Ox[1], clamp((t - q.at('maken')) / 0.7, 0, 1), C.groen, { lw: 5 });
    naamBij(ctx, 'heeft nodig', '', 1525, 390, q.on('nodig', 1, 0.4), 'center', B7.abio);
    naamBij(ctx, 'maakt', '', 1220, 390, q.on('maken', 1, 0.4), 'center', C.groen);
    B71_laag(ctx, Ov, () => text(ctx, 'levend verandert niet-levend', 1380, 470, fTekst(38, 700), C.goud, 'center'));
  },

  // ---------- Samenvatting ----------
  s18(ctx, t, q) { bg(ctx, 'schema');
    const R = [['ecosysteem', 'ecosysteem: levend + niet-levend', C.goud], ['biotisch', 'biotisch = levend', C.groen], ['abiotisch', 'abiotisch = niet-levend', B7.abio],
      ['populatie', 'populatie = één soort, één plek', C.text], ['levensgemeenschap', 'levensgemeenschap = alle populaties', C.text]];
    const A = [q.on('ecosysteem', 1, 0.4), q.on('biotisch', 1, 0.4), q.on('biotisch', 2, 0.4), q.on('populatie', 1, 0.4), q.on('levensgemeenschap', 1, 0.4)];
    R.forEach(([, s, col], i) => B71_laag(ctx, A[i], () => { const y = 230 + i * 100; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(130, y - 14, 10, 0, 6.283); ctx.fill(); text(ctx, s, 165, y, fTekst(42, 700), col, 'left'); }));
    // rechts: plant ⇄ zuurstof ⇄ kikker; de draden lichten op in twee richtingen bij 'hangt af' en 'veranderen'
    const Pl = [1180, 560], Ox = [1460, 360], Ki = [1720, 560];
    B71_plaat(ctx, ...Ki, 110, 1, () => kikker(ctx, Ki[0] + 4, Ki[1] + 40, 20, { t }), C.groen, 4);
    B71_plaat(ctx, ...Pl, 110, 1, () => _b7waterplant(ctx, Pl[0], Pl[1] + 105, 210, { t, kl: B7.plant }));
    B71_zuurstofIcoon(ctx, ...Ox, 180, {});
    metaText(ctx, 'levend', 1180, 720, C.groen, 'center', 26); metaText(ctx, 'niet-levend', 1460, 230, B7.abio, 'center', 26); metaText(ctx, 'levend', 1720, 720, C.groen, 'center', 26);
    const Ha = q.on('hangt', 1, 0.6), Ve = q.on('veranderen', 1, 0.6);
    const puls = (u) => 0.45 + 0.55 * u;
    B71_draad(ctx, Ox[0] + 70, Ox[1] + 60, Ki[0] - 80, Ki[1] - 80, 1, B7.abio, { lw: 4 + 3 * Ha, a: puls(Ha) });   // zuurstof → kikker (je hangt af van je omgeving)
    B71_draad(ctx, Pl[0] + 80, Pl[1] - 80, Ox[0] - 70, Ox[1] + 60, 1, C.groen, { lw: 4 + 3 * Ve, a: puls(Ve) }); // plant → zuurstof (organismen veranderen de omgeving)
    B71_laag(ctx, Ha, () => naamBij(ctx, 'hangt af van', '', 1700, 420, 1, 'left', B7.abio));
    B71_laag(ctx, Ve, () => naamBij(ctx, 'verandert', '', 1200, 420, 1, 'right', C.groen));
  },

  // ---------- Raadsel (bos; geen zon, geen lichtvlekken, dezelfde lucht in beide panelen) ----------
  s19(ctx, t, q) { bg(ctx, 'schema');
    const Bo = q.on('bos', 1, 0.4), Ka = q.on('gekapt', 1, 0.6), J = q.on('jaar', 1, 0.5);
    B71_bos(ctx, 120, 110, 800, 520, { kap: Ka > 0.5 ? 1 : 0, bloei: 0, a: 1, t });
    tag(ctx, Ka > 0.5 ? 'gekapt' : 'nu', 520, 680, C.text2, 1 - J, 'center', 30);
    B71_laag(ctx, J, () => B71_bos(ctx, 1000, 110, 800, 520, { kap: 1, bloei: 1, t }));
    tag(ctx, 'een jaar later', 1400, 680, C.goud, J, 'center', 30);
    B71_kaart(ctx, 120, 715, 1680, 150, 1, C.goud); metaText(ctx, 'raadsel', 160, 760, C.goud, 'left', 30);
    const Hk = q.on('Hoe', 1, 0.4), No = q.on('Noem', 1, 0.4);
    B71_laag(ctx, Hk * (1 - No), () => text(ctx, 'Hoe kan dat?', 160, 830, fTekst(42, 700), C.text, 'left'));
    B71_laag(ctx, No, () => text(ctx, 'Noem een biotische en een abiotische factor die veranderd is.', 160, 830, fTekst(40, 700), C.text, 'left'));
  },
});
