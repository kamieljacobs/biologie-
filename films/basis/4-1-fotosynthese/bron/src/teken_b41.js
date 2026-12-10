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
