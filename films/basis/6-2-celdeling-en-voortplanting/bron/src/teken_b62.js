// Basis biologie 6.2 · Celdeling en voortplanting — eigen tekeningen (v1.0, 10 dec 2026).
// Gedeelde reekstekeningen (chromosoom, celdelingSchema, reductiedelingSchema, zaadcel, eicel, bevruchting, celkernMetChromosomen)
// komen uit teken_basis.js (blok 6); hier alleen wat 6.2 zelf nodig heeft: gang met deurpost, familiefoto, huidtegels,
// aardbeiplant met uitlopers, bord, spreekballon, kaartjes. Paard, ezel en muilezel komen uit bibliotheek/dieren/lib_dieren.js.

function B62_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B62_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
const B62_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
// antwoordregel; bij Vragen uit alleen de inhoud (zonder 'antwoord x:')
function B62_antw(ctx, s, a = 1) { if (B62_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 120, 150, a, C.groen, 40, 'left', 700); }
function B62_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// ---------- Macro: gang met deurpost (schaal u = px per cm; vloer op yb) ----------
// deurpost 2,10 m hoog, 9 cm breed; muur lichtbeige-grijs (gedempt, Part C3); geeft x van de voorkant van de post
const B62_STREEP = [[88, '2 jaar'], [96, '3 jaar'], [103, '4 jaar'], [109, '5 jaar'], [115, '6 jaar']]; // lengte broertje in cm per jaar (± 6 cm per jaar)
function B62_gang(ctx, px, yb, u, o = {}) {
  const { nieuw = 1, labels = 1, a = 1 } = o;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#3B4658'; ctx.fillRect(-400, -400, 2800, yb + 400); // muur
  ctx.fillStyle = '#2A3344'; ctx.fillRect(-400, yb, 2800, 600); // vloer
  ctx.fillStyle = '#4A5568'; ctx.fillRect(-400, yb - 10 * u, 2800, 10 * u); // plint 10 cm
  // deuropening rechts van de post (donker) en de post zelf
  const pw = 9 * u; ctx.fillStyle = '#222B3A'; ctx.fillRect(px + pw, yb - 210 * u, 85 * u, 210 * u);
  ctx.fillStyle = '#C9A877'; ctx.fillRect(px, yb - 215 * u, pw, 215 * u);
  ctx.fillStyle = '#B08F60'; ctx.fillRect(px + pw - 2 * u, yb - 215 * u, 2 * u, 215 * u);
  ctx.fillStyle = '#C9A877'; ctx.fillRect(px, yb - 215 * u, pw + 85 * u, 6 * u); // bovendorpel
  // potloodstreepjes met jaartal-label (leeftijd, geen naam)
  B62_STREEP.forEach(([cm, lab], i) => { const y = yb - cm * u, nw = i === B62_STREEP.length - 1; const k = nw ? nieuw : 1; if (k <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = nw ? '#2A2F3E' : '#4A4F5E'; ctx.lineWidth = Math.max(2, 0.5 * u); ctx.beginPath(); ctx.moveTo(px + 0.8 * u, y); ctx.lineTo(px + (0.8 + 7.4 * (nw ? ease(clamp(k * 1.4, 0, 1)) : 1)) * u, y); ctx.stroke();
    if (labels > 0.01) { ctx.globalAlpha *= labels; ctx.font = `600 ${Math.round(2.6 * u)}px ${F.tekst}`; ctx.fillStyle = '#3A3A44'; ctx.textAlign = 'left'; ctx.fillText(lab, px + 1.2 * u, y - 0.8 * u); }
    ctx.restore(); });
  ctx.restore();
  return { post: [px, yb - 215 * u], streep: B62_STREEP.map(([cm]) => [px, yb - cm * u]) };
}
// meetlint tussen de laatste twee streepjes
function B62_meetlint(ctx, x, y0, y1, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.goud; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.moveTo(x - 12, y0); ctx.lineTo(x + 12, y0); ctx.moveTo(x - 12, y1); ctx.lineTo(x + 12, y1); ctx.stroke(); ctx.restore(); }
// pleister (± 7 × 2 cm) op de knie
function B62_pleister(ctx, x, y, u, a = 1, rot = -0.3) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); roundRect(ctx, -3.5 * u, -1 * u, 7 * u, 2 * u, 0.9 * u); shape(ctx, '#E8C9A0', '#B89870', 1.5); roundRect(ctx, -1.2 * u, -0.8 * u, 2.4 * u, 1.6 * u, 0.4 * u); shape(ctx, '#F2E2CA', null); ctx.restore(); }

