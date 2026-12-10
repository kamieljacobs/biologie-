// Basis biologie 1.2 Van molecuul tot biosfeer — eigen tekeningen (voorvoegsel b12_), 10 dec 2026.
// Ladder van organisatieniveaus, watermolecuul, hartspiercel, hartspierweefsel/hartwand, hart, bloedsomloop op het lichaam,
// park (bomen, vijver, eenden, vissen, eekhoorn), hond, stadsstraat, telefoon met kaart, aarde.

const B12_LADDER = ['MOLECUUL', 'ORGANEL', 'CEL', 'WEEFSEL', 'ORGAAN', 'ORGAANSTELSEL', 'ORGANISME', 'POPULATIE', 'LEVENSGEMEENSCHAP', 'ECOSYSTEEM', 'BIOSFEER'];
function b12_mix(h1, h2, u) { const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16); const m = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * clamp(u, 0, 1));
  return '#' + [16, 8, 0].map(s => m(s).toString(16).padStart(2, '0')).join(''); }
function b12_ladderKleur(i) { return b12_mix(C.teal, C.oker, i / (B12_LADDER.length - 1)); }

// ladder rechts in beeld: n treden zichtbaar (mag fractioneel: de laatste fadet in), actief = index van de gouden trede
function b12_ladder(ctx, n, actief, a = 1, o = {}) { if (a <= 0.01) return; const { x = 1545, w = 345, yb = 842, step = 67, hT = 54, px = 21, paneel = true } = o;
  ctx.save(); ctx.globalAlpha *= a; if (paneel) { ctx.fillStyle = C.bgSchema; ctx.fillRect(x - 40, 0, W - x + 40, H); ctx.fillStyle = rgba(C.line, 0.25); ctx.fillRect(x - 40, 0, 2, 880); }
  ctx.strokeStyle = rgba(C.line, 0.45); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 10, yb + 8); ctx.lineTo(x - 10, yb - step * (B12_LADDER.length - 1) - hT); ctx.moveTo(x + w + 10, yb + 8); ctx.lineTo(x + w + 10, yb - step * (B12_LADDER.length - 1) - hT); ctx.stroke();
  for (let i = 0; i < B12_LADDER.length; i++) { const v = clamp(n - i, 0, 1); if (v <= 0.01) continue; const y = yb - step * i - hT, col = b12_ladderKleur(i), act = i === actief;
    ctx.save(); ctx.globalAlpha *= v; roundRect(ctx, x, y, w, hT, 10); shape(ctx, act ? rgba(C.goud, 0.28) : rgba(col, 0.2), act ? C.goud : col, act ? 3.5 : 1.6);
    ctx.font = fMeta(px); ctx.letterSpacing = '2px'; ctx.fillStyle = act ? C.text : lighten(col, 0.35); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(B12_LADDER[i], x + w / 2, y + hT / 2 + 1); ctx.letterSpacing = '0px'; ctx.restore(); }
  ctx.restore(); }

