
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
// ballon opgeblazen tot ± 22 cm hoog boven de hals (± 12 cm doorsnede); gemeten wordt de hoogte van de ballon, waterbak ± 30 × 20 cm. Bij s = 1 is 1 cm = 20 px.

// Erlenmeyer (250 mL) met gist + suikerwater en een ballon over de hals. (x, yb) = midden onderkant.
// o.ballon = hoogte van de ballon boven de hals in cm (< 3 = slap hangend vel); o.lek = ballon met scheurtje; o.hl = 'ballon' | 'vloeistof' | 'fles'.
// Geeft ankers {ballon, vloeistof, hals, fles}.
function gistFles(ctx, x, yb, s = 1, o = {}) {
  const { a = 1, ballon = 0, t = 0, hl = null, bubbels = true, lek = false, label = null } = o;
  const u = 20 * s, Hf = 14 * u, Bb = 8.5 * u / 2, Nb = 1.4 * u, nh = 3.2 * u; // hoogte, halve bodem, halve hals, halslengte
  const yTop = yb - Hf, ySch = yb - Hf + nh; // bovenkant hals, schouder
  const d = ballon < 3 ? 0 : 0.55 * ballon * u; // o.ballon = HOOGTE van de ballon boven de hals in cm (gemeten met een liniaal); doorsnede ≈ 0,55 × hoogte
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
// Basis biologie 8.1 · Onderzoek opzetten — eigen tekeningen (10 dec 2026)
// Gedeelde reekstekeningen uit teken_basis.js (blok 8): gistFles, waterbak, gistCellen. Niet gewijzigd.
// Eigen: lege fles (zonder vloeistof), fles zonder ballon (afgeknipt), opstelling met drie bakken, keuken, kom deeg,
// bord, optiekaarten, plant in pot, kast, luidspreker. Kleurtaal: teal = verander je, koraal = meet je, grijs = gelijk houden, goud = focus.

const B81 = { lijn: '#AFC0D0', vlak: '#2A3A58', deeg: '#E6CF9E', deegD: '#C9AE78', kom: '#C8D3DE', komD: '#8FA0B5', muur: '#22324C', bord: '#22362E', bordR: '#6B5A44',
  pot: '#B0673E', potD: '#8A4C2C', aarde: '#4A3426', blad: '#7FC48F', bladD: '#5FA86E', stengel: '#5FA86E', kast: '#5A4A3A', kastD: '#463A2E', grijs: '#B4BCC8', gas: '#DCE6F0' };

function B81_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B81_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
const B81_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
// antwoordregel; bij Vragen uit alleen de inhoud (zonder 'antwoord x:')
function B81_antw(ctx, s, a = 1) { if (B81_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
function B81_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }
// gekleurde tekstdelen achter elkaar; rev 0..1 = hoeveel tekens al geschreven; geeft per deel [x0, x1]
function B81_spans(ctx, delen, x, y, px, rev = 1, w = 600, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.font = fTekst(px, w); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const tot = delen.reduce((s, [d]) => s + d.length, 0); let n = Math.round(tot * clamp(rev, 0, 1)), cx = x; const pos = [];
  for (const [s, col] of delen) { const wS = ctx.measureText(s).width; pos.push([cx, cx + wS]); if (n > 0) { const sub = s.slice(0, n); ctx.fillStyle = col; ctx.fillText(sub, cx, y); n -= sub.length; } cx += wS; }
  ctx.restore(); return pos; }

// ---------- fles ----------
// lege erlenmeyer (zelfde maten als gistFles: 14 cm hoog, bodem 8,5 cm, hals 2,8 cm breed, 1 cm = 20·s px)
function B81_glas(ctx, x, yb, s = 1, a = 1) { if (a <= 0.01) return; const u = 20 * s, Hf = 14 * u, Bb = 8.5 * u / 2, Nb = 1.4 * u, nh = 3.2 * u, yTop = yb - Hf, ySch = yTop + nh;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - Nb, yTop); ctx.lineTo(x - Nb, ySch); ctx.lineTo(x - Bb, yb - 0.5 * u); ctx.quadraticCurveTo(x - Bb, yb, x - Bb + 0.6 * u, yb);
  ctx.lineTo(x + Bb - 0.6 * u, yb); ctx.quadraticCurveTo(x + Bb, yb, x + Bb, yb - 0.5 * u); ctx.lineTo(x + Nb, ySch); ctx.lineTo(x + Nb, yTop);
  ctx.fillStyle = rgba('#AFC0D0', 0.08); ctx.fill(); ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = Math.max(2, 3 * s); ctx.stroke();
  ctx.strokeStyle = rgba('#AFC0D0', 0.5); ctx.lineWidth = 1.5; for (let k = 1; k <= 3; k++) { const yy = yb - k * 2.2 * u; const hw = lerp(Bb, Nb, (yb - yy - 0.5 * u) / (Hf - nh - 0.5 * u)) - 0.5 * u; ctx.beginPath(); ctx.moveTo(x - hw, yy); ctx.lineTo(x - hw + 0.7 * u, yy); ctx.stroke(); }
  ctx.restore(); }
// fles met gistmengsel; o.zonder = geen ballon (de ballonrand wordt weggeknipt, halsrand opnieuw getekend)
function B81_fles(ctx, x, yb, s = 1, o = {}) { const u = 20 * s, yTop = yb - 14 * u;
  if (!o.zonder) return gistFles(ctx, x, yb, s, o);
  const a = o.a == null ? 1 : o.a; if (a <= 0.01) return {};
  ctx.save(); ctx.beginPath(); ctx.rect(x - 8 * u, yTop + 0.32 * u, 16 * u, 16 * u); ctx.clip(); const r = gistFles(ctx, x, yb, s, Object.assign({}, o, { ballon: 0, bubbels: false })); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = Math.max(2, 3 * s); ctx.lineCap = 'round';
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + d * 1.4 * u, yTop); ctx.lineTo(x + d * 1.4 * u, yTop + 0.4 * u); ctx.stroke(); } ctx.restore();
  return r; }

