/* Free Romania Group — interactions: nav, language tabs, gallery filter, lightbox */
(function () {
  "use strict";

  /* ---- Graceful image fallbacks (shown until originals are downloaded) ---- */
  window.addEventListener("error", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG") return;
    if (img.closest && img.closest("#lightbox")) return;
    if (img.classList.contains("hero-bg")) { img.style.display = "none"; return; }
    if (img.dataset.fb) return;
    img.dataset.fb = "1";
    var box = document.createElement("span");
    box.className = "img-fallback" + (img.classList.contains("tile-img") ? " tile-fallback" : "");
    box.textContent = img.getAttribute("alt") || "";
    if (img.replaceWith) img.replaceWith(box);
  }, true);

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("primary-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // On mobile, tapping a parent with submenu toggles it instead of navigating
    menu.querySelectorAll(".has-sub > a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (window.matchMedia("(max-width:860px)").matches) {
          var sub = a.parentNode.querySelector(".submenu");
          if (sub) { e.preventDefault(); sub.style.display = sub.style.display === "block" ? "none" : "block"; }
        }
      });
    });
  }

  /* ---- Language tabs (About page) ---- */
  document.querySelectorAll("[data-langtabs]").forEach(function (group) {
    var btns = group.querySelectorAll(".lang-tabs button");
    var panels = group.querySelectorAll(".lang-panel");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        btns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        panels.forEach(function (p) { p.classList.toggle("active", p.getAttribute("data-lang") === lang); });
      });
    });
  });

  /* ---- Gallery category filter ---- */
  document.querySelectorAll("[data-filterbar]").forEach(function (bar) {
    var targetSel = bar.getAttribute("data-target");
    var gallery = document.querySelector(targetSel);
    if (!gallery) return;
    bar.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-cat");
        bar.querySelectorAll("button").forEach(function (b) { b.classList.toggle("active", b === btn); });
        gallery.querySelectorAll(".tile").forEach(function (t) {
          var show = cat === "all" || t.getAttribute("data-cat") === cat;
          t.classList.toggle("is-hidden", !show);
        });
        // hide empty group headings
        document.querySelectorAll(".gallery-group").forEach(function (g) {
          var gc = g.getAttribute("data-cat");
          if (gc) g.style.display = (cat === "all" || gc === cat) ? "" : "none";
        });
      });
    });
  });

  /* ---- Lightbox ---- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector(".lb-cap");
    var items = [];
    var idx = 0;

    function collect() {
      items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"))
        .filter(function (el) { return !el.classList.contains("is-hidden"); });
    }
    function show(i) {
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      var el = items[idx];
      var full = el.getAttribute("data-full") || el.getAttribute("href");
      lbImg.src = full;
      lbImg.alt = el.getAttribute("data-cap") || "";
      lbCap.textContent = el.getAttribute("data-cap") || "";
    }
    function open(el) {
      collect();
      var i = items.indexOf(el);
      show(i < 0 ? 0 : i);
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function close() { lb.classList.remove("open"); document.body.style.overflow = ""; lbImg.src = ""; }

    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-lightbox]");
      if (t) { e.preventDefault(); open(t); }
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.style.boxShadow = window.scrollY > 8 ? "var(--shadow-sm)" : "none"; };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
})();

/* PDF viewer — robust on phone + desktop via pdf.js (lazy-loaded) */
(function () {
  "use strict";
  var viewer = document.getElementById("pdfviewer");
  if (!viewer) return;
  var titleEl = viewer.querySelector(".pdfv-title");
  var openEl  = viewer.querySelector(".pdfv-open");
  var pagesEl = viewer.querySelector(".pdfv-pages");
  var msgEl   = viewer.querySelector(".pdfv-msg");
  var scrollEl= viewer.querySelector(".pdfv-scroll");
  var closeBtn= viewer.querySelector(".pdfv-close");
  var VER = "3.11.174", ready = null, io = null;

  function isPdf(a){
    var h = (a.getAttribute("href") || "").split("#")[0].split("?")[0];
    try { h = decodeURIComponent(h); } catch (e) {}
    return /\.pdf$/i.test(h);
  }
  document.addEventListener("click", function (e){
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.closest("#pdfviewer") || !isPdf(a)) return;
    e.preventDefault();
    openPdf(a.getAttribute("href"), (a.textContent || "Document").trim());
  });
  function loadLib(){
    if (window.pdfjsLib) return Promise.resolve();
    if (ready) return ready;
    ready = new Promise(function (res, rej){
      var s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/" + VER + "/pdf.min.js";
      s.onload = function (){
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/" + VER + "/pdf.worker.min.js"; } catch (e) {}
        res();
      };
      s.onerror = function (){ rej(new Error("load")); };
      document.head.appendChild(s);
    });
    return ready;
  }
  function clear(){ if (io){ io.disconnect(); io = null; } pagesEl.innerHTML = ""; msgEl.textContent = ""; }
  function openPdf(url, title){
    titleEl.textContent = title;
    openEl.setAttribute("href", url);
    clear();
    viewer.classList.add("open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    loadLib().then(function (){ return render(url); }).catch(function (){
      msgEl.innerHTML = "Inline preview isn’t available here. Use <b>Open / download</b> above to open the PDF.";
    });
  }
  function render(url){
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    return window.pdfjsLib.getDocument(url).promise.then(function (pdf){
      io = new IntersectionObserver(function (ents){
        ents.forEach(function (en){
          if (en.isIntersecting){ var d = en.target; io.unobserve(d); draw(pdf, +d.dataset.page, d, dpr); }
        });
      }, { root: scrollEl, rootMargin: "800px 0px" });
      var chain = Promise.resolve();
      for (var i = 1; i <= pdf.numPages; i++){
        (function (p){
          chain = chain.then(function (){
            return pdf.getPage(p).then(function (page){
              var vp = page.getViewport({ scale: 1 });
              var d = document.createElement("div");
              d.className = "pdfv-page"; d.dataset.page = p;
              d.style.aspectRatio = (vp.width / vp.height).toFixed(4);
              pagesEl.appendChild(d); io.observe(d);
            });
          });
        })(i);
      }
      return chain;
    });
  }
  function draw(pdf, num, d, dpr){
    pdf.getPage(num).then(function (page){
      var cw = d.clientWidth || pagesEl.clientWidth || 700;
      var base = page.getViewport({ scale: 1 });
      var vp = page.getViewport({ scale: (cw / base.width) * dpr });
      var c = document.createElement("canvas");
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      c.style.width = "100%"; d.appendChild(c);
      page.render({ canvasContext: c.getContext("2d"), viewport: vp });
    });
  }
  function close(){
    viewer.classList.remove("open"); viewer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; clear();
  }
  closeBtn.addEventListener("click", close);
  viewer.addEventListener("click", function (e){ if (e.target === viewer) close(); });
  document.addEventListener("keydown", function (e){ if (e.key === "Escape" && viewer.classList.contains("open")) close(); });
})();
