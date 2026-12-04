/* =========================================================
   Anu's Collection — site behaviour
   (Products are listed in js/products.js)
   ========================================================= */
(function () {
  "use strict";

  const BRAND = "Anu's Collection";
  const THUMB_DIR = "images/products/thumbs/";
  const FULL_DIR = "images/products/full/";
  const selected = {}; // product id -> chosen size

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const src = (file, dir) => (file.includes("/") ? file : dir + file);
  const waLink = (text) => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

  function orderMessage(p, size) {
    const lines = [
      "Hello " + BRAND + ",",
      "",
      "I'm interested in purchasing the following product:",
      "",
      "Product: " + p.name,
      "Price: " + rupees(p.price)
    ];
    if (p.sizes && p.sizes.length) lines.push("Size: " + (size || "Not selected"));
    lines.push("", "Please share more details about availability and ordering.");
    return lines.join("\n");
  }

  /* ---------- general WhatsApp links ---------- */
  const generalLink = waLink("Hello " + BRAND + ",\n\nI'd like to know more about your collection.");
  $$("[data-wa-general]").forEach((a) => (a.href = generalLink));

  /* ---------- render product cards ---------- */
  const grid = $("#productGrid");

  function sizeButtons(p, scope) {
    return p.sizes.map((s) =>
      `<button type="button" class="size-btn" role="radio" aria-checked="false" data-size="${esc(s)}" data-id="${p.id}" data-scope="${scope}">${esc(s)}</button>`
    ).join("");
  }

  grid.innerHTML = products.map((p, i) => {
    const imgs = p.images || [];
    const hasSizes = p.sizes && p.sizes.length;
    return `
    <article class="card reveal" style="--d:${(i % 4) * 0.07}s" data-id="${p.id}">
      <button type="button" class="card-media" data-open="${p.id}" aria-label="View photos of ${esc(p.name)}">
        <img src="${esc(src(imgs[0], THUMB_DIR))}" alt="${esc(p.name)}" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" width="600" height="800">
        ${imgs[1] ? `<img class="img-alt" src="${esc(src(imgs[1], THUMB_DIR))}" alt="" loading="lazy" decoding="async" width="600" height="800">` : ""}
        ${p.isNew ? `<span class="chip-new">New</span>` : ""}
        <span class="zoom-hint" aria-hidden="true"><svg class="h-4 w-4" aria-hidden="true"><use href="#i-maximize-2"/></svg></span>
        ${imgs.length > 1 ? `<span class="chip-photos"><svg class="h-3.5 w-3.5" aria-hidden="true"><use href="#i-images"/></svg>${imgs.length}</span>` : ""}
      </button>

      <div class="pt-3 sm:pt-4 flex flex-col flex-1">
        <p class="text-[11px] sm:text-xs uppercase tracking-[.16em] text-gold-dark">${esc(p.category || "")}</p>
        <h3 class="mt-1 font-display text-[17px] sm:text-xl leading-snug text-wine">${esc(p.name)}</h3>
        <p class="mt-1 text-[17px] sm:text-lg font-medium whitespace-nowrap">${rupees(p.price)}</p>
        ${p.description ? `<p class="card-desc mt-2 text-sm text-ink/65 leading-relaxed line-clamp-2">${esc(p.description)}</p>` : ""}

        <div class="pt-3">
          ${hasSizes ? `
            <div class="flex flex-wrap gap-1.5 sm:gap-2" role="radiogroup" aria-label="Size for ${esc(p.name)}">${sizeButtons(p, "card")}</div>
            <p class="size-hint" data-hint="${p.id}" aria-live="polite"></p>` : `<p class="text-sm text-ink/60 mb-2">Free size</p>`}
        </div>
        <div class="mt-auto">
          <a class="wa-btn w-full mt-1" target="_blank" rel="noopener" data-order="${p.id}">
            <svg class="h-[18px] w-[18px] shrink-0" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-wa"/></svg>
            <span class="sm:hidden">Order</span><span class="hidden sm:inline">Order on WhatsApp</span>
          </a>
          <button type="button" class="mt-2 w-full text-sm text-wine/80 hover:text-wine underline-offset-4 hover:underline py-1.5" data-open="${p.id}">View details</button>
        </div>
      </div>
    </article>`;
  }).join("");

  /* Pre-select when only one size is available */
  products.forEach((p) => { if (p.sizes && p.sizes.length === 1) selected[p.id] = p.sizes[0]; });

  const byId = (id) => products.find((p) => String(p.id) === String(id));

  /* Keep card + lightbox size buttons and order links in sync */
  function syncProduct(id) {
    const p = byId(id);
    const size = selected[id];
    $$(`.size-btn[data-id="${id}"]`).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.size === size)));
    const link = waLink(orderMessage(p, size));
    $$(`[data-order="${id}"]`).forEach((a) => (a.href = link));
    if (lb.current && String(lb.current.id) === String(id)) $("#lbOrder").href = link;
    if (size) $$(`[data-hint="${id}"]`).forEach((h) => (h.textContent = ""));
    if (size && lb.current && String(lb.current.id) === String(id)) $("#lbHint").textContent = "";
  }

  /* Ask for a size before opening WhatsApp */
  function needsSize(p) { return p.sizes && p.sizes.length > 1 && !selected[p.id]; }
  function warn(hintEl, groupEl) {
    hintEl.textContent = "Please choose a size first.";
    if (groupEl) { groupEl.classList.remove("shake"); void groupEl.offsetWidth; groupEl.classList.add("shake"); }
  }

  /* ---------- Lightbox ---------- */
  const lb = { el: $("#lightbox"), track: $("#lbTrack"), current: null, index: 0, lastFocus: null };

  function openLightbox(id, startIndex = 0) {
    const p = byId(id);
    if (!p) return;
    lb.current = p;
    lb.lastFocus = document.activeElement;
    const imgs = p.images || [];

    lb.track.innerHTML = imgs.map((f, i) =>
      `<div class="lb-slide"><img src="${esc(src(f, FULL_DIR))}" alt="${esc(p.name)} – photo ${i + 1} of ${imgs.length}" ${i ? 'loading="lazy"' : ""} decoding="async"></div>`
    ).join("");
    $("#lbThumbs").innerHTML = imgs.length > 1 ? imgs.map((f, i) =>
      `<button type="button" class="lb-thumb" data-goto="${i}" aria-label="Show photo ${i + 1}"><img src="${esc(src(f, THUMB_DIR))}" alt=""></button>`
    ).join("") : "";

    $("#lbCat").textContent = p.category || "";
    $("#lbName").textContent = p.name;
    $("#lbPrice").textContent = rupees(p.price);
    $("#lbDesc").textContent = p.description || "";
    $("#lbHint").textContent = "";
    const hasSizes = p.sizes && p.sizes.length;
    $("#lbSizesWrap").hidden = !hasSizes;
    $("#lbSizes").innerHTML = hasSizes ? sizeButtons(p, "lb") : "";
    $("#lbPrev").hidden = $("#lbNext").hidden = imgs.length < 2;

    lb.el.hidden = false;
    document.body.classList.add("lb-open");
    syncProduct(p.id);
    requestAnimationFrame(() => { goTo(startIndex, false); $(".lb-close").focus(); });
  }

  function closeLightbox() {
    lb.el.hidden = true;
    document.body.classList.remove("lb-open");
    lb.current = null;
    if (lb.lastFocus) lb.lastFocus.focus();
  }

  function goTo(i, smooth = true) {
    const n = lb.track.children.length;
    if (!n) return;
    lb.index = (i + n) % n;
    lb.track.scrollTo({ left: lb.index * lb.track.clientWidth, behavior: smooth ? "smooth" : "auto" });
    updateCounter();
  }

  function updateCounter() {
    const n = lb.track.children.length;
    $("#lbCount").textContent = n > 1 ? `${lb.index + 1} / ${n}` : "";
    $("#lbCount").hidden = n < 2;
    $$(".lb-thumb").forEach((t, i) => t.setAttribute("aria-current", String(i === lb.index)));
  }

  let scrollTimer;
  lb.track.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const w = lb.track.clientWidth || 1;
      lb.index = Math.round(lb.track.scrollLeft / w);
      updateCounter();
    }, 80);
  }, { passive: true });

  $("#lbPrev").addEventListener("click", () => goTo(lb.index - 1));
  $("#lbNext").addEventListener("click", () => goTo(lb.index + 1));
  window.addEventListener("resize", () => { if (lb.current) goTo(lb.index, false); });

  document.addEventListener("keydown", (e) => {
    if (lb.el.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") goTo(lb.index + 1);
    else if (e.key === "ArrowLeft") goTo(lb.index - 1);
    else if (e.key === "Tab") { // keep focus inside the dialog
      const f = $$("button:not([hidden]), a[href], [tabindex='0']", lb.el).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- One click handler for everything ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;

    const sizeBtn = t.closest(".size-btn");
    if (sizeBtn) { selected[sizeBtn.dataset.id] = sizeBtn.dataset.size; syncProduct(sizeBtn.dataset.id); return; }

    const opener = t.closest("[data-open]");
    if (opener) { openLightbox(opener.dataset.open); return; }

    const thumb = t.closest("[data-goto]");
    if (thumb) { goTo(Number(thumb.dataset.goto)); return; }

    if (t.closest("[data-close]")) { closeLightbox(); return; }

    const order = t.closest("[data-order]");
    if (order) {
      const p = byId(order.dataset.order);
      if (needsSize(p)) {
        e.preventDefault();
        const card = order.closest(".card");
        warn($(`[data-hint="${p.id}"]`, card), $('[role="radiogroup"]', card));
      }
      return;
    }

    if (t.closest("#lbOrder") && lb.current && needsSize(lb.current)) {
      e.preventDefault();
      warn($("#lbHint"), $("#lbSizes"));
    }
  });

  products.forEach((p) => syncProduct(p.id));

  /* ---------- Header: shadow on scroll + mobile menu ---------- */
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = $("#menuBtn");
  const mobileNav = $("#mobileNav");
  function setMenu(open) {
    mobileNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = `<svg class="h-6 w-6" aria-hidden="true"><use href="#i-${open ? "x" : "menu"}"/></svg>`;
  }
  menuBtn.addEventListener("click", () => setMenu(!mobileNav.classList.contains("open")));
  $$(".mobile-link").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (window.innerWidth >= 768) setMenu(false); });

  /* Active nav link */
  const sections = ["home", "collection", "about", "contact"].map((id) => document.getElementById(id));
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      $$(".nav-link").forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && navObserver.observe(s));

  /* ---------- Banner: crossfading slideshow ---------- */
  const slides = $$("#heroSlides .hero-slide");
  const dotsWrap = $("#heroDots");
  if (slides.length > 1 && dotsWrap) {
    let current = 0;
    let slideTimer = null;
    const SLIDE_MS = 5000;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    dotsWrap.innerHTML = slides.map((_, i) =>
      `<button type="button" aria-label="Show banner photo ${i + 1}" aria-current="${i === 0}"></button>`).join("");
    const dots = $$("button", dotsWrap);

    const show = (i) => {
      slides[current].classList.remove("is-active");
      dots[current].setAttribute("aria-current", "false");
      current = (i + slides.length) % slides.length;
      const img = slides[current];
      img.loading = "eager";
      img.classList.add("is-active");
      dots[current].setAttribute("aria-current", "true");
    };
    const stop = () => { clearInterval(slideTimer); slideTimer = null; };
    const start = () => { if (!reduceMotion && !slideTimer) slideTimer = setInterval(() => show(current + 1), SLIDE_MS); };

    dots.forEach((d, i) => d.addEventListener("click", () => { stop(); show(i); start(); }));
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    // Preload the next photos after the page has loaded
    window.addEventListener("load", () => slides.forEach((s) => (s.loading = "eager")));
    start();
  }

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach((el) => revealObserver.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  }

  $("#year").textContent = new Date().getFullYear();
})();
