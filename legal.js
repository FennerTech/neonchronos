/* ==========================================================================
   NEON CHRONOS – Impressum- & Datenschutzseite (Theme-, Sprach- & Schrift-Sync)
   ========================================================================== */
(function (NC) {
  "use strict";

  const FONT_SCALE_KEY = "neonChronosFontScale";
  const FONT_SCALES = [0.85, 0.92, 1, 1.12, 1.25, 1.4];

  const THEME_COLORS = {
    green:     { color: "#63ffae", bg: "#050b0a" },
    cyan:      { color: "#45f0ff", bg: "#04090e" },
    gold:      { color: "#ffd166", bg: "#0c0905" },
    red:       { color: "#ff6b81", bg: "#0c0507" },
    violet:    { color: "#c084fc", bg: "#08050e" },
    synthwave: { color: "#ff4fd8", bg: "#0d0414" },
    matrix:    { color: "#00ff41", bg: "#010602" },
    amber:     { color: "#ff9f1c", bg: "#0b0601" },
    ice:       { color: "#e0f4ff", bg: "#050a10" }
  };

  let currentScale = 1;

  function loadStoredScale() {
    try {
      const val = Number(sessionStorage.getItem(FONT_SCALE_KEY) || localStorage.getItem(FONT_SCALE_KEY));
      if (Number.isFinite(val) && FONT_SCALES.includes(val)) return val;
    } catch {}
    return 1;
  }

  function applyScale(scale, persist = false) {
    currentScale = scale;
    document.documentElement.style.setProperty("--font-scale", String(scale));

    const decBtn = document.getElementById("legal-font-dec");
    const resetBtn = document.getElementById("legal-font-reset");
    const incBtn = document.getElementById("legal-font-inc");
    const idx = FONT_SCALES.indexOf(scale);

    if (decBtn) decBtn.disabled = idx <= 0;
    if (incBtn) incBtn.disabled = idx >= FONT_SCALES.length - 1;
    if (resetBtn) {
      resetBtn.textContent = scale === 1 ? "A" : `${Math.round(scale * 100)}%`;
      resetBtn.classList.toggle("is-scaled", scale !== 1);
    }

    if (persist) {
      try {
        sessionStorage.setItem(FONT_SCALE_KEY, String(scale));
        if (localStorage.getItem("neonChronosConsent") === "accepted") {
          localStorage.setItem(FONT_SCALE_KEY, String(scale));
        }
      } catch {}
    }
  }

  function applyStoredTheme() {
    let themeId = "green";
    try {
      const raw = localStorage.getItem("neonChronosMeta");
      if (raw) {
        const meta = JSON.parse(raw);
        if (meta && THEME_COLORS[meta.theme]) themeId = meta.theme;
      }
    } catch {}

    const t = THEME_COLORS[themeId];
    document.documentElement.setAttribute("data-theme", themeId);
    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) metaTheme.setAttribute("content", t.bg);

    const faviconEl = document.getElementById("favicon");
    if (faviconEl) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <rect x="4" y="4" width="56" height="56" rx="14" fill="${t.bg}" stroke="${t.color}" stroke-width="4"/>
        <circle cx="32" cy="32" r="18" fill="none" stroke="${t.color}" stroke-width="3.5"/>
        <path d="M32 20 v12 l9 6" fill="none" stroke="${t.color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
      faviconEl.href = "data:image/svg+xml," + encodeURIComponent(svg);
    }
  }

  function applyLang() {
    if (!NC.i18n) return;
    NC.i18n.applyToDOM(document);
    document.title = NC.i18n.t("imp_page_title");
    const label = document.getElementById("legal-lang-label");
    if (label) {
      label.textContent = NC.i18n.getLang() === "de" ? "🌐 EN" : "🌐 DE";
    }
  }

  function detectDevice() {
    const w = window.innerWidth || document.documentElement.clientWidth || 1024;
    const h = window.innerHeight || document.documentElement.clientHeight || 768;
    const isTouch = Boolean(
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
      ("ontouchstart" in window) ||
      (navigator.maxTouchPoints > 0)
    );
    const ua = (navigator.userAgent || "").toLowerCase();
    const uaMobile = /iphone|ipod|android.*mobile|windows phone|blackberry/.test(ua);
    const uaTablet = /ipad|tablet|playbook|silk|(android(?!.*mobile))/.test(ua);

    let device = "desktop";
    if (w <= 600 || (uaMobile && Math.min(w, h) <= 560)) {
      device = "mobile";
    } else if (w <= 1024 || uaTablet || (isTouch && w <= 1180)) {
      device = "tablet";
    }
    document.documentElement.setAttribute("data-device", device);
    document.documentElement.setAttribute("data-touch", String(isTouch));
  }

  detectDevice();
  window.addEventListener("resize", detectDevice);
  window.addEventListener("orientationchange", detectDevice);

  applyStoredTheme();
  applyScale(loadStoredScale(), false);
  applyLang();

  const langBtn = document.getElementById("legal-lang-toggle");
  if (langBtn && NC.i18n) {
    langBtn.addEventListener("click", () => {
      const next = NC.i18n.getLang() === "de" ? "en" : "de";
      NC.i18n.setLang(next, true);
      applyLang();
    });
  }

  const decBtn = document.getElementById("legal-font-dec");
  const resetBtn = document.getElementById("legal-font-reset");
  const incBtn = document.getElementById("legal-font-inc");
  const step = (delta) => {
    const idx = Math.max(0, FONT_SCALES.indexOf(currentScale));
    const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, idx + delta));
    applyScale(FONT_SCALES[nextIdx], true);
  };
  if (decBtn) decBtn.addEventListener("click", () => step(-1));
  if (incBtn) incBtn.addEventListener("click", () => step(1));
  if (resetBtn) resetBtn.addEventListener("click", () => applyScale(1, true));
})(window.NeonChronos = window.NeonChronos || {});
