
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
// Basis biologie 8.3 · Binas en rekenen — eigen tekeningen (10 dec 2026)
// Kleuren: goud = focus en rekenstap, teal = zuurstof (vaste moleculekleur), koraal = let op/fout, lucht/gas = lichtblauw-grijs (reekskleur).
// Gedeelde reekstekeningen uit teken_basis.js: binasBoek, tabel. Niets daarvan is hier gewijzigd.
// Echte maten: ademteug 0,5 L ≈ bol van ± 10 cm doorsnede; maatbeker 1 L ± 17 cm hoog, ± 11 cm breed; pak melk 1 L ± 20 × 7 × 7 cm; glas 250 mL ± 12 cm hoog, ± 7 cm breed.

const B83 = { gas: '#C8D6E4', gasR: '#DCE6F0', glas: '#AFC0D0', papier: '#E8E4D8', papierD: '#B8B2A4', inkt: '#2A2418', melk: '#F4F1E8', pak: '#3E7CB8' };

function B83_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B83_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
// Antwoordregel. Bij Vragen uit (state.vragen === 'uit') valt 'antwoord x:' weg en blijft alleen de inhoud; met uitWeg verdwijnt de hele regel.
function B83_antw(ctx, s, a = 1, uitWeg = false) {
  const uit = typeof state !== 'undefined' && state && state.vragen === 'uit';
  if (uit) { if (uitWeg) return; s = s.replace(/^\s*antwoord\s+[a-d]\s*:\s*/i, ''); s = s.charAt(0).toUpperCase() + s.slice(1); }
  regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
// Meta-tekst zoals metaText, maar zonder hoofdletters te forceren (eenheden blijven mL, g).
function B83_meta(ctx, s, x, y, color = C.grain, align = 'left', px = 28) { ctx.save(); ctx.font = fMeta(px); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '3px'; ctx.fillText(s, x, y); ctx.restore(); }
// Spraakwolk met een staartje naar de mond (mx, my).
function B83_spraakwolk(ctx, x, y, w, h, s, a, mx, my, px = 32) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const col = rgba('#F2F2EE', 0.95), bx = clamp(mx, x + 50, x + w - 50);
  ctx.beginPath(); ctx.moveTo(bx - 26, y + h - 6); ctx.lineTo(mx, my); ctx.lineTo(bx + 26, y + h - 6); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  roundRect(ctx, x, y, w, h, h / 2); ctx.fillStyle = col; ctx.fill();
  text(ctx, s, x + w / 2, y + h / 2 + px * 0.35, fTekst(px, 600), '#121A26', 'center'); ctx.restore(); }
function B83_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// Eén ademteug als doorzichtige zak lucht (bol met een knoopje bovenaan) met kleine gasdeeltjes.
// (x, y) = midden, r = straal in px. o.zuurstof 0..1 kleurt ± 1 op 5 deeltjes teal (zuurstof); o.n = aantal deeltjes.
function B83_zak(ctx, x, y, r, o = {}) {
  const { a = 1, t = 0, zuurstof = 0, n = 46, hl = false } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  // zak: iets peervormig, knoopje boven
  ctx.beginPath(); ctx.moveTo(x - r * 0.12, y - r * 0.98);
  ctx.bezierCurveTo(x - r * 0.75, y - r * 0.95, x - r * 1.06, y - r * 0.35, x - r * 1.0, y + r * 0.15);
  ctx.bezierCurveTo(x - r * 0.95, y + r * 0.75, x - r * 0.5, y + r * 1.02, x, y + r * 1.02);
  ctx.bezierCurveTo(x + r * 0.5, y + r * 1.02, x + r * 0.95, y + r * 0.75, x + r * 1.0, y + r * 0.15);
  ctx.bezierCurveTo(x + r * 1.06, y - r * 0.35, x + r * 0.75, y - r * 0.95, x + r * 0.12, y - r * 0.98); ctx.closePath();
  ctx.fillStyle = rgba(B83.gas, 0.13); ctx.fill(); ctx.strokeStyle = hl ? C.goud : rgba(B83.gasR, 0.9); ctx.lineWidth = Math.max(2, r * 0.018); ctx.stroke();
  // knoopje
  ctx.beginPath(); ctx.moveTo(x - r * 0.12, y - r * 0.98); ctx.lineTo(x - r * 0.08, y - r * 1.1); ctx.lineTo(x + r * 0.08, y - r * 1.1); ctx.lineTo(x + r * 0.12, y - r * 0.98); ctx.closePath();
  ctx.fillStyle = rgba(B83.gasR, 0.5); ctx.fill(); ctx.stroke();
  // glans
  ctx.strokeStyle = rgba('#FFFFFF', 0.3); ctx.lineWidth = Math.max(1.5, r * 0.02); ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.05, r * 0.62, 3.5, 4.4); ctx.stroke();
  // gasdeeltjes (rustig zwevend)
  for (let i = 0; i < n; i++) { const an = hash(i * 5 + 1) * 6.283, dd = Math.sqrt(hash(i * 5 + 2)) * r * 0.78; const w = wander(i + 400, t, r * 0.03, 0.25);
    const px = x + Math.cos(an) * dd + w.x, py = y + r * 0.08 + Math.sin(an) * dd * 0.95 + w.y;
    const ox = (i % 5 === 2) ? zuurstof : 0; // ± 1 op 5 = zuurstof
    const col = ox > 0.01 ? C.teal : B83.gasR;
    ctx.fillStyle = rgba(ox > 0.01 ? C.teal : B83.gasR, ox > 0.01 ? 0.55 + 0.4 * ox : 0.55); ctx.strokeStyle = col; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(px, py, Math.max(2.5, r * 0.035), 0, 6.283); ctx.fill(); }
  ctx.restore();
}

