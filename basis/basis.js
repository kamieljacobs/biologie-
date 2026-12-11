/* Basis biologie: bouwsteenpagina, blokkaart en voortgang (Kamiel 9–10 dec 2026, basis/ONTWERP.md).
   bouwsteen.html?b=2-1  → leest data/2-1.json: stap 1 film, stap 2 ophalen (4 meerkeuze), stap 3 aanvulkaarten in 3 lagen
                            (js/oefenen.js, soort schema of puzzel), stap 4 raadsel (soort uitleg, met zinsstarters).
   blok.html?b=2         → leest data/blok-2.json: blokkaart in 3 lagen.
   index.html            → BasisVoortgang.toon(): niveau per bouwsteen.
   Voortgang (alleen op dit apparaat): localStorage 'basis-voortgang' = {'2-1': {film, ophalen:{k: eerste keuze goed?},
   gekozen:{k: index}, lagen:{1:true,…}, raadsel}, 'blok-2': {lagen:{…}}}.
   Niveau = beheersing, geen punten: Gestart → Basis (ophalen ≥ 3 van 4 in één keer goed) → Gevorderd (+ kaart 2)
   → Expert (+ kaart 3 en het raadsel opgelost). Antwoorden van de opdrachten zelf bewaart oefenen.js onder 'basis:<id>:'. */
