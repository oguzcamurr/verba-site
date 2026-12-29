/* Kelime denemesi. JavaScript yoksa sorular ve açıklamalar sayfada açılır kutu olarak durur. Hiçbir cevap saklanmaz ya da gönderilmez. */
(function () {
  "use strict";
  var D = document, liste = D.getElementById("d-liste"), son = D.getElementById("d-son");
  if (!liste || !son) return;
  var sorular = [].slice.call(liste.querySelectorAll(".d-soru")), cevap = 0, dogru = 0, yanlis = [], tur = {};
  var el = function (t, c, m) { var n = D.createElement(t); if (c) n.className = c; if (m != null) n.textContent = m; return n; };
  liste.classList.add("d-js");

  function bitir() {
    son.textContent = ""; son.hidden = false;
    son.append(el("h2", "", "Sonucun"), el("p", "d-puan", dogru + "/" + sorular.length));
    son.appendChild(el("p", "", yanlis.length === 0 ? "Hepsi doğru. Bu düzeyde kelime seni zorlamıyor; sıradaki iş hız ve okuma." : yanlis.length <= 5 ? "Temelin sağlam. Takıldığın kelimeleri aşağıya koyduk." : "Bu kelimeler henüz yerine oturmamış. Hepsini birden değil, günde birkaçını çalış."));
    var t = el("ul", "d-tur"); Object.keys(tur).forEach(function (k) { t.appendChild(el("li", "", k + ": " + tur[k][0] + "/" + tur[k][1])); }); son.appendChild(t);
    var is = el("div", "l-actions");
    if (yanlis.length) {
      son.appendChild(el("h3", "", "Takıldığın kelimeler"));
      var ul = el("ul", "missed"); yanlis.forEach(function (x) { var li = el("li"), b = el("b", "", x[0]); b.lang = "en"; li.append(b, D.createTextNode(x[1])); ul.appendChild(li); }); son.appendChild(ul);
      var a = el("a", "btn primary", "Bu " + yanlis.length + " kelimeyi Verba'da çalış");
      a.href = liste.dataset.ekle + "?n=" + encodeURIComponent("Deneme: yanlışlarım") + "&c=" + encodeURIComponent(liste.dataset.ct) + "&w=" + encodeURIComponent(yanlis.map(function (x) { return x[0] + "=" + x[1]; }).join("|"));
      is.appendChild(a);
    }
    var p = el("a", "btn", "Kelime planımı çıkar"); p.href = "/tr/sinav-kelime-plani/";
    var py = el("button", "btn", "Denemeyi paylaş"); py.type = "button";
    var bilgi = el("p", "note"); bilgi.setAttribute("role", "status");
    py.addEventListener("click", function () {
      var u = location.origin + location.pathname, m = "YDS ve YÖKDİL tarzı 15 soruluk kelime denemesinde " + dogru + " doğru yaptım.";
      if (navigator.share) navigator.share({ title: "Kelime denemesi", text: m, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(m + " " + u).then(function () { bilgi.textContent = "Bağlantı kopyalandı."; }, function () { bilgi.textContent = u; });
      else bilgi.textContent = u;
    });
    var y = el("button", "btn", "Baştan çöz"); y.type = "button"; y.addEventListener("click", bastan);
    is.append(p, py, y); son.append(is, bilgi);
    son.focus({ preventScroll: true });
    son.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  function bastan() {
    cevap = dogru = 0; yanlis = []; tur = {}; son.hidden = true;
    sorular.forEach(function (s) { s.classList.remove("d-bitti"); s.querySelector(".d-ac").open = false; s.querySelectorAll("input").forEach(function (i) { i.checked = false; i.disabled = false; }); s.querySelectorAll("label").forEach(function (l) { l.classList.remove("dogru", "yanlis"); }); });
    sorular[0].scrollIntoView({ block: "start" });
  }
  function isaretle(s) {
    if (s.classList.contains("d-bitti")) return;
    var sec = s.querySelector("input:checked"); if (!sec) return;
    var c = +s.dataset.c, v = +sec.value, ok = v === c, lab = s.querySelectorAll("label");
    s.classList.add("d-bitti"); lab[c].classList.add("dogru"); if (!ok) lab[v].classList.add("yanlis");
    s.querySelectorAll("input").forEach(function (i) { i.disabled = true; });
    var ac = s.querySelector(".d-ac"); ac.open = true;
    var ilk = ac.querySelector("p"); ilk.tabIndex = -1; ilk.focus({ preventScroll: true });
    tur[s.dataset.t] = tur[s.dataset.t] || [0, 0]; tur[s.dataset.t][1]++; cevap++;
    if (ok) { dogru++; tur[s.dataset.t][0]++; } else yanlis.push([s.dataset.w, s.dataset.m]);
    if (cevap === sorular.length) bitir();
  }
  // Dokunma, fare ve ekran okuyucu hemen işaretler. Ok tuşları yalnız şıklar arasında gezer; Enter ya da boşluk onaylar.
  var ok = false;
  liste.addEventListener("keydown", function (e) {
    ok = /^Arrow/.test(e.key);
    if ((e.key === "Enter" || e.key === " ") && e.target.type === "radio") { e.preventDefault(); e.target.checked = true; isaretle(e.target.closest(".d-soru")); }
  });
  liste.addEventListener("change", function (e) { if (ok) { ok = false; return; } isaretle(e.target.closest(".d-soru")); });
})();