// Maatbeker van 1 liter (lijntekening), streepjes per 100 mL. (x, yb) = midden onderkant; h = hoogte van de 1000-streep tot de bodem in px.
// o.vul = mL water (0..1000), o.labels = [[mL, tekst], ...] die naast de streep staan; o.hl = mL-streep die goud oplicht.
function B83_maatbeker(ctx, x, yb, h, o = {}) {
  const { a = 1, vul = 0, labels = [[1000, '1000 mL'], [500, '500 mL']], hl = null, labelA = 1 } = o;
  const w = h * 0.68, Ht = h * 1.1, Y = ml => yb - ml / 1000 * h; // bovenrand iets boven de 1000-streep
  const ank = { Y, links: x - w / 2, rechts: x + w / 2, top: yb - Ht };
  if (a <= 0.01) return ank;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const x0 = x - w / 2, x1 = x + w / 2;
  if (vul > 0) { ctx.fillStyle = rgba(C.water, 0.38); ctx.fillRect(x0 + 3, Y(vul), w - 6, yb - Y(vul) - 3);
    ctx.strokeStyle = rgba('#DCE6F0', 0.8); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0 + 4, Y(vul)); ctx.lineTo(x1 - 4, Y(vul)); ctx.stroke(); }
  ctx.strokeStyle = B83.glas; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(x0, yb - Ht); ctx.lineTo(x0, yb - 8); ctx.quadraticCurveTo(x0, yb, x0 + 8, yb); ctx.lineTo(x1 - 8, yb); ctx.quadraticCurveTo(x1, yb, x1, yb - 8); ctx.lineTo(x1, yb - Ht);
  ctx.lineTo(x1 + 18, yb - Ht - 10); ctx.stroke(); // tuitje rechts
  ctx.beginPath(); ctx.moveTo(x0 - 6, yb - Ht); ctx.lineTo(x0, yb - Ht); ctx.stroke();
  for (let ml = 100; ml <= 1000; ml += 100) { const yy = Y(ml), lang = ml % 500 === 0 ? 0.42 : ml % 250 === 0 ? 0.3 : 0.18;
    ctx.strokeStyle = hl === ml ? C.goud : rgba(B83.glas, 0.85); ctx.lineWidth = hl === ml ? 4 : 2.5; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + w * lang, yy); ctx.stroke(); }
  if (hl === 250) { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, Y(250)); ctx.lineTo(x0 + w * 0.3, Y(250)); ctx.stroke(); }
  ctx.save(); ctx.globalAlpha *= labelA;
  labels.forEach(([ml, s]) => { B83_meta(ctx, s, x0 - 24, Y(ml) + 10, hl === ml ? C.goud : C.text2, 'right', 28); });
  ctx.restore();
  ctx.restore();
  return ank;
}

// Raster van honderd blokjes (10 × 10). (x, y) = linksboven, s = blokje in px, g = tussenruimte.
// o.goud = hoeveel blokjes goud (vanaf linksboven, rij voor rij), o.p 0..1 = opbouw van het raster, o.pg 0..1 = hoe ver het goud al ingekleurd is.
function B83_blokjes(ctx, x, y, s, g, o = {}) {
  const { a = 1, goud = 0, p = 1, pg = 1, tekst = null } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < 100; i++) { const f = clamp(p * 100 - i * 0.6, 0, 1); if (f <= 0) continue; const r = Math.floor(i / 10), c = i % 10;
    const bx = x + c * (s + g), by = y + r * (s + g); const isG = i < goud && clamp(pg * goud - i, 0, 1) > 0.5;
    ctx.save(); ctx.globalAlpha *= ease(f); roundRect(ctx, bx, by, s, s, Math.max(2, s * 0.14));
    shape(ctx, isG ? rgba(C.goud, 0.75) : rgba(C.fill, 0.9), isG ? C.goud : rgba(C.line, 0.55), 1.5);
    if (tekst && s >= 40) text(ctx, tekst, bx + s / 2, by + s * 0.64, fTekst(Math.round(s * 0.36), 700), isG ? '#1A2740' : C.text2, 'center');
    ctx.restore(); }
  ctx.restore();
}

// Opengeslagen registerpagina (papier). (x, y) = linksboven, w × h. rij = [[woord, nummer], ...]; o.hl = index die goud oplicht; o.nrA = zichtbaarheid van de nummerkolom; o.nrHl = nummerkolom goud.
function B83_register(ctx, x, y, w, h, rij, o = {}) {
  const { a = 1, hl = null, hlp = 1, nrA = 1, nrHl = 0, p = 1 } = o;
  if (a <= 0.01) return null; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 8); shape(ctx, B83.papier, B83.papierD, 2);
  text(ctx, 'REGISTER', x + 36, y + 62, `700 34px ${F.meta}`, '#1F4E8C', 'left');
  ctx.strokeStyle = rgba('#1F4E8C', 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 36, y + 82); ctx.lineTo(x + w - 36, y + 82); ctx.stroke();
  const rh = (h - 120) / rij.length; let ank = null;
  rij.forEach(([wd, nr], i) => { const f = clamp(p * rij.length - i, 0, 1); if (f <= 0) return; const yy = y + 120 + i * rh + rh * 0.55;
    ctx.save(); ctx.globalAlpha *= ease(f);
    if (hl === i && hlp > 0) { ctx.fillStyle = rgba(C.goud, 0.45 * hlp); ctx.fillRect(x + 20, yy - rh * 0.55, w - 40, rh * 0.8); ank = [x + 20, yy - rh * 0.15]; }
    text(ctx, wd, x + 44, yy, fTekst(34, hl === i ? 700 : 500), B83.inkt, 'left');
    // stippellijn naar het nummer
    ctx.font = fTekst(34, 500); const ww = ctx.measureText(wd).width; ctx.fillStyle = rgba(B83.inkt, 0.45);
    for (let dx = x + 54 + ww; dx < x + w - 110; dx += 14) ctx.fillRect(dx, yy - 3, 4, 4);
    ctx.save(); ctx.globalAlpha *= nrA; text(ctx, String(nr), x + w - 44, yy, fTekst(34, 700), nrHl > 0.5 ? '#A8780C' : B83.inkt, 'right'); ctx.restore();
    ctx.restore(); });
  ctx.restore();
  return ank;
}