// ---------- familiefoto: lijst met vader, moeder, de leerling en het broertje (rollen, geen namen) ----------
function B62_foto(ctx, x, y, w, h, o = {}) { const { a = 1, t = 0, labels = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - 14, y - 14, w + 28, h + 28, 10); shape(ctx, '#6A4E34', '#4A3624', 2);
  ctx.save(); roundRect(ctx, x, y, w, h, 4); ctx.clip(); ctx.fillStyle = '#7E9CB8'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#5E7E56'; ctx.fillRect(x, y + h * 0.72, w, h * 0.28);
  // schaal in de foto: 1 m = 0,42 h (vader 1,82 m, moeder 1,68 m, leerling 1,65 m, broertje 1,15 m)
  const m = h * 0.42, gy = y + h * 0.94;
  persoon(ctx, 'rachid', x + w * 0.2, gy, 1.82 * m, { uit: 'blij', t, kijk: 1 });
  persoon(ctx, 'linda', x + w * 0.42, gy, 1.68 * m, { uit: 'blij', t, kijk: 1 });
  persoon(ctx, 'noor', x + w * 0.64, gy, 1.65 * m, { uit: 'blij', t, kijk: -1 });
  persoon(ctx, 'kind', x + w * 0.83, gy, 1.15 * m, { uit: 'lacht', t, kijk: -1 });
  ctx.restore();
  if (labels > 0.01) { naamBij(ctx, 'vader', '', x + w * 0.2, y + h + 64, labels, 'center'); naamBij(ctx, 'moeder', '', x + w * 0.42, y + h + 64, labels, 'center'); }
  ctx.restore();
  return { vader: [x + w * 0.2, gy - 1.6 * m], moeder: [x + w * 0.42, gy - 1.5 * m], noor: [x + w * 0.64, gy - 1.5 * m], kind: [x + w * 0.83, gy - 1.0 * m] };
}

// ---------- Micro: huidcellen als tegeltjes (binnen een zoomcirkel) ----------
// cel ± 15 µm; s = px per µm. n = aantal cellen dat zichtbaar is (verdubbelen in s09). Paarse kern ± 6 µm.
function B62_huid(ctx, cx, cy, r, s, o = {}) { const { t = 0, n = 999, wond = 0, nieuw = 0 } = o;
  ctx.fillStyle = '#2A3448'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  const d = 15 * s, rows = Math.ceil(2 * r / (d * 0.86)) + 2, cols = Math.ceil(2 * r / d) + 2; let k = 0;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = cx - r + (i + (j % 2) * 0.5 - 0.5) * d, y = cy - r + (j - 0.5) * d * 0.86;
    // wond: een strook in het midden zonder cellen, die van de randen dicht groeit
    const dx = Math.abs(x - cx); if (wond > 0 && dx < wond * r * 0.55) continue;
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, d * 0.48, d * 0.42, hash(i * 31 + j) * 0.5, 0, 6.283); ctx.fillStyle = '#3A4660'; ctx.fill(); ctx.strokeStyle = C.er || '#B8C4D8'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + (hash(i + j * 7) - 0.5) * d * 0.15, y, d * 0.2, 0, 6.283); ctx.fillStyle = C.kern || '#6C5AA6'; ctx.fill(); ctx.restore(); k++;
  }
}

