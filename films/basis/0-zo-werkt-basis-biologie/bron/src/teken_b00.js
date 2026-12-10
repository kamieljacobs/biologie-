// Zo werkt Basis biologie — tekenhulpen (handleidingfilm). Look: Schema. Stapkleuren: kijken teal, ophalen oker, aanvullen groen, raadsel paars; goud = de stap van nu.
const B00_STAP = [
  { nr: 1, naam: 'KIJKEN', col: C.teal },
  { nr: 2, naam: 'OPHALEN', col: C.oker },
  { nr: 3, naam: 'AANVULLEN', col: C.groen },
  { nr: 4, naam: 'RAADSEL', col: C.paars }
];
const B00_BLOK = ['Wat is leven?', 'De cel', 'Stoffen van het leven', 'Energie', 'Je lichaam als systeem', 'Doorgeven', 'Samenleven', 'Werken als bioloog'];

function b00Kaart(ctx, x, y, w, h, col, a = 1, lw = 3, fill = rgba(C.fill, 0.92)) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x, y, w, h, 18); shape(ctx, fill, col, lw); ctx.restore(); }
function b00Slot(ctx, x, y, s, col, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.arc(x, y - 14 * s, 15 * s, Math.PI, 0); ctx.lineTo(x + 15 * s, y - 2 * s); ctx.moveTo(x - 15 * s, y - 14 * s); ctx.lineTo(x - 15 * s, y - 2 * s); ctx.stroke(); roundRect(ctx, x - 24 * s, y - 4 * s, 48 * s, 36 * s, 7 * s); shape(ctx, col, null); ctx.restore(); }
function b00Laptop(ctx, x, y, w, a = 1, fn = null) { // x = midden, y = onderkant (tafelblad); scherm naar de kijker
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const h = w * 0.6, x0 = x - w / 2, y0 = y - h - 22;
  roundRect(ctx, x0, y0, w, h, 16); shape(ctx, '#0D1420', '#9AA3B2', 4);
  const sx = x0 + 16, sy = y0 + 16, sw = w - 32, sh = h - 32; ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); ctx.fillStyle = C.bgSchema; ctx.fillRect(sx, sy, sw, sh); if (fn) fn(sx, sy, sw, sh); ctx.restore();
  ctx.beginPath(); ctx.moveTo(x0 - 40, y); ctx.lineTo(x0 + w + 40, y); ctx.lineTo(x0 + w + 18, y - 22); ctx.lineTo(x0 - 18, y - 22); ctx.closePath(); shape(ctx, '#56627E', '#9AA3B2', 3); ctx.restore(); }
// blokkentegel met drie bolletjes (bouwstenen)
function b00Tegel(ctx, x, y, w, h, nr, naam, a = 1, o = {}) { if (a <= 0.01) return; const { gl = 0, dicht = false, dots = 3, ring = 0, px = 0 } = o;
  ctx.save(); ctx.globalAlpha *= a * (dicht ? 0.45 : 1); roundRect(ctx, x, y, w, h, 16); shape(ctx, rgba(C.fill, 0.95), ring > 0.01 ? C.goud : C.line, ring > 0.01 ? 2 + 4 * ring : 2);
  const nf = fTitel(Math.round(h * 0.36)); ctx.font = nf; const nw = ctx.measureText(String(nr)).width; text(ctx, String(nr), x + 26, y + h * 0.42, nf, ring > 0.01 ? C.goud : C.text, 'left');
  const fp = px || Math.round(Math.min(30, h * 0.15)); ctx.font = fTekst(fp, 600); ctx.fillStyle = C.text; ctx.textAlign = 'left'; wrap(ctx, naam, x + 26 + nw + 16, y + h * 0.3, w - nw - 88, fp * 1.15);
  if (dots) for (let i = 0; i < dots; i++) { const rr = Math.min(14, h * 0.07); circ(ctx, x + w / 2 - (dots - 1) * rr * 1.3 + i * rr * 2.6, y + h - rr * 2.2, rr, gl > 0.5 ? C.goud : rgba(C.text2, 0.55), null); }
  if (dicht) b00Slot(ctx, x + w - 40, y + 44, 0.6, C.text2);
  ctx.restore(); }
