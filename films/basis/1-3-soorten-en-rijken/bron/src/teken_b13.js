// Basis biologie 1.3 Ordenen: soorten en rijken — eigen tekeningen (voorvoegsel B13_), 10 dec 2026.
// Rijkkleuren (reeksbrief): dieren koraal, planten groen, schimmels oker, bacteriën teal, protisten paars.
const B13_RIJK = {
  dieren: { kl: C.koraal, naam: 'DIEREN', regel: 'eten andere organismen' },
  planten: { kl: C.groen, naam: 'PLANTEN', regel: 'maken voedsel met licht' },
  schimmels: { kl: C.oker, naam: 'SCHIMMELS', regel: 'geen bladgroen, breken af' },
  bacterien: { kl: C.teal, naam: 'BACTERIËN', regel: 'heel klein, één cel' },
  protisten: { kl: C.paars, naam: 'PROTISTEN', regel: 'één cel, vaak groter' } };
const B13_VOLG = ['dieren', 'planten', 'schimmels', 'bacterien', 'protisten'];
const B13_PAPIER = '#EFE9DC', B13_INKT = '#1E2638';

function B13_a(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }

// ---------- kaartje (soortenkaartje): papier met tekening en naam ----------
function B13_kaart(ctx, x, y, w, h, teken, naam, o = {}) {
  const { a = 1, rot = 0, glow = 0, rand = null, cursief = false } = o; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
  roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fillStyle = B13_PAPIER; ctx.fill(); ctx.restore();
  roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.strokeStyle = rand || '#C9C0AE'; ctx.lineWidth = rand ? 4 : 2; ctx.stroke();
  if (glow > 0.01) { roundRect(ctx, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 18); ctx.strokeStyle = rgba(C.goud, glow); ctx.lineWidth = 5; ctx.stroke(); }
  // beeldvak
  const bh = h * 0.68; roundRect(ctx, -w / 2 + 8, -h / 2 + 8, w - 16, bh, 10); ctx.fillStyle = '#E3DCCB'; ctx.fill();
  ctx.save(); roundRect(ctx, -w / 2 + 8, -h / 2 + 8, w - 16, bh, 10); ctx.clip(); if (teken) teken(ctx, 0, -h / 2 + 8 + bh / 2, Math.min(w - 16, bh)); ctx.restore();
  if (naam) { let px = Math.max(12, Math.min(30, h * 0.12)); const f = () => (cursief ? 'italic ' : '') + fTekst(px, 800); ctx.font = f(); while (px > 10 && ctx.measureText(naam).width > w - 16) { px -= 1; ctx.font = f(); } text(ctx, naam, 0, h / 2 - h * 0.1, f(), B13_INKT, 'center'); }
  ctx.restore(); }

// ---------- bak (rijkenbak), van boven gezien: open doos met gekleurde rand ----------
function B13_bak(ctx, x, y, w, h, rijk, o = {}) {
  const { a = 1, lit = 0, naam = true, regel = 0 } = o; if (a <= 0.01) return; const R = B13_RIJK[rijk], kl = R ? R.kl : C.line;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 18); ctx.fillStyle = '#2B2620'; ctx.fill();
  roundRect(ctx, x - w / 2 + 14, y - h / 2 + 14, w - 28, h - 28, 10); ctx.fillStyle = '#1F1B17'; ctx.fill();
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 18); ctx.strokeStyle = R && naam ? kl : '#6A6052'; ctx.lineWidth = 6; ctx.stroke();
  if (lit > 0.01) { roundRect(ctx, x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, 24); ctx.strokeStyle = rgba(C.goud, lit); ctx.lineWidth = 6; ctx.stroke(); }
  if (R && naam) { ctx.save(); ctx.font = fTekst(26, 800); const tw = ctx.measureText(R.naam).width + 28; roundRect(ctx, x - tw / 2, y + h / 2 - 22, tw, 40, 20); ctx.fillStyle = kl; ctx.fill(); ctx.restore();
    text(ctx, R.naam, x, y + h / 2 + 7, fTekst(26, 800), '#14110D', 'center'); }
  if (R && regel > 0.01) B13_a(ctx, regel, () => text(ctx, R.regel, x, y + h / 2 + 46, fTekst(19, 700), C.text, 'center'));
  ctx.restore(); }

