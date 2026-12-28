/* ==========================================================================
   NEON CHRONOS – Zentrale Konfiguration, 30-Modul-Katalog & Shop/Relikte
   ========================================================================== */
(function (NC) {
  "use strict";

  NC.config = {
    STORAGE_KEY: "tickCounter",
    TIME_KEY: "tickCounterTimestamp",
    META_KEY: "neonChronosMeta",
    SAVE_INTERVAL: 10000,
    ABSENCE_THRESHOLD_SEC: 60,
    CATCH_WINDOW_MS: 12000,
    MAX_PINNED_TABS: 5,
    FONT_SCALE_KEY: "neonChronosFontScale",
    FONT_SCALES: [0.85, 0.92, 1, 1.12, 1.25, 1.4],

    // Standard-Belegung der 5 frei wählbaren Tabs (Slot 1 = persönlicher Favorit)
    DEFAULT_PINNED_TABS: ["yearcount", "numlab", "timebars", "milestones", "chronicle"],

    // Vollständiger 30-Modul-Katalog (im 6. Tab "Module" verwaltbar)
    MODULES: [
      // Kern-Module (5)
      { id: "milestones", icon: "★", cat: "core",  nameKey: "mod_milestones_name", descKey: "mod_milestones_desc" },
      { id: "goals",      icon: "⚑", cat: "core",  nameKey: "mod_goals_name",      descKey: "mod_goals_desc" },
      { id: "archive",    icon: "◎", cat: "core",  nameKey: "mod_archive_name",    descKey: "mod_archive_desc" },
      { id: "capsule",    icon: "❖", cat: "core",  nameKey: "mod_capsule_name",    descKey: "mod_capsule_desc" },
      { id: "chronicle",  icon: "▦", cat: "core",  nameKey: "mod_chronicle_name",  descKey: "mod_chronicle_desc" },
      // Zeit, Kalender & Labor (9)
      { id: "yearcount",  icon: "🎆", cat: "time", nameKey: "mod_yearcount_name",  descKey: "mod_yearcount_desc" },
      { id: "numlab",     icon: "⌗", cat: "time",  nameKey: "mod_numlab_name",     descKey: "mod_numlab_desc" },
      { id: "timebars",   icon: "▬", cat: "time",  nameKey: "mod_timebars_name",   descKey: "mod_timebars_desc" },
      { id: "visualizer", icon: "∿", cat: "time",  nameKey: "mod_visualizer_name", descKey: "mod_visualizer_desc" },
      { id: "worldclock", icon: "🌐", cat: "time", nameKey: "mod_worldclock_name", descKey: "mod_worldclock_desc" },
      { id: "lifesec",    icon: "🎂", cat: "time", nameKey: "mod_lifesec_name",    descKey: "mod_lifesec_desc" },
      { id: "moon",       icon: "☾", cat: "time",  nameKey: "mod_moon_name",       descKey: "mod_moon_desc" },
      { id: "datecalc",   icon: "📅", cat: "time", nameKey: "mod_datecalc_name",   descKey: "mod_datecalc_desc" },
      { id: "timeline",   icon: "⟿", cat: "time",  nameKey: "mod_timeline_name",   descKey: "mod_timeline_desc" },
      // Werkzeuge & Fokus (7)
      { id: "trackers",   icon: "⏱", cat: "tools", nameKey: "mod_trackers_name",   descKey: "mod_trackers_desc" },
      { id: "countdowns", icon: "⏳", cat: "tools", nameKey: "mod_countdowns_name", descKey: "mod_countdowns_desc" },
      { id: "pomodoro",   icon: "◔", cat: "tools", nameKey: "mod_pomodoro_name",   descKey: "mod_pomodoro_desc" },
      { id: "interval",   icon: "⟳", cat: "tools", nameKey: "mod_interval_name",   descKey: "mod_interval_desc" },
      { id: "stopwatch",  icon: "◷", cat: "tools", nameKey: "mod_stopwatch_name",  descKey: "mod_stopwatch_desc" },
      { id: "workday",    icon: "☀", cat: "tools", nameKey: "mod_workday_name",    descKey: "mod_workday_desc" },
      { id: "breathe",    icon: "◯", cat: "tools", nameKey: "mod_breathe_name",    descKey: "mod_breathe_desc" },
      // Spiele, Shop & Log (9)
      { id: "timegame",   icon: "⚡", cat: "play", nameKey: "mod_timegame_name",   descKey: "mod_timegame_desc" },
      { id: "sniper",     icon: "◎", cat: "play",  nameKey: "mod_sniper_name",     descKey: "mod_sniper_desc" },
      { id: "reflex",     icon: "⚡", cat: "play", nameKey: "mod_reflex_name",     descKey: "mod_reflex_desc" },
      { id: "rhythm",     icon: "♫", cat: "play",  nameKey: "mod_rhythm_name",     descKey: "mod_rhythm_desc" },
      { id: "quiz",       icon: "?", cat: "play",  nameKey: "mod_quiz_name",       descKey: "mod_quiz_desc" },
      { id: "puzzle",     icon: "❖", cat: "play",  nameKey: "mod_puzzle_name",     descKey: "mod_puzzle_desc" },
      { id: "challenges", icon: "✦", cat: "play",  nameKey: "mod_challenges_name", descKey: "mod_challenges_desc" },
      { id: "shop",       icon: "★", cat: "play",  nameKey: "mod_shop_name",       descKey: "mod_shop_desc" },
      { id: "journal",    icon: "✎", cat: "play",  nameKey: "mod_journal_name",    descKey: "mod_journal_desc" },
      // Außergewöhnliche Kosmos-, Klang- & Kreativ-Module (6)
      { id: "organism",    icon: "🧬", cat: "play", nameKey: "mod_organism_name",    descKey: "mod_organism_desc" },
      { id: "planets",     icon: "🪐", cat: "time", nameKey: "mod_planets_name",     descKey: "mod_planets_desc" },
      { id: "melody",      icon: "🎵", cat: "play", nameKey: "mod_melody_name",      descKey: "mod_melody_desc" },
      { id: "history",     icon: "📜", cat: "time", nameKey: "mod_history_name",     descKey: "mod_history_desc" },
      { id: "fingerprint", icon: "🎨", cat: "play", nameKey: "mod_fingerprint_name", descKey: "mod_fingerprint_desc" },
      { id: "orbit",       icon: "🛰", cat: "play", nameKey: "mod_orbit_name",       descKey: "mod_orbit_desc" }
    ],

    // Orbit-Kraftwerk Ausbaustufen (#9 – 18 Langzeit-Module über 1 Min. bis 10 Jahre, je Lv. 1–5)
    ORBIT_UPGRADES: [
      { id: "sat_1",         cost: 60,        icon: "🛰" },
      { id: "solar_ring",    cost: 300,       icon: "◎" },
      { id: "sat_2",         cost: 900,       icon: "📡" },
      { id: "moon_base",     cost: 3600,      icon: "☾" },
      { id: "beacon",        cost: 10000,     icon: "✦" },
      { id: "comet",         cost: 36000,     icon: "☄" },
      { id: "stargate",      cost: 100000,    icon: "⬡" },
      { id: "dyson",         cost: 500000,    icon: "☀" },
      { id: "asteroid_belt", cost: 1000000,   icon: "◌" },
      { id: "twin_moon",     cost: 2500000,   icon: "◐" },
      { id: "plasma_shield", cost: 5000000,   icon: "◈" },
      { id: "nebula_veil",   cost: 10000000,  icon: "☁" },
      { id: "fleet",         cost: 15000000,  icon: "➤" },
      { id: "wormhole",      cost: 31536000,  icon: "🌀" },
      { id: "ringworld",     cost: 63072000,  icon: "◯" },
      { id: "binary_star",   cost: 100000000, icon: "✶" },
      { id: "pulsar_towers", cost: 157680000, icon: "❖" },
      { id: "aeon_citadel",  cost: 315360000, icon: "∞" }
    ],

    // Sternen-Shop-Items (#1)
    SHOP_ITEMS: [
      { id: "theme_synthwave", type: "theme", value: "synthwave", cost: 20, icon: "🌆" },
      { id: "theme_matrix",    type: "theme", value: "matrix",    cost: 20, icon: "🟩" },
      { id: "theme_amber",     type: "theme", value: "amber",     cost: 15, icon: "🟧" },
      { id: "theme_ice",       type: "theme", value: "ice",       cost: 15, icon: "❄" },
      { id: "digit_led",       type: "digit", value: "led",       cost: 15, icon: "8" },
      { id: "digit_flip",      type: "digit", value: "flip",      cost: 25, icon: "⊟" },
      { id: "digit_crt",       type: "digit", value: "crt",       cost: 20, icon: "▤" },
      { id: "bg_matrix",       type: "bg",    value: "matrix",    cost: 25, icon: "⋮" },
      { id: "bg_waves",        type: "bg",    value: "waves",     cost: 20, icon: "∿" },
      { id: "aura_glow",       type: "aura",  value: "aura",      cost: 30, icon: "✦" }
    ],

    // 12 Seltene Zeit-Anomalien / Relikte (#3)
    ANOMALY_RELICS: [
      { id: "quantum_shard",  icon: "◈" },
      { id: "tachyon_spark",  icon: "⚡" },
      { id: "chrono_crystal", icon: "❖" },
      { id: "epoch_dust",     icon: "✦" },
      { id: "aether_ring",    icon: "◎" },
      { id: "pulsar_core",    icon: "✶" },
      { id: "nebula_drop",    icon: "☾" },
      { id: "prism_tick",     icon: "△" },
      { id: "infinity_knot",  icon: "∞" },
      { id: "solar_grain",    icon: "☀" },
      { id: "void_echo",      icon: "◉" },
      { id: "golden_second",  icon: "★" }
    ],

    WORLD_CITIES: [
      { tz: "Europe/Berlin",       name: "Berlin" },
      { tz: "Europe/London",       name: "London" },
      { tz: "UTC",                 name: "UTC" },
      { tz: "America/New_York",    name: "New York" },
      { tz: "America/Los_Angeles", name: "Los Angeles" },
      { tz: "America/Sao_Paulo",   name: "São Paulo" },
      { tz: "Asia/Dubai",          name: "Dubai" },
      { tz: "Asia/Kolkata",        name: "Mumbai" },
      { tz: "Asia/Singapore",      name: "Singapur" },
      { tz: "Asia/Tokyo",          name: "Tokio" },
      { tz: "Australia/Sydney",    name: "Sydney" },
      { tz: "Pacific/Auckland",    name: "Auckland" },
      { tz: "Africa/Cairo",        name: "Kairo" },
      { tz: "Atlantic/Reykjavik",  name: "Reykjavik" }
    ],

    DEFAULT_WORLD_CITIES: [
      "Europe/Berlin",
      "Europe/London",
      "America/New_York",
      "Asia/Tokyo",
      "Australia/Sydney",
      "UTC"
    ],

    JOURNAL_MOODS: [
      { id: "inspired", icon: "✦" },
      { id: "good",     icon: "☀" },
      { id: "focused",  icon: "◎" },
      { id: "calm",     icon: "☾" },
      { id: "energy",   icon: "⚡" },
      { id: "thought",  icon: "◈" }
    ],

    THEMES: [
      { id: "green",     name: "Neon Grün",    color: "#63ffae", bg: "#050b0a", unlockSec: 0n,       unlockLabel: "Start" },
      { id: "cyan",      name: "Cyber Cyan",   color: "#45f0ff", bg: "#04090e", unlockSec: 86400n,   unlockLabel: "1 Tag" },
      { id: "gold",      name: "Solar Gold",   color: "#ffd166", bg: "#0c0905", unlockSec: 604800n,  unlockLabel: "1 Woche" },
      { id: "red",       name: "Plasma Rot",   color: "#ff6b81", bg: "#0c0507", unlockSec: 2592000n, unlockLabel: "1 Monat" },
      { id: "violet",    name: "Ultraviolett", color: "#c084fc", bg: "#08050e", unlockSec: 8640000n, unlockLabel: "100 Tage" },
      { id: "synthwave", name: "Synthwave",    color: "#ff4fd8", bg: "#0d0414", unlockSec: 0n, shopItem: "theme_synthwave" },
      { id: "matrix",    name: "Matrix Code",  color: "#00ff41", bg: "#010602", unlockSec: 0n, shopItem: "theme_matrix" },
      { id: "amber",     name: "Amber CRT",    color: "#ff9f1c", bg: "#0b0601", unlockSec: 0n, shopItem: "theme_amber" },
      { id: "ice",       name: "Polar Eis",    color: "#e0f4ff", bg: "#050a10", unlockSec: 0n, shopItem: "theme_ice" },
      { id: "custom",    name: "Mein Theme",   color: "#63ffae", bg: "#050b0a", unlockSec: 0n, isCustom: true }
    ],

    SOUND_PROFILES: [
      { id: "off",      label: "AUS",        short: "AUS" },
      { id: "scifi",    label: "SCI-FI",     short: "SCI-FI" },
      { id: "mech",     label: "UHRWERK",    short: "UHRWERK" },
      { id: "sonar",    label: "SONAR",      short: "SONAR" },
      { id: "terminal", label: "TERMINAL",   short: "TERMINAL" },
      { id: "heart",    label: "HERZSCHLAG", short: "PULS" }
    ],

    MILESTONES: [
      { target: 100n,        label: "Erste Hundert" },
      { target: 1000n,       label: "1.000 Sekunden" },
      { target: 3600n,       label: "1 Stunde" },
      { target: 10000n,      label: "10.000 Sekunden" },
      { target: 86400n,      label: "1 ganzer Tag" },
      { target: 100000n,     label: "Hunderttausend" },
      { target: 250000n,     label: "Viertelmillion" },
      { target: 500000n,     label: "Halbe Million" },
      { target: 604800n,     label: "1 Woche" },
      { target: 1000000n,    label: "1 Million Sek." },
      { target: 2592000n,    label: "30 Tage" },
      { target: 5000000n,    label: "5 Millionen Sek." },
      { target: 10000000n,   label: "10 Millionen Sek." },
      { target: 31536000n,   label: "1 volles Jahr" },
      { target: 100000000n,  label: "100 Millionen" },
      { target: 1000000000n, label: "1 Milliarde Sek." }
    ],

    RANKS: [
      { id: "spark",     minSec: 0n,         name: "Sekunden-Funke",    symbol: "✦", tier: 1, reqLabel: "Start" },
      { id: "minute",    minSec: 60n,        name: "Minuten-Wächter",   symbol: "◈", tier: 1, reqLabel: "1 Min." },
      { id: "hour",      minSec: 3600n,      name: "Stunden-Architekt", symbol: "❖", tier: 1, reqLabel: "1 Std." },
      { id: "day",       minSec: 86400n,     name: "Tages-Chronist",    symbol: "⬡", tier: 2, reqLabel: "1 Tag" },
      { id: "week",      minSec: 604800n,    name: "Wochen-Navigator",  symbol: "✧", tier: 2, reqLabel: "1 Woche" },
      { id: "month",     minSec: 2592000n,   name: "Mond-Hüter",        symbol: "☾", tier: 3, reqLabel: "30 Tage" },
      { id: "century",   minSec: 8640000n,   name: "Zenturien-Wächter", symbol: "⏣", tier: 3, reqLabel: "100 Tage" },
      { id: "year",      minSec: 31536000n,  name: "Jahres-Souverän",   symbol: "♛", tier: 4, reqLabel: "1 Jahr" },
      { id: "star",      minSec: 100000000n, name: "Sternen-Chronist",  symbol: "✶", tier: 4, reqLabel: "100 Mio. s" },
      { id: "aeon",      minSec: 315360000n, name: "Äonen-Meister",     symbol: "∞", tier: 4, reqLabel: "10 Jahre" }
    ],

    ACHIEVEMENTS: [
      { id: "first_minute",    icon: "✦" },
      { id: "night_owl",       icon: "☾" },
      { id: "early_bird",      icon: "☀" },
      { id: "time_traveler",   icon: "⏳" },
      { id: "deep_sleeper",    icon: "❄" },
      { id: "pattern_catcher", icon: "◎" },
      { id: "pattern_master",  icon: "★" },
      { id: "archivist",       icon: "❖" },
      { id: "goal_setter",     icon: "⚑" },
      { id: "backup_pro",      icon: "⇄" },
      { id: "focus_zen",       icon: "◉" },
      { id: "streak_week",     icon: "🔥" },
      { id: "card_creator",    icon: "▣" },
      { id: "anomaly_hunter",  icon: "◈" },
      { id: "shop_buyer",      icon: "★" },
      { id: "sealed_opener",   icon: "🔓" },
      { id: "terminal_hacker", icon: ">_" },
      { id: "art_collector",   icon: "🎨" },
      { id: "orbit_architect", icon: "🛰" }
    ]
  };
})(window.NeonChronos = window.NeonChronos || {});