// ---------- aardbeiplant met uitlopers (Macro, schaal u px per cm; plant ± 20 cm hoog) ----------
function B62_aardbei(ctx, x, yb, u, o = {}) { const { a = 1, uit = 1, n = 3 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#4A3828'; ctx.fillRect(x - 40 * u, yb, 120 * u + 40 * u, 4 * u); // aarde
  const plant = (px, s) => { for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * 0.42; const lx = px + Math.cos(an) * 12 * u * s, ly = yb + Math.sin(an) * 14 * u * s;
      ctx.strokeStyle = '#5E8A4A'; ctx.lineWidth = 0.6 * u; ctx.beginPath(); ctx.moveTo(px, yb); ctx.lineTo(lx, ly); ctx.stroke();
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(an + Math.PI / 2); for (const k of [-1, 0, 1]) { ctx.save(); ctx.rotate(k * 0.6); ctx.beginPath(); ctx.ellipse(0, -3.2 * u * s, 2.4 * u * s, 3.4 * u * s, 0, 0, 6.283); ctx.fillStyle = '#6FA055'; ctx.fill(); ctx.strokeStyle = '#4E7A3C'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); } ctx.restore(); } };
  plant(x, 1);
  // een rijpe aardbei aan de moederplant
  ctx.save(); ctx.translate(x + 9 * u, yb - 3 * u); ctx.beginPath(); ctx.moveTo(0, 2.2 * u); ctx.bezierCurveTo(-2 * u, 0.5 * u, -1.6 * u, -1.8 * u, 0, -1.6 * u); ctx.bezierCurveTo(1.6 * u, -1.8 * u, 2 * u, 0.5 * u, 0, 2.2 * u); ctx.fillStyle = '#C8423A'; ctx.fill(); ctx.restore();
  // uitlopers: dunne stengel over de grond naar dochterplantjes (zelfde vorm, kleiner)
  for (let i = 1; i <= n; i++) { const k = clamp(uit * n - (i - 1), 0, 1); if (k <= 0) break; const x0 = x + (i - 1) * 38 * u, x1 = x + i * 38 * u;
    ctx.strokeStyle = '#8A5A44'; ctx.lineWidth = 0.4 * u; ctx.beginPath(); ctx.moveTo(x0, yb - 0.5 * u); ctx.quadraticCurveTo((x0 + x1) / 2, yb - 5 * u, x0 + (x1 - x0) * k, yb - 0.5 * u); ctx.stroke();
    if (k > 0.9) { ctx.save(); ctx.globalAlpha *= (k - 0.9) * 10; plant(x1, 0.75); ctx.restore(); } }
  ctx.restore(); return { moeder: [x, yb - 16 * u], dochters: [1, 2, 3].map(i => [x + i * 38 * u, yb - 12 * u]) };
}

// ---------- bord van de docent ----------
function B62_bord(ctx, x, y, w, h, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 10, y - 10, w + 20, h + 20, 8); shape(ctx, '#6A5A48', null); ctx.fillStyle = '#21352E'; ctx.fillRect(x, y, w, h); ctx.restore(); }
// spreekballon met staartje naar (sx, sy)
function B62_spreek(ctx, x, y, w, h, s, sx, sy, a = 1, px = 40) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#F2F2EE'; roundRect(ctx, x, y, w, h, 24); ctx.fill(); ctx.beginPath(); const bx = clamp(sx, x + 40, x + w - 40); ctx.moveTo(bx - 22, y + h - 2); ctx.lineTo(sx, sy); ctx.lineTo(bx + 22, y + h - 2); ctx.closePath(); ctx.fill();
  ctx.font = fTekst(px, 700); ctx.fillStyle = '#121A26'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const L = s.split('\n'); L.forEach((l, i) => ctx.fillText(l, x + w / 2, y + h / 2 + (i - (L.length - 1) / 2) * px * 1.2)); ctx.restore(); }
// getalkaartje (bij een dier of een cel)
function B62_getal(ctx, s, x, y, a = 1, col = C.goud, px = 54) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = fTitel(px); const w = ctx.measureText(s).width + 48; roundRect(ctx, x - w / 2, y - px - 4, w, px + 30, 14); shape(ctx, rgba('#0D1420', 0.9), col, 2.5); text(ctx, s, x, y + 2, fTitel(px), C.text, 'center'); ctx.restore(); }
// rij blokjes = een set chromosomen; kleur = van wie (B6.vader of B6.moeder); licht/donker = welke van het paar (de mix)
function B62_mix(ctx, x, y, mix, a = 1, w = 22, h = 44, kl = B6.moeder) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const dk = _b6mix(kl, '#000000', 0.38);
  mix.forEach((m, i) => { roundRect(ctx, x + i * (w + 6), y, w, h, 6); shape(ctx, m ? kl : dk, null); }); ctx.restore(); }
