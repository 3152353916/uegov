/* =========================================================================
   星际联邦 · 官方网站 — interactions
   ========================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------------------------------------------------------------- starfield */
  function initStarfield() {
    var canvas = $("#starfield");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var stars = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(240, Math.round((w * h) / 11000));
      stars = [];
      for (var i = 0; i < count; i++) {
        var depth = Math.random();
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + depth * 1.25,
          depth: depth,
          base: 0.18 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + depth * 0.08
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.03;
      pointer.y += (pointer.ty - pointer.y) * 0.03;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = reduceMotion ? s.base : s.base + Math.sin(t * 0.0009 + s.phase) * 0.16;
        var x = s.x + pointer.x * (6 + s.depth * 26);
        var y = s.y + pointer.y * (6 + s.depth * 26) + (reduceMotion ? 0 : Math.sin(t * 0.00008 + s.phase) * 2);
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + (200 + Math.round(s.depth * 55)) + "," + (218 + Math.round(s.depth * 30)) + ",255," + Math.max(0.05, tw) + ")";
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.depth > 0.82 && !reduceMotion) {
          ctx.beginPath();
          ctx.strokeStyle = "rgba(180,220,255," + (tw * 0.22) + ")";
          ctx.lineWidth = 0.6;
          ctx.moveTo(x - 3, y);
          ctx.lineTo(x + 3, y);
          ctx.moveTo(x, y - 3);
          ctx.lineTo(x, y + 3);
          ctx.stroke();
        }
      }
      if (!reduceMotion) requestAnimationFrame(draw);
    }

    resize();
    requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", function (e) {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * -0.6;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * -0.6;
      });
    }
  }

  /* ---------------------------------------------------------------- header */
  function initHeader() {
    var header = $("#siteHeader");
    var toTop = $("#toTop");
    var lastY = 0;

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (toTop) toTop.classList.toggle("is-visible", y > 700);
      lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
  }

  /* ---------------------------------------------------------------- mobile nav */
  function initNav() {
    var toggle = $(".menu-toggle");
    var overlay = $("#navOverlay");
    if (!toggle || !overlay) return;
    var links = $$("a", overlay);
    links.forEach(function (a, i) { a.style.transitionDelay = (60 + i * 45) + "ms"; });

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      overlay.classList.toggle("is-open", open);
      overlay.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.classList.toggle("is-locked", open);
      if (open) {
        var first = $("a", overlay);
        if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 320);
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 940 && overlay.classList.contains("is-open")) setOpen(false);
    });
  }

  /* ---------------------------------------------------------------- clock */
  function initClock() {
    var clocks = $$("[data-clock]");
    if (!clocks.length) return;
    var dateEls = $$("[data-clock-date]");
    var timeFmt, dateFmt;
    try {
      timeFmt = new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai", hour12: false,
        hour: "2-digit", minute: "2-digit", second: "2-digit"
      });
      dateFmt = new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
      });
    } catch (e) {
      return;
    }
    function tick() {
      var now = new Date();
      var t = timeFmt.format(now);
      clocks.forEach(function (el) { el.textContent = t; });
      dateEls.forEach(function (el) { el.textContent = dateFmt.format(now).replace(/\//g, "."); });
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------------------------------------------------------- reveal */
  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- counters */
  function initCounters() {
    var counters = $$("[data-count]");
    if (!counters.length) return;
    var animate = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      var dur = reduceMotion ? 0 : 1500;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = dur ? Math.min((ts - start) / dur, 1) : 1;
        var eased = 1 - Math.pow(1 - p, 3);
        var v = target * eased;
        el.textContent = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- ship registry search */
  function initFilters() {
    var bar = $("[data-filter-bar]");
    if (!bar) return;
    var input = $("[data-ship-search]");
    var cards = $$("[data-ship-card]");
    var countEl = $("[data-filter-count]");
    var empty = $("[data-filter-empty]");
    var reset = $("[data-ship-reset]");

    function apply() {
      var q = (input && input.value ? input.value : "").trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var hay = (card.getAttribute("data-search") || "").toLowerCase();
        var show = !q || hay.indexOf(q) !== -1;
        card.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible;
      if (empty) empty.hidden = visible !== 0;
    }

    if (input) input.addEventListener("input", apply);
    if (reset) reset.addEventListener("click", function () {
      if (input) { input.value = ""; input.focus(); }
      apply();
    });
    apply();
  }

  /* ---------------------------------------------------------------- carousels */
  function initCarousels() {
    $$("[data-carousel]").forEach(function (root) {
      var track = $(".carousel__track", root);
      var slides = $$(".carousel__slide", root);
      var dots = $("[data-carousel-dots]", root);
      var idxEl = $("[data-carousel-index]", root);
      var prev = $("[data-carousel-prev]", root);
      var next = $("[data-carousel-next]", root);
      if (!track || slides.length < 2) return;

      var index = 0;
      var timer = null;
      var paused = false;

      if (dots) {
        slides.forEach(function (_, k) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "carousel__dot" + (k === 0 ? " is-active" : "");
          b.setAttribute("aria-label", "第 " + (k + 1) + " 张影像");
          b.addEventListener("click", function () { go(k); });
          dots.appendChild(b);
        });
      }

      function go(n) {
        index = (n + slides.length) % slides.length;
        track.style.transform = "translateX(-" + index * 100 + "%)";
        if (dots) {
          $$(".carousel__dot", dots).forEach(function (d, k) {
            d.classList.toggle("is-active", k === index);
          });
        }
        if (idxEl) idxEl.textContent = ("0" + (index + 1)).slice(-2);
      }

      if (prev) prev.addEventListener("click", function () { go(index - 1); });
      if (next) next.addEventListener("click", function () { go(index + 1); });

      root.addEventListener("mouseenter", function () { paused = true; });
      root.addEventListener("mouseleave", function () { paused = false; });
      root.addEventListener("focusin", function () { paused = true; });
      root.addEventListener("focusout", function () { paused = false; });

      var sx = 0, sy = 0;
      root.addEventListener("touchstart", function (e) {
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      }, { passive: true });
      root.addEventListener("touchend", function (e) {
        var dx = e.changedTouches[0].clientX - sx;
        var dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
      }, { passive: true });

      root.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      });

      go(0);
      if (!reduceMotion) {
        timer = setInterval(function () { if (!paused) go(index + 1); }, 6500);
        document.addEventListener("visibilitychange", function () {
          if (document.hidden) { clearInterval(timer); timer = null; }
          else if (!timer) timer = setInterval(function () { if (!paused) go(index + 1); }, 6500);
        });
      }
    });
  }

  /* ---------------------------------------------------------------- dialogs */
  var lastTrigger = null;
  function openDialog(dialog, trigger) {
    if (!dialog) return;
    lastTrigger = trigger || null;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.body.classList.add("is-locked");
    var close = $(".ship-dialog__close", dialog);
    if (close) close.focus({ preventScroll: true });
  }
  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("is-locked");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }

  function initDialogs() {
    $$("[data-dialog]").forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        var id = trigger.getAttribute("data-dialog");
        openDialog(document.getElementById(id), trigger);
      });
    });

    $$("dialog.ship-dialog").forEach(function (dialog) {
      var close = $(".ship-dialog__close", dialog);
      if (close) close.addEventListener("click", function () { closeDialog(dialog); });
      dialog.addEventListener("click", function (e) {
        var rect = dialog.getBoundingClientRect();
        var inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
        if (!inside) closeDialog(dialog);
      });
      dialog.addEventListener("close", function () {
        document.body.classList.remove("is-locked");
      });
    });
  }

  /* ---------------------------------------------------------------- gallery lightbox */
  function initLightbox() {
    var items = $$(".gallery__item");
    if (!items.length) return;
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML = '<button class="lightbox__close" aria-label="关闭">✕</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(dialog);
    var img = $("img", dialog);
    var cap = $("figcaption", dialog);

    function open(src, text, alt) {
      img.src = src;
      img.alt = alt || "";
      cap.textContent = text || "";
      if (typeof dialog.showModal === "function") dialog.showModal();
      document.body.classList.add("is-locked");
    }
    items.forEach(function (item) {
      var image = $("img", item);
      if (!image) return;
      item.style.cursor = "zoom-in";
      item.addEventListener("click", function () {
        var text = item.getAttribute("data-caption") || "";
        open(image.currentSrc || image.src, text, image.alt);
      });
    });
    $(".lightbox__close", dialog).addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () { document.body.classList.remove("is-locked"); });
  }

  /* ---------------------------------------------------------------- charter toc */
  function initCharterToc() {
    var toc = $(".charter-toc");
    if (!toc) return;
    var links = $$("a", toc);
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    }).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------------------------------------------------------------- dropdown year */
  function initYear() {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------------------------------------------------------------- boot */
  function boot() {
    initStarfield();
    initHeader();
    initNav();
    initClock();
    initReveal();
    initCounters();
    initFilters();
    initCarousels();
    initDialogs();
    initLightbox();
    initCharterToc();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