// watermolecuul: zuurstof (koraal) met twee waterstofatomen (licht), hoek ± 105°
function b12_water(ctx, x, y, s, rot = 0, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  for (const d of [-1, 1]) { const an = Math.PI / 2 + d * 0.92; circ(ctx, Math.cos(an) * s * 1.05, Math.sin(an) * s * 1.05, s * 0.62, '#E8ECF2'); }
  circ(ctx, 0, 0, s, '#D8604A'); ctx.beginPath(); ctx.arc(-s * 0.3, -s * 0.3, s * 0.35, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill(); ctx.restore(); }

// hartspiercel: langwerpig, vertakte uiteinden, dwarsstrepen, kern in het midden, organellen (kleine ovaaltjes) binnen het membraan
function b12_celPad(ctx, L, Hh) { const l = L / 2, h = Hh / 2; ctx.beginPath(); ctx.moveTo(-l * 0.78, -h); ctx.lineTo(l * 0.72, -h); ctx.lineTo(l, -h * 1.55); ctx.lineTo(l * 1.04, -h * 0.55); ctx.lineTo(l * 0.9, 0); ctx.lineTo(l * 1.04, h * 0.6);
  ctx.lineTo(l * 0.95, h * 1.05); ctx.lineTo(l * 0.7, h); ctx.lineTo(-l * 0.72, h); ctx.lineTo(-l, h * 1.5); ctx.lineTo(-l * 1.03, h * 0.5); ctx.lineTo(-l * 0.92, 0); ctx.lineTo(-l * 1.02, -h * 0.6); ctx.lineTo(-l * 0.95, -h * 1.1); ctx.closePath(); }
function b12_hartspiercel(ctx, x, y, L, Hh, o = {}) { const { a = 1, rot = 0, org = 0, goud = 0, kern = 1, strepen = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  b12_celPad(ctx, L, Hh); ctx.fillStyle = '#B8574A'; ctx.fill(); ctx.save(); ctx.clip();
  if (strepen) { ctx.strokeStyle = 'rgba(70,20,20,0.35)'; ctx.lineWidth = Math.max(1, L * 0.008); for (let i = -20; i <= 20; i++) { const xx = i * L * 0.028; ctx.beginPath(); ctx.moveTo(xx, -Hh); ctx.lineTo(xx, Hh); ctx.stroke(); } }
  ctx.strokeStyle = 'rgba(255,210,190,0.22)'; ctx.lineWidth = Math.max(1, Hh * 0.05); for (const k of [-0.25, 0.25]) { ctx.beginPath(); ctx.moveTo(-L, Hh * k); ctx.lineTo(L, Hh * k); ctx.stroke(); }
  if (org > 0) { for (let i = 0; i < 16; i++) { const px = (hash(i * 7) - 0.5) * L * 0.78, py = (hash(i * 3 + 1) - 0.5) * Hh * 0.62; if (Math.abs(px) < L * 0.1 && Math.abs(py) < Hh * 0.3) continue;
      ctx.save(); ctx.globalAlpha *= org; ctx.beginPath(); ctx.ellipse(px, py, Math.max(3, L * 0.034), Math.max(2, Hh * 0.15), 0, 0, 6.283); ctx.fillStyle = '#F6C9A8'; ctx.fill(); ctx.strokeStyle = '#3A1414'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); } }
  ctx.restore();
  if (kern) { ctx.beginPath(); ctx.ellipse(0, 0, L * 0.075, Hh * 0.26, 0, 0, 6.283); shape(ctx, C.kern, C.kernR, 1.5); }
  b12_celPad(ctx, L, Hh); ctx.strokeStyle = goud > 0 ? b12_mix('#E7A090', C.goud, goud) : '#E7A090'; ctx.lineWidth = goud > 0 ? 3 + 2 * goud : 2; ctx.stroke();
  ctx.restore(); }
// organel-posities (voor ringen in beeld), in dezelfde coördinaten als b12_hartspiercel
function b12_orgPos(x, y, L, Hh) { const r = []; for (let i = 0; i < 16; i++) { const px = (hash(i * 7) - 0.5) * L * 0.78, py = (hash(i * 3 + 1) - 0.5) * Hh * 0.62; if (Math.abs(px) < L * 0.1 && Math.abs(py) < Hh * 0.3) continue; r.push([x + px, y + py]); } return r; }

// hartspierweefsel: rijen hartspiercellen, verspringend, stil (geen samentrekken)
function b12_weefsel(ctx, x, y, w, h, o = {}) { const { L = 240, Hh = 46, a = 1, goud = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#5A2A2A'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  const rows = Math.ceil(h / (Hh * 1.12)) + 2; for (let r = 0; r < rows; r++) { const yy = y - h / 2 + (r - 0.5) * Hh * 1.12, off = (r % 2) * L * 0.5 + hash(r) * 30;
    for (let xx = x - w / 2 - L + off; xx < x + w / 2 + L; xx += L * 1.06) b12_hartspiercel(ctx, xx, yy, L, Hh, { rot: (hash(r * 9 + xx) - 0.5) * 0.04, goud }); }
  ctx.restore(); }
// dun vlies: één laag platte cellen (lichte tint)
function b12_vlies(ctx, x, y, w, dik, a = 1, goud = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#E9D9C4'; ctx.fillRect(x - w / 2, y - dik / 2, w, dik);
  ctx.strokeStyle = '#B9A58C'; ctx.lineWidth = 1.5; for (let xx = x - w / 2; xx < x + w / 2; xx += dik * 3.2) { ctx.beginPath(); ctx.moveTo(xx, y - dik / 2); ctx.lineTo(xx, y + dik / 2); ctx.stroke(); circ(ctx, xx + dik * 1.6, y, dik * 0.22, C.kern); }
  if (goud > 0) { ctx.strokeStyle = rgba(C.goud, goud); ctx.lineWidth = 4; ctx.strokeRect(x - w / 2, y - dik / 2, w, dik); } ctx.restore(); }

// hart (vooraanzicht, vereenvoudigd): kamers, aorta-boog, longslagader, holle aders
function b12_hart(ctx, x, y, s, o = {}) { const { a = 1, puls = 0, goud = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const k = 1 - puls; ctx.scale(s * k, s * k);
  // anatomisch vooraanzicht (vereenvoudigd): punt (apex) naar links-onder van het lichaam = rechtsonder voor de kijker; ± 12 cm bij de mens
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#4F7FB8'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(-52, -48); ctx.lineTo(-56, -150); ctx.stroke();                                  // bovenste holle ader
  ctx.strokeStyle = '#C9453A'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-8, -52); ctx.bezierCurveTo(-14, -125, 30, -150, 62, -128); ctx.bezierCurveTo(80, -116, 82, -96, 80, -78); ctx.stroke(); // aortaboog
  ctx.lineWidth = 9; for (const [x0, y0, x1, y1] of [[4, -128, 0, -168], [24, -138, 24, -176], [44, -138, 52, -172]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); } // drie aftakkingen
  ctx.strokeStyle = '#6E96C8'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(18, -46); ctx.bezierCurveTo(26, -84, 44, -96, 78, -100); ctx.stroke();          // longslagader (voor de aorta langs)
  // hartspier: rechterboezem links, kamers, punt rechtsonder
  ctx.beginPath(); ctx.moveTo(-58, -54); ctx.bezierCurveTo(-96, -44, -104, 10, -80, 46); ctx.bezierCurveTo(-56, 82, 10, 110, 66, 128);
  ctx.bezierCurveTo(92, 118, 104, 70, 98, 22); ctx.bezierCurveTo(94, -20, 80, -52, 50, -62); ctx.bezierCurveTo(24, -70, 0, -60, -14, -58); ctx.bezierCurveTo(-30, -64, -46, -62, -58, -54); ctx.closePath();
  const g = ctx.createRadialGradient(-10, -10, 10, 10, 20, 140); g.addColorStop(0, '#D06A5A'); g.addColorStop(1, '#9E3F36'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = goud > 0 ? rgba(C.goud, goud) : '#E7A090'; ctx.lineWidth = goud > 0 ? 5 : 2; ctx.stroke();
  // rechterboezem (oortje) iets donkerder links boven
  ctx.beginPath(); ctx.ellipse(-70, -20, 26, 36, 0.3, 0, 6.283); ctx.fillStyle = 'rgba(120,40,40,0.35)'; ctx.fill();
  // linkeroortje rechts boven
  ctx.beginPath(); ctx.ellipse(78, -44, 18, 11, -0.4, 0, 6.283); ctx.fillStyle = '#B44A40'; ctx.fill();
  // tussenkamergroeve met kransvaten en vet
  ctx.strokeStyle = 'rgba(235,200,120,0.6)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(10, -50); ctx.bezierCurveTo(20, 10, 44, 70, 62, 120); ctx.stroke();
  ctx.strokeStyle = '#C9453A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10, -50); ctx.bezierCurveTo(20, 10, 44, 70, 62, 120); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -40); ctx.bezierCurveTo(-70, 10, -54, 50, -20, 80); ctx.stroke();
  ctx.restore(); }

// verrekijker in de hand (voor persoon(…, {hold}))
function b12_verrekijker(ctx, x, y, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.25); for (const d of [-1, 1]) { roundRect(ctx, -10 + d * 13, -26, 20, 44, 6); shape(ctx, '#2A2620', null); circ(ctx, d * 13, -26, 9, '#5A6478'); } ctx.fillStyle = '#3A342C'; ctx.fillRect(-6, -10, 12, 10); ctx.restore(); }

// ---------- park ----------
function b12_boom(ctx, x, y, h, a = 1, kleur = '#3E7A4E') { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#6B4A32'; ctx.fillRect(x - h * 0.05, y - h * 0.45, h * 0.1, h * 0.45);
  for (const [dx, dy, r] of [[0, -0.62, 0.3], [-0.2, -0.5, 0.22], [0.2, -0.52, 0.22], [0, -0.82, 0.22]]) circ(ctx, x + dx * h, y + dy * h, r * h, kleur);
  for (const [dx, dy, r] of [[-0.08, -0.72, 0.12], [0.12, -0.6, 0.1]]) circ(ctx, x + dx * h, y + dy * h, r * h, lighten(kleur, 0.12)); ctx.restore(); }
function b12_eend(ctx, x, y, s, a = 1, kijk = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * kijk, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 16, 0, 0, 6.283); ctx.fillStyle = '#8A6A4A'; ctx.fill(); ctx.beginPath(); ctx.ellipse(-6, -3, 18, 8, -0.1, 0, 6.283); ctx.fillStyle = '#6A503A'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(24, -6); ctx.lineTo(30, -24); ctx.lineWidth = 9; ctx.strokeStyle = '#2E6B4E'; ctx.stroke(); circ(ctx, 32, -28, 11, '#2E6B4E'); ctx.fillStyle = '#E0B64A'; ctx.beginPath(); ctx.moveTo(40, -30); ctx.lineTo(54, -26); ctx.lineTo(40, -23); ctx.fill(); circ(ctx, 35, -31, 2.2, '#121A26'); ctx.restore(); }
function b12_vis(ctx, x, y, s, a = 1, kijk = 1, kleur = '#C9A35C') { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * kijk, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 10, 0, 0, 6.283); ctx.fillStyle = kleur; ctx.fill(); ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-38, -10); ctx.lineTo(-38, 10); ctx.closePath(); ctx.fill(); circ(ctx, 15, -2, 2, '#121A26'); ctx.restore(); }
function b12_eekhoorn(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); const c = '#B5683A';
  ctx.beginPath(); ctx.moveTo(-10, 0); ctx.bezierCurveTo(-50, -10, -60, -70, -26, -78); ctx.bezierCurveTo(-10, -80, -14, -50, -26, -44); ctx.bezierCurveTo(-34, -30, -20, -10, -2, -6); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); // staart
  ctx.beginPath(); ctx.ellipse(6, -18, 16, 20, 0.2, 0, 6.283); ctx.fill(); circ(ctx, 16, -40, 11, c); ctx.beginPath(); ctx.moveTo(12, -50); ctx.lineTo(14, -60); ctx.lineTo(20, -49); ctx.fill(); circ(ctx, 20, -42, 2, '#121A26');
  ctx.fillStyle = '#E8C9A0'; ctx.beginPath(); ctx.ellipse(10, -14, 7, 11, 0.2, 0, 6.283); ctx.fill(); ctx.restore(); }
