// Basis biologie 7.2 · Voedselketens, -webben en kringlopen — eigen tekeningen (v1.0, 11 dec 2026).
// Gebruikt de gedeelde reekstekeningen van blok 7 (teken_basis.js: poel, kikker, reiger, waterkever, muggenlarve, alg, blad,
// schimmeldraden, bacterien, voedselPijl, voedselWeb, kringloopSchema, zonIcoon). Hier alleen wat de bibliotheek niet heeft:
// kikkervisje, stekelbaars (vis), waterpissebed, netje met bladeren, witte bak, glazen bol, spreekballon, warmtegolfjes,
// mineralen/CO2-deeltjes en een webknoop die ook die eigen dieren kan tonen. Geen tekst in de tekenfuncties (behalve de ballon en kaartjes).
// Echte maten: kikkervisje ± 3 cm (kop-romp 1 cm), stekelbaars ± 5 cm, waterpissebed ± 1 cm, eikenblad ± 10 cm, netje ± 20 × 20 cm.

const B72 = { kvBruin: '#4A3C2E', kvStaart: '#7A6650', vis: '#7E8E78', visD: '#5E6E5A', visBuik: '#C9CBB8', pissebed: '#7A7466', pissebedD: '#5A5448',
  net: '#C9C4B4', bak: '#ECEEF0', bakR: '#B8C0C8', glas: '#9FC3D6', mineraal: B7.mineraal, co2: B7.co2 };

// kikkervisje, zijaanzicht naar rechts; s = px per cm (totaal ± 3 cm); o.t laat de staart golven
function b72_kikkervisje(ctx, x, y, s, o = {}) {
  const { a = 1, t = 0, kijk = 1, hoek = 0 } = o; if (a <= 0.01) return { kop: [x, y] };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek); ctx.scale(kijk, 1);
  // staart (2 cm) met vin, golvend
  const P = [], N = 14; for (let i = 0; i <= N; i++) { const u = i / N, xx = -0.35 * s - u * 2.0 * s, yy = Math.sin(t * 9 - u * 4) * u * 0.18 * s; P.push([xx, yy, u]); }
  ctx.beginPath(); P.forEach(([xx, yy, u], i) => { const w = (0.32 - 0.28 * u) * s; i ? ctx.lineTo(xx, yy - w) : ctx.moveTo(xx, yy - w); });
  for (let i = P.length - 1; i >= 0; i--) { const [xx, yy, u] = P[i]; const w = (0.32 - 0.28 * u) * s; ctx.lineTo(xx, yy + w); }
  ctx.closePath(); ctx.fillStyle = B72.kvStaart; ctx.fill();
  ctx.beginPath(); P.forEach(([xx, yy], i) => i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy)); ctx.strokeStyle = B72.kvBruin; ctx.lineWidth = Math.max(1.5, 0.12 * s); ctx.lineCap = 'round'; ctx.stroke();
  // lijf (kop-romp ± 1 cm)
  ctx.beginPath(); ctx.ellipse(0, 0, 0.55 * s, 0.4 * s, 0, 0, 6.283); ctx.fillStyle = B72.kvBruin; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.05 * s, 0.14 * s, 0.38 * s, 0.18 * s, 0, 0, 6.283); ctx.fillStyle = _b7l(B72.kvBruin, 0.18); ctx.fill();
  ctx.beginPath(); ctx.arc(0.3 * s, -0.12 * s, 0.09 * s, 0, 6.283); ctx.fillStyle = '#B8902E'; ctx.fill();
  ctx.beginPath(); ctx.arc(0.31 * s, -0.12 * s, 0.045 * s, 0, 6.283); ctx.fillStyle = '#14100C'; ctx.fill();
  ctx.restore(); return { kop: [x + 0.5 * s * kijk, y], lijf: [x, y], staart: [x - 1.8 * s * kijk, y] };
}

