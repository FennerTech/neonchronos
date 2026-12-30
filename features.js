/* ==========================================================================
   NEON CHRONOS – Kern-Spiellogik: 5+1 Tabs, Ränge, Muster, Ziele, Orakel, Erfolge
   ========================================================================== */
(function (NC) {
  "use strict";

  const {
    MODULES,
    DEFAULT_PINNED_TABS,
    MAX_PINNED_TABS,
    RANKS,
    ACHIEVEMENTS,
    CATCH_WINDOW_MS
  } = NC.config;
  const { findCrossedPatterns } = NC.radar;

  const STATUS_PRIORITY = { bg: 1, seen: 2, caught: 3 };
  let activeCatch = null;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function locNum(n) {
    return NC.formatters ? NC.formatters.formatNumber(n) : n.toLocaleString("de-DE");
  }

  // ====================
  // LOKALISIERTE NAMENS-HELFER
  // ====================
  function getModuleDef(id) {
    return MODULES.find(m => m.id === id) || null;
  }

  function getModuleName(id) {
    const def = getModuleDef(id);
    return def ? tr(def.nameKey) : id;
  }

  function translatePatternType(rawType) {
    const key = "pat_" + String(rawType).replace(/[-\s]+/g, "_");
    const translated = tr(key);
    return translated !== key ? translated : rawType;
  }

  function translateNextPatternLabel(rawLabel) {
    const map = {
      "Schnapszahl": "pat_next_repdigit",
      "Zweierpotenz": "pat_next_pow2",
      "Palindrom": "pat_next_pal",
      "Runde Marke": "pat_next_round"
    };
    return map[rawLabel] ? tr(map[rawLabel]) : rawLabel;
  }

  function getRankName(rank) { return tr("rank_" + rank.id); }
  function getRankReq(rank) { return tr("rank_req_" + rank.id); }

  function getMilestoneLabel(milestone) {
    const key = "ms_" + milestone.target.toString();
    const res = tr(key);
    return res !== key ? res : tr("ms_dyn_suffix", { val: locNum(milestone.target) });
  }

  function getAchievementText(ach) {
    return {
      title: tr(`ach_${ach.id}_t`),
      desc: tr(`ach_${ach.id}_d`),
      hint: tr(`ach_${ach.id}_h`)
    };
  }

  // ====================
  // 5+1 TAB-VERWALTUNG (FAVORIT = TAB 1)
  // ====================
  function pinModule(id) {
    if (!getModuleDef(id)) return false;
    const pinned = NC.state.meta.pinnedTabs;
    if (pinned.includes(id)) return false;

    if (pinned.length < MAX_PINNED_TABS) {
      pinned.push(id);
    } else {
      pinned[MAX_PINNED_TABS - 1] = id;
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({
          icon: "⊞",
          kicker: tr("tab_modules_btn"),
          title: tr("mod_replaced_toast", { name: getModuleName(id) })
        });
      }
    }
    NC.storage.save();
    return true;
  }

  function unpinModule(id) {
    const pinned = NC.state.meta.pinnedTabs;
    const idx = pinned.indexOf(id);
    if (idx === -1) return false;
    if (pinned.length <= 1) {
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({ icon: "!", kicker: tr("tab_modules_btn"), title: tr("mod_min_one_toast") });
      }
      return false;
    }
    pinned.splice(idx, 1);
    NC.storage.save();
    return true;
  }

  function setFavoriteModule(id) {
    if (!getModuleDef(id)) return false;
    const pinned = NC.state.meta.pinnedTabs;
    const idx = pinned.indexOf(id);
    if (idx !== -1) {
      pinned.splice(idx, 1);
    } else if (pinned.length >= MAX_PINNED_TABS) {
      pinned.pop();
    }
    pinned.unshift(id);
    NC.storage.save();

    if (NC.ui && NC.ui.showToast) {
      NC.ui.showToast({
        icon: "★",
        kicker: tr("mod_slot_fav"),
        title: tr("mod_fav_toast", { name: getModuleName(id) }),
        gold: true
      });
    }
    return true;
  }

  function movePinnedModule(id, dir) {
    const pinned = NC.state.meta.pinnedTabs;
    const idx = pinned.indexOf(id);
    if (idx === -1) return false;
    const target = idx + dir;
    if (target < 0 || target >= pinned.length) return false;
    const tmp = pinned[target];
    pinned[target] = pinned[idx];
    pinned[idx] = tmp;
    NC.storage.save();
    return true;
  }

  function placeModuleAtSlot(id, targetIdx) {
    if (!getModuleDef(id)) return false;
    const slot = Math.max(0, Math.min(MAX_PINNED_TABS - 1, Number(targetIdx) || 0));
    const pinned = NC.state.meta.pinnedTabs;
    const oldIdx = pinned.indexOf(id);

    if (oldIdx !== -1) {
      const dest = Math.min(slot, pinned.length - 1);
      if (oldIdx === dest) return false;
      const tmp = pinned[dest];
      pinned[dest] = pinned[oldIdx];
      pinned[oldIdx] = tmp;
      NC.storage.save();
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({
          icon: dest === 0 ? "★" : "⇄",
          kicker: dest === 0 ? tr("mod_slot_fav") : tr("mod_slot_num", { num: dest + 1 }),
          title: tr("mod_dnd_swap_toast"),
          gold: dest === 0
        });
      }
      return true;
    }

    if (slot < pinned.length) {
      pinned[slot] = id;
    } else {
      pinned.push(id);
    }
    const finalSlot = pinned.indexOf(id) + 1;
    NC.storage.save();
    if (NC.ui && NC.ui.showToast) {
      NC.ui.showToast({
        icon: finalSlot === 1 ? "★" : "⊞",
        kicker: finalSlot === 1 ? tr("mod_slot_fav") : tr("mod_slot_num", { num: finalSlot }),
        title: tr("mod_dnd_toast", { name: getModuleName(id), slot: finalSlot }),
        gold: finalSlot === 1
      });
    }
    return true;
  }

  function resetPinnedModules() {
    NC.state.meta.pinnedTabs = DEFAULT_PINNED_TABS.slice();
    NC.storage.save();
    if (NC.ui && NC.ui.showToast) {
      NC.ui.showToast({ icon: "↺", kicker: tr("tab_modules_btn"), title: tr("mod_reset_toast") });
    }
  }

  // ====================
  // CHRONOS-RÄNGE
  // ====================
  function getCurrentRank(countBig) {
    const c = countBig !== undefined ? countBig : NC.state.count;
    let best = RANKS[0];
    for (const r of RANKS) {
      if (c >= r.minSec) best = r;
    }
    return best;
  }

  function getRankIndex(rankId) {
    return RANKS.findIndex(r => r.id === rankId);
  }

  function checkRankUp(notify = true) {
    if (!NC.state.meta.gamingMode) return false;
    const current = getCurrentRank(NC.state.count);
    const prevIdx = getRankIndex(NC.state.meta.highestRankId);
    const currIdx = getRankIndex(current.id);

    if (currIdx > prevIdx) {
      NC.state.meta.highestRankId = current.id;
      if (notify && prevIdx >= 0) {
        const rName = getRankName(current);
        const rReq = getRankReq(current);
        if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({
            icon: current.symbol,
            kicker: tr("toast_rank_kicker"),
            title: rName,
            desc: tr("toast_rank_desc", { name: rName, req: rReq }),
            gold: true
          });
        }
        if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 52 });
        if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      }
      return true;
    }
    return false;
  }

  // ====================
  // GEHEIM-ERFOLGE (ACHIEVEMENTS)
  // ====================
  function unlockAchievement(id, silent = false) {
    if (!NC.state.meta.gamingMode) return false;
    const def = ACHIEVEMENTS.find(a => a.id === id);
    if (!def) return false;
    if (NC.state.meta.achievements[id]) return false;

    NC.state.meta.achievements[id] = Date.now();
    NC.storage.save();

    if (!silent) {
      const txt = getAchievementText(def);
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({
          icon: def.icon,
          kicker: tr("toast_ach_kicker"),
          title: txt.title,
          desc: txt.desc,
          gold: true
        });
      }
      if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 40 });
      if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      if (NC.ui && NC.ui.renderAchievements) NC.ui.renderAchievements();
    }
    return true;
  }

  function evaluateAchievements(extra = {}) {
    if (!NC.state.meta.gamingMode) return;
    const { count, meta } = NC.state;

    if (count >= 60n) unlockAchievement("first_minute");

    if (!document.hidden) {
      const hour = new Date().getHours();
      if (hour >= 2 && hour < 5) unlockAchievement("night_owl");
      if (hour >= 5 && hour < 8) unlockAchievement("early_bird");
    }

    if (extra.awaySeconds >= 86400) unlockAchievement("time_traveler");
    if (extra.awaySeconds >= 604800) unlockAchievement("deep_sleeper");

    if (meta.snapshots.length >= 5) unlockAchievement("archivist");
    if (meta.patternLog.length >= 5) unlockAchievement("pattern_master");
    if (meta.stats.currentStreak >= 7 || meta.stats.bestStreak >= 7) unlockAchievement("streak_week");
    if (meta.customGoals.some(g => g.completedAt)) unlockAchievement("goal_setter");
  }

  // ====================
  // MUSTER-ARCHIV & LIVE-FANG
  // ====================
  function recordPattern(valueBigInt, type, status) {
    const valueStr = valueBigInt.toString();
    const log = NC.state.meta.patternLog;
    const existing = log.find(item => item.valueStr === valueStr);

    if (existing) {
      if (STATUS_PRIORITY[status] > STATUS_PRIORITY[existing.status]) {
        existing.status = status;
        existing.timestamp = Date.now();
        return true;
      }
      return false;
    }

    log.unshift({ valueStr, type, timestamp: Date.now(), status });
    if (log.length > 200) log.length = 200;
    return true;
  }

  function openCatchWindow(valueBigInt, type) {
    const valueStr = valueBigInt.toString();
    const existing = NC.state.meta.patternLog.find(p => p.valueStr === valueStr);
    if (existing && existing.status === "caught") return;
    activeCatch = { valueStr, type, expiresAt: Date.now() + CATCH_WINDOW_MS };
  }

  function getActiveCatch() {
    if (!activeCatch) return null;
    if (Date.now() > activeCatch.expiresAt) {
      activeCatch = null;
      return null;
    }
    return activeCatch;
  }

  function catchActivePattern() {
    const current = getActiveCatch();
    if (!current) return null;

    recordPattern(BigInt(current.valueStr), current.type, "caught");
    const caught = { ...current };
    activeCatch = null;

    unlockAchievement("pattern_catcher");
    if (NC.rpg && NC.rpg.recordTimeCatch) NC.rpg.recordTimeCatch("pattern");
    if (NC.world && NC.world.recordChallengeEvent) NC.world.recordChallengeEvent("capture");
    evaluateAchievements();
    NC.storage.save();

    if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 55 });
    if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
    if (NC.ui && NC.ui.showToast) {
      NC.ui.showToast({
        icon: "★",
        kicker: tr("toast_catch_kicker"),
        title: `${translatePatternType(caught.type)} ${locNum(BigInt(caught.valueStr))}`,
        desc: tr("toast_catch_desc"),
        gold: true
      });
    }
    return caught;
  }

  function recordBackgroundPatterns(prevCount, newCount) {
    if (!NC.state.meta.gamingMode) return 0;
    if (newCount <= prevCount) return 0;
    const crossed = findCrossedPatterns(prevCount, newCount, 12);
    let added = 0;
    for (const p of crossed) {
      if (recordPattern(p.value, p.type, "bg")) added++;
    }
    if (added > 0) evaluateAchievements();
    return added;
  }

  // ====================
  // PERSÖNLICHE ZIELE (CUSTOM GOALS)
  // ====================
  function addGoal({ title, mode, targetCountStr, targetTimestamp }) {
    const cleanTitle = (title || "").trim() || tr("goal_default_name");
    const goal = {
      id: "g-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      title: cleanTitle.slice(0, 60),
      mode: mode === "date" ? "date" : "seconds",
      targetCountStr: String(targetCountStr),
      targetTimestamp: Number.isFinite(targetTimestamp) ? targetTimestamp : null,
      createdAt: Date.now(),
      createdCountStr: NC.state.count.toString(),
      completedAt: BigInt(targetCountStr) <= NC.state.count ? Date.now() : null
    };

    NC.state.meta.customGoals.unshift(goal);
    if (NC.state.meta.customGoals.length > 50) NC.state.meta.customGoals.length = 50;
    NC.storage.save();
    return goal;
  }

  function deleteGoal(id) {
    NC.state.meta.customGoals = NC.state.meta.customGoals.filter(g => g.id !== id);
    NC.storage.save();
  }

  function checkGoalsCompletion(notify = true) {
    const count = NC.state.count;
    let changed = false;

    for (const g of NC.state.meta.customGoals) {
      if (!g.completedAt && count >= BigInt(g.targetCountStr)) {
        g.completedAt = Date.now();
        changed = true;
        if (NC.world && NC.world.recordChallengeEvent) NC.world.recordChallengeEvent("goal");
        if (notify) {
          if (NC.ui && NC.ui.showToast) {
            NC.ui.showToast({
              icon: "⚑",
              kicker: tr("toast_goal_done_kicker"),
              title: g.title,
              desc: tr("toast_goal_done_desc", { val: locNum(BigInt(g.targetCountStr)) }),
              gold: true
            });
          }
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 50 });
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
        }
        unlockAchievement("goal_setter");
      }
    }

    if (changed) NC.storage.save();
    return changed;
  }

  // ====================
  // ZEITREISE-ORAKEL
  // ====================
  function calcDateForTargetCount(targetBig) {
    const now = Date.now();
    const diffSec = targetBig - NC.state.count;
    const diffMs = Number(diffSec) * 1000;
    const validDate = Number.isFinite(diffMs) && Math.abs(diffMs) < 8.6e15;
    return {
      reached: diffSec <= 0n,
      diffSec: diffSec < 0n ? -diffSec : diffSec,
      targetDateMs: validDate ? now + diffMs : null
    };
  }

  function calcCountForTargetDate(dateMs) {
    const now = Date.now();
    const diffSecNum = Math.round((dateMs - now) / 1000);
    const diffSec = BigInt(diffSecNum);
    const est = NC.state.count + diffSec;
    return {
      isPast: diffSecNum < 0,
      diffSec: diffSec < 0n ? -diffSec : diffSec,
      estimatedCount: est < 0n ? 0n : est
    };
  }

  NC.features = {
    getModuleDef,
    getModuleName,
    pinModule,
    unpinModule,
    setFavoriteModule,
    movePinnedModule,
    placeModuleAtSlot,
    resetPinnedModules,
    translatePatternType,
    translateNextPatternLabel,
    getRankName,
    getRankReq,
    getMilestoneLabel,
    getAchievementText,
    getCurrentRank,
    checkRankUp,
    unlockAchievement,
    evaluateAchievements,
    recordPattern,
    openCatchWindow,
    getActiveCatch,
    catchActivePattern,
    recordBackgroundPatterns,
    addGoal,
    deleteGoal,
    checkGoalsCompletion,
    calcDateForTargetCount,
    calcCountForTargetDate
  };
})(window.NeonChronos = window.NeonChronos || {});
