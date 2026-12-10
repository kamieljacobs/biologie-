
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
// Basis biologie 8.2 · Grafieken en tabellen lezen — eigen tekenfuncties (v1.0, 10 dec 2026).
// Gebruikt de gedeelde reekstekeningen uit engine/teken_basis.js (gistFles, grafiek, tabel); kleurtaal teal = x / wat je verandert,
// koraal = y / wat je meet, goud = focus en aflezen. Geen wijzigingen aan de gedeelde functies; alles hieronder is eigen.

const B82 = { pagina: '#22324F', paginaR: '#4A5E80', ring: '#AFC0D0', huid: '#D9A982', huidS: '#C08E68', mouw: '#F2F2EE', mouwS: '#D4D8DE', suiker: '#F2F2EE' };
const B82_TEMP = [[10, 4], [20, 12], [30, 22], [40, 16], [50, 2]];          // hoogte ballon boven de hals na 1 uur (cm), voorbeeldmetingen
const B82_TIJD = [[0, 0], [10, 6], [20, 13], [30, 19], [40, 22], [50, 22], [60, 22]]; // ballon bij 30 °C in de tijd
const B82_SOORT = [['bakkersgist', 20], ['wijngist', 14], ['biergist', 9]];  // staafdiagram (voorbeeld)
const B82_HART = [[0, 70], [0.5, 102], [1, 126], [1.5, 143], [2, 150], [3, 150], [4, 150], [4.5, 131], [5, 112], [5.5, 98], [6, 88]];

function B82_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B82_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
function B82_antw(ctx, letter, inhoud, a = 1) { const uit = typeof state !== 'undefined' && state.vragen === 'uit'; regel(ctx, uit ? inhoud : `antwoord ${letter}: ${inhoud}`, 120, 118, a, C.groen, 40, 'left', 700); }
function B82_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// Het schrift van de leerling (van dichtbij): één bladzijde ruitjespapier met ringen links. (x, y) = linksboven.
function B82_schrift(ctx, x, y, w, h, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 14); shape(ctx, B82.pagina, B82.paginaR, 2);
  ctx.save(); roundRect(ctx, x, y, w, h, 14); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,0.035)'; ctx.lineWidth = 1.5;
  for (let gx = x + 70; gx < x + w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  for (let gy = y + 30; gy < y + h; gy += 40) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  ctx.restore();
  // ringband
  for (let ry = y + 40; ry < y + h - 20; ry += 62) { ctx.strokeStyle = B82.ring; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x + 4, ry, 16, 9, 0, Math.PI * 0.5, Math.PI * 1.5, true); ctx.stroke();
    ctx.fillStyle = '#121A26'; ctx.beginPath(); ctx.arc(x + 22, ry, 6, 0, 6.283); ctx.fill(); }
  ctx.restore();
}

// Klein schrift in de hand (± 21 × 15 cm). (x, y) = grijppunt; L = breedte in px.
function B82_schriftje(ctx, x, y, L, a = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = L * 0.72;
  ctx.translate(x, y); ctx.rotate(-0.12); roundRect(ctx, -L * 0.15, -h * 0.85, L, h, 3); shape(ctx, B82.pagina, B82.paginaR, 1.5);
  ctx.strokeStyle = rgba(C.koraal, 0.9); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-L * 0.05, -h * 0.25); ctx.lineTo(L * 0.2, -h * 0.55); ctx.lineTo(L * 0.4, -h * 0.65); ctx.lineTo(L * 0.6, -h * 0.4); ctx.stroke();
  ctx.restore();
}

// Kale grafiek: assen zonder kleur, zonder getallen en zonder titels (cold open en de vraag op welke as de temperatuur komt).
// vals = [[vx, vy], ...]; o.p 0..1 = hoeveel van de lijn; o.pt 0..1 = punten; o.piek 0..1 = gouden ring om het hoogste punt.
function B82_kaal(ctx, x, y, w, h, o = {}) {
  const { a = 1, vals = [], xmin = 0, xmax = 60, ymin = 0, ymax = 25, p = 0, pt = 0, piek = 0, kleur = C.line } = o;
  const X = v => x + (v - xmin) / (xmax - xmin) * w, Y = v => y + h - (v - ymin) / (ymax - ymin) * h;
  if (a <= 0.01) return { X, Y }; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = kleur; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x, y + h); ctx.lineTo(x + w + 18, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 7, y - 6); ctx.lineTo(x, y - 18); ctx.lineTo(x + 7, y - 6); ctx.moveTo(x + w + 6, y + h - 7); ctx.lineTo(x + w + 18, y + h); ctx.lineTo(x + w + 6, y + h + 7); ctx.stroke();
  const n = vals.length;
  if (p > 0 && n > 1) { const tot = p * (n - 1); ctx.strokeStyle = C.koraal; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(X(vals[0][0]), Y(vals[0][1]));
    for (let i = 1; i < n; i++) { const f = clamp(tot - (i - 1), 0, 1); if (f <= 0) break; ctx.lineTo(X(lerp(vals[i - 1][0], vals[i][0], f)), Y(lerp(vals[i - 1][1], vals[i][1], f))); } ctx.stroke(); }
  vals.forEach(([vx, vy], i) => { const f = clamp(pt * n - i, 0, 1); if (f <= 0) return; ctx.fillStyle = C.bgSchema; ctx.strokeStyle = C.koraal; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(X(vx), Y(vy), 9 * ease(Math.min(1, f * 2)), 0, 6.283); ctx.fill(); ctx.stroke(); });
  if (piek > 0.01 && n) { let b = vals[0]; for (const v of vals) if (v[1] > b[1]) b = v; ctx.globalAlpha *= piek; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X(b[0]), Y(b[1]), 30, 0, 6.283); ctx.stroke(); }
  ctx.restore(); return { X, Y };
}

