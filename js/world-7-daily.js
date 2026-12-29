/* ==========================================================================
   NEON CHRONOS – Welt 7 (Paket 8): Alltag, Produktivität & Zeit-Helfer (#61–#70)
   100 % lokal, DE/EN, 0 Audiodateien, localStorage-gespeichert.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function fmtHM(d) {
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }

  // ====================
  // REGISTRIERUNG WELT 7 (#61–#70)
  // ====================
  NC.ext.registerWorld([
    // #61 SCHLAFZYKLEN-RECHNER (90-MIN.-REM)
    {
      id: "sleep_cycles",
      icon: "🌙",
      cat: "tools",
      world: 7,
      name: { de: "Schlafzyklen-Rechner", en: "Sleep Cycle Calculator" },
      desc: {
        de: "Berechnet optimale Aufwach- & Einschlafzeiten in 90-Minuten-Schlafzyklen ab jetzt.",
        en: "Calculates optimal wake-up & bedtime windows in 90-minute REM sleep cycles."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "90-MINUTE SLEEP CYCLE PLANNER" : "SCHLAFZYKLEN-RECHNER (90-MIN.-ZYKLEN + 14 MIN. EINSCHLAFZEIT)"}</div></div>
          <div class="yc-progress-box" style="margin-bottom:10px">
            <div class="yc-kicker" style="margin-bottom:8px">${isEn ? "IF YOU GO TO BED RIGHT NOW → BEST WAKE-UP TIMES:" : "WENN DU JETZT SCHLAFEN GEHST → OPTIMALE AUFWACHZEITEN:"}</div>
            <div class="stats-grid" id="slp-now"></div>
          </div>
          <div class="oracle-box">
            <div class="oracle-label">${isEn ? "WANT TO WAKE UP AT → BEST BEDTIMES:" : "WUNSCH-WECKZEIT → OPTIMALE EINSCHLAFZEITEN:"}</div>
            <div class="oracle-row">
              <input type="time" id="slp-wake" class="field-input" value="06:30" style="max-width:150px">
              <div id="slp-back" class="seals-row"></div>
            </div>
          </div>
        `;
        const calcBack = () => {
          const m = /^(\d{2}):(\d{2})$/.exec(root.querySelector("#slp-wake").value || "");
          if (!m) return;
          const base = new Date();
          base.setHours(Number(m[1]), Number(m[2]), 0, 0);
          const wrap = root.querySelector("#slp-back");
          wrap.textContent = "";
          [6, 5, 4].forEach(cyc => {
            const d = new Date(base.getTime() - (cyc * 90 + 14) * 60000);
            const sp = document.createElement("span");
            sp.className = "seal-badge";
            sp.textContent = `${fmtHM(d)} (${cyc}× · ${(cyc * 1.5).toFixed(1)}h)`;
            wrap.appendChild(sp);
          });
        };
        root.querySelector("#slp-wake").addEventListener("input", calcBack);
        calcBack();
      },
      update(root, ctx) {
        const host = root.querySelector("#slp-now");
        if (!host) return;
        const isEn = ctx.lang() === "en";
        const now = Date.now() + 14 * 60000;
        host.textContent = "";
        [4, 5, 6].forEach(cyc => {
          const d = new Date(now + cyc * 90 * 60000);
          const card = document.createElement("div");
          card.className = "stat-card";
          card.innerHTML = `<div class="stat-kicker">${cyc} ${isEn ? "CYCLES" : "ZYKLEN"} (${(cyc * 1.5).toFixed(1)}h)</div><div class="stat-value">${fmtHM(d)}</div>`;
          host.appendChild(card);
        });
      }
    },

    // #62 KÜCHEN- & TEE-MULTI-TIMER
    {
      id: "kitchen_timers",
      icon: "🫖",
      cat: "tools",
      world: 7,
      name: { de: "Küchen- & Tee-Timer", en: "Kitchen & Tea Timers" },
      desc: {
        de: "Mehrere parallele Kurzzeit-Wecker (Tee, Ei, Pasta, Pizza oder frei) mit Web-Audio-Signal.",
        en: "Multiple parallel short timers (Tea, Egg, Pasta, Pizza or custom) with audio chime."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._kt = [];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "PARALLEL KITCHEN & TEA TIMERS" : "KÜCHEN- & TEE-MULTI-TIMER"}</div></div>
          <div class="quick-chips" style="margin-bottom:10px">
            <button type="button" class="filter-chip kt-pre" data-n="${isEn ? "Green Tea" : "Grüner Tee"}" data-s="180">🫖 3m</button>
            <button type="button" class="filter-chip kt-pre" data-n="${isEn ? "Soft Egg" : "Weiches Ei"}" data-s="360">🥚 6m</button>
            <button type="button" class="filter-chip kt-pre" data-n="Pasta" data-s="600">🍝 10m</button>
            <button type="button" class="filter-chip kt-pre" data-n="Pizza" data-s="900">🍕 15m</button>
          </div>
          <form class="tracker-form" id="kt-form">
            <input type="text" id="kt-name" class="field-input" maxlength="30" placeholder="${isEn ? "Timer name …" : "Bezeichnung …"}">
            <input type="number" id="kt-min" class="field-input" min="1" max="180" value="5" placeholder="Min.">
            <button type="submit" class="capsule-btn">${isEn ? "START" : "STARTEN"}</button>
          </form>
          <div class="capsule-list" id="kt-list"></div>
        `;
        const addTimer = (name, sec) => {
          if (NC.audio) NC.audio.ensureAudioContext();
          root._kt.unshift({ id: "kt-" + Date.now() + Math.random(), name, rem: sec, total: sec, done: false });
          render();
        };
        const render = () => {
          const list = root.querySelector("#kt-list");
          if (!list) return;
          list.textContent = "";
          if (!root._kt.length) {
            list.innerHTML = `<div class="capsule-empty">${isEn ? "No active timers." : "Keine aktiven Kurzzeit-Wecker."}</div>`;
            return;
          }
          for (const t of root._kt) {
            const m = Math.floor(t.rem / 60), s = t.rem % 60;
            const row = document.createElement("div");
            row.className = "capsule-item" + (t.done ? " sealed" : "");
            row.innerHTML = `<div class="capsule-main"><div class="capsule-note">${t.done ? "🔔 " : "⏳ "}${t.name}</div><div class="tracker-live">${t.done ? (isEn ? "READY!" : "FERTIG!") : `${pad2(m)}:${pad2(s)}`}</div></div>`;
            const del = document.createElement("button");
            del.type = "button"; del.className = "capsule-del"; del.textContent = "×";
            del.addEventListener("click", () => { root._kt = root._kt.filter(x => x.id !== t.id); render(); });
            row.appendChild(del);
            list.appendChild(row);
          }
        };
        root._renderKt = render;
        root.querySelectorAll(".kt-pre").forEach(b => b.addEventListener("click", () => addTimer(b.dataset.n, Number(b.dataset.s))));
        root.querySelector("#kt-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const n = root.querySelector("#kt-name").value.trim() || "Timer";
          const m = Math.max(1, Number(root.querySelector("#kt-min").value) || 5);
          root.querySelector("#kt-name").value = "";
          addTimer(n, Math.round(m * 60));
        });
        render();
      },
      update(root, ctx, isLive) {
        if (!isLive || !root._kt || !root._kt.length) return;
        for (const t of root._kt) {
          if (t.done) continue;
          t.rem--;
          if (t.rem <= 0) {
            t.rem = 0; t.done = true;
            if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
            ctx.toast({ icon: "🔔", kicker: "TIMER", title: t.name, gold: true });
          }
        }
        root._renderKt();
      }
    },

    // #63 STUNDENLOHN- & MEETING-WERT-TICKER
    {
      id: "value_ticker",
      icon: "💶",
      cat: "tools",
      world: 7,
      name: { de: "Meeting- & Wert-Ticker", en: "Hourly & Meeting Ticker" },
      desc: {
        de: "Zeigt sekundengenau an, was eine Arbeitsstunde oder ein laufendes Meeting live wert ist.",
        en: "Shows second-by-second live cost or earned value of a session or team meeting."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root._vt = { running: false, sec: 0 };
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "HOURLY RATE & MEETING COST TICKER" : "STUNDENLOHN- & MEETING-KOSTEN-TICKER"}</div></div>
          <div class="drawer-row" style="margin-bottom:10px;justify-content:flex-start">
            <label class="custom-color-wrap">${isEn ? "Rate (€/h):" : "Stundensatz (€/h):"}
              <input type="number" id="vt-rate" class="field-input pomo-num" min="1" max="5000" value="45" style="width:82px">
            </label>
            <label class="custom-color-wrap">${isEn ? "People:" : "Personen:"}
              <input type="number" id="vt-ppl" class="field-input pomo-num" min="1" max="100" value="1" style="width:66px">
            </label>
          </div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-big" id="vt-val">0,00 €</div>
            <div class="mod-card-desc" id="vt-sec" style="margin-top:4px">00:00:00</div>
          </div>
          <div class="timer-controls" style="justify-content:flex-start">
            <button type="button" id="vt-toggle" class="capsule-btn">▶ START</button>
            <button type="button" id="vt-reset" class="capsule-btn secondary">↺ RESET</button>
          </div>
        `;
        const render = () => {
          const rate = Number(root.querySelector("#vt-rate").value) || 0;
          const ppl = Number(root.querySelector("#vt-ppl").value) || 1;
          const eur = (root._vt.sec / 3600) * rate * ppl;
          root.querySelector("#vt-val").textContent = eur.toLocaleString(ctx.loc(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
          const h = Math.floor(root._vt.sec / 3600), m = Math.floor((root._vt.sec % 3600) / 60), s = root._vt.sec % 60;
          root.querySelector("#vt-sec").textContent = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
        };
        root._renderVt = render;
        root.querySelector("#vt-rate").addEventListener("input", render);
        root.querySelector("#vt-ppl").addEventListener("input", render);
        root.querySelector("#vt-toggle").addEventListener("click", (e) => {
          root._vt.running = !root._vt.running;
          e.target.textContent = root._vt.running ? "⏸ PAUSE" : "▶ START";
        });
        root.querySelector("#vt-reset").addEventListener("click", () => {
          root._vt.running = false; root._vt.sec = 0;
          root.querySelector("#vt-toggle").textContent = "▶ START";
          render();
        });
        render();
      },
      update(root, ctx, isLive) {
        if (isLive && root._vt && root._vt.running) { root._vt.sec++; root._renderVt(); }
      }
    },

    // #64 GEWOHNHEITS-KETTEN (HABIT-TRACKER)
    {
      id: "habit_chains",
      icon: "✅",
      cat: "tools",
      world: 7,
      name: { de: "Gewohnheits-Ketten", en: "Habit Streak Chains" },
      desc: {
        de: "Tägliche Routinen (Wasser, Bewegung, Lesen) abhaken inkl. Streak-Zähler (gespeichert).",
        en: "Check off daily habits with persistent streak counters saved in localStorage."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({
          habits: [
            { id: "h1", name: isEn ? "Drink 2L water" : "2L Wasser trinken", days: {} },
            { id: "h2", name: isEn ? "15 min walk" : "15 Min. Bewegung", days: {} }
          ]
        });
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DAILY HABIT STREAK CHAINS" : "GEWOHNHEITS-KETTEN (HABIT-TRACKER)"}</div></div>
          <form class="capsule-form" id="hb-form">
            <input type="text" id="hb-in" class="capsule-input" maxlength="40" placeholder="${isEn ? "New daily habit …" : "Neue tägliche Routine …"}">
            <button type="submit" class="capsule-btn">${isEn ? "ADD" : "HINZUFÜGEN"}</button>
          </form>
          <div class="capsule-list" id="hb-list"></div>
        `;
        root.querySelector("#hb-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const name = root.querySelector("#hb-in").value.trim();
          if (!name) return;
          store.habits.unshift({ id: "hb-" + Date.now(), name, days: {} });
          if (store.habits.length > 15) store.habits.length = 15;
          root.querySelector("#hb-in").value = "";
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ habits: [] });
        const list = root.querySelector("#hb-list");
        if (!list) return;
        const today = NC.formatters.getLocalDateKey();
        list.textContent = "";
        for (const h of store.habits) {
          const doneToday = Boolean(h.days[today]);
          let streak = 0;
          const d = new Date(); d.setHours(12, 0, 0, 0);
          for (let i = 0; i < 365; i++) {
            const k = NC.formatters.getLocalDateKey(new Date(d.getTime() - i * 86400000));
            if (h.days[k]) streak++;
            else if (i > 0) break;
          }
          const item = document.createElement("div");
          item.className = "capsule-item" + (doneToday ? " sealed" : "");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "capsule-btn" + (doneToday ? " secondary" : "");
          btn.textContent = doneToday ? "✓" : (isEn ? "CHECK" : "ERLEDIGT");
          btn.addEventListener("click", () => {
            if (h.days[today]) delete h.days[today]; else h.days[today] = true;
            ctx.save();
            this.update(root, ctx);
          });
          const main = document.createElement("div");
          main.className = "capsule-main";
          main.innerHTML = `<div class="capsule-note">${h.name}</div><div class="capsule-sub">🔥 ${streak} ${isEn ? "day streak" : "Tage Serie"} · ${Object.keys(h.days).length} ${isEn ? "total" : "gesamt"}</div>`;
          const del = document.createElement("button");
          del.type = "button"; del.className = "capsule-del"; del.textContent = "×";
          del.addEventListener("click", () => { store.habits = store.habits.filter(x => x.id !== h.id); ctx.save(); this.update(root, ctx); });
          item.append(btn, main, del);
          list.appendChild(item);
        }
      }
    },

    // #65 LESEZEIT- & BUCH-RECHNER
    {
      id: "reading_calc",
      icon: "📖",
      cat: "tools",
      world: 7,
      name: { de: "Buch- & Lesezeit-Rechner", en: "Book & Reading Calc" },
      desc: {
        de: "Berechnet aus Seitenzahl & Lesetempo deine Rest-Lesezeit in Stunden, Minuten & Sekunden.",
        en: "Calculates remaining book reading time in hours, minutes & seconds from page speed."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "BOOK PROGRESS & READING TIME" : "BUCH-FORTSCHRITT & LESEZEIT-RECHNER"}</div></div>
          <div class="drawer-row" style="margin-bottom:10px;justify-content:flex-start">
            <label class="custom-color-wrap">${isEn ? "Total pages:" : "Seiten gesamt:"} <input type="number" id="rd-tot" class="field-input pomo-num" min="1" value="320"></label>
            <label class="custom-color-wrap">${isEn ? "Read:" : "Gelesen:"} <input type="number" id="rd-cur" class="field-input pomo-num" min="0" value="85"></label>
            <label class="custom-color-wrap">${isEn ? "Pages/h:" : "Seiten/Std.:"} <input type="number" id="rd-spd" class="field-input pomo-num" min="1" value="35"></label>
          </div>
          <div class="yc-progress-box">
            <div class="tb-head"><span class="tb-name" id="rd-pct">0 %</span><span class="tb-rem" id="rd-rem">–</span></div>
            <div class="progress-track"><div class="progress-fill" id="rd-bar"></div></div>
          </div>
        `;
        const calc = () => {
          const tot = Math.max(1, Number(root.querySelector("#rd-tot").value) || 1);
          const cur = Math.max(0, Math.min(tot, Number(root.querySelector("#rd-cur").value) || 0));
          const spd = Math.max(1, Number(root.querySelector("#rd-spd").value) || 30);
          const pct = (cur / tot) * 100;
          const remSec = BigInt(Math.round(((tot - cur) / spd) * 3600));
          root.querySelector("#rd-pct").textContent = `${cur} / ${tot} (${pct.toFixed(1)} %)`;
          root.querySelector("#rd-rem").textContent = `${isEn ? "Remaining" : "Restzeit"}: ${ctx.fmtDur(remSec)} (${ctx.fmtNum(remSec)} s)`;
          root.querySelector("#rd-bar").style.width = pct.toFixed(1) + "%";
        };
        ["#rd-tot","#rd-cur","#rd-spd"].forEach(id => root.querySelector(id).addEventListener("input", calc));
        calc();
      }
    },

    // #66 DOWNLOAD- & KOPIERZEIT-RECHNER
    {
      id: "download_calc",
      icon: "📥",
      cat: "tools",
      world: 7,
      name: { de: "Download-Zeit-Rechner", en: "Download Time Calc" },
      desc: {
        de: "Dateigröße (MB/GB/TB) + Bandbreite (Mbit/s) → exakte Übertragungsdauer auf die Sekunde.",
        en: "File size (MB/GB/TB) + bandwidth (Mbps) → exact transfer duration down to the second."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "DOWNLOAD & TRANSFER TIME CALCULATOR" : "DOWNLOAD- & KOPIERZEIT-RECHNER"}</div></div>
          <div class="drawer-row" style="margin-bottom:10px;justify-content:flex-start">
            <input type="number" id="dw-size" class="field-input" value="25" min="0.1" step="0.1" style="max-width:110px">
            <select id="dw-unit" class="field-input" style="max-width:90px"><option value="1">MB</option><option value="1024" selected>GB</option><option value="1048576">TB</option></select>
            <span class="custom-color-wrap">@</span>
            <input type="number" id="dw-mbps" class="field-input" value="100" min="0.1" step="1" style="max-width:110px">
            <span class="custom-color-wrap">Mbit/s</span>
          </div>
          <div class="yc-card highlight">
            <div class="yc-kicker">${isEn ? "ESTIMATED TRANSFER TIME" : "EXAKTE ÜBERTRAGUNGSDAUER"}</div>
            <div class="yc-big" id="dw-out" style="font-size:clamp(20px,3.5vw,32px)">–</div>
            <div class="mod-card-desc" id="dw-sub" style="margin-top:4px"></div>
          </div>
        `;
        const calc = () => {
          const mb = (Number(root.querySelector("#dw-size").value) || 0) * Number(root.querySelector("#dw-unit").value);
          const mbps = Math.max(0.01, Number(root.querySelector("#dw-mbps").value) || 1);
          const mbPerSec = mbps / 8;
          const sec = Math.max(1, Math.round(mb / mbPerSec));
          root.querySelector("#dw-out").textContent = ctx.fmtDur(BigInt(sec));
          root.querySelector("#dw-sub").textContent = `${ctx.fmtNum(sec)} s · ${mbPerSec.toFixed(2)} MB/s`;
        };
        ["#dw-size","#dw-unit","#dw-mbps"].forEach(id => root.querySelector(id).addEventListener("input", calc));
        calc();
      }
    },

    // #67 PROJEKT-STEMPELUHR
    {
      id: "project_clock",
      icon: "🗂",
      cat: "tools",
      world: 7,
      name: { de: "Projekt-Stempeluhr", en: "Project Time Tracker" },
      desc: {
        de: "Ein-/Ausstempeln für mehrere eigene Projekte inkl. Gesamtdauer & TXT-Bericht.",
        en: "Clock in & out across multiple custom projects with saved totals & TXT report."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ projects: [{ id: "p1", name: "Neon Chronos", sec: 0 }], activeId: null });
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "PROJECT TIME TRACKER" : "PROJEKT-STEMPELUHR"}</div>
            <button type="button" id="pr-exp" class="capsule-btn secondary">↓ TXT</button>
          </div>
          <form class="capsule-form" id="pr-form">
            <input type="text" id="pr-in" class="capsule-input" maxlength="40" placeholder="${isEn ? "New project name …" : "Neues Projekt …"}">
            <button type="submit" class="capsule-btn">${isEn ? "ADD" : "ANLEGEN"}</button>
          </form>
          <div class="capsule-list" id="pr-list"></div>
        `;
        root.querySelector("#pr-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const name = root.querySelector("#pr-in").value.trim();
          if (!name) return;
          store.projects.unshift({ id: "pr-" + Date.now(), name, sec: 0 });
          root.querySelector("#pr-in").value = "";
          ctx.save();
          this.update(root, ctx, false);
        });
        root.querySelector("#pr-exp").addEventListener("click", () => {
          const lines = ["NEON CHRONOS – PROJEKT-ZEITERFASSUNG", "-------------------------------------", ...store.projects.map(p => `${p.name}: ${ctx.fmtDur(BigInt(p.sec))} (${p.sec} s)`)];
          ctx.downloadFile("neon-chronos-projekte.txt", lines.join("\n"));
        });
      },
      update(root, ctx, isLive) {
        const store = ctx.getStore({ projects: [], activeId: null });
        if (isLive && store.activeId) {
          const cur = store.projects.find(p => p.id === store.activeId);
          if (cur) { cur.sec++; if (cur.sec % 10 === 0) ctx.save(); }
        }
        const list = root.querySelector("#pr-list");
        if (!list) return;
        list.textContent = "";
        for (const p of store.projects) {
          const run = store.activeId === p.id;
          const item = document.createElement("div");
          item.className = "capsule-item" + (run ? " sealed" : "");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "capsule-btn" + (run ? " secondary" : "");
          btn.textContent = run ? "■ STOP" : "▶ START";
          btn.addEventListener("click", () => {
            store.activeId = run ? null : p.id;
            ctx.save();
            this.update(root, ctx, false);
          });
          const main = document.createElement("div");
          main.className = "capsule-main";
          main.innerHTML = `<div class="capsule-note">${run ? "● " : ""}${p.name}</div><div class="tracker-live">${ctx.fmtDur(BigInt(p.sec))}</div>`;
          const del = document.createElement("button");
          del.type = "button"; del.className = "capsule-del"; del.textContent = "×";
          del.addEventListener("click", () => {
            if (store.activeId === p.id) store.activeId = null;
            store.projects = store.projects.filter(x => x.id !== p.id);
            ctx.save();
            this.update(root, ctx, false);
          });
          item.append(btn, main, del);
          list.appendChild(item);
        }
      }
    },

    // #68 SANFTER GESUNDHEITS-TAKT (TRINKEN / AUGEN / STRECKEN)
    {
      id: "health_pacer",
      icon: "💧",
      cat: "tools",
      world: 7,
      name: { de: "Gesundheits-Takt", en: "Wellness Reminders" },
      desc: {
        de: "Sanfte Toast-Erinnerungen fürs Wassertrinken, Aufstehen & 20-20-20-Augenpausen.",
        en: "Gentle toast reminders for hydration, standing breaks & 20-20-20 eye rest."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ water: false, eyes: false, stretch: false, elapsed: 0 });
        const rows = [
          { key: "eyes",    lbl: isEn ? "👁 20-20-20 Eye Break (every 20 min)" : "👁 20-20-20 Augenpause (alle 20 Min.)" },
          { key: "water",   lbl: isEn ? "💧 Hydration Reminder (every 45 min)" : "💧 Glas Wasser trinken (alle 45 Min.)" },
          { key: "stretch", lbl: isEn ? "🧘 Stand Up & Stretch (every 60 min)" : "🧘 Aufstehen & Strecken (alle 60 Min.)" }
        ];
        root.innerHTML = `<div class="sub-head"><div class="sub-title">${isEn ? "GENTLE WELLNESS & BREAK REMINDERS" : "SANFTER GESUNDHEITS- & PAUSEN-TAKT"}</div></div><div class="tb-list" id="hp-list"></div>`;
        const list = root.querySelector("#hp-list");
        for (const r of rows) {
          const row = document.createElement("label");
          row.className = "ext-toggle-row";
          row.innerHTML = `<span>${r.lbl}</span>`;
          const cb = document.createElement("input");
          cb.type = "checkbox"; cb.checked = Boolean(store[r.key]); cb.style.accentColor = "var(--green)";
          cb.addEventListener("change", () => { store[r.key] = cb.checked; ctx.save(); });
          row.appendChild(cb);
          list.appendChild(row);
        }
      },
      backgroundTick(ctx) {
        const store = ctx.getStore({ water: false, eyes: false, stretch: false, elapsed: 0 });
        if (!store.water && !store.eyes && !store.stretch) return;
        store.elapsed = (store.elapsed || 0) + 1;
        const isEn = ctx.lang() === "en";
        if (store.eyes && store.elapsed % 1200 === 0) {
          ctx.toast({ icon: "👁", kicker: "20-20-20", title: isEn ? "Look 20 ft away for 20s!" : "Schau 20 Sek. entspannt in die Ferne!" });
        }
        if (store.water && store.elapsed % 2700 === 0) {
          ctx.toast({ icon: "💧", kicker: "HYDRATION", title: isEn ? "Time for a glass of water!" : "Zeit für ein Glas Wasser!" });
        }
        if (store.stretch && store.elapsed % 3600 === 0) {
          ctx.toast({ icon: "🧘", kicker: "BREAK", title: isEn ? "Stand up & stretch for 1 minute!" : "Kurz aufstehen & strecken!" });
        }
      }
    },

    // #69 REISE- & JETLAG-PLANER
    {
      id: "jetlag_planner",
      icon: "✈",
      cat: "tools",
      world: 7,
      name: { de: "Reise- & Jetlag-Planer", en: "Travel & Jetlag Planner" },
      desc: {
        de: "Berechnet Zeitverschiebung, Ziel-Ortszeit & einen 3-Tage-Schlaf-Anpassungsplan.",
        en: "Computes timezone shift, destination time & a practical 3-day sleep adjustment plan."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "TRAVEL & JETLAG ADJUSTMENT PLANNER" : "REISE- & JETLAG-ANPASSUNGSPLANER"}</div></div>
          <div class="drawer-row" style="margin-bottom:10px;justify-content:flex-start">
            <label class="custom-color-wrap">${isEn ? "Time shift (hours):" : "Zeitverschiebung (Std.):"}
              <input type="number" id="jl-diff" class="field-input pomo-num" min="-12" max="12" value="-6">
            </label>
            <label class="custom-color-wrap">${isEn ? "Usual bedtime:" : "Übliche Schlafenszeit:"}
              <input type="time" id="jl-bed" class="field-input" value="23:00" style="width:auto">
            </label>
          </div>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-kicker">${isEn ? "DESTINATION LOCAL TIME" : "AKTUELLE ZIEL-ORTSZEIT"}</div>
            <div class="yc-big" id="jl-now">–</div>
          </div>
          <div class="capsule-list" id="jl-plan"></div>
        `;
        const render = () => {
          const diff = Number(root.querySelector("#jl-diff").value) || 0;
          const dest = new Date(Date.now() + diff * 3600000);
          root.querySelector("#jl-now").textContent = `${fmtHM(dest)} (${diff >= 0 ? "+" : ""}${diff} h)`;
          const m = /^(\d{2}):(\d{2})$/.exec(root.querySelector("#jl-bed").value || "23:00");
          const baseMin = Number(m[1]) * 60 + Number(m[2]);
          const step = Math.sign(diff) * Math.min(90, Math.round((Math.abs(diff) * 60) / 3));
          const host = root.querySelector("#jl-plan");
          host.textContent = "";
          [1, 2, 3].forEach(day => {
            const shifted = ((baseMin - step * day) % 1440 + 1440) % 1440;
            const hh = Math.floor(shifted / 60), mm = shifted % 60;
            const row = document.createElement("div");
            row.className = "capsule-item";
            row.innerHTML = `<div class="capsule-main"><div class="capsule-note">${isEn ? `Day −${4 - day} before flight` : `Tag −${4 - day} vor Abflug`}</div><div class="capsule-sub">${isEn ? "Target bedtime" : "Ziel-Schlafenszeit"}: <strong>${pad2(hh)}:${pad2(mm)}</strong></div></div>`;
            host.appendChild(row);
          });
        };
        root.querySelector("#jl-diff").addEventListener("input", render);
        root.querySelector("#jl-bed").addEventListener("input", render);
        root._renderJl = render;
        render();
      },
      update(root) { if (root._renderJl) root._renderJl(); }
    },

    // #70 1.440-MINUTEN-TAGESBUDGET
    {
      id: "day_budget",
      icon: "◔",
      cat: "tools",
      world: 7,
      name: { de: "1.440-Min.-Tagesbudget", en: "1,440-Min Day Budget" },
      desc: {
        de: "Visualisiert deine 1.440 Minuten pro Tag (24 Std.) als aufteilbare farbige Lebensblöcke.",
        en: "Visualizes your 1,440 minutes per day (24h) as a customizable color-coded time budget."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ sleep: 8, work: 8, focus: 2, sport: 1 });
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "YOUR 1,440-MINUTE DAILY BUDGET (24 HOURS)" : "DEIN 1.440-MINUTEN-TAGESBUDGET (24 STUNDEN)"}</div></div>
          <div id="db-bar" style="display:flex;height:22px;border-radius:10px;overflow:hidden;border:1px solid var(--border);margin-bottom:12px"></div>
          <div class="mixer-grid" style="margin-bottom:10px">
            <label class="mixer-item"><span>${isEn ? "SLEEP" : "SCHLAF"} (<b id="db-v-sleep">8</b>h)</span><input type="range" id="db-sleep" min="4" max="12" step="0.5" value="${store.sleep}"></label>
            <label class="mixer-item"><span>${isEn ? "WORK" : "ARBEIT"} (<b id="db-v-work">8</b>h)</span><input type="range" id="db-work" min="0" max="14" step="0.5" value="${store.work}"></label>
            <label class="mixer-item"><span>${isEn ? "PROJECTS" : "PROJEKTE"} (<b id="db-v-focus">2</b>h)</span><input type="range" id="db-focus" min="0" max="8" step="0.5" value="${store.focus}"></label>
            <label class="mixer-item"><span>${isEn ? "SPORT" : "SPORT"} (<b id="db-v-sport">1</b>h)</span><input type="range" id="db-sport" min="0" max="5" step="0.5" value="${store.sport}"></label>
          </div>
          <div class="radar-bar" style="margin-top:0">
            <span id="db-free">–</span>
            <span id="db-free-sec">–</span>
          </div>
        `;
        const render = () => {
          ["sleep","work","focus","sport"].forEach(k => {
            store[k] = Number(root.querySelector("#db-" + k).value);
            root.querySelector("#db-v-" + k).textContent = String(store[k]);
          });
          const used = store.sleep + store.work + store.focus + store.sport;
          const free = Math.max(0, 24 - used);
          const bar = root.querySelector("#db-bar");
          const segs = [
            [store.sleep, "#5e60ce"], [store.work, "#f4a261"],
            [store.focus, "var(--cyan)"], [store.sport, "var(--gold)"], [free, "var(--green)"]
          ];
          bar.innerHTML = segs.map(([h, col]) => `<div style="width:${((h / Math.max(24, used)) * 100).toFixed(1)}%;background:${col}"></div>`).join("");
          root.querySelector("#db-free").textContent = `${isEn ? "Free time" : "Freie Zeit"}: ${free.toFixed(1)} h (${Math.round(free * 60)} Min.)`;
          root.querySelector("#db-free-sec").textContent = `${ctx.fmtNum(Math.round(free * 3600))} s`;
        };
        ["sleep","work","focus","sport"].forEach(k => {
          root.querySelector("#db-" + k).addEventListener("input", render);
          root.querySelector("#db-" + k).addEventListener("change", () => ctx.save());
        });
        render();
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