// ---------- dieren ----------
// merel (Turdus merula, ± 25 cm): zijaanzicht, kijk +1 = naar rechts. s = lengte in px (snavel tot staart).
function B13_merel(ctx, x, y, s, o = {}) {
  const { kijk = 1, man = true, a = 1, t = 0, jong = false } = o; if (a <= 0.01) return;
  const body = man ? '#17171A' : '#4A3426', snavel = man ? '#E8A53A' : '#8A6A3A';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk * s / 100, s / 100);
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.moveTo(-48, -6); ctx.lineTo(-70, -2); ctx.lineTo(-66, 8); ctx.lineTo(-40, 6); ctx.closePath(); ctx.fill(); // staart
  ctx.beginPath(); ctx.ellipse(-8, 0, 38, 20, -0.12, 0, 6.283); ctx.fill(); // romp
  ctx.beginPath(); ctx.arc(26, -16, 15, 0, 6.283); ctx.fill(); // kop
  ctx.fillStyle = rgba('#FFFFFF', 0.08); ctx.beginPath(); ctx.ellipse(-14, -4, 24, 10, -0.2, 0, 6.283); ctx.fill(); // vleugel
  ctx.fillStyle = snavel; ctx.beginPath(); ctx.moveTo(38, -19); ctx.lineTo(54, -15); ctx.lineTo(38, -11); ctx.closePath(); ctx.fill();
  if (man) { ctx.strokeStyle = '#E8A53A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(30, -18, 4.5, 0, 6.283); ctx.stroke(); }
  circ(ctx, 30, -18, 2.6, '#F2F2EE'); circ(ctx, 30.6, -18, 1.4, '#000');
  ctx.strokeStyle = '#3A2E22'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  if (!jong) { ctx.beginPath(); ctx.moveTo(-4, 18); ctx.lineTo(-6, 34); ctx.moveTo(6, 17); ctx.lineTo(6, 34); ctx.moveTo(-6, 34); ctx.lineTo(-12, 36); ctx.moveTo(6, 34); ctx.lineTo(12, 36); ctx.stroke(); }
  ctx.restore(); }

