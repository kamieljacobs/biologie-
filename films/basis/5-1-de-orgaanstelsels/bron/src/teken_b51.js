// Basis biologie 5.1 · De orgaanstelsels — eigen tekenhulpen (v1.0, 10 dec 2026).
// Gebruikt de gedeelde reekstekeningen van blok 5 (lichaamOrganen, b5Hersenen; teken_basis.js) en lib_cast.js.

function B51_laag(ctx, a, fn) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function B51_fase(t, t0, t1, d = 0.4) { return ramp(t, t0, d) * (1 - ramp(t, t1 - d, d)); }
const B51_UIT = () => typeof state !== 'undefined' && state.vragen === 'uit';
// antwoordregel; bij Vragen uit alleen de inhoud (zonder 'antwoord x:')
function B51_antw(ctx, s, a = 1) { if (B51_UIT()) s = s.replace(/^antwoord [abc]:\s*/i, ''); regel(ctx, s, 840, 130, a, C.groen, 40, 'left', 700); }

// ---------- de zes stelsels: kleur, naam, taak (kolom rechts) ----------
const B51_ST = {
  zenuw:   { naam: 'zenuwstelsel', taak: 'snelle signalen', kleur: '#E9E3D6', acc: C.goud },
  adem:    { naam: 'ademhalingsstelsel', taak: 'zuurstof erin, CO₂ eruit', kleur: '#8CC3DE', acc: C.teal },
  bloed:   { naam: 'bloedsomloop', taak: 'vervoer', kleur: '#D9544A', acc: '#D9544A' },
  spijs:   { naam: 'spijsverteringsstelsel', taak: 'eten klein maken en opnemen', kleur: '#D9AE6A', acc: C.oker },
  uitsch:  { naam: 'uitscheidingsstelsel', taak: 'afval uit het bloed', kleur: '#6FAF84', acc: '#6FAF84' },
  hormoon: { naam: 'hormoonstelsel', taak: 'regelen met stoffen in het bloed', kleur: '#B5A8DD', acc: C.paars } };
const B51_VOLG = ['zenuw', 'adem', 'bloed', 'spijs', 'uitsch', 'hormoon'];
const B51_KOL = { x: 1180, y0: 118, w: 640, h: 96, gap: 18 };
// klein pictogram per stelsel in een rondje (geen tekst)
function B51_icoon(ctx, id, x, y, r, col) { ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(2, r * 0.12); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (id === 'zenuw') { ctx.beginPath(); ctx.moveTo(x - r * 0.5, y - r * 0.55); ctx.lineTo(x + r * 0.05, y - r * 0.05); ctx.lineTo(x - r * 0.15, y + r * 0.05); ctx.lineTo(x + r * 0.5, y + r * 0.6); ctx.stroke(); }
  else if (id === 'adem') { ctx.beginPath(); ctx.moveTo(x, y - r * 0.6); ctx.lineTo(x, y - r * 0.1); ctx.stroke(); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + s * r * 0.33, y + r * 0.2, r * 0.26, r * 0.42, s * 0.15, 0, 6.283); ctx.stroke(); } }
  else if (id === 'bloed') { ctx.beginPath(); ctx.moveTo(x, y + r * 0.55); ctx.bezierCurveTo(x - r * 0.9, y - r * 0.1, x - r * 0.35, y - r * 0.75, x, y - r * 0.3); ctx.bezierCurveTo(x + r * 0.35, y - r * 0.75, x + r * 0.9, y - r * 0.1, x, y + r * 0.55); ctx.fill(); }
  else if (id === 'spijs') { ctx.beginPath(); ctx.moveTo(x - r * 0.1, y - r * 0.6); ctx.lineTo(x - r * 0.1, y - r * 0.3); ctx.bezierCurveTo(x - r * 0.1, y - r * 0.1, x + r * 0.55, y - r * 0.35, x + r * 0.45, y + r * 0.1); ctx.bezierCurveTo(x + r * 0.35, y + r * 0.5, x - r * 0.45, y + r * 0.45, x - r * 0.3, y + r * 0.1); ctx.stroke(); }
  else if (id === 'uitsch') { for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + s * r * 0.38, y - r * 0.2, r * 0.2, r * 0.32, 0, 0, 6.283); ctx.fill(); } ctx.beginPath(); ctx.arc(x, y + r * 0.45, r * 0.18, 0, 6.283); ctx.fill(); }
  else if (id === 'hormoon') { for (let k = 0; k < 5; k++) { const an = k * 1.257 + 0.3; ctx.beginPath(); ctx.arc(x + Math.cos(an) * r * 0.42, y + Math.sin(an) * r * 0.42, r * 0.13, 0, 6.283); ctx.fill(); } ctx.beginPath(); ctx.arc(x, y, r * 0.16, 0, 6.283); ctx.fill(); }
  ctx.restore(); }