// stapkaart: header + body (fn tekent de inhoud binnen de kaart); lit 0..1 = de stap van nu (goud rand), anders gedimd
function b00StapKaart(ctx, i, lit, a, fn, o = {}) { const S = B00_STAP[i], x = 100 + i * 440, y = 130, w = 400, h = 680, dim = o.dim == null ? 0.4 : o.dim; const al = a * (o.nodim ? 1 : dim + (1 - dim) * lit);
  ctx.save(); ctx.globalAlpha *= al; roundRect(ctx, x, y, w, h, 20); shape(ctx, rgba(C.fill, 0.95), lit > 0.01 ? C.goud : S.col, lit > 0.01 ? 3 + 4 * lit : 3);
  circ(ctx, x + 52, y + 56, 30, S.col, null); text(ctx, String(S.nr), x + 52, y + 68, fTitel(38), '#121A26', 'center'); text(ctx, S.naam, x + 100, y + 68, fTekst(34, 700), C.text, 'left');
  ctx.save(); roundRect(ctx, x, y, w, h, 20); ctx.clip(); if (fn) fn(x, y + 110, w, h - 110, S.col); ctx.restore(); ctx.restore(); }
function b00Lijnen(ctx, x, y, w, n, a = 1, col = C.text2, gap = 22, f = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ww = w * (i === n - 1 ? 0.6 : 1) * clamp(f * n - i, 0, 1); if (ww <= 1) continue; ctx.beginPath(); ctx.moveTo(x, y + i * gap); ctx.lineTo(x + ww, y + i * gap); ctx.stroke(); } ctx.restore(); }
function b00Knoop(ctx, x, y, w, h, s, gevuld, col, a = 1, px = 28) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2);
  if (gevuld) { shape(ctx, rgba(col, 0.28), col, 2.5); if (s) text(ctx, s, x, y + px * 0.35, fTekst(px, 600), C.text, 'center'); else b00Lijnen(ctx, x - w * 0.3, y, w * 0.6, 1, 1, C.text); }
  else { ctx.setLineDash([9, 7]); ctx.fillStyle = 'rgba(26,39,64,0.6)'; ctx.fill(); ctx.strokeStyle = rgba(col, 0.9); ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore(); }
function b00Muis(ctx, x, y, a = 1, klik = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const s = 1 - 0.1 * klik; ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 54); ctx.lineTo(14, 42); ctx.lineTo(26, 68); ctx.lineTo(38, 62); ctx.lineTo(26, 38); ctx.lineTo(44, 36); ctx.closePath(); shape(ctx, '#F2F2EE', '#121A26', 3); if (klik > 0.01) { ctx.strokeStyle = rgba(C.goud, 1 - klik); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 20 + 50 * klik, 0, 6.283); ctx.stroke(); } ctx.restore(); }