// nest met jongen (bovenaanzicht schuin)
function B13_nest(ctx, x, y, w, n = 3, o = {}) {
  const { a = 1, t = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const xx = x + (i - (n - 1) / 2) * w * 0.22, yy = y - w * 0.12 - Math.abs(Math.sin(t * 5 + i)) * 4;
    ctx.fillStyle = '#5A4632'; ctx.beginPath(); ctx.ellipse(xx, yy, w * 0.11, w * 0.1, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#F0C040'; ctx.beginPath(); ctx.moveTo(xx - w * 0.05, yy - w * 0.08); ctx.lineTo(xx, yy - w * 0.2); ctx.lineTo(xx + w * 0.05, yy - w * 0.08); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#7A5A3A'; ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * 0.18, 0, 0, Math.PI); ctx.lineTo(x - w / 2, y); ctx.fill();
  ctx.strokeStyle = '#9A7A52'; ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(x, y - w * 0.1, w * (0.3 + 0.025 * i), 0.15 + i * 0.05, Math.PI - 0.15 - i * 0.04); ctx.stroke(); }
  ctx.restore(); }

// gladde gesloten vorm door punten (middens als ankers)
function B13_glad(ctx, P, k) { const n = P.length, m = i => [(P[i % n][0] + P[(i + 1) % n][0]) / 2 * k, (P[i % n][1] + P[(i + 1) % n][1]) / 2 * k];
  ctx.beginPath(); const s0 = m(n - 1); ctx.moveTo(s0[0], s0[1]); for (let i = 0; i < n; i++) { const q = m(i); ctx.quadraticCurveTo(P[i][0] * k, P[i][1] * k, q[0], q[1]); } ctx.closePath(); }
const B13_HOND = {
  herder: { romp: [[96,-104],[82,-112],[72,-118],[64,-126],[52,-124],[42,-116],[28,-104],[0,-100],[-30,-96],[-48,-92],[-60,-82],[-62,-68],[-56,-54],[-40,-58],[-10,-58],[30,-56],[52,-70],[60,-88],[68,-96],[86,-98],[94,-100]],
    voor: [[28,-70],[44,-72],[45,-40],[43,-8],[49,-2],[49,0],[32,0],[34,-8],[32,-40]], achter: [[-58,-80],[-36,-76],[-34,-56],[-45,-34],[-48,-24],[-44,-5],[-38,0],[-55,0],[-57,-7],[-62,-28],[-66,-52]],
    oren: [[[54,-122],[56,-142],[63,-124]], [[60,-124],[66,-144],[70,-124]]], staart: [[-58,-86],[-72,-70],[-76,-42],[-72,-26],[-64,-32],[-62,-60]],
    oog: [70,-115, 2.8], neus: [96,-104, 4], kl: '#B07A3E', kl2: '#26211C', borst: '#D9AE70' },
  chi: { romp: [[92,-112],[84,-116],[76,-124],[66,-146],[48,-150],[36,-138],[32,-118],[22,-100],[-10,-96],[-38,-94],[-48,-84],[-46,-64],[-20,-58],[22,-58],[38,-70],[48,-90],[66,-100],[84,-106]],
    voor: [[18,-68],[32,-68],[30,-30],[29,-6],[35,-1],[35,0],[21,0],[22,-8],[21,-30]], achter: [[-46,-84],[-26,-76],[-27,-56],[-34,-36],[-33,-5],[-28,0],[-42,0],[-43,-30],[-50,-58]],
    oren: [[[42,-138],[30,-166],[56,-146]], [[52,-146],[58,-170],[68,-142]]], staart: [[-44,-92],[-58,-108],[-54,-124],[-46,-122],[-50,-104]],
    oog: [64,-126, 5], neus: [91,-112, 4], kl: '#D9B07A', kl2: '#C08E58', borst: '#F0D9B4' } };
B13_HOND.pup = Object.assign({}, B13_HOND.chi, { kl: '#B8854E', kl2: '#2E2620', borst: '#D8B07C',
  oren: [[[40,-140],[30,-150],[38,-118]], [[50,-146],[46,-156],[54,-124]]] });
// hond, zijaanzicht, schofthoogte sh in px; type 'chi' (chihuahua), 'herder' (Duitse herder), 'pup'.
function B13_hond(ctx, x, y, sh, type, o = {}) {
  const { kijk = 1, a = 1, t = 0 } = o; if (a <= 0.01) return; const H = B13_HOND[type], k = sh / 100;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  const ver = (P, dx) => P.map(([px, py]) => [px + dx, py]);
  ctx.fillStyle = _donkerB13(H.kl, 0.25); B13_glad(ctx, ver(H.voor, 8), k); ctx.fill(); B13_glad(ctx, ver(H.achter, 8), k); ctx.fill(); // verre poten
  ctx.fillStyle = H.kl; B13_glad(ctx, H.staart, k); ctx.fill();
  B13_glad(ctx, H.romp, k); ctx.fill();
  if (type === 'herder' || type === 'pup') { ctx.save(); B13_glad(ctx, H.romp, k); ctx.clip(); ctx.fillStyle = H.kl2; ctx.beginPath(); ctx.ellipse(-12 * k, -104 * k, 50 * k, 20 * k, -0.04, 0, 6.283); ctx.fill();
    if (type === 'herder') { ctx.beginPath(); ctx.moveTo(78 * k, -114 * k); ctx.lineTo(100 * k, -104 * k); ctx.lineTo(90 * k, -96 * k); ctx.lineTo(76 * k, -104 * k); ctx.fill(); } ctx.restore(); }
  ctx.save(); B13_glad(ctx, H.romp, k); ctx.clip(); ctx.fillStyle = H.borst; ctx.beginPath(); ctx.ellipse(40 * k, -66 * k, 16 * k, 12 * k, 0.4, 0, 6.283); ctx.fill(); ctx.restore();
  ctx.fillStyle = H.kl; B13_glad(ctx, H.voor, k); ctx.fill(); B13_glad(ctx, H.achter, k); ctx.fill();
  ctx.fillStyle = type === 'herder' ? H.kl2 : H.kl2; H.oren.forEach(P => { ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px * k, py * k) : ctx.moveTo(px * k, py * k)); ctx.closePath(); ctx.fill(); });
  if (type === 'chi') { ctx.fillStyle = '#E8B8A8'; ctx.beginPath(); ctx.moveTo(53 * k, -145 * k); ctx.lineTo(57 * k, -162 * k); ctx.lineTo(64 * k, -143 * k); ctx.closePath(); ctx.fill(); }
  circ(ctx, H.oog[0] * k, H.oog[1] * k, H.oog[2] * k, '#1A1410'); circ(ctx, (H.oog[0] + 1) * k, (H.oog[1] - 1.2) * k, H.oog[2] * 0.35 * k, '#F2F2EE');
  circ(ctx, H.neus[0] * k, H.neus[1] * k, H.neus[2] * k, '#151110');
  ctx.restore(); }
function _donkerB13(hex, f) { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) * (1 - f), g = ((n >> 8) & 255) * (1 - f), b = (n & 255) * (1 - f); return `rgb(${r | 0},${g | 0},${b | 0})`; }

// paard (± 1,6 m) en ezel (± 1,2 m), zijaanzicht, schofthoogte sh in px
const B13_PAARD = { romp: [[103,-98],[99,-90],[84,-94],[70,-106],[62,-100],[54,-80],[44,-58],[0,-52],[-38,-55],[-50,-60],[-62,-72],[-62,-88],[-44,-100],[0,-96],[28,-102],[46,-124],[60,-144],[70,-140],[86,-122],[98,-108]],
  voor: [[34,-66],[50,-64],[48,-36],[45,-8],[49,-1],[49,0],[35,0],[36,-8],[38,-36]], achter: [[-62,-80],[-40,-72],[-41,-52],[-48,-32],[-46,-6],[-42,0],[-55,0],[-56,-6],[-58,-30],[-64,-52]] };
