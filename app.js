/* ==========================================================================
   NEON CHRONOS – Haupt-Loop, Events, Fokus-Modus, Sprache & Consent
   ========================================================================== */
(function (NC) {
  "use strict";

  const { SAVE_INTERVAL, ABSENCE_THRESHOLD_SEC, FONT_SCALES } = NC.config;
  const { state, storage, audio, effects, features, card, tools, world, games, plus, cosmic, ui, dom, i18n } = NC;

  const VISITOR_COUNTER_URL = "https://www.besucherzaehler-kostenlos.de/js/counter.js.php?count=1&id=fennertech.github.io&start=0&design=6&token=69404b7a8e27577868db76242c40616d0d55bea371ca4db2cb18e8881a21db19";
  let focusActive = false;
  let visitorScriptLoaded = false;
  let lastChimeKey = "";
  let lastActiveSoundMode = "scifi";

  function syncAllAudio() {
    audio.syncAmbientMixer(state.meta.audioMixer, state.meta.volume);
  }

  function downloadTextFile(filename, content, mime) {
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

      // Stündliches / 30-Min / 15-Min Zeitsignal (#24)
      if (isLiveInterval && !document.hidden && state.meta.chimeInterval > 0) {
        const d = new Date(now);
        const min = d.getMinutes();
        const sec = d.getSeconds();
        if (sec <= 1 && min % state.meta.chimeInterval === 0) {
          const chimeKey = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}-${min}`;
          if (chimeKey !== lastChimeKey) {
            lastChimeKey = chimeKey;
            audio.ensureAudioContext();
            audio.playHourlyChime(state.meta.volume);
          }
        }
      }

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

    // Modul-Vollbild (Seitengröße) & Direkt-Erklärung öffnen/schließen
    if (dom.moduleHelpBtn) {
      dom.moduleHelpBtn.addEventListener("click", () => ui.openGuideForModule(state.activeTabId));
    }
    if (dom.moduleExpandBtn) {
      dom.moduleExpandBtn.addEventListener("click", () => ui.setModuleStageMode(true));
    }
    if (dom.stageCloseBtn) {
      dom.stageCloseBtn.addEventListener("click", () => ui.setModuleStageMode(false));
    }

    // Modul-Manager 2.0 Suche, Profile & Reset
    if (dom.modSearch) {
      dom.modSearch.addEventListener("input", () => ui.setModuleSearchQuery(dom.modSearch.value));
    }
    if (dom.saveProfileBtn) {
      dom.saveProfileBtn.addEventListener("click", () => {
        const name = prompt(tr("mod_profile_prompt"), "");
        if (!name || !name.trim()) return;
        state.meta.tabProfiles = state.meta.tabProfiles || [];
        state.meta.tabProfiles.push({
          id: "prof-" + Date.now(),
          name: name.trim().slice(0, 32),
          tabs: state.meta.pinnedTabs.slice()
        });
        if (state.meta.tabProfiles.length > 12) state.meta.tabProfiles.shift();
        storage.save();
        ui.renderModuleManager();
      });
    }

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
      syncAllAudio();
    });

    dom.volumeSlider.addEventListener("input", () => {
      state.meta.volume = Number(dom.volumeSlider.value);
      dom.volumeVal.textContent = `${state.meta.volume}%`;
      audio.ensureAudioContext();
      syncAllAudio();
    });

    dom.volumeSlider.addEventListener("change", () => storage.save());

    dom.droneToggle.addEventListener("click", () => {
      state.meta.ambientDrone = !state.meta.ambientDrone;
      state.meta.audioMixer.space = state.meta.ambientDrone ? Math.max(60, state.meta.audioMixer.space || 0) : 0;
      audio.ensureAudioContext();
      syncAllAudio();
      ui.renderAudioControls();
      storage.save();
    });

    // 4-Kanal Ambient-Sound-Mixer (#23)
    ["space", "rain", "ocean", "brown"].forEach(ch => {
      const sl = document.getElementById("mix-" + ch);
      if (!sl) return;
      sl.addEventListener("input", () => {
        const val = Number(sl.value) || 0;
        state.meta.audioMixer[ch] = val;
        if (ch === "space") state.meta.ambientDrone = val > 0;
        const valEl = document.getElementById("mix-" + ch + "-val");
        if (valEl) valEl.textContent = `${val}%`;
        audio.ensureAudioContext();
        syncAllAudio();
        ui.renderAudioControls();
      });
      sl.addEventListener("change", () => storage.save());
    });

    // Zeitsignal-Intervall (#24)
    document.querySelectorAll(".chime-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const iv = Number(btn.dataset.chime) || 0;
        state.meta.chimeInterval = iv;
        if (iv > 0) {
          audio.ensureAudioContext();
          audio.playHourlyChime(state.meta.volume);
        }
        ui.renderAudioControls();
        storage.save();
      });
    });

    // Hintergrund-Animationen (#21 + Shop-Extras v1.18)
    const shopBgIds = new Set(["matrix", "waves", "aurora", "fireflies", "grid"]);
    document.querySelectorAll(".bg-anim-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const bg = btn.dataset.bg;
        const owned = state.meta.shopOwned || {};
        if (shopBgIds.has(bg) && !owned["bg_" + bg]) {
          ui.openStarShop();
          return;
        }
        state.meta.bgAnim = bg;
        effects.setBackgroundMode((state.meta.bgDesktop || focusActive) ? bg : "none");
        ui.renderAudioControls();
        storage.save();
      });
    });

    if (dom.bgDesktopToggle) {
      dom.bgDesktopToggle.addEventListener("click", () => {
        state.meta.bgDesktop = !state.meta.bgDesktop;
        effects.setBackgroundMode((state.meta.bgDesktop || focusActive) ? state.meta.bgAnim : "none");
        ui.renderAudioControls();
        storage.save();
      });
    }

    dom.fxToggle.addEventListener("click", () => {
      state.meta.effectsEnabled = !state.meta.effectsEnabled;
      ui.renderAudioControls();
      ui.updateSeasonAtmosphere();
      storage.save();
      if (state.meta.effectsEnabled) effects.triggerBurst({ amount: 24 });
    });

    const unlockAudioOnce = () => {
      const hasMix = Object.values(state.meta.audioMixer || {}).some(v => v > 0);
      if (state.meta.soundMode !== "off" || state.meta.ambientDrone || hasMix) {
        audio.ensureAudioContext();
        syncAllAudio();
      }
    };
    window.addEventListener("pointerdown", unlockAudioOnce, { once: true });
    window.addEventListener("keydown", unlockAudioOnce, { once: true });

    // Theme-Leiste, Evolutions-Modus, Tageszeit-Auto (#20), Custom Theme (#19), Ziffern-Stil (#18)
    dom.themeToggle.addEventListener("click", () => {
      const isOpen = dom.themeDrawer.classList.toggle("open");
      dom.themeToggle.classList.toggle("active", isOpen);
      if (isOpen) dom.audioDrawer.classList.remove("open");
    });

    dom.evoToggle.addEventListener("click", () => {
      state.meta.evolutionMode = !state.meta.evolutionMode;
      if (state.meta.evolutionMode) {
        state.meta.autoTheme = false;
        const best = ui.getHighestUnlockedTheme();
        state.meta.theme = best.id;
        ui.applyTheme(best.id);
      } else {
        ui.renderThemeSwatches();
      }
      storage.save();
    });

    if (dom.autoThemeToggle) {
      dom.autoThemeToggle.addEventListener("click", () => {
        state.meta.autoTheme = !state.meta.autoTheme;
        if (state.meta.autoTheme) {
          state.meta.evolutionMode = false;
          const autoId = ui.getAutoThemeForHour(new Date().getHours());
          state.meta.theme = autoId;
          ui.applyTheme(autoId);
        } else {
          ui.renderThemeSwatches();
        }
        storage.save();
      });
    }

    if (dom.customPrimary && dom.customAccent) {
      const applyCustomPick = () => {
        state.meta.customColors.green = dom.customPrimary.value;
        state.meta.customColors.cyan = dom.customAccent.value;
        state.meta.evolutionMode = false;
        state.meta.autoTheme = false;
        state.meta.theme = "custom";
        ui.applyTheme("custom");
      };
      dom.customPrimary.addEventListener("input", applyCustomPick);
      dom.customAccent.addEventListener("input", applyCustomPick);
      dom.customPrimary.addEventListener("change", () => storage.save());
      dom.customAccent.addEventListener("change", () => storage.save());
    }

    document.querySelectorAll(".digit-style-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const d = btn.dataset.digit;
        const owned = state.meta.shopOwned || {};
        if (d !== "mono" && !owned["digit_" + d]) {
          ui.openStarShop();
          return;
        }
        state.meta.digitStyle = d;
        ui.applyDigitStyle();
        storage.save();
      });
    });

    const themeShopJump = document.getElementById("theme-shop-jump");
    if (themeShopJump) {
      themeShopJump.addEventListener("click", () => ui.openStarShop());
    }

    // Eigenes Motto (#22)
    if (dom.mottoEditBtn) {
      dom.mottoEditBtn.addEventListener("click", () => {
        const val = prompt(tr("motto_prompt"), state.meta.customMotto || "");
        if (val === null) return;
        state.meta.customMotto = val.trim().slice(0, 80);
        ui.updateMottoUI();
        storage.save();
      });
    }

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

    // Zeitkapsel (inkl. optionaler Zukunfts-Versiegelung #2)
    dom.capsuleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      tick(false);
      const note = dom.capsuleInput.value.trim() || tr("capsule_default_note", { num: state.meta.snapshots.length + 1 });
      const snap = {
        id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
        countStr: state.count.toString(),
        timestamp: Date.now(),
        note
      };
      if (dom.capsuleSealDate && dom.capsuleSealDate.value) {
        const unlockTs = new Date(dom.capsuleSealDate.value).getTime();
        if (Number.isFinite(unlockTs) && unlockTs > Date.now()) {
          snap.unlockAt = unlockTs;
          snap.unsealed = false;
        }
        dom.capsuleSealDate.value = "";
      }
      state.meta.snapshots.unshift(snap);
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
      if (dom.backupMsg) {
        dom.backupMsg.textContent = "";
        dom.backupMsg.classList.remove("err");
      }
      dom.importCodeEl.value = "";
      dom.transferModal.classList.add("open");
    });

    // JSON-Backup & TXT-Export (#28)
    if (dom.backupJsonDl) {
      dom.backupJsonDl.addEventListener("click", () => {
        tick(false);
        const day = NC.formatters.getLocalDateKey();
        downloadTextFile(`neon-chronos-backup-${day}.json`, storage.exportJsonBackup(), "application/json;charset=utf-8");
        features.unlockAchievement("backup_pro");
        ui.renderAchievements();
      });
    }

    if (dom.backupJsonUl && dom.backupJsonFile) {
      dom.backupJsonUl.addEventListener("click", () => dom.backupJsonFile.click());
      dom.backupJsonFile.addEventListener("change", () => {
        const file = dom.backupJsonFile.files && dom.backupJsonFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            storage.importJsonBackup(String(reader.result || ""));
            ui.resetCaches();
            tick(false);
            ui.applyTheme(state.meta.evolutionMode ? ui.getHighestUnlockedTheme().id : state.meta.theme);
            ui.applyDigitStyle();
            ui.applyAura();
            ui.applyFontScale();
            ui.activateTab(state.meta.pinnedTabs[0]);
            ui.applyLanguageUI();
            storage.save();
            if (dom.backupMsg) {
              dom.backupMsg.classList.remove("err");
              dom.backupMsg.textContent = tr("backup_loaded_ok");
            }
            dom.exportCodeEl.value = storage.buildTransferCode();
          } catch (err) {
            if (dom.backupMsg) {
              dom.backupMsg.classList.add("err");
              dom.backupMsg.textContent = err.message || tr("backup_loaded_err");
            }
          }
          dom.backupJsonFile.value = "";
        };
        reader.readAsText(file);
      });
    }

    if (dom.backupTxtDl) {
      dom.backupTxtDl.addEventListener("click", () => {
        tick(false);
        const day = NC.formatters.getLocalDateKey();
        downloadTextFile(`neon-chronos-archiv-${day}.txt`, storage.exportTextArchive(), "text/plain;charset=utf-8");
      });
    }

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
        ui.applyDigitStyle();
        ui.applyAura();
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

    // Chronos Wrapped Modal (#26)
    const openWrapped = () => {
      tick(false);
      ui.renderWrappedModal();
      if (dom.wrappedModal) dom.wrappedModal.classList.add("open");
    };
    if (dom.wrappedOpen) dom.wrappedOpen.addEventListener("click", openWrapped);
    if (dom.headerWrappedOpen) dom.headerWrappedOpen.addEventListener("click", openWrapped);
    if (dom.wrappedClose) dom.wrappedClose.addEventListener("click", () => dom.wrappedModal.classList.remove("open"));
    if (dom.wrappedModal) {
      dom.wrappedModal.addEventListener("click", (e) => {
        if (e.target === dom.wrappedModal) dom.wrappedModal.classList.remove("open");
      });
    }
    if (dom.wrappedDl) {
      dom.wrappedDl.addEventListener("click", () => {
        tick(false);
        card.downloadWrappedCard(dom.wrappedCanvas);
      });
    }

    // Tastaturkürzel-Modal (#29)
    if (dom.shortcutsOpen && dom.shortcutsModal) {
      dom.shortcutsOpen.addEventListener("click", () => dom.shortcutsModal.classList.add("open"));
    }
    if (dom.shortcutsClose && dom.shortcutsModal) {
      dom.shortcutsClose.addEventListener("click", () => dom.shortcutsModal.classList.remove("open"));
    }
    if (dom.shortcutsModal) {
      dom.shortcutsModal.addEventListener("click", (e) => {
        if (e.target === dom.shortcutsModal) dom.shortcutsModal.classList.remove("open");
      });
    }

    // Geheim-Terminal Modal (#5)
    if (dom.termOpen) {
      dom.termOpen.addEventListener("click", () => { if (cosmic) cosmic.openTerminal(); });
    }
    if (dom.termClose && dom.terminalModal) {
      dom.termClose.addEventListener("click", () => dom.terminalModal.classList.remove("open"));
    }
    if (dom.terminalModal) {
      dom.terminalModal.addEventListener("click", (e) => {
        if (e.target === dom.terminalModal) dom.terminalModal.classList.remove("open");
      });
    }

    // Versions-Badge (v1.05) & Changelog-Modal
    if (dom.versionBtn) {
      dom.versionBtn.addEventListener("click", () => ui.openChangelogModal());
    }
    if (dom.changelogClose) {
      dom.changelogClose.addEventListener("click", () => ui.closeChangelogModal());
    }
    if (dom.changelogModal) {
      dom.changelogModal.addEventListener("click", (e) => {
        if (e.target === dom.changelogModal) ui.closeChangelogModal();
      });
    }

    // Anleitung & 200-Module-Handbuch (A–Z)
    if (dom.guideOpen) {
      dom.guideOpen.addEventListener("click", () => ui.openGuideModal("intro"));
    }
    if (dom.guideClose) {
      dom.guideClose.addEventListener("click", () => ui.closeGuideModal());
    }
    if (dom.guideModal) {
      dom.guideModal.addEventListener("click", (e) => {
        if (e.target === dom.guideModal) ui.closeGuideModal();
      });
    }
    if (dom.guideTabIntroBtn) {
      dom.guideTabIntroBtn.addEventListener("click", () => ui.setGuideTab("intro"));
    }
    if (dom.guideTabAzBtn) {
      dom.guideTabAzBtn.addEventListener("click", () => ui.setGuideTab("az"));
    }
    if (dom.guideSearch) {
      dom.guideSearch.addEventListener("input", () => ui.setGuideSearch(dom.guideSearch.value));
    }
    if (dom.guideCatSelect) {
      dom.guideCatSelect.addEventListener("change", () => ui.setGuideCategory(dom.guideCatSelect.value));
    }
    if (dom.guideModSelect) {
      dom.guideModSelect.addEventListener("change", () => ui.selectGuideModule(dom.guideModSelect.value));
    }
    if (dom.guidePrevBtn) {
      dom.guidePrevBtn.addEventListener("click", () => ui.stepGuideModule(-1));
    }
    if (dom.guideNextBtn) {
      dom.guideNextBtn.addEventListener("click", () => ui.stepGuideModule(1));
    }

    // Gaming- vs. Klassik-Modus Umschalter
    const modeToggleBtn = document.getElementById("mode-toggle");
    if (modeToggleBtn) {
      modeToggleBtn.addEventListener("click", () => {
        state.meta.gamingMode = !state.meta.gamingMode;
        ui.applyGamingModeUI();
        storage.save();
      });
    }

    // Smartphone-Menü (klappt auf <= 640px die Steuerleiste ein/aus; Desktop 100 % unverändert)
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const headerControlsEl = document.getElementById("header-controls");
    const mobileRpgBtn = document.getElementById("mobile-rpg-btn");
    const mobileWorksBtn = document.getElementById("mobile-works-btn");
    const mobileLangBtn = document.getElementById("mobile-lang-btn");
    const closeMobileMenu = () => {
      if (headerControlsEl) headerControlsEl.classList.remove("mobile-open");
      if (mobileMenuToggle) {
        mobileMenuToggle.classList.remove("open");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      }
    };
    if (mobileMenuToggle && headerControlsEl) {
      mobileMenuToggle.addEventListener("click", () => {
        const isOpen = headerControlsEl.classList.toggle("mobile-open");
        mobileMenuToggle.classList.toggle("open", isOpen);
        mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }
    if (mobileRpgBtn && NC.rpgHub) {
      mobileRpgBtn.addEventListener("click", () => {
        if (!state.meta.gamingMode) return;
        closeMobileMenu();
        NC.rpgHub.openHub("overview");
      });
    }
    if (mobileWorksBtn && NC.rpgHub) {
      mobileWorksBtn.addEventListener("click", () => {
        if (!state.meta.gamingMode) return;
        closeMobileMenu();
        NC.rpgHub.openHub("works");
      });
    }
    if (mobileLangBtn && dom.langToggle) {
      mobileLangBtn.addEventListener("click", () => dom.langToggle.click());
    }
    ["card-open", "header-wrapped-open", "term-open", "guide-open", "shortcuts-open", "focus-toggle", "rpg-open", "works-open", "shop-open", "mode-toggle"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", closeMobileMenu);
    });

    // Eigenständiges Sternen-Shop-Fenster (jederzeit öffnend!)
    const shopModalEl = document.getElementById("shop-modal");
    const shopCloseBtn = document.getElementById("shop-close");
    ["shop-open", "audio-shop-jump", "challenges-shop-jump", "wallet-stars-btn"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => ui.openStarShop());
    });
    const walletCoinsBtn = document.getElementById("wallet-coins-btn");
    if (walletCoinsBtn && NC.rpgHub) {
      walletCoinsBtn.addEventListener("click", () => {
        if (!state.meta.gamingMode) return;
        NC.rpgHub.openHub("works");
      });
    }
    if (shopCloseBtn) shopCloseBtn.addEventListener("click", () => ui.closeStarShop());
    if (shopModalEl) {
      shopModalEl.addEventListener("click", (e) => {
        if (e.target === shopModalEl) ui.closeStarShop();
      });
    }

    // Chronos RPG & Spielstand-Hub (Paket A–C) + Direkt-Zugang 🕹️ SPIELE
    const rpgOpenBtn = document.getElementById("rpg-open");
    const worksOpenBtn = document.getElementById("works-open");
    const rpgCloseBtn = document.getElementById("rpg-close");
    const rpgModalEl = document.getElementById("rpg-modal");
    const timeCatchesBtn = document.getElementById("time-catches-btn");
    if (rpgOpenBtn && NC.rpgHub) {
      rpgOpenBtn.addEventListener("click", () => {
        if (!state.meta.gamingMode) return;
        NC.rpgHub.openHub("overview");
      });
    }
    if (worksOpenBtn && NC.rpgHub) {
      worksOpenBtn.addEventListener("click", () => {
        if (!state.meta.gamingMode) return;
        NC.rpgHub.openHub("works");
      });
    }
    if (timeCatchesBtn && NC.rpgHub) {
      timeCatchesBtn.addEventListener("click", () => {
        if (!state.meta.gamingMode) return;
        NC.rpgHub.openHub("stats");
      });
    }
    if (rpgCloseBtn && NC.rpgHub) {
      rpgCloseBtn.addEventListener("click", () => NC.rpgHub.closeHub());
    }
    if (rpgModalEl && NC.rpgHub) {
      rpgModalEl.addEventListener("click", (e) => {
        if (e.target === rpgModalEl) NC.rpgHub.closeHub();
      });
    }

    // Imposantes Triumph-Feier-Modal (nur für große Haupt-Aufgaben!)
    const triumphModalEl = document.getElementById("triumph-modal");
    const triumphCloseBtn = document.getElementById("triumph-close");
    const triumphOkBtn = document.getElementById("triumph-ok-btn");
    const triumphHubBtn = document.getElementById("triumph-hub-btn");
    const closeTriumph = () => { if (triumphModalEl) triumphModalEl.classList.remove("open"); };
    if (triumphCloseBtn) triumphCloseBtn.addEventListener("click", closeTriumph);
    if (triumphOkBtn) triumphOkBtn.addEventListener("click", closeTriumph);
    if (triumphHubBtn) {
      triumphHubBtn.addEventListener("click", () => {
        closeTriumph();
        if (NC.rpgHub && state.meta.gamingMode) NC.rpgHub.openHub("hall");
      });
    }
    if (triumphModalEl) {
      triumphModalEl.addEventListener("click", (e) => {
        if (e.target === triumphModalEl) closeTriumph();
      });
    }

    // Globale Tastaturkürzel (#29)
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (triumphModalEl && triumphModalEl.classList.contains("open")) closeTriumph();
        else if (shopModalEl && shopModalEl.classList.contains("open")) ui.closeStarShop();
        else if (rpgModalEl && rpgModalEl.classList.contains("open") && NC.rpgHub) NC.rpgHub.closeHub();
        else if (dom.changelogModal && dom.changelogModal.classList.contains("open")) ui.closeChangelogModal();
        else if (dom.guideModal && dom.guideModal.classList.contains("open")) ui.closeGuideModal();
        else if (dom.transferModal.classList.contains("open")) dom.transferModal.classList.remove("open");
        else if (dom.cardModal.classList.contains("open")) dom.cardModal.classList.remove("open");
        else if (dom.wrappedModal && dom.wrappedModal.classList.contains("open")) dom.wrappedModal.classList.remove("open");
        else if (dom.shortcutsModal && dom.shortcutsModal.classList.contains("open")) dom.shortcutsModal.classList.remove("open");
        else if (dom.terminalModal && dom.terminalModal.classList.contains("open")) dom.terminalModal.classList.remove("open");
        else if (ui.isModuleStageActive && ui.isModuleStageActive()) ui.setModuleStageMode(false);
        else if (focusActive) setFocusMode(false);
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }

      const k = e.key.toLowerCase();
      if (k === "f") {
        if (ui.isModuleStageActive && ui.isModuleStageActive()) ui.setModuleStageMode(false);
        setFocusMode(!focusActive);
      } else if (k === "e") {
        if (focusActive) setFocusMode(false);
        ui.setModuleStageMode(!(ui.isModuleStageActive && ui.isModuleStageActive()));
      } else if (k === "m") {
        const hasMix = Object.values(state.meta.audioMixer || {}).some(v => v > 0);
        if (state.meta.soundMode !== "off" || hasMix) {
          if (state.meta.soundMode !== "off") lastActiveSoundMode = state.meta.soundMode;
          state.meta.soundMode = "off";
          state.meta.ambientDrone = false;
          state.meta.audioMixer = { space: 0, rain: 0, ocean: 0, brown: 0 };
          audio.stopAllAmbient();
        } else {
          state.meta.soundMode = lastActiveSoundMode || "scifi";
          audio.ensureAudioContext();
          audio.playTickSound(state.meta.soundMode, true, state.meta.volume);
        }
        ui.renderAudioControls();
        storage.save();
      } else if (k >= "1" && k <= "5") {
        const idx = Number(k) - 1;
        const targetTab = state.meta.pinnedTabs[idx];
        if (targetTab) {
          if (!state.meta.extrasOpen) {
            state.meta.extrasOpen = true;
            ui.updateExtrasCollapseUI();
          }
          ui.activateTab(targetTab);
        }
      } else if (k === "6") {
        if (!state.meta.extrasOpen) {
          state.meta.extrasOpen = true;
          ui.updateExtrasCollapseUI();
        }
        ui.activateTab("modules");
      } else if (k === "c") {
        if (!state.meta.extrasOpen) {
          state.meta.extrasOpen = true;
          ui.updateExtrasCollapseUI();
        }
        ui.activateTab("capsule");
      } else if (k === "w") {
        openWrapped();
      } else if (k === "t") {
        if (cosmic) cosmic.openTerminal();
      } else if (k === "h") {
        if (dom.guideModal && dom.guideModal.classList.contains("open")) ui.closeGuideModal();
        else ui.openGuideModal();
      } else if (k === "g") {
        if (!state.meta.gamingMode) return;
        if (rpgModalEl && rpgModalEl.classList.contains("open") && NC.rpgHub) NC.rpgHub.closeHub();
        else if (NC.rpgHub) NC.rpgHub.openHub("overview");
      } else if (e.key === "?") {
        if (dom.shortcutsModal) dom.shortcutsModal.classList.toggle("open");
      }
    });

    // Komplett-Zurücksetzen (Werkszustand: Zähler, Statistik, Spielstand & localStorage komplett auf 0)
    dom.resetBtn.addEventListener("click", () => {
      if (!confirm(tr("confirm_reset"))) return;

      storage.resetCounterState();
      if (window.location && typeof window.location.reload === "function") {
        window.location.reload();
        return;
      }

      ui.resetCaches();
      ui.hideWelcomeBanner();
      ui.applyTheme("green");
      ui.renderMilestonesGrid();
      ui.renderRanksGrid();
      ui.renderGoals();
      ui.renderAll(false);
    });

    const onViewportChange = () => {
      ui.detectDevice();
      if (NC.i18n) NC.i18n.applyToDOM(document);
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
    if (games) games.init();
    if (plus) plus.init();
    if (cosmic) cosmic.init();
    if (NC.ext) NC.ext.onInit();

    let hiddenSince = null;
    let countAtHide = null;

    const countBeforeInitialTick = state.count;
    const initialAwaySec = (state.hasExistingSave && state.meta.lastVisibleTime)
      ? Math.floor((Date.now() - state.meta.lastVisibleTime) / 1000)
      : 0;

    dom.tabTickerToggle.checked = state.meta.tabTicker;
    ui.detectDevice();
    const initialThemeId = state.meta.evolutionMode
      ? ui.getHighestUnlockedTheme().id
      : (state.meta.autoTheme ? ui.getAutoThemeForHour(new Date().getHours()) : state.meta.theme);
    state.meta.theme = initialThemeId;
    ui.applyTheme(initialThemeId);
    ui.applyDigitStyle();
    ui.applyAura();
    ui.applyFontScale();
    ui.updateSeasonAtmosphere();
    if (state.meta.bgDesktop && state.meta.bgAnim && state.meta.bgAnim !== "none") {
      effects.setBackgroundMode(state.meta.bgAnim);
    }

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
    ui.applyGamingModeUI();
    ui.renderVersionBadge();
    if (state.meta.gamingMode && NC.rpg && NC.rpg.checkAeonUnlock) {
      setTimeout(() => NC.rpg.checkAeonUnlock(true), 600);
    }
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

        const hasMix = Object.values(state.meta.audioMixer || {}).some(v => v > 0);
        if (state.meta.ambientDrone || hasMix) {
          audio.ensureAudioContext();
          syncAllAudio();
        }

        world.syncVisualizerLoop();
        if (games) games.syncSniperLoop();
        if (cosmic) { cosmic.syncOrganismLoop(); cosmic.syncOrbitLoop(); }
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