// driedoornige stekelbaars, zijaanzicht naar rechts; s = px per cm (± 5 cm)
function b72_vis(ctx, x, y, s, o = {}) {
  const { a = 1, t = 0, kijk = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  const w = Math.sin(t * 6) * 0.12 * s;
  ctx.beginPath(); ctx.moveTo(-2.1 * s, w); ctx.lineTo(-2.8 * s, -0.45 * s + w); ctx.lineTo(-2.8 * s, 0.45 * s + w); ctx.closePath(); ctx.fillStyle = B72.visD; ctx.fill();
  _b7vul(ctx, [[2.4 * s, 0], [1.6 * s, -0.55 * s], [0, -0.75 * s], [-1.6 * s, -0.35 * s], [-2.2 * s, w], [-1.6 * s, 0.38 * s], [0, 0.7 * s], [1.6 * s, 0.5 * s]], B72.vis);
  _b7vul(ctx, [[1.9 * s, 0.25 * s], [0.4 * s, 0.6 * s], [-1.4 * s, 0.32 * s], [0.2 * s, 0.25 * s]], B72.visBuik);
  ctx.strokeStyle = B72.visD; ctx.lineWidth = Math.max(1.5, 0.08 * s); ctx.lineCap = 'round';
  [[0.5, -0.72], [-0.1, -0.68], [-0.7, -0.55]].forEach(([u, v]) => { ctx.beginPath(); ctx.moveTo(u * s, v * s); ctx.lineTo((u - 0.15) * s, (v - 0.4) * s); ctx.stroke(); });
  ctx.beginPath(); ctx.arc(1.75 * s, -0.12 * s, 0.17 * s, 0, 6.283); ctx.fillStyle = '#D8C27A'; ctx.fill(); ctx.beginPath(); ctx.arc(1.78 * s, -0.12 * s, 0.09 * s, 0, 6.283); ctx.fillStyle = '#14100C'; ctx.fill();
  ctx.restore();
}

// waterpissebed (± 1 cm), van boven; kop naar rechts; o.hoek
function b72_pissebed(ctx, x, y, s, o = {}) {
  const { a = 1, t = 0, hoek = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(hoek);
  ctx.strokeStyle = B72.pissebedD; ctx.lineWidth = Math.max(1.2, 0.04 * s); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const u = -0.32 + i * 0.1, wv = Math.sin(t * 8 + i) * 0.03 * s; [-1, 1].forEach(z => { ctx.beginPath(); ctx.moveTo(u * s, z * 0.2 * s); ctx.lineTo((u + 0.05) * s + wv, z * 0.38 * s); ctx.stroke(); }); }
  [-1, 1].forEach(z => { ctx.beginPath(); ctx.moveTo(0.45 * s, z * 0.06 * s); ctx.quadraticCurveTo(0.75 * s, z * 0.12 * s, 0.95 * s, z * 0.3 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.45 * s, z * 0.08 * s); ctx.lineTo(-0.62 * s, z * 0.16 * s); ctx.stroke(); });
  ctx.beginPath(); ctx.ellipse(0, 0, 0.48 * s, 0.22 * s, 0, 0, 6.283); ctx.fillStyle = B72.pissebed; ctx.fill();
  ctx.strokeStyle = B72.pissebedD; ctx.lineWidth = Math.max(1, 0.025 * s); for (let i = 1; i < 7; i++) { const u = -0.42 + i * 0.12; ctx.beginPath(); ctx.moveTo(u * s, -0.2 * s); ctx.lineTo(u * s, 0.2 * s); ctx.stroke(); }
  ctx.restore();
}

// netje met grote mazen (± 20 × 20 cm) aan een touw; bladeren: lijst {vergaan, hoek} of getal n; s = px per cm
function b72_netje(ctx, x, y, s, o = {}) {
  const { a = 1, bladeren = [], t = 0 } = o; if (a <= 0.01) return { top: [x, y - 11 * s] }; ctx.save(); ctx.globalAlpha *= a;
  const w = 20 * s, h = 22 * s, x0 = x - w / 2, y0 = y - h / 2;
  // bladeren in het netje (achter de mazen)
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 0.04 * h, w * 0.5, h * 0.48, 0, 0, 6.283); ctx.clip();
  bladeren.forEach((b, i) => blad(ctx, x + b.dx * s, y + b.dy * s, s * 0.95, { vergaan: b.vergaan, hoek: b.hoek }));
  ctx.restore();
  // mazen
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 0.04 * h, w * 0.5, h * 0.48, 0, 0, 6.283); ctx.clip();
  ctx.strokeStyle = rgba(B72.net, 0.9); ctx.lineWidth = Math.max(1.5, 0.12 * s);
  for (let k = -12; k <= 12; k++) { ctx.beginPath(); ctx.moveTo(x0 + k * 2.4 * s, y0 - 2 * s); ctx.lineTo(x0 + k * 2.4 * s + h, y0 + h + 2 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0 + w - k * 2.4 * s, y0 - 2 * s); ctx.lineTo(x0 + w - k * 2.4 * s - h, y0 + h + 2 * s); ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(x, y + 0.04 * h, w * 0.5, h * 0.48, 0, 0, 6.283); ctx.strokeStyle = B72.net; ctx.lineWidth = Math.max(2, 0.18 * s); ctx.stroke();
  // ring en touw
  ctx.beginPath(); ctx.moveTo(x - w * 0.2, y0 + 0.02 * h); ctx.quadraticCurveTo(x, y0 - 3 * s, x + w * 0.2, y0 + 0.02 * h); ctx.strokeStyle = '#B8A07A'; ctx.lineWidth = Math.max(2, 0.2 * s); ctx.stroke();
  ctx.restore(); return { top: [x, y0 - 2 * s], midden: [x, y] };
}