// ---------- opstelling: drie waterbakken (10, 30, 50 °C) ----------
// Schaal: s = 0,85 → 1 cm = 17 px. Bak 30 × 20 cm = 510 × 340 px, fles 14 cm = 238 px. Ballon (gistFles): hoogte boven de hals in cm, doorsnede ≈ 0,55 × hoogte;
// 22 cm hoog → ± 12 cm doorsnede = 206 px. Daarom staat de thermometer laag in de bak met het getal ONDER de bak (B81_thermo), anders valt de grote ballon erover.
const B81_TEMPS = [10, 30, 50];
// Standaard opstelling: s = 0,85 → 1 cm = 17 px; bakken 510 px breed, 90 px ruimte ertussen, binnen 4 % van de randen (x 105–1815).
const B81_YB = 790, B81_S = 0.85, B81_X0 = 105, B81_GAP = 90, B81_POS = [13.1, 4.4, 21.8]; // flespositie in cm vanaf de linkerrand van de bak (midden, links, rechts); thermometer staat op ± 28 cm
function B81_bakX(i, s = B81_S, x0 = B81_X0, gap = B81_GAP, bakCm = 30) { return x0 + i * (bakCm * 20 * s + gap); }
function B81_flesX(i, k = 0) { return B81_bakX(i) + B81_POS[k] * 20 * B81_S; }
function B81_bakMid(i) { return B81_bakX(i) + 15 * 20 * B81_S; }
// slappe, plat over de hals hangende ballon (50 °C na een uur)
function B81_platteBallon(ctx, x, yTop, s, a = 1) { if (a <= 0.01) return; const u = 20 * s, Nb = 1.4 * u; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const rub = '#D8E2EC'; ctx.fillStyle = rgba(rub, 0.28); ctx.strokeStyle = rgba(rub, 0.95); ctx.lineWidth = Math.max(2, 3 * s);
  roundRect(ctx, x - Nb - 3, yTop - 0.9 * u, 2 * Nb + 6, 1.2 * u, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - Nb, yTop - 0.9 * u); ctx.quadraticCurveTo(x, yTop - 1.6 * u, x + Nb + 0.4 * u, yTop - 0.7 * u); ctx.quadraticCurveTo(x + Nb + 1.3 * u, yTop + 0.2 * u, x + Nb + 0.9 * u, yTop + 1.3 * u);
  ctx.quadraticCurveTo(x + Nb + 0.3 * u, yTop + 0.6 * u, x + Nb, yTop - 0.1 * u); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
// o: n (flessen per bak, 1..3; n2 0..1 = verschijnen van fles 2 en 3), ballon(i,k) → hoogte in cm, lek: [i,k], temp 0..1, hlTemp 0..1 (teal ring),
// hlBallon 0..1 (koraal ring), hlFles [i,k] goud, dimBak [a,a,a], s, x0, yb, gap, t
function B81_opstelling(ctx, o = {}) {
  const { s = B81_S, x0 = B81_X0, gap = B81_GAP, bakCm = 30, yb = B81_YB, plat = () => 0, pil = null, n = 1, n2 = 1, temp = 1, gelijk = 0, hlTemp = 0, hlBallon = 0, t = 0, lek = null, hlFles = null, dimBak = [1, 1, 1], zonder = false, ballon = () => 0, vul = 1 } = o;
  const u = 20 * s, bw = bakCm * u, bh = 20 * u; const ank = { bak: [], fles: [], ballon: [], thermo: [] };
  B81_TEMPS.forEach((T, i) => { const bx = B81_bakX(i, s, x0, gap, bakCm); const da = dimBak[i];
    const posCm = n >= 3 ? B81_POS : [B81_POS[0]]; const tA = Array.isArray(temp) ? temp[i] : temp; const fl = [], bl = [];
    B81_laag(ctx, da, () => {
      posCm.forEach((cm, k) => { const fa = n >= 3 && k !== 0 ? n2 : 1; const fx = bx + cm * u; const b = ballon(i, k); const isLek = lek && lek[0] === i && lek[1] === k;
        const pl = plat(i, k), hlF = hlFles && hlFles[0] === i && hlFles[1] === k ? 'fles' : null;
        const r = B81_fles(ctx, fx, yb - 6, s, { a: fa * (1 - pl), ballon: b, t: t + i + k, lek: isLek, zonder, hl: hlF });
        if (pl > 0.01) { B81_fles(ctx, fx, yb - 6, s, { a: fa * pl, zonder: true, hl: hlF }); B81_platteBallon(ctx, fx, yb - 6 - 14 * u, s, fa * pl); }
        if (pil && k === 0) pil(i, fx, yb - 6, u, r);
        fl.push([fx, yb - 6 - 14 * u * 0.45]); bl.push(r.ballon || [fx, yb - 6 - 14 * u - 20]);
        if (hlBallon > 0.01 && fa > 0.5 && !zonder) B81_laag(ctx, hlBallon, () => { const [bxx, byy] = r.ballon; const rr = Math.max(1.1 * u, b / Math.PI * u / 2) + 12; ctx.strokeStyle = C.koraal; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); ctx.beginPath(); ctx.arc(bxx, byy, rr, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); });
      });
      waterbak(ctx, bx, yb, bw, bh, { warm: T / 60, toonThermo: false }); const wa = B81_thermo(ctx, bx + bw - 34 * Math.min(1, s / 0.85), yb, bh, tA > 0.5 ? T : null, s);
      ank.thermo.push(wa.thermometer);
      if (hlTemp > 0.01 && tA > 0.5) B81_laag(ctx, hlTemp, () => { ctx.strokeStyle = C.teal; ctx.lineWidth = 3.5; roundRect(ctx, wa.thermometer[0] - 64, wa.thermometer[1] - 26, 128, 56, 28); ctx.stroke(); });
    });
    ank.bak.push([bx + bw / 2, yb - bh / 2, bx, bw]); ank.fles.push(fl); ank.ballon.push(bl); });
  if (gelijk > 0.01) B81_laag(ctx, gelijk, () => { for (let i = 0; i < 2; i++) { const gx = B81_bakX(i, s, x0, gap, bakCm) + bw + gap / 2; text(ctx, '=', gx, yb - bh * 0.55, fTekst(Math.round(64 * s / 0.9), 800), B81.grijs, 'center'); } });
  return ank;
}

