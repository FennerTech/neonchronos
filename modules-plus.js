/* ==========================================================================
   NEON CHRONOS – Zusatz-Module: Shop (#1), Zeitstrahl (#6), Lebens-Sekunden
                  (#12), Event-Countdowns (#13), Intervall-Timer (#14),
                  Feierabend (#15), Mond & Himmel (#16), Datums-Rechner (#17),
                  Atem-Puls (#25)
   ========================================================================== */
(function (NC) {
  "use strict";

  const { SHOP_ITEMS, MILESTONES, RANKS } = NC.config;
  const { formatNumber, formatDurationCompact, formatDateTime, formatDateFull } = NC.formatters;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function loc() {
    return NC.i18n ? NC.i18n.getLocale() : "de-DE";
  }

  // ====================
  // #1 CHRONOS-STERNEN-SHOP (FENSTER & MODUL SYNCHRON · 34 EXTRAS + KATEGORIE-FILTER!)
  // ====================
  let shopCatFilter = "all";
  const SHOP_CATS = ["all", "theme", "digit", "gradient", "frame", "bg", "fx", "style", "prestige"];

  function ensureShopPrefs() {
    if (!NC.state.meta.shopPrefs || typeof NC.state.meta.shopPrefs !== "object") {
      NC.state.meta.shopPrefs = {
        gradient: "none", frame: "none", tickFx: "none", particleStyle: "default",
        tileStyle: "default", titleStyle: "default", prestigeCrown: false, prestigeEternal: false
      };
    }
    return NC.state.meta.shopPrefs;
  }

  function isShopItemActive(item) {
    const sp = ensureShopPrefs();
    if (item.type === "theme") return NC.state.meta.theme === item.value;
    if (item.type === "digit") return NC.state.meta.digitStyle === item.value;
    if (item.type === "bg") return NC.state.meta.bgAnim === item.value && NC.state.meta.bgDesktop;
    if (item.type === "aura") return Boolean(NC.state.meta.auraEnabled);
    if (item.type === "gradient") return sp.gradient === item.value;
    if (item.type === "frame") return sp.frame === item.value;
    if (item.type === "tick") return sp.tickFx === item.value;
    if (item.type === "particle") return sp.particleStyle === item.value;
    if (item.type === "tiles") return sp.tileStyle === item.value;
    if (item.type === "title") return sp.titleStyle === item.value;
    if (item.type === "crown") return Boolean(sp.prestigeCrown);
    if (item.type === "eternal") return Boolean(sp.prestigeEternal);
    return false;
  }

  function renderShopCats(catBar) {
    if (!catBar) return;
    catBar.textContent = "";
    for (const c of SHOP_CATS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (shopCatFilter === c ? " active" : "");
      btn.textContent = c === "all" ? tr("shop_cat_all", { n: SHOP_ITEMS.length }) : tr("shop_cat_" + c);
      btn.addEventListener("click", () => {
        shopCatFilter = c;
        renderShop();
      });
      catBar.appendChild(btn);
    }
  }

  function renderShopInto(grid, bal, catBar) {
    renderShopCats(catBar);
    if (!grid) return;

    const stars = (NC.state.meta.challenges && NC.state.meta.challenges.stars) || 0;
    const owned = NC.state.meta.shopOwned || {};
    if (bal) bal.textContent = tr("shop_balance", { stars: formatNumber(stars) });

    const list = shopCatFilter === "all" ? SHOP_ITEMS : SHOP_ITEMS.filter(it => it.cat === shopCatFilter);
    grid.textContent = "";
    for (const item of list) {
      const isOwned = Boolean(owned[item.id]);
      const isActive = isOwned && isShopItemActive(item);

      const card = document.createElement("div");
      card.className = "shop-card" + (isOwned ? " owned" : "");

      const head = document.createElement("div");
      head.className = "mod-card-head";
      const title = document.createElement("div");
      title.className = "mod-card-title";
      title.textContent = `${item.icon} ${tr("shop_item_" + item.id)}`;
      const st = document.createElement("span");
      st.className = "mod-card-state";
      st.textContent = isOwned ? tr("shop_owned") : `${item.cost} ★`;
      head.append(title, st);

      const desc = document.createElement("div");
      desc.className = "mod-card-desc";
      desc.textContent = tr("shop_desc_" + item.type);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "capsule-btn" + (isActive ? " secondary" : "");
      const canToggleOff = item.type !== "theme";
      btn.textContent = isOwned
        ? (isActive ? (canToggleOff ? tr("shop_deactivate") : tr("shop_active")) : tr("shop_equip"))
        : tr("shop_buy", { cost: item.cost });

      btn.addEventListener("click", () => {
        const sp = ensureShopPrefs();
        if (!isOwned) {
          if ((NC.state.meta.challenges.stars || 0) < item.cost) {
            if (NC.ui) NC.ui.showToast({ icon: "★", kicker: "SHOP", title: tr("shop_not_enough") });
            return;
          }
          NC.state.meta.challenges.stars -= item.cost;
          NC.state.meta.shopOwned[item.id] = Date.now();
          NC.features.unlockAchievement("shop_buyer");
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 44 });
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
          if (NC.ui) NC.ui.showToast({ icon: item.icon, kicker: tr("shop_bought_k"), title: tr("shop_item_" + item.id), gold: true });
        }
        // Direkt aktivieren / per erneutem Klick auf Standard zurückschalten
        const wasActive = isOwned && isActive;
        if (item.type === "theme") {
          NC.state.meta.autoTheme = false;
          NC.state.meta.theme = item.value;
          if (NC.ui) NC.ui.applyTheme(item.value);
        } else if (item.type === "digit") {
          NC.state.meta.digitStyle = wasActive ? "mono" : item.value;
          if (NC.ui) NC.ui.applyDigitStyle();
        } else if (item.type === "bg") {
          if (wasActive) {
            NC.state.meta.bgDesktop = false;
            if (NC.effects) NC.effects.setBackgroundMode("none");
          } else {
            NC.state.meta.bgAnim = item.value;
            NC.state.meta.bgDesktop = true;
            if (NC.effects) NC.effects.setBackgroundMode(item.value);
          }
          if (NC.ui) NC.ui.renderAudioControls();
        } else if (item.type === "aura") {
          NC.state.meta.auraEnabled = !wasActive;
          if (NC.ui) NC.ui.applyAura();
        } else if (item.type === "gradient") {
          sp.gradient = wasActive ? "none" : item.value;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        } else if (item.type === "frame") {
          sp.frame = wasActive ? "none" : item.value;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        } else if (item.type === "tick") {
          sp.tickFx = wasActive ? "none" : item.value;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        } else if (item.type === "particle") {
          sp.particleStyle = wasActive ? "default" : item.value;
          if (!wasActive && NC.effects) NC.effects.triggerBurst({ gold: true, amount: 36 });
        } else if (item.type === "tiles") {
          sp.tileStyle = wasActive ? "default" : item.value;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        } else if (item.type === "title") {
          sp.titleStyle = wasActive ? "default" : item.value;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        } else if (item.type === "crown") {
          sp.prestigeCrown = !wasActive;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        } else if (item.type === "eternal") {
          sp.prestigeEternal = !wasActive;
          if (NC.ui && NC.ui.applyShopVisuals) NC.ui.applyShopVisuals();
        }
        NC.storage.save();
        renderShop();
        if (NC.ui && NC.ui.updateWalletUI) NC.ui.updateWalletUI();
        if (NC.world) NC.world.renderChallenges();
        const rpgModal = document.getElementById("rpg-modal");
        if (rpgModal && rpgModal.classList.contains("open") && NC.rpgHub) NC.rpgHub.renderHub();
      });

      card.append(head, desc, btn);
      grid.appendChild(card);
    }
  }

  function renderShop() {
    if (NC.works && NC.works.renderExchangeBox) {
      NC.works.renderExchangeBox(document.getElementById("shop-exchange"));
      NC.works.renderExchangeBox(document.getElementById("shop-modal-exchange"));
    }
    renderShopInto(document.getElementById("shop-grid"), document.getElementById("shop-balance"), document.getElementById("shop-cat-bar"));
    renderShopInto(document.getElementById("shop-modal-grid"), document.getElementById("shop-modal-balance"), document.getElementById("shop-modal-cat-bar"));
  }

  // ====================
  // #6 MEILENSTEIN-ZEITSTRAHL (MUSEUM)
  // ====================
  function renderTimeline() {
    const list = document.getElementById("tl-list");
    if (!list) return;

    const { count, startTimestamp, meta } = NC.state;
    const events = [];

    events.push({
      ts: startTimestamp,
      type: tr("tl_type_start"),
      title: `Neon Chronos · 0 s`,
      gold: true
    });

    for (const m of MILESTONES) {
      if (count >= m.target) {
        const approxTs = startTimestamp + Number(m.target) * 1000;
        events.push({
          ts: Number.isFinite(approxTs) ? approxTs : Date.now(),
          type: tr("tl_type_ms"),
          title: `★ ${NC.features.getMilestoneLabel(m)} (${formatNumber(m.target)} s)`,
          gold: true
        });
      }
    }

    for (const r of RANKS) {
      if (r.minSec > 0n && count >= r.minSec) {
        events.push({
          ts: startTimestamp + Number(r.minSec) * 1000,
          type: tr("tl_type_rank"),
          title: `${r.symbol} ${NC.features.getRankName(r)}`,
          gold: false
        });
      }
    }

    for (const p of meta.patternLog.filter(x => x.status === "caught").slice(0, 15)) {
      events.push({
        ts: p.timestamp || Date.now(),
        type: tr("tl_type_pat"),
        title: `★ ${NC.features.translatePatternType(p.type)} ${formatNumber(BigInt(p.valueStr))}`,
        gold: true
      });
    }

    for (const s of meta.snapshots.slice(0, 15)) {
      const sealed = s.unlockAt && Date.now() < s.unlockAt && !s.unsealed;
      events.push({
        ts: s.timestamp,
        type: tr("tl_type_cap"),
        title: sealed ? "🔒 …" : s.note,
        gold: false
      });
    }

    for (const j of meta.journal.slice(0, 10)) {
      events.push({
        ts: j.timestamp,
        type: tr("tl_type_jn"),
        title: j.text.slice(0, 90),
        gold: false
      });
    }

    events.sort((a, b) => b.ts - a.ts);
    list.textContent = "";
    if (!events.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("tl_empty");
      list.appendChild(empty);
      return;
    }

    for (const ev of events.slice(0, 50)) {
      const row = document.createElement("div");
      row.className = "tl-item" + (ev.gold ? " gold" : "");
      const m = document.createElement("div");
      m.className = "tl-meta";
      m.textContent = `${ev.type} · ${formatDateTime(ev.ts)}`;
      const t = document.createElement("div");
      t.className = "tl-title";
      t.textContent = ev.title;
      row.append(m, t);
      list.appendChild(row);
    }
  }

  // ====================
  // #12 LEBENS-SEKUNDEN & GIGASEKUNDEN
  // ====================
  function updateLifeSeconds() {
    const inp = document.getElementById("life-birth-input");
    const box = document.getElementById("life-results");
    const promptEl = document.getElementById("life-prompt");
    if (!inp || !box) return;

    const val = NC.state.meta.birthDate;
    if (inp.value !== val) inp.value = val;

    if (!val) {
      box.style.display = "none";
      if (promptEl) promptEl.style.display = "";
      return;
    }

    const parsedIso = val.includes("T") ? val : (val + "T00:00:00");
    const birthMs = new Date(parsedIso).getTime();
    if (!Number.isFinite(birthMs) || birthMs > Date.now()) {
      box.style.display = "none";
      if (promptEl) promptEl.style.display = "";
      return;
    }

    box.style.display = "grid";
    if (promptEl) promptEl.style.display = "none";

    const ageSec = Math.floor((Date.now() - birthMs) / 1000);
    const daysLived = Math.floor(ageSec / 86400);

    // Nächste volle Milliarde Sekunden (1 Mrd., 2 Mrd., 3 Mrd. …)
    const nextGigaNum = (Math.floor(ageSec / 1000000000) + 1) * 1000000000;
    const gigaMs = birthMs + nextGigaNum * 1000;
    const gigaRem = BigInt(Math.max(0, Math.floor((gigaMs - Date.now()) / 1000)));
    const isEn = NC.i18n && NC.i18n.getLang() === "en";

    // Nächste 100-Millionen-Marke
    const next100 = (Math.floor(ageSec / 100000000) + 1) * 100000000;
    const next100Ms = birthMs + next100 * 1000;
    const rem100 = Math.max(0, Math.floor((next100Ms - Date.now()) / 1000));
    const secUnit = isEn ? "sec" : "Sek.";

    document.getElementById("life-sec-val").textContent = formatNumber(ageSec);
    document.getElementById("life-days-val").textContent = formatNumber(daysLived);
    document.getElementById("life-giga-val").textContent =
      `${formatNumber(nextGigaNum / 1e9)} ${isEn ? "B" : "Mrd."} · ${formatDateTime(gigaMs).split(",")[0]} · ${formatNumber(gigaRem)} ${secUnit} (${formatDurationCompact(gigaRem)})`;
    document.getElementById("life-100m-val").textContent =
      `${formatNumber(next100)} s · ${formatDateTime(next100Ms).split(",")[0]} · ${formatNumber(rem100)} ${secUnit}`;
  }

  // ====================
  // #13 EVENT-COUNTDOWN-WAND
  // ====================
  function renderEventCountdowns() {
    const list = document.getElementById("cd-list");
    if (!list) return;
    const items = NC.state.meta.eventCountdowns;
    list.textContent = "";

    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "capsule-empty";
      empty.textContent = tr("cd_empty");
      list.appendChild(empty);
      return;
    }

    const now = Date.now();
    for (const ev of items) {
      const remSec = Math.floor((ev.targetTimestamp - now) / 1000);
      const done = remSec <= 0;
      const card = document.createElement("div");
      card.className = "goal-card" + (done ? " done" : "");
      card.dataset.cdCard = "1";
      card.dataset.ts = String(ev.targetTimestamp);

      const top = document.createElement("div");
      top.className = "goal-top";
      const name = document.createElement("div");
      name.className = "goal-name";
      name.textContent = (done ? "★ " : "⏳ ") + ev.title;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "capsule-del";
      del.textContent = "×";
      del.addEventListener("click", () => {
        NC.state.meta.eventCountdowns = NC.state.meta.eventCountdowns.filter(x => x.id !== ev.id);
        NC.storage.save();
        renderEventCountdowns();
      });
      top.append(name, del);

      const secRow = document.createElement("div");
      secRow.className = "cd-sec-live";
      secRow.dataset.ts = String(ev.targetTimestamp);
      secRow.textContent = done ? tr("cd_done") : tr("cd_sec_unit", { sec: formatNumber(remSec) });

      const meta = document.createElement("div");
      meta.className = "goal-meta";
      const dEl = document.createElement("span");
      dEl.textContent = formatDateTime(ev.targetTimestamp);
      const rEl = document.createElement("strong");
      rEl.className = "cd-live";
      rEl.dataset.ts = String(ev.targetTimestamp);
      rEl.textContent = done ? "0 s" : formatDurationCompact(BigInt(remSec));
      meta.append(dEl, rEl);

      card.append(top, secRow, meta);
      list.appendChild(card);
    }
  }

  function updateEventCountdownsLive() {
    const list = document.getElementById("cd-list");
    if (!list) return;
    const now = Date.now();
    list.querySelectorAll("[data-cd-card]").forEach(card => {
      const ts = Number(card.dataset.ts);
      const rem = Math.floor((ts - now) / 1000);
      card.classList.toggle("done", rem <= 0);
    });
    list.querySelectorAll(".cd-sec-live").forEach(el => {
      const ts = Number(el.dataset.ts);
      const rem = Math.floor((ts - now) / 1000);
      el.textContent = rem <= 0 ? tr("cd_done") : tr("cd_sec_unit", { sec: formatNumber(rem) });
    });
    list.querySelectorAll(".cd-live").forEach(el => {
      const ts = Number(el.dataset.ts);
      const rem = Math.floor((ts - now) / 1000);
      el.textContent = rem <= 0 ? "0 s" : formatDurationCompact(BigInt(rem));
    });
  }

  // ====================
  // #14 INTERVALL- / HIIT-TIMER
  // ====================
  let ivWork = 40, ivRest = 20, ivRounds = 8;
  let ivRunning = false, ivPhase = "work", ivCurRound = 1, ivRem = 40, ivLastMs = 0;

  function resetInterval() {
    ivRunning = false;
    ivPhase = "work";
    ivCurRound = 1;
    ivRem = ivWork;
    renderInterval();
  }

  function renderInterval() {
    const disp = document.getElementById("iv-display");
    if (!disp) return;
    document.getElementById("iv-badge").textContent =
      `${ivPhase === "work" ? tr("iv_work") : tr("iv_rest")} · ${tr("iv_round", { cur: ivCurRound, total: ivRounds })}`;
    const s = Math.max(0, Math.ceil(ivRem));
    disp.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    const startBtn = document.getElementById("iv-start-btn");
    startBtn.textContent = ivRunning ? tr("pomo_pause") : tr("pomo_start");
    startBtn.classList.toggle("active", ivRunning);
  }

  function tickInterval() {
    if (!ivRunning) return;
    const now = Date.now();
    ivRem -= (now - ivLastMs) / 1000;
    ivLastMs = now;
    if (ivRem <= 0) {
      if (ivPhase === "work") {
        if (ivCurRound >= ivRounds) {
          ivRunning = false;
          ivRem = 0;
          if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
          if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 42 });
          if (NC.ui) NC.ui.showToast({ icon: "⟳", kicker: tr("iv_title"), title: tr("iv_done"), gold: true });
          resetInterval();
          return;
        }
        ivPhase = "rest";
        ivRem = ivRest;
        if (NC.audio) NC.audio.playGameTone(523, 0.2, NC.state.meta.volume);
      } else {
        ivPhase = "work";
        ivCurRound += 1;
        ivRem = ivWork;
        if (NC.audio) NC.audio.playGameTone(880, 0.2, NC.state.meta.volume);
      }
    }
    renderInterval();
  }

  // ====================
  // #15 FEIERABEND- & WOCHENEND-BALKEN
  // ====================
  function parseHM(str, fallbackH) {
    const m = /^(\d{2}):(\d{2})$/.exec(str || "");
    if (!m) return fallbackH * 60;
    return Number(m[1]) * 60 + Number(m[2]);
  }

  function updateWorkday() {
    const dayPctEl = document.getElementById("wd-day-pct");
    if (!dayPctEl) return;

    const wd = NC.state.meta.workday;
    const startMin = parseHM(wd.start, 8);
    const endMin = Math.max(startMin + 15, parseHM(wd.end, 17));
    const now = new Date();
    const dow = (now.getDay() + 6) % 7; // Mo=0..So=6
    const nowSecOfDay = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const startSec = startMin * 60;
    const endSec = endMin * 60;

    let dayPct = 0;
    let dayStatus = "";
    const isEn = NC.i18n && NC.i18n.getLang() === "en";
    const secUnit = isEn ? "sec" : "Sek.";
    if (dow >= 5) {
      dayPct = 100;
      dayStatus = tr("wd_weekend");
    } else if (nowSecOfDay < startSec) {
      dayPct = 0;
      const remStart = startSec - nowSecOfDay;
      dayStatus = `${tr("wd_status_before", { dur: formatDurationCompact(BigInt(remStart)) })} · ${formatNumber(remStart)} ${secUnit}`;
    } else if (nowSecOfDay >= endSec) {
      dayPct = 100;
      dayStatus = tr("wd_status_after");
    } else {
      const remEnd = endSec - nowSecOfDay;
      dayPct = ((nowSecOfDay - startSec) / (endSec - startSec)) * 100;
      dayStatus = `${tr("wd_status_active", { dur: formatDurationCompact(BigInt(remEnd)) })} · ${formatNumber(remEnd)} ${secUnit}`;
    }

    // Arbeitswoche Mo Start bis Fr Feierabend
    const totalWeekSpan = 5 * (endSec - startSec);
    let doneWeekSec = 0;
    if (dow >= 5) doneWeekSec = totalWeekSpan;
    else {
      doneWeekSec = dow * (endSec - startSec) + Math.max(0, Math.min(endSec - startSec, nowSecOfDay - startSec));
    }
    const remWeekSec = Math.max(0, totalWeekSpan - doneWeekSec);
    const weekPct = totalWeekSpan > 0 ? Math.min(100, (doneWeekSec / totalWeekSpan) * 100) : 100;

    dayPctEl.textContent = dayPct.toFixed(2) + " %";
    document.getElementById("wd-day-status").textContent = dayStatus;
    document.getElementById("wd-day-bar").style.width = dayPct.toFixed(2) + "%";

    document.getElementById("wd-week-pct").textContent =
      remWeekSec > 0
        ? `${weekPct.toFixed(2)} % · ${formatNumber(remWeekSec)} ${secUnit}`
        : `${weekPct.toFixed(2)} %`;
    document.getElementById("wd-week-bar").style.width = weekPct.toFixed(2) + "%";
  }

  // ====================
  // #16 MONDPHASE & HIMMELS-KALENDER (100 % OFFLINE)
  // ====================
  function renderMoonPhase() {
    const svgWrap = document.getElementById("moon-svg-wrap");
    if (!svgWrap) return;

    const SYNODIC = 29.53058867;
    const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const daysSince = (Date.now() - refNewMoon) / 86400000;
    const age = ((daysSince % SYNODIC) + SYNODIC) % SYNODIC;
    const phase = age / SYNODIC; // 0=Neu, 0.5=Voll
    const illum = (1 - Math.cos(phase * Math.PI * 2)) / 2;

    const phaseIdx = Math.floor(((phase + 0.0625) % 1) * 8);
    const phaseKeys = [
      "moon_p_new", "moon_p_wax_c", "moon_p_fq", "moon_p_wax_g",
      "moon_p_full", "moon_p_wan_g", "moon_p_lq", "moon_p_wan_c"
    ];

    const daysToFull = ((SYNODIC / 2 - age) + SYNODIC) % SYNODIC;
    const daysToNew = (SYNODIC - age) % SYNODIC;

    // SVG-Mond dynamisch zeichnen
    const rx = Math.abs(Math.cos(phase * Math.PI * 2)) * 46;
    const isWaxing = phase <= 0.5;
    const litRight = isWaxing ? 1 : 0;
    const sweepInner = illum > 0.5 ? (isWaxing ? 0 : 1) : (isWaxing ? 1 : 0);
    const dPath = `M 60 14 A 46 46 0 0 ${litRight} 60 106 A ${rx.toFixed(2)} 46 0 0 ${sweepInner} 60 14 Z`;

    svgWrap.innerHTML = `<svg width="116" height="116" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="46" fill="#0d1821" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
      <path d="${dPath}" fill="#f6e7b8" opacity="0.95"/>
    </svg>`;

    document.getElementById("moon-phase-name").textContent = tr(phaseKeys[phaseIdx]);
    document.getElementById("moon-illum-val").textContent = (illum * 100).toLocaleString(loc(), { maximumFractionDigits: 1 }) + " %";
    document.getElementById("moon-age-val").textContent = age.toLocaleString(loc(), { maximumFractionDigits: 1 }) + " d";
    updateMoonCountdownsLive();
  }

  function updateMoonCountdownsLive() {
    const fullEl = document.getElementById("moon-full-val");
    const newEl = document.getElementById("moon-new-val");
    const seaEl = document.getElementById("moon-season-val");
    if (!fullEl || !newEl || !seaEl) return;

    const SYNODIC = 29.53058867;
    const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const daysSince = (Date.now() - refNewMoon) / 86400000;
    const age = ((daysSince % SYNODIC) + SYNODIC) % SYNODIC;
    const secToFull = Math.max(0, Math.floor((((SYNODIC / 2 - age) + SYNODIC) % SYNODIC) * 86400));
    const secToNew = Math.max(0, Math.floor(((SYNODIC - age) % SYNODIC) * 86400));
    const secUnit = (NC.i18n && NC.i18n.getLang() === "en") ? "sec" : "Sek.";

    fullEl.textContent = `${formatDurationCompact(BigInt(secToFull))} · ${formatNumber(secToFull)} ${secUnit}`;
    newEl.textContent = `${formatDurationCompact(BigInt(secToNew))} · ${formatNumber(secToNew)} ${secUnit}`;

    const now = new Date();
    const y = now.getFullYear();
    const seasons = [
      { key: "moon_s_spring", ts: Date.UTC(y, 2, 20, 12, 0) },
      { key: "moon_s_summer", ts: Date.UTC(y, 5, 21, 12, 0) },
      { key: "moon_s_autumn", ts: Date.UTC(y, 8, 22, 12, 0) },
      { key: "moon_s_winter", ts: Date.UTC(y, 11, 21, 12, 0) },
      { key: "moon_s_spring", ts: Date.UTC(y + 1, 2, 20, 12, 0) }
    ];
    const nextS = seasons.find(s => s.ts > now.getTime()) || seasons[4];
    const remS = Math.max(0, Math.floor((nextS.ts - now.getTime()) / 1000));
    seaEl.textContent = `${tr(nextS.key)} · ${formatDurationCompact(BigInt(remS))} · ${formatNumber(remS)} ${secUnit}`;
  }

  // ====================
  // #17 DATUMS- & WERKTAGS-RECHNER
  // ====================
  function updateDateCalc() {
    const d1El = document.getElementById("dc-date1");
    const d2El = document.getElementById("dc-date2");
    const diffOut = document.getElementById("dc-diff-out");
    if (d1El && d2El && diffOut && d1El.value && d2El.value) {
      const a = new Date(d1El.value + "T12:00:00");
      const b = new Date(d2El.value + "T12:00:00");
      const start = a <= b ? a : b;
      const end = a <= b ? b : a;
      const days = Math.round((end - start) / 86400000);
      let work = 0, we = 0;
      const cur = new Date(start.getTime());
      for (let i = 0; i < Math.min(days, 40000); i++) {
        const wd = cur.getDay();
        if (wd === 0 || wd === 6) we++; else work++;
        cur.setDate(cur.getDate() + 1);
      }
      diffOut.textContent = tr("dc_diff_res", {
        days: formatNumber(days),
        work: formatNumber(work),
        we: formatNumber(we),
        sec: formatNumber(days * 86400)
      });
    }

    const baseEl = document.getElementById("dc-base");
    const offEl = document.getElementById("dc-offset");
    const addOut = document.getElementById("dc-add-out");
    if (baseEl && offEl && addOut && baseEl.value) {
      const base = new Date(baseEl.value + "T12:00:00");
      const offset = parseInt(offEl.value, 10) || 0;
      base.setDate(base.getDate() + offset);
      addOut.textContent = tr("dc_add_res", { date: formatDateFull(base.getTime()).split(",")[0] + ", " + base.toLocaleDateString(loc()) });
    }
  }

  // ====================
  // #25 ATEM-PULS (BREATHING)
  // ====================
  const BREATHE_MODES = {
    box: [
      { key: "br_in", sec: 4, scale: 1.55, freq: 440 },
      { key: "br_hold", sec: 4, scale: 1.55, freq: 0 },
      { key: "br_out", sec: 4, scale: 0.85, freq: 330 },
      { key: "br_hold", sec: 4, scale: 0.85, freq: 0 }
    ],
    relax: [
      { key: "br_in", sec: 4, scale: 1.6, freq: 440 },
      { key: "br_hold", sec: 7, scale: 1.6, freq: 0 },
      { key: "br_out", sec: 8, scale: 0.85, freq: 330 }
    ],
    calm: [
      { key: "br_in", sec: 5, scale: 1.55, freq: 440 },
      { key: "br_out", sec: 5, scale: 0.85, freq: 330 }
    ]
  };
  let brMode = "box", brRunning = false, brStep = 0, brRem = 4, brTimer = null;

  function renderBreatheUI() {
    const btn = document.getElementById("br-toggle-btn");
    const lbl = document.getElementById("br-label");
    const cir = document.getElementById("br-circle");
    if (!btn) return;
    btn.textContent = brRunning ? tr("br_stop") : tr("br_start");
    btn.classList.toggle("active", brRunning);
    if (!brRunning) {
      if (lbl) lbl.textContent = tr("br_ready");
      if (cir) cir.style.transform = "scale(1)";
    }
  }

  function stepBreathe() {
    if (!brRunning) return;
    const seq = BREATHE_MODES[brMode] || BREATHE_MODES.box;
    const cur = seq[brStep % seq.length];
    const lbl = document.getElementById("br-label");
    const cir = document.getElementById("br-circle");

    if (lbl) lbl.textContent = `${tr(cur.key)} (${brRem}s)`;
    if (cir) cir.style.transform = `scale(${cur.scale})`;

    brRem -= 1;
    if (brRem <= 0) {
      brStep = (brStep + 1) % seq.length;
      const next = seq[brStep];
      brRem = next.sec;
      if (next.freq && NC.audio && NC.state.meta.soundMode !== "off") {
        NC.audio.playGameTone(next.freq, 0.14, NC.state.meta.volume * 0.6);
      }
    }
  }

  function toggleBreathe() {
    brRunning = !brRunning;
    clearInterval(brTimer);
    if (brRunning) {
      brStep = 0;
      brRem = (BREATHE_MODES[brMode] || BREATHE_MODES.box)[0].sec;
      stepBreathe();
      brTimer = setInterval(stepBreathe, 1000);
    }
    renderBreatheUI();
  }

  // ====================
  // EVENTS & INIT
  // ====================
  function bindEvents() {
    const birthInp = document.getElementById("life-birth-input");
    if (birthInp) {
      const onBirth = () => {
        NC.state.meta.birthDate = birthInp.value;
        NC.storage.save();
        updateLifeSeconds();
      };
      birthInp.addEventListener("input", onBirth);
      birthInp.addEventListener("change", onBirth);
    }

    const cdForm = document.getElementById("cd-form");
    if (cdForm) {
      cdForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const tEl = document.getElementById("cd-title");
        const dEl = document.getElementById("cd-date");
        const ts = new Date(dEl.value).getTime();
        if (!Number.isFinite(ts)) return;
        NC.state.meta.eventCountdowns.unshift({
          id: "cd-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5),
          title: (tEl.value.trim() || "Event").slice(0, 60),
          targetTimestamp: ts
        });
        if (NC.state.meta.eventCountdowns.length > 30) NC.state.meta.eventCountdowns.length = 30;
        tEl.value = ""; dEl.value = "";
        NC.storage.save();
        renderEventCountdowns();
      });
    }

    // Intervall-Timer
    const ivStart = document.getElementById("iv-start-btn");
    if (ivStart) {
      ivStart.addEventListener("click", () => {
        if (NC.audio) NC.audio.ensureAudioContext();
        ivRunning = !ivRunning;
        if (ivRunning) ivLastMs = Date.now();
        renderInterval();
      });
    }
    const ivReset = document.getElementById("iv-reset-btn");
    if (ivReset) ivReset.addEventListener("click", resetInterval);
    document.querySelectorAll(".iv-preset").forEach(btn => {
      btn.addEventListener("click", () => {
        ivWork = Number(btn.dataset.w) || 40;
        ivRest = Number(btn.dataset.r) || 20;
        ivRounds = Number(btn.dataset.n) || 8;
        document.getElementById("iv-work-in").value = String(ivWork);
        document.getElementById("iv-rest-in").value = String(ivRest);
        document.getElementById("iv-rounds-in").value = String(ivRounds);
        resetInterval();
      });
    });
    ["iv-work-in", "iv-rest-in", "iv-rounds-in"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => {
        ivWork = Math.max(5, Number(document.getElementById("iv-work-in").value) || 40);
        ivRest = Math.max(5, Number(document.getElementById("iv-rest-in").value) || 20);
        ivRounds = Math.max(1, Math.min(50, Number(document.getElementById("iv-rounds-in").value) || 8));
        if (!ivRunning) resetInterval();
      });
    });

    // Feierabend
    const wdStart = document.getElementById("wd-start");
    const wdEnd = document.getElementById("wd-end");
    if (wdStart && wdEnd) {
      wdStart.value = NC.state.meta.workday.start;
      wdEnd.value = NC.state.meta.workday.end;
      const onWd = () => {
        if (/^\d{2}:\d{2}$/.test(wdStart.value)) NC.state.meta.workday.start = wdStart.value;
        if (/^\d{2}:\d{2}$/.test(wdEnd.value)) NC.state.meta.workday.end = wdEnd.value;
        NC.storage.save();
        updateWorkday();
      };
      wdStart.addEventListener("change", onWd);
      wdEnd.addEventListener("change", onWd);
    }

    // Datumsrechner Standardwerte (Heute & +30 Tage)
    const todayIso = NC.formatters.getLocalDateKey();
    const plus30 = NC.formatters.getLocalDateKey(new Date(Date.now() + 30 * 86400000));
    const d1 = document.getElementById("dc-date1");
    const d2 = document.getElementById("dc-date2");
    const db = document.getElementById("dc-base");
    if (d1 && !d1.value) d1.value = todayIso;
    if (d2 && !d2.value) d2.value = plus30;
    if (db && !db.value) db.value = todayIso;
    ["dc-date1", "dc-date2", "dc-base", "dc-offset"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateDateCalc);
    });

    // Atem-Puls
    const brBtn = document.getElementById("br-toggle-btn");
    if (brBtn) brBtn.addEventListener("click", toggleBreathe);
    document.querySelectorAll(".br-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        brMode = btn.dataset.br;
        document.querySelectorAll(".br-mode-btn").forEach(b => b.classList.toggle("active", b === btn));
        if (brRunning) toggleBreathe();
      });
    });
  }

  function init() {
    bindEvents();
    resetInterval();
    renderAll();
  }

  function renderAll() {
    renderShop();
    renderTimeline();
    updateLifeSeconds();
    renderEventCountdowns();
    renderInterval();
    updateWorkday();
    renderMoonPhase();
    updateDateCalc();
    renderBreatheUI();
  }

  function onTick() {
    updateLifeSeconds();
    updateEventCountdownsLive();
    tickInterval();
    updateWorkday();
    updateMoonCountdownsLive();
  }

  NC.plus = {
    init,
    renderAll,
    onTick,
    renderShop,
    renderTimeline,
    updateLifeSeconds,
    renderEventCountdowns,
    renderInterval,
    updateWorkday,
    renderMoonPhase,
    updateDateCalc,
    renderBreatheUI
  };
})(window.NeonChronos = window.NeonChronos || {});