// As-titels met de eenheid apart (de eenheid kan goud oplichten). xt/yt = [naam, eenheid].
function B82_asTitels(ctx, x, y, w, h, xt, yt, o = {}) {
  const { a = 1, ax = 1, ay = 1, hlE = 0, px = 30, kx = C.teal, ky = C.koraal } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.textBaseline = 'alphabetic';
  const deel = (naam, een, kl) => { ctx.font = `700 ${px}px ${F.tekst}`; const w1 = ctx.measureText(naam + ' ').width; const w2 = een ? ctx.measureText(`(${een})`).width : 0; return [een ? w1 : ctx.measureText(naam).width, w2]; };
  if (xt && ax > 0.01) { const [w1, w2] = deel(xt[0], xt[1]); const x0 = x + w / 2 - (w1 + w2) / 2, yy = y + h + px + 56;
    ctx.save(); ctx.globalAlpha *= ax; ctx.font = `700 ${px}px ${F.tekst}`; ctx.textAlign = 'left'; ctx.fillStyle = kx; ctx.fillText(xt[0], x0, yy);
    if (xt[1]) { ctx.fillStyle = hlE > 0.5 ? C.goud : kx; ctx.fillText(`(${xt[1]})`, x0 + w1, yy); }
    if (hlE > 0.01) { ctx.globalAlpha *= hlE; ctx.strokeStyle = C.goud; ctx.lineWidth = 3; roundRect(ctx, x0 + w1 - 10, yy - px - 4, w2 + 20, px + 18, 10); ctx.stroke(); } ctx.restore(); }
  if (yt && ay > 0.01) { const [w1, w2] = deel(yt[0], yt[1]); ctx.save(); ctx.globalAlpha *= ay; ctx.translate(x - 16 - px * 2.4, y + h / 2); ctx.rotate(-Math.PI / 2);
    const x0 = -(w1 + w2) / 2; ctx.font = `700 ${px}px ${F.tekst}`; ctx.textAlign = 'left'; ctx.fillStyle = ky; ctx.fillText(yt[0], x0, 0);
    if (yt[1]) { ctx.fillStyle = hlE > 0.5 ? C.goud : ky; ctx.fillText(`(${yt[1]})`, x0 + w1, 0); }
    if (hlE > 0.01) { ctx.globalAlpha *= hlE; ctx.strokeStyle = C.goud; ctx.lineWidth = 3; roundRect(ctx, x0 + w1 - 10, -px - 4, w2 + 20, px + 18, 10); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}

// Haar hand met wijsvinger (labjasmouw), vingertop op (x, y). ang = richting van de vingertop naar de pols (rad; 0 = naar rechts).
function B82_vinger(ctx, x, y, a = 1, ang = 0.9, s = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round';
  // mouw
  ctx.fillStyle = B82.mouw; ctx.beginPath(); ctx.moveTo(150, -40); ctx.lineTo(330, -52); ctx.lineTo(330, 62); ctx.lineTo(150, 46); ctx.closePath(); ctx.fill();
  ctx.fillStyle = B82.mouwS; ctx.fillRect(146, -40, 16, 86);
  // vuist (handrug) met gekrulde vingers
  ctx.fillStyle = B82.huid; roundRect(ctx, 66, -34, 92, 76, 30); ctx.fill();
  ctx.fillStyle = B82.huidS; for (let k = 0; k < 3; k++) { roundRect(ctx, 70 + k * 2, 2 + k * 13, 44, 12, 6); ctx.fill(); }
  // duim
  ctx.fillStyle = B82.huid; ctx.save(); ctx.translate(96, -30); ctx.rotate(-0.35); roundRect(ctx, -34, -12, 56, 24, 12); ctx.fill(); ctx.restore();
  // wijsvinger
  ctx.fillStyle = B82.huid; roundRect(ctx, 0, -12, 92, 24, 12); ctx.fill();
  ctx.fillStyle = '#EAC9AE'; roundRect(ctx, 4, -8, 16, 12, 5); ctx.fill(); // nagel
  ctx.restore();
}

// Suikerklontje (± 1,5 cm). leeg = 1 → gestippelde omtrek (de suiker is op).
function B82_suiker(ctx, x, y, s = 40, a = 1, leeg = 0) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const d = s * 0.35; const vlak = (f) => { ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x + s / 2, y - s / 2); ctx.lineTo(x + s / 2, y + s / 2); ctx.lineTo(x - s / 2, y + s / 2); ctx.closePath(); f(); ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x - s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2, y - s / 2); ctx.moveTo(x + s / 2 + d, y - s / 2 - d); ctx.lineTo(x + s / 2 + d, y + s / 2 - d); ctx.lineTo(x + s / 2, y + s / 2); f(); };
  ctx.save(); ctx.globalAlpha *= 1 - leeg; vlak(() => { ctx.fillStyle = rgba(B82.suiker, 0.85); ctx.fill(); ctx.strokeStyle = '#C9D2DC'; ctx.lineWidth = 2; ctx.stroke(); }); ctx.restore();
  ctx.save(); ctx.globalAlpha *= leeg; ctx.setLineDash([7, 6]); vlak(() => { ctx.strokeStyle = C.text2; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
  ctx.restore();
}

// Labtafel (90 cm hoog) in Schema-stijl. (x0..x1) breedte, voetY = vloer, top = y van het blad.
function B82_tafel(ctx, x0, x1, top, voetY) { ctx.save(); ctx.fillStyle = '#3A4A66'; ctx.fillRect(x0, top, x1 - x0, 16); ctx.fillStyle = '#2E3C56'; ctx.fillRect(x0 + 20, top + 16, 14, voetY - top - 16); ctx.fillRect(x1 - 34, top + 16, 14, voetY - top - 16); ctx.restore(); }

// Punt op een gebroken lijn: positie bij fractie u (0..1) van de lijnlengte in schermcoördinaten.
function B82_langs(pts, u) { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u, 0, 1) * tot; for (let i = 1; i < pts.length; i++) { if (r <= L[i - 1]) { const f = L[i - 1] ? r / L[i - 1] : 0; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } r -= L[i - 1]; }
  return pts[pts.length - 1]; }

