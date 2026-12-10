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