function b12_hond(ctx, x, y, s, a = 1, kijk = 1, kleur = '#B08A5C', t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * kijk, s);
  ctx.strokeStyle = kleur; ctx.lineCap = 'round'; ctx.lineWidth = 11; for (const lx of [-30, -18, 20, 32]) { ctx.beginPath(); ctx.moveTo(lx, -34); ctx.lineTo(lx + 2, 0); ctx.stroke(); }
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-40, -50); ctx.quadraticCurveTo(-58, -70 + Math.sin(t * 8) * 6, -54, -82); ctx.stroke();
  roundRect(ctx, -46, -66, 90, 36, 18); ctx.fillStyle = kleur; ctx.fill(); ctx.beginPath(); ctx.ellipse(48, -74, 20, 17, 0, 0, 6.283); ctx.fill();
  ctx.beginPath(); ctx.ellipse(64, -68, 13, 9, 0, 0, 6.283); ctx.fill(); circ(ctx, 75, -70, 4, '#2A2020'); ctx.fillStyle = _b12donker(kleur); ctx.beginPath(); ctx.ellipse(40, -80, 7, 15, 0.4, 0, 6.283); ctx.fill(); circ(ctx, 54, -78, 2.6, '#121A26');
  ctx.restore(); }
function _b12donker(hex) { return b12_mix(hex, '#000000', 0.35); }

