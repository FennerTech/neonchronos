/* ==========================================================================
   NEON CHRONOS – Modul-Erweiterungs-Engine (Lazy Mount, 0 % Leerlauf-Last)
   Ermöglicht nahtlose 10er-Paket-Welten (36 -> 136 Module) mit automatischer
   DE/EN-Registrierung, localStorage-Persistenz und sauberem Tab-Lifecycle.
   ========================================================================== */
(function (NC) {
  "use strict";

  const registry = new Map();
  const mounted = new Set();
  const orderedIds = [];
  let currentActiveExtId = null;

  function lang() {
    return NC.i18n ? NC.i18n.getLang() : "de";
  }

  function loc() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  function pick(obj) {
    if (typeof obj === "string") return obj;
    if (!obj) return "";
    return obj[lang()] || obj.de || obj.en || "";
  }

  function getStore(modId, defaults = {}) {
    if (!NC.state.meta.extData || typeof NC.state.meta.extData !== "object") {
      NC.state.meta.extData = {};
    }
    if (!NC.state.meta.extData[modId] || typeof NC.state.meta.extData[modId] !== "object") {
      NC.state.meta.extData[modId] = JSON.parse(JSON.stringify(defaults));
    } else {
      for (const [k, v] of Object.entries(defaults)) {
        if (NC.state.meta.extData[modId][k] === undefined) {
          NC.state.meta.extData[modId][k] = JSON.parse(JSON.stringify(v));
        }
      }
    }
    return NC.state.meta.extData[modId];
  }

  function save() {
    if (NC.storage) NC.storage.save();
  }

  function downloadFile(filename, content, mime = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function makeCtx(modId) {
    return {
      NC,
      lang,
      loc,
      pick,
      getStore: (defaults) => getStore(modId, defaults),
      save,
      downloadFile,
      fmtNum: (n) => NC.formatters.formatNumber(n),
      fmtDur: (n) => NC.formatters.formatDurationCompact(n),
      fmtDate: (ms) => NC.formatters.formatDateTime(ms),
      toast: (opts) => NC.ui && NC.ui.showToast(opts)
    };
  }

  function ensurePane(id) {
    let pane = document.getElementById("tab-" + id);
    if (pane) return pane;
    const host = document.getElementById("extras-panel");
    if (!host) return null;
    pane = document.createElement("div");
    pane.className = "tab-pane";
    pane.id = "tab-" + id;
    pane.setAttribute("role", "tabpanel");
    host.appendChild(pane);
    return pane;
  }

  function updateDynamicCountLabels() {
    const total = NC.config.MODULES.length;
    if (NC.langs && NC.langs.de && NC.langs.en) {
      NC.langs.de.tab_modules_btn = `⊞ MODULE (${total})`;
      NC.langs.en.tab_modules_btn = `⊞ MODULES (${total})`;
      NC.langs.de.modules_catalog_title = `ALLE ${total} VERFÜGBAREN MODULE`;
      NC.langs.en.modules_catalog_title = `ALL ${total} AVAILABLE MODULES`;
      NC.langs.de.extras_toggle_kicker = `DEINE MODULE & WERKZEUGE (5 FAVORITEN + ${total} MODULE)`;
      NC.langs.en.extras_toggle_kicker = `YOUR MODULES & TOOLS (5 FAVORITES + ${total} MODULES)`;
    }
  }

  function registerModule(def) {
    if (!def || !def.id || registry.has(def.id)) return;
    registry.set(def.id, def);
    orderedIds.push(def.id);

    const nameKey = `mod_${def.id}_name`;
    const descKey = `mod_${def.id}_desc`;

    if (NC.langs) {
      NC.langs.de = NC.langs.de || {};
      NC.langs.en = NC.langs.en || {};
      NC.langs.de[nameKey] = (def.name && def.name.de) || def.id;
      NC.langs.en[nameKey] = (def.name && def.name.en) || NC.langs.de[nameKey];
      NC.langs.de[descKey] = (def.desc && def.desc.de) || "";
      NC.langs.en[descKey] = (def.desc && def.desc.en) || NC.langs.de[descKey];
    }

    if (NC.config && Array.isArray(NC.config.MODULES)) {
      if (!NC.config.MODULES.some(m => m.id === def.id)) {
        NC.config.MODULES.push({
          id: def.id,
          icon: def.icon || "✦",
          cat: def.cat || "power",
          world: def.world || 0,
          nameKey,
          descKey
        });
      }
    }

    updateDynamicCountLabels();
  }

  function registerWorld(list) {
    if (!Array.isArray(list)) return;
    for (const def of list) registerModule(def);
  }

  function onActivate(tabId) {
    if (currentActiveExtId && currentActiveExtId !== tabId) {
      const prevDef = registry.get(currentActiveExtId);
      const prevPane = document.getElementById("tab-" + currentActiveExtId);
      if (prevDef && prevDef.onLeave && prevPane) {
        try { prevDef.onLeave(prevPane, makeCtx(currentActiveExtId)); } catch (e) { console.warn(e); }
      }
    }
    currentActiveExtId = registry.has(tabId) ? tabId : null;

    const def = registry.get(tabId);
    if (!def) return;
    const pane = ensurePane(tabId);
    if (!pane) return;

    const ctx = makeCtx(tabId);
    if (!mounted.has(tabId)) {
      mounted.add(tabId);
      if (def.mount) {
        try { def.mount(pane, ctx); } catch (e) { console.error("Ext mount error:", tabId, e); }
      }
    }
    if (def.update) {
      try { def.update(pane, ctx, false); } catch (e) { console.error("Ext update error:", tabId, e); }
    }
  }

  function onTick(isLiveTick) {
    // 1. Aktives Erweiterungs-Modul updaten (Lazy: nur das sichtbare!)
    if (currentActiveExtId && NC.state.meta.extrasOpen && !document.hidden) {
      const def = registry.get(currentActiveExtId);
      const pane = document.getElementById("tab-" + currentActiveExtId);
      if (def && def.update && pane) {
        try { def.update(pane, makeCtx(currentActiveExtId), isLiveTick); } catch (e) { console.warn(e); }
      }
    }

    // 2. Hintergrund-Hooks (z. B. eigene Alarm-Regeln #93)
    if (isLiveTick) {
      for (const id of orderedIds) {
        const def = registry.get(id);
        if (def && def.backgroundTick) {
          try { def.backgroundTick(makeCtx(id)); } catch (e) { console.warn(e); }
        }
      }
    }
  }

  function onLanguageChange() {
    for (const id of mounted) {
      const def = registry.get(id);
      const pane = document.getElementById("tab-" + id);
      if (!def || !pane) continue;
      const ctx = makeCtx(id);
      if (def.onLang) {
        try { def.onLang(pane, ctx); } catch (e) { console.warn(e); }
      } else if (def.mount) {
        pane.textContent = "";
        try { def.mount(pane, ctx); } catch (e) { console.warn(e); }
      }
      if (id === currentActiveExtId && def.update) {
        try { def.update(pane, ctx, false); } catch (e) { console.warn(e); }
      }
    }
  }

  function onInit() {
    for (const id of orderedIds) {
      const def = registry.get(id);
      if (def && def.onInit) {
        try { def.onInit(makeCtx(id)); } catch (e) { console.warn(e); }
      }
    }
  }

  function listRegistered() {
    return orderedIds.slice();
  }

  NC.ext = {
    registerModule,
    registerWorld,
    ensurePane,
    onInit,
    onActivate,
    onTick,
    onLanguageChange,
    listRegistered,
    getStore,
    updateDynamicCountLabels
  };
})(window.NeonChronos = window.NeonChronos || {});