// Voedingsetiket (gestileerd): kop 'VOEDINGSWAARDE' en 'PER 100 G'; de regels zijn grijze balkjes (geen echte getallen).
function B83_etiket(ctx, x, y, w, h, o = {}) {
  const { a = 1, hlKop = 0, kop = 'per 100 g' } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x, y, w, h, 10); shape(ctx, '#F4F1E8', B83.papierD, 2);
  text(ctx, 'VOEDINGSWAARDE', x + 30, y + 58, `700 30px ${F.meta}`, B83.inkt, 'left');
  if (hlKop > 0) { ctx.fillStyle = rgba(C.goud, 0.5 * hlKop); roundRect(ctx, x + w - 250, y + 22, 228, 50, 8); ctx.fill(); }
  text(ctx, kop, x + w - 36, y + 58, `700 30px ${F.meta}`, B83.inkt, 'right');
  ctx.strokeStyle = B83.inkt; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 24, y + 84); ctx.lineTo(x + w - 24, y + 84); ctx.stroke();
  const L = [['energie', 0.42], ['vet', 0.3], ['koolhydraten', 0.36], ['eiwitten', 0.28], ['zout', 0.2]];
  L.forEach(([s, f], i) => { const yy = y + 134 + i * 54; text(ctx, s, x + 30, yy, fTekst(30, 500), B83.inkt, 'left');
    ctx.fillStyle = rgba(B83.inkt, 0.28); roundRect(ctx, x + w - 36 - w * f * 0.6, yy - 20, w * f * 0.6, 20, 6); ctx.fill();
    if (i < L.length - 1) { ctx.strokeStyle = rgba(B83.inkt, 0.25); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 24, yy + 18); ctx.lineTo(x + w - 24, yy + 18); ctx.stroke(); } });
  ctx.restore();
}