// één kaartje; v 0..1 = hoe ver het binnen is, o.licht 0..1, o.taak 0..1, o.grijs, o.dim
function B51_kaartje(ctx, id, x, y, o = {}) { const S = B51_ST[id], K = B51_KOL, v = o.v == null ? 1 : o.v; if (v <= 0.01) return;
  const dx = (1 - ease(v)) * 120, grijs = o.grijs, col = grijs ? '#6B7385' : S.acc, L = o.licht || 0;
  ctx.save(); ctx.globalAlpha *= ease(v) * (o.dim == null ? 1 : o.dim); const X = x + dx;
  roundRect(ctx, X, y, K.w, K.h, 16); shape(ctx, rgba('#0D1420', 0.9), L > 0.01 ? C.goud : rgba(col, 0.8), L > 0.01 ? 2 + 2 * L : 2);
  ctx.beginPath(); ctx.arc(X + 56, y + K.h / 2, 32, 0, 6.283); ctx.fillStyle = rgba(grijs ? '#6B7385' : S.kleur, 0.22); ctx.fill();
  B51_icoon(ctx, id, X + 56, y + K.h / 2, 30, grijs ? '#8A92A3' : S.kleur);
  const tk = o.taak || 0; text(ctx, S.naam, X + 104, y + (tk > 0.01 ? 44 : 60), fTekst(38, 700), grijs ? '#8A92A3' : C.text, 'left');
  if (tk > 0.01) B51_laag(ctx, tk, () => text(ctx, S.taak, X + 104, y + 82, fTekst(28, 500), grijs ? '#6B7385' : col, 'left'));
  ctx.restore(); }
