/* ==========================================================================
   NEON CHRONOS – DOM-Referenzen, 5+1 Tab-Manager, Toasts & UI-Rendering
   ========================================================================== */
(function (NC) {
  "use strict";

  const {
    THEMES,
    SOUND_PROFILES,
    MILESTONES,
    RANKS,
    ACHIEVEMENTS,
    MODULES,
    FONT_SCALES,
    FONT_SCALE_KEY,
    ABSENCE_THRESHOLD_SEC
  } = NC.config;

  const {
    numberToWords,
    formatNumber,
    formatDurationCompact,
    formatDateTime,
    formatDateFull,
    getLocalDateKey,
    formatDateKey
  } = NC.formatters;

  const { detectPattern, computeNextPattern } = NC.radar;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function loc() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  const dom = {
    rootEl: document.documentElement,
    container: document.querySelector(".container"),
    metaThemeColor: document.getElementById("meta-theme-color"),
    faviconEl: document.getElementById("favicon"),
    toastContainer: document.getElementById("toast-container"),

    // Header & Rang
    rankPill: document.getElementById("rank-pill"),
    rankSymbol: document.getElementById("rank-symbol"),
    rankName: document.getElementById("rank-name"),
    langToggle: document.getElementById("lang-toggle"),
    langLabel: document.getElementById("lang-label"),
    fontDecBtn: document.getElementById("font-dec"),
    fontResetBtn: document.getElementById("font-reset"),
    fontIncBtn: document.getElementById("font-inc"),
    soundToggle: document.getElementById("sound-toggle"),
    soundLabel: document.getElementById("sound-label"),
    themeToggle: document.getElementById("theme-toggle"),
    focusToggle: document.getElementById("focus-toggle"),
    cardOpen: document.getElementById("card-open"),

    // Fokus-Leiste
    focusAudioBtn: document.getElementById("focus-audio-btn"),
    focusStarBtn: document.getElementById("focus-star-btn"),
    focusExitBtn: document.getElementById("focus-exit-btn"),

    // Theme- & Audio-Drawer
    themeDrawer: document.getElementById("theme-drawer"),
    themeSwatches: document.getElementById("theme-swatches"),
    evoToggle: document.getElementById("evo-toggle"),
    evoHint: document.getElementById("evo-hint"),

    audioDrawer: document.getElementById("audio-drawer"),
    audioProfiles: document.getElementById("audio-profiles"),
    volumeSlider: document.getElementById("volume-slider"),
    volumeVal: document.getElementById("volume-val"),
    droneToggle: document.getElementById("drone-toggle"),
    fxToggle: document.getElementById("fx-toggle"),

    // Abwesenheit
    welcomeBanner: document.getElementById("welcome-banner"),
    welcomeText: document.getElementById("welcome-text"),
    welcomeMilestones: document.getElementById("welcome-milestones"),
    welcomeClose: document.getElementById("welcome-close"),

    // Zähler & Zeit
    counterBox: document.getElementById("counter-box"),
    counter: document.getElementById("counter"),
    words: document.getElementById("words"),
    startDateDisplay: document.getElementById("start-date"),

    timeGrid: document.getElementById("time-grid"),
    yearsDisplay: document.getElementById("years"),
    daysDisplay: document.getElementById("days"),
    hoursDisplay: document.getElementById("hours"),
    minutesDisplay: document.getElementById("minutes"),
    secondsDisplay: document.getElementById("seconds"),

    // Einklappbarer Detail-Bereich & 5+1 Tab-Manager
    extrasShell: document.getElementById("extras-shell"),
    extrasToggle: document.getElementById("extras-toggle"),
    extrasPreview: document.getElementById("extras-preview"),
    extrasToggleState: document.getElementById("extras-toggle-state"),
    extrasPanel: document.getElementById("extras-panel"),
    tabBar: document.getElementById("tab-bar"),
    previewNotice: document.getElementById("preview-notice"),
    activeSlotsGrid: document.getElementById("active-slots-grid"),
    modCatalogGrid: document.getElementById("mod-catalog-grid"),
    resetTabsBtn: document.getElementById("reset-tabs-btn"),

    // Meilensteine
    msNextName: document.getElementById("ms-next-name"),
    msPercent: document.getElementById("ms-percent"),
    msRemaining: document.getElementById("ms-remaining"),
    msBar: document.getElementById("ms-bar"),
    milestonesGrid: document.getElementById("milestones-grid"),

    // Radar & Live-Fang
    radarStatus: document.getElementById("radar-status"),
    catchPatternBtn: document.getElementById("catch-pattern-btn"),
    radarNext: document.getElementById("radar-next"),

    // Persönliche Ziele & Orakel
    goalForm: document.getElementById("goal-form"),
    goalTitle: document.getElementById("goal-title"),
    goalMode: document.getElementById("goal-mode"),
    goalValueSec: document.getElementById("goal-value-sec"),
    goalValueDate: document.getElementById("goal-value-date"),
    goalsList: document.getElementById("goals-list"),

    oracleSecInput: document.getElementById("oracle-sec-input"),
    oracleSecResult: document.getElementById("oracle-sec-result"),
    oracleSecAsGoal: document.getElementById("oracle-sec-as-goal"),
    oracleDateInput: document.getElementById("oracle-date-input"),
    oracleDateResult: document.getElementById("oracle-date-result"),
    oracleDateAsGoal: document.getElementById("oracle-date-as-goal"),

    // Muster-Archiv, Ränge & Erfolge
    patternCount: document.getElementById("pattern-count"),
    patternGrid: document.getElementById("pattern-grid"),
    ranksGrid: document.getElementById("ranks-grid"),
    achSummary: document.getElementById("ach-summary"),
    achievementsGrid: document.getElementById("achievements-grid"),

    // Zeitkapsel
    capsuleForm: document.getElementById("capsule-form"),
    capsuleInput: document.getElementById("capsule-note"),
    capsuleList: document.getElementById("capsule-list"),

    // Chronik & Heatmap
    statVisits: document.getElementById("stat-visits"),
    statStreak: document.getElementById("stat-streak"),
    statBestStreak: document.getElementById("stat-best-streak"),
    statLongestSession: document.getElementById("stat-longest-session"),
    statLongestAbsence: document.getElementById("stat-longest-absence"),
    statLiveTime: document.getElementById("stat-live-time"),
    heatmapGrid: document.getElementById("heatmap-grid"),
    heatmapInfo: document.getElementById("heatmap-info"),

    // Footer, Consent & Modals
    footerSaveStatus: document.getElementById("footer-save-status"),
    tabTickerToggle: document.getElementById("tab-ticker-toggle"),
    consentReopen: document.getElementById("consent-reopen"),
    resetBtn: document.getElementById("reset"),

    consentBanner: document.getElementById("consent-banner"),
    consentAccept: document.getElementById("consent-accept"),
    consentDecline: document.getElementById("consent-decline"),

    transferModal: document.getElementById("transfer-modal"),
    transferOpen: document.getElementById("transfer-open"),
    transferClose: document.getElementById("transfer-close"),
    exportCodeEl: document.getElementById("export-code"),
    copyExportBtn: document.getElementById("copy-export"),
    exportMsg: document.getElementById("export-msg"),
    importCodeEl: document.getElementById("import-code"),
    applyImportBtn: document.getElementById("apply-import"),
    importMsg: document.getElementById("import-msg"),

    cardModal: document.getElementById("card-modal"),
    cardClose: document.getElementById("card-close"),
    cardCanvas: document.getElementById("chronos-card-canvas"),
    cardRefresh: document.getElementById("card-refresh"),
    cardDownload: document.getElementById("card-download")
  };

  let cachedNextPattern = null;
  let pulseTimer = null;
  let lastUnlockedCount = -1;
  let lastRankId = null;
  let activePatternFilter = "all";
  let activeModCategory = "all";

  function resetCaches() {
    cachedNextPattern = null;
    lastUnlockedCount = -1;
    lastRankId = null;
  }

  // ====================
  // 5+1 TAB-LEISTE & MODUL-MANAGER
  // ====================
  function updateExtrasPreview() {
    if (!dom.extrasPreview) return;
    const names = NC.state.meta.pinnedTabs.map((id, i) => {
      const name = NC.features.getModuleName(id);
      return i === 0 ? `★ ${name}` : name;
    });
    dom.extrasPreview.textContent = names.join(" · ");
  }

  function renderTabBar() {
    const pinned = NC.state.meta.pinnedTabs;
    const active = NC.state.activeTabId;
    dom.tabBar.textContent = "";

    // 5 frei wählbare Tabs (Tab 1 = ★ Favorit)
    pinned.forEach((id, idx) => {
      const def = NC.features.getModuleDef(id);
      if (!def) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (idx === 0 ? " fav-tab" : "") + (active === id ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(active === id));
      const prefix = idx === 0 ? "★ " : `${def.icon} `;
      btn.textContent = prefix + tr(def.nameKey).toUpperCase();
      btn.title = tr(def.descKey);
      btn.addEventListener("click", () => activateTab(id));
      dom.tabBar.appendChild(btn);
    });

    // Fester 6. Tab: ⊞ MODULE
    const modBtn = document.createElement("button");
    modBtn.type = "button";
    const isModActive = active === "modules" || !pinned.includes(active);
    modBtn.className = "tab-btn modules-tab" + (isModActive ? " active" : "");
    modBtn.setAttribute("role", "tab");
    modBtn.setAttribute("aria-selected", String(active === "modules"));
    modBtn.textContent = tr("tab_modules_btn");
    modBtn.addEventListener("click", () => activateTab("modules"));
    dom.tabBar.appendChild(modBtn);

    updateExtrasPreview();
  }

  function activateTab(tabId) {
    NC.state.activeTabId = tabId;
    const pinned = NC.state.meta.pinnedTabs;

    document.querySelectorAll(".tab-pane").forEach(pane => {
      pane.classList.toggle("active", pane.id === "tab-" + tabId);
    });

    const isPreview = tabId !== "modules" && !pinned.includes(tabId);
    dom.previewNotice.classList.toggle("visible", isPreview);

    renderTabBar();

    // Spezifisches Modul bei Bedarf frisch rendern
    if (tabId === "modules") renderModuleManager();
    else if (tabId === "chronicle") { updateStatsUI(); renderHeatmap(); }
    else if (tabId === "goals") { renderGoals(); updateOracleResults(); }
    else if (tabId === "archive") { renderPatternLog(); renderRanksGrid(); renderAchievements(); }
    else if (tabId === "milestones") renderMilestonesGrid();
    else if (tabId === "capsule") renderSnapshots();
    else if (tabId === "numlab" && NC.tools) NC.tools.updateNumberLab();
    else if (tabId === "timegame" && NC.tools) NC.tools.updateTimeGameUI();
    else if (tabId === "trackers" && NC.tools) NC.tools.renderSideTrackers();
    else if (tabId === "pomodoro" && NC.tools) NC.tools.renderPomodoro();
    else if (tabId === "stopwatch" && NC.tools) NC.tools.renderStopwatch();
    else if (tabId === "yearcount" && NC.world) NC.world.updateYearCountdown(false);
    else if (tabId === "timebars" && NC.world) NC.world.updateTimeBars();
    else if (tabId === "worldclock" && NC.world) NC.world.renderWorldClocks();
    else if (tabId === "challenges" && NC.world) NC.world.renderChallenges();
    else if (tabId === "journal" && NC.world) { NC.world.renderJournalMoodPicker(); NC.world.renderJournalList(); }

    if (NC.world) NC.world.syncVisualizerLoop();
  }

  function setModuleCategoryFilter(cat) {
    activeModCategory = cat;
    renderModuleManager();
  }

  function renderModuleManager() {
    const pinned = NC.state.meta.pinnedTabs;

    // 1. Oben: Die 5 aktiven Slots
    dom.activeSlotsGrid.textContent = "";
    pinned.forEach((id, idx) => {
      const def = NC.features.getModuleDef(id);
      if (!def) return;

      const card = document.createElement("div");
      card.className = "slot-card" + (idx === 0 ? " fav" : "");

      const top = document.createElement("div");
      const badge = document.createElement("div");
      badge.className = "slot-badge";
      badge.textContent = idx === 0 ? tr("mod_slot_fav") : tr("mod_slot_num", { num: idx + 1 });

      const name = document.createElement("div");
      name.className = "slot-name";
      name.textContent = `${def.icon} ${tr(def.nameKey)}`;
      top.append(badge, name);

      const acts = document.createElement("div");
      acts.className = "slot-actions";

      if (idx > 0) {
        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.className = "slot-mini-btn gold";
        favBtn.textContent = "★";
        favBtn.title = tr("mod_btn_fav");
        favBtn.addEventListener("click", () => {
          NC.features.setFavoriteModule(id);
          renderTabBar();
          renderModuleManager();
        });
        acts.appendChild(favBtn);

        const leftBtn = document.createElement("button");
        leftBtn.type = "button";
        leftBtn.className = "slot-mini-btn";
        leftBtn.textContent = "←";
        leftBtn.addEventListener("click", () => {
          NC.features.movePinnedModule(id, -1);
          renderTabBar();
          renderModuleManager();
        });
        acts.appendChild(leftBtn);
      }

      if (idx < pinned.length - 1) {
        const rightBtn = document.createElement("button");
        rightBtn.type = "button";
        rightBtn.className = "slot-mini-btn";
        rightBtn.textContent = "→";
        rightBtn.addEventListener("click", () => {
          NC.features.movePinnedModule(id, 1);
          renderTabBar();
          renderModuleManager();
        });
        acts.appendChild(rightBtn);
      }

      if (pinned.length > 1) {
        const rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "slot-mini-btn danger";
        rmBtn.textContent = "×";
        rmBtn.title = tr("mod_btn_unpin");
        rmBtn.addEventListener("click", () => {
          NC.features.unpinModule(id);
          renderTabBar();
          renderModuleManager();
        });
        acts.appendChild(rmBtn);
      }

      card.append(top, acts);
      dom.activeSlotsGrid.appendChild(card);
    });

    // 2. Unten: Alle 15 Module im Katalog
    dom.modCatalogGrid.textContent = "";
    const filtered = activeModCategory === "all"
      ? MODULES
      : MODULES.filter(m => m.cat === activeModCategory);

    for (const mod of filtered) {
      const slotIdx = pinned.indexOf(mod.id);
      const isPinned = slotIdx !== -1;
      const isFav = slotIdx === 0;

      const card = document.createElement("div");
      card.className = "mod-card" + (isPinned ? " pinned" : "") + (isFav ? " fav" : "");

      const head = document.createElement("div");
      head.className = "mod-card-head";

      const title = document.createElement("div");
      title.className = "mod-card-title";
      title.textContent = `${mod.icon} ${tr(mod.nameKey)}`;

      const stateEl = document.createElement("span");
      stateEl.className = "mod-card-state";
      stateEl.textContent = isFav
        ? tr("mod_slot_fav")
        : (isPinned ? tr("mod_slot_num", { num: slotIdx + 1 }) : tr("mod_not_pinned"));

      head.append(title, stateEl);

      const desc = document.createElement("div");
      desc.className = "mod-card-desc";
      desc.textContent = tr(mod.descKey);

      const actions = document.createElement("div");
      actions.className = "mod-card-actions";

      if (!isFav) {
        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.className = "slot-mini-btn gold";
        favBtn.textContent = tr("mod_btn_fav");
        favBtn.addEventListener("click", () => {
          NC.features.setFavoriteModule(mod.id);
          renderTabBar();
          renderModuleManager();
        });
        actions.appendChild(favBtn);
      }

      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = "slot-mini-btn" + (isPinned ? " danger" : "");
      pinBtn.textContent = isPinned ? tr("mod_btn_unpin") : tr("mod_btn_pin");
      pinBtn.addEventListener("click", () => {
        if (isPinned) NC.features.unpinModule(mod.id);
        else NC.features.pinModule(mod.id);
        renderTabBar();
        renderModuleManager();
      });
      actions.appendChild(pinBtn);

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "slot-mini-btn";
      openBtn.textContent = tr("mod_btn_open");
      openBtn.addEventListener("click", () => activateTab(mod.id));
      actions.appendChild(openBtn);

      card.append(head, desc, actions);
      dom.modCatalogGrid.appendChild(card);
    }
  }

  // ====================
  // GERÄTE-ERKENNUNG (DESKTOP / TABLET / SMARTPHONE + TOUCH)
  // ====================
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

    dom.rootEl.setAttribute("data-device", device);
    dom.rootEl.setAttribute("data-touch", String(isTouch));
    return device;
  }

  // ====================
  // SCHRIFTGRÖSSEN-SKALIERUNG (A- / A / A+)
  // ====================
  function applyFontScale() {
    const scale = NC.state.meta.fontScale || 1;
    dom.rootEl.style.setProperty("--font-scale", String(scale));
    try {
      sessionStorage.setItem(FONT_SCALE_KEY, String(scale));
    } catch {}

    const idx = FONT_SCALES.indexOf(scale);
    if (dom.fontDecBtn) dom.fontDecBtn.disabled = idx <= 0;
    if (dom.fontIncBtn) dom.fontIncBtn.disabled = idx >= FONT_SCALES.length - 1;
    if (dom.fontResetBtn) {
      const pct = Math.round(scale * 100);
      dom.fontResetBtn.textContent = scale === 1 ? "A" : `${pct}%`;
      dom.fontResetBtn.classList.toggle("is-scaled", scale !== 1);
    }

    requestAnimationFrame(() => fitCounter());
  }

  // ====================
  // SPRACHE & STATISCHE TEXTE
  // ====================
  function applyLanguageUI() {
    if (NC.i18n) NC.i18n.applyToDOM(document);
    const lang = NC.i18n ? NC.i18n.getLang() : "de";
    dom.langLabel.textContent = lang === "en" ? "🌐 EN" : "🌐 DE";

    updateConsentUI();
    updateExtrasCollapseUI();
    renderTabBar();
    renderModuleManager();
    renderThemeSwatches();
    renderAudioControls();
    renderMilestonesGrid();
    renderGoals();
    updateOracleResults();
    renderPatternLog();
    renderRanksGrid();
    renderAchievements();
    renderSnapshots();
    renderHeatmap();
    if (NC.tools) NC.tools.renderAll();
    if (NC.world) NC.world.renderAll();
    renderAll(false);
  }

  // ====================
  // EINKLAPPBARER DETAIL-BEREICH
  // ====================
  function updateExtrasCollapseUI() {
    const isOpen = Boolean(NC.state.meta.extrasOpen);
    dom.extrasShell.classList.toggle("open", isOpen);
    dom.extrasPanel.hidden = !isOpen;
    dom.extrasToggle.setAttribute("aria-expanded", String(isOpen));
    dom.extrasToggleState.textContent = isOpen ? tr("extras_hide") : tr("extras_show");
    try {
      sessionStorage.setItem("neonChronosExtrasOpen", isOpen ? "1" : "0");
    } catch {}
    if (NC.world) NC.world.syncVisualizerLoop();
  }

  // ====================
  // COOKIE- & SPEICHER-HINWEIS
  // ====================
  function updateConsentUI(forceShow = false) {
    const status = NC.storage.getConsentStatus();
    const shouldShow = forceShow || status === "pending";
    dom.consentBanner.classList.toggle("visible", shouldShow);

    if (dom.footerSaveStatus) {
      dom.footerSaveStatus.textContent = status === "session"
        ? tr("footer_session_only")
        : tr("footer_auto_save");
    }
  }

  // ====================
  // TOAST-BENACHRICHTIGUNGEN
  // ====================
  function showToast({ icon = "✦", kicker = "NEON CHRONOS", title = "", desc = "", gold = false }) {
    if (!dom.toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (gold ? " toast-gold" : "");

    const iconEl = document.createElement("div");
    iconEl.className = "toast-icon";
    iconEl.textContent = icon;

    const body = document.createElement("div");
    const kickerEl = document.createElement("div");
    kickerEl.className = "toast-kicker";
    kickerEl.textContent = kicker;

    const titleEl = document.createElement("div");
    titleEl.className = "toast-title";
    titleEl.textContent = title;

    body.append(kickerEl, titleEl);
    if (desc) {
      const descEl = document.createElement("div");
      descEl.className = "toast-desc";
      descEl.textContent = desc;
      body.appendChild(descEl);
    }

    toast.append(iconEl, body);
    dom.toastContainer.appendChild(toast);

    while (dom.toastContainer.children.length > 4) dom.toastContainer.firstChild.remove();

    setTimeout(() => {
      toast.classList.add("toast-out");
      setTimeout(() => toast.remove(), 260);
    }, 4500);
  }

  // ====================
  // FAVICON & THEMES
  // ====================
  function updateFavicon(accentColor, bgColor) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${bgColor}" stroke="${accentColor}" stroke-width="4"/>
      <circle cx="32" cy="32" r="18" fill="none" stroke="${accentColor}" stroke-width="3.5"/>
      <path d="M32 20 v12 l9 6" fill="none" stroke="${accentColor}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    dom.faviconEl.href = "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function getHighestUnlockedTheme() {
    const count = NC.state.count;
    let best = THEMES[0];
    for (const t of THEMES) {
      if (count >= t.unlockSec) best = t;
    }
    return best;
  }

  function applyTheme(themeId) {
    const theme = THEMES.find(t => t.id === themeId) || THEMES[0];
    dom.rootEl.setAttribute("data-theme", theme.id);
    dom.metaThemeColor.setAttribute("content", theme.bg);
    updateFavicon(theme.color, theme.bg);
    renderThemeSwatches();
  }

  function renderThemeSwatches() {
    const { count, meta } = NC.state;
    dom.themeSwatches.textContent = "";
    const activeId = dom.rootEl.getAttribute("data-theme") || "green";

    for (const t of THEMES) {
      const locked = meta.evolutionMode && count < t.unlockSec;
      const tName = tr("theme_" + t.id);
      const tReq = tr("theme_unlock_" + t.id);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (activeId === t.id ? " active" : "");
      btn.disabled = locked;

      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.background = t.color;
      dot.style.boxShadow = `0 0 8px ${t.color}`;

      const label = document.createElement("span");
      label.textContent = locked ? `${tName} (${tReq})` : tName;

      btn.append(dot, label);
      btn.addEventListener("click", () => {
        if (locked) return;
        meta.theme = t.id;
        applyTheme(t.id);
        NC.storage.save();
      });
      dom.themeSwatches.appendChild(btn);
    }

    dom.evoToggle.textContent = meta.evolutionMode ? tr("evo_on") : tr("evo_off");
    dom.evoToggle.classList.toggle("active", meta.evolutionMode);

    if (meta.evolutionMode) {
      const nextLocked = THEMES.find(t => count < t.unlockSec);
      dom.evoHint.textContent = nextLocked
        ? tr("evo_next", { name: tr("theme_" + nextLocked.id), req: tr("theme_unlock_" + nextLocked.id) })
        : tr("evo_all_unlocked");
    } else {
      dom.evoHint.textContent = tr("evo_free");
    }
  }

  // ====================
  // AUDIO-DRAWER & SOUND-UI
  // ====================
  function renderAudioControls() {
    const { meta } = NC.state;
    const isActive = meta.soundMode !== "off" || meta.ambientDrone;

    dom.soundLabel.textContent = meta.soundMode === "off"
      ? (meta.ambientDrone ? tr("sound_drone") : tr("sound_off"))
      : tr("sound_prefix", { mode: tr("sound_short_" + meta.soundMode) });
    dom.soundToggle.classList.toggle("active", isActive);

    if (dom.focusAudioBtn) {
      dom.focusAudioBtn.textContent = dom.soundLabel.textContent;
      dom.focusAudioBtn.classList.toggle("active", isActive);
    }

    dom.audioProfiles.textContent = "";
    for (const p of SOUND_PROFILES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (meta.soundMode === p.id ? " active" : "");
      btn.textContent = tr("sound_profile_" + p.id);
      btn.addEventListener("click", () => {
        meta.soundMode = p.id;
        if (p.id !== "off") {
          NC.audio.ensureAudioContext();
          NC.audio.playTickSound(p.id, true, meta.volume);
        }
        renderAudioControls();
        NC.storage.save();
      });
      dom.audioProfiles.appendChild(btn);
    }

    dom.volumeSlider.value = String(meta.volume);
    dom.volumeVal.textContent = `${meta.volume}%`;
    dom.droneToggle.textContent = meta.ambientDrone ? tr("drone_on") : tr("drone_off");
    dom.droneToggle.classList.toggle("active", meta.ambientDrone);
    dom.fxToggle.textContent = meta.effectsEnabled ? tr("fx_on") : tr("fx_off");
    dom.fxToggle.classList.toggle("active", meta.effectsEnabled);

    if (dom.focusStarBtn) {
      dom.focusStarBtn.textContent = meta.focusStarfield ? tr("focus_stars_on") : tr("focus_stars_off");
      dom.focusStarBtn.classList.toggle("active", meta.focusStarfield);
    }
  }

  // ====================
  // RANG-BADGE & RANG-ÜBERSICHT
  // ====================
  function updateRankUI() {
    const rank = NC.features.getCurrentRank(NC.state.count);
    dom.rankSymbol.textContent = rank.symbol;
    dom.rankName.textContent = NC.features.getRankName(rank).toUpperCase();

    if (lastRankId !== rank.id) {
      lastRankId = rank.id;
      dom.container.classList.remove("rank-tier-1", "rank-tier-2", "rank-tier-3", "rank-tier-4");
      dom.container.classList.add("rank-tier-" + rank.tier);
      renderRanksGrid();
    }
  }

  function renderRanksGrid() {
    const count = NC.state.count;
    const current = NC.features.getCurrentRank(count);
    dom.ranksGrid.textContent = "";

    for (const r of RANKS) {
      const unlocked = count >= r.minSec;
      const isCurrent = r.id === current.id;
      const card = document.createElement("div");
      card.className = "rank-card" + (unlocked ? " unlocked" : "") + (isCurrent ? " current" : "");

      const sym = document.createElement("div");
      sym.className = "rank-sym";
      sym.textContent = r.symbol;

      const name = document.createElement("div");
      name.className = "rank-name";
      name.textContent = NC.features.getRankName(r);

      const req = document.createElement("div");
      req.className = "rank-req";
      req.textContent = isCurrent ? tr("rank_current") : NC.features.getRankReq(r);

      card.append(sym, name, req);
      dom.ranksGrid.appendChild(card);
    }
  }

  // ====================
  // ZAHLENMUSTER-RADAR, LIVE-FANG & ARCHIV
  // ====================
  function updateCatchButtonUI() {
    const active = NC.features.getActiveCatch();
    if (active) {
      const secLeft = Math.max(1, Math.ceil((active.expiresAt - Date.now()) / 1000));
      dom.catchPatternBtn.textContent = tr("radar_catch_btn", {
        type: NC.features.translatePatternType(active.type),
        val: formatNumber(BigInt(active.valueStr)),
        sec: secLeft
      });
      dom.catchPatternBtn.classList.add("visible");
    } else {
      dom.catchPatternBtn.classList.remove("visible");
    }
  }

  function updateRadar(triggerVisualPulse) {
    const count = NC.state.count;
    const hit = detectPattern(count);

    if (hit) {
      dom.radarStatus.textContent = "✦ " + NC.features.translatePatternType(hit);
      dom.radarStatus.classList.add("hit");
      if (triggerVisualPulse) {
        dom.counterBox.classList.add("pattern-hit");
        clearTimeout(pulseTimer);
        pulseTimer = setTimeout(() => dom.counterBox.classList.remove("pattern-hit"), 1100);

        const changed = NC.features.recordPattern(count, hit, "seen");
        NC.features.openCatchWindow(count, hit);
        if (changed) {
          NC.features.evaluateAchievements();
          renderPatternLog();
          NC.storage.save();
        }
        if (NC.effects) NC.effects.triggerBurst({ amount: 26 });
      }
    } else {
      dom.radarStatus.textContent = tr("radar_watching");
      dom.radarStatus.classList.remove("hit");
    }

    updateCatchButtonUI();

    if (!cachedNextPattern || count >= cachedNextPattern.value) {
      cachedNextPattern = computeNextPattern(count);
    }

    const diff = cachedNextPattern.value - count;
    dom.radarNext.textContent = "";
    const txt1 = document.createTextNode(tr("radar_next_prefix"));
    const strongName = document.createElement("strong");
    strongName.textContent = `${NC.features.translateNextPatternLabel(cachedNextPattern.label)} ${formatNumber(cachedNextPattern.value)}`;
    const txt2 = document.createTextNode(tr("radar_next_in", { dur: formatDurationCompact(diff) }));
    dom.radarNext.append(txt1, strongName, txt2);

    return Boolean(hit);
  }

  function setPatternFilter(filter) {
    activePatternFilter = filter;
    renderPatternLog();
  }

  function renderPatternLog() {
    const log = NC.state.meta.patternLog;
    const caughtTotal = log.filter(p => p.status === "caught").length;
    dom.patternCount.textContent = `${log.length} (${caughtTotal} ★)`;
    dom.patternGrid.textContent = "";

    const filtered = activePatternFilter === "all"
      ? log
      : log.filter(p => p.status === activePatternFilter);

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = log.length ? tr("pat_empty_filter") : tr("pat_empty_all");
      dom.patternGrid.appendChild(empty);
      return;
    }

    const statusLabels = {
      caught: tr("pat_status_caught"),
      seen: tr("pat_status_seen"),
      bg: tr("pat_status_bg")
    };

    for (const entry of filtered) {
      const card = document.createElement("div");
      card.className = "pattern-card " + entry.status;

      const val = document.createElement("div");
      val.className = "pattern-val";
      val.textContent = formatNumber(BigInt(entry.valueStr));

      const type = document.createElement("div");
      type.className = "pattern-type";
      type.textContent = NC.features.translatePatternType(entry.type);

      const st = document.createElement("div");
      st.className = "pattern-status";
      st.textContent = statusLabels[entry.status] || "";

      card.append(val, type, st);
      dom.patternGrid.appendChild(card);
    }
  }

  // ====================
  // GEHEIM-ERFOLGE (ACHIEVEMENTS)
  // ====================
  function renderAchievements() {
    const unlockedMap = NC.state.meta.achievements;
    const unlockedNum = Object.keys(unlockedMap).length;
    dom.achSummary.textContent = tr("ach_summary", { done: unlockedNum, total: ACHIEVEMENTS.length });
    dom.achievementsGrid.textContent = "";

    for (const ach of ACHIEVEMENTS) {
      const ts = unlockedMap[ach.id];
      const isDone = Boolean(ts);
      const txt = NC.features.getAchievementText(ach);

      const card = document.createElement("div");
      card.className = "ach-card" + (isDone ? " unlocked" : "");

      const icon = document.createElement("div");
      icon.className = "ach-icon";
      icon.textContent = isDone ? ach.icon : "?";

      const info = document.createElement("div");
      const title = document.createElement("div");
      title.className = "ach-title";
      title.textContent = isDone ? txt.title : tr("ach_secret");

      const desc = document.createElement("div");
      desc.className = "ach-desc";
      desc.textContent = isDone ? txt.desc : txt.hint;

      info.append(title, desc);
      if (isDone) {
        const dt = document.createElement("div");
        dt.className = "ach-date";
        dt.textContent = "★ " + formatDateTime(ts);
        info.appendChild(dt);
      }

      card.append(icon, info);
      dom.achievementsGrid.appendChild(card);
    }
  }

  // ====================
  // MEILENSTEINE UI
  // ====================
  function getCurrentMilestoneWindow(n) {
    let prevTarget = 0n;
    for (const m of MILESTONES) {
      if (n < m.target) return { prev: prevTarget, next: m };
      prevTarget = m.target;
    }
    let dynamicTarget = 10000000000n;
    let dynamicPrev = 1000000000n;
    while (n >= dynamicTarget) {
      dynamicPrev = dynamicTarget;
      dynamicTarget *= 10n;
    }
    return { prev: dynamicPrev, next: { target: dynamicTarget, label: formatNumber(dynamicTarget) } };
  }

  function renderMilestonesGrid() {
    const count = NC.state.count;
    dom.milestonesGrid.textContent = "";
    let unlocked = 0;
    let nextMarked = false;

    for (const m of MILESTONES) {
      const isDone = count >= m.target;
      if (isDone) unlocked++;

      const card = document.createElement("div");
      card.className = "ms-item" + (isDone ? " unlocked" : (!nextMarked ? " next" : ""));
      if (!isDone && !nextMarked) nextMarked = true;

      const title = document.createElement("div");
      title.className = "ms-title";
      title.textContent = NC.features.getMilestoneLabel(m);

      const target = document.createElement("div");
      target.className = "ms-target";
      target.textContent = formatNumber(m.target) + " s";

      const stateEl = document.createElement("div");
      stateEl.className = "ms-state";
      stateEl.textContent = isDone
        ? tr("ms_state_done")
        : (card.classList.contains("next") ? tr("ms_state_next") : tr("ms_state_locked"));

      card.append(title, target, stateEl);
      dom.milestonesGrid.appendChild(card);
    }

    lastUnlockedCount = unlocked;
  }

  function updateMilestonesUI(isLiveTick = false) {
    const count = NC.state.count;
    const { prev, next } = getCurrentMilestoneWindow(count);
    const span = next.target - prev;
    const done = count - prev;
    const pct = span > 0n ? Number((done * 10000n) / span) / 100 : 100;
    const clampedPct = Math.max(0, Math.min(100, pct));

    dom.msNextName.textContent = NC.features.getMilestoneLabel(next);
    dom.msPercent.textContent = clampedPct.toLocaleString(loc(), {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }) + " %";
    dom.msRemaining.textContent = tr("ms_remaining", { dur: formatDurationCompact(next.target - count) });
    dom.msBar.style.width = clampedPct + "%";

    const unlockedNow = MILESTONES.filter(m => count >= m.target).length;
    if (unlockedNow !== lastUnlockedCount) {
      const hadPrev = lastUnlockedCount >= 0 && unlockedNow > lastUnlockedCount;
      const reachedMilestone = hadPrev ? MILESTONES[unlockedNow - 1] : null;
      renderMilestonesGrid();

      if (isLiveTick && reachedMilestone) {
        showToast({
          icon: "★",
          kicker: tr("toast_ms_kicker"),
          title: NC.features.getMilestoneLabel(reachedMilestone),
          desc: tr("toast_ms_desc", { val: formatNumber(reachedMilestone.target) }),
          gold: true
        });
        if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 56 });
        if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      }
    }
  }

  // ====================
  // PERSÖNLICHE ZIELE & ZEITREISE-ORAKEL
  // ====================
  function renderGoals() {
    const { count, meta } = NC.state;
    const goals = meta.customGoals;
    dom.goalsList.textContent = "";

    if (!goals.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("goals_empty");
      dom.goalsList.appendChild(empty);
      return;
    }

    for (const g of goals) {
      const target = BigInt(g.targetCountStr);
      const startRef = BigInt(g.createdCountStr || "0");
      const done = Boolean(g.completedAt) || count >= target;

      let pct = 100;
      if (!done) {
        const span = target > startRef ? (target - startRef) : target;
        const progress = count > startRef ? (count - startRef) : 0n;
        pct = span > 0n ? Math.max(0, Math.min(100, Number((progress * 10000n) / span) / 100)) : 0;
      }

      const card = document.createElement("div");
      card.className = "goal-card" + (done ? " done" : "");

      const top = document.createElement("div");
      top.className = "goal-top";

      const nameEl = document.createElement("div");
      nameEl.className = "goal-name";
      nameEl.textContent = (done ? "★ " : "⚑ ") + g.title;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "capsule-del";
      delBtn.title = tr("goal_delete_title");
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        NC.features.deleteGoal(g.id);
        renderGoals();
      });

      top.append(nameEl, delBtn);

      const metaRow = document.createElement("div");
      metaRow.className = "goal-meta";

      const leftSpan = document.createElement("span");
      const targetFormatted = formatNumber(target);
      const eta = NC.features.calcDateForTargetCount(target);
      const dateStr = g.targetTimestamp
        ? formatDateTime(g.targetTimestamp)
        : (eta.targetDateMs ? formatDateTime(eta.targetDateMs) : tr("goal_far_future"));
      leftSpan.append(
        document.createTextNode(tr("goal_target_prefix")),
        (() => { const s = document.createElement("strong"); s.textContent = `${targetFormatted} s`; return s; })(),
        document.createTextNode(` · ${dateStr}`)
      );

      const rightSpan = document.createElement("span");
      const rightStrong = document.createElement("strong");
      rightStrong.textContent = done
        ? tr("goal_done")
        : tr("goal_remaining", { dur: formatDurationCompact(target - count), pct: pct.toFixed(1) });
      rightSpan.appendChild(rightStrong);

      metaRow.append(leftSpan, rightSpan);

      const track = document.createElement("div");
      track.className = "progress-track";
      const fill = document.createElement("div");
      fill.className = "progress-fill";
      fill.style.width = pct + "%";
      track.appendChild(fill);

      card.append(top, metaRow, track);
      dom.goalsList.appendChild(card);
    }
  }

  function updateOracleResults() {
    const rawSec = dom.oracleSecInput.value.replace(/[.,\s_]/g, "").trim();
    if (!rawSec) {
      dom.oracleSecResult.textContent = tr("oracle_sec_prompt");
      dom.oracleSecAsGoal.disabled = true;
    } else if (!/^\d+$/.test(rawSec)) {
      dom.oracleSecResult.textContent = tr("oracle_sec_invalid");
      dom.oracleSecAsGoal.disabled = true;
    } else {
      const target = BigInt(rawSec);
      const res = NC.features.calcDateForTargetCount(target);
      dom.oracleSecResult.textContent = "";

      if (res.reached) {
        dom.oracleSecResult.append(
          document.createTextNode(tr("oracle_sec_passed_1")),
          (() => { const s = document.createElement("strong"); s.textContent = formatDurationCompact(res.diffSec); return s; })(),
          document.createTextNode(tr("oracle_sec_passed_2"))
        );
        dom.oracleSecAsGoal.disabled = true;
      } else {
        const dateLine = res.targetDateMs ? formatDateFull(res.targetDateMs) : tr("oracle_beyond_calendar");
        dom.oracleSecResult.append(
          document.createTextNode(tr("oracle_sec_reached_on")),
          (() => { const s = document.createElement("strong"); s.textContent = dateLine; return s; })(),
          document.createElement("br"),
          document.createTextNode(tr("oracle_sec_remaining")),
          (() => { const s = document.createElement("strong"); s.textContent = formatDurationCompact(res.diffSec); return s; })()
        );
        dom.oracleSecAsGoal.disabled = false;
      }
    }

    const rawDate = dom.oracleDateInput.value;
    if (!rawDate) {
      dom.oracleDateResult.textContent = tr("oracle_date_prompt");
      dom.oracleDateAsGoal.disabled = true;
    } else {
      const ts = new Date(rawDate).getTime();
      if (!Number.isFinite(ts)) {
        dom.oracleDateResult.textContent = tr("oracle_date_invalid");
        dom.oracleDateAsGoal.disabled = true;
      } else {
        const res = NC.features.calcCountForTargetDate(ts);
        dom.oracleDateResult.textContent = "";
        dom.oracleDateResult.append(
          document.createTextNode(res.isPast ? tr("oracle_date_past_prefix") : tr("oracle_date_future_prefix")),
          (() => { const s = document.createElement("strong"); s.textContent = `${formatNumber(res.estimatedCount)} s`; return s; })(),
          document.createElement("br"),
          document.createTextNode(res.isPast
            ? tr("oracle_date_is_past")
            : tr("oracle_date_in", { dur: formatDurationCompact(res.diffSec), words: numberToWords(res.estimatedCount) }))
        );
        dom.oracleDateAsGoal.disabled = res.isPast;
      }
    }
  }

  // ====================
  // ZEITKAPSEL / MOMENTAUFNAHMEN
  // ====================
  function renderSnapshots() {
    const { meta } = NC.state;
    dom.capsuleList.textContent = "";

    if (meta.snapshots.length === 0) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("capsule_empty");
      dom.capsuleList.appendChild(empty);
      return;
    }

    const now = Date.now();
    for (const snap of meta.snapshots) {
      const item = document.createElement("div");
      item.className = "capsule-item";

      const main = document.createElement("div");
      main.className = "capsule-main";

      const noteEl = document.createElement("div");
      noteEl.className = "capsule-note";
      noteEl.textContent = snap.note || tr("capsule_saved_moment");

      const subEl = document.createElement("div");
      subEl.className = "capsule-sub";

      const elapsedSince = BigInt(Math.max(0, Math.floor((now - snap.timestamp) / 1000)));
      const snapCountFormatted = formatNumber(BigInt(snap.countStr));

      subEl.append(
        document.createTextNode(`${formatDateTime(snap.timestamp)}${tr("capsule_then")}`),
        (() => { const s = document.createElement("strong"); s.textContent = `${snapCountFormatted} s`; return s; })(),
        document.createTextNode(tr("capsule_elapsed")),
        (() => {
          const s = document.createElement("strong");
          s.className = "snap-elapsed";
          s.dataset.ts = String(snap.timestamp);
          s.textContent = formatDurationCompact(elapsedSince);
          return s;
        })()
      );

      main.append(noteEl, subEl);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "capsule-del";
      delBtn.title = tr("capsule_del_title");
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        meta.snapshots = meta.snapshots.filter(x => x.id !== snap.id);
        NC.storage.save();
        renderSnapshots();
      });

      item.append(main, delBtn);
      dom.capsuleList.appendChild(item);
    }
  }

  function updateSnapshotElapsedTimes() {
    const nodes = dom.capsuleList.querySelectorAll(".snap-elapsed");
    if (!nodes.length) return;
    const now = Date.now();
    nodes.forEach(node => {
      const ts = Number(node.dataset.ts);
      if (Number.isFinite(ts)) {
        const diff = BigInt(Math.max(0, Math.floor((now - ts) / 1000)));
        node.textContent = formatDurationCompact(diff);
      }
    });
  }

  // ====================
  // CHRONIK: STATISTIK & HEATMAP
  // ====================
  function updateStatsUI() {
    const s = NC.state.meta.stats;
    dom.statVisits.textContent = formatNumber(s.visits);
    dom.statStreak.textContent = `${s.currentStreak} ${s.currentStreak === 1 ? tr("day_sg") : tr("day_pl")}`;
    dom.statBestStreak.textContent = `${s.bestStreak} ${s.bestStreak === 1 ? tr("day_sg") : tr("day_pl")}`;
    dom.statLongestSession.textContent = formatDurationCompact(BigInt(Math.max(s.longestSessionSec, NC.state.currentSessionSec)));
    dom.statLongestAbsence.textContent = s.longestAbsenceSec > 0
      ? formatDurationCompact(BigInt(s.longestAbsenceSec))
      : "–";
    dom.statLiveTime.textContent = formatDurationCompact(BigInt(s.totalLiveSeconds));
  }

  function renderHeatmap() {
    const activity = NC.state.meta.stats.activityDays;
    dom.heatmapGrid.textContent = "";

    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const todayKey = getLocalDateKey(today);

    const totalDays = 112;
    let activeDaysCount = 0;

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today.getTime() - i * 86400000);
      const key = getLocalDateKey(d);
      const visits = activity[key] || 0;
      if (visits > 0) activeDaysCount++;

      let lvl = "";
      if (visits >= 5) lvl = "lvl-3";
      else if (visits >= 2) lvl = "lvl-2";
      else if (visits >= 1) lvl = "lvl-1";

      const cell = document.createElement("div");
      cell.className = "hm-cell" + (lvl ? " " + lvl : "") + (key === todayKey ? " today" : "");
      cell.title = `${formatDateKey(key)}: ${visits} ${visits === 1 ? tr("visit_sg") : tr("visit_pl")}`;
      dom.heatmapGrid.appendChild(cell);
    }

    dom.heatmapInfo.textContent = tr("heatmap_info", {
      days: activeDaysCount,
      unit: activeDaysCount === 1 ? tr("day_sg") : tr("day_pl")
    });
  }

  // ====================
  // ABWESENHEITSBERICHT
  // ====================
  function showWelcomeBanner(awaySeconds, addedSeconds, prevCount, newCount, bgPatternsCount = 0) {
    if (awaySeconds < ABSENCE_THRESHOLD_SEC || addedSeconds <= 0n) return;

    dom.welcomeText.textContent = "";
    dom.welcomeText.append(
      document.createTextNode(tr("welcome_text_1")),
      (() => { const s = document.createElement("strong"); s.textContent = formatDurationCompact(BigInt(awaySeconds)); return s; })(),
      document.createTextNode(tr("welcome_text_2")),
      (() => { const s = document.createElement("strong"); s.textContent = `+${formatNumber(addedSeconds)} ${tr("welcome_sec_suffix")}`; return s; })(),
      document.createTextNode(tr("welcome_text_3"))
    );

    dom.welcomeMilestones.textContent = "";
    const crossed = MILESTONES.filter(m => m.target > prevCount && m.target <= newCount);
    for (const m of crossed) {
      const badge = document.createElement("span");
      badge.className = "welcome-badge";
      badge.textContent = tr("welcome_ms_badge", { label: NC.features.getMilestoneLabel(m) });
      dom.welcomeMilestones.appendChild(badge);
    }

    if (bgPatternsCount > 0) {
      const pBadge = document.createElement("span");
      pBadge.className = "welcome-badge";
      pBadge.textContent = tr("welcome_pattern_badge", { count: bgPatternsCount });
      dom.welcomeMilestones.appendChild(pBadge);
    }

    dom.welcomeBanner.classList.add("visible");
  }

  function hideWelcomeBanner() {
    dom.welcomeBanner.classList.remove("visible");
  }

  // ====================
  // SCHRIFTPASSUNG & ZEITAUFTEILUNG
  // ====================
  function fitCounter() {
    const text = dom.counter.textContent;
    const available = dom.counter.clientWidth;
    if (!available || !text.length) return;

    const estimatedWidth = text.length * 0.62;
    const maxPx = document.body.classList.contains("focus-mode") ? 104 : 76;
    const fontSize = Math.min(maxPx, Math.max(12, available / estimatedWidth));
    dom.counter.style.fontSize = fontSize + "px";
  }

  function updateTimeParts() {
    const count = NC.state.count;
    const years = count / 31536000n;
    const remAfterYears = count % 31536000n;
    const days = remAfterYears / 86400n;
    const hours = (remAfterYears % 86400n) / 3600n;
    const minutes = (remAfterYears % 3600n) / 60n;
    const seconds = remAfterYears % 60n;

    dom.yearsDisplay.textContent = formatNumber(years);
    dom.daysDisplay.textContent = days.toString();
    dom.hoursDisplay.textContent = hours.toString().padStart(2, "0");
    dom.minutesDisplay.textContent = minutes.toString().padStart(2, "0");
    dom.secondsDisplay.textContent = seconds.toString().padStart(2, "0");
  }

  // ====================
  // HAUPT-RENDERING
  // ====================
  function renderAll(isLiveTick = false) {
    const { count, startTimestamp, meta } = NC.state;
    const formatted = formatNumber(count);

    dom.counter.textContent = formatted;
    dom.words.textContent = numberToWords(count);
    dom.startDateDisplay.textContent = formatDateTime(startTimestamp);

    updateTimeParts();
    fitCounter();
    updateRankUI();
    updateMilestonesUI(isLiveTick);
    updateSnapshotElapsedTimes();
    updateStatsUI();

    if (NC.tools) NC.tools.onTick();
    if (NC.world) NC.world.onTick(isLiveTick);

    if (meta.customGoals.length > 0) {
      NC.features.checkGoalsCompletion(isLiveTick);
      if (NC.state.activeTabId === "goals") renderGoals();
    }

    if (NC.state.activeTabId === "goals" && (dom.oracleSecInput.value || dom.oracleDateInput.value)) {
      updateOracleResults();
    }

    const patternHit = updateRadar(isLiveTick);

    if (isLiveTick) {
      NC.features.checkRankUp(true);
      NC.features.evaluateAchievements();
    }

    if (meta.evolutionMode) {
      const evoTheme = getHighestUnlockedTheme();
      if (dom.rootEl.getAttribute("data-theme") !== evoTheme.id) {
        meta.theme = evoTheme.id;
        applyTheme(evoTheme.id);
      }
    }

    document.title = meta.tabTicker ? `${formatted}s · NEON CHRONOS` : "NEON CHRONOS";

    if (isLiveTick) {
      const isRoundHundred = count > 0n && count % 100n === 0n;
      NC.audio.playTickSound(meta.soundMode, patternHit || isRoundHundred, meta.volume);
    }
  }

  NC.dom = dom;
  NC.ui = {
    resetCaches,
    renderTabBar,
    activateTab,
    setModuleCategoryFilter,
    renderModuleManager,
    applyLanguageUI,
    detectDevice,
    applyFontScale,
    updateExtrasCollapseUI,
    updateConsentUI,
    showToast,
    updateFavicon,
    getHighestUnlockedTheme,
    applyTheme,
    renderThemeSwatches,
    renderAudioControls,
    updateRankUI,
    renderRanksGrid,
    updateCatchButtonUI,
    updateRadar,
    setPatternFilter,
    renderPatternLog,
    renderAchievements,
    getCurrentMilestoneWindow,
    renderMilestonesGrid,
    updateMilestonesUI,
    renderGoals,
    updateOracleResults,
    renderSnapshots,
    updateSnapshotElapsedTimes,
    updateStatsUI,
    renderHeatmap,
    showWelcomeBanner,
    hideWelcomeBanner,
    fitCounter,
    updateTimeParts,
    renderAll
  };
})(window.NeonChronos = window.NeonChronos || {});
