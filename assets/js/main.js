/* ══════════════════════════════════════════════════════
   Dr. James E. Lyons, Sr. — site behaviour
   ══════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Header state ──────────────────────────────────── */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("stuck", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Mobile nav ────────────────────────────────────── */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ── Scroll reveals ────────────────────────────────── */
  var revealables = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    revealables.forEach(function (el) { revealIO.observe(el); });
  }

  /* Stagger the honour-roll items */
  document.querySelectorAll(".roll-item").forEach(function (el, i) {
    el.style.setProperty("--i", i);
  });

  /* ══════════════════════════════════════════════════════
     GALLERY — archival mosaic
     ══════════════════════════════════════════════════════ */
  var PHOTOS = [
    { file: "gallery-02.jpg", w: 1600, h: 1145 },
    { file: "gallery-03.jpg", w: 1292, h: 1600 },
    { file: "gallery-04.jpg", w: 1600, h: 1128 },
    { file: "gallery-06.jpg", w: 1600, h: 1135 },
    { file: "gallery-07.jpg", w: 1600, h: 777  },
    { file: "gallery-08.jpg", w: 777,  h: 1600 },
    { file: "gallery-09.jpg", w: 1600, h: 1066 },
    { file: "gallery-10.jpg", w: 1600, h: 1071 },
    { file: "gallery-11.jpg", w: 1600, h: 1143 },
    { file: "gallery-12.jpg", w: 1600, h: 1200 },
    { file: "gallery-13.jpg", w: 1200, h: 1600 },
    { file: "gallery-14.jpg", w: 1600, h: 1200 },
    { file: "gallery-15.jpg", w: 1600, h: 1200 },
    { file: "gallery-16.jpg", w: 1600, h: 1200 },
    { file: "gallery-17.jpg", w: 1600, h: 900  },
    { file: "gallery-18.jpg", w: 1600, h: 901  },
    { file: "gallery-19.jpg", w: 1258, h: 1600 },
    { file: "gallery-20.jpg", w: 1600, h: 1082 },
    { file: "gallery-21.jpg", w: 1600, h: 900  }
  ];
  var BASE = "assets/img/gallery/";
  var mosaic = document.getElementById("mosaic");

  if (mosaic) {
    var frag = document.createDocumentFragment();

    PHOTOS.forEach(function (photo, i) {
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "tile";
      tile.dataset.index = i;
      tile.setAttribute("aria-label", "View photograph " + (i + 1) + " of " + PHOTOS.length);

      var img = document.createElement("img");
      img.src = BASE + photo.file;
      img.width = photo.w;
      img.height = photo.h;
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = "Dr. James E. Lyons, Sr. — archive photograph " + (i + 1);

      tile.appendChild(img);
      frag.appendChild(tile);
    });

    mosaic.appendChild(frag);

    /* Staggered tile reveal */
    var tiles = mosaic.querySelectorAll(".tile");
    if (reduced || !("IntersectionObserver" in window)) {
      tiles.forEach(function (t) { t.classList.add("in"); });
    } else {
      var tileIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, n) {
          if (entry.isIntersecting) {
            var el = entry.target;
            setTimeout(function () { el.classList.add("in"); }, n * 70);
            tileIO.unobserve(el);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
      tiles.forEach(function (t) { tileIO.observe(t); });
    }

    mosaic.addEventListener("click", function (e) {
      var tile = e.target.closest(".tile");
      if (tile) openLightbox(Number(tile.dataset.index));
    });
  }

  /* ══════════════════════════════════════════════════════
     LIGHTBOX
     ══════════════════════════════════════════════════════ */
  var lb       = document.getElementById("lightbox");
  var lbImg    = document.getElementById("lbImg");
  var lbCount  = document.getElementById("lbCount");
  var lbClose  = document.getElementById("lbClose");
  var lbPrev   = document.getElementById("lbPrev");
  var lbNext   = document.getElementById("lbNext");
  var index    = 0;
  var lastFocus = null;

  function render() {
    var photo = PHOTOS[index];
    lbImg.src = BASE + photo.file;
    lbImg.alt = "Dr. James E. Lyons, Sr. — archive photograph " + (index + 1);
    lbCount.textContent = (index + 1) + " / " + PHOTOS.length;
  }

  function openLightbox(i) {
    if (!lb) return;
    index = i;
    lastFocus = document.activeElement;
    render();
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add("on"); });
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lb.classList.remove("on");
    document.body.style.overflow = "";
    var done = function () {
      lb.hidden = true;
      lb.removeEventListener("transitionend", done);
    };
    if (reduced) { done(); } else { lb.addEventListener("transitionend", done); }
    if (lastFocus) lastFocus.focus();
  }

  function step(delta) {
    index = (index + delta + PHOTOS.length) % PHOTOS.length;
    render();
  }

  if (lb) {
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { step(-1); });
    lbNext.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape")     { closeLightbox(); }
      if (e.key === "ArrowRight") { step(1); }
      if (e.key === "ArrowLeft")  { step(-1); }
      if (e.key === "Tab") {
        /* Trap focus inside the dialog */
        var focusables = lb.querySelectorAll("button");
        var first = focusables[0];
        var last  = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* Swipe on touch */
    var touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      touchX = null;
    }, { passive: true });
  }

  /* ══════════════════════════════════════════════════════
     CONTACT FORM → Formspark
     ══════════════════════════════════════════════════════ */
  var form   = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  var submit = document.getElementById("submitBtn");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      status.textContent = "Sending…";
      status.className = "form-status";
      submit.disabled = true;

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          status.textContent = "Thank you — your message has been sent.";
          status.className = "form-status ok";
          form.reset();
        })
        .catch(function () {
          status.textContent = "Something went wrong. Please try again in a moment.";
          status.className = "form-status err";
        })
        .then(function () { submit.disabled = false; });
    });
  }
})();
