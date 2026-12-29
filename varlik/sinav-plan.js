/* Sınav kelime planı. Tarihler sayfadaki #sinavlar JSON'undan gelir; hiçbir şey saklanmaz, hiçbir yere gönderilmez. */
(function (kok) {
  "use strict";
  var ARA = [1, 3, 7, 15, 31, 63];           // 1, 2, 4, 8, 16, 32 günlük aralıkların ilk günden uzaklığı
  var YENI_SN = 40, TEKRAR_SN = 8, UNUTMA = 1.2, EN_COK = 25, RAHAT = 15;

  function gunFarki(a, b) { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5); }
  function gunEkle(a, n) { return new Date(Date.parse(a + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10); }
  function bugunTR() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function sonTekrar(gun) { return gun >= 60 ? 7 : gun >= 21 ? 5 : gun >= 10 ? 3 : gun >= 2 ? 1 : 0; }

  // Her gün için yeni kelime ve tekrar yükü
  function yuk(gun, ogren, gunluk, hedef) {
    var yeni = [], rev = [], dk = [], kalan = hedef, i, j;
    for (i = 0; i < gun; i++) { var n = i < ogren ? Math.min(gunluk, kalan) : 0; yeni.push(n); kalan -= n; }
    for (i = 0; i < gun; i++) {
      var r = 0; for (j = 0; j < ARA.length; j++) if (i - ARA[j] >= 0) r += yeni[i - ARA[j]];
      rev.push(r * UNUTMA); dk.push((yeni[i] * YENI_SN + rev[i] * TEKRAR_SN) / 60);
    }
    return { yeni: yeni, rev: rev, dk: dk };
  }
  // En yoğun 7 günün günlük ortalaması
  function tepe(dizi) {
    var w = Math.min(7, dizi.length), en = 0, i, j;
    for (i = 0; i + w <= dizi.length; i++) { var t = 0; for (j = 0; j < w; j++) t += dizi[i + j]; en = Math.max(en, t / w); }
    return en;
  }
  function planla(gun, hedef, dakika) {
    var son = sonTekrar(gun), ogren = Math.max(1, gun - son), gunluk = Math.max(1, Math.ceil(hedef / ogren));
    var y = yuk(gun, ogren, gunluk, hedef), dk = Math.ceil(tepe(y.dk)), sigan = 0, n;
    for (n = 1; n <= EN_COK; n++) if (tepe(yuk(gun, ogren, n, n * ogren).dk) <= dakika) sigan = n;
    var ulasilir = Math.floor(sigan * ogren / 10) * 10;
    var durum = dk > dakika || gunluk > EN_COK ? "sigmaz" : gunluk > RAHAT ? "siki" : "olur";
    var hafta = [], top = 0;
    for (var i = 0; i < gun; i += 7) {
      var s = Math.min(i + 7, gun), ye = 0, re = 0;
      for (var j = i; j < s; j++) { ye += y.yeni[j]; re += y.rev[j]; }
      top += ye; hafta.push({ bas: i, son: s - 1, yeni: ye, toplam: top, tekrar: Math.round(re / (s - i)) });
    }
    return { gun: gun, son: son, ogren: ogren, gunluk: gunluk, dk: dk, tekrar: Math.round(tepe(y.rev)), durum: durum, sigan: sigan, ulasilir: ulasilir, hafta: hafta };
  }
  function basvuru(s, bugun) {
    var b = s.basvuru, g = s.gec;
    if (bugun < b[0]) return ["once", b];
    if (bugun <= b[1]) return ["acik", b];
    if (g && bugun < g[0]) return ["gec-once", g];
    if (g && bugun <= g[1]) return ["gec-acik", g];
    return ["bitti", null];
  }
  var api = { planla: planla, gunFarki: gunFarki, gunEkle: gunEkle, basvuru: basvuru, yuk: yuk, tepe: tepe };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }

  // ---- sayfa
  var D = document, $ = function (s) { return D.querySelector(s); };
  var form = $("#p-form"), out = $("#p-out"), veri = $("#sinavlar");
  if (!form || !out || !veri) return;
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var par = function (t) { return t.split("-").map(Number); };
  var kisa = function (t) { var p = par(t); return p[2] + " " + AY[p[1] - 1]; };
  var uzun = function (t) { return kisa(t) + " " + par(t)[0] + " " + GUN[new Date(t + "T00:00:00Z").getUTCDay()]; };
  var aralik = function (a, b) { if (a === b) return kisa(a); var p = par(a), q = par(b); return p[1] === q[1] ? p[2] + "-" + kisa(b) : kisa(a) + " - " + kisa(b); };
  var bin = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, "."); };
  var el = function (t, c, m) { var n = D.createElement(t); if (c) n.className = c; if (m != null) n.textContent = m; return n; };

  var bugun = bugunTR();
  var S = JSON.parse(veri.textContent).filter(function (s) { return gunFarki(bugun, s.tarih) > 0; });
  var sec = $("#p-sinav"), hedef = $("#p-hedef"), dakika = $("#p-dakika"), seviye = $("#p-seviye"), liste = $("#p-liste");
  if (!S.length) { form.hidden = true; out.textContent = "Bu takvimdeki sınavların hepsi geçti. Yeni tarihler için ÖSYM sınav takvimine bak."; return; }
  sec.textContent = "";
  S.forEach(function (s) { var o = el("option", "", s.ad + " · " + kisa(s.tarih)); o.value = s.id; sec.appendChild(o); });
  var sinav = function () { return S.filter(function (s) { return s.id === sec.value; })[0] || S[0]; };
  var LISTE = { yds: [1284, "YDS"], yokdil: [1134, "YÖKDİL"] };
  function listeDugmesi() { var l = LISTE[sinav().tur]; liste.hidden = !l; if (l) { liste.value = l[0]; liste.textContent = bin(l[0]) + " (Verba " + l[1] + " listesinin tamamı)"; } }

  // Paylaşılan bağlantı: #s=yokdil-1&h=500&d=20&v=b1
  function adresten() {
    var q = {}; location.hash.slice(1).split("&").forEach(function (x) { var p = x.split("="); if (p[1]) q[p[0]] = decodeURIComponent(p[1]); });
    var ayni = S.filter(function (s) { return s.id === q.s || s.tur === q.s; })[0]; if (ayni) sec.value = ayni.id;
    if (/^\d{2,4}$/.test(q.h || "")) hedef.value = q.h;
    [[dakika, q.d], [seviye, q.v]].forEach(function (x) { for (var i = 0; i < x[0].options.length; i++) if (x[0].options[i].value === x[1]) x[0].value = x[1]; });
    listeDugmesi();
    return !!(ayni || q.h);
  }
  function adres() { return location.origin + location.pathname + "#s=" + sec.value + "&h=" + hedef.value + "&d=" + dakika.value + "&v=" + seviye.value; }

  function icsMetni(s, p) {
    var k = [], ek = function (t, ad, ac) {
      k.push("BEGIN:VEVENT", "UID:verba-" + s.id + "-" + k.length + "@verbavocab.com", "DTSTAMP:" + bugun.replace(/-/g, "") + "T000000Z", "DTSTART;VALUE=DATE:" + t.replace(/-/g, ""),
        "DTEND;VALUE=DATE:" + gunEkle(t, 1).replace(/-/g, ""), "SUMMARY:" + ad.replace(/([,;])/g, "\\$1"), "DESCRIPTION:" + ac.replace(/([,;])/g, "\\$1"), "TRANSP:TRANSPARENT", "END:VEVENT");
    };
    var b = basvuru(s, bugun);
    if (b[1]) { if (b[1][0] > bugun) ek(b[1][0], s.ad + (b[0] === "gec-once" ? " geç başvuru günü" : " başvurusu başlıyor"), "Tarihi ÖSYM sınav takviminden doğrula."); if (b[1][1] !== b[1][0]) ek(b[1][1], s.ad + " başvurusunda son gün", "Tarihi ÖSYM sınav takviminden doğrula."); }
    p.hafta.forEach(function (h, i) { ek(gunEkle(bugun, h.bas), (i + 1) + ". hafta: " + (h.yeni ? h.yeni + " yeni kelime" : "yalnız tekrar"), "Hafta sonunda toplam " + h.toplam + " kelime, günde yaklaşık " + h.tekrar + " tekrar."); });
    ek(s.tarih, s.ad, "Sınav günü. Saat ve yer için Sınava Giriş Belgene bak.");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Verba//Sinav kelime plani//TR", "CALSCALE:GREGORIAN"].concat(k, ["END:VCALENDAR"]).join("\r\n") + "\r\n";
  }

  function goster(kaydir) {
    var s = sinav(), h = Math.max(50, Math.min(3000, parseInt(hedef.value, 10) || 500)), d = +dakika.value, gun = gunFarki(bugun, s.tarih), p = planla(gun, h, d);
    hedef.value = h; out.textContent = "";
    var bas = el("p", "p-gun"); bas.append(el("b", "", String(gun)), D.createTextNode(" gün kaldı")); out.appendChild(bas);
    out.appendChild(el("p", "p-ad", s.ad + " · " + uzun(s.tarih)));

    var b = basvuru(s, bugun), bm = { "once": "Başvuru " + (b[1] ? aralik(b[1][0], b[1][1]) : "") + " arasında.", "acik": "Başvuru açık, son gün " + (b[1] ? kisa(b[1][1]) : "") + ".", "gec-once": "Normal başvuru bitti. Geç başvuru: " + (b[1] ? aralik(b[1][0], b[1][1]) : "") + ".", "gec-acik": "Bugün geç başvuru açık.", "bitti": "Bu sınavın başvurusu bitti. Başvurmadıysan listeden sonraki sınavı seç." }[b[0]];
    out.appendChild(el("p", "p-basvuru" + (b[0] === "bitti" ? " uyari" : ""), bm));

    var ozet = el("ul", "p-ozet"), sat = function (n, t) { var li = el("li"); li.append(el("b", "", n), el("span", "", t)); ozet.appendChild(li); };
    sat(bin(p.gunluk), "yeni kelime, günde"); sat("~" + bin(p.tekrar), "tekrar, en yoğun haftada günde"); sat("~" + p.dk + " dk", "en yoğun haftada günde"); out.appendChild(ozet);

    var k = el("div", "p-karar " + p.durum);
    if (p.durum === "olur") k.append(el("h3", "", "Bu plan gerçekçi"), el("p", "", "Günde " + d + " dakikana sığıyor. " + (p.son ? "Son " + p.son + " gün yeni kelime yok, yalnız tekrar var." : "")));
    else if (p.durum === "siki") k.append(el("h3", "", "Olur ama sıkı"), el("p", "", "Süren yetiyor, ama günde " + p.gunluk + " yeni kelime uzun süre taşıması zor bir sayı. Birkaç gün geride kalırsan hedefi küçült, tekrarı bırakma."));
    else {
      k.append(el("h3", "", "Bu hedef süreye sığmıyor"));
      var m = p.ulasilir >= 50 ? "Günde " + d + " dakikayla gerçekçi hedef yaklaşık " + bin(p.ulasilir) + " kelime." : "Bu kadar kısa sürede yeni kelime eklemek yerine bildiklerini tekrar etmek daha akıllıca.";
      if (p.gunluk <= EN_COK) m += " " + bin(h) + " kelimede kalmak istersen günde en az " + p.dk + " dakika ayırman gerekir.";
      else m += " " + bin(h) + " kelime günde " + p.gunluk + " yeni kelime demek; çoğu kişi bunu haftalarca sürdüremez.";
      k.appendChild(el("p", "", m));
      if (p.ulasilir >= 50 && p.ulasilir < h) { var dz = el("button", "btn", "Planı " + bin(p.ulasilir) + " kelimeye göre kur"); dz.type = "button"; dz.addEventListener("click", function () { hedef.value = p.ulasilir; goster(true); }); k.appendChild(dz); }
    }
    out.appendChild(k);
    if (seviye.value === "a") { var a = el("p", "p-oneri"), l = el("a", "", "seviye testi"); l.href = "/tr/seviye-testi/"; a.append(D.createTextNode("Temel kelimelerde eksiğin varsa sınav kelimeleri boşa gider: cümlenin geri kalanı anlaşılmaz. İlk haftalarda A1-A2 kelimelerini kapat, sonra bu plana geç. Emin değilsen iki dakikalık ")); a.append(l, D.createTextNode(" yol gösterir.")); out.appendChild(a); }

    var t = el("table", "p-hafta"), c = el("caption", "", "Hafta hafta plan"), th = el("thead"), tr = el("tr"), tb = el("tbody");
    ["Hafta", "Yeni", "Toplam", "Günlük tekrar"].forEach(function (x) { var e = el("th", "", x); e.scope = "col"; tr.appendChild(e); });
    th.appendChild(tr); t.append(c, th, tb);
    p.hafta.forEach(function (w, i) { var r = el("tr"), e = el("th", "", aralik(gunEkle(bugun, w.bas), gunEkle(bugun, w.son))); e.scope = "row"; r.append(e, el("td", "", w.yeni ? String(w.yeni) : "yok"), el("td", "", bin(w.toplam)), el("td", "", "~" + w.tekrar)); if (i > 5) r.hidden = true; tb.appendChild(r); });
    out.appendChild(t);
    if (p.hafta.length > 6) { var ac = el("button", "btn p-ac", "Kalan " + (p.hafta.length - 6) + " haftayı göster"); ac.type = "button"; ac.addEventListener("click", function () { tb.querySelectorAll("tr[hidden]").forEach(function (r) { r.hidden = false; }); ac.remove(); }); out.appendChild(ac); }

    var is = el("div", "l-actions"), tk = el("a", "btn", "Takvimime ekle"), py = el("button", "btn", "Planı paylaş"), bilgi = el("p", "p-bilgi"); bilgi.setAttribute("role", "status");
    tk.href = URL.createObjectURL(new Blob([icsMetni(s, p)], { type: "text/calendar;charset=utf-8" })); tk.download = "verba-" + s.id + "-plani.ics"; py.type = "button";
    py.addEventListener("click", function () {
      var u = adres(), m = s.ad + " için kelime planım: " + gun + " gün, günde " + p.gunluk + " yeni kelime.";
      if (navigator.share) navigator.share({ title: "Sınav kelime planı", text: m, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(m + " " + u).then(function () { bilgi.textContent = "Bağlantı kopyalandı."; }, function () { bilgi.textContent = u; });
      else bilgi.textContent = u;
    });
    is.append(tk, py); out.append(is, bilgi);
    var app = $("#p-app"); if (app) out.appendChild(app.content.cloneNode(true));
    if (kaydir) out.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  sec.addEventListener("change", listeDugmesi);
  form.querySelectorAll("[data-h]").forEach(function (b) { b.addEventListener("click", function () { hedef.value = b.value; }); });
  form.addEventListener("submit", function (e) { e.preventDefault(); goster(true); });
  addEventListener("hashchange", function () { if (adresten()) goster(false); });
  if (adresten()) goster(false);
})(this);