function b00Mix(a, b, u) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const m = (s) => Math.round(((A >> s) & 255) * (1 - u) + ((B >> s) & 255) * u); return 'rgb(' + m(16) + ',' + m(8) + ',' + m(0) + ')'; }
// ---- inhoud van de vier stapkaarten (p = voortgang 0..1 per onderdeel; standaard volledig) ----
const B00_P = { film: 1, klok: 1, vraag: 1, rij: 1, vink: 1, kr: 0, uitleg: 0, kaart: 1, h1: 0, h3: 0, f1: 1, f2: 1, model: 1, starter: 1 };
const B00B = [
  (x, y, w, h, col, p) => { roundRect(ctx_, x + 30, y + 10, w - 60, 210, 14); shape(ctx_, '#0D1420', col, 3);
    ctx_.beginPath(); const cx = x + w / 2, cy = y + 115; ctx_.moveTo(cx - 22, cy - 32); ctx_.lineTo(cx + 36, cy); ctx_.lineTo(cx - 22, cy + 32); ctx_.closePath(); shape(ctx_, col, null);
    klokje(ctx_, x + 100, y + 300, 38, 0.2 + 0.6 * p.klok, p.klok); regel(ctx_, '3–4 MIN', x + 158, y + 312, p.klok, C.text, 34, 'left', 700);
    vraagteken(ctx_, x + w / 2, y + 470, p.vraag, 170); tag(ctx_, 'RAADSEL', x + w / 2, y + 536, C.goud, p.vraag, 'center', 28); },
  (x, y, w, h, col, p) => { for (let i = 0; i < 4; i++) { const ry = y + 10 + i * 88, a = clamp(p.rij * 4 - i, 0, 1); if (a <= 0.01) continue; ctx_.save(); ctx_.globalAlpha *= a;
      roundRect(ctx_, x + 30, ry, w - 60, 68, 14); shape(ctx_, rgba('#1A2740', 0.9), col, 2.5); b00Lijnen(ctx_, x + 56, ry + 27, 190, 2, 1, C.text2, 18);
      const v = clamp(p.vink * 4 - i, 0, 1), wr = i === 2 && p.kr > 0.01; if (wr) kruis(ctx_, x + w - 66, ry + 34, 14, p.kr, C.koraal); else vink_(ctx_, x + w - 66, ry + 34, 16, v, C.groen); ctx_.restore(); }
    if (p.uitleg > 0.01) { ctx_.save(); ctx_.globalAlpha *= p.uitleg; const uy = y + 372; roundRect(ctx_, x + 30, uy, w - 60, 140, 14); shape(ctx_, rgba(C.koraal, 0.12), C.koraal, 2.5); metaText(ctx_, 'Uitleg', x + 52, uy + 40, C.koraal, 'left', 28); b00Lijnen(ctx_, x + 52, uy + 76, w - 104, 3, 1, C.text, 26); ctx_.restore(); } },
  (x, y, w, h, col, p) => { const n = [3, 2, 1]; for (let k = 0; k < 3; k++) { const a = clamp(p.kaart * 3 - k, 0, 1); if (a <= 0.01) continue; const ky = y + k * 190, hl = k === 0 ? p.h1 : k === 2 ? p.h3 : 0; ctx_.save(); ctx_.globalAlpha *= a;
      roundRect(ctx_, x + 24, ky, w - 48, 172, 14); shape(ctx_, rgba('#1A2740', 0.9), hl > 0.01 ? C.goud : col, hl > 0.01 ? 2.5 + 3 * hl : 2.5);
      const pos = [[x + 104, ky + 52], [x + 296, ky + 52], [x + 104, ky + 120], [x + 296, ky + 120]];
      for (let j = 0; j < 4; j++) b00Knoop(ctx_, pos[j][0], pos[j][1], 150, 44, '', j < n[k], col, 1);
      pijl(ctx_, x + 183, ky + 52, x + 214, ky + 52, C.text2, 1, 3, 11); pijl(ctx_, x + 104, ky + 76, x + 104, ky + 96, C.text2, 1, 3, 11); pijl(ctx_, x + 183, ky + 120, x + 214, ky + 120, C.text2, 1, 3, 11);
      ctx_.restore(); } },
  (x, y, w, h, col, p) => { roundRect(ctx_, x + 24, y, w - 48, 270, 14); shape(ctx_, rgba('#1A2740', 0.9), col, 2.5);
    regel(ctx_, 'DIT KOMT DOORDAT …', x + 46, y + 50, p.starter, lighten(C.paars, 0.4), 26, 'left', 700); b00Lijnen(ctx_, x + 46, y + 84, w - 92, 2, 1, C.text, 24, p.f1);
    regel(ctx_, 'DAARDOOR …', x + 46, y + 170, p.starter, lighten(C.paars, 0.4), 26, 'left', 700); b00Lijnen(ctx_, x + 46, y + 204, w - 92, 2, 1, C.text, 24, p.f2);
    if (p.model > 0.01) { ctx_.save(); const mh = 250 * p.model; roundRect(ctx_, x + 24, y + 300, w - 48, mh, 14); ctx_.clip(); roundRect(ctx_, x + 24, y + 300, w - 48, 250, 14); shape(ctx_, rgba(C.groen, 0.12), C.groen, 2.5);
      metaText(ctx_, 'Voorbeeld', x + 46, y + 346, C.groen, 'left', 28); b00Lijnen(ctx_, x + 46, y + 390, w - 92, 4, 1, C.text, 30); ctx_.restore(); } }
];
let ctx_ = null;
function b00Stap(ctx, i, lit, a, p, o) { ctx_ = ctx; const pp = Object.assign({}, B00_P, p || {}); b00StapKaart(ctx, i, lit, a, (x, y, w, h, col) => B00B[i](x, y, w, h, col, pp), o || {}); }
