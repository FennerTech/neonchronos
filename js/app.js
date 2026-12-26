/* ==========================================================================
   NEON CHRONOS – Haupt-Loop, Events, Fokus-Modus, Sprache & Consent
   ========================================================================== */
(function (NC) {
  "use strict";

  const { SAVE_INTERVAL, ABSENCE_THRESHOLD_SEC, FONT_SCALES } = NC.config;
  const { state, storage, audio, effects, features, card, tools, world, ui, dom, i18n } = NC;

  const VISITOR_COUNTER_URL = "https://www.besucherzaehler-kostenlos.de/js/counter.js.php?count=1&id=fennertech.github.io&start=0&design=6&token=69404b7a8e27577868db76242c40616d0d55bea371ca4db2cb18e8881a21db19";
  let focusActive = false;
  let visitorScriptLoaded = false;

  function tr(key, vars) {
    return i18n ? i18n.t(key, vars) : key;
  }

  // ====================
  // BESUCHERZÄHLER (NUR NACH EINWILLIGUNG & ONLINE ÜBER HTTP/HTTPS)
  // ====================
  function syncVisitorCounter() {
    const bar = document.getElementById("visitor-bar");
    if (!bar) return;

    const consented = storage.canPersist();
    const isOnlineProtocol = window.location.protocol === "http:" || window.location.protocol === "https:";

    if (!consented) {
      bar.classList.add("inactive");
      bar.title = tr("vc_consent_hint");
      bar.querySelectorAll(".BZonline, .BZheute, .BZgestern, .BZgesamt, .BZseit").forEach(el => {
        el.textContent = "–";
      });
      return;
    }

    if (!isOnlineProtocol) {
      bar.classList.add("inactive");
      bar.title = tr("vc_local_hint");
      return;
    }

    bar.classList.remove("inactive");
    bar.title = "";

    if (!visitorScriptLoaded) {
      visitorScriptLoaded = true;
      const s = document.createElement("script");
      s.src = VISITOR_COUNTER_URL;
      s.referrerPolicy = "no-referrer";
      s.async = true;
      document.body.appendChild(s);
    }
  }

  // ====================
  // ZEITBERECHNUNG (HINTERGRUND-SICHER)
  // ====================
  function tick(isLiveInterval = false) {
    const now = Date.now();

    if (now < state.lastUpdate - 5000) {
      state.lastUpdate = now;
    }

    const elapsed = Math.floor((now - state.lastUpdate) / 1000);

    if (elapsed > 0) {
      state.count += BigInt(elapsed);
      state.lastUpdate += elapsed * 1000;

      if (isLiveInterval && !document.hidden && elapsed <= 3) {
        state.currentSessionSec += elapsed;
        state.meta.stats.totalLiveSeconds += elapsed;
        if (state.currentSessionSec > state.meta.stats.longestSessionSec) {
          state.meta.stats.longestSessionSec = state.currentSessionSec;
        }
        if (world && world.recordChallengeEvent) {
          world.recordChallengeEvent("live", elapsed);
        }
      }

      ui.renderAll(isLiveInterval && elapsed === 1);

      if (now - state.lastSave >= SAVE_INTERVAL) {
        storage.save();
      }
    } else if (isLiveInterval) {
      ui.updateCatchButtonUI();
    }
  }

  // ====================
  // FOKUS- & SCHREIBTISCH-MODUS
  // ====================
  function setFocusMode(enable, useFullscreenApi = true) {
    focusActive = Boolean(enable);
    document.body.classList.toggle("focus-mode", focusActive);
    dom.focusToggle.classList.toggle("active", focusActive);

    if (focusActive) {
      dom.themeDrawer.classList.remove("open");
      dom.themeToggle.classList.remove("active");
      dom.audioDrawer.classList.remove("open");
      effects.setStarfield(state.meta.focusStarfield);
      features.unlockAchievement("focus_zen");

      if (useFullscreenApi && document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      effects.setStarfield(false);
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    requestAnimationFrame(() => ui.fitCounter());
  }

  // ====================
  // EVENT-LISTENER
  // ====================
  function bindEvents() {
    // Sprachumschalter (DE <-> EN)
    dom.langToggle.addEventListener("click", () => {
      const next = i18n.getLang() === "de" ? "en" : "de";
      i18n.setLang(next, storage.canPersist());
      state.meta.lang = next;
      ui.applyLanguageUI();
      syncVisitorCounter();
      storage.save();
    });

    // Schriftgröße vergrößern / verkleinern / zurücksetzen (A- / A / A+)
    const stepFontScale = (delta) => {
      const idx = Math.max(0, FONT_SCALES.indexOf(state.meta.fontScale));
      const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, idx + delta));
      state.meta.fontScale = FONT_SCALES[nextIdx];
      ui.applyFontScale();
      storage.save();
    };
    dom.fontDecBtn.addEventListener("click", () => stepFontScale(-1));
    dom.fontIncBtn.addEventListener("click", () => stepFontScale(1));
    dom.fontResetBtn.addEventListener("click", () => {
      state.meta.fontScale = 1;
      ui.applyFontScale();
      storage.save();
    });

    // Einklappbarer Detail-Bereich unterhalb von "Zahl in Worten"
    dom.extrasToggle.addEventListener("click", () => {
      state.meta.extrasOpen = !state.meta.extrasOpen;
      ui.updateExtrasCollapseUI();
      storage.save();
    });

    // Modul-Manager Kategorie-Filter & Reset
    document.querySelectorAll(".filter-chip[data-mod-cat]").forEach(chip => {
      chip.addEventListener("click", () => {
        const cat = chip.dataset.modCat;
        document.querySelectorAll(".filter-chip[data-mod-cat]").forEach(c => c.classList.toggle("active", c === chip));
        ui.setModuleCategoryFilter(cat);
      });
    });

    dom.resetTabsBtn.addEventListener("click", () => {
      features.resetPinnedModules();
      ui.renderTabBar();
      ui.renderModuleManager();
    });

    // Cookie- & Speicherhinweis
    dom.consentAccept.addEventListener("click", () => {
      storage.acceptStorageConsent();
      ui.updateConsentUI(false);
      syncVisitorCounter();
    });

    dom.consentDecline.addEventListener("click", () => {
      storage.declineStorageConsent();
      ui.updateConsentUI(false);
      syncVisitorCounter();
    });

    dom.consentReopen.addEventListener("click", () => {
      ui.updateConsentUI(true);
    });

    // Muster-Archiv-Filter
    document.querySelectorAll(".filter-chip[data-pattern-filter]").forEach(chip => {
      chip.addEventListener("click", () => {
        const filter = chip.dataset.patternFilter;
        document.querySelectorAll(".filter-chip[data-pattern-filter]").forEach(c => c.classList.toggle("active", c === chip));
        ui.setPatternFilter(filter);
      });
    });

    // Muster Live-Fang Button
    dom.catchPatternBtn.addEventListener("click", () => {
      const caught = features.catchActivePattern();
      if (caught) {
        ui.updateCatchButtonUI();
        ui.renderPatternLog();
        ui.renderAchievements();
      }
    });

    // Audio-Drawer
    dom.soundToggle.addEventListener("click", () => {
      const isOpen = dom.audioDrawer.classList.toggle("open");
      if (isOpen) {
        dom.themeDrawer.classList.remove("open");
        dom.themeToggle.classList.remove("active");
      }
      audio.ensureAudioContext();
      audio.syncAmbientDrone(state.meta.ambientDrone, state.meta.volume);
    });

    dom.volumeSlider.addEventListener("input", () => {
      state.meta.volume = Number(dom.volumeSlider.value);
      dom.volumeVal.textContent = `${state.meta.volume}%`;
      audio.ensureAudioContext();
      audio.syncAmbientDrone(state.meta.ambientDrone, state.meta.volume);
    });

    dom.volumeSlider.addEventListener("change", () => storage.save());

    dom.droneToggle.addEventListener("click", () => {
      state.meta.ambientDrone = !state.meta.ambientDrone;
      audio.ensureAudioContext();
      audio.syncAmbientDrone(state.meta.ambientDrone, state.meta.volume);
      ui.renderAudioControls();
      storage.save();
    });

    dom.fxToggle.addEventListener("click", () => {
      state.meta.effectsEnabled = !state.meta.effectsEnabled;
      ui.renderAudioControls();
      storage.save();
      if (state.meta.effectsEnabled) effects.triggerBurst({ amount: 24 });
    });

    const unlockAudioOnce = () => {
      if (state.meta.soundMode !== "off" || state.meta.ambientDrone) {
        audio.ensureAudioContext();
        audio.syncAmbientDrone(state.meta.ambientDrone, state.meta.volume);
      }
    };
    window.addEventListener("pointerdown", unlockAudioOnce, { once: true });
    window.addEventListener("keydown", unlockAudioOnce, { once: true });

    // Theme-Leiste & Evolutions-Modus
    dom.themeToggle.addEventListener("click", () => {
      const isOpen = dom.themeDrawer.classList.toggle("open");
      dom.themeToggle.classList.toggle("active", isOpen);
      if (isOpen) dom.audioDrawer.classList.remove("open");
    });

    dom.evoToggle.addEventListener("click", () => {
      state.meta.evolutionMode = !state.meta.evolutionMode;
      if (state.meta.evolutionMode) {
        const best = ui.getHighestUnlockedTheme();
        state.meta.theme = best.id;
        ui.applyTheme(best.id);
      } else {
        ui.renderThemeSwatches();
      }
      storage.save();
    });

    // Fokus-Modus
    dom.focusToggle.addEventListener("click", () => setFocusMode(!focusActive));
    dom.focusExitBtn.addEventListener("click", () => setFocusMode(false));

    dom.focusAudioBtn.addEventListener("click", () => {
      const profiles = NC.config.SOUND_PROFILES;
      const idx = profiles.findIndex(p => p.id === state.meta.soundMode);
      const next = profiles[(idx + 1) % profiles.length];
      state.meta.soundMode = next.id;
      if (next.id !== "off") {
        audio.ensureAudioContext();
        audio.playTickSound(next.id, true, state.meta.volume);
      }
      ui.renderAudioControls();
      storage.save();
    });

    dom.focusStarBtn.addEventListener("click", () => {
      state.meta.focusStarfield = !state.meta.focusStarfield;
      if (focusActive) effects.setStarfield(state.meta.focusStarfield);
      ui.renderAudioControls();
      storage.save();
    });

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && focusActive) setFocusMode(false, false);
    });

    // Tab-Ticker
    dom.tabTickerToggle.addEventListener("change", () => {
      state.meta.tabTicker = dom.tabTickerToggle.checked;
      ui.renderAll(false);
      storage.save();
    });

    // Persönliche Ziele
    dom.goalMode.addEventListener("change", () => {
      const isDate = dom.goalMode.value === "date";
      dom.goalValueSec.style.display = isDate ? "none" : "";
      dom.goalValueDate.style.display = isDate ? "" : "none";
    });

    dom.goalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      tick(false);
      const title = dom.goalTitle.value.trim();
      const mode = dom.goalMode.value;

      if (mode === "date") {
        const ts = new Date(dom.goalValueDate.value).getTime();
        if (!Number.isFinite(ts) || ts <= Date.now()) {
          ui.showToast({ icon: "!", kicker: tr("toast_err_date_k"), title: tr("toast_err_date_t") });
          return;
        }
        const calc = features.calcCountForTargetDate(ts);
        features.addGoal({
          title: title || NC.formatters.formatDateTime(ts),
          mode: "date",
          targetCountStr: calc.estimatedCount.toString(),
          targetTimestamp: ts
        });
        dom.goalValueDate.value = "";
      } else {
        const cleaned = dom.goalValueSec.value.replace(/[.,\s_]/g, "").trim();
        if (!/^\d+$/.test(cleaned)) {
          ui.showToast({ icon: "!", kicker: tr("toast_err_num_k"), title: tr("toast_err_num_t") });
          return;
        }
        const target = BigInt(cleaned);
        if (target <= state.count) {
          ui.showToast({ icon: "!", kicker: tr("toast_err_past_k"), title: tr("toast_err_past_t") });
          return;
        }
        const eta = features.calcDateForTargetCount(target);
        features.addGoal({
          title: title || `${NC.formatters.formatNumber(target)} s`,
          mode: "seconds",
          targetCountStr: target.toString(),
          targetTimestamp: eta.targetDateMs
        });
        dom.goalValueSec.value = "";
      }

      dom.goalTitle.value = "";
      ui.renderGoals();
      ui.showToast({ icon: "⚑", kicker: tr("toast_goal_saved_k"), title: title || tr("toast_goal_saved_t") });
    });

    // Zeitreise-Orakel
    dom.oracleSecInput.addEventListener("input", ui.updateOracleResults);
    dom.oracleDateInput.addEventListener("input", ui.updateOracleResults);

    document.querySelectorAll(".oracle-quick").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.quick;
        if (q === "next-ms") {
          const { next } = ui.getCurrentMilestoneWindow(state.count);
          dom.oracleSecInput.value = next.target.toString();
        } else if (q.startsWith("+")) {
          dom.oracleSecInput.value = (state.count + BigInt(q.slice(1))).toString();
        } else {
          dom.oracleSecInput.value = q;
        }
        ui.updateOracleResults();
      });
    });

    dom.oracleSecAsGoal.addEventListener("click", () => {
      const cleaned = dom.oracleSecInput.value.replace(/[.,\s_]/g, "").trim();
      if (!/^\d+$/.test(cleaned)) return;
      const target = BigInt(cleaned);
      if (target <= state.count) return;
      const eta = features.calcDateForTargetCount(target);
      const formatted = NC.formatters.formatNumber(target);
      features.addGoal({
        title: `${formatted} s`,
        mode: "seconds",
        targetCountStr: target.toString(),
        targetTimestamp: eta.targetDateMs
      });
      ui.renderGoals();
      ui.showToast({ icon: "⚑", kicker: tr("toast_oracle_k"), title: tr("toast_oracle_sec_t", { val: formatted }) });
    });

    dom.oracleDateAsGoal.addEventListener("click", () => {
      const ts = new Date(dom.oracleDateInput.value).getTime();
      if (!Number.isFinite(ts) || ts <= Date.now()) return;
      const calc = features.calcCountForTargetDate(ts);
      features.addGoal({
        title: NC.formatters.formatDateTime(ts),
        mode: "date",
        targetCountStr: calc.estimatedCount.toString(),
        targetTimestamp: ts
      });
      ui.renderGoals();
      ui.showToast({ icon: "⚑", kicker: tr("toast_oracle_k"), title: tr("toast_oracle_date_t") });
    });

    // Zeitkapsel
    dom.capsuleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      tick(false);
      const note = dom.capsuleInput.value.trim() || tr("capsule_default_note", { num: state.meta.snapshots.length + 1 });
      state.meta.snapshots.unshift({
        id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
        countStr: state.count.toString(),
        timestamp: Date.now(),
        note
      });
      if (state.meta.snapshots.length > 100) state.meta.snapshots.length = 100;
      dom.capsuleInput.value = "";
      if (world && world.recordChallengeEvent) world.recordChallengeEvent("capture");
      features.evaluateAchievements();
      storage.save();
      ui.renderSnapshots();
      ui.renderAchievements();
    });

    dom.welcomeClose.addEventListener("click", () => ui.hideWelcomeBanner());

    // Transfer-Code Modal
    dom.transferOpen.addEventListener("click", () => {
      tick(false);
      dom.exportCodeEl.value = storage.buildTransferCode();
      dom.exportMsg.textContent = "";
      dom.importMsg.textContent = "";
      dom.importMsg.classList.remove("err");
      dom.importCodeEl.value = "";
      dom.transferModal.classList.add("open");
    });

    dom.transferClose.addEventListener("click", () => dom.transferModal.classList.remove("open"));
    dom.transferModal.addEventListener("click", (e) => {
      if (e.target === dom.transferModal) dom.transferModal.classList.remove("open");
    });

    dom.copyExportBtn.addEventListener("click", async () => {
      const text = dom.exportCodeEl.value;
      try {
        await navigator.clipboard.writeText(text);
        dom.exportMsg.textContent = tr("transfer_copied");
      } catch {
        dom.exportCodeEl.select();
        document.execCommand("copy");
        dom.exportMsg.textContent = tr("transfer_copied_fallback");
      }
      features.unlockAchievement("backup_pro");
      ui.renderAchievements();
    });

    dom.applyImportBtn.addEventListener("click", () => {
      try {
        storage.importTransferCode(dom.importCodeEl.value);
        ui.resetCaches();
        tick(false);
        ui.applyTheme(state.meta.evolutionMode ? ui.getHighestUnlockedTheme().id : state.meta.theme);
        ui.applyFontScale();
        ui.activateTab(state.meta.pinnedTabs[0]);
        ui.applyLanguageUI();
        storage.save();

        dom.importMsg.classList.remove("err");
        dom.importMsg.textContent = tr("transfer_imported");
        dom.exportCodeEl.value = storage.buildTransferCode();
      } catch (err) {
        dom.importMsg.classList.add("err");
        dom.importMsg.textContent = err.message || tr("transfer_err_generic");
      }
    });

    // Chronos-Karte Modal
    dom.cardOpen.addEventListener("click", () => {
      tick(false);
      card.renderChronosCard(dom.cardCanvas);
      dom.cardModal.classList.add("open");
    });

    dom.cardClose.addEventListener("click", () => dom.cardModal.classList.remove("open"));
    dom.cardModal.addEventListener("click", (e) => {
      if (e.target === dom.cardModal) dom.cardModal.classList.remove("open");
    });

    dom.cardRefresh.addEventListener("click", () => {
      tick(false);
      card.renderChronosCard(dom.cardCanvas);
    });

    dom.cardDownload.addEventListener("click", () => {
      tick(false);
      card.downloadChronosCard(dom.cardCanvas);
      ui.renderAchievements();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (dom.transferModal.classList.contains("open")) dom.transferModal.classList.remove("open");
      else if (dom.cardModal.classList.contains("open")) dom.cardModal.classList.remove("open");
      else if (focusActive) setFocusMode(false);
    });

    // Zurücksetzen
    dom.resetBtn.addEventListener("click", () => {
      if (!confirm(tr("confirm_reset"))) return;

      storage.resetCounterState();
      ui.resetCaches();
      ui.hideWelcomeBanner();

      if (state.meta.evolutionMode) ui.applyTheme("green");

      ui.renderMilestonesGrid();
      ui.renderRanksGrid();
      ui.renderGoals();
      ui.renderAll(false);
      storage.save();
    });

    const onViewportChange = () => {
      ui.detectDevice();
      ui.fitCounter();
    };
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("orientationchange", onViewportChange);
  }

  // ====================
  // START & HINTERGRUND-ÜBERWACHUNG
  // ====================
  function init() {
    storage.load();
    storage.recordVisit();
    effects.initCanvas();
    tools.init();
    world.init();

    let hiddenSince = null;
    let countAtHide = null;

    const countBeforeInitialTick = state.count;
    const initialAwaySec = (state.hasExistingSave && state.meta.lastVisibleTime)
      ? Math.floor((Date.now() - state.meta.lastVisibleTime) / 1000)
      : 0;

    dom.tabTickerToggle.checked = state.meta.tabTicker;
    ui.detectDevice();
    ui.applyTheme(state.meta.evolutionMode ? ui.getHighestUnlockedTheme().id : state.meta.theme);
    ui.applyFontScale();

    bindEvents();
    tick(false);

    let initialBgPatterns = 0;
    if (initialAwaySec >= ABSENCE_THRESHOLD_SEC && state.count > countBeforeInitialTick) {
      storage.recordAbsence(initialAwaySec);
      initialBgPatterns = features.recordBackgroundPatterns(countBeforeInitialTick, state.count);
      ui.showWelcomeBanner(initialAwaySec, state.count - countBeforeInitialTick, countBeforeInitialTick, state.count, initialBgPatterns);
    }

    features.checkRankUp(false);
    features.checkGoalsCompletion(false);
    features.evaluateAchievements({ awaySeconds: initialAwaySec });
    world.evaluateChallenges(false);

    // Persönlichen Favoriten (Tab 1) aktivieren
    ui.activateTab(state.meta.pinnedTabs[0]);
    ui.applyLanguageUI();
    syncVisitorCounter();
    storage.save();

    setInterval(() => tick(true), 250);

    window.addEventListener("pagehide", () => {
      tick(false);
      state.meta.lastVisibleTime = Date.now();
      state.meta.lastVisibleCount = state.count.toString();
      storage.save();
    });

    window.addEventListener("beforeunload", () => {
      tick(false);
      state.meta.lastVisibleTime = Date.now();
      state.meta.lastVisibleCount = state.count.toString();
      storage.save();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        tick(false);
        audio.stopAmbientDrone();
        hiddenSince = Date.now();
        countAtHide = state.count;
        state.meta.lastVisibleTime = hiddenSince;
        state.meta.lastVisibleCount = state.count.toString();
        storage.save();
      } else {
        const beforeReturn = countAtHide !== null ? countAtHide : state.count;
        const awaySec = hiddenSince !== null ? Math.floor((Date.now() - hiddenSince) / 1000) : 0;
        state.currentSessionSec = 0;
        state.sessionStartTime = Date.now();

        tick(false);

        let bgPatterns = 0;
        if (awaySec >= ABSENCE_THRESHOLD_SEC && state.count > beforeReturn) {
          storage.recordAbsence(awaySec);
          bgPatterns = features.recordBackgroundPatterns(beforeReturn, state.count);
          ui.showWelcomeBanner(awaySec, state.count - beforeReturn, beforeReturn, state.count, bgPatterns);
        }

        features.checkRankUp(true);
        features.checkGoalsCompletion(true);
        features.evaluateAchievements({ awaySeconds: awaySec });

        if (state.meta.ambientDrone) {
          audio.ensureAudioContext();
          audio.syncAmbientDrone(true, state.meta.volume);
        }

        world.syncVisualizerLoop();
        ui.renderPatternLog();
        ui.renderAchievements();
        ui.renderAll(false);

        hiddenSince = null;
        countAtHide = null;
        storage.save();
      }
    });
  }

  NC.app = { tick, init, setFocusMode };
  init();
})(window.NeonChronos = window.NeonChronos || {});