// Een stuk van de lijn opnieuw tekenen (goud, dikker) tussen vx0 en vx1.
function B82_stuk(ctx, g, vals, vx0, vx1, a = 1, kleur = C.goud, lw = 9) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a * 0.75; ctx.strokeStyle = kleur; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  let first = true; const pts = [[vx0, g.opLijn(vx0)]].concat(vals.filter(v => v[0] > vx0 && v[0] < vx1)).concat([[vx1, g.opLijn(vx1)]]);
  pts.forEach(([vx, vy]) => { if (vy == null) return; if (first) { ctx.moveTo(g.X(vx), g.Y(vy)); first = false; } else ctx.lineTo(g.X(vx), g.Y(vy)); }); ctx.stroke(); ctx.restore();
}

// Wijzende stip (vervangt de losse hand, 10 dec 2026 na beeldreview): holle gouden ring met een kleine stip in het midden.
function B82_stip(ctx, x, y, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x, y, 17, 0, 6.283); ctx.stroke();
  ctx.fillStyle = C.goud; ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill(); ctx.restore(); }

// Spreekballon met staartje naar (sx, sy). (x, y) = linksboven.
function B82_ballon(ctx, x, y, w, h, s, sx, sy, a = 1, px = 34) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#F2F2EE'; roundRect(ctx, x, y, w, h, 28); ctx.fill();
  const bx = clamp(sx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 22, y + h - 2); ctx.lineTo(sx, sy); ctx.lineTo(bx + 18, y + h - 2); ctx.closePath(); ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 700), '#121A26', 'center'); ctx.restore(); }

