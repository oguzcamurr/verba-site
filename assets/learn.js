/* Verba learning pages: listen, print, quizzes, the "add to Verba" page. No tracking, no cookies, no third-party code. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  var fmt = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); };
  var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  // listen: Verba's own recordings (/assets/ses/); the browser's English voice only if a recording cannot be played
  var ses = null, calan = null;
  var sus = function () { if (calan) calan.classList.remove("on"); calan = null; if (ses) { ses.onended = ses.onerror = null; ses.pause(); } if (window.speechSynthesis) speechSynthesis.cancel(); };
  var robot = function (b) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return sus();
    var u = new SpeechSynthesisUtterance(b.getAttribute("data-say"));
    u.lang = "en-US"; u.rate = 0.9;
    u.onend = u.onerror = function () { if (calan === b) sus(); };
    speechSynthesis.speak(u);
  };
  document.querySelectorAll(".say").forEach(function (b) {
    var ad = b.getAttribute("data-ses");
    if (!ad && !window.speechSynthesis) return;
    b.hidden = false;
    b.addEventListener("click", function () {
      sus(); calan = b; b.classList.add("on");
      if (!ad) return robot(b);
      ses = ses || new Audio();
      var bitti = false, dus = function (e) { if (bitti || calan !== b || (e && e.name === "AbortError")) return; bitti = true; robot(b); };
      ses.onended = function () { if (calan === b) sus(); }; ses.onerror = function () { dus(); };
      ses.src = "/assets/ses/" + ad + ".m4a";
      var p = ses.play(); if (p && p.catch) p.catch(dus);
    });
  });
  document.querySelectorAll("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  // the "add to Verba" link for a list of [word, meaning]
  function importHref(cfg, name, words, withMeaning) {
    var w = words.map(function (x) { return x[0].replace(/[|=]/g, " ") + (withMeaning ? "=" + x[1].replace(/\|/g, " ") : ""); }).join("|");
    return cfg.import + "?n=" + encodeURIComponent(name.slice(0, 40)) + "&c=" + encodeURIComponent(cfg.ct) + "&w=" + encodeURIComponent(w);
  }

  // ---- quizzes
  var box = $("[data-quiz]"), dataEl = $("#quiz-data");
  if (box && dataEl) {
    var D = JSON.parse(dataEl.textContent), U = D.cfg.ui;
    var options = function (item, pool) {
      var same = pool.filter(function (x) { return x[1] !== item[1] && x[2] === item[2]; });
      var other = pool.filter(function (x) { return x[1] !== item[1] && x[2] !== item[2]; });
      var picks = [], seen = {}; seen[item[1]] = 1;
      shuffle(same).concat(shuffle(other)).some(function (x) { if (!seen[x[1]]) { seen[x[1]] = 1; picks.push(x[1]); } return picks.length === 3; });
      return shuffle(picks.concat([item[1]]));
    };
    var ask = function (item, pool, i, n, done, idk) {
      box.innerHTML = "";
      var top = el("div", "q-top"); top.appendChild(el("span", "", fmt(U.q, { i: i + 1, n: n })));
      if (D.mode === "level") top.appendChild(el("span", "", fmt(U.level_step, { lv: item.lv })));
      var bar = el("div", "bar"), fill = el("i"); fill.style.width = (100 * i / n) + "%"; bar.appendChild(fill);
      var word = el("div", "q-word", item[0]); word.lang = "en";
      var opts = el("div", "opts"), fb = el("p", "fb");
      box.append(top, bar, word, el("p", "q-pick", U.pick), opts, fb);
      var answer = function (btn, ok) {
        opts.querySelectorAll("button").forEach(function (b) { b.disabled = true; if (b.textContent === item[1]) b.classList.add("ok"); });
        if (!ok && btn) btn.classList.add("no");
        fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? U.right : fmt(U.wrong, { m: item[1] });
        setTimeout(function () { done(ok); }, ok ? 650 : 1500);
      };
      options(item, pool).forEach(function (m) {
        var b = el("button", "opt", m); b.type = "button";
        b.addEventListener("click", function () { answer(b, m === item[1]); });
        opts.appendChild(b);
      });
      if (idk) { var k = el("button", "opt idk", U.dont_know); k.type = "button"; k.addEventListener("click", function () { answer(null, false); }); opts.appendChild(k); }
      var first = opts.querySelector("button"); if (first) first.focus({ preventScroll: true });
    };
    var result = function (title, text, missed, listHref, listLabel) {
      box.innerHTML = "";
      box.append(el("h2", "res-h", title));
      if (text) box.appendChild(el("p", "res-p", text));
      var act = el("div", "l-actions");
      if (missed.length) {
        var add = el("a", "btn primary", fmt(U.add_missed, { n: missed.length }));
        add.href = importHref(D.cfg, fmt(U.add_list_name, { lv: D.level || "" }), missed, false); act.appendChild(add);
      }
      if (listHref) { var l = el("a", "btn", listLabel); l.href = listHref; act.appendChild(l); }
      var again = el("button", "btn ghost", U.again); again.type = "button"; again.addEventListener("click", start); act.appendChild(again);
      box.appendChild(act);
      if (missed.length) {
        box.appendChild(el("h3", "", U.missed)).style.marginTop = "22px";
        var ul = el("ul", "missed");
        missed.forEach(function (x) { var li = el("li"), b = el("b", "", x[0]); b.lang = "en"; li.append(b, document.createTextNode(x[1])); ul.appendChild(li); });
        box.appendChild(ul);
      }
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    var start = function () {
      if (D.mode === "vocab") {
        var qs = shuffle(D.items.slice()).slice(0, D.n), k = 0, missed = [];
        var step = function (i) {
          if (i === qs.length) {
            return result(fmt(U.score, { n: qs.length, k: k }), missed.length ? "" : U.perfect, missed, D.list, fmt(U.study, { lv: D.level }));
          }
          ask(qs[i], D.items, i, qs.length, function (ok) { if (ok) k++; else missed.push(qs[i]); step(i + 1); }, false);
        };
        step(0);
      } else {
        var levels = Object.keys(D.levels), li = 0, total = 0, missedL = [];
        var runLevel = function () {
          if (li === levels.length) {
            return result(U.level_all, "", missedL, D.cfg.lists + "c2/", fmt(U.study, { lv: "C2" }));
          }
          var lv = levels[li], pool = D.levels[lv], qs = shuffle(pool.slice()).slice(0, 4), right = 0;
          var step = function (i) {
            if (i === qs.length) {
              if (right >= 3) { li++; return runLevel(); }
              D.level = lv;
              return result(fmt(U.level_result, { lv: lv }), fmt(U.level_result_p, { lv: lv }), missedL, D.cfg.lists + lv.toLowerCase() + "/", fmt(U.study, { lv: lv }));
            }
            var item = qs[i].slice(); item.lv = lv;
            ask(item, pool, total, levels.length * 4, function (ok) { total++; if (ok) right++; else missedL.push(qs[i]); step(i + 1); }, true);
          };
          step(0);
        };
        runLevel();
      }
    };
    box.innerHTML = "";
    var go = el("button", "btn primary", U.start); go.type = "button"; go.addEventListener("click", start);
    box.appendChild(go);
  }

  // ---- "add to Verba" page: the same verba://list link the app's own share pages use
  var imp = $("#import-data");
  if (imp) {
    var C = JSON.parse(imp.textContent), I = C.ui, q = new URLSearchParams(location.search);
    var words = (q.get("w") || "").split("|").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 200);
    var name = (q.get("n") || "").slice(0, 40), ct = q.get("c");
    if (C.allowed.indexOf(ct) >= 0) $("#imp-store").href = C.store.replace("CT", ct);
    if (words.length) {
      if (name) $("#imp-title").textContent = name;
      $("#imp-lead").textContent = fmt(I.lead, { n: words.length });
      var ol = $("#imp-words");
      words.forEach(function (w) { var li = el("li", "", w.split("=")[0]); li.lang = "en"; ol.appendChild(li); });
      var app = C.app + "?l=" + C.lang + "&n=" + encodeURIComponent(name) + "&w=" + encodeURIComponent(words.join("|"));
      $("#imp-open").href = app;
      // the app opens → the page goes to the background; still visible after a moment → Verba isn't installed
      $("#imp-open").addEventListener("click", function () {
        setTimeout(function () {
          if (document.visibilityState === "visible") { $("#imp-missing").hidden = false; $("#imp-store").classList.add("primary"); }
        }, 1600);
      });
    } else {
      $("#imp-open").hidden = true;
    }
  }
})();
