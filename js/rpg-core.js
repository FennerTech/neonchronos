/* ==========================================================================
   NEON CHRONOS – Chronos RPG Kern-Engine (Paket A Fundament)
   100 % lokal, unmanipulierbarer Sekundenzähler, automatische Persistenz
   im localStorage + Transfer-Code + JSON-Backup, erweiterbar für Paket B & C.
   ========================================================================== */
(function (NC) {
  "use strict";

  const CALENDAR_STAGES = [
    {
      id: "s1",
      key: "rpg_cal_s1",
      icon: "🌍",
      ids: [
        "cal_french_rev", "cal_13month", "cal_mars_darian", "cal_holocene",
        "cal_roman_auc", "cal_discordian", "cal_japanese_era", "cal_hebrew",
        "cal_islamic", "cal_chinese", "cal_celtic_wheel", "cal_iso_week",
        "cal_fibonacci_clock", "cal_weekday_oracle"
      ]
    },
    {
      id: "s2",
      key: "rpg_cal_s2",
      icon: "🏛️",
      ids: [
        "cal_julian_old", "cal_egyptian", "cal_attic", "cal_babylonian",
        "cal_aztec", "cal_byzantine", "cal_icelandic", "cal_soviet_rev",
        "cal_swedish_1712", "cal_inca"
      ]
    },
    {
      id: "s3",
      key: "rpg_cal_s3",
      icon: "🪷",
      ids: [
        "cal_persian", "cal_ethiopian", "cal_coptic", "cal_indian_saka",
        "cal_vikram_samvat", "cal_thai_buddhist", "cal_taiwan_minguo",
        "cal_bahai", "cal_armenian", "cal_korean_dangi"
      ]
    },
    {
      id: "s4",
      key: "rpg_cal_s4",
      icon: "📐",
      ids: [
        "cal_world_achelis", "cal_hanke_henry", "cal_symmetry454", "cal_pax",
        "cal_positivist", "cal_tranquility", "cal_metric_decades", "cal_solstice",
        "cal_retail_445", "cal_14_patterns"
      ]
    },
    {
      id: "s5",
      key: "rpg_cal_s5",
      icon: "🛰️",
      ids: [
        "cal_gps_week", "cal_sidereal", "cal_lilian", "cal_rata_die",
        "cal_excel_filetime", "cal_jovian_saturn", "cal_venus_mercury",
        "cal_nakshatras", "cal_solar_cycle", "cal_geologic"
      ]
    },
    {
      id: "s6",
      key: "rpg_cal_s6",
      icon: "🏆",
      ids: [
        "cal_shire", "cal_galactic", "cal_eternal_sept", "cal_gaming_time",
        "cal_hekatontad", "cal_liturgical", "cal_bauernregeln", "cal_brueckentage",
        "cal_ogham_trees", "cal_master_compare"
      ]
    }
  ];

  // 20 kostenlose Jahreszeiten-Pass-Belohnungen
  const SEASON_TIERS = Array.from({ length: 20 }, (_, i) => {
    const tier = i + 1;
    const needXp = tier * 50;
    if (tier === 20) return { tier, needXp, type: "crest", stars: 25, boosters: 2 };
    if (tier % 5 === 0) return { tier, needXp, type: "booster", amount: 1 };
    if (tier % 2 === 0) return { tier, needXp, type: "essence", amount: 15 + tier * 2 };
    return { tier, needXp, type: "stars", amount: 3 + Math.floor(tier / 4) };
  });

  const extraTabs = [];

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function getCurrentSeasonInfo() {
    const d = new Date();
    const y = d.getFullYear(), m = d.getMonth();
    let code = "winter", labelKey = "rpg_sea_winter";
    if (m >= 2 && m <= 4) { code = "spring"; labelKey = "rpg_sea_spring"; }
    else if (m >= 5 && m <= 7) { code = "summer"; labelKey = "rpg_sea_summer"; }
    else if (m >= 8 && m <= 10) { code = "autumn"; labelKey = "rpg_sea_autumn"; }
    return { key: `${y}-${code}`, code, labelKey };
  }

  function ensureData() {
    if (!NC.state.meta.rpg || typeof NC.state.meta.rpg !== "object") {
      NC.state.meta.rpg = {};
    }
    const r = NC.state.meta.rpg;
    if (!Number.isFinite(r.xp) || r.xp < 0) r.xp = 0;
    if (!Number.isFinite(r.essence) || r.essence < 0) r.essence = 0;
    if (!r.discovered || typeof r.discovered !== "object") r.discovered = {};
    if (!r.catCrowns || typeof r.catCrowns !== "object") r.catCrowns = {};
    if (!r.calStamps || typeof r.calStamps !== "object") r.calStamps = {};
    if (!r.pet || typeof r.pet !== "object") {
      r.pet = { species: "fox", name: "", affection: 0, lastPetDay: null, feedsToday: 0 };
    }
    if (!["fox", "owl", "dragon"].includes(r.pet.species)) r.pet.species = "fox";
    if (typeof r.pet.name !== "string") r.pet.name = "";
    if (!Number.isFinite(r.pet.affection)) r.pet.affection = 0;

    const curSeason = getCurrentSeasonInfo();
    if (!r.season || typeof r.season !== "object") {
      r.season = { key: curSeason.key, xp: 0, claimed: {}, badges: {} };
    }
    if (!r.season.badges || typeof r.season.badges !== "object") r.season.badges = {};
    if (r.season.key !== curSeason.key) {
      r.season.key = curSeason.key;
      r.season.xp = 0;
      r.season.claimed = {};
    }
    if (!Number.isFinite(r.season.xp)) r.season.xp = 0;
    if (!r.season.claimed || typeof r.season.claimed !== "object") r.season.claimed = {};

    // Saubere Felder für Paket B & C (schon jetzt mitgespeichert!)
    if (!Number.isFinite(r.towerFloor) || r.towerFloor < 1) r.towerFloor = 1;
    if (!r.bossDefeated || typeof r.bossDefeated !== "object") r.bossDefeated = {};
    if (!r.dailyMedals || typeof r.dailyMedals !== "object") r.dailyMedals = {};
    if (!r.skills || typeof r.skills !== "object") r.skills = {};
    if (!r.cards || typeof r.cards !== "object") r.cards = {};
    if (!Number.isFinite(r.boosters) || r.boosters < 0) r.boosters = 2; // 2 Gratis-Start-Booster!
    if (!Number.isFinite(r.dust) || r.dust < 0) r.dust = 0;
    if (!Number.isFinite(r.mysteryChapter) || r.mysteryChapter < 0) r.mysteryChapter = 0;
    if (!r.mysterySolved || typeof r.mysterySolved !== "object") r.mysterySolved = {};
    if (typeof r.cometsEnabled !== "boolean") r.cometsEnabled = true;
    if (!Number.isFinite(r.cometsCaught) || r.cometsCaught < 0) r.cometsCaught = 0;
    if (!r.trophies || typeof r.trophies !== "object") r.trophies = {};

    return r;
  }

  // Spieler-Level 1–100 (sanfte, langfristig motivierende Kurve)
  function xpNeededForLevel(lvl) {
    if (lvl <= 1) return 0;
    // Kumulative XP: Lv 2 = 100, Lv 10 = ~1.600, Lv 50 = ~30.000, Lv 100 = ~125.000
    return Math.floor(45 * (lvl - 1) + 12 * (lvl - 1) * (lvl - 1));
  }

  function getLevelInfo() {
    const r = ensureData();
    let level = 1;
    while (level < 100 && r.xp >= xpNeededForLevel(level + 1)) {
      level++;
    }
    const base = xpNeededForLevel(level);
    const next = level < 100 ? xpNeededForLevel(level + 1) : base;
    const span = Math.max(1, next - base);
    const pct = level >= 100 ? 100 : Math.min(100, Math.max(0, ((r.xp - base) / span) * 100));
    return { level, xp: r.xp, inLevel: r.xp - base, span, next, pct };
  }

  function getRelicXpBonusPct() {
    const relics = (NC.state && NC.state.meta && NC.state.meta.relics) || {};
    return Object.keys(relics).length * 2;
  }

  function addRewards({ xp = 0, essence = 0, stars = 0, seasonXp = 0, boosters = 0, silent = false } = {}) {
    const r = ensureData();
    const beforeLvl = getLevelInfo().level;

    // Boni aus Fähigkeitenbaum (Paket B) + Relikt-Sammlung (+2 % XP je Relikt)
    const expBonus = (r.skills && r.skills.exp_xp ? 1.2 : 1) * (1 + getRelicXpBonusPct() / 100);
    const essBonus = r.skills && r.skills.exp_ess ? 1.25 : 1;
    const seaBonus = r.skills && r.skills.cos_sea ? 1.3 : 1;
    const finalXp = Math.round(xp * expBonus);
    const finalEss = Math.round(essence * essBonus);
    const finalSea = Math.round(seasonXp * seaBonus);

    r.xp += Math.max(0, finalXp);
    r.essence += Math.max(0, finalEss);
    r.season.xp += Math.max(0, finalSea);
    r.boosters += Math.max(0, Math.round(boosters));
    if (stars > 0 && NC.state.meta.challenges) {
      NC.state.meta.challenges.stars = (NC.state.meta.challenges.stars || 0) + Math.round(stars);
    }

    const afterLvl = getLevelInfo().level;
    if (afterLvl > beforeLvl && !silent && NC.ui && NC.ui.showToast) {
      NC.ui.showToast({
        icon: "⬆",
        kicker: tr("rpg_lvl_up_kicker"),
        title: tr("rpg_lvl_up_title", { lvl: afterLvl }),
        gold: true
      });
    }
    NC.storage.save();
    return { beforeLvl, afterLvl };
  }

  // Entdecker-Pass + 64-Kalender-Reise automatisch bei jedem Modul-Besuch!
  function recordModuleVisit(modId) {
    if (!NC.state || !NC.state.meta || !NC.state.meta.gamingMode) return false;
    if (!modId || modId === "modules") return false;
    const def = NC.features && NC.features.getModuleDef(modId);
    if (!def) return false;
    const r = ensureData();
    if (r.discovered[modId]) return false;

    r.discovered[modId] = Date.now();
    addRewards({ xp: 15, essence: 5, seasonXp: 10, silent: false });

    // Prüfe Kategorie-Krone
    const catMods = NC.config.MODULES.filter(m => m.cat === def.cat);
    if (catMods.length > 0 && !r.catCrowns[def.cat] && catMods.every(m => r.discovered[m.id])) {
      r.catCrowns[def.cat] = Date.now();
      r.trophies["crown_" + def.cat] = Date.now();
      addRewards({ xp: 100, essence: 25, stars: 10, seasonXp: 40, silent: true });
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({
          icon: "👑",
          kicker: tr("rpg_exp_crown_done"),
          title: tr("rpg_exp_crown_toast", { cat: tr("mod_cat_" + def.cat) }),
          gold: true
        });
      }
    }

    // Prüfe 64-Kalender-Reisepass-Stempel
    for (const st of CALENDAR_STAGES) {
      if (!r.calStamps[st.id] && st.ids.every(id => r.discovered[id])) {
        r.calStamps[st.id] = Date.now();
        r.trophies["cal_" + st.id] = Date.now();
        addRewards({ xp: 120, essence: 30, stars: 12, seasonXp: 50, boosters: 1, silent: true });
        if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({
            icon: "🛂",
            kicker: tr("rpg_cal_stamped"),
            title: tr("rpg_cal_stamp_toast", { stage: tr(st.key) }),
            gold: true
          });
        }
      }
    }

    NC.storage.save();
    return true;
  }

  function getPetEvolution() {
    const r = ensureData();
    const lvl = getLevelInfo().level;
    const pts = lvl * 15 + (r.pet.affection || 0);
    let stage = 1;
    if (pts >= 600) stage = 5;
    else if (pts >= 320) stage = 4;
    else if (pts >= 150) stage = 3;
    else if (pts >= 50) stage = 2;
    return { stage, pts };
  }

  function petCompanion() {
    const r = ensureData();
    const today = NC.formatters ? NC.formatters.getLocalDateKey() : new Date().toISOString().slice(0, 10);
    if (r.pet.lastPetDay === today) return false;
    const mult = r.skills && r.skills.cos_pet ? 1.5 : 1;
    r.pet.lastPetDay = today;
    r.pet.affection += Math.round(15 * mult);
    addRewards({ xp: 15, essence: 5, seasonXp: 15 });
    return true;
  }

  function feedCompanion() {
    const r = ensureData();
    if (r.essence < 10) return false;
    const mult = r.skills && r.skills.cos_pet ? 1.5 : 1;
    r.essence -= 10;
    r.pet.affection += Math.round(25 * mult);
    addRewards({ xp: 30, seasonXp: 20 });
    return true;
  }

  function getSeasonTier() {
    const r = ensureData();
    let unlocked = 0;
    for (const t of SEASON_TIERS) {
      if (r.season.xp >= t.needXp) unlocked = t.tier;
    }
    return unlocked;
  }

  function claimSeasonTier(tierNum) {
    const r = ensureData();
    const def = SEASON_TIERS.find(t => t.tier === tierNum);
    if (!def || r.season.xp < def.needXp || r.season.claimed[String(tierNum)]) return false;
    r.season.claimed[String(tierNum)] = true;
    if (def.type === "stars") addRewards({ stars: def.amount, silent: true });
    else if (def.type === "essence") addRewards({ essence: def.amount, silent: true });
    else if (def.type === "booster") addRewards({ boosters: def.amount, silent: true });
    else if (def.type === "crest") {
      r.season.badges[r.season.key] = Date.now();
      r.trophies["season_" + r.season.key] = Date.now();
      addRewards({ stars: def.stars, boosters: def.boosters, silent: true });
    }
    NC.storage.save();
    return true;
  }

  function claimAllSeasonTiers() {
    let count = 0;
    for (const t of SEASON_TIERS) {
      if (claimSeasonTier(t.tier)) count++;
    }
    return count;
  }

  function registerTab(def) {
    if (!def || !def.id || extraTabs.some(t => t.id === def.id)) return;
    extraTabs.push(def);
  }

  function getExtraTabs() {
    return extraTabs.slice();
  }

  NC.rpg = {
    CALENDAR_STAGES,
    SEASON_TIERS,
    ensureData,
    getCurrentSeasonInfo,
    getLevelInfo,
    getRelicXpBonusPct,
    addRewards,
    recordModuleVisit,
    getPetEvolution,
    petCompanion,
    feedCompanion,
    getSeasonTier,
    claimSeasonTier,
    claimAllSeasonTiers,
    registerTab,
    getExtraTabs
  };
})(window.NeonChronos = window.NeonChronos || {});