// ---------- keuken (Macro, cold open): 1 cm = 8 px ----------
function B81_keuken(ctx, t, o = {}) { const { warmA = 1, koudA = 1 } = o;
  ctx.fillStyle = B81.muur; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1C2A42'; ctx.fillRect(0, 860, W, H - 860); // plint/vloerrand
  // raam 80 × 55 cm met koude nacht buiten
  const rx = 120, ry = 120, rw = 640, rh = 440;
  ctx.fillStyle = C.bgMacroSky; ctx.fillRect(rx, ry, rw, rh); ctx.fillStyle = '#2B3D5C'; ctx.fillRect(rx, ry + rh * 0.72, rw, rh * 0.28);
  ctx.fillStyle = '#3A5540'; ctx.beginPath(); ctx.moveTo(rx, ry + rh); ctx.lineTo(rx, ry + rh * 0.8); ctx.quadraticCurveTo(rx + rw * 0.3, ry + rh * 0.7, rx + rw * 0.6, ry + rh * 0.82); ctx.quadraticCurveTo(rx + rw * 0.85, ry + rh * 0.88, rx + rw, ry + rh * 0.78); ctx.lineTo(rx + rw, ry + rh); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(rx, ry, rw, rh); ctx.clip();
  for (let i = 0; i < 26; i++) { const sx = rx + hash(i * 3 + 1) * rw, sy = ry + ((hash(i * 3 + 2) * rh + t * 22 * (0.6 + hash(i)))) % rh; ctx.fillStyle = rgba('#F2F2EE', 0.55 * koudA); ctx.beginPath(); ctx.arc(sx + Math.sin(t + i) * 6, sy, 3, 0, 6.283); ctx.fill(); } // sneeuw
  // rijp in de hoeken
  ctx.fillStyle = rgba('#DCE6F0', 0.18 * koudA); for (const [cx, cy] of [[rx, ry + rh], [rx + rw, ry + rh]]) { ctx.beginPath(); ctx.arc(cx, cy, 90, 0, 6.283); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#C8D0DA'; ctx.lineWidth = 10; ctx.strokeRect(rx, ry, rw, rh); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(rx + rw / 2, ry); ctx.lineTo(rx + rw / 2, ry + rh); ctx.stroke();
  ctx.fillStyle = '#8C9BB0'; ctx.fillRect(rx - 40, ry + rh, rw + 80, 26); // vensterbank
  // radiator 80 cm breed met plank erop
  const vx = 1100, vw = 640, vy = 590;
  ctx.fillStyle = '#8C9BB0'; ctx.fillRect(vx - 30, 560, vw + 60, 26);
  ctx.fillStyle = '#C8D0DA'; roundRect(ctx, vx, vy, vw, 270, 8); ctx.fill();
  ctx.strokeStyle = '#9AA6B6'; ctx.lineWidth = 4; for (let i = 1; i < 16; i++) { const xx = vx + i * vw / 16; ctx.beginPath(); ctx.moveTo(xx, vy + 14); ctx.lineTo(xx, vy + 256); ctx.stroke(); }
  // warmtegolfjes boven de plank (koraal = warmte)
  ctx.save(); ctx.strokeStyle = rgba(C.koraal, 0.55 * warmA); ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const gx = vx + 70 + i * 160, ph = (t * 0.5 + i * 0.27) % 1, gy = 540 - ph * 260; ctx.globalAlpha = (1 - ph) * warmA;
    ctx.beginPath(); for (let k = 0; k <= 12; k++) { const yy = gy - k * 8; const xx = gx + Math.sin(k * 0.9 + t * 3) * 8; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
  return { vensterbank: [rx + rw / 2, ry + rh], plank: [vx + vw / 2, 560] };
}
// kom (24 cm breed, 10 cm hoog) met deeg; w = breedte in px; rijs = hoogte deeg boven de rand in komhoogtes (1 = begin, 2 = twee keer zo hoog)
function B81_kom(ctx, x, yb, w, rijs = 1, a = 1, o = {}) { if (a <= 0.01) return; const h = w * 10 / 24; ctx.save(); ctx.globalAlpha *= a;
  const dh = h * 0.45 * rijs, top = yb - h; // deeghoogte boven de rand
  ctx.fillStyle = B81.deeg; ctx.beginPath(); ctx.moveTo(x - w * 0.47, top + 4); ctx.bezierCurveTo(x - w * 0.47, top - dh * 1.25, x + w * 0.47, top - dh * 1.25, x + w * 0.47, top + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = B81.deegD; ctx.lineWidth = 2; ctx.stroke();
  if (o.gaatjes) { ctx.fillStyle = rgba(B81.deegD, 0.7); for (let i = 0; i < 9; i++) { const gx = x + (hash(i * 2 + 7) - 0.5) * w * 0.6, gy = top - hash(i * 2 + 8) * dh * 0.7 - 4; ctx.beginPath(); ctx.ellipse(gx, gy, 4 + 3 * hash(i), 3, 0, 0, 6.283); ctx.fill(); } }
  ctx.fillStyle = B81.kom; ctx.beginPath(); ctx.moveTo(x - w / 2, top); ctx.lineTo(x + w / 2, top); ctx.bezierCurveTo(x + w / 2, top + h * 0.75, x + w * 0.3, yb, x + w * 0.2, yb); ctx.lineTo(x - w * 0.2, yb); ctx.bezierCurveTo(x - w * 0.3, yb, x - w / 2, top + h * 0.75, x - w / 2, top); ctx.fill();
  ctx.fillStyle = B81.komD; ctx.fillRect(x - w / 2 - 4, top - 4, w + 8, 10);
  ctx.fillStyle = rgba('#FFFFFF', 0.25); ctx.beginPath(); ctx.ellipse(x - w * 0.28, top + h * 0.35, w * 0.05, h * 0.2, 0.3, 0, 6.283); ctx.fill();
  ctx.restore(); return { deeg: [x, top - dh * 0.6], top: top - dh }; }

// ---------- ingrediënten (s04): gistzakje, suiker met lepel, maatbeker water ----------
function B81_gistZakje(ctx, x, y, s = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 40 * s, y - 55 * s, 80 * s, 110 * s, 8 * s); shape(ctx, '#C9A35C', '#E8D2A6', 2);
  ctx.fillStyle = '#8A6A30'; ctx.fillRect(x - 40 * s, y - 55 * s, 80 * s, 16 * s); text(ctx, 'GIST', x, y + 12 * s, fTekst(24 * s, 800), '#3A2A10', 'center'); ctx.restore(); }
function B81_suiker(ctx, x, y, s = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; // schaaltje met suiker + lepel
  ctx.fillStyle = '#F2F2EE'; ctx.beginPath(); ctx.ellipse(x, y - 18 * s, 50 * s, 18 * s, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = '#AFC0D0'; ctx.beginPath(); ctx.moveTo(x - 56 * s, y - 20 * s); ctx.lineTo(x + 56 * s, y - 20 * s); ctx.quadraticCurveTo(x + 50 * s, y + 30 * s, x, y + 30 * s); ctx.quadraticCurveTo(x - 50 * s, y + 30 * s, x - 56 * s, y - 20 * s); ctx.fill();
  ctx.strokeStyle = '#DCE6F0'; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 10 * s, y - 24 * s); ctx.lineTo(x + 70 * s, y - 70 * s); ctx.stroke(); ctx.restore(); }
function B81_maatbeker(ctx, x, y, s = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const w = 70 * s, h = 100 * s;
  ctx.fillStyle = rgba(C.water, 0.45); ctx.fillRect(x - w / 2 + 3, y - h * 0.6, w - 6, h * 0.6 + 6 - 6 * s);
  ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2, y - h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2 - 10 * s, y - h - 8 * s); ctx.stroke(); ctx.restore(); }
function B81_lepelSuiker(ctx, x, y, s = 1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#DCE6F0'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 110 * s, y - 70 * s); ctx.stroke();
  ctx.fillStyle = '#DCE6F0'; ctx.beginPath(); ctx.ellipse(x - 8 * s, y + 4 * s, 26 * s, 14 * s, -0.55, 0, 6.283); ctx.fill(); ctx.fillStyle = '#F8F6F0'; ctx.beginPath(); ctx.ellipse(x - 10 * s, y - 4 * s, 22 * s, 11 * s, -0.55, 0, 6.283); ctx.fill(); ctx.restore(); }
// glucose als kleine zeshoek (oker), gasbelletje lichtblauw
function B81_suikerMol(ctx, x, y, r, a = 1, rot = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = rot + k * Math.PI / 3; k ? ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r) : ctx.moveTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); shape(ctx, rgba(C.oker, 0.6), lighten(C.oker, 0.35), 2); ctx.restore(); }
function B81_bel(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); shape(ctx, rgba(B81.gas, 0.2), rgba(B81.gas, 0.9), 2); ctx.restore(); }