// macro-park: lucht, gras, vijver (met water vóór de dieren), bomen, bankje. Geeft de vijver terug.
function b12_park(ctx, t, o = {}) { const { zon: Z = 0, br = 1500 } = o; ctx.fillStyle = C.bgMacroSky; ctx.fillRect(0, 0, W, H);
  const gl = ctx.createLinearGradient(0, 0, 0, 560); gl.addColorStop(0, '#24395C'); gl.addColorStop(1, '#3A5478'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, 560);
  if (Z > 0) zon(ctx, 1260, 150, 46, Z, t);
  ctx.fillStyle = '#2F4A3A'; ctx.beginPath(); ctx.moveTo(0, 560); ctx.bezierCurveTo(400, 520, 900, 540, br, 530); ctx.lineTo(br, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.bgMacroFront; ctx.fillRect(0, 700, br, H - 700);
  return { vx: 760, vy: 700, vrx: 380, vry: 92 }; }
function b12_vijver(ctx, v, a = 1, goud = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(v.vx, v.vy, v.vrx, v.vry, 0, 0, 6.283); ctx.fillStyle = '#2E5F9A'; ctx.fill(); ctx.strokeStyle = goud > 0 ? rgba(C.goud, goud) : '#5A86B8'; ctx.lineWidth = goud > 0 ? 5 : 3; ctx.stroke(); ctx.restore(); }
function b12_vijverVoor(ctx, v, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(v.vx, v.vy, v.vrx, v.vry, 0, 0, 6.283); ctx.clip(); ctx.fillStyle = 'rgba(46,95,154,0.55)'; ctx.fillRect(v.vx - v.vrx, v.vy - 20, v.vrx * 2, v.vry * 2); ctx.restore(); }
function b12_bank(ctx, x, y, s = 1) { ctx.save(); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(x - 90 * s, y - 52 * s, 180 * s, 12 * s); ctx.fillRect(x - 90 * s, y - 88 * s, 180 * s, 10 * s); ctx.fillStyle = '#3A3A3A'; ctx.fillRect(x - 80 * s, y - 52 * s, 8 * s, 52 * s); ctx.fillRect(x + 72 * s, y - 52 * s, 8 * s, 52 * s); ctx.restore(); }

// ---------- stad ----------
function b12_huisje(ctx, x, y, w, h, kleur) { ctx.fillStyle = kleur; ctx.fillRect(x, y - h, w, h); ctx.fillStyle = _b12donker(kleur); ctx.beginPath(); ctx.moveTo(x - 6, y - h); ctx.lineTo(x + w / 2, y - h - w * 0.45); ctx.lineTo(x + w + 6, y - h); ctx.fill();
  ctx.fillStyle = 'rgba(240,210,120,0.55)'; for (let i = 0; i < 2; i++) for (let j = 0; j < Math.floor(h / 70); j++) ctx.fillRect(x + w * 0.18 + i * w * 0.42, y - h + 22 + j * 70, w * 0.22, 30); }
function b12_straat(ctx) { bg(ctx, 'schema'); const kl = ['#3A4A6A', '#4A3E5A', '#3E5A5A', '#5A4A3E', '#41506E', '#4E5E48'];
  for (let i = 0; i < 8; i++) b12_huisje(ctx, 20 + i * 185, 600, 160, 240 + hash(i) * 140, kl[i % kl.length]);
  ctx.fillStyle = '#2A3446'; ctx.fillRect(0, 600, 1500, 280); ctx.fillStyle = '#3A4458'; ctx.fillRect(0, 600, 1500, 18); }

// ---------- telefoon met kaart ----------
function b12_telefoon(ctx, x, y, w, h, a, inside) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - h / 2, w, h, 40); shape(ctx, '#121820', '#5A6478', 3);
  ctx.save(); roundRect(ctx, x - w / 2 + 16, y - h / 2 + 46, w - 32, h - 92, 18); ctx.clip(); inside(x - w / 2 + 16, y - h / 2 + 46, w - 32, h - 92); ctx.restore();
  roundRect(ctx, x - 40, y - h / 2 + 18, 80, 12, 6); ctx.fillStyle = '#2A3240'; ctx.fill(); ctx.restore(); }
