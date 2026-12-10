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
