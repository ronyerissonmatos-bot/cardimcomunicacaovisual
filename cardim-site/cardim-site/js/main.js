/* Cardim Comunicação Visual — interações (JavaScript puro) */
(function () {
  "use strict";
  var cfg = window.CARDIM_CONFIG || {};

  /* ---------- Contatos vindos de js/config.js ---------- */
  var number = String(cfg.whatsappNumber || "").replace(/\D/g, "");

  function waLink(message) {
    var text = message || cfg.whatsappMessage || "";
    return "https://wa.me/" + number + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    if (number) {
      el.href = waLink(el.getAttribute("data-whatsapp-message"));
    } else {
      el.removeAttribute("target");
      el.href = "#contato";
    }
  });
  if (!number) {
    document.querySelectorAll("[data-whatsapp-missing]").forEach(function (el) { el.hidden = false; });
  }

  document.querySelectorAll("[data-config]").forEach(function (el) {
    el.textContent = cfg[el.getAttribute("data-config")] || "";
  });
  document.querySelectorAll("[data-config-link]").forEach(function (el) {
    var key = el.getAttribute("data-config-link");
    var val = cfg[key] || "";
    if (!val) return;
    if (key === "email") { el.href = "mailto:" + val; el.textContent = val; }
    else { el.href = val; if (!el.textContent.trim()) el.textContent = val.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""); }
  });
  document.querySelectorAll("[data-config-row]").forEach(function (row) {
    if (!cfg[row.getAttribute("data-config-row")]) row.hidden = true;
  });

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Botão flutuante some quando o contato está na tela ---------- */
  var floatBtn = document.querySelector(".wa-float");
  var contact = document.getElementById("contato");
  if (floatBtn && contact && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      floatBtn.classList.toggle("is-hidden", en[0].isIntersecting);
    }).observe(contact);
  }

  /* ---------- Atalho de WhatsApp no celular ---------- */
  var bar = document.querySelector(".wa-bar");
  if (bar && "IntersectionObserver" in window) {
    var hidden = new Set();
    var watch = [document.getElementById("inicio"), document.getElementById("contato"), document.querySelector(".site-footer")].filter(Boolean);
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) hidden.add(en.target); else hidden.delete(en.target); });
      bar.classList.toggle("is-visible", hidden.size === 0);
    });
    watch.forEach(function (el) { barIO.observe(el); });
  }

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu-principal");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (toggle.getAttribute("aria-expanded") === "true" && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- Cabeçalho: linha ao rolar ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Link ativo no menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav ul a"));
  if ("IntersectionObserver" in window) {
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Entrada suave dos blocos ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Ampliar fotos do portfólio ---------- */
  var dialog = document.querySelector(".lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    var big = dialog.querySelector("img");
    var lastTrigger = null;
    document.querySelectorAll("[data-lightbox]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        lastTrigger = a;
        var thumb = a.querySelector("img");
        big.src = a.getAttribute("href");
        big.alt = thumb ? thumb.alt : "";
        dialog.showModal();
      });
    });
    function close() { dialog.close(); }
    dialog.querySelector(".lightbox-close").addEventListener("click", close);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) close(); });
    dialog.addEventListener("close", function () { big.removeAttribute("src"); if (lastTrigger) lastTrigger.focus(); });
  }
})();
