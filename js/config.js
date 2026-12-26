/* ==========================================================================
   NEON CHRONOS – Zentrale Konfiguration, 15-Modul-Katalog & Spiel-Konstanten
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

    // Vollständiger 16-Modul-Katalog (im 6. Tab "Module" verwaltbar)
    MODULES: [
      // Bestehende 5 Kern-Module
      { id: "milestones", icon: "★", cat: "core",  nameKey: "mod_milestones_name", descKey: "mod_milestones_desc" },
      { id: "goals",      icon: "⚑", cat: "core",  nameKey: "mod_goals_name",      descKey: "mod_goals_desc" },
      { id: "archive",    icon: "◎", cat: "core",  nameKey: "mod_archive_name",    descKey: "mod_archive_desc" },
      { id: "capsule",    icon: "❖", cat: "core",  nameKey: "mod_capsule_name",    descKey: "mod_capsule_desc" },
      { id: "chronicle",  icon: "▦", cat: "core",  nameKey: "mod_chronicle_name",  descKey: "mod_chronicle_desc" },
      // 11 Erweiterungs-Module
      { id: "yearcount",  icon: "🎆", cat: "time", nameKey: "mod_yearcount_name",  descKey: "mod_yearcount_desc" },
      { id: "numlab",     icon: "⌗", cat: "time",  nameKey: "mod_numlab_name",     descKey: "mod_numlab_desc" },
      { id: "timegame",   icon: "⚡", cat: "play",  nameKey: "mod_timegame_name",   descKey: "mod_timegame_desc" },
      { id: "trackers",   icon: "⏱", cat: "tools", nameKey: "mod_trackers_name",   descKey: "mod_trackers_desc" },
      { id: "pomodoro",   icon: "◔", cat: "tools", nameKey: "mod_pomodoro_name",   descKey: "mod_pomodoro_desc" },
      { id: "stopwatch",  icon: "◷", cat: "tools", nameKey: "mod_stopwatch_name",  descKey: "mod_stopwatch_desc" },
      { id: "timebars",   icon: "▬", cat: "time",  nameKey: "mod_timebars_name",   descKey: "mod_timebars_desc" },
      { id: "visualizer", icon: "∿", cat: "time",  nameKey: "mod_visualizer_name", descKey: "mod_visualizer_desc" },
      { id: "worldclock", icon: "🌐", cat: "time",  nameKey: "mod_worldclock_name", descKey: "mod_worldclock_desc" },
      { id: "challenges", icon: "✦", cat: "play",  nameKey: "mod_challenges_name", descKey: "mod_challenges_desc" },
      { id: "journal",    icon: "✎", cat: "play",  nameKey: "mod_journal_name",    descKey: "mod_journal_desc" }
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
      { id: "green",  name: "Neon Grün",    color: "#63ffae", bg: "#050b0a", unlockSec: 0n,       unlockLabel: "Start" },
      { id: "cyan",   name: "Cyber Cyan",   color: "#45f0ff", bg: "#04090e", unlockSec: 86400n,   unlockLabel: "1 Tag" },
      { id: "gold",   name: "Solar Gold",   color: "#ffd166", bg: "#0c0905", unlockSec: 604800n,  unlockLabel: "1 Woche" },
      { id: "red",    name: "Plasma Rot",   color: "#ff6b81", bg: "#0c0507", unlockSec: 2592000n, unlockLabel: "1 Monat" },
      { id: "violet", name: "Ultraviolett", color: "#c084fc", bg: "#08050e", unlockSec: 8640000n, unlockLabel: "100 Tage" }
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
      { id: "card_creator",    icon: "▣" }
    ]
  };
})(window.NeonChronos = window.NeonChronos || {});
