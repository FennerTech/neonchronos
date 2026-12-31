/* ==========================================================================
   NEON CHRONOS – Chronos RPG Paket B: Action, Taktik & Fähigkeiten
   5. 100-Etagen-Chronos-Turm · 6. Zeit-Bosskämpfe · 7. Tages-Prüfung · 8. Skill-Tree
   100 % lokal, DE/EN, 0 Audiodateien, unmanipulierbarer Hauptzähler.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.rpg) return;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function isPrime(n) {
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
    return true;
  }

  // Deterministischer Pseudo-Zufallsgenerator (für Etagen & Tages-Prüfung)
  function seededRand(seed) {
    let x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  const TRIVIA_BANK = [
    {
      de: ["Welches Land erlebte im Jahr 1712 den weltweit einzigen 30. Februar?", ["Schweden", "Frankreich", "Japan", "Ägypten"], 0],
      en: ["Which country actually had a February 30 in 1712?", ["Sweden", "France", "Japan", "Egypt"], 0]
    },
    {
      de: ["Wie viele Sekunden hat ein normaler 24-Stunden-Tag exakt?", ["86.400", "36.000", "100.000", "64.800"], 0],
      en: ["Exactly how many seconds are in a standard 24-hour day?", ["86,400", "36,000", "100,000", "64,800"], 0]
    },
    {
      de: ["Auf welchem Planeten dauert eine volle Umdrehung länger als ein ganzes Jahr?", ["Venus", "Mars", "Jupiter", "Saturn"], 0],
      en: ["On which planet is a sidereal day longer than its entire year?", ["Venus", "Mars", "Jupiter", "Saturn"], 0]
    },
    {
      de: ["Wie viele Monate à 19 Tage hat der Bahá'í-Kalender (Badíʿ)?", ["19 Monate", "13 Monate", "12 Monate", "10 Monate"], 0],
      en: ["How many 19-day months make up the Bahá'í (Badíʿ) calendar?", ["19 months", "13 months", "12 months", "10 months"], 0]
    },
    {
      de: ["Wie lange dauert ein echter astronomischer Sterntag (360°-Drehung der Erde)?", ["23h 56m 4s", "24h 04m 0s", "24h 00m 0s", "23h 30m 0s"], 0],
      en: ["How long is a true astronomical sidereal day (360° Earth spin)?", ["23h 56m 4s", "24h 04m 0s", "24h 00m 0s", "23h 30m 0s"], 0]
    },
    {
      de: ["Wann beginnt in Äthiopien die traditionelle Tages-Uhrzeit „00:00“?", ["Bei Sonnenaufgang (06:00)", "Um Mitternacht", "Um 12:00 Mittags", "Bei Sonnenuntergang"], 0],
      en: ["When does the traditional Ethiopian daytime clock start at '00:00'?", ["At sunrise (06:00)", "At midnight", "At noon", "At sunset"], 0]
    },
    {
      de: ["Wie viele verschiedene Jahreskalender-Muster gibt es im Gregorianischen Kalender?", ["14 Muster", "7 Muster", "28 Muster", "365 Muster"], 0],
      en: ["How many distinct Gregorian year calendar templates exist in total?", ["14 templates", "7 templates", "28 templates", "365 templates"], 0]
    },
    {
      de: ["Welche Zeitzone nutzt Nepal (Kathmandu)?", ["UTC+5:45", "UTC+5:00", "UTC+6:00", "UTC+4:30"], 0],
      en: ["What unusual time zone does Nepal (Kathmandu) use?", ["UTC+5:45", "UTC+5:00", "UTC+6:00", "UTC+4:30"], 0]
    },
    {
      de: ["Wie viele Tage hat ein ganzer Mars-Tag („Sol“) ungefähr?", ["24 Std. 39 Min.", "12 Std. 10 Min.", "48 Std. 00 Min.", "18 Std. 20 Min."], 0],
      en: ["Roughly how long is one Martian day ('Sol')?", ["24h 39m", "12h 10m", "48h 00m", "18h 20m"], 0]
    },
    {
      de: ["Welche Basis nutzten die alten Babylonier für ihre Zeitrechnung (Minuten & Sekunden)?", ["Basis 60", "Basis 10", "Basis 16", "Basis 2"], 0],
      en: ["What number base did the ancient Babylonians use for timekeeping?", ["Base 60", "Base 10", "Base 16", "Base 2"], 0]
    },
    {
      de: ["Wie viele Tage hat eine „Dekade“ im Französischen Revolutionskalender?", ["10 Tage", "7 Tage", "14 Tage", "30 Tage"], 0],
      en: ["How many days were in a 'Decade' week of the French Republican calendar?", ["10 days", "7 days", "14 days", "30 days"], 0]
    },
    {
      de: ["Welches berühmte Ereignis bildet das Jahr 0 des Tranquility-Kalenders?", ["Apollo-11-Mondlandung (1969)", "Erfindung der Quarzuhr", "Gründung Roms", "Jahr 2000"], 0],
      en: ["Which historic event sets Year 0 of the Tranquility Calendar?", ["Apollo 11 Moon Landing (1969)", "First quartz watch", "Founding of Rome", "Year 2000"], 0]
    }
  ];

  function getShuffledTrivia(idx) {
    const lang = NC.i18n && NC.i18n.getLang() === "en" ? "en" : "de";
    const raw = TRIVIA_BANK[idx % TRIVIA_BANK.length][lang];
    const q = raw[0];
    const correctText = raw[1][raw[2]];
    const opts = raw[1].slice();
    // Deterministisches Mischen nach idx
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(seededRand(idx * 17 + i) * (i + 1));
      const t = opts[i]; opts[i] = opts[j]; opts[j] = t;
    }
    return { q, opts, answerIdx: opts.indexOf(correctText) };
  }

  // ====================
  // 5. DER 100-ETAGEN-CHRONOS-TURM
  // ====================
  let towerTimer = null;
  function clearTowerTimer() {
    if (towerTimer) { clearTimeout(towerTimer); towerTimer = null; }
  }

  function renderTower(host) {
    clearTowerTimer();
    const r = NC.rpg.ensureData();
    const floor = Math.min(100, r.towerFloor || 1);
    const allCleared = r.towerFloor > 100;
    const isGuardian = floor % 10 === 0;
    const tolBonus = r.skills && r.skills.rad_2 ? 150 : 0;

    host.innerHTML = `
      <div class="sub-head">
        <div class="sub-title">${tr("rpg_tw_title")}</div>
        <span class="radar-badge">${allCleared ? "100 / 100 🏆" : tr("rpg_tw_floor", { n: floor })}${isGuardian && !allCleared ? " · " + tr("rpg_tw_guardian") : ""}</span>
      </div>
      <p class="mod-card-desc" style="margin-bottom:10px">${allCleared ? tr("rpg_tw_done") : tr("rpg_tw_desc")}</p>
      <div class="year-bar-wrap" style="margin-bottom:14px"><div class="year-bar-fill" style="width:${Math.min(100, (r.towerFloor - 1))}%"></div></div>
      <div class="rpg-arena-box" id="tw-arena"></div>
    `;

    const arena = host.querySelector("#tw-arena");
    const showResult = (won, extraLine) => {
      clearTowerTimer();
      let msg = "";
      if (won) {
        if (allCleared) {
          // Turm bereits 100/100 gemeistert: reines Training ohne Endlos-Stern-/Booster-Farm
          NC.rpg.addRewards({ xp: 10, silent: true });
          msg = tr("rpg_tw_practice_win", { xp: 10 });
        } else {
          const xp = isGuardian ? 75 : 25;
          const ess = isGuardian ? 30 : 10;
          const st = (isGuardian ? 8 : 2) + (isGuardian && r.skills && r.skills.exp_boost ? 4 : 0);
          const boosters = isGuardian ? 1 : 0;
          if (isGuardian) r.trophies["tower_" + floor] = Date.now();
          r.towerFloor = floor + 1;
          NC.rpg.addRewards({ xp, essence: ess, stars: st, seasonXp: isGuardian ? 50 : 20, boosters });
          if (floor === 100 && r.towerFloor > 100 && !r.triumphsShown.tower_100) {
            NC.rpg.addRewards({ xp: 500, stars: 75, boosters: 3, silent: true });
            NC.rpg.triggerTriumph("tower_100", {
              icon: "🗼",
              titleKey: "triumph_tower_100_t",
              descKey: "triumph_tower_100_d",
              rewardKey: "triumph_tower_100_r"
            });
          }
          msg = tr("rpg_tw_win", { n: floor, xp, ess, st });
        }
      } else {
        msg = tr("rpg_tw_fail", { n: floor });
      }
      arena.innerHTML = `
        <div class="rpg-arena-q" style="color:${won ? "var(--green)" : "#ff9aa2"}">${msg}</div>
        ${extraLine ? `<p class="mod-card-desc" style="margin-bottom:12px">${extraLine}</p>` : ""}
        <button type="button" id="tw-go-btn" class="capsule-btn">${won ? (allCleared ? tr("rpg_tw_replay") : tr("rpg_tw_next")) : tr("rpg_tw_retry")}</button>
      `;
      arena.querySelector("#tw-go-btn").addEventListener("click", () => NC.rpgHub.renderHub());
    };

    const mode = (floor - 1) % 5; // 0:Trivia, 1:Math, 2:Prime, 3:TimeSense, 4:Reflex

    if (mode === 0) {
      const t = getShuffledTrivia(floor);
      arena.innerHTML = `<div class="rpg-arena-q">📅 ${t.q}</div><div class="rpg-choice-grid"></div>`;
      const grid = arena.querySelector(".rpg-choice-grid");
      t.opts.forEach((opt, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "rpg-choice-btn";
        b.textContent = opt;
        b.addEventListener("click", () => showResult(i === t.answerIdx));
        grid.appendChild(b);
      });
    } else if (mode === 1) {
      const a = 4 + Math.floor(seededRand(floor * 3) * (8 + floor / 3));
      const b = 3 + Math.floor(seededRand(floor * 7) * 9);
      const c = Math.floor(seededRand(floor * 11) * 15);
      const ans = a * b + c;
      const choices = [ans, ans + 2, ans - 3, ans + b].sort((x, y) => x - y);
      arena.innerHTML = `<div class="rpg-arena-q">🧮 ${a} × ${b} + ${c} = ?</div><div class="rpg-choice-grid"></div>`;
      const grid = arena.querySelector(".rpg-choice-grid");
      choices.forEach(val => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rpg-choice-btn";
        btn.textContent = String(val);
        btn.addEventListener("click", () => showResult(val === ans));
        grid.appendChild(btn);
      });
    } else if (mode === 2) {
      const base = 17 + floor * 2 + (floor % 2 === 0 ? 0 : 1);
      const num = base % 2 === 0 ? base + 1 : base;
      const prime = isPrime(num);
      arena.innerHTML = `
        <div class="rpg-arena-q">🔢 ${tr("rpg_tw_prime_q", { num })}</div>
        <div class="rpg-choice-grid">
          <button type="button" id="tw-p-yes" class="rpg-choice-btn">${tr("rpg_tw_yes_prime")}</button>
          <button type="button" id="tw-p-no" class="rpg-choice-btn">${tr("rpg_tw_no_prime")}</button>
        </div>
      `;
      arena.querySelector("#tw-p-yes").addEventListener("click", () => showResult(prime));
      arena.querySelector("#tw-p-no").addEventListener("click", () => showResult(!prime));
    } else if (mode === 3) {
      const targetSec = 3 + (floor % 3); // 3, 4 oder 5 Sek.
      const tol = Math.max(260, 620 - floor * 3) + tolBonus;
      let startMs = 0;
      arena.innerHTML = `
        <div class="rpg-arena-q">⏱ ${tr("rpg_tw_sense_q", { sec: targetSec, tol })}</div>
        <button type="button" id="tw-sense-btn" class="capsule-btn">${tr("rpg_tw_start_sense", { sec: targetSec })}</button>
      `;
      const btn = arena.querySelector("#tw-sense-btn");
      btn.addEventListener("click", () => {
        if (!startMs) {
          startMs = Date.now();
          btn.textContent = tr("rpg_tw_stop_sense");
        } else {
          const gotMs = Date.now() - startMs;
          const diff = Math.abs(gotMs - targetSec * 1000);
          showResult(diff <= tol, tr("rpg_tw_sense_res", { got: (gotMs / 1000).toFixed(2), diff }));
        }
      });
    } else {
      const limit = Math.max(300, 560 - floor * 2) + Math.floor(tolBonus / 2);
      let state = "idle", goAt = 0;
      arena.innerHTML = `
        <div class="rpg-arena-q">⚡ ${tr("rpg_tw_reflex_q", { limit })}</div>
        <div class="rpg-reflex-pad" id="tw-rf-pad">${tr("rpg_tw_reflex_arm")}</div>
      `;
      const pad = arena.querySelector("#tw-rf-pad");
      pad.addEventListener("click", () => {
        if (state === "idle") {
          state = "wait";
          pad.className = "rpg-reflex-pad wait";
          pad.textContent = tr("rpg_tw_reflex_wait");
          towerTimer = setTimeout(() => {
            state = "go";
            goAt = Date.now();
            pad.className = "rpg-reflex-pad go";
            pad.textContent = tr("rpg_tw_reflex_go");
          }, 1100 + Math.floor(Math.random() * 1900));
        } else if (state === "wait") {
          clearTowerTimer();
          showResult(false, tr("rpg_tw_reflex_early"));
        } else if (state === "go") {
          const ms = Date.now() - goAt;
          showResult(ms <= limit, tr("rpg_tw_reflex_res", { ms, limit }));
        }
      });
    }
  }

  // ====================
  // 6. ZEIT-BOSSKÄMPFE (4 WÄCHTER, 60-SEKUNDEN-DUELLE)
  // ====================
  const BOSSES = [
    { id: "devourer", icon: "⏳", hp: 80,  nameKey: "rpg_bs_1_n", descKey: "rpg_bs_1_d", xp: 90,  ess: 30, st: 10 },
    { id: "hydra",    icon: "🐍", hp: 125, nameKey: "rpg_bs_2_n", descKey: "rpg_bs_2_d", xp: 140, ess: 45, st: 15 },
    { id: "golem",    icon: "🗿", hp: 170, nameKey: "rpg_bs_3_n", descKey: "rpg_bs_3_d", xp: 200, ess: 65, st: 22 },
    { id: "archon",   icon: "🌌", hp: 220, nameKey: "rpg_bs_4_n", descKey: "rpg_bs_4_d", xp: 300, ess: 95, st: 35 }
  ];

  let bossInterval = null;
  let activeBoss = null;
  function stopBossTimers() {
    if (bossInterval) { clearInterval(bossInterval); bossInterval = null; }
  }

  function renderBosses(host) {
    stopBossTimers();
    const r = NC.rpg.ensureData();

    if (activeBoss) {
      const b = activeBoss;
      const dmgMult = (r.skills && r.skills.rad_3) ? 1.5 : ((r.skills && r.skills.rad_1) ? 1.25 : 1);
      let timeLeft = 60 + ((r.skills && r.skills.rad_3) ? 10 : 0);
      let curHp = b.hp;

      host.innerHTML = `
        <div class="sub-head">
          <div class="sub-title">${b.icon} ${tr(b.nameKey)}</div>
          <button type="button" id="bs-retreat" class="slot-mini-btn danger">${tr("rpg_bs_cancel")}</button>
        </div>
        <div class="rpg-arena-box">
          <div style="display:flex;justify-content:space-between;font-weight:900;font-size:15px">
            <span id="bs-hp-lbl" style="color:#ff9aa2">HP: ${curHp} / ${b.hp}</span>
            <span id="bs-time-lbl" style="color:var(--cyan)">⏱ ${timeLeft} s</span>
          </div>
          <div class="rpg-boss-hp-wrap"><div class="rpg-boss-hp-fill" id="bs-hp-bar" style="width:100%"></div></div>
          <div class="rpg-boss-field" id="bs-field"></div>
        </div>
      `;

      const field = host.querySelector("#bs-field");
      const hpLbl = host.querySelector("#bs-hp-lbl");
      const hpBar = host.querySelector("#bs-hp-bar");
      const timeLbl = host.querySelector("#bs-time-lbl");

      host.querySelector("#bs-retreat").addEventListener("click", () => {
        stopBossTimers();
        activeBoss = null;
        NC.rpgHub.renderHub();
      });

      const spawnOrb = () => {
        field.textContent = "";
        const isCrit = Math.random() < 0.28;
        const orb = document.createElement("button");
        orb.type = "button";
        orb.className = "rpg-boss-orb" + (isCrit ? " crit" : "");
        orb.textContent = isCrit ? tr("rpg_bs_crit") : tr("rpg_bs_hit");
        orb.style.left = (8 + Math.floor(Math.random() * 68)) + "%";
        orb.style.top = (12 + Math.floor(Math.random() * 62)) + "%";
        orb.addEventListener("click", () => {
          const dmg = Math.round((isCrit ? 16 : 8) * dmgMult);
          curHp = Math.max(0, curHp - dmg);
          hpLbl.textContent = `HP: ${curHp} / ${b.hp}`;
          hpBar.style.width = (curHp / b.hp * 100).toFixed(1) + "%";
          if (curHp <= 0) {
            stopBossTimers();
            const todayKey = NC.formatters ? NC.formatters.getLocalDateKey() : new Date().toISOString().slice(0, 10);
            if (!r.bossDailyClaim || typeof r.bossDailyClaim !== "object") r.bossDailyClaim = {};
            const firstKill = !r.bossDefeated[b.id];
            const dailyAvail = !firstKill && r.bossDailyClaim[b.id] !== todayKey;

            r.bossDefeated[b.id] = r.bossDefeated[b.id] || Date.now();
            r.trophies["boss_" + b.id] = r.trophies["boss_" + b.id] || Date.now();

            let gainXp = 10, gainEss = 0, gainSt = 0, toastTitle = "";
            if (firstKill) {
              gainXp = b.xp; gainEss = b.ess; gainSt = b.st;
              r.bossDailyClaim[b.id] = todayKey;
              NC.rpg.addRewards({ xp: gainXp, essence: gainEss, stars: gainSt, seasonXp: 60, boosters: 1 });
              toastTitle = tr("rpg_bs_win", { name: tr(b.nameKey), xp: gainXp, ess: gainEss, st: gainSt });
            } else if (dailyAvail) {
              gainXp = Math.round(b.xp * 0.4); gainEss = Math.round(b.ess * 0.4); gainSt = 3;
              r.bossDailyClaim[b.id] = todayKey;
              NC.rpg.addRewards({ xp: gainXp, essence: gainEss, stars: gainSt, seasonXp: 40, boosters: 0 });
              toastTitle = tr("rpg_bs_rematch_win", { name: tr(b.nameKey), xp: gainXp, ess: gainEss, st: gainSt });
            } else {
              NC.rpg.addRewards({ xp: gainXp, silent: true });
              toastTitle = tr("rpg_bs_train_win", { name: tr(b.nameKey), xp: gainXp });
            }

            activeBoss = null;
            if (NC.ui && NC.ui.showToast) {
              NC.ui.showToast({ icon: b.icon, kicker: tr("rpg_bs_defeated"), title: toastTitle, gold: firstKill || dailyAvail });
            }
            if (Object.keys(r.bossDefeated).length >= BOSSES.length && !r.triumphsShown.boss_4) {
              NC.rpg.addRewards({ xp: 350, stars: 50, boosters: 2, silent: true });
              NC.rpg.triggerTriumph("boss_4", {
                icon: "⚡",
                titleKey: "triumph_boss_4_t",
                descKey: "triumph_boss_4_d",
                rewardKey: "triumph_boss_4_r"
              });
            }
            NC.rpgHub.renderHub();
          } else {
            spawnOrb();
          }
        });
        field.appendChild(orb);
      };

      spawnOrb();
      bossInterval = setInterval(() => {
        timeLeft--;
        timeLbl.textContent = `⏱ ${timeLeft} s`;
        if (timeLeft <= 0) {
          stopBossTimers();
          activeBoss = null;
          if (NC.ui && NC.ui.showToast) {
            NC.ui.showToast({ icon: "⏱", kicker: tr(b.nameKey), title: tr("rpg_bs_lose", { hp: curHp }) });
          }
          NC.rpgHub.renderHub();
        }
      }, 1000);
      return;
    }

    host.innerHTML = `
      <div class="sub-head"><div class="sub-title">${tr("rpg_bs_title")}</div><span class="radar-badge">${Object.keys(r.bossDefeated).length} / 4</span></div>
      <p class="mod-card-desc" style="margin-bottom:12px">${tr("rpg_bs_desc")}</p>
      <div class="rpg-boss-grid" id="bs-grid"></div>
    `;
    const grid = host.querySelector("#bs-grid");
    const todayKey = NC.formatters ? NC.formatters.getLocalDateKey() : new Date().toISOString().slice(0, 10);
    const dailyMap = (r.bossDailyClaim && typeof r.bossDailyClaim === "object") ? r.bossDailyClaim : {};
    for (const b of BOSSES) {
      const done = Boolean(r.bossDefeated[b.id]);
      const claimedToday = done && dailyMap[b.id] === todayKey;
      const card = document.createElement("div");
      card.className = "rpg-boss-card" + (done ? " defeated" : "");
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
            <strong style="font-size:15px;color:${done ? "var(--gold)" : "var(--green)"}">${b.icon} ${tr(b.nameKey)}</strong>
            ${claimedToday ? `<span class="rpg-stamp-badge done">${tr("rpg_bs_today_done")}</span>` : (done ? `<span class="rpg-stamp-badge done">${tr("rpg_bs_defeated")}</span>` : `<span class="rpg-stamp-badge">${b.hp} HP</span>`)}
          </div>
          <div class="mod-card-desc">${tr(b.descKey)}</div>
        </div>
        <button type="button" class="capsule-btn ${done ? "secondary" : ""}">${claimedToday ? tr("rpg_bs_train_btn") : (done ? tr("rpg_bs_rematch") : tr("rpg_bs_fight"))}</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        activeBoss = b;
        NC.rpgHub.renderHub();
      });
      grid.appendChild(card);
    }
  }

  // ====================
  // 7. TÄGLICHE 3-DISZIPLINEN-PRÜFUNG (DAILY TRIAL)
  // ====================
  let dailyTimer = null;
  function clearDailyTimer() { if (dailyTimer) { clearTimeout(dailyTimer); dailyTimer = null; } }

  function scoreToMedal(pts) {
    if (pts >= 270) return { id: "platinum", labelKey: "rpg_dy_m_platinum" };
    if (pts >= 235) return { id: "gold",     labelKey: "rpg_dy_m_gold" };
    if (pts >= 180) return { id: "silver",   labelKey: "rpg_dy_m_silver" };
    if (pts >= 100) return { id: "bronze",   labelKey: "rpg_dy_m_bronze" };
    return { id: "none", labelKey: "rpg_dy_m_none" };
  }

  function renderDailyTrial(host) {
    clearDailyTimer();
    const r = NC.rpg.ensureData();
    const todayKey = NC.formatters.getLocalDateKey();
    const seed = Number(todayKey.replace(/-/g, "")) || 20261229;
    const todayRec = r.dailyMedals[todayKey];
    const tolBonus = r.skills && r.skills.rad_2 ? 150 : 0;

    // Medaillenspiegel
    const counts = { platinum: 0, gold: 0, silver: 0, bronze: 0 };
    Object.values(r.dailyMedals).forEach(m => { if (m && counts[m.medal] !== undefined) counts[m.medal]++; });

    host.innerHTML = `
      <div class="sub-head"><div class="sub-title">${tr("rpg_dy_title")} · ${todayKey}</div></div>
      <p class="mod-card-desc" style="margin-bottom:10px">${tr("rpg_dy_desc")}</p>
      <div class="rpg-medals-row">
        <span class="rpg-cur-pill cyan">💎 ${counts.platinum}</span>
        <span class="rpg-cur-pill gold">🥇 ${counts.gold}</span>
        <span class="rpg-cur-pill">🥈 ${counts.silver}</span>
        <span class="rpg-cur-pill">🥉 ${counts.bronze}</span>
      </div>
      <div class="rpg-arena-box" id="dy-arena"></div>
    `;

    const arena = host.querySelector("#dy-arena");

    const showIntro = () => {
      const bestText = todayRec
        ? tr("rpg_dy_today_best", { pts: todayRec.score, medal: tr(scoreToMedal(todayRec.score).labelKey) })
        : tr("rpg_dy_none");
      arena.innerHTML = `
        <div class="rpg-arena-q">${bestText}</div>
        <button type="button" id="dy-start" class="capsule-btn">${todayRec ? tr("rpg_dy_retry") : tr("rpg_dy_start")}</button>
      `;
      arena.querySelector("#dy-start").addEventListener("click", () => startRound1(0));
    };

    const startRound1 = (score) => {
      const targetSec = 3 + (seed % 3);
      let t0 = 0;
      arena.innerHTML = `
        <div class="mod-card-desc" style="color:var(--gold);margin-bottom:6px">${tr("rpg_dy_round", { r: 1, pts: score })}</div>
        <div class="rpg-arena-q">⏱ ${tr("rpg_tw_sense_q", { sec: targetSec, tol: 500 + tolBonus })}</div>
        <button type="button" id="dy-r1-btn" class="capsule-btn">${tr("rpg_tw_start_sense", { sec: targetSec })}</button>
      `;
      const btn = arena.querySelector("#dy-r1-btn");
      btn.addEventListener("click", () => {
        if (!t0) { t0 = Date.now(); btn.textContent = tr("rpg_tw_stop_sense"); }
        else {
          const diff = Math.max(0, Math.abs((Date.now() - t0) - targetSec * 1000) - tolBonus);
          const pts = Math.max(0, Math.round(100 - diff / 10));
          startRound2(score + pts);
        }
      });
    };

    const startRound2 = (score) => {
      let st = "idle", goAt = 0;
      arena.innerHTML = `
        <div class="mod-card-desc" style="color:var(--gold);margin-bottom:6px">${tr("rpg_dy_round", { r: 2, pts: score })}</div>
        <div class="rpg-arena-q">⚡ ${tr("rpg_tw_reflex_q", { limit: 350 })}</div>
        <div class="rpg-reflex-pad" id="dy-r2-pad">${tr("rpg_tw_reflex_arm")}</div>
      `;
      const pad = arena.querySelector("#dy-r2-pad");
      pad.addEventListener("click", () => {
        if (st === "idle") {
          st = "wait";
          pad.className = "rpg-reflex-pad wait";
          pad.textContent = tr("rpg_tw_reflex_wait");
          dailyTimer = setTimeout(() => {
            st = "go"; goAt = Date.now();
            pad.className = "rpg-reflex-pad go";
            pad.textContent = tr("rpg_tw_reflex_go");
          }, 1000 + Math.floor(Math.random() * 1800));
        } else if (st === "wait") {
          clearDailyTimer();
          startRound3(score);
        } else if (st === "go") {
          const ms = Date.now() - goAt;
          const pts = Math.max(0, Math.min(100, Math.round(130 - ms / 4)));
          startRound3(score + pts);
        }
      });
    };

    const startRound3 = (score) => {
      const q = getShuffledTrivia(seed % TRIVIA_BANK.length);
      arena.innerHTML = `
        <div class="mod-card-desc" style="color:var(--gold);margin-bottom:6px">${tr("rpg_dy_round", { r: 3, pts: score })}</div>
        <div class="rpg-arena-q">📅 ${q.q}</div>
        <div class="rpg-choice-grid"></div>
      `;
      const grid = arena.querySelector(".rpg-choice-grid");
      q.opts.forEach((opt, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "rpg-choice-btn";
        b.textContent = opt;
        b.addEventListener("click", () => finishDaily(score + (i === q.answerIdx ? 100 : 0)));
        grid.appendChild(b);
      });
    };

    const finishDaily = (totalScore) => {
      const med = scoreToMedal(totalScore);
      const prevBest = todayRec ? todayRec.score : -1;
      const isFirstToday = !todayRec;
      if (totalScore > prevBest) {
        r.dailyMedals[todayKey] = { score: totalScore, medal: med.id };
      }
      if (isFirstToday && med.id !== "none") {
        const mult = med.id === "platinum" ? 4 : med.id === "gold" ? 3 : med.id === "silver" ? 2 : 1;
        NC.rpg.addRewards({ xp: 30 * mult, essence: 12 * mult, stars: 3 * mult, seasonXp: 40, boosters: med.id === "platinum" ? 1 : 0 });
      } else {
        NC.storage.save();
      }
      arena.innerHTML = `
        <div class="rpg-arena-q" style="color:var(--green)">${tr("rpg_dy_finish", { pts: totalScore, medal: tr(med.labelKey) })}</div>
        <button type="button" id="dy-again" class="capsule-btn">${tr("rpg_dy_retry")}</button>
      `;
      arena.querySelector("#dy-again").addEventListener("click", () => NC.rpgHub.renderHub());
    };

    showIntro();
  }

  // ====================
  // 8. CHRONOS-FÄHIGKEITENBAUM (3 ZWEIGE × 3 TALENTE)
  // ====================
  const SKILL_BRANCHES = [
    {
      titleKey: "rpg_sk_b1",
      nodes: [
        { id: "rad_1", cost: 25,  req: null },
        { id: "rad_2", cost: 60,  req: "rad_1" },
        { id: "rad_3", cost: 120, req: "rad_2" }
      ]
    },
    {
      titleKey: "rpg_sk_b2",
      nodes: [
        { id: "exp_xp",    cost: 25,  req: null },
        { id: "exp_ess",   cost: 60,  req: "exp_xp" },
        { id: "exp_boost", cost: 120, req: "exp_ess" }
      ]
    },
    {
      titleKey: "rpg_sk_b3",
      nodes: [
        { id: "cos_pet",  cost: 25,  req: null },
        { id: "cos_sea",  cost: 60,  req: "cos_pet" },
        { id: "cos_aura", cost: 120, req: "cos_sea" }
      ]
    }
  ];

  function unlockSkill(node) {
    const r = NC.rpg.ensureData();
    if (r.skills[node.id]) return false;
    if (node.req && !r.skills[node.req]) return false;
    if (r.essence < node.cost) return false;
    r.essence -= node.cost;
    r.skills[node.id] = Date.now();
    if (node.id === "exp_boost") {
      NC.rpg.addRewards({ boosters: 2, stars: 10, silent: true });
    }
    if (node.id === "cos_aura") {
      r.trophies["skill_master_aura"] = Date.now();
    }
    if (Object.keys(r.skills).length >= 9) {
      r.trophies.skills_all_9 = Date.now();
      NC.rpg.addRewards({ xp: 300, stars: 30, silent: true });
      NC.rpg.triggerTriumph("skills_9", {
        icon: "🌳",
        titleKey: "triumph_skills_9_t",
        descKey: "triumph_skills_9_d",
        rewardKey: "triumph_skills_9_r"
      });
    }
    NC.storage.save();
    return true;
  }

  function renderSkills(host) {
    const r = NC.rpg.ensureData();
    host.innerHTML = `
      <div class="sub-head"><div class="sub-title">${tr("rpg_sk_title")}</div><span class="radar-badge">${Object.keys(r.skills).length} / 9 · ⚡ ${r.essence}</span></div>
      <p class="mod-card-desc" style="margin-bottom:12px">${tr("rpg_sk_desc")}</p>
      <div class="rpg-skill-branches" id="sk-grid"></div>
    `;
    const grid = host.querySelector("#sk-grid");
    for (const br of SKILL_BRANCHES) {
      const col = document.createElement("div");
      col.className = "rpg-skill-col";
      col.innerHTML = `<div class="rpg-skill-col-title">${tr(br.titleKey)}</div>`;
      for (const node of br.nodes) {
        const owned = Boolean(r.skills[node.id]);
        const prereqOk = !node.req || Boolean(r.skills[node.req]);
        const canBuy = !owned && prereqOk && r.essence >= node.cost;
        const box = document.createElement("div");
        box.className = "rpg-skill-node" + (owned ? " owned" : "");
        box.innerHTML = `
          <div class="rpg-skill-name">${tr("rpg_sk_" + node.id + "_n")}</div>
          <div class="rpg-skill-desc">${tr("rpg_sk_" + node.id + "_d")}</div>
        `;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "slot-mini-btn" + (canBuy ? " gold" : "");
        btn.disabled = owned || !prereqOk;
        btn.textContent = owned ? tr("rpg_sk_owned") : (!prereqOk ? tr("rpg_sk_need_prev") : tr("rpg_sk_buy", { cost: node.cost }));
        if (!owned && prereqOk) {
          btn.addEventListener("click", () => {
            if (unlockSkill(node)) {
              NC.rpgHub.renderHub();
            } else if (NC.ui && NC.ui.showToast) {
              NC.ui.showToast({ icon: "⚡", kicker: tr("rpg_essence_lbl"), title: tr("rpg_sk_no_ess") });
            }
          });
        }
        box.appendChild(btn);
        col.appendChild(box);
      }
      grid.appendChild(col);
    }
  }

  // Alle 4 Paket-B-Reiter direkt im zentralen Game-Hub registrieren!
  NC.rpg.registerTab({ id: "tower",  labelKey: "rpg_tab_tower",  render: renderTower });
  NC.rpg.registerTab({ id: "boss",   labelKey: "rpg_tab_boss",   render: renderBosses });
  NC.rpg.registerTab({ id: "daily",  labelKey: "rpg_tab_daily",  render: renderDailyTrial });
  NC.rpg.registerTab({ id: "skills", labelKey: "rpg_tab_skills", render: renderSkills });

  NC.rpgArena = { BOSSES, SKILL_BRANCHES, unlockSkill, scoreToMedal, stopBossTimers };
})(window.NeonChronos = window.NeonChronos || {});
