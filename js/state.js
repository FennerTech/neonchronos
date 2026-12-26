/* ==========================================================================
   NEON CHRONOS – Zustand, LocalStorage-Persistenz, Consent & Transfer-Code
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
  const { getLocalDateKey } = NC.formatters;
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
      totalLiveSeconds: 0
    };
  }

  function createDefaultTimeGameBest() {
    return { "5": null, "10": null, "30": null, attempts: 0 };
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

  const state = {
    count: 0n,
    lastUpdate: Date.now(),
    lastSave: Date.now(),
    startTimestamp: Date.now(),
    hasExistingSave: false,
    sessionStartTime: Date.now(),
    currentSessionSec: 0,
    activeTabId: DEFAULT_PINNED_TABS[0],
    meta: {
      startTimestamp: null,
      lastVisibleTime: null,
      lastVisibleCount: null,
      theme: "green",
      lang: NC.i18n ? NC.i18n.getLang() : "de",
      fontScale: 1,
      extrasOpen: true,
      pinnedTabs: DEFAULT_PINNED_TABS.slice(),
      evolutionMode: false,
      soundMode: "off",
      volume: 70,
      ambientDrone: false,
      effectsEnabled: true,
      focusStarfield: true,
      extendedTime: false,
      tabTicker: true,
      highestRankId: "spark",
      snapshots: [],
      patternLog: [],
      customGoals: [],
      achievements: {},
      stats: createDefaultStats(),
      timeGameBest: createDefaultTimeGameBest(),
      sideTrackers: [],
      pomodoro: createDefaultPomodoro(),
      worldCities: DEFAULT_WORLD_CITIES.slice(),
      visualizerMode: "binary",
      challenges: createDefaultChallenges(),
      journal: []
    }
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
      if (NC.i18n) {
        localStorage.setItem(NC.i18n.LANG_KEY, NC.i18n.getLang());
      }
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
  const validModuleIds = new Set(MODULES.map(m => m.id));
  const validCityTzs = new Set(WORLD_CITIES.map(c => c.tz));
  const validMoodIds = new Set(JOURNAL_MOODS.map(m => m.id));

  function sanitizePinnedTabs(arr) {
    if (!Array.isArray(arr)) return DEFAULT_PINNED_TABS.slice();
    const unique = [];
    for (const id of arr) {
      if (typeof id === "string" && validModuleIds.has(id) && !unique.includes(id)) {
        unique.push(id);
        if (unique.length >= MAX_PINNED_TABS) break;
      }
    }
    return unique.length ? unique : DEFAULT_PINNED_TABS.slice();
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

  function sanitizeAchievements(obj) {
    const clean = {};
    if (!obj || typeof obj !== "object") return clean;
    for (const [k, v] of Object.entries(obj)) {
      if (typeof k === "string" && Number.isFinite(v) && v > 0) clean[k] = v;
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
    if (typeof obj.lastVisitDay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(obj.lastVisitDay)) {
      base.lastVisitDay = obj.lastVisitDay;
    }
    if (Number.isFinite(obj.totalLiveSeconds) && obj.totalLiveSeconds >= 0) {
      base.totalLiveSeconds = Math.floor(obj.totalLiveSeconds);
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
      for (const [k, v] of Object.entries(obj.claimed)) {
        if (typeof k === "string" && v) base.claimed[k] = true;
      }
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
      id: j.id,
      timestamp: j.timestamp,
      countStr: j.countStr,
      mood: validMoodIds.has(j.mood) ? j.mood : "inspired",
      text: j.text.slice(0, 300)
    })).slice(0, 150);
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
        if (Number.isFinite(parsed) && parsed > 0) {
          state.lastUpdate = parsed;
        }
      }

      if (savedMetaRaw) {
        const p = JSON.parse(savedMetaRaw);
        if (p && typeof p === "object") {
          if (Number.isFinite(p.startTimestamp) && p.startTimestamp > 0) state.meta.startTimestamp = p.startTimestamp;
          if (Number.isFinite(p.lastVisibleTime) && p.lastVisibleTime > 0) state.meta.lastVisibleTime = p.lastVisibleTime;
          if (typeof p.lastVisibleCount === "string" && /^\d+$/.test(p.lastVisibleCount)) state.meta.lastVisibleCount = p.lastVisibleCount;
          if (THEMES.some(t => t.id === p.theme)) state.meta.theme = p.theme;
          if (p.lang === "de" || p.lang === "en") {
            state.meta.lang = p.lang;
            if (NC.i18n) NC.i18n.setLang(p.lang, false);
          }
          if (Number.isFinite(p.fontScale) && FONT_SCALES.includes(p.fontScale)) {
            state.meta.fontScale = p.fontScale;
          }
          state.meta.extrasOpen = p.extrasOpen !== false;
          state.meta.pinnedTabs = sanitizePinnedTabs(p.pinnedTabs);
          state.meta.evolutionMode = Boolean(p.evolutionMode);
          if (SOUND_PROFILES.some(sp => sp.id === p.soundMode)) state.meta.soundMode = p.soundMode;
          if (Number.isFinite(p.volume)) state.meta.volume = Math.max(0, Math.min(100, Math.round(p.volume)));
          state.meta.ambientDrone = Boolean(p.ambientDrone);
          state.meta.effectsEnabled = p.effectsEnabled !== false;
          state.meta.focusStarfield = p.focusStarfield !== false;
          state.meta.extendedTime = Boolean(p.extendedTime);
          state.meta.tabTicker = p.tabTicker !== false;
          if (typeof p.highestRankId === "string") state.meta.highestRankId = p.highestRankId;
          state.meta.snapshots = sanitizeSnapshots(p.snapshots);
          state.meta.patternLog = sanitizePatternLog(p.patternLog);
          state.meta.customGoals = sanitizeGoals(p.customGoals);
          state.meta.achievements = sanitizeAchievements(p.achievements);
          state.meta.stats = sanitizeStats(p.stats);
          state.meta.timeGameBest = sanitizeTimeGameBest(p.timeGameBest);
          state.meta.sideTrackers = sanitizeSideTrackers(p.sideTrackers);
          state.meta.pomodoro = sanitizePomodoro(p.pomodoro);
          state.meta.worldCities = sanitizeWorldCities(p.worldCities);
          if (["binary", "osc", "radar"].includes(p.visualizerMode)) state.meta.visualizerMode = p.visualizerMode;
          state.meta.challenges = sanitizeChallenges(p.challenges);
          state.meta.journal = sanitizeJournal(p.journal);
        }
      }

      // Fallback auf direkt gespeicherte Schriftgröße (z. B. von impressum.html geändert)
      const directScale = Number(sessionStorage.getItem(FONT_SCALE_KEY) || localStorage.getItem(FONT_SCALE_KEY));
      if (Number.isFinite(directScale) && FONT_SCALES.includes(directScale)) {
        state.meta.fontScale = directScale;
      }

      // Sitzungs-Fallback für Ein-/Ausklappzustand (z. B. Rückkehr von impressum.html)
      const sessExtras = sessionStorage.getItem("neonChronosExtrasOpen");
      if (sessExtras === "0" || sessExtras === "1") {
        state.meta.extrasOpen = sessExtras === "1";
      }

      // Favorit auf Tab 1 immer als Start-Tab setzen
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
    if (!canPersist()) return;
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
    const todayKey = getLocalDateKey(new Date());

    stats.visits += 1;
    stats.activityDays[todayKey] = (stats.activityDays[todayKey] || 0) + 1;

    if (stats.lastVisitDay !== todayKey) {
      if (stats.lastVisitDay) {
        const prevDate = new Date(stats.lastVisitDay + "T12:00:00");
        const currDate = new Date(todayKey + "T12:00:00");
        const diffDays = Math.round((currDate - prevDate) / 86400000);
        if (diffDays === 1) {
          stats.currentStreak += 1;
        } else if (diffDays > 1) {
          stats.currentStreak = 1;
        }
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
    const now = Date.now();
    state.count = 0n;
    state.lastUpdate = now;
    state.startTimestamp = now;
    state.meta.startTimestamp = now;
    state.meta.highestRankId = "spark";
    state.currentSessionSec = 0;
    state.sessionStartTime = now;
    if (state.meta.evolutionMode) state.meta.theme = "green";
  }

  // ====================
  // TRANSFER-CODE (UTF-8 BASE64)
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
      v: 3,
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
      k: state.meta.snapshots.slice(0, 50),
      pl: state.meta.patternLog.slice(0, 80),
      cg: state.meta.customGoals.slice(0, 30),
      ach: state.meta.achievements,
      st: state.meta.stats,
      rk: state.meta.highestRankId,
      tg: state.meta.timeGameBest,
      tr: state.meta.sideTrackers.slice(0, 20),
      pm: state.meta.pomodoro,
      wc: state.meta.worldCities,
      ch: state.meta.challenges,
      jn: state.meta.journal.slice(0, 60)
    };
    return "NC1:" + encodeBase64Utf8(JSON.stringify(payload));
  }

  function importTransferCode(raw) {
    const cleaned = raw.trim();
    if (!cleaned.startsWith("NC1:")) throw new Error(tr("transfer_err_prefix"));

    const json = decodeBase64Utf8(cleaned.slice(4));
    const data = JSON.parse(json);

    if (!data || typeof data.c !== "string" || !/^\d+$/.test(data.c)) {
      throw new Error(tr("transfer_err_count"));
    }
    if (!Number.isFinite(data.u) || data.u <= 0) {
      throw new Error(tr("transfer_err_time"));
    }

    state.count = BigInt(data.c);
    state.lastUpdate = data.u;
    state.startTimestamp = (Number.isFinite(data.s) && data.s > 0) ? data.s : data.u;
    state.meta.startTimestamp = state.startTimestamp;

    if (THEMES.some(t => t.id === data.t)) state.meta.theme = data.t;
    if (data.l === "de" || data.l === "en") {
      state.meta.lang = data.l;
      if (NC.i18n) NC.i18n.setLang(data.l, canPersist());
    }
    if (Number.isFinite(data.fs) && FONT_SCALES.includes(data.fs)) {
      state.meta.fontScale = data.fs;
    }
    if (data.exo !== undefined) {
      state.meta.extrasOpen = Boolean(data.exo);
    }
    if (Array.isArray(data.pt)) {
      state.meta.pinnedTabs = sanitizePinnedTabs(data.pt);
      state.activeTabId = state.meta.pinnedTabs[0];
    }
    state.meta.evolutionMode = Boolean(data.e);
    state.meta.extendedTime = Boolean(data.x);

    if (Array.isArray(data.k)) state.meta.snapshots = sanitizeSnapshots(data.k);
    if (Array.isArray(data.pl)) state.meta.patternLog = sanitizePatternLog(data.pl);
    if (Array.isArray(data.cg)) state.meta.customGoals = sanitizeGoals(data.cg);
    if (data.ach && typeof data.ach === "object") state.meta.achievements = sanitizeAchievements(data.ach);
    if (data.st && typeof data.st === "object") state.meta.stats = sanitizeStats(data.st);
    if (typeof data.rk === "string") state.meta.highestRankId = data.rk;
    if (data.tg && typeof data.tg === "object") state.meta.timeGameBest = sanitizeTimeGameBest(data.tg);
    if (Array.isArray(data.tr)) state.meta.sideTrackers = sanitizeSideTrackers(data.tr);
    if (data.pm && typeof data.pm === "object") state.meta.pomodoro = sanitizePomodoro(data.pm);
    if (Array.isArray(data.wc)) state.meta.worldCities = sanitizeWorldCities(data.wc);
    if (data.ch && typeof data.ch === "object") state.meta.challenges = sanitizeChallenges(data.ch);
    if (Array.isArray(data.jn)) state.meta.journal = sanitizeJournal(data.jn);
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
    importTransferCode
  };
})(window.NeonChronos = window.NeonChronos || {});
