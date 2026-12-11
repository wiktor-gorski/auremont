/* Auremont Treuhand – Konzeptwebsite von Peakvio. Keine Tracker, keine Datenübermittlung. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile Navigation ---------- */
  var menuBtn = document.querySelector(".menu-button");
  var nav = document.getElementById("main-nav");
  function closeMenu() {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.querySelector(".label").textContent = "Menü";
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMenu();
      } else {
        if (header) nav.style.setProperty("--nav-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
        menuBtn.setAttribute("aria-expanded", "true");
        menuBtn.querySelector(".label").textContent = "Schliessen";
        nav.classList.add("is-open");
        document.body.classList.add("nav-open");
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
  }

  /* ---------- Untermenü ---------- */
  document.querySelectorAll(".nav-toggle").forEach(function (btn) {
    var menu = document.getElementById(btn.getAttribute("aria-controls"));
    if (!menu) return;
    function setOpen(state) {
      btn.setAttribute("aria-expanded", String(state));
      menu.classList.toggle("is-open", state);
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target) && window.innerWidth > 1080) setOpen(false);
    });
    btn.parentElement.addEventListener("focusout", function (e) {
      if (window.innerWidth > 1080 && !btn.parentElement.contains(e.relatedTarget)) setOpen(false);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll('.nav-toggle[aria-expanded="true"]').forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
      var m = document.getElementById(b.getAttribute("aria-controls"));
      if (m) m.classList.remove("is-open");
      b.focus();
    });
    if (menuBtn && menuBtn.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuBtn.focus();
    }
  });

  /* ---------- Reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Leistungsindex: Bildwechsel ---------- */
  var serviceLinks = document.querySelectorAll("[data-service]");
  var serviceImgs = document.querySelectorAll("[data-service-img]");
  var serviceLabel = document.querySelector("[data-service-label]");
  function activateService(key, label) {
    serviceImgs.forEach(function (img) {
      img.classList.toggle("is-active", img.getAttribute("data-service-img") === key);
    });
    serviceLinks.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("data-service") === key);
    });
    if (serviceLabel && label) serviceLabel.textContent = label;
  }
  serviceLinks.forEach(function (a) {
    var handler = function () {
      activateService(a.getAttribute("data-service"), a.getAttribute("data-label"));
    };
    a.addEventListener("mouseenter", handler);
    a.addEventListener("focus", handler);
  });

  /* ---------- Beratungsansatz: Scroll-Phasen ---------- */
  var figure = document.querySelector(".approach-figure");
  var phases = document.querySelectorAll(".phase");
  if (figure && phases.length) {
    figure.querySelectorAll(".ap-draw").forEach(function (p) {
      try {
        var len = Math.ceil(p.getTotalLength());
        p.style.setProperty("--len", len);
      } catch (err) {}
    });
    var readNum = figure.querySelector("[data-phase-num]");
    var readName = figure.querySelector("[data-phase-name]");
    var bars = document.querySelectorAll(".approach-progress span");
    var setPhase = function (n) {
      figure.setAttribute("data-phase", String(n));
      phases.forEach(function (ph, i) {
        ph.classList.toggle("is-active", i === n - 1);
      });
      if (readNum) readNum.textContent = "0" + n;
      if (readName) readName.textContent = phases[n - 1].getAttribute("data-name");
      bars.forEach(function (b, i) {
        b.style.setProperty("--p", i < n ? 1 : 0);
      });
    };
    if (reduceMotion || !("IntersectionObserver" in window) || window.matchMedia("(max-width: 900px)").matches) {
      setPhase(4);
      phases.forEach(function (ph) {
        ph.classList.add("is-active");
      });
    } else {
      figure.classList.add("no-trans");
      setPhase(1);
      figure.getBoundingClientRect();
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          figure.classList.remove("no-trans");
        });
      });
      var pio = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              setPhase(Number(en.target.getAttribute("data-step")));
            }
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      phases.forEach(function (ph) {
        pio.observe(ph);
      });
    }
  }

  /* ---------- Tabs (Mandatssituationen) ---------- */
  document.querySelectorAll("[role=tablist]").forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role=tab]"));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var sel = t === tab;
        t.setAttribute("aria-selected", String(sel));
        t.tabIndex = sel ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !sel;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        select(t);
      });
      t.addEventListener("keydown", function (e) {
        var idx = i;
        if (e.key === "ArrowRight") idx = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") idx = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") idx = 0;
        else if (e.key === "End") idx = tabs.length - 1;
        else return;
        e.preventDefault();
        select(tabs[idx], true);
      });
    });
  });

  /* ---------- Liquiditätsrechner ---------- */
  var liq = document.querySelector("[data-liq]");
  if (liq) initLiquidity(liq);

  function chf(v) {
    var sign = v < 0 ? "−" : "";
    var a = Math.abs(Math.round(v / 1000) * 1000);
    return sign + "CHF " + a.toLocaleString("de-CH").replace(/[,']/g, "’");
  }
  function chfShort(v) {
    var sign = v < 0 ? "−" : "";
    var a = Math.abs(v);
    if (a >= 1000000) return sign + (a / 1000000).toLocaleString("de-CH", { maximumFractionDigits: 1 }) + " Mio.";
    return sign + Math.round(a / 1000) + "k";
  }

  function initLiquidity(root) {
    var inputs = root.querySelectorAll("input[type=range]");
    var defaults = {};
    inputs.forEach(function (inp) {
      defaults[inp.name] = inp.value;
    });
    var svg = root.querySelector("svg");
    var NS = "http://www.w3.org/2000/svg";
    var W = 760,
      H = 360,
      M = { t: 18, r: 18, b: 34, l: 58 };
    function measure() {
      var cw = svg.getBoundingClientRect().width || 760;
      W = Math.round(Math.max(300, Math.min(760, cw)));
      H = W < 560 ? 300 : 360;
      M.l = W < 560 ? 48 : 58;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    }
    var months = 24;

    function fmtOut(inp) {
      var v = Number(inp.value);
      var unit = inp.getAttribute("data-unit");
      var out = root.querySelector('output[for="' + inp.id + '"]');
      var text;
      if (unit === "chf") text = chf(v);
      else if (unit === "pct") text = v.toLocaleString("de-CH") + " %";
      else if (unit === "month") text = "Monat " + v;
      else if (unit === "years") text = v + (v === 1 ? " Jahr" : " Jahre");
      else text = String(v);
      if (out) out.textContent = text;
      inp.setAttribute("aria-valuetext", text);
    }

    function compute() {
      var p = {};
      inputs.forEach(function (inp) {
        p[inp.name] = Number(inp.value);
      });
      var base = [p.cash],
        withInv = [p.cash];
      var loan = (p.invest * p.loanShare) / 100;
      var own = p.invest - loan;
      var r = p.rate / 100 / 12;
      var n = p.term * 12;
      var annuity = loan > 0 ? (r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n) : 0;
      var b = p.cash,
        w = p.cash;
      for (var m = 1; m <= months; m++) {
        b += p.flow;
        w += p.flow;
        if (m === p.month) w -= own;
        if (m > p.month && m <= p.month + n) w -= annuity;
        base.push(b);
        withInv.push(w);
      }
      return { p: p, base: base, w: withInv, annuity: annuity, own: own, loan: loan };
    }

    function el(name, attrs, parent) {
      var e = document.createElementNS(NS, name);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    }

    function niceStep(range) {
      var raw = range / 5;
      var pow = Math.pow(10, Math.floor(Math.log10(raw)));
      var n = raw / pow;
      var step = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10;
      return step * pow;
    }

    function render() {
      measure();
      inputs.forEach(fmtOut);
      var d = compute();
      var all = d.base.concat(d.w).concat([d.p.reserve, 0]);
      var min = Math.min.apply(null, all),
        max = Math.max.apply(null, all);
      var step = niceStep(max - min || 1);
      min = Math.floor(min / step) * step;
      max = Math.ceil(max / step) * step;
      var x = function (m) {
        return M.l + (m / months) * (W - M.l - M.r);
      };
      var y = function (v) {
        return M.t + (1 - (v - min) / (max - min)) * (H - M.t - M.b);
      };
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      var gGrid = el("g", {}, svg);
      for (var v = min; v <= max + 1; v += step) {
        el("line", { x1: M.l, x2: W - M.r, y1: y(v), y2: y(v), stroke: v === 0 ? "rgba(246,244,239,.45)" : "rgba(246,244,239,.1)", "stroke-width": 1 }, gGrid);
        var t = el("text", { x: M.l - 10, y: y(v) + 4, "text-anchor": "end", class: "tick" }, gGrid);
        t.textContent = chfShort(v);
      }
      for (var m = 0; m <= months; m += W < 560 ? 12 : 6) {
        var tx = el("text", { x: x(m), y: H - 10, "text-anchor": "middle", class: "tick" }, gGrid);
        tx.textContent = m === 0 ? "Heute" : "M" + m;
      }

      // Reservezone
      el("rect", { x: M.l, y: y(d.p.reserve), width: W - M.l - M.r, height: Math.max(0, y(min) - y(d.p.reserve)), fill: "rgba(217,140,110,.07)" }, svg);
      el("line", { x1: M.l, x2: W - M.r, y1: y(d.p.reserve), y2: y(d.p.reserve), stroke: "#d98c6e", "stroke-width": 1 }, svg);
      var rl = el("text", { x: W - M.r, y: y(d.p.reserve) - 7, "text-anchor": "end", class: "tick", fill: "#e8b39d" }, svg);
      rl.textContent = "Mindestliquidität";
      rl.setAttribute("style", "fill:#e8b39d");

      // Investitionszeitpunkt
      el("line", { x1: x(d.p.month), x2: x(d.p.month), y1: M.t, y2: H - M.b, stroke: "rgba(180,163,138,.5)", "stroke-dasharray": "2 4" }, svg);
      var il = el("text", { x: x(d.p.month) + 6, y: M.t + 10, class: "tick" }, svg);
      il.textContent = "Investition";
      il.setAttribute("style", "fill:#b4a38a");

      function path(arr) {
        return arr
          .map(function (v, i) {
            return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1);
          })
          .join(" ");
      }
      // Fläche unter Investitionskurve
      var area = path(d.w) + " L" + x(months) + " " + y(min) + " L" + x(0) + " " + y(min) + " Z";
      var grad = el("defs", {}, svg);
      var lg = el("linearGradient", { id: "liqFill", x1: 0, y1: 0, x2: 0, y2: 1 }, grad);
      el("stop", { offset: "0", "stop-color": "#b4a38a", "stop-opacity": ".22" }, lg);
      el("stop", { offset: "1", "stop-color": "#b4a38a", "stop-opacity": "0" }, lg);
      el("path", { d: area, fill: "url(#liqFill)" }, svg);
      el("path", { d: path(d.base), fill: "none", stroke: "rgba(246,244,239,.55)", "stroke-width": 1.5, "stroke-dasharray": "5 5" }, svg);
      var main = el("path", { d: path(d.w), fill: "none", stroke: "#b4a38a", "stroke-width": 2.25, "stroke-linejoin": "round" }, svg);
      if (!reduceMotion && !render.drawn) {
        var len = main.getTotalLength();
        main.style.strokeDasharray = len;
        main.style.strokeDashoffset = len;
        main.getBoundingClientRect();
        main.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.2,.7,.1,1)";
        main.style.strokeDashoffset = 0;
        render.drawn = true;
      }

      // Tiefpunkt
      var lowIdx = 0;
      d.w.forEach(function (v, i) {
        if (v < d.w[lowIdx]) lowIdx = i;
      });
      var low = d.w[lowIdx];
      el("circle", { cx: x(lowIdx), cy: y(low), r: 5, fill: "#101f30", stroke: "#f6f4ef", "stroke-width": 1.5 }, svg);

      var below = [];
      d.w.forEach(function (v, i) {
        if (i > 0 && v < d.p.reserve) below.push(i);
      });

      root.querySelector("[data-kpi=low]").textContent = chf(low);
      root.querySelector("[data-kpi=lowMonth]").textContent = lowIdx === 0 ? "Heute" : "Monat " + lowIdx;
      var gap = low - d.p.reserve;
      var gapEl = root.querySelector("[data-kpi=gap]");
      gapEl.textContent = (gap >= 0 ? "+" : "") + chf(gap).replace("CHF ", "CHF ");
      gapEl.classList.toggle("is-warn", gap < 0);

      var end = d.w[months];
      var reading;
      if (below.length) {
        var first = below[0],
          last = below[below.length - 1];
        reading =
          "In diesem Rechenbeispiel liegt die Liquidität in " +
          below.length +
          (below.length === 1 ? " Monat" : " Monaten") +
          " unter der festgelegten Mindestliquidität (erstmals in Monat " +
          first +
          (last !== first ? ", zuletzt in Monat " + last : "") +
          "). Hier lohnt sich ein Blick auf Zeitpunkt, Finanzierungsanteil oder Laufzeit.";
      } else {
        reading =
          "In diesem Rechenbeispiel bleibt die Liquidität über die gesamten 24 Monate oberhalb der Mindestliquidität. Der Abstand im engsten Monat beträgt " +
          chf(gap) +
          ".";
      }
      if (d.loan > 0) {
        reading += " Die monatliche Belastung aus der Finanzierung liegt bei rund " + chf(d.annuity) + ".";
      }
      root.querySelector("[data-reading]").textContent = reading;
      root.querySelector("[data-summary]").textContent =
        "Liniendiagramm über 24 Monate. Liquidität ohne Investition nach 24 Monaten: " +
        chf(d.base[months]) +
        ". Mit Investition: " +
        chf(end) +
        ". Tiefster Stand mit Investition: " +
        chf(low) +
        ".";
    }

    inputs.forEach(function (inp) {
      inp.addEventListener("input", render);
    });
    var reset = root.querySelector("[data-liq-reset]");
    if (reset)
      reset.addEventListener("click", function () {
        inputs.forEach(function (inp) {
          inp.value = defaults[inp.name];
        });
        render();
      });
    render();
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(render, 150);
    });
  }

  /* ---------- Demonstrationsformular ---------- */
  var form = document.querySelector("[data-demo-form]");
  if (form) {
    var status = form.parentElement.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      form.querySelectorAll("[data-required]").forEach(function (field) {
        var input = field.querySelector("input, select");
        var err = field.querySelector(".error");
        var ok;
        if (input.type === "radio" || input.type === "checkbox") {
          ok = !!field.querySelector("input:checked");
        } else {
          ok = input.checkValidity() && input.value.trim() !== "";
        }
        input.setAttribute("aria-invalid", String(!ok));
        if (err) err.textContent = ok ? "" : field.getAttribute("data-error");
        if (!ok && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        if (status) status.classList.remove("is-shown");
        return;
      }
      if (status) {
        status.classList.add("is-shown");
        status.focus();
      }
    });
    form.addEventListener("reset", function () {
      form.querySelectorAll(".error").forEach(function (e) {
        e.textContent = "";
      });
      form.querySelectorAll("[aria-invalid]").forEach(function (e) {
        e.removeAttribute("aria-invalid");
      });
      if (status) status.classList.remove("is-shown");
    });
  }

  /* ---------- Jahr ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
