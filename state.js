/* ==========================================================================
   NEON CHRONOS – Zustand, Persistenz, Consent, Transfer-Code & JSON/TXT-Backup
   ========================================================================== */
(function (NC) {
  "use strict";

  const {
    STORAGE_KEY,
    TIME_KEY,
    META_KEY,
    FONT_SCALE_KEY,
    FONT_SCALES,
    THEMES,
    SOUND_PROFILES,
    MODULES,
    DEFAULT_PINNED_TABS,
    MAX_PINNED_TABS,
    WORLD_CITIES,
    DEFAULT_WORLD_CITIES,
    JOURNAL_MOODS
  } = NC.config;
  const { getLocalDateKey, formatDateTime, formatNumber } = NC.formatters;
  const CONSENT_KEY = "neonChronosConsent";

  function tr(key) {
    return NC.i18n ? NC.i18n.t(key) : key;
  }

  function createDefaultStats() {
    return {
      visits: 0,
      longestSessionSec: 0,
      longestAbsenceSec: 0,
      currentStreak: 0,
      bestStreak: 0,
      lastVisitDay: null,
      activityDays: {},
      weekdayVisits: [0, 0, 0, 0, 0, 0, 0],
      hourBuckets: [0, 0, 0, 0], // 0: Morgen(5-11), 1: Tag(11-17), 2: Abend(17-22), 3: Nacht(22-5)
      totalLiveSeconds: 0
    };
  }

  function createDefaultTimeGameBest() {
    return { "5": null, "10": null, "30": null, attempts: 0 };
  }

  function createDefaultGameStats() {
    return {
      sniperBestCombo: 0,
      sniperBestMs: null,
      reflexBestMs: null,
      rhythmBestLvl: 0,
      quizBest: 0,
      puzzleSolved: 0
    };
  }

  function createDefaultPomodoro() {
    return { focusMin: 25, breakMin: 5, completedToday: 0, completedDate: null, totalCompleted: 0 };
  }

  function createDefaultChallenges() {
    return {
      dayKey: null,
      weekKey: null,
      daily: { liveSec: 0, gamePlayed: 0, captures: 0 },
      weekly: { pomoDone: 0, journalDone: 0, goalsDone: 0 },
      claimed: {},
      stars: 0
    };
  }

  let isResetting = false;

  function createDefaultMeta(keepLang) {
    return {
      startTimestamp: null,
      lastVisibleTime: null,
      lastVisibleCount: null,
      theme: "green",
      customColors: { green: "#63ffae", cyan: "#45e8d0" },
      autoTheme: false,
      digitStyle: "mono",
      bgAnim: "stars",
      bgDesktop: false,
      customMotto: "",
      lang: keepLang || (NC.i18n ? NC.i18n.getLang() : "de"),
      fontScale: 1,
      extrasOpen: true,
      pinnedTabs: DEFAULT_PINNED_TABS.slice(),
      evolutionMode: false,
      soundMode: "off",
      volume: 70,
      ambientDrone: false,
      audioMixer: { space: 0, rain: 0, ocean: 0, brown: 0 },
      chimeInterval: 0,
      speechEnabled: false,
      melodyAutoTick: false,
      melodyScale: "pentatonic",
      orbitBuilt: {},
      orbitSpentEnergy: 0,
      terminalSecrets: {},
      tabProfiles: [],
      extData: {},
      rpg: {},
      gamingMode: true,
      effectsEnabled: true,
      focusStarfield: true,
      extendedTime: false,
      tabTicker: true,
      highestRankId: "spark",
      shopOwned: {},
      shopPrefs: {
        gradient: "none",
        frame: "none",
        tickFx: "none",
        particleStyle: "default",
        tileStyle: "default",
        titleStyle: "default",
        prestigeCrown: false,
        prestigeEternal: false
      },
      auraEnabled: false,
      relics: {},
      seasonBadges: {},
      birthDate: "",
      eventCountdowns: [],
      workday: { start: "08:00", end: "17:00" },
      snapshots: [],
      patternLog: [],
      customGoals: [],
      achievements: {},
      stats: createDefaultStats(),
      timeGameBest: createDefaultTimeGameBest(),
      gameStats: createDefaultGameStats(),
      sideTrackers: [],
      pomodoro: createDefaultPomodoro(),
      worldCities: DEFAULT_WORLD_CITIES.slice(),
      visualizerMode: "binary",
      challenges: createDefaultChallenges(),
      journal: []
    };
  }

  const state = {
    count: 0n,
    lastUpdate: Date.now(),
    lastSave: Date.now(),
    startTimestamp: Date.now(),
    hasExistingSave: false,
    sessionStartTime: Date.now(),
    currentSessionSec: 0,
    activeTabId: DEFAULT_PINNED_TABS[0],
    meta: createDefaultMeta()
  };

  // ====================
  // SPEICHER-EINWILLIGUNG (CONSENT)
  // ====================
  function getConsentStatus() {
    try {
      if (localStorage.getItem(CONSENT_KEY) === "accepted") return "accepted";
      if (sessionStorage.getItem(CONSENT_KEY) === "session") return "session";
    } catch {}
    return "pending";
  }

  function canPersist() {
    return getConsentStatus() === "accepted";
  }

  function acceptStorageConsent() {
    try {
      sessionStorage.removeItem(CONSENT_KEY);
      localStorage.setItem(CONSENT_KEY, "accepted");
      if (NC.i18n) localStorage.setItem(NC.i18n.LANG_KEY, NC.i18n.getLang());
      localStorage.setItem(FONT_SCALE_KEY, String(state.meta.fontScale));
    } catch {}
    save();
  }

  function declineStorageConsent() {
    try {
      sessionStorage.setItem(CONSENT_KEY, "session");
      localStorage.removeItem(CONSENT_KEY);
    } catch {}
  }

  // ====================
  // SANITIZER
  // ====================
  const validCityTzs = new Set(WORLD_CITIES.map(c => c.tz));
  const validMoodIds = new Set(JOURNAL_MOODS.map(m => m.id));

  function sanitizePinnedTabs(arr) {
    if (!Array.isArray(arr)) return DEFAULT_PINNED_TABS.slice();
    const validIds = new Set(MODULES.map(m => m.id));
    const unique = [];
    for (const id of arr) {
      if (typeof id === "string" && validIds.has(id) && !unique.includes(id)) {
        unique.push(id);
        if (unique.length >= MAX_PINNED_TABS) break;
      }
    }
    return unique.length ? unique : DEFAULT_PINNED_TABS.slice();
  }

  function sanitizeTabProfiles(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(p => p && typeof p.id === "string" && typeof p.name === "string" && Array.isArray(p.tabs))
      .map(p => ({ id: p.id, name: p.name.slice(0, 32), tabs: sanitizePinnedTabs(p.tabs) }))
      .slice(0, 12);
  }

  function sanitizeExtData(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch {
      return {};
    }
  }

  function sanitizeSnapshots(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(s =>
      s && typeof s.countStr === "string" && /^\d+$/.test(s.countStr) && Number.isFinite(s.timestamp)
    ).slice(0, 100);
  }

  function sanitizePatternLog(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(p =>
      p && typeof p.valueStr === "string" && /^\d+$/.test(p.valueStr) &&
      typeof p.type === "string" && ["caught", "seen", "bg"].includes(p.status)
    ).slice(0, 200);
  }

  function sanitizeGoals(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(g =>
      g && typeof g.id === "string" && typeof g.title === "string" &&
      typeof g.targetCountStr === "string" && /^\d+$/.test(g.targetCountStr)
    ).slice(0, 50);
  }

  function sanitizeEventCountdowns(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(e =>
      e && typeof e.id === "string" && typeof e.title === "string" && Number.isFinite(e.targetTimestamp)
    ).slice(0, 30);
  }

  function sanitizeMapTs(obj) {
    const clean = {};
    if (!obj || typeof obj !== "object") return clean;
    for (const [k, v] of Object.entries(obj)) {
      if (typeof k === "string" && (Number.isFinite(v) || v === true)) clean[k] = v;
    }
    return clean;
  }

  function sanitizeStats(obj) {
    const base = createDefaultStats();
    if (!obj || typeof obj !== "object") return base;
    if (Number.isFinite(obj.visits) && obj.visits >= 0) base.visits = Math.floor(obj.visits);
    if (Number.isFinite(obj.longestSessionSec) && obj.longestSessionSec >= 0) base.longestSessionSec = Math.floor(obj.longestSessionSec);
    if (Number.isFinite(obj.longestAbsenceSec) && obj.longestAbsenceSec >= 0) base.longestAbsenceSec = Math.floor(obj.longestAbsenceSec);
    if (Number.isFinite(obj.currentStreak) && obj.currentStreak >= 0) base.currentStreak = Math.floor(obj.currentStreak);
    if (Number.isFinite(obj.bestStreak) && obj.bestStreak >= 0) base.bestStreak = Math.floor(obj.bestStreak);
    if (typeof obj.lastVisitDay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(obj.lastVisitDay)) base.lastVisitDay = obj.lastVisitDay;
    if (Number.isFinite(obj.totalLiveSeconds) && obj.totalLiveSeconds >= 0) base.totalLiveSeconds = Math.floor(obj.totalLiveSeconds);
    if (Array.isArray(obj.weekdayVisits) && obj.weekdayVisits.length === 7) {
      base.weekdayVisits = obj.weekdayVisits.map(v => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0));
    }
    if (Array.isArray(obj.hourBuckets) && obj.hourBuckets.length === 4) {
      base.hourBuckets = obj.hourBuckets.map(v => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0));
    }
    if (obj.activityDays && typeof obj.activityDays === "object") {
      const entries = Object.entries(obj.activityDays)
        .filter(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && Number.isFinite(v) && v > 0)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .slice(-400);
      for (const [k, v] of entries) base.activityDays[k] = Math.floor(v);
    }
    return base;
  }

  function sanitizeTimeGameBest(obj) {
    const base = createDefaultTimeGameBest();
    if (!obj || typeof obj !== "object") return base;
    for (const k of ["5", "10", "30"]) {
      if (Number.isFinite(obj[k]) && obj[k] >= 0) base[k] = Math.round(obj[k]);
    }
    if (Number.isFinite(obj.attempts) && obj.attempts >= 0) base.attempts = Math.floor(obj.attempts);
    return base;
  }

  function sanitizeGameStats(obj) {
    const base = createDefaultGameStats();
    if (!obj || typeof obj !== "object") return base;
    if (Number.isFinite(obj.sniperBestCombo)) base.sniperBestCombo = Math.max(0, Math.floor(obj.sniperBestCombo));
    if (Number.isFinite(obj.sniperBestMs)) base.sniperBestMs = Math.max(0, Math.round(obj.sniperBestMs));
    if (Number.isFinite(obj.reflexBestMs)) base.reflexBestMs = Math.max(0, Math.round(obj.reflexBestMs));
    if (Number.isFinite(obj.rhythmBestLvl)) base.rhythmBestLvl = Math.max(0, Math.floor(obj.rhythmBestLvl));
    if (Number.isFinite(obj.quizBest)) base.quizBest = Math.max(0, Math.floor(obj.quizBest));
    if (Number.isFinite(obj.puzzleSolved)) base.puzzleSolved = Math.max(0, Math.floor(obj.puzzleSolved));
    return base;
  }

  function sanitizeSideTrackers(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(t =>
      t && typeof t.id === "string" && typeof t.title === "string" && Number.isFinite(t.startTimestamp)
    ).slice(0, 30);
  }

  function sanitizePomodoro(obj) {
    const base = createDefaultPomodoro();
    if (!obj || typeof obj !== "object") return base;
    if (Number.isFinite(obj.focusMin) && obj.focusMin >= 1 && obj.focusMin <= 180) base.focusMin = Math.round(obj.focusMin);
    if (Number.isFinite(obj.breakMin) && obj.breakMin >= 1 && obj.breakMin <= 60) base.breakMin = Math.round(obj.breakMin);
    if (Number.isFinite(obj.completedToday) && obj.completedToday >= 0) base.completedToday = Math.floor(obj.completedToday);
    if (typeof obj.completedDate === "string") base.completedDate = obj.completedDate;
    if (Number.isFinite(obj.totalCompleted) && obj.totalCompleted >= 0) base.totalCompleted = Math.floor(obj.totalCompleted);
    return base;
  }

  function sanitizeWorldCities(arr) {
    if (!Array.isArray(arr)) return DEFAULT_WORLD_CITIES.slice();
    const out = [];
    for (const tz of arr) {
      if (typeof tz === "string" && validCityTzs.has(tz) && !out.includes(tz)) {
        out.push(tz);
        if (out.length >= 12) break;
      }
    }
    return out.length ? out : DEFAULT_WORLD_CITIES.slice();
  }

  function sanitizeChallenges(obj) {
    const base = createDefaultChallenges();
    if (!obj || typeof obj !== "object") return base;
    if (typeof obj.dayKey === "string") base.dayKey = obj.dayKey;
    if (typeof obj.weekKey === "string") base.weekKey = obj.weekKey;
    if (obj.daily && typeof obj.daily === "object") {
      if (Number.isFinite(obj.daily.liveSec)) base.daily.liveSec = Math.max(0, Math.floor(obj.daily.liveSec));
      if (Number.isFinite(obj.daily.gamePlayed)) base.daily.gamePlayed = Math.max(0, Math.floor(obj.daily.gamePlayed));
      if (Number.isFinite(obj.daily.captures)) base.daily.captures = Math.max(0, Math.floor(obj.daily.captures));
    }
    if (obj.weekly && typeof obj.weekly === "object") {
      if (Number.isFinite(obj.weekly.pomoDone)) base.weekly.pomoDone = Math.max(0, Math.floor(obj.weekly.pomoDone));
      if (Number.isFinite(obj.weekly.journalDone)) base.weekly.journalDone = Math.max(0, Math.floor(obj.weekly.journalDone));
      if (Number.isFinite(obj.weekly.goalsDone)) base.weekly.goalsDone = Math.max(0, Math.floor(obj.weekly.goalsDone));
    }
    if (obj.claimed && typeof obj.claimed === "object") {
      for (const [k, v] of Object.entries(obj.claimed)) if (typeof k === "string" && v) base.claimed[k] = true;
    }
    if (Number.isFinite(obj.stars) && obj.stars >= 0) base.stars = Math.floor(obj.stars);
    return base;
  }

  function sanitizeJournal(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(j =>
      j && typeof j.id === "string" && typeof j.text === "string" &&
      typeof j.countStr === "string" && /^\d+$/.test(j.countStr) && Number.isFinite(j.timestamp)
    ).map(j => ({
      id: j.id, timestamp: j.timestamp, countStr: j.countStr,
      mood: validMoodIds.has(j.mood) ? j.mood : "inspired",
      text: j.text.slice(0, 300)
    })).slice(0, 150);
  }

  function sanitizeAudioMixer(obj) {
    const base = { space: 0, rain: 0, ocean: 0, brown: 0 };
    if (!obj || typeof obj !== "object") return base;
    for (const k of Object.keys(base)) {
      if (Number.isFinite(obj[k])) base[k] = Math.max(0, Math.min(100, Math.round(obj[k])));
    }
    return base;
  }

  function applyMetaObject(p) {
    if (!p || typeof p !== "object") return;
    if (Number.isFinite(p.startTimestamp) && p.startTimestamp > 0) state.meta.startTimestamp = p.startTimestamp;
    if (Number.isFinite(p.lastVisibleTime) && p.lastVisibleTime > 0) state.meta.lastVisibleTime = p.lastVisibleTime;
    if (typeof p.lastVisibleCount === "string" && /^\d+$/.test(p.lastVisibleCount)) state.meta.lastVisibleCount = p.lastVisibleCount;
    if (THEMES.some(t => t.id === p.theme)) state.meta.theme = p.theme;
    if (p.customColors && typeof p.customColors === "object") {
      if (/^#[0-9a-fA-F]{6}$/.test(p.customColors.green)) state.meta.customColors.green = p.customColors.green;
      if (/^#[0-9a-fA-F]{6}$/.test(p.customColors.cyan)) state.meta.customColors.cyan = p.customColors.cyan;
    }
    state.meta.autoTheme = Boolean(p.autoTheme);
    if (["mono", "led", "flip", "crt", "nixie", "outline", "luxury"].includes(p.digitStyle)) state.meta.digitStyle = p.digitStyle;
    if (["none", "stars", "matrix", "waves", "aurora", "fireflies", "grid"].includes(p.bgAnim)) state.meta.bgAnim = p.bgAnim;
    state.meta.bgDesktop = Boolean(p.bgDesktop);
    if (typeof p.customMotto === "string") state.meta.customMotto = p.customMotto.slice(0, 80);
    if (p.lang === "de" || p.lang === "en") {
      state.meta.lang = p.lang;
      if (NC.i18n) NC.i18n.setLang(p.lang, false);
    }
    if (Number.isFinite(p.fontScale) && FONT_SCALES.includes(p.fontScale)) state.meta.fontScale = p.fontScale;
    state.meta.extrasOpen = p.extrasOpen !== false;
    state.meta.pinnedTabs = sanitizePinnedTabs(p.pinnedTabs);
    state.meta.evolutionMode = Boolean(p.evolutionMode);
    if (SOUND_PROFILES.some(sp => sp.id === p.soundMode)) state.meta.soundMode = p.soundMode;
    if (Number.isFinite(p.volume)) state.meta.volume = Math.max(0, Math.min(100, Math.round(p.volume)));
    state.meta.ambientDrone = Boolean(p.ambientDrone);
    state.meta.audioMixer = sanitizeAudioMixer(p.audioMixer);
    if (state.meta.ambientDrone && state.meta.audioMixer.space === 0) state.meta.audioMixer.space = 60;
    if ([0, 15, 30, 60].includes(p.chimeInterval)) state.meta.chimeInterval = p.chimeInterval;
    state.meta.speechEnabled = Boolean(p.speechEnabled);
    state.meta.melodyAutoTick = Boolean(p.melodyAutoTick);
    if (["pentatonic", "minor", "cyber"].includes(p.melodyScale)) state.meta.melodyScale = p.melodyScale;
    state.meta.orbitBuilt = sanitizeMapTs(p.orbitBuilt);
    if (Number.isFinite(p.orbitSpentEnergy) && p.orbitSpentEnergy >= 0) state.meta.orbitSpentEnergy = Math.floor(p.orbitSpentEnergy);
    state.meta.terminalSecrets = sanitizeMapTs(p.terminalSecrets);
    state.meta.tabProfiles = sanitizeTabProfiles(p.tabProfiles);
    state.meta.extData = sanitizeExtData(p.extData);
    state.meta.rpg = sanitizeExtData(p.rpg);
    state.meta.gamingMode = p.gamingMode !== false;
    state.meta.effectsEnabled = p.effectsEnabled !== false;
    state.meta.focusStarfield = p.focusStarfield !== false;
    state.meta.extendedTime = Boolean(p.extendedTime);
    state.meta.tabTicker = p.tabTicker !== false;
    if (typeof p.highestRankId === "string") state.meta.highestRankId = p.highestRankId;
    state.meta.shopOwned = sanitizeMapTs(p.shopOwned);
    if (p.shopPrefs && typeof p.shopPrefs === "object") {
      const sp = p.shopPrefs;
      if (["none", "sunset", "prism", "aurora"].includes(sp.gradient)) state.meta.shopPrefs.gradient = sp.gradient;
      if (["none", "hud", "pulse", "gold", "prism"].includes(sp.frame)) state.meta.shopPrefs.frame = sp.frame;
      if (["none", "heartbeat", "shimmer"].includes(sp.tickFx)) state.meta.shopPrefs.tickFx = sp.tickFx;
      if (["default", "stars", "rings", "snow"].includes(sp.particleStyle)) state.meta.shopPrefs.particleStyle = sp.particleStyle;
      if (["default", "glass", "capsule", "holo"].includes(sp.tileStyle)) state.meta.shopPrefs.tileStyle = sp.tileStyle;
      if (["default", "gold", "neon"].includes(sp.titleStyle)) state.meta.shopPrefs.titleStyle = sp.titleStyle;
      state.meta.shopPrefs.prestigeCrown = Boolean(sp.prestigeCrown);
      state.meta.shopPrefs.prestigeEternal = Boolean(sp.prestigeEternal);
    }
    state.meta.auraEnabled = Boolean(p.auraEnabled);
    state.meta.relics = sanitizeMapTs(p.relics);
    state.meta.seasonBadges = sanitizeMapTs(p.seasonBadges);
    if (typeof p.birthDate === "string") state.meta.birthDate = p.birthDate.slice(0, 20);
    state.meta.eventCountdowns = sanitizeEventCountdowns(p.eventCountdowns);
    if (p.workday && typeof p.workday === "object") {
      if (/^\d{2}:\d{2}$/.test(p.workday.start)) state.meta.workday.start = p.workday.start;
      if (/^\d{2}:\d{2}$/.test(p.workday.end)) state.meta.workday.end = p.workday.end;
    }
    state.meta.snapshots = sanitizeSnapshots(p.snapshots);
    state.meta.patternLog = sanitizePatternLog(p.patternLog);
    state.meta.customGoals = sanitizeGoals(p.customGoals);
    state.meta.achievements = sanitizeMapTs(p.achievements);
    state.meta.stats = sanitizeStats(p.stats);
    state.meta.timeGameBest = sanitizeTimeGameBest(p.timeGameBest);
    state.meta.gameStats = sanitizeGameStats(p.gameStats);
    state.meta.sideTrackers = sanitizeSideTrackers(p.sideTrackers);
    state.meta.pomodoro = sanitizePomodoro(p.pomodoro);
    state.meta.worldCities = sanitizeWorldCities(p.worldCities);
    if (["binary", "osc", "radar"].includes(p.visualizerMode)) state.meta.visualizerMode = p.visualizerMode;
    state.meta.challenges = sanitizeChallenges(p.challenges);
    state.meta.journal = sanitizeJournal(p.journal);
  }

  // ====================
  // LADEN & SPEICHERN
  // ====================
  function load() {
    try {
      const savedCount = localStorage.getItem(STORAGE_KEY);
      const savedTime = localStorage.getItem(TIME_KEY);
      const savedMetaRaw = localStorage.getItem(META_KEY);

      if (savedCount !== null && /^\d+$/.test(savedCount)) {
        state.count = BigInt(savedCount);
        state.hasExistingSave = true;
      }

      if (savedTime !== null) {
        const parsed = Number(savedTime);
        if (Number.isFinite(parsed) && parsed > 0) state.lastUpdate = parsed;
      }

      if (savedMetaRaw) applyMetaObject(JSON.parse(savedMetaRaw));

      const directScale = Number(sessionStorage.getItem(FONT_SCALE_KEY) || localStorage.getItem(FONT_SCALE_KEY));
      if (Number.isFinite(directScale) && FONT_SCALES.includes(directScale)) state.meta.fontScale = directScale;

      const sessExtras = sessionStorage.getItem("neonChronosExtrasOpen");
      if (sessExtras === "0" || sessExtras === "1") state.meta.extrasOpen = sessExtras === "1";

      state.activeTabId = state.meta.pinnedTabs[0] || DEFAULT_PINNED_TABS[0];

      if (state.meta.startTimestamp) {
        state.startTimestamp = state.meta.startTimestamp;
      } else if (state.hasExistingSave) {
        const approxMs = Number(state.count) * 1000;
        state.startTimestamp = Number.isFinite(approxMs) && state.lastUpdate - approxMs > 0
          ? state.lastUpdate - approxMs
          : Date.now();
        state.meta.startTimestamp = state.startTimestamp;
      } else {
        state.startTimestamp = Date.now();
        state.meta.startTimestamp = state.startTimestamp;
      }
    } catch (e) {
      console.warn("Speicher nicht verfügbar:", e);
    }
  }

  function save() {
    if (isResetting || !canPersist()) return;
    try {
      state.meta.startTimestamp = state.startTimestamp;
      if (NC.i18n) state.meta.lang = NC.i18n.getLang();
      if (!document.hidden) {
        state.meta.lastVisibleTime = Date.now();
        state.meta.lastVisibleCount = state.count.toString();
      }
      localStorage.setItem(STORAGE_KEY, state.count.toString());
      localStorage.setItem(TIME_KEY, String(state.lastUpdate));
      localStorage.setItem(META_KEY, JSON.stringify(state.meta));
      localStorage.setItem(FONT_SCALE_KEY, String(state.meta.fontScale));
      if (NC.i18n) localStorage.setItem(NC.i18n.LANG_KEY, state.meta.lang);
      state.lastSave = Date.now();
    } catch (e) {
      console.warn("Speichern fehlgeschlagen:", e);
    }
  }

  function recordVisit() {
    const stats = state.meta.stats;
    const now = new Date();
    const todayKey = getLocalDateKey(now);

    stats.visits += 1;
    stats.activityDays[todayKey] = (stats.activityDays[todayKey] || 0) + 1;

    // Wochentags- & Tageszeit-Profil (#27)
    const dow = (now.getDay() + 6) % 7; // Mo=0..So=6
    stats.weekdayVisits[dow] = (stats.weekdayVisits[dow] || 0) + 1;
    const hr = now.getHours();
    const bucket = (hr >= 5 && hr < 11) ? 0 : (hr >= 11 && hr < 17) ? 1 : (hr >= 17 && hr < 22) ? 2 : 3;
    stats.hourBuckets[bucket] = (stats.hourBuckets[bucket] || 0) + 1;

    if (stats.lastVisitDay !== todayKey) {
      if (stats.lastVisitDay) {
        const prevDate = new Date(stats.lastVisitDay + "T12:00:00");
        const currDate = new Date(todayKey + "T12:00:00");
        const diffDays = Math.round((currDate - prevDate) / 86400000);
        if (diffDays === 1) stats.currentStreak += 1;
        else if (diffDays > 1) stats.currentStreak = 1;
      } else {
        stats.currentStreak = 1;
      }
      stats.lastVisitDay = todayKey;
    }

    if (stats.currentStreak > stats.bestStreak) stats.bestStreak = stats.currentStreak;

    const keys = Object.keys(stats.activityDays).sort();
    while (keys.length > 400) delete stats.activityDays[keys.shift()];
  }

  function recordAbsence(awaySeconds) {
    if (Number.isFinite(awaySeconds) && awaySeconds > state.meta.stats.longestAbsenceSec) {
      state.meta.stats.longestAbsenceSec = Math.floor(awaySeconds);
    }
  }

  function resetCounterState() {
    isResetting = true;
    const now = Date.now();
    const keepLang = NC.i18n ? NC.i18n.getLang() : state.meta.lang;
    state.count = 0n;
    state.lastUpdate = now;
    state.lastSave = now;
    state.startTimestamp = now;
    state.hasExistingSave = false;
    state.currentSessionSec = 0;
    state.sessionStartTime = now;
    state.activeTabId = DEFAULT_PINNED_TABS[0];
    state.meta = createDefaultMeta(keepLang);
    state.meta.startTimestamp = now;

    // Alle Spiel- & Zählerdaten restlos aus dem Browser-Speicher löschen
    // (Einwilligung & gewählte Sprache bleiben erhalten, damit kein neues Cookie-Popup stört)
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TIME_KEY);
      localStorage.removeItem(META_KEY);
      localStorage.removeItem(FONT_SCALE_KEY);
    } catch {}
    try {
      sessionStorage.removeItem("neonChronosExtrasOpen");
      sessionStorage.removeItem(FONT_SCALE_KEY);
    } catch {}
  }

  // ====================
  // TRANSFER-CODE & JSON/TXT-EXPORT (#28)
  // ====================
  function encodeBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function decodeBase64Utf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function buildTransferCode() {
    const payload = {
      v: 5,
      c: state.count.toString(),
      u: state.lastUpdate,
      s: state.startTimestamp,
      t: state.meta.theme,
      l: NC.i18n ? NC.i18n.getLang() : state.meta.lang,
      fs: state.meta.fontScale,
      exo: state.meta.extrasOpen ? 1 : 0,
      pt: state.meta.pinnedTabs,
      e: state.meta.evolutionMode ? 1 : 0,
      x: state.meta.extendedTime ? 1 : 0,
      gm: state.meta.gamingMode ? 1 : 0,
      k: state.meta.snapshots.slice(0, 50),
      pl: state.meta.patternLog.slice(0, 80),
      cg: state.meta.customGoals.slice(0, 30),
      ach: state.meta.achievements,
      st: state.meta.stats,
      rk: state.meta.highestRankId,
      tg: state.meta.timeGameBest,
      gs: state.meta.gameStats,
      tr: state.meta.sideTrackers.slice(0, 20),
      ec: state.meta.eventCountdowns.slice(0, 20),
      pm: state.meta.pomodoro,
      wc: state.meta.worldCities,
      ch: state.meta.challenges,
      jn: state.meta.journal.slice(0, 60),
      sh: state.meta.shopOwned,
      sp: state.meta.shopPrefs,
      rl: state.meta.relics,
      sb: state.meta.seasonBadges,
      ds: state.meta.digitStyle,
      bg: state.meta.bgAnim,
      bgd: state.meta.bgDesktop ? 1 : 0,
      cc: state.meta.customColors,
      au: state.meta.auraEnabled ? 1 : 0,
      mo: state.meta.customMotto,
      bd: state.meta.birthDate,
      wd: state.meta.workday,
      ob: state.meta.orbitBuilt,
      oe: state.meta.orbitSpentEnergy,
      ts: state.meta.terminalSecrets,
      tp: state.meta.tabProfiles,
      ed: state.meta.extData,
      rpg: state.meta.rpg
    };
    return "NC1:" + encodeBase64Utf8(JSON.stringify(payload));
  }

  function importTransferCode(raw) {
    const cleaned = raw.trim();
    if (!cleaned.startsWith("NC1:")) throw new Error(tr("transfer_err_prefix"));
    const data = JSON.parse(decodeBase64Utf8(cleaned.slice(4)));

    if (!data || typeof data.c !== "string" || !/^\d+$/.test(data.c)) throw new Error(tr("transfer_err_count"));
    if (!Number.isFinite(data.u) || data.u <= 0) throw new Error(tr("transfer_err_time"));

    state.count = BigInt(data.c);
    state.lastUpdate = data.u;
    state.startTimestamp = (Number.isFinite(data.s) && data.s > 0) ? data.s : data.u;
    state.meta.startTimestamp = state.startTimestamp;

    if (THEMES.some(t => t.id === data.t)) state.meta.theme = data.t;
    if (data.l === "de" || data.l === "en") {
      state.meta.lang = data.l;
      if (NC.i18n) NC.i18n.setLang(data.l, canPersist());
    }
    if (Number.isFinite(data.fs) && FONT_SCALES.includes(data.fs)) state.meta.fontScale = data.fs;
    if (data.exo !== undefined) state.meta.extrasOpen = Boolean(data.exo);
    if (Array.isArray(data.pt)) {
      state.meta.pinnedTabs = sanitizePinnedTabs(data.pt);
      state.activeTabId = state.meta.pinnedTabs[0];
    }
    state.meta.evolutionMode = Boolean(data.e);
    if (data.x !== undefined) state.meta.extendedTime = Boolean(data.x);
    if (data.gm !== undefined) state.meta.gamingMode = Boolean(data.gm);
    if (Array.isArray(data.k)) state.meta.snapshots = sanitizeSnapshots(data.k);
    if (Array.isArray(data.pl)) state.meta.patternLog = sanitizePatternLog(data.pl);
    if (Array.isArray(data.cg)) state.meta.customGoals = sanitizeGoals(data.cg);
    if (data.ach) state.meta.achievements = sanitizeMapTs(data.ach);
    if (data.st) state.meta.stats = sanitizeStats(data.st);
    if (typeof data.rk === "string") state.meta.highestRankId = data.rk;
    if (data.tg) state.meta.timeGameBest = sanitizeTimeGameBest(data.tg);
    if (data.gs) state.meta.gameStats = sanitizeGameStats(data.gs);
    if (Array.isArray(data.tr)) state.meta.sideTrackers = sanitizeSideTrackers(data.tr);
    if (Array.isArray(data.ec)) state.meta.eventCountdowns = sanitizeEventCountdowns(data.ec);
    if (data.pm) state.meta.pomodoro = sanitizePomodoro(data.pm);
    if (Array.isArray(data.wc)) state.meta.worldCities = sanitizeWorldCities(data.wc);
    if (data.ch) state.meta.challenges = sanitizeChallenges(data.ch);
    if (Array.isArray(data.jn)) state.meta.journal = sanitizeJournal(data.jn);
    if (data.sh) state.meta.shopOwned = sanitizeMapTs(data.sh);
    if (data.sp && typeof data.sp === "object") {
      const sp = data.sp;
      if (["none", "sunset", "prism", "aurora"].includes(sp.gradient)) state.meta.shopPrefs.gradient = sp.gradient;
      if (["none", "hud", "pulse", "gold", "prism"].includes(sp.frame)) state.meta.shopPrefs.frame = sp.frame;
      if (["none", "heartbeat", "shimmer"].includes(sp.tickFx)) state.meta.shopPrefs.tickFx = sp.tickFx;
      if (["default", "stars", "rings", "snow"].includes(sp.particleStyle)) state.meta.shopPrefs.particleStyle = sp.particleStyle;
      if (["default", "glass", "capsule", "holo"].includes(sp.tileStyle)) state.meta.shopPrefs.tileStyle = sp.tileStyle;
      if (["default", "gold", "neon"].includes(sp.titleStyle)) state.meta.shopPrefs.titleStyle = sp.titleStyle;
      state.meta.shopPrefs.prestigeCrown = Boolean(sp.prestigeCrown);
      state.meta.shopPrefs.prestigeEternal = Boolean(sp.prestigeEternal);
    }
    if (data.rl) state.meta.relics = sanitizeMapTs(data.rl);
    if (data.sb) state.meta.seasonBadges = sanitizeMapTs(data.sb);
    if (["mono", "led", "flip", "crt", "nixie", "outline", "luxury"].includes(data.ds)) state.meta.digitStyle = data.ds;
    if (["none", "stars", "matrix", "waves", "aurora", "fireflies", "grid"].includes(data.bg)) state.meta.bgAnim = data.bg;
    if (data.bgd !== undefined) state.meta.bgDesktop = Boolean(data.bgd);
    if (data.cc && typeof data.cc === "object") {
      if (/^#[0-9a-fA-F]{6}$/.test(data.cc.green)) state.meta.customColors.green = data.cc.green;
      if (/^#[0-9a-fA-F]{6}$/.test(data.cc.cyan)) state.meta.customColors.cyan = data.cc.cyan;
    }
    if (data.au !== undefined) state.meta.auraEnabled = Boolean(data.au);
    if (typeof data.mo === "string") state.meta.customMotto = data.mo.slice(0, 80);
    if (typeof data.bd === "string") state.meta.birthDate = data.bd.slice(0, 20);
    if (data.wd && typeof data.wd === "object") {
      if (/^\d{2}:\d{2}$/.test(data.wd.start)) state.meta.workday.start = data.wd.start;
      if (/^\d{2}:\d{2}$/.test(data.wd.end)) state.meta.workday.end = data.wd.end;
    }
    if (data.ob) state.meta.orbitBuilt = sanitizeMapTs(data.ob);
    if (Number.isFinite(data.oe) && data.oe >= 0) state.meta.orbitSpentEnergy = Math.floor(data.oe);
    if (data.ts) state.meta.terminalSecrets = sanitizeMapTs(data.ts);
    if (Array.isArray(data.tp)) state.meta.tabProfiles = sanitizeTabProfiles(data.tp);
    if (data.ed && typeof data.ed === "object") state.meta.extData = sanitizeExtData(data.ed);
    if (data.rpg && typeof data.rpg === "object") state.meta.rpg = sanitizeExtData(data.rpg);
  }

  function exportJsonBackup() {
    return JSON.stringify({
      format: "NEON_CHRONOS_BACKUP_V1",
      exportedAt: Date.now(),
      count: state.count.toString(),
      lastUpdate: state.lastUpdate,
      startTimestamp: state.startTimestamp,
      meta: state.meta
    }, null, 2);
  }

  function importJsonBackup(jsonStr) {
    const obj = JSON.parse(jsonStr);
    if (!obj || typeof obj.count !== "string" || !/^\d+$/.test(obj.count) || !Number.isFinite(obj.lastUpdate)) {
      throw new Error(tr("backup_loaded_err"));
    }
    state.count = BigInt(obj.count);
    state.lastUpdate = obj.lastUpdate;
    state.startTimestamp = Number.isFinite(obj.startTimestamp) ? obj.startTimestamp : obj.lastUpdate;
    if (obj.meta) applyMetaObject(obj.meta);
    state.activeTabId = state.meta.pinnedTabs[0];
  }

  function exportTextArchive() {
    const lines = [
      "==============================================",
      "NEON CHRONOS – ZEITKAPSEL & LOGBUCH ARCHIV",
      `Stand: ${formatNumber(state.count)} Sekunden (${formatDateTime(Date.now())})`,
      "==============================================",
      "",
      "--- ZEITKAPSEL-MOMENTE ---"
    ];
    if (!state.meta.snapshots.length) lines.push("(keine Einträge)");
    for (const s of state.meta.snapshots) {
      const sealed = s.unlockAt && Date.now() < s.unlockAt && !s.unsealed;
      lines.push(`[${formatDateTime(s.timestamp)} | ${formatNumber(BigInt(s.countStr))} s] ${sealed ? "(VERSIEGELT)" : s.note}`);
    }
    lines.push("", "--- CHRONOS-LOGBUCH ---");
    if (!state.meta.journal.length) lines.push("(keine Einträge)");
    for (const j of state.meta.journal) {
      lines.push(`[${formatDateTime(j.timestamp)} | ${formatNumber(BigInt(j.countStr))} s | ${j.mood}] ${j.text}`);
    }
    return lines.join("\n");
  }

  NC.state = state;
  NC.storage = {
    CONSENT_KEY,
    getConsentStatus,
    canPersist,
    acceptStorageConsent,
    declineStorageConsent,
    load,
    save,
    recordVisit,
    recordAbsence,
    resetCounterState,
    buildTransferCode,
    importTransferCode,
    exportJsonBackup,
    importJsonBackup,
    exportTextArchive
  };
})(window.NeonChronos = window.NeonChronos || {});
