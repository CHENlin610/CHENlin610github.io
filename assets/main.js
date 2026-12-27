/* ==========================================================================
   GOGOpet 共用脚本
   模块：素材 / 存储 / 加载动画 / 导航 / 工具(弹窗·提示·复制) / 主题 / 音效
         / 滚动入场 / 回到顶部 / 视差
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  window.GOGO = window.GOGO || {};

  /* ---------- 素材：图标与插画（内联 SVG） ---------- */
  var ICONS = {
    paw: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><ellipse cx="16" cy="21" rx="7.5" ry="6.5"/><circle cx="7" cy="12.5" r="3.2"/><circle cx="12.5" cy="8.5" r="3.2"/><circle cx="19.5" cy="8.5" r="3.2"/><circle cx="25" cy="12.5" r="3.2"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none"/><path d="M16 8.5a4 4 0 0 1 0 7M18.5 6a7.5 7.5 0 0 1 0 12"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  GOGO.pawSVG = function (size) {
    return '<svg class="paw" viewBox="0 0 32 32" width="' + size + '" height="' + size + '" fill="currentColor" aria-hidden="true"><ellipse cx="16" cy="21" rx="7.5" ry="6.5"/><circle cx="7" cy="12.5" r="3.2"/><circle cx="12.5" cy="8.5" r="3.2"/><circle cx="19.5" cy="8.5" r="3.2"/><circle cx="25" cy="12.5" r="3.2"/></svg>';
  };

  var ILLUS = {
    cat: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><path d="M32 44 L26 14 L50 30 Z" fill="#f2c9a8"/><path d="M88 44 L94 14 L70 30 Z" fill="#f2c9a8"/><circle cx="60" cy="66" r="38" fill="#f7ddc2"/><circle cx="46" cy="60" r="5" fill="#7fb2d9"/><circle cx="74" cy="60" r="5" fill="#7fb2d9"/><path d="M56 73 Q60 79 64 73" stroke="#443830" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 78 L18 74 M36 86 L20 90 M84 78 L102 74 M84 86 L100 90" stroke="#d9b090" stroke-width="2" stroke-linecap="round"/></svg>',
    british: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><path d="M32 44 L27 16 L49 30 Z" fill="#a9a3ad"/><path d="M88 44 L93 16 L71 30 Z" fill="#a9a3ad"/><circle cx="60" cy="66" r="38" fill="#c3bdc7"/><circle cx="46" cy="60" r="5" fill="#d99a4b"/><circle cx="74" cy="60" r="5" fill="#d99a4b"/><path d="M56 73 Q60 78 64 73" stroke="#443830" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 80 L20 78 M36 86 L22 90 M84 80 L100 78 M84 86 L98 90" stroke="#8f8895" stroke-width="2" stroke-linecap="round"/></svg>',
    corgi: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><path d="M24 46 L18 14 L48 28 Z" fill="#e09a5f"/><path d="M96 46 L102 14 L72 28 Z" fill="#e09a5f"/><ellipse cx="60" cy="68" rx="40" ry="34" fill="#f2b27a"/><ellipse cx="60" cy="78" rx="21" ry="19" fill="#fff8f0"/><circle cx="46" cy="58" r="4.5" fill="#443830"/><circle cx="74" cy="58" r="4.5" fill="#443830"/><ellipse cx="60" cy="70" rx="6" ry="4" fill="#443830"/><path d="M60 74 L60 82" stroke="#443830" stroke-width="2" stroke-linecap="round"/><path d="M32 60 Q60 50 88 60" stroke="#c98b4d" stroke-width="2" fill="none"/></svg>',
    border: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><path d="M24 48 L16 16 L48 28 Z" fill="#3a3a3a"/><path d="M96 48 L104 16 L72 28 Z" fill="#3a3a3a"/><ellipse cx="60" cy="68" rx="40" ry="34" fill="#4a4a4a"/><path d="M60 34 Q48 58 60 102 Q72 58 60 34 Z" fill="#f3ede4"/><circle cx="45" cy="58" r="4.5" fill="#2c2c2c"/><circle cx="75" cy="58" r="4.5" fill="#2c2c2c"/><ellipse cx="60" cy="72" rx="6" ry="4" fill="#2c2c2c"/></svg>',
    budgie: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="58" cy="68" r="32" fill="#9ecb7e"/><circle cx="84" cy="48" r="23" fill="#f2d98a"/><path d="M104 46 L124 40 L102 58 Z" fill="#e08a4b"/><circle cx="90" cy="44" r="4" fill="#443830"/><path d="M70 46 Q58 36 52 26" stroke="#6f8a55" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 66 Q30 60 26 62 M38 72 Q28 72 24 76" stroke="#8ab16d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    syrian: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><ellipse cx="60" cy="68" rx="40" ry="34" fill="#e8b06b"/><circle cx="34" cy="42" r="13" fill="#e8b06b"/><circle cx="86" cy="42" r="13" fill="#e8b06b"/><circle cx="34" cy="42" r="6" fill="#f4c995"/><circle cx="86" cy="42" r="6" fill="#f4c995"/><circle cx="46" cy="62" r="4.5" fill="#443830"/><circle cx="74" cy="62" r="4.5" fill="#443830"/><ellipse cx="60" cy="74" rx="5" ry="4" fill="#c97a5f"/><path d="M52 82 Q60 88 68 82" stroke="#443830" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    chinchilla: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><ellipse cx="60" cy="70" rx="40" ry="34" fill="#a8a0a8"/><circle cx="28" cy="40" r="16" fill="#a8a0a8"/><circle cx="92" cy="40" r="16" fill="#a8a0a8"/><circle cx="28" cy="40" r="8" fill="#d8c8d0"/><circle cx="92" cy="40" r="8" fill="#d8c8d0"/><circle cx="46" cy="62" r="5" fill="#3a3a3a"/><circle cx="74" cy="62" r="5" fill="#3a3a3a"/><ellipse cx="60" cy="76" rx="6" ry="4" fill="#7a6a72"/><path d="M60 82 L60 92" stroke="#5a5058" stroke-width="2" stroke-linecap="round"/></svg>',
    sugarglider: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="60" cy="62" r="34" fill="#b8b0b8"/><path d="M34 54 Q16 50 20 36 Q38 42 46 48 Z" fill="#d0c8d0"/><path d="M86 54 Q104 50 100 36 Q82 42 74 48 Z" fill="#d0c8d0"/><circle cx="46" cy="56" r="7" fill="#3a3a3a"/><circle cx="74" cy="56" r="7" fill="#3a3a3a"/><circle cx="48" cy="54" r="2.2" fill="#fff"/><circle cx="76" cy="54" r="2.2" fill="#fff"/><ellipse cx="60" cy="72" rx="5" ry="3.5" fill="#8a6a72"/><path d="M30 64 L14 66 M90 64 L106 66" stroke="#d0c8d0" stroke-width="2" stroke-linecap="round"/></svg>',
    lop: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><path d="M22 46 Q8 70 22 88 Q34 76 30 54 Z" fill="#f3e0d0"/><path d="M98 46 Q112 70 98 88 Q86 76 90 54 Z" fill="#f3e0d0"/><circle cx="60" cy="66" r="36" fill="#f7e9dc"/><circle cx="46" cy="60" r="4.5" fill="#443830"/><circle cx="74" cy="60" r="4.5" fill="#443830"/><ellipse cx="60" cy="72" rx="5" ry="4" fill="#e8a8b0"/><path d="M56 78 Q60 82 64 78" stroke="#443830" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    gecko: '<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><ellipse cx="60" cy="68" rx="34" ry="40" fill="#e8d48a"/><circle cx="60" cy="32" rx="24" ry="19" fill="#f2e1a2"/><circle cx="49" cy="28" r="4" fill="#443830"/><circle cx="71" cy="28" r="4" fill="#443830"/><path d="M58 36 Q60 40 62 36" stroke="#443830" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M38 82 Q22 98 34 108" stroke="#d6b88a" stroke-width="7" fill="none" stroke-linecap="round"/></svg>'
  };

  GOGO.illus = function (key) {
    return ILLUS[key] || ILLUS.cat;
  };

  // 自动填充页面上带 data-illu 的插画容器
  document.querySelectorAll("[data-illu]").forEach(function (el) {
    el.innerHTML = GOGO.illus(el.getAttribute("data-illu"));
  });

  /* ---------- 加载动画 ---------- */
  var loaderShownAt = Date.now();
  function hideLoader() {
    var l = document.getElementById("loader");
    if (!l) return;
    var wait = Math.max(0, 600 - (Date.now() - loaderShownAt));
    setTimeout(function () { l.classList.add("done"); }, wait);
  }
  window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 1600);

  /* ---------- 导航：滚动背景 ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    if (backTop) backTop.classList.toggle("show", window.scrollY > 520);
  }

  /* ---------- 主题切换 ---------- */
  var savedTheme = store.get("gogo-theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);

  /* ---------- 音效（Web Audio，轻柔提示音） ---------- */
  var audioCtx = null;
  GOGO.soundOn = store.get("gogo-sound") === "1";
  function ensureAudio() {
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }
  GOGO.beep = function () {
    if (!GOGO.soundOn) return;
    ensureAudio();
    if (!audioCtx) return;
    try {
      var t = audioCtx.currentTime;
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = 560;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(t);
      o.stop(t + 0.2);
    } catch (e) {}
  };

  /* ---------- 导航工具：主题 + 音效开关 ---------- */
  var themeBtn = null;
  var soundBtn = null;
  function buildNavTools() {
    var inner = document.querySelector(".header-inner");
    if (!inner) return;
    var tools = document.createElement("div");
    tools.className = "nav-tools";

    themeBtn = document.createElement("button");
    themeBtn.className = "icon-btn";
    themeBtn.setAttribute("aria-label", "切换深浅色模式");
    themeBtn.addEventListener("click", function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      root.setAttribute("data-theme", isDark ? null : "dark");
      store.set("gogo-theme", isDark ? "" : "dark");
      renderThemeIcon();
    });

    soundBtn = document.createElement("button");
    soundBtn.className = "icon-btn";
    soundBtn.setAttribute("aria-label", "音效开关");
    soundBtn.addEventListener("click", function () {
      GOGO.soundOn = !GOGO.soundOn;
      store.set("gogo-sound", GOGO.soundOn ? "1" : "0");
      renderSoundIcon();
      if (GOGO.soundOn) GOGO.beep();
    });

    tools.appendChild(themeBtn);
    tools.appendChild(soundBtn);
    inner.appendChild(tools);

    function renderThemeIcon() {
      var dark = root.getAttribute("data-theme") === "dark";
      themeBtn.innerHTML = dark ? ICONS.sun : ICONS.moon;
    }
    function renderSoundIcon() {
      soundBtn.innerHTML = GOGO.soundOn ? ICONS.sound : ICONS.mute;
    }
    renderThemeIcon();
    renderSoundIcon();
  }
  buildNavTools();

  /* ---------- 工具：提示气泡 / 弹窗 ---------- */
  var toastTimer = null;
  GOGO.toast = function (msg) {
    var toast = document.getElementById("toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  };

  GOGO.openModal = function (contentHTML) {
    var backdrop = document.getElementById("modalBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "modalBackdrop";
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML =
        '<div class="modal" role="dialog" aria-modal="true">' +
        '<button class="modal-close" type="button" aria-label="关闭">' + ICONS.close + '</button>' +
        '<div class="modal-body"></div>' +
        '</div>';
      document.body.appendChild(backdrop);
    }
    backdrop.querySelector(".modal-body").innerHTML = contentHTML;
    backdrop.classList.add("show");
  };

  GOGO.closeModal = function () {
    var backdrop = document.getElementById("modalBackdrop");
    if (backdrop) backdrop.classList.remove("show");
  };

  document.addEventListener("click", function (e) {
    var backdrop = document.getElementById("modalBackdrop");
    if (!backdrop) return;
    if (e.target === backdrop || (e.target.closest && e.target.closest(".modal-close"))) {
      GOGO.closeModal();
    }
  });

  /* ---------- 一键复制 ---------- */
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { GOGO.toast("复制失败，请手动复制"); }
    document.body.removeChild(ta);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-copy]");
    if (!btn) return;
    var text = btn.getAttribute("data-copy");
    var original = btn.getAttribute("data-original") || btn.textContent;
    btn.setAttribute("data-original", original);
    var done = function () {
      btn.textContent = "✅已复制";
      GOGO.toast("已复制：" + text);
      GOGO.beep();
      setTimeout(function () { btn.textContent = original; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  });

  /* ---------- 滚动淡入 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 回到顶部 ---------- */
  var backTop = document.createElement("button");
  backTop.className = "back-top";
  backTop.setAttribute("aria-label", "回到顶部");
  backTop.innerHTML = ICONS.up;
  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backTop);

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Hero 视差（鼠标跟随 + 滚动视差） ---------- */
  function initParallax() {
    var hero = document.querySelector(".hero, .page-hero");
    if (!hero) return;
    var layers = hero.querySelectorAll(".paw-layer");

    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var cx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      var cy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      layers.forEach(function (layer) {
        var d = parseFloat(layer.getAttribute("data-depth") || "0.5");
        layer.style.transform = "translate(" + (cx * 24 * d) + "px," + (cy * 16 * d) + "px)";
      });
    });

    var inner = hero.querySelector(".hero-inner");
    if (inner) {
      window.addEventListener("scroll", function () {
        var y = window.scrollY;
        if (y < window.innerHeight) {
          inner.style.transform = "translateY(" + (y * 0.16) + "px)";
        }
      }, { passive: true });
    }
  }
  initParallax();
})();
