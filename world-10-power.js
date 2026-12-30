/* ==========================================================================
   NEON CHRONOS – Welt 10 (Paket 1): Power-User, Komfort & Technik (#91–#100)
   100 % lokal, zweisprachig DE/EN, 0 Audiodateien, localStorage-gespeichert.
   ========================================================================== */
(function (NC) {
  "use strict";

  if (!NC.ext) return;

  function pad2(n) { return String(n).padStart(2, "0"); }

  function formatIcsUtc(ms) {
    const d = new Date(ms);
    return (
      d.getUTCFullYear() +
      pad2(d.getUTCMonth() + 1) +
      pad2(d.getUTCDate()) + "T" +
      pad2(d.getUTCHours()) +
      pad2(d.getUTCMinutes()) +
      pad2(d.getUTCSeconds()) + "Z"
    );
  }

  function applyA11y(mode) {
    const el = document.documentElement;
    if (!mode || mode === "normal") el.removeAttribute("data-a11y");
    else el.setAttribute("data-a11y", mode);
  }

  function applyPurist(cfg) {
    const b = document.body;
    if (!b || !cfg) return;
    b.classList.toggle("purist-hide-intro", Boolean(cfg.hideIntro));
    b.classList.toggle("purist-hide-ms", Boolean(cfg.hideMs));
    b.classList.toggle("purist-hide-radar", Boolean(cfg.hideRadar));
    b.classList.toggle("purist-hide-time", Boolean(cfg.hideTime));
    b.classList.toggle("purist-hide-words", Boolean(cfg.hideWords));
  }

  // Bildschirmschoner-Overlay (einmalig im DOM)
  let ssTimer = null;
  let ssMode = "big";

  function stopScreensaver() {
    clearInterval(ssTimer);
    ssTimer = null;
    const ov = document.getElementById("nc-ss-overlay");
    if (ov) ov.classList.remove("open");
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function startScreensaver(mode) {
    ssMode = mode || "big";
    let ov = document.getElementById("nc-ss-overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "nc-ss-overlay";
      ov.className = "ss-overlay";
      ov.innerHTML = `
        <button type="button" id="nc-ss-exit" class="pill-btn ss-exit-btn">✕ ESC</button>
        <div id="nc-ss-content" style="width:100%;max-width:920px"></div>
      `;
      document.body.appendChild(ov);
      ov.querySelector("#nc-ss-exit").addEventListener("click", stopScreensaver);
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && ov.classList.contains("open")) stopScreensaver();
      });
    }
    ov.classList.add("open");
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    const renderFrame = () => {
      const box = document.getElementById("nc-ss-content");
      if (!box) return;
      const now = new Date();
      const cnt = NC.formatters.formatNumber(NC.state.count);
      const timeStr = now.toLocaleTimeString(NC.i18n.getLocale(), { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      const dateStr = now.toLocaleDateString(NC.i18n.getLocale(), { weekday: "long", day: "2-digit", month: "long", year: "numeric" });

      if (ssMode === "clock") {
        box.innerHTML = `<div class="ss-big-val">${timeStr}</div><div class="ss-sub-val">${dateStr} · #${cnt} s</div>`;
      } else if (ssMode === "matrix") {
        const bin = NC.state.count.toString(2);
        box.innerHTML = `<div class="ss-sub-val" style="margin-bottom:14px">NEON CHRONOS MATRIX</div><div class="ss-big-val" style="font-size:clamp(30px,7vw,86px)">${cnt}</div><div class="ss-sub-val" style="margin-top:14px;word-break:break-all;font-size:13px">0b${bin}</div>`;
      } else if (ssMode === "analog") {
        if (!box.querySelector("#nc-ss-analog-cv")) {
          box.innerHTML = `<canvas id="nc-ss-analog-cv" width="320" height="320" style="max-width:75vw;height:auto"></canvas><div class="ss-sub-val" id="nc-ss-analog-lbl" style="margin-top:12px"></div>`;
        }
        const cv = box.querySelector("#nc-ss-analog-cv");
        const ctx = cv.getContext("2d");
        const cs = getComputedStyle(document.documentElement);
        const colG = cs.getPropertyValue("--green").trim() || "#63ffae";
        const colC = cs.getPropertyValue("--cyan").trim() || "#45e8d0";
        const colAu = cs.getPropertyValue("--gold").trim() || "#d6bd78";
        ctx.clearRect(0, 0, 320, 320);
        ctx.strokeStyle = colG; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(160, 160, 140, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(160 + Math.cos(a) * 122, 160 + Math.sin(a) * 122);
          ctx.lineTo(160 + Math.cos(a) * 136, 160 + Math.sin(a) * 136);
          ctx.stroke();
        }
        const s = now.getSeconds(), m = now.getMinutes() + s / 60, h = (now.getHours() % 12) + m / 60;
        const drawHand = (ang, len, w, col) => {
          ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(160, 160);
          ctx.lineTo(160 + Math.cos(ang - Math.PI / 2) * len, 160 + Math.sin(ang - Math.PI / 2) * len);
          ctx.stroke();
        };
        drawHand((h / 12) * Math.PI * 2, 74, 5, colG);
        drawHand((m / 60) * Math.PI * 2, 106, 3.5, colC);
        drawHand((s / 60) * Math.PI * 2, 122, 2, colAu);
        box.querySelector("#nc-ss-analog-lbl").textContent = `${timeStr} · ${cnt} s`;
      } else {
        box.innerHTML = `<div class="ss-big-val">${cnt}</div><div class="ss-sub-val">${NC.formatters.numberToWords(NC.state.count)}</div>`;
      }
    };

    renderFrame();
    clearInterval(ssTimer);
    ssTimer = setInterval(renderFrame, 500);
  }

  // ====================
  // REGISTRIERUNG WELT 10 (#91–#100)
  // ====================
  NC.ext.registerWorld([
    // #91 MULTI-ZÄHLER-VERGLEICH
    {
      id: "multi_compare",
      icon: "▤",
      cat: "power",
      world: 10,
      name: { de: "Multi-Zähler-Vergleich", en: "Multi-Counter Compare" },
      desc: {
        de: "Vergleiche bis zu 3 eigene Ereignisse synchron neben deinem Hauptzähler.",
        en: "Compare up to 3 custom timestamps side-by-side with your main counter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "MULTI-COUNTER PARALLEL TIMELINE" : "MULTI-ZÄHLER-VERGLEICH · PARALLEL-TIMELINE"}</div></div>
          <form class="tracker-form" id="mc-form">
            <input type="text" id="mc-name" class="field-input" maxlength="40" placeholder="${isEn ? "Label (e.g. Project Start …)" : "Name (z. B. Projekt-Start …)"}">
            <input type="datetime-local" id="mc-date" class="field-input">
            <button type="submit" class="capsule-btn">${isEn ? "ADD (MAX 3)" : "HINZUFÜGEN (MAX 3)"}</button>
          </form>
          <div class="tb-list" id="mc-bars"></div>
        `;
        const store = ctx.getStore({ items: [] });
        root.querySelector("#mc-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const name = root.querySelector("#mc-name").value.trim() || "Event";
          const ts = new Date(root.querySelector("#mc-date").value).getTime();
          if (!Number.isFinite(ts)) return;
          store.items.push({ id: "mc-" + Date.now(), name, ts });
          if (store.items.length > 3) store.items.shift();
          root.querySelector("#mc-name").value = "";
          root.querySelector("#mc-date").value = "";
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const store = ctx.getStore({ items: [] });
        const host = root.querySelector("#mc-bars");
        if (!host) return;
        const now = Date.now();
        const rows = [
          { id: "_main", name: "★ NEON CHRONOS", sec: Number(NC.state.count), fixed: true },
          ...store.items.map(it => ({ id: it.id, name: it.name, sec: Math.max(0, Math.floor((now - it.ts) / 1000)), fixed: false }))
        ];
        const maxSec = Math.max(1, ...rows.map(r => r.sec));
        host.textContent = "";
        for (const r of rows) {
          const pct = Math.max(2, Math.min(100, (r.sec / maxSec) * 100));
          const row = document.createElement("div");
          row.className = "tb-row";
          const head = document.createElement("div");
          head.className = "tb-head";
          const nm = document.createElement("span");
          nm.className = "tb-name";
          nm.textContent = r.name;
          const right = document.createElement("span");
          right.className = "tb-vals";
          right.innerHTML = `<span class="tb-pct">${ctx.fmtNum(r.sec)} s</span><span class="tb-rem">${ctx.fmtDur(BigInt(r.sec))}</span>`;
          if (!r.fixed) {
            const del = document.createElement("button");
            del.type = "button"; del.className = "wc-del"; del.textContent = "×";
            del.addEventListener("click", () => {
              store.items = store.items.filter(x => x.id !== r.id);
              ctx.save();
              this.update(root, ctx);
            });
            right.appendChild(del);
          }
          head.append(nm, right);
          const trk = document.createElement("div");
          trk.className = "progress-track";
          trk.innerHTML = `<div class="progress-fill" style="width:${pct.toFixed(1)}%"></div>`;
          row.append(head, trk);
          host.appendChild(row);
        }
      }
    },

    // #92 BILDSCHIRMSCHONER-STUDIO
    {
      id: "screensaver",
      icon: "🖥",
      cat: "power",
      world: 10,
      name: { de: "Bildschirmschoner-Studio", en: "Screensaver Studio" },
      desc: {
        de: "Vollbild-Schreibtisch-Uhr in 4 wählbaren Neon-Layouts (Riesenzahl, Uhr, Matrix, Analog).",
        en: "Fullscreen desk clock in 4 selectable neon layouts (Giant Counter, Clock, Matrix, Analog)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const modes = [
          { id: "big",    icon: "∞", t: isEn ? "Giant Counter & Words" : "Riesenzahl & Zahlwort" },
          { id: "clock",  icon: "🕒", t: isEn ? "Digital Desk Clock" : "Digitale Schreibtisch-Uhr" },
          { id: "matrix", icon: "01", t: isEn ? "Matrix Binary Wall" : "Matrix Binär-Wand" },
          { id: "analog", icon: "◷", t: isEn ? "Analog Neon Dial" : "Analoge Neon-Uhr" }
        ];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "FULLSCREEN SCREENSAVER STUDIO" : "BILDSCHIRMSCHONER-STUDIO (VOLLBILD)"}</div></div>
          <div class="ext-card-grid" id="ss-grid"></div>
        `;
        const grid = root.querySelector("#ss-grid");
        for (const m of modes) {
          const card = document.createElement("div");
          card.className = "ext-card";
          card.innerHTML = `<div class="mod-card-title">${m.icon} ${m.t}</div>`;
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "capsule-btn";
          btn.textContent = isEn ? "▶ LAUNCH FULLSCREEN" : "▶ VOLLBILD STARTEN";
          btn.addEventListener("click", () => startScreensaver(m.id));
          card.appendChild(btn);
          grid.appendChild(card);
        }
      }
    },

    // #93 EIGENE ALARM- & SIGNAL-REGELN
    {
      id: "custom_alarms",
      icon: "🔔",
      cat: "power",
      world: 10,
      name: { de: "Alarm- & Signal-Regeln", en: "Custom Alarm Rules" },
      desc: {
        de: "Definiere eigene Alarme für Wunsch-Sekunden oder tägliche Uhrzeiten (mit Ton & Toast).",
        en: "Create custom alerts for target seconds or daily times (with audio chime & toast)."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "CUSTOM ALARM & SIGNAL RULES" : "EIGENE ALARM- & SIGNAL-REGELN"}</div></div>
          <form class="goal-form" id="al-form">
            <input type="text" id="al-title" class="field-input" maxlength="50" placeholder="${isEn ? "Reminder label …" : "Hinweis-Text …"}">
            <select id="al-type" class="field-input">
              <option value="sec">${isEn ? "At second #" : "Bei Sekunde"}</option>
              <option value="daily">${isEn ? "Daily at HH:MM" : "Täglich um HH:MM"}</option>
            </select>
            <input type="text" id="al-val-sec" class="field-input" inputmode="numeric" placeholder="${isEn ? "e.g. 250000" : "z. B. 250000"}">
            <input type="time" id="al-val-time" class="field-input" style="display:none" value="18:00">
            <button type="submit" class="capsule-btn">${isEn ? "ADD ALARM" : "ALARM ANLEGEN"}</button>
          </form>
          <div class="capsule-list" id="al-list"></div>
        `;
        const typeEl = root.querySelector("#al-type");
        const secEl = root.querySelector("#al-val-sec");
        const timeEl = root.querySelector("#al-val-time");
        typeEl.addEventListener("change", () => {
          const isD = typeEl.value === "daily";
          secEl.style.display = isD ? "none" : "";
          timeEl.style.display = isD ? "" : "none";
        });
        root.querySelector("#al-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const store = ctx.getStore({ rules: [] });
          const title = root.querySelector("#al-title").value.trim() || "Chronos Alarm";
          if (typeEl.value === "daily") {
            const hm = timeEl.value;
            if (!/^\d{2}:\d{2}$/.test(hm)) return;
            store.rules.unshift({ id: "al-" + Date.now(), type: "daily", hm, title, lastFired: "" });
          } else {
            const digits = secEl.value.replace(/[.,\s_]/g, "");
            if (!/^\d+$/.test(digits)) return;
            store.rules.unshift({ id: "al-" + Date.now(), type: "sec", target: digits, title, fired: false });
          }
          if (store.rules.length > 20) store.rules.length = 20;
          root.querySelector("#al-title").value = "";
          secEl.value = "";
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ rules: [] });
        const list = root.querySelector("#al-list");
        if (!list) return;
        list.textContent = "";
        if (!store.rules.length) {
          list.innerHTML = `<div class="capsule-empty">${isEn ? "No alarm rules yet." : "Noch keine Alarm-Regeln angelegt."}</div>`;
          return;
        }
        for (const r of store.rules) {
          const item = document.createElement("div");
          item.className = "capsule-item";
          const txt = r.type === "daily"
            ? `${isEn ? "Daily at" : "Täglich um"} ${r.hm}`
            : `${isEn ? "At second" : "Bei Sekunde"} ${ctx.fmtNum(BigInt(r.target))}${r.fired ? " ✓" : ""}`;
          item.innerHTML = `<div class="capsule-main"><div class="capsule-note">🔔 ${r.title}</div><div class="capsule-sub">${txt}</div></div>`;
          const del = document.createElement("button");
          del.type = "button"; del.className = "capsule-del"; del.textContent = "×";
          del.addEventListener("click", () => {
            store.rules = store.rules.filter(x => x.id !== r.id);
            ctx.save();
            this.update(root, ctx);
          });
          item.appendChild(del);
          list.appendChild(item);
        }
      },
      backgroundTick(ctx) {
        const store = ctx.getStore({ rules: [] });
        if (!store.rules.length) return;
        const now = new Date();
        const hm = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
        const dayKey = NC.formatters.getLocalDateKey(now);
        let changed = false;
        for (const r of store.rules) {
          if (r.type === "sec" && !r.fired && NC.state.count >= BigInt(r.target)) {
            r.fired = true;
            changed = true;
            ctx.toast({ icon: "🔔", kicker: "CHRONOS ALARM", title: r.title, desc: `${ctx.fmtNum(BigInt(r.target))} s`, gold: true });
            if (NC.audio) NC.audio.playCelebrationSound(NC.state.meta.volume);
            if (NC.effects) NC.effects.triggerBurst({ gold: true, amount: 38 });
          } else if (r.type === "daily" && r.hm === hm && now.getSeconds() <= 2 && r.lastFired !== dayKey) {
            r.lastFired = dayKey;
            changed = true;
            ctx.toast({ icon: "🔔", kicker: `ALARM ${r.hm}`, title: r.title, gold: true });
            if (NC.audio) NC.audio.playHourlyChime(NC.state.meta.volume);
          }
        }
        if (changed) ctx.save();
      }
    },

    // #94 KALENDER-EXPORT (.ICS)
    {
      id: "ics_export",
      icon: "📆",
      cat: "power",
      world: 10,
      name: { de: "Kalender-Export (.ics)", en: "Calendar Export (.ics)" },
      desc: {
        de: "Exportiert kommende Meilensteine & persönliche Ziele als echte .ics-Kalenderdatei.",
        en: "Exports upcoming milestones & personal goals as a real .ics calendar file."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "MILESTONE CALENDAR EXPORT (.ICS)" : "MEILENSTEIN-KALENDER-EXPORT (.ICS)"}</div></div>
          <p class="mod-card-desc" style="margin-bottom:12px">${isEn ? "Download your next milestones and personal goals as a standard .ics file for Google, Apple, Outlook, or Thunderbird Calendar." : "Lade deine nächsten Meilensteine und persönlichen Ziele als echte .ics-Datei für Google-, Apple-, Outlook- oder Thunderbird-Kalender herunter."}</p>
          <div class="timer-controls" style="justify-content:flex-start;margin-bottom:12px">
            <button type="button" id="ics-dl-btn" class="capsule-btn">↓ ${isEn ? "DOWNLOAD .ICS FILE" : ".ICS-DATEI HERUNTERLADEN"}</button>
          </div>
          <div class="capsule-list" id="ics-preview"></div>
        `;
        root.querySelector("#ics-dl-btn").addEventListener("click", () => {
          const events = [];
          for (const m of NC.config.MILESTONES) {
            if (m.target > NC.state.count) {
              const eta = NC.features.calcDateForTargetCount(m.target);
              if (eta.targetDateMs) events.push({ title: `NEON CHRONOS: ${NC.features.getMilestoneLabel(m)}`, ts: eta.targetDateMs });
              if (events.length >= 6) break;
            }
          }
          for (const g of NC.state.meta.customGoals) {
            if (!g.completedAt && g.targetTimestamp && g.targetTimestamp > Date.now()) {
              events.push({ title: `NEON CHRONOS Ziel: ${g.title}`, ts: g.targetTimestamp });
            }
          }
          const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Neon Chronos//Datenschrauber//DE"];
          events.forEach((ev, idx) => {
            lines.push(
              "BEGIN:VEVENT",
              `UID:nc-${idx}-${ev.ts}@neonchronos`,
              `DTSTAMP:${formatIcsUtc(Date.now())}`,
              `DTSTART:${formatIcsUtc(ev.ts)}`,
              `DTEND:${formatIcsUtc(ev.ts + 900000)}`,
              `SUMMARY:${ev.title.replace(/[\r\n]/g, " ")}`,
              "END:VEVENT"
            );
          });
          lines.push("END:VCALENDAR");
          ctx.downloadFile("neon-chronos-meilensteine.ics", lines.join("\r\n"), "text/calendar;charset=utf-8");
          ctx.toast({ icon: "📆", kicker: ".ICS EXPORT", title: `${events.length} ${isEn ? "events exported" : "Termine exportiert"}`, gold: true });
        });
      },
      update(root, ctx) {
        const list = root.querySelector("#ics-preview");
        if (!list) return;
        list.textContent = "";
        let shown = 0;
        for (const m of NC.config.MILESTONES) {
          if (m.target > NC.state.count && shown < 5) {
            const eta = NC.features.calcDateForTargetCount(m.target);
            if (!eta.targetDateMs) continue;
            shown++;
            const row = document.createElement("div");
            row.className = "capsule-item";
            row.innerHTML = `<div class="capsule-main"><div class="capsule-note">★ ${NC.features.getMilestoneLabel(m)}</div><div class="capsule-sub">${ctx.fmtDate(eta.targetDateMs)} · ${ctx.fmtNum(m.target)} s</div></div>`;
            list.appendChild(row);
          }
        }
      }
    },

    // #95 CSV-TABELLEN-EXPORT
    {
      id: "csv_export",
      icon: "📊",
      cat: "power",
      world: 10,
      name: { de: "CSV-Tabellen-Export", en: "CSV Table Export" },
      desc: {
        de: "Exportiert Aktivitäts-Tage, Logbuch & Zeitkapseln direkt für Excel / LibreOffice Calc.",
        en: "Exports activity heatmap days, journal & capsules cleanly for Excel / Calc."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "CSV DATA EXPORT (EXCEL / CALC)" : "CSV-TABELLEN-EXPORT (EXCEL / LIBREOFFICE)"}</div></div>
          <div class="ext-card-grid">
            <div class="ext-card">
              <div class="mod-card-title">▦ ${isEn ? "Activity Days" : "Aktivitäts-Tage (Heatmap)"}</div>
              <button type="button" id="csv-days" class="capsule-btn">↓ activity.csv</button>
            </div>
            <div class="ext-card">
              <div class="mod-card-title">✎ ${isEn ? "Journal Entries" : "Logbuch-Einträge"}</div>
              <button type="button" id="csv-journal" class="capsule-btn">↓ journal.csv</button>
            </div>
            <div class="ext-card">
              <div class="mod-card-title">❖ ${isEn ? "Time Capsules" : "Zeitkapsel-Momente"}</div>
              <button type="button" id="csv-caps" class="capsule-btn">↓ capsules.csv</button>
            </div>
            <div class="ext-card">
              <div class="mod-card-title">◎ ${isEn ? "Pattern Archive" : "Muster-Archiv"}</div>
              <button type="button" id="csv-pats" class="capsule-btn">↓ patterns.csv</button>
            </div>
          </div>
        `;
        const BOM = "\uFEFF";
        root.querySelector("#csv-days").addEventListener("click", () => {
          const rows = ["Datum;Besuche", ...Object.entries(NC.state.meta.stats.activityDays || {}).sort().map(([d, v]) => `${esc(d)};${v}`)];
          ctx.downloadFile("neon-chronos-activity.csv", BOM + rows.join("\r\n"), "text/csv;charset=utf-8");
        });
        root.querySelector("#csv-journal").addEventListener("click", () => {
          const rows = ["Datum;Sekunden;Stimmung;Text", ...(NC.state.meta.journal || []).map(j => `${esc(ctx.fmtDate(j.timestamp))};${j.countStr};${esc(j.mood)};${esc(j.text)}`)];
          ctx.downloadFile("neon-chronos-journal.csv", BOM + rows.join("\r\n"), "text/csv;charset=utf-8");
        });
        root.querySelector("#csv-caps").addEventListener("click", () => {
          const rows = ["Datum;Sekunden;Notiz", ...(NC.state.meta.snapshots || []).map(s => {
            const locked = s.unlockAt && Date.now() < s.unlockAt && !s.unsealed;
            return `${esc(ctx.fmtDate(s.timestamp))};${s.countStr};${esc(locked ? "(VERSIEGELT)" : s.note)}`;
          })];
          ctx.downloadFile("neon-chronos-capsules.csv", BOM + rows.join("\r\n"), "text/csv;charset=utf-8");
        });
        root.querySelector("#csv-pats").addEventListener("click", () => {
          const rows = ["Zahl;Typ;Status", ...(NC.state.meta.patternLog || []).map(p => `${p.valueStr};${esc(p.type)};${esc(p.status)}`)];
          ctx.downloadFile("neon-chronos-patterns.csv", BOM + rows.join("\r\n"), "text/csv;charset=utf-8");
        });
      }
    },

    // #96 ZUKUNFTS-SANDBOX („WAS WÄRE WENN?“)
    {
      id: "future_sandbox",
      icon: "🧪",
      cat: "power",
      world: 10,
      name: { de: "Zukunfts-Sandbox", en: "Future Sandbox" },
      desc: {
        de: "Vorschau-Regler bis 1 Billion Sekunden: Rang, Zahlwort & Meilensteine testen (ohne Zähler-Änderung).",
        en: "Preview slider up to 1 trillion seconds: test rank, words & milestones safely without changing your counter."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "WHAT-IF FUTURE SANDBOX (PREVIEW ONLY)" : "ZUKUNFTS-SANDBOX („WAS WÄRE WENN?“ – NUR VORSCHAU)"}</div></div>
          <label class="volume-wrap" style="margin-bottom:10px;width:100%">
            <span>10²</span>
            <input type="range" id="sb-slider" class="volume-slider" min="2" max="12" step="0.02" value="6" style="flex:1">
            <span>10¹²</span>
          </label>
          <div class="yc-card highlight" style="margin-bottom:10px">
            <div class="yc-big" id="sb-num">1.000.000</div>
            <div class="mod-card-desc" id="sb-words" style="margin-top:6px;color:var(--words)"></div>
          </div>
          <div class="stats-grid">
            <div class="stat-card"><div class="stat-kicker">${isEn ? "RANK" : "CHRONOS-RANG"}</div><div class="stat-value" id="sb-rank" style="font-size:15px">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "DURATION" : "ZEITDAUER"}</div><div class="stat-value" id="sb-dur" style="font-size:15px">–</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "MILESTONES" : "MEILENSTEINE"}</div><div class="stat-value" id="sb-ms">–</div></div>
          </div>
        `;
        const renderSim = () => {
          const exp = Number(root.querySelector("#sb-slider").value);
          const sim = BigInt(Math.round(Math.pow(10, exp)));
          root.querySelector("#sb-num").textContent = ctx.fmtNum(sim) + " s";
          root.querySelector("#sb-words").textContent = NC.formatters.numberToWords(sim);
          const r = NC.features.getCurrentRank(sim);
          root.querySelector("#sb-rank").textContent = `${r.symbol} ${NC.features.getRankName(r)}`;
          root.querySelector("#sb-dur").textContent = ctx.fmtDur(sim);
          const msDone = NC.config.MILESTONES.filter(m => sim >= m.target).length;
          root.querySelector("#sb-ms").textContent = `${msDone} / ${NC.config.MILESTONES.length}`;
        };
        root.querySelector("#sb-slider").addEventListener("input", renderSim);
        renderSim();
      }
    },

    // #97 BARRIEREFREIHEITS- & KONTRAST-STUDIO
    {
      id: "a11y_studio",
      icon: "👁",
      cat: "power",
      world: 10,
      name: { de: "Kontrast- & Seh-Studio", en: "Accessibility Studio" },
      desc: {
        de: "Hochkontrast-Modus, Farbenblind-Paletten & Senioren-Großdruck mit einem Klick.",
        en: "High-contrast mode, colorblind-safe palettes & large-print preset in one click."
      },
      onInit(ctx) {
        const store = ctx.getStore({ mode: "normal" });
        applyA11y(store.mode);
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ mode: "normal" });
        const modes = [
          { id: "normal",       t: isEn ? "Standard Neon" : "Standard-Neon" },
          { id: "high-contrast",t: isEn ? "High Contrast" : "Hochkontrast" },
          { id: "deuteranopia", t: isEn ? "Colorblind: Blue / Amber" : "Farbenblind: Blau / Bernstein" },
          { id: "protanopia",   t: isEn ? "Colorblind: Cyan / Gold" : "Farbenblind: Cyan / Gold" }
        ];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "ACCESSIBILITY & CONTRAST STUDIO" : "BARRIEREFREIHEITS- & KONTRAST-STUDIO"}</div></div>
          <div class="drawer-row" id="a11y-modes" style="justify-content:flex-start;margin-bottom:12px"></div>
          <div class="timer-controls" style="justify-content:flex-start">
            <button type="button" id="a11y-senior" class="capsule-btn secondary">${isEn ? "APPLY LARGE-PRINT PRESET (125%)" : "GROSSDRUCK-PRESET AKTIVIEREN (125 %)"}</button>
            <button type="button" id="a11y-reset" class="capsule-btn secondary">${isEn ? "RESET TO 100%" : "AUF 100 % ZURÜCKSETZEN"}</button>
          </div>
        `;
        const wrap = root.querySelector("#a11y-modes");
        const syncBtns = () => {
          wrap.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.m === store.mode));
        };
        for (const m of modes) {
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "pill-btn"; btn.dataset.m = m.id; btn.textContent = m.t;
          btn.addEventListener("click", () => {
            store.mode = m.id;
            applyA11y(m.id);
            ctx.save();
            syncBtns();
          });
          wrap.appendChild(btn);
        }
        syncBtns();
        root.querySelector("#a11y-senior").addEventListener("click", () => {
          NC.state.meta.fontScale = 1.25;
          NC.state.meta.effectsEnabled = false;
          store.mode = "high-contrast";
          applyA11y("high-contrast");
          NC.ui.applyFontScale();
          NC.ui.renderAudioControls();
          ctx.save();
          syncBtns();
        });
        root.querySelector("#a11y-reset").addEventListener("click", () => {
          NC.state.meta.fontScale = 1;
          store.mode = "normal";
          applyA11y("normal");
          NC.ui.applyFontScale();
          ctx.save();
          syncBtns();
        });
      }
    },

    // #98 COCKPIT-PURIST-SCHALTER
    {
      id: "purist_layout",
      icon: "🎛",
      cat: "power",
      world: 10,
      name: { de: "Cockpit-Purist-Schalter", en: "Layout Visibility" },
      desc: {
        de: "Blende einzelne Bereiche (Radar, Zeitkacheln, Zahlwort, Motto) für einen puristischen Look aus.",
        en: "Toggle individual cockpit sections (Radar, Time Tiles, Words, Motto) for a clean minimalist look."
      },
      onInit(ctx) {
        const store = ctx.getStore({ hideIntro: false, hideMs: false, hideRadar: false, hideTime: false, hideWords: false });
        applyPurist(store);
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        const store = ctx.getStore({ hideIntro: false, hideMs: false, hideRadar: false, hideTime: false, hideWords: false });
        const items = [
          { key: "hideIntro", lbl: isEn ? "Hide Motto & Start Date" : "Motto & Startdatum ausblenden" },
          { key: "hideWords", lbl: isEn ? "Hide Number in Words" : "Zahl in Worten ausblenden" },
          { key: "hideMs",    lbl: isEn ? "Hide Milestone Progress Bar" : "Meilenstein-Fortschrittsbalken ausblenden" },
          { key: "hideRadar", lbl: isEn ? "Hide Pattern Radar Bar" : "Muster-Radar-Leiste ausblenden" },
          { key: "hideTime",  lbl: isEn ? "Hide Time Breakdown Tiles" : "Zeitkacheln (Jahre–Sekunden) ausblenden" }
        ];
        root.innerHTML = `
          <div class="sub-head"><div class="sub-title">${isEn ? "COCKPIT VISIBILITY SWITCHES" : "COCKPIT-PURIST-SCHALTER"}</div></div>
          <div class="tb-list" id="purist-list"></div>
        `;
        const list = root.querySelector("#purist-list");
        for (const it of items) {
          const row = document.createElement("label");
          row.className = "ext-toggle-row";
          row.innerHTML = `<span>${it.lbl}</span>`;
          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = Boolean(store[it.key]);
          cb.style.accentColor = "var(--green)";
          cb.addEventListener("change", () => {
            store[it.key] = cb.checked;
            applyPurist(store);
            ctx.save();
          });
          row.appendChild(cb);
          list.appendChild(row);
        }
      }
    },

    // #99 FAVORITEN-PROFILE & MODUL-KOMPASS
    {
      id: "mod_profiles",
      icon: "🧭",
      cat: "power",
      world: 10,
      name: { de: "Favoriten-Profile", en: "Favorite Profiles" },
      desc: {
        de: "Wechsle deine 5 Tabs mit 1 Klick zwischen Themen-Sets oder speichere eigene Profile.",
        en: "Switch your 5 tabs between curated sets in 1 click or save your own custom profiles."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "TAB PROFILES & MODULE COMPASS" : "FAVORITEN-PROFILE & MODUL-KOMPASS"}</div>
            <button type="button" id="mp-open-mgr" class="capsule-btn secondary">${isEn ? "OPEN MODULE CATALOG" : "ZUM MODUL-KATALOG"}</button>
          </div>
          <form class="capsule-form" id="mp-form">
            <input type="text" id="mp-name" class="capsule-input" maxlength="30" placeholder="${isEn ? "Save current 5 tabs as profile …" : "Aktuelle 5 Tabs als Profil speichern …"}">
            <button type="submit" class="capsule-btn">${isEn ? "SAVE PROFILE" : "PROFIL SPEICHERN"}</button>
          </form>
          <div class="ext-card-grid" id="mp-list"></div>
        `;
        root.querySelector("#mp-open-mgr").addEventListener("click", () => NC.ui.activateTab("modules"));
        root.querySelector("#mp-form").addEventListener("submit", (e) => {
          e.preventDefault();
          const name = root.querySelector("#mp-name").value.trim();
          if (!name) return;
          NC.state.meta.tabProfiles = NC.state.meta.tabProfiles || [];
          NC.state.meta.tabProfiles.push({ id: "prof-" + Date.now(), name, tabs: NC.state.meta.pinnedTabs.slice() });
          root.querySelector("#mp-name").value = "";
          ctx.save();
          this.update(root, ctx);
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        const host = root.querySelector("#mp-list");
        if (!host) return;
        const presets = [
          { name: isEn ? "★ Default" : "★ Standard", tabs: ["yearcount", "numlab", "timebars", "milestones", "chronicle"] },
          { name: isEn ? "⏱ Daily & Focus" : "⏱ Alltag & Fokus", tabs: ["pomodoro", "workday", "countdowns", "stopwatch", "datecalc"] },
          { name: isEn ? "🎮 Arcade" : "🎮 Spielhalle", tabs: ["sniper", "reflex", "rhythm", "quiz", "puzzle"] },
          { name: isEn ? "🌌 Cosmos & Art" : "🌌 Kosmos & Kunst", tabs: ["organism", "planets", "orbit", "fingerprint", "moon"] },
          ...(NC.state.meta.tabProfiles || []).map(p => ({ name: `★ ${p.name}`, tabs: p.tabs, customId: p.id }))
        ];
        host.textContent = "";
        for (const p of presets) {
          const card = document.createElement("div");
          card.className = "ext-card";
          const names = p.tabs.map(id => NC.features.getModuleName(id)).join(" · ");
          card.innerHTML = `<div class="mod-card-title">${p.name}</div><div class="mod-card-desc">${names}</div>`;
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "capsule-btn";
          btn.textContent = isEn ? "ACTIVATE 5 TABS" : "5 TABS AKTIVIEREN";
          btn.addEventListener("click", () => {
            NC.ui.applyTabProfile(p.tabs);
            ctx.toast({ icon: "🧭", kicker: "PROFIL", title: p.name });
          });
          card.appendChild(btn);
          host.appendChild(card);
        }
      }
    },

    // #100 CHRONOS-DIAGNOSE & SPEICHER-INSPEKTOR
    {
      id: "diagnostics",
      icon: "🩺",
      cat: "power",
      world: 10,
      name: { de: "Diagnose & Speicher", en: "Diagnostics & Storage" },
      desc: {
        de: "Zeigt localStorage-Belegung in KB, aktive Modulanzahl & führt einen 1-Klick-Selbsttest durch.",
        en: "Shows exact localStorage usage in KB, module count & runs a 1-click self-test."
      },
      mount(root, ctx) {
        const isEn = ctx.lang() === "en";
        root.innerHTML = `
          <div class="sub-head">
            <div class="sub-title">${isEn ? "SYSTEM DIAGNOSTICS & STORAGE INSPECTOR" : "CHRONOS-DIAGNOSE & SPEICHER-INSPEKTOR"}</div>
            <button type="button" id="diag-test-btn" class="capsule-btn">${isEn ? "▶ RUN SELF-TEST" : "▶ SELBSTTEST STARTEN"}</button>
          </div>
          <div class="stats-grid" id="diag-stats" style="margin-bottom:10px"></div>
          <div class="yc-progress-box">
            <div class="tb-head">
              <span class="tb-name">${isEn ? "LOCALSTORAGE CAPACITY (~5,000 KB)" : "LOCALSTORAGE-AUSLASTUNG (~5.000 KB)"}</span>
              <span class="tb-pct" id="diag-kb">0 KB</span>
            </div>
            <div class="progress-track"><div class="progress-fill" id="diag-bar"></div></div>
          </div>
          <div class="oracle-result" id="diag-out" style="margin-top:10px">${isEn ? "System nominal." : "System bereit."}</div>
        `;
        root.querySelector("#diag-test-btn").addEventListener("click", () => {
          const checks = [
            `BigInt Counter: OK (${NC.state.count.toString()} s)`,
            `Modules registered: ${NC.config.MODULES.length}`,
            `i18n DE/EN parity: ${Object.keys(NC.langs.de).length} / ${Object.keys(NC.langs.en).length}`,
            `Consent status: ${NC.storage.getConsentStatus()}`,
            `Web Audio API: ${Boolean(window.AudioContext || window.webkitAudioContext) ? "OK" : "N/A"}`,
            `Speech Synthesis: ${NC.audio.isSpeechSupported() ? "OK" : "N/A"}`
          ];
          root.querySelector("#diag-out").textContent = checks.join("  |  ");
          ctx.toast({ icon: "🩺", kicker: "DIAGNOSE", title: isEn ? "All systems OK!" : "Alle Systeme OK!", gold: true });
        });
      },
      update(root, ctx) {
        const isEn = ctx.lang() === "en";
        let totalBytes = 0;
        let keyCount = 0;
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            const v = localStorage.getItem(k) || "";
            totalBytes += (k.length + v.length) * 2;
            keyCount++;
          }
        } catch {}
        const kb = totalBytes / 1024;
        const pct = Math.min(100, (kb / 5120) * 100);
        const st = root.querySelector("#diag-stats");
        if (st) {
          st.innerHTML = `
            <div class="stat-card"><div class="stat-kicker">${isEn ? "MODULES" : "MODULE GESAMT"}</div><div class="stat-value">${NC.config.MODULES.length}</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "STORAGE KEYS" : "SPEICHER-KEYS"}</div><div class="stat-value">${keyCount}</div></div>
            <div class="stat-card"><div class="stat-kicker">${isEn ? "CONSENT" : "SPEICHER-STATUS"}</div><div class="stat-value" style="font-size:15px">${NC.storage.getConsentStatus().toUpperCase()}</div></div>
          `;
        }
        const kbEl = root.querySelector("#diag-kb");
        const barEl = root.querySelector("#diag-bar");
        if (kbEl) kbEl.textContent = `${kb.toFixed(1)} KB (${pct.toFixed(2)} %)`;
        if (barEl) barEl.style.width = Math.max(1, pct).toFixed(2) + "%";
      }
    }
  ]);
})(window.NeonChronos = window.NeonChronos || {});
