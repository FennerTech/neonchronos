/* ==========================================================================
   NEON CHRONOS – Chronos-Werk (Paket 1 · v1.20)
   Eigenständige Spielwelt im 🎮 SPIELSTAND:
   - Neue Währung: 🪙 Chrono-Münzen (eintauschbar in ★ Chronos-Sterne: 100 🪙 -> 1 ★)
   - Ausbalancierte Offline-Automatisierung (kleiner Ertrag bei Abwesenheit, max. 24h)
   - 1) 🌱 Zeit-Treibhaus (Echtzeit-Pflanzenzucht auf bis zu 9 Beeten)
   - 2) ⚡ Takt-Schmiede (Präzisions-Taktpresse mit Combo, Fieber & Upgrades)
   ========================================================================== */
(function (NC) {
  "use strict";

  NC.langs = NC.langs || { de: {}, en: {} };

  Object.assign(NC.langs.de, {
    cw_tab: "⚙️ CHRONOS-WERK",
    cw_title: "CHRONOS-WERK · PRODUKTION & SPIELWELT",
    cw_desc: "Verdiene hier 🪙 Chrono-Münzen, baue sanfte Offline-Automaten auf und tausche deine Münzen in ★ Chronos-Sterne für den Sternen-Shop um!",
    cw_coins_lbl: "CHRONO-MÜNZEN",
    cw_tip_coins: "🪙 Chrono-Münzen: Verdient im Chronos-Werk – im Sternen-Shop mit Schieberegler in ★ Sterne umtauschbar!",
    cw_rate_lbl: "Offline-Zubrot: {rate} 🪙/Std. (max. 12 Std. Speicher)",
    cw_go_shop_ex: "★ IM STERNEN-SHOP WECHSELN →",
    cw_exchange_title: "🪙 → ★ WÄHRUNGSTAUSCH (100 🪙 = +1 ★)",
    cw_ex_slider_info: "{coins} 🪙 → +{stars} ★",
    cw_ex_btn: "★ +{stars} EINTAUSCHEN",
    cw_ex_max: "MAX",
    cw_ex_need_more: "Noch {need} 🪙 bis zum nächsten ★ (aktuell: {coins} 🪙)",
    cw_ex_ok: "Eingetauscht: +{s} ★ Chronos-Sterne!",
    cw_ex_low: "Noch nicht genug 🪙 Chrono-Münzen!",
    cw_offline_ready: "⏳ Während deiner Abwesenheit ({time}) produziert: +{coins} 🪙",
    cw_offline_claim: "ERTRAG ABHOLEN",
    cw_offline_claimed: "+{coins} 🪙 Offline-Ertrag eingesammelt!",
    cw_sub_greenhouse: "🌱 ZEIT-TREIBHAUS",
    cw_sub_forge: "⚡ TAKT-SCHMIEDE",
    cw_sub_auto: "⚙️ AUTOMATISIERUNG",
    cw_sub_soon: "🌊 ZEITSTROM & 🛡️ WACHT (BALD)",

    // Zeit-Treibhaus
    cw_gh_title: "🌱 ZEIT-TREIBHAUS (ECHTZEIT-PFLANZEN)",
    cw_gh_desc: "Pflanze seltene Zeit-Flora – sie wächst in echter Zeit weiter (auch offline!) und belohnt dich bei der Ernte mit 🪙 Chrono-Münzen & XP.",
    cw_gh_seed_lbl: "SAATGUT WÄHLEN:",
    cw_gh_plant_btn: "PFLANZEN",
    cw_gh_harvest_btn: "✨ ERNTEN (+{coins} 🪙)",
    cw_gh_harvest_all: "✨ ALLE REIFEN ERNTEN ({n})",
    cw_gh_empty: "Leeres Beet · Klicke zum Pflanzen",
    cw_gh_growing: "Wächst … noch {left}",
    cw_gh_ready: "✓ ERNTEREIF!",
    cw_gh_unlock_plot: "🔓 BEET #{n} FREISCHALTEN ({cost} 🪙)",
    cw_gh_s_clover: "Sekunden-Klee",
    cw_gh_s_mint: "Minuten-Minze",
    cw_gh_s_orchid: "Stunden-Orchidee",
    cw_gh_s_sun: "Tages-Sonne",
    cw_gh_s_moon: "Mond-Lilie",
    cw_gh_s_aeon: "Äonen-Bonsai",
    cw_gh_toast: "{icon} {name} geerntet: +{coins} 🪙 · +{xp} XP",

    // Takt-Schmiede
    cw_fg_title: "⚡ TAKT-SCHMIEDE (PRÄZISIONS-PRESSE)",
    cw_fg_desc: "So geht’s: Der weiße Leucht-Zeiger pendelt ständig von links nach rechts und zurück. Klicke genau dann auf „⚡ JETZT PRÄGEN!“ (oder direkt in den Balken), wenn der Zeiger im grünen Feld („GUT“) oder in der goldenen Mitte („★ PERFEKT“) steht! Treffer in Serie bauen deine Combo auf – ab Combo ×5 startet der 🔥 2×-Fiebermodus.",
    cw_fg_zone_good: "GUT",
    cw_fg_zone_perf: "★ PERFEKT",
    cw_fg_hit_btn: "⚡ JETZT PRÄGEN!",
    cw_fg_hint_idle: "Warte, bis der weiße Zeiger die goldene Mitte erreicht – dann klicken!",
    cw_fg_combo: "COMBO",
    cw_fg_fever: "🔥 FIEBER 2×",
    cw_fg_best: "BESTE COMBO",
    cw_fg_perfect: "✦ PERFEKT! +{coins} 🪙 geprägt (Combo ×{c})",
    cw_fg_good: "✓ GUT! +{coins} 🪙 geprägt (Combo ×{c})",
    cw_fg_miss: "✕ DANEBEN – triff die grüne/goldene Mitte! (+{coins} 🪙 · Combo zurückgesetzt)",
    cw_fg_up_title: "SCHMIEDE-UPGRADES",
    cw_fg_u_zone: "Präzisions-Amboß (breitere Gold-Zone)",
    cw_fg_u_yield: "Münz-Präger (+🪙 pro Treffer)",
    cw_fg_u_fever: "Fieber-Spule (höherer Combo-Bonus)",
    cw_fg_max: "MAXIMAL",

    // Automatisierung
    cw_au_title: "⚙️ SANFTES OFFLINE-ZUBROT",
    cw_au_desc: "Investiere 🪙 Chrono-Münzen in kleine mechanische Uhrwerke. Sie liefern bei Abwesenheit ein kleines, faires Zubrot (begrenzt auf max. 12 Std. Speicher).",
    cw_au_m1_n: "Federwerk-Helfer",
    cw_au_m1_d: "Kleines mechanisches Uhrwerk (+2 🪙/Std. pro Stufe).",
    cw_au_m2_n: "Pendel-Automat",
    cw_au_m2_d: "Schweres Messing-Pendel (+4 🪙/Std. pro Stufe).",
    cw_au_m3_n: "Quarz-Taktwerk",
    cw_au_m3_d: "Präzisions-Schwinger (+6 🪙/Std. pro Stufe).",
    cw_au_m4_n: "Treibhaus-Sprinkler",
    cw_au_m4_d: "Verkürzt die Wachstumszeit aller Pflanzen um je 5 % pro Stufe (max. 25 %).",
    cw_au_lv: "Stufe {lv}/{max}",
    cw_au_buy: "AUSBAUEN ({cost} 🪙)",

    // Statistik-Zeile
    cw_stat_row: "⚙️ Chronos-Werk (Münzen & Ernten)",
    cw_stat_sub: "🪙 {coins} · 🌱 {harv} Ernten · ⚡ Max-Combo ×{combo}",
    guide_c7_t: "⚙️ Chronos-Werk (Münzen, Treibhaus & Takt-Schmiede)",
    guide_c7_d: "Im Reiter „⚙️ CHRONOS-WERK“ (im 🎮 SPIELSTAND) findest du zusätzliche Langzeit-Spielwelten rund um die Zeit: Züchte im 🌱 Zeit-Treibhaus seltene Echtzeit-Pflanzen (von 3 Min. bis 24 Std.), präge in der ⚡ Takt-Schmiede per Geschick & Combo 🪙 Chrono-Münzen und baue sanfte Offline-Automaten auf, die auch bei Abwesenheit kleine Erträge sammeln. Deine 🪙 Chrono-Münzen kannst du jederzeit fair in ★ Chronos-Sterne (100 🪙 = 1 ★) für den Sternen-Shop umtauschen!"
  });

  Object.assign(NC.langs.en, {
    cw_tab: "⚙️ CHRONOS WORKS",
    cw_title: "CHRONOS WORKS · PRODUCTION & PLAYGROUND",
    cw_desc: "Earn 🪙 Chrono Coins here, build gentle offline clockwork automation, and exchange your coins for ★ Chronos Stars in the Star Shop!",
    cw_coins_lbl: "CHRONO COINS",
    cw_tip_coins: "🪙 Chrono Coins: Earned in Chronos Works – exchange for ★ Stars using the slider inside the Star Shop!",
    cw_rate_lbl: "Offline bonus: {rate} 🪙/hr (max 12h cap)",
    cw_go_shop_ex: "★ EXCHANGE IN STAR SHOP →",
    cw_exchange_title: "🪙 → ★ CURRENCY EXCHANGE (100 🪙 = +1 ★)",
    cw_ex_slider_info: "{coins} 🪙 → +{stars} ★",
    cw_ex_btn: "★ EXCHANGE +{stars}",
    cw_ex_max: "MAX",
    cw_ex_need_more: "{need} 🪙 more until your next ★ (balance: {coins} 🪙)",
    cw_ex_ok: "Exchanged: +{s} ★ Chronos Stars!",
    cw_ex_low: "Not enough 🪙 Chrono Coins yet!",
    cw_offline_ready: "⏳ Produced while away ({time}): +{coins} 🪙",
    cw_offline_claim: "CLAIM YIELD",
    cw_offline_claimed: "Collected +{coins} 🪙 offline yield!",
    cw_sub_greenhouse: "🌱 CHRONO GREENHOUSE",
    cw_sub_forge: "⚡ PULSE FORGE",
    cw_sub_auto: "⚙️ AUTOMATION",
    cw_sub_soon: "🌊 TIMESTREAM & 🛡️ GUARD (SOON)",

    // Greenhouse
    cw_gh_title: "🌱 CHRONO GREENHOUSE (REAL-TIME FLORA)",
    cw_gh_desc: "Plant rare time-flora – they grow in real time (even offline!) and reward you with 🪙 Chrono Coins & XP on harvest.",
    cw_gh_seed_lbl: "SELECT SEED:",
    cw_gh_plant_btn: "PLANT",
    cw_gh_harvest_btn: "✨ HARVEST (+{coins} 🪙)",
    cw_gh_harvest_all: "✨ HARVEST ALL READY ({n})",
    cw_gh_empty: "Empty bed · Click to plant",
    cw_gh_growing: "Growing … {left} left",
    cw_gh_ready: "✓ READY TO HARVEST!",
    cw_gh_unlock_plot: "🔓 UNLOCK BED #{n} ({cost} 🪙)",
    cw_gh_s_clover: "Second Clover",
    cw_gh_s_mint: "Minute Mint",
    cw_gh_s_orchid: "Hour Orchid",
    cw_gh_s_sun: "Day Sunflower",
    cw_gh_s_moon: "Lunar Lily",
    cw_gh_s_aeon: "Aeon Bonsai",
    cw_gh_toast: "{icon} Harvested {name}: +{coins} 🪙 · +{xp} XP",

    // Pulse Forge
    cw_fg_title: "⚡ PULSE FORGE (PRECISION PRESS)",
    cw_fg_desc: "How to play: The bright white cursor glides back and forth continuously. Click '⚡ STRIKE NOW!' (or click right on the bar) the moment the cursor enters the green zone ('GOOD') or golden center ('★ PERFECT')! Consecutive hits build your Combo – at ×5 you trigger 🔥 2× Overdrive Fever.",
    cw_fg_zone_good: "GOOD",
    cw_fg_zone_perf: "★ PERFECT",
    cw_fg_hit_btn: "⚡ STRIKE NOW!",
    cw_fg_hint_idle: "Wait until the white cursor enters the golden center – then click!",
    cw_fg_combo: "COMBO",
    cw_fg_fever: "🔥 FEVER 2×",
    cw_fg_best: "BEST COMBO",
    cw_fg_perfect: "✦ PERFECT! Minted +{coins} 🪙 (Combo ×{c})",
    cw_fg_good: "✓ GOOD! Minted +{coins} 🪙 (Combo ×{c})",
    cw_fg_miss: "✕ MISSED – aim for the green/gold center! (+{coins} 🪙 · Combo reset)",
    cw_fg_up_title: "FORGE UPGRADES",
    cw_fg_u_zone: "Precision Anvil (wider gold zone)",
    cw_fg_u_yield: "Coin Die (+🪙 per strike)",
    cw_fg_u_fever: "Fever Coil (stronger combo bonus)",
    cw_fg_max: "MAXED",

    // Automation
    cw_au_title: "⚙️ MODEST OFFLINE BONUS",
    cw_au_desc: "Invest 🪙 Chrono Coins into small mechanical clockworks. They generate a modest offline trickle while you're away (capped at 12h max).",
    cw_au_m1_n: "Springwork Helper",
    cw_au_m1_d: "Small mechanical clockwork (+2 🪙/hr per level).",
    cw_au_m2_n: "Pendulum Automaton",
    cw_au_m2_d: "Heavy brass pendulum (+4 🪙/hr per level).",
    cw_au_m3_n: "Quartz Oscillator",
    cw_au_m3_d: "Precision crystal drive (+6 🪙/hr per level).",
    cw_au_m4_n: "Greenhouse Sprinkler",
    cw_au_m4_d: "Speeds up all plant growth by 5% per level (max 25%).",
    cw_au_lv: "Lv. {lv}/{max}",
    cw_au_buy: "UPGRADE ({cost} 🪙)",

    // Stats & Guide
    cw_stat_row: "⚙️ Chronos Works (Coins & Harvests)",
    cw_stat_sub: "🪙 {coins} · 🌱 {harv} harvests · ⚡ Best combo ×{combo}",
    guide_c7_t: "⚙️ Chronos Works (Coins, Greenhouse & Pulse Forge)",
    guide_c7_d: "Inside the '⚙️ CHRONOS WORKS' tab (in 🎮 GAME HUB) you'll find extra time-themed long-term playgrounds: grow real-time flora in the 🌱 Chrono Greenhouse (from 3 min to 24h), mint 🪙 Chrono Coins with skill & combos in the ⚡ Pulse Forge, and build gentle offline clockwork machines that trickle coins even while you're away. Exchange 🪙 Chrono Coins anytime into ★ Chronos Stars (100 🪙 = 1 ★) for the Star Shop!"
  });

  const SEEDS = [
    { id: "clover", icon: "🍀", nameKey: "cw_gh_s_clover", growSec: 180,   cost: 0,   reward: 14,  xp: 6 },
    { id: "mint",   icon: "🌿", nameKey: "cw_gh_s_mint",   growSec: 900,   cost: 12,  reward: 48,  xp: 14 },
    { id: "orchid", icon: "🌺", nameKey: "cw_gh_s_orchid", growSec: 3600,  cost: 40,  reward: 155, xp: 30 },
    { id: "sun",    icon: "🌻", nameKey: "cw_gh_s_sun",    growSec: 14400, cost: 110, reward: 430, xp: 60 },
    { id: "moon",   icon: "🌙", nameKey: "cw_gh_s_moon",   growSec: 43200, cost: 260, reward: 980, xp: 110 },
    { id: "aeon",   icon: "🌳", nameKey: "cw_gh_s_aeon",   growSec: 86400, cost: 500, reward: 1950, xp: 180 }
  ];

  const PLOT_COSTS = [0, 0, 0, 120, 320, 700, 1400, 2600, 4500];

  // Ausbalanciertes Offline-Zubrot: max. 60 🪙/Std. über alle 3 Werke zusammen × max. 12 Std. = max. 720 🪙 (~7 ★/Tag im Endgame!)
  const AUTO_MACHINES = [
    { id: "m1", icon: "⚙️", nameKey: "cw_au_m1_n", descKey: "cw_au_m1_d", ratePerHr: 2, maxLv: 5, baseCost: 100, scale: 1.55 },
    { id: "m2", icon: "🕰️", nameKey: "cw_au_m2_n", descKey: "cw_au_m2_d", ratePerHr: 4, maxLv: 5, baseCost: 320, scale: 1.58 },
    { id: "m3", icon: "💠", nameKey: "cw_au_m3_n", descKey: "cw_au_m3_d", ratePerHr: 6, maxLv: 5, baseCost: 900, scale: 1.60 },
    { id: "m4", icon: "💧", nameKey: "cw_au_m4_n", descKey: "cw_au_m4_d", ratePerHr: 0, maxLv: 5, baseCost: 350, scale: 1.65 }
  ];

  const FORGE_UPGRADES = [
    { id: "zone",  nameKey: "cw_fg_u_zone",  maxLv: 8, baseCost: 90,  scale: 1.65 },
    { id: "yield", nameKey: "cw_fg_u_yield", maxLv: 10, baseCost: 120, scale: 1.65 },
    { id: "fever", nameKey: "cw_fg_u_fever", maxLv: 8, baseCost: 160, scale: 1.7 }
  ];

  const OFFLINE_CAP_SEC = 43200; // max. 12 Std. Offline-Speicher (faires Zubrot, kein Selbstläufer!)
  const FORGE_COOLDOWN_MS = 500; // max. 1 Präzisions-Schlag pro Durchgang (verhindert Mehrfachklick-Spam)

  let activeSub = "greenhouse"; // "greenhouse" | "forge" | "auto"
  let selectedSeedId = "clover";
  let ghTickTimer = null;
  let forgeRafId = null;
  let forgePos = 50;
  let forgePhase = 0.5; // 0..2 Dreieckswelle (0->1: links->rechts, 1->2: rechts->links)
  let forgeLastNow = 0;
  let lastForgeStrikeAt = 0;
  let forgeFeedback = "";

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function fmtNum(n) {
    return NC.formatters ? NC.formatters.formatNumber(Math.floor(n)) : String(Math.floor(n));
  }

  function fmtDur(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
    if (m > 0) return `${m}m ${String(r).padStart(2, "0")}s`;
    return `${r}s`;
  }

  function ensureData() {
    const r = NC.rpg ? NC.rpg.ensureData() : (NC.state.meta.rpg = NC.state.meta.rpg || {});
    if (!r.works || typeof r.works !== "object") {
      r.works = {
        coins: 0,
        totalCoinsEarned: 0,
        starsExchanged: 0,
        lastAutoTs: Date.now(),
        pendingOfflineCoins: 0,
        pendingOfflineSec: 0,
        unlockedPlots: 3,
        plots: [null, null, null, null, null, null, null, null, null],
        harvests: 0,
        forgeCombo: 0,
        forgeBestCombo: 0,
        forgeHits: 0,
        forgeUp: { zone: 0, yield: 0, fever: 0 },
        autoLv: { m1: 0, m2: 0, m3: 0, m4: 0 }
      };
    }
    const w = r.works;
    if (!Number.isFinite(w.coins) || w.coins < 0) w.coins = 0;
    if (!Number.isFinite(w.totalCoinsEarned) || w.totalCoinsEarned < 0) w.totalCoinsEarned = 0;
    if (!Number.isFinite(w.starsExchanged) || w.starsExchanged < 0) w.starsExchanged = 0;
    if (!Number.isFinite(w.lastAutoTs) || w.lastAutoTs <= 0) w.lastAutoTs = Date.now();
    if (!Number.isFinite(w.pendingOfflineCoins) || w.pendingOfflineCoins < 0) w.pendingOfflineCoins = 0;
    if (!Number.isFinite(w.pendingOfflineSec) || w.pendingOfflineSec < 0) w.pendingOfflineSec = 0;
    if (!Number.isFinite(w.unlockedPlots) || w.unlockedPlots < 3) w.unlockedPlots = 3;
    if (!Array.isArray(w.plots) || w.plots.length < 9) {
      const old = Array.isArray(w.plots) ? w.plots : [];
      w.plots = Array.from({ length: 9 }, (_, i) => old[i] || null);
    }
    if (!Number.isFinite(w.harvests)) w.harvests = 0;
    if (!Number.isFinite(w.forgeCombo)) w.forgeCombo = 0;
    if (!Number.isFinite(w.forgeBestCombo)) w.forgeBestCombo = 0;
    if (!Number.isFinite(w.forgeHits)) w.forgeHits = 0;
    if (!w.forgeUp || typeof w.forgeUp !== "object") w.forgeUp = { zone: 0, yield: 0, fever: 0 };
    if (!w.autoLv || typeof w.autoLv !== "object") w.autoLv = { m1: 0, m2: 0, m3: 0, m4: 0 };
    return w;
  }

  function getCoinsPerHour() {
    const w = ensureData();
    let perHr = 0;
    for (const m of AUTO_MACHINES) {
      const lv = Math.min(m.maxLv, w.autoLv[m.id] || 0);
      perHr += lv * m.ratePerHr;
    }
    return perHr;
  }

  function getGrowthMultiplier() {
    const w = ensureData();
    const lv = Math.min(5, w.autoLv.m4 || 0);
    return 1 - lv * 0.05; // bis -25 % Wachstumszeit
  }

  function getUpgradeCost(def, curLv) {
    return Math.round(def.baseCost * Math.pow(def.scale, curLv));
  }

  function accrueOfflineCoins() {
    const w = ensureData();
    const now = Date.now();
    const perHr = getCoinsPerHour();
    const elapsedSec = Math.max(0, Math.floor((now - w.lastAutoTs) / 1000));
    if (perHr <= 0) {
      w.lastAutoTs = now;
      return 0;
    }
    if (elapsedSec < 60) return w.pendingOfflineCoins;

    const cappedSec = Math.min(OFFLINE_CAP_SEC, elapsedSec);
    const gain = Math.floor((cappedSec / 3600) * perHr);
    if (gain > 0) {
      const maxCapCoins = Math.floor((OFFLINE_CAP_SEC / 3600) * perHr);
      w.pendingOfflineCoins = Math.min(maxCapCoins, w.pendingOfflineCoins + gain);
      w.pendingOfflineSec = Math.min(OFFLINE_CAP_SEC, w.pendingOfflineSec + cappedSec);
      w.lastAutoTs = now;
      if (NC.storage) NC.storage.save();
    }
    return w.pendingOfflineCoins;
  }

  function claimOfflineCoins() {
    const w = ensureData();
    accrueOfflineCoins();
    const amt = Math.floor(w.pendingOfflineCoins);
    if (amt <= 0) return 0;
    w.coins += amt;
    w.totalCoinsEarned += amt;
    w.pendingOfflineCoins = 0;
    w.pendingOfflineSec = 0;
    w.lastAutoTs = Date.now();
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return amt;
  }

  function exchangeCoinsToStars(starAmount) {
    const w = ensureData();
    const s = Math.max(0, Math.floor(starAmount));
    const cost = s * 100;
    if (s <= 0 || w.coins < cost) return false;
    w.coins -= cost;
    w.starsExchanged += s;
    if (NC.rpg) NC.rpg.addRewards({ stars: s, xp: s * 2, silent: true });
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return true;
  }

  function plantInPlot(idx, seedId) {
    const w = ensureData();
    if (idx < 0 || idx >= w.unlockedPlots || w.plots[idx]) return false;
    const seed = SEEDS.find(s => s.id === seedId) || SEEDS[0];
    if (w.coins < seed.cost) return false;
    w.coins -= seed.cost;
    const durMs = Math.round(seed.growSec * 1000 * getGrowthMultiplier());
    w.plots[idx] = { seedId: seed.id, plantedAt: Date.now(), readyAt: Date.now() + durMs };
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return true;
  }

  function harvestPlot(idx) {
    const w = ensureData();
    const slot = w.plots[idx];
    if (!slot || Date.now() < slot.readyAt) return null;
    const seed = SEEDS.find(s => s.id === slot.seedId) || SEEDS[0];
    w.plots[idx] = null;
    w.coins += seed.reward;
    w.totalCoinsEarned += seed.reward;
    w.harvests += 1;
    if (NC.rpg) NC.rpg.addRewards({ xp: seed.xp, seasonXp: Math.min(20, Math.round(seed.xp / 2)), silent: true });
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return seed;
  }

  function unlockNextPlot() {
    const w = ensureData();
    if (w.unlockedPlots >= 9) return false;
    const cost = PLOT_COSTS[w.unlockedPlots];
    if (w.coins < cost) return false;
    w.coins -= cost;
    w.unlockedPlots += 1;
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return true;
  }

  function strikeForge() {
    const nowMs = Date.now();
    if (nowMs - lastForgeStrikeAt < FORGE_COOLDOWN_MS) return null;
    lastForgeStrikeAt = nowMs;
    const w = ensureData();
    const zoneLv = w.forgeUp.zone || 0;
    const yieldLv = w.forgeUp.yield || 0;
    const feverLv = w.forgeUp.fever || 0;

    const halfPerfect = 5 + zoneLv * 1.0;
    const halfGood = 13 + zoneLv * 1.7;
    const dist = Math.abs(forgePos - 50);

    const baseCoins = 3 + yieldLv * 2;
    let grade = "miss";
    let coins = 1;

    if (dist <= halfPerfect) {
      grade = "perfect";
      w.forgeCombo += 1;
      w.forgeHits += 1;
      const feverMult = w.forgeCombo >= 5 ? (2 + feverLv * 0.2) : (1 + Math.min(4, w.forgeCombo) * 0.15);
      coins = Math.round(baseCoins * 1.6 * feverMult);
    } else if (dist <= halfGood) {
      grade = "good";
      w.forgeCombo += 1;
      w.forgeHits += 1;
      const feverMult = w.forgeCombo >= 5 ? (1.6 + feverLv * 0.15) : 1;
      coins = Math.round(baseCoins * feverMult);
    } else {
      grade = "miss";
      w.forgeCombo = 0;
      coins = 1;
    }
    if (w.forgeCombo > w.forgeBestCombo) w.forgeBestCombo = w.forgeCombo;
    w.coins += coins;
    w.totalCoinsEarned += coins;
    if (grade !== "miss" && NC.rpg) NC.rpg.addRewards({ xp: grade === "perfect" ? 4 : 2, silent: true });
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return { grade, coins, combo: w.forgeCombo };
  }

  function buyForgeUpgrade(id) {
    const w = ensureData();
    const def = FORGE_UPGRADES.find(u => u.id === id);
    if (!def) return false;
    const lv = w.forgeUp[id] || 0;
    if (lv >= def.maxLv) return false;
    const cost = getUpgradeCost(def, lv);
    if (w.coins < cost) return false;
    w.coins -= cost;
    w.forgeUp[id] = lv + 1;
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return true;
  }

  function buyAutoMachine(id) {
    const w = ensureData();
    accrueOfflineCoins();
    const def = AUTO_MACHINES.find(m => m.id === id);
    if (!def) return false;
    const lv = w.autoLv[id] || 0;
    if (lv >= def.maxLv) return false;
    const cost = getUpgradeCost(def, lv);
    if (w.coins < cost) return false;
    w.coins -= cost;
    w.autoLv[id] = lv + 1;
    w.lastAutoTs = Date.now();
    if (NC.storage) NC.storage.save();
    if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    return true;
  }

  function stopTimers() {
    clearInterval(ghTickTimer);
    ghTickTimer = null;
    if (forgeRafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(forgeRafId);
    }
    forgeRafId = null;
  }

  function startForgeAnim() {
    stopTimers();
    if (typeof requestAnimationFrame !== "function") return;
    forgeLastNow = Date.now();
    const loop = () => {
      const modal = document.getElementById("rpg-modal");
      const cursor = document.getElementById("cw-fg-cursor");
      if (!modal || !modal.classList.contains("open") || !cursor || activeSub !== "forge") {
        forgeRafId = null;
        return;
      }
      const now = Date.now();
      const dtSec = Math.min(0.06, Math.max(0.004, (now - forgeLastNow) / 1000));
      forgeLastNow = now;
      const w = ensureData();
      // Sanftes Grundtempo (1,75 s pro Richtung), steigt erst mit hoher Combo leicht an (bis ~1,0 s)
      const halfCycleSec = Math.max(1.0, 1.75 - Math.min(12, w.forgeCombo || 0) * 0.055);
      forgePhase = (forgePhase + dtSec / halfCycleSec) % 2;
      // Reine Dreieckswelle: 0..1 bewegt links(3%)->rechts(97%), 1..2 bewegt rechts(97%)->links(3%) – kann NIE steckenbleiben!
      const t = forgePhase <= 1 ? forgePhase : (2 - forgePhase);
      forgePos = 3 + t * 94;
      cursor.style.left = forgePos.toFixed(2) + "%";
      forgeRafId = requestAnimationFrame(loop);
    };
    forgeRafId = requestAnimationFrame(loop);
  }

  function renderTab(host) {
    stopTimers();
    accrueOfflineCoins();
    const w = ensureData();
    const rateHr = getCoinsPerHour();
    const pending = Math.floor(w.pendingOfflineCoins);

    host.innerHTML = `
      <div class="sub-head">
        <div class="sub-title">${tr("cw_title")}</div>
        <span class="radar-badge" id="cw-head-coins" style="border-color:rgba(214,189,120,.55);color:var(--gold)">🪙 ${fmtNum(w.coins)} ${tr("cw_coins_lbl")}</span>
      </div>
      <p class="mod-card-desc" style="margin-bottom:10px">${tr("cw_desc")}</p>

      ${pending > 0 ? `
        <div class="cw-offline-bar">
          <span>${tr("cw_offline_ready", { time: fmtDur(w.pendingOfflineSec), coins: fmtNum(pending) })}</span>
          <button type="button" id="cw-claim-off" class="slot-mini-btn gold">${tr("cw_offline_claim")}</button>
        </div>
      ` : ""}

      <div class="cw-exchange-bar">
        <div class="cw-ex-left">
          <small>${tr("cw_rate_lbl", { rate: fmtNum(rateHr) })}</small>
        </div>
        <div class="cw-ex-btns">
          <button type="button" id="cw-open-shop-ex" class="slot-mini-btn gold">${tr("cw_go_shop_ex")}</button>
        </div>
      </div>

      <div class="cw-sub-tabs">
        <button type="button" class="filter-chip ${activeSub === "greenhouse" ? "active" : ""}" data-cw-sub="greenhouse">${tr("cw_sub_greenhouse")}</button>
        <button type="button" class="filter-chip ${activeSub === "forge" ? "active" : ""}" data-cw-sub="forge">${tr("cw_sub_forge")}</button>
        <button type="button" class="filter-chip ${activeSub === "auto" ? "active" : ""}" data-cw-sub="auto">${tr("cw_sub_auto")}</button>
      </div>

      <div id="cw-sub-body"></div>
    `;

    const claimBtn = host.querySelector("#cw-claim-off");
    if (claimBtn) {
      claimBtn.addEventListener("click", () => {
        const got = claimOfflineCoins();
        if (got > 0 && NC.ui && NC.ui.showToast) {
          NC.ui.showToast({ icon: "⚙️", kicker: tr("cw_tab"), title: tr("cw_offline_claimed", { coins: fmtNum(got) }), gold: true });
        }
        NC.rpgHub.renderHub();
      });
    }

    const shopExBtn = host.querySelector("#cw-open-shop-ex");
    if (shopExBtn) {
      shopExBtn.addEventListener("click", () => {
        if (NC.ui && NC.ui.openStarShop) NC.ui.openStarShop();
      });
    }

    host.querySelectorAll("[data-cw-sub]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSub = btn.dataset.cwSub;
        renderTab(host);
      });
    });

    const subHost = host.querySelector("#cw-sub-body");
    if (activeSub === "greenhouse") renderGreenhouse(subHost, host);
    else if (activeSub === "forge") renderForge(subHost, host);
    else renderAutomation(subHost, host);
  }

  function renderGreenhouse(subHost, mainHost) {
    const w = ensureData();
    const now = Date.now();
    const mult = getGrowthMultiplier();
    const readyIndices = [];
    for (let i = 0; i < w.unlockedPlots; i++) {
      if (w.plots[i] && now >= w.plots[i].readyAt) readyIndices.push(i);
    }

    subHost.innerHTML = `
      <div class="rpg-vault-sec">
        <div class="sub-head" style="margin-bottom:6px">
          <div class="rpg-vault-sec-t" style="margin:0">${tr("cw_gh_title")}</div>
          ${readyIndices.length > 0 ? `<button type="button" id="cw-harv-all" class="slot-mini-btn gold">${tr("cw_gh_harvest_all", { n: readyIndices.length })}</button>` : ""}
        </div>
        <p class="mod-card-desc" style="margin-bottom:10px">${tr("cw_gh_desc")}</p>
        <div class="cw-seed-bar" id="cw-seed-bar">
          ${SEEDS.map(s => `
            <button type="button" class="filter-chip ${selectedSeedId === s.id ? "active" : ""}" data-seed="${s.id}">
              ${s.icon} ${tr(s.nameKey)} · ${fmtDur(s.growSec * mult)} (${s.cost > 0 ? s.cost + " 🪙" : "0 🪙"} → +${s.reward} 🪙)
            </button>
          `).join("")}
        </div>
        <div class="cw-plots-grid" id="cw-plots-grid"></div>
      </div>
    `;

    const harvAll = subHost.querySelector("#cw-harv-all");
    if (harvAll) {
      harvAll.addEventListener("click", () => {
        let totC = 0;
        for (const i of readyIndices) {
          const s = harvestPlot(i);
          if (s) totC += s.reward;
        }
        if (totC > 0 && NC.effects) NC.effects.triggerBurst({ gold: true, amount: 36 });
        NC.rpgHub.renderHub();
      });
    }

    subHost.querySelectorAll("[data-seed]").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedSeedId = btn.dataset.seed;
        renderGreenhouse(subHost, mainHost);
      });
    });

    const grid = subHost.querySelector("#cw-plots-grid");
    for (let i = 0; i < 9; i++) {
      const card = document.createElement("div");
      if (i < w.unlockedPlots) {
        const slot = w.plots[i];
        if (!slot) {
          card.className = "cw-plot-card empty";
          const sel = SEEDS.find(s => s.id === selectedSeedId) || SEEDS[0];
          card.innerHTML = `
            <div class="cw-plot-ico">🌱</div>
            <div class="cw-plot-name">${tr("cw_gh_empty")}</div>
            <button type="button" class="slot-mini-btn" data-plant="${i}">${sel.icon} ${tr("cw_gh_plant_btn")} (${sel.cost} 🪙)</button>
          `;
        } else {
          const seed = SEEDS.find(s => s.id === slot.seedId) || SEEDS[0];
          const totalMs = Math.max(1000, slot.readyAt - slot.plantedAt);
          const leftMs = Math.max(0, slot.readyAt - now);
          const pct = Math.min(100, ((totalMs - leftMs) / totalMs) * 100);
          const isReady = leftMs === 0;
          card.className = "cw-plot-card" + (isReady ? " ready" : "");
          card.innerHTML = `
            <div class="cw-plot-ico">${seed.icon}</div>
            <div class="cw-plot-name">${tr(seed.nameKey)}</div>
            <div class="year-bar-wrap" style="height:6px;width:100%"><div class="year-bar-fill" data-plot-bar="${i}" style="width:${pct.toFixed(1)}%"></div></div>
            <div class="cw-plot-sub" data-plot-sub="${i}">${isReady ? tr("cw_gh_ready") : tr("cw_gh_growing", { left: fmtDur(leftMs / 1000) })}</div>
            ${isReady ? `<button type="button" class="capsule-btn" style="padding:5px 10px;font-size:11px" data-harv="${i}">${tr("cw_gh_harvest_btn", { coins: seed.reward })}</button>` : ""}
          `;
        }
      } else {
        card.className = "cw-plot-card locked";
        const isNext = i === w.unlockedPlots;
        const cost = PLOT_COSTS[i];
        card.innerHTML = `
          <div class="cw-plot-ico">🔒</div>
          <div class="cw-plot-name">#${i + 1}</div>
          ${isNext ? `<button type="button" class="slot-mini-btn gold" data-unlock-plot="1" ${w.coins < cost ? "disabled" : ""}>${tr("cw_gh_unlock_plot", { n: i + 1, cost: fmtNum(cost) })}</button>` : ""}
        `;
      }
      grid.appendChild(card);
    }

    grid.querySelectorAll("[data-plant]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (plantInPlot(Number(btn.dataset.plant), selectedSeedId)) {
          renderTab(mainHost);
        } else if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({ icon: "🪙", kicker: tr("cw_sub_greenhouse"), title: tr("cw_ex_low") });
        }
      });
    });

    grid.querySelectorAll("[data-harv]").forEach(btn => {
      btn.addEventListener("click", () => {
        const s = harvestPlot(Number(btn.dataset.harv));
        if (s) {
          if (NC.effects) NC.effects.triggerBurst({ gold: false, amount: 24 });
          if (NC.ui && NC.ui.showToast) {
            NC.ui.showToast({ icon: s.icon, kicker: tr("cw_sub_greenhouse"), title: tr("cw_gh_toast", { icon: s.icon, name: tr(s.nameKey), coins: s.reward, xp: s.xp }) });
          }
          NC.rpgHub.renderHub();
        }
      });
    });

    const unlockBtn = grid.querySelector("[data-unlock-plot]");
    if (unlockBtn) {
      unlockBtn.addEventListener("click", () => {
        if (unlockNextPlot()) renderTab(mainHost);
      });
    }

    ghTickTimer = setInterval(() => {
      const modal = document.getElementById("rpg-modal");
      if (!modal || !modal.classList.contains("open") || activeSub !== "greenhouse") {
        stopTimers();
        return;
      }
      const nowTick = Date.now();
      const curW = ensureData();
      let needFullRebuild = false;
      for (let i = 0; i < curW.unlockedPlots; i++) {
        const slot = curW.plots[i];
        if (!slot) continue;
        const barEl = subHost.querySelector(`[data-plot-bar="${i}"]`);
        const subEl = subHost.querySelector(`[data-plot-sub="${i}"]`);
        const harvBtn = subHost.querySelector(`[data-harv="${i}"]`);
        const leftMs = Math.max(0, slot.readyAt - nowTick);
        if (leftMs === 0 && !harvBtn) {
          needFullRebuild = true;
          break;
        }
        const totalMs = Math.max(1000, slot.readyAt - slot.plantedAt);
        const pct = Math.min(100, ((totalMs - leftMs) / totalMs) * 100);
        if (barEl) barEl.style.width = pct.toFixed(1) + "%";
        if (subEl && leftMs > 0) subEl.textContent = tr("cw_gh_growing", { left: fmtDur(leftMs / 1000) });
      }
      if (needFullRebuild) renderGreenhouse(subHost, mainHost);
    }, 1000);
  }

  function renderForge(subHost, mainHost) {
    const w = ensureData();
    const zoneLv = w.forgeUp.zone || 0;
    const perfW = (5 + zoneLv * 1.0) * 2;
    const goodW = (13 + zoneLv * 1.7) * 2;
    const isFever = w.forgeCombo >= 5;

    subHost.innerHTML = `
      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("cw_fg_title")}</div>
        <p class="mod-card-desc" style="margin-bottom:10px">${tr("cw_fg_desc")}</p>
        <div class="cw-fg-stats">
          <span class="radar-badge" id="cw-fg-combo-b">${tr("cw_fg_combo")}: ×${w.forgeCombo}</span>
          <span class="radar-badge" id="cw-fg-fever-b" style="display:${isFever ? "inline-flex" : "none"};border-color:var(--gold);color:var(--gold)">${tr("cw_fg_fever")}</span>
          <span class="radar-badge" id="cw-fg-best-b">${tr("cw_fg_best")}: ×${w.forgeBestCombo}</span>
        </div>
        <div class="cw-fg-pointer" aria-hidden="true">▼ ${tr("cw_fg_zone_perf")} ▼</div>
        <div class="cw-fg-track" id="cw-fg-track" style="cursor:pointer">
          <div class="cw-fg-good" style="width:${goodW.toFixed(1)}%"><span>${tr("cw_fg_zone_good")}</span><span>${tr("cw_fg_zone_good")}</span></div>
          <div class="cw-fg-perf" style="width:${perfW.toFixed(1)}%"></div>
          <div class="cw-fg-cursor" id="cw-fg-cursor" style="left:${forgePos.toFixed(1)}%"></div>
        </div>
        <div style="text-align:center;margin:12px 0 8px">
          <button type="button" id="cw-fg-hit" class="capsule-btn" style="padding:11px 28px;font-size:13.5px">${tr("cw_fg_hit_btn")}</button>
        </div>
        <div class="cw-fg-fb" id="cw-fg-fb">${forgeFeedback || tr("cw_fg_hint_idle")}</div>
      </div>

      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("cw_fg_up_title")}</div>
        <div class="cw-auto-grid">
          ${FORGE_UPGRADES.map(u => {
            const lv = w.forgeUp[u.id] || 0;
            const maxed = lv >= u.maxLv;
            const cost = getUpgradeCost(u, lv);
            return `
              <div class="cw-auto-card">
                <div class="mod-card-head">
                  <strong class="mod-card-title">${tr(u.nameKey)}</strong>
                  <span class="mod-card-state">${tr("cw_au_lv", { lv, max: u.maxLv })}</span>
                </div>
                <button type="button" class="slot-mini-btn ${maxed ? "" : "gold"}" data-fg-up="${u.id}" data-fg-cost="${cost}" ${maxed || w.coins < cost ? "disabled" : ""}>
                  ${maxed ? tr("cw_fg_max") : tr("cw_au_buy", { cost: fmtNum(cost) })}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    const doStrike = () => {
      const res = strikeForge();
      if (!res) return;
      const curW = ensureData();
      forgeFeedback = res.grade === "perfect"
        ? tr("cw_fg_perfect", { coins: res.coins, c: res.combo })
        : (res.grade === "good"
          ? tr("cw_fg_good", { coins: res.coins, c: res.combo })
          : tr("cw_fg_miss", { coins: res.coins }));
      if (res.grade === "perfect" && NC.effects) NC.effects.triggerBurst({ gold: true, amount: 18 });
      if (res.grade !== "miss" && NC.audio) NC.audio.playTickSound(NC.state.meta.soundMode, res.grade === "perfect", NC.state.meta.volume);

      // Flüssiges In-Place-Update ohne Neustart der Cursor-Animation!
      const cBadge = subHost.querySelector("#cw-fg-combo-b");
      const fBadge = subHost.querySelector("#cw-fg-fever-b");
      const bBadge = subHost.querySelector("#cw-fg-best-b");
      const fbEl = subHost.querySelector("#cw-fg-fb");
      const headCoins = mainHost.querySelector("#cw-head-coins");
      const trackEl = subHost.querySelector("#cw-fg-track");
      if (trackEl) {
        trackEl.classList.remove("hit-perfect", "hit-good", "hit-miss");
        void trackEl.offsetWidth;
        trackEl.classList.add("hit-" + res.grade);
      }
      if (cBadge) cBadge.textContent = `${tr("cw_fg_combo")}: ×${curW.forgeCombo}`;
      if (fBadge) fBadge.style.display = curW.forgeCombo >= 5 ? "inline-flex" : "none";
      if (bBadge) bBadge.textContent = `${tr("cw_fg_best")}: ×${curW.forgeBestCombo}`;
      if (fbEl) {
        fbEl.textContent = forgeFeedback;
        fbEl.className = "cw-fg-fb grade-" + res.grade;
      }
      if (headCoins) headCoins.textContent = `🪙 ${fmtNum(curW.coins)} ${tr("cw_coins_lbl")}`;

      subHost.querySelectorAll("[data-fg-up]").forEach(upBtn => {
        const uid = upBtn.dataset.fgUp;
        const def = FORGE_UPGRADES.find(x => x.id === uid);
        const lv = curW.forgeUp[uid] || 0;
        const cost = Number(upBtn.dataset.fgCost || 0);
        upBtn.disabled = !def || lv >= def.maxLv || curW.coins < cost;
      });
    };

    subHost.querySelector("#cw-fg-hit").addEventListener("click", doStrike);
    subHost.querySelector("#cw-fg-track").addEventListener("click", doStrike);

    subHost.querySelectorAll("[data-fg-up]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (buyForgeUpgrade(btn.dataset.fgUp)) renderTab(mainHost);
      });
    });

    startForgeAnim();
  }

  function renderAutomation(subHost, mainHost) {
    const w = ensureData();
    subHost.innerHTML = `
      <div class="rpg-vault-sec">
        <div class="rpg-vault-sec-t">${tr("cw_au_title")}</div>
        <p class="mod-card-desc" style="margin-bottom:10px">${tr("cw_au_desc")}</p>
        <div class="cw-auto-grid">
          ${AUTO_MACHINES.map(m => {
            const lv = w.autoLv[m.id] || 0;
            const maxed = lv >= m.maxLv;
            const cost = getUpgradeCost(m, lv);
            return `
              <div class="cw-auto-card">
                <div class="mod-card-head">
                  <strong class="mod-card-title">${m.icon} ${tr(m.nameKey)}</strong>
                  <span class="mod-card-state">${tr("cw_au_lv", { lv, max: m.maxLv })}</span>
                </div>
                <div class="mod-card-desc">${tr(m.descKey)}</div>
                <button type="button" class="slot-mini-btn ${maxed ? "" : "gold"}" data-au-buy="${m.id}" ${maxed || w.coins < cost ? "disabled" : ""}>
                  ${maxed ? tr("cw_fg_max") : tr("cw_au_buy", { cost: fmtNum(cost) })}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    subHost.querySelectorAll("[data-au-buy]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (buyAutoMachine(btn.dataset.auBuy)) renderTab(mainHost);
      });
    });
  }

  // Währungstausch-Box mit Schieberegler für den Sternen-Shop (Fenster & Modul synchron!)
  function renderExchangeBox(hostEl) {
    if (!hostEl) return;
    accrueOfflineCoins();
    const w = ensureData();
    const coins = Math.floor(w.coins);
    const maxStars = Math.floor(coins / 100);

    if (maxStars < 1) {
      hostEl.innerHTML = `
        <div class="cw-ex-box">
          <div class="cw-ex-head">
            <strong>${tr("cw_exchange_title")}</strong>
            <span class="radar-badge" style="border-color:rgba(214,189,120,.45);color:var(--gold)">🪙 ${fmtNum(coins)}</span>
          </div>
          <div class="cw-ex-empty">${tr("cw_ex_need_more", { need: 100 - (coins % 100), coins: fmtNum(coins) })}</div>
        </div>
      `;
      return;
    }

    const initVal = Math.min(maxStars, Math.max(1, Math.min(5, maxStars)));
    hostEl.innerHTML = `
      <div class="cw-ex-box">
        <div class="cw-ex-head">
          <strong>${tr("cw_exchange_title")}</strong>
          <span class="radar-badge" style="border-color:rgba(214,189,120,.45);color:var(--gold)">🪙 ${fmtNum(coins)}</span>
        </div>
        <div class="cw-ex-slider-row">
          <input type="range" class="cw-ex-range" min="1" max="${maxStars}" step="1" value="${initVal}" aria-label="${tr("cw_exchange_title")}">
          <span class="cw-ex-preview">${tr("cw_ex_slider_info", { coins: fmtNum(initVal * 100), stars: fmtNum(initVal) })}</span>
          <div class="cw-ex-actions">
            <button type="button" class="slot-mini-btn cw-ex-max-btn">${tr("cw_ex_max")}</button>
            <button type="button" class="capsule-btn cw-ex-go-btn" style="padding:7px 14px;font-size:11.5px">${tr("cw_ex_btn", { stars: fmtNum(initVal) })}</button>
          </div>
        </div>
      </div>
    `;

    const range = hostEl.querySelector(".cw-ex-range");
    const prev = hostEl.querySelector(".cw-ex-preview");
    const maxBtn = hostEl.querySelector(".cw-ex-max-btn");
    const goBtn = hostEl.querySelector(".cw-ex-go-btn");

    const syncSlider = () => {
      const val = Math.max(1, Math.min(maxStars, Number(range.value) || 1));
      if (prev) prev.textContent = tr("cw_ex_slider_info", { coins: fmtNum(val * 100), stars: fmtNum(val) });
      if (goBtn) goBtn.textContent = tr("cw_ex_btn", { stars: fmtNum(val) });
    };

    if (range) range.addEventListener("input", syncSlider);
    if (maxBtn && range) {
      maxBtn.addEventListener("click", () => {
        range.value = String(maxStars);
        syncSlider();
      });
    }
    if (goBtn && range) {
      goBtn.addEventListener("click", () => {
        const val = Math.max(1, Math.min(maxStars, Number(range.value) || 1));
        if (exchangeCoinsToStars(val)) {
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 32 });
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
          if (NC.ui && NC.ui.showToast) {
            NC.ui.showToast({ icon: "★", kicker: tr("cw_exchange_title"), title: tr("cw_ex_ok", { s: val }), gold: true });
          }
          if (NC.plus && NC.plus.renderShop) NC.plus.renderShop();
          if (NC.world && NC.world.renderChallenges) NC.world.renderChallenges();
          const rpgModal = document.getElementById("rpg-modal");
          if (rpgModal && rpgModal.classList.contains("open") && NC.rpgHub) NC.rpgHub.renderHub();
        }
      });
    }
  }

  function getStats() {
    const w = ensureData();
    return {
      coins: Math.floor(w.coins),
      totalCoinsEarned: Math.floor(w.totalCoinsEarned),
      starsExchanged: w.starsExchanged,
      harvests: w.harvests,
      forgeBestCombo: w.forgeBestCombo,
      ratePerHr: getCoinsPerHour()
    };
  }

  if (NC.rpg && NC.rpg.registerTab) {
    NC.rpg.registerTab({ id: "works", labelKey: "cw_tab", render: renderTab });
  }

  NC.works = {
    SEEDS,
    AUTO_MACHINES,
    ensureData,
    getCoinsPerHour,
    accrueOfflineCoins,
    claimOfflineCoins,
    exchangeCoinsToStars,
    plantInPlot,
    harvestPlot,
    unlockNextPlot,
    strikeForge,
    buyForgeUpgrade,
    buyAutoMachine,
    renderExchangeBox,
    getStats,
    stopTimers
  };
})(window.NeonChronos = window.NeonChronos || {});