// ---------- bord + optiekaarten ----------
function B81_bord(ctx, x, y, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = B81.bordR; roundRect(ctx, x - 14, y - 14, w + 28, h + 28, 8); ctx.fill(); ctx.fillStyle = B81.bord; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = B81.bordR; ctx.fillRect(x + 40, y + h + 14, w - 80, 14); ctx.restore(); }
const B81_OPT = [['a', 'Gist maakt gas, want hij eet de suiker op.'], ['b', 'Maakt gist meer gas als het water warm is?'], ['c', 'Warm water geeft meer gas, want warmte versnelt gist.']];
function B81_optie(ctx, i, y, a = 1, o = {}) { const { rand = C.line, dim = 1, x = 160, w = 1600, h = 118, letter = true } = o; const tx = x + (letter ? 120 : 48);
  ctx.font = fTekst(44, 600); const res = { x0: tx, y: y + h / 2 + 15, w: ctx.measureText(B81_OPT[i][1]).width }; if (a <= 0.01) return res;
  ctx.save(); ctx.globalAlpha *= a * dim;
  roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.fill, 0.75), rand, rand === C.line ? 1.5 : 4);
  if (letter) text(ctx, B81_OPT[i][0], x + 56, y + h / 2 + 16, fTitel(52), rand === C.line ? C.goud : rand, 'center');
  text(ctx, B81_OPT[i][1], tx, y + h / 2 + 15, fTekst(44, 600), C.text, 'left'); ctx.restore(); return res; }
// klok met wijzers; frac = deel van een uur (de grote wijzer draait één rondje)
function B81_klok(ctx, x, y, r, frac, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; circ(ctx, x, y, r, '#F2F2EE', '#9AA3B2', 3);
  ctx.strokeStyle = '#5A6478'; ctx.lineWidth = 3; for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78); ctx.lineTo(x + Math.cos(an) * r * 0.9, y + Math.sin(an) * r * 0.9); ctx.stroke(); }
  if (frac > 0.005) { ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.7, -Math.PI / 2, -Math.PI / 2 + frac * 6.283); ctx.closePath(); ctx.fillStyle = rgba(C.goud, 0.45); ctx.fill(); }
  ctx.lineCap = 'round'; const hm = -Math.PI / 2 + frac * 6.283, hu = -Math.PI / 2 + (3 + frac) * Math.PI / 6;
  ctx.strokeStyle = '#1A2740'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(hu) * r * 0.45, y + Math.sin(hu) * r * 0.45); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(hm) * r * 0.72, y + Math.sin(hm) * r * 0.72); ctx.stroke();
  ctx.fillStyle = '#1A2740'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill(); ctx.restore(); }