// tien bladeren in het netje (herfst) en de resten in de lente; vaste plekken in cm t.o.v. het midden van het netje
const B72_BLADEREN = [[-4, -5, -0.5], [3, -6, 0.6], [-6, 0, 0.2], [1, -1, -0.9], [5, 1, 1.2], [-3, 5, 2.4], [3, 6, -1.6], [-1, -8, 1.8], [6, -3, -0.2], [-5, 7, 0.9]]
  .map(([dx, dy, hoek]) => ({ dx, dy, hoek }));
function b72_bladerenNet(lente) { // lente 0..1: 0 = tien verse herfstbladeren, 1 = drie rafelige resten (alleen nerven)
  return B72_BLADEREN.map((b, i) => i < 3 ? { ...b, vergaan: lerp(0.05, 0.9, lente) } : (lente > 0.5 ? null : { ...b, vergaan: lerp(0.05, 0.6, lente * 2) })).filter(Boolean);
}

// witte bak (± 40 × 30 cm), schuin van voren; s = px per cm; o.inhoud(ctx, x, y, w, h) tekent wat erin ligt
function b72_bak(ctx, x, y, s, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const w = 40 * s, d = 14 * s, h = 9 * s;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - d); ctx.lineTo(x + w / 2, y - d); ctx.lineTo(x + w / 2 - 2 * s, y + h); ctx.lineTo(x - w / 2 + 2 * s, y + h); ctx.closePath(); ctx.fillStyle = '#C8D0D8'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - d, w / 2, d * 0.9, 0, 0, 6.283); ctx.fillStyle = B72.bak; ctx.fill(); ctx.strokeStyle = B72.bakR; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y - d, w / 2 - 8, d * 0.9 - 6, 0, 0, 6.283); ctx.fillStyle = '#D9E4EA'; ctx.fill(); ctx.clip();
  if (o.inhoud) o.inhoud(ctx, x, y - d, w, d); ctx.restore(); ctx.restore();
}

// dichte glazen bol op een vensterbank; r in px; half gevuld met helder water, zonder leven
function b72_bol(ctx, x, y, r, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#5A4A3A'; roundRect(ctx, x - r * 1.9, y + r * 0.92, r * 3.8, r * 0.22, 8); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.clip(); ctx.fillStyle = '#22314C'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.fillStyle = '#2E5F8C'; ctx.fillRect(x - r, y + r * 0.05, 2 * r, r); ctx.strokeStyle = '#6E9CC8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.05); ctx.lineTo(x + r, y + r * 0.05); ctx.stroke();
  ctx.fillStyle = '#4A3C2E'; ctx.fillRect(x - r, y + r * 0.78, 2 * r, r); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = B72.glas; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(x - r * 0.12, y - r * 0.1, r * 0.78, 3.6, 4.3); ctx.strokeStyle = 'rgba(230,240,248,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  // dop: dicht
  ctx.fillStyle = '#8FA0B5'; roundRect(ctx, x - r * 0.22, y - r - r * 0.12, r * 0.44, r * 0.16, 6); ctx.fill();
  ctx.restore();
}

// spreekballon met staartje naar (px, py)
function b72_ballon(ctx, s, x, y, px, py, a = 1, w = 560) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTekst(34, 600);
  const regels = []; let r = ''; s.split(' ').forEach(wd => { const tt = r ? r + ' ' + wd : wd; if (ctx.measureText(tt).width > w - 60 && r) { regels.push(r); r = wd; } else r = tt; }); regels.push(r);
  const hh = regels.length * 46 + 36; roundRect(ctx, x, y, w, hh, 22); ctx.fillStyle = '#F2F2EE'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + hh - 2); ctx.lineTo(px, py); ctx.lineTo(x + w * 0.34, y + hh - 2); ctx.closePath(); ctx.fill();
  regels.forEach((rg, i) => text(ctx, rg, x + 30, y + 54 + i * 46, fTekst(34, 600), '#1A2740', 'left'));
  ctx.restore();
}

// warmte: drie koraal golflijntjes die van (x, y) wegdrijven in richting ang; u 0..1 = hoe ver
function b72_warmte(ctx, x, y, ang, u, a = 1) {
  if (a <= 0.01 || u <= 0) return; ctx.save(); ctx.globalAlpha *= a * (u < 0.85 ? 1 : (1 - u) / 0.15); ctx.strokeStyle = C.koraal; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const d = 20 + u * 90, c = Math.cos(ang), si = Math.sin(ang);
  for (let k = -1; k <= 1; k++) { const bx = x + c * d - si * k * 22, by = y + si * d + c * k * 22; ctx.beginPath();
    for (let j = 0; j <= 12; j++) { const v = j / 12 * 60, wv = Math.sin(j / 12 * 6.283 * 1.5) * 9; const px = bx + c * v - si * wv, py = by + si * v + c * wv; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}

// mineraal = klein licht ruitje; CO2 = drie grijze stipjes op een rij (zoals in kringloopSchema)
function b72_mineraal(ctx, x, y, r = 10, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.8, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.8, y); ctx.closePath(); ctx.fillStyle = B72.mineraal; ctx.fill(); ctx.strokeStyle = _b7l(B72.mineraal, 0.35); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); }
function b72_co2(ctx, x, y, r = 7, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; [-1, 0, 1].forEach(k => { ctx.beginPath(); ctx.arc(x + k * r * 1.5, y, k ? r * 0.8 : r, 0, 6.283); ctx.fillStyle = k ? _b7l(B72.co2, 0.2) : B72.co2; ctx.fill(); }); ctx.restore(); }

