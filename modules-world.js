/* ==========================================================================
   NEON CHRONOS – Module 6–10: Zeit-Balken, Neon-Visualisierer, Weltzeit,
                  Tages-/Wochen-Aufgaben & Chronos-Logbuch
   ========================================================================== */
(function (NC) {
  "use strict";

  const { WORLD_CITIES, JOURNAL_MOODS } = NC.config;
  const { formatNumber, formatDurationCompact, formatDateTime, getLocalDateKey } = NC.formatters;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function loc() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  // ====================
  // 5b. JAHRES- & SILVESTER-COUNTDOWN (SEKUNDEN IM JAHR)
  // ====================
  let lastSeenYear = null;

  function updateYearCountdown(isLiveTick = false) {
    const elElapsed = document.getElementById("yc-elapsed");
    if (!elElapsed) return;

    const now = new Date();
    const year = now.getFullYear();
    const nextYear = year + 1;
    const startMs = new Date(year, 0, 1, 0, 0, 0, 0).getTime();
    const endMs = new Date(nextYear, 0, 1, 0, 0, 0, 0).getTime();
    const nowMs = now.getTime();

    const totalSec = Math.round((endMs - startMs) / 1000);
    const totalDays = Math.round((endMs - startMs) / 86400000);
    const elapsedSec = Math.max(0, Math.floor((nowMs - startMs) / 1000));
    const remainingSec = Math.max(0, Math.ceil((endMs - nowMs) / 1000));
    const pct = Math.max(0, Math.min(100, ((nowMs - startMs) / (endMs - startMs)) * 100));

    // Silvester-Übergang live feiern!
    if (lastSeenYear !== null && year > lastSeenYear && isLiveTick) {
      if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 75 });
      if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
      if (NC.ui && NC.ui.showToast) {
        NC.ui.showToast({
          icon: "🎆",
          kicker: tr("yc_toast_kicker"),
          title: tr("yc_toast_title", { year }),
          desc: tr("yc_toast_desc"),
          gold: true
        });
      }
    }
    lastSeenYear = year;

    document.getElementById("yc-title").textContent = tr("yc_title", { year });
    document.getElementById("yc-elapsed-label").textContent = tr("yc_elapsed_label", { year });
    document.getElementById("yc-remaining-label").textContent = tr("yc_remaining_label", { nextYear });
    document.getElementById("yc-silvester-label").textContent = tr("yc_silvester_label", { nextYear });
    document.getElementById("yc-progress-label").textContent = tr("yc_progress_label", { year });

    elElapsed.textContent = formatNumber(elapsedSec);
    document.getElementById("yc-remaining").textContent = formatNumber(remainingSec);

    const d = Math.floor(remainingSec / 86400);
    const h = Math.floor((remainingSec % 86400) / 3600);
    const m = Math.floor((remainingSec % 3600) / 60);
    const s = remainingSec % 60;

    document.getElementById("yc-cd-days").textContent = formatNumber(d);
    document.getElementById("yc-cd-hours").textContent = String(h).padStart(2, "0");
    document.getElementById("yc-cd-mins").textContent = String(m).padStart(2, "0");
    document.getElementById("yc-cd-secs").textContent = String(s).padStart(2, "0");

    document.getElementById("yc-pct").textContent =
      pct.toLocaleString(loc(), { minimumFractionDigits: 4, maximumFractionDigits: 4 }) + " %";
    document.getElementById("yc-total-info").textContent = tr("yc_total_info", {
      total: formatNumber(totalSec),
      days: totalDays
    });
    document.getElementById("yc-bar").style.width = pct.toFixed(3) + "%";

    const cel = document.getElementById("yc-celebrate");
    if (cel) {
      const isNewYearMoment = elapsedSec < 60;
      cel.classList.toggle("visible", isNewYearMoment);
      if (isNewYearMoment) cel.textContent = tr("yc_happy_new_year", { year });
    }
  }

  // ====================
  // 6. LIVE-ZEITBALKEN (TAG, WOCHE, MONAT, JAHR)
  // ====================
  function updateTimeBars() {
    const dayPctEl = document.getElementById("tb-day-pct");
    if (!dayPctEl) return;

    const now = new Date();
    const msNow = now.getTime();

    // Tag
    const startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const endDay = startDay + 86400000;

    // Woche (Montag 00:00 – Sonntag 24:00)
    const dow = (now.getDay() + 6) % 7; // Mo=0 .. So=6
    const startWeek = startDay - dow * 86400000;
    const endWeek = startWeek + 7 * 86400000;

    // Monat
    const startMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const endMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime();

    // Jahr
    const startYear = new Date(now.getFullYear(), 0, 1).getTime();
    const endYear = new Date(now.getFullYear() + 1, 0, 1).getTime();

    const rows = [
      { prefix: "tb-day", start: startDay, end: endDay },
      { prefix: "tb-week", start: startWeek, end: endWeek },
      { prefix: "tb-month", start: startMonth, end: endMonth },
      { prefix: "tb-year", start: startYear, end: endYear }
    ];

    const yearTitle = document.getElementById("tb-year-title");
    if (yearTitle) yearTitle.textContent = tr("tb_year", { year: now.getFullYear() });

    const secUnit = (NC.i18n && NC.i18n.getLang() === "en") ? "sec" : "Sek.";
    for (const r of rows) {
      const pct = Math.max(0, Math.min(100, ((msNow - r.start) / (r.end - r.start)) * 100));
      const remSec = BigInt(Math.max(0, Math.floor((r.end - msNow) / 1000)));
      document.getElementById(r.prefix + "-pct").textContent =
        pct.toLocaleString(loc(), { minimumFractionDigits: 4, maximumFractionDigits: 4 }) + " %";
      document.getElementById(r.prefix + "-rem").textContent =
        `${tr("tb_left", { dur: formatDurationCompact(remSec) })} · ${formatNumber(remSec)} ${secUnit}`;
      document.getElementById(r.prefix + "-bar").style.width = pct.toFixed(3) + "%";
    }
  }

  // ====================
  // 7. NEON-VISUALISIERER (BINÄR-LED-UHR, OSZILLOSKOP, RADAR)
  // ====================
  let vizRaf = null;
  let oscSamples = new Array(160).fill(0);
  let oscPulseEnergy = 0;

  function pulseOsc() {
    oscPulseEnergy = 1;
  }

  function isVisualizerVisible() {
    const pane = document.getElementById("tab-visualizer");
    const panel = document.getElementById("extras-panel");
    return Boolean(pane && panel && !panel.hidden && pane.classList.contains("active") && !document.hidden);
  }

  function getThemePalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--bg").trim() || "#050b0a",
      green: cs.getPropertyValue("--green").trim() || "#63ffae",
      cyan: cs.getPropertyValue("--cyan").trim() || "#45e8d0",
      gold: cs.getPropertyValue("--gold").trim() || "#d6bd78",
      muted: cs.getPropertyValue("--muted").trim() || "#779487"
    };
  }

  function drawBinaryClock(ctx, w, h, col) {
    const now = new Date();
    const digits = [
      Math.floor(now.getHours() / 10), now.getHours() % 10,
      Math.floor(now.getMinutes() / 10), now.getMinutes() % 10,
      Math.floor(now.getSeconds() / 10), now.getSeconds() % 10
    ];
    const labels = ["H", "H", "M", "M", "S", "S"];
    const bitWeights = [8, 4, 2, 1];

    const colSpacing = Math.min(72, (w - 80) / 6);
    const startX = (w - colSpacing * 5) / 2;
    const rowSpacing = 36;
    const startY = 38;

    for (let c = 0; c < 6; c++) {
      const x = startX + c * colSpacing + (c >= 2 ? 8 : 0) + (c >= 4 ? 8 : 0);
      const val = digits[c];

      for (let r = 0; r < 4; r++) {
        const y = startY + r * rowSpacing;
        const on = Boolean(val & bitWeights[r]);

        ctx.beginPath();
        ctx.arc(x, y, 11, 0, Math.PI * 2);
        if (on) {
          ctx.save();
          ctx.shadowColor = c >= 4 ? col.green : col.cyan;
          ctx.shadowBlur = 14;
          ctx.fillStyle = c >= 4 ? col.green : col.cyan;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.fillStyle = "rgba(255,255,255,0.06)";
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.14)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      ctx.fillStyle = col.gold;
      ctx.font = "800 13px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(val), x, startY + 4 * rowSpacing + 6);
      ctx.fillStyle = col.muted;
      ctx.font = "700 10px 'Segoe UI', sans-serif";
      ctx.fillText(labels[c], x, startY + 4 * rowSpacing + 22);
    }
  }

  function drawOscilloscope(ctx, w, h, col) {
    // Nächsten Sample erzeugen (Herzschlag-Spitze bei jedem Sekundenschlag)
    let sample = Math.sin(performance.now() * 0.008) * 0.06;
    if (oscPulseEnergy > 0.02) {
      const p = oscPulseEnergy;
      sample += Math.sin(p * Math.PI * 3) * p * 0.85;
      oscPulseEnergy *= 0.86;
    } else {
      oscPulseEnergy = 0;
    }
    oscSamples.push(sample);
    if (oscSamples.length > 160) oscSamples.shift();

    // Mittellinie & Grid
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Leuchtende Welle
    ctx.save();
    ctx.strokeStyle = col.green;
    ctx.shadowColor = col.green;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const stepX = w / (oscSamples.length - 1);
    for (let i = 0; i < oscSamples.length; i++) {
      const x = i * stepX;
      const y = h / 2 - oscSamples[i] * (h * 0.42);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawRadar(ctx, w, h, col) {
    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.min(w, h) * 0.42;
    const now = new Date();
    const secFrac = now.getSeconds() + now.getMilliseconds() / 1000;
    const angle = (secFrac / 60) * Math.PI * 2 - Math.PI / 2;

    // Konzentrische Ringe
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (maxR * i) / 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Fadenkreuz
    ctx.beginPath();
    ctx.moveTo(cx - maxR, cy); ctx.lineTo(cx + maxR, cy);
    ctx.moveTo(cx, cy - maxR); ctx.lineTo(cx, cy + maxR);
    ctx.stroke();

    // Nachleucht-Sektor
    ctx.save();
    ctx.fillStyle = col.green;
    ctx.globalAlpha = 0.14;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, maxR, angle - 0.55, angle);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Zeiger-Strahl
    ctx.save();
    ctx.strokeStyle = col.green;
    ctx.shadowColor = col.green;
    ctx.shadowBlur = 14;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
    ctx.stroke();
    ctx.restore();

    // Zentrum
    ctx.fillStyle = col.gold;
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    // Sekunden-Anzeige
    ctx.fillStyle = col.cyan;
    ctx.font = "800 13px Consolas, monospace";
    ctx.textAlign = "right";
    ctx.fillText(`${String(now.getSeconds()).padStart(2, "0")}s / 60s`, w - 16, h - 14);
  }

  function stepVisualizer() {
    if (!isVisualizerVisible()) {
      vizRaf = null;
      return;
    }
    const canvas = document.getElementById("viz-canvas");
    if (!canvas) {
      vizRaf = null;
      return;
    }
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const col = getThemePalette();

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.fillRect(0, 0, w, h);

    const mode = NC.state.meta.visualizerMode || "binary";
    if (mode === "binary") drawBinaryClock(ctx, w, h, col);
    else if (mode === "osc") drawOscilloscope(ctx, w, h, col);
    else drawRadar(ctx, w, h, col);

    vizRaf = requestAnimationFrame(stepVisualizer);
  }

  function syncVisualizerLoop() {
    const mode = NC.state.meta.visualizerMode || "binary";
    document.querySelectorAll(".viz-mode-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.viz === mode);
    });
    const hint = document.getElementById("viz-hint");
    if (hint) hint.textContent = tr("viz_hint_" + mode);

    if (isVisualizerVisible() && !vizRaf) {
      vizRaf = requestAnimationFrame(stepVisualizer);
    }
  }

  // ====================
  // 8. WELTZEIT-COCKPIT
  // ====================
  function renderWorldClockSelect() {
    const sel = document.getElementById("wc-select");
    if (!sel) return;
    const pinned = NC.state.meta.worldCities;
    sel.textContent = "";
    for (const c of WORLD_CITIES) {
      if (pinned.includes(c.tz)) continue;
      const opt = document.createElement("option");
      opt.value = c.tz;
      opt.textContent = `${c.name} (${c.tz})`;
      sel.appendChild(opt);
    }
    const addBtn = document.getElementById("wc-add-btn");
    if (addBtn) addBtn.disabled = sel.options.length === 0;
  }

  function renderWorldClocks() {
    const grid = document.getElementById("wc-grid");
    if (!grid) return;

    const cities = NC.state.meta.worldCities;
    const now = new Date();
    const locale = loc();
    grid.textContent = "";

    for (const tz of cities) {
      const def = WORLD_CITIES.find(c => c.tz === tz) || { tz, name: tz };
      let timeStr = "--:--:--";
      let dateStr = "";
      let hourNum = 12;

      try {
        timeStr = new Intl.DateTimeFormat(locale, {
          timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
        }).format(now);
        dateStr = new Intl.DateTimeFormat(locale, {
          timeZone: tz, weekday: "short", day: "2-digit", month: "2-digit"
        }).format(now);
        hourNum = Number(new Intl.DateTimeFormat("en-US", {
          timeZone: tz, hour: "2-digit", hour12: false
        }).format(now));
      } catch {}

      const isDay = hourNum >= 6 && hourNum < 20;

      const card = document.createElement("div");
      card.className = "wc-card";

      const head = document.createElement("div");
      head.className = "wc-head";

      const cityName = document.createElement("span");
      cityName.className = "wc-city";
      cityName.textContent = def.name;

      const right = document.createElement("span");
      right.className = "wc-right";

      const badge = document.createElement("span");
      badge.className = "wc-badge " + (isDay ? "day" : "night");
      badge.textContent = isDay ? `☀ ${tr("wc_day")}` : `☾ ${tr("wc_night")}`;
      right.appendChild(badge);

      if (cities.length > 1) {
        const del = document.createElement("button");
        del.type = "button";
        del.className = "wc-del";
        del.title = tr("wc_del_title");
        del.textContent = "×";
        del.addEventListener("click", () => {
          NC.state.meta.worldCities = NC.state.meta.worldCities.filter(x => x !== tz);
          NC.storage.save();
          renderWorldClockSelect();
          renderWorldClocks();
        });
        right.appendChild(del);
      }

      head.append(cityName, right);

      const timeEl = document.createElement("div");
      timeEl.className = "wc-time";
      timeEl.textContent = timeStr;

      const subEl = document.createElement("div");
      subEl.className = "wc-sub";
      subEl.textContent = `${dateStr} · ${tz}`;

      card.append(head, timeEl, subEl);
      grid.appendChild(card);
    }
  }

  // ====================
  // 9. TAGES- & WOCHEN-AUFGABEN (CHALLENGES)
  // ====================
  function getIsoWeekInfo(date = new Date()) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return { key: `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`, weekNo };
  }

  function countActiveDaysThisWeek() {
    const act = NC.state.meta.stats.activityDays || {};
    const now = new Date();
    const dow = (now.getDay() + 6) % 7;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow, 12, 0, 0);
    let count = 0;
    for (let i = 0; i < 7; i++) {
      const k = getLocalDateKey(new Date(monday.getTime() + i * 86400000));
      if (act[k] > 0) count++;
    }
    return count;
  }

  function syncChallengePeriods() {
    const ch = NC.state.meta.challenges;
    const todayKey = getLocalDateKey();
    const weekInfo = getIsoWeekInfo();

    if (ch.dayKey !== todayKey) {
      ch.dayKey = todayKey;
      ch.daily = { liveSec: 0, gamePlayed: 0, captures: 0 };
      // Alte tägliche Claims aufräumen
      for (const k of Object.keys(ch.claimed)) {
        if (k.startsWith("d:")) delete ch.claimed[k];
      }
    }

    if (ch.weekKey !== weekInfo.key) {
      ch.weekKey = weekInfo.key;
      ch.weekly = { pomoDone: 0, journalDone: 0, goalsDone: 0 };
      for (const k of Object.keys(ch.claimed)) {
        if (k.startsWith("w:")) delete ch.claimed[k];
      }
    }
    return weekInfo;
  }

  function getChallengeDefs() {
    const ch = NC.state.meta.challenges;
    const weekDays = countActiveDaysThisWeek();
    return {
      daily: [
        { id: "d:live",    pts: 10, title: tr("ch_d_live_t"),    desc: tr("ch_d_live_d"),    cur: Math.min(120, ch.daily.liveSec),    target: 120 },
        { id: "d:game",    pts: 10, title: tr("ch_d_game_t"),    desc: tr("ch_d_game_d"),    cur: Math.min(1, ch.daily.gamePlayed),   target: 1 },
        { id: "d:capture", pts: 15, title: tr("ch_d_capture_t"), desc: tr("ch_d_capture_d"), cur: Math.min(1, ch.daily.captures),     target: 1 }
      ],
      weekly: [
        { id: "w:visits",  pts: 25, title: tr("ch_w_visits_t"),  desc: tr("ch_w_visits_d"),  cur: Math.min(3, weekDays),              target: 3 },
        { id: "w:pomo",    pts: 25, title: tr("ch_w_pomo_t"),    desc: tr("ch_w_pomo_d"),    cur: Math.min(1, ch.weekly.pomoDone),    target: 1 },
        { id: "w:journal", pts: 30, title: tr("ch_w_journal_t"), desc: tr("ch_w_journal_d"), cur: Math.min(2, ch.weekly.journalDone + ch.weekly.goalsDone * 2), target: 2 }
      ]
    };
  }

  function evaluateChallenges(notify = true) {
    syncChallengePeriods();
    const ch = NC.state.meta.challenges;
    const defs = getChallengeDefs();
    const all = [...defs.daily, ...defs.weekly];
    let changed = false;

    for (const task of all) {
      if (task.cur >= task.target && !ch.claimed[task.id]) {
        ch.claimed[task.id] = true;
        ch.stars += task.pts;
        changed = true;
        if (notify) {
          if (NC.ui && NC.ui.showToast) {
            NC.ui.showToast({
              icon: "★",
              kicker: tr("ch_toast_k"),
              title: task.title,
              desc: tr("ch_toast_d", { pts: task.pts }),
              gold: true
            });
          }
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 38 });
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
        }
      }
    }

    if (changed) {
      NC.storage.save();
      if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
    }
  }

  function recordChallengeEvent(kind, amount = 1) {
    syncChallengePeriods();
    const ch = NC.state.meta.challenges;
    if (kind === "live") ch.daily.liveSec += amount;
    else if (kind === "game") ch.daily.gamePlayed += amount;
    else if (kind === "capture") ch.daily.captures += amount;
    else if (kind === "pomo") ch.weekly.pomoDone += amount;
    else if (kind === "journal") {
      ch.daily.captures += amount;
      ch.weekly.journalDone += amount;
    } else if (kind === "goal") {
      ch.weekly.goalsDone += amount;
    }
    evaluateChallenges(true);
    renderChallenges();
  }

  function renderChallenges() {
    const dailyList = document.getElementById("ch-daily-list");
    const weeklyList = document.getElementById("ch-weekly-list");
    if (!dailyList || !weeklyList) return;

    const weekInfo = syncChallengePeriods();
    const ch = NC.state.meta.challenges;
    const defs = getChallengeDefs();

    document.getElementById("ch-stars-badge").textContent = tr("ch_stars", { stars: formatNumber(ch.stars) });
    document.getElementById("ch-weekly-head").textContent = tr("ch_weekly_head", { week: weekInfo.weekNo });

    const renderGroup = (container, tasks) => {
      container.textContent = "";
      for (const task of tasks) {
        const done = Boolean(ch.claimed[task.id]) || task.cur >= task.target;
        const pct = Math.min(100, (task.cur / task.target) * 100);

        const card = document.createElement("div");
        card.className = "ch-card" + (done ? " done" : "");

        const top = document.createElement("div");
        top.className = "ch-top";

        const title = document.createElement("div");
        title.className = "ch-name";
        title.textContent = task.title;

        const badge = document.createElement("span");
        badge.className = "ch-pts";
        badge.textContent = done ? tr("ch_done", { pts: task.pts }) : `${task.cur}/${task.target} · +${task.pts} ★`;

        top.append(title, badge);

        const desc = document.createElement("div");
        desc.className = "ch-desc";
        desc.textContent = task.desc;

        const track = document.createElement("div");
        track.className = "progress-track";
        const fill = document.createElement("div");
        fill.className = "progress-fill";
        fill.style.width = pct + "%";
        track.appendChild(fill);

        card.append(top, desc, track);
        container.appendChild(card);
      }
    };

    renderGroup(dailyList, defs.daily);
    renderGroup(weeklyList, defs.weekly);
  }

  // ====================
  // 10. CHRONOS-LOGBUCH (JOURNAL)
  // ====================
  let selectedMood = "inspired";

  function renderJournalMoodPicker() {
    const wrap = document.getElementById("jn-moods");
    const filterSel = document.getElementById("jn-filter-mood");
    if (!wrap) return;

    wrap.textContent = "";
    for (const m of JOURNAL_MOODS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood-btn" + (selectedMood === m.id ? " active" : "");
      btn.textContent = `${m.icon} ${tr("jn_mood_" + m.id)}`;
      btn.addEventListener("click", () => {
        selectedMood = m.id;
        renderJournalMoodPicker();
      });
      wrap.appendChild(btn);
    }

    if (filterSel) {
      const prev = filterSel.value || "all";
      filterSel.textContent = "";
      const allOpt = document.createElement("option");
      allOpt.value = "all";
      allOpt.textContent = tr("filter_all");
      filterSel.appendChild(allOpt);
      for (const m of JOURNAL_MOODS) {
        const opt = document.createElement("option");
        opt.value = m.id;
        opt.textContent = `${m.icon} ${tr("jn_mood_" + m.id)}`;
        filterSel.appendChild(opt);
      }
      filterSel.value = prev;
    }
  }

  function renderJournalList() {
    const list = document.getElementById("jn-list");
    if (!list) return;

    const entries = NC.state.meta.journal;
    const query = (document.getElementById("jn-search")?.value || "").trim().toLowerCase();
    const moodFilter = document.getElementById("jn-filter-mood")?.value || "all";

    list.textContent = "";
    if (!entries.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("jn_empty");
      list.appendChild(empty);
      return;
    }

    const filtered = entries.filter(e => {
      if (moodFilter !== "all" && e.mood !== moodFilter) return false;
      if (query && !e.text.toLowerCase().includes(query)) return false;
      return true;
    });

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("jn_empty_filter");
      list.appendChild(empty);
      return;
    }

    for (const entry of filtered) {
      const moodDef = JOURNAL_MOODS.find(m => m.id === entry.mood) || JOURNAL_MOODS[0];

      const row = document.createElement("div");
      row.className = "capsule-item";

      const main = document.createElement("div");
      main.className = "capsule-main";

      const metaLine = document.createElement("div");
      metaLine.className = "jn-meta";
      metaLine.textContent = `${moodDef.icon} ${tr("jn_mood_" + moodDef.id)} · ${formatDateTime(entry.timestamp)} · ${formatNumber(BigInt(entry.countStr))} s`;

      const textEl = document.createElement("div");
      textEl.className = "capsule-note";
      textEl.textContent = entry.text;

      main.append(metaLine, textEl);

      const del = document.createElement("button");
      del.type = "button";
      del.className = "capsule-del";
      del.title = tr("jn_del_title");
      del.textContent = "×";
      del.addEventListener("click", () => {
        NC.state.meta.journal = NC.state.meta.journal.filter(x => x.id !== entry.id);
        NC.storage.save();
        renderJournalList();
      });

      row.append(main, del);
      list.appendChild(row);
    }
  }

  // ====================
  // EVENT-BINDING & LIFECYCLE
  // ====================
  function bindEvents() {
    // Visualisierer Modus
    document.querySelectorAll(".viz-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        NC.state.meta.visualizerMode = btn.dataset.viz;
        NC.storage.save();
        syncVisualizerLoop();
      });
    });

    // Weltzeit hinzufügen
    const wcAdd = document.getElementById("wc-add-btn");
    if (wcAdd) {
      wcAdd.addEventListener("click", () => {
        const sel = document.getElementById("wc-select");
        if (!sel || !sel.value) return;
        if (!NC.state.meta.worldCities.includes(sel.value)) {
          NC.state.meta.worldCities.push(sel.value);
          NC.storage.save();
          renderWorldClockSelect();
          renderWorldClocks();
        }
      });
    }

    // Logbuch Formular & Filter
    const jnForm = document.getElementById("jn-form");
    if (jnForm) {
      jnForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("jn-input");
        const text = input.value.trim();
        if (!text) return;
        NC.state.meta.journal.unshift({
          id: "jn-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5),
          timestamp: Date.now(),
          countStr: NC.state.count.toString(),
          mood: selectedMood,
          text: text.slice(0, 300)
        });
        if (NC.state.meta.journal.length > 150) NC.state.meta.journal.length = 150;
        input.value = "";
        recordChallengeEvent("journal");
        NC.storage.save();
        renderJournalList();
      });
    }

    const jnSearch = document.getElementById("jn-search");
    if (jnSearch) jnSearch.addEventListener("input", renderJournalList);
    const jnFilter = document.getElementById("jn-filter-mood");
    if (jnFilter) jnFilter.addEventListener("change", renderJournalList);
  }

  function init() {
    bindEvents();
    evaluateChallenges(false);
    renderAll();
  }

  function renderAll() {
    updateYearCountdown(false);
    updateTimeBars();
    syncVisualizerLoop();
    renderWorldClockSelect();
    renderWorldClocks();
    renderChallenges();
    renderJournalMoodPicker();
    renderJournalList();
  }

  function onTick(isLiveTick) {
    updateYearCountdown(isLiveTick);
    updateTimeBars();
    if (isLiveTick) pulseOsc();
    if (document.getElementById("tab-worldclock")?.classList.contains("active")) {
      renderWorldClocks();
    }
    if (document.getElementById("tab-challenges")?.classList.contains("active")) {
      renderChallenges();
    }
  }

  NC.world = {
    init,
    renderAll,
    onTick,
    pulseOsc,
    syncVisualizerLoop,
    updateYearCountdown,
    updateTimeBars,
    renderWorldClocks,
    recordChallengeEvent,
    evaluateChallenges,
    renderChallenges,
    renderJournalMoodPicker,
    renderJournalList
  };
})(window.NeonChronos = window.NeonChronos || {});