// ---------- raadsel: plant, kast, luidspreker ----------
// plant in pot; h = totale hoogte in px (pot 12 cm hoog), u = px per cm
function B81_plant(ctx, x, yb, h, u, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const ph = 12 * u, pw = 13 * u, sh = h - ph;
  // stengel + bladeren
  ctx.strokeStyle = B81.stengel; ctx.lineWidth = Math.max(3, 0.6 * u); ctx.lineCap = 'round'; const sway = Math.sin(t * 0.8) * 0.02;
  ctx.beginPath(); ctx.moveTo(x, yb - ph + 4); ctx.quadraticCurveTo(x + sh * 0.06, yb - ph - sh * 0.5, x + sh * sway, yb - ph - sh); ctx.stroke();
  const nb = Math.max(2, Math.round(sh / (5 * u))); for (let k = 0; k < nb; k++) { const f = (k + 1) / (nb + 0.4), yy = yb - ph - sh * f, xx = x + sh * 0.04 * Math.sin(f * 3), d = k % 2 ? 1 : -1, L = (3.2 + 1.2 * (1 - f)) * u;
    ctx.save(); ctx.translate(xx, yy); ctx.rotate(d * (0.7 - f * 0.3)); ctx.fillStyle = k % 3 ? B81.blad : B81.bladD; ctx.beginPath(); ctx.ellipse(d * L * 0.55, 0, L * 0.6, L * 0.27, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = rgba('#2F4A3A', 0.6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(d * L * 1.05, 0); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.translate(x + sh * sway, yb - ph - sh); ctx.fillStyle = B81.blad; ctx.beginPath(); ctx.ellipse(0, -1.2 * u, 1.1 * u, 1.8 * u, 0, 0, 6.283); ctx.fill(); ctx.restore();
  // pot
  ctx.fillStyle = B81.pot; ctx.beginPath(); ctx.moveTo(x - pw / 2, yb - ph); ctx.lineTo(x + pw / 2, yb - ph); ctx.lineTo(x + pw * 0.38, yb); ctx.lineTo(x - pw * 0.38, yb); ctx.closePath(); ctx.fill();
  ctx.fillStyle = B81.potD; ctx.fillRect(x - pw / 2 - 3, yb - ph - 2, pw + 6, 2.2 * u); ctx.fillStyle = B81.aarde; ctx.fillRect(x - pw / 2 + 3, yb - ph - 4, pw - 6, 3);
  ctx.restore(); }
function B81_luidspreker(ctx, x, yb, u, a = 1, t = 0, noten = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const w = 14 * u, h = 22 * u;
  roundRect(ctx, x - w / 2, yb - h, w, h, 1.2 * u); shape(ctx, '#2E3646', '#5A6478', 2);
  for (const [yy, r] of [[yb - h * 0.72, 3.4], [yb - h * 0.3, 5]]) { ctx.beginPath(); ctx.arc(x, yy, r * u, 0, 6.283); shape(ctx, '#1A1F2A', '#6A7488', 2); ctx.beginPath(); ctx.arc(x, yy, r * u * 0.35, 0, 6.283); ctx.fillStyle = '#4A5468'; ctx.fill(); }
  if (noten > 0.01) for (let i = 0; i < 4; i++) { const ph = (t * 0.35 + i * 0.25) % 1; ctx.globalAlpha = a * noten * Math.sin(ph * Math.PI); text(ctx, i % 2 ? '♪' : '♫', x + w * 0.6 + ph * 9 * u + Math.sin(ph * 6 + i) * u, yb - h - ph * 14 * u + 2 * u, fTekst(Math.round(4.6 * u), 700), '#F2F2EE', 'center'); }
  ctx.restore(); }

// spreekballon met staart naar (tx, ty)
function B81_spreek(ctx, x, y, w, h, s, tx, ty, a = 1, px = 40) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 22); ctx.fill(); const bx = clamp(tx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 22, y + h - 2); ctx.lineTo(tx, ty); ctx.lineTo(bx + 22, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }

// thermometer laag in de bak (staaf ± 3/4 van de bakhoogte), het getal onder de bak; geeft {thermometer: [x, y van het getal]}
function B81_thermo(ctx, tx, yb, bh, temp, s = 0.85) { const ty0 = yb - bh * 0.78, ty1 = yb - 18; ctx.save();
  ctx.strokeStyle = '#DCE6F0'; ctx.lineWidth = 2.5; ctx.fillStyle = rgba('#DCE6F0', 0.15); roundRect(ctx, tx - 7, ty0, 14, ty1 - ty0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.koraal; ctx.beginPath(); ctx.arc(tx, ty1 - 4, 9, 0, 6.283); ctx.fill();
  const f = temp == null ? 0.4 : clamp(temp / 70, 0.05, 1); ctx.fillRect(tx - 2.5, lerp(ty1 - 10, ty0 + 8, f), 5, (ty1 - 10) - lerp(ty1 - 10, ty0 + 8, f));
  const px = Math.round(34 * Math.max(0.8, s / 0.85)), ly = yb + px + 14;
  if (temp != null) { ctx.font = `700 ${px}px ${F.tekst}`; ctx.fillStyle = C.teal; ctx.textAlign = 'center'; ctx.fillText(`${temp} °C`, tx, ly); }
  ctx.restore(); return { thermometer: [tx, ly - 12] }; }
// Basis biologie 8.1 · Onderzoek opzetten — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema; Macro alleen in de cold open (keuken), Micro alleen in de zoomcirkel van s03 (gistcellen).
// Cast: de leerling (noor, practicum), de docent (visser, practicum), twee klasgenoten (sam, bilal) als figuranten in het raadsel; geen namen.
// Kleurtaal blok 8: teal = wat je verandert, koraal = wat je meet, grijs = wat je gelijk houdt, goud = focus.
// Meetwaarden (hoogte van de ballon boven de hals, voorbeeldmetingen, gelijk aan 8.2): 10 °C ± 4 cm, 30 °C ± 22 cm, 50 °C ± 2 cm.

// gistFles: ballon = hoogte in cm (doorsnede ≈ 0,55 × hoogte, < 3 = slap vel). 30 °C: de twee goede ballonnen staan buiten (4,4 en 21,8 cm), de lekke in het midden,
// zodat twee ballonnen van ± 12 cm doorsnede elkaar niet raken. 50 °C: plat hangend (B81_platteBallon).
const B81_BEELD = [[4, 4.4, 3.7], [6, 22, 21], [2, 2, 2]]; // [bak][fles: midden, links, rechts]; [1][0] = de lekke ballon
// bovenband met de drie soorten variabelen (s09–s11)
function B81_band(ctx, A) {
  const K = [[C.teal, 'onafhankelijke variabele', 'verander je'], [C.koraal, 'afhankelijke variabele', 'meet je'], [B81.grijs, 'houd je gelijk', A[3] || '']];
  K.forEach(([col, naam, meta], i) => B81_laag(ctx, A[i], () => { const x = [110, 650, 1190][i]; text(ctx, naam, x, 215, fTekst(44, 700), col, 'left'); if (meta) metaText(ctx, meta, x, 260, col, 'left', 28); }));
}

Object.assign(SCENES, {
  title(ctx, t) { // schaal 1 cm = 18 px: bak 30 cm, fles 14 cm
    const bx = 1290, yb = 780; const b = 22 * ease(clamp((t - 0.8) / 3, 0, 1));
    B81_fles(ctx, bx + 13 * 18, yb - 6, 0.9, { ballon: b, t });
    waterbak(ctx, bx, yb, 540, 360, { temp: 30, warm: 0.5 });
  },

  // ---------- Cold open (Macro: keuken; 1 cm = 8 px: kom 24 cm = 192 px, raam 80 cm = 640 px, radiator 80 cm) ----------
  s01(ctx, t, q) {
    const Wm = q.on('verwarming', 1, 0.4), Ko = q.on('koude', 1, 0.4), U = q.on('uur', 1, 0.5), Wt = q.on('warmte', 1, 0.5);
    const k = B81_keuken(ctx, t, { warmA: 0.55 + 0.45 * Wt, koudA: 1 });
    const groei = ease(clamp((t - q.at('uur')) / 2.2, 0, 1));
    B81_kom(ctx, 440, 560, 192, 0.5, 1); // koud: blijft vrijwel plat
    B81_kom(ctx, 1420, 560, 192, 0.5 + 0.75 * groei, 1, { gaatjes: groei > 0.3 }); // warm: duidelijk twee keer zo hoog
    tag(ctx, 'koud', 440, 380, C.teal, Ko, 'center', 34);
    tag(ctx, 'warm', 1420, 380, C.koraal, Wm, 'center', 34);
    // klok: een uur verstrijkt
    B81_klok(ctx, 960, 470, 54, clamp((t - q.at('uur')) / 2.2, 0, 1));
    tag(ctx, 'een uur later', 960, 590, C.goud, U, 'center', 30);
    const Pz = q.on('zoek', 1, 0.5);
    B81_laag(ctx, Pz, () => { B81_kaart(ctx, 680, 120, 560, 200, 1, C.goud); text(ctx, 'Hoe zoek je', 960, 200, fTitel(60), C.text, 'center'); text(ctx, 'dat uit?', 960, 275, fTitel(60), C.text, 'center'); });
  },

  // ---------- H1 ----------
  // kom 1 cm = 14 px (24 cm = 336 px); zoomcirkel: gistcellen ± 5–10 µm, suiker en gas niet op schaal
  s03(ctx, t, q) { bg(ctx, 'schema');
    const R = q.on('rijzen', 1, 1.5); const kom = B81_kom(ctx, 420, 720, 336, 1.1 + 1.0 * R, 1, { gaatjes: R > 0.3 });
    const cx = 1250, cy = 440, r = 320, Z = ramp(t, 0.2, 0.5);
    const Su = q.on('suiker', 1, 0.5), Ga = q.on('gas', 1, 0.5);
    const cel = i => { const an = hash(i * 7 + 3) * 6.283, dd = Math.sqrt(hash(i * 7 + 4)) * r * 0.72, w = wander(i + 200, t, 5, 0.3); return [cx + Math.cos(an) * dd + w.x, cy + Math.sin(an) * dd + w.y, r * (0.12 + 0.05 * hash(i * 7 + 5))]; };
    zoomCircle(ctx, cx, cy, r, kom.deeg[0] + 40, kom.deeg[1], 'GISTCELLEN · VERGROOT', Z, () => { bg(ctx, 'micro');
      ctx.fillStyle = rgba('#E6CF9E', 0.06); ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      gistCellen(ctx, cx, cy, r, { t, n: 9 });
      // suiker (zeshoekjes) drijft naar de cellen en verdwijnt erin
      for (let k = 0; k < 12; k++) { const [gx, gy] = cel(k % 9); const ph = ((t - q.at('suiker')) * 0.28 + hash(k * 13)) % 1; if (t < q.at('suiker')) break;
        const sx = cx + (hash(k * 5 + 1) - 0.5) * 2 * r, sy = cy + (hash(k * 5 + 2) - 0.5) * 2 * r; const e = ease(ph);
        B81_suikerMol(ctx, lerp(sx, gx, e), lerp(sy, gy, e), 11, Su * (1 - ramp(ph, 0.8, 0.2)), k + t * 0.5); }
      // gas: belletjes komen uit de cellen en stijgen op
      if (t > q.at('gas')) for (let k = 0; k < 14; k++) { const [gx, gy, rr] = cel(k % 9); const ph = ((t - q.at('gas')) * 0.32 + hash(k * 17)) % 1;
        B81_bel(ctx, gx + rr * 0.6 + Math.sin(ph * 7 + k) * 8, gy - rr * 0.6 - ph * 220, 10 + 8 * hash(k), Ga * (1 - 0.7 * ph)); }
    });
    let li = 0; for (let i = 1; i < 9; i++) if (cel(i)[0] > cel(li)[0]) li = i; const [lx, ly] = cel(li);
    naamBij(ctx, 'gistcel', 'één cel', cx + r + 16, ly + 4, q.on('schimmel', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'suiker', '', 1490, 220, Su * Z, 'left', C.oker);
    naamBij(ctx, 'gas', '', 1500, 690, Ga * Z, 'left', B81.gas);
    naamBij(ctx, 'deeg', '', 420, 790, 1, 'center');
  },

  // lokaal: leerling 1,65 m = 600 px (1 cm = 3,6 px), tafel 90 cm = 327 px, fles 14 cm = 51 px; zoomcirkel 1 cm = 22 px
  s04(ctx, t, q) { bg(ctx, 'schema');
    const vy = 860, tafelY = vy - 327, fx = 720;
    ctx.save(); ctx.fillStyle = '#3A4A66'; ctx.fillRect(500, tafelY, 440, 18); ctx.fillStyle = '#2E3C56'; ctx.fillRect(520, tafelY + 18, 14, vy - tafelY - 18); ctx.fillRect(906, tafelY + 18, 14, vy - tafelY - 18); ctx.restore();
    const Wa = q.on('water', 1, 0.8), Bl = q.on('ballon', 1, 0.4), groei = ease(clamp((t - q.at('meer')) / 2.6, 0, 1)), b = 22 * groei;
    const fles = (x, yb, s) => { B81_glas(ctx, x, yb, s, 1 - Wa); if (Bl < 0.5) B81_fles(ctx, x, yb, s, { zonder: true, a: Wa }); else B81_fles(ctx, x, yb, s, { ballon: b, t }); };
    fles(fx, tafelY, 0.182);
    persoon(ctx, 'noor', 380, vy, 600, { outfit: 'practicum', pose: 'staan', kijk: 1, uit: groei > 0.5 ? 'blij' : 'neutraal', t });
    const cx = 1340, cy = 440, r = 330, Z = q.on('fles', 1, 0.5);
    zoomCircle(ctx, cx, cy, r, fx, tafelY - 30, '', Z, () => { bg(ctx, 'schema');
      fles(1470, 710, 0.8); // zoom: 1 cm = 16 px, ballon 22 cm hoog ± 12 cm breed past in de cirkel
      B81_gistZakje(ctx, 1150, 300, 0.9, q.on('gist', 1, 0.4));
      B81_suiker(ctx, 1150, 470, 0.9, q.on('suiker', 1, 0.4));
      B81_maatbeker(ctx, 1150, 650, 0.9, q.on('water', 1, 0.4) * (1 - 0.6 * Wa));
    });
    naamBij(ctx, 'gist', '', 1205, 310, q.on('gist', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'suiker', '', 1215, 470, q.on('suiker', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'water', '', 1200, 640, q.on('water', 1, 0.4) * Z, 'left');
    naamBij(ctx, 'ballon', '', 1600, 330, Bl * Z, 'left');
    B81_laag(ctx, q.on('groter', 1, 0.4) * Z, () => metaText(ctx, 'MEER GAS · GROTERE BALLON', cx, cy + r + 44, C.goud, 'center', 28));
  },

  // docent 1,70 m = 620 px; bord 3 m breed (niet volledig in beeld)
  s05(ctx, t, q) { bg(ctx, 'schema');
    B81_bord(ctx, 110, 150, 1130, 470, 1);
    persoon(ctx, 'visser', 1540, 860, 620, { outfit: 'practicum', pose: 'wijs', kijk: -1, uit: 'praat', t });
    const O = q.on('onderzoeksvraag', 1, 0.4);
    B81_laag(ctx, O, () => { text(ctx, 'Onderzoeksvraag', 170, 250, fTitel(56), C.goud, 'left'); });
    const r1 = [['Wat doet de ', C.text], ['temperatuur', C.teal]], r2 = [['met de ', C.text], ['grootte van de ballon', C.koraal], ['?', C.text]];
    const t0 = q.at('Zoals'), t1 = q.at('ballon') - 0.1; const rev = clamp((t - t0) / Math.max(0.5, t1 - t0), 0, 1);
    const n1 = r1.reduce((s, [d]) => s + d.length, 0), n2 = r2.reduce((s, [d]) => s + d.length, 0), f1 = clamp(rev * (n1 + n2) / n1, 0, 1), f2 = clamp((rev * (n1 + n2) - n1) / n2, 0, 1);
    const p1 = B81_spans(ctx, r1, 170, 370, 58, f1, 600), p2 = B81_spans(ctx, r2, 170, 455, 58, f2, 600);
    // labels rechts naast de regel waar het woord komt (temperatuur in regel 1, ballon in regel 2)
    tag(ctx, 'wat je verandert', 950, 368, C.teal, q.on('verandert', 1, 0.4), 'left', 32);
    tag(ctx, 'wat je meet', 950, 453, C.koraal, q.on('meet', 1, 0.4), 'left', 32);
  },

  s06(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'Hypothese', 160, 230, fTitel(64), C.goud, 'left');
    // de onderzoeksvraag uit s05 blijft klein staan, zodat het beeld vanaf t = 0 gevuld is
    metaText(ctx, 'ONDERZOEKSVRAAG', 160, 286, C.text2, 'left', 26);
    B81_spans(ctx, [['Wat doet de ', C.text], ['temperatuur', C.teal], [' met de ', C.text], ['grootte van de ballon', C.koraal], ['?', C.text]], 470, 286, 36, 1, 600);
    B81_fles(ctx, 1640, 290, 0.5, { ballon: 0, t, a: 1 - q.on('Welke', 1, 0.4) });
    [0, 1, 2].forEach(i => B81_optie(ctx, i, 330 + i * 160, ramp(t, q.at('Welke') + i * 0.35, 0.4)));
  },

  s08(ctx, t, q) { bg(ctx, 'schema'); B81_antw(ctx, 'antwoord c: verwachting + reden');
    const A = ramp(t, 0, 0.4), V = q.on('vraag', 1, 0.4), uit = B81_UIT();
    if (uit) { // Vragen uit: geen kaarten a/b, geen vink; alleen de goede zin met verwachting en reden
      const oc = B81_optie(ctx, 2, 480, 1, { letter: false, rand: C.groen }); ctx.font = fTekst(44, 600); const w1 = ctx.measureText('Warm water geeft meer gas,').width;
      const Vw = q.on('verwachting', 1, 0.4), Rd = q.on('reden', 1, 0.4);
      B81_laag(ctx, Vw, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0, oc.y + 14); ctx.lineTo(oc.x0 + w1 - 14, oc.y + 14); ctx.stroke(); });
      B81_laag(ctx, Rd, () => { ctx.strokeStyle = C.groen; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0 + w1 + 6, oc.y + 14); ctx.lineTo(oc.x0 + oc.w, oc.y + 14); ctx.stroke(); });
      naamBij(ctx, 'verwachting', '', oc.x0 + (w1 - 14) / 2, 652, Vw, 'center', C.goud); naamBij(ctx, 'reden', '', oc.x0 + w1 + (oc.w - w1) / 2, 652, Rd, 'center', C.groen);
      return; }
    B81_optie(ctx, 0, 320, 1, { dim: 1 - 0.65 * A });
    const ob = B81_optie(ctx, 1, 480, 1, { dim: 1 - 0.5 * V, rand: V > 0.5 ? C.koraal : C.line });
    B81_laag(ctx, V, () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ob.x0 - 6, ob.y - 14); ctx.lineTo(ob.x0 + ob.w * ease(clamp((t - q.at('vraag')) / 0.5, 0, 1)), ob.y - 14); ctx.stroke(); });
    tag(ctx, 'een vraag', 1640, 552, C.koraal, V, 'center', 30);
    const oc = B81_optie(ctx, 2, 640, 1, { rand: A > 0.5 ? C.groen : C.line });
    vink_(ctx, 1700, 700, 26, A, C.groen);
    ctx.font = fTekst(44, 600); const w1 = ctx.measureText('Warm water geeft meer gas,').width;
    const Vw = q.on('verwachting', 1, 0.4), Rd = q.on('reden', 1, 0.4);
    B81_laag(ctx, Vw, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0, oc.y + 14); ctx.lineTo(oc.x0 + w1 - 14, oc.y + 14); ctx.stroke(); });
    B81_laag(ctx, Rd, () => { ctx.strokeStyle = C.groen; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(oc.x0 + w1 + 6, oc.y + 14); ctx.lineTo(oc.x0 + oc.w, oc.y + 14); ctx.stroke(); });
    naamBij(ctx, 'verwachting', '', oc.x0 + (w1 - 14) / 2, 812, Vw, 'center', C.goud);
    naamBij(ctx, 'reden', '', oc.x0 + w1 + (oc.w - w1) / 2, 812, Rd, 'center', C.groen);
  },

  // ---------- H2 (opstelling: 1 cm = 17 px, s = 0,85, bakken x 105–1815; bak 30 × 20 cm, fles 14 cm) ----------
  s09(ctx, t, q) { bg(ctx, 'schema');
    const O = q.on('onafhankelijke', 1, 0.4);
    B81_opstelling(ctx, { t, temp: [q.on('tien', 1, 0.3), q.on('dertig', 1, 0.3), q.on('vijftig', 1, 0.3)], hlTemp: q.on('temperatuur', 1, 0.4) });
    B81_band(ctx, [O, 0, 0]);
  },

  s10(ctx, t, q) { bg(ctx, 'schema');
    const M = q.on('meet', 1, 0.4), G = q.on('grootte', 1, 0.4), Hg = B81_fase(t, q.at('hangt'), 99, 0.4);
    B81_opstelling(ctx, { t, hlBallon: G, hlTemp: 0.3 + 0.7 * Hg, pil: (i, fx, yb, u, r) => tag(ctx, 'meet je', fx + 44, r.ballon[1] - 6, C.koraal, M, 'left', 26) });
    B81_band(ctx, [1, M, 0]);
  },

  s11(ctx, t, q) { bg(ctx, 'schema');
    const Gl = q.on('gelijk', 1, 0.4);
    const items = [['gist', 'gist'], ['suiker', 'suiker'], ['water', 'water'], ['flessen', 'fles']].filter(([w]) => t >= q.at(w, 1)).map(([, s]) => s).join(' · ');
    const Ex = B81_fase(t, q.at('warme'), q.at('Verander'), 0.4), X = B81_fase(t, q.at('Dan'), q.at('Verander'), 0.3), Vr = q.on('Verander', 1, 0.4);
    const Ev = q.on('Evenveel', 1, 0.4);
    B81_opstelling(ctx, { t, gelijk: Ev, hlTemp: Vr, pil: (i, fx, yb, u) => tag(ctx, 'gelijk', fx - 4.25 * u - 12, yb - 1.4 * u, B81.grijs, Ev, 'right', 26) });
    B81_band(ctx, [1, 1, Gl, items]);
    // fout voorbeeld: extra schep suiker in de warmste fles (50 °C), naast de hals
    const fx = B81_flesX(2), ny = B81_YB - 6 - 14 * 17;
    B81_laag(ctx, Ex, () => { B81_lepelSuiker(ctx, fx + 70, ny - 10 - 18 * (1 - Ex), 0.9, 1); tag(ctx, 'extra suiker', fx + 30, ny - 110, C.koraal, 1, 'center', 30); });
    kruis(ctx, fx + 80, ny - 14, 40, X, C.koraal);
    B81_laag(ctx, Vr, () => metaText(ctx, 'VERANDER MAAR ÉÉN DING', 960, 340, C.teal, 'center', 32));
  },

  s12(ctx, t, q) { bg(ctx, 'schema');
    B81_opstelling(ctx, { t });
  },

  s14(ctx, t, q) { bg(ctx, 'schema'); B81_antw(ctx, 'antwoord a: drie flessen per temperatuur');
    const Hf = B81_fase(t, q.at('fles'), q.at('herhaal') + 0.4, 0.3), N = q.on('herhaal', 1, 1.0);
    B81_opstelling(ctx, { t, n: 3, n2: N, hlFles: Hf > 0.5 ? [1, 0] : null });
    B81_laag(ctx, Hf, () => metaText(ctx, 'KAN TOEVALLIG AFWIJKEN', B81_flesX(1), 350, C.goud, 'center', 28));
    const D = q.on('drie', 1, 0.4);
    for (let i = 0; i < 3; i++) chip(ctx, '× 3', B81_bakMid(i), 300, C.goud, D, 34);
  },

  s15(ctx, t, q) { bg(ctx, 'schema');
    const fT = [q.at('tien'), q.at('dertig', 1), q.at('vijftig'), q.at('hypothese'), q.at('ballon', 2)];
    const G = [0, 1, 2].map(i => ease(clamp((t - fT[i] + 0.3) / 1.6, 0, 1))); // elke bak groeit pas als hij genoemd wordt
    let focus = -1; if (t >= fT[0]) focus = 0; if (t >= fT[1]) focus = 1; if (t >= fT[2]) focus = 2; if (t >= fT[3]) focus = -1; if (t >= fT[4]) focus = 1;
    const dimBak = [0, 1, 2].map(i => focus < 0 || focus === i ? 1 : 0.35);
    const Lk = q.on('lekte', 1, 0.4), Dr = q.on('drie', 1, 0.4);
    const ank = B81_opstelling(ctx, { t, n: 3, dimBak, ballon: (i, k) => B81_BEELD[i][k] * G[i], plat: (i) => i === 2 ? G[2] : 0, lek: G[1] > 0.6 ? [1, 0] : null });
    tag(ctx, 'een uur later', 960, 170, C.goud, 1 - q.on('dertig', 1, 0.4), 'center', 32);
    tag(ctx, 'te warm', B81_bakMid(2), 300, C.koraal, B81_fase(t, q.at('warm'), q.at('hypothese'), 0.4), 'center', 34);
    // hypothese klopte maar half
    const Hy = B81_fase(t, q.at('hypothese'), q.at('ballon', 2), 0.4), Hl = q.on('half', 1, 0.4);
    B81_laag(ctx, Hy, () => { text(ctx, 'Warm water geeft meer gas', 960, 200, fTekst(46, 700), C.text, 'center'); metaText(ctx, 'HYPOTHESE', 960, 140, C.text2, 'center', 28); });
    vink_(ctx, B81_bakMid(1), 300, 30, Hy * Hl, C.groen); kruis(ctx, B81_bakMid(2), 300, 28, Hy * Hl, C.koraal);
    // de lekke ballon
    const [lx, ly] = ank.ballon[1][0];
    B81_laag(ctx, Lk, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, 40, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'lekte', '', lx, Math.min(ly - 54, 310), Lk, 'center', C.koraal); // boven de grote ballonnen, niet ertussen
    B81_laag(ctx, Dr, () => { for (const k of [1, 2]) { const [bx, by] = ank.ballon[1][k]; ctx.strokeStyle = C.groen; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 116, 0, 6.283); ctx.stroke(); } });
  },

  // ---------- Samenvatting (mini-opstelling 1 cm = 9 px) ----------
  s16(ctx, t, q) { bg(ctx, 'schema');
    text(ctx, 'Een onderzoek opzetten', 120, 170, fTitel(56), C.text, 'left');
    const R = [['onderzoeksvraag', 'onderzoeksvraag', C.text], ['hypothese', 'hypothese: verwachting + reden', C.text], ['veranderen', 'verander één ding', C.teal],
      ['meten', 'meet de uitkomst', C.koraal], ['gelijk', 'houd de rest gelijk', B81.grijs], ['herhalen', 'herhaal: drie flessen', C.goud]];
    const A = R.map(([w]) => q.on(w, 1, 0.4));
    R.forEach(([, s, col], i) => B81_laag(ctx, A[i], () => { const y = 290 + i * 96; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(140, y - 15, 10, 0, 6.283); ctx.fill(); text(ctx, s, 175, y, fTekst(48, 700), col, 'left'); }));
    B81_opstelling(ctx, { t, s: 0.45, x0: 892, gap: 30, bakCm: 33, yb: 760, // icoon: bak iets breder (33 cm), zodat de derde fles niet achter de thermometer valt
      n: 3, n2: A[5], hlTemp: A[2], hlBallon: A[3], gelijk: A[4] });
  },

  // ---------- Raadsel (panelen 1 cm = 6 px; figuranten 1,65 m = 470 px) ----------
  s17(ctx, t, q) { bg(ctx, 'schema');
    const u = 6, Wk = q.on('weken', 1, 0.5), gr = ease(clamp((t - q.at('weken')) / 2, 0, 1));
    const PA = q.on('Plant', 2, 0.4), PB = q.on('Plant', 3, 0.4), Mu = q.on('muziek', 2, 0.5);
    // paneel A: bij het raam, met muziek (rechts van de klasgenoten, zodat de wijzende klasgenoot naar A wijst)
    const ax = 640, ay = 150, pw = 520, ph = 480;
    B81_laag(ctx, 0.45 + 0.55 * PA, () => { ctx.save(); roundRect(ctx, ax, ay, pw, ph, 14); ctx.clip(); ctx.fillStyle = '#24344F'; ctx.fillRect(ax, ay, pw, ph);
      ctx.fillStyle = '#6E8CA8'; ctx.fillRect(ax + 40, ay + 40, 260, 250); ctx.strokeStyle = '#C8D0DA'; ctx.lineWidth = 8; ctx.strokeRect(ax + 40, ay + 40, 260, 250); ctx.beginPath(); ctx.moveTo(ax + 170, ay + 40); ctx.lineTo(ax + 170, ay + 290); ctx.stroke();
      ctx.fillStyle = '#1C2A42'; ctx.fillRect(ax, ay + ph - 40, pw, 40);
      B81_plant(ctx, ax + 190, ay + ph - 40, (20 + 25 * gr) * u, u, 1, t);
      B81_luidspreker(ctx, ax + 400, ay + ph - 40, u, 1, t, Mu);
      ctx.restore(); roundRect(ctx, ax, ay, pw, ph, 14); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); });
    naamBij(ctx, 'plant A', 'met muziek', ax + 10, ay - 40, PA, 'left');
    // paneel B: donkere kast, deur dicht, plant zichtbaar door een venstertje
    const bx = 1240; B81_laag(ctx, 0.45 + 0.55 * PB, () => { ctx.save(); roundRect(ctx, bx, ay, pw, ph, 14); ctx.clip(); ctx.fillStyle = '#24344F'; ctx.fillRect(bx, ay, pw, ph);
      ctx.fillStyle = '#1C2A42'; ctx.fillRect(bx, ay + ph - 40, pw, 40);
      const kx = bx + 90, ky = ay + 40, kw = 340, kh = 400; ctx.fillStyle = B81.kastD; ctx.fillRect(kx, ky, kw, kh);
      const vx = kx + 70, vy2 = ky + 110, vw = 200, vh = 250;
      ctx.save(); ctx.beginPath(); ctx.rect(vx, vy2, vw, vh); ctx.clip(); ctx.fillStyle = '#10151F'; ctx.fillRect(vx, vy2, vw, vh); B81_plant(ctx, vx + vw / 2, ky + kh - 20, (20 + 5 * gr) * u, u, 1, 0); ctx.restore();
      ctx.fillStyle = B81.kast; ctx.beginPath(); ctx.rect(kx + 10, ky + 10, kw - 20, kh - 20); ctx.rect(vx + vw, vy2, -vw, vh); ctx.fill('evenodd');
      ctx.strokeStyle = '#7A6650'; ctx.lineWidth = 6; ctx.strokeRect(vx, vy2, vw, vh); ctx.fillStyle = '#C9B896'; ctx.beginPath(); ctx.arc(kx + kw - 34, ky + kh / 2, 8, 0, 6.283); ctx.fill();
      ctx.restore(); roundRect(ctx, bx, ay, pw, ph, 14); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); });
    naamBij(ctx, 'plant B', 'zonder muziek', bx + 10, ay - 40, PB, 'left');
    tag(ctx, 'drie weken later', 1200, 676, C.goud, Wk, 'center', 30);
    // twee klasgenoten (figuranten, 1,65 m = 470 px); de voorste wijst naar plant A
    const L = q.on('leerlingen', 1, 0.3), Hp = q.on('helpt', 1, 0.4);
    persoon(ctx, 'bilal', 200, 860, 470, { pose: 'handenHeup', kijk: 1, uit: Hp > 0.5 ? 'blij' : 'neutraal', t, a: L });
    persoon(ctx, 'sam', 430, 860, 470, { pose: 'wijs', kijk: 1, uit: Hp > 0.5 ? 'praat' : 'neutraal', t, a: L });
    B81_spreek(ctx, 150, 200, 440, 110, 'Muziek helpt!', 430, 372, Hp, 42);
    // raadselkaart (blijft staan; vanaf het begin met de kernvraag)
    B81_kaart(ctx, 640, 700, 1120, 170, 1, C.goud); metaText(ctx, 'RAADSEL', 680, 748, C.goud, 'left', 30);
    const Mi = q.on('mis', 1, 0.4);
    B81_laag(ctx, 1 - Mi, () => text(ctx, 'Helpt muziek een plant?', 680, 820, fTekst(42, 700), C.text, 'left'));
    B81_laag(ctx, Mi, () => text(ctx, 'Wat is er mis met deze proef?', 680, 805, fTekst(42, 700), C.text, 'left'));
    B81_laag(ctx, q.on('eerlijk', 1, 0.4), () => text(ctx, 'Hoe zet jij hem eerlijk op?', 680, 855, fTekst(42, 700), C.text, 'left'));
  },
});