(function () {
  'use strict';
  var SL = 'basis-voortgang';
  var ROOT = '../';
  function lees() { try { return JSON.parse(localStorage.getItem(SL) || '{}') || {}; } catch (e) { return {}; } }
  function schrijf(v) { try { localStorage.setItem(SL, JSON.stringify(v)); } catch (e) {} }
  function stand(id) { var v = lees(); return v[id] || {}; }
  function zet(id, fn) { var v = lees(); v[id] = v[id] || {}; fn(v[id]); schrijf(v); bijwerken(); }
  function gezienFilm(href) { try { var g = JSON.parse(localStorage.getItem('gezien') || '{}'); return !!g[href]; } catch (e) { return false; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  var NIVEAUS = ['Nog niet begonnen', 'Gestart', 'Basis', 'Gevorderd', 'Expert'];
  function niveau(id, filmHref) {
    var s = stand(id), o = s.ophalen || {}, l = s.lagen || {};
    var eerste = Object.keys(o).filter(function (k) { return o[k]; }).length;
    var film = s.film || (filmHref && gezienFilm(filmHref));
    var basis = eerste >= 3;
    if (basis && l[2] && l[3] && s.raadsel) return 4;
    if (basis && l[2]) return 3;
    if (basis) return 2;
    if (film || Object.keys(o).length || Object.keys(l).length || s.raadsel) return 1;
    return 0;
  }
  function meter(n, kort) {
    var h = '<span class="bs-meter" role="img" title="' + NIVEAUS[n] + '" aria-label="Niveau: ' + NIVEAUS[n] + '">';
    for (var i = 1; i <= 4; i++) h += '<i class="' + (i <= n ? 'aan' : '') + '"></i>';
    return h + '</span>' + (kort ? '' : '<span class="bs-niveau n' + n + '">' + NIVEAUS[n] + '</span>');
  }

  var BIJWERK = [];
  function bijwerken() { BIJWERK.forEach(function (f) { try { f(); } catch (e) {} }); }

  /* ---------- stap 2: ophalen ---------- */
  function ophalen(d, doos) {
    var s = stand(d.id), gekozen = s.gekozen || {};
    var lijst = el('ol', 'bs-mc');
    d.ophalen.forEach(function (q, k) {
      var li = el('li', 'bs-vraag');
      li.appendChild(el('p', 'bs-vraagtekst', esc(q.vraag)));
      var opts = el('div', 'bs-opties');
      var terug = el('p', 'bs-terug'); terug.setAttribute('aria-live', 'polite');
      q.opties.forEach(function (o, j) {
        var b = el('button', 'bs-optie', '<b>' + 'ABC'[j] + '</b><span>' + esc(o.t) + '</span>'); b.type = 'button';
        b.addEventListener('click', function () {
          var goed = j === q.goed;
          zet(d.id, function (v) {
            v.ophalen = v.ophalen || {}; v.gekozen = v.gekozen || {};
            if (!(k in v.ophalen)) v.ophalen[k] = goed; // alleen de eerste keuze telt
            v.gekozen[k] = j;
          });
          toon(j);
        });
        opts.appendChild(b);
      });
      function toon(j) {
        Array.prototype.forEach.call(opts.children, function (b, i) { b.classList.toggle('goed', i === j && j === q.goed); b.classList.toggle('fout', i === j && j !== q.goed); b.setAttribute('aria-pressed', i === j ? 'true' : 'false'); });
        var o = q.opties[j];
        terug.className = 'bs-terug ' + (j === q.goed ? 'goed' : 'fout');
        terug.innerHTML = (j === q.goed ? '<b>Goed.</b> ' : '<b>Nog niet.</b> ') + esc(o.uitleg.replace(/^Goed\.?\s*/, '')) + (j === q.goed ? '' : ' Probeer het nog eens.');
      }
      li.appendChild(opts); li.appendChild(terug); lijst.appendChild(li);
      if (k in gekozen) toon(gekozen[k]);
    });
    doos.appendChild(lijst);
    var score = el('p', 'bs-score'); doos.appendChild(score);
    var wis = el('button', 'knop stil klein', 'Opnieuw'); wis.type = 'button';
    wis.addEventListener('click', function () { zet(d.id, function (v) { delete v.gekozen; delete v.ophalen; }); doos.innerHTML = ''; BIJWERK = BIJWERK.filter(function (f) { return f.ophalen !== d.id; }); ophalen(d, doos); bijwerken(); });
    doos.appendChild(wis);
    var bw = function () {
      var o = stand(d.id).ophalen || {}, n = Object.keys(o).length, g = Object.keys(o).filter(function (k) { return o[k]; }).length;
      score.textContent = n < d.ophalen.length ? 'Beantwoord: ' + n + ' van ' + d.ophalen.length + '.' :
        g + ' van de ' + d.ophalen.length + ' in één keer goed. ' + (d.terugblik === true ? (g === d.ophalen.length ? 'Mooi: dat zit er nog in.' : 'Lees de uitleg bij de fouten. Twijfel je, kijk dan die film nog even terug.') : (g >= 3 ? 'Mooi: je hebt de basis te pakken.' : 'Lees de uitleg bij de fouten, of kijk de film nog eens. Klik daarna op Opnieuw om het nog een keer te proberen.'));
    };
    bw.ophalen = d.id; BIJWERK.push(bw);
  }

  /* ---------- stap 3: aanvulkaarten in lagen ---------- */
  function lagen(d, doos, sleutelId) {
    var stapel = el('div', 'bs-stapel'); doos.appendChild(stapel);
    var tabs = el('div', 'bs-tabs'); tabs.setAttribute('role', 'tablist');
    var panelen = el('div', 'bs-panelen');
    stapel.appendChild(tabs); stapel.appendChild(panelen);
    var kaarten = [];
    d.lagen.forEach(function (o, k) {
      var nr = k + 1;
      var tab = el('button', 'bs-tab', '<span class="n">' + nr + '</span><span class="t">' + esc(o.titel.replace(/^(Kaart|Laag) \d · /, '')) + '</span><span class="v" aria-hidden="true">✓</span>');
      tab.type = 'button'; tab.setAttribute('role', 'tab');
      var paneel = el('div', 'bs-paneel'); paneel.setAttribute('role', 'tabpanel');
      var m = window.BKOefenen.kaart(o); m.kaart.open = true;
      m.kaart.querySelector('summary').addEventListener('click', function (e) { e.preventDefault(); });
      paneel.appendChild(m.kaart);
      var slot = el('div', 'bs-slot', '<p>Maak eerst kaart ' + k + '. Dan weet je zeker dat je klaar bent voor deze kaart.</p>');
      var toch = el('button', 'knop stil klein', 'Toch openen'); toch.type = 'button';
      toch.addEventListener('click', function () { paneel.classList.add('open-toch'); paneel.classList.remove('dicht'); m.bouw(); });
      slot.appendChild(toch); paneel.appendChild(slot);
      var pogingen = 0;
      paneel.addEventListener('oe-resultaat', function (e) {
        if (!e.detail) return;
        if (e.detail.klaar) { zet(sleutelId, function (v) { v.lagen = v.lagen || {}; v.lagen[nr] = true; }); paneel.classList.add('toon-sleutel'); return; }
        if (o.soort !== 'schema') return;
        pogingen++;
        if (pogingen >= 2 && !paneel.querySelector('.bs-sleutel')) {
          var sk = el('button', 'knop stil klein bs-sleutel', 'Laat de goede antwoorden zien'); sk.type = 'button';
          sk.addEventListener('click', function () { paneel.classList.add('toon-sleutel'); sk.remove(); });
          var kn = paneel.querySelector('.oe-knoppen'); (kn || paneel).appendChild(sk);
        }
      });
      tab.addEventListener('click', function () { kies(k); });
      tabs.appendChild(tab); panelen.appendChild(paneel);
      kaarten.push({ tab: tab, paneel: paneel, m: m, nr: nr });
    });
    function kies(k) {
      kaarten.forEach(function (c, i) { c.tab.setAttribute('aria-selected', i === k ? 'true' : 'false'); c.paneel.hidden = i !== k; });
      var c = kaarten[k], l = stand(sleutelId).lagen || {};
      var vrij = k === 0 || l[k] || c.paneel.classList.contains('open-toch');
      c.paneel.classList.toggle('dicht', !vrij);
      if (vrij) c.m.bouw();
    }
    BIJWERK.push(function () {
      var l = stand(sleutelId).lagen || {};
      kaarten.forEach(function (c) { c.tab.classList.toggle('klaar', !!l[c.nr]); });
    });
    var l0 = stand(sleutelId).lagen || {}, start = 0;
    while (start < kaarten.length - 1 && l0[start + 1]) start++;
    kies(start);
    // na 'klaar' naar de volgende kaart wijzen
    panelen.addEventListener('oe-resultaat', function (e) {
      if (!e.detail || !e.detail.klaar) return;
      kaarten.forEach(function (c, i) {
        if (!c.paneel.hidden && i < kaarten.length - 1 && !c.paneel.querySelector('.bs-verder')) {
          var v = el('button', 'knop klein bs-verder', 'Goed gedaan! Naar kaart ' + (i + 2) + ' →'); v.type = 'button';
          v.addEventListener('click', function () { kies(i + 1); stapel.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
          c.paneel.appendChild(v);
        }
      });
    });
  }

  /* ---------- stap 4: raadsel ---------- */
  function raadsel(d, doos) {
    var r = d.raadsel;
    doos.appendChild(el('blockquote', 'bs-raadsel', esc(r.tekst)));
    var m = window.BKOefenen.kaart(r.oefening); m.kaart.open = true;
    m.kaart.querySelector('summary').addEventListener('click', function (e) { e.preventDefault(); });
    doos.appendChild(m.kaart); m.bouw();
    var veld = m.kaart.querySelector('textarea');
    if (veld && r.zinsstarters) {
      var rij = el('div', 'bs-starters', '<span class="mono">Zinsstarters · tik om te gebruiken</span>');
      r.zinsstarters.forEach(function (z) {
        var b = el('button', 'bs-starter', esc(z)); b.type = 'button';
        b.addEventListener('click', function () {
          var t = z.replace(/\s*…\s*$/, ' ');
          veld.value = (veld.value.trim() ? veld.value.replace(/\s*$/, ' ') : '') + t;
          veld.dispatchEvent(new Event('input', { bubbles: true })); veld.focus();
          veld.setSelectionRange(veld.value.length, veld.value.length);
        });
        rij.appendChild(b);
      });
      veld.parentNode.insertBefore(rij, veld);
    }
    // oefenen.js stuurt buiten Klas live geen event bij 'Leg het uit': meet het zelf bij de knop
    var meld = el('p', 'bs-terug'); m.kaart.querySelector('.oe-inhoud').appendChild(meld);
    m.kaart.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a="bekijk"]'); if (!b || !veld) return;
      var n = veld.value.trim().split(/\s+/).filter(Boolean).length;
      var tekst = veld.value.toLowerCase(), begr = (r.oefening.begrippen || []).filter(function (b) { return (b.varianten || [b.naam]).some(function (v) { return tekst.indexOf(String(v).toLowerCase()) >= 0; }); }).length;
      if (n >= 12 && begr === 0) { meld.className = 'bs-terug fout'; meld.innerHTML = '<b>Gebruik de begrippen.</b> Er staat nog geen van de begrippen hierboven in je uitleg.'; return; }
      if (n >= 12) { zet(d.id, function (v) { v.raadsel = true; }); meld.className = 'bs-terug goed'; meld.innerHTML = '<b>Opgeslagen.</b> Vergelijk je uitleg met het voorbeeld en vink af wat je al hebt.'; }
      else { meld.className = 'bs-terug fout'; meld.innerHTML = '<b>Nog wat kort.</b> Schrijf minstens twee zinnen (± 12 woorden).'; }
    });
  }

  function stapKop(nr, titel, sub) {
    return '<header class="bs-stapkop"><span class="bs-stapnr">' + nr + '</span><div><h2>' + esc(titel) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div><span class="bs-vink" aria-hidden="true">✓</span></header>';
  }

  function bouwsteen(d, hier) {
    document.title = d.code + ' ' + d.titel + ' · Basis biologie';
    var filmHref = ROOT + d.film.href;
    var kop = el('header', 'tool-kop');
    kop.innerHTML = '<div class="mono">Basis biologie · Blok ' + d.blok + ' ' + esc(d.blokTitel) + ' · Bouwsteen ' + d.code + '</div>' +
      '<h1>' + esc(d.titel) + '</h1><p>' + esc(d.intro) + '</p><div class="bs-stand" data-stand></div>';
    kop.classList.add('met-ico');
    kop.insertAdjacentHTML('afterbegin', '<img class="bs-kopico" src="' + ROOT + 'img/kunst/basis/' + d.id + '.webp" alt="" onerror="this.remove()">');
    hier.appendChild(kop);

    var tb = null;
    if (d.terugblik) { // ONTWERP: het volgende blok start met 3 ophaalvragen uit een eerder blok (telt niet mee)
      tb = el('section', 'bs-stap bs-terugblik', stapKop('↺', 'Opwarmen: ' + d.terugblik.titel.replace(/^Eerst even terug:\s*/i, 'terug naar '), d.terugblik.tekst));
      var dt = el('div', 'bs-inhoud oe-blok'); tb.appendChild(dt); hier.appendChild(tb);
      ophalen({ id: d.id + '-terugblik', terugblik: true, ophalen: d.terugblik.vragen }, dt);
    }
    var s1 = el('section', 'bs-stap', stapKop(1, 'Kijken', 'Een film van ' + d.film.duur.replace('± ', 'ongeveer ') + '. Aan het eind krijg je een raadsel. Dat los je in stap 4 op.'));
    var f = el('div', 'bs-film');
    f.innerHTML = '<a class="knop" href="' + esc(filmHref) + '" data-film>▶ Bekijk de film</a><span class="bs-filmtitel">' + esc(d.film.titel) + '</span>';
    f.querySelector('[data-film]').addEventListener('click', function () { zet(d.id, function (v) { v.film = true; }); });
    s1.appendChild(f);
    if (d.meer && d.meer.length) {
      var meer = el('div', 'bs-meer', '<span class="mono">Wil je meer?</span>');
      d.meer.forEach(function (m) { meer.appendChild(el('p', '', '<a href="' + esc(ROOT + m.href) + '">' + esc(m.titel) + '</a> · ' + esc(m.tekst))); });
      s1.appendChild(meer);
    }
    hier.appendChild(s1);

    var s2 = el('section', 'bs-stap', stapKop(2, 'Ophalen', 'Vier vragen over de film. Kies een antwoord en lees de uitleg. Alleen je eerste keuze telt voor je niveau.'));
    var d2 = el('div', 'bs-inhoud'); s2.appendChild(d2); hier.appendChild(s2);

    var s3 = el('section', 'bs-stap', stapKop(3, 'Aanvullen', 'Drie kaarten. Op kaart 1 is bijna alles gegeven, op kaart 3 doe je het helemaal zelf.'));
    var d3 = el('div', 'bs-inhoud'); s3.appendChild(d3); hier.appendChild(s3);

    var s4 = el('section', 'bs-stap', stapKop(4, 'Raadsel oplossen', 'Het raadsel uit het eind van de film. Leg in twee of drie zinnen uit hoe het zit.'));
    var d4 = el('div', 'bs-inhoud'); s4.appendChild(d4); hier.appendChild(s4);

    var blok = window.BKOefenen.blok(hier, { sleutel: 'basis:' + d.id + ':' });
    blok.remove();
    [d2, d3, d4].forEach(function (x) { x.classList.add('oe-blok'); });
    ophalen(d, d2);
    lagen(d, d3, d.id);
    raadsel(d, d4);
    // licht/donker van de oefenkaarten volgt de pagina
    function thema() { var licht = document.documentElement.getAttribute('data-theme') === 'light'; [d2, d3, d4].forEach(function (x) { x.classList.toggle('oe-licht', licht); }); }
    thema(); new MutationObserver(thema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // stappenbalk: één stap tegelijk in beeld (Kamiel 11 dec 2026: niet eerst de film en dan lang scrollen)
    var stappen = (tb ? [{ s: tb, nr: '↺', naam: 'Opwarmen', kort: 'Opwarmen', id: 'opwarmen' }] : []).concat([
      { s: s1, nr: '1', naam: 'Kijken', kort: 'Film', id: 'kijken' }, { s: s2, nr: '2', naam: 'Ophalen', kort: 'Ophalen', id: 'ophalen' },
      { s: s3, nr: '3', naam: 'Aanvullen', kort: 'Kaarten', id: 'aanvullen' }, { s: s4, nr: '4', naam: 'Raadsel', kort: 'Raadsel', id: 'raadsel' }]);
    var balk = el('nav', 'bs-tabs'); balk.setAttribute('aria-label', 'Stappen');
    stappen.forEach(function (st, i) {
      var b = el('button', 'bs-tab', '<span class="bs-tabnr">' + st.nr + '</span><span class="bs-tabnaam"><span class="lang">' + st.naam + '</span><span class="kort">' + st.kort + '</span></span><span class="bs-tabvink" aria-hidden="true">✓</span>');
      b.type = 'button'; b.addEventListener('click', function () { toon(i, true); }); st.knop = b; balk.appendChild(b);
      st.s.classList.add('bs-paneel');
      if (i < stappen.length - 1) {
        var vg = stappen[i + 1];
        var nx = el('div', 'bs-volgende', '<button type="button" class="knop">Verder: ' + (vg.nr === '↺' ? '' : 'stap ' + vg.nr + ' ') + vg.naam + ' →</button>');
        nx.querySelector('button').addEventListener('click', function () { toon(i + 1, true); });
        st.s.appendChild(nx);
      }
    });
    kop.after(balk);
    var actief = -1;
    function toon(i, scroll) {
      actief = i;
      stappen.forEach(function (st, k) { st.s.hidden = k !== i; st.knop.classList.toggle('aan', k === i); st.knop.setAttribute('aria-current', k === i ? 'step' : 'false'); });
      try { history.replaceState(history.state, '', '#' + stappen[i].id); } catch (e) {}
      window.dispatchEvent(new Event('resize'));
      if (scroll) { var y = balk.getBoundingClientRect().top + window.scrollY - 70; if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
    }
    var verder = el('nav', 'bs-verder-nav');
    var volg = (function (m) { return m && m[2] !== '3' ? m[1] + '-' + (+m[2] + 1) : null; })(/^(\d+)-([12])$/.exec(d.id) && /^(\d+)-(\d)$/.exec(d.id));
    verder.innerHTML = (volg ? '<a class="knop" href="bouwsteen.html?b=' + volg + '">Volgende bouwsteen →</a>' : '<a class="knop" href="blok.html?b=' + d.blok + '">Naar de blokkaart →</a>') +
      '<a class="knop stil" href="index.html#b' + d.blok + '">Terug naar de leerlijn</a>' +
      '<span class="bs-print">Op papier: <a href="werkbladen/' + d.id + '-werkblad.pdf">werkblad (pdf)</a> · <a href="werkbladen/' + d.id + '-antwoorden.pdf">antwoordblad</a></span>';
    hier.appendChild(verder);

    BIJWERK.push(function () {
      var st = stand(d.id), n = niveau(d.id, d.film.href), o = st.ophalen || {}, l = st.lagen || {};
      kop.querySelector('[data-stand]').innerHTML = meter(n);
      s1.classList.toggle('af', !!(st.film || gezienFilm(d.film.href)));
      s2.classList.toggle('af', Object.keys(o).filter(function (k) { return o[k]; }).length >= 3);
      s3.classList.toggle('af', !!l[3]);
      s4.classList.toggle('af', !!st.raadsel);
      if (tb) { var ot = stand(d.id + '-terugblik').ophalen || {}; tb.classList.toggle('af', Object.keys(ot).length >= (d.terugblik.vragen || []).length); }
      stappen.forEach(function (x) { x.knop.classList.toggle('af', x.s.classList.contains('af')); });
    });
    bijwerken();
    var start = stappen.findIndex(function (x) { return '#' + x.id === location.hash; });
    if (start < 0) { start = stappen.findIndex(function (x) { return !x.s.classList.contains('af'); }); if (start < 0) start = 0; }
    toon(start, false);
  }

  function blokkaart(d, hier) {
    document.title = d.titel + ' · Basis biologie';
    var kop = el('header', 'tool-kop');
    kop.innerHTML = '<div class="mono">Basis biologie · Blok ' + d.blok + ' · Blokkaart</div><h1>' + esc(d.titel) + '</h1><p>' + esc(d.intro) + '</p><div class="bs-stand" data-stand></div>';
    hier.appendChild(kop);
    var s = el('section', 'bs-stap', stapKop('✦', 'Begrippenkaart in drie lagen', 'Laag 1 bijna alles gegeven, laag 3 helemaal zelf. Lees elke pijl als een zin.'));
    var dd = el('div', 'bs-inhoud oe-blok'); s.appendChild(dd); hier.appendChild(s);
    window.BKOefenen.blok(hier, { sleutel: 'basis:' + d.id + ':' }).remove();
    lagen(d, dd, d.id);
    function thema() { dd.classList.toggle('oe-licht', document.documentElement.getAttribute('data-theme') === 'light'); }
    thema(); new MutationObserver(thema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    var verder = el('nav', 'bs-verder-nav', '<a class="knop stil" href="index.html#b' + d.blok + '">Terug naar de leerlijn</a><span class="bs-print">Op papier: <a href="werkbladen/' + d.id + '-werkblad.pdf">werkblad (pdf)</a> · <a href="werkbladen/' + d.id + '-antwoorden.pdf">antwoordblad</a></span>');
    hier.appendChild(verder);
    BIJWERK.push(function () {
      var l = stand(d.id).lagen || {}, n = [1, 2, 3].filter(function (k) { return l[k]; }).length;
      kop.querySelector('[data-stand]').innerHTML = '<span class="bs-niveau n' + (n === 3 ? 4 : n) + '">' + (n === 3 ? 'Blokkaart af' : n + ' van 3 lagen af') + '</span>';
    });
    bijwerken();
  }

  /* ---------- expertpagina: toepassen in een nieuwe context + mini-proefje ---------- */
  function oefKaart(o, doos, sleutelId) {
    var m = window.BKOefenen.kaart(o); m.kaart.open = true;
    m.kaart.querySelector('summary').addEventListener('click', function (e) { e.preventDefault(); });
    doos.appendChild(m.kaart); m.bouw();
    m.kaart.addEventListener('oe-resultaat', function (e) {
      if (e.detail && e.detail.klaar) zet(sleutelId, function (v) { v.klaar = v.klaar || {}; v.klaar[o.id] = true; });
    });
    if (o.soort === 'uitleg') {
      var veld = m.kaart.querySelector('textarea');
      if (veld && o.zinsstarters) {
        var rij = el('div', 'bs-starters', '<span class="mono">Zinsstarters · tik om te gebruiken</span>');
        o.zinsstarters.forEach(function (z) {
          var b = el('button', 'bs-starter', esc(z)); b.type = 'button';
          b.addEventListener('click', function () { veld.value = (veld.value.trim() ? veld.value.replace(/\s*$/, ' ') : '') + z.replace(/\s*…\s*$/, ' '); veld.dispatchEvent(new Event('input', { bubbles: true })); veld.focus(); });
          rij.appendChild(b);
        });
        veld.parentNode.insertBefore(rij, veld);
      }
      m.kaart.addEventListener('click', function (e) {
        if (!e.target.closest('[data-a="bekijk"]') || !veld) return;
        if (veld.value.trim().split(/\s+/).filter(Boolean).length >= 12) zet(sleutelId, function (v) { v.klaar = v.klaar || {}; v.klaar[o.id] = true; });
      });
    }
  }

  function expert(d, hier) {
    document.title = d.titel + ' · Basis biologie';
    var kop = el('header', 'tool-kop');
    kop.innerHTML = '<div class="mono">Basis biologie · Blok ' + d.blok + ' · Expert</div><h1>' + esc(d.titel) + '</h1><p>' + esc(d.intro) + '</p><div class="bs-stand" data-stand></div>';
    hier.appendChild(kop);
    var alle = [], doosjes = [];
    (d.opdrachten || []).forEach(function (op, k) {
      var s = el('section', 'bs-stap bs-expert', stapKop('★' + (k + 1), op.titel, op.sub || ''));
      var dd = el('div', 'bs-inhoud');
      (op.context || []).forEach(function (t) { dd.appendChild(el('p', 'bs-context', esc(t))); });
      if (op.svg) { var fig = el('figure', 'bs-figuur'); fig.innerHTML = '<svg viewBox="0 0 ' + (op.breed || 640) + ' ' + (op.hoog || 400) + '" role="img" aria-label="' + esc(op.alt || op.titel) + '">' + op.svg + '</svg>'; dd.appendChild(fig); }
      s.appendChild(dd); hier.appendChild(s); doosjes.push(dd);
      (op.oefeningen || []).forEach(function (o) { alle.push(o); });
      s._op = op;
    });
    if (d.proefje) {
      var p = d.proefje;
      var sp = el('section', 'bs-stap bs-proefje', stapKop('⚗', 'Mini-proefje: ' + p.titel, p.doel));
      var dp = el('div', 'bs-inhoud');
      var h = '<div class="bs-proef"><div><span class="mono">Dit heb je nodig</span><ul>' + p.spullen.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      if (p.veilig && p.veilig.length) h += '<div class="bs-veilig"><span class="mono">Let op</span><ul>' + p.veilig.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      h += '</div>';
      if (p.voorspel) h += '<p class="bs-voorspel"><b>Voorspel eerst:</b> ' + esc(p.voorspel) + '</p>';
      h += '<ol class="bs-stappen">' + p.stappen.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
      dp.innerHTML = h; sp.appendChild(dp); hier.appendChild(sp); doosjes.push(dp);
      (p.oefeningen || []).forEach(function (o) { alle.push(o); });
    }
    var blok = window.BKOefenen.blok(hier, { sleutel: 'basis:' + d.id + ':' }); blok.remove();
    doosjes.forEach(function (x) { x.classList.add('oe-blok'); });
    var i = 0;
    (d.opdrachten || []).forEach(function (op, k) {
      (op.oefeningen || []).forEach(function (o) { oefKaart(o, doosjes[k], d.id); });
      if (op.brug) doosjes[k].appendChild(el('div', 'bs-meer bs-brug', '<span class="mono">Verder in havo 4 / vwo 4</span><p><a href="' + esc(ROOT + op.brug.href) + '">' + esc(op.brug.titel) + '</a> · ' + esc(op.brug.tekst) + '</p>'));
    });
    if (d.proefje) (d.proefje.oefeningen || []).forEach(function (o) { oefKaart(o, doosjes[doosjes.length - 1], d.id); });
    function thema() { var licht = document.documentElement.getAttribute('data-theme') === 'light'; doosjes.forEach(function (x) { x.classList.toggle('oe-licht', licht); }); }
    thema(); new MutationObserver(thema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    hier.appendChild(el('nav', 'bs-verder-nav', '<a class="knop stil" href="index.html#b' + d.blok + '">Terug naar de leerlijn</a><span class="bs-print">Op papier: <a href="werkbladen/' + d.id + '-werkblad.pdf">werkblad (pdf)</a> · <a href="werkbladen/' + d.id + '-antwoorden.pdf">antwoordblad</a></span>'));
    BIJWERK.push(function () {
      var k = stand(d.id).klaar || {}, n = alle.filter(function (o) { return k[o.id]; }).length;
      kop.querySelector('[data-stand]').innerHTML = '<span class="bs-niveau n' + (n === alle.length ? 4 : n ? 2 : 0) + '">' + (n === alle.length ? 'Alles af' : n + ' van ' + alle.length + ' opdrachten af') + '</span>';
    });
    bijwerken();
  }

  /* ---------- leerlijnpagina ---------- */
  function toon() {
    document.querySelectorAll('[data-bouwsteen]').forEach(function (li) {
      var id = li.getAttribute('data-bouwsteen'), n = niveau(id, li.getAttribute('data-film'));
      var plek = li.querySelector('.bs-plek'); if (plek) plek.innerHTML = meter(n, true);
    });
    document.querySelectorAll('[data-expert]').forEach(function (a) {
      var k = stand(a.getAttribute('data-expert')).klaar || {}, n = Object.keys(k).length;
      var plek = a.querySelector('.bs-plek'); if (plek) plek.textContent = n ? n + ' af' : '';
    });
    document.querySelectorAll('[data-blokkaart]').forEach(function (a) {
      var l = stand(a.getAttribute('data-blokkaart')).lagen || {}, n = [1, 2, 3].filter(function (k) { return l[k]; }).length;
      var plek = a.querySelector('.bs-plek'); if (plek) plek.textContent = n ? (n === 3 ? '✓ af' : n + '/3') : '';
    });
  }

  window.BasisVoortgang = { toon: toon, niveau: niveau, NIVEAUS: NIVEAUS };

  function start() {
    var hier = document.getElementById('basis-hier'); if (!hier) return;
    var b = new URLSearchParams(location.search).get('b') || '';
    var soort = hier.getAttribute('data-soort');
    var pad = soort === 'blok' ? 'data/blok-' + b.replace(/\D/g, '') + '.json' : soort === 'expert' ? 'data/expert-' + b.replace(/\D/g, '') + '.json' : 'data/' + b.replace(/[^0-9-]/g, '') + '.json';
    fetch(pad, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      if (soort === 'blok') blokkaart(d, hier); else if (soort === 'expert') expert(d, hier); else bouwsteen(d, hier);
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    }).catch(function () {
      hier.appendChild(el('p', 'bs-fout', 'Deze bouwsteen bestaat (nog) niet. <a href="index.html">Terug naar de leerlijn</a>.'));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
