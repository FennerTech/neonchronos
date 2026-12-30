/* ==========================================================================
   NEON CHRONOS – Zentrale Konfiguration, 30-Modul-Katalog & Shop/Relikte
   ========================================================================== */
(function (NC) {
  "use strict";

  NC.config = {
    APP_VERSION: "1.14",
    CHANGELOG: [
      {
        version: "1.14",
        date: "2026-12-30",
        badge: { de: "AKTUELL", en: "CURRENT" },
        items: {
          de: [
            "Neues Sternen-Shop-Fenster (★ SHOP): Der Chronos-Sternen-Shop öffnet sich jetzt jederzeit als eigenes, übersichtliches Popup-Fenster (Desktop 3-spaltig, Smartphone 1-spaltig mit fest klebendem „×“ oben) – dein aktuelles Modul bleibt im Hintergrund offen!",
            "Direkte „★ STERNEN-SHOP“-Buttons überall dort, wo Sterne verdient oder ausgegeben werden: in der Kopfzeile (★ SHOP), in der THEME-Leiste, bei den Hintergründen (TON), bei den Aufgaben/Challenges, im 🎮 SPIELSTAND sowie beim Klick auf jedes gesperrte 🔒 (Shop)-Extra. Der Shop bleibt zusätzlich als eines der 200 Module synchron erhalten."
          ],
          en: [
            "New Star Shop Window (★ SHOP): the Chronos Star Shop now opens anytime as its own clean modal window (3 columns on desktop, 1 column with sticky top '×' on smartphones) – keeping your active module untouched in the background!",
            "Direct '★ STAR SHOP' buttons wherever stars are earned or spent: header bar (★ SHOP), THEME drawer, AUDIO/backgrounds drawer, Daily/Weekly Challenges, 🎮 GAME HUB, and clicking any locked 🔒 (Shop) item. Also stays synced as one of the 200 modules."
          ]
        }
      },
      {
        version: "1.13",
        date: "2026-12-30",
        items: {
          de: [
            "Sternen-Shop jetzt mit 1 Klick direkt aus der THEME- & AUDIO-Leiste erreichbar: Gesperrte Ziffern-Stile (🔒 7-SEG LED, FLIP-CLOCK, RETRO CRT), Shop-Themes und Hintergrund-Effekte sind klar mit 🔒 (Shop) markiert und öffnen beim Anklicken sofort den Sternen-Shop – zusätzlich gibt es den Direkt-Button „★ STERNEN-SHOP →“ neben den Ziffern-Stilen!"
          ],
          en: [
            "1-click Star Shop jump straight from the THEME & AUDIO drawers: locked digit styles (🔒 7-SEG LED, FLIP-CLOCK, RETRO CRT), Shop themes, and background effects are now clearly tagged with 🔒 (Shop) and jump straight into the Star Shop on click – plus a direct '★ STAR SHOP →' button next to the digit styles!"
          ]
        }
      },
      {
        version: "1.12",
        date: "2026-12-30",
        items: {
          de: [
            "Dauerhaft deutlichere Hervorhebung der 5 aktiven Favoriten-Tabs sowie der 5 Tab-Plätze (Drop-Zone) im Modul-Manager – mit leuchtenden Neon-Rahmen, klarerem Kontrast und einem eigenen eingerahmten Slot-Tray."
          ],
          en: [
            "Permanently stronger visual highlight on the 5 active favorite tabs and the 5 active slot cards (drop zone) in the Module Manager – featuring crisp neon frames, brighter contrast, and a softly illuminated slot tray."
          ]
        }
      },
      {
        version: "1.11",
        date: "2026-12-30",
        items: {
          de: [
            "Neuer Gesamt-Zähler „✦ ZEITFÄNGE“ (EN: TIME CATCHES): Zählt ab sofort automatisch alles mit, was du aktiv einfängst – Zeit-Anomalien, 100-Äonen-Erscheinungen, Zeit-Kometen, Muster-Radar-Fänge sowie alle zukünftigen fangbaren Objekte!",
            "Dezent & klickbar rechts in der Muster-Radar-Leiste platziert (blitzt bei jedem Fang kurz golden auf, öffnet per Klick direkt 📊 STATISTIK, verschwindet automatisch im Klassik-Modus) und als hervorgehobene Hauptzeile in der ausführlichen Gaming-Statistik."
          ],
          en: [
            "New universal '✦ TIME CATCHES' counter: automatically tracks everything you actively catch – Time Anomalies, 100-Aeon Archive orbs, Time Comets, Pattern Radar catches, and any future catchable objects!",
            "Subtly placed on the right side of the Pattern Radar bar (flashes softly gold on every catch, clicks straight into 📊 STATISTICS, hides cleanly in Classic Mode) and featured at the top of the Detailed Gaming Statistics."
          ]
        }
      },
      {
        version: "1.10",
        date: "2026-12-30",
        items: {
          de: [
            "Deutlich besser sichtbare Modul-Tab-Leiste: Die 5 aktiven Favoriten-Tabs und „⊞ MODULE (200)“ haben nun klar abgegrenzte Neon-Kacheln, kontrastreichere Schrift sowie elegante Gold-, Grün- und Cyan-Akzente, damit man sofort erkennt, dass sich dahinter alle 200 Module verbergen."
          ],
          en: [
            "More prominent Module Tab Bar: the 5 active favorite tabs and '⊞ MODULES (200)' now feature clearly framed neon tiles, crisper label contrast, and distinct gold, green, and cyan highlights so visitors immediately spot all 200 modules."
          ]
        }
      },
      {
        version: "1.09",
        date: "2026-12-29",
        items: {
          de: [
            "Smartphone-Optimierung für Spielstand, Statistik & alle Popups: Das Schließen-„×“ klebt jetzt fest sichtbar oben am Bildschirmrand (kein Abschneiden mehr durch mobile Browser-Leisten dank 100dvh).",
            "Kompakte mobile Navigation im 🎮 SPIELSTAND: Statt 7 Reihen Tab-Buttons gibt es am Handy nun eine platzsparende 2-Zeilen-Statusleiste und ein einzelnes Auswahlfeld + 1-Klick-Button für Übersicht/Statistik – so sind alle Werte sofort ohne Scrollen sichtbar!"
          ],
          en: [
            "Smartphone overhaul for Game Hub, Statistics & all modals: the close '×' button now stays pinned cleanly at the top edge (never cut off by mobile browser toolbars thanks to 100dvh).",
            "Compact mobile navigation inside 🎮 GAME HUB: replaces 7 rows of tab buttons on phones with a slim 2-line player bar plus a single dropdown switcher & 1-tap Overview/Stats toggle so your numbers appear immediately!"
          ]
        }
      },
      {
        version: "1.08",
        date: "2026-12-29",
        items: {
          de: [
            "Echter Komplett-Reset (↺ ZURÜCKSETZEN): Löscht nach deutlicher Sicherheitsabfrage nun restlos den gesamten Spiel- und Zählerstand aus dem Browser-Speicher (Zähler, Statistiken, Level/XP, Sammelkarten, Relikte, 100-Äonen-Archiv, Turm, Bosse, Erfolge, Zeitkapseln, Ziele & Einstellungen) und startet NEON CHRONOS sauber bei 0 neu."
          ],
          en: [
            "True Full Factory Reset (↺ RESET): After a clear confirmation prompt, now completely wipes all saved game & counter data from localStorage (counter, statistics, Level/XP, collectible cards, Relics, 100-Aeon Archive, Tower, Bosses, achievements, time capsules, goals & settings) and restarts NEON CHRONOS fresh from 0."
          ]
        }
      },
      {
        version: "1.07",
        date: "2026-12-29",
        items: {
          de: [
            "Das 100-Äonen-Archiv (Phase II ab 12/12 Basis-Relikten): Langzeit-Fangjagd über ~1–1,5 Jahre (alle 20–30 Min.) mit 100 kosmischen Fragmenten in 10 Epochen (🟢 Äonen-Splitter 81 %, 🔵 Phasen-Kristalle 18 % & 🟡 Legendäre Singularitäts-Kerne 1 % für die 10 Meister-Artefakte).",
            "Imposante Groß-Triumph-Feiern beim Abschließen der 11 großen Haupt-Aufgaben (u. a. 12/12 Relikte, 100/100 Äonen-Archiv, 200/200 Module, 64/64 Kalender, Turm-Etage 100, 60/60 Karten).",
            "Neuer Tab 📊 STATISTIK im 🎮 SPIELSTAND mit Gesamt-Fortschritt, 4 KPI-Karten, 4 Bereichen (2-spaltig am Desktop, mobil ohne Quetschen) und klarer „gefangen / noch offen“-Anzeige.",
            "Volle Desktop-Breite im Game-Hub, anklickbare Relikt-Vitrine mit Funddatum & XP-Bonus-Anzeige, Umschalter für Gaming- & Klassik-Modus, Desktop-Tooltips sowie kompaktes Smartphone-Klappmenü (☰ MENÜ)."
          ],
          en: [
            "The 100-Aeon Archive (Phase II unlocked at 12/12 Core Relics): ~1–1.5 year long-term hunt (every 20–30 min) for 100 cosmic fragments across 10 epochs (🟢 Aeon Shards 81%, 🔵 Phase Crystals 18% & 🟡 Legendary Singularity Cores 1% for the 10 Master Artifacts).",
            "Grand Triumph celebration banners whenever one of the 11 major goals is completed (12/12 Relics, 100/100 Aeon Archive, 200/200 Modules, 64/64 Calendars, Tower Floor 100, 60/60 Cards, etc.).",
            "New 📊 STATISTICS tab inside 🎮 GAME HUB with overall progress %, 4 KPI cards, 4 sections (2-column desktop layout, crisp mobile layout) showing both caught and remaining counts.",
            "Full desktop width for the Game Hub, clickable Relic Showcase with catch dates & XP bonus badges, Gaming vs. Classic Mode toggle, desktop-only tooltips, and collapsible mobile menu (☰ MENU)."
          ]
        }
      },
      {
        version: "1.06",
        date: "2026-12-29",
        items: {
          de: [
            "Großes Chronos RPG & zentrales 🎮 SPIELSTAND-Cockpit (Taste G) – 100 % Einzelspieler bei völlig unmanipulierbarem Sekundenzähler!",
            "Alle 12 vernetzten Langzeit-Systeme: Spieler-Level 1–100, 200-Module-Entdecker-Pass, 64-Kalender-Weltreise, Chrono-Gefährte (5 Stufen), Kostenloser Jahreszeiten-Pass (20 Stufen), 100-Etagen-Chronos-Turm, 4 Zeit-Bosskämpfe, Tägliche 3-Disziplinen-Prüfung, 9-Talente-Fähigkeitenbaum, 60-Karten-Sammelalbum mit Booster-Packs, 12-Kapitel-Schnitzeljagd „Das Chronos-Mysterium“, Live-Zeit-Kometen & Ruhmeshalle/Schatzkammer (inkl. Quanten-Splitter & Relikte).",
            "Ausführliche, laienverständliche Erklärungen (DE/EN) für alle 200 Module in ruhiger Einzelansicht + direkter „? ERKLÄRUNG“-Button über jedem Modul."
          ],
          en: [
            "Major Chronos RPG & central 🎮 GAME HUB (key G) – 100% single-player with a completely untouchable total second counter!",
            "All 12 interconnected long-term systems: Player Level 1–100, 200-Module Explorer Pass, 64-Calendar World Tour, Chrono Companion (5 stages), Free Seasonal Pass (20 tiers), 100-Floor Chronos Tower, 4 Time Boss Battles, Daily 3-Discipline Trial, 9-Talent Skill Tree, 60-Card Collection Album with free Boosters, 12-Chapter 'Chronos Mystery' Hunt, Live Time Comets & Hall of Fame / Treasure Vault (incl. Quantum Shards & Relics).",
            "Beginner-friendly explanations (DE/EN) for all 200 modules in a clean single-module dropdown reader + direct '? EXPLAIN' button above every active module."
          ]
        }
      },
      {
        version: "1.05",
        date: "2026-12-29",
        items: {
          de: [
            "200 einzigartige Module komplett erreicht – darunter 64 faszinierende Kalender (Antike, Weltkulturen, Reformen, Astronomie & Popkultur), alle mit eigener Live-Uhr!",
            "Neues Modul #200: Master 20-Kalender-Live-Vergleich für heute oder jedes Wunschdatum.",
            "Drag & Drop im Modul-Manager inkl. schwebendem Neon-Drag-Dock beim Scrollen durch den Katalog.",
            "Modul-Vollbild (Seitengröße) für alle 200 Module (Button ⛶ / Taste E, Schließen mit ✕ oder ESC) – mit dezent mit-tickender Sekundenzahl oben links.",
            "Neues Handbuch (📖 ANLEITUNG) mit Schnellstart & alphabetischer A–Z-Erklärung aller 200 Module sowie dieser Versionsverlauf (v1.05)."
          ],
          en: [
            "Reached 200 unique modules – including 64 fascinating calendars (ancient, world cultures, reforms, astronomy & pop culture), each with its own live clock!",
            "New Module #200: Master 20-Calendar Live Comparator for today or any custom date.",
            "Drag & Drop in the Module Manager including a floating Neon Drag-Dock when scrolling down the catalog.",
            "Module Fullscreen (page-size stage mode) for all 200 modules (button ⛶ / key E, close with ✕ or ESC) with subtle live total seconds top-left.",
            "New Guide (📖 GUIDE) with Quick Start & alphabetical A–Z directory of all 200 modules plus this changelog (v1.05)."
          ]
        }
      },
      {
        version: "1.04",
        date: "2026-12-28",
        items: {
          de: [
            "Große 10-Welten-Erweiterung: Exotische Uhren, Mathematik, Kosmos, Generative Kunst, Web-Audio-Synthese (0 Audiodateien), Minispiele, Alltags-Tools, Kultur, Abenteuer & Power-Tools.",
            "Modul-Manager 2.0 mit Live-Suche, dynamischen Kategorie-Filtern, Favoriten-Sets & Lazy-Mount (0 % Leerlauf-Last)."
          ],
          en: [
            "Major 10-Worlds expansion: exotic clocks, math, cosmos, generative art, Web Audio synthesis (0 audio files), mini-games, daily tools, culture, quests & power tools.",
            "Module Manager 2.0 with live search, dynamic category chips, favorite tab profiles & lazy-mount (0% idle load)."
          ]
        }
      },
      {
        version: "1.03",
        date: "2026-12-28",
        items: {
          de: [
            "Kosmische Spezial-Module: Orbit-Raumstation (18 Strukturen × 5 Ausbaustufen), Lebender Zeit-Organismus, Geheim-Terminal, Generativer Fingerabdruck & Chronos Wrapped.",
            "Verbesserte Kopfzeile, Zahl in Worten direkt unter dem Hauptzähler & umgekehrte Sprachumschaltung (EN/DE)."
          ],
          en: [
            "Cosmic special modules: Orbit Station (18 structures × 5 upgrade tiers), Living Time Organism, Secret Terminal, Generative Fingerprint & Chronos Wrapped.",
            "Refined header layout, number-in-words directly below the main counter & intuitive EN/DE language toggle."
          ]
        }
      },
      {
        version: "1.02",
        date: "2026-12-27",
        items: {
          de: [
            "5+1 anpassbare Tab-Leiste mit persönlichem Favoriten (Tab 1), Silvester-Countdown, DSGVO-konformem Besucherzähler & Impressum/Datenschutz.",
            "Textgrößen-Steuerung (A− / A / A+), Responsive Smartphone-/Tablet-Ansicht & Zweisprachigkeit (DE/EN)."
          ],
          en: [
            "5+1 customizable tab bar with personal favorite (Tab 1), New Year's Eve countdown, GDPR-compliant visitor counter & legal notice.",
            "Font-size controls (A− / A / A+), responsive mobile/tablet layout & full bilingual DE/EN support."
          ]
        }
      },
      {
        version: "1.00",
        date: "2026-12-26",
        items: {
          de: [
            "Erstveröffentlichung von NEON CHRONOS – Der ewige Echtzeit-Sekundenzähler im Neon-Design mit Hintergrund-Weiterzählung, Meilensteinen, Muster-Radar & lokaler Speicherung."
          ],
          en: [
            "Initial release of NEON CHRONOS – the eternal real-time neon second counter with background persistence, milestones, pattern radar & local storage."
          ]
        }
      }
    ],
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
