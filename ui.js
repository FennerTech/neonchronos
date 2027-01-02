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
    ANOMALY_RELICS,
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
    seasonPill: document.getElementById("season-pill"),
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
    headerWrappedOpen: document.getElementById("header-wrapped-open"),
    termOpen: document.getElementById("term-open"),
    shortcutsOpen: document.getElementById("shortcuts-open"),

    // Fokus-Leiste
    focusAudioBtn: document.getElementById("focus-audio-btn"),
    focusStarBtn: document.getElementById("focus-star-btn"),
    focusExitBtn: document.getElementById("focus-exit-btn"),

    // Theme- & Audio-Drawer
    themeDrawer: document.getElementById("theme-drawer"),
    themeSwatches: document.getElementById("theme-swatches"),
    evoToggle: document.getElementById("evo-toggle"),
    evoHint: document.getElementById("evo-hint"),
    autoThemeToggle: document.getElementById("auto-theme-toggle"),
    customPrimary: document.getElementById("custom-primary"),
    customAccent: document.getElementById("custom-accent"),

    audioDrawer: document.getElementById("audio-drawer"),
    audioProfiles: document.getElementById("audio-profiles"),
    volumeSlider: document.getElementById("volume-slider"),
    volumeVal: document.getElementById("volume-val"),
    droneToggle: document.getElementById("drone-toggle"),
    fxToggle: document.getElementById("fx-toggle"),
    bgDesktopToggle: document.getElementById("bg-desktop-toggle"),

    // Abwesenheit & Motto
    welcomeBanner: document.getElementById("welcome-banner"),
    welcomeText: document.getElementById("welcome-text"),
    welcomeMilestones: document.getElementById("welcome-milestones"),
    welcomeClose: document.getElementById("welcome-close"),
    mottoHeading: document.getElementById("motto-heading"),
    mottoEditBtn: document.getElementById("motto-edit-btn"),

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
    moduleStageBar: document.getElementById("module-stage-bar"),
    stageCounter: document.getElementById("stage-counter"),
    stageModuleTitle: document.getElementById("stage-module-title"),
    stageCloseBtn: document.getElementById("stage-close-btn"),
    moduleToolbar: document.getElementById("module-toolbar"),
    moduleToolbarName: document.getElementById("module-toolbar-name"),
    moduleHelpBtn: document.getElementById("module-help-btn"),
    moduleExpandBtn: document.getElementById("module-expand-btn"),
    dragDock: document.getElementById("drag-dock"),
    dragDockTitle: document.getElementById("drag-dock-title"),
    dragDockSlots: document.getElementById("drag-dock-slots"),
    activeSlotsGrid: document.getElementById("active-slots-grid"),
    modCatalogGrid: document.getElementById("mod-catalog-grid"),
    modProfilesBar: document.getElementById("mod-profiles-bar"),
    modCatBar: document.getElementById("mod-cat-bar"),
    modSearch: document.getElementById("mod-search"),
    modMatchCount: document.getElementById("mod-match-count"),
    saveProfileBtn: document.getElementById("save-profile-btn"),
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
    timeCatchesBtn: document.getElementById("time-catches-btn"),
    timeCatchesVal: document.getElementById("time-catches-val"),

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

    // Muster-Archiv, Ränge, Relikte, Saisons & Erfolge
    patternCount: document.getElementById("pattern-count"),
    patternGrid: document.getElementById("pattern-grid"),
    ranksGrid: document.getElementById("ranks-grid"),
    relicsCount: document.getElementById("relics-count"),
    relicsGrid: document.getElementById("relics-grid"),
    seasonsRow: document.getElementById("seasons-row"),
    achSummary: document.getElementById("ach-summary"),
    achievementsGrid: document.getElementById("achievements-grid"),

    // Zeitkapsel
    capsuleForm: document.getElementById("capsule-form"),
    capsuleInput: document.getElementById("capsule-note"),
    capsuleSealDate: document.getElementById("capsule-seal-date"),
    capsuleList: document.getElementById("capsule-list"),

    // Chronik, Heatmap, Monatssiegel & Analytik
    statVisits: document.getElementById("stat-visits"),
    statStreak: document.getElementById("stat-streak"),
    statBestStreak: document.getElementById("stat-best-streak"),
    statLongestSession: document.getElementById("stat-longest-session"),
    statLongestAbsence: document.getElementById("stat-longest-absence"),
    statLiveTime: document.getElementById("stat-live-time"),
    heatmapGrid: document.getElementById("heatmap-grid"),
    heatmapInfo: document.getElementById("heatmap-info"),
    sealsRow: document.getElementById("seals-row"),
    chartWeekdays: document.getElementById("chart-weekdays"),
    chartDaytime: document.getElementById("chart-daytime"),
    analyticsArchetype: document.getElementById("analytics-archetype"),
    wrappedOpen: document.getElementById("wrapped-open"),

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
    backupJsonDl: document.getElementById("backup-json-dl"),
    backupJsonUl: document.getElementById("backup-json-ul"),
    backupJsonFile: document.getElementById("backup-json-file"),
    backupTxtDl: document.getElementById("backup-txt-dl"),
    backupMsg: document.getElementById("backup-msg"),

    cardModal: document.getElementById("card-modal"),
    cardClose: document.getElementById("card-close"),
    cardCanvas: document.getElementById("chronos-card-canvas"),
    cardRefresh: document.getElementById("card-refresh"),
    cardDownload: document.getElementById("card-download"),

    wrappedModal: document.getElementById("wrapped-modal"),
    wrappedClose: document.getElementById("wrapped-close"),
    wrappedGrid: document.getElementById("wrapped-grid"),
    wrappedCanvas: document.getElementById("wrapped-canvas"),
    wrappedDl: document.getElementById("wrapped-dl"),

    shortcutsModal: document.getElementById("shortcuts-modal"),
    shortcutsClose: document.getElementById("shortcuts-close"),

    terminalModal: document.getElementById("terminal-modal"),
    termClose: document.getElementById("term-close"),

    // Version & Changelog + Anleitung (Handbuch)
    versionBtn: document.getElementById("version-btn"),
    changelogModal: document.getElementById("changelog-modal"),
    changelogClose: document.getElementById("changelog-close"),
    changelogList: document.getElementById("changelog-list"),
    guideOpen: document.getElementById("guide-open"),
    guideModal: document.getElementById("guide-modal"),
    guideClose: document.getElementById("guide-close"),
    guideTabIntroBtn: document.getElementById("guide-tab-intro-btn"),
    guideTabAzBtn: document.getElementById("guide-tab-az-btn"),
    guidePaneIntro: document.getElementById("guide-pane-intro"),
    guidePaneAz: document.getElementById("guide-pane-az"),
    guideSearch: document.getElementById("guide-search"),
    guideCatSelect: document.getElementById("guide-cat-select"),
    guideModSelect: document.getElementById("guide-mod-select"),
    guidePrevBtn: document.getElementById("guide-prev-btn"),
    guideNextBtn: document.getElementById("guide-next-btn"),
    guideCountInfo: document.getElementById("guide-count-info"),
    guideDetailCard: document.getElementById("guide-detail-card")
  };

  let cachedNextPattern = null;
  let pulseTimer = null;
  let lastUnlockedCount = -1;
  let lastRankId = null;
  let activePatternFilter = "all";
  let activeModCategory = "all";
  let activeModSearch = "";
  let draggedModuleId = null;
  let moduleStageActive = false;
  const guideState = { tab: "intro", cat: "all", search: "", selectedId: null, list: [] };

  // ====================
  // VERSIONS-BADGE (v1.05), CHANGELOG & 200-MODULE-HANDBUCH (A–Z)
  // ====================
  function renderVersionBadge() {
    if (dom.versionBtn) {
      dom.versionBtn.textContent = "v" + (NC.config.APP_VERSION || "1.05");
    }
  }

  function renderChangelogModal() {
    if (!dom.changelogList) return;
    const lang = NC.i18n ? NC.i18n.getLang() : "de";
    const entries = NC.config.CHANGELOG || [];
    dom.changelogList.textContent = "";

    entries.forEach((entry, idx) => {
      const box = document.createElement("div");
      box.className = "changelog-entry" + (idx === 0 ? " current" : "");

      const head = document.createElement("div");
      head.className = "changelog-entry-head";

      const verWrap = document.createElement("div");
      const ver = document.createElement("span");
      ver.className = "changelog-ver";
      ver.textContent = "v" + entry.version;
      verWrap.appendChild(ver);

      if (entry.badge) {
        const b = document.createElement("span");
        b.className = "changelog-badge";
        b.textContent = entry.badge[lang] || entry.badge.de || "";
        verWrap.appendChild(b);
      }

      const dateEl = document.createElement("span");
      dateEl.className = "changelog-date";
      dateEl.textContent = entry.date || "";
      head.append(verWrap, dateEl);

      const ul = document.createElement("ul");
      ul.className = "changelog-ul";
      const list = (entry.items && (entry.items[lang] || entry.items.de)) || [];
      for (const text of list) {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      }

      box.append(head, ul);
      dom.changelogList.appendChild(box);
    });
  }

  function openChangelogModal() {
    renderVersionBadge();
    renderChangelogModal();
    if (dom.changelogModal) dom.changelogModal.classList.add("open");
  }

  function closeChangelogModal() {
    if (dom.changelogModal) dom.changelogModal.classList.remove("open");
  }

  function getGuideExplanation(mod) {
    const lang = NC.i18n ? NC.i18n.getLang() : "de";
    const entry = NC.guideData && NC.guideData[mod.id];
    if (entry && (entry[lang] || entry.de)) return entry[lang] || entry.de;
    return tr(mod.descKey);
  }

  function renderGuideCategories() {
    if (!dom.guideCatSelect) return;
    const prev = guideState.cat;
    dom.guideCatSelect.textContent = "";

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = tr("guide_cat_all", { n: MODULES.length });
    dom.guideCatSelect.appendChild(allOpt);

    const presentCats = new Set(MODULES.map(m => m.cat));
    const catOrder = ["core", "calendars", "clocks", "tools", "time", "math", "space", "art", "audio", "play", "culture", "quest", "power"];
    for (const cat of catOrder) {
      if (!presentCats.has(cat)) continue;
      const count = MODULES.filter(m => m.cat === cat).length;
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = `${tr("mod_cat_" + cat)} (${count})`;
      dom.guideCatSelect.appendChild(opt);
    }
    dom.guideCatSelect.value = prev;
  }

  function renderGuideAZ() {
    if (!dom.guideModSelect || !dom.guideDetailCard) return;
    const loc = NC.i18n ? NC.i18n.getLocale() : "de-DE";
    const q = guideState.search.trim().toLowerCase();

    const sorted = MODULES.map(m => ({
      mod: m,
      name: tr(m.nameKey),
      desc: getGuideExplanation(m)
    }))
      .filter(x => {
        if (guideState.cat !== "all" && x.mod.cat !== guideState.cat) return false;
        if (q) {
          const hay = `${x.name} ${x.desc} ${x.mod.id}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name, loc, { sensitivity: "base" }));

    guideState.list = sorted;
    dom.guideModSelect.textContent = "";

    if (!sorted.length) {
      if (dom.guideCountInfo) dom.guideCountInfo.textContent = tr("guide_count_info", { shown: 0, total: MODULES.length });
      if (dom.guidePrevBtn) dom.guidePrevBtn.disabled = true;
      if (dom.guideNextBtn) dom.guideNextBtn.disabled = true;
      dom.guideDetailCard.textContent = "";
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("mod_no_match");
      dom.guideDetailCard.appendChild(empty);
      return;
    }

    // Aktuelle Auswahl beibehalten oder ersten Treffer wählen
    let activeIdx = sorted.findIndex(x => x.mod.id === guideState.selectedId);
    if (activeIdx === -1) {
      activeIdx = 0;
      guideState.selectedId = sorted[0].mod.id;
    }

    for (const item of sorted) {
      const opt = document.createElement("option");
      opt.value = item.mod.id;
      opt.textContent = `${item.mod.icon} ${item.name}`;
      dom.guideModSelect.appendChild(opt);
    }
    dom.guideModSelect.value = guideState.selectedId;

    if (dom.guidePrevBtn) dom.guidePrevBtn.disabled = sorted.length <= 1;
    if (dom.guideNextBtn) dom.guideNextBtn.disabled = sorted.length <= 1;
    if (dom.guideCountInfo) {
      dom.guideCountInfo.textContent = tr("guide_position_info", { idx: activeIdx + 1, shown: sorted.length });
    }

    const current = sorted[activeIdx];
    dom.guideDetailCard.textContent = "";

    const head = document.createElement("div");
    head.className = "guide-detail-head";

    const title = document.createElement("div");
    title.className = "guide-detail-title";
    title.textContent = `${current.mod.icon} ${current.name}`;

    const catBadge = document.createElement("span");
    catBadge.className = "guide-mod-cat";
    catBadge.textContent = tr("mod_cat_" + current.mod.cat);

    head.append(title, catBadge);

    const body = document.createElement("p");
    body.className = "guide-detail-body";
    body.textContent = current.desc;

    const actions = document.createElement("div");
    actions.className = "guide-detail-actions";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "capsule-btn";
    openBtn.textContent = tr("guide_open_btn");
    openBtn.addEventListener("click", () => {
      closeGuideModal();
      if (!NC.state.meta.extrasOpen) {
        NC.state.meta.extrasOpen = true;
        updateExtrasCollapseUI();
        NC.storage.save();
      }
      activateTab(current.mod.id);
    });

    const stageBtn = document.createElement("button");
    stageBtn.type = "button";
    stageBtn.className = "capsule-btn secondary";
    stageBtn.textContent = tr("guide_open_stage_btn");
    stageBtn.addEventListener("click", () => {
      closeGuideModal();
      activateTab(current.mod.id);
      setModuleStageMode(true);
    });

    actions.append(openBtn, stageBtn);
    dom.guideDetailCard.append(head, body, actions);
  }

  function selectGuideModule(modId) {
    guideState.selectedId = modId || null;
    renderGuideAZ();
  }

  function stepGuideModule(delta) {
    const list = guideState.list || [];
    if (list.length <= 1) return;
    const idx = Math.max(0, list.findIndex(x => x.mod.id === guideState.selectedId));
    const nextIdx = (idx + delta + list.length) % list.length;
    guideState.selectedId = list[nextIdx].mod.id;
    renderGuideAZ();
  }

  function openGuideForModule(modId) {
    guideState.cat = "all";
    guideState.search = "";
    if (dom.guideSearch) dom.guideSearch.value = "";
    guideState.selectedId = modId || null;
    openGuideModal("az");
  }

  function setGuideTab(tabName) {
    guideState.tab = tabName === "az" ? "az" : "intro";
    if (dom.guideTabIntroBtn) dom.guideTabIntroBtn.classList.toggle("active", guideState.tab === "intro");
    if (dom.guideTabAzBtn) dom.guideTabAzBtn.classList.toggle("active", guideState.tab === "az");
    if (dom.guidePaneIntro) dom.guidePaneIntro.classList.toggle("active", guideState.tab === "intro");
    if (dom.guidePaneAz) dom.guidePaneAz.classList.toggle("active", guideState.tab === "az");
    if (guideState.tab === "az") {
      renderGuideCategories();
      renderGuideAZ();
    }
  }

  function setGuideCategory(cat) {
    guideState.cat = cat || "all";
    renderGuideAZ();
  }

  function setGuideSearch(q) {
    guideState.search = String(q || "");
    renderGuideAZ();
  }

  function openGuideModal(initialTab) {
    renderGuideCategories();
    setGuideTab(initialTab || guideState.tab || "intro");
    if (dom.guideModal) dom.guideModal.classList.add("open");
  }

  function closeGuideModal() {
    if (dom.guideModal) dom.guideModal.classList.remove("open");
  }

  function resetCaches() {
    cachedNextPattern = null;
    lastUnlockedCount = -1;
    lastRankId = null;
  }

  // ====================
  // DRAG & DROP HELFER + MODUL-VOLLBILD (SEITENGRÖSSE)
  // ====================
  function clearDragHighlights() {
    document.querySelectorAll(".drag-over").forEach(el => el.classList.remove("drag-over"));
    document.querySelectorAll(".dragging").forEach(el => el.classList.remove("dragging"));
  }

  function hideDragDock() {
    if (!dom.dragDock) return;
    dom.dragDock.classList.remove("visible");
    dom.dragDock.setAttribute("aria-hidden", "true");
  }

  function showDragDockFor(modId) {
    if (!dom.dragDock || !dom.dragDockSlots) return;
    // Nur einblenden, wenn die reguläre 5-Slot-Leiste oben nicht (vollständig) im Blickfeld ist
    if (dom.activeSlotsGrid && typeof dom.activeSlotsGrid.getBoundingClientRect === "function") {
      const rect = dom.activeSlotsGrid.getBoundingClientRect();
      if (rect.top >= 12 && rect.bottom <= (window.innerHeight || 900)) return;
    }

    const pinned = NC.state.meta.pinnedTabs;
    const maxSlots = NC.config.MAX_PINNED_TABS || 5;
    if (dom.dragDockTitle) {
      dom.dragDockTitle.textContent = tr("mod_dock_title", { name: NC.features.getModuleName(modId) });
    }

    dom.dragDockSlots.textContent = "";
    for (let idx = 0; idx < maxSlots; idx++) {
      const slotModId = pinned[idx];
      const slotDef = slotModId ? NC.features.getModuleDef(slotModId) : null;
      const box = document.createElement("div");
      box.className = "dock-slot" + (idx === 0 ? " fav" : "");

      const badge = document.createElement("div");
      badge.className = "dock-slot-badge";
      badge.textContent = idx === 0 ? tr("mod_slot_fav") : tr("mod_slot_num", { num: idx + 1 });

      const name = document.createElement("div");
      name.className = "dock-slot-name";
      name.textContent = slotDef ? `${slotDef.icon} ${tr(slotDef.nameKey)}` : tr("mod_dnd_empty");

      box.append(badge, name);
      bindSlotDropTarget(box, idx);
      dom.dragDockSlots.appendChild(box);
    }

    dom.dragDock.classList.add("visible");
    dom.dragDock.setAttribute("aria-hidden", "false");
  }

  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("blur", hideDragDock);
    window.addEventListener("scroll", () => {
      if (!draggedModuleId || !dom.dragDock) return;
      const rect = dom.activeSlotsGrid && dom.activeSlotsGrid.getBoundingClientRect ? dom.activeSlotsGrid.getBoundingClientRect() : null;
      if (rect && rect.top >= 12) hideDragDock();
      else if (!dom.dragDock.classList.contains("visible")) showDragDockFor(draggedModuleId);
    }, { passive: true });
  }

  function bindDragSource(el, modId, allowFloatingDock = false) {
    el.draggable = true;
    el.addEventListener("dragstart", (e) => {
      draggedModuleId = modId;
      el.classList.add("dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", modId); } catch {}
      }
      if (allowFloatingDock) {
        requestAnimationFrame(() => {
          if (draggedModuleId === modId) showDragDockFor(modId);
        });
      }
    });
    el.addEventListener("dragend", () => {
      draggedModuleId = null;
      hideDragDock();
      clearDragHighlights();
    });
  }

  function bindSlotDropTarget(el, slotIdx) {
    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      el.classList.add("drag-over");
    });
    el.addEventListener("dragenter", (e) => {
      e.preventDefault();
      el.classList.add("drag-over");
    });
    el.addEventListener("dragleave", (e) => {
      if (!el.contains(e.relatedTarget)) {
        el.classList.remove("drag-over");
      }
    });
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      el.classList.remove("drag-over");
      let droppedId = draggedModuleId;
      if (!droppedId && e.dataTransfer) {
        try { droppedId = e.dataTransfer.getData("text/plain"); } catch {}
      }
      draggedModuleId = null;
      hideDragDock();
      clearDragHighlights();
      if (droppedId && NC.features.placeModuleAtSlot(droppedId, slotIdx)) {
        renderTabBar();
        renderModuleManager();
      }
    });
  }

  function updateModuleToolbarUI() {
    const active = NC.state.activeTabId;
    const isRealModule = Boolean(active && active !== "modules");
    const def = isRealModule ? NC.features.getModuleDef(active) : null;
    const label = def ? `${def.icon} ${tr(def.nameKey)}` : "";

    if (dom.moduleToolbar) {
      dom.moduleToolbar.classList.toggle("visible", isRealModule);
    }
    if (dom.moduleToolbarName) {
      dom.moduleToolbarName.textContent = label;
    }
    if (dom.stageModuleTitle) {
      dom.stageModuleTitle.textContent = label;
    }
    if (dom.moduleExpandBtn) {
      dom.moduleExpandBtn.title = tr("mod_stage_btn_title");
    }
    if (dom.moduleHelpBtn) {
      dom.moduleHelpBtn.title = tr("mod_help_btn_title");
    }
  }

  function setModuleStageMode(on) {
    const want = Boolean(on);
    if (want) {
      if (!NC.state.activeTabId || NC.state.activeTabId === "modules") {
        const fallback = NC.state.meta.pinnedTabs[0];
        if (!fallback) return;
        activateTab(fallback);
      }
      if (!NC.state.meta.extrasOpen) {
        NC.state.meta.extrasOpen = true;
        updateExtrasCollapseUI();
      }
    }
    moduleStageActive = want;
    document.body.classList.toggle("module-stage-mode", moduleStageActive);
    if (dom.moduleStageBar) {
      dom.moduleStageBar.setAttribute("aria-hidden", String(!moduleStageActive));
    }
    if (dom.stageCounter) {
      dom.stageCounter.textContent = formatNumber(NC.state.count);
    }
    updateModuleToolbarUI();
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
  }

  function isModuleStageActive() {
    return moduleStageActive;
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
      bindSlotDropTarget(btn, idx);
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

    if (NC.ext) NC.ext.ensurePane(tabId);

    document.querySelectorAll(".tab-pane").forEach(pane => {
      pane.classList.toggle("active", pane.id === "tab-" + tabId);
    });

    const isPreview = tabId !== "modules" && !pinned.includes(tabId);
    dom.previewNotice.classList.toggle("visible", isPreview);

    if (tabId === "modules" && moduleStageActive) {
      setModuleStageMode(false);
    }
    updateModuleToolbarUI();

    renderTabBar();

    // Spezifisches Modul bei Bedarf frisch rendern
    if (tabId === "modules") renderModuleManager();
    else if (tabId === "chronicle") { updateStatsUI(); renderHeatmap(); renderMonthlySeals(); renderAnalytics(); }
    else if (tabId === "goals") { renderGoals(); updateOracleResults(); }
    else if (tabId === "archive") { renderPatternLog(); renderRanksGrid(); renderRelics(); updateSeasonAtmosphere(); renderAchievements(); }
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
    else if (tabId === "shop" && NC.plus) NC.plus.renderShop();
    else if (tabId === "timeline" && NC.plus) NC.plus.renderTimeline();
    else if (tabId === "lifesec" && NC.plus) NC.plus.updateLifeSeconds();
    else if (tabId === "countdowns" && NC.plus) NC.plus.renderEventCountdowns();
    else if (tabId === "interval" && NC.plus) NC.plus.renderInterval();
    else if (tabId === "workday" && NC.plus) NC.plus.updateWorkday();
    else if (tabId === "moon" && NC.plus) NC.plus.renderMoonPhase();
    else if (tabId === "datecalc" && NC.plus) NC.plus.updateDateCalc();
    else if (tabId === "breathe" && NC.plus) NC.plus.renderBreatheUI();
    else if (tabId === "reflex" && NC.games) NC.games.renderReflexUI();
    else if (tabId === "rhythm" && NC.games) NC.games.renderRhythmUI();
    else if (tabId === "quiz" && NC.games) NC.games.renderQuiz();
    else if (tabId === "puzzle" && NC.games) NC.games.renderPuzzle();
    else if (tabId === "planets" && NC.cosmic) NC.cosmic.updatePlanets();
    else if (tabId === "melody" && NC.cosmic) NC.cosmic.renderMelodyUI();
    else if (tabId === "history" && NC.cosmic) NC.cosmic.updateHistoryModule();
    else if (tabId === "fingerprint" && NC.cosmic) NC.cosmic.renderFingerprint();
    else if (tabId === "orbit" && NC.cosmic) NC.cosmic.renderOrbitGrid();

    if (NC.ext) NC.ext.onActivate(tabId);
    if (NC.rpg) NC.rpg.recordModuleVisit(tabId);
    if (NC.world) NC.world.syncVisualizerLoop();
    if (NC.games) NC.games.syncSniperLoop();
    if (NC.cosmic) {
      NC.cosmic.syncOrganismLoop();
      NC.cosmic.syncOrbitLoop();
      if (tabId !== "timeline") NC.cosmic.stopTimelineCinema();
    }
  }

  function setModuleCategoryFilter(cat) {
    activeModCategory = cat;
    renderModuleManager();
  }

  function setModuleSearchQuery(q) {
    activeModSearch = String(q || "").trim().toLowerCase();
    renderModuleManager();
  }

  function applyTabProfile(tabs) {
    const valid = new Set(MODULES.map(m => m.id));
    const next = (tabs || []).filter(id => valid.has(id)).slice(0, 5);
    if (!next.length) return;
    NC.state.meta.pinnedTabs = next;
    NC.storage.save();
    renderTabBar();
    renderModuleManager();
  }

  function renderModuleProfilesBar() {
    if (!dom.modProfilesBar) return;
    dom.modProfilesBar.textContent = "";

    const lbl = document.createElement("span");
    lbl.className = "mod-profiles-lbl";
    lbl.textContent = tr("mod_profiles_lbl");
    dom.modProfilesBar.appendChild(lbl);

    const presets = [
      { key: "mod_profile_preset_default", tabs: ["yearcount", "numlab", "timebars", "milestones", "chronicle"] },
      { key: "mod_profile_preset_focus",   tabs: ["pomodoro", "workday", "countdowns", "stopwatch", "datecalc"] },
      { key: "mod_profile_preset_games",   tabs: ["sniper", "reflex", "rhythm", "quiz", "puzzle"] },
      { key: "mod_profile_preset_cosmos",    tabs: ["organism", "planets", "orbit", "fingerprint", "moon"] },
      { key: "mod_profile_preset_calendars", tabs: ["cal_french_rev", "cal_mars_darian", "cal_roman_auc", "cal_13month", "cal_fibonacci_clock"] },
      { key: "mod_profile_preset_power",     tabs: ["mod_profiles", "future_sandbox", "custom_alarms", "ics_export", "diagnostics"] }
    ];

    for (const p of presets) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.textContent = tr(p.key);
      btn.addEventListener("click", () => applyTabProfile(p.tabs));
      dom.modProfilesBar.appendChild(btn);
    }

    const userProfiles = NC.state.meta.tabProfiles || [];
    for (const up of userProfiles) {
      const wrap = document.createElement("span");
      wrap.style.display = "inline-flex";
      wrap.style.alignItems = "center";
      wrap.style.gap = "2px";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip active";
      btn.textContent = `★ ${up.name}`;
      btn.addEventListener("click", () => applyTabProfile(up.tabs));

      const del = document.createElement("button");
      del.type = "button";
      del.className = "wc-del";
      del.textContent = "×";
      del.addEventListener("click", () => {
        NC.state.meta.tabProfiles = userProfiles.filter(x => x.id !== up.id);
        NC.storage.save();
        renderModuleProfilesBar();
      });

      wrap.append(btn, del);
      dom.modProfilesBar.appendChild(wrap);
    }
  }

  function renderModuleCategoryBar() {
    if (!dom.modCatBar) return;
    dom.modCatBar.textContent = "";

    const presentCats = new Set(MODULES.map(m => m.cat));
    const catOrder = ["all", "core", "calendars", "clocks", "tools", "time", "math", "space", "art", "audio", "play", "culture", "quest", "power"];

    for (const cat of catOrder) {
      if (cat !== "all" && !presentCats.has(cat)) continue;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "filter-chip" + (activeModCategory === cat ? " active" : "");
      const count = cat === "all" ? MODULES.length : MODULES.filter(m => m.cat === cat).length;
      chip.textContent = `${tr("mod_cat_" + cat)} (${count})`;
      chip.addEventListener("click", () => setModuleCategoryFilter(cat));
      dom.modCatBar.appendChild(chip);
    }
  }

  function renderModuleManager() {
    const pinned = NC.state.meta.pinnedTabs;
    renderModuleProfilesBar();
    renderModuleCategoryBar();

    // 1. Oben: Die 5 aktiven Slots (mit Drag & Drop zum Umsortieren & Befüllen)
    dom.activeSlotsGrid.textContent = "";
    const maxSlots = NC.config.MAX_PINNED_TABS || 5;
    for (let idx = 0; idx < maxSlots; idx++) {
      const id = pinned[idx];
      if (!id) {
        const emptyCard = document.createElement("div");
        emptyCard.className = "slot-card empty-slot";
        const badge = document.createElement("div");
        badge.className = "slot-badge";
        badge.textContent = tr("mod_slot_num", { num: idx + 1 });
        const emptyLbl = document.createElement("div");
        emptyLbl.className = "slot-empty-label";
        emptyLbl.textContent = tr("mod_dnd_empty");
        emptyCard.append(badge, emptyLbl);
        bindSlotDropTarget(emptyCard, idx);
        dom.activeSlotsGrid.appendChild(emptyCard);
        continue;
      }

      const def = NC.features.getModuleDef(id);
      if (!def) continue;

      const card = document.createElement("div");
      card.className = "slot-card" + (idx === 0 ? " fav" : "");
      card.title = tr("mod_dnd_hint");
      bindDragSource(card, id);
      bindSlotDropTarget(card, idx);

      const top = document.createElement("div");
      const badge = document.createElement("div");
      badge.className = "slot-badge";
      badge.textContent = idx === 0 ? tr("mod_slot_fav") : tr("mod_slot_num", { num: idx + 1 });

      const name = document.createElement("div");
      name.className = "slot-name";
      const grip = document.createElement("span");
      grip.className = "drag-grip";
      grip.setAttribute("aria-hidden", "true");
      grip.textContent = "⋮⋮";
      name.append(grip, document.createTextNode(`${def.icon} ${tr(def.nameKey)}`));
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
    }

    // 2. Unten: Alle verfügbaren Module im Katalog (gefiltert nach Kategorie & Suche)
    dom.modCatalogGrid.textContent = "";
    const filtered = MODULES.filter(m => {
      if (activeModCategory !== "all" && m.cat !== activeModCategory) return false;
      if (activeModSearch) {
        const hay = `${tr(m.nameKey)} ${tr(m.descKey)} ${m.id} ${m.icon}`.toLowerCase();
        if (!hay.includes(activeModSearch)) return false;
      }
      return true;
    });

    if (dom.modMatchCount) {
      dom.modMatchCount.textContent = tr("mod_match_info", { shown: filtered.length, total: MODULES.length });
    }

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = tr("mod_no_match");
      dom.modCatalogGrid.appendChild(empty);
      return;
    }

    for (const mod of filtered) {
      const slotIdx = pinned.indexOf(mod.id);
      const isPinned = slotIdx !== -1;
      const isFav = slotIdx === 0;

      const card = document.createElement("div");
      card.className = "mod-card" + (isPinned ? " pinned" : "") + (isFav ? " fav" : "");
      card.title = tr("mod_dnd_hint");
      bindDragSource(card, mod.id, true);

      const head = document.createElement("div");
      head.className = "mod-card-head";

      const title = document.createElement("div");
      title.className = "mod-card-title";
      const grip = document.createElement("span");
      grip.className = "drag-grip";
      grip.setAttribute("aria-hidden", "true");
      grip.textContent = "⋮⋮";
      title.append(grip, document.createTextNode(`${mod.icon} ${tr(mod.nameKey)}`));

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

      const stageBtn = document.createElement("button");
      stageBtn.type = "button";
      stageBtn.className = "slot-mini-btn stage-expand-btn";
      stageBtn.textContent = "⛶";
      stageBtn.title = tr("mod_stage_btn_title");
      stageBtn.addEventListener("click", () => {
        activateTab(mod.id);
        setModuleStageMode(true);
      });
      actions.appendChild(stageBtn);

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

  function updateMottoUI() {
    if (!dom.mottoHeading) return;
    const custom = (NC.state.meta.customMotto || "").trim();
    dom.mottoHeading.textContent = custom || tr("intro_heading");
  }

  // ====================
  // SPRACHE & STATISCHE TEXTE
  // ====================
  function applyGamingModeUI() {
    const isGaming = NC.state.meta.gamingMode !== false;
    document.body.classList.toggle("classic-mode", !isGaming);
    const modeBtn = document.getElementById("mode-toggle");
    const modeLbl = document.getElementById("mode-label");
    if (modeBtn) modeBtn.classList.toggle("active", !isGaming);
    if (modeLbl) modeLbl.textContent = isGaming ? tr("btn_mode_classic") : tr("btn_mode_gaming");
    if (!isGaming) {
      const orb = document.getElementById("anomaly-orb");
      if (orb) orb.classList.remove("visible");
      if (NC.rpgVault && NC.rpgVault.removeActiveComet) NC.rpgVault.removeActiveComet();
      if (NC.mascots && NC.mascots.removeActiveMascot) NC.mascots.removeActiveMascot();
      if (NC.rpgHub && NC.rpgHub.closeHub) NC.rpgHub.closeHub();
      closeStarShop();
    }
  }

  function applyLanguageUI() {
    if (NC.i18n) NC.i18n.applyToDOM(document);
    const lang = NC.i18n ? NC.i18n.getLang() : "de";
    const langBtnText = lang === "de" ? "🌐 EN" : "🌐 DE";
    dom.langLabel.textContent = langBtnText;
    const mobileLangLbl = document.getElementById("mobile-lang-label");
    if (mobileLangLbl) mobileLangLbl.textContent = langBtnText;
    applyGamingModeUI();
    applyDigitStyle();
    renderAudioControls();
    updateTimeCatchesUI(false);
    updateWalletUI();
    updateModuleToolbarUI();
    renderVersionBadge();
    if (dom.welcomeBanner && dom.welcomeBanner.classList.contains("visible") && lastWelcomeArgs) {
      showWelcomeBanner(...lastWelcomeArgs);
    }
    if (dom.changelogModal && dom.changelogModal.classList.contains("open")) renderChangelogModal();
    if (dom.guideModal && dom.guideModal.classList.contains("open")) {
      renderGuideCategories();
      if (guideState.tab === "az") renderGuideAZ();
    }
    const rpgModalEl = document.getElementById("rpg-modal");
    if (rpgModalEl && rpgModalEl.classList.contains("open") && NC.rpgHub) {
      NC.rpgHub.renderHub();
    }
    const shopModalEl = document.getElementById("shop-modal");
    if (shopModalEl && shopModalEl.classList.contains("open") && NC.plus) {
      NC.plus.renderShop();
    }

    updateMottoUI();
    updateConsentUI();
    updateExtrasCollapseUI();
    renderTabBar();
    renderModuleManager();
    renderThemeSwatches();
    applyDigitStyle();
    applyAura();
    renderAudioControls();
    renderMilestonesGrid();
    renderGoals();
    updateOracleResults();
    renderPatternLog();
    renderRanksGrid();
    renderRelics();
    updateSeasonAtmosphere();
    renderAchievements();
    renderSnapshots();
    renderHeatmap();
    renderMonthlySeals();
    renderAnalytics();
    if (NC.tools) NC.tools.renderAll();
    if (NC.world) NC.world.renderAll();
    if (NC.games) NC.games.renderAll();
    if (NC.plus) NC.plus.renderAll();
    if (NC.cosmic) NC.cosmic.renderAll();
    if (NC.ext) NC.ext.onLanguageChange();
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
    if (NC.games) NC.games.syncSniperLoop();
    if (NC.cosmic) {
      NC.cosmic.syncOrganismLoop();
      NC.cosmic.syncOrbitLoop();
    }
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

  function hexToRgbTuple(hex) {
    const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || "");
    if (!m) return "99, 255, 174";
    return `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`;
  }

  function getAutoThemeForHour(hour) {
    if (hour >= 6 && hour < 11) return "gold";
    if (hour >= 11 && hour < 18) return "cyan";
    if (hour >= 18 && hour < 22) return "violet";
    return "green";
  }

  function getHighestUnlockedTheme() {
    const count = NC.state.count;
    let best = THEMES[0];
    for (const t of THEMES) {
      if (!t.shopItem && !t.isCustom && count >= t.unlockSec) best = t;
    }
    return best;
  }

  function applyTheme(themeId) {
    const theme = THEMES.find(t => t.id === themeId) || THEMES[0];
    dom.rootEl.setAttribute("data-theme", theme.id);

    const customVars = ["--green", "--cyan", "--green-rgb", "--cyan-rgb", "--title-grad-1", "--title-grad-2", "--title-grad-3"];
    if (theme.isCustom) {
      const cc = NC.state.meta.customColors || { green: "#63ffae", cyan: "#45e8d0" };
      dom.rootEl.style.setProperty("--green", cc.green);
      dom.rootEl.style.setProperty("--cyan", cc.cyan);
      dom.rootEl.style.setProperty("--green-rgb", hexToRgbTuple(cc.green));
      dom.rootEl.style.setProperty("--cyan-rgb", hexToRgbTuple(cc.cyan));
      dom.rootEl.style.setProperty("--title-grad-1", "#f4fff8");
      dom.rootEl.style.setProperty("--title-grad-2", cc.green);
      dom.rootEl.style.setProperty("--title-grad-3", cc.cyan);
      dom.metaThemeColor.setAttribute("content", "#050b0a");
      updateFavicon(cc.green, "#050b0a");
    } else {
      customVars.forEach(v => dom.rootEl.style.removeProperty(v));
      dom.metaThemeColor.setAttribute("content", theme.bg);
      updateFavicon(theme.color, theme.bg);
    }
    renderThemeSwatches();
  }

  function openStarShop() {
    if (NC.state && NC.state.meta && NC.state.meta.gamingMode === false) return;
    if (dom.themeDrawer) dom.themeDrawer.classList.remove("open");
    if (dom.themeToggle) dom.themeToggle.classList.remove("active");
    if (dom.audioDrawer) dom.audioDrawer.classList.remove("open");
    if (NC.rpg && NC.rpg.recordModuleVisit) NC.rpg.recordModuleVisit("shop");
    if (NC.plus && NC.plus.renderShop) NC.plus.renderShop();
    const modal = document.getElementById("shop-modal");
    if (modal) {
      modal.classList.add("open");
      const box = modal.querySelector(".shop-modal-box");
      if (box) box.scrollTop = 0;
      return;
    }
    if (!NC.state.meta.extrasOpen) {
      NC.state.meta.extrasOpen = true;
      updateExtrasCollapseUI();
      NC.storage.save();
    }
    activateTab("shop");
  }

  function closeStarShop() {
    const modal = document.getElementById("shop-modal");
    if (modal) modal.classList.remove("open");
  }

  function applyDigitStyle() {
    const style = NC.state.meta.digitStyle || "mono";
    dom.counter.classList.remove("digit-led", "digit-flip", "digit-crt", "digit-nixie", "digit-outline", "digit-luxury");
    dom.counterBox.classList.remove("crt-mode");
    if (style !== "mono") dom.counter.classList.add("digit-" + style);
    if (style === "crt") dom.counterBox.classList.add("crt-mode");

    const owned = NC.state.meta.shopOwned || {};
    document.querySelectorAll(".digit-style-btn").forEach(btn => {
      const d = btn.dataset.digit;
      const locked = d !== "mono" && !owned["digit_" + d];
      const baseLbl = tr("digit_" + d);
      btn.disabled = false;
      btn.classList.toggle("shop-locked", locked);
      btn.classList.toggle("active", !locked && style === d);
      btn.textContent = locked ? `🔒 ${baseLbl} (Shop)` : baseLbl;
      btn.title = locked ? tr("shop_locked_jump_tip") : "";
    });
    requestAnimationFrame(() => fitCounter());
  }

  function applyShopVisuals() {
    const owned = NC.state.meta.shopOwned || {};
    const sp = NC.state.meta.shopPrefs || {};

    // Ziffern-Farbverläufe
    if (dom.counter) {
      dom.counter.classList.remove("grad-sunset", "grad-prism", "grad-aurora");
      if (sp.gradient && sp.gradient !== "none" && owned["grad_" + sp.gradient]) {
        dom.counter.classList.add("grad-" + sp.gradient);
      }
    }
    // Animierte Zähler-Rahmen
    if (dom.counterBox) {
      dom.counterBox.classList.remove("frame-hud", "frame-pulse", "frame-gold", "frame-prism");
      if (sp.frame && sp.frame !== "none" && owned["frame_" + sp.frame]) {
        dom.counterBox.classList.add("frame-" + sp.frame);
      }
    }
    // Zeitkachel-Designs
    const tGrid = document.getElementById("time-grid");
    if (tGrid) {
      tGrid.classList.remove("tiles-glass", "tiles-capsule", "tiles-holo");
      if (sp.tileStyle && sp.tileStyle !== "default" && owned["tiles_" + sp.tileStyle]) {
        tGrid.classList.add("tiles-" + sp.tileStyle);
      }
    }
    // Titel- & Motto-Veredelung + Prestige-Krone
    document.body.classList.remove("title-gold", "title-neon", "prestige-crown");
    if (sp.titleStyle && sp.titleStyle !== "default" && owned["title_" + sp.titleStyle]) {
      document.body.classList.add("title-" + sp.titleStyle);
    }
    if (sp.prestigeCrown && owned.prestige_crown) {
      document.body.classList.add("prestige-crown");
    }
    // Prestige: Ewiger Chronos-Rahmen
    if (dom.container) {
      dom.container.classList.toggle("prestige-eternal", Boolean(sp.prestigeEternal && owned.prestige_eternal));
    }
  }

  function applyAura() {
    const on = Boolean(NC.state.meta.auraEnabled && NC.state.meta.shopOwned && NC.state.meta.shopOwned.aura_glow);
    dom.container.classList.toggle("shop-aura", on);
    applyShopVisuals();
  }

  function renderThemeSwatches() {
    const { count, meta } = NC.state;
    const owned = meta.shopOwned || {};
    dom.themeSwatches.textContent = "";
    const activeId = dom.rootEl.getAttribute("data-theme") || "green";

    for (const t of THEMES) {
      const shopLocked = Boolean(t.shopItem && !owned[t.shopItem]);
      const evoLocked = Boolean(!t.shopItem && !t.isCustom && meta.evolutionMode && count < t.unlockSec);
      const locked = shopLocked || evoLocked;
      const tName = tr("theme_" + t.id);
      const tReq = tr("theme_unlock_" + t.id);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (activeId === t.id ? " active" : "") + (shopLocked ? " shop-locked" : "");
      btn.disabled = evoLocked;

      const dotColor = t.isCustom ? (meta.customColors ? meta.customColors.green : t.color) : t.color;
      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.background = dotColor;
      dot.style.boxShadow = `0 0 8px ${dotColor}`;

      const label = document.createElement("span");
      label.textContent = shopLocked ? `🔒 ${tName} (${tReq})` : (evoLocked ? `${tName} (${tReq})` : tName);
      if (shopLocked) btn.title = tr("shop_locked_jump_tip");

      btn.append(dot, label);
      btn.addEventListener("click", () => {
        if (shopLocked) {
          openStarShop();
          return;
        }
        if (evoLocked) return;
        meta.autoTheme = false;
        meta.theme = t.id;
        applyTheme(t.id);
        NC.storage.save();
      });
      dom.themeSwatches.appendChild(btn);
    }

    dom.evoToggle.textContent = meta.evolutionMode ? tr("evo_on") : tr("evo_off");
    dom.evoToggle.classList.toggle("active", meta.evolutionMode);

    if (dom.autoThemeToggle) {
      dom.autoThemeToggle.textContent = meta.autoTheme ? tr("auto_theme_on") : tr("auto_theme_off");
      dom.autoThemeToggle.classList.toggle("active", Boolean(meta.autoTheme));
    }

    if (dom.customPrimary && meta.customColors) dom.customPrimary.value = meta.customColors.green;
    if (dom.customAccent && meta.customColors) dom.customAccent.value = meta.customColors.cyan;

    if (meta.evolutionMode) {
      const nextLocked = THEMES.find(t => !t.shopItem && !t.isCustom && count < t.unlockSec);
      dom.evoHint.textContent = nextLocked
        ? tr("evo_next", { name: tr("theme_" + nextLocked.id), req: tr("theme_unlock_" + nextLocked.id) })
        : tr("evo_all_unlocked");
    } else {
      dom.evoHint.textContent = tr("evo_free");
    }
  }

  // ====================
  // AUDIO-DRAWER, 4-KANAL-MIXER, CHIME & HINTERGRUND-UI
  // ====================
  function renderAudioControls() {
    const { meta } = NC.state;
    const mixer = meta.audioMixer || { space: 0, rain: 0, ocean: 0, brown: 0 };
    const hasMixer = Object.values(mixer).some(v => v > 0);
    const isActive = meta.soundMode !== "off" || meta.ambientDrone || hasMixer;

    dom.soundLabel.textContent = meta.soundMode === "off"
      ? ((meta.ambientDrone || hasMixer) ? tr("sound_drone") : tr("sound_off"))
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

    ["space", "rain", "ocean", "brown"].forEach(ch => {
      const sl = document.getElementById("mix-" + ch);
      const val = document.getElementById("mix-" + ch + "-val");
      const v = mixer[ch] || 0;
      if (sl) sl.value = String(v);
      if (val) val.textContent = `${v}%`;
    });

    document.querySelectorAll(".chime-btn").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.chime) === (meta.chimeInterval || 0));
    });

    const owned = meta.shopOwned || {};
    const shopBgSet = new Set(["matrix", "waves", "aurora", "fireflies", "grid"]);
    document.querySelectorAll(".bg-anim-btn").forEach(btn => {
      const bg = btn.dataset.bg;
      const locked = shopBgSet.has(bg) && !owned["bg_" + bg];
      const baseLbl = tr("bg_" + bg);
      btn.disabled = false;
      btn.classList.toggle("shop-locked", locked);
      btn.classList.toggle("active", !locked && (meta.bgAnim || "stars") === bg);
      btn.textContent = locked ? `🔒 ${baseLbl} (Shop)` : baseLbl;
      btn.title = locked ? tr("shop_locked_jump_tip") : "";
    });

    if (dom.bgDesktopToggle) {
      dom.bgDesktopToggle.textContent = meta.bgDesktop ? tr("bg_desktop_on") : tr("bg_desktop_off");
      dom.bgDesktopToggle.classList.toggle("active", Boolean(meta.bgDesktop));
    }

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
  let lastWalletKey = "";

  function updateWalletUI(force = false) {
    const sEl = document.getElementById("wallet-stars-val");
    const cEl = document.getElementById("wallet-coins-val");
    if (!sEl && !cEl) return;
    const stars = (NC.state && NC.state.meta && NC.state.meta.challenges && NC.state.meta.challenges.stars) || 0;
    const coins = (NC.works && NC.works.getStats) ? NC.works.getStats().coins : 0;
    const key = `${stars}|${coins}`;
    if (!force && key === lastWalletKey) return;
    lastWalletKey = key;
    if (sEl) sEl.textContent = formatNumber(stars);
    if (cEl) cEl.textContent = formatNumber(coins);
  }

  let timeCatchFlashTimer = null;

  function updateTimeCatchesUI(flash = false) {
    const valEl = dom.timeCatchesVal || document.getElementById("time-catches-val");
    const btnEl = dom.timeCatchesBtn || document.getElementById("time-catches-btn");
    if (!valEl) return;
    const br = (NC.rpg && NC.rpg.getTimeCatchesBreakdown)
      ? NC.rpg.getTimeCatchesBreakdown()
      : { total: 0, anomaly: 0, aeon: 0, comet: 0, pattern: 0, other: 0 };
    valEl.textContent = formatNumber(br.total);
    if (btnEl) {
      const rootEl = document.documentElement;
      const allowTip = rootEl.getAttribute("data-device") !== "mobile" && rootEl.getAttribute("data-touch") !== "true";
      const tipText = tr("time_catches_tip", { tot: formatNumber(br.total), an: br.anomaly, ae: br.aeon, co: br.comet, pa: br.pattern });
      if (allowTip) {
        btnEl.setAttribute("data-tip", tipText);
      } else {
        btnEl.removeAttribute("data-tip");
      }
      btnEl.setAttribute("aria-label", tipText);
      if (flash) {
        btnEl.classList.remove("catch-flash");
        void btnEl.offsetWidth;
        btnEl.classList.add("catch-flash");
        clearTimeout(timeCatchFlashTimer);
        timeCatchFlashTimer = setTimeout(() => btnEl.classList.remove("catch-flash"), 980);
      }
    }
  }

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
    if (!NC.state.meta.gamingMode) {
      if (dom.counterBox) dom.counterBox.classList.remove("pattern-hit");
      return false;
    }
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
  // ZEIT-ANOMALIEN RELIKTE (#3) & SAISON-ATMOSPHÄRE (#4)
  // ====================
  function renderRelics() {
    if (!dom.relicsGrid) return;
    const owned = NC.state.meta.relics || {};
    const done = Object.keys(owned).length;
    if (dom.relicsCount) dom.relicsCount.textContent = `${done} / ${ANOMALY_RELICS.length}`;
    dom.relicsGrid.textContent = "";

    for (const r of ANOMALY_RELICS) {
      const ts = owned[r.id];
      const card = document.createElement("div");
      card.className = "rank-card" + (ts ? " unlocked" : "");

      const sym = document.createElement("div");
      sym.className = "rank-sym";
      sym.textContent = ts ? r.icon : "?";

      const name = document.createElement("div");
      name.className = "rank-name";
      name.textContent = ts ? tr("relic_" + r.id) : "???";

      const req = document.createElement("div");
      req.className = "rank-req";
      req.textContent = ts ? "★ " + formatDateTime(ts).split(",")[0] : "◈";

      card.append(sym, name, req);
      dom.relicsGrid.appendChild(card);
    }
  }

  function detectActiveSeason() {
    const now = new Date();
    const m = now.getMonth(); // 0..11
    const d = now.getDate();
    const y = now.getFullYear();
    const isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);

    if ((m === 11 && d >= 30) || (m === 0 && d <= 2)) return "newyear";
    if (m === 11) return "winter";
    if ((m === 9 && d >= 25) || (m === 10 && d <= 1)) return "halloween";
    if (m === 5 && d >= 19 && d <= 23) return "solstice";
    if ((m === 2 && d >= 20) || (m === 3 && d <= 15)) return "spring";
    if (isLeap) return "leap";
    return null;
  }

  function updateSeasonAtmosphere() {
    const active = detectActiveSeason();
    const badges = NC.state.meta.seasonBadges || (NC.state.meta.seasonBadges = {});
    if (active && !badges[active]) {
      badges[active] = Date.now();
    }

    if (dom.seasonPill) {
      if (active) {
        dom.seasonPill.textContent = tr("season_" + active);
        dom.seasonPill.classList.add("visible");
      } else {
        dom.seasonPill.classList.remove("visible");
      }
    }

    const isDec = new Date().getMonth() === 11;
    if (NC.effects) NC.effects.setSeasonalSnow(isDec && NC.state.meta.effectsEnabled);

    if (dom.seasonsRow) {
      const allSeasons = ["winter", "newyear", "halloween", "solstice", "spring", "leap"];
      dom.seasonsRow.textContent = "";
      for (const s of allSeasons) {
        const earned = Boolean(badges[s]);
        const chip = document.createElement("span");
        chip.className = "seal-badge" + (earned ? "" : " progress");
        chip.textContent = tr("season_" + s);
        dom.seasonsRow.appendChild(chip);
      }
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
    const remMs = next.target > count ? (next.target - count) : 0n;
    const msSecUnit = (NC.i18n && NC.i18n.getLang() === "en") ? "sec" : "Sek.";
    dom.msRemaining.textContent = `${tr("ms_remaining", { dur: formatDurationCompact(remMs) })} · ${formatNumber(remMs)} ${msSecUnit}`;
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
        if (NC.state.meta.speechEnabled && NC.audio) {
          NC.audio.speakText(
            tr("speech_ms_tpl", { label: NC.features.getMilestoneLabel(reachedMilestone) }),
            NC.i18n ? NC.i18n.getLang() : "de",
            NC.state.meta.volume
          );
        }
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
      const goalRem = target > count ? (target - count) : 0n;
      const gSecUnit = (NC.i18n && NC.i18n.getLang() === "en") ? "sec" : "Sek.";
      rightStrong.textContent = done
        ? tr("goal_done")
        : `${tr("goal_remaining", { dur: formatDurationCompact(goalRem), pct: pct.toFixed(1) })} · ${formatNumber(goalRem)} ${gSecUnit}`;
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
      const isSealedFuture = Boolean(snap.unlockAt && !snap.unsealed);
      const isLockedNow = isSealedFuture && now < snap.unlockAt;
      const isReadyUnlock = isSealedFuture && now >= snap.unlockAt;

      const item = document.createElement("div");
      item.className = "capsule-item" + (isSealedFuture ? " sealed" : "");

      const main = document.createElement("div");
      main.className = "capsule-main";

      const noteEl = document.createElement("div");
      noteEl.className = "capsule-note" + (isLockedNow ? " capsule-sealed-note" : "");

      if (isLockedNow) {
        const rem = BigInt(Math.max(1, Math.ceil((snap.unlockAt - now) / 1000)));
        noteEl.classList.add("snap-seal-rem");
        noteEl.dataset.unlock = String(snap.unlockAt);
        noteEl.textContent = tr("capsule_sealed_text", { dur: formatDurationCompact(rem) });
      } else if (isReadyUnlock) {
        noteEl.classList.add("capsule-sealed-note");
        noteEl.textContent = tr("capsule_ready_unlock");
      } else {
        noteEl.textContent = snap.note || tr("capsule_saved_moment");
      }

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

      if (isReadyUnlock) {
        const unsealBtn = document.createElement("button");
        unsealBtn.type = "button";
        unsealBtn.className = "capsule-btn";
        unsealBtn.style.marginTop = "6px";
        unsealBtn.textContent = tr("capsule_unlock_btn");
        unsealBtn.addEventListener("click", () => {
          snap.unsealed = true;
          NC.features.unlockAchievement("sealed_opener");
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 46 });
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
          showToast({
            icon: "🔓",
            kicker: tr("capsule_unlocked_k"),
            title: snap.note || tr("capsule_saved_moment"),
            gold: true
          });
          NC.storage.save();
          renderSnapshots();
          renderAchievements();
        });
        main.appendChild(unsealBtn);
      }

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
    const now = Date.now();
    const nodes = dom.capsuleList.querySelectorAll(".snap-elapsed");
    nodes.forEach(node => {
      const ts = Number(node.dataset.ts);
      if (Number.isFinite(ts)) {
        const diff = BigInt(Math.max(0, Math.floor((now - ts) / 1000)));
        node.textContent = formatDurationCompact(diff);
      }
    });

    const sealedNodes = dom.capsuleList.querySelectorAll(".snap-seal-rem");
    let needRerender = false;
    sealedNodes.forEach(node => {
      const unlockAt = Number(node.dataset.unlock);
      if (Number.isFinite(unlockAt)) {
        if (now >= unlockAt) {
          needRerender = true;
        } else {
          const rem = BigInt(Math.max(1, Math.ceil((unlockAt - now) / 1000)));
          node.textContent = tr("capsule_sealed_text", { dur: formatDurationCompact(rem) });
        }
      }
    });
    if (needRerender) renderSnapshots();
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
  // MONATSSIEGEL (#5), ANALYTIK (#27) & WRAPPED (#26)
  // ====================
  function renderMonthlySeals() {
    if (!dom.sealsRow) return;
    const activity = NC.state.meta.stats.activityDays || {};
    const monthCounts = {};
    const curMonth = getLocalDateKey().slice(0, 7);
    monthCounts[curMonth] = 0;

    for (const dayKey of Object.keys(activity)) {
      if ((activity[dayKey] || 0) > 0) {
        const ym = dayKey.slice(0, 7);
        monthCounts[ym] = (monthCounts[ym] || 0) + 1;
      }
    }

    dom.sealsRow.textContent = "";
    const months = Object.keys(monthCounts).sort().reverse().slice(0, 12);
    for (const ym of months) {
      const done = monthCounts[ym];
      const earned = done >= 10;
      const chip = document.createElement("span");
      chip.className = "seal-badge" + (earned ? "" : " progress");
      chip.textContent = earned
        ? `${ym} · ${tr("seals_earned")}`
        : `${ym} · ${tr("seals_days", { done })}`;
      dom.sealsRow.appendChild(chip);
    }
  }

  function renderMiniBars(container, labels, values) {
    if (!container) return;
    container.textContent = "";
    const maxVal = Math.max(1, ...values);
    labels.forEach((lbl, idx) => {
      const v = values[idx] || 0;
      const col = document.createElement("div");
      col.className = "mini-bar-col";

      const bar = document.createElement("div");
      bar.className = "mini-bar-fill";
      bar.style.height = Math.max(6, Math.round((v / maxVal) * 66)) + "px";
      bar.title = `${lbl}: ${v}`;

      const cap = document.createElement("div");
      cap.className = "mini-bar-lbl";
      cap.textContent = lbl;

      col.append(bar, cap);
      container.appendChild(col);
    });
  }

  function renderAnalytics() {
    const stats = NC.state.meta.stats;
    const wdVals = stats.weekdayVisits || [0, 0, 0, 0, 0, 0, 0];
    const wdLabels = [0, 1, 2, 3, 4, 5, 6].map(i => tr("wd_short_" + i));
    renderMiniBars(dom.chartWeekdays, wdLabels, wdVals);

    const hrVals = stats.hourBuckets || [0, 0, 0, 0];
    const hrLabels = [tr("dt_morning"), tr("dt_day"), tr("dt_evening"), tr("dt_night")];
    renderMiniBars(dom.chartDaytime, hrLabels, hrVals);

    if (dom.analyticsArchetype) {
      const keys = ["morning", "day", "evening", "night"];
      let bestIdx = 0;
      for (let i = 1; i < 4; i++) {
        if ((hrVals[i] || 0) > (hrVals[bestIdx] || 0)) bestIdx = i;
      }
      dom.analyticsArchetype.textContent = `${tr("analytics_archetype_lbl")} ${tr("arch_" + keys[bestIdx])}`;
    }
  }

  function renderWrappedModal() {
    if (!dom.wrappedGrid) return;
    const { count, meta } = NC.state;
    const gs = meta.gameStats || {};
    const cards = [
      { k: tr("wrapped_stat_sec"), v: formatNumber(count) },
      { k: tr("wrapped_stat_stars"), v: `★ ${formatNumber(meta.challenges.stars || 0)}` },
      { k: tr("wrapped_stat_relics"), v: `${Object.keys(meta.relics || {}).length} / ${ANOMALY_RELICS.length}` },
      ...(meta.rpg && meta.rpg.aeon && meta.rpg.aeon.unlocked ? [{ k: tr("rpg_ov_aeon_t"), v: `${Object.keys(meta.rpg.aeon.found || {}).length} / 100` }] : []),
      { k: tr("wrapped_stat_pomo"), v: formatNumber(meta.pomodoro.totalCompleted || 0) },
      { k: tr("wrapped_stat_sniper"), v: `${gs.sniperBestCombo || 0}×` },
      { k: tr("wrapped_stat_reflex"), v: gs.reflexBestMs !== null && gs.reflexBestMs !== undefined ? `${gs.reflexBestMs} ms` : "–" }
    ];

    dom.wrappedGrid.textContent = "";
    for (const c of cards) {
      const el = document.createElement("div");
      el.className = "stat-card";
      const k = document.createElement("div");
      k.className = "stat-kicker";
      k.textContent = c.k;
      const v = document.createElement("div");
      v.className = "stat-value";
      v.textContent = c.v;
      el.append(k, v);
      dom.wrappedGrid.appendChild(el);
    }

    if (NC.card && dom.wrappedCanvas) NC.card.renderWrappedCard(dom.wrappedCanvas);
  }

  // ====================
  // ABWESENHEITSBERICHT
  // ====================
  let lastWelcomeArgs = null;

  function showWelcomeBanner(awaySeconds, addedSeconds, prevCount, newCount, bgPatternsCount = 0) {
    if (awaySeconds < ABSENCE_THRESHOLD_SEC || addedSeconds <= 0n) return;
    lastWelcomeArgs = [awaySeconds, addedSeconds, prevCount, newCount, bgPatternsCount];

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
    lastWelcomeArgs = null;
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
    if (dom.stageCounter) dom.stageCounter.textContent = formatted;
    if (isLiveTick && meta.digitStyle === "flip") {
      dom.counter.classList.remove("flip-tick");
      void dom.counter.offsetWidth;
      dom.counter.classList.add("flip-tick");
    }
    if (isLiveTick && meta.shopPrefs && meta.shopOwned) {
      if (meta.shopPrefs.tickFx === "heartbeat" && meta.shopOwned.tick_heartbeat) {
        dom.counter.classList.remove("tick-hb-pulse");
        void dom.counter.offsetWidth;
        dom.counter.classList.add("tick-hb-pulse");
      } else if (meta.shopPrefs.tickFx === "shimmer" && meta.shopOwned.tick_shimmer && count > 0n && count % 10n === 0n) {
        dom.counter.classList.remove("tick-shimmer-hit");
        void dom.counter.offsetWidth;
        dom.counter.classList.add("tick-shimmer-hit");
      }
    }
    dom.words.textContent = numberToWords(count);
    dom.startDateDisplay.textContent = formatDateTime(startTimestamp);

    updateTimeParts();
    updateWalletUI();
    fitCounter();
    updateRankUI();
    updateMilestonesUI(isLiveTick);
    updateSnapshotElapsedTimes();
    updateStatsUI();

    if (NC.tools) NC.tools.onTick();
    if (NC.world) NC.world.onTick(isLiveTick);
    if (NC.games) NC.games.onTick();
    if (NC.plus) NC.plus.onTick();

    if (meta.customGoals.length > 0) {
      NC.features.checkGoalsCompletion(isLiveTick);
      if (NC.state.activeTabId === "goals") renderGoals();
    }

    if (NC.state.activeTabId === "goals" && (dom.oracleSecInput.value || dom.oracleDateInput.value)) {
      updateOracleResults();
    }

    const patternHit = updateRadar(isLiveTick);
    if (NC.cosmic) NC.cosmic.onTick(isLiveTick, patternHit);
    if (NC.ext) NC.ext.onTick(isLiveTick);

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
    } else if (meta.autoTheme) {
      const autoId = getAutoThemeForHour(new Date().getHours());
      if (dom.rootEl.getAttribute("data-theme") !== autoId) {
        meta.theme = autoId;
        applyTheme(autoId);
      }
    }

    document.title = meta.tabTicker ? formatted : "NEON CHRONOS";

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
    setModuleStageMode,
    isModuleStageActive,
    updateModuleToolbarUI,
    renderVersionBadge,
    openChangelogModal,
    closeChangelogModal,
    openGuideModal,
    openGuideForModule,
    closeGuideModal,
    setGuideTab,
    setGuideCategory,
    setGuideSearch,
    selectGuideModule,
    stepGuideModule,
    renderGuideAZ,
    setModuleCategoryFilter,
    setModuleSearchQuery,
    applyTabProfile,
    renderModuleManager,
    updateMottoUI,
    applyGamingModeUI,
    applyLanguageUI,
    detectDevice,
    applyFontScale,
    updateExtrasCollapseUI,
    updateConsentUI,
    showToast,
    updateFavicon,
    getAutoThemeForHour,
    getHighestUnlockedTheme,
    applyTheme,
    openStarShop,
    closeStarShop,
    applyDigitStyle,
    applyShopVisuals,
    applyAura,
    renderThemeSwatches,
    renderAudioControls,
    updateRankUI,
    renderRanksGrid,
    renderRelics,
    updateSeasonAtmosphere,
    updateWalletUI,
    updateTimeCatchesUI,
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
    renderMonthlySeals,
    renderAnalytics,
    renderWrappedModal,
    showWelcomeBanner,
    hideWelcomeBanner,
    fitCounter,
    updateTimeParts,
    renderAll
  };
})(window.NeonChronos = window.NeonChronos || {});