// lege plek in de kolom (gestippeld)
function B51_plek(ctx, y, a = 1) { if (a <= 0.01) return; const K = B51_KOL; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([10, 10]); roundRect(ctx, K.x, y, K.w, K.h, 16); ctx.strokeStyle = rgba('#8FA0B5', 0.45); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
// de kolom: V = {id: v}, L = {id: licht}, opties: taak (0..1 voor allemaal), dim (voor niet-lichtende), plekken (0..1)
function B51_kolom(ctx, V, o = {}) { const K = B51_KOL;
  B51_VOLG.forEach((id, i) => { const y = K.y0 + i * (K.h + K.gap); B51_plek(ctx, y, (o.plekken == null ? 1 : o.plekken) * (1 - ease(V[id] || 0)));
    B51_kaartje(ctx, id, K.x, y, { v: V[id] || 0, licht: (o.L || {})[id] || 0, taak: o.taak || 0, dim: (o.L && o.dimRest != null && !(o.L[id] > 0.01)) ? o.dimRest : 1 }); }); }

// ---------- het lichaam (vast in alle schema-scènes): leerling 1,65 m = 780 px, 1 cm ≈ 4,7 px; HH = 106,8 px ----------
const B51_B = { cx: 620, yb: 872, h: 780 };
function B51_lichaam(ctx, t, o = {}) { return lichaamOrganen(ctx, B51_B.cx, B51_B.yb, B51_B.h, Object.assign({ t, hoofd: 'dicht', wie: 'noor' }, o)); }
// punt in lichaamscoördinaten (eenheden HH, zoals in teken_basis.js)
function B51_P(x, y) { const HH = B51_B.h / 7.3, top = B51_B.yb - B51_B.h; return [B51_B.cx + x * HH, top + y * HH]; }
// warme gloed op de dijspieren (koraal, rustig pulserend)
function B51_beenGloed(ctx, a, t, col = C.koraal) { if (a <= 0.01) return; const HH = B51_B.h / 7.3; ctx.save(); ctx.globalAlpha *= a * (0.8 + 0.2 * Math.sin(t * 4));
  for (const s of [-1, 1]) { const [x, y] = B51_P(s * 0.34, 4.75); ctx.beginPath(); ctx.ellipse(x, y, 0.27 * HH, 0.75 * HH, s * -0.04, 0, 6.283); ctx.fillStyle = rgba(col, 0.38); ctx.fill(); ctx.strokeStyle = rgba(col, 0.9); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore(); }
// goud flitsje langs een pad van punten (u 0..1)
function B51_flits(ctx, pts, u, a = 1) { if (a <= 0.01 || u <= 0 || u >= 1.05) return; const D = _b5dicht(pts, 10), L = _b5len(D); const [x, y] = _b5op(D, L, clamp(u, 0, 1));
  ctx.save(); ctx.globalAlpha *= a; const tr = []; for (let k = 0; k <= 10; k++) tr.push(_b5op(D, L, clamp(u - k * 0.012, 0, 1))); _b5lijn(ctx, tr, rgba(C.goud, 0.7), 7);
  ctx.beginPath(); ctx.arc(x, y, 11, 0, 6.283); ctx.fillStyle = C.goud; ctx.fill(); ctx.restore(); }
// stipjes die langs een pad meestromen (lus)
function B51_stroom(ctx, pts, n, t, snel, col, r, a = 1, rand = null) { if (a <= 0.01) return; const D = _b5dicht(pts, 10), L = _b5len(D);
  ctx.save(); ctx.globalAlpha *= a; for (let k = 0; k < n; k++) { const u = (t * snel + k / n) % 1; const [x, y] = _b5op(D, L, u); const fa = Math.min(1, u * 8, (1 - u) * 8); ctx.globalAlpha = a * fa; _b5stip(ctx, x, y, r, col, rand); } ctx.restore(); }

// ---------- spreekballon met staartje (wat een personage hardop zegt) ----------
function B51_spreek(ctx, x, y, w, h, regels, tx, ty, a = 1, px = 38) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F2F2EE';
  roundRect(ctx, x, y, w, h, 22); ctx.fill(); const bx = clamp(tx, x + 40, x + w - 40); ctx.beginPath(); ctx.moveTo(bx - 20, y + h - 2); ctx.lineTo(tx, ty); ctx.lineTo(bx + 20, y + h - 2); ctx.closePath(); ctx.fill();
  const R = Array.isArray(regels) ? regels : [regels]; R.forEach((s, i) => text(ctx, s, x + w / 2, y + h / 2 + px * 0.35 + (i - (R.length - 1) / 2) * px * 1.22, fTekst(px, 700), '#121A26', 'center')); ctx.restore(); }
function B51_kaart(ctx, x, y, w, h, a = 1, rand = C.line) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba('#0D1420', 0.92), rgba(rand, 0.9), 2); ctx.restore(); }

