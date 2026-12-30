/* ==========================================================================
   NEON CHRONOS – Module 1–5: Zahlen-Labor, Zeitgefühl, Begleit-Zähler,
                  Fokus-Timer (Pomodoro) & Präzisions-Stoppuhr
   ========================================================================== */
(function (NC) {
  "use strict";

  const { formatNumber, formatDurationCompact, formatDateTime } = NC.formatters;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function loc() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  // ====================
  // 1. ZAHLEN-LABOR (BINÄR, HEX, OKTAL, RÖMISCH, MORSE, PRIMZAHL)
  // ====================
  const MORSE_DIGITS = {
    "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
    "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----."
  };

  function toRoman(num) {
    if (num < 1 || num > 399999) return tr("numlab_roman_na");
    const pairs = [
      [100000, "C\u0305"], [90000, "X\u0305C\u0305"], [50000, "L\u0305"], [40000, "X\u0305L\u0305"],
      [10000, "X\u0305"], [9000, "I\u0305X\u0305"], [5000, "V\u0305"], [4000, "I\u0305V\u0305"],
      [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
      [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
      [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
    ];
    let n = num;
    let out = "";
    for (const [val, sym] of pairs) {
      while (n >= val) {
        out += sym;
        n -= val;
      }
    }
    return out;
  }

  function isPrimeNum(n) {
    if (n < 2) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    const limit = Math.floor(Math.sqrt(n));
    for (let i = 5; i <= limit; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
  }

  function updateNumberLab() {
    const elBin = document.getElementById("nl-bin");
    if (!elBin) return;

    const c = NC.state.count;
    const str = c.toString();

    // Binär in 4er-Gruppen für bessere Lesbarkeit
    const binRaw = c.toString(2);
    elBin.textContent = binRaw.replace(/\B(?=(\d{4})+(?!\d))/g, " ");
    document.getElementById("nl-hex").textContent = "0x" + c.toString(16).toUpperCase();
    document.getElementById("nl-oct").textContent = "0o" + c.toString(8);

    const asNum = Number(c);
    document.getElementById("nl-roman").textContent =
      (Number.isSafeInteger(asNum) && asNum >= 1 && asNum <= 399999)
        ? toRoman(asNum)
        : tr("numlab_roman_na");

    document.getElementById("nl-morse").textContent =
      str.split("").map(d => MORSE_DIGITS[d] || d).join("  ");

    const primeEl = document.getElementById("nl-prime");
    if (c > 1000000000000n) {
      primeEl.textContent = tr("numlab_prime_large");
      primeEl.classList.remove("prime-hit");
    } else {
      const prime = isPrimeNum(asNum);
      primeEl.textContent = prime ? tr("numlab_prime_yes") : tr("numlab_prime_no");
      primeEl.classList.toggle("prime-hit", prime);
    }

    let digitSum = 0;
    for (let i = 0; i < str.length; i++) digitSum += str.charCodeAt(i) - 48;
    document.getElementById("nl-digits").textContent = tr("numlab_digits_val", {
      len: str.length,
      sum: digitSum
    });
  }

  // ====================
  // 2. ZEITGEFÜHL-TEST (MINISPIEL)
  // ====================
  let tgTargetSec = 5;
  let tgRunning = false;
  let tgStartPerf = 0;
  let tgRaf = null;

  function tgGrade(diffMs) {
    if (diffMs <= 80) return "S";
    if (diffMs <= 200) return "A";
    if (diffMs <= 500) return "B";
    if (diffMs <= 1000) return "C";
    return "D";
  }

  function renderTimeGameBests() {
    const bestEl = document.getElementById("tg-bests");
    const attEl = document.getElementById("tg-attempts");
    if (!bestEl || !attEl) return;

    const best = NC.state.meta.timeGameBest;
    bestEl.textContent = "";
    for (const sec of ["5", "10", "30"]) {
      const chip = document.createElement("div");
      chip.className = "tg-best-chip";
      const val = best[sec];
      chip.innerHTML = "";
      const k = document.createElement("span");
      k.className = "tg-best-k";
      k.textContent = `${sec} s`;
      const v = document.createElement("strong");
      v.textContent = val !== null ? `±${formatNumber(val)} ms` : tr("tg_no_best");
      chip.append(k, v);
      bestEl.appendChild(chip);
    }
    attEl.textContent = tr("tg_attempts", { n: formatNumber(best.attempts || 0) });
  }

  function updateTimeGameUI() {
    const btn = document.getElementById("tg-action-btn");
    const fb = document.getElementById("tg-feedback");
    if (!btn) return;
    btn.textContent = tgRunning ? tr("tg_stop") : tr("tg_start");
    btn.classList.toggle("active", tgRunning);
    if (!tgRunning && fb && !fb.dataset.hasResult) {
      fb.textContent = tr("tg_ready");
    }
    renderTimeGameBests();
  }

  function stepTimeGame() {
    if (!tgRunning) {
      tgRaf = null;
      return;
    }
    const elapsedMs = performance.now() - tgStartPerf;
    const disp = document.getElementById("tg-display");
    if (disp) {
      disp.textContent = elapsedMs < 1000
        ? (elapsedMs / 1000).toFixed(2) + " s"
        : "?.?? s";
    }
    tgRaf = requestAnimationFrame(stepTimeGame);
  }

  function toggleTimeGame() {
    const disp = document.getElementById("tg-display");
    const fb = document.getElementById("tg-feedback");
    if (!tgRunning) {
      tgRunning = true;
      tgStartPerf = performance.now();
      fb.dataset.hasResult = "";
      fb.textContent = tr("tg_running");
      updateTimeGameUI();
      stepTimeGame();
    } else {
      tgRunning = false;
      if (tgRaf) cancelAnimationFrame(tgRaf);
      tgRaf = null;

      const actualMs = performance.now() - tgStartPerf;
      const targetMs = tgTargetSec * 1000;
      const diffMs = Math.round(Math.abs(actualMs - targetMs));
      const grade = tgGrade(diffMs);

      disp.textContent = (actualMs / 1000).toFixed(3) + " s";
      fb.dataset.hasResult = "1";
      fb.textContent = tr("tg_result", {
        actual: (actualMs / 1000).toLocaleString(loc(), { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
        diff: formatNumber(diffMs),
        grade: tr("tg_grade_" + grade)
      });

      const best = NC.state.meta.timeGameBest;
      best.attempts = (best.attempts || 0) + 1;
      const key = String(tgTargetSec);
      if (best[key] === null || diffMs < best[key]) {
        best[key] = diffMs;
      }

      if (grade === "S" || grade === "A") {
        if (NC.effects) NC.effects.triggerBurst({ gold: grade === "S", amount: grade === "S" ? 48 : 26 });
        if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      }

      if (NC.world && NC.world.recordChallengeEvent) NC.world.recordChallengeEvent("game");
      NC.storage.save();
      updateTimeGameUI();
    }
  }

  // ====================
  // 3. EIGENE BEGLEIT-ZÄHLER („SEIT …“)
  // ====================
  function renderSideTrackers() {
    const list = document.getElementById("tr-list");
    if (!list) return;
    const trackers = NC.state.meta.sideTrackers;
    list.textContent = "";

    if (!trackers.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("tr_empty");
      list.appendChild(empty);
      return;
    }

    const now = Date.now();
    for (const item of trackers) {
      const row = document.createElement("div");
      row.className = "capsule-item";

      const main = document.createElement("div");
      main.className = "capsule-main";

      const title = document.createElement("div");
      title.className = "capsule-note";
      title.textContent = item.title;

      const elapsedSec = BigInt(Math.max(0, Math.floor((now - item.startTimestamp) / 1000)));
      const valEl = document.createElement("div");
      valEl.className = "tracker-live";
      valEl.dataset.ts = String(item.startTimestamp);
      valEl.textContent = formatDurationCompact(elapsedSec);

      const sub = document.createElement("div");
      sub.className = "capsule-sub";
      const totalSpan = document.createElement("strong");
      totalSpan.className = "tracker-sec";
      totalSpan.dataset.ts = String(item.startTimestamp);
      totalSpan.textContent = tr("tr_total_sec", { sec: formatNumber(elapsedSec) });
      sub.append(document.createTextNode(tr("tr_since", { date: formatDateTime(item.startTimestamp) }) + " · "), totalSpan);

      main.append(title, valEl, sub);

      const del = document.createElement("button");
      del.type = "button";
      del.className = "capsule-del";
      del.title = tr("tr_del_title");
      del.textContent = "×";
      del.addEventListener("click", () => {
        NC.state.meta.sideTrackers = NC.state.meta.sideTrackers.filter(x => x.id !== item.id);
        NC.storage.save();
        renderSideTrackers();
      });

      row.append(main, del);
      list.appendChild(row);
    }
  }

  function updateSideTrackersLive() {
    const list = document.getElementById("tr-list");
    if (!list) return;
    const now = Date.now();
    list.querySelectorAll(".tracker-live").forEach(el => {
      const ts = Number(el.dataset.ts);
      if (Number.isFinite(ts)) {
        const s = BigInt(Math.max(0, Math.floor((now - ts) / 1000)));
        el.textContent = formatDurationCompact(s);
      }
    });
    list.querySelectorAll(".tracker-sec").forEach(el => {
      const ts = Number(el.dataset.ts);
      if (Number.isFinite(ts)) {
        const s = BigInt(Math.max(0, Math.floor((now - ts) / 1000)));
        el.textContent = tr("tr_total_sec", { sec: formatNumber(s) });
      }
    });
  }

  // ====================
  // 4. FOKUS-TIMER (POMODORO)
  // ====================
  let pomoPhase = "focus"; // "focus" | "break"
  let pomoRunning = false;
  let pomoRemainingSec = 25 * 60;
  let pomoTotalSec = 25 * 60;
  let pomoLastMs = 0;

  function syncPomoDay() {
    const p = NC.state.meta.pomodoro;
    const today = NC.formatters.getLocalDateKey();
    if (p.completedDate !== today) {
      p.completedDate = today;
      p.completedToday = 0;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function resetPomodoro(phase) {
    if (phase) pomoPhase = phase;
    const p = NC.state.meta.pomodoro;
    pomoRunning = false;
    pomoTotalSec = (pomoPhase === "focus" ? p.focusMin : p.breakMin) * 60;
    pomoRemainingSec = pomoTotalSec;
    renderPomodoro();
  }

  function renderPomodoro() {
    const disp = document.getElementById("pomo-display");
    if (!disp) return;
    syncPomoDay();
    const p = NC.state.meta.pomodoro;

    document.getElementById("pomo-phase-badge").textContent =
      pomoPhase === "focus" ? tr("pomo_phase_focus") : tr("pomo_phase_break");
    disp.textContent = formatMMSS(pomoRemainingSec);

    const pct = pomoTotalSec > 0 ? Math.max(0, Math.min(100, ((pomoTotalSec - pomoRemainingSec) / pomoTotalSec) * 100)) : 0;
    document.getElementById("pomo-bar").style.width = pct + "%";

    const startBtn = document.getElementById("pomo-start-btn");
    startBtn.textContent = pomoRunning ? tr("pomo_pause") : tr("pomo_start");
    startBtn.classList.toggle("active", pomoRunning);

    document.getElementById("pomo-focus-input").value = String(p.focusMin);
    document.getElementById("pomo-break-input").value = String(p.breakMin);
    document.getElementById("pomo-stats").textContent = tr("pomo_stats", {
      today: p.completedToday,
      total: p.totalCompleted
    });
  }

  function tickPomodoro() {
    if (!pomoRunning) return;
    const now = Date.now();
    const dt = (now - pomoLastMs) / 1000;
    pomoLastMs = now;
    pomoRemainingSec -= dt;

    if (pomoRemainingSec <= 0) {
      pomoRunning = false;
      pomoRemainingSec = 0;

      if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      if (NC.effects) NC.effects.triggerBurst({ gold: pomoPhase === "focus", amount: 46 });

      if (pomoPhase === "focus") {
        syncPomoDay();
        NC.state.meta.pomodoro.completedToday += 1;
        NC.state.meta.pomodoro.totalCompleted += 1;
        if (NC.world && NC.world.recordChallengeEvent) NC.world.recordChallengeEvent("pomo");
        NC.storage.save();

        if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({ icon: "◔", kicker: tr("pomo_done_focus_k"), title: tr("pomo_done_focus_t"), gold: true });
        }
        resetPomodoro("break");
      } else {
        if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({ icon: "◔", kicker: tr("pomo_done_break_k"), title: tr("pomo_done_break_t") });
        }
        resetPomodoro("focus");
      }
      return;
    }

    renderPomodoro();
  }

  // ====================
  // 5. PRÄZISIONS-STOPPUHR (CHRONOGRAPH)
  // ====================
  let swRunning = false;
  let swElapsedMs = 0;
  let swStartPerf = 0;
  let swLaps = [];
  let swRaf = null;

  function formatStopwatch(ms) {
    const total = Math.max(0, Math.floor(ms));
    const mins = Math.floor(total / 60000);
    const secs = Math.floor((total % 60000) / 1000);
    const remMs = total % 1000;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(remMs).padStart(3, "0")}`;
  }

  function currentSwMs() {
    return swRunning ? swElapsedMs + (performance.now() - swStartPerf) : swElapsedMs;
  }

  function stepStopwatch() {
    if (!swRunning) {
      swRaf = null;
      return;
    }
    const disp = document.getElementById("sw-display");
    if (disp) disp.textContent = formatStopwatch(currentSwMs());
    swRaf = requestAnimationFrame(stepStopwatch);
  }

  function renderStopwatch() {
    const disp = document.getElementById("sw-display");
    if (!disp) return;
    disp.textContent = formatStopwatch(currentSwMs());

    const startBtn = document.getElementById("sw-start-btn");
    startBtn.textContent = swRunning ? tr("sw_pause") : tr("sw_start");
    startBtn.classList.toggle("active", swRunning);
    document.getElementById("sw-lap-btn").disabled = !swRunning && swElapsedMs === 0;

    const lapsEl = document.getElementById("sw-laps");
    lapsEl.textContent = "";
    if (!swLaps.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("sw_empty");
      lapsEl.appendChild(empty);
      return;
    }

    const fastestSplit = Math.min(...swLaps.map(l => l.splitMs));
    for (let i = swLaps.length - 1; i >= 0; i--) {
      const lap = swLaps[i];
      const row = document.createElement("div");
      row.className = "sw-lap-row" + (swLaps.length > 1 && lap.splitMs === fastestSplit ? " fastest" : "");

      const num = document.createElement("span");
      num.textContent = tr("sw_lap_num", { n: lap.num });

      const split = document.createElement("strong");
      split.textContent = "+" + formatStopwatch(lap.splitMs);

      const tot = document.createElement("span");
      tot.className = "sw-lap-total";
      tot.textContent = formatStopwatch(lap.totalMs);

      row.append(num, split, tot);
      if (swLaps.length > 1 && lap.splitMs === fastestSplit) {
        const b = document.createElement("span");
        b.className = "sw-best-tag";
        b.textContent = tr("sw_fastest");
        row.appendChild(b);
      }
      lapsEl.appendChild(row);
    }
  }

  // ====================
  // EVENT-BINDING & LIFECYCLE
  // ====================
  function bindEvents() {
    // Zeitgefühl-Test
    document.querySelectorAll(".tg-target-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (tgRunning) return;
        tgTargetSec = Number(btn.dataset.sec) || 5;
        document.querySelectorAll(".tg-target-btn").forEach(b => b.classList.toggle("active", b === btn));
        const disp = document.getElementById("tg-display");
        if (disp) disp.textContent = `0.00 s`;
      });
    });

    const tgBtn = document.getElementById("tg-action-btn");
    if (tgBtn) tgBtn.addEventListener("click", toggleTimeGame);

    // Begleit-Zähler
    const trForm = document.getElementById("tr-form");
    if (trForm) {
      trForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const titleEl = document.getElementById("tr-title");
        const dateEl = document.getElementById("tr-date");
        const title = titleEl.value.trim() || `#${NC.state.meta.sideTrackers.length + 1}`;
        let startTs = Date.now();
        if (dateEl.value) {
          const parsed = new Date(dateEl.value).getTime();
          if (Number.isFinite(parsed) && parsed <= Date.now()) startTs = parsed;
        }
        NC.state.meta.sideTrackers.unshift({
          id: "tr-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5),
          title: title.slice(0, 60),
          startTimestamp: startTs
        });
        if (NC.state.meta.sideTrackers.length > 30) NC.state.meta.sideTrackers.length = 30;
        titleEl.value = "";
        dateEl.value = "";
        NC.storage.save();
        renderSideTrackers();
      });
    }

    // Fokus-Timer (Pomodoro)
    const pomoStart = document.getElementById("pomo-start-btn");
    if (pomoStart) {
      pomoStart.addEventListener("click", () => {
        if (NC.audio) NC.audio.ensureAudioContext();
        pomoRunning = !pomoRunning;
        if (pomoRunning) pomoLastMs = Date.now();
        renderPomodoro();
      });
    }
    const pomoReset = document.getElementById("pomo-reset-btn");
    if (pomoReset) pomoReset.addEventListener("click", () => resetPomodoro(pomoPhase));
    const pomoSwitch = document.getElementById("pomo-switch-btn");
    if (pomoSwitch) pomoSwitch.addEventListener("click", () => resetPomodoro(pomoPhase === "focus" ? "break" : "focus"));

    const pomoF = document.getElementById("pomo-focus-input");
    const pomoB = document.getElementById("pomo-break-input");
    if (pomoF && pomoB) {
      const onCfg = () => {
        const f = Math.max(1, Math.min(180, Math.round(Number(pomoF.value) || 25)));
        const b = Math.max(1, Math.min(60, Math.round(Number(pomoB.value) || 5)));
        NC.state.meta.pomodoro.focusMin = f;
        NC.state.meta.pomodoro.breakMin = b;
        NC.storage.save();
        if (!pomoRunning) resetPomodoro(pomoPhase);
      };
      pomoF.addEventListener("change", onCfg);
      pomoB.addEventListener("change", onCfg);
    }

    document.querySelectorAll(".pomo-preset").forEach(btn => {
      btn.addEventListener("click", () => {
        NC.state.meta.pomodoro.focusMin = Number(btn.dataset.f) || 25;
        NC.state.meta.pomodoro.breakMin = Number(btn.dataset.b) || 5;
        NC.storage.save();
        resetPomodoro("focus");
      });
    });

    // Stoppuhr
    const swStart = document.getElementById("sw-start-btn");
    if (swStart) {
      swStart.addEventListener("click", () => {
        if (swRunning) {
          swElapsedMs += performance.now() - swStartPerf;
          swRunning = false;
        } else {
          swStartPerf = performance.now();
          swRunning = true;
          stepStopwatch();
        }
        renderStopwatch();
      });
    }
    const swLap = document.getElementById("sw-lap-btn");
    if (swLap) {
      swLap.addEventListener("click", () => {
        const total = currentSwMs();
        if (total <= 0) return;
        const prevTotal = swLaps.length ? swLaps[swLaps.length - 1].totalMs : 0;
        swLaps.push({ num: swLaps.length + 1, splitMs: total - prevTotal, totalMs: total });
        if (swLaps.length > 50) swLaps.shift();
        renderStopwatch();
      });
    }
    const swReset = document.getElementById("sw-reset-btn");
    if (swReset) {
      swReset.addEventListener("click", () => {
        swRunning = false;
        swElapsedMs = 0;
        swLaps = [];
        renderStopwatch();
      });
    }
  }

  function init() {
    resetPomodoro("focus");
    bindEvents();
    renderAll();
  }

  function renderAll() {
    updateNumberLab();
    updateTimeGameUI();
    renderSideTrackers();
    renderPomodoro();
    renderStopwatch();
  }

  function onTick() {
    updateNumberLab();
    updateSideTrackersLive();
    tickPomodoro();
  }

  NC.tools = {
    init,
    renderAll,
    onTick,
    updateNumberLab,
    renderSideTrackers,
    renderPomodoro,
    renderStopwatch,
    updateTimeGameUI
  };
})(window.NeonChronos = window.NeonChronos || {});
