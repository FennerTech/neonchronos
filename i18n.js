/* ==========================================================================
   NEON CHRONOS – Internationalisierung (i18n-Engine DE / EN)
   ========================================================================== */
(function (NC) {
  "use strict";

  const LANG_KEY = "neonChronosLang";
  let currentLang = "en";

  function detectInitialLang() {
    try {
      const search = (typeof window !== "undefined" && window.location && window.location.search) || "";
      const m = /[?&]lang=(de|en)(?:&|$)/i.exec(search);
      if (m) return m[1].toLowerCase();
    } catch {}
    try {
      const saved = localStorage.getItem(LANG_KEY) || sessionStorage.getItem(LANG_KEY);
      if (saved === "de" || saved === "en") return saved;
    } catch {}
    const primary = (
      (typeof navigator !== "undefined" && Array.isArray(navigator.languages) && navigator.languages[0]) ||
      (typeof navigator !== "undefined" && navigator.language) ||
      "en"
    ).toLowerCase();
    return primary.startsWith("de") ? "de" : "en";
  }

  function getLang() {
    return currentLang;
  }

  function getLocale() {
    return currentLang === "en" ? "en-US" : "de-DE";
  }

  function setLang(lang, persist = true) {
    if (lang !== "de" && lang !== "en") return;
    currentLang = lang;
    document.documentElement.lang = lang;

    if (persist) {
      try {
        sessionStorage.setItem(LANG_KEY, lang);
        const consent = localStorage.getItem("neonChronosConsent");
        if (consent !== "session" && sessionStorage.getItem("neonChronosConsent") !== "session") {
          localStorage.setItem(LANG_KEY, lang);
        }
      } catch {}
    }
  }

  function t(key, vars) {
    const dict = (NC.langs && NC.langs[currentLang]) || (NC.langs && NC.langs.de) || {};
    const fallback = (NC.langs && NC.langs.de) || {};
    let str = dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);

    if (vars && typeof str === "string") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(v));
      }
    }
    return str;
  }

  function applyToDOM(root = document) {
    root.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    const rootEl = document.documentElement;
    const isMobileOrTouch = Boolean(
      rootEl && (
        (typeof rootEl.getAttribute === "function" && rootEl.getAttribute("data-device") === "mobile") ||
        (typeof rootEl.getAttribute === "function" && rootEl.getAttribute("data-touch") === "true")
      )
    );
    root.querySelectorAll("[data-i18n-title]").forEach(el => {
      const txt = t(el.dataset.i18nTitle);
      if (isMobileOrTouch) {
        if (el.removeAttribute) {
          el.removeAttribute("title");
          el.removeAttribute("data-tip");
        }
      } else if (el.classList && el.classList.contains("has-tip")) {
        if (el.removeAttribute) el.removeAttribute("title");
        if (el.setAttribute) el.setAttribute("data-tip", txt);
      } else {
        el.title = txt;
      }
    });
    root.querySelectorAll("[data-i18n-aria]").forEach(el => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
  }

  currentLang = detectInitialLang();
  document.documentElement.lang = currentLang;

  NC.i18n = {
    LANG_KEY,
    getLang,
    getLocale,
    setLang,
    t,
    applyToDOM
  };
})(window.NeonChronos = window.NeonChronos || {});