// ---------- gymzaal (Macro): 1 m = 315 px, vloer op y 840 ----------
function B51_gymzaal(ctx, o = {}) { const vy = 840, sh = o.schuif || 0; ctx.save();
  ctx.fillStyle = '#26324A'; ctx.fillRect(0, 0, W, vy); // muur
  ctx.fillStyle = '#2C3A55'; ctx.fillRect(0, vy - 260, W, 260); // lambrisering
  // wandrekken (± 2,6 m hoog = 820 px; staan op de vloer), schuiven mee met de camera
  for (let i = -1; i < 7; i++) { const x = ((i * 520 - sh) % 3120 + 3120) % 3120 - 300; if (x < -300 || x > W + 100) continue;
    ctx.strokeStyle = '#8A6A48'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, vy); ctx.lineTo(x, vy - 820); ctx.moveTo(x + 260, vy); ctx.lineTo(x + 260, vy - 820); ctx.stroke();
    ctx.lineWidth = 7; ctx.strokeStyle = '#A9855C'; for (let k = 1; k < 16; k++) { ctx.beginPath(); ctx.moveTo(x, vy - k * 50); ctx.lineTo(x + 260, vy - k * 50); ctx.stroke(); } }
  ctx.fillStyle = '#B98C5A'; ctx.fillRect(0, vy, W, H - vy); // houten vloer
  ctx.strokeStyle = rgba('#8A6238', 0.6); ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = ((i * 120 - sh * 1.0) % 4800 + 4800) % 4800 - 200; ctx.beginPath(); ctx.moveTo(x, vy); ctx.lineTo(x - 60, H); ctx.stroke(); }
  ctx.strokeStyle = '#E8E2D0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, vy + 26); ctx.lineTo(W, vy + 26); ctx.stroke(); // lijn op de vloer
  ctx.restore(); }
// kantine (Macro): 1 m = 300 px; tafel 75 cm hoog
function B51_kantine(ctx, x0, y0, w, h) { ctx.save(); roundRect(ctx, x0, y0, w, h, 16); ctx.clip();
  ctx.fillStyle = '#2E3A52'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = '#3B4A66'; ctx.fillRect(x0, y0 + h * 0.78, w, h * 0.22);
  ctx.fillStyle = '#5A7090'; ctx.fillRect(x0 + 30, y0 + 30, w * 0.32, h * 0.3); ctx.strokeStyle = '#C8D0DA'; ctx.lineWidth = 5; ctx.strokeRect(x0 + 30, y0 + 30, w * 0.32, h * 0.3);
  ctx.restore(); roundRect(ctx, x0, y0, w, h, 16); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke(); }
// boterham ± 10 cm (s px per cm); banaan ± 18 cm
function B51_boterham(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const w = 10 * s, h = 9 * s;
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 2.2 * s); shape(ctx, '#C88A4A', null); roundRect(ctx, x - w / 2 + 0.8 * s, y - h / 2 + 0.8 * s, w - 1.6 * s, h - 1.6 * s, 1.8 * s); shape(ctx, '#F0D9A6', null);
  ctx.fillStyle = '#F2C94C'; ctx.fillRect(x - w / 2 + 1 * s, y - 1 * s, w - 2 * s, 2 * s); ctx.restore(); }
