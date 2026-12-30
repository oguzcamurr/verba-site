/* Işık Turu, tarayıcı sürümü (verbavocab.com). Sunucu yok, çerez yok, üçüncü taraf kod yok.
   Kurallar uygulamadaki RingGame ile aynı: 20 fener, 180 saniye, pas cezasız, son harfte kontrol. */
(function () {
  'use strict';
  var A = JSON.parse(document.getElementById('ayar').textContent), M = A.metin;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var T = function (k, o) { return String(M[k]).replace(/\{(\w+)\}/g, function (_, a) { return o && o[a] != null ? o[a] : ''; }); };
  var es = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var h = function (html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  var sakin = matchMedia('(prefers-reduced-motion:reduce)');
  var GUN = 864e5, SAG = 450, YANLIS = 1100;             // uygulamadaki ringCorrectMs / ringWrongMs
  var IKON = {
    pas: '<svg viewBox="0 0 22 18" fill="currentColor" aria-hidden="true"><path d="M2 3.2v11.600a1 1 0 0 0 1.560.800L11 10.200v4.600a1 1 0 0 0 1.560.800l8-5.700a1 1 0 0 0 0-1.800l-8-5.700A1 1 0 0 0 11 3.200v4.600L3.560 2.400A1 1 0 0 0 2 3.200z"/></svg>',
    sil: '<svg viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8 2h12.500a1.500 1.500 0 0 1 1.500 1.500v11a1.500 1.500 0 0 1-1.500 1.500H8L2 9zM11 6l6 6M17 6l-6 6"/></svg>',
    ara: '<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="4" height="14" rx="1.300"/><rect x="11" y="2" width="4" height="14" rx="1.300"/></svg>',
    alev: '<svg viewBox="0 0 14 18" fill="currentColor" aria-hidden="true"><path d="M7.600 0c.400 3-1.500 4.300-3 6.200C3.300 7.800 1 9.300 1 12.200 1 15.500 3.700 18 7 18s6-2.400 6-5.800c0-2.300-1-3.800-2-5-.300 1.300-.800 2-1.700 2.500C9.900 6.300 9.800 2.500 7.600 0z"/></svg>'
  };

  /* ---------- gün ---------- */
  var yerelMi = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname), kay = 0;
  var simdi = function () { return Date.now() + kay; };
  var ILK = Date.parse(A.ilk + 'T00:00:00Z') / GUN;
  var dilim = function (t) { return A.saat == null ? -new Date(t).getTimezoneOffset() * 6e4 : A.saat * 36e5; };
  var gunNo = function (t) { return Math.max(1, Math.floor((t + dilim(t)) / GUN) - ILK + 1); };
  if (yerelMi) {                                          // yalnız yerel denemede: ?gun=12
    var g0 = parseInt(new URLSearchParams(location.search).get('gun'), 10);
    if (g0 > 0) kay = (ILK + g0 - 1) * GUN + 12 * 36e5 - dilim(Date.now()) - Date.now();
  }
  var yarinaKalan = function () { var t = simdi(), d = dilim(t); return (Math.floor((t + d) / GUN) + 1) * GUN - d - t; };
  var icerik = function (n) { return (n - 1) % A.tur + 1; };
  var zorluk = function (n) { return M.zor[{ k: 'kolay', o: 'orta', z: 'zor' }[A.zor[icerik(n) - 1]]]; };

  /* ---------- kayıt: yalnız bu tarayıcıda ---------- */
  var ANAHTAR = 'verba-isik-turu-' + A.kod, kayitVar = true, K = { v: 1, g: {}, a: {} };
  try { var ham = JSON.parse(localStorage.getItem(ANAHTAR) || 'null'); if (ham && ham.v === 1 && ham.g) K = ham; K.a = K.a || {}; localStorage.setItem(ANAHTAR, JSON.stringify(K)); } catch (e) { kayitVar = false; }
  var yaz = function () { try { localStorage.setItem(ANAHTAR, JSON.stringify(K)); } catch (e) { kayitVar = false; } };
  var resmi = function (n) { var k = K.g[n]; return k && !k.x ? k : null; };
  var say = function (m, c) { return m.split(c).length - 1; };
  var seri = function () { var n = gunNo(simdi()), s = 0; if (!resmi(n)) n--; while (n > 0 && resmi(n)) { s++; n--; } return s; };

  /* ---------- bağlantı: #12.<fenerler>.<süre>.<sağlama> ---------- */
  var fnv = function (s) { var x = 2166136261; for (var i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619); return x >>> 0; };
  var saglama = function (n, m, s) { return (fnv(A.kod + n + ':' + m + ':' + s) % 1296).toString(36); };
  var kodla = function (n, k) { return n + '.' + parseInt(k.m, 3).toString(36) + '.' + k.s.toString(36) + '.' + saglama(n, k.m, k.s); };
  var coz = function (t) {
    var p = t.split('.'); if (p.length !== 4) return null;
    var n = +p[0], m = parseInt(p[1], 36), s = parseInt(p[2], 36);
    if (!(n > 0 && n % 1 === 0) || !(m >= 0 && m < Math.pow(3, A.fener)) || !(s >= 0 && s <= A.sure)) return null;
    m = ('0'.repeat(A.fener) + m.toString(3)).slice(-A.fener);
    return saglama(n, m, s) === p[3] ? { n: n, k: { m: m, s: s } } : null;
  };
  var baglanti = function (n, k) { return A.adres + '#' + kodla(n, k); };

  /* ---------- tur dosyası: yalnız oynanan gün iner ---------- */
  var ac = function (b, tohum) {
    var x = fnv(tohum) || 1, r = atob(b), o = new Uint8Array(r.length);
    for (var i = 0; i < r.length; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; o[i] = r.charCodeAt(i) ^ (x & 255); }
    return JSON.parse(new TextDecoder().decode(o));
  };
  var depo = {};
  var yukle = function (ad) {
    return depo[ad] || (depo[ad] = fetch(A.veri + fnv(A.kod + '-isik-' + ad).toString(16) + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { return ac(j.d, A.kod + ':' + ad); }).catch(function (e) { delete depo[ad]; throw e; }));
  };

  /* ---------- halka ---------- */
  var ISARET = { r: '✓', w: '×', p: '↺' };
  var fenerHtml = function (harf, d, sinif) { return '<div class="fn ' + (d ? 'd-' + d : '') + ' ' + (sinif || '') + '"><i>' + es(harf) + '</i><b>' + (d === 'r' ? '' : ISARET[d] || '') + '</b></div>'; };
  function yer(rx, ry) {                                  // eşit yay uzunluğu: basık halkada yan fenerler üst üste binmez
    var N = 360, t = [0], i, u = 0, px = 0, py = ry;
    for (i = 1; i <= N; i++) { var a = i / N * 2 * Math.PI, x = rx * Math.sin(a), y = ry * Math.cos(a); u += Math.hypot(x - px, y - py); t.push(u); px = x; py = y; }
    var f = function (q) { q = ((q % 1) + 1) % 1; var hd = q * u, lo = 0, hi = N; while (hi - lo > 1) { var o = lo + hi >> 1; if (t[o] <= hd) lo = o; else hi = o; } return (lo + (hd - t[lo]) / (t[hi] - t[lo])) / N * 2 * Math.PI; };
    f.cevre = u; return f;
  }
  function Halka(el, harfler, secim) {
    this.el = el; this.n = harfler.length; this.harf = harfler; this.at = 0; this.on = (secim && secim.on) || 1.7; this.kaydir = (secim && secim.kaydir) || 0;  this.buyuk = !!(secim && secim.buyuk);
    el.innerHTML = '<svg><ellipse fill="none" stroke="#E9BE73" stroke-opacity=".5" stroke-width="1.4"/></svg>' + harfler.map(function (c) { return fenerHtml(c); }).join('');
    this.f = [].slice.call(el.querySelectorAll('.fn')); this.olc();
  }
  Halka.prototype.olc = function () {
    var w = this.el.clientWidth, y = this.el.clientHeight; if (!w || !y) return false;
    var genis = this.buyuk && w > 700, u = Math.min(genis ? 1.6 : 1.25, Math.max(.72, y / 330)), on = this.on * u, arka = .62 * u;
    var ust = 23 * arka + 8, alt = 10 * u + 23 * on + 8, ry = Math.max(46, (y - ust - alt) / 2), rx = Math.min(w / 2 - 22 * u - 6, Math.max(ry * 2.05, 150), genis ? 430 : 380);
    this.g = { genis: genis, cx: w / 2, cy: ust + ry, rx: rx, ry: ry, on: on, arka: arka, yan: 1.04 * u, u: u }; this.yer = yer(rx, ry);
    var dar = this.yer.cevre / this.n / (37 * u); if (dar < 1) { this.g.yan *= Math.max(.7, dar + .06); this.g.arka = Math.min(this.g.arka, this.g.yan * .8); }
    var e = this.el.querySelector('ellipse'); e.setAttribute('cx', w / 2); e.setAttribute('cy', this.g.cy - 18 * u); e.setAttribute('rx', rx); e.setAttribute('ry', ry); this.ciz(this.at); return true;
  };
  Halka.prototype.durum = function (d) { var s = this; this.f.forEach(function (x, i) { x.className = 'fn ' + (d[i] ? 'd-' + d[i] : ''); x.lastChild.textContent = d[i] === 'r' ? '' : ISARET[d[i]] || ''; }); return s; };
  Halka.prototype.ciz = function (at) {
    this.at = at; var g = this.g, n = this.n, s = this; if (!g) return;
    this.f.forEach(function (d, i) {
      var a = s.yer((i - at) / n), k = (Math.cos(a) + 1) / 2, uz = Math.abs((((i - at) % n) + n * 1.5) % n - n / 2), yk = Math.max(0, 1 - uz);
      var o = g.arka + (g.yan - g.arka) * k + (g.on - g.yan) * yk;
      d.style.transform = 'translate(' + (g.cx + g.rx * Math.sin(a)).toFixed(1) + 'px,' + (g.cy + g.ry * Math.cos(a) + yk * 10 * g.u).toFixed(1) + 'px) scale(' + o.toFixed(3) + ')';
      d.style.zIndex = Math.round(k * 100) + (yk > .5 ? 50 : 0); d.style.opacity = (.62 + .38 * k).toFixed(2);
    });
  };
  Halka.prototype.don = function (hedef, ms) {
    var b = this.at, d = (((hedef - b) % this.n) + this.n) % this.n, s = this, t0 = performance.now(); if (d > this.n - .5) d -= this.n;
    cancelAnimationFrame(this.k); if (sakin.matches || document.hidden) return this.ciz(hedef);
    var f = function (t) { var p = Math.min(1, Math.max(0, (t - t0) / (ms || 460))), e = 1 - Math.pow(1 - p, 3); s.ciz(p < 1 ? b + d * e : hedef); if (p < 1) s.k = requestAnimationFrame(f); }; this.k = requestAnimationFrame(f);
  };

  /* ---------- ses: kısa, yumuşak tonlar ---------- */
  var ctx, sesli = K.ses !== 0;
  var ton = function (f, d, tip, v, sonra) { if (!ctx || !sesli) return; var o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + (sonra || 0); o.type = tip; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(ctx.destination); o.start(n); o.stop(n + d); };
  var SES = {
    r: function () { [660, 880, 1180].forEach(function (f, i) { ton(f, .22, 'triangle', .06, i * .06); }); }, w: function () { ton(170, .25, 'sine', .12); },
    p: function () { ton(420, .09, 'sine', .05); ton(330, .1, 'sine', .045, .07); }, t: function () { ton(760, .05, 'sine', .05); }, son: function () { [523, 659, 784, 1047].forEach(function (f, i) { ton(f, .4, 'triangle', .06, i * .12); }); }
  };
  var sesAc = function () { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { } };

  /* ---------- ortak ---------- */
  // Sitenin çerezsiz sayacına (olc.js) yalnız olayın adı gider: başladı, bitti, paylaş'a basıldı. Sonuç, kelime, kimlik gitmez.
  var olay = function (ad) { document.dispatchEvent(new CustomEvent('verba-say', { detail: ad })); };
  var sure = function (s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  var duyur = function (t) { $('#duyuru').textContent = t; };
  var cihaz = /iPhone|iPod/.test(navigator.userAgent) ? 'iphone' : /iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? 'ipad' : /Android/.test(navigator.userAgent) ? 'android' : 'masa';
  var fareli = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(any-pointer:coarse)').matches; document.body.classList.toggle('fareli', fareli);
  var ekran = function (ad) {
    ['giris', 'tur', 'bitis'].forEach(function (e) { $('#' + e).hidden = e !== ad; }); $('#oyun').dataset.ekran = ad;
    var oyunda = ad === 'tur'; document.body.classList.toggle('oynuyor', oyunda); $('#sonuc').hidden = ad !== 'bitis';
    [].forEach.call(document.querySelectorAll('.ust,footer,#main>:not(#oyun)'), function (e) { e.inert = oyunda; });
  };
  var dugme = function (yazi, sinif, is) { var b = h('<button type="button" class="' + sinif + '"></button>'); b.textContent = yazi; b.addEventListener('click', is); return b; };
  var ABC = 'ABCDEFGHIKLMNOPRSTUW'.split(''), bos = function (n) { return Array(n).fill(''); };
  var isaretler = function (m) { return m.split('').map(function (c) { return { 1: 'r', 0: 'w', 2: '' }[c]; }); };
  var halkalar = { g: null, t: null, b: null };

  /* ---------- giriş ---------- */
  var davet = null, davetBozuk = false, girisSira = 0;
  function giris(n) {
    var bugun = gunNo(simdi()), eski = n !== bugun, no = ++girisSira; ekran('giris');
    var ark = K.a[n], yarim = K.d && K.d.n === n && K.d.tur !== 'deneme' && !K.g[n] ? K.d : null, D = $('#gDugme');
    $('#gNo').textContent = eski ? T('eskiAd', { n: n }) : T('no', { n: n, z: zorluk(n) });
    $('#gYazi').textContent = ark ? T(eski ? 'arkEski' : 'ark', { n: n, r: say(ark.m, '1'), s: sure(ark.s) }) : eski ? M.eskiKural : M.kural;
    $('#gNot').textContent = davetBozuk ? M.arkBozuk : eski ? '' : M.tekHak;
    D.innerHTML = '';
    var b = dugme(M.yukleniyor, 'v-cta', null); b.disabled = true; D.append(b);
    var r = halkalar.g = new Halka($('#gHalka'), ABC, { on: 1.35 });
    if (ark) r.durum(isaretler(ark.m)); else if (yarim) r.durum(yarim.m.map(function (x) { return x; })); else isikla(r, no);
    yukle(icerik(n)).then(function (L) {
      if (no !== girisSira) return;
      r = halkalar.g = new Halka($('#gHalka'), L.map(function (x) { return x.h.toUpperCase(); }), { on: 1.35 });
      if (ark) r.durum(isaretler(ark.m)); else if (yarim) r.durum(yarim.m); else isikla(r, no);
      D.innerHTML = '';
      if (yarim) {
        $('#gYazi').textContent = T('yarim', { r: yarim.m.filter(function (x) { return x === 'r'; }).length, s: sure(yarim.kalan / 1000) });
        D.append(dugme(M.devam, 'v-cta', function () { sesAc(); basla(n, L, yarim.tur, yarim); }));
      } else {
        D.append(dugme(ark ? M.arkBasla : eski ? M.sureli : M.basla, 'v-cta', function () { sesAc(); basla(n, L, eski ? 'eski' : 'gun'); }));
        if (eski && (!ark || K.g[n])) D.append(dugme(M.suresiz, 'duz', function () { sesAc(); basla(n, L, 'suresiz'); }));
        if (!eski && !Object.keys(K.g).length) D.append(dugme(M.isin, 'duz', isin));
      }
      if (eski) D.append(dugme(M.bugune, 'duz', bugune)); olc();
    }, function () { if (no !== girisSira) return; $('#gYazi').textContent = M.hata; D.innerHTML = ''; D.append(dugme(M.yeniden, 'v-cta', function () { giris(n); })); });
    eskiler(); gostergeler(); olc();
  }
  function isikla(r, no) {                                 // boş ekranda fenerler sırayla yanar
    var n = r.n, i = 0; if (sakin.matches) return r.durum(bos(n).map(function (_, k) { return k % 3 ? '' : 'r'; }));
    var t = setInterval(function () { if (no !== girisSira || $('#giris').hidden || halkalar.g !== r) return clearInterval(t); i = (i + 1) % (n * 2); r.durum(bos(n).map(function (_, k) { return i < n ? (k < i ? 'r' : '') : (k >= i - n ? 'r' : ''); })); }, 420);
  }
  function isin() { sesAc(); yukle('deneme').then(function (L) { basla(0, L, 'deneme'); }, function () { $('#gNot').textContent = M.hata; }); }
  function bugune() {
    var n = gunNo(simdi()); davetBozuk = false; if (resmi(n)) sonuc(n, K.g[n], 'gun'); else giris(n); scrollTo(0, 0);
  }

  /* ---------- tur ---------- */
  var G = null, SURE = A.sure * 1000;
  function basla(n, L, tur, d) {
    G = { n: n, L: L, tur: tur, m: d ? d.m.slice() : bos(L.length), at: d ? d.at : 0, lap: d ? d.lap : 1, sans: d ? d.sans.slice() : bos(L.length), kalan: d ? d.kalan : SURE, gecen: d ? d.gecen : 0, yaz: [], kip: 'say', suresiz: tur === 'deneme' || tur === 'suresiz' };
    ekran('tur'); $('#tPerde').hidden = true; if (!d && tur !== 'deneme') olay('basla');
    halkalar.t = new Halka($('#tHalka'), L.map(function (x) { return x.h.toUpperCase(); }), { on: 1.62, buyuk: true });
    $('#tCizgi').style.visibility = G.suresiz ? 'hidden' : ''; $('#tSaat').className = 'sureyaz' + (G.suresiz ? ' soz2' : '');
    if (G.m[G.at]) ilerle(true); else goster(true);
    olc(); if (G && G.kip === 'say') geriSay();
  }
  function geriSay() {
    var P = $('#tPerde'), k = 3; G.kip = 'say'; P.className = 'perde sy'; P.hidden = false; $('#tIpucu').style.visibility = 'hidden';
    var adim = function () {
      if (!G || G.kip !== 'say') return;
      if (!k) { P.hidden = true; P.innerHTML = ''; $('#tIpucu').style.visibility = ''; G.kip = 'oyna'; G.son = performance.now(); odak(); anlat(''); return; }
      P.innerHTML = '<div class="gs">' + k + '</div>'; var q = $('.saha'), g = halkalar.t.g; if (g) { P.firstChild.style.left = q.offsetLeft + g.cx + 'px'; P.firstChild.style.top = q.offsetTop + g.cy + 'px'; } SES.t(); if (!sakin.matches) P.firstChild.animate([{ transform: 'translate(-50%,-50%) scale(1.25)', opacity: .2 }, { transform: 'translate(-50%,-50%)', opacity: 1 }], { duration: 240 });
      k--; G.zs = setTimeout(adim, 650);
    }; adim();
  }
  var odak = function () { if (fareli) { var i = $('#tKutu input'); i.focus({ preventScroll: true }); } };
  var acik = function () { return G.m.filter(function (x) { return x !== 'r' && x !== 'w'; }).length; };
  var ipucuYazi = function () { var x = G.L[G.at]; return T(x.y ? 'icinde' : 'ile', { h: x.h.toUpperCase(), n: x.w.length }); };
  function goster(ilk) {
    var x = G.L[G.at], r = halkalar.t; G.yaz = bos(x.w.length); G.yaz[x.y] = x.h; G.tek = 0;
    r.durum(G.m.map(function (s, i) { return i === G.at ? 'n' : s; })); if (ilk) r.ciz(G.at); else r.don(G.at);
    var I = $('#tIpucu'); I.className = 'ipucu' + (x.m.length > 30 ? ' uz2' : x.m.length > 17 ? ' uz1' : '');
    I.firstElementChild.textContent = ipucuYazi(); I.lastElementChild.textContent = x.m;
    kutular(''); ust();
  }
  function kutular(sinif) {
    var x = G.L[G.at], ilk = G.yaz.indexOf(''), K1 = $('#tKutu .kt'); K1.className = 'kt ' + sinif;
    K1.innerHTML = G.yaz.map(function (c, i) { return '<b class="' + (i === x.y ? 'g' : c ? 'f' : i === ilk ? 'c' : '') + '">' + (c || '').toUpperCase() + '</b>'; }).join('');
    if (sinif === 'no') K1.classList.add('salla'); $('#tKutu input').value = '';
  }
  function ust() {
    var r = say(G.m.join(','), 'r'), ark = K.a[G.n];
    $('#tSkor').innerHTML = IKON.alev + '<span>' + r + '</span>' + (ark && G.tur !== 'deneme' ? '<small>' + es(T('hedef', { r: say(ark.m, '1') })) + '</small>' : ''); saatYaz();
  }
  function saatYaz() {
    var e = $('#tSaat'); if (G.suresiz) { e.textContent = M.suresizKisa; return; }
    var s = Math.ceil(G.kalan / 1000); if (s !== G.sn) { G.sn = s; e.textContent = sure(s); e.classList.toggle('az', s <= 10); if (s <= 10 && s > 0 && G.kip !== 'say') SES.t(); if (s === 30 || s === 10) duyur(sure(s)); }
    $('#tCizgi i').style.transform = 'scaleX(' + Math.max(0, G.kalan / SURE) + ')';
  }
  function anlat(once) { var x = G.L[G.at]; duyur((once ? once + ' ' : '') + ipucuYazi() + '. ' + x.m); }
  function soz(t) { $('#tSoz').textContent = t || ''; }
  function tus(c) {
    if (!G || G.kip !== 'oyna') return; var i = G.yaz.indexOf(''); if (i < 0) return;
    // İlk harf kutuda hazır. Oyuncu kelimeyi baştan yazarsa o harfi bir kez yok say (almost: a yutulur).
    var x = G.L[G.at], j = x.y + 1; while (x.w[j] === x.h) j++;
    if (i === j && c === x.h && !G.tek && !(x.v || []).some(function (v) { return String(v)[i] === c; })) { G.tek = 1; return; }
    G.yaz[i] = c; if (G.yaz.indexOf('') < 0) return bak(); kutular(''); soz('');
  }
  function silTus() { if (!G || G.kip !== 'oyna') return; var y = G.L[G.at].y, i = G.yaz.length - 1; while (i >= 0 && (!G.yaz[i] || i === y)) i--; if (i >= 0) { G.yaz[i] = ''; G.tek = 0; kutular(''); } }
  function yakinMi(a, b) {                                  // tek harf farkı ya da yan yana iki harfin yer değiştirmesi
    var f = []; for (var i = 0; i < b.length; i++) if (a[i] !== b[i]) f.push(i);
    return f.length === 1 || (f.length === 2 && f[1] === f[0] + 1 && a[f[0]] === b[f[1]] && a[f[1]] === b[f[0]]) ? f[0] : -1;
  }
  function bak() {
    var x = G.L[G.at], y = G.yaz.join(''), dogru = y === x.w || (x.v || []).indexOf(y) >= 0;
    if (!dogru && x.w.length >= 5 && !G.sans[G.at]) {
      var f = yakinMi(y, x.w);
      if (f >= 0) { G.sans[G.at] = 1; for (var i = f; i < x.w.length; i++) if (i !== x.y) G.yaz[i] = ''; kutular(''); if (!sakin.matches) $('#tKutu .kt').classList.add('salla'); soz(M.yakin); duyur(M.yakin); SES.p(); return; }
    }
    G.m[G.at] = dogru ? 'r' : 'w'; G.kip = 'goster'; kutular(dogru ? 'ok' : 'no'); halkalar.t.durum(G.m); ust();
    soz(dogru ? M.dogru : T('dogrusu', { w: x.w })); SES[dogru ? 'r' : 'w'](); if (navigator.vibrate) try { navigator.vibrate(dogru ? 18 : [30, 40, 30]); } catch (e) { }
    if (dogru) kivilcim(); G.once = dogru ? M.dogru : T('dogrusu', { w: x.w }); sakla();
    G.zg = setTimeout(function () { if (G && G.kip === 'goster') ilerle(); }, dogru ? SAG : YANLIS);
  }
  function pas() { if (!G || G.kip !== 'oyna') return; G.m[G.at] = 'p'; SES.p(); G.once = M.pas + '.'; ilerle(); }
  function ilerle(ilk) {
    var n = G.L.length, k; G.kip = G.kip === 'goster' ? 'oyna' : G.kip;
    for (k = 1; k <= n; k++) { var i = (G.at + k + n) % n; if (G.m[i] !== 'r' && G.m[i] !== 'w') break; }
    if (k > n) return bitir('hepsi');
    var i2 = (G.at + k + n) % n, dondu = G.at >= 0 && i2 <= G.at; if (dondu) G.lap++;
    G.at = i2; goster(ilk); soz(acik() === 1 ? M.son : dondu ? M.geri : ''); if (G.lap > 1 && acik() > 1) $('#tIpucu small').textContent = ipucuYazi();
    if (G.kip === 'oyna') anlat((G.once || '') + (dondu ? ' ' + M.geri + '.' : '')); sakla(); odak();
  }
  function kivilcim() {
    if (sakin.matches) return; var g = halkalar.t.g, S = $('.saha');
    for (var i = 0; i < 20; i++) { var a = i / 20 * 6.28 + (i % 3) * .2, d = 46 + i * 37 % 50, s = h('<div class="kivil"></div>'); s.style.left = g.cx - 3 + 'px'; s.style.top = g.cy + g.ry + 5 + 'px'; S.append(s); s.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d * .8 + 'px) scale(.1)', opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = s.remove.bind(s); }
  }
  setInterval(function () {
    if (!G || (G.kip !== 'oyna' && G.kip !== 'goster')) return; var t = performance.now(), d = Math.min(1500, t - G.son); G.son = t; G.gecen += d; if (G.suresiz) return;
    G.kalan -= d; saatYaz(); if (G.kalan <= 0) { G.kalan = 0; return bitir('sure'); } var s = Math.floor(G.kalan / 1000); if (s !== G.sk) { G.sk = s; sakla(); }
  }, 100);
  function sakla() { if (!G || G.tur === 'deneme' || G.tur === 'suresiz' || G.kip === 'son') return; K.d = { n: G.n, tur: G.tur, m: G.m, at: G.at, lap: G.lap, sans: G.sans, kalan: Math.round(G.kalan), gecen: Math.round(G.gecen) }; yaz(); }
  function araVer() {
    if (!G || G.kip === 'ara' || G.kip === 'son') return; clearTimeout(G.zs); clearTimeout(G.zg);
    if (G.kip !== 'say' && G.m[G.at] !== 'r' && G.m[G.at] !== 'w') G.m[G.at] = 'p';
    G.kip = 'ara'; sakla(); var P = $('#tPerde'); P.className = 'perde dur'; P.hidden = false; P.innerHTML = '<h2>' + es(M.araBas) + '</h2><p>' + es(M.araAlt) + '</p>';
    var dv = dugme(M.devam, 'v-cta', function () { sesAc(); P.hidden = true; if (G.m[G.at]) ilerle(); else goster(); geriSay(); });
    var sb = dugme(sesli ? M.sesKapa : M.sesAc, 'duz', function () { sesli = !sesli; K.ses = sesli ? 1 : 0; yaz(); sb.textContent = sesli ? M.sesKapa : M.sesAc; if (sesli) { sesAc(); SES.p(); } });
    var bt = dugme(M.bitir, 'duz', function () { if (!bt.dataset.e) { bt.dataset.e = 1; bt.textContent = M.emin; return; } bitir('birak'); });
    P.append(dv, sb, bt); dv.focus({ preventScroll: true }); duyur(M.araBas + '. ' + M.araAlt);
  }
  function bitir(neden) {
    if (!G || G.kip === 'son') return; clearTimeout(G.zs); clearTimeout(G.zg); G.kip = 'son'; if (G.tur !== 'deneme' && neden !== 'birak') olay('bitti');
    var g = G, k = { m: g.m.map(function (x) { return x === 'r' ? '1' : x === 'w' ? '0' : '2'; }).join(''), s: neden === 'sure' ? A.sure : Math.min(A.sure, Math.round(g.gecen / 1000)) };
    if (g.tur === 'gun' || g.tur === 'eski') { delete K.d; if (g.tur === 'gun') { if (!resmi(g.n)) K.g[g.n] = k; } else { k.x = 1; if (!resmi(g.n) && (!K.g[g.n] || say(k.m, '1') >= say(K.g[g.n].m, '1'))) K.g[g.n] = k; } yaz(); }
    var P = $('#tPerde'); P.className = 'perde dur'; P.hidden = false; P.innerHTML = '<h2>' + es(neden === 'hepsi' ? M.bitti : neden === 'sure' ? M.sureBitti : M.araBas) + '</h2>'; SES.son();
    setTimeout(function () { G = null; P.hidden = true; if (g.tur === 'deneme') isindi(k, g); else sonuc(g.n, k, g.tur); scrollTo(0, 0); }, neden === 'birak' ? 0 : 1100);
  }

  /* ---------- sonuç ---------- */
  function bitisHalka(harf, m, orta) { ekran('bitis'); halkalar.b = new Halka($('#bHalka'), harf, { on: 1.35 }).durum(isaretler(m)); $('#bOrta').innerHTML = orta; }
  function isindi(k, g) {
    bitisHalka(g.L.map(function (x) { return x.h.toUpperCase(); }), k.m, '<b>' + say(k.m, '1') + '<span>/' + g.L.length + '</span></b>');
    var S = $('#sonuc'); S.innerHTML = '<h2 class="itbas" tabindex="-1">' + es(M.isinSon) + '</h2><p class="basalt">' + es(M.isinSonAlt) + '</p><div class="dugmeler" style="margin-top:20px"></div>';
    $('.dugmeler', S).append(dugme(M.basla, 'v-cta', function () { var n = gunNo(simdi()); yukle(icerik(n)).then(function (L) { sesAc(); basla(n, L, 'gun'); }, bugune); })); S.firstChild.focus({ preventScroll: true }); eskiler();
  }
  function desen(m) { var e = m.split('').map(function (c) { return { 1: '🏮', 0: '🌑', 2: '🔵' }[c]; }); return e.slice(0, 10).join('') + '\n' + e.slice(10).join(''); }
  function metin(n, k, tur) {
    var r = say(k.m, '1'), s = tur === 'gun' ? seri() : 0;
    return { bas: T('metinBas', { n: n, r: r, t: A.fener, s: sure(k.s) }), desen: desen(k.m), son: (s > 1 ? T('metinSeri', { k: s }) + '\n' : '') + (r === A.fener ? M.metinTam : M.metinDavet) };
  }
  var tamMetin = function (p, url) { return p.bas + '\n' + p.desen + '\n' + p.son + (url ? '\n' + url : ''); };
  function kiyas(a, b) { var x = say(a.m, '1'), y = say(b.m, '1'); return x !== y ? x - y : b.s - a.s; }
  var sonucta = null;
  function sonuc(n, k, tur) {
    var r = say(k.m, '1'), ark = tur === 'suresiz' ? null : K.a[n], bugun = gunNo(simdi()), S = $('#sonuc'); sonucta = { n: n, tur: tur }; girisSira++;
    bitisHalka(ABC, k.m, '<b>' + r + '<span>/' + A.fener + '</span></b><small>' + es(T(tur === 'suresiz' ? 'yandiSuresiz' : 'yandi', { s: sure(k.s) })) + '</small>');
    var bas = M.bas[r === A.fener ? 3 : r >= 14 ? 2 : r >= 7 ? 1 : 0], alt = tur === 'gun' ? T('no', { n: n, z: zorluk(n) }) : T('eskiAd', { n: n });
    if (ark) { var q = kiyas(k, ark); bas = q > 0 ? M.onde : q < 0 ? M.geride : M.berabere; if (r === say(ark.m, '1') && q) alt += ' · ' + M.esit; }
    var html = '<h2 class="itbas" tabindex="-1">' + es(bas) + '</h2><p class="basalt">' + es(alt) + '</p>';
    if (ark) html += '<div class="duello">' + [[M.sen, k], [M.o, ark]].map(function (x) { return '<div><span>' + es(x[0]) + '</span><span class="cz" aria-hidden="true">' + isaretler(x[1].m).map(function (c) { return '<u class="' + c + '"></u>'; }).join('') + '</span><em>' + say(x[1].m, '1') + '<small>' + sure(x[1].s) + '</small></em></div>'; }).join('') + '</div>';
    html += '<div class="izgara"><div class="sutun1"></div><div class="sutun2"></div></div>'; S.innerHTML = html;
    var s1 = $('.sutun1', S), s2 = $('.sutun2', S); s1.style.cssText = s2.style.cssText = 'display:grid;gap:22px;min-width:0';
    if (tur !== 'gun' && !resmi(bugun)) s1.append(kutuBugun());
    if (tur !== 'suresiz') s1.append(kutuPaylas(n, k, tur));
    if (resmi(bugun)) s1.append(kutuYarin(bugun));
    var kel = h('<section class="kagit"></section>'), uyg = h('<section class="kagit uyg"></section>'); s2.append(kel, uyg); kutuUygulama(uyg, n, []);
    yukle(icerik(n)).then(function (L) {
      halkalar.b = new Halka($('#bHalka'), L.map(function (x) { return x.h.toUpperCase(); }), { on: 1.35 }).durum(isaretler(k.m));
      var kac = L.filter(function (_, i) { return k.m[i] !== '1'; }); kutuKelime(kel, L, kac); kutuUygulama(uyg, n, kac);
    }, function () { kel.innerHTML = '<p>' + es(M.hata) + '</p>'; });
    S.firstChild.focus({ preventScroll: true }); duyur(bas + '. ' + r + '/' + A.fener + ', ' + sure(k.s)); eskiler(); gostergeler();
  }
  function kutuBugun() { var e = h('<section class="kagit"><h2>' + es(M.bugunBekliyor) + '</h2></section>'), b = dugme(M.oyna, 'v-cta', bugune); b.style.cssText = 'width:100%;margin-top:14px'; e.append(b); return e; }
  function kutuPaylas(n, k, tur) {
    var p = metin(n, k, tur), url = baglanti(n, k), hepsi = tamMetin(p, url);
    var e = h('<section class="kagit"><h2>' + es(K.a[n] ? M.geriBas : M.paylasBas) + '</h2><p>' + es(K.a[n] ? M.geriAlt : M.paylasAlt) + '</p><p class="desen">' + es(p.bas) + '\n<span aria-hidden="true">' + p.desen + '</span>\n' + es(p.son) + '</p><div class="gonder"></div></section>'), g = $('.gonder', e);
    var w = h('<a class="btn primary ana" target="_blank" rel="noopener"></a>'); w.textContent = M.whatsapp; w.href = 'https://wa.me/?text=' + encodeURIComponent(hepsi); w.addEventListener('click', function () { olay('pay-wa'); }); g.append(w);
    if (navigator.share) g.append(dugme(M.paylas, 'btn', function () { olay('pay-sis'); navigator.share({ text: tamMetin(p), url: url }).catch(function () { }); }));
    var kp = dugme(M.kopyala, 'btn', function () { olay('pay-kop'); var ok = function () { kp.textContent = M.kopyalandi; duyur(M.kopyalandi); setTimeout(function () { kp.textContent = M.kopyala; }, 1800); }, yok = function () { getSelection().selectAllChildren($('.desen', e)); duyur(M.kopyaOlmadi); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(hepsi).then(ok, yok); else yok(); }); g.append(kp);
    var kr = dugme(M.kart, 'btn', function () { olay('pay-res'); yukle(icerik(n)).then(function (L) { return kart(1080, 1350, { harf: L.map(function (x) { return x.h.toUpperCase(); }), m: k.m, bas: M.ad, alt: T('no', { n: n, z: zorluk(n) }), buyuk: say(k.m, '1'), kucuk: '/' + A.fener, sure: sure(k.s), davet: say(k.m, '1') === A.fener ? M.metinTam : M.metinDavet, adres: A.adres.replace(/^https:\/\/|\/$/g, '') }); }).then(function (b) {
      var d = new File([b], A.adres.split('/').slice(-2)[0] + '-' + n + '.png', { type: 'image/png' });
      if (cihaz !== 'masa' && navigator.canShare && navigator.canShare({ files: [d] })) return navigator.share({ files: [d] }).catch(function () { });
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = d.name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5e3); kr.textContent = M.kartHazir; setTimeout(function () { kr.textContent = M.kart; }, 1800);
    }).catch(function () { duyur(M.hata); }); }); g.append(kr); if (g.children.length === 4) kr.style.gridColumn = '1/-1'; return e;
  }
  function kutuYarin(n) {
    var hg = (Math.floor((simdi() + dilim(simdi())) / GUN) + 3) % 7, ozt = Object.keys(K.g).filter(resmi), en = Math.max.apply(0, ozt.map(function (x) { return say(K.g[x].m, '1'); }).concat(0));
    var e = h('<section class="kagit"><div class="sayim"><h2>' + es(M.yarin) + '</h2><time role="timer"></time></div><p>' + es(T('yarinZor', { z: zorluk(n + 1) })) + '</p><ol class="hafta">' + M.gunKisa.map(function (a, i) { var x = n - hg + i, o = x > 0 && x <= n && resmi(x); return '<li class="' + (i === hg ? 'bgn' : i > hg ? 'ileri' : '') + '">' + fenerHtml('', o ? 'r' : '', 'sabit') + '<span aria-hidden="true">' + es(a) + '</span><span class="gizli">' + (i > hg ? '' : es(o ? M.oynandi : M.oynanmadi)) + '</span></li>'; }).join('') +
      '</ol><div class="rakam">' + [[seri(), M.seri], [en, M.enIyi], [ozt.length, M.oynanan]].map(function (x) { return '<div><b>' + x[0] + '</b><span>' + es(x[1]) + '</span></div>'; }).join('') + '</div><p class="dipnot">' + es(kayitVar ? M.seriNot : M.kayitYok) + '</p></section>'); return e;
  }
  function gostergeler() {
    var t = $('#sonuc time'); if (!t) return; if (gunNo(simdi()) !== t._n) { if (t._n) { var b = dugme(M.oyna, 'v-cta', bugune); $('h2', t.parentNode).textContent = M.yeniHazir; t.replaceWith(b); return; } t._n = gunNo(simdi()); }
    var s = Math.max(0, Math.floor(yarinaKalan() / 1000)), i = function (x) { return ('0' + x).slice(-2); }; t.textContent = i(Math.floor(s / 3600)) + ':' + i(Math.floor(s / 60) % 60) + ':' + i(s % 60);
  }
  setInterval(gostergeler, 1000);
  var kelime = function (x) { return '<li><span class="kw"><span lang="en">' + es(x.w) + '</span>' + (x.o ? '<small>[' + es(x.o) + ']</small>' : '') + '</span><button type="button" class="say" data-w="' + es(x.w) + '" data-s="' + es(x.s || '') + '" aria-label="' + es(T('dinle', { w: x.w })) + '"></button><span class="km">' + es(x.m) + '</span><p class="ko"><span lang="en" style="font:inherit;color:inherit">' + es(x.c) + '</span><span>' + es(x.t) + '</span></p></li>'; };
  function kutuKelime(e, L, kac) {
    var gor = kac.slice(0, 6), kalan = kac.slice(6);
    e.innerHTML = '<h2>' + es(kac.length ? T('kacan', { k: kac.length }) : M.kacanYok) + '</h2>' + (kac.length ? '<ul class="kl">' + gor.map(kelime).join('') + '</ul>' : '') +
      '<details class="hep"><summary>' + es(M.hepsi) + ' (' + (kac.length ? L.length - gor.length : L.length) + (kac.length ? '+' : '') + ')</summary><ul class="kl">' + L.filter(function (x) { return gor.indexOf(x) < 0; }).map(kelime).join('') + '</ul></details>';
    e.querySelector('summary').textContent = M.hepsi;
  }
  var ses1 = null, calan = null;
  document.addEventListener('click', function (o) {
    var b = o.target.closest && o.target.closest('.say'); if (!b) return; if (calan) calan.classList.remove('on'); calan = b; b.classList.add('on');
    var bitti = function () { b.classList.remove('on'); }, robot = function () { if (!window.speechSynthesis) return bitti(); speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(b.dataset.w); u.lang = 'en-US'; u.rate = .9; u.onend = u.onerror = bitti; speechSynthesis.speak(u); };
    if (!b.dataset.s) return robot(); if (ses1) ses1.pause(); ses1 = new Audio('/assets/ses/' + b.dataset.s + '.m4a'); ses1.onended = bitti; var dus = false; ses1.onerror = function () { if (!dus) { dus = true; robot(); } }; ses1.play().catch(function (x) { if (!dus && x.name !== 'AbortError') { dus = true; robot(); } });
  });
  function kutuUygulama(e, n, kac) {
    var isik = '<p>' + es(A.uygulamada ? M.uygSonra : M.uygOnce) + '</p>';
    if (cihaz === 'android') { e.innerHTML = '<h2>' + es(M.andBas) + '</h2><p>' + es(M.and) + '</p><p>' + es(M.andAlt) + '</p><ul>' + A.baglar.map(function (b) { return '<li><a href="' + b[0] + '">' + es(b[1]) + '</a></li>'; }).join('') + '</ul>'; return; }
    e.innerHTML = '<h2>' + es(M.uygBas) + '</h2><p>' + es(M.uyg) + '</p><p>' + es(M.anlam) + '</p>' + isik + '<a class="badge" href="' + es(A.magaza) + '"><img src="' + A.rozet + '" alt="' + es(M.rozet) + '" width="150" height="50"></a>' + (cihaz === 'masa' ? '<p class="dipnot">' + es(M.masa) + '</p>' : '');
    if (cihaz === 'iphone' && kac.length && A.ekle) { var a = h('<p><a class="btn"></a></p>'); a.firstChild.textContent = T('ekle', { k: kac.length }); a.firstChild.href = A.ekle + '?n=' + encodeURIComponent(M.ad + ' ' + n) + '&c=' + A.ct + '&w=' + encodeURIComponent(kac.map(function (x) { return x.w + '=' + x.m.replace(/[|=]/g, ' '); }).join('|')); e.append(a); }
  }

  /* ---------- önceki turlar ---------- */
  function eskiler() {
    var E = $('#eskiler'), b = gunNo(simdi()), l = [], i; E.hidden = false; for (i = b - 1; i > 0 && l.length < A.tur - 1; i--) l.push(i);
    E.innerHTML = '<h2>' + es(M.eskiBas) + '</h2><p class="tip">' + es(l.length ? M.eskiAlt : M.eskiYok) + '</p><div class="eski"></div>';
    l.forEach(function (n) { var k = K.g[n], d = h('<button type="button" aria-label="' + es(T('eskiEt', { n: n, z: zorluk(n) }) + (k ? ', ' + T('eskiSkor', { r: say(k.m, '1') }) : '')) + '">' + fenerHtml(n, k ? 'r' : '', 'sabit') + '<span>' + es(k ? say(k.m, '1') + '/' + A.fener : zorluk(n)) + '</span></button>'); d.addEventListener('click', function () { davetBozuk = false; giris(n); scrollTo(0, 0); }); $('.eski', E).append(d); });
  }

  /* ---------- kart ---------- */
  function kart(W, H, o) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), SE = '"Source Serif 4 Variable",Georgia,serif', YU = '"Nunito Variable",system-ui,sans-serif', genis = W > H; c.width = W; c.height = H;
    return Promise.all([document.fonts.load('700 40px ' + SE, 'Işık'), document.fonts.load('800 40px ' + YU, 'Iş0')]).catch(function () { }).then(function () {
      var g = x.createLinearGradient(0, 0, 0, H); [[0, '#0E1033'], [.46, '#1E2158'], [.78, '#30357F'], [1, '#4A3A72']].forEach(function (s) { g.addColorStop(s[0], s[1]); }); x.fillStyle = g; x.fillRect(0, 0, W, H);
      var leke = function (cx, cy, r, ey, a, b) { x.save(); x.translate(cx, cy); x.scale(1, ey); var q = x.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, a); q.addColorStop(1, b); x.fillStyle = q; x.fillRect(-r, -r, 2 * r, 2 * r); x.restore(); };
      leke(W / 2, H * .46, W * .55, .9, 'rgba(108,114,214,.4)', 'rgba(108,114,214,0)'); leke(W / 2, H * 1.06, W * .8, .5, 'rgba(233,120,58,.5)', 'rgba(233,120,58,0)');
      var t = 7; for (var i = 0; i < 70; i++) { t = (t * 16807) % 2147483647; var sx = t % W; t = (t * 16807) % 2147483647; var sy = t % Math.round(H * .6); x.globalAlpha = .25 + (t % 50) / 100; x.fillStyle = i % 5 ? '#fff' : '#FFDFA6'; x.beginPath(); x.arc(sx, sy, 1 + (t % 3) * .7, 0, 7); x.fill(); } x.globalAlpha = 1;
      var n = o.harf.length, cx = genis ? W * .69 : W / 2, cy = genis ? H * .47 : H * .47, rx = genis ? W * .235 : W * .395, ry = genis ? H * .315 : H * .215, U = genis ? 1.38 : 2.35, f = yer(rx, ry);
      x.strokeStyle = 'rgba(233,190,115,.55)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy - 18 * U * .8, rx, ry, 0, 0, 7); x.stroke();
      var D = isaretler(o.m), sira = o.harf.map(function (_, i) { return i; }).sort(function (a, b) { return Math.cos(f(a / n)) - Math.cos(f(b / n)); });
      sira.forEach(function (i) {
        var a = f(i / n), k = (Math.cos(a) + 1) / 2, s = U * (.62 + .4 * k) * (i ? 1 : 1.42), px = cx + rx * Math.sin(a), py = cy + ry * Math.cos(a) + (i ? 0 : 10 * U), d = D[i];
        x.save(); x.translate(px, py); x.scale(s, s);
        if (d === 'r') { var q = x.createRadialGradient(0, 0, 8, 0, 0, 38); q.addColorStop(0, 'rgba(255,155,60,.62)'); q.addColorStop(1, 'rgba(255,155,60,0)'); x.fillStyle = q; x.fillRect(-40, -40, 80, 80); }
        var pr = x.createLinearGradient(0, -23, 0, 23); pr.addColorStop(0, '#E9BE73'); pr.addColorStop(1, '#8E5A22'); x.fillStyle = pr; x.beginPath(); x.roundRect(-8, -23, 16, 6, 2); x.roundRect(-8, 15, 16, 6, 2); x.fill();
        var b; if (d === 'r') { b = x.createRadialGradient(0, 0, 0, 0, 0, 26); b.addColorStop(0, '#FFE7A6'); b.addColorStop(.62, '#F7A84A'); b.addColorStop(1, '#D9682A'); } else { b = x.createLinearGradient(0, -20, 0, 18); b.addColorStop(0, d === 'w' ? '#2A2748' : '#4A50A8'); b.addColorStop(1, d === 'w' ? '#17152F' : '#262A6B'); }
        x.fillStyle = b; x.beginPath(); x.roundRect(-18, -20, 36, 38, 14); x.fill(); x.strokeStyle = d === 'r' ? 'rgba(255,231,166,.7)' : 'rgba(255,255,255,.2)'; x.lineWidth = 1; x.stroke();
        x.fillStyle = d === 'r' ? '#4E1D06' : d === 'w' ? '#8D86A6' : '#D3D6FA'; x.font = '700 20px ' + SE; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.harf[i], 0, 0); x.restore();
      });
      var y = function (s, px, py, font, renk, al) { x.font = font; x.fillStyle = renk; x.textAlign = al || 'center'; x.textBaseline = 'alphabetic'; x.fillText(s, px, py); };
      if (genis) {                                        // bağlantı önizlemesi: yazılar halkaya değmesin diye sığana kadar küçülür
        var sig = function (s, px, py, kalin, boy, aile, renk, en, al) { do x.font = kalin + ' ' + boy + 'px ' + aile; while (x.measureText(s).width > en && --boy > 20); y(s, px, py, x.font, renk, al || 'left'); };
        var B = [].concat(o.bas), t0 = B.length > 1 ? 200 : 236, t1 = t0 + (B.length - 1) * 88; B.forEach(function (s, i) { sig(s, 74, t0 + i * 88, 700, 92, SE, '#FBF1E2', 436); });
        (o.satir || []).forEach(function (s, i) { sig(s, 78, t1 + 70 + i * 46, 600, 32, YU, i ? '#C9CCF6' : '#FFDFA6', 430); }); sig(o.adres, 78, H - 82, 700, 27, YU, '#FFDFA6', 430);
        [].concat(o.orta || []).forEach(function (s, i, l) { sig(s, cx, cy + 8 + (i - (l.length - 1) / 2) * 54, 700, 46, SE, '#FBF1E2', 430, 'center'); });
      }
      else {
        y(o.bas, W / 2, H * .125, '700 104px ' + SE, '#FBF1E2'); y(o.alt, W / 2, H * .125 + 58, '650 36px ' + YU, '#C9CCF6');
        x.font = '800 190px ' + YU; var a1 = x.measureText(o.buyuk).width; x.font = '800 78px ' + YU; var a2 = x.measureText(o.kucuk).width, sol = W / 2 - (a1 + a2 + 6) / 2; y(o.buyuk, sol, cy + 34, '800 190px ' + YU, '#FBF1E2', 'left'); y(o.kucuk, sol + a1 + 6, cy + 34, '800 78px ' + YU, '#FFDFA6', 'left'); y(o.sure, W / 2, cy + 98, '700 46px ' + YU, '#C9CCF6');
        y(o.davet, W / 2, H * .895, '700 58px ' + SE, '#FBF1E2'); y(o.adres, W / 2, H * .945, '700 32px ' + YU, '#FFDFA6');
      }
      return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(); }, 'image/png'); });
    });
  }

  /* ---------- klavye ve olaylar ---------- */
  var harfYap = function (c) { c = c.replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return /^[a-z]$/.test(c) ? c : ''; };
  $('#tTus').innerHTML = A.tuslar.map(function (s, i) { return '<div>' + (i === 2 ? '<button type="button" class="gnis tpas" data-pas aria-label="' + es(M.pas) + '">' + (M.pas.length > 4 ? IKON.pas : es(M.pas)) + '</button>' : '') + s.split('').map(function (c) { return '<button type="button" data-k="' + c.toLowerCase() + '">' + c + '</button>'; }).join('') + (i === 2 ? '<button type="button" class="gnis" data-sil aria-label="' + es(M.sil) + '">' + IKON.sil + '</button>' : '') + '</div>'; }).join('');
  $('#tur>.pas').innerHTML = IKON.pas + '<span>' + es(M.pas) + '</span>'; $('#tAra').innerHTML = IKON.ara; $('#tAra').setAttribute('aria-label', M.ara); $('#tNot').textContent = M.tus; $('#tKutuAd').textContent = M.kelimen;
  var bas = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.k) tus(b.dataset.k); else if ('sil' in b.dataset) silTus(); else if ('pas' in b.dataset) pas(); };
  // Dokunuşta hemen yaz (tıklama beklenmez); klavye ve VoiceOver etkinleştirmesi click ile gelir.
  $('#tTus').addEventListener('pointerdown', function (e) { if (e.button) return; e.preventDefault(); this._t = e.timeStamp; bas(e); });
  $('#tTus').addEventListener('click', function (e) { if (this._t && e.timeStamp - this._t < 900 && e.detail) return; bas(e); });
  $('#tur>.pas').addEventListener('click', function () { pas(); odak(); }); $('#tAra').addEventListener('click', araVer);
  document.addEventListener('keydown', function (e) {
    if (!G || e.metaKey || e.ctrlKey || e.altKey) return; var buton = e.target.closest && e.target.closest('button,a');
    if (e.key === 'Escape') { e.preventDefault(); if (G.kip === 'ara') $('#tPerde .v-cta').click(); else araVer(); return; }
    if (G.kip !== 'oyna') return;
    if (e.key === 'Backspace') { e.preventDefault(); silTus(); }
    else if (e.key === ' ' && !buton) { e.preventDefault(); if (!e.repeat) pas(); }
    else if (e.key === 'Enter' && !buton) { e.preventDefault(); if (e.repeat) return; var y = G.L[G.at].y; if (G.yaz.every(function (c, i) { return !c || i === y; })) pas(); else soz(T('eksik', { n: G.yaz.length })); }
    else if (e.key.length === 1) { var c = harfYap(e.key); if (c) { e.preventDefault(); if (!e.repeat) tus(c); } }
  });
  $('#tKutu input').addEventListener('input', function () { var v = this.value; this.value = ''; v.split('').forEach(function (c) { c = harfYap(c); if (c) tus(c); }); });   // dikte ve sanal klavyeler
  $('#tKutu').addEventListener('click', odak);
  document.addEventListener('visibilitychange', function () { if (document.hidden) araVer(); });
  addEventListener('pagehide', function () { if (G) araVer(); });
  function olc() {
    if (!$('#giris').hidden) $('#giris').style.setProperty('--alan', $('.alt').offsetHeight + 6 + 'px');
    ['g', 't', 'b'].forEach(function (k) { if (halkalar[k]) halkalar[k].olc(); });
    var g = halkalar.t && halkalar.t.g, I = $('#tIpucu'); if (g) { var en = Math.min(2 * g.rx - 84 * g.u, g.genis ? 620 : 420); I.style.width = en + 'px'; I.style.left = g.cx - en / 2 + 'px'; I.style.top = g.cy - g.ry + 14 * g.u + 'px'; I.style.height = 2 * g.ry - 14 * g.u - 23 * g.on - 2 + 'px'; }
  }
  addEventListener('resize', olc); if (window.ResizeObserver) new ResizeObserver(olc).observe($('#oyun'));

  /* ---------- açılış ---------- */
  function ac1() {
    var t = location.hash.slice(1), b = gunNo(simdi()), n = b; davetBozuk = false;
    if (/^\d+\./.test(t)) {
      davet = coz(t); if (davet && davet.n <= b) { n = davet.n; var ben = K.g[n]; if (!ben || ben.m !== davet.k.m || ben.s !== davet.k.s) { K.a[n] = davet.k; yaz(); } } else davetBozuk = true;
      history.replaceState(null, '', location.pathname + location.search);
    }
    if (G) return; var k = K.g[n]; if (k) sonuc(n, k, k.x || n !== b ? 'eski' : 'gun'); else giris(n);
  }
  addEventListener('hashchange', ac1); ac1();
  if (yerelMi) window.__isik = { get G() { return G; }, kart: kart, kodla: kodla, coz: coz, K: K, gunNo: function () { return gunNo(simdi()); } };
})();
