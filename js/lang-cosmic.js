/* ==========================================================================
   NEON CHRONOS – Sprachpaket DE & EN für die 9 Kosmos-, Klang- & Kreativ-Features
   ========================================================================== */
(function (NC) {
  "use strict";

  NC.langs = NC.langs || { de: {}, en: {} };

  Object.assign(NC.langs.de, {
    extras_toggle_kicker: "DEINE MODULE & WERKZEUGE (5 FAVORITEN + 36 MODULE)",
    tab_modules_btn: "⊞ MODULE (36)",
    modules_catalog_title: "ALLE 36 VERFÜGBAREN MODULE",

    // 6 neue Module im Katalog
    mod_organism_name: "Chronos-Organismus",
    mod_organism_desc: "Lebendiger Neon-Fraktal-Baum, der mit jeder realen Sekunde wächst & mutiert.",
    mod_planets_name: "Planeten & Relativität",
    mod_planets_desc: "Mars-Sols, ISS-Orbits & echte Einstein-Zeitdilatation gegenüber GPS-Satelliten.",
    mod_melody_name: "Sekunden-Melodie",
    mod_melody_desc: "Übersetzt jede Ziffer live per Web Audio in eine harmonische Neon-Melodie.",
    mod_history_name: "Sekunden-Zeitreise",
    mod_history_desc: "Wenn 1 Sekunde = 1 Jahr wäre: deine laufende Reise durch die Weltgeschichte.",
    mod_fingerprint_name: "Sekunden-Kunst",
    mod_fingerprint_desc: "Einmaliges generatives Neon-Mandala deiner Sekunde – als PNG-Wallpaper.",
    mod_orbit_name: "Orbit-Station",
    mod_orbit_desc: "Baue aus passiver Sekunden-Energie dein eigenes animiertes Neon-Sonnensystem.",

    // 3 neue Erfolge
    ach_terminal_hacker_t: "Matrix-Operator",
    ach_terminal_hacker_d: "Einen geheimen Code im Neon-Chronos-Terminal entschlüsselt.",
    ach_terminal_hacker_h: "Öffne das Terminal (>_) und suche nach versteckten Befehlen.",
    ach_art_collector_t: "Zeit-Künstler",
    ach_art_collector_d: "Einen einzigartigen Sekunden-Fingerabdruck als PNG gespeichert.",
    ach_art_collector_h: "Speichere im Modul „Sekunden-Kunst“ ein generatives Mandala.",
    ach_orbit_architect_t: "Orbit-Architekt",
    ach_orbit_architect_d: "Das erste Modul deiner persönlichen Orbit-Station errichtet.",
    ach_orbit_architect_h: "Baue im Modul „Orbit-Station“ dein erstes kosmisches Upgrade.",

    // #1 Chronos-Organismus
    org_title: "CHRONOS-ORGANISMUS · LEBENDIGES ZEIT-BIOTOP",
    org_stage_lbl: "ENTWICKLUNGSSTUFE",
    org_replay_btn: "▶ WACHSTUMS-ZEITRAFFER",
    org_replaying: "⏳ ZEITRAFFER LÄUFT …",
    org_stage_0: "Quanten-Keim",
    org_stage_1: "Neon-Spross",
    org_stage_2: "Plasma-Geflecht",
    org_stage_3: "Kristall-Krone",
    org_stage_4: "Sternen-Baum",
    org_stage_5: "Äonen-Organismus",
    org_meta: "Tiefe: {depth} · Verzweigungen: {branches} · Blüten: {blooms}",

    // #2 Planeten & Relativität
    pl_title: "PLANETEN- & RELATIVITÄTS-UHR (SEIT DEINEM START)",
    pl_mars: "MARS-TAGE (SOLS)",
    pl_venus: "VENUS-TAGE",
    pl_iss: "ISS-ERDUMRUNDUNGEN",
    pl_jupiter: "JUPITER-ROTATIONEN",
    pl_moon: "MOND-UMLÄUFE",
    pl_mercury: "MERKUR-JAHRE",
    pl_rel_title: "EINSTEIN-ZEITDILATATION (ERDE VS. GPS-SATELLIT)",
    pl_rel_net: "NETTO-ZEITVERSATZ SEIT START",
    pl_rel_desc: "Durch die stärkere Erdgravitation vergeht deine Zeit hier unten rund 38,6 Mikrosekunden pro Tag langsamer als an Bord eines GPS-Satelliten im Orbit.",

    // #3 Sekunden-Melodie
    mel_title: "DIE ZAHL ALS MUSIK · LIVE-SONIFIKATION (100 % SYNTHESE)",
    mel_play_btn: "▶ AKTUELLE ZAHL ABSPIELEN",
    mel_auto_on: "LIVE-TICK-MELODIE: AN",
    mel_auto_off: "LIVE-TICK-MELODIE: AUS",
    mel_scale_pentatonic: "PENTATONIK",
    mel_scale_minor: "SPHÄRISCH-MOLL",
    mel_scale_cyber: "CYBER-SYNTH",
    mel_hint: "Jede Ziffer (0–9) erzeugt live einen eigenen reinen Synthesizer-Ton – ganz ohne Audiodateien. Klicke auf Tasten oder spiele deinen Zählerstand ab!",

    // #5 Geheim-Terminal
    btn_term_title: "Neon-Kommandozeile / Terminal öffnen (Taste T)",
    term_title: "NEON CHRONOS TERMINAL · KOMMANDOZEILE",
    term_ph: "Befehl eingeben (z. B. help, status, oracle 1000000, hack) …",
    term_run: "AUSFÜHREN",
    term_welcome: "NEON CHRONOS OS v4.0 bereit. Tippe „help“ für Befehle – oder finde geheime Codes …",
    term_help: "Befehle: help · status · oracle <zahl> · theme <green|cyan|gold|red|violet> · calc <2+2> · quote · say <text> · hack · clear",
    term_unknown: "Unbekannter Befehl „{cmd}“. Tippe „help“ für die Übersicht.",
    term_secret_found: "★ GEHEIM-CODE ENTSCHLÜSSELT: +{stars} ★ Chronos-Sterne!",
    term_secret_dup: "Geheim-Code bereits eingelöst – aber guter Geschmack!",
    sc_term: "Geheim-Terminal / Kommandozeile öffnen",

    // #6 Sekunden-Zeitreise
    hist_title: "SEKUNDEN-ZEITREISE · DEIN ZÄHLER ALS WELTGESCHICHTE",
    hist_scale_1: "1 s = 1 Jahr",
    hist_scale_100: "1 s = 100 Jahre",
    hist_scale_1000: "1 s = 1.000 Jahre",
    hist_equiv_lbl: "DEIN ÄQUIVALENT IN JAHREN",
    hist_era_lbl: "AKTUELLE HISTORISCHE EPOCHE",
    hist_next_lbl: "NÄCHSTE EPOCHE IN",

    // #7 Bordcomputer / Vorlese-Stimme
    speech_on: "BORDCOMPUTER-STIMME: AN",
    speech_off: "BORDCOMPUTER-STIMME: AUS",
    speech_now: "🗣 ZAHL VORLESEN",
    speech_unsupported: "Sprachausgabe wird von diesem Browser leider nicht unterstützt.",
    speech_tpl: "{words} Sekunden. System nominal.",
    speech_ms_tpl: "Meilenstein erreicht: {label}.",
    speech_rank_tpl: "Neuer Rang freigeschaltet: {rank}.",

    // #8 Generativer Fingerabdruck
    fp_title: "GENERATIVER FINGERABDRUCK · NEON-MANDALA DEINER SEKUNDE",
    fp_live_on: "LIVE-SYNC: AN",
    fp_live_off: "EINGEFROREN",
    fp_seed_ph: "Eigene Wunschzahl …",
    fp_apply: "ZEICHNEN",
    fp_dl: "↓ ALS PNG-WALLPAPER",
    fp_seed_info: "Einzigartiges Muster für Sekunde #{val}",
    fp_saved_k: "KUNSTWERK GESPEICHERT",

    // #9 Orbit-Station
    orb_title: "ORBIT-KRAFTWERK & RAUMSTATION (PASSIVE SEKUNDEN-ENERGIE)",
    orb_energy_lbl: "VERFÜGBARE CHRONOS-ENERGIE: ⚡ {val}",
    orb_desc: "Jede real vergangene Sekunde liefert 1 ⚡ Energie – rein kosmetisch, dein Sekundenzähler bleibt völlig unberührt!",
    orb_build: "BAUEN ({cost} ⚡)",
    orb_upgrade: "AUSBAUEN LV.{next} ({cost} ⚡)",
    orb_max: "★ MAX LEVEL (5/5)",
    orb_lvl: "Lv. {lvl}/5",
    orb_progress: "AUSBAU: {done} / {total} STUFEN",
    orb_built: "✓ IM ORBIT AKTIV",
    orb_no_energy: "Noch nicht genug Chronos-Energie – lass die Zeit einfach für dich arbeiten!",
    orb_item_sat_1: "Aufklärungs-Satellit",
    orb_item_solar_ring: "Solar-Kollektorring",
    orb_item_sat_2: "Relais-Sonde",
    orb_item_moon_base: "Orbit-Mondstation",
    orb_item_beacon: "Chronos-Leuchtfeuer",
    orb_item_comet: "Kometen-Wächter",
    orb_item_stargate: "Quanten-Sprungtor",
    orb_item_dyson: "Dyson-Lichtkrone",
    orb_item_asteroid_belt: "Asteroiden-Gürtel",
    orb_item_twin_moon: "Kristall-Zwillingsmond",
    orb_item_plasma_shield: "Plasma-Schutzschild",
    orb_item_nebula_veil: "Kosmischer Nebel-Schleier",
    orb_item_fleet: "Wächter-Raumflotte",
    orb_item_wormhole: "Einstein-Rosen-Wurmloch",
    orb_item_ringworld: "Mega-Ringwelt",
    orb_item_binary_star: "Goldener Begleitstern",
    orb_item_pulsar_towers: "Pulsar-Strahlenkranz",
    orb_item_aeon_citadel: "Äonen-Zitadelle",

    // #10 Zeitraffer-Rückblick im Zeitstrahl
    tl_play_btn: "🎞 ZEITRAFFER ABSPIELEN",
    tl_stop_btn: "■ ZEITRAFFER STOPPEN",
    tl_cinema_end: "★ DEINE REISE LÄUFT WEITER · {val} SEKUNDEN & ZÄHLEND ∞"
  });

  Object.assign(NC.langs.en, {
    extras_toggle_kicker: "YOUR MODULES & TOOLS (5 FAVORITES + 36 MODULES)",
    tab_modules_btn: "⊞ MODULES (36)",
    modules_catalog_title: "ALL 36 AVAILABLE MODULES",

    // 6 new modules
    mod_organism_name: "Chronos Organism",
    mod_organism_desc: "Living neon fractal tree that grows & mutates with every real second.",
    mod_planets_name: "Planets & Relativity",
    mod_planets_desc: "Mars Sols, ISS orbits & real Einstein time dilation vs. GPS satellites.",
    mod_melody_name: "Second Melody",
    mod_melody_desc: "Translates every digit live via Web Audio into a harmonic neon melody.",
    mod_history_name: "History Time-Travel",
    mod_history_desc: "If 1 second = 1 year: your live journey through human & cosmic history.",
    mod_fingerprint_name: "Second Art",
    mod_fingerprint_desc: "Unique generative neon mandala of your exact second – save as PNG wallpaper.",
    mod_orbit_name: "Orbit Station",
    mod_orbit_desc: "Build your own animated neon orbital system from passive second energy.",

    // 3 new achievements
    ach_terminal_hacker_t: "Matrix Operator",
    ach_terminal_hacker_d: "Decoded a secret command inside the Neon Chronos Terminal.",
    ach_terminal_hacker_h: "Open the Terminal (>_) and search for hidden commands.",
    ach_art_collector_t: "Time Artist",
    ach_art_collector_d: "Saved a unique generative second fingerprint as PNG.",
    ach_art_collector_h: "Download a generative mandala in the \"Second Art\" module.",
    ach_orbit_architect_t: "Orbit Architect",
    ach_orbit_architect_d: "Constructed the first module of your personal Orbit Station.",
    ach_orbit_architect_h: "Build your first cosmic upgrade in the \"Orbit Station\" module.",

    // #1 Chronos Organism
    org_title: "CHRONOS ORGANISM · LIVING TIME BIOTOPE",
    org_stage_lbl: "EVOLUTION STAGE",
    org_replay_btn: "▶ GROWTH TIMELAPSE",
    org_replaying: "⏳ TIMELAPSE PLAYING …",
    org_stage_0: "Quantum Seed",
    org_stage_1: "Neon Sprout",
    org_stage_2: "Plasma Network",
    org_stage_3: "Crystal Crown",
    org_stage_4: "Star Tree",
    org_stage_5: "Aeon Organism",
    org_meta: "Depth: {depth} · Branches: {branches} · Blooms: {blooms}",

    // #2 Planets & Relativity
    pl_title: "PLANETARY & RELATIVITY CLOCK (SINCE YOUR START)",
    pl_mars: "MARS DAYS (SOLS)",
    pl_venus: "VENUS DAYS",
    pl_iss: "ISS EARTH ORBITS",
    pl_jupiter: "JUPITER ROTATIONS",
    pl_moon: "LUNAR ORBITS",
    pl_mercury: "MERCURY YEARS",
    pl_rel_title: "EINSTEIN TIME DILATION (EARTH VS. GPS SATELLITE)",
    pl_rel_net: "NET TIME OFFSET SINCE START",
    pl_rel_desc: "Due to stronger Earth gravity, your time down here runs roughly 38.6 microseconds per day slower than aboard a GPS satellite in orbit.",

    // #3 Second Melody
    mel_title: "THE NUMBER AS MUSIC · LIVE SONIFICATION (100% SYNTHESIS)",
    mel_play_btn: "▶ PLAY CURRENT NUMBER",
    mel_auto_on: "LIVE TICK MELODY: ON",
    mel_auto_off: "LIVE TICK MELODY: OFF",
    mel_scale_pentatonic: "PENTATONIC",
    mel_scale_minor: "SPHERICAL MINOR",
    mel_scale_cyber: "CYBER SYNTH",
    mel_hint: "Each digit (0–9) plays a pure real-time synthesizer tone – zero audio files needed. Tap keys or play your counter!",

    // #5 Secret Terminal
    btn_term_title: "Open Neon Command Terminal (Key T)",
    term_title: "NEON CHRONOS TERMINAL · COMMAND LINE",
    term_ph: "Enter command (e.g. help, status, oracle 1000000, hack) …",
    term_run: "RUN",
    term_welcome: "NEON CHRONOS OS v4.0 ready. Type \"help\" for commands – or discover secret codes …",
    term_help: "Commands: help · status · oracle <num> · theme <green|cyan|gold|red|violet> · calc <2+2> · quote · say <text> · hack · clear",
    term_unknown: "Unknown command \"{cmd}\". Type \"help\" for available commands.",
    term_secret_found: "★ SECRET CODE UNLOCKED: +{stars} ★ Chronos Stars!",
    term_secret_dup: "Secret code already redeemed – great taste though!",
    sc_term: "Open Secret Terminal / Command Line",

    // #6 History Time-Travel
    hist_title: "SECOND TIME-TRAVEL · YOUR COUNTER AS WORLD HISTORY",
    hist_scale_1: "1 s = 1 Year",
    hist_scale_100: "1 s = 100 Years",
    hist_scale_1000: "1 s = 1,000 Years",
    hist_equiv_lbl: "YOUR EQUIVALENT IN YEARS",
    hist_era_lbl: "CURRENT HISTORICAL EPOCH",
    hist_next_lbl: "NEXT EPOCH IN",

    // #7 Bordcomputer Speech
    speech_on: "COMPUTER VOICE: ON",
    speech_off: "COMPUTER VOICE: OFF",
    speech_now: "🗣 SPEAK NUMBER",
    speech_unsupported: "Speech synthesis is not supported by this browser.",
    speech_tpl: "{words} seconds. System nominal.",
    speech_ms_tpl: "Milestone reached: {label}.",
    speech_rank_tpl: "New rank unlocked: {rank}.",

    // #8 Generative Fingerprint
    fp_title: "GENERATIVE FINGERPRINT · NEON MANDALA OF YOUR SECOND",
    fp_live_on: "LIVE SYNC: ON",
    fp_live_off: "FROZEN",
    fp_seed_ph: "Custom number …",
    fp_apply: "DRAW",
    fp_dl: "↓ SAVE PNG WALLPAPER",
    fp_seed_info: "Unique geometric pattern for second #{val}",
    fp_saved_k: "ARTWORK SAVED",

    // #9 Orbit Station
    orb_title: "ORBIT POWER STATION (PASSIVE SECOND ENERGY)",
    orb_energy_lbl: "AVAILABLE CHRONOS ENERGY: ⚡ {val}",
    orb_desc: "Every real elapsed second yields 1 ⚡ energy – purely cosmetic, your counter stays untouched!",
    orb_build: "BUILD ({cost} ⚡)",
    orb_upgrade: "UPGRADE LV.{next} ({cost} ⚡)",
    orb_max: "★ MAX LEVEL (5/5)",
    orb_lvl: "Lv. {lvl}/5",
    orb_progress: "PROGRESS: {done} / {total} TIERS",
    orb_built: "✓ ACTIVE IN ORBIT",
    orb_no_energy: "Not enough Chronos Energy yet – let time work for you!",
    orb_item_sat_1: "Recon Satellite",
    orb_item_solar_ring: "Solar Collector Ring",
    orb_item_sat_2: "Relay Probe",
    orb_item_moon_base: "Orbital Moon Base",
    orb_item_beacon: "Chronos Beacon",
    orb_item_comet: "Comet Sentinel",
    orb_item_stargate: "Quantum Jumpgate",
    orb_item_dyson: "Dyson Light Crown",
    orb_item_asteroid_belt: "Asteroid Belt",
    orb_item_twin_moon: "Crystal Twin Moon",
    orb_item_plasma_shield: "Plasma Shield",
    orb_item_nebula_veil: "Cosmic Nebula Veil",
    orb_item_fleet: "Sentinel Starfleet",
    orb_item_wormhole: "Einstein-Rosen Wormhole",
    orb_item_ringworld: "Mega Ringworld",
    orb_item_binary_star: "Golden Companion Star",
    orb_item_pulsar_towers: "Pulsar Beam Crown",
    orb_item_aeon_citadel: "Aeon Citadel",

    // #10 Timeline Timelapse Cinema
    tl_play_btn: "🎞 PLAY TIMELAPSE",
    tl_stop_btn: "■ STOP TIMELAPSE",
    tl_cinema_end: "★ YOUR JOURNEY CONTINUES · {val} SECONDS & COUNTING ∞"
  });
})(window.NeonChronos = window.NeonChronos || {});