function B13_paardEzel(ctx, x, y, sh, ezel, o = {}) {
  const { kijk = 1, a = 1 } = o; if (a <= 0.01) return; const k = sh / 100, P = B13_PAARD;
  const kl = ezel ? '#8E8A86' : '#8A5A34', donker = ezel ? '#4E4A46' : '#3A2416', ver = (Q, dx) => Q.map(([px, py]) => [px + dx, py]);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(kijk, 1);
  ctx.fillStyle = _donkerB13(kl.length === 7 ? kl : '#8A5A34', 0.25); B13_glad(ctx, ver(P.voor, 9), k); ctx.fill(); B13_glad(ctx, ver(P.achter, 9), k); ctx.fill();
  // staart
  ctx.fillStyle = donker; if (ezel) { ctx.strokeStyle = kl; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(-61 * k, -86 * k); ctx.quadraticCurveTo(-68 * k, -60 * k, -66 * k, -42 * k); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-66 * k, -38 * k, 3.5 * k, 8 * k, 0.1, 0, 6.283); ctx.fill(); }
  else B13_glad(ctx, [[-60,-90],[-74,-72],[-76,-40],[-70,-26],[-66,-40],[-64,-70]], k), ctx.fill();
  ctx.fillStyle = kl; B13_glad(ctx, P.romp, k); ctx.fill();
  if (ezel) { ctx.save(); B13_glad(ctx, P.romp, k); ctx.clip(); ctx.fillStyle = '#C9C4BE'; ctx.beginPath(); ctx.ellipse(0, -50 * k, 46 * k, 9 * k, 0, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.ellipse(98 * k, -98 * k, 10 * k, 9 * k, 0.6, 0, 6.283); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = kl; B13_glad(ctx, P.voor, k); ctx.fill(); B13_glad(ctx, P.achter, k); ctx.fill();
  ctx.fillStyle = donker; [[36, 49], [-55, -42]].forEach(([x1, x2]) => ctx.fillRect(Math.min(x1, x2) * k, -4 * k, Math.abs(x2 - x1) * k, 4 * k)); // hoeven
  // manen
  ctx.fillStyle = donker; if (ezel) B13_glad(ctx, [[60,-146],[48,-128],[30,-106],[26,-110],[44,-132],[56,-150]], k); else B13_glad(ctx, [[62,-146],[48,-124],[28,-102],[20,-100],[34,-118],[50,-140],[58,-150]], k); ctx.fill();
  // twee oren
  const oor = ezel ? 30 : 13; ctx.fillStyle = kl; [[58, 0], [64, 3]].forEach(([ox, d]) => { ctx.beginPath(); ctx.moveTo((ox - 3) * k, (-142 + d) * k); ctx.lineTo((ox - 1) * k, (-142 - oor + d) * k); ctx.lineTo((ox + 4) * k, (-140 + d) * k); ctx.closePath(); ctx.fill(); });
  if (ezel) { ctx.fillStyle = '#2E2A26'; ctx.beginPath(); ctx.moveTo(60 * k, -168 * k); ctx.lineTo(61 * k, -172 * k); ctx.lineTo(63 * k, -166 * k); ctx.fill(); }
  circ(ctx, 78 * k, -128 * k, 2.6 * k, '#141010'); circ(ctx, 100 * k, -100 * k, 1.8 * k, '#141010');
  ctx.restore(); }

// koolmees (± 14 cm): zwarte kop, witte wang, gele buik met zwarte streep
function B13_koolmees(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
  ctx.fillStyle = '#5E7A6A'; ctx.beginPath(); ctx.moveTo(-40, -2); ctx.lineTo(-66, 0); ctx.lineTo(-62, 10); ctx.lineTo(-36, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8C740'; ctx.beginPath(); ctx.ellipse(-4, 2, 34, 22, -0.1, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#6A8E7A'; ctx.beginPath(); ctx.ellipse(-12, -6, 28, 14, -0.2, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillStyle = '#4A6A8E'; ctx.beginPath(); ctx.ellipse(-16, -2, 20, 9, -0.25, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.arc(24, -14, 17, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(24, -2); ctx.lineTo(10, 22); ctx.lineTo(4, 20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F2F2EE'; ctx.beginPath(); ctx.ellipse(26, -10, 9, 7, 0, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#2A2A2A'; ctx.beginPath(); ctx.moveTo(39, -16); ctx.lineTo(48, -13); ctx.lineTo(39, -11); ctx.closePath(); ctx.fill(); circ(ctx, 30, -19, 2.4, '#F2F2EE'); circ(ctx, 30.5, -19, 1.3, '#000');
  ctx.strokeStyle = '#5A6E8A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-4, 22); ctx.lineTo(-6, 34); ctx.moveTo(6, 22); ctx.lineTo(6, 34); ctx.stroke(); ctx.restore(); }

// pantoffeldiertje (± 0,2 mm): sloffervorm met trilharen. L = lengte in px.
function B13_pantoffel(ctx, x, y, L, o = {}) {
  const { a = 1, t = 0, rot = 0 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const pad = () => { ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L / 2, -L * 0.24, L * 0.1, -L * 0.24, L / 2, -L * 0.05); ctx.bezierCurveTo(L * 0.52, L * 0.12, L * 0.1, L * 0.1, 0, L * 0.06); ctx.bezierCurveTo(-L * 0.1, L * 0.2, -L / 2, L * 0.24, -L / 2, 0); ctx.closePath(); };
  ctx.strokeStyle = rgba(C.paars, 0.55); ctx.lineWidth = 1.4; // trilharen
  for (let i = 0; i < 60; i++) { const u = i / 60, an = u * 6.283; const px = Math.cos(an) * L * 0.5, py = Math.sin(an) * L * 0.2, w = Math.sin(t * 14 + i * 0.6) * 0.35;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(an + w) * L * 0.05, py + Math.sin(an + w) * L * 0.05); ctx.stroke(); }
  pad(); ctx.fillStyle = rgba(C.paars, 0.35); ctx.fill(); ctx.strokeStyle = lighten(C.paars, 0.3); ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); pad(); ctx.clip(); for (let i = 0; i < 18; i++) circ(ctx, -L * 0.4 + hash(i) * L * 0.8, -L * 0.12 + hash(i + 9) * L * 0.22, L * 0.012 + hash(i + 3) * L * 0.01, rgba('#D8CCF0', 0.5));
  ctx.beginPath(); ctx.ellipse(-L * 0.02, 0, L * 0.1, L * 0.06, 0.1, 0, 6.283); ctx.fillStyle = rgba(C.kern, 0.9); ctx.fill(); // kern
  circ(ctx, -L * 0.3, -L * 0.04, L * 0.04, rgba('#BFD8F0', 0.5), rgba('#DCE8F5', 0.8), 1.5); circ(ctx, L * 0.3, -L * 0.04, L * 0.04, rgba('#BFD8F0', 0.5), rgba('#DCE8F5', 0.8), 1.5); ctx.restore();
  ctx.restore(); }

// ---------- schimmels en planten ----------
// paddenstoel (± 10 cm): hoed en steel; h = hoogte in px
function B13_paddenstoel(ctx, x, y, h, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#EDE3CF'; ctx.beginPath(); ctx.moveTo(x - h * 0.09, y); ctx.lineTo(x - h * 0.07, y - h * 0.62); ctx.lineTo(x + h * 0.07, y - h * 0.62); ctx.lineTo(x + h * 0.1, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#D9CDB2'; ctx.beginPath(); ctx.ellipse(x, y - h * 0.6, h * 0.34, h * 0.06, 0, 0, 6.283); ctx.fill(); // plaatjes
  ctx.fillStyle = '#A0643A'; ctx.beginPath(); ctx.moveTo(x - h * 0.42, y - h * 0.6); ctx.bezierCurveTo(x - h * 0.4, y - h * 1.02, x + h * 0.4, y - h * 1.02, x + h * 0.42, y - h * 0.6); ctx.quadraticCurveTo(x, y - h * 0.66, x - h * 0.42, y - h * 0.6); ctx.fill();
  ctx.fillStyle = rgba('#FFFFFF', 0.12); ctx.beginPath(); ctx.ellipse(x - h * 0.12, y - h * 0.86, h * 0.14, h * 0.05, -0.3, 0, 6.283); ctx.fill();
  ctx.restore(); }

// eik: boom met gelobde kroon (zonder wortels); h = hoogte in px
function B13_eik(ctx, x, y, h, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#6A4A30'; ctx.beginPath(); ctx.moveTo(x - h * 0.06, y); ctx.lineTo(x - h * 0.04, y - h * 0.45); ctx.lineTo(x + h * 0.04, y - h * 0.45); ctx.lineTo(x + h * 0.07, y); ctx.closePath(); ctx.fill();
  [[0, -0.7, 0.3], [-0.22, -0.58, 0.2], [0.22, -0.58, 0.2], [-0.14, -0.82, 0.18], [0.15, -0.82, 0.18]].forEach(([dx, dy, r], i) => { ctx.fillStyle = i % 2 ? '#4E8A4A' : '#5E9C56'; ctx.beginPath(); ctx.arc(x + dx * h, y + dy * h, r * h, 0, 6.283); ctx.fill(); });
  // eikenblad-vormpjes als accent
  ctx.fillStyle = '#7FB86E'; for (let i = 0; i < 5; i++) { const ex = x + (hash(i) - 0.5) * h * 0.5, ey = y - h * (0.6 + hash(i + 4) * 0.25); ctx.beginPath(); ctx.ellipse(ex, ey, h * 0.03, h * 0.016, hash(i) * 3, 0, 6.283); ctx.fill(); }
  ctx.restore(); }

// gistcellen (eencellig): ovale celletjes met knopjes; s = schaal (≈ diameter tros)
function B13_gist(ctx, x, y, s, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  [[0, 0, 0.22], [0.3, -0.1, 0.18], [-0.28, 0.14, 0.2], [0.12, 0.3, 0.16], [0.42, -0.24, 0.08], [-0.1, -0.3, 0.12]].forEach(([dx, dy, r]) => {
    ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, r * s, r * s * 0.82, 0.4, 0, 6.283); ctx.fillStyle = '#E8D6A8'; ctx.fill(); ctx.strokeStyle = C.oker; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, x + dx * s - r * s * 0.2, y + dy * s, r * s * 0.25, rgba(C.kern, 0.6)); });
  ctx.restore(); }

// sneetje brood met schimmelplekken
function B13_brood(ctx, x, y, w, o = {}) {
  const { a = 1 } = o; if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#B07A42'; ctx.beginPath(); ctx.moveTo(x - w * 0.45, y + w * 0.4); ctx.lineTo(x - w * 0.45, y - w * 0.15); ctx.bezierCurveTo(x - w * 0.55, y - w * 0.5, x - w * 0.1, y - w * 0.55, x, y - w * 0.4); ctx.bezierCurveTo(x + w * 0.1, y - w * 0.55, x + w * 0.55, y - w * 0.5, x + w * 0.45, y - w * 0.15); ctx.lineTo(x + w * 0.45, y + w * 0.4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E9D2A4'; ctx.beginPath(); ctx.moveTo(x - w * 0.38, y + w * 0.34); ctx.lineTo(x - w * 0.38, y - w * 0.12); ctx.bezierCurveTo(x - w * 0.46, y - w * 0.42, x - w * 0.1, y - w * 0.46, x, y - w * 0.32); ctx.bezierCurveTo(x + w * 0.1, y - w * 0.46, x + w * 0.46, y - w * 0.42, x + w * 0.38, y - w * 0.12); ctx.lineTo(x + w * 0.38, y + w * 0.34); ctx.closePath(); ctx.fill();
  [[0.12, 0.05, 0.12], [-0.18, 0.18, 0.08], [0.2, -0.2, 0.07]].forEach(([dx, dy, r], i) => { circ(ctx, x + dx * w, y + dy * w, r * w, '#6E8A6A'); circ(ctx, x + dx * w - r * w * 0.3, y + dy * w - r * w * 0.2, r * w * 0.55, '#3E5A4A');
    for (let j = 0; j < 7; j++) circ(ctx, x + dx * w + Math.cos(j) * r * w * 0.9, y + dy * w + Math.sin(j * 1.3) * r * w * 0.9, 2.2, '#DDE8D8'); });
  ctx.restore(); }

// schimmeldraden in een dood blad: groot bruin blad met nerven, witte vertakte draden groeien eroverheen
function B13_schimmeldraden(ctx, x, y, r, t = 0, groei = 1) {
  ctx.save(); ctx.fillStyle = '#2E2219'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.translate(x, y); ctx.rotate(-0.5);
  const blad = () => { ctx.beginPath(); ctx.moveTo(-r * 0.95, 0); for (let i = 0; i <= 12; i++) { const u = i / 12, xx = -r * 0.95 + u * r * 1.8, w = Math.sin(u * Math.PI) * r * 0.5 * (1 + 0.18 * Math.sin(u * 31)); ctx.lineTo(xx, -w); } for (let i = 12; i >= 0; i--) { const u = i / 12, xx = -r * 0.95 + u * r * 1.8, w = Math.sin(u * Math.PI) * r * 0.5 * (1 + 0.18 * Math.sin(u * 31 + 1)); ctx.lineTo(xx, w); } ctx.closePath(); };
  blad(); ctx.fillStyle = '#8A5E32'; ctx.fill(); ctx.strokeStyle = '#5E3E20'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#6A4626'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-r * 1.0, 0); ctx.lineTo(r * 0.85, 0); ctx.stroke(); ctx.lineWidth = 1.8;
  for (let i = 1; i < 7; i++) { const xx = -r * 0.8 + i * r * 0.24; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx + r * 0.16, -r * 0.34); ctx.moveTo(xx, 0); ctx.lineTo(xx + r * 0.16, r * 0.34); ctx.stroke(); }
  for (let i = 0; i < 6; i++) circ(ctx, -r * 0.6 + hash(i) * r * 1.2, (hash(i + 5) - 0.5) * r * 0.5, r * 0.05, 'rgba(40,24,12,0.5)'); // rotte plekjes
  ctx.save(); blad(); ctx.clip();
  ctx.strokeStyle = 'rgba(246,242,232,0.95)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  const tak = (px, py, an, len, d, seed) => { if (d > 4) return; const g = clamp(groei * 5 - d, 0, 1); if (g <= 0) return; const ex = px + Math.cos(an) * len * g, ey = py + Math.sin(an) * len * g;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo((px + ex) / 2 + Math.sin(seed) * 5, (py + ey) / 2 + Math.cos(seed) * 5, ex, ey); ctx.stroke();
    tak(ex, ey, an - 0.55 - hash(seed) * 0.4, len * 0.72, d + 1, seed + 1.7); tak(ex, ey, an + 0.45 + hash(seed + 1) * 0.4, len * 0.7, d + 1, seed + 3.1); };
  for (let i = 0; i < 5; i++) tak(-r * 0.9 + hash(i * 5) * r * 0.5, (hash(i * 7) - 0.5) * r * 0.4, -0.3 + hash(i) * 0.6, r * 0.34, 0, i * 2.3);
  ctx.restore(); ctx.restore(); }

// vlaggetje
function B13_vlag(ctx, x, y, land, w = 54) {
  const h = w * 0.64; ctx.save();
  if (land === 'gb') { ctx.fillStyle = '#2A3E7A'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#F2F2EE'; ctx.lineWidth = h * 0.22; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke();
    ctx.strokeStyle = '#C8303A'; ctx.lineWidth = h * 0.08; ctx.stroke(); ctx.strokeStyle = '#F2F2EE'; ctx.lineWidth = h * 0.32; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
    ctx.strokeStyle = '#C8303A'; ctx.lineWidth = h * 0.18; ctx.stroke(); }
  else { const kl = land === 'nl' ? ['#B8323A', '#F2F2EE', '#2A4A8A'] : ['#1A1A1A', '#C8303A', '#E8B830']; kl.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); }
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); ctx.restore(); }