// Pak melk van 1 liter (± 20 cm hoog, 7 × 7 cm), schuin van voren. (x, yb) = midden onderkant; u = px per cm. o.etiket = toon het etiketvlak met tekst.
function B83_melkpak(ctx, x, yb, u, o = {}) {
  const { a = 1, etiket = false, hl = 0 } = o;
  const b = 7 * u, h = 19.5 * u, d = 3.2 * u, g = 2.2 * u; // breedte, hoogte romp, diepte-schuin, gevel
  const ank = { etiket: [x, yb - h * 0.42], top: [x, yb - h - g] };
  if (a <= 0.01) return ank; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const x0 = x - b / 2, y0 = yb - h;
  // zijkant
  ctx.fillStyle = '#C9D6E2'; ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d, y0 - d * 0.5); ctx.lineTo(x0 + b + d, yb - d * 0.5); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill();
  // gevel (dakje)
  ctx.fillStyle = '#DCE5EE'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + b / 2 + d * 0.5, y0 - g - d * 0.25); ctx.lineTo(x0 + b + d, y0 - d * 0.5); ctx.lineTo(x0 + b, y0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B8C6D4'; ctx.fillRect(x0 + b / 2 + d * 0.5 - 0.15 * u, y0 - g - d * 0.25 - 0.8 * u, 0.3 * u + b * 0.04, 0.9 * u); // vouwnaad
  // voorkant
  ctx.fillStyle = '#F2F4F6'; ctx.fillRect(x0, y0, b, h);
  ctx.fillStyle = B83.pak; ctx.fillRect(x0, y0 + h * 0.08, b, h * 0.18);
  ctx.fillStyle = '#F2F4F6'; ctx.font = `800 ${Math.round(1.6 * u)}px ${F.tekst}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MELK', x, y0 + h * 0.17);
  ctx.strokeStyle = rgba('#8FA0B5', 0.8); ctx.lineWidth = Math.max(1.5, u * 0.08); ctx.strokeRect(x0, y0, b, h);
  if (etiket) { // etiketvlak op de voorkant
    const ex = x0 + b * 0.08, ey = y0 + h * 0.36, ew = b * 0.84, eh = h * 0.5;
    ctx.fillStyle = hl > 0 ? rgba(C.goud, 0.25 + 0.2 * hl) : '#FFFFFF'; ctx.fillRect(ex, ey, ew, eh); ctx.strokeStyle = B83.inkt; ctx.lineWidth = Math.max(1, u * 0.05); ctx.strokeRect(ex, ey, ew, eh);
    const px = Math.round(0.78 * u);
    ctx.fillStyle = B83.inkt; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = `700 ${px}px ${F.meta}`; ctx.fillText('per 100 mL', ex + ew * 0.07, ey + eh * 0.2);
    ctx.font = `500 ${px}px ${F.tekst}`; ctx.fillText('koolhydraten', ex + ew * 0.07, ey + eh * 0.46);
    ctx.font = `800 ${Math.round(px * 1.5)}px ${F.tekst}`; ctx.fillText('4,7 g', ex + ew * 0.07, ey + eh * 0.74);
    ank.etiketBox = [ex, ey, ew, eh];
  }
  ctx.restore(); return ank;
}

// Glas van 250 mL (± 12 cm hoog, boven ± 7 cm breed), half doorzichtig, met melk tot ± 1 cm onder de rand. (x, yb) = midden onderkant; u = px per cm.
function B83_glas(ctx, x, yb, u, o = {}) {
  const { a = 1, vul = 1 } = o;
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  const hb = 12 * u, wt = 7.4 * u / 2, wb = 5.6 * u / 2, ym = yb - 0.6 * u - (hb - 1.6 * u) * vul;
  const pad = () => { ctx.beginPath(); ctx.moveTo(x - wt, yb - hb); ctx.lineTo(x - wb, yb); ctx.lineTo(x + wb, yb); ctx.lineTo(x + wt, yb - hb); };
  // melk
  if (vul > 0) { ctx.save(); pad(); ctx.closePath(); ctx.clip(); ctx.fillStyle = B83.melk; ctx.fillRect(x - wt, ym, 2 * wt, yb - ym - 0.5 * u); ctx.restore(); }
  pad(); ctx.fillStyle = rgba(B83.glas, 0.1); ctx.fill(); ctx.strokeStyle = B83.glas; ctx.lineWidth = Math.max(2, u * 0.12); ctx.stroke();
  ctx.fillStyle = rgba(B83.glas, 0.5); ctx.fillRect(x - wb, yb - 0.5 * u, 2 * wb, 0.5 * u); // dikke bodem
  ctx.restore();
}

// Klein icoon 'som' (÷ en × in een rond kaartje) voor de cold open.
function B83_somIcoon(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - r, y - r, 2 * r, 2 * r, 18); shape(ctx, rgba(C.fill, 0.9), C.goud, 2.5);
  text(ctx, '÷', x - r * 0.38, y - r * 0.05, fTekst(Math.round(r * 0.9), 700), C.goud, 'center', 'middle');
  text(ctx, '×', x + r * 0.38, y - r * 0.05, fTekst(Math.round(r * 0.9), 700), C.goud, 'center', 'middle');
  text(ctx, '= …', x, y + r * 0.62, fTekst(Math.round(r * 0.42), 700), C.text2, 'center', 'middle');
  ctx.restore(); }

// Labtafel (zijaanzicht, 90 cm hoog). (x0..x1) breedte, vy = vloer, ty = tafelblad.
function B83_tafel(ctx, x0, x1, vy, ty, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#3A4A66'; ctx.fillRect(x0, ty, x1 - x0, 18); ctx.fillStyle = '#2E3C56'; ctx.fillRect(x0 + 20, ty + 18, 14, vy - ty - 18); ctx.fillRect(x1 - 34, ty + 18, 14, vy - ty - 18); ctx.restore(); }

// Eigen variant van binasBoek (teken_basis.js): de witte lijn onder 'TABELLENBOEK' liep in het origineel door de tekst (lijn op 0,38 h, tekst op 0,3 h + 26 s);
// hier staat de lijn 18 s onder de tekst. Verder identiek. Gemeld aan de hoofdsessie.
function B83_binasBoek(ctx, x, yb, s = 1, o = {}) {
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
  ctx.strokeStyle = rgba('#F2F2EE', 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 24 * s, y0 + h * 0.3 + 44 * s); ctx.lineTo(x0 + b - 24 * s, y0 + h * 0.3 + 44 * s); ctx.stroke();
  ctx.restore();
  return ank;
}

// Basis biologie 8.3 · Binas en rekenen — scènes per alinea (v1.0, 10 dec 2026).
// Look Schema overal (geen Macro/Micro nodig). Cast: de leerling (noor, practicum), de docent (visser, practicum), een klasgenoot (sam) als figurant; geen namen.
// De tabel 'samenstelling van lucht' en het register zijn gestileerde voorbeelden (label VOORBEELD), geen kopie van een Binas-pagina.

const B83_REG = [['ademhaling', 84], ['bloed', 83], ['eiwitten', 82], ['lucht', 12], ['spieren', 86], ['vitamines', 89], ['zuurstof', 12]];
const B83_LUCHT_KOL = [{ kop: 'GAS', w: 380 }, { kop: 'INGEADEMD', eenheid: '%', w: 340 }];
const B83_LUCHT_RIJ = [['stikstof', '78'], ['zuurstof', '21'], ['argon', '0,9'], ['koolstofdioxide', '0,04']];

Object.assign(SCENES, {
  // titelkaart: Binas en een ademteug (schaal: Binas 30 cm = 300 px, ademteug ± 10 cm = 100 px → zelfde schaal)
  title(ctx, t) { B83_binasBoek(ctx, 1380, 720, 1.0, {}); B83_zak(ctx, 1660, 640, 50, { t, n: 22 }); },

  // ---------- Cold open ----------
  // Schaal links: leerling 1,65 m = 600 px (1 cm = 3,6 px) → ademteug ± 10 cm ≈ 36 px bij de mond; de zoomcirkel toont hem 10× groter.
  s01(ctx, t, q) { bg(ctx, 'schema');
    const r = persoon(ctx, 'noor', 330, 840, 600, { outfit: 'practicum', pose: 'staan', kijk: 1, uit: t > q.at('hoeveel') ? 'denkt' : 'neutraal', t });
    const mx = r && r.hoofd ? r.hoofd.x : 330, my = r && r.hoofd ? r.hoofd.y + r.hoofd.r * 0.55 : 300; // mond
    // inademen: luchtwolkjes stromen van voren naar de mond en verdwijnen erin
    const In = ramp(t, 0.1, 0.4) * (1 - q.on('halve', 1, 0.5));
    B83_laag(ctx, In, () => { for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1, d = (1 - ph) * 170, an = -0.45 + i * 0.3;
      const px = mx + Math.cos(an) * d + 6, py = my + Math.sin(an) * d * 0.5, rr = 4 + 9 * (1 - ph);
      ctx.fillStyle = rgba(B83.gasR, 0.9 * Math.sin(ph * Math.PI)); ctx.beginPath(); ctx.arc(px, py, rr, 0, 6.283); ctx.fill(); } });
    // de ademteug van dichtbij
    const Z = q.on('halve', 1, 0.6), zx = 1010, zy = 430, zr = 300;
    B83_laag(ctx, Z, () => B83_zak(ctx, mx + 22, my, 16, { t, n: 10 }));
    zoomCircle(ctx, zx, zy, zr, mx + 22, my, 'ÉÉN ADEMTEUG · VERGROOT', Z, () => { bg(ctx, 'schema'); B83_zak(ctx, zx, zy + 10, 200, { t, zuurstof: q.on('zuurstof', 1, 0.6) }); });
    chip(ctx, '0,5 L', zx, zy + zr - 50, C.goud, q.on('liter', 1, 0.4), 40);
    // vraag + twee dingen
    const V = q.on('Maar', 1, 0.5);
    B83_laag(ctx, V, () => { B83_kaart(ctx, 1380, 150, 440, 180, 1, C.goud); text(ctx, 'Hoeveel', 1420, 228, fTitel(56), C.text, 'left'); text(ctx, 'zuurstof?', 1420, 296, fTitel(56), C.teal, 'left'); });
    const T1 = q.on('tabel', 1, 0.5), T2 = q.on('som', 1, 0.5);
    // Binas als icoon in een kaartje (zelfde maat als het SOM-kaartje; geen echte schaal naast de leerling)
    B83_laag(ctx, T1, () => { roundRect(ctx, 1426, 586, 148, 148, 18); shape(ctx, rgba(C.fill, 0.9), C.line, 2.5); B83_binasBoek(ctx, 1494, 718, 0.4, {}); metaText(ctx, 'TABEL', 1500, 820, C.text2, 'center', 28); });
    B83_somIcoon(ctx, 1720, 660, 74, T2); B83_laag(ctx, T2, () => metaText(ctx, 'SOM', 1720, 820, C.text2, 'center', 28));
  },

  // ---------- H1 Opzoeken in Binas ----------
  // Schaal: docent 1,70 m = 640 px (1 cm = 3,8 px), labtafel 90 cm = 340 px, Binas 30 cm = 113 px (s = 0,38). Zoomcirkel: hetzelfde boek 4× (s = 1,5).
  s03(ctx, t, q) { bg(ctx, 'schema');
    const vy = 840, ty = vy - 340, bx = 1180;
    B83_tafel(ctx, 1000, 1420, vy, ty);
    const zet = ramp(t, 0, 0.8); // boek zakt op tafel
    B83_binasBoek(ctx, bx, ty - 30 * (1 - zet), 0.38, {});
    persoon(ctx, 'visser', 1650, vy, 640, { outfit: 'practicum', pose: 'wijs', kijk: -1, uit: t < q.at('Dat') ? 'praat' : 'neutraal', t });
    const zx = 520, zy = 420, zr = 330;
    zoomCircle(ctx, zx, zy, zr, bx, ty - 57, 'VAN DICHTBIJ', q.on('Binas', 1, 0.5), () => { bg(ctx, 'schema'); B83_binasBoek(ctx, zx - 30, zy + 230, 1.5, {}); });
    // vier vakken als labels rond het boek (biologie eerst, ons vak)
    const V = [['biologie', 'bio', C.groen, zx - 300, 180], ['natuurkunde', 'natuurkunde', C.teal, zx + 220, 300], ['scheikunde', 'scheikunde', C.oker, zx + 220, 420], ['wiskunde', 'wiskunde', C.koraal, zx + 220, 540]];
    // de vier vakken boven de tafel, buiten de zoomcirkel en de lijnen ervan
    V.forEach(([s, w, col], i) => chip(ctx, s, 1180, 140 + i * 70, col, q.on(w, 1, 0.4), 30));
  },

  s04(ctx, t, q) { bg(ctx, 'schema');
    // links het boek (s = 1,4 → 42 cm hoog in beeld: VERGROOT); achterin licht op
    const Ach = q.on('Achterin', 1, 0.4), Rg = q.on('register', 1, 0.6);
    const bA = 1 - 0.65 * Rg;
    B83_binasBoek(ctx, 330, 760, 1.35, { hl: Ach > 0.5 ? 'register' : null, a: bA });
    // niet vanaf het begin: de eerste bladzijden (voorkant van de snede) lichten koraal op en worden doorgestreept
    { const s = 1.35, b = 210 * s, hB = 300 * s, d = 26 * s, x0 = 330 - b / 2, y0 = 760 - hB, yb = 760, f = 0.3;
      B83_laag(ctx, ramp(t, 0, 0.3) * (1 - Ach) * bA, () => { ctx.fillStyle = rgba(C.koraal, 0.7); ctx.beginPath(); ctx.moveTo(x0 + b, y0); ctx.lineTo(x0 + b + d * f, y0 + d * 0.6 * f); ctx.lineTo(x0 + b + d * f, yb + d * 0.6 * f - 4); ctx.lineTo(x0 + b, yb); ctx.closePath(); ctx.fill(); });
      kruis(ctx, x0 + b + 6, (y0 + yb) / 2, 34, q.on('niet', 1, 0.3) * (1 - Ach), C.koraal); }
    B83_laag(ctx, Ach * (1 - Rg), () => metaText(ctx, 'ACHTERIN', 330 + 150, 330, C.goud, 'left', 30));
    // registerpagina
    const P = Rg, Nr = q.on('nummer', 1, 0.5), Lu = q.on('dat', 1, 0.5);
    B83_laag(ctx, P, () => metaText(ctx, 'VOORBEELD', 1300, 128, C.text2, 'right', 26));
    B83_register(ctx, 640, 150, 660, 640, B83_REG, { a: P, p: ramp(t, q.at('register'), 1.4), nrA: 1, nrHl: Nr, hl: 3, hlp: Lu });
    // a tot z
    B83_laag(ctx, q.on('tot', 1, 0.4) * (1 - Nr), () => { text(ctx, 'a', 600, 300, fTekst(48, 700), C.goud, 'center'); pijl(ctx, 600, 330, 600, 720, C.goud, 1, 3); text(ctx, 'z', 600, 770, fTekst(48, 700), C.goud, 'center'); });
    // geen bladzijde, maar een tabelnummer
    const Bz = q.on('bladzijde', 1, 0.4);
    B83_laag(ctx, Bz, () => { text(ctx, 'blz. 12', 1500, 330, fTekst(52, 700), C.koraal, 'left'); });
    B83_laag(ctx, q.on('bladzijde', 1, 0.3), () => { ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1490, 314); ctx.lineTo(1500 + 180 * ramp(t, q.at('bladzijde') + 0.2, 0.4), 314); ctx.stroke(); });
    B83_laag(ctx, Nr, () => { text(ctx, 'tabel 12', 1500, 470, fTekst(52, 700), C.goud, 'left'); vink_(ctx, 1760, 450, 22, 1, C.groen); });
    // bladeren naar de tabel: miniatuur van de tabelpagina
    const Bl = q.on('blader', 1, 0.6);
    B83_laag(ctx, Bl, () => { roundRect(ctx, 1460, 540, 320, 250, 8); shape(ctx, B83.papier, B83.papierD, 2);
      text(ctx, '12', 1490, 590, `700 34px ${F.meta}`, '#A8780C', 'left'); ctx.fillStyle = rgba(B83.inkt, 0.3); for (let i = 0; i < 5; i++) { ctx.fillRect(1490, 620 + i * 32, 260 - (i % 2) * 70, 10); } });
  },

  s05(ctx, t, q) { bg(ctx, 'schema');
    // opengeslagen tabel (gestileerd voorbeeld)
    const kx = 560, ky = 250;
    metaText(ctx, 'TABEL 12 · SAMENSTELLING VAN LUCHT', kx, ky - 40, C.text2, 'left', 28);
    metaText(ctx, 'VOORBEELD', kx + 720, ky - 80, C.text2, 'right', 24);
    const kop = q.on('kop', 1, 0.4), een = q.on('eenheid', 1, 0.4), pr = q.on('procent', 1, 0.4), z = q.on('eenentwintig', 1, 0.4);
    const an = tabel(ctx, kx, ky, B83_LUCHT_KOL, B83_LUCHT_RIJ, { a: 1, hlKop: een > 0.5 ? 1 : null, hl: z > 0.5 ? 1 : null, px: 38, rijH: 70, kopH: 104 });
    // eerst de kop: gouden rand om de kopregel
    B83_laag(ctx, kop * (1 - een), () => { ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, kx - 6, ky - 6, an.breed + 12, 116, 14); ctx.stroke(); });
    const kp = an.kop(1);
    B83_laag(ctx, een, () => naamBij(ctx, 'eenheid', '', kp[0] + 190, kp[1] + 40, 1, 'left', C.goud));
    B83_laag(ctx, pr, () => text(ctx, '% = procent', kp[0] + 190, kp[1] + 120, fTekst(44, 700), C.text, 'left'));
    // de ingeademde lucht, links: ademteug met zuurstof
    B83_zak(ctx, 270, 520, 150, { t, zuurstof: z, a: 1 });
    B83_laag(ctx, z, () => { text(ctx, '21 %', 270, 770, fTekst(64, 800), C.goud, 'center'); metaText(ctx, 'ZUURSTOF', 270, 816, C.teal, 'center', 28); });
  },

  // ---------- H2 Rekenen ----------
  // Tijdens de vraag alleen de ademteug met '0,5 L' (geen maatbeker, geen uitkomst).
  s06(ctx, t, q) { bg(ctx, 'schema');
    B83_zak(ctx, 960, 470, 230, { t });
    chip(ctx, '0,5 L', 960, 790, C.goud, 1, 44);
    B83_laag(ctx, q.on('milliliter', 1, 0.4), () => metaText(ctx, 'LITER  →  MILLILITER', 960, 160, C.text2, 'center', 32));
  },

  // Schaal: maatbeker 1 L (1000-streep op 17 cm) = 520 px, alleen schema.
  s08(ctx, t, q) { bg(ctx, 'schema'); B83_antw(ctx, 'antwoord a: 500 mL');
    const bx = 470, by = 840, bh = 520;
    const L1 = q.on('duizend', 1, 0.6), Half = q.on('halve', 1, 0.8), Kw = q.on('Tweehonderdvijftig', 1, 0.8);
    const vul = Kw > 0 ? lerp(500, 250, Kw) : Half > 0 ? lerp(1000, 500, Half) : 1000 * L1;
    const hl = Kw > 0.5 ? 250 : Half > 0.5 ? 500 : L1 > 0.5 ? 1000 : null;
    const lab = Kw > 0.5 ? [[1000, '1000 mL'], [500, '500 mL'], [250, '250 mL']] : [[1000, '1000 mL'], [500, '500 mL']];
    B83_maatbeker(ctx, bx, by, bh, { vul, hl, labels: lab, labelA: ramp(t, 0, 0.3) });
    B83_laag(ctx, q.on('liter', 1, 0.4), () => metaText(ctx, '1 LITER', bx, by - bh * 1.1 - 26, C.text2, 'center', 28));
    B83_laag(ctx, Half * (1 - 0.65 * Kw), () => naamBij(ctx, 'een halve liter', '', bx + 205, by - bh * 0.5 + 12, 1, 'left', Kw > 0.5 ? C.text : C.goud));
    B83_laag(ctx, Kw, () => naamBij(ctx, 'een kwart liter', '', bx + 205, by - bh * 0.25 + 12, 1, 'left', C.goud));
    // regels rechts
    const R = (y, s1, s2, a, col) => B83_laag(ctx, a, () => { text(ctx, s1, 1000, y, fTekst(56, 700), C.text, 'left'); text(ctx, s2, 1440, y, fTekst(56, 700), col, 'left'); });
    const G = q.on('groot', 1, 0.4), Gm = q.on('milligram', 1, 0.4), Tr = q.on('deel', 1, 0.4);
    R(300, 'L  →  mL', '× 1000', G, C.goud);
    R(420, 'g  →  mg', '× 1000', Gm, C.goud);
    R(560, 'mL  →  L', '÷ 1000', Tr, C.goud);
    B83_laag(ctx, G, () => metaText(ctx, 'GROOT → KLEIN', 1000, 240, C.text2, 'left', 26));
    B83_laag(ctx, Tr, () => metaText(ctx, 'KLEIN → GROOT', 1000, 500, C.text2, 'left', 26));
    B83_laag(ctx, Kw, () => { text(ctx, '250 mL = 0,25 L', 1000, 720, fTekst(56, 700), C.goud, 'left'); });
  },

  // Eerst honderd blokjes (21 goud) bij 'per honderd'; bij de vraag alleen de ademteug met '500 mL' en '21 %' (geen vraagteken, geen uitkomst).
  s09(ctx, t, q) { bg(ctx, 'schema');
    const Ph = q.on('honderd', 1, 0.6), E = q.on('eenentwintig', 2, 0.4), Vr = q.on('Hoeveel', 1, 0.5);
    B83_laag(ctx, ramp(t, 0, 0.3) * (1 - Ph) , () => text(ctx, '%', 960, 520, fTitel(260), C.goud, 'center'));
    B83_laag(ctx, Ph * (1 - Vr), () => { B83_blokjes(ctx, 560, 160, 54, 8, { goud: 21, p: ramp(t, q.at('honderd'), 1.2), pg: E });
      text(ctx, '100', 1240, 330, fTekst(72, 800), C.text, 'left'); metaText(ctx, 'BLOKJES', 1240, 380, C.text2, 'left', 28);
      B83_laag(ctx, E, () => { text(ctx, '21', 1240, 540, fTekst(72, 800), C.goud, 'left'); metaText(ctx, 'VAN ELKE 100', 1240, 590, C.goud, 'left', 28); }); });
    B83_laag(ctx, Vr, () => { B83_zak(ctx, 760, 470, 230, { t });
      chip(ctx, '500 mL', 760, 790, C.goud, 1, 44);
      text(ctx, '21 %', 1300, 500, fTekst(120, 800), C.teal, 'center'); metaText(ctx, 'ZUURSTOF', 1300, 570, C.teal, 'center', 30); });
  },

  // Antwoord: de ademteug als 100 blokjes van 5 mL; 21 blokjes goud; rekenstappen rechts.
  s11(ctx, t, q) { bg(ctx, 'schema'); B83_antw(ctx, 'antwoord b: 105 mL', 1, true);
    const D = q.on('Deel', 1, 0.5), Hm = q.on('milliliter', 1, 0.5), V5 = q.on('vijf.', 1, 0.4), K = q.on('keer', 1, 0.5), Hv = q.on('honderdvijf', 1, 0.5);
    B83_meta(ctx, 'ADEMTEUG 500 mL IN 100 BLOKJES', 120, 236, C.text2, 'left', 28);
    B83_blokjes(ctx, 120, 270, 50, 6, { goud: 21, p: 1, pg: K });
    // één blokje (rechtsonder) uitvergroot met '5 mL'
    B83_laag(ctx, V5, () => { const bx = 120 + 9 * 56, by = 270 + 9 * 56; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; roundRect(ctx, bx - 3, by - 3, 56, 56, 8); ctx.stroke();
      roundRect(ctx, bx + 50 - 150, by + 50 - 150, 150, 150, 16); shape(ctx, rgba(C.fill, 0.97), C.goud, 4); text(ctx, '5 mL', bx + 50 - 75, by + 50 - 60, fTekst(48, 800), C.goud, 'center'); });
    const X = 820;
    B83_laag(ctx, D, () => text(ctx, '500 ÷ 100', X, 360, fTekst(64, 700), C.text, 'left'));
    B83_laag(ctx, V5, () => { text(ctx, '= 5 mL', X + 330, 360, fTekst(64, 700), C.goud, 'left'); metaText(ctx, 'PER BLOKJE', X + 340, 410, C.text2, 'left', 26); });
    B83_laag(ctx, K, () => text(ctx, '5 × 21', X, 520, fTekst(64, 700), C.text, 'left'));
    B83_laag(ctx, Hv, () => text(ctx, '= 105 mL', X + 330, 520, fTekst(64, 700), C.goud, 'left'));
    B83_laag(ctx, Hm, () => { B83_kaart(ctx, X - 20, 600, 760, 170, 1, C.goud); text(ctx, '105 mL', X + 20, 712, fTitel(96), C.goud, 'left'); metaText(ctx, 'ZUURSTOF', X + 420, 700, C.teal, 'left', 34); });
  },

  s12(ctx, t, q) { bg(ctx, 'schema');
    const Gn = q.on('geen', 1, 0.4), Dl = q.on('deel', 1, 0.5);
    text(ctx, '21 %', 320, 330, fTekst(96, 800), C.teal, 'center');
    B83_laag(ctx, Gn, () => { text(ctx, '≠', 560, 330, fTekst(96, 800), C.koraal, 'center'); text(ctx, '21 mL', 800, 330, fTekst(96, 800), C.koraal, 'center'); });
    kruis(ctx, 800, 300, 70, Gn, C.koraal);
    // welk deel: 21 van de 100 blokjes, los van het geheel
    B83_blokjes(ctx, 1160, 160, 46, 6, { goud: 21, p: ramp(t, 0, 0.6), pg: 1 });
    B83_laag(ctx, Dl, () => haak(ctx, 1160, 1674, 700, 'een deel van het geheel', C.groen, 1));
    B83_laag(ctx, Dl, () => { text(ctx, 'van 500 mL:', 160, 560, fTekst(48, 600), C.text2, 'left'); text(ctx, '105 mL', 480, 560, fTekst(48, 800), C.goud, 'left'); });
  },

  s13(ctx, t, q) { bg(ctx, 'schema');
    const Et = ramp(t, 0, 0.4), Hk = q.on('gram', 1, 0.4), Ok = q.on('Ook', 1, 0.5);
    metaText(ctx, 'ETIKET · VOORBEELD', 200, 190, C.text2, 'left', 26);
    B83_etiket(ctx, 200, 220, 640, 400, { a: Et, hlKop: Hk });
    B83_laag(ctx, Hk, () => text(ctx, 'per 100 g', 1000, 420, fTekst(72, 700), C.goud, 'left'));
    B83_laag(ctx, Ok, () => { pijl(ctx, 1330, 398, 1440, 398, C.text2, 1, 5, 20); text(ctx, 'ook per honderd', 1470, 420, fTekst(56, 700), C.text, 'left'); });
  },

  // ---------- Samenvatting ----------
  s14(ctx, t, q) { bg(ctx, 'schema');
    const A = [ramp(t, 0, 0.4), q.on('Kijk', 1, 0.4), q.on('En', 2, 0.4)], ys = [250, 480, 710];
    ys.forEach((y, i) => text(ctx, String(i + 1), 150, y + 20, fTitel(64), A[i] > 0.5 ? C.goud : rgba(C.text2, 0.5), 'center'));
    B83_binasBoek(ctx, 330, ys[0] + 90, 0.55, { hl: 'register', a: 0.35 + 0.65 * A[0] });
    B83_laag(ctx, 0.35 + 0.65 * A[1], () => tabel(ctx, 230, ys[1] - 70, [{ kop: 'ZUURSTOF', eenheid: '%', w: 200 }], [], { px: 30, kopH: 100 }));
    B83_laag(ctx, 0.35 + 0.65 * A[2], () => B83_blokjes(ctx, 260, ys[2] - 70, 12, 3, { goud: 21 }));
    B83_laag(ctx, A[0], () => text(ctx, 'register  →  tabelnummer', 560, ys[0] + 20, fTekst(60, 700), C.text, 'left'));
    B83_laag(ctx, A[1], () => text(ctx, 'kijk naar de eenheid in de kop', 560, ys[1] + 20, fTekst(60, 700), C.text, 'left'));
    B83_laag(ctx, A[2], () => text(ctx, 'procent: ÷ 100, × het procent', 560, ys[2] + 20, fTekst(60, 700), C.goud, 'left'));
  },

  // ---------- Raadsel ----------
  // Schaal links: klasgenoot 1,70 m = 560 px (1 cm = 3,3 px); tafel 90 cm; pak 20 cm = 66 px; glas 12 cm = 40 px. Zoomcirkel: zelfde pak en glas 4× (1 cm = 13 px).
  s15(ctx, t, q) { bg(ctx, 'schema');
    const vy = 840, u = 3.3, ty = vy - 90 * u;
    const Pk = q.on('melk', 1, 0.4), Gl = q.on('glas', 1, 0.4), K = q.on('klasgenoot', 1, 0.3);
    B83_tafel(ctx, 300, 700, vy, ty, 1);
    B83_melkpak(ctx, 430, ty, u, {});
    B83_glas(ctx, 560, ty, u, { a: Gl });
    const ps = persoon(ctx, 'sam', 190, vy, 560, { pose: 'wijs', kijk: 1, uit: t > q.at('zegt') ? 'praat' : 'blij', t, a: K });
    // van dichtbij
    const zx = 1010, zy = 470, zr = 240, U = 13;
    zoomCircle(ctx, zx, zy, zr, 470, ty - 40, 'VAN DICHTBIJ', Pk, () => { bg(ctx, 'schema');
      B83_melkpak(ctx, zx - 70, zy + 190, U, { etiket: true, hl: q.on('honderd', 1, 0.4) * (1 - Gl) });
      B83_laag(ctx, Gl, () => { B83_glas(ctx, zx + 128, zy + 190, U); }); });
    B83_laag(ctx, Gl, () => chip(ctx, '250 mL', zx + 128, zy + 10, C.teal, 1, 32));
    // het etiket leesbaar (op het pak zelf is het op echte maat te klein)
    B83_laag(ctx, q.on('honderd', 1, 0.4), () => { B83_kaart(ctx, 800, 66, 420, 150, 1, C.goud); B83_meta(ctx, 'PER 100 mL', 830, 116, C.goud, 'left', 28);
      text(ctx, 'koolhydraten', 830, 184, fTekst(40, 600), C.text, 'left'); text(ctx, '4,7 g', 1190, 184, fTekst(44, 800), C.oker, 'right'); });
    const mond = ps && ps.hoofd ? [ps.hoofd.x + 10, ps.hoofd.y + ps.hoofd.r * 0.55] : [200, 330];
    B83_spraakwolk(ctx, 60, 70, 560, 96, 'Dan zit er 4,7 gram in mijn glas!', q.on('zegt', 1, 0.4), mond[0] + 30, mond[1] - 30, 32);
    // raadselkaart (blijft staan tot het einde)
    const R = q.on('mis', 1, 0.5);
    B83_laag(ctx, R, () => { B83_kaart(ctx, 1380, 250, 470, 440, 1, C.goud); metaText(ctx, 'RAADSEL', 1420, 310, C.goud, 'left', 30); });
    const RG = [['Wat is er mis?', null, 'mis', 390], ['Hoeveel gram zit', 'er echt in het glas?', 'echt', 490]];
    RG.forEach(([a1, a2, w, y]) => B83_laag(ctx, q.on(w, 1, 0.4), () => { text(ctx, a1, 1420, y, fTekst(40, 700), C.text, 'left'); if (a2) text(ctx, a2, 1420, y + 50, fTekst(40, 700), C.text, 'left'); }));
  },
});