// kaart bij uitzoomniveau z (0 = één dak, 1 = straat, 2 = stad, 3 = land, 4 = aarde)
function b12_kaart(ctx, x0, y0, w, h, z, t) { const cx = x0 + w / 2, cy = y0 + h / 2; ctx.fillStyle = '#DCE3D2'; ctx.fillRect(x0, y0, w, h);
  const s = Math.pow(0.32, z); // schaal: per stap ± 3 keer kleiner
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  // land (Nederland-achtig vlak) met kustlijn
  ctx.fillStyle = '#CFDCC0'; ctx.fillRect(-40000, -40000, 80000, 80000);
  ctx.fillStyle = '#9CC3E0'; ctx.beginPath(); ctx.moveTo(-30000, -30000); ctx.lineTo(-4200, -30000); ctx.bezierCurveTo(-3000, -9000, -6500, -2000, -3600, 3000); ctx.bezierCurveTo(-2600, 6000, -6000, 9000, -5200, 30000); ctx.lineTo(-30000, 30000); ctx.closePath(); ctx.fill();
  // stad: grijze vlek met straten
  ctx.fillStyle = '#C2C2BA'; ctx.beginPath(); ctx.ellipse(0, 0, 1500, 1100, 0.2, 0, 6.283); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 18; for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * 160, -1300); ctx.lineTo(i * 160 + 80, 1300); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1500, i * 140); ctx.lineTo(1500, i * 140 - 60); ctx.stroke(); }
  // park in de stad
  ctx.fillStyle = '#8DBF7A'; ctx.fillRect(220, -380, 420, 300); ctx.fillStyle = '#7FB0D6'; ctx.beginPath(); ctx.ellipse(430, -230, 120, 60, 0, 0, 6.283); ctx.fill();
  // straat met daken rond het midden
  for (let i = -3; i <= 3; i++) for (const r of [-1, 1]) { ctx.fillStyle = i === 0 && r === -1 ? '#C9584A' : '#A89A8A'; ctx.fillRect(i * 46 - 18, r * 34 - 14, 36, 28); }
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-200, -10, 400, 20);
  ctx.restore();
  // speld op het ene huis
  const pz = 1 - clamp(z, 0, 1); if (pz > 0.01) { ctx.save(); ctx.globalAlpha *= 1; ctx.fillStyle = C.koraal; ctx.beginPath(); ctx.arc(cx, cy - 34 * s - 30, 16, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.moveTo(cx - 12, cy - 34 * s - 22); ctx.lineTo(cx, cy - 34 * s); ctx.lineTo(cx + 12, cy - 34 * s - 22); ctx.fill(); ctx.restore(); }
  // aarde bij het laatste niveau
  const ea = clamp(z - 3, 0, 1); if (ea > 0) { ctx.save(); ctx.globalAlpha *= ea; ctx.fillStyle = '#0E1420'; ctx.fillRect(x0, y0, w, h); aarde(ctx, cx, cy, Math.min(w, h) * 0.38, 1, 0); ctx.restore(); } }

// ---------- aarde ----------
// aarde: zie aarde_leen.js (echte wereldbol uit de oude film Van molecuul tot biosfeer)

// ---------- schaaltje met losse hartspiercellen (raadsel) ----------
function b12_schaaltje(ctx, x, y, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.42, 0, 0, 6.283); ctx.fillStyle = 'rgba(200,220,235,0.16)'; ctx.fill(); ctx.strokeStyle = '#C9D6E2'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 16, r, r * 0.42, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r, y + 16); ctx.moveTo(x + r, y); ctx.lineTo(x + r, y + 16); ctx.stroke();
  const pos = [[-0.55, -0.05, 0.3], [-0.15, 0.12, -0.5], [0.3, -0.1, 0.9], [0.6, 0.12, -0.2], [0.05, -0.2, 1.6], [-0.38, 0.2, 2.4]];
  pos.forEach(([u, v, rot]) => b12_hartspiercel(ctx, x + u * r, y + v * r * 0.9, r * 0.26, r * 0.07, { rot, strepen: 1 }));
  ctx.restore(); }