// tekeners voor kaartjes: (ctx, cx, cy, s) met s = grootte beeldvak
const B13_PLAATJE = {
  merel: (c, x, y, s) => B13_merel(c, x + s * 0.02, y + s * 0.02, s * 0.85, { kijk: 1 }),
  merelV: (c, x, y, s) => B13_merel(c, x + s * 0.02, y + s * 0.02, s * 0.85, { kijk: 1, man: false }),
  zanglijster: (c, x, y, s) => B13_lijster(c, x, y, s * 0.85, '#8A6A48', true),
  koperwiek: (c, x, y, s) => B13_lijster(c, x, y, s * 0.85, '#6E5A46', false),
  koolmees: (c, x, y, s) => B13_koolmees(c, x, y + s * 0.02, s * 0.8),
  mens: (c, x, y, s) => persoon(c, 'noor', x, y + s * 0.46, s * 0.92, { uit: 'blij' }),
  eik: (c, x, y, s) => B13_eik(c, x, y + s * 0.46, s * 0.9),
  paddenstoel: (c, x, y, s) => B13_paddenstoel(c, x, y + s * 0.4, s * 0.75),
  gist: (c, x, y, s) => B13_gist(c, x, y, s * 0.7),
  brood: (c, x, y, s) => B13_brood(c, x, y + s * 0.04, s * 0.75),
  chi: (c, x, y, s) => B13_hond(c, x - s * 0.12, y + s * 0.36, s * 0.42, 'chi'),
  herder: (c, x, y, s) => B13_hond(c, x - s * 0.08, y + s * 0.42, s * 0.48, 'herder'),
  bacterie: (c, x, y, s) => { c.fillStyle = C.bgMicro; c.fillRect(x - s, y - s, 2 * s, 2 * s); bacterieCel(c, x - s * 0.12, y - s * 0.1, s * 0.5, s * 0.2, { rot: -0.3 }); bacterieCel(c, x + s * 0.2, y + s * 0.18, s * 0.45, s * 0.18, { rot: 0.4 }); },
  pantoffel: (c, x, y, s) => { c.fillStyle = C.bgMicro; c.fillRect(x - s, y - s, 2 * s, 2 * s); B13_pantoffel(c, x, y, s * 0.8, { rot: -0.2 }); },
  paard: (c, x, y, s) => B13_paardEzel(c, x - s * 0.1, y + s * 0.44, s * 0.5, false),
  ezel: (c, x, y, s) => B13_paardEzel(c, x - s * 0.1, y + s * 0.44, s * 0.375, true) };