function B51_banaan(ctx, x, y, s, a = 1, rot = -0.4, gepeld = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  const L = 18 * s, d = 3.6 * s; ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.quadraticCurveTo(0, d * 1.6, L / 2, 0); ctx.quadraticCurveTo(0, d * 1.6 - d * 1.9, -L / 2, 0); ctx.closePath(); ctx.fillStyle = '#F2C94C'; ctx.fill(); ctx.strokeStyle = '#C9A23A'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#5A4630'; ctx.beginPath(); ctx.arc(L / 2, 0, 0.5 * s, 0, 6.283); ctx.fill();
  if (gepeld > 0.01) { ctx.fillStyle = '#F6EBC8'; ctx.beginPath(); ctx.ellipse(-L / 2 + 1.5 * s, -0.2 * d, 1.8 * s * gepeld + 0.5, d * 0.45, -0.3, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#E8C442'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-L / 2 - 1.2 * s * gepeld, k * 1.4 * s * gepeld, 2.4 * s * gepeld + 0.5, 0.7 * s, k * 0.8, 0, 6.283); ctx.fill(); } }
  ctx.restore(); }
// drinkfles (icoon, niet op schaal; in een kaartje)
function B51_fles(ctx, x, y, s, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 14 * s, y - 40 * s, 28 * s, 70 * s, 8 * s); shape(ctx, rgba('#8CC3DE', 0.35), '#8CC3DE', 2);
  ctx.fillStyle = rgba('#8CC3DE', 0.6); ctx.fillRect(x - 12 * s, y - 10 * s, 24 * s, 38 * s); roundRect(ctx, x - 8 * s, y - 52 * s, 16 * s, 13 * s, 3 * s); shape(ctx, '#5BA4C9', null); ctx.restore(); }
// hartslaglijn (snel) in een kaartje
function B51_hartslag(ctx, x, y, w, h, t, bpm, a = 1) { if (a <= 0.01) return; B51_kaart(ctx, x, y, w, h, a); ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x + 8, y + 8, w - 16, h - 16); ctx.clip();
  ctx.strokeStyle = C.koraal; ctx.lineWidth = 4; ctx.beginPath(); const per = 60 / bpm, pxs = 160;
  for (let i = 0; i <= w; i += 3) { const tt = t - (w - i) / pxs; const ph = ((tt % per) + per) % per / per; let v = 0; if (ph < 0.06) v = Math.sin(ph / 0.06 * Math.PI) * 0.15; else if (ph > 0.1 && ph < 0.13) v = -0.2; else if (ph >= 0.13 && ph < 0.17) v = 1; else if (ph >= 0.17 && ph < 0.21) v = -0.35;
    const X = x + i, Y = y + h * 0.6 - v * h * 0.4; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore();
  circ(ctx, x + w - 24, y + 24, 7 + 2 * Math.max(0, Math.sin(t * 6.283 / per)), C.koraal); }
// ademwolkjes bij de mond (hijgen)
function B51_adem(ctx, x, y, t, a = 1, dir = 1) { if (a <= 0.01) return; ctx.save(); for (let k = 0; k < 3; k++) { const ph = (t * 1.6 + k / 3) % 1; ctx.globalAlpha = a * (1 - ph) * 0.9; ctx.strokeStyle = '#E8EEF4'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x + dir * (18 + ph * 70), y - ph * 18, 10 + ph * 20, dir > 0 ? -1.2 : 1.94, dir > 0 ? 1.2 : 4.34); ctx.stroke(); } ctx.restore(); }
// blos op de wangen (warm): o = het {hoofd:{x,y,r}} dat persoon() teruggeeft
function B51_blos(ctx, r, a = 1) { if (a <= 0.01 || !r || !r.hoofd) return; const { x, y } = r.hoofd, rr = r.hoofd.r || 30; ctx.save(); ctx.globalAlpha *= a * 0.85;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + s * rr * 0.5, y + rr * 0.3, rr * 0.26, rr * 0.16, 0, 0, 6.283); ctx.fillStyle = '#E06A6A'; ctx.fill(); } ctx.restore(); }
// fluitje (klein) met geluidsstreepjes
function B51_fluit(ctx, x, y, a = 1, t = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - 14, y - 7, 28, 14, 5); shape(ctx, '#C9CED6', '#8A92A3', 1.5); circ(ctx, x + 8, y + 4, 7, '#C9CED6');
  ctx.strokeStyle = C.goud; ctx.lineWidth = 3; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { const an = -0.6 + k * 0.6, r0 = 22 + 4 * Math.sin(t * 20 + k); ctx.beginPath(); ctx.moveTo(x - 16 - Math.cos(an) * r0, y + Math.sin(an) * r0); ctx.lineTo(x - 16 - Math.cos(an) * (r0 + 14), y + Math.sin(an) * (r0 + 14)); ctx.stroke(); } ctx.restore(); }
// mini-lichaam (silhouet) met één gestippelde plek (voor de vraagalinea; staat alleen in de vraagzin, valt bij Vragen uit weg)
function B51_mini(ctx, cx, yb, h, plek, letter, a = 1) { if (a <= 0.01) return; const o = lichaamOrganen(ctx, cx, yb, h, { uit: 'leeg', beweeg: false, hoofd: 'dicht', a });
  const HH = h / 7.3, top = yb - h, [px, py] = [cx + plek[0] * HH, top + plek[1] * HH]; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.arc(px, py, 0.28 * HH, 0, 6.283); ctx.strokeStyle = C.goud; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  metaText(ctx, letter, cx, yb + 2 - h - 18, C.grain, 'center', 34); return o; }