// webknoop in de stijl van voedselWeb (rond plaatje, rol-rand); soort ook 'kikkervisje' en 'vis'
function b72_knoop(ctx, x, y, r, soort, rol, o = {}) {
  const { a = 1, t = 0, groei = 1, licht = false } = o; if (a <= 0.01) return { midden: [x, y], r };
  if (soort === 'kikkervisje' || soort === 'vis' || soort === 'pissebed') {
    ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = B7.plaat; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, 6.283); ctx.clip();
    if (soort === 'kikkervisje') b72_kikkervisje(ctx, x + r * 0.42, y, r * 0.5, { t }); else if (soort === 'vis') b72_vis(ctx, x + r * 0.05, y, r * 0.3, { t }); else b72_pissebed(ctx, x, y, r * 1.1, { t });
    ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = B7.rol[rol] || C.line; ctx.lineWidth = Math.max(3, r * 0.06); ctx.stroke(); ctx.restore();
  } else voedselWeb(ctx, [{ id: 'k', soort, rol, x, y, r }], [], { a, t });
  if (licht && a > 0.01) { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r + 10, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  return { midden: [x, y], r };
}
// algenknoop met meer of minder algen: n cellen (groei)
function b72_algKnoop(ctx, x, y, r, n, o = {}) {
  const { a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = B7.plaat; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, 6.283); ctx.clip();
  const P = [[0, 0], [-0.42, -0.3], [0.4, 0.32], [0.38, -0.36], [-0.4, 0.36], [0, -0.55], [0, 0.56], [-0.62, 0.02], [0.62, 0.0]];
  for (let i = 0; i < Math.min(P.length, Math.ceil(n)); i++) { const u = clamp(n - i, 0, 1); if (u > 0) alg(ctx, x + P[i][0] * r, y + P[i][1] * r, r * (i ? 0.16 : 0.24) * ease(u), { soort: i ? 'bol' : 'zweep', t, hoek: i * 0.7 }); }
  ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.strokeStyle = B7.rol.producent; ctx.lineWidth = Math.max(3, r * 0.06); ctx.stroke(); ctx.restore();
}

// puzzelkaart bovenaan (zoals 6.3)
function b72_puzzel(ctx, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTitel(58); const w = ctx.measureText(s).width + 90;
  roundRect(ctx, 960 - w / 2, 70, w, 110, 16); shape(ctx, rgba('#0D1420', 0.92), C.goud, 2.5); text(ctx, s, 960, 146, fTitel(58), C.text, 'center'); ctx.restore(); }
// antwoordlabel: bij Vragen uit alleen de inhoud
function b72_uit() { try { return typeof state !== 'undefined' && state.vragen === 'uit'; } catch (e) { return false; } }
function b72_antw(ctx, s, a = 1) { if (b72_uit()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 120, 140, a, C.groen, 40, 'left', 700); }
// kaartje met een kort woord (focusregel bovenin)
function b72_kop(ctx, s, a = 1, col = C.text) { if (a <= 0.01) return; regel(ctx, s, 960, 150, a, col, 44, 'center', 700); }
// witte bak (in de hand van de docent) met de bladresten uit het netje; 1 cm = 3,2 px
function b72_bakVol(ctx, x, y) { b72_bak(ctx, x, y, 3.6, { inhoud: (c, bx, by) => b72_bladerenNet(1).forEach((b, i) => blad(c, bx - 40 + i * 40, by + 4, 3.6, { vergaan: b.vergaan, hoek: b.hoek })) }); }
// maat in beeld (text, geen metaText: eenheden niet in hoofdletters)
function b72_maat(ctx, s, x, y) { text(ctx, s, x, y, fTekst(28, 600), C.grain, 'center'); }
function b72_schaal(ctx) { text(ctx, 'schematisch · niet op schaal', W - 40, 860, fTekst(26, 600), C.text2, 'right'); }
// begrip op termgrootte, goud
function b72_term(ctx, s, x, y, a = 1) { if (a <= 0.01) return; regel(ctx, s, x, y, a, C.goud, 60, 'center', 800); }
