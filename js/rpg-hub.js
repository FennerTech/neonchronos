/* ==========================================================================
   NEON CHRONOS – Chronos RPG & Spielstand-Hub UI (Paket A)
   Steuert das zentrale 🎮 SPIELSTAND-Modal (Übersicht, Entdecker 200,
   64-Kalender-Weltreise, Chrono-Gefährte & Jahreszeiten-Pass + Plugin-Tabs).
   ========================================================================== */
(function (NC) {
  "use strict";

  let activeTab = "overview";
  let quoteIdx = 0;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  function getModal() { return getEl("rpg-modal"); }

  function openHub(tabId) {
    if (tabId) activeTab = tabId;
    const modal = getModal();
    if (!modal) return;
    renderHub();
    modal.classList.add("open");
  }

  function closeHub() {
    if (NC.rpgArena && NC.rpgArena.stopBossTimers) NC.rpgArena.stopBossTimers();
    const modal = getModal();
    if (modal) modal.classList.remove("open");
  }

  function openModuleFromHub(modId) {
    closeHub();
    if (!NC.state.meta.extrasOpen) {
      NC.state.meta.extrasOpen = true;
      if (NC.ui) NC.ui.updateExtrasCollapseUI();
      NC.storage.save();
    }
    if (NC.ui) NC.ui.activateTab(modId);
  }

  function getAllTabs() {
    const core = [
      { id: "overview",  labelKey: "rpg_tab_overview",  render: renderOverview },
      { id: "explorer",  labelKey: "rpg_tab_explorer",  render: renderExplorer },
      { id: "caltour",   labelKey: "rpg_tab_caltour",   render: renderCalendarTour },
      { id: "companion", labelKey: "rpg_tab_companion", render: renderCompanion },
      { id: "season",    labelKey: "rpg_tab_season",    render: renderSeasonPass }
    ];
    return core.concat(NC.rpg.getExtraTabs());
  }

  function renderHeaderBanner() {
    const r = NC.rpg.ensureData();
    const lvl = NC.rpg.getLevelInfo();
    const stars = (NC.state.meta.challenges && NC.state.meta.challenges.stars) || 0;
    const banner = getEl("rpg-player-banner");
    if (!banner) return;

    const speciesIcon = r.pet.species === "owl" ? "🦉" : (r.pet.species === "dragon" ? "🐉" : "🦊");
    const petName = r.pet.name.trim() || tr("rpg_pet_species_" + r.pet.species).replace(/^[^\s]+\s/, "");
    banner.classList.toggle("aura-gold", Boolean(r.skills && r.skills.cos_aura));

    const relicsCount = Object.keys((NC.state.meta && NC.state.meta.relics) || {}).length;
    const relicsTotal = (NC.config && NC.config.ANOMALY_RELICS && NC.config.ANOMALY_RELICS.length) || 12;
    const relicPct = NC.rpg.getRelicXpBonusPct ? NC.rpg.getRelicXpBonusPct() : relicsCount * 2;
    const rootEl = document.documentElement;
    const allowTips = rootEl.getAttribute("data-device") !== "mobile" && rootEl.getAttribute("data-touch") !== "true";
    const tipAttr = (txt) => allowTips ? ` title="${txt.replace(/"/g, "&quot;")}"` : "";

    banner.innerHTML = `
      <div class="rpg-banner-left">
        <div class="rpg-lvl-badge">LV.${lvl.level}</div>
        <div class="rpg-xp-col">
          <div class="rpg-xp-top">
            <span>${tr("rpg_lvl_lbl")} ${lvl.level} / 100 · ${speciesIcon} ${petName}</span>
            <span>${NC.formatters.formatNumber(lvl.xp)} XP (${lvl.pct.toFixed(0)} %)</span>
          </div>
          <div class="year-bar-wrap" style="height:8px"><div class="year-bar-fill" style="width:${lvl.pct.toFixed(1)}%"></div></div>
        </div>
      </div>
      <div class="rpg-currencies">
        <button type="button" class="rpg-cur-pill" data-jump-tab="skills"${tipAttr(tr("rpg_tip_ess"))}>⚡ ${NC.formatters.formatNumber(r.essence)} <small>${tr("rpg_essence_lbl")}</small></button>
        <button type="button" class="rpg-cur-pill gold" data-jump-mod="shop"${tipAttr(tr("rpg_tip_stars"))}>★ ${NC.formatters.formatNumber(stars)} <small>${tr("rpg_stars_lbl")}</small></button>
        <button type="button" class="rpg-cur-pill cyan" data-jump-tab="cards"${tipAttr(tr("rpg_tip_boost"))}>🃏 ${r.boosters} <small>${tr("rpg_boosters_lbl")}</small></button>
        <button type="button" class="rpg-cur-pill violet" data-jump-tab="hall"${tipAttr(tr("rpg_tip_relics", { pct: relicPct }))}>🔮 ${relicsCount}/${relicsTotal} <small>${tr("rpg_relics_pill")}</small></button>
      </div>
    `;

    banner.querySelectorAll("[data-jump-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.jumpTab;
        renderHub();
      });
    });
    banner.querySelectorAll("[data-jump-mod]").forEach(btn => {
      btn.addEventListener("click", () => openModuleFromHub(btn.dataset.jumpMod));
    });
  }

  function renderTabBar() {
    const bar = getEl("rpg-tabs-bar");
    if (!bar) return;
    bar.textContent = "";
    for (const t of getAllTabs()) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip" + (activeTab === t.id ? " active" : "");
      btn.textContent = tr(t.labelKey);
      btn.addEventListener("click", () => {
        activeTab = t.id;
        renderHub();
      });
      bar.appendChild(btn);
    }
  }

  function renderHub() {
    if (!NC.rpg) return;
    renderHeaderBanner();
    renderTabBar();
    const body = getEl("rpg-body");
    if (!body) return;
    body.textContent = "";
    const tabs = getAllTabs();
    const cur = tabs.find(t => t.id === activeTab) || tabs[0];
    if (cur && typeof cur.render === "function") {
      cur.render(body);
    }
  }

  // ====================
  // TAB 1: GESAMT-SPIELSTAND-ÜBERSICHT
  // ====================
  function renderOverview(host) {
    const r = NC.rpg.ensureData();
    const totalMods = NC.config.MODULES.length;
    const discCount = Object.keys(r.discovered).length;
    const crownCount = Object.keys(r.catCrowns).length;
    const calAllIds = NC.rpg.CALENDAR_STAGES.flatMap(s => s.ids);
    const calDone = calAllIds.filter(id => r.discovered[id]).length;
    const calStamps = Object.keys(r.calStamps).length;
    const petEvo = NC.rpg.getPetEvolution();
    const petName = r.pet.name.trim() || tr("rpg_pet_species_" + r.pet.species);
    const seaInfo = NC.rpg.getCurrentSeasonInfo();
    const seaTier = NC.rpg.getSeasonTier();

    const extraIds = new Set(NC.rpg.getExtraTabs().map(t => t.id));
    const relicsCount = Object.keys((NC.state.meta && NC.state.meta.relics) || {}).length;
    const sections = [
      {
        title: tr("rpg_grp_explore"),
        cards: [
          { icon: "🧭", title: tr("rpg_ov_explorer_t"), sub: tr("rpg_ov_explorer_s", { n: discCount, tot: totalMods, c: crownCount }), pct: (discCount / totalMods) * 100, target: "explorer", ready: true },
          { icon: "🛂", title: tr("rpg_ov_caltour_t"), sub: tr("rpg_ov_caltour_s", { n: calDone, st: calStamps }), pct: (calDone / 64) * 100, target: "caltour", ready: true },
          { icon: r.pet.species === "owl" ? "🦉" : (r.pet.species === "dragon" ? "🐉" : "🦊"), title: tr("rpg_ov_pet_t"), sub: tr("rpg_ov_pet_s", { name: petName, evo: petEvo.stage }), pct: (petEvo.stage / 5) * 100, target: "companion", ready: true },
          { icon: "🗓️", title: tr("rpg_ov_season_t"), sub: tr("rpg_ov_season_s", { season: tr(seaInfo.labelKey), tier: seaTier }), pct: (seaTier / 20) * 100, target: "season", ready: true }
        ]
      },
      {
        title: tr("rpg_grp_action"),
        cards: [
          { icon: "🗼", title: tr("rpg_ov_tower_t"), sub: extraIds.has("tower") ? tr("rpg_ov_tower_s", { n: Math.min(100, r.towerFloor) }) : tr("rpg_coming_b"), pct: ((r.towerFloor - 1) / 100) * 100, target: extraIds.has("tower") ? "tower" : null, ready: extraIds.has("tower") },
          { icon: "⚡", title: tr("rpg_ov_boss_t"), sub: extraIds.has("boss") ? tr("rpg_ov_boss_s", { n: Object.keys(r.bossDefeated).length }) : tr("rpg_coming_b"), pct: (Object.keys(r.bossDefeated).length / 4) * 100, target: extraIds.has("boss") ? "boss" : null, ready: extraIds.has("boss") },
          { icon: "🏅", title: tr("rpg_ov_daily_t"), sub: extraIds.has("daily") ? tr("rpg_ov_daily_s", { n: Object.keys(r.dailyMedals).length }) : tr("rpg_coming_b"), pct: Math.min(100, Object.keys(r.dailyMedals).length * 10), target: extraIds.has("daily") ? "daily" : null, ready: extraIds.has("daily") },
          { icon: "🌳", title: tr("rpg_ov_skills_t"), sub: extraIds.has("skills") ? tr("rpg_ov_skills_s", { n: Object.keys(r.skills).length }) : tr("rpg_coming_b"), pct: (Object.keys(r.skills).length / 9) * 100, target: extraIds.has("skills") ? "skills" : null, ready: extraIds.has("skills") }
        ]
      },
      {
        title: tr("rpg_grp_vault"),
        cards: [
          { icon: "🃏", title: tr("rpg_ov_cards_t"), sub: extraIds.has("cards") ? tr("rpg_ov_cards_s", { n: Object.keys(r.cards).length, b: r.boosters }) : tr("rpg_coming_c"), pct: (Object.keys(r.cards).length / 60) * 100, target: extraIds.has("cards") ? "cards" : null, ready: extraIds.has("cards") },
          { icon: "🕵️", title: tr("rpg_ov_mystery_t"), sub: extraIds.has("mystery") ? tr("rpg_ov_mystery_s", { n: Object.keys(r.mysterySolved).length }) : tr("rpg_coming_c"), pct: (Object.keys(r.mysterySolved).length / 12) * 100, target: extraIds.has("mystery") ? "mystery" : null, ready: extraIds.has("mystery") },
          { icon: "☄️", title: tr("rpg_ov_comets_t"), sub: extraIds.has("hall") ? tr("rpg_ov_comets_s", { n: r.cometsCaught }) : tr("rpg_coming_c"), pct: Math.min(100, r.cometsCaught * 5), target: extraIds.has("hall") ? "hall" : null, ready: extraIds.has("hall") },
          { icon: "🏆", title: tr("rpg_ov_hall_t"), sub: extraIds.has("hall") ? `${tr("rpg_ov_hall_s", { n: Object.keys(r.trophies).length })} · 🔮 ${relicsCount}/12` : tr("rpg_coming_c"), pct: Math.min(100, (Object.keys(r.trophies).length + relicsCount) * 4), target: extraIds.has("hall") ? "hall" : null, ready: extraIds.has("hall") }
        ]
      }
    ];

    const hint = document.createElement("div");
    hint.className = "guide-lead";
    hint.style.marginBottom = "12px";
    hint.textContent = tr("rpg_inv_bar_hint");
    host.appendChild(hint);

    const table = document.createElement("table");
    table.className = "rpg-ov-table";
    const tbody = document.createElement("tbody");

    for (const sec of sections) {
      const grpTr = document.createElement("tr");
      grpTr.className = "rpg-ov-grp-row";
      const grpTd = document.createElement("td");
      grpTd.colSpan = 4;
      grpTd.textContent = sec.title;
      grpTr.appendChild(grpTd);
      tbody.appendChild(grpTr);

      for (const c of sec.cards) {
        const pctClamped = Math.min(100, Math.max(0, c.pct));
        const trEl = document.createElement("tr");
        trEl.className = "rpg-ov-row" + (c.ready ? " ready" : " soon");
        trEl.innerHTML = `
          <td class="rpg-ov-col-name">${c.icon} <strong>${c.title}</strong></td>
          <td class="rpg-ov-col-stat">${c.sub}</td>
          <td class="rpg-ov-col-bar">
            <div class="rpg-ov-bar-wrap">
              <div class="year-bar-wrap" style="height:6px;flex:1"><div class="year-bar-fill" style="width:${pctClamped.toFixed(1)}%"></div></div>
              <span class="rpg-ov-pct">${pctClamped.toFixed(0)} %</span>
            </div>
          </td>
          <td class="rpg-ov-col-go">${c.ready ? "→" : "·"}</td>
        `;
        if (c.ready && c.target) {
          trEl.tabIndex = 0;
          const openTarget = () => { activeTab = c.target; renderHub(); };
          trEl.addEventListener("click", openTarget);
          trEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTarget(); }
          });
        }
        tbody.appendChild(trEl);
      }
    }

    table.appendChild(tbody);
    host.appendChild(table);
  }

  // ====================
  // TAB 2: 200-MODULE-ENTDECKER-PASS
  // ====================
  function renderExplorer(host) {
    const r = NC.rpg.ensureData();
    const mods = NC.config.MODULES;
    const discCount = Object.keys(r.discovered).length;
    const undiscovered = mods.filter(m => !r.discovered[m.id]);

    const head = document.createElement("div");
    head.className = "sub-head";
    head.innerHTML = `<div class="sub-title">${tr("rpg_exp_title")} (${discCount} / ${mods.length})</div>`;
    if (undiscovered.length) {
      const rndBtn = document.createElement("button");
      rndBtn.type = "button";
      rndBtn.className = "capsule-btn";
      rndBtn.textContent = tr("rpg_exp_random_btn");
      rndBtn.addEventListener("click", () => {
        const pick = undiscovered[Math.floor(Math.random() * undiscovered.length)];
        openModuleFromHub(pick.id);
      });
      head.appendChild(rndBtn);
    }
    host.appendChild(head);

    const desc = document.createElement("p");
    desc.className = "mod-card-desc";
    desc.style.marginBottom = "10px";
    desc.textContent = undiscovered.length ? tr("rpg_exp_desc") : tr("rpg_exp_all_done");
    host.appendChild(desc);

    const barWrap = document.createElement("div");
    barWrap.className = "year-bar-wrap";
    barWrap.style.marginBottom = "12px";
    barWrap.innerHTML = `<div class="year-bar-fill" style="width:${(discCount / mods.length * 100).toFixed(1)}%"></div>`;
    host.appendChild(barWrap);

    const catOrder = ["core", "calendars", "clocks", "tools", "time", "math", "space", "art", "audio", "play", "culture", "quest", "power"];
    const grid = document.createElement("div");
    grid.className = "rpg-cat-grid";

    for (const cat of catOrder) {
      const catMods = mods.filter(m => m.cat === cat);
      if (!catMods.length) continue;
      const done = catMods.filter(m => r.discovered[m.id]).length;
      const nextUnvisited = catMods.find(m => !r.discovered[m.id]);
      const crowned = done === catMods.length;

      const card = document.createElement("div");
      card.className = "rpg-cat-card" + (crowned ? " crowned" : "");
      card.innerHTML = `
        <div class="rpg-cat-top">
          <strong>${tr("mod_cat_" + cat)}</strong>
          <span>${crowned ? tr("rpg_exp_crown_done") : `${done} / ${catMods.length}`}</span>
        </div>
        <div class="year-bar-wrap" style="height:5px;margin:6px 0"><div class="year-bar-fill" style="width:${(done / catMods.length * 100).toFixed(1)}%"></div></div>
      `;
      if (nextUnvisited) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "slot-mini-btn";
        btn.textContent = `${tr("rpg_exp_open_next")} ${nextUnvisited.icon}`;
        btn.addEventListener("click", () => openModuleFromHub(nextUnvisited.id));
        card.appendChild(btn);
      }
      grid.appendChild(card);
    }
    host.appendChild(grid);
  }

  // ====================
  // TAB 3: 64-KALENDER-WELTREISE (ZEIT-REISEPASS)
  // ====================
  function renderCalendarTour(host) {
    const r = NC.rpg.ensureData();
    const allIds = NC.rpg.CALENDAR_STAGES.flatMap(s => s.ids);
    const totalDone = allIds.filter(id => r.discovered[id]).length;
    const totalStamps = Object.keys(r.calStamps).length;

    host.innerHTML = `
      <div class="sub-head"><div class="sub-title">${tr("rpg_cal_title")}</div><span class="radar-badge">${totalDone} / 64</span></div>
      <p class="mod-card-desc" style="margin-bottom:8px">${tr("rpg_cal_desc")}</p>
      <div class="guide-lead" style="margin-bottom:12px">${totalStamps >= 6 ? tr("rpg_cal_master_done") : tr("rpg_cal_master_prog", { done: totalDone, stamps: totalStamps })}</div>
    `;

    const grid = document.createElement("div");
    grid.className = "rpg-stage-grid";

    for (const st of NC.rpg.CALENDAR_STAGES) {
      const done = st.ids.filter(id => r.discovered[id]).length;
      const stamped = done === st.ids.length;
      const nextCal = st.ids.find(id => !r.discovered[id]);

      const card = document.createElement("div");
      card.className = "rpg-stage-card" + (stamped ? " stamped" : "");
      card.innerHTML = `
        <div class="rpg-stage-head">
          <span>${st.icon} ${tr(st.key)}</span>
          <span class="rpg-stamp-badge ${stamped ? "done" : ""}">${stamped ? tr("rpg_cal_stamped") : `${done} / ${st.ids.length}`}</span>
        </div>
        <div class="year-bar-wrap" style="height:6px;margin:8px 0"><div class="year-bar-fill" style="width:${(done / st.ids.length * 100).toFixed(1)}%"></div></div>
      `;
      if (nextCal) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "slot-mini-btn";
        btn.textContent = tr("rpg_cal_next_btn");
        btn.addEventListener("click", () => openModuleFromHub(nextCal));
        card.appendChild(btn);
      }
      grid.appendChild(card);
    }
    host.appendChild(grid);
  }

  // ====================
  // TAB 4: PERSÖNLICHER CHRONO-GEFÄHRTE
  // ====================
  function renderCompanion(host) {
    const r = NC.rpg.ensureData();
    const evo = NC.rpg.getPetEvolution();
    const today = NC.formatters.getLocalDateKey();
    const pettedToday = r.pet.lastPetDay === today;
    const speciesIcons = {
      fox: ["🥚", "🦊", "🦊✨", "🦊⚡", "🦊🌌"],
      owl: ["🥚", "🦉", "🦉✨", "🦉⚡", "🦉🌌"],
      dragon: ["🥚", "🐲", "🐉✨", "🐉⚡", "🐉🌌"]
    };
    const avatar = (speciesIcons[r.pet.species] || speciesIcons.fox)[evo.stage - 1];
    const displayName = r.pet.name.trim() || tr("rpg_pet_species_" + r.pet.species);
    const quotes = [tr("rpg_pet_q1"), tr("rpg_pet_q2"), tr("rpg_pet_q3"), tr("rpg_pet_q4")];

    host.innerHTML = `
      <div class="sub-head"><div class="sub-title">${tr("rpg_pet_title")}</div><span class="radar-badge">${tr("rpg_pet_evo_" + evo.stage)}</span></div>
      <p class="mod-card-desc" style="margin-bottom:10px">${tr("rpg_pet_desc")}</p>
      <div class="rpg-pet-stage">
        <div class="rpg-pet-avatar">${avatar}</div>
        <div class="rpg-pet-name">${displayName}</div>
        <div class="rpg-pet-quote" id="rpg-pet-quote">${quotes[quoteIdx % quotes.length]}</div>
        <div class="mod-card-desc" style="margin-top:6px">${tr("rpg_pet_aff_lbl", { n: r.pet.affection, pts: evo.pts })}</div>
        <div class="rpg-pet-actions">
          <button type="button" id="rpg-pet-btn" class="capsule-btn" ${pettedToday ? "disabled" : ""}>${pettedToday ? tr("rpg_pet_pet_done") : tr("rpg_pet_pet_btn")}</button>
          <button type="button" id="rpg-feed-btn" class="capsule-btn secondary">${tr("rpg_pet_feed_btn")}</button>
        </div>
      </div>
      <div class="rpg-pet-custom">
        <div class="filter-row" style="margin-bottom:8px">
          ${["fox", "owl", "dragon"].map(sp => `<button type="button" class="filter-chip ${r.pet.species === sp ? "active" : ""}" data-species="${sp}">${tr("rpg_pet_species_" + sp)}</button>`).join("")}
        </div>
        <div class="oracle-row">
          <input type="text" id="rpg-pet-name-in" class="field-input" maxlength="24" value="${r.pet.name.replace(/"/g, "&quot;")}" placeholder="${tr("rpg_pet_name_ph")}" style="max-width:240px">
          <button type="button" id="rpg-pet-save-btn" class="slot-mini-btn">${tr("rpg_pet_save_name")}</button>
        </div>
      </div>
    `;

    host.querySelectorAll("[data-species]").forEach(btn => {
      btn.addEventListener("click", () => {
        r.pet.species = btn.dataset.species;
        NC.storage.save();
        renderHub();
      });
    });

    const petBtn = host.querySelector("#rpg-pet-btn");
    if (petBtn) {
      petBtn.addEventListener("click", () => {
        if (NC.rpg.petCompanion()) {
          quoteIdx++;
          renderHub();
        }
      });
    }

    const feedBtn = host.querySelector("#rpg-feed-btn");
    if (feedBtn) {
      feedBtn.addEventListener("click", () => {
        if (NC.rpg.feedCompanion()) {
          quoteIdx++;
          renderHub();
        } else if (NC.ui && NC.ui.showToast) {
          NC.ui.showToast({ icon: "⚡", kicker: tr("rpg_essence_lbl"), title: tr("rpg_pet_no_ess") });
        }
      });
    }

    const saveNameBtn = host.querySelector("#rpg-pet-save-btn");
    if (saveNameBtn) {
      saveNameBtn.addEventListener("click", () => {
        const inp = host.querySelector("#rpg-pet-name-in");
        r.pet.name = (inp ? inp.value : "").trim().slice(0, 24);
        NC.storage.save();
        renderHub();
      });
    }
  }

  // ====================
  // TAB 5: KOSTENLOSER JAHRESZEITEN-PASS (20 STUFEN)
  // ====================
  function renderSeasonPass(host) {
    const r = NC.rpg.ensureData();
    const sea = NC.rpg.getCurrentSeasonInfo();
    const curTier = NC.rpg.getSeasonTier();
    const nextNeed = Math.min(20, curTier + 1) * 50;
    const hasClaimable = NC.rpg.SEASON_TIERS.some(t => r.season.xp >= t.needXp && !r.season.claimed[String(t.tier)]);

    const head = document.createElement("div");
    head.className = "sub-head";
    head.innerHTML = `<div class="sub-title">${tr("rpg_sea_title")} · ${tr(sea.labelKey)}</div>`;
    if (hasClaimable) {
      const claimAll = document.createElement("button");
      claimAll.type = "button";
      claimAll.className = "capsule-btn";
      claimAll.textContent = tr("rpg_sea_claim_all");
      claimAll.addEventListener("click", () => { NC.rpg.claimAllSeasonTiers(); renderHub(); });
      head.appendChild(claimAll);
    }
    host.appendChild(head);

    const desc = document.createElement("p");
    desc.className = "mod-card-desc";
    desc.style.marginBottom = "8px";
    desc.textContent = tr("rpg_sea_desc");
    host.appendChild(desc);

    const prog = document.createElement("div");
    prog.className = "mod-card-desc";
    prog.style.color = "var(--cyan)";
    prog.style.marginBottom = "10px";
    prog.textContent = tr("rpg_sea_tier_lbl", { t: curTier, xp: r.season.xp, need: nextNeed });
    host.appendChild(prog);

    const list = document.createElement("div");
    list.className = "rpg-season-grid";

    for (const t of NC.rpg.SEASON_TIERS) {
      const unlocked = r.season.xp >= t.needXp;
      const claimed = Boolean(r.season.claimed[String(t.tier)]);
      let rewLabel = "";
      if (t.type === "stars") rewLabel = tr("rpg_sea_rew_stars", { n: t.amount });
      else if (t.type === "essence") rewLabel = tr("rpg_sea_rew_ess", { n: t.amount });
      else if (t.type === "booster") rewLabel = tr("rpg_sea_rew_booster", { n: t.amount });
      else rewLabel = tr("rpg_sea_rew_crest");

      const box = document.createElement("div");
      box.className = "rpg-tier-card" + (claimed ? " claimed" : (unlocked ? " ready" : ""));
      box.innerHTML = `
        <div class="rpg-tier-num">${t.tier === 20 ? "🏆 " : ""}#${t.tier}</div>
        <div class="rpg-tier-rew">${rewLabel}</div>
        <div class="rpg-tier-xp">${t.needXp} XP</div>
      `;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-mini-btn" + (unlocked && !claimed ? " gold" : "");
      btn.disabled = !unlocked || claimed;
      btn.textContent = claimed ? tr("rpg_sea_claimed") : (unlocked ? tr("rpg_sea_claim") : tr("rpg_sea_locked"));
      if (unlocked && !claimed) {
        btn.addEventListener("click", () => { NC.rpg.claimSeasonTier(t.tier); renderHub(); });
      }
      box.appendChild(btn);
      list.appendChild(box);
    }
    host.appendChild(list);
  }

  NC.rpgHub = {
    openHub,
    closeHub,
    renderHub,
    openModuleFromHub
  };
})(window.NeonChronos = window.NeonChronos || {});