// Schaaltje met een suikerklontje dat kleiner wordt en verdwijnt (op = 0..1).
function B82_schaal(ctx, x, y, a = 1, op = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const k = 1 - ease(op); if (k > 0.02) B82_suiker(ctx, x, y - 22 - 6 * (1 - k), 36 * k, 1, 0);
  ctx.fillStyle = '#3A4A66'; ctx.strokeStyle = '#AFC0D0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 56, y - 14); ctx.quadraticCurveTo(x, y + 26, x + 56, y - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore(); }
// Basis biologie 8.2 · Grafieken en tabellen lezen — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema. Vast beeld: het schrift van de leerling van dichtbij (geen persoon ernaast, dus geen schaalconflict).
// Cast: de leerling (noor, practicum), de docent (visser, practicum), een klasgenoot (sam) als figurant in het raadsel; geen namen.
// Kleurtaal: teal = x-as / wat je verandert, koraal = y-as / wat je meet, goud = aflezen en focus.
// Schaal per scène staat bij de scène. Scènes met mensen (s03, s06): leerling 1,65 m = 600 px → 1 cm = 3,6 px;
// fles 14 cm = 51 px (gistFles s = 0,18), labtafel 90 cm = 327 px, schriftje 21 cm = 76 px. Wat groot getekend is, staat in een zoomcirkel.

// vaste plek van de temperatuurgrafiek in het schrift (s08–s12, s14)
const B82_S = [120, 160, 1180, 690];               // schrift x, y, w, h
const B82_G = [360, 250, 820, 400];                // plotvlak x, y, w, h
const B82_TOPT = { xmin: 0, xmax: 60, xstap: 10, ymin: 0, ymax: 25, ystap: 5, labelPx: 28 };
const B82_XT = ['TEMPERATUUR', '°C'], B82_YT = ['HOOGTE BALLON', 'cm'];
const B82_KOL = (w, px) => [{ kop: 'TEMPERATUUR', eenheid: '°C', w, kleur: C.teal }, { kop: 'HOOGTE BALLON', eenheid: 'cm', w, kleur: C.koraal }];

// temperatuurgrafiek met titels; o gaat door naar grafiek()
function B82_tempGrafiek(ctx, o = {}, tit = {}) {
  const [gx, gy, gw, gh] = B82_G;
  const g = grafiek(ctx, gx, gy, gw, gh, Object.assign({}, B82_TOPT, { verbergXTitel: true, verbergYTitel: true }, o));
  B82_asTitels(ctx, gx, gy, gw, gh, B82_XT, B82_YT, Object.assign({ px: 30 }, tit));
  return g;
}

Object.assign(SCENES, {
  // titel: schrift met een kale grafiek (zonder getallen of as-titels: verraadt vraag 1 niet) en een gistfles (s 0,8: 1 cm = 16 px)
  title(ctx, t) {
    B82_schrift(ctx, 1080, 480, 560, 370, 1);
    B82_kaal(ctx, 1170, 560, 400, 230, { vals: B82_TEMP, p: 1, pt: 1, piek: 1 });
    gistFles(ctx, 1765, 850, 0.75, { ballon: 22, t });
  },

  // ---------- Cold open ---------- (schrift van dichtbij, geen schaalreferentie)
  s01(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = [260, 110, 1400, 740]; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const gx = 480, gy = 400, gw = 1000, gh = 340, X = v => gx + v / 60 * gw;
    // vijf getallen in een rij (elk boven zijn eigen punt)
    B82_TEMP.forEach(([vx, vy], i) => B82_laag(ctx, ramp(t, 0.05 + i * 0.15, 0.3), () => text(ctx, String(vy), X(vx), 260, fTekst(76, 700), C.text, 'center')));
    vraagteken(ctx, 1560, 290, q.on('meteen', 1, 0.4) * (1 - q.on('nu?', 1, 0.3)), 110);
    const Nu = q.on('nu?', 1, 0.6), L = q.on('grafiek', 1, 1.2), Pk = q.on('patroon', 1, 0.5);
    B82_kaal(ctx, gx, gy, gw, gh, { a: Nu, vals: B82_TEMP, pt: Nu, p: L, piek: Pk });
    // stippellijntjes van elk getal naar zijn punt
    B82_laag(ctx, Nu * 0.5 * (1 - L), () => { ctx.strokeStyle = C.text2; ctx.lineWidth = 2; ctx.setLineDash([6, 8]); B82_TEMP.forEach(([vx, vy]) => { ctx.beginPath(); ctx.moveTo(X(vx), 285); ctx.lineTo(X(vx), gy + gh - vy / 25 * gh - 14); ctx.stroke(); }); });
    // haar vinger bij het lezen
  },

  // ---------- H1 De tabel ----------
  // schaal: leerling 1,65 m = 600 px (1 cm = 3,6 px); tafel 90 cm = 327 px; flessen s 0,18 (14 cm = 51 px). Zoomcirkel: flessen s 0,6.
  s03(ctx, t, q) { bg(ctx, 'schema');
    const vy = 840, top = vy - 327; B82_tafel(ctx, 400, 960, top, vy);
    const fx = i => 480 + i * 105; const klein = B82_TEMP.map(([, v], i) => gistFles(ctx, fx(i), top, 0.18, { ballon: v, bubbels: false }));
    let hand = [330, 520];
    persoon(ctx, 'noor', 230, vy, 600, { outfit: 'practicum', pose: 'vasthouden', kijk: 1, uit: 'neutraal', t, hold: (c, x, y) => { hand = [x, y]; B82_schriftje(c, x, y, 76); } });
    const Tb1 = ramp(t, q.at('tabel') - 0.3, 0.35), Tb = ramp(t, q.at('tabel') + 0.15, 0.4);
    const cx = 1360, cy = 420, r = 330;
    zoomCircle(ctx, cx, cy, r, fx(2), top - 40, 'VAN DICHTBIJ', 1 - Tb1, () => { bg(ctx, 'schema'); metaText(ctx, 'TEMPERATUUR (°C)', cx, 632, C.teal, 'center', 28);
      const G = q.at('gemeten') - 0.2, k = Math.floor((t - G) / 0.45);
      B82_TEMP.forEach(([tc, v], i) => { const x = cx + (i - 2) * 115, ank = gistFles(ctx, x, 540, 0.45, { ballon: v, bubbels: false, t });
        text(ctx, String(tc), x, 585, fTekst(32, 700), C.teal, 'center');
        if (t > G && k >= i) { const yTop = ank.hals[1] - 0.3 * 9, h = v * 9, lx = x + 50; ctx.save(); ctx.strokeStyle = i === Math.min(k, 4) ? C.goud : rgba(C.goud, 0.45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, yTop); ctx.lineTo(lx, yTop - h); ctx.moveTo(lx - 7, yTop); ctx.lineTo(lx + 7, yTop); ctx.moveTo(lx - 7, yTop - h); ctx.lineTo(lx + 7, yTop - h); ctx.stroke(); ctx.restore(); } });
    });
    zoomCircle(ctx, cx, cy, r, hand[0] + 27, hand[1] - 19, 'HAAR SCHRIFT', Tb, () => { bg(ctx, 'schema'); B82_schrift(ctx, cx - 300, cy - 260, 620, 520, 1);
      tabel(ctx, cx - 250, cy - 170, B82_KOL(250), B82_TEMP, { p: 0, px: 34, rijH: 56, kopH: 96 }); });
  },

  // schrift van dichtbij; tabel 2 × 360 px
  s04(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const tx = 300, ty = 240, rijH = 76, kopH = 110;
    const Lk = q.on('Links', 1, 0.3), Re = q.on('Rechts', 1, 0.3);
    const hlKop = t >= q.at('Rechts') ? 1 : t >= q.at('Links') ? 0 : null;
    const ank = tabel(ctx, tx, ty, B82_KOL(360), B82_TEMP, { p: ramp(t, 0.1, 2.2), px: 40, rijH, kopH, hlKop });
    if (hlKop != null) B82_laag(ctx, hlKop === 0 ? Lk : Re, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, tx + hlKop * 360 + 4, ty + 4, 352, kopH - 8, 10); ctx.stroke(); });
    // de kop: gouden rand om de kopregel
    B82_laag(ctx, B82_fase(t, q.at('kop'), q.at('Links') + 0.2, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, tx - 6, ty - 6, 732, kopH + 12, 14); ctx.stroke(); });
    // eenheid omcirkeld bij 'Celsius' en 'centimeter'
    const ring = (j, a) => B82_laag(ctx, a, () => { const [kx] = ank.kop(j); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(kx, ty + kopH * 0.82 - 11, 56, 26, 0, 0, 6.283); ctx.stroke(); });
    ring(0, q.on('Celsius', 1, 0.3) * (1 - Re)); ring(1, q.on('centimeter', 1, 0.3));
    naamBij(ctx, 'wat ze veranderde', '', tx + 180, ty + kopH + 5 * rijH + 50, Lk, 'center', C.teal);
    naamBij(ctx, 'wat ze mat', '', tx + 540, ty + kopH + 5 * rijH + 50, Re, 'center', C.koraal);
    // zonder eenheid: een kaal getal
    const Z = q.on('Zonder', 1, 0.5);
    B82_laag(ctx, Z, () => { text(ctx, '22', 1590, 470, fTitel(130), C.text, 'center'); metaText(ctx, 'MM? CM? METER?', 1590, 540, C.koraal, 'center', 30); });
    kruis(ctx, 1590, 640, 34, q.on('niets', 1, 0.3), C.koraal);
  },

  // schrift van dichtbij; rechts twee flessen op s 0,85 (1 cm = 17 px, fles 238 px), los van het schrift
  s05(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const tx = 300, ty = 240, rijH = 76, kopH = 110;
    const D = q.on('dertig', 1, 0.3), V = q.on('vijftig', 1, 0.3), hl = t >= q.at('vijftig') ? 4 : t >= q.at('dertig') ? 2 : null;
    const ank = tabel(ctx, tx, ty, B82_KOL(360), B82_TEMP, { px: 40, rijH, kopH, hl });
    // haar vinger wijst de rij aan
    const rij = hl == null ? 2 : hl, fy = ank.rij(rij)[1];
    B82_stip(ctx, tx - 34, fy, D);
    // de twee flessen erbij
    const a30 = gistFles(ctx, 1480, 720, 0.85, { ballon: 22, t, a: D });
    B82_laag(ctx, D, () => metaText(ctx, '30 °C', 1480, 772, C.teal, 'center', 30));
    B82_laag(ctx, q.on('tweeëntwintig', 1, 0.4), () => metaText(ctx, '22 cm', 1480, 810, C.koraal, 'center', 30));
    gistFles(ctx, 1720, 720, 0.85, { ballon: 2, t, a: V, bubbels: false });
    B82_laag(ctx, V, () => metaText(ctx, '50 °C', 1720, 772, C.teal, 'center', 30));
    B82_laag(ctx, q.on('twee', 2, 0.4), () => metaText(ctx, '2 cm', 1720, 810, C.koraal, 'center', 30));
  },

  // ---------- H2 Aflezen ----------
  // schaal als s03 (leerling 600 px, docent 1,70 m = 620 px); het schrift in de zoomcirkel. Tijdens de vraag: kale assen, geen kleur, geen getallen.
  s06(ctx, t, q) { bg(ctx, 'schema');
    // ± 0,5 m tussen leerling en docent (1 m = 364 px); de docent wijst met een korte gebogen arm
    const vy = 840; let hand = [380, 520];
    persoon(ctx, 'noor', 280, vy, 600, { outfit: 'practicum', pose: 'vasthouden', kijk: 1, uit: 'neutraal', t, hold: (c, x, y) => { hand = [x, y]; B82_schriftje(c, x, y, 76); } });
    persoon(ctx, 'visser', 770, vy, 620, { outfit: 'practicum', pose: 'handdruk', hand: { x: hand[0] + 150, y: hand[1] - 40 }, kijk: -1, uit: t < q.at('docent') + 0.2 ? 'praat' : 'neutraal', t });
    const cx = 1360, cy = 420, r = 330;
    zoomCircle(ctx, cx, cy, r, hand[0] + 27, hand[1] - 19, 'HAAR SCHRIFT', 1, () => { bg(ctx, 'schema'); B82_schrift(ctx, cx - 300, cy - 280, 620, 560, 1);
      B82_kaal(ctx, cx - 190, cy - 110, 420, 280, {});
      const T = q.on('temperatuur', 1, 0.4);
      tag(ctx, 'TEMPERATUUR (°C)', cx + 20, cy - 175, C.line, T, 'center', 30);
      vraagteken(ctx, cx + 230, cy - 160, T, 80); });
  },

  // schrift; assen kleuren pas bij hun woord
  s08(ctx, t, q) { bg(ctx, 'schema'); B82_antw(ctx, 'b', 'op de x-as');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const [gx, gy, gw, gh] = B82_G, Kx = q.on('verandert', 1, 0.4), Ky = q.on('meet', 1, 0.4), E = q.on('eenheid', 1, 0.4);
    const g = B82_tempGrafiek(ctx, { punten: [], kx: C.line, ky: C.line }, { ax: Kx, ay: Ky, hlE: E });
    B82_laag(ctx, Kx, () => { ctx.strokeStyle = C.teal; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(gx + gw + 18, gy + gh); ctx.stroke(); });
    B82_laag(ctx, Ky, () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(gx, gy - 18); ctx.stroke(); });
    naamBij(ctx, 'x-as', 'wat je verandert', gx + gw, gy + gh - 70, Kx, 'right', C.teal);
    naamBij(ctx, 'y-as', 'wat je meet', gx + 30, gy + 30, Ky, 'left', C.koraal);
  },

  // schrift; punten staan er, de lijn tekent mee; rechts de tabel (2 × 240 px) bij 'vijfendertig'
  s09(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const [gx, gy, gw, gh] = B82_G, L = clamp((t - q.at('verbindt')) / (q.at('lijn') + 0.6 - q.at('verbindt')), 0, 1);
    const g = B82_tempGrafiek(ctx, { punten: B82_TEMP, toonLijn: false, p: 1 });
    B82_tempGrafiek(ctx, { punten: B82_TEMP, toonPunten: false, p: ease(L), assenA: 0 }, { a: 0 });
    // vinger volgt de tekenende lijn
    const pts = B82_TEMP.map(([a, b]) => [g.X(a), g.Y(b)]), tip = B82_langs(pts, ease(L));
    B82_stip(ctx, tip[0], tip[1], q.on('verbindt', 1, 0.3) * (1 - q.on('vijfendertig', 1, 0.4)));
    // 35 °C op de x-as (geen antwoord: alleen de plek op de as)
    const V = q.on('vijfendertig', 1, 0.4);
    B82_laag(ctx, V, () => { const x = g.X(35); ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, gy + gh - 12); ctx.lineTo(x, gy + gh + 12); ctx.stroke();
      text(ctx, '35', x, gy + gh + 42, fTekst(30, 800), C.teal, 'center'); });
    tabel(ctx, 1360, 250, B82_KOL(240), B82_TEMP, { a: V, px: 32, rijH: 64, kopH: 92 });
  },

  s11(ctx, t, q) { bg(ctx, 'schema'); B82_antw(ctx, 'c', 'ongeveer negentien');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const [gx, gy, gw, gh] = B82_G;
    const hlp = 0.5 * q.on('omhoog', 1, 1.0) + 0.5 * q.on('opzij', 1, 1.0);
    const g = B82_tempGrafiek(ctx, { punten: B82_TEMP, hl: [35], hlp });
    B82_laag(ctx, ramp(t, 0, 0.3), () => { const x = g.X(35); ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, gy + gh - 12); ctx.lineTo(x, gy + gh + 12); ctx.stroke(); text(ctx, '35', x, gy + gh + 42, fTekst(30, 800), C.teal, 'center'); });
    // vinger: eerst omhoog, dan opzij
    const f1 = clamp(hlp * 2, 0, 1), f2 = clamp(hlp * 2 - 1, 0, 1), y19 = g.Y(19);
    const tip = f2 > 0 ? [lerp(g.X(35), gx, f2), y19] : [g.X(35), lerp(gy + gh, y19, f1)];
    const N = q.on('negentien', 1, 0.4);
    B82_stip(ctx, tip[0], tip[1], q.on('grafiek', 1, 0.3) * (1 - N));
    B82_laag(ctx, N, () => { ctx.fillStyle = B82.pagina; roundRect(ctx, gx + 8, y19 - 22, 52, 42, 10); ctx.fill(); ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.stroke(); text(ctx, '19', gx + 34, y19 + 11, fTekst(32, 800), C.goud, 'center'); });
    // tabel: eerst zonder rij 35, dan met een lege rij op de plek waar 35 zou staan
    const R = q.on('rij', 1, 0.5);
    tabel(ctx, 1360, 250, B82_KOL(240), B82_TEMP, { a: 1 - R, px: 32, rijH: 64, kopH: 92 });
    const rij6 = [[10, 4], [20, 12], [30, 22], [35, '± 19'], [40, 16], [50, 2]];
    const ank = tabel(ctx, 1360, 250, B82_KOL(240), rij6, { a: R, px: 32, rijH: 64, kopH: 92, leeg: [[3, 0], [3, 1]] });
    B82_laag(ctx, R, () => { const [, yy] = ank.rij(3); ctx.save(); ctx.strokeStyle = C.koraal; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); roundRect(ctx, 1368, yy - 28, 464, 56, 8); ctx.stroke(); ctx.restore();
      text(ctx, '35', 1480, yy + 11, fTekst(32, 600), C.koraal, 'center'); });
    B82_laag(ctx, N, () => { const [, yy] = ank.rij(3); text(ctx, '± 19', 1720, yy + 11, fTekst(32, 800), C.goud, 'center'); });
  },

  // ---------- H3 Wat doet de lijn? ----------
  s12(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S; B82_schrift(ctx, sx, sy, sw, sh, 1);
    const g = B82_tempGrafiek(ctx, { punten: B82_TEMP });
    const S = q.on('stijgt', 1, 0.4), Hp = q.on('hoogste', 1, 0.4), Dl = q.on('daalt', 1, 0.4);
    B82_stuk(ctx, g, B82_TEMP, 10, 30, S * (1 - 0.6 * Hp));
    B82_stuk(ctx, g, B82_TEMP, 30, 50, Dl);
    B82_laag(ctx, Hp, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(g.X(30), g.Y(22), 26, 0, 6.283); ctx.stroke(); });
    naamBij(ctx, 'stijgt', '', g.X(20) - 34, g.Y(12) - 10, S, 'right', C.goud);
    naamBij(ctx, 'hoogste punt', 'bij 30 °C', g.X(30) - 44, g.Y(22) - 4, Hp, 'right', C.goud);
    naamBij(ctx, 'daalt', '', g.X(40) - 30, g.Y(6), Dl, 'right', C.goud);
    // vinger loopt mee over de lijn
    const pts = B82_TEMP.map(([a, b]) => [g.X(a), g.Y(b)]);
    const u = t < q.at('stijgt') ? 0 : t < q.at('hoogste') ? 0.5 * ease((t - q.at('stijgt')) / Math.max(0.5, q.at('hoogste') - q.at('stijgt'))) : t < q.at('daalt') ? 0.5 : 0.5 + 0.5 * ease((t - q.at('daalt')) / 1.0);
    const tip = B82_langs(pts, u); B82_stip(ctx, tip[0], tip[1], ramp(t, 0.1, 0.4));
  },

  // links drie flessen (s 0,75: 1 cm = 15 px, fles 210 px), rechts het schrift met het staafdiagram
  s13(ctx, t, q) { bg(ctx, 'schema');
    const fx = [200, 410, 620], base = 640;
    B82_SOORT.forEach(([n, v], i) => { gistFles(ctx, fx[i], base, 0.75, { ballon: v, t }); naamBij(ctx, n, '', fx[i], base + 64, 1, 'center'); });
    const Ts = q.on('tussen', 1, 0.3); kruis(ctx, 305, 520, 22, Ts, C.koraal); kruis(ctx, 515, 520, 22, Ts, C.koraal);
    B82_schrift(ctx, 800, 160, 1000, 690, 1);
    const gx = 1010, gy = 250, gw = 720, gh = 400;
    const L = q.on('lijn', 1, 0.5), St = q.on('staven', 1, 0.9);
    grafiek(ctx, gx, gy, gw, gh, { staven: B82_SOORT, p: St, ymin: 0, ymax: 25, ystap: 5, labelPx: 28 });
    B82_asTitels(ctx, gx, gy, gw, gh, ['SOORT GIST', ''], B82_YT, { px: 30, ax: 1 });
    // fout: een lijn tussen losse groepen
    const cxs = B82_SOORT.map((_, i) => gx + gw * (i + 0.5) / 3), Y = v => gy + gh - v / 25 * gh;
    B82_laag(ctx, L * (1 - St), () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 4.5; ctx.beginPath(); B82_SOORT.forEach(([, v], i) => i ? ctx.lineTo(cxs[i], Y(v)) : ctx.moveTo(cxs[i], Y(v))); ctx.stroke();
      B82_SOORT.forEach(([, v], i) => { ctx.fillStyle = C.bgSchema; ctx.strokeStyle = C.koraal; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cxs[i], Y(v), 8, 0, 6.283); ctx.fill(); ctx.stroke(); }); });
    kruis(ctx, gx + gw / 2, gy + 120, 40, q.on('geen', 1, 0.3) * (1 - St), C.koraal);
    naamBij(ctx, 'staafdiagram', '', gx + gw - 10, gy + 10, q.on('staafdiagram', 1, 0.4), 'right', C.text);
  },

  // volgende bladzijde: de ballon bij 30 °C in de tijd; rechts de fles (s 0,9: 1 cm = 18 px, fles 252 px)
  s14(ctx, t, q) { bg(ctx, 'schema');
    const [sx, sy, sw, sh] = B82_S, Fl = ramp(t, 0.1, 0.8);
    // oude bladzijde schuift weg
    B82_laag(ctx, 1 - Fl, () => { ctx.save(); ctx.translate(-240 * Fl, 0); B82_schrift(ctx, sx, sy, sw, sh, 1); B82_tempGrafiek(ctx, { punten: B82_TEMP }); ctx.restore(); });
    const Nw = ramp(t, 0.4, 0.6);
    B82_laag(ctx, Nw, () => { ctx.save(); ctx.translate(200 * (1 - Nw), 0); B82_schrift(ctx, sx, sy, sw, sh, 1); ctx.restore(); });
    const [gx, gy, gw, gh] = B82_G;
    const t0 = q.at('minuut'), tv = q.at('veertig'), tp = tv + 0.8, t1 = Math.max(tp + 0.8, q.at('vlak') + 1.0);
    const nuMin = t < tp ? 40 * clamp((t - t0) / (tv - t0), 0, 1) : 40 + 20 * clamp((t - tp) / (t1 - tp), 0, 1), P = nuMin / 60;
    let g = null;
    B82_laag(ctx, Nw, () => { g = grafiek(ctx, gx, gy, gw, gh, Object.assign({}, B82_TOPT, { punten: B82_TIJD, p: P, verbergXTitel: true, verbergYTitel: true }));
      B82_asTitels(ctx, gx, gy, gw, gh, ['TIJD', 'min'], B82_YT, { px: 30 }); });
    if (!g) g = grafiek(ctx, gx, gy, gw, gh, Object.assign({}, B82_TOPT, { punten: B82_TIJD, a: 0 }));
    const nu = P * 60, v = g.opLijn(nu) || 0;
    // 40 minuten en het vlakke stuk
    const V40 = q.on('veertig', 1, 0.4), Vl = q.on('vlak', 1, 0.4);
    B82_laag(ctx, V40, () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(40), gy + gh + 28, 24, 0, 6.283); ctx.stroke(); });
    B82_stuk(ctx, g, B82_TIJD, 40, 60, Vl);
    naamBij(ctx, 'blijft gelijk', '', g.X(50), g.Y(22) - 30, q.on('blijft', 1, 0.4), 'center', C.goud);
    // fles met ballon die meegroeit met de lijn; minuutteller
    const ank = gistFles(ctx, 1570, 740, 0.9, { ballon: v, t, bubbels: nu < 40, a: Nw });
    B82_laag(ctx, Nw, () => { metaText(ctx, '30 °C', 1570, 794, C.teal, 'center', 30); });
    B82_laag(ctx, ramp(t, t0, 0.3), () => text(ctx, `${Math.round(nu)} min`, 1570, 190, fTekst(44, 800), C.goud, 'center'));
    B82_laag(ctx, q.on('blijft', 1, 0.4), () => metaText(ctx, '22 cm', ank.ballon[0] + 128, ank.ballon[1] + 10, C.koraal, 'left', 30));
    // suiker op
    const Sg = q.on('gas', 1, 0.4), Op = q.on('suiker', 1, 0.6);
    B82_schaal(ctx, 1770, 680, Sg, Op);
    B82_laag(ctx, Op, () => metaText(ctx, 'SUIKER OP', 1770, 740, C.text2, 'center', 28));
  },

  // ---------- Samenvatting ----------
  s15(ctx, t, q) { bg(ctx, 'schema');
    B82_schrift(ctx, 90, 150, 1150, 700, 1);
    const T = q.on('tabel', 1, 0.4), G = q.on('grafiek', 1, 0.4);
    tabel(ctx, 140, 230, B82_KOL(248), B82_TEMP, { px: 32, rijH: 58, kopH: 88, a: 0.35 + 0.65 * T });
    naamBij(ctx, 'tabel', 'precieze getallen', 388, 690, T, 'center');
    const g = grafiek(ctx, 760, 250, 440, 320, { xmin: 0, xmax: 60, xstap: 10, ymin: 0, ymax: 25, ystap: 5, labelPx: 28, punten: B82_TEMP, hl: [35], hlp: 1, verbergXTitel: true, verbergYTitel: true, a: 0.35 + 0.65 * G });
    B82_asTitels(ctx, 760, 250, 440, 320, B82_XT, B82_YT, { px: 28, a: 0.35 + 0.65 * G });
    naamBij(ctx, 'grafiek', 'het patroon', 980, 760, G, 'center');
    const X = q.on('verandert', 1, 0.4), Y = q.on('meet', 1, 0.4);
    B82_laag(ctx, X, () => { text(ctx, 'x-as', 1290, 300, fTekst(50, 800), C.teal, 'left'); text(ctx, 'wat je verandert', 1290, 352, fTekst(40, 600), C.text, 'left'); });
    B82_laag(ctx, Y, () => { text(ctx, 'y-as', 1290, 460, fTekst(50, 800), C.koraal, 'left'); text(ctx, 'wat je meet', 1290, 512, fTekst(40, 600), C.text, 'left'); });
    const ic = [['stijgen', [[0, 1], [1, 0]], 'stijgen'], ['dalen', [[0, 0], [1, 1]], 'dalen'], ['gelijk', [[0, 0.5], [1, 0.5]], 'gelijk']];
    ic.forEach(([w, pp, lab], i) => B82_laag(ctx, ramp(t, q.at(w) - 0.15, 0.3), () => { const x0 = 1290 + i * 190, y0 = 600; ctx.strokeStyle = C.goud; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + pp[0][0] * 120, y0 + pp[0][1] * 80); ctx.lineTo(x0 + pp[1][0] * 120, y0 + pp[1][1] * 80); ctx.stroke();
      text(ctx, lab, x0 + 60, y0 + 140, fTekst(36, 600), C.text, 'center'); }));
  },

  // ---------- Raadsel ---------- (blijft staan tot het einde; geen antwoord in beeld)
  // schrift van dichtbij links; klasgenoot (sam, figurant) 1,70 m = 560 px rechts, los van het schrift
  s16(ctx, t, q) { bg(ctx, 'schema');
    B82_schrift(ctx, 90, 150, 880, 700, 1);
    const gx = 320, gy = 240, gw = 590, gh = 400;
    const L = clamp((t - q.at('grafiek')) / Math.max(0.8, q.at('hardlopen') + 0.4 - q.at('grafiek')), 0, 1);
    const g = grafiek(ctx, gx, gy, gw, gh, { xmin: 0, xmax: 6, xstap: 1, ymin: 0, ymax: 200, ystap: 50, labelPx: 28, punten: B82_HART, toonPunten: false, p: L, verbergXTitel: true, verbergYTitel: true });
    B82_asTitels(ctx, gx, gy, gw, gh, ['TIJD', 'min'], ['HARTSLAG', 'slagen per minuut'], { px: 28 });
    const Vl = q.on('vlak', 1, 0.4);
    B82_stuk(ctx, g, B82_HART, 2, 4, Vl);
    B82_laag(ctx, q.on('twee', 1, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(2), gy + gh + 28, 22, 0, 6.283); ctx.stroke(); });
    B82_laag(ctx, q.on('vier', 1, 0.3), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(g.X(4), gy + gh + 28, 22, 0, 6.283); ctx.stroke(); });
    B82_laag(ctx, q.on('honderdvijftig', 1, 0.4), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(gx - 40, g.Y(150), 36, 22, 0, 0, 6.283); ctx.stroke(); });
    // klasgenoot met tekstwolk
    const K = q.on('klasgenoot', 1, 0.3);
    persoon(ctx, 'sam', 1390, 840, 560, { pose: 'wijs', kijk: -1, uit: t > q.at('zegt') && t < q.at('mis') ? 'praat' : 'neutraal', t, a: K });
    B82_ballon(ctx, 1040, 100, 520, 110, 'Toen stond haar hart stil!', 1380, 262, q.on('zegt', 1, 0.4), 34);
    // raadselkaart
    B82_laag(ctx, q.on('mis', 1, 0.5), () => { B82_kaart(ctx, 1530, 330, 360, 400, 1, C.goud); metaText(ctx, 'RAADSEL', 1560, 390, C.goud, 'left', 30); });
    B82_laag(ctx, q.on('mis', 1, 0.4), () => text(ctx, 'Wat is er mis?', 1560, 470, fTekst(40, 700), C.text, 'left'));
    B82_laag(ctx, q.on('echt', 1, 0.4), () => { text(ctx, 'Wat deed haar', 1560, 570, fTekst(40, 700), C.text, 'left'); text(ctx, 'hartslag echt?', 1560, 620, fTekst(40, 700), C.text, 'left'); });
  },
});
