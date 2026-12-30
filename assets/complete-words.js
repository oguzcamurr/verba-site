/* "Complete the Words" practice. Without JavaScript the boxes still take letters and the answers open below each text. Nothing is stored or sent. */
(function () {
  "use strict";
  var D = document, texts = [].slice.call(D.querySelectorAll(".cw-t")), end = D.getElementById("cw-son"), done = 0, right = 0, kinds = {}, missed = [];
  if (!texts.length || !end) return;
  var el = function (t, c, m) { var n = D.createElement(t); if (c) n.className = c; if (m != null) n.textContent = m; return n; };
  var norm = function (s) { return s.trim().toLowerCase(); };

  function finish() {
    end.textContent = ""; end.hidden = false;
    end.append(el("h2", "", "Your result: " + right + " of 50"));
    var ul = el("ul");
    Object.keys(kinds).forEach(function (k) { ul.appendChild(el("li", "", k.charAt(0).toUpperCase() + k.slice(1) + "s: " + kinds[k][0] + " of " + kinds[k][1])); });
    end.appendChild(ul);
    end.appendChild(el("p", "", "This is practice, not a TOEFL score."));
    if (missed.length) { var p = el("p"); p.append(el("strong", "", "Words to learn: "), D.createTextNode(missed.join(", ") + ".")); end.appendChild(p); }
    var again = el("button", "btn", "Start again"); again.type = "button"; again.addEventListener("click", reset); end.appendChild(again);
    end.focus({ preventScroll: true });
    end.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  function reset() {
    done = right = 0; kinds = {}; missed = []; end.hidden = true;
    texts.forEach(function (t) {
      t.querySelectorAll(".cw").forEach(function (w) { w.classList.remove("ok", "no"); var i = w.querySelector("input"); i.value = ""; i.readOnly = false; i.removeAttribute("aria-invalid"); var x = w.querySelector(".cw-dg"); if (x) x.remove(); });
      t.querySelector(".cw-k").hidden = false; t.querySelector(".cw-s").textContent = ""; t.querySelector(".cw-c").open = false;
    });
    texts[0].scrollIntoView({ block: "start" });
  }
  function check(t) {
    var n = 0, btn = t.querySelector(".cw-k"); if (btn.hidden) return;
    t.querySelectorAll(".cw").forEach(function (w) {
      var i = w.querySelector("input"), a = i.dataset.a.split("|"), ok = a.indexOf(norm(i.value)) > -1, k = i.dataset.k;
      kinds[k] = kinds[k] || [0, 0]; kinds[k][1]++; i.readOnly = true; w.classList.add(ok ? "ok" : "no");
      if (ok) { n++; kinds[k][0]++; } else { var word = w.querySelector(".cw-a").textContent + a[0]; missed.push(word); i.setAttribute("aria-invalid", "true"); i.after(el("span", "cw-dg", word)); }
    });
    right += n; done++; btn.hidden = true;
    t.querySelector(".cw-s").textContent = n + " of 10 correct"; t.querySelector(".cw-c").open = true;
    if (done === texts.length) finish();
  }
  texts.forEach(function (t) {
    var box = [].slice.call(t.querySelectorAll("input")), b = t.querySelector(".cw-k");
    b.hidden = false; b.addEventListener("click", function () { check(t); });
    box.forEach(function (i, k) {
      i.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); if (box[k + 1]) box[k + 1].focus(); else b.focus(); }
        else if (e.key === "Backspace" && !i.value && box[k - 1]) { e.preventDefault(); box[k - 1].focus(); }
      });
      i.addEventListener("input", function (e) { if (!e.isComposing && i.value.length === i.maxLength && box[k + 1]) box[k + 1].focus(); });
    });
  });
})();