// zanglijster / koperwiek: merelvorm met gespikkelde buik
function B13_lijster(ctx, x, y, s, rug, spikkel) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
  ctx.fillStyle = rug; ctx.beginPath(); ctx.moveTo(-48, -6); ctx.lineTo(-68, -2); ctx.lineTo(-64, 8); ctx.lineTo(-40, 6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-8, 0, 36, 20, -0.12, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(26, -16, 14, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#EDE0C4'; ctx.beginPath(); ctx.ellipse(4, 8, 24, 11, -0.1, 0, 6.283); ctx.fill();
  if (!spikkel) { ctx.fillStyle = '#C0563A'; ctx.beginPath(); ctx.ellipse(-6, 2, 10, 6, 0, 0, 6.283); ctx.fill(); ctx.strokeStyle = '#EDE0C4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, -22); ctx.lineTo(34, -24); ctx.stroke(); }
  for (let i = 0; i < 9; i++) circ(ctx, -8 + (i % 5) * 7, 4 + Math.floor(i / 5) * 6, 1.8, '#3A2A1E');
  ctx.fillStyle = '#5A4A3A'; ctx.beginPath(); ctx.moveTo(38, -19); ctx.lineTo(52, -15); ctx.lineTo(38, -12); ctx.closePath(); ctx.fill(); circ(ctx, 30, -18, 2.4, '#111');
  ctx.strokeStyle = '#8A6A4A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-4, 18); ctx.lineTo(-6, 32); ctx.moveTo(6, 17); ctx.lineTo(6, 32); ctx.stroke(); ctx.restore(); }

// tafel van boven gezien (houtkleur gedempt) + bakken langs de onderrand
const B13_TAFEL = { x: 330, y: 110, w: 1260, h: 700 };
const B13_BAKPOS = B13_VOLG.map((r, i) => ({ r, x: 330 + 140 + i * 245, y: 650 }));
function B13_tafel(ctx, a = 1) { B13_a(ctx, a, () => { const T = B13_TAFEL; roundRect(ctx, T.x, T.y, T.w, T.h, 24); ctx.fillStyle = '#4A3E30'; ctx.fill();
  ctx.strokeStyle = rgba('#000000', 0.12); ctx.lineWidth = 2; for (let i = 1; i < 9; i++) { ctx.beginPath(); ctx.moveTo(T.x + 20, T.y + i * T.h / 9 + Math.sin(i) * 6); ctx.lineTo(T.x + T.w - 20, T.y + i * T.h / 9 - Math.sin(i) * 6); ctx.stroke(); }
  roundRect(ctx, T.x, T.y, T.w, T.h, 24); ctx.strokeStyle = '#5E4E3C'; ctx.lineWidth = 6; ctx.stroke(); }); }
function B13_bakken(ctx, o = {}) { const { a = 1, naam = 1, lit = {}, regel = {}, alleen = null } = o;
  B13_BAKPOS.forEach((b, i) => { if (alleen && !alleen.includes(b.r)) return; const na = typeof naam === 'number' ? naam : (naam[b.r] || 0);
    B13_bak(ctx, b.x, b.y, 220, 190, b.r, { a, lit: lit[b.r] || 0, naam: na > 0.5, regel: regel[b.r] || 0 }); }); }
// de twee personages naast de tafel
function B13_mensen(ctx, t, o = {}) { const { noor = {}, visser = {} } = o;
  persoon(ctx, 'visser', 1755, 870, 600, Object.assign({ outfit: 'practicum', kijk: -1, t, uit: 'neutraal' }, visser));
  return persoon(ctx, 'noor', 165, 870, 590, Object.assign({ kijk: 1, t, uit: 'neutraal' }, noor)); }

// personage dat met gebogen arm (IK) naar een punt reikt; doel wordt binnen bereik gehouden. Geeft het handpunt terug.
function B13_reik(ctx, id, x, voet, h, doel, o = {}) {
  const P = CAST[id] || {}, kijk = o.kijk || 1, hh = h * (P.lengte || 1) / (P.kop || 6.1), top = voet - h * (P.lengte || 1);
  const sw = hh * (P.schouderK || (P.leeftijd > 30 ? 1.95 : 1.8)), sx = x + kijk * sw * 0.4, sy = top + hh * 1.67, L = hh * 2.52 * (P.armK || 1) * 0.86;
  let dx = doel.x - sx, dy = doel.y - sy; const d = Math.hypot(dx, dy); if (d > L) { dx *= L / d; dy *= L / d; }
  const hand = { x: sx + dx, y: sy + dy };
  const r = persoon(ctx, id, x, voet, h, Object.assign({}, o, { pose: 'handdruk', hand }));
  return (r && r.handR) || hand; }
